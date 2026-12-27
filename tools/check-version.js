#!/usr/bin/env node
/**
 * 版本一致性校验：入口 ?v= 同戳 + 文档生成物禁缓存 meta/逐篇戳 + 入口指纹新鲜度 + 构建脚本复用统一来源。
 * 用法：node tools/check-version.js
 */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const problems = [];
const sv = require('./sync-version.js');
const docsBuild = require('./build-docs.js');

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

/* 2. 文档生成物：每篇含禁缓存 meta，戳仅由该篇 md 决定；正文一致时旧戳放行（保留不动），正文变了才要求换戳 */
function walk(dir, acc) {
  fs.readdirSync(dir, { withFileTypes: true }).forEach(function (e) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === '平台开发' || e.name === '档案') return;
      walk(p, acc);
    } else if (/\.html$/i.test(e.name)) acc.push(p);
  });
  return acc;
}
const htmls = walk(path.join(ROOT, 'docs'), []);
if (!htmls.length) problems.push('docs/ 下未找到生成 HTML');
/* 逐篇按源文件计算期望戳，允许回退 / 手工重建后重新生成 */
htmls.forEach(function (file) {
  const h = fs.readFileSync(file, 'utf8');
  const rel = path.relative(ROOT, file).split(path.sep).join('/');
  if (!/<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate" \/>/.test(h) ||
      !/<meta http-equiv="Pragma" content="no-cache" \/>/.test(h) ||
      !/<meta http-equiv="Expires" content="0" \/>/.test(h)) {
    problems.push(rel + ' 缺少禁缓存 meta');
  }
  const mdRel = rel.replace(/\.html$/i, '.md');
  if (!fs.existsSync(path.join(ROOT, mdRel))) {
    problems.push(rel + ' 没有对应的 md 源文件');
    return;
  }
  const expected = sv.computeDocHash(mdRel);
  const hv = versions(h);
  if (!hv.length) problems.push(rel + ' 未带版本戳');
  /* 旧戳（含历史日期戳）一律保留不动：只要去掉 ?v= 后的正文与该 md 生成结果一致，
   * 说明内容未变、戳无需更新；md 改了但 HTML 未重建时正文不一致，才要求换戳。 */
  const bodyOk = docsBuild.stripStamp(h) ===
    docsBuild.stripStamp(docsBuild.renderDoc(path.join(ROOT, mdRel)).outHtml);
  if (!bodyOk && hv.some(function (v) { return v !== expected; })) {
    problems.push(rel + ' 版本戳与按源文件计算的戳 ' + expected + ' 不一致，且正文与 md 不一致');
  }
});

/* 3. 运行时与构建脚本均复用入口版本，不维护第二份常量 */
const sourceChecks = [
  ['assets/js/core.js', 'RK.ASSET_VERSION =', 'core.js 未从自身 ?v= 读取版本'],
  ['assets/js/core.js', 'U.assetUrl = function', 'core.js 缺少统一资源 URL 工具'],
  ['assets/js/q-media.js', 'return U.assetUrl(s);', 'q-media.js 配图未走统一 URL 工具'],
  ['assets/js/views-docs.js', 'U.assetUrl(encodeURI(', 'views-docs.js 文档链接未走统一 URL 工具'],
  ['assets/js/views-afternoon.js', 'U.assetUrl(encodeURI(', 'views-afternoon.js 文档链接未走统一 URL 工具'],
  ['assets/js/views-knowledge.js', 'U.assetUrl(encodeURI(', 'views-knowledge.js 文档链接未走统一 URL 工具'],
  ['tools/build-docs.js', 'computeDocHash', 'build-docs.js 未复用逐篇文档戳'],
  ['tools/check-version.js', "require('./sync-version.js')", 'check-version.js 未复用统一源码指纹'],
  ['tools/sync-version.js', '<!-- src-hash: ', 'sync-version.js 未写入源码指纹']
];
sourceChecks.forEach(function (c) {
  if (read(c[0]).indexOf(c[1]) < 0) problems.push(c[2]);
});

/* 4. 新鲜度：入口记录的源码指纹与当前受管源文件一致（改了源码但忘 bump 会在此拦截） */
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
  console.log('√ 版本一致性校验通过：入口 ' + version + '；文档戳逐篇匹配（' +
    htmls.length + ' 篇按各自 md 校验且含禁缓存 meta）；入口资源走入口戳、文档走独立戳；入口指纹一致（' +
    sv.managedFiles().length + ' 个受管文件）');
}
