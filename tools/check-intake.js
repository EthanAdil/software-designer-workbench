/* 真题入库四闸门校验：node tools/check-intake.js [--self-test]
 * G1 同源锚点：id 中的卷别/题号与 q.paper/q.no/q.year 一致，排除错卷与题号错位
 * G2 跨库去重：重复 id 拦截；同题干跨年份列出待标注（旧题拼装预警）
 * G3 解析归属：解析按 id 一一对应，重复注册覆盖与孤儿解析拦截
 * G4 图条件：figurePending 不进可作答池；看图/表格/代码题素材齐全
 * 正常模式检查当前题库；--self-test 用合成违规数据验证四闸门均能拦截。
 */
const { createSandbox, load, jsFiles, report } = require('./vm-sandbox');

function loadReal() {
  const sandbox = createSandbox(false);
  load(sandbox, [
    'assets/js/core.js',
    'assets/js/q-media.js',
    'assets/js/q-answer.js',
    'assets/js/data-syllabus.js',
    'assets/js/data-real.js'
  ].concat(jsFiles('assets/js/bank'), jsFiles('assets/js/real')));
  return sandbox.window.RK;
}

function norm(s) {
  return String(s || '').replace(/\s+/g, '').replace(/[，。、；：（）()【】\[\]“”"'_—\-·]/g, '');
}

function runGates(RK) {
  const errors = [];
  const warnings = [];
  const real = RK.real;
  const qs = real.questions || [];
  const papers = real.paperMap || {};
  const ids = {};
  const stems = {};

  /* G1 同源锚点 */
  qs.forEach(q => {
    const paper = papers[q.paper];
    const tag = 'G1 ' + q.id;
    if (!paper) { errors.push(tag + ' 未注册套卷 ' + q.paper); return; }
    if (q.year !== paper.year) errors.push(tag + ' year 与套卷不一致');
    if (q.paperType !== paper.paperType) errors.push(tag + ' paperType 与套卷不一致');
    if ([1, 2, 3].indexOf(q.difficulty) < 0) errors.push(tag + ' 缺少合法 difficulty（1/2/3）');
    const m = /^ZR-(.+?)(?:-(?:RK|S))?-(\d+[A-Z]?)$/.exec(String(q.id || ''));
    if (!m) { errors.push(tag + ' id 格式无法解析'); return; }
    const code = m[1];
    const tail = m[2];
    const idNo = Number(tail.replace(/[A-Z]$/, ''));
    let ok = false;
    if (q.paper === '2025-05-sisee') ok = code === '2025S' && idNo === Number(q.no);
    else if (q.paperType === 'afternoon') {
      ok = code.toUpperCase() === q.paper.toUpperCase() && Number.isInteger(Number(q.no));
    } else if (q.paper === '2019-11' && /^0(4[89]|5[0-9]|6[0-9]|7[0-1])[A-Z]?$/.test(tail)) {
      /* 2019 下 48~71 沿用旧 id 以兼容既有 realAnswers/realWrong，no 已按原卷校正（见 2.99/2.100） */
      ok = code === q.paper && Number(q.no) >= 48 && Number(q.no) <= 75;
    } else ok = code === q.paper && idNo === Number(q.no);
    if (!ok) errors.push(tag + ' id 与卷别/题号不一致（' + q.id + ' vs ' + q.paper + ' #' + q.no + '）');
  });

  /* G2 跨库去重 */
  qs.forEach(q => {
    if (ids[q.id]) errors.push('G2 重复题目 id：' + q.id);
    ids[q.id] = true;
    const key = norm(q.stem);
    if (!key) return;
    if (stems[key]) stems[key].push(q);
    else stems[key] = [q];
  });
  const stemGroups = [];
  Object.keys(stems).forEach(k => {
    const group = stems[k];
    if (group.length < 2) return;
    const years = group.map(q => q.year).filter((v, i, a) => a.indexOf(v) === i);
    const papers = group.map(q => q.paper).filter((v, i, a) => a.indexOf(v) === i);
    let reason = '跨年份同题干（按既有口径保留并标注）';
    if (group.every(q => (q.group || 0) > 1 || (q.blank || 0) > 0)) reason = '多空题共用题干（预期）';
    else if (years.length === 1 && papers.length > 1) reason = '同年核对版/回忆版并存（预期）';
    else if (years.length === 1) reason = '同年同卷同题干（需人工核对）';
    stemGroups.push({ ids: group.map(q => q.id), reason });
  });
  stemGroups.filter(g => g.reason.indexOf('预期') < 0).forEach(g => {
    warnings.push('G2 ' + g.reason + '：' + g.ids.join(' / '));
  });

  /* G3 解析归属 */
  (real.explanationDup || []).forEach(id => errors.push('G3 解析重复注册覆盖：' + id));
  qs.forEach(q => {
    if (!real.explanations[q.id]) errors.push('G3 题目缺少结构化解析：' + q.id);
  });
  Object.keys(real.explanations || {}).forEach(id => {
    if (!ids[id] && !(real.pendingFigures || []).some(q => q.id === id)) {
      errors.push('G3 孤儿解析（无对应题目）：' + id);
    }
  });

  /* G4 图条件 */
  (real.pendingFigures || []).forEach(q => {
    if (ids[q.id]) errors.push('G4 figurePending 题进入了可作答池：' + q.id);
    if (!q.figurePending) errors.push('G4 figurePending 题缺少题级标记：' + q.id);
  });
  qs.forEach(q => {
    const figs = q.figures ? (Array.isArray(q.figures) ? q.figures : [q.figures]) : [];
    const hasFig = figs.some(f => f && f.src) || (q.options || []).some(o => o && typeof o === 'object' && o.img);
    if (q.kind === 'figure-choice' && !hasFig) errors.push('G4 figure-choice 缺少配图/图片选项：' + q.id);
    if (q.kind === 'table-choice' && (!q.table || !Array.isArray(q.table.rows) || !q.table.rows.length)) {
      errors.push('G4 table-choice 缺少 table.rows：' + q.id);
    }
    if (q.kind === 'code-choice' && !(q.code && (q.code.src || q.code.lines))) {
      errors.push('G4 code-choice 缺少代码素材：' + q.id);
    }
    if (/如图|下图|图中所示|原图/.test(String(q.stem || '')) && !hasFig && !q.table) {
      warnings.push('G4 题干提图但无配图（人工核对是否概念表述）：' + q.id);
    }
  });

  return {
    errors,
    warnings,
    stats: {
      可作答: qs.length,
      套卷: Object.keys(papers).length,
      隐藏题: (real.pendingFigures || []).length,
      解析: Object.keys(real.explanations || {}).length,
      同题干组: stemGroups.length
    }
  };
}

function selfTest() {
  const fake = {
    real: {
      questions: [
        { id: 'ZR-2018-05-001', paper: '2018-05', paperType: 'morning', year: 2018, no: 1,
          kind: 'choice', stem: '甲题面内容', options: ['a', 'b', 'c', 'd'], answer: 0 },
        { id: 'ZR-2018-05-002', paper: '2018-05', paperType: 'morning', year: 2018, no: 99,
          kind: 'figure-choice', stem: '甲题面内容', options: ['a', 'b', 'c', 'd'], answer: 0 },
        { id: 'ZR-2018-05-002', paper: '2018-05', paperType: 'morning', year: 2019, no: 2,
          kind: 'choice', stem: '乙题面内容', options: ['a', 'b', 'c', 'd'], answer: 0 }
      ],
      paperMap: { '2018-05': { year: 2018, paperType: 'morning' } },
      explanations: { 'ZR-2018-05-001': {}, 'ZR-2018-05-002': {}, 'ZR-2018-05-999': {} },
      explanationDup: ['ZR-2018-05-001'],
      pendingFigures: [{ id: 'ZR-2018-05-001', figurePending: true }]
    }
  };
  const r = runGates(fake);
  const gates = ['G1', 'G2', 'G3', 'G4'];
  const missed = gates.filter(g => !r.errors.some(e => e.indexOf(g) === 0));
  if (missed.length) {
    console.log('× 自测失败：以下闸门未拦截合成违规：' + missed.join(', '));
    process.exitCode = 1;
  } else {
    console.log('√ 四闸门自测通过（G1/G2/G3/G4 均拦截合成违规）');
  }
}

if (process.argv.indexOf('--self-test') >= 0) {
  selfTest();
} else {
  console.log('真题入库四闸门：');
  const r = runGates(loadReal());
  Object.keys(r.stats).forEach(k => console.log('  · ' + k + ' ' + r.stats[k]));
  report(r.errors, r.warnings, '√ 入库四闸门通过（G1 同源锚点 / G2 去重 / G3 解析归属 / G4 图条件）');
}
