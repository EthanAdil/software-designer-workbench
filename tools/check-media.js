/* ==========================================================================
 * check-media.js —— 看图题媒体文件校验
 * 1) 扫描 real / bank 数据文件里的图片引用（img / src 字段）
 * 2) 校验路径为站内相对路径、文件存在、单张体积与总量上限
 * 用法：node tools/check-media.js
 * ========================================================================== */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DIRS = ['assets/js/real', 'assets/js/bank'];
const MAX_FILE = 400 * 1024;          /* 单张 400 KB */
const MAX_TOTAL = 30 * 1024 * 1024;   /* 合计 30 MB */

const REF = /["']?(?:img|src)["']?\s*:\s*["']([^"']+)["']/g;

let refs = 0;
let total = 0;
const errors = [];
const seen = new Set();

DIRS.forEach(dir => {
  const abs = path.join(ROOT, dir);
  if (!fs.existsSync(abs)) return;
  fs.readdirSync(abs).filter(f => /\.js$/.test(f)).forEach(f => {
    const text = fs.readFileSync(path.join(abs, f), 'utf8');
    let m;
    while ((m = REF.exec(text)) !== null) {
      const ref = m[1];
      if (!/\.(png|jpe?g|webp|svg|gif)$/i.test(ref)) continue;   /* 只校验图片 */
      refs += 1;
      const key = dir + '/' + f + ' -> ' + ref;
      if (seen.has(key)) continue;
      seen.add(key);
      if (/^(?:[a-z]+:)?\/\//i.test(ref) || ref.indexOf('..') >= 0 || /^[\\/]/.test(ref)) {
        errors.push(dir + '/' + f + '：媒体路径必须为站内相对路径：' + ref);
        continue;
      }
      const file = path.join(ROOT, ref);
      if (!fs.existsSync(file)) {
        errors.push(dir + '/' + f + '：媒体文件不存在：' + ref);
        continue;
      }
      const size = fs.statSync(file).size;
      total += size;
      if (size > MAX_FILE) errors.push(ref + '：单张超过 ' + Math.round(MAX_FILE / 1024) + ' KB（实际 ' + Math.round(size / 1024) + ' KB）');
    }
  });
});

console.log('媒体引用：' + refs + ' 处，去重文件合计 ' + (total / 1024 / 1024).toFixed(2) + ' MB');
if (total > MAX_TOTAL) errors.push('媒体总量超过 ' + Math.round(MAX_TOTAL / 1024 / 1024) + ' MB');

if (errors.length) {
  console.log('\n错误：');
  errors.forEach(e => console.log('  × ' + e));
  process.exit(1);
}
console.log('\n媒体校验通过');
