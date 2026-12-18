#!/usr/bin/env node
/**
 * 版本一致性校验：入口 ?v= 全站同戳 + 文档生成物禁缓存 meta/同戳 + 运行时与构建脚本共用单一来源。
 * 用法：node tools/check-version.js
 */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const problems = [];

function read(rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8');
}

function versions(text) {
  return (text.match(/[?&]v=([^"'\s&]+)/g) || []).map(function (m) {
    return m.slice(m.indexOf('=') + 1);
  });
}

/* 1. 入口：版本唯一，且本地脚本 / 样式 / 图标引用全部带戳 */
const index = read('index.html');
const vs = versions(index);
const uniq = Array.from(new Set(vs));
if (!vs.length) problems.push('index.html 未找到 ?v= 版本戳');
else if (uniq.length !== 1) problems.push('index.html 版本戳不一致：' + uniq.join(', '));
const version = uniq[0] || '';
const coreM = /core\.js\?v=([^"']+)/.exec(index);
if (!coreM) problems.push('index.html 缺少 core.js?v= 单一来源');
else if (coreM[1] !== version) problems.push('core.js?v=' + coreM[1] + ' 与全站 ' + version + ' 不一致');
(index.match(/<(?:script|link)\b[^>]*>/g) || []).forEach(function (tag) {
  if (!/(?:src|href)=["'](?:assets\/|favicon\.ico)/.test(tag)) return;
  if (tag.indexOf('?v=' + version) < 0) problems.push('入口资源引用缺版本戳：' + tag.slice(0, 100));
});

/* 2. 文档生成物：19 篇均含禁缓存 meta，且所有版本戳与入口一致 */
function walk(dir, acc) {
  fs.readdirSync(dir, { withFileTypes: true }).forEach(function (e) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === '平台开发') return;
      walk(p, acc);
    } else if (/\.html$/i.test(e.name)) acc.push(p);
  });
  return acc;
}
const htmls = walk(path.join(ROOT, 'docs'), []);
if (!htmls.length) problems.push('docs/ 下未找到生成 HTML');
htmls.forEach(function (file) {
  const h = fs.readFileSync(file, 'utf8');
  const rel = path.relative(ROOT, file).split(path.sep).join('/');
  if (!/<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate" \/>/.test(h) ||
      !/<meta http-equiv="Pragma" content="no-cache" \/>/.test(h) ||
      !/<meta http-equiv="Expires" content="0" \/>/.test(h)) {
    problems.push(rel + ' 缺少禁缓存 meta');
  }
  const hv = versions(h);
  if (!hv.length) problems.push(rel + ' 未带版本戳');
  hv.forEach(function (v) {
    if (v !== version) problems.push(rel + ' 版本戳 ' + v + ' ≠ 入口 ' + version);
  });
});

/* 3. 运行时与构建脚本均复用入口版本，不维护第二份常量 */
const sourceChecks = [
  ['assets/js/core.js', 'RK.ASSET_VERSION =', 'core.js 未从自身 ?v= 读取版本'],
  ['assets/js/core.js', 'U.assetUrl = function', 'core.js 缺少统一资源 URL 工具'],
  ['assets/js/q-media.js', 'return U.assetUrl(s);', 'q-media.js 配图未走统一 URL 工具'],
  ['assets/js/views-docs.js', 'U.assetUrl(encodeURI(', 'views-docs.js 文档链接未走统一 URL 工具'],
  ['assets/js/views-afternoon.js', 'U.assetUrl(encodeURI(', 'views-afternoon.js 文档链接未走统一 URL 工具'],
  ['assets/js/views-knowledge.js', 'U.assetUrl(encodeURI(', 'views-knowledge.js 文档链接未走统一 URL 工具'],
  ['tools/build-docs.js', 'core\\.js\\?v=', 'build-docs.js 未从入口读取版本'],
  ['tools/check-version.js', "require('./sync-version.js')", 'check-version.js 未复用统一源码指纹'],
  ['tools/sync-version.js', '<!-- src-hash: ', 'sync-version.js 未写入源码指纹']
];
sourceChecks.forEach(function (c) {
  if (read(c[0]).indexOf(c[1]) < 0) problems.push(c[2]);
});

/* 4. 新鲜度：入口记录的源码指纹与当前受管源文件一致（改了源码但忘 bump 会在此拦截） */
const sv = require('./sync-version.js');
const stampM = sv.STAMP_RE.exec(index);
if (!stampM) {
  problems.push('index.html 缺少 <!-- src-hash: ... --> 源码指纹，请运行 node tools/sync-version.js');
} else {
  const recorded = /src-hash: ([0-9a-f]{64})/.exec(stampM[0])[1];
  const actual = sv.computeSourceHash(index);
  if (actual !== recorded) {
    problems.push('源码已变更但版本戳未同步：请运行 node tools/sync-version.js');
  }
}

if (problems.length) {
  console.error('× 版本一致性校验失败（' + problems.length + ' 项）：');
  problems.forEach(function (p) { console.error('  - ' + p); });
  process.exitCode = 1;
} else {
  console.log('√ 版本一致性校验通过：入口 ' + version + '；' + htmls.length +
    ' 篇文档同戳且含禁缓存 meta；运行时与构建脚本共用单一来源；源码指纹一致（' +
    sv.managedFiles().length + ' 个受管文件）');
}
