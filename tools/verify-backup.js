/* 备份键一致性与恢复演练：node tools/verify-backup.js
 * 1) RK.KEYS 与 BACKUP_CATEGORIES 一一对应（theme 为界面偏好，不进备份）
 * 2) clearAll 覆盖全部非主题键
 * 3) 全量导出 → 解析 → 清空 → 逐类恢复 → 再导出比对，验证跨设备恢复完整性
 * 4) 若传入备份 JSON 路径，则按该文件逐类校验结构与条数（只读，不写本机） */
const fs = require('fs');
const path = require('path');
const { createSandbox, load, jsFiles, report } = require('./vm-sandbox');

const sandbox = createSandbox(true);
load(sandbox, [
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
    .map(f => 'assets/js/' + f)));

const RK = sandbox.window.RK;
const errors = [];
const categories = (RK.backup && RK.backup.categories) || [];
const catStores = categories.map(c => c.store);
const keyStores = Object.keys(RK.KEYS).filter(k => k !== 'theme').map(k => RK.KEYS[k]);

catStores.forEach(s => { if (keyStores.indexOf(s) < 0) errors.push('备份类别缺少 KEYS 声明：' + s); });
keyStores.forEach(s => { if (catStores.indexOf(s) < 0) errors.push('KEYS 缺少备份类别：' + s); });

/* 全量样例写入 → 导出 → 解析 → clearAll → 逐类恢复 → 再导出比对 */
const sample = {};
categories.forEach(c => {
  sample[c.store] = c.type === 'array'
    ? [{ id: 'sample-1', ts: 1 }]
    : { 'sample-1': { right: 1, wrong: 0 } };
  RK.store.set(c.store, sample[c.store]);
});
const payload = RK.backup.build(categories.map(c => c.key));
const text = JSON.stringify(payload);
const parsed = RK.backup.parse(text);
if (parsed.error) errors.push('备份解析失败：' + parsed.error);
RK.record.clearAll();
let left = 0;
keyStores.forEach(s => { if (RK.store.get(s, null) !== null) { left++; errors.push('clearAll 未清理：' + s); } });
parsed.keys.forEach(key => {
  const cat = categories.find(c => c.key === key);
  RK.store.set(cat.store, parsed.data[key]);
});
const restored = RK.backup.build(categories.map(c => c.key));
const stripTs = o => {
  const c = JSON.parse(JSON.stringify(o));
  delete c.exportedAt;
  delete c._meta.exportedAt;
  return c;
};
if (JSON.stringify(stripTs(restored)) !== JSON.stringify(stripTs(payload))) {
  errors.push('恢复后全量导出与原件不一致');
}

/* 可选：核对外部备份文件 */
const arg = process.argv[2];
let fileInfo = '';
if (arg) {
  const full = path.resolve(arg);
  const extParsed = RK.backup.parse(fs.readFileSync(full, 'utf8'));
  if (extParsed.error) errors.push('外部备份解析失败：' + extParsed.error);
  else fileInfo = ' · 外部备份类别 ' + extParsed.keys.length + ' 类（' + (extParsed.meta ? 'v' + extParsed.meta.version : 'v1') + '）';
}

console.log('备份键与恢复演练：');
console.log('  · KEYS 数据键 ' + keyStores.length + ' / 备份类别 ' + categories.length +
  '（theme 为界面偏好，不进备份）' + fileInfo);
console.log('  · 全量导出 → 解析 → 清空 → 逐类恢复 → 再导出：' +
  (errors.length ? '存在错误' : '逐类一致'));
report(errors, [], '√ 备份键一一对应，恢复演练通过');
