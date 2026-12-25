/* 周复盘数据草稿：node tools/weekly-diff.js <旧备份.json> <新备份.json>
 * 逐题作差输出新增打卡、作答增量、错题状态流转与成绩/回刷流水增量，供 docs/06 周复盘采用。 */
const fs = require('fs');
const path = require('path');

function read(p) {
  const obj = JSON.parse(fs.readFileSync(path.resolve(p), 'utf8'));
  if (!obj || typeof obj !== 'object') throw new Error('备份根节点应为对象：' + p);
  return obj;
}
const count = o => Array.isArray(o) ? o.length : (o && typeof o === 'object' ? Object.keys(o).length : 0);
const val = (o, k) => (o && typeof o === 'object' ? o[k] : undefined) || {};

const args = process.argv.slice(2);
if (args.length < 2) {
  console.log('用法：node tools/weekly-diff.js <旧备份.json> <新备份.json>');
  process.exit(1);
}
const oldB = read(args[0]);
const newB = read(args[1]);

const tasksOld = val(oldB, 'tasks');
const tasksNew = val(newB, 'tasks');
const newTasks = Object.keys(tasksNew).filter(k => tasksNew[k] && !tasksOld[k]);

function answerDelta(key) {
  const a = val(oldB, key);
  const b = val(newB, key);
  let right = 0, wrong = 0;
  Object.keys(b).forEach(id => {
    const r = Number(val(b, id).right) - Number(val(a, id).right || 0);
    const w = Number(val(b, id).wrong) - Number(val(a, id).wrong || 0);
    if (r > 0) right += r;
    if (w > 0) wrong += w;
  });
  return { right, wrong, total: right + wrong };
}
const mockA = answerDelta('answers');
const realA = answerDelta('realAnswers');

function wrongDelta(key) {
  const a = val(oldB, key);
  const b = val(newB, key);
  let added = 0, mastered = 0, brushAdd = 0;
  Object.keys(b).forEach(id => {
    const n = b[id] || {}, o = a[id] || {};
    if (!o || !Object.keys(o).length) added++;
    if (n.stage === 'done' && o.stage !== 'done') mastered++;
    brushAdd += Math.max(0, Number(n.brushCount || 0) - Number(o.brushCount || 0));
  });
  return { added, mastered, brushAdd };
}
const mockW = wrongDelta('wrong');
const realW = wrongDelta('realWrong');

const lines = [
  '## 周复盘数据草稿（自动作差）',
  '',
  '- 对比：`' + path.basename(args[0]) + '` → `' + path.basename(args[1]) + '`',
  '- 新打卡任务：' + newTasks.length + ' 项' + (newTasks.length ? '（' + newTasks.slice(0, 10).join('、') + (newTasks.length > 10 ? '…' : '') + '）' : ''),
  '- 自编作答增量：' + mockA.total + ' 题次（对 ' + mockA.right + ' / 错 ' + mockA.wrong + '）',
  '- 真题作答增量：' + realA.total + ' 题次（对 ' + realA.right + ' / 错 ' + realA.wrong + '）',
  '- 新增错题：自编 ' + mockW.added + '、真题 ' + realW.added + '；新标已掌握：自编 ' + mockW.mastered + '、真题 ' + realW.mastered,
  '- 回刷次数增量：自编 ' + mockW.brushAdd + '、真题 ' + realW.brushAdd +
    '；独立流水新增 ' + Math.max(0, count(val(newB, 'brushLogs')) - count(val(oldB, 'brushLogs'))) + ' 条',
  '- 成绩记录增量：真题 ' + Math.max(0, count(val(newB, 'realScores')) - count(val(oldB, 'realScores'))) +
    '、练习 ' + Math.max(0, count(val(newB, 'practiceScores')) - count(val(oldB, 'practiceScores'))) +
    '、测评模考 ' + Math.max(0, count(val(newB, 'exams')) - count(val(oldB, 'exams')))
];
console.log(lines.join('\n'));
