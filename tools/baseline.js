/* 统一基线采集：供 check-all / check-docs / verify-backup 复用，避免多处手写数字 */
const { createSandbox, load, jsFiles } = require('./vm-sandbox');

const MORNING_BASELINE = 1275;
const VERIFIED_WEIGHT = { crosschecked: 1, 'single-source': 0.7, recalled: 0.5 };

function collect() {
  const sandbox = createSandbox(false);
  load(sandbox, [
    'assets/js/core.js',
    'assets/js/q-media.js',
    'assets/js/q-answer.js',
    'assets/js/data-syllabus.js',
    'assets/js/data-plan.js',
    'assets/js/data-exams.js',
    'assets/js/data-real.js'
  ].concat(jsFiles('assets/js/bank'), jsFiles('assets/js/real')));
  const RK = sandbox.window.RK;
  const questions = RK.real.questions;
  const morning = questions.filter(q => q.paperType === 'morning');
  const afternoon = questions.filter(q => q.paperType === 'afternoon');
  const pending = RK.real.pendingFigures || [];
  const verifiedOf = q => q.verified || (RK.real.paperMap[q.paper] || {}).verified || 'unknown';

  /* 缺口三列：可作答缺口 = 1275 − 正式上午卷可作答（希赛 1–30 核对版不计入 1275 基线）
     absent = 缺口 − figurePending 隐藏；逐卷 absent 由 75 − 可作答 − 隐藏 精确得出 */
  const formal = morning.filter(q => q.paper !== '2025-05-sisee');
  const sisee = morning.length - formal.length;
  const gap = {
    answerable: MORNING_BASELINE - formal.length,
    hidden: pending.length,
    absentByPaper: {}
  };
  gap.absent = gap.answerable - gap.hidden;
  RK.real.papers.forEach(p => {
    if (p.paperType !== 'morning' || p.key === '2025-05-sisee') return;
    const live = formal.filter(q => q.paper === p.key).length;
    const hidden = pending.filter(q => q.paper === p.key).length;
    const absent = 75 - live - hidden;
    if (absent > 0) gap.absentByPaper[p.key] = absent;
  });

  const byVerified = { crosschecked: 0, 'single-source': 0, recalled: 0, unknown: 0 };
  const byKind = {};
  const byYear = {};
  const byModule = {};
  RK.MODULES.forEach(m => {
    byModule[m.key] = {
      name: m.short, total: 0, crosschecked: 0, single: 0, recalled: 0,
      figure: 0, table: 0, code: 0, recent: 0, effective: 0
    };
  });
  morning.forEach(q => {
    const v = verifiedOf(q);
    byVerified[v] = (byVerified[v] || 0) + 1;
    byKind[q.kind || 'choice'] = (byKind[q.kind || 'choice'] || 0) + 1;
    byYear[q.year] = (byYear[q.year] || 0) + 1;
    const row = byModule[q.module];
    if (!row) return;
    row.total += 1;
    if (v === 'crosschecked') row.crosschecked += 1;
    else if (v === 'single-source') row.single += 1;
    else if (v === 'recalled') row.recalled += 1;
    if (q.kind === 'figure-choice') row.figure += 1;
    if (q.kind === 'table-choice') row.table += 1;
    if (q.kind === 'code-choice') row.code += 1;
    if (q.year >= 2024) row.recent += 1;
    row.effective += (VERIFIED_WEIGHT[v] || 0.5) * (q.kind === 'choice' ? 1 : 1.2);
  });
  Object.keys(byModule).forEach(k => {
    byModule[k].effective = Math.round(byModule[k].effective * 10) / 10;
  });

  return {
    real: {
      total: questions.length,
      papers: RK.real.papers.length,
      morning: morning.length,
      afternoon: afternoon.length,
      explanations: Object.keys(RK.real.explanations).length,
      pending: pending.length,
      formalMorning: formal.length, sisee, gap, byVerified, byKind, byYear, byModule
    },
    mock: {
      morning: RK.bank.morning.length,
      afternoon: RK.bank.afternoon.length,
      case: RK.bank.afternoon.filter(q => q.type !== 'fill').length,
      fill: RK.bank.afternoon.filter(q => q.type === 'fill').length
    }
  };
}

function summaryText(b) {
  const r = b.real;
  const g = r.gap;
  return [
    '真题可作答 ' + r.total + ' 题 / ' + r.papers + ' 套卷（上午 ' + r.morning + '、下午 ' + r.afternoon + '）',
    '四段解析 ' + r.explanations + '；数据文件内 ' + (r.total + r.pending) + '、figurePending 隐藏 ' + r.pending,
    '上午可作答缺口 ' + g.answerable + ' = absent ' + g.absent + ' + figurePending ' + g.hidden,
    '核对等级 crosschecked ' + r.byVerified.crosschecked + ' / single-source ' + r.byVerified['single-source'] +
      ' / recalled ' + r.byVerified.recalled,
    '题型 ' + Object.keys(r.byKind).map(k => k + ' ' + r.byKind[k]).join(' · '),
    '自编上午 ' + b.mock.morning + '、下午案例 ' + b.mock.afternoon + '、填空 ' + b.mock.fill
  ];
}

module.exports = { collect, summaryText, MORNING_BASELINE, VERIFIED_WEIGHT };
