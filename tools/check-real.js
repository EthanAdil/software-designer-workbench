/* 真题题库自检：node tools/check-real.js */
const { createSandbox, load, jsFiles, report } = require('./vm-sandbox');

const sandbox = createSandbox(false);
const files = [
  'assets/js/core.js',
  'assets/js/data-syllabus.js',
  'assets/js/data-plan.js',
  'assets/js/data-exams.js',
  'assets/js/data-real.js'
].concat(jsFiles('assets/js/bank'), jsFiles('assets/js/real'));
load(sandbox, files);

const RK = sandbox.window.RK;
const errors = [];
const warnings = [];
const questions = RK.real.questions;
const BLANK_RE = /_{2,}|（\s*\d*\s*）|\(\s*\)/g;
const blankGroups = {};

function fail(msg) { errors.push(msg); }
function warn(msg) { warnings.push(msg); }

/* 1. 基本结构 */
if (!RK.real || !RK.real.papers.length) fail('真题题库未注册任何套卷');
if (!questions.length) fail('真题题库没有题目');

const ids = {};
const paperNos = {};
questions.forEach(q => {
  if (ids[q.id]) fail('题目 id 重复：' + q.id);
  ids[q.id] = true;
  if (!RK.MODULE_MAP[q.module]) fail(q.id + ' 的 module 不在 RK.MODULES：' + q.module);
  if (!q.stem) fail(q.id + ' 缺少题干');
  var FILL_KINDS = ['table-fill', 'code-fill', 'figure-short'];
  var isFill = FILL_KINDS.indexOf(q.kind) >= 0;
  /* 下午案例题只读展示：不判分，不要求选项与 0~3 答案，改用 blanks 展示空位与参考答案 */
  var isCase = q.paperType === 'afternoon' && q.kind === 'case';
  if (isCase) {
    if (!Array.isArray(q.blanks) || !q.blanks.length) fail(q.id + ' 案例题缺少 blanks');
    else q.blanks.forEach((b, i) => {
      if (!b || !b.id) fail(q.id + ' 案例题第 ' + (i + 1) + ' 空缺少 id');
      if (!b.answerText) fail(q.id + ' 案例题第 ' + (i + 1) + ' 空缺少 answerText');
    });
    if (!q.answerText) fail(q.id + ' 案例题缺少 answerText');
  } else if (!isFill) {
    if (!Array.isArray(q.options) || q.options.length !== 4) {
      fail(q.id + ' 选项数不是 4（' + (q.options ? q.options.length : 'null') + '）');
    } else if (q.options.some(o => !o || (typeof o === 'string' ? !String(o).trim() : !(o.img || o.text || o.table)))) {
      /* 选项允许纯文本或 {img, text}（看图选择题）；图片选项至少要有 img 或 text */
      fail(q.id + ' 存在空选项');
    }
    if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) {
      fail(q.id + ' 答案不是 0~3 的整数：' + q.answer);
    }
  } else {
    /* 填空/简答：必须有可作答的空与标准答案，否则无法判分 */
    if (!Array.isArray(q.blanks) || !q.blanks.length) {
      fail(q.id + ' 填空类题目缺少 blanks');
    } else {
      q.blanks.forEach((b, i) => {
        if (!b || !b.id) fail(q.id + ' 第 ' + (i + 1) + ' 空缺少 id');
        else if (!Array.isArray(b.expect) || !b.expect.length) fail(q.id + ' 第 ' + (i + 1) + ' 空缺少 expect');
      });
      const dup = q.blanks.map(b => b && b.id).filter((v, i, a) => a.indexOf(v) !== i);
      if (dup.length) fail(q.id + ' 空 id 重复：' + dup.join(','));
    }
  }
  if (!q.explanation) fail(q.id + ' 缺少解析');
  var ex = RK.real.explanationFor(q);
  if (!ex || !ex.idea || !ex.derivation || (!isFill && !isCase && !ex.answer)) {
    fail(q.id + ' 三段解析不完整（答案 / 解题思路 / 推导过程）');
  }
  if (!!ex.points !== !!ex.pitfalls) {
    fail(q.id + ' 的「关键知识点 / 易错点」需成对出现');
  }
  var exAll = ex.idea + ex.derivation + (ex.points || '') + (ex.pitfalls || '');
  if (/选项\s*[A-D]|[（(]\s*[A-D]\s*[）)]\s*(正确|为答案)|故选\s*[A-D](?![A-Za-z])|第[一二三四]项/.test(exAll)) {
    fail(q.id + ' 解析出现选项字母/序号引用（展示层会乱序错位）');
  }
  if (!RK.real.paperMap[q.paper]) fail(q.id + ' 的 paper 未注册：' + q.paper);
  const paper = RK.real.paperMap[q.paper];
  if (paper) {
    if (q.year !== paper.year) fail(q.id + ' 的 year 与套卷不一致：' + q.year + ' vs ' + paper.year);
    if (q.paperType !== paper.paperType) fail(q.id + ' 的 paperType 与套卷不一致：' + q.paperType + ' vs ' + paper.paperType);
  }
  if (['choice', 'figure-choice', 'table-choice', 'code-choice', 'table-fill', 'code-fill', 'figure-short', 'case'].indexOf(q.kind) < 0) {
    fail(q.id + ' 的 kind 不合法：' + q.kind);
  }
  /* 媒体类题型必须有对应素材，避免「伪图表题」 */
  if (q.kind === 'figure-choice') {
    const figs = q.figures ? (Array.isArray(q.figures) ? q.figures : [q.figures]) : [];
    const hasFig = figs.some(f => f && f.src);
    const hasImgOpt = q.options.some(o => o && typeof o === 'object' && o.img);
    if (!hasFig && !hasImgOpt) fail(q.id + ' 标为 figure-choice 但缺少配图或图片选项');
  }
  if (q.kind === 'table-choice' && (!q.table || !Array.isArray(q.table.rows) || !q.table.rows.length)) {
    fail(q.id + ' 标为 table-choice 但缺少 table.rows');
  }
  if (q.kind === 'code-choice') {
    const c = q.code || {};
    const hasCode = Array.isArray(c.lines) ? c.lines.length > 0 : !!String(c.src || '').trim();
    if (!hasCode) fail(q.id + ' 标为 code-choice 但缺少 code.src/lines');
  }

  if (!q.source || !q.answerSource || !q.explanationSource) {
    fail(q.id + ' 缺少 source / answerSource / explanationSource');
  }
  if (['crosschecked', 'single-source', 'recalled', 'pending'].indexOf(q.verified) < 0) {
    fail(q.id + ' 的 verified 值不合法：' + q.verified);
  }
  if ([1, 2, 3].indexOf(q.difficulty) < 0) {
    fail(q.id + ' 缺少合法 difficulty（应为 1/2/3，实际 ' + q.difficulty + '）');
  }
  if (q.group > 1) {
    if (!Number.isInteger(q.blank) || q.blank < 1 || q.blank > q.group) {
      fail(q.id + ' 多空题的 blank 不合法：' + q.blank + '/' + q.group);
    } else {
      const stem = String(q.stem || '');
      const found = (stem.match(BLANK_RE) || []).length;
      if (found < q.group) fail(q.id + ' 多空题题干横线不足：需要 ' + q.group + ' 处，实际 ' + found);
      const groupKey = q.paper + '#' + q.group + '#' + stem;
      const slot = blankGroups[groupKey] || (blankGroups[groupKey] = { ids: {}, count: 0 });
      if (slot.ids[q.blank]) fail(q.id + ' 多空题 blank 重复：' + q.blank + '/' + q.group);
      slot.ids[q.blank] = q.id;
      slot.count += 1;
    }
  } else if (q.blank) {
    warn(q.id + ' 单空题 blank 应为 0，实际 ' + q.blank);
  }
  const key = q.paper + '#' + q.no;
  if (paperNos[key]) fail('同一套卷题号重复：' + key);
  paperNos[key] = true;
});

Object.keys(blankGroups).forEach(key => {
  const g = blankGroups[key];
  const total = Number(key.split('#')[1]);
  for (let i = 1; i <= total; i += 1) {
    if (!g.ids[i]) fail('多空题缺少 blank ' + i + '：' + key + '（已有 ' + g.count + ' 条）');
  }
});

/* 2. 套卷计数 */
RK.real.papers.forEach(p => {
  const n = RK.real.paperCount(p.key);
  if (n !== p.count) fail(p.label + ' 的 count 与实收题数不一致：' + p.count + ' vs ' + n);
  if (p.count > p.total) fail(p.label + ' 实收题数超过原卷总题数');
  if (p.pending && p.count !== 0) fail(p.label + ' 标记为待补但已收题：' + p.count);
  const modules = RK.real.paperModuleCount(p.key);
  if (!p.pending && modules < 2) warn(p.label + ' 仅覆盖 ' + modules + ' 个模块');
});

/* 3. 与自编题库隔离 */
if (RK.bank.morning.length !== 1490) {
  fail('自编上午题库题量应为 1490，实际 ' + RK.bank.morning.length);
}
if (Object.keys(RK.qIndex).length !== 1585) {
  fail('RK.qIndex 应只含 1490 道上午题 + 95 道下午题（30 案例 + 65 填空），实际 ' + Object.keys(RK.qIndex).length);
}
questions.forEach(q => {
  if (RK.qIndex[q.id]) fail('真题 id 混入自编题库索引：' + q.id);
});

/* 4. 模块覆盖与答案分布 */
const dist = [0, 0, 0, 0];
const modRows = [];
RK.MODULES.forEach(m => {
  const n = RK.real.moduleCount(m.key);
  modRows.push({ key: m.key, name: m.name, n });
  if (n === 0) warn('模块无真题：' + m.name);
});
questions.forEach(q => { if (dist[q.answer] !== undefined) dist[q.answer] += 1; });

/* 四段解析（答案 / 思路 / 推导 / 知识点 / 易错点）覆盖统计：用于分批补齐进度 */
const fourPart = { done: 0, total: questions.length, papers: [] };
RK.real.papers.forEach(p => {
  const qs = RK.real.byPaper[p.key] || [];
  const miss = qs.filter(q => {
    const e = RK.real.explanationFor(q);
    return !e || !e.points || !e.pitfalls;
  }).length;
  fourPart.done += qs.length - miss;
  if (miss) fourPart.papers.push(p.label + ' 缺 ' + miss);
});
if (fourPart.papers.length) {
  warn('四段解析覆盖 ' + fourPart.done + ' / ' + fourPart.total + ' 题（' + fourPart.papers.join('；') + '）');
}

/* 难度覆盖与分布（含 figurePending 隐藏题；3:5:2 仅作软目标提示） */
const diffDist = [0, 0, 0, 0];
const morningDiff = [0, 0, 0, 0];
questions.forEach(q => {
  if (diffDist[q.difficulty] !== undefined) diffDist[q.difficulty] += 1;
  if (q.paperType === 'morning' && morningDiff[q.difficulty] !== undefined) morningDiff[q.difficulty] += 1;
});
(RK.real.pendingFigures || []).forEach(q => {
  if ([1, 2, 3].indexOf(q.difficulty) < 0) fail('隐藏题缺少合法 difficulty：' + q.id);
});

/* 5. 输出 */
console.log('真题题库：');
RK.real.papers.forEach(p => {
  console.log('  ' + p.label + '  ' + p.count + ' / ' + p.total + ' 题  ' +
    RK.real.paperModuleCount(p.key) + ' 个模块');
});
console.log('  合计 ' + questions.length + ' 题 / ' + RK.real.papers.length + ' 套卷');

console.log('\n模块覆盖：');
modRows.forEach(r => {
  const mark = r.n === 0 ? '!!' : ' ok';
  console.log('  ' + mark + '  ' + r.name.padEnd(18) + String(r.n).padStart(3) + ' 题');
});

console.log('\n答案位置：' + dist.join(' / ') + '（0/1/2/3）');
console.log('难度分布：' + diffDist.slice(1).join(' / ') + '（易/中/难，全库 ' + questions.length + ' 题）' +
  '；上午卷 ' + morningDiff.slice(1).join(' / ') + '（目标 3:5:2，软参考）');
console.log('四段解析：' + fourPart.done + ' / ' + fourPart.total + ' 题');
console.log('自编题库：' + RK.bank.morning.length + ' 题；真题题库：' + questions.length + ' 题');

report(errors, warnings, '\n真题题库自检通过', {
  warnTitle: '\n提示：', warnMark: '  - ', errTitle: '\n错误：'
});
