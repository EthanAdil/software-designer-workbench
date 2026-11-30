/* ==========================================================================
 * check-grading.js —— 填空判分自检（不依赖浏览器）
 * 覆盖：归一化（全角/空白/大小写/标点）、逐空判分、alternatives、选择题兼容
 * 用法：node tools/check-grading.js
 * ========================================================================== */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const sandbox = { window: { RK: { U: { esc: s => String(s === undefined ? '' : s) } } } };
sandbox.window.window = sandbox.window;
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets/js/q-answer.js'), 'utf8'), sandbox, { filename: 'q-answer.js' });

const A = sandbox.window.RK.answer;
const errors = [];
const ok = (cond, msg) => { if (!cond) errors.push(msg); };

/* 1. 归一化 */
ok(A.normalize('１２３') === '123', '全角数字未转半角');
ok(A.normalize('  a   b ') === 'a b', '多余空白未压缩');
ok(A.normalize('x <= n', { ignoreSpace: true }) === 'x<=n', 'ignoreSpace 未生效');
ok(A.normalize('ABC', { caseSensitive: false }) === 'abc', 'caseSensitive:false 未生效');
ok(A.normalize('（1）') === '(1)', '全角括号未归一');
ok(A.normalize('E1 客户', { ignoreSpace: true }) !== A.normalize('E1 客户', { ignoreSpace: false }), '空白策略未区分');

/* 2. 逐空判分 */
const fillQ = {
  kind: 'code-fill',
  blanks: [
    { id: 'b1', expect: ['i <= n'] },
    { id: 'b2', expect: ['r[n]'], alternatives: ['r[n]=temp'] }
  ]
};
let r = A.judge(fillQ, { t: 'fill', v: { b1: 'i<=n', b2: 'r[n]=temp' } });
ok(r.ok === true && r.score === 2, '两空全对应判对');
r = A.judge(fillQ, { t: 'fill', v: { b1: 'i < n', b2: 'r[n]' } });
ok(r.ok === false && r.score === 1, '部分对应只给 1 分');
ok(r.detail[0].ok === false && r.detail[1].ok === true, '逐空明细不正确');
ok(r.detail[0].expect === 'i <= n', '明细未带标准答案');

/* 3. 空值不算命中 */
r = A.judge(fillQ, { t: 'fill', v: { b1: '', b2: '' } });
ok(r.score === 0 && r.ok === false, '空答案不应判对');

/* 4. 选择题兼容 */
const choiceQ = { kind: 'choice', options: ['a', 'b', 'c', 'd'], answer: 2 };
ok(A.isRight(choiceQ, 2) === true, '选择题正确项判断失败');
ok(A.isRight(choiceQ, 1) === false, '选择题错误项判断失败');
ok(A.isFill(choiceQ) === false, '选择题被误判为填空题');

/* 5. 简答题（无 expect 时不应通过） */
const shortQ = { kind: 'figure-short', blanks: [{ id: 's1', expect: ['客户，医生，主管'] }] };
ok(A.judge(shortQ, { t: 'fill', v: { s1: '客户、医生、主管' } }).ok === true, '中文标点差异应视为一致');
ok(A.judge(shortQ, { t: 'fill', v: { s1: '客户' } }).ok === false, '简答少答应判错');

if (errors.length) {
  console.log('判分自检失败：');
  errors.forEach(e => console.log('  × ' + e));
  process.exit(1);
}
console.log('判分自检通过（归一化 / 逐空 / alternatives / 选择题兼容 / 简答标点）');
