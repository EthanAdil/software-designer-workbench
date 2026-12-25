#!/usr/bin/env node
/**
 * 版本同步：入口 ?v= 一键升级 + 入口源码指纹 + 文档按需重建 + 一致性校验。
 * 用法：node tools/sync-version.js [--stamp=YYYYMMDDa] [--with-docs]
 * --with-docs：追加重建 19 篇文档 HTML（改过 docs/*.md 时使用），实现全站一步同步
 *
 * 设计：index.html 的 core.js?v= 是入口资源唯一版本来源；文档使用独立内容戳，
 * 二者互不牵连。不新增配置文件、不依赖 mtime。
 *   ① 全量替换 index.html 中的 ?v= 戳；
 *   ② 写入 <!-- src-hash: ... --> 入口源码指纹（受管源文件的内容哈希）；
 *   ③ 文档戳由 build-docs.js 单独维护，本脚本不触碰；改过 docs/*.md 时手动重建；
 *   ④ 调用 check-version.js 校验两组戳。
 * check-version.js 复用本文件的 computeSourceHash / computeDocsHash，发现“改了源码但忘 bump”。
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

/* 入口源文件：影响 index.html 浏览器缓存的内容。docs 源 md 不在其列——
 * 改文档不应升入口版本戳，文档有独立的内容戳。 */
function managedFiles() {
  const out = [];
  function walkDir(abs, rel) {
    fs.readdirSync(abs, { withFileTypes: true }).forEach(function (e) {
      const a = path.join(abs, e.name), r = rel + '/' + e.name;
      if (e.isDirectory()) walkDir(a, r);
      else out.push(r);
    });
  }
  ['assets/js', 'assets/css', 'assets/img'].forEach(function (d) {
    const abs = path.join(ROOT, d);
    if (fs.existsSync(abs)) walkDir(abs, d);
  });
  if (fs.existsSync(path.join(ROOT, 'favicon.ico'))) out.push('favicon.ico');
  out.push('index.html');
  return out.sort();
}

/* 文档共享资源：生成模板与文档页直接引用的样式/图标（供全量指纹 computeDocsHash 使用）。
 * 单篇 ?v= 戳仅由该篇 md 决定，样式/图标/脚本变化都不动戳，与入口版本互不牵连。 */
function docsSharedFiles() {
  return [
    'assets/css/main.css',
    'assets/css/doc.css',
    'assets/img/favicon.svg',
    'assets/img/favicon-32x32.png',
    'assets/img/apple-touch-icon.png',
    'favicon.ico'
  ];
}
function docsManagedFiles() {
  const out = docsSharedFiles();
  const docs = path.join(ROOT, 'docs');
  function walk(abs, rel) {
    fs.readdirSync(abs, { withFileTypes: true }).forEach(function (e) {
      const a = path.join(abs, e.name), r = rel + '/' + e.name;
      if (e.isDirectory()) walk(a, r);
      else if (/\.md$/i.test(e.name)) out.push(r);
    });
  }
  if (fs.existsSync(docs)) walk(docs, 'docs');
  return out.sort();
}

/* 当前已生成文档的版本戳：取首篇 HTML 中的任一 ?v= 即可（全篇同戳）。 */
function currentDocsVersion() {
  const dir = path.join(ROOT, 'docs');
  const list = fs.readdirSync(dir).filter(function (f) { return /\.html$/i.test(f); }).sort();
  if (!list.length) return '';
  const h = fs.readFileSync(path.join(dir, list[0]), 'utf8');
  const m = /[?&]v=([^"'\s&]+)/.exec(h);
  return m ? m[1] : '';
}

/* 内容哈希：文本统一换行后按 UTF-8 计入，图片按原始字节；index.html 先剔除指纹行避免自引用。 */
function hashFiles(files, indexText) {
  const h = crypto.createHash('sha256');
  files.forEach(function (rel) {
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
function computeSourceHash(indexText) { return hashFiles(managedFiles(), indexText); }
/* 文档戳：内容决定，内容不变则戳不变，重复构建不会产生 HTML diff。 */
function computeDocsHash() { return hashFiles(docsManagedFiles()); }
/* 单篇文档戳：仅该篇 md 内容，样式/图标/脚本变化不动戳；正文未变即保留旧戳 */
function computeDocHash(relMd) { return hashFiles(relMd ? [relMd] : []); }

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
    '…（' + r.files + ' 个入口受管文件）');
  if (args.indexOf('--with-docs') >= 0) {
    console.log('重建文档 HTML…');
    cp.execFileSync(process.execPath, [path.join(__dirname, 'build-docs.js')], { cwd: ROOT, stdio: 'inherit' });
  } else {
    console.log('文档戳由 build-docs.js 单独维护，本次不改动文档；改过 docs/*.md 时加 --with-docs 或运行 node tools/build-docs.js');
  }
  console.log('校验…');
  cp.execFileSync(process.execPath, [path.join(__dirname, 'check-version.js')], { cwd: ROOT, stdio: 'inherit' });
}

if (require.main === module) main();

module.exports = {
  ROOT: ROOT, INDEX: INDEX, VERSION_RE: VERSION_RE, STAMP_RE: STAMP_RE,
  managedFiles: managedFiles, computeSourceHash: computeSourceHash,
  docsManagedFiles: docsManagedFiles, computeDocsHash: computeDocsHash,
  computeDocHash: computeDocHash, docsSharedFiles: docsSharedFiles,
  currentDocsVersion: currentDocsVersion,
  nextVersion: nextVersion, todayStamp: todayStamp
};
