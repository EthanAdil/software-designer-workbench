/* ==========================================================================
 * check-content.js —— 全库内容展示逐题校验
 * 覆盖自编上午 / 自编下午 / 真题（含下午案例），检查：
 *   1) 题干非空（下午案例用 background，不适用）
 *   2) 非案例题选项齐全且无重复
 *   3) 题干明确引用配图时必须有图、表、代码或已标注缺图
 *   4) 图片引用路径合法且文件存在
 *   5) 文本无占位符 / 脏值
 * 用法：node tools/check-content.js
 * ========================================================================== */
'use strict';
const fs = require('fs');
const path = require('path');
const { root, createSandbox, load, jsFiles, report } = require('./vm-sandbox');

const sb = createSandbox(false);
load(sb, [
  'assets/js/core.js', 'assets/js/data-syllabus.js', 'assets/js/data-plan.js',
  'assets/js/data-exams.js', 'assets/js/data-real.js'
].concat(jsFiles('assets/js/bank'), jsFiles('assets/js/real')));
const RK = sb.window.RK;

const groups = [
  ['自编上午', RK.bank.morning || []],
  ['自编下午', RK.bank.afternoon || []],
  ['真题', RK.real.questions || []]
];
const FIG_RE = /(?:如下图所示|如下图|见下图|如上图|见上图|图中(?:代码|给出|所示|显示)|图\s*\d+[-–—.]\d+)/;
const ANNOTATED_RE = /(?:原图缺失|未入库|暂不展示原图|图见原卷)/;
const PLACEHOLDER_RE = /(?:待补|TODO|图略|占位|TBD)/;
const DIRTY_RE = /(?:undefined|NaN|\[object Object\]|\$\{)/;
const IMG_RE = /\.(?:png|jpe?g|webp|svg|gif)\b/i;

const errors = [];
const stats = { total: 0, case: 0, withOptions: 0, withFigures: 0, annotated: 0 };
const seen = new Set();

function push(id, msg) {
  const key = id + '|' + msg;
  if (!seen.has(key)) { seen.add(key); errors.push(id + '：' + msg); }
}

function optionKey(opt) {
  if (opt === null || opt === undefined) return '';
  if (typeof opt === 'string') return opt.trim();
  if (opt.table) return 'TABLE:' + JSON.stringify(opt.table.rows || []);
  if (opt.img) return 'IMG:' + String(opt.img) + '|' + String(opt.alt || '');
  return String(opt.text || '').trim();
}

function checkRefs(v, id, key, depth) {
  if (depth > 6 || v === null || v === undefined) return;
  if (typeof v === 'string') {
    if (key !== 'img' && key !== 'src') return;
    if (!IMG_RE.test(v)) return;
    if (/^(?:[a-z]+:)?\/\//i.test(v) || v.indexOf('..') >= 0 || /^[\\/]/.test(v)) {
      push(id, '媒体路径必须为站内相对路径：' + v);
    } else if (!fs.existsSync(path.join(root, v))) {
      push(id, '媒体文件不存在：' + v);
    }
    return;
  }
  if (Array.isArray(v)) { v.forEach(x => checkRefs(x, id, key, depth + 1)); return; }
  if (typeof v !== 'object') return;
  Object.keys(v).forEach(k => checkRefs(v[k], id, k, depth + 1));
}

groups.forEach(([label, list]) => {
  list.forEach(q => {
    stats.total += 1;
    const id = (q.id || '(无 ID)') + ' [' + label + ']';
    const stem = String(q.stem || '');
    const isCase = q.kind === 'case' || !!(q.background && !stem);
    const isFill = q.type === 'fill' || Array.isArray(q.blanks);
    if (isCase || isFill) stats.case += 1;

    if (!isCase && !stem.trim()) push(id, '题干为空');
    if (PLACEHOLDER_RE.test(stem)) push(id, '题干含占位文本');

    const opts = Array.isArray(q.options) ? q.options : [];
    if (opts.length) {
      stats.withOptions += 1;
      const keys = opts.map(optionKey);
      if (keys.some(k => !k)) push(id, '存在空选项');
      if (new Set(keys).size < keys.length) push(id, '存在重复选项');
      opts.forEach((o, i) => {
        const t = typeof o === 'string' ? o : String(o.text || '');
        if (PLACEHOLDER_RE.test(t)) push(id, '选项 ' + (i + 1) + ' 含占位文本');
      });
    } else if (!isCase && !isFill) {
      push(id, '非案例题缺少选项');
    }

    const text = [stem].concat(opts.map(optionKey)).join(' ');
    if (DIRTY_RE.test(text)) push(id, '文本含脏值（undefined/NaN/[object Object] 等）');

    if (FIG_RE.test(stem)) {
      const figs = (Array.isArray(q.figures) ? q.figures : q.figures ? [q.figures] : [])
        .filter(f => f && f.src);
      const optImgs = opts.filter(o => o && typeof o === 'object' && o.img).length;
      if (figs.length || optImgs || q.table || q.code) stats.withFigures += 1;
      else if (ANNOTATED_RE.test(stem)) stats.annotated += 1;
      else if (!isCase) push(id, '题干引用配图但无图片/表格/代码，也未标注原图缺失');
    }
    checkRefs(q, id, '', 0);
  });
});

/* 原始数据文件扫描：注册层会跳过重复 id，但重复记录意味着有题被静默丢弃 */
function validQid(id) {
  return /^[A-Z][A-Z0-9]*-[A-Za-z0-9-]+$/.test(id);
}
function scanFileIds(dir, filter, regex, label) {
  const counts = {};
  fs.readdirSync(path.join(root, dir)).filter(filter).forEach(f => {
    const text = fs.readFileSync(path.join(root, dir, f), 'utf8');
    let m;
    regex.lastIndex = 0;
    while ((m = regex.exec(text)) !== null) {
      if (validQid(m[1])) counts[m[1]] = (counts[m[1]] || 0) + 1;
    }
  });
  Object.keys(counts).forEach(id => {
    if (counts[id] > 1) errors.push(label + '：' + id + ' 出现 ' + counts[id] + ' 次');
  });
}
const QID_RE = /["']?id["']?\s*:\s*["']([^"']+)["']/g;
scanFileIds('assets/js/bank', f => /\.js$/.test(f), QID_RE, '自编题目 id 重复');
scanFileIds('assets/js/real', f => /^r-.*\.js$/.test(f) && f.indexOf('r-explain-') !== 0, QID_RE, '真题题目 id 重复');
const EXP_KEY_RE = /^\s*["']([A-Z]{2,}-[A-Za-z0-9-]+)["']\s*:\s*\{/gm;
const EXP_ADD_RE = /\badd\(\s*["']([A-Z]{2,}-[A-Za-z0-9-]+)["']\s*,/g;
scanFileIds('assets/js/real', f => f.indexOf('r-explain-') === 0, EXP_KEY_RE, '真题解析条目重复');
scanFileIds('assets/js/real', f => f.indexOf('r-explain-') === 0, EXP_ADD_RE, '真题解析条目重复');

console.log('逐题核对：' + stats.total + ' 题（案例 ' + stats.case + '，含选项 ' + stats.withOptions +
  '，引用配图 ' + stats.withFigures + '，已标注缺图 ' + stats.annotated + '）');
report(errors, [], '内容展示校验通过（逐题核对无遗漏）');
