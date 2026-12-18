#!/usr/bin/env node
/**
 * 版本同步：全站 ?v= 一键升级 + 源码指纹留痕 + 重建文档 + 一致性校验。
 * 用法：node tools/sync-version.js [--stamp=YYYYMMDDa]
 *
 * 设计：index.html 的 core.js?v= 仍是全站唯一版本来源，不新增配置文件、不依赖 mtime。
 *   ① 全量替换 index.html 中的 ?v= 戳；
 *   ② 写入 <!-- src-hash: ... --> 源码指纹（受管源文件的内容哈希）；
 *   ③ 依次调用 build-docs.js / check-version.js。
 * check-version.js 复用本文件的 computeSourceHash()，据此发现“改了源码但忘 bump”。
 */
'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const cp = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const INDEX = path.join(ROOT, 'index.html');
const VERSION_RE = /core\.js\?v=([^"']+)/;
const STAMP_RE = /^<!-- src-hash: [0-9a-f]{64} -->\r?\n?/m;

/* 受管源文件：影响浏览器缓存的内容 + 文档源文件。
 * 不含生成的 HTML、工具脚本与 .codebuddy 工作记忆——改它们不需要刷缓存。 */
function managedFiles() {
  const out = [];
  function walkDir(abs, rel, mdOnly) {
    fs.readdirSync(abs, { withFileTypes: true }).forEach(function (e) {
      const a = path.join(abs, e.name), r = rel + '/' + e.name;
      if (e.isDirectory()) walkDir(a, r, mdOnly);
      else if (!mdOnly || /\.md$/i.test(e.name)) out.push(r);
    });
  }
  ['assets/js', 'assets/css', 'assets/img'].forEach(function (d) {
    const abs = path.join(ROOT, d);
    if (fs.existsSync(abs)) walkDir(abs, d, false);
  });
  const docs = path.join(ROOT, 'docs');
  if (fs.existsSync(docs)) walkDir(docs, 'docs', true);
  if (fs.existsSync(path.join(ROOT, 'favicon.ico'))) out.push('favicon.ico');
  out.push('index.html');
  return out.sort();
}

/* 内容哈希：文本统一换行后按 UTF-8 计入，图片按原始字节；index.html 先剔除指纹行避免自引用。 */
function computeSourceHash(indexText) {
  const h = crypto.createHash('sha256');
  managedFiles().forEach(function (rel) {
    let data;
    if (rel === 'index.html') {
      const s = (indexText === undefined ? fs.readFileSync(INDEX, 'utf8') : indexText).replace(STAMP_RE, '');
      data = Buffer.from(s.replace(/\r\n/g, '\n'), 'utf8');
    } else {
      data = fs.readFileSync(path.join(ROOT, rel));
      if (/\.(js|css|md|html|svg|txt)$/i.test(rel)) {
        data = Buffer.from(data.toString('utf8').replace(/\r\n/g, '\n'), 'utf8');
      }
    }
    h.update(rel.replace(/\\/g, '/') + '\0', 'utf8');
    h.update(data);
    h.update('\0');
  });
  return h.digest('hex');
}

function todayStamp() {
  const d = new Date(), p = function (n) { return String(n).padStart(2, '0'); };
  return '' + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate());
}

function incLetters(s) {
  const a = s.split('').map(function (c) { return c.charCodeAt(0) - 97; });
  let i = a.length - 1, carry = true;
  while (carry && i >= 0) {
    a[i]++;
    if (a[i] > 25) { a[i] = 0; i--; } else carry = false;
  }
  if (carry) a.unshift(0);
  return a.map(function (n) { return String.fromCharCode(97 + n); }).join('');
}

function nextVersion(cur, today, forced) {
  if (forced) return forced;
  const m = /^(\d{8})([a-z]+)$/.exec(cur || '');
  if (!m) return today + 'a';
  if (m[1] > today) throw new Error('当前版本 ' + cur + ' 晚于本机日期 ' + today + '，请用 --stamp 指定');
  return m[1] < today ? today + 'a' : m[1] + incLetters(m[2]);
}

function apply(next) {
  const html = fs.readFileSync(INDEX, 'utf8');
  const cur = (VERSION_RE.exec(html) || [])[1] || '';
  if (!cur) throw new Error('index.html 缺少 core.js?v= 单一来源');
  let out = html.replace(/\?v=[^"'\s&]+/g, '?v=' + next).replace(STAMP_RE, '');
  if (out.indexOf('</head>') < 0) throw new Error('index.html 缺少 </head>');
  const hash = computeSourceHash(out);
  out = out.replace('</head>', '<!-- src-hash: ' + hash + ' -->\n</head>');
  fs.writeFileSync(INDEX, out, 'utf8');
  return { old: cur, next: next, hash: hash, files: managedFiles().length };
}

function main() {
  const args = process.argv.slice(2);
  let forced = '';
  args.forEach(function (a) { if (a.indexOf('--stamp=') === 0) forced = a.slice(8); });
  if (forced && !/^[A-Za-z0-9._-]+$/.test(forced)) throw new Error('--stamp 只能含字母、数字、点、下划线与连字符');

  const html = fs.readFileSync(INDEX, 'utf8');
  const cur = (VERSION_RE.exec(html) || [])[1] || '';
  const next = nextVersion(cur, todayStamp(), forced);
  const r = apply(next);
  console.log('版本 ' + r.old + ' → ' + r.next + '；源码指纹 ' + r.hash.slice(0, 12) +
    '…（' + r.files + ' 个受管文件）');
  console.log('重建文档…');
  cp.execFileSync(process.execPath, [path.join(__dirname, 'build-docs.js')], { cwd: ROOT, stdio: 'inherit' });
  console.log('校验…');
  cp.execFileSync(process.execPath, [path.join(__dirname, 'check-version.js')], { cwd: ROOT, stdio: 'inherit' });
}

if (require.main === module) main();

module.exports = {
  ROOT: ROOT, INDEX: INDEX, VERSION_RE: VERSION_RE, STAMP_RE: STAMP_RE,
  managedFiles: managedFiles, computeSourceHash: computeSourceHash,
  nextVersion: nextVersion, todayStamp: todayStamp
};
