/* 文档漂移校验：node tools/check-docs.js
 * 校验两份平台开发文档的章节编号、2.0 全量索引与锚点、交叉引用、当前基线数字一致性。 */
const fs = require('fs');
const path = require('path');
const baseline = require('./baseline');
const { root, report } = require('./vm-sandbox');

const pDir = path.join(root, 'docs/平台开发');
const plan = fs.readFileSync(path.join(pDir, '当前任务计划.md'), 'utf8');
const list = fs.readFileSync(path.join(pDir, '开发任务清单.md'), 'utf8');
const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
const errors = [];
const warnings = [];

function slug(s) {
  return s.toLowerCase().replace(/[（）()·：:，,、。.\/|~；;]/g, '')
    .replace(/\s+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
}

/* 1. 章节编号唯一且连续 */
const heads = [...list.matchAll(/^### (2\.\d+)\s+(.+)$/gm)].map(m => ({ num: m[1], title: m[2].trim() }));
const seen = {};
heads.forEach(h => {
  if (seen[h.num]) errors.push('归档章节编号重复：' + h.num);
  seen[h.num] = h;
});
const nums = heads.map(h => Number(h.num.split('.')[1])).sort((a, b) => a - b);
for (let i = 0; i < nums.length; i++) {
  if (nums[i] !== i) { errors.push('归档编号不连续：期望 2.' + i + '，实际 2.' + nums[i]); break; }
}

/* 2. 2.0 索引覆盖全部章节且锚点一致 */
const idxSection = list.slice(list.indexOf('### 2.0 '), list.indexOf('### 2.1 '));
const idxRows = [...idxSection.matchAll(/^\| (2\.\d+) \| (.+?) \| \[跳转\]\(开发任务清单\.md#([^)]+)\)/gm)];
const idxNums = {};
idxRows.forEach(m => {
  idxNums[m[1]] = true;
  const h = seen[m[1]];
  if (!h) errors.push('索引指向不存在的章节：' + m[1]);
  else if (m[3] !== slug(m[1] + ' ' + h.title)) errors.push('索引锚点与标题不一致：' + m[1]);
});
heads.filter(h => h.num !== '2.0').forEach(h => {
  if (!idxNums[h.num]) errors.push('2.0 索引漏登章节：' + h.num);
});
if (idxRows.length !== heads.length - 1) {
  warnings.push('2.0 索引行数 ' + idxRows.length + ' 与归档章节数 ' + (heads.length - 1) + ' 不一致');
}

/* 3. 当前任务计划对 2.x 的交叉引用必须存在 */
const refs = new Set([...plan.matchAll(/(?:见|见开发任务清单|清单)\s*2\.(\d{1,3})/g)].map(m => '2.' + m[1]));
refs.forEach(r => { if (!seen[r]) errors.push('当前任务计划引用了不存在的归档节：' + r); });

/* 4. 基线数字与脚本实测一致 */
const b = baseline.collect();
const top = plan.slice(0, plan.indexOf('## 一、')).replace(/\*/g, '').replace(/`/g, '');
const required = [
  [new RegExp('真题可作答 ' + b.real.total + ' 题 / ' + b.real.papers + ' 套卷'), '当前任务计划基线题量/套卷'],
  [new RegExp('可作答缺口 ' + b.real.gap.answerable + ' = 数据文件 absent ' + b.real.gap.absent), '当前任务计划缺口三列'],
  [new RegExp('四段解析 ' + b.real.total + '/' + b.real.total + '；数据文件内 ' + b.real.explanations), '当前任务计划解析数']
];
required.forEach(([re, label]) => {
  if (!re.test(top)) errors.push(label + '与实测不一致，期望匹配 ' + re);
});
const stale = ['1253 题', '52 道未入库大题', '见 2.94'];
stale.forEach(s => { if (plan.indexOf(s) >= 0) errors.push('当前任务计划仍含过时表述：' + s); });
if (list.indexOf('当前基线数据（可用') >= 0) errors.push('开发任务清单第一章仍保留旧「当前基线数据」块');
[String(b.real.total), String(b.real.morning), String(b.real.gap.answerable), String(b.mock.morning)].forEach(n => {
  if (readme.indexOf(n) < 0) errors.push('README 缺少当前基线数字：' + n);
});

console.log('文档漂移校验：');
console.log('  · 归档章节 ' + heads.length + '（2.0~2.' + nums[nums.length - 1] + '）· 2.0 索引 ' + idxRows.length + ' 行 · 交叉引用 ' + refs.size + ' 处');
console.log('  · 基线：真题 ' + b.real.total + ' / 缺口 ' + b.real.gap.answerable + ' = absent ' + b.real.gap.absent + ' + 隐藏 ' + b.real.gap.hidden);
report(errors, warnings, '√ 文档编号、索引、锚点、交叉引用与实测基线一致');
