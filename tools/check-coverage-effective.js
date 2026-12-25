/* 有效覆盖矩阵：node tools/check-coverage-effective.js
 * 不是只看「有没有题」，而是按 题量 × 核对等级 × 题型 × 近三年 暴露薄弱模块。
 * 有效度 = Σ(权重 crosschecked 1 / single-source 0.7 / recalled 0.5 × 非纯文本 1.2)。 */
const baseline = require('./baseline');
const { report } = require('./vm-sandbox');

const b = baseline.collect();
const rows = b.real.byModule;
const errors = [];
const warnings = [];

const pad = (s, n) => String(s).padEnd(n, ' ');
console.log('有效覆盖矩阵（按模块）：');
console.log(pad('模块', 14) + pad('题量', 6) + pad('已核对', 7) + pad('单源', 6) + pad('回忆', 6) +
  pad('图/表/码', 9) + pad('近三年', 7) + '有效度');
Object.keys(rows).forEach(k => {
  const r = rows[k];
  console.log(pad(r.name, 14) + pad(r.total, 6) + pad(r.crosschecked, 7) + pad(r.single, 6) +
    pad(r.recalled, 6) + pad(r.figure + '/' + r.table + '/' + r.code, 9) + pad(r.recent, 7) + r.effective);
  if (!r.total) errors.push('模块无真题：' + r.name);
  if (r.total < 10) warnings.push('低样本模块（<10 题）：' + r.name + ' ' + r.total + ' 题');
  if (r.recent < 5) warnings.push('近三年覆盖偏薄（<5 题）：' + r.name + ' ' + r.recent + ' 题');
});
const total = Object.keys(rows).reduce((a, k) => a + rows[k].total, 0);
const cc = Object.keys(rows).reduce((a, k) => a + rows[k].crosschecked, 0);
const recent = Object.keys(rows).reduce((a, k) => a + rows[k].recent, 0);
console.log('合计：题量 ' + total + ' · 已核对 ' + cc + '（' + (cc / total * 100).toFixed(1) + '%）· 近三年 ' + recent);
report(errors, warnings, '√ 有效覆盖矩阵已输出（低样本模块以提示暴露，不阻断）');
