/* 一键全检与统一基线摘要：node tools/check-all.js
 * 顺序运行全部校验脚本；任一项失败则本脚本退出码 1，但会跑完其余项便于一次定位。 */
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const baseline = require('./baseline');

const SCRIPTS = [
  ['check-data.js', []],
  ['check-real.js', []],
  ['check-content.js', []],
  ['check-media.js', []],
  ['check-coverage.js', ['--strict']],
  ['check-grading.js', []],
  ['check-render.js', []],
  ['check-version.js', []],
  ['check-intake.js', []],
  ['check-practice-cover.js', []],
  ['verify-backup.js', []],
  ['check-coverage-effective.js', []],
  ['check-docs.js', []]
];

const results = [];
SCRIPTS.forEach(([file, args]) => {
  const full = path.join(__dirname, file);
  if (!fs.existsSync(full)) return;
  const r = spawnSync(process.execPath, [full].concat(args), { stdio: 'inherit' });
  results.push({ file, ok: r.status === 0 });
});

console.log('\n统一基线（tools/baseline.js）：');
const b = baseline.collect();
baseline.summaryText(b).forEach(line => console.log('  · ' + line));
console.log('  逐卷 absent：' + Object.keys(b.real.gap.absentByPaper).map(k => k + ' ' + b.real.gap.absentByPaper[k]).join('、'));

console.log('\n校验汇总：');
results.forEach(r => console.log('  ' + (r.ok ? '√' : '×') + ' ' + r.file));
const failed = results.filter(r => !r.ok);
if (failed.length) {
  console.log('失败 ' + failed.length + ' 项：' + failed.map(r => r.file).join('、'));
  process.exitCode = 1;
} else {
  console.log('√ 全部 ' + results.length + ' 项通过');
}
