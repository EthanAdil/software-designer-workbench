/* 文档漂移校验：node tools/check-docs.js
 * 校验开发任务清单档案（年/月案卷 + 总目录）、章节编号、卷内目录、全量索引锚点、交叉引用、当前基线数字一致性。 */
const fs = require('fs');
const path = require('path');
const baseline = require('./baseline');
const { root, report } = require('./vm-sandbox');

const pDir = path.join(root, 'docs/平台开发');
const aDir = path.join(root, 'docs/档案');
const plan = fs.readFileSync(path.join(pDir, '当前任务计划.md'), 'utf8');
const list = fs.readFileSync(path.join(pDir, '开发任务清单.md'), 'utf8');
const catalog = fs.readFileSync(path.join(aDir, '档案总目录.md'), 'utf8');
const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
const errors = [];
const warnings = [];

function slug(s) {
  return s.toLowerCase().replace(/[（）()·：:，,、。.\/|~；;]/g, '')
    .replace(/\s+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
}

/* 收集年/月案卷文件（docs/档案/YYYY/MM/开发任务清单-YYYY-MM.md） */
const volumes = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/^开发任务清单-\d{4}-\d{2}\.md$/.test(entry.name)) {
      const m = entry.name.match(/^开发任务清单-(\d{4})-(\d{2})\.md$/);
      volumes.push({ rel: path.relative(aDir, full).replace(/\\/g, '/'), year: m[1], month: m[2], text: fs.readFileSync(full, 'utf8') });
    }
  }
}
walk(aDir);
volumes.sort((a, b) => a.rel.localeCompare(b.rel));
if (!volumes.length) errors.push('未找到年/月案卷文件');

/* 1. 章节编号唯一且连续（跨全部案卷） */
const heads = [];
const headByNum = {};
volumes.forEach(v => {
  const vHeads = [...v.text.matchAll(/^### (2\.\d+)\s+(.+)$/gm)].map(m => ({ num: m[1], title: m[2].trim(), file: v.rel, anchor: '' }));
  vHeads.forEach(h => { h.anchor = slug(h.num + ' ' + h.title); });
  for (let i = 1; i < vHeads.length; i++) {
    if (Number(vHeads[i].num.split('.')[1]) <= Number(vHeads[i - 1].num.split('.')[1])) {
      errors.push('案卷 ' + v.rel + ' 内件号未升序：' + vHeads[i - 1].num + ' → ' + vHeads[i].num);
    }
  }
  vHeads.forEach(h => {
    if (headByNum[h.num]) errors.push('归档章节编号重复：' + h.num);
    headByNum[h.num] = h;
    heads.push(h);
  });
});
const nums = heads.map(h => Number(h.num.split('.')[1])).sort((a, b) => a - b);
for (let i = 0; i < nums.length; i++) {
  if (nums[i] !== i + 1) { errors.push('归档编号不连续：期望 2.' + (i + 1) + '，实际 2.' + nums[i]); break; }
}
if (!catalog.includes('### 2.0 ')) errors.push('档案总目录缺少 2.0 全量归档索引');

/* 2. 各卷案卷封面与卷内目录覆盖且锚点一致 */
let tocRowsTotal = 0;
volumes.forEach(v => {
  const volNo = 'DA-' + v.year + '-' + v.month;
  if (!v.text.includes('| 案卷号 | ' + volNo + ' |')) errors.push('案卷封面编号缺失或不匹配：' + v.rel);
  const tocStart = v.text.indexOf('## 卷内目录');
  const tocEnd = v.text.indexOf('## 卷内正文');
  if (tocStart < 0 || tocEnd < 0) { errors.push('卷内目录或卷内正文标题缺失：' + v.rel); return; }
  const tocSection = v.text.slice(tocStart, tocEnd);
  const tocRows = [...tocSection.matchAll(/^\| (2\.\d+) \| (.+?) \| (.+?) \| \[跳转\]\(#([^)]+)\) \|/gm)];
  tocRowsTotal += tocRows.length;
  const found = {};
  tocRows.forEach(m => {
    const [num, title, , anchor] = [m[1], m[2], m[3], m[4]];
    const h = headByNum[num];
    if (!h || h.file !== v.rel) errors.push('卷内目录指向他卷或不存在的件：' + v.rel + ' / ' + num);
    else {
      if (title !== h.title) errors.push('卷内目录题名与正文不一致：' + v.rel + ' / ' + num);
      if (anchor !== h.anchor) errors.push('卷内目录锚点与标题不一致：' + v.rel + ' / ' + num);
    }
    if (found[num]) errors.push('卷内目录重复登记：' + v.rel + ' / ' + num);
    found[num] = true;
  });
  heads.filter(h => h.file === v.rel).forEach(h => {
    if (!found[h.num]) errors.push('卷内目录漏登件：' + v.rel + ' / ' + h.num);
  });
});

/* 3. 档案总目录 2.0 全量索引覆盖全部章节且锚点一致 */
const idxSection = catalog.slice(catalog.indexOf('### 2.0 '), catalog.indexOf('## 三、'));
const idxRows = [...idxSection.matchAll(/^\| (2\.\d+) \| (.+?) \| (DA-\d{4}-\d{2}) \| \[跳转\]\(([^)]+)\) \|/gm)];
const idxNums = {};
idxRows.forEach(m => {
  const num = m[1];
  idxNums[num] = true;
  const h = headByNum[num];
  const expected = h ? h.file + '#' + h.anchor : '';
  if (!h) errors.push('2.0 索引指向不存在的章节：' + num);
  else {
    if (m[2] !== h.title) errors.push('2.0 索引题名与正文不一致：' + num);
    if (m[3] !== 'DA-' + h.file.match(/(\d{4}-\d{2})/)[1]) errors.push('2.0 索引案卷号与所在卷不一致：' + num);
    if (m[4] !== expected) errors.push('2.0 索引锚点与所在卷不一致：' + num + '，期望 ' + expected);
  }
});
heads.forEach(h => { if (!idxNums[h.num]) errors.push('2.0 索引漏登章节：' + h.num); });
if (idxRows.length !== heads.length) warnings.push('2.0 索引行数 ' + idxRows.length + ' 与归档章节数 ' + heads.length + ' 不一致');

/* 4. 总目录与开发任务清单总索引均登记全部案卷 */
volumes.forEach(v => {
  if (!catalog.includes('](' + v.rel + ')')) errors.push('档案总目录漏登案卷：' + v.rel);
  if (!list.includes('](../档案/' + v.rel + ')')) errors.push('开发任务清单案卷目录漏登案卷：' + v.rel);
});

/* 5. 当前任务计划对 2.x 的交叉引用必须存在，且不再指向旧单文件锚点 */
const refs = new Set([...plan.matchAll(/(?:见|见开发任务清单|清单)\s*2\.(\d{1,3})/g)].map(m => '2.' + m[1]));
refs.forEach(r => { if (r !== '2.0' && !headByNum[r]) errors.push('当前任务计划引用了不存在的归档节：' + r); });
const staleLinks = [...plan.matchAll(/开发任务清单\.md#[^)\s]+/g)];
if (staleLinks.length) errors.push('当前任务计划仍指向拆分前的单文件锚点：' + staleLinks.length + ' 处');

/* 6. 本地 Markdown 链接目标文件存在性（含档案文档内部锚点一致性） */
const ourDocs = new Set([
  path.join(aDir, '档案总目录.md'), path.join(pDir, '开发任务清单.md'), path.join(pDir, '当前任务计划.md'),
  ...volumes.map(v => path.join(aDir, v.rel))
]);
const anchorIndex = {};
[path.join(aDir, '档案总目录.md'), path.join(pDir, '开发任务清单.md'), path.join(pDir, '当前任务计划.md'),
  ...volumes.map(v => path.join(aDir, v.rel))].forEach(f => {
  const t = fs.readFileSync(f, 'utf8');
  anchorIndex[f] = new Set([...t.matchAll(/^#{1,6}\s+(.+)$/gm)].map(m => slug(m[1])));
});
[path.join(aDir, '档案总目录.md'), ...volumes.map(v => path.join(aDir, v.rel))].forEach(f => {
  const t = fs.readFileSync(f, 'utf8');
  for (const m of t.matchAll(/\]\(([^)]+)\)/g)) {
    const link = m[1];
    if (/^(https?:|#)/.test(link)) continue;
    const [rel, anchor] = link.split('#');
    const target = path.resolve(path.dirname(f), rel);
    if (!fs.existsSync(target)) { errors.push('断链：' + path.relative(root, f) + ' → ' + link); continue; }
    if (anchor && ourDocs.has(target) && !anchorIndex[target].has(anchor)) {
      errors.push('锚点不存在：' + path.relative(root, f) + ' → ' + link);
    }
  }
});

/* 7. 基线数字与脚本实测一致 */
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
console.log('  · 案卷 ' + volumes.length + ' 卷 · 归档章节 ' + heads.length + '（2.0~2.' + nums[nums.length - 1] + '）· 卷内目录 ' + tocRowsTotal + ' 行 · 2.0 索引 ' + idxRows.length + ' 行 · 交叉引用 ' + refs.size + ' 处');
console.log('  · 基线：真题 ' + b.real.total + ' / 缺口 ' + b.real.gap.answerable + ' = absent ' + b.real.gap.absent + ' + 隐藏 ' + b.real.gap.hidden);
report(errors, warnings, '√ 案卷编号、卷内目录、全量索引、锚点、交叉引用与实测基线一致');
