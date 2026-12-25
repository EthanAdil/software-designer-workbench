/* 自选练习抽题覆盖验证：node tools/check-practice-cover.js
 * 覆盖两类：自选模块练习（模拟题）与自选真题练习（上午真题）。
 * 模拟多次抽题，验证：单次会话内无重复、跨会话累计覆盖所选范围全部题目、
 * 新题充足时不重复、难度与题型配比处于合理区间。 */
const { createSandbox, load, jsFiles, report } = require('./vm-sandbox');

const sandbox = createSandbox(false);
load(sandbox, [
  'assets/js/core.js',
  'assets/js/q-media.js',
  'assets/js/q-answer.js',
  'assets/js/data-syllabus.js',
  'assets/js/data-real.js'
].concat(jsFiles('assets/js/bank'), jsFiles('assets/js/real')));

const RK = sandbox.window.RK;
const problems = [];
const notes = [];

/* 选三个不同权重的模块，覆盖高/中/低权重情形 */
const KEYS = ['computer-system', 'network', 'database'];
const items = KEYS.map(function (k) { return { key: k, count: 6 }; });
const POOL = {};
KEYS.forEach(function (k) {
  (RK.byModule[k] || []).forEach(function (q) { POOL[q.id] = true; });
});
const poolIds = Object.keys(POOL);
if (!poolIds.length) {
  problems.push('测试模块题池为空，无法验证');
} else {
  /* 按大纲要点分组，标记「可抽题」：只有挂在要点上的题才进入 bySyllabus 候选 */
  const byPoint = {};
  poolIds.forEach(function (id) {
    const q = RK.qIndex[id];
    (q.points || []).forEach(function (p) {
      if (!byPoint[p]) byPoint[p] = [];
      byPoint[p].push(id);
    });
  });
  const reachable = {};
  Object.keys(byPoint).forEach(function (p) { byPoint[p].forEach(function (id) { reachable[id] = true; }); });
  const reachableIds = Object.keys(reachable);

  const seen = {};          /* 跨会话：本轮已抽过的题 id */
  const everPicked = {};    /* 累计抽到过的题 id */
  const countByKey = {};
  items.forEach(function (it) { countByKey[it.key] = it.count; });
  const freshLeft = {};     /* 各模块剩余新题数 */
  KEYS.forEach(function (k) {
    freshLeft[k] = (RK.byModule[k] || []).filter(function (q) { return reachable[q.id]; }).length;
  });
  let intraDup = 0;
  let crossRepeat = 0;
  let repeatWithFresh = 0;    /* 模块新题充足时却抽到旧题：覆盖优先是否失效 */
  let rounds = 0;
  const expectedPerRound = items.reduce(function (s, it) { return s + it.count; }, 0);
  const MAX_ROUNDS = Math.ceil(poolIds.length / expectedPerRound) * 3 + 12;
  const diffCount = { 1: 0, 2: 0, 3: 0 };
  const kindCount = {};
  const pointHit = {};

  while (rounds < MAX_ROUNDS) {
    const freshBefore = {};
    KEYS.forEach(function (k) { freshBefore[k] = freshLeft[k]; });
    const r = RK.paperEngine.bySyllabus({ items: items, seen: seen });
    const ids = r.list.map(function (q) { return q.id; });
    const inRound = {};
    const perModule = {};
    KEYS.forEach(function (k) { perModule[k] = { fresh: 0, dup: 0 }; });
    r.list.forEach(function (q) {
      if (!perModule[q.module]) perModule[q.module] = { fresh: 0, dup: 0 };
      if (seen[q.id]) perModule[q.module].dup++;
      else perModule[q.module].fresh++;
    });
    ids.forEach(function (id) {
      if (inRound[id]) intraDup++;
      inRound[id] = true;
      if (seen[id]) crossRepeat++;
      seen[id] = true;
      everPicked[id] = true;
    });
    KEYS.forEach(function (k) {
      /* 模块新题数够本模块配额时不应抽到旧题；不足时回退属预期 */
      if (perModule[k].dup && freshBefore[k] >= countByKey[k]) repeatWithFresh += perModule[k].dup;
      freshLeft[k] -= perModule[k].fresh;
    });
    r.trace.forEach(function (t) {
      if (diffCount[t.difficulty] !== undefined) diffCount[t.difficulty]++;
      kindCount[t.kind] = (kindCount[t.kind] || 0) + 1;
      pointHit[t.topicKey] = (pointHit[t.topicKey] || 0) + 1;
    });
    /* 覆盖已满就停：多抽只会重复，反而拉高重复率指标 */
    if (reachableIds.every(function (id) { return everPicked[id]; })) break;
    if (Object.keys(everPicked).length >= reachableIds.length) break;
    rounds++;
  }

  const covered = reachableIds.filter(function (id) { return everPicked[id]; });
  const missed = reachableIds.filter(function (id) { return !everPicked[id]; });
  const missedPoints = Object.keys(byPoint).filter(function (p) {
    return byPoint[p].some(function (id) { return everPicked[id]; }) === false;
  });

  /* 断言 1：单次会话内不重复 */
  if (intraDup) problems.push('单次会话内出现重复题 ' + intraDup + ' 次');

  /* 断言 2：跨会话累计覆盖所选模块全部可抽题 */
  if (missed.length) {
    problems.push('累计覆盖不足：漏 ' + missed.length + '/' + reachableIds.length + ' 题（例：' + missed.slice(0, 6).join(', ') + '）');
  }

  /* 断言 3：低权重要点不被饿死 */
  if (missedPoints.length) {
    problems.push('有 ' + missedPoints.length + ' 个大纲要点从未抽到（例：' + missedPoints.slice(0, 4).join(' / ') + '）');
  }

  /* 断言 4：抽题过程中「未抽过」优先，重复主要发生在题池抽完之后 */
  const drawTotal = (rounds + 1) * expectedPerRound;
  const repeatRate = drawTotal ? crossRepeat / drawTotal : 0;
  if (repeatWithFresh) {
    problems.push('新题充足时仍抽到旧题 ' + repeatWithFresh + ' 次，覆盖优先未生效');
  }
  notes.push('模拟 ' + (rounds + 1) + ' 轮 / ' + drawTotal + ' 次抽取，跨轮重复率 ' + (repeatRate * 100).toFixed(1) +
    '%，新题充足时重复 ' + repeatWithFresh + ' 次');

  /* 断言 5：难度配比处于合理区间（目标 3:5:2，允许 ±20pp） */
  const totalDiff = diffCount[1] + diffCount[2] + diffCount[3];
  if (totalDiff) {
    [[1, 0.3], [2, 0.5], [3, 0.2]].forEach(function (pair) {
      const rate = diffCount[pair[0]] / totalDiff;
      if (Math.abs(rate - pair[1]) > 0.2) {
        problems.push('难度 ' + pair[0] + ' 占比 ' + (rate * 100).toFixed(1) + '% 偏离目标 ' + (pair[1] * 100).toFixed(0) + '% ±20pp');
      }
    });
  }

  notes.push('覆盖 ' + covered.length + '/' + reachableIds.length + ' 题 · ' + (Object.keys(byPoint).length - missedPoints.length) + '/' + Object.keys(byPoint).length + ' 要点');
  notes.push('难度 易/中/难 = ' + diffCount[1] + '/' + diffCount[2] + '/' + diffCount[3] + ' · 题型 ' + Object.keys(kindCount).map(function (k) { return k + ' ' + kindCount[k]; }).join(', '));

  if (RK.byModule[KEYS[0]].length !== poolIds.length) {
    notes.push('注：所选模块合计 ' + poolIds.length + ' 题，其中挂在要点上可抽 ' + reachableIds.length + ' 题');
  }
}

console.log('自选模块练习（模拟题）抽题覆盖：');
notes.forEach(function (n) { console.log('  · ' + n); });
notes.length = 0;

/* ---------- 自选真题练习：上午真题跨会话覆盖 ---------- */
const REAL_KEYS = ['computer-system', 'network', 'database'];
const realYears = RK.real.years();
const realPool = RK.real.filterQuestions({ years: realYears, paperTypes: ['morning'], modules: REAL_KEYS });
const realIds = realPool.map(function (q) { return q.id; });

if (!realIds.length) {
  problems.push('真题验证：所选年份/模块组合没有匹配题目');
} else {
  const realSeen = {};
  const realEver = {};
  const realTake = 6;
  let realIntraDup = 0;
  let realRepeatWithFresh = 0;
  let realRounds = 0;
  const realMaxRounds = Math.ceil(realIds.length / realTake) * 3 + 12;

  while (realRounds < realMaxRounds) {
    const freshBefore = realIds.filter(function (id) { return !realEver[id]; }).length;
    const r = RK.paperEngine.real({ years: realYears, modules: REAL_KEYS, total: realTake, seen: realSeen });
    const ids = r.list.map(function (q) { return q.id; });
    const inRound = {};
    ids.forEach(function (id) {
      if (inRound[id]) realIntraDup++;
      inRound[id] = true;
      if (realSeen[id] && freshBefore >= ids.length) realRepeatWithFresh++;
      realSeen[id] = true;
      realEver[id] = true;
    });
    if (realIds.every(function (id) { return realEver[id]; })) break;
    realRounds++;
  }

  const realCovered = realIds.filter(function (id) { return realEver[id]; });
  if (realIntraDup) problems.push('真题单次会话内出现重复 ' + realIntraDup + ' 次');
  if (realCovered.length !== realIds.length) {
    problems.push('真题累计覆盖不足：漏 ' + (realIds.length - realCovered.length) + '/' + realIds.length + ' 题');
  }
  if (realRepeatWithFresh) {
    problems.push('真题新题充足时仍抽到旧题 ' + realRepeatWithFresh + ' 次');
  }
  notes.push('覆盖 ' + realCovered.length + '/' + realIds.length + ' 题 · 模拟 ' + (realRounds + 1) + ' 轮 / ' + ((realRounds + 1) * realTake) + ' 次抽取');
  notes.push('单次重复 ' + realIntraDup + ' 次 · 新题充足时重复 ' + realRepeatWithFresh + ' 次');
}

console.log('');
console.log('自选真题练习（上午真题）抽题覆盖：');
notes.forEach(function (n) { console.log('  · ' + n); });

/* ---------- 抽题矩阵：不同模块组合 × 题量档 × 种子复现 × verified 过滤 ---------- */
const allYears = RK.real.years();
const allMods = RK.MODULES.map(function (m) { return m.key; });
const MATRIX = [
  { mods: ['computer-system'], total: 20 },
  { mods: ['software-engineering', 'database', 'network'], total: 30 },
  { mods: allMods, total: 75 }
];
console.log('');
console.log('抽题矩阵（模块组合 × 题量档 × 种子复现）：');
MATRIX.forEach(function (cfg) {
  const a = RK.paperEngine.real({ years: allYears, modules: cfg.mods, total: cfg.total, seed: 20261225 });
  const b = RK.paperEngine.real({ years: allYears, modules: cfg.mods, total: cfg.total, seed: 20261225 });
  const idA = a.list.map(function (q) { return q.id; }).join(',');
  const idB = b.list.map(function (q) { return q.id; }).join(',');
  const dup = new Set(idA.split(',')).size !== a.list.length;
  if (idA !== idB) problems.push('种子复现失败：' + cfg.mods.join('/') + ' ' + cfg.total);
  if (a.list.length !== Math.min(cfg.total, RK.real.filterQuestions({ years: allYears, paperTypes: ['morning'], modules: cfg.mods }).length)) {
    problems.push('题量不足或超额：' + cfg.mods.join('/') + ' ' + cfg.total);
  }
  if (dup) problems.push('单次会话内重复：' + cfg.mods.join('/') + ' ' + cfg.total);
  console.log('  · ' + cfg.mods.join('/') + ' · ' + cfg.total + ' 档 → 实抽 ' + a.list.length +
    ' 题 · 同种子一致 ' + (idA === idB) + ' · 单轮无重复 ' + !dup);
});
const vOf = function (q) { return q.verified || (RK.real.paperMap[q.paper] || {}).verified || ''; };
for (let i = 0; i < 3; i++) {
  const vr = RK.paperEngine.real({ years: allYears, modules: allMods, total: 20, verified: 'crosschecked', seed: 1000 + i });
  if (!vr.list.every(function (q) { return vOf(q) === 'crosschecked'; })) {
    problems.push('仅已核对过滤被 rebalance 突破（seed ' + (1000 + i) + '）');
  }
}
console.log('  · 仅已核对（crosschecked）过滤 × 3 种子均通过');

/* ---------- 范围闭环：难度回填不越界 + 覆盖轮次按当前年份范围清零 ---------- */
const scopeYears = [2025, 2026], scopeMods = ['os'];
const scopePool = RK.real.filterQuestions({ years: scopeYears, paperTypes: ['morning'], modules: scopeMods });
const scopeIds = {};
scopePool.forEach(function (q) { scopeIds[q.id] = true; });
const scopedDraw = RK.paperEngine.real({ years: scopeYears, modules: scopeMods, total: 75, seed: 20261225 });
const leak = scopedDraw.list.filter(function (q) { return !scopeIds[q.id]; });
if (leak.length) problems.push('难度回填突破年份/模块范围：' + leak.map(function (q) { return q.id; }).join(','));
console.log('  · 年份/模块范围抽题 ' + scopedDraw.list.length + ' 题，回填越界 ' + leak.length + ' 题');

const domSandbox = createSandbox(true);
load(domSandbox, [
  'assets/js/core.js', 'assets/js/q-media.js', 'assets/js/q-answer.js',
  'assets/js/exercise-engine.js', 'assets/js/favorites.js',
  'assets/js/data-syllabus.js', 'assets/js/data-afternoon.js',
  'assets/js/data-plan.js', 'assets/js/data-exams.js', 'assets/js/data-real.js'
].concat(jsFiles('assets/js/bank'), jsFiles('assets/js/real'), ['assets/js/views-real.js']));
const R2 = domSandbox.window.RK;
const otherIds = R2.real.filterQuestions({ years: [2018], paperTypes: ['morning'], modules: scopeMods })
  .map(function (q) { return q.id; });
domSandbox.__memory['rk_sd_real_cover'] = JSON.stringify({ os: otherIds });
const params = { s: '1', y: '2025,2026', t: 'morning', m: 'os', n: '75', seed: '20261225' };
R2.router.routes.real.render(params);
const after = JSON.parse(domSandbox.__memory['rk_sd_real_cover'] || '{}').os || [];
const leftScope = after.filter(function (id) { return !!scopeIds[id]; }).length;
const keptOther = otherIds.filter(function (id) { return after.indexOf(id) >= 0; }).length;
if (leftScope) problems.push('当前范围抽满后未自动清零：残留 ' + leftScope + ' 题');
if (keptOther !== otherIds.length) problems.push('范围清零误删其它年份覆盖进度：保留 ' + keptOther + '/' + otherIds.length);
console.log('  · 当前范围抽满自动清零：残留 ' + leftScope + ' 题，其它年份保留 ' + keptOther + '/' + otherIds.length);

report(problems, [], '抽题覆盖校验达标：完整覆盖、单轮无重复、种子可复现、筛选不被回填突破、范围轮次闭环');
