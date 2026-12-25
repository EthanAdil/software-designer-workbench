/* 真题难度标注器：node tools/annotate-difficulty.js [--dry-run]
 *
 * 口径（基于题面实际认知负荷，不按 3:5:2 配额机械分配）：
 *   易(1)：概念识别、定义记忆、术语/法规/英语等单点回忆，题干短、无计算与多步推理
 *   中(2)：需理解辨析、多条件判断、看图/表/代码、多空连题或常规公式应用
 *   难(3)：需多步计算推导、算法/编译/同步/网络计算、综合设计与复杂图示分析
 * 评分信号：计算推导 +3、综合辨析 +2、图/表/码 +2、高认知考点 +2、多空 +1、
 *          题干信息量 +1~2、记忆型 -3；总分阈值划分 1/2/3。
 * 3:5:2 仅作分布校验参考（上午卷），不用于逐题调档。
 */
const fs = require('fs');
const path = require('path');
const { createSandbox, load, jsFiles, root } = require('./vm-sandbox');

const CALC = /计算|求(?:出|得|解|值)?|应为|等于|是多少|可得|最少|最多|最大|最小|共需|需要多少|时间复杂度|空间复杂度|平均周转|带权路径|WPL|关键路径|总时差|松弛时间|子网|掩码|CIDR|可容纳|地址数|海明|CRC|冗余位|校验码|流水线|加速比|吞吐|命中率|缺页|CPI|MIPS|MFLOPS|带宽|时延|窗口|帧长|信道容量|比特率|波特率|存储容量|地址空间|功能点|用例点|COCOMO|估算|期望收益|风险期望|后缀式|前缀式|中缀|语法树|闭包|候选键|关系代数|投影|选择|连接|事务|封锁|信号量|PV|银行家|死锁检测/;
const FORMULA = /[=＝×÷+\-*/^]|O\(|2\^|log|Σ|∑|\d+\s*(?:ms|ns|us|μs|KB|MB|GB|TB|Mbps|Kbps|Gbps|Hz|位|字节|个|条|层|天|小时|分钟|帧|页|块|周期|指令)/i;
const ANALYSIS = /以下(?:关于|说法|哪项|哪一项|各?项)?|下列(?:关于|说法|哪项|哪一项)|正确的是|错误的是|不正确的是|不属于|不能|不包括|除了|哪些|哪些是|哪一个是|以下.*(?:正确|错误|恰当|合理)/;
const FIGURE = /图\s*\d|表\s*\d|如图|下图|上图|流程图|类图|用例图|状态图|活动图|序列图|协作图|通信图|对象图|组件图|部署图|数据流图|DFD|E-R|ER\s*图|程序|代码|伪代码|NFA|DFA|语法树|二叉树|邻接矩阵|活动网络|项目网络|哈希表|目录树/;
const HARD_TOPIC = /算法|排序|查找|树|图|复杂度|递归|动态规划|分治|贪心|回溯|编译|语法|语义|自动机|正规式|词法|中间代码|流水线|Cache|高速缓存|虚拟存储|页面置换|段页式|进程同步|PV|死锁|银行家|调度|关系代数|范式|函数依赖|候选键|事务|并发|封锁|恢复|设计模式|UML|类图|用例|顺序图|状态图|活动图|关键路径|PERT|CPM|McCabe|白盒|覆盖|子网|掩码|CIDR|加密|解密|RSA|DES|密钥|哈希|散列|哈夫曼|编码|校验|差错控制|可靠|CRC|滑动窗口|拥塞|路由|总线|中断|DMA|I\/O|寻址/;
const MEMORY = /是指|称为|属于|定义|特点|优点|缺点|阶段|原则|分类|种类|概念|术语|标准|规范|法律|法规|著作权|专利|商标|知识产权|许可|英语|词汇|填空|单词|新技术|云计算|大数据|人工智能|物联网|区块链|多媒体|音频|视频|图像|压缩|版权|保护期/;

const optText = q => (q.options || []).map(o => {
  if (typeof o === 'string') return o;
  return String((o && (o.text || o.alt || o.caption)) || '');
}).join(' ');

function score(q) {
  if (q.kind === 'case') return 10; /* 下午案例题：综合设计与多问作答 */
  const stem = String(q.stem || '');
  const opts = optText(q);
  const avgOpt = (q.options || []).length ? opts.length / q.options.length : 0;
  let s = 0;
  const hasCalc = CALC.test(stem);
  const hasFormula = FORMULA.test(stem) || FORMULA.test(opts);
  if (hasCalc && hasFormula) s += 3;
  else if (hasCalc) s += 2;
  else if (/\d/.test(stem) && (hasFormula || /多少|幾|几|结果|值/.test(stem))) s += 1;
  if (ANALYSIS.test(stem) && (stem.length >= 55 || avgOpt >= 18)) s += 2;
  if (q.kind === 'figure-choice' || q.kind === 'table-choice' || q.kind === 'code-choice' || FIGURE.test(stem)) s += 2;
  if (HARD_TOPIC.test(String(q.topic || '') + ' ' + stem)) s += 2;
  if ((q.group || 1) > 1) s += 1;
  if (stem.length >= 140) s += 2;
  else if (stem.length >= 85) s += 1;
  if (stem.length < 50 && avgOpt < 22 && !hasCalc && !hasFormula && !FIGURE.test(stem) && MEMORY.test(stem + ' ' + (q.topic || ''))) s -= 3;
  /* 专业英语填空与法规/标准记忆题按单点回忆计 */
  if ((q.module === 'english' || q.module === 'standard-law' || q.module === 'multimedia' || q.module === 'tech') &&
      stem.length < 110 && !hasCalc && !hasFormula) s -= 2;
  return s;
}

function level(q) {
  const s = score(q);
  if (s >= 6) return 3;
  if (s >= 2) return 2;
  return 1;
}

const sandbox = createSandbox(false);
load(sandbox, [
  'assets/js/core.js', 'assets/js/q-media.js', 'assets/js/q-answer.js',
  'assets/js/data-syllabus.js', 'assets/js/data-real.js'
].concat(jsFiles('assets/js/bank'), jsFiles('assets/js/real')));
const RK = sandbox.window.RK;
const all = RK.real.questions.concat(RK.real.pendingFigures);
const morning = all.filter(q => q.paperType === 'morning');
const dist = { 1: 0, 2: 0, 3: 0 };
const byMod = {};
morning.forEach(q => {
  const d = level(q);
  dist[d]++;
  const m = byMod[q.module] || (byMod[q.module] = { 1: 0, 2: 0, 3: 0 });
  m[d]++;
});
console.log('拟定难度分布（上午 ' + morning.length + ' 题，含隐藏题）：', dist);
console.log('占比：', [1, 2, 3].map(k => (dist[k] / morning.length * 100).toFixed(1) + '%').join(' / '), '（目标 30% / 50% / 20%）');
console.log('下午案例 ' + all.filter(q => q.paperType === 'afternoon').length + ' 题：难度 3');
console.log('按模块：');
Object.keys(byMod).forEach(k => console.log('  ' + k.padEnd(22) + ' 易 ' + byMod[k][1] + ' / 中 ' + byMod[k][2] + ' / 难 ' + byMod[k][3]));

if (process.argv.indexOf('--dry-run') >= 0) process.exit(0);

/* 按题 id 精确注入 difficulty 字段到源数据文件（兼容 JSON 引号式与 JS 简写式对象） */
const files = jsFiles('assets/js/real').filter(f => /\/r-\d{4}-\d{2}.*\.js$/.test(f) && !f.includes('r-explain-'));
let total = 0;
const touched = [];
const HEADER = /((?:"id"\s*:\s*"|id\s*:\s*')(ZR-[^"']+)(?:"|')\s*,\s*(?:"paper"|paper)\s*:\s*["']?[^"',\s]+["']?\s*,\s*(?:"no"|no)\s*:\s*\d+\s*,)/g;

function splitArgs(s) {
  const out = [];
  let depth = 0, quote = '', start = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (quote) { if (c === quote && s[i - 1] !== '\\') quote = ''; continue; }
    if (c === "'" || c === '"') { quote = c; continue; }
    if ('([{'.indexOf(c) >= 0) depth++;
    else if (')]}'.indexOf(c) >= 0) depth--;
    else if (c === ',' && depth === 0) { out.push(s.slice(start, i)); start = i + 1; }
  }
  out.push(s.slice(start));
  return out;
}

files.forEach(rel => {
  const full = path.join(root, rel);
  let text = fs.readFileSync(full, 'utf8');
  const before = text;
  text = text.replace(HEADER, (m, _p, id, off) => {
    const q = RK.real.qIndex[id] || RK.real.pendingFigures.find(x => x.id === id);
    if (!q) return m;
    if (/^\s*(?:"difficulty"|difficulty)\s*:/.test(text.slice(off + m.length, off + m.length + 120))) return m;
    total++;
    return m + (m.indexOf('"id"') >= 0 ? '\n      "difficulty": ' + level(q) + ',' : ' difficulty:' + level(q) + ',');
  });
  if (rel.endsWith('r-2026-11.js')) {
    /* 工厂函数 item() 调用：追加第 10 个实参 difficulty，并在返回对象中加入字段 */
    text = text.replace(
      'function item(no, module, topic, text, options, answer, srcUrl, group, blank) {',
      'function item(no, module, topic, text, options, answer, srcUrl, group, blank, difficulty) {'
    ).replace(
      '"answer": answer, "explanation": "四段解析见解析文件。", "group": group || 1, "blank": blank || 0,',
      '"answer": answer, "difficulty": difficulty, "explanation": "四段解析见解析文件。", "group": group || 1, "blank": blank || 0,'
    );
    /* 整段替换 item(...) 调用，避免只替换前缀导致实参重复 */
    let rebuilt = '';
    let last = 0;
    const callRe = /\bitem\(/g;
    let cm;
    while ((cm = callRe.exec(text)) !== null) {
      if (text.slice(Math.max(0, cm.index - 10), cm.index).indexOf('function') >= 0) continue;
      const start = cm.index + 5;
      let depth = 1, quote = '', i = start;
      for (; i < text.length && depth > 0; i++) {
        const c = text[i];
        if (quote) { if (c === quote && text[i - 1] !== '\\') quote = ''; continue; }
        if (c === "'" || c === '"') { quote = c; continue; }
        if (c === '(') depth++;
        else if (c === ')') depth--;
      }
      const body = text.slice(start, i - 1);
      const args = splitArgs(body);
      if (args.length < 7 || args.length >= 10) continue;
      const no = Number(args[0].trim());
      const q = RK.real.qIndex['ZR-2026-11-' + ('00' + no).slice(-3)];
      if (!q) continue;
      total++;
      const pad = [];
      while (args.length + pad.length < 9) pad.push('undefined');
      rebuilt += text.slice(last, cm.index) + 'item(' + body.replace(/\s+$/, '') +
        (pad.length ? ', ' + pad.join(', ') : '') + ', ' + level(q) + ')';
      last = i;
      callRe.lastIndex = i;
    }
    if (last) text = rebuilt + text.slice(last);
  }
  if (text !== before) {
    fs.writeFileSync(full, text, 'utf8');
    touched.push(rel);
  }
});
console.log('\n已写入 ' + total + ' 道题目的 difficulty 字段，涉及 ' + touched.length + ' 个数据文件');
