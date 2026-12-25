/* 视图渲染冒烟测试：node tools/check-render.js */
const { createSandbox, load, jsFiles, report } = require('./vm-sandbox');

const sandbox = createSandbox(true);
const files = [
  'assets/js/core.js',
  'assets/js/q-media.js',
  'assets/js/q-answer.js',
  'assets/js/exercise-engine.js',
  'assets/js/data-syllabus.js',
  'assets/js/data-afternoon.js',
  'assets/js/data-plan.js',
  'assets/js/data-exams.js',
  'assets/js/data-real.js'
].concat(jsFiles('assets/js/bank'), jsFiles('assets/js/real'),
  ['favorites.js', 'views-plan.js', 'views-dashboard.js', 'views-knowledge.js', 'views-afternoon.js', 'views-docs.js',
    'views-practice.js', 'views-real.js', 'views-exam.js', 'views-review.js', 'views-favorites.js']
    .map(f => 'assets/js/' + f));
load(sandbox, files);

const RK = sandbox.window.RK;
const problems = [];

function check(routeName, params, minLen) {
  const view = RK.router.routes[routeName];
  if (!view) { problems.push('路由缺失: ' + routeName); return; }
  let html;
  try {
    html = view.render(params || {});
  } catch (e) {
    problems.push(routeName + ' render 抛异常: ' + e.message);
    return;
  }
  if (typeof html !== 'string') { problems.push(routeName + ' render 未返回字符串'); return; }
  if (html.length < (minLen || 200)) problems.push(routeName + ' 输出过短(' + html.length + ')');
  ['undefined', 'NaN', '[object Object]'].forEach(bad => {
    if (html.includes(bad)) {
      const idx = html.indexOf(bad);
      problems.push(routeName + ' 输出包含 "' + bad + '"：…' + html.slice(Math.max(0, idx - 60), idx + 40).replace(/\s+/g, ' ') + '…');
    }
  });
  console.log(`  ok  ${routeName.padEnd(10)} ${String(html.length).padStart(6)} 字符`);
}

console.log('视图渲染：');
check('dashboard', {}, 800);
check('plan', {}, 800);
check('knowledge', {}, 800);
check('knowledge', { m: 'database' }, 800);
const knowledgeHtml = RK.router.routes.knowledge.render({ m: 'computer-system' });
['学习引导', '学习目标', '核心知识点', '重点', '难点', '要点速览'].forEach(k => {
  if (!knowledgeHtml.includes(k)) problems.push('知识模块页缺少区块: ' + k);
});
check('docs', {}, 600);

/* 下午题学习：学习路径 / 题型讲解 / 专项练习 / 学习进度 */
check('afternoon', {}, 800);
check('afternoon', { tab: 'study' }, 800);
check('afternoon', { tab: 'docs' }, 800);
check('afternoon', { tab: 'docs', k: 'code' }, 800);
check('afternoon', { tab: 'practice' }, 800);
check('afternoon', { tab: 'practice', k: 'db', d: '2' }, 400);
check('afternoon', { tab: 'practice', k: 'dfd', d: 'all', start: '1' }, 600);
check('afternoon', { tab: 'practice', w: '1', start: '1' }, 100);
check('afternoon', { tab: 'practice', rp: '2023-05-af', start: '1' }, 800);
check('afternoon', { tab: 'progress' }, 800);
const afHome = RK.router.routes.afternoon.render({});
['两阶段学习', '分阶段学习路线', '建议学习顺序', '考前速记 · 必背句式'].forEach(k => {
  if (!afHome.includes(k)) problems.push('下午题学习页缺少区块: ' + k);
});
const afStudy = RK.router.routes.afternoon.render({ tab: 'study' });
['第一阶段 · 考点精讲', '第二阶段 · 对应练习', 'SP-UML-08', 'SP-DB-08', 'SP-DFD-06', 'SP-DB-09', 'SP-ALG-08', '考点自测'].forEach(k => {
  if (!afStudy.includes(k)) problems.push('下午题考点精讲页缺少区块: ' + k);
});
const afDoc = RK.router.routes.afternoon.render({ tab: 'docs', k: 'dfd' });
['题型特征', '逐考点讲解与作答方法', '示例分析', '参考答案', '交卷前检查清单'].forEach(k => {
  if (!afDoc.includes(k)) problems.push('下午题讲解页缺少区块: ' + k);
});
const afPractice = RK.router.routes.afternoon.render({ tab: 'practice' });
['选择练习范围', '基础', '进阶', '冲刺', '重做下午错题', '用真题检验 · 下午卷逐题自评'].forEach(k => {
  if (!afPractice.includes(k)) problems.push('下午题练习页缺少内容: ' + k);
});
const afRealSelf2 = RK.router.routes.afternoon.render({ tab: 'practice', rp: '2023-05-af', start: '1' });
['逐题自评', '提交作答并查看参考答案', 'af-rs-total'].forEach(k => {
  if (!afRealSelf2.includes(k)) problems.push('下午真题自评页缺少内容: ' + k);
});
const afSession = RK.router.routes.afternoon.render({ tab: 'practice', k: 'dfd', d: 'all', start: '1' });
if (!afSession.includes('提交并查看参考答案') || !afSession.includes('data-af-ans')) {
  problems.push('下午题练习会话缺少作答 / 自评入口');
}

/* 下午题作答导出：题号 + 题目原文 + 我的作答 + 各问分值，三种格式结构一致 */
RK.store.set('afternoon_answers', {
  'AF-DFD-01': {
    id: 'AFA-check', ts: Date.now(), qid: 'AF-DFD-01',
    title: '学生选课系统数据流图', type: 'dfd', typeKey: 'dfd', difficulty: 1,
    score: 9, max: 15, rate: 0.6,
    answers: { 0: '学生、教务管理员', 1: '学籍库、课程库、选课库', 2: '输入流集合一致、输出流集合一致' }
  }
});
if (!RK.afternoonExport) {
  problems.push('下午题作答导出接口缺失');
} else {
  const afRows = RK.afternoonExport.rows();
  if (afRows.length !== 1) {
    problems.push('作答导出记录读取失败');
  } else {
    const afScope = RK.afternoonExport.scopeText(afRows.length, afRows.length);
    const afMd = RK.afternoonExport.build('md', afRows, afScope);
    const afTxt = RK.afternoonExport.build('txt', afRows, afScope);
    ['AF-DFD-01', '学生选课系统数据流图', '学籍库、课程库、选课库', '题目原文', '我的作答', '请逐问判断正误'].forEach(k => {
      if (!afMd.includes(k)) problems.push('Markdown 导出缺少内容: ' + k);
      if (!afTxt.includes(k)) problems.push('TXT 导出缺少内容: ' + k);
    });
    if (afMd.includes('参考答案')) problems.push('导出内容不应包含题库参考答案');
    if (!afMd.includes('（6 分）')) problems.push('Markdown 导出缺少各问分值');
    if (/（\d+）（\d+）/.test(afMd) || /（\d+ 分）（\d+ 分）/.test(afMd)) {
      problems.push('导出题干出现重复编号或分值');
    }
    let afJson;
    try { afJson = JSON.parse(RK.afternoonExport.build('json', afRows, afScope)); }
    catch (e) { problems.push('JSON 导出不可解析: ' + e.message); }
    if (afJson) {
      const item = afJson.items && afJson.items[0];
      if (!item || item.qid !== 'AF-DFD-01') problems.push('JSON 导出的题号不正确');
      if (!item || !item.background || !item.background.includes('学生通过终端提交选课申请')) {
        problems.push('JSON 导出缺少题目原文');
      }
      if (!item || !item.questions || item.questions[1].myAnswer !== '学籍库、课程库、选课库') {
        problems.push('JSON 导出缺少我的作答');
      }
    }
  }
}
const afExportPage = RK.router.routes.afternoon.render({ tab: 'progress' });
['导出作答结果及对应题目', 'data-af-export="md"', 'data-af-export="txt"',
  'data-af-export="json"', 'data-af-export="copy"', 'data-af-export-id="AF-DFD-01"'
].forEach(k => {
  if (!afExportPage.includes(k)) problems.push('下午题进度页缺少导出区块: ' + k);
});
RK.store.del('afternoon_answers');

check('practice', {}, 600);
check('practice', { m: 'os' }, 400);
check('practice', { r: '30' }, 400);
check('practice', { c: 'computer-system,network,database', n: '30' }, 400);

/* 真题题库：首页、按模块、整卷、浏览列表、单题 */
check('real', {}, 800);
check('real', { m: 'os' }, 400);
check('real', { p: '2020-11' }, 400);
check('real', { p: '2020-11', browse: '1' }, 400);
check('real', { m: 'multimedia' }, 300);
check('real', { m: 'os', browse: '1' }, 300);
check('real', { q: 'ZR-2020-11-001' }, 300);
check('real', { w: '1' }, 100);
check('real', { p: '2023-05' }, 400);
check('real', { p: '2024-05' }, 400);
check('real', { p: '2025-05', browse: '1' }, 200);
check('real', { s: '1', y: '2023,2024', t: 'morning', m: 'os,software-engineering', n: '20' }, 400);
const realHome = RK.router.routes.real.render({});
if (!realHome.includes('按模块浏览') || !realHome.includes('2020 年下半年') || !realHome.includes('2022 年下半年')) {
  problems.push('真题首页缺少模块/年份分类入口');
}
if (!realHome.includes('自选真题练习') || !realHome.includes('data-act="real-start"')) {
  problems.push('真题首页缺少自选真题练习筛选器');
}
if (!realHome.includes('data-scale="75"')) {
  problems.push('自选真题练习缺少 75 题档（上午卷满卷题量）');
}
if (!realHome.includes('2025 年') || !realHome.includes('待补')) {
  problems.push('真题首页缺少 2025/2026 待补年份');
}
const realOsList = RK.router.routes.real.render({ m: 'os', browse: '1' });
if (!realOsList.includes('#/real?q=ZR-') || !realOsList.includes('操作系统')) {
  problems.push('真题模块浏览页缺少单题链接或模块名');
}
const realOne = RK.router.routes.real.render({ q: 'ZR-2020-11-001' });
if (!realOne.includes('原题 1') || !realOne.includes('real-qbox')) {
  problems.push('真题单题练习渲染不完整');
}
const real2023 = RK.router.routes.real.render({ p: '2023-05' });
const real2023Count = real2023.match(/第 1 \/ (\d+) 题/);
if (!real2023Count || real2023Count[1] !== '75') {
  problems.push('2023 整卷题量不符：期望 75 题，实际 ' + (real2023Count ? real2023Count[1] : '未渲染'));
}
const realCustom = RK.router.routes.real.render({ s: '1', y: '2023,2024', t: 'morning', m: 'os,software-engineering', n: '20' });
const realCustomCount = realCustom.match(/第 1 \/ (\d+) 题/);
if (!realCustomCount || realCustomCount[1] !== '20') {
  problems.push('自选真题题量不符：期望 20 题（2023+2024 匹配池已超 20，按 20 题档截断），实际 ' + (realCustomCount ? realCustomCount[1] : '未渲染'));
}
const real75 = RK.router.routes.real.render({ s: '1', t: 'morning', n: '75' });
const real75Count = real75.match(/第 1 \/ (\d+) 题/);
if (!real75Count || real75Count[1] !== '75') {
  problems.push('自选真题 75 题档不符：期望 75 题（全库匹配池 445 题），实际 ' + (real75Count ? real75Count[1] : '未渲染'));
}
const real2025 = RK.router.routes.real.render({ p: '2025-05', browse: '1' });
if (!real2025.includes('#/real?q=ZR-2025-05-') || !real2025.includes('原题')) {
  problems.push('2025 上已入库套卷浏览页缺少题号链接或原题号提示');
}

/* 自选模块练习：题量按上午卷权重折算（7+6+7=20 → 30 × 20 / 75 = 8 题） */
const pracHomeHtml = RK.router.routes.practice.render({});
if (!pracHomeHtml.includes('自选模块练习')) {
  problems.push('练习首页缺少「自选模块练习」入口');
}
if (!pracHomeHtml.includes('data-act="combo-all"') || !pracHomeHtml.includes('data-act="combo-none"')) {
  problems.push('练习首页缺少自选模块的全选 / 全不选按钮');
}
const comboHtml = RK.router.routes.practice.render({ c: 'computer-system,network,database', n: '30' });
const comboCount = comboHtml.match(/第 1 \/ (\d+) 题/);
if (!comboCount || comboCount[1] !== '8') {
  problems.push('自选模块练习题量折算不符：期望 8 题，实际 ' + (comboCount ? comboCount[1] : '未渲染'));
}
check('exam', {}, 600);
check('exam', { tab: 'stages' }, 600);
check('exam', { tab: 'mocks' }, 600);
check('assessment', {}, 600);
check('review', {}, 300);
check('stats', {}, 500);

/* 收藏 / 重点：双键存储、卡片按钮与三维筛选（2026-12-09） */
RK.favorites.set('fav', 'OS-001', true);
RK.favorites.set('star', 'ZR-2020-11-001', true);
check('favorites', {}, 300);
check('favorites', { s: 'fav' }, 200);
check('favorites', { s: 'star', src: 'real' }, 100);
const favHtml = RK.router.routes.favorites.render({});
if (!favHtml.includes('OS-001') || !favHtml.includes('ZR-2020-11-001')) {
  problems.push('收藏 / 重点模块未汇总两个键的题目');
}
if (!RK.router.routes.favorites.render({ s: 'star', src: 'mock' }).includes('没有题目')) {
  problems.push('收藏 / 重点模块来源筛选未生效');
}
if (!RK.router.routes.practice.render({ m: 'os' }).includes('data-fav-toggle="fav"')) {
  problems.push('模拟题卡片缺少收藏按钮');
}
if (!RK.router.routes.real.render({ q: 'ZR-2020-11-001' }).includes('data-fav-toggle="star"')) {
  problems.push('真题卡片缺少重点按钮');
}
RK.favorites.remove('fav', 'OS-001');
RK.favorites.remove('star', 'ZR-2020-11-001');

['stage-1', 'mock-01', 'case-01', 'case-02', 'case-03', 'case-04'].forEach(id => check('exam', { p: id }, 500));
check('assessment', { p: 'stage-1' }, 500);

/* 测评与考试合并页：阶段测评 / 模拟考试通过页内标签切换；旧 assessment 深链保留但落到阶段测评 */
const stageHtml = RK.router.routes.exam.render({ tab: 'stages' });
const mocksHtml = RK.router.routes.exam.render({ tab: 'mocks' });
const legacyHtml = RK.router.routes.assessment.render({});
if (!stageHtml.includes('stats-tab active" href="#/exam?tab=stages"')) problems.push('阶段测评标签未高亮');
if (!stageHtml.includes('exam?tab=mocks')) problems.push('阶段测评标签缺少模拟考试页签');
if (!stageHtml.includes('exam?p=stage-1')) problems.push('阶段测评标签缺少 stage-1 入口');
if (stageHtml.includes('模拟考试（上午卷）')) problems.push('阶段测评标签不应列出模拟考试');
if (stageHtml.includes('下午卷（应用技术）')) problems.push('阶段测评标签不应列出下午卷');
if (!mocksHtml.includes('stats-tab active" href="#/exam?tab=mocks"')) problems.push('模拟考试标签未高亮');
if (!mocksHtml.includes('exam?p=mock-01') || !mocksHtml.includes('exam?p=case-01')) problems.push('模拟考试标签缺少模考 / 下午卷入口');
if (mocksHtml.includes('阶段一测评') || mocksHtml.includes('stage-1')) problems.push('模拟考试标签不应列出阶段测评');
if (!legacyHtml.includes('exam?p=stage-1') || legacyHtml.includes('模拟考试（上午卷）')) problems.push('assessment 旧深链未落到阶段测评标签');

/* 有错题时渲染一次，覆盖错因下拉与结论输入 */
RK.record.answer('CS-001', false, 3, [2, 0, 3, 1]);
check('review', {}, 800);

/* 真题错题集成错题本：错因建议、三态复习、统计与备份边界 */
const realQ = RK.real.get('ZR-2020-11-001');
RK.realRecord.answer(realQ, false, 0, realQ.options.map((_, i) => i));
if (!RK.realRecord.setNote('ZR-2020-11-001', {
  cause: '知识盲区', conclusion: '重做 Cache 地址映射题', stage: 'doing'
})) problems.push('真题错题 setNote 写入失败');
const rst = RK.realRecord.stats();
if (rst.total !== 1 || rst.stages.doing !== 1 || rst.causes['知识盲区'] !== 1) {
  problems.push('真题错因统计计数不符：' + JSON.stringify(rst));
}
if (!RK.causeAdvice('知识盲区').includes('精讲')) problems.push('错因自动建议缺失');
if (JSON.stringify(sandbox.__memory['rk_sd_wrong'] || '{}').includes('ZR-2020-11-001')) {
  problems.push('真题错题误入自编备份字段 rk_sd_wrong');
}
const realReviewHtml = RK.router.routes.review.render({});
['真题错题 · 重点管理', '结论建议', 'data-note-src="real"', 'data-stage="todo"',
  'data-stage="doing"', 'data-stage="done"', '错因统计', '真题错题（1）',
  '知识盲区', 'data-remove-real'].forEach(k => {
  if (!realReviewHtml.includes(k)) problems.push('错题本真题区块缺少: ' + k);
});
if (realReviewHtml.indexOf('真题错题 · 重点管理') > realReviewHtml.indexOf('自编待攻克清单')) {
  problems.push('错题本真题区块未置顶');
}

/* 错因自定义下拉：触发器 / 弹层 / 选项齐全，且已移除原生 select */
['data-cause-select', 'data-cause-toggle', 'aria-haspopup="listbox"',
  'role="listbox"', 'data-cause-value="all"', 'data-cause-value="知识盲区"',
  'cause-option is-selected'].forEach(k => {
  if (!realReviewHtml.includes(k)) problems.push('错因自定义下拉缺少: ' + k);
});
if (realReviewHtml.includes('<select data-filter-cause')) {
  problems.push('错因筛选仍使用原生 select');
}
const causeOptCount = (realReviewHtml.match(/data-cause-value="[^"]+"/g) || []).length;
if (causeOptCount < RK.CAUSES.length + 1) {
  problems.push('错因下拉选项不足：期望至少 ' + (RK.CAUSES.length + 1) + ' 项，实际 ' + causeOptCount);
}

/* 真题成绩分析：成绩落盘、折算分、模块拆分、建议与备份类别（2026-11-25） */
const scoreMeta = { mode: 'custom', paperKey: null,
  filter: { years: [2023], paperTypes: ['morning'], modules: ['os'], n: 0 } };
const scoreSession = {
  picked: { 0: 1, 1: 1, 2: 1 },
  list: [
    { id: 'V-1', module: 'os', answer: 1 },
    { id: 'V-2', module: 'os', answer: 0 },
    { id: 'V-3', module: 'network', answer: 1 }
  ]
};
const beforeAnswers = sandbox.__memory['rk_sd_answers'];
const beforeExams = sandbox.__memory['rk_sd_exams'];
const scoreRow = RK.realRecord.finishScore(scoreMeta, scoreSession);
if (scoreRow.score !== 50 || scoreRow.byModule.length !== 2) {
  problems.push('真题成绩折算分/模块拆分不符：' + JSON.stringify(scoreRow));
}
if (JSON.parse(sandbox.__memory['rk_sd_real_scores'] || '[]').length !== 1) {
  problems.push('真题成绩未落盘到 rk_sd_real_scores');
}
if (sandbox.__memory['rk_sd_answers'] !== beforeAnswers || sandbox.__memory['rk_sd_exams'] !== beforeExams) {
  problems.push('真题成绩写入改变了自编作答或成绩键');
}
/* 两次练习后才出现趋势图 */
RK.realRecord.finishScore(scoreMeta, scoreSession);
const osRealIds = RK.real.questions.filter(q => q.module === 'os').slice(0, 5).map(q => q.id);
const osAnswers = {};
osRealIds.forEach((id, i) => {
  osAnswers[id] = { right: i === 0 ? 1 : 0, wrong: i === 0 ? 0 : 4, last: false, ts: Date.now() };
});
sandbox.localStorage.setItem('rk_sd_real_answers', JSON.stringify(osAnswers));
const scoreHtml = RK.router.routes.stats.render({});
['真题成绩分析', '复习建议', '薄弱知识点', '复习优先级', '下次提升目标',
  'data-backup-key="realScores"', 'id="rs-line"', '真题成绩趋势',
  'rs-legend', 'data-drill=', '<th>用时</th>'].forEach(k => {
  if (!scoreHtml.includes(k)) problems.push('成绩分析页缺少真题分区内容: ' + k);
});
if (scoreRow.usedSec !== null) problems.push('无时间戳的成绩记录 usedSec 应为 null');
if (/undefined|NaN/.test(scoreHtml)) problems.push('真题成绩分析渲染出现 undefined/NaN');

/* 练习会话记录 + 四个页签渲染（2026-12-04） */
const psBank = RK.bank.morning.filter(q => q.module === 'os').slice(0, 5);
const psRows = [0, 1].map(k => ({
  id: 'PS-TEST-' + k, ts: Date.now() - k * 86400000, mode: 'm', title: '操作系统 · 专项练习',
  total: 5, answered: 5, correct: 2, usedSec: 120,
  items: psBank.map((q, i) => ({ id: q.id, ok: i < 2 }))
}));
sandbox.localStorage.setItem('rk_sd_practice_scores', JSON.stringify(psRows));
if (RK.record.practiceScoresAll().length !== 2) problems.push('练习会话记录未落盘到 rk_sd_practice_scores');
['real', 'practice', 'mock', 'unified'].forEach(tab => check('stats', { tab }, 800));
const practiceHtml = RK.router.routes.stats.render({ tab: 'practice' });
['练习成绩分析', '刷题数量', '正确率', '历史累计（自编作答）', 'data-ps="kind"', 'data-ps="module"',
  'data-ps-drill=', 'id="ps-line"', 'id="ps-kind-bars"', 'data-backup-key="practiceScores"',
  'data-backup-key="afternoonAnswers"',   'data-backup-key="afternoonRealAnswers"',
  'data-backup-key="afternoonRealScores"', 'data-backup-key="favorites"',
  'data-backup-key="stars"', '完整导出含全部'
].forEach(k => {
  if (!practiceHtml.includes(k)) problems.push('成绩分析页缺少练习分区内容: ' + k);
});
const unifiedHtml = RK.router.routes.stats.render({ tab: 'unified' });
['综合学习视图', '来源对照', '真题', '自编练习', '测评 / 模考', '近 8 周正确率趋势',
  '薄弱考点 TOP', '模块掌握度对照', '统一记录流', 'id="un-line"'
].forEach(k => {
  if (!unifiedHtml.includes(k)) problems.push('成绩分析页缺少综合视图内容: ' + k);
});
if (/undefined|NaN/.test(practiceHtml) || /undefined|NaN/.test(unifiedHtml)) {
  problems.push('练习 / 综合视图渲染出现 undefined/NaN');
}

/* 错题重做会话：两类题都提供「移出错题本」入口，非错题会话不出现（2026-12-09） */
const pracWrongHtml = RK.router.routes.practice.render({ w: '1' });
if (!pracWrongHtml.includes('移出错题本') || !pracWrongHtml.includes('data-remove-wrong')) {
  problems.push('模拟题错题重做会话缺少移出错题本入口');
}
const realWrongHtml = RK.router.routes.real.render({ w: '1' });
if (!realWrongHtml.includes('移出错题本') || !realWrongHtml.includes('data-remove-wrong')) {
  problems.push('真题错题重做会话缺少移出错题本入口');
}
if (RK.router.routes.practice.render({ r: '5' }).includes('data-remove-wrong')) {
  problems.push('非错题会话不应出现移出错题本入口');
}

/* 会话内移出后同步跳过该题：列表缩短、作答下标左移、正确 / 错误重算 */
const dropSession = RK.exercise.createSession('drop-test', [
  { id: 'D1', module: 'os', answer: 1, options: ['a', 'b'] },
  { id: 'D2', module: 'os', answer: 0, options: ['a', 'b'] },
  { id: 'D3', module: 'os', answer: 1, options: ['a', 'b'] }
], 'w', 'drop');
dropSession.picked = { 0: 1, 1: 1 };
dropSession.correct = 1;
dropSession.wrong = 1;
dropSession.idx = 1;
RK.exercise.drop(dropSession, 1);
if (dropSession.list.map(q => q.id).join(',') !== 'D1,D3') {
  problems.push('移出后会话题目列表不正确：' + dropSession.list.map(q => q.id).join(','));
}
if (dropSession.picked[0] !== 1 || dropSession.picked[1] !== undefined || dropSession.idx !== 1) {
  problems.push('移出后会话作答下标未同步左移');
}
if (dropSession.correct !== 1 || dropSession.wrong !== 0) {
  problems.push('移出后会话正确 / 错误计数未重算');
}

/* 孤儿错题（题号已不在题库）不进入列表、统计与回刷：两类待办清空时统计归零 */
sandbox.localStorage.setItem('rk_sd_wrong', JSON.stringify({
  'GHOST-MOCK-1': { count: 3, resolved: false, ts: Date.now() }
}));
sandbox.localStorage.setItem('rk_sd_real_wrong', JSON.stringify({
  'GHOST-REAL-1': { count: 1, stage: 'todo', ts: Date.now() }
}));
const emptyReviewHtml = RK.router.routes.review.render({});
[
  '<span class="kpi-label">待复习</span><span class="kpi-value">0 <small>题</small></span>',
  '<span class="kpi-label">自编待攻克</span><span class="kpi-value">0 <small>题</small></span>',
  '真题错题（0）', '模拟题错题（0）'
].forEach(k => {
  if (!emptyReviewHtml.includes(k)) problems.push('孤儿错题未从统计中排除: ' + k);
});
if (RK.realRecord.stats().total !== 0 || Object.keys(RK.record.validWrongAll()).length !== 0) {
  problems.push('孤儿错题仍计入有效错题统计');
}
const orphanBrush = RK.brush.stats();
if (orphanBrush.mastered !== 0 || orphanBrush.due !== 0 || orphanBrush.count !== 0) {
  problems.push('孤儿错题仍计入回刷统计');
}

/* 清空全部记录必须同时删除收藏 / 重点两个键 */
RK.store.set('favorites', [{ id: 'OS-001', ts: 1 }]);
RK.store.set('stars', [{ id: 'ZR-2020-11-001', ts: 1 }]);
RK.record.clearAll();
if (sandbox.localStorage.getItem('rk_sd_favorites') !== null ||
    sandbox.localStorage.getItem('rk_sd_stars') !== null) {
  problems.push('清空全部记录未删除收藏 / 重点键');
}
if (sandbox.localStorage.getItem('rk_sd_brush_logs') !== null) {
  problems.push('清空全部记录未删除回刷流水键');
}

/* 错题回刷独立维度：源头隔离 + 独立流水 + 新增页签（2026-12-24） */
const brushRealId = osRealIds[0];
const brushMockId = psBank[0].id;
RK.brush.setRule('curve', 7);
sandbox.localStorage.setItem('rk_sd_real_wrong', JSON.stringify({
  [brushRealId]: { count: 1, resolved: true, stage: 'done', brushCount: 0, brushRight: 0, brushLevel: 0, brushDueTs: 0 }
}));
sandbox.localStorage.setItem('rk_sd_wrong', JSON.stringify({
  [brushMockId]: { count: 1, resolved: true, brushCount: 0, brushRight: 0, brushLevel: 0, brushDueTs: 0 }
}));
const beforeBrushRealAns = sandbox.__memory['rk_sd_real_answers'] || null;
const beforeBrushMockAns = sandbox.__memory['rk_sd_answers'] || null;
const beforeBrushRealScores = sandbox.__memory['rk_sd_real_scores'] || null;
const beforeBrushPsScores = sandbox.__memory['rk_sd_practice_scores'] || null;
RK.realRecord.answer(RK.real.qIndex[brushRealId], true, 0, null, true);
RK.record.answer(brushMockId, false, 0, null, true);
const brushLogs = JSON.parse(sandbox.__memory['rk_sd_brush_logs'] || '[]');
if (brushLogs.length !== 2) problems.push('回刷作答未写入两条独立流水：' + brushLogs.length);
if (brushLogs[0] && (brushLogs[0].source !== 'real' || brushLogs[0].transition !== 'promoted' ||
    brushLogs[0].levelBefore !== 0 || brushLogs[0].levelAfter !== 1)) {
  problems.push('回刷流水阶梯/来源记录不符：' + JSON.stringify(brushLogs[0]));
}
if (brushLogs[1] && (brushLogs[1].source !== 'mock' || brushLogs[1].transition !== 'regressed' ||
    brushLogs[1].masteredAfter !== false)) {
  problems.push('回刷流水答错退回记录不符：' + JSON.stringify(brushLogs[1]));
}
if ((sandbox.__memory['rk_sd_real_answers'] || null) !== beforeBrushRealAns ||
    (sandbox.__memory['rk_sd_answers'] || null) !== beforeBrushMockAns) {
  problems.push('回刷作答仍污染了累计作答键');
}
const ba = RK.brush.analysis();
if (ba.overall.total !== 2 || ba.overall.right !== 1 || ba.overall.promoted !== 1 ||
    ba.overall.regressed !== 1 || ba.stats.count !== 2 || ba.stats.rate !== 0.5) {
  problems.push('回刷分析聚合不符：' + JSON.stringify({ overall: ba.overall, count: ba.stats.count }));
}
/* 回刷会话完成不落真题/练习成绩，非回刷会话仍落盘 */
const origMount = RK.exercise.mount;
let captured = null;
RK.exercise.mount = function (el, cfg) { captured = cfg; };
try {
  RK.router.routes.real.render({ b: '1' });
  RK.router.routes.real.mount({ addEventListener() {} }, { b: '1' });
  if (captured) captured.onFinish({ mode: 'b', list: [], picked: {}, correct: 0, wrong: 0 });
  else problems.push('真题回刷会话未进入答题引擎');
  captured = null;
  RK.router.routes.practice.render({ b: '1' });
  RK.router.routes.practice.mount({ addEventListener() {} }, { b: '1' });
  if (captured) captured.onFinish({ mode: 'b', list: [], picked: {}, correct: 0, wrong: 0 });
  else problems.push('自编回刷会话未进入答题引擎');
} finally {
  RK.exercise.mount = origMount;
}
if ((sandbox.__memory['rk_sd_real_scores'] || null) !== beforeBrushRealScores ||
    (sandbox.__memory['rk_sd_practice_scores'] || null) !== beforeBrushPsScores) {
  problems.push('回刷会话完成仍写入了真题/练习成绩记录');
}
/* 将第二条流水放在前一天，以覆盖按日趋势图分支 */
brushLogs[1].ts = Date.now() - 86400000;
sandbox.localStorage.setItem('rk_sd_brush_logs', JSON.stringify(brushLogs));
check('stats', { tab: 'brush' }, 800);
const brushHtml = RK.router.routes.stats.render({ tab: 'brush' });
['错题回刷分析', '累计回刷', '回刷正确率', '已掌握 / 待回刷', '掌握度变化', '来源分池对照',
  'id="bs-filter"', 'data-bs="source"', 'data-bs="module"', 'data-bs="range"',
  'id="bs-line"', 'id="bs-change-bars"', 'id="bs-module-bars"', 'id="bs-level-bars"',
  '逐题回刷明细', 'data-backup-key="brushLogs"', 'rk_sd_brush_logs', '答错退回', '巩固升阶'
].forEach(k => {
  if (!brushHtml.includes(k)) problems.push('错题回刷分析缺少: ' + k);
});
if (/undefined|NaN/.test(brushHtml)) problems.push('错题回刷分析渲染出现 undefined/NaN');
const reviewBrushHtml = RK.router.routes.review.render({});
if (!reviewBrushHtml.includes('href="#/stats?tab=brush"')) problems.push('错题本回刷卡缺少回刷分析入口');
try {
  RK.router.routes.stats.mount({ querySelector() { return null; }, querySelectorAll() { return []; }, addEventListener() {} }, { tab: 'brush' });
} catch (e) {
  problems.push('错题回刷分析挂载异常: ' + e.message);
}

/* 下午题：参考答案—关键词匹配。
 * 口径：关键词必须是对应参考答案（去空白后）的字面子串，否则用户写出答案仍判不中。
 * 同时拦截长度 <2、纯数字/单字等弱关键词（子串匹配下会大面积误命中）。 */
const afCfg = sandbox.window.RK_AFTERNOON || {};
const normKey = s => String(s == null ? '' : s).replace(/\s+/g, '');
function checkKeys(qid, subKey, keys, answer, where) {
  const a = normKey(answer);
  if (!a.trim()) {
    problems.push(where + ' 参考答案为空但配置了关键词（' + qid + '#' + subKey + '）');
    return;
  }
  (keys || []).forEach(k => {
    const s = normKey(k);
    if (!s) { problems.push(where + ' 存在空关键词（' + qid + '#' + subKey + '）'); return; }
    if (s.length < 2 || /^\d+$/.test(s)) {
      problems.push(where + ' 关键词过短/纯数字 "' + k + '"（' + qid + '#' + subKey + '）');
    }
    if (a.indexOf(s) < 0) {
      problems.push(where + ' 关键词 "' + k + '" 不是参考答案的字面子串（' + qid + '#' + subKey + '）');
    }
  });
}
/* 给分点：练习题按小问序号、真题按 blankId 索引 */
Object.keys(afCfg.scoreKeys || {}).forEach(qid => {
  const q = RK.getQuestion(qid) || (RK.real.qIndex && RK.real.qIndex[qid]);
  if (!q) { problems.push('给分点配置了不存在的题号 ' + qid); return; }
  const map = afCfg.scoreKeys[qid] || {};
  Object.keys(map).forEach(sub => {
    const isAf = !!(q.questions && q.questions[Number(sub)]);
    const blank = !isAf && (q.blanks || []).find(b => b.id === sub);
    if (!isAf && !blank) { problems.push('给分点 blank 不存在（' + qid + '#' + sub + '）'); return; }
    checkKeys(qid, sub, map[sub], isAf ? q.questions[Number(sub)].answer : blank.answerText, '给分点');
  });
});
/* 考点自测：关键词必须落在自测参考答案里，否则照抄参考答案也判不过 */
(afCfg.studyPoints ? afCfg.studyPoints.points : []).forEach(p => {
  if (!p.quiz) return;
  checkKeys(p.id, 'quiz', p.quiz.keys, p.quiz.a, '考点自测');
});

console.log('');
report(problems, [], '全部视图渲染通过', { errTitle: '' });
