/* ==========================================================================
 * views-afternoon.js —— 下午题学习：学习路径 / 题型讲解 / 专项练习 / 学习进度
 * 本模块只呈现 20 道案例题与真题自评；填空专项已移至「刷题练习 → 填空专项」独立区域。
 * 填空数据仍注册在 RK.bank.afternoon 以复用逐空判分与历史作答，但本模块不展示填空入口；
 * 得分率低于 60% 记入本模块错题，不混入上午卷错题本
 * ========================================================================== */
(function (RK) {
  'use strict';
  var U = RK.U;
  var AF = window.RK_AFTERNOON;

  var KEYS = {
    learned: 'afternoon_learned',
    scores: 'afternoon_scores',
    wrong: 'afternoon_wrong',
    answers: 'afternoon_answers',
    points: 'afternoon_mastered_points',
    quiz: 'afternoon_quiz_passed',
    quizRecords: 'afternoon_quiz_records',
    fold: 'afternoon_study_fold',
    realSelf: 'afternoon_real_self'
  };
  var DIFF = { 1: '基础', 2: '进阶', 3: '冲刺' };
  var sess = null;

  /* ---------------- 基础查询 ---------------- */
  function typeByKey(key) {
    for (var i = 0; i < AF.types.length; i++) {
      if (AF.types[i].key === key) return AF.types[i];
    }
    return null;
  }

  function groupOf(q) {
    if (!q) return null;
    for (var i = 0; i < AF.types.length; i++) {
      if (AF.types[i].bankTypes.indexOf(q.type) >= 0) return AF.types[i];
    }
    return null;
  }

  function questionsOf(type) {
    return RK.bank.afternoon.filter(function (q) {
      return type.bankTypes.indexOf(q.type) >= 0;
    });
  }

  function allQuestions() {
    var out = [];
    caseTypes().forEach(function (t) {
      out = out.concat(questionsOf(t));
    });
    return out;
  }

  /* ---------------- 按题号作答指引（题型级 + 题号专属） ---------------- */
  var AG = null;
  function answerGuides() {
    if (AG) return AG;
    AG = (window.RK_AFTERNOON && window.RK_AFTERNOON.answerGuides) || null;
    return AG;
  }
  function guideSubtypeOf(q) {
    var g = answerGuides();
    if (!g || !q) return null;
    var subs = g.subtypes || [];
    for (var i = 0; i < subs.length; i++) {
      var s = subs[i];
      if (s.types.indexOf(q.type) < 0) continue;
      if (s.topics && s.topics.length && s.topics.indexOf(q.topic) < 0) continue;
      return s;
    }
    return null;
  }
  /* 提交后作答指引：只从 studyPoints 单一来源取“本题对应考点”的答题技巧与示例踩分，再链到考点精讲 */
  function renderAnswerGuide(q) {
    if (isFillQ(q)) return '';
    var pts = pointsForQuestion(q.id);
    if (!pts.length) return '';
    var h = '<div class="explain mt-16" style="border-left-color:var(--primary)">' +
      '<div class="ex-title ok">本题对应考点 · 答题要点（提交后揭晓）</div>';
    pts.forEach(function (p) {
      h += '<div class="af-ask"><div class="af-ask-q"><a href="#/afternoon?tab=study&kp=' +
        encodeURIComponent(p.id) + '">' + U.esc(p.id) + ' ' + U.esc(p.title) + '</a></div>';
      if (p.tips && p.tips.length) {
        h += '<div class="row-wrap" style="margin-top:4px;gap:6px">' +
          p.tips.map(function (t) { return '<span class="badge badge-plain">' + U.esc(t) + '</span>'; }).join(' ') +
          '</div>';
      }
      if (p.example) {
        h += '<div class="af-takeaway">示例踩分：' + U.esc(p.example.key) + '</div>';
      }
      h += '</div>';
    });
    h += '<div class="dim" style="font-size:12px;line-height:1.7;margin-top:6px">完整讲解、作答步骤与示例见「考点精讲」，点上方考点直达。</div>';
    return h + '</div>';
  }

  function diffOf(q) { return Number(q.difficulty) || 2; }

  /* 填空专项与案例题共用下午题库：判分走 q.questions，填空走 q.blanks */
  function isFillQ(q) { return !!(RK.answer && RK.answer.isFill(q)); }
  function blanksOf(q) { return (isFillQ(q) && q.blanks) || []; }
  function questionMax(q) { return isFillQ(q) ? blanksOf(q).length : (Number(q.points) || 15); }
  function questionStem(q) { return isFillQ(q) ? (q.stem || '') : (q.background || ''); }
  function questionTitle(q) {
    if (q.title) return q.title;
    var s = String(questionStem(q) || '').replace(/\s+/g, ' ').trim();
    return s.length > 28 ? s.slice(0, 28) + '…' : (s || q.id);
  }
  function passNeed(max) { return Math.ceil((Number(max) || 0) * 0.6); }
  /* 自评分校验：超过满分给出明确提示并重置为 0；负数 / 空值归 0 */
  function checkScoreInput(input, max) {
    var raw = String(input.value === undefined ? '' : input.value).trim();
    if (raw === '') return 0;
    var v = Number(raw);
    if (!isNaN(v) && v > max) {
      input.value = '0';
      RK.toast('自评分不能超过本题满分 ' + max + ' 分，已重置为 0');
      return 0;
    }
    if (isNaN(v) || v < 0) { input.value = '0'; return 0; }
    return Math.min(max, Math.round(v));
  }

  function learnedAll() { return RK.store.get(KEYS.learned, {}); }
  function isLearned(key) { return !!learnedAll()[key]; }
  function toggleLearned(key) {
    var all = learnedAll();
    if (all[key]) delete all[key]; else all[key] = true;
    RK.store.set(KEYS.learned, all);
    return !!all[key];
  }

  function scoresAll() { return RK.store.get(KEYS.scores, []); }
  function wrongAll() { return RK.store.get(KEYS.wrong, {}); }
  function answersAll() { return RK.store.get(KEYS.answers, {}); }

  /* ---------------- 考点精讲：掌握状态与练习门禁 ---------------- */
  function studyCfg() { return (window.RK_AFTERNOON && window.RK_AFTERNOON.studyPoints) || null; }
  /* 考点精讲折叠状态：三级（题型组 / 考点 / 内容块），切模块与刷新后从 localStorage 恢复 */
  var STUDY_GROUPS = ['dfd', 'uml', 'db', 'algo', 'code'];
  var STUDY_SECTIONS = ['knowledge', 'method', 'align', 'example', 'quiz'];
  function foldAll() {
    var all = RK.store.get(KEYS.fold, {});
    all.groups = all.groups || {};
    all.points = all.points || {};
    all.phase2Groups = all.phase2Groups || {};
    all.sections = all.sections || {};
    /* 首次进入：默认展开首个题型与首个考点，其余收起，避免整页平铺 */
    if (!Object.keys(all.groups).length && !Object.keys(all.points).length &&
        !Object.keys(all.phase2Groups).length && !Object.keys(all.sections).length) {
      all.groups.dfd = true;
      all.points['SP-DFD-01'] = true;
      RK.store.set(KEYS.fold, all);
    }
    return all;
  }
  function isGroupOpen(g) { return !!foldAll().groups[g]; }
  function isPhase2GroupOpen(g) { return !!foldAll().phase2Groups[g]; }
  function isPointOpen(id) { return !!foldAll().points[id]; }
  function isSectionOpen(pid, sec) {
    var v = foldAll().sections[pid + '|' + sec];
    return v === undefined ? sec === 'knowledge' : !!v;
  }
  function setFold(kind, key, open) {
    var all = foldAll();
    var bucket = kind === 'group' ? all.groups : (kind === 'phase2group' ? all.phase2Groups :
      (kind === 'section' ? all.sections : all.points));
    bucket[key] = !!open;
    RK.store.set(KEYS.fold, all);
  }
  function setAllFold(open) {
    var all = foldAll();
    STUDY_GROUPS.forEach(function (g) { all.groups[g] = !!open; all.phase2Groups[g] = !!open; });
    var cfg = studyCfg();
    (cfg ? (cfg.points || []) : []).forEach(function (p) {
      all.points[p.id] = !!open;
      STUDY_SECTIONS.forEach(function (s) { all.sections[p.id + '|' + s] = !!open; });
    });
    all.onlyUnmastered = false;
    RK.store.set(KEYS.fold, all);
  }
  function masteredAll() { return RK.store.get(KEYS.points, {}); }
  function isMastered(id) { return !!masteredAll()[id]; }
  function toggleMastered(id) {
    var all = masteredAll();
    if (all[id]) delete all[id]; else all[id] = true;
    RK.store.set(KEYS.points, all);
    return !!all[id];
  }
  function pointsStats() {
    var cfg = studyCfg();
    var list = cfg ? (cfg.points || []) : [];
    var mastered = 0;
    list.forEach(function (p) { if (isMastered(p.id)) mastered++; });
    return { total: list.length, mastered: mastered };
  }
  /* 阶段二练习链接：掌握后才可点击，未掌握显示锁定提示（门禁） */
  /* 阶段二练习链接：掌握后才可点击，未掌握显示锁定提示（门禁） */
  function pointPracticeLinks(p) {
    var h = '';
    var ok = isMastered(p.id);
    p.questions.forEach(function (qid) {
      var q = RK.getQuestion(qid);
      var label = q ? U.esc(questionTitle(q)) : U.esc(qid);
      if (ok) {
        h += '<a class="btn btn-sm btn-soft" href="#/afternoon?tab=practice&qid=' +
          encodeURIComponent(qid) + '&start=1">' + label + '</a>';
      } else {
        h += '<span class="badge badge-plain" title="先在阶段一标记“已掌握”">' + label + ' · 未解锁</span>';
      }
    });
    return h;
  }

  /* 考点自测 + 掌握条件：自测通过或关联题最近得分率 ≥60% 才可标记已掌握 */
  function quizPassedAll() { return RK.store.get(KEYS.quiz, {}); }
  function isQuizPassed(id) { return !!quizPassedAll()[id]; }
  function setQuizPassed(id) {
    var all = quizPassedAll();
    all[id] = true;
    RK.store.set(KEYS.quiz, all);
  }
  /* 自测通过留痕：每次通过追加一条，供“最近作答记录”展示；旧 passed 记录不补造答案 */
  function quizRecordsAll() { return RK.store.get(KEYS.quizRecords, []); }
  function addQuizRecord(rec) {
    var all = quizRecordsAll();
    all.push(rec);
    RK.store.set(KEYS.quizRecords, all);
  }
  function pointById(id) {
    var cfg = studyCfg();
    var pts = cfg ? (cfg.points || []) : [];
    for (var i = 0; i < pts.length; i++) if (pts[i].id === id) return pts[i];
    return null;
  }
  function normText(s) { return String(s || '').toLowerCase().replace(/\s+/g, ''); }
  function quizCheck(p, answer) {
    var a = normText(answer);
    var keys = p && p.quiz ? (p.quiz.keys || []) : [];
    var hit = [], miss = [];
    keys.forEach(function (k) { if (a.indexOf(normText(k)) >= 0) hit.push(k); else miss.push(k); });
    return { hit: hit, miss: miss, passed: keys.length > 0 && miss.length === 0 };
  }
  /* 给分点覆盖：只读比对，不写入分数 / 不参与自测通关判定 */
  function scoreKeysFor(qid, sub) {
    var cfg = (AF && AF.scoreKeys) || {};
    var bySub = cfg[qid] || {};
    return bySub[String(sub)] || [];
  }
  function coverageCheck(answer, keys) {
    var a = normText(answer);
    var hit = [], miss = [];
    (keys || []).forEach(function (k) {
      if (a.indexOf(normText(k)) >= 0) hit.push(k); else miss.push(k);
    });
    return { hit: hit, miss: miss };
  }
  function coverageHtml(answer, keys) {
    if (!keys || !keys.length) return '';
    var res = coverageCheck(answer, keys);
    var h = '<div class="af-cov">';
    h += '<div class="af-cov-title">给分点覆盖：命中 ' + res.hit.length + ' / ' + keys.length +
      '，未覆盖 ' + res.miss.length + '（仅作提示，不影响自评分）</div>';
    h += '<div class="af-cov-line"><span class="dim">已覆盖</span>';
    if (res.hit.length) {
      res.hit.forEach(function (k) { h += '<span class="badge badge-ok">' + U.esc(k) + '</span>'; });
    } else {
      h += '<span class="dim">无</span>';
    }
    h += '</div><div class="af-cov-line"><span class="dim">未覆盖</span>';
    if (res.miss.length) {
      res.miss.forEach(function (k) { h += '<span class="badge badge-bad">' + U.esc(k) + '</span>'; });
    } else {
      h += '<span class="badge badge-ok">全部覆盖</span>';
    }
    h += '</div></div>';
    return h;
  }
  /* 答案与解析分离：答案仅最终结果，解析仅推理 / 知识点 / 步骤。
   * 少量题干的 answer 原文把结论与理由写在一起，这里给出人工拆分；其余取原文为答案、考点提示为解析。 */
  var SPLIT_OVERRIDES = {
    'AF-DFD-01#0': { result: '学生、教务管理员', analysis: '外部实体是系统之外与系统交互的人/组织/外部系统，必须位于 DFD 边界之外。' },
    'AF-DFD-02#1': { result: '运单库、费率表、路由表', analysis: '凡系统要查询的静态表都是数据存储；不能只答运单库。' },
    'AF-DFD-03#2': { result: '应作为数据存储', analysis: '库存是系统内部维护、被加工读写的数据集合；外部实体必须是系统之外、主动与系统交互的角色或外部系统。' },
    'AF-UML-01#2': { result: '策略模式（Strategy）', analysis: '把借阅规则抽象为接口，各读者类型实现该接口，借阅服务持有接口引用并运行时注入，满足开闭原则，新增类型无需修改原有代码。' },
    'AF-UML-02#2': { result: '应通过“退货”独立流程处理，不能直接迁移到“已取消”', analysis: '货已出库，资金与物流已实际发生，直接取消无法回滚库存与款项；状态图须与业务规则一致，非法迁移应在建模阶段排除。' },
    'AF-UML-03#0': { result: '关联关系；房间 1 : 0..* 预订单，预订单 1 : 1 房间', analysis: '一个房间在不同时间段可被多次预订；若强调时间段不重叠，可用关联类或 UML 约束 {overlap-free} 表达。' },
    'AF-DB-01#2': { result: 'SELECT 课程号, 课程名 FROM 课程 WHERE 课程号 NOT IN (SELECT 课程号 FROM 选课);', analysis: '也可用左外连接：SELECT c.课程号, c.课程名 FROM 课程 c LEFT JOIN 选课 s ON c.课程号 = s.课程号 WHERE s.学号 IS NULL; 两种写法都找出未被选修的课程。' },
    'AF-DB-03#1': { result: '必须独立成表，主键为（工号，项目号）组合', analysis: '员工与项目是 m:n 联系且带属性（角色、工时）；合并到员工表会出现多值属性而违反 1NF，拆成两张表则数据重复、更新异常。' },
    'AF-ALG-01#0': { result: '(1) *max2 = *max1; *max1 = a[i]; (2) *max2 = a[i];', analysis: '必须先更新 max2 再更新 max1，否则次大值丢失。' },
    'AF-ALG-01#2': { result: '输出 max1=5、max2=5', analysis: '初始比较取 a[0]、a[1] 分别为 5、5，后续 3 不满足条件，故次大值为 5；若要求次大值严格小于最大值，需加严格大于判定或先去重。' },
    'AF-ALG-02#1': { result: '逆序保证每件物品最多被选一次（0-1 背包）', analysis: '若正序，dp[j-w[i]] 可能已包含第 i 件物品，相当于允许重复选取，得到完全背包的解。' },
    'AF-JAVA-01#1': { result: '开闭原则、依赖倒置原则', analysis: '开闭原则：新增会员类型只需新增实现类，不修改 Checkout；依赖倒置原则：Checkout 依赖抽象接口 DiscountStrategy，而非具体会员类。' },
    'AF-DFD-04#0': { result: '读者、仓库管理员、管理员、外部支付平台', analysis: '外部支付平台是系统之外、与本系统交换数据的外部系统，同样属于外部实体；不能因为它是软件就画成加工。' },
    'AF-UML-04#0': { result: 'include 由基用例指向被包含用例（必然执行）；extend 由扩展用例指向基用例（条件下可选）', analysis: '本题“下单支付” include “身份认证”（每次支付必须验身份）；“使用优惠券” extend “下单支付”（仅当持有且满足门槛时执行）。' },
    'AF-UML-04#1': { result: '支付方式建模为抽象类/接口，三种具体支付方式与它是泛化关系', analysis: '接口定义 pay(金额)，各实现重写 pay；泛化不标多重度，因为是 is-a 关系。用户与订单 1 : 0..*，订单与支付记录 1 : 0..1。' },
    'AF-ALG-04#0': { result: 'mid - i + 1', analysis: '左半已有序，当 a[i] > a[j] 时 a[i..mid] 全部大于 a[j]，且下标都小于 j，故与 a[j] 构成逆序对的元素恰有 mid-i+1 个，可一次累加。' },
    'AF-JAVA-03#2': { result: '开闭原则、依赖倒置原则', analysis: '开闭原则：对扩展开放、对修改关闭；依赖倒置原则：App 只依赖抽象 Logger 与 LoggerFactory，不依赖具体类。' },
    'AF-DFD-05#2': { result: '结构化语言：若参保状态正常则计算报销额，否则返回拒付原因', analysis: '判定树适合条件层次少、分支直观、需向业务人员展示的场景；判定表适合条件组合多且需穷举的场景。' },
    'AF-DFD-06#2': { result: '应画成外部实体', analysis: '财务系统是系统之外、主动读取出库数据并生成报表的外部系统；数据存储是系统内部长期保存、被加工读写的库/表/档案。误画会丢失跨边界数据流。' },
    'AF-UML-05#2': { result: '活动图描述业务流程，状态图描述单个对象的状态迁移', analysis: '活动图强调做什么、按什么顺序、由谁做；状态图强调对象处于什么状态、什么事件触发改变。改用状态图会丢失泳道职责、并发分叉/汇合与跨部门交接信息。' },
    'AF-UML-06#1': { result: '多重度只标在关联、聚合、组合两端，泛化与依赖不标；部门 1 : 0..* 员工，员工端为 1', analysis: '一个部门可有多名员工也可暂时没有，一名员工只属于一个部门；若允许兼职则员工端改为 0..*。' },
    'AF-JAVA-06#1': { result: '状态模式', analysis: '把各状态封装为类，上下文持有当前状态引用，状态改变时行为随之改变且状态间可自动切换。与策略模式区别：状态模式自动切换，策略模式由客户端显式选择。' }
  };
  function caseSplit(q, i) {
    var ov = SPLIT_OVERRIDES[q.id + '#' + i];
    if (ov) return ov;
    return { result: String((q.questions[i] || {}).answer || '').trim(), analysis: (q.tips || []).join('；') };
  }
  function fillSplit(q) {
    return {
      blanks: (q.blanks || []).map(function (b) {
        return { label: b.label || '', result: (b.expect || []).join(' / ') };
      }),
      analysis: String(q.explanation || '')
    };
  }
  function realSplit(q) {
    var ex = (RK.real && RK.real.explanationFor) ? RK.real.explanationFor(q) : null;
    return {
      blanks: (q.blanks || []).map(function (b) { return { label: b.label || '', result: String(b.answerText || '') }; }),
      analysis: ex ? [ex.idea, ex.derivation, ex.points, ex.pitfalls].filter(Boolean).join(' ') : ''
    };
  }
  function answerPanel(result) {
    return '<div class="af-panel af-answer-panel"><div class="af-panel-title">答案</div>' +
      '<div class="af-ref">' + U.esc(result || '（无）') + '</div></div>';
  }
  function analysisPanel(analysis) {
    return '<div class="af-panel af-analysis-panel"><div class="af-panel-title">解析</div>' +
      '<div class="af-ref">' + U.esc(analysis || '（本题暂无补充解析）') + '</div></div>';
  }

  /* 统一模板：规范表述结构 → 规范问法 → 规范答案 → 规范解析 → 真题 / 自编示例（完整题+答案+解析） */
  function exampleQuestion(ref) {
    if (!ref || !ref.qid) return null;
    if (ref.qid.indexOf('ZR-') === 0) return (RK.real && RK.real.qIndex && RK.real.qIndex[ref.qid]) || null;
    return RK.getQuestion ? RK.getQuestion(ref.qid) : null;
  }
  function mediaInto(q) {
    return (RK.media && RK.media.renderBlocks) ? RK.media.renderBlocks(q) : '';
  }
  function renderRealExample(q) {
    var h = '<div class="af-ref" style="white-space:pre-wrap">' + U.esc(q.stem || '') + '</div>' + mediaInto(q);
    var blanks = q.blanks || [];
    if (blanks.length) {
      h += '<div class="af-ask"><div class="af-ask-q">各问参考答案</div>';
      blanks.forEach(function (b, i) {
        h += '<div class="af-ref" style="margin-top:4px"><strong>' + U.esc(b.label || ('问题 ' + (i + 1))) + '</strong>：' +
          U.esc(b.answerText || '') + '</div>';
      });
      h += '</div>';
    }
    var ex = (RK.real && RK.real.explanationFor) ? RK.real.explanationFor(q) : null;
    if (ex && (ex.idea || ex.derivation)) {
      h += '<div class="af-ask"><div class="af-ask-q">详细解析</div><div class="af-ref">';
      if (ex.idea) h += '<div style="margin-top:3px"><strong>解题思路</strong>：' + U.esc(ex.idea) + '</div>';
      if (ex.derivation) h += '<div style="margin-top:3px"><strong>推导过程</strong>：' + U.esc(ex.derivation) + '</div>';
      if (ex.points) h += '<div style="margin-top:3px"><strong>关键知识点</strong>：' + U.esc(ex.points) + '</div>';
      if (ex.pitfalls) h += '<div style="margin-top:3px"><strong>易错点</strong>：' + U.esc(ex.pitfalls) + '</div>';
      h += '</div></div>';
    }
    return h;
  }
  function renderSelfExample(q) {
    var h = '<div class="af-ref" style="white-space:pre-wrap">' + U.esc(q.background || '') + '</div>' + mediaInto(q);
    var qs = q.questions || [];
    if (qs.length) {
      h += '<div class="af-ask"><div class="af-ask-q">问题与参考答案 · 逐问解析</div>';
      qs.forEach(function (item, i) {
        h += '<div class="af-ref" style="margin-top:7px">' +
          '<div><strong>问题 ' + (i + 1) + '</strong>：' + U.esc(item.q || '') + '</div>' +
          '<div><strong>参考答案</strong>：' + U.esc(item.answer || '') + '</div>' +
          (item.analysis ? '<div><strong>解析</strong>：' + U.esc(item.analysis) + '</div>' : '') +
          '</div>';
      });
      h += '</div>';
    }
    if ((q.tips || []).length) {
      h += '<div class="af-ask"><div class="af-ask-q">作答提示</div><ul class="af-checklist">' +
        q.tips.map(function (t) { return '<li>' + U.esc(t) + '</li>'; }).join('') + '</ul></div>';
    }
    return h;
  }
  function renderExampleBlock(ex) {
    if (!ex) return '';
    var h = '<div class="af-example">';
    if (ex.structure) {
      h += '<div class="af-ask"><div class="af-ask-q">规范表述结构</div><div class="af-ref">' + U.esc(ex.structure) + '</div></div>';
    }
    h += '<div class="af-ask"><div class="af-ask-q">规范问法</div><div class="af-ref">' + U.esc(ex.q) + '</div></div>';
    h += '<div class="af-ask"><div class="af-ask-q">规范答案</div><div class="af-ref">' +
      '<span class="af-takeaway" style="display:inline-block;margin-top:0">' + U.esc(ex.key) + '</span></div></div>';
    if (ex.note) {
      h += '<div class="af-ask"><div class="af-ask-q">规范答案解析</div><div class="af-ref">' + U.esc(ex.note) + '</div></div>';
    }
    [['真题对照', ex.real, renderRealExample], ['自编对照', ex.self, renderSelfExample]].forEach(function (row) {
      var ref = row[1];
      if (!ref || !ref.label) return;
      var q = exampleQuestion(ref);
      h += '<details class="af-rec" style="margin-top:10px"><summary>' +
        '<span class="af-chevron"></span><span class="af-rec-title">' + row[0] + ' · ' + U.esc(ref.label) + '</span></summary>' +
        '<div class="af-rec-detail">';
      if (q) h += row[2](q);
      else h += '<div class="dim" style="font-size:12.5px">题库中未找到该题</div>';
      if (ref.qid && ref.qid.indexOf('AF-') === 0) {
        h += '<div style="margin-top:6px"><a class="badge badge-plain" href="#/afternoon?tab=practice&qid=' +
          encodeURIComponent(ref.qid) + '&start=1">直达作答 →</a></div>';
      }
      h += '</div></details>';
    });
    return h + '</div>';
  }
  function renderExamAlign(p) {
    var a = p.examAlign;
    if (!a) return '';
    var h = '<div class="row-wrap" style="gap:6px">' +
      '<span class="badge badge-plain">真题 ' + (a.realCount || 0) + ' 题</span>' +
      '<span class="badge badge-plain">模拟题 ' + ((a.mockIds || []).length) + ' 道</span>' +
      (a.realTypes || []).map(function (t) { return '<span class="badge badge-plain">' + U.esc(t) + '</span>'; }).join('') +
      '</div>';
    if ((a.commonAsks || []).length) {
      h += '<div class="dim" style="font-size:12.5px;line-height:1.75;margin-top:6px">真题常问：' +
        a.commonAsks.map(U.esc).join('；') + '</div>';
    }
    return h;
  }

  function practicePassedOf(p) {
    var last = {};
    scoresAll().forEach(function (s) {
      if ((p.questions || []).indexOf(s.qid) >= 0) last[s.qid] = Number(s.rate) || 0;
    });
    return Object.keys(last).some(function (k) { return last[k] >= 0.6; });
  }
  function canMaster(p) { return !!p && (isQuizPassed(p.id) || practicePassedOf(p)); }
  function masterHintText(p, done) {
    if (done) return '已掌握';
    if (isQuizPassed(p.id)) return '自测已通过，可标记已掌握';
    if (practicePassedOf(p)) return '关联题得分率 ≥60%，可标记已掌握';
    return '掌握条件：通过下方自测，或关联题得分率 ≥60%';
  }

  /* ---------------- 真题下午卷逐题自评（每题 0~15，满分 75；独立存储） ---------------- */
  function realPapers() {
    var R = window.RK && RK.real;
    if (!R || !R.papers) return [];
    return R.papers.filter(function (p) {
      return p.paperType === 'afternoon' && (R.byPaper[p.key] || []).length > 0;
    }).sort(function (a, b) { return String(b.key).localeCompare(String(a.key)); });
  }
  function realSelfAll() { return RK.store.get(KEYS.realSelf, {}); }
  function realSelfOf(paperKey) {
    var r = realSelfAll()[paperKey];
    return r || { answers: {}, revealed: {}, scores: {}, ts: 0 };
  }
  function saveRealSelf(paperKey, rec) {
    rec.ts = Date.now();
    var all = realSelfAll();
    all[paperKey] = rec;
    RK.store.set(KEYS.realSelf, all);
  }
  /* 满分 75：1~4 必答分求和 + 第 5 题 Java 代码题得分 */
  function realSelfTotal(paperKey) {
    var R = window.RK && RK.real;
    var qs = (R && R.byPaper[paperKey]) || [];
    var rec = realSelfOf(paperKey);
    var sum = 0, n = 0, alts = [];
    qs.forEach(function (q) {
      var s = rec.scores ? rec.scores[q.id] : undefined;
      if (typeof s !== 'number') return;
      if (q.no <= 4) { sum += s; n++; }
      else if (q.no === 5 || q.no === 6) alts.push(s);
    });
    if (alts.length) { sum += Math.max.apply(null, alts); n++; }
    return { total: Math.round(sum * 10) / 10, scored: n };
  }
  function renderRealSelfCards(paperKey) {
    var R = RK.real;
    var qs = (R.byPaper[paperKey] || []).slice().sort(function (a, b) { return a.no - b.no; });
    var rec = realSelfOf(paperKey);
    var h = '';
    qs.forEach(function (q) {
      var rv = !!(rec.revealed && rec.revealed[q.id]);
      var sc = rec.scores ? rec.scores[q.id] : undefined;
      var ans = (rec.answers && rec.answers[q.id]) || {};
      h += '<div class="af-sub" data-af-rs="' + U.esc(q.id) + '">';
      h += '<div class="row-wrap" style="justify-content:space-between;gap:6px;align-items:flex-start">' +
        '<div class="af-sub-q">试题 ' + q.no + ' · ' + U.esc(q.topic || '') + '</div>' +
        '<span class="badge badge-plain">15 分</span></div>';
      h += '<div class="af-ref" style="margin-top:8px;white-space:normal">' +
        U.esc(q.stem || '').replace(/\n/g, '<br />') + '</div>';
      if (RK.media && RK.media.renderBlocks) h += RK.media.renderBlocks(q);
      (q.blanks || []).forEach(function (b) {
        var bkey = q.id + '|' + b.id;
        h += '<div style="margin-top:8px"><div class="af-ask-q" style="font-size:13px">' + U.esc(b.label || '') + '</div>' +
          '<textarea class="af-ans" data-af-rs-ans="' + U.esc(bkey) + '"' + (rv ? ' disabled' : '') +
          ' placeholder="按真题考试方式逐问作答">' + U.esc(ans[b.id] || '') + '</textarea></div>';
      });
      if (!rv) {
        h += '<div class="row mt-8"><button type="button" class="btn btn-sm" data-af-act="rs-reveal" data-id="' +
          U.esc(q.id) + '">提交作答并查看参考答案</button></div>';
      } else {
        var rs = realSplit(q);
        var rcov = '';
        rs.blanks.forEach(function (b, bi) {
          rcov += coverageHtml(ans[(q.blanks[bi] || {}).id] || '', scoreKeysFor(q.id, (q.blanks[bi] || {}).id));
        });
        h += '<div class="af-panel af-answer-panel"><div class="af-panel-title">答案</div>';
        rs.blanks.forEach(function (b) {
          h += '<div class="af-ask"><div class="af-ask-q" style="font-weight:600">' + U.esc(b.label || '') + '</div>' +
            '<div class="af-ref">' + U.esc(b.result) + '</div></div>';
        });
        h += '</div>';
        h += '<div class="af-panel af-analysis-panel"><div class="af-panel-title">解析</div>' +
          '<div class="af-ref">' + U.esc(rs.analysis || '（本题暂无补充解析）') + '</div>' + rcov + '</div>';
        h += '<div class="af-score-row">本题自评：<input type="number" min="0" max="15" step="1" data-af-rs-score="' +
          U.esc(q.id) + '" value="' + (typeof sc === 'number' ? sc : '') + '" placeholder="0~15" /> / 15 分 ' +
          '<span class="dim" style="font-size:12px">对照参考答案按点自评</span></div>';
      }
      h += '</div>';
    });
    return h;
  }
  function renderRealSelf(params) {
    var h = tabs('practice');
    var R = RK.real;
    var paperKey = params.rp;
    var paper = R && R.paperMap ? R.paperMap[paperKey] : null;
    var qs = (R && R.byPaper[paperKey]) || [];
    if (!paper || !qs.length) {
      return h + '<div class="card mt-16"><div class="empty">未找到该下午真题套卷或该套无已入库题目。</div>' +
        '<div class="row mt-16"><a class="btn" href="#/afternoon?tab=practice">返回专项练习</a></div></div>';
    }
    var tot = realSelfTotal(paperKey);
    h += '<div class="card mt-16"><div class="row" style="align-items:flex-start"><div>' +
      '<h2 style="font-size:18px">' + U.esc(paper.label) + ' · 逐题自评</h2>' +
      '<p class="muted mt-8" style="font-size:13px;line-height:1.8;margin:0">' +
      '考试规则：第 1–4 题必答，第 5 题为 Java 代码题，每题 15 分，满分 75 分。' +
      '先独立作答，再点“提交作答并查看参考答案”，对照参考答案按点自评 0~15 分；本卷共入库 ' + qs.length + ' 题' +
      (paper.included && paper.included < 5 ? '（片段，缺题以原卷标注为准）' : '') + '。</p>' +
      '</div><span class="spacer"></span><strong id="af-rs-total" style="font-size:15px">' + tot.total + ' / 75 分</strong></div>' +
      '<div class="row-wrap mt-8"><a class="btn btn-sm btn-ghost" href="#/afternoon?tab=practice">返回专项练习</a>' +
      '<a class="btn btn-sm btn-ghost" href="#/real">打开真题题库</a></div></div>';
    h += '<div class="card mt-16" id="af-real-self">' + renderRealSelfCards(paperKey) + '</div>';
    return h;
  }
  function realPaperRow(p) {
    var R = RK.real;
    var tot = realSelfTotal(p.key);
    var done = tot.scored > 0;
    return '<div class="task"><span class="task-text">' +
      '<span class="badge badge-plain">' + U.esc(p.label) + '</span> ' +
      '<span class="dim">已入库 ' + (R.byPaper[p.key] || []).length + ' 题</span>' +
      (done ? ' <span class="badge badge-ok">已自评 ' + tot.total + ' / 75 分</span>'
            : ' <span class="badge badge-plain">未自评</span>') + '</span>' +
      '<a class="btn btn-sm btn-soft" href="#/afternoon?tab=practice&rp=' + encodeURIComponent(p.key) +
      '&start=1">' + (done ? '继续自评' : '开始自评') + '</a></div>';
  }

  /* 作答按题号保留最近一次：同题重做后导出不会出现重复题 */
  function saveAnswer(q, st, score, max, rate) {
    var all = answersAll();
    var type = groupOf(q);
    var answers = {};
    /* 只保存提交时的答案快照；提交后为巩固而修改的草稿不写入作答记录 */
    var savedAnswers = st.lockedAnswers || st.answers;
    Object.keys(savedAnswers).forEach(function (i) {
      if (String(savedAnswers[i] || '').trim()) answers[i] = savedAnswers[i];
    });
    all[q.id] = {
      id: 'AFA-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      ts: Date.now(),
      qid: q.id,
      title: questionTitle(q),
      type: q.type,
      typeKey: type ? type.key : '',
      difficulty: diffOf(q),
      score: score,
      max: max,
      rate: rate,
      answers: answers
    };
    /* 填空题额外保存 picked，供下次进入练习时回填输入框 */
    if (isFillQ(q)) all[q.id].picked = st.picked || null;
    RK.store.set(KEYS.answers, all);
  }

  function addScore(q, rate, score, max) {
    var type = groupOf(q);
    var all = scoresAll();
    all.push({
      id: 'AFS-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      ts: Date.now(),
      qid: q.id,
      title: questionTitle(q),
      type: q.type,
      typeKey: type ? type.key : '',
      difficulty: diffOf(q),
      score: score,
      max: max,
      rate: rate
    });
    RK.store.set(KEYS.scores, all);
  }

  function markWrong(q, rate) {
    var all = wrongAll();
    var item = all[q.id];
    if (rate < 0.6) {
      item = item || { count: 0 };
      item.count += 1;
      item.lastRate = rate;
      item.lastTs = Date.now();
      item.resolved = false;
      all[q.id] = item;
      RK.store.set(KEYS.wrong, all);
    } else if (item) {
      item.lastRate = rate;
      item.lastTs = Date.now();
      item.resolved = true;
      RK.store.set(KEYS.wrong, all);
    }
  }

  function unresolvedWrong() {
    var wrong = wrongAll();
    return Object.keys(wrong).filter(function (id) {
      var q = RK.getQuestion(id);
      return !wrong[id].resolved && q && !isFillQ(q); /* 填空错题归刷题练习的填空专项，不混入下午案例错题 */
    }).map(function (id) {
      return RK.getQuestion(id);
    });
  }

  /* 填空专项错题：供刷题练习页的填空独立区域取用，沿用原下午存储键保留历史记录 */
  function unresolvedFillWrong() {
    var wrong = wrongAll();
    return Object.keys(wrong).filter(function (id) {
      var q = RK.getQuestion(id);
      return !wrong[id].resolved && q && isFillQ(q);
    }).map(function (id) {
      return RK.getQuestion(id);
    });
  }

  /* ---------------- 进度计算 ---------------- */
  function pointsOfGroup(groupKey) {
    var cfg = studyCfg();
    if (!cfg) return [];
    return (cfg.points || []).filter(function (p) { return p.group === groupKey; });
  }

  function pointsForQuestion(qid) {
    var cfg = studyCfg();
    if (!cfg) return [];
    return (cfg.points || []).filter(function (p) { return (p.questions || []).indexOf(qid) >= 0; });
  }

  function pointsLinkHtml(qid) {
    var pts = pointsForQuestion(qid);
    if (!pts.length) return '';
    return pts.map(function (p) {
      return '<a class="badge badge-plain" title="' + U.esc(p.id + ' ' + p.title) +
        '" href="#/afternoon?tab=study&kp=' + encodeURIComponent(p.id) + '">回看 ' + U.esc(p.id) + '</a>';
    }).join(' ');
  }

  /* 单题型进度 = 考点掌握 40% + 已练覆盖 30% + 平均自评得分率 30%；填空无考点用 覆盖 50% + 得分率 50% */
  function statsOf(type) {
    var pool = questionsOf(type);
    var scores = scoresAll().filter(function (s) { return s.typeKey === type.key; });
    var seen = {};
    var sumRate = 0;
    scores.forEach(function (s) {
      seen[s.qid] = true;
      sumRate += Number(s.rate) || 0;
    });
    var attempted = Object.keys(seen).length;
    var coverage = pool.length ? Math.min(1, attempted / pool.length) : 0;
    var avgRate = scores.length ? sumRate / scores.length : null;
    var pts = pointsOfGroup(type.key);
    var mastered = pts.filter(function (p) { return isMastered(p.id); }).length;
    var mastery = pts.length ? mastered / pts.length : 0;
    var progress = pts.length
      ? mastery * 0.4 + coverage * 0.3 + (avgRate || 0) * 0.3
      : coverage * 0.5 + (avgRate || 0) * 0.5;
    var wrong = unresolvedWrong().filter(function (q) {
      var g = groupOf(q);
      return g && g.key === type.key;
    }).length;
    return {
      total: pool.length,
      attempted: attempted,
      attempts: scores.length,
      avgRate: avgRate,
      coverage: coverage,
      learned: isLearned(type.key),
      mastered: mastered,
      pointsTotal: pts.length,
      progress: progress,
      wrong: wrong
    };
  }

  function overallStats() {
    var rows = AF.types.map(statsOf);
    var ps = pointsStats();
    var total = 0, attempted = 0, attempts = 0, rateSum = 0;
    rows.forEach(function (r) {
      total += r.total;
      attempted += r.attempted;
      attempts += r.attempts;
      rateSum += (r.avgRate || 0) * r.attempts;
    });
    var coverage = total ? Math.min(1, attempted / total) : 0;
    var mastery = ps.total ? ps.mastered / ps.total : 0;
    var avgRate = attempts ? rateSum / attempts : null;
    return {
      progress: mastery * 0.4 + coverage * 0.3 + (avgRate || 0) * 0.3,
      mastered: ps.mastered,
      pointsTotal: ps.total,
      attempted: attempted,
      attempts: attempts,
      avgRate: avgRate
    };
  }

  /* ---------------- 通用片段 ---------------- */
  function tabs(active) {
    var list = [
      { key: 'overview', label: '学习路径', href: '#/afternoon' },
      { key: 'study', label: '考点精讲', href: '#/afternoon?tab=study' },
      { key: 'docs', label: '题型讲解', href: '#/afternoon?tab=docs' },
      { key: 'practice', label: '专项练习', href: '#/afternoon?tab=practice' },
      { key: 'progress', label: '学习进度', href: '#/afternoon?tab=progress' }
    ];
    var h = '<div class="stats-tabs af-tabs" role="tablist" aria-label="下午题学习">';
    list.forEach(function (t) {
      h += '<a class="stats-tab' + (t.key === active ? ' active' : '') + '" href="' + t.href + '"' +
        ' aria-selected="' + (t.key === active ? 'true' : 'false') + '">' + t.label + '</a>';
    });
    return h + '</div>';
  }

  function diffBadge(d) {
    return '<span class="badge badge-plain">难度 ' + d + '/3 · ' + DIFF[d] + '</span>';
  }

  /* 填空专项已迁至「刷题练习 → 填空专项」独立区域，本模块题型筛选只列案例题 */
  function caseTypes() {
    return AF.types.filter(function (t) { return t.key !== 'fill'; });
  }
  function typePills(active, base) {
    var h = '<div class="row-wrap">';
    h += '<a class="badge ' + (active === 'all' ? '' : 'badge-plain') + '" href="' + base + '"' +
      (active === 'all' ? ' style="background:var(--primary);color:#fff"' : '') + '>全部题型</a>';
    caseTypes().forEach(function (t) {
      var on = active === t.key;
      h += '<a class="badge ' + (on ? '' : 'badge-plain') + '" href="' + base + '&k=' + t.key + '"' +
        (on ? ' style="background:' + t.color + ';color:#fff"' : '') + '>' + U.esc(t.short) + '</a>';
    });
    return h + '</div>';
  }

  function progressBar(rate) {
    return RK.ui.bar(rate, 'af-progress');
  }

  function scoreBar(rate) {
    return RK.ui.bar(rate, U.rateClass(rate));
  }

  function typeActionLinks(t) {
    return '<div class="row-wrap">' +
      '<a class="btn btn-sm btn-soft" href="#/afternoon?tab=docs&k=' + t.key + '">看讲解</a>' +
      '<a class="btn btn-sm btn-ghost" href="#/afternoon?tab=practice&k=' + t.key + '">去练习</a>' +
      '</div>';
  }

  /* ---------------- 学习路径 ---------------- */
  function renderStage(st, index) {
    var h = '<div class="card af-stage" style="box-shadow:none;background:var(--surface-2)">';
    h += '<div class="row" style="align-items:flex-start">';
    h += '<span class="step-no" style="flex:0 0 auto">' + (index + 1) + '</span><div>';
    h += '<h3 style="font-size:14.5px">' + U.esc(st.name) + '</h3>';
    h += '<div class="dim" style="font-size:12px;margin-top:2px">' + U.esc(st.weeks) + ' · ' + U.esc(st.goal) + '</div>';
    h += '</div></div>';
    h += '<div class="row-wrap mt-8">';
    st.focus.forEach(function (k) {
      var t = typeByKey(k);
      if (t) h += '<a class="badge badge-plain" href="#/afternoon?tab=docs&k=' + t.key + '">' + U.esc(t.short) + '</a>';
    });
    h += '</div>';
    h += '<ul class="af-stage-tasks">';
    st.tasks.forEach(function (task) { h += '<li>' + U.esc(task) + '</li>'; });
    h += '</ul>';
    h += '<div class="dim" style="font-size:12px;line-height:1.7">' + U.esc(st.advice) + '</div>';
    return h + '</div>';
  }

  function renderOverview() {
    var o = overallStats();
    var h = tabs('overview');

    h += '<div class="card mt-16">';
    h += '<div class="row" style="align-items:flex-start"><div>';
    h += '<h2 style="font-size:18px">应用技术（案例分析）</h2>';
    h += '<p class="muted mt-8" style="font-size:13.5px;line-height:1.8;margin:0">' + U.esc(AF.exam.desc) + '</p>';
    h += '</div><span class="spacer"></span><a class="btn" href="#/afternoon?tab=practice">开始专项练习</a></div>';
    h += '<div class="grid grid-4 mt-16">' +
      '<div class="kpi"><span class="kpi-label">卷面满分</span><span class="kpi-value">' + AF.exam.total + ' <small>分</small></span></div>' +
      '<div class="kpi"><span class="kpi-label">合格线</span><span class="kpi-value">' + AF.exam.pass + ' <small>分</small></span></div>' +
      '<div class="kpi"><span class="kpi-label">考试时长</span><span class="kpi-value">' + AF.exam.minutes + ' <small>分钟</small></span></div>' +
      '<div class="kpi"><span class="kpi-label">完成题量</span><span class="kpi-value">5 <small>/ 6 选 5</small></span></div>' +
      '</div>';
    h += '<div class="divider"></div>';
    h += '<div class="row" style="justify-content:space-between"><span class="dim" style="font-size:12.5px">本模块总进度（考点掌握 40% + 已练覆盖 30% + 平均得分率 30%）</span>' +
      '<strong style="font-size:13px">' + U.pct(o.progress) + '</strong></div>' + progressBar(o.progress);
    h += '<div class="row-wrap mt-8" style="font-size:12px;color:var(--text-3)">' +
      '<span>已掌握 ' + o.mastered + '/' + o.pointsTotal + ' 个考点</span><span>·</span>' +
      '<span>已练 ' + o.attempted + ' 道</span><span>·</span>' +
      '<span>平均得分率 ' + (o.avgRate === null ? '—' : U.pct(o.avgRate)) + '</span>' +
      '</div></div>';

    h += '<div class="card"><div class="row" style="align-items:flex-start"><div>' +
      '<h2 style="font-size:15.5px">两阶段学习：考点精讲 → 对应练习</h2>' +
      '<div class="dim mt-8" style="font-size:12.8px;line-height:1.75">' +
      '先逐考点学知识点讲解、作答方法与答题技巧，标记“已掌握”后才解锁该考点的练习。' +
      '当前已掌握 ' + o.mastered + ' / ' + o.pointsTotal + ' 个考点（覆盖大纲六章）。</div>' +
      '</div><span class="spacer"></span><a class="btn" href="#/afternoon?tab=study">进入考点精讲</a></div></div>';

    h += '<div class="card"><div class="card-head"><h2>分阶段学习路线</h2>' +
      '<span class="hint">按“模板题 → 硬核题 → 代码题 → 套卷”推进，约 6 周</span></div>';
    h += '<div class="grid grid-2 af-stage-grid">' + AF.stages.map(renderStage).join('') + '</div></div>';

    h += '<div class="card"><div class="card-head"><h2>建议学习顺序</h2><span class="hint">先拿稳模板分，再攻计算与 SQL，最后固定一门代码语言</span></div>';
    h += '<div class="path-list">';
    var orderKeys = AF.order.slice();
    caseTypes().forEach(function (t) {
      if (orderKeys.indexOf(t.key) < 0) orderKeys.push(t.key);
    });
    orderKeys.forEach(function (key, i) {
      var t = typeByKey(key);
      if (!t) return;
      h += '<div class="path-step af-order-step">' +
        '<span class="step-no">' + (i + 1) + '</span>' +
        '<div class="af-order-body"><div class="row-wrap" style="gap:6px">' +
        '<strong>' + U.esc(t.name) + '</strong>' +
        '<span class="badge badge-plain">' + U.esc(t.slot) + '</span>' +
        '</div><div class="dim" style="font-size:12.5px;line-height:1.7;margin-top:3px">' + U.esc(t.summary) + '</div>' +
        '<div class="row-wrap mt-8">' + typeActionLinks(t) + '</div></div></div>';
    });
    h += '</div></div>';

    h += renderCheatSheet();
    return h;
  }

  /* 考前速记：按题型下拉查看对应考点的 tips（答题技巧 / 得分关键词） */
  function cheatSheetListHtml(g) {
    var cfg = studyCfg();
    if (!cfg) return '';
    var t = typeByKey(g);
    var list = (cfg.points || []).filter(function (p) { return p.group === g; });
    if (!list.length) return '<div class="dim" style="font-size:12.5px">该模块暂无必背句式</div>';
    var h = '<div class="af-detail-block"><div class="af-detail-label">' +
      '<i class="dot" style="background:' + (t ? t.color : 'var(--primary)') + '"></i> ' +
      U.esc(t ? t.name : g) + '（' + list.length + ' 个考点）</div>';
    list.forEach(function (p) {
      h += '<div class="af-detail-line"><div style="font-size:12.8px;line-height:1.7"><strong>' +
        U.esc(p.id) + ' ' + U.esc(p.title) + '</strong></div><ul class="af-checklist" style="margin-top:2px">' +
        (p.tips || []).map(function (tip) { return '<li>' + U.esc(tip) + '</li>'; }).join('') +
        '</ul></div>';
    });
    return h + '</div>';
  }

  function renderCheatSheet() {
    var cfg = studyCfg();
    if (!cfg) return '';
    var groups = ['dfd', 'uml', 'db', 'algo', 'code'];
    var h = '<div class="card"><div class="card-head"><h2>考前速记 · 必背句式</h2>' +
      '<span class="hint">选择模块查看该模块的必背句式（答题技巧 / 得分关键词），考前逐条自测</span></div>' +
      '<label class="af-cheat-pick">模块 <select data-af-cheat-group>' +
      groups.map(function (g) {
        var t = typeByKey(g);
        return '<option value="' + U.esc(g) + '">' + U.esc(t ? t.name : g) + '</option>';
      }).join('') +
      '</select></label><div class="af-rec-detail" data-af-cheat-body>' +
      cheatSheetListHtml(groups[0]) + '</div></div>';
    return h;
  }

  /* ---------------- 题型讲解 ---------------- */
  function renderDocs(params) {
    var t = typeByKey(params.k);
    if (!t || t.key === 'fill') t = caseTypes()[0]; /* 填空讲解已迁出本模块 */
    var st = statsOf(t);
    var fillType = typeof t.guide.example === 'string';
    var h = tabs('docs');
    h += '<div class="mt-16">' + typePills(t.key, '#/afternoon?tab=docs') + '</div>';
    h += '<div class="dim mt-8" style="font-size:12px;line-height:1.7">本页看整题特征、示例分析与交卷检查；逐考点的知识点讲解、作答方法与答题技巧见 <a href="#/afternoon?tab=study">考点精讲</a>。</div>';

    h += '<div class="grid mt-16 af-doc-grid" style="grid-template-columns:minmax(0,1fr) 320px">';
    h += '<div class="card">';

    h += '<div class="row" style="align-items:flex-start"><div>';
    h += '<h2 style="font-size:19px"><i class="dot" style="background:' + t.color + ';width:10px;height:10px"></i> ' + U.esc(t.name) + '</h2>';
    h += '<div class="dim mt-8" style="font-size:12.5px">' + U.esc(t.slot) + ' · 题库 ' + st.total + ' 道 · 已练 ' + st.attempted + ' 道</div>';
    h += '</div><span class="spacer"></span><div style="width:120px;flex:0 0 auto">' + progressBar(st.progress) + '</div><strong style="font-size:13px;margin-left:8px">' + U.pct(st.progress) + '</strong></div>';
    h += '<p class="muted mt-16" style="font-size:14px;line-height:1.8;margin-bottom:0">' + U.esc(t.summary) + '</p>';
    h += '<div class="explain mt-16" style="border-left-color:' + t.color + '"><div class="ex-title">题型特征</div>' + U.esc(fillType ? t.guide.trait : t.guide.form) + '</div>';
    h += '<div class="explain mt-8" style="border-left-color:var(--primary)"><div class="ex-title">考情提示</div>' + U.esc(t.examHint) + '</div>';

    if (fillType) {
      h += '<div class="divider"></div>';
      h += '<h3 style="font-size:14.5px;margin-bottom:8px">解题思路</h3>';
      h += '<div class="path-list">';
      t.guide.steps.forEach(function (step, i) {
        h += '<div class="path-step"><span class="step-no">' + (i + 1) + '</span><span style="font-size:12.8px">' + U.esc(step) + '</span></div>';
      });
      h += '</div>';
    } else {
      var groupPts = pointsOfGroup(t.key);
      h += '<div class="explain mt-16" style="border-left-color:var(--primary)"><div class="ex-title">逐考点讲解与作答方法</div>' +
        '<div style="font-size:12.8px;line-height:1.75">本类共 ' + groupPts.length +
        ' 个考点，知识点讲解、标准答题步骤、答题技巧 / 得分关键词与示例作答见「考点精讲」（按考点学完可解锁对应练习）。' +
        '<a class="btn btn-sm btn-soft" style="margin-left:8px" href="#/afternoon?tab=study">去考点精讲</a></div></div>';
    }

    h += '<div class="divider"></div>';
    h += '<h3 style="font-size:14.5px;margin-bottom:8px">示例分析</h3>';
    if (fillType) {
      h += '<div class="af-example"><div class="af-example-title">示例</div>' +
        '<p class="dim" style="font-size:13px;line-height:1.8">' + U.esc(t.guide.example) + '</p></div>';
    } else {
      h += '<div class="af-example"><div class="af-example-title">' + U.esc(t.guide.example.title) + '</div>';
      h += '<p class="dim" style="font-size:13px;line-height:1.8">' + U.esc(t.guide.example.background) + '</p>';
      t.guide.example.asks.forEach(function (ask, i) {
        h += '<div class="af-ask"><div class="af-ask-q">（' + (i + 1) + '）' + U.esc(ask.q) + '</div>';
        h += '<div class="explain" style="margin:8px 0 0"><div class="ex-title ok">参考答案</div>' +
          '<div class="af-ref">' + U.esc(ask.answer) + '</div></div>';
        if (ask.note) h += '<div class="dim" style="font-size:12px;line-height:1.7;margin-top:5px">踩分提示：' + U.esc(ask.note) + '</div>';
        h += '</div>';
      });
      h += '<div class="af-takeaway">一句话记住：' + U.esc(t.guide.example.takeaway) + '</div></div>';
    }

    h += '<div class="divider"></div>';
    h += '<h3 style="font-size:14.5px;margin-bottom:8px">交卷前检查清单</h3>';
    h += '<ul class="af-checklist">';
    t.guide.checklist.forEach(function (item) { h += '<li>' + U.esc(item) + '</li>'; });
    h += '</ul>';

    h += '</div>';

    /* 侧栏 */
    h += '<div class="stack">';
    if (fillType) {
      h += '<div class="card"><div class="card-head"><h2>要点速览</h2></div>';
      t.points.forEach(function (blk) {
        h += '<div class="point-block" style="margin-top:10px"><h4>' + U.esc(blk.title) + '</h4><ul>';
        blk.items.forEach(function (it) { h += '<li>' + U.esc(it) + '</li>'; });
        h += '</ul></div>';
      });
      h += '</div>';
    }

    if (fillType) {
      h += '<div class="card"><div class="card-head"><h2>学习路径</h2></div><div class="path-list">';
      if (t.path.goal) h += '<div class="path-step" style="padding:9px 11px"><strong>目标</strong><div class="dim">' + U.esc(t.path.goal) + '</div></div>';
      if (t.path.weeks) h += '<div class="path-step" style="padding:9px 11px"><strong>节奏</strong><div class="dim">' + U.esc(t.path.weeks) + '</div></div>';
      (t.path.tasks || []).forEach(function (p, i) {
        h += '<div class="path-step" style="padding:9px 11px"><span class="step-no">' + (i + 1) + '</span><span style="font-size:12.8px">' + U.esc(p) + '</span></div>';
      });
      if (t.path.advice) h += '<div class="path-step" style="padding:9px 11px"><strong>建议</strong><div class="dim">' + U.esc(t.path.advice) + '</div></div>';
      h += '</div></div>';
    }

    h += '<div class="card"><div class="card-head"><h2>高频失分点</h2></div><div class="explain" style="border-left-color:var(--danger)">';
    t.pitfalls.forEach(function (p) { h += '<div style="margin:3px 0;font-size:12.8px">× ' + U.esc(p) + '</div>'; });
    h += '</div></div>';

    h += '<div class="card"><div class="card-head"><h2>下一步</h2></div>' +
      '<p class="dim" style="font-size:12.5px;line-height:1.7">看完整篇讲解后，先自己复述解题步骤，再做 1 道本类题目。</p>' +
      '<div class="stack">' +
      '<button type="button" class="btn btn-sm' + (st.learned ? ' btn-ghost' : '') + '" data-af-act="learn" data-key="' + t.key + '">' +
      (st.learned ? '取消“已读”标记' : '标记本类已读') + '</button>' +
      '<a class="btn btn-sm btn-soft" href="#/afternoon?tab=practice&k=' + t.key + '">练本类题目</a>' +
      '<a class="btn btn-sm btn-ghost" href="' + U.assetUrl(encodeURI(t.doc)) + '" target="_blank" rel="noopener">打开 ' + U.esc(t.docSection) + '</a>' +
      '</div></div>';

    h += '</div></div>';
    return h;
  }

  /* ---------------- 考点精讲：两阶段（先知识+方法，后练习） ---------------- */
  /* 第三级折叠：考点内的内容块，默认仅“知识点讲解”展开 */
  function renderStudySection(pid, key, label, inner) {
    var open = isSectionOpen(pid, key);
    var skey = pid + '|' + key;
    return '<div class="af-fold af-section' + (open ? ' is-open' : '') +
      '" data-af-fold="section" data-key="' + U.esc(skey) + '">' +
      '<button type="button" class="af-fold-head af-section-head" data-af-fold-toggle="section" data-key="' +
      U.esc(skey) + '" aria-expanded="' + (open ? 'true' : 'false') + '">' +
      '<span class="af-chevron"></span><span class="af-fold-title">' + U.esc(label) + '</span>' +
      '<span class="af-fold-hint">' + (open ? '收起' : '展开') + '</span></button>' +
      '<div class="af-fold-body"><div class="af-fold-inner">' + inner + '</div></div></div>';
  }
  /* 知识点讲解：两句速览（核心/判据） + 结构化详细讲解五段（核心概念/关键要点/常见考法/典型例题/标准作答思路） */
  function renderLecture(p) {
    var h = '';
    if ((p.knowledge || []).length) {
      h += '<ul class="af-checklist">' + (p.knowledge || []).map(function (k) {
        var m = /^(核心|判据|易错)：/.exec(k);
        return '<li>' + (m ? '<strong>' + U.esc(m[1]) + '：</strong>' + U.esc(k.slice(m[0].length)) : U.esc(k)) + '</li>';
      }).join('') + '</ul>';
    }
    var L = p.lecture;
    if (!L) return h;
    if (L.concept) {
      h += '<div class="af-ask"><div class="af-ask-q">核心概念</div>' +
        '<div class="af-ref">' + U.esc(L.concept) + '</div></div>';
    }
    if ((L.keyPoints || []).length) {
      h += '<div class="af-ask"><div class="af-ask-q">关键要点</div><ul class="af-checklist">' +
        L.keyPoints.map(function (x) { return '<li>' + U.esc(x) + '</li>'; }).join('') + '</ul></div>';
    }
    if ((L.examWays || []).length) {
      h += '<div class="af-ask"><div class="af-ask-q">常见考法</div><ul class="af-checklist">' +
        L.examWays.map(function (x) { return '<li>' + U.esc(x) + '</li>'; }).join('') + '</ul></div>';
    }
    if (L.example && (L.example.q || L.example.ask)) {
      h += '<div class="af-ask"><div class="af-ask-q">典型例题</div><div class="af-ref">' +
        (L.example.q ? '<div>' + U.esc(L.example.q) + '</div>' : '') +
        (L.example.ask ? '<div style="margin-top:3px"><strong>问题</strong>：' + U.esc(L.example.ask) + '</div>' : '') +
        (L.example.answer ? '<div style="margin-top:3px"><strong>参考答案</strong>：' + U.esc(L.example.answer) + '</div>' : '') +
        '</div></div>';
    }
    if ((L.approach || []).length) {
      h += '<div class="af-ask"><div class="af-ask-q">标准作答思路</div><div class="path-list">' +
        L.approach.map(function (s, i) {
          return '<div class="path-step"><span class="step-no">' + (i + 1) + '</span>' +
            '<span style="font-size:12.8px;line-height:1.75">' + U.esc(s) + '</span></div>';
        }).join('') + '</div></div>';
    }
    return h;
  }

  function renderStudyPoint(p, openId) {
    var done = isMastered(p.id);
    var open = isPointOpen(p.id) || openId === p.id;
    var h = '<div class="af-fold point-block af-kp' + (open ? ' is-open' : '') +
      '" data-af-fold="point" data-key="' + U.esc(p.id) + '" data-af-kp="' + U.esc(p.id) + '">';
    h += '<button type="button" class="af-fold-head" data-af-fold-toggle="point" data-key="' + U.esc(p.id) + '"' +
      ' aria-expanded="' + (open ? 'true' : 'false') + '">' +
      '<span class="af-chevron"></span><span class="af-fold-title">' +
      '<span class="badge badge-plain">' + U.esc(p.id) + '</span> ' + U.esc(p.title) + '</span>' +
      '<span class="badge badge-ok" data-af-master-badge="' + U.esc(p.id) + '"' +
      (done ? '' : ' style="display:none"') + '>已掌握</span>' +
      '<span class="af-fold-hint">' + (open ? '收起' : '展开') + '</span></button>';
    h += '<div class="af-fold-body"><div class="af-fold-inner af-rec-detail">';
    h += '<div class="row-wrap">' + (p.chapters || []).map(function (c) {
      return '<span class="badge badge-plain">' + U.esc(c) + '</span>';
    }).join('') + '</div>';
    h += renderStudySection(p.id, 'knowledge', '知识点讲解', renderLecture(p));
    h += renderStudySection(p.id, 'method', '作答步骤',
      '<div class="path-list">' + (p.method || []).map(function (m, i) {
        return '<div class="path-step"><span class="step-no">' + (i + 1) + '</span>' +
          '<span style="font-size:12.8px;line-height:1.75">' + U.esc(m) + '</span></div>';
      }).join('') + '</div>');
    if ((p.tips || []).length) {
      h += renderStudySection(p.id, 'tips', '易错提醒 · 必写术语',
        '<ul class="af-checklist">' + p.tips.map(function (tip) {
          return '<li>' + U.esc(tip) + '</li>';
        }).join('') + '</ul>');
    }
    h += renderStudySection(p.id, 'align', '考情对齐', renderExamAlign(p));
    if (p.example) {
      h += renderStudySection(p.id, 'example', '模板与示例', renderExampleBlock(p.example));
    }
    if (p.quiz) {
      var qp = isQuizPassed(p.id);
      h += renderStudySection(p.id, 'quiz', '考点自测（写出关键词即通过）',
        '<div class="af-ask"><div class="af-ask-q">' + U.esc(p.quiz.q) + '</div>' +
        '<textarea class="af-ans" data-af-quiz="' + U.esc(p.id) + '"' +
        ' placeholder="先默写作答，再点检查；写出关键词即可，不必逐字一致"></textarea>' +
        '<div class="row-wrap mt-8" style="gap:8px;align-items:center">' +
        '<button type="button" class="btn btn-sm" data-af-act="quiz-check" data-id="' + U.esc(p.id) + '">检查自测</button>' +
        '<span class="dim" data-af-quiz-res="' + U.esc(p.id) + '" style="font-size:12px">' +
        (qp ? '此前已通过，可重新作答' : '') + '</span></div>' +
        '<details class="af-rec" style="margin-top:8px"><summary><span class="af-chevron"></span><span class="af-rec-title">查看参考答案与关键词</span></summary>' +
        '<div class="af-rec-detail"><div class="af-detail-text">' + U.esc(p.quiz.a) + '</div>' +
        '<div class="row-wrap mt-8">' + (p.quiz.keys || []).map(function (k) {
          return '<span class="badge badge-plain">' + U.esc(k) + '</span>';
        }).join(' ') + '</div></div></details>' +
        '</div>');
    }
    h += '<div class="row mt-8" style="gap:8px;flex-wrap:wrap">' +
      '<button type="button" class="btn btn-sm' + (done ? ' btn-ghost' : '') +
      '" data-af-act="master" data-id="' + U.esc(p.id) + '">' +
      (done ? '取消“已掌握”标记' : '标记本考点已掌握') + '</button>' +
      '<span class="dim" data-af-master-hint="' + U.esc(p.id) + '" style="font-size:12px">' + U.esc(masterHintText(p, done)) + '</span>' +
      '<span class="dim" style="font-size:12px">关联练习 ' + (p.questions || []).length + ' 道 · 阶段二解锁</span></div>';
    return h + '</div></div></div>';
  }

  function renderStudy(params) {
    var cfg = studyCfg();
    var h = tabs('study');
    if (!cfg) return h + '<div class="card mt-16">考点数据未加载（data-afternoon.js）</div>';
    var openId = params && params.kp ? params.kp : '';
    var st = pointsStats();
    h += '<div class="card mt-16"><div class="row" style="align-items:flex-start"><div>' +
      '<h2 style="font-size:18px">考点精讲 · 两阶段学习</h2>' +
      '<p class="muted mt-8" style="font-size:13.5px;line-height:1.8;margin:0">' + U.esc(cfg.note) + '</p>' +
      '</div><span class="spacer"></span><div id="af-study-progress" style="width:160px;flex:0 0 auto">' +
      progressBar(st.total ? st.mastered / st.total : 0) + '</div>' +
      '<strong id="af-study-mastered-count" style="font-size:13px;margin-left:8px">' + st.mastered + ' / ' + st.total + '</strong></div>';
    h += '<div class="divider"></div><div class="path-list">';
    (cfg.phases || []).forEach(function (ph) {
      h += '<div class="path-step"><span class="step-no">' + ph.no + '</span>' +
        '<div><strong style="font-size:13.5px">' + U.esc(ph.name) + '</strong>' +
        '<div class="dim" style="font-size:12.8px;line-height:1.75;margin-top:2px">' + U.esc(ph.desc) + '</div></div></div>';
    });
    h += '</div></div>';
    h += '<div class="dim mt-8" style="font-size:12px;line-height:1.7">本页按考点学核心概念、作答步骤、易错提醒与规范模板；' +
      '整题特征与交卷检查清单见 <a href="#/afternoon?tab=docs">题型讲解</a>。</div>';

    /* 快捷操作条：题型直达 + 全部展开/收起 + 只看未掌握 */
    var onlyUn = !!foldAll().onlyUnmastered;
    h += '<div class="af-shortcut"><div class="row-wrap" style="gap:6px">' +
      STUDY_GROUPS.map(function (g) {
        var t = typeByKey(g);
        return '<button type="button" class="btn btn-sm btn-ghost" data-af-act="jump-group" data-key="' + g + '">' +
          U.esc(t ? t.short : g) + '</button>';
      }).join('') +
      '<span class="spacer"></span>' +
      '<button type="button" class="btn btn-sm btn-ghost" data-af-act="fold-all" data-open="1">全部展开</button>' +
      '<button type="button" class="btn btn-sm btn-ghost" data-af-act="fold-all" data-open="0">全部收起</button>' +
      '<button type="button" class="btn btn-sm' + (onlyUn ? ' btn-soft' : ' btn-ghost') +
      '" data-af-act="toggle-unmastered">' + (onlyUn ? '显示全部' : '只看未掌握') + '</button>' +
      '</div></div>';

    /* 第一阶段：三级折叠（题型组 → 考点 → 内容块） */
    h += '<div class="card"><div class="card-head"><h2>第一阶段 · 考点精讲</h2>' +
      '<span class="hint">三级折叠：题型组 → 考点 → 内容块；默认只展开首个题型与首个考点，读完再标记“已掌握”</span></div>';
    STUDY_GROUPS.forEach(function (g) {
      var list = (cfg.points || []).filter(function (p) {
        return p.group === g && (!onlyUn || !isMastered(p.id));
      });
      if (!list.length) return;
      var t = typeByKey(g);
      var gopen = isGroupOpen(g) || (openId && list.some(function (p) { return p.id === openId; }));
      var masteredN = list.filter(function (p) { return isMastered(p.id); }).length;
      h += '<div class="af-fold af-group point-block' + (gopen ? ' is-open' : '') +
        '" data-af-fold="group" data-key="' + g + '" data-af-group="' + g + '">';
      h += '<button type="button" class="af-fold-head af-group-head" data-af-fold-toggle="group" data-key="' + g + '"' +
        ' aria-expanded="' + (gopen ? 'true' : 'false') + '">' +
        '<span class="af-chevron"></span>' +
        '<i class="dot" style="background:' + (t ? t.color : 'var(--primary)') + '"></i>' +
        '<span class="af-fold-title">' + U.esc(t ? t.name : g) + '（' + list.length + ' 考点）</span>' +
        '<span class="badge badge-plain">' + masteredN + ' / ' + list.length + ' 已掌握</span>' +
        '<span class="af-fold-hint">' + (gopen ? '收起' : '展开') + '</span></button>';
      h += '<div class="af-fold-body"><div class="af-fold-inner">';
      list.forEach(function (p) { h += renderStudyPoint(p, openId); });
      h += '</div></div></div>';
    });
    h += '</div>';

    /* 第二阶段：只列已掌握考点的练习入口，题号直达 */
    h += '<div class="card"><div class="card-head"><h2>第二阶段 · 对应练习</h2>' +
      '<span class="hint">已掌握考点解锁练习；点题目直达单题练习</span></div>' +
      '<div id="af-study-phase2">' + renderStudyPhase2() + '</div></div>';
    return h;
  }

  function renderStudyPhase2() {
    var cfg = studyCfg();
    if (!cfg) return '';
    var h = '';
    var groupOrder = ['dfd', 'uml', 'db', 'algo', 'code'];
    var any = false;
    groupOrder.forEach(function (g) {
      var list = (cfg.points || []).filter(function (p) { return p.group === g && isMastered(p.id); });
      if (!list.length) return;
      any = true;
      var t = typeByKey(g);
      var gopen = isPhase2GroupOpen(g);
      h += '<div class="af-fold af-group point-block' + (gopen ? ' is-open' : '') +
        '" data-af-fold="phase2group" data-key="' + g + '">';
      h += '<button type="button" class="af-fold-head af-group-head" data-af-fold-toggle="phase2group" data-key="' + g + '"' +
        ' aria-expanded="' + (gopen ? 'true' : 'false') + '">' +
        '<span class="af-chevron"></span>' +
        '<i class="dot" style="background:' + (t ? t.color : 'var(--primary)') + '"></i>' +
        '<span class="af-fold-title">' + U.esc(t ? t.name : g) + ' · 对应练习</span>' +
        '<span class="badge badge-ok">' + list.length + ' 已解锁</span>' +
        '<span class="af-fold-hint">' + (gopen ? '收起' : '展开') + '</span></button>';
      h += '<div class="af-fold-body"><div class="af-fold-inner af-rec-detail">';
      list.forEach(function (p) {
        h += '<div class="af-detail-line"><div class="row-wrap" style="justify-content:space-between;gap:6px">' +
          '<span><span class="badge badge-plain">' + U.esc(p.id) + '</span> ' + U.esc(p.title) + '</span>' +
          '<span class="badge badge-ok">已解锁</span>' +
          '</div><div class="row-wrap mt-8">' + pointPracticeLinks(p) + '</div></div>';
      });
      h += '</div></div></div>';
    });
    var st = pointsStats();
    var remain = st.total - st.mastered;
    if (!any) {
      h += '<div class="empty">还没有已掌握的考点。先回第一阶段学习并标记“已掌握”，对应练习会自动出现在这里。</div>';
    } else if (remain > 0) {
      h += '<div class="dim" style="font-size:12.5px;line-height:1.75;margin-top:10px">还有 ' + remain + ' 个考点待掌握，先回第一阶段学习并标记。</div>';
    } else {
      h += '<div class="dim" style="font-size:12.5px;line-height:1.75;margin-top:10px">全部 ' + st.total + ' 个考点已掌握，可进入「专项练习」或套卷实战。</div>';
    }
    return h;
  }

  /* ---------------- 练习：筛选 ---------------- */
  function filteredPool(key, diff) {
    var pool = key === 'all' ? allQuestions() : (typeByKey(key) ? questionsOf(typeByKey(key)) : allQuestions());
    if (diff && diff !== 'all') pool = pool.filter(function (q) { return diffOf(q) === Number(diff); });
    return pool;
  }

  function practiceHomeLink(key, diff) {
    return '#/afternoon?tab=practice&k=' + (key || 'all') + '&d=' + (diff || 'all');
  }

  function renderPracticeHome(params) {
    var key = params.k || 'all';
    var diff = params.d || 'all';
    var pool = filteredPool(key, diff);
    var h = tabs('practice');

    h += '<div class="card mt-16"><div class="card-head"><h2>选择练习范围</h2>' +
      '<span class="hint">按题型与难度筛选：案例逐问自评；填空专项在「刷题练习」页最下方</span></div>';
    h += typePills(key, practiceHomeLink('all', diff).replace('&k=all', ''));

    h += '<div class="row-wrap mt-16">';
    h += '<span class="dim" style="font-size:12.5px;min-width:56px">难度</span>';
    h += '<a class="badge ' + (diff === 'all' ? '' : 'badge-plain') + '" href="' + practiceHomeLink(key, 'all') + '">全部</a>';
    [1, 2, 3].forEach(function (d) {
      h += '<a class="badge ' + (Number(diff) === d ? '' : 'badge-plain') + '" href="' + practiceHomeLink(key, d) + '"' +
        (Number(diff) === d ? ' style="background:var(--primary);color:#fff"' : '') + '>' + DIFF[d] + ' · ' + d + '/3</a>';
    });
    h += '<span class="spacer"></span>';
    h += '<span class="dim" style="font-size:12.5px">可练 <strong>' + pool.length + '</strong> 道</span>';
    h += '</div>';

    h += '<div class="divider"></div>';
    h += '<div class="row-wrap">';
    if (pool.length) {
      h += '<a class="btn" href="' + practiceHomeLink(key, diff) + '&start=1"' +
        (key === 'all' ? ' title="五类题型各抽 1 道，某类无题时从其他题型补足到 5 道"' : '') +
        '>开始练习（' + Math.min(pool.length, key === 'all' ? 5 : 6) + ' 道）</a>';
    } else {
      h += '<span class="dim" style="font-size:12.5px">当前筛选下没有题目，换一个题型或难度。</span>';
    }
    var wrong = unresolvedWrong();
    h += '<a class="btn btn-ghost' + (wrong.length ? '' : ' is-disabled') + '" href="#/afternoon?tab=practice&w=1&start=1"' +
      (wrong.length ? '' : ' aria-disabled="true" style="opacity:.5;pointer-events:none"') + '>重做下午错题（' + wrong.length + '）</a>';
    h += '</div></div>';

    var bankCases = RK.bank.afternoon.filter(function (q) { return !isFillQ(q); }).length;
    h += '<div class="card"><div class="card-head"><h2>题库分级</h2><span class="hint">' +
      bankCases + ' 道案例，按题型与难度筛选；填空专项在「刷题练习」页</span></div>';
    h += '<div class="grid grid-3">';
    caseTypes().forEach(function (t) {
      var list = questionsOf(t);
      var counts = { 1: 0, 2: 0, 3: 0 };
      list.forEach(function (q) { counts[diffOf(q)] += 1; });
      var st = statsOf(t);
      h += '<div class="card af-type-card" style="box-shadow:none;background:var(--surface-2)">';
      h += '<div class="mod-top"><span class="mod-name"><i class="dot" style="background:' + t.color + '"></i> ' + U.esc(t.short) + '</span>' +
        '<span class="mod-weight">' + list.length + ' 道</span></div>';
      h += '<div class="row-wrap mt-8" style="font-size:12px;color:var(--text-3)">' +
        '<span>基础 ' + counts[1] + '</span><span>进阶 ' + counts[2] + '</span><span>冲刺 ' + counts[3] + '</span></div>';
      h += '<div class="row mt-8" style="justify-content:space-between;font-size:12px;color:var(--text-3)">' +
        '<span>已练 ' + st.attempted + ' / ' + st.total + '</span><span>平均 ' + (st.avgRate === null ? '—' : U.pct(st.avgRate)) + '</span></div>';
      h += scoreBar(st.attempted ? st.avgRate : null);
      h += '<div class="row-wrap mt-8"><a class="btn btn-sm btn-soft" href="' + practiceHomeLink(t.key, 'all') + '">筛选本类</a>' +
        '<a class="btn btn-sm btn-ghost" href="#/afternoon?tab=docs&k=' + t.key + '">看讲解</a></div>';
      h += '</div>';
    });
    h += '</div></div>';

    h += '<div class="card"><div class="card-head"><h2>用真题检验 · 下午卷逐题自评</h2>' +
      '<span class="hint">自编专项用于练方法，真题整卷用于检验应试</span></div>' +
      '<p class="dim" style="font-size:12.5px;line-height:1.75;margin:0 0 10px">本模块 ' + bankCases +
      ' 道案例为自编专项题；下面收录下午真题整卷（按固定五类组卷），可逐题作答、看参考答案并按每题 0~15 分自评，满分 75。</p>';
    var rps = realPapers();
    if (rps.length) {
      rps.forEach(function (p) { h += realPaperRow(p); });
    } else {
      h += '<div class="empty">真题数据未加载，可到真题题库查看。</div>';
    }
    h += '<div class="row-wrap mt-8"><a class="btn btn-sm btn-ghost" href="#/real">打开真题题库</a></div></div>';

    if (wrong.length) {
      h += '<div class="card"><div class="card-head"><h2>待攻克下午错题</h2><span class="hint">得分率低于 60% 自动记入，达标后自动销号</span></div>';
      wrong.slice(0, 6).forEach(function (q) {
        var t = groupOf(q);
        var w = wrongAll()[q.id] || {};
        var plink = pointsLinkHtml(q.id);
        h += '<div class="task"><span class="task-text">' +
          '<span class="badge badge-plain">' + U.esc(t ? t.short : q.type) + '</span> ' +
          U.esc(questionTitle(q)) + ' <span class="dim">（' + q.id + ' · 错 ' + (w.count || 0) + ' 次）</span>' +
          (plink ? '<span style="display:block;margin-top:4px">' + plink + '</span>' : '') + '</span>' +
          '<a class="btn btn-sm btn-ghost" href="#/afternoon?tab=practice&k=' + (t ? t.key : 'all') + '&d=' + diffOf(q) + '&start=1">重做</a></div>';
      });
      h += '</div>';
    }

    h += renderQuestionIndex();
    return h;
  }

  /* 按题号逐一掌握：把 20 道案例题按题型/子题型分组，逐题直达（含专属补充标记） */
  function renderQuestionIndex() {
    var g = answerGuides();
    if (!g) return '';
    var h = '<div class="card"><div class="card-head"><h2>按题号逐一掌握</h2>' +
      '<span class="hint">逐题练习：先套“本类通用指引”，再看本题专属补充；提交后揭晓</span></div>';
    (g.subtypes || []).forEach(function (sub) {
      var list = RK.bank.afternoon.filter(function (q) {
        if (isFillQ(q)) return false;
        var s = guideSubtypeOf(q);
        return s && s.key === sub.key;
      });
      if (!list.length) return;
      h += '<div class="point-block"><h4>' + U.esc(sub.label) + '（' + list.length + ' 题）</h4>' +
        '<div class="row-wrap" style="margin-top:6px">';
      list.forEach(function (q) {
        var own = !!((g.byQuestion || {})[q.id]);
        h += '<a class="badge ' + (own ? '' : 'badge-plain') + '" href="#/afternoon?tab=practice&qid=' +
          encodeURIComponent(q.id) + '&start=1"' + (own ? ' style="background:var(--warn);color:#fff"' : '') +
          ' title="' + U.esc(questionTitle(q)) + '">' + U.esc(q.id) + (own ? ' ★' : '') + '</a>';
      });
      h += '</div></div>';
    });
    h += '<div class="dim" style="font-size:12px;line-height:1.7;margin-top:10px">' +
      '★ 标记表示该题另有专属得分点补充（如 AF-UML-02 状态图问题 3）。点题号直达单题练习。' +
      '通用指引按题型/子题型覆盖全部 20 道案例题，不重复写相同内容。</div>';
    return h;
  }

  /* ---------------- 练习：会话 ---------------- */
  function sessionSig(params) {
    return [params.w ? 'w-' + params.w : '', params.qid || '', params.k || 'all', params.d || 'all', params.start || ''].join('|');
  }

  function buildSession(params) {
    var list;
    if (params.qid) {
      var one = RK.getQuestion(params.qid);
      list = one ? [one] : [];
    } else if (params.w === 'fill') {
      list = unresolvedFillWrong();
    } else if (params.w) {
      list = unresolvedWrong();
    } else {
      var key = params.k || 'all';
      var diff = params.d || 'all';
      list = filteredPool(key, diff);
      var cap = key === 'all' ? 5 : 6;
      if (key === 'all') {
        /* 全部题型：五类各抽 1 道，某类在当前难度下无题时从其余题补足到 5 道 */
        var chosen = [];
        var used = {};
        caseTypes().forEach(function (t) {
          var bag = U.shuffle(filteredPool(t.key, diff));
          if (bag.length) { chosen.push(bag[0]); used[bag[0].id] = true; }
        });
        if (chosen.length < cap) {
          var rest = U.shuffle(list.filter(function (q) { return !used[q.id]; }));
          for (var i = 0; i < rest.length && chosen.length < cap; i++) {
            chosen.push(rest[i]); used[rest[i].id] = true;
          }
        }
        list = U.shuffle(chosen);
      } else {
        list = U.shuffle(list).slice(0, cap);
      }
    }
    return { sig: sessionSig(params), list: list, idx: 0, states: {}, done: false };
  }

  function ensureSession(params) {
    var sig = sessionSig(params);
    if (sess && sess.sig === sig) return sess;
    sess = buildSession(params);
    return sess;
  }

  function stateOf(q) {
    if (!sess.states[q.id]) {
      var st = { answers: {}, lockedAnswers: null, picked: null, revealed: false, scores: {}, saved: false, total: null, rate: null };
      if (isFillQ(q)) {
        var rec = answersAll()[q.id];
        if (rec && rec.picked && rec.picked.t === 'fill') {
          st.picked = rec.picked;
          st.revealed = true;
          st.saved = true;
          st.total = Number(rec.score) || 0;
          st.rate = Number(rec.rate) || 0;
        }
      }
      sess.states[q.id] = st;
    }
    return sess.states[q.id];
  }

  /* 离开本题时丢弃“提交后练习草稿”，恢复为提交时的答案快照 */
  function discardDraft(q) {
    var st = sess.states[q.id];
    if (st && st.lockedAnswers) st.answers = Object.assign({}, st.lockedAnswers);
  }

  function isFillSession() {
    return !!(sess && sess.list && sess.list.length && isFillQ(sess.list[0]));
  }

  function renderSessionSummary() {
    var rows = [];
    var saved = 0, total = 0, max = 0;
    sess.list.forEach(function (q) {
      var st = sess.states[q.id];
      if (st && st.saved) {
        saved += 1;
        total += st.total;
        max += questionMax(q);
      }
    });
    var rate = max ? total / max : 0;
    var h = '<div class="card-head"><h2>练习小结</h2><span class="hint">' + (sess.list.length ? '本组 ' + sess.list.length + ' 道题' : '没有可练的题目') + '</span></div>';
    h += '<div class="grid grid-3">' +
      '<div class="kpi"><span class="kpi-label">已完成</span><span class="kpi-value">' + saved + ' <small>/ ' + sess.list.length + '</small></span></div>' +
      '<div class="kpi"><span class="kpi-label">得分</span><span class="kpi-value">' + total + ' <small>/ ' + max + '</small></span></div>' +
      '<div class="kpi"><span class="kpi-label">得分率</span><span class="kpi-value">' + U.pct(rate) + '</span></div>' +
      '</div>';
    h += '<div class="mt-16">' + scoreBar(rate) + '</div>';
    h += '<div class="dim mt-8" style="font-size:12px">得分率低于 60% 的题目已记入' +
      (isFillSession() ? '填空专项错题；达标后会自动销号。' : '下午错题；达标后会自动销号。') + '</div>';

    if (sess.list.length) {
      h += '<div class="divider"></div><table class="table"><thead><tr><th>题目</th><th>题型</th><th>难度</th><th>得分</th><th>结果</th></tr></thead><tbody>';
      sess.list.forEach(function (q) {
        var st = sess.states[q.id];
        var t = groupOf(q);
        var r = st && st.saved ? st.rate : null;
        h += '<tr><td>' + U.esc(questionTitle(q)) + '<div class="dim mono" style="font-size:11.5px">' + q.id + '</div></td>' +
          '<td>' + U.esc(t ? t.short : q.type) + '</td>' +
          '<td>' + DIFF[diffOf(q)] + '</td>' +
          '<td class="mono">' + (st && st.saved ? st.total + ' / ' + questionMax(q) : '—') + '</td>' +
          '<td>' + (st && st.saved ? (r >= 0.6 ? '<span class="badge badge-ok">达标</span>' : '<span class="badge badge-bad">需回炉</span>') : '<span class="badge badge-plain">未完成</span>') + '</td></tr>';
      });
      h += '</tbody></table>';
    }

    h += '<div class="row mt-16"><button type="button" class="btn" data-af-act="reset">再练一组</button>' +
      (isFillSession()
        ? '<a class="btn btn-ghost" href="#/practice">返回刷题练习 · 填空专项</a>'
        : '<a class="btn btn-ghost" href="#/afternoon?tab=practice">返回练习首页</a>' +
          '<a class="btn btn-ghost" href="#/afternoon?tab=progress">查看学习进度</a>') + '</div>';
    return h;
  }

  function renderSessionBox() {
    if (!sess.list.length) {
      return '<div class="empty">当前没有可练的题目。' +
        (sess.sig.indexOf('w-') === 0 ? '错题已全部达标。' : '换一个题型或难度试试。') +
        '</div><div class="row mt-16"><a class="btn btn-ghost" href="' +
        (isFillSession() ? '#/practice' : '#/afternoon?tab=practice') + '">返回' +
        (isFillSession() ? '刷题练习 · 填空专项' : '练习首页') + '</a></div>';
    }
    if (sess.done) return renderSessionSummary();

    var q = sess.list[sess.idx];
    var st = stateOf(q);
    var t = groupOf(q);
    var fill = isFillQ(q);
    var maxScore = questionMax(q);
    var h = '';

    h += '<div class="q-head">';
    h += '<span class="badge" style="background:' + (t ? t.color : '#666') + ';color:#fff">' + U.esc(t ? t.short : q.type) + '</span>';
    h += '<span class="badge badge-plain">' + U.esc(q.topic || '') + '</span>';
    h += diffBadge(diffOf(q));
    h += '<span class="spacer"></span><span class="q-index">' + q.id + '</span>';
    if (RK.favorites) h += RK.favorites.buttons(q.id);
    h += '</div>';

    h += '<h2 style="font-size:17px;margin-bottom:10px">' + U.esc(questionTitle(q)) + '</h2>';
    h += '<div class="q-stem" style="font-size:14px">' + U.esc(questionStem(q)).replace(/\n/g, '<br>') + '</div>';

    if (fill) {
      h += RK.media.renderBlocks(q);
      h += RK.answer.renderInputs(q, st.picked);
      if (st.picked) {
        h += RK.answer.renderFeedback(q, st.picked);
        var fs = fillSplit(q);
        h += '<div class="af-panel af-answer-panel"><div class="af-panel-title">答案</div>';
        fs.blanks.forEach(function (b) {
          h += '<div class="af-ask"><div class="af-ask-q" style="font-weight:600">' + U.esc(b.label) + '</div>' +
            '<div class="af-ref">' + U.esc(b.result) + '</div></div>';
        });
        h += '</div>';
        h += analysisPanel(fs.analysis);
      }
    } else {
      if (st.revealed) {
        h += '<div class="dim" style="font-size:12.5px;line-height:1.7;margin:0 0 10px">' +
          '提交后可对照参考答案反复修改上方作答进行巩固；这些修改只在本页生效，不会写入作答记录，' +
          '离开本题后恢复为提交时的内容。</div>';
      }
      q.questions.forEach(function (sub, i) {
        var val = st.answers[i] || '';
        h += '<div class="af-sub">';
        h += '<div class="af-sub-head"><span class="af-sub-q">' + U.esc(sub.q) + '</span>' +
          '<span class="badge badge-plain">' + sub.score + ' 分</span></div>';
        h += '<textarea class="af-ans" data-af-ans="' + i + '" placeholder="先独立写出答案，再对照参考答案自评">' +
          U.esc(val) + '</textarea>';
        if (st.revealed) {
          var sp = caseSplit(q, i);
          h += answerPanel(sp.result);
          h += '<div class="af-panel af-analysis-panel"><div class="af-panel-title">解析</div>' +
            '<div class="af-ref">' + U.esc(sp.analysis || '（本题暂无补充解析）') + '</div>' +
            coverageHtml(st.answers[i], scoreKeysFor(q.id, i)) + '</div>';
          if (!st.saved) {
            var sv = st.scores[i] === undefined ? 0 : st.scores[i];
            h += '<div class="af-score-row"><span>本题自评</span>' +
              '<input type="number" data-af-score="' + i + '" min="0" max="' + sub.score + '" step="1" value="' + sv + '">' +
              '<span>/ ' + sub.score + ' 分</span></div>';
          } else {
            h += '<div class="af-score-row"><span class="badge ' + (Number(st.scores[i]) >= sub.score * 0.6 ? 'badge-ok' : 'badge-bad') + '">自评 ' + Number(st.scores[i] || 0) + ' / ' + sub.score + ' 分</span></div>';
          }
        }
        h += '</div>';
      });

      if (st.revealed) {
        var curTotal = 0;
        q.questions.forEach(function (sub, i) {
          var v = st.saved ? Number(st.scores[i] || 0) : (st.scores[i] === undefined ? 0 : Number(st.scores[i]));
          curTotal += v;
        });
        h += '<div class="af-total-row">合计自评：<strong id="af-total">' + curTotal + '</strong> / ' + maxScore + ' 分' +
          (st.saved ? ' · 得分率 ' + U.pct(st.rate) : '') + '</div>';
        h += renderAnswerGuide(q);
      }
    }

    if (st.saved) {
      var ok = st.rate >= 0.6;
      if (fill) {
        h += '<div class="explain" style="border-left-color:' + (ok ? 'var(--success)' : 'var(--danger)') + '">' +
          '<div class="ex-title ' + (ok ? 'ok' : 'bad') + '">' + (ok ? '已达标' : '需回炉') + '</div>' +
          '自动判分 ' + st.total + ' / ' + maxScore + ' 空（' + U.pct(st.rate) + '）。' +
          (ok ? '达到 60% 达标线，错题状态已更新。' : '低于 60%，已记入下午错题，建议对照逐空反馈重做一遍。') + '</div>';
      } else {
        h += '<div class="explain" style="border-left-color:' + (ok ? 'var(--success)' : 'var(--danger)') + '">' +
          '<div class="ex-title ' + (ok ? 'ok' : 'bad') + '">' + (ok ? '已达标' : '需回炉') + '</div>' +
          '本题自评 ' + st.total + ' / ' + maxScore + ' 分（' + U.pct(st.rate) + '）。' +
          (ok ? '得分率达到 60%，错题状态已更新。' : '低于 60%，已记入下午错题，建议对照参考答案重做一遍。') + '</div>';
        h += '<div class="explain" style="margin-top:10px;border-left-color:var(--warn)"><div class="ex-title">本题易错点</div>';
        (q.tips || []).forEach(function (tip) { h += '<div style="margin:2px 0;font-size:12.8px">· ' + U.esc(tip) + '</div>'; });
        h += '</div>';
      }
    }

    h += '<div class="q-toolbar">';
    h += '<button type="button" class="btn btn-ghost" data-af-act="prev"' + (sess.idx === 0 ? ' disabled' : '') + '>上一题</button>';
    if (fill && !st.picked) {
      h += '<button type="button" class="btn" data-af-act="submit">提交本题</button>';
    } else if (!fill && !st.revealed) {
      h += '<button type="button" class="btn" data-af-act="reveal">提交并查看参考答案</button>';
    } else if (!fill && !st.saved) {
      h += '<button type="button" class="btn" data-af-act="save">保存本题自评</button>';
    } else if (sess.idx === sess.list.length - 1) {
      h += '<button type="button" class="btn" data-af-act="finish">完成练习，查看小结</button>';
    } else {
      h += '<button type="button" class="btn" data-af-act="next">下一题</button>';
    }
    h += '<span class="spacer"></span>';
    h += '<button type="button" class="btn btn-sm btn-ghost" data-af-act="reset">重新开始</button>';
    h += '</div>';

    return h;
  }

  function renderCounters() {
    var saved = 0, total = 0, max = 0;
    sess.list.forEach(function (q) {
      var st = sess.states[q.id];
      if (st && st.saved) { saved += 1; total += st.total; max += questionMax(q); }
    });
    return '<span class="mono">第 ' + Math.min(sess.idx + 1, sess.list.length) + ' / ' + sess.list.length + ' 道</span>' +
      '<span class="spacer"></span>' +
      '<span class="badge badge-ok">已完成 ' + saved + '</span>' +
      '<span class="badge badge-plain">得分 ' + total + (max ? ' / ' + max : '') + '</span>';
  }

  function renderPracticeSession(params) {
    ensureSession(params);
    var rules = '<div class="explain" style="margin-bottom:12px;border-left-color:var(--primary)">' +
      '<div class="ex-title">答题纪律与时间</div>' +
      '<div style="font-size:12.5px;line-height:1.7">先写编号再分点；用题目术语；关系模式标 PK/FK；SQL 写完整；复杂度写 O( )；不留空。' +
      '建议 20~22 分钟/题，交卷前留 10 分钟检查。</div></div>';
    return '<div class="card">' + rules +
      '<div class="row" id="af-counters" style="margin-bottom:14px">' + renderCounters() + '</div>' +
      '<div id="af-qbox">' + renderSessionBox() + '</div>' +
      '</div>';
  }

  /* ---------------- 学习进度 ---------------- */
  function renderNextStep() {
    var cfg = studyCfg();
    var pts = cfg ? (cfg.points || []) : [];
    var next = null;
    for (var i = 0; i < pts.length; i++) {
      if (!isMastered(pts[i].id)) { next = pts[i]; break; }
    }
    var wrong = unresolvedWrong();
    var st = pointsStats();
    var h = '<div class="card mt-16"><div class="card-head"><h2>下一步建议</h2>' +
      '<span class="hint">按当前考点掌握与错题情况给出</span></div><div class="stack">';
    if (next) {
      h += '<div class="row-wrap" style="justify-content:space-between;gap:8px">' +
        '<span style="font-size:12.8px">还有 <strong>' + (st.total - st.mastered) + '</strong> 个考点未掌握，下一考点：<strong>' +
        U.esc(next.id) + ' ' + U.esc(next.title) + '</strong></span>' +
        '<a class="btn btn-sm" href="#/afternoon?tab=study&kp=' + encodeURIComponent(next.id) + '">去学这个考点</a></div>';
    } else if (st.total) {
      h += '<div class="row-wrap" style="justify-content:space-between;gap:8px">' +
        '<span style="font-size:12.8px">全部 ' + st.total + ' 个考点已掌握，进入套卷实战或真题检验。</span>' +
        '<a class="btn btn-sm" href="#/afternoon?tab=practice">去专项练习</a></div>';
    }
    if (wrong.length) {
      h += '<div class="row-wrap" style="justify-content:space-between;gap:8px">' +
        '<span style="font-size:12.8px">有 <strong>' + wrong.length + '</strong> 道下午错题待攻克。</span>' +
        '<a class="btn btn-sm btn-soft" href="#/afternoon?tab=practice&w=1&start=1">重做下午错题</a></div>';
    }
    if (!next && !wrong.length && st.total) {
      h += '<div class="row-wrap" style="justify-content:space-between;gap:8px">' +
        '<span style="font-size:12.8px">可去真题题库用下午卷检验。</span>' +
        '<a class="btn btn-sm btn-soft" href="#/real">去真题题库</a></div>';
    }
    return h + '</div></div>';
  }

  function renderProgress() {
    var o = overallStats();
    var h = tabs('progress');
    h += renderNextStep();

    h += '<div class="card mt-16"><div class="card-head"><h2>整体进度</h2>' +
      '<span class="hint">考点掌握 40% + 已练覆盖 30% + 平均得分率 30%</span></div>';
    h += '<div class="grid grid-3">' +
      '<div class="kpi"><span class="kpi-label">总进度</span><span class="kpi-value">' + U.pct(o.progress) + '</span></div>' +
      '<div class="kpi"><span class="kpi-label">已掌握考点</span><span class="kpi-value">' + o.mastered + ' <small>/ ' + o.pointsTotal + '</small></span></div>' +
      '<div class="kpi"><span class="kpi-label">已练题目</span><span class="kpi-value">' + o.attempted + ' <small>道</small></span></div>' +
      '</div>';
    h += '<div class="mt-16">' + progressBar(o.progress) + '</div>';
    h += '<div class="dim mt-8" style="font-size:12px">总进度由考点掌握率、已练覆盖率与平均得分率组成；平均得分率 ' +
      (o.avgRate === null ? '暂无' : U.pct(o.avgRate)) + '，累计作答 ' + o.attempts + ' 次。</div></div>';

    h += '<div class="card"><div class="card-head"><h2>分题型进度</h2><span class="hint">掌握状态在“考点精讲”标记，练习数据自动累计</span></div>';
    h += '<div class="grid grid-2">';
    caseTypes().forEach(function (t) {
      var st = statsOf(t);
      h += '<div class="card af-type-card" style="box-shadow:none;background:var(--surface-2)">';
      h += '<div class="mod-top"><span class="mod-name"><i class="dot" style="background:' + t.color + '"></i> ' + U.esc(t.name) + '</span>' +
        '<span class="mod-weight">' + U.pct(st.progress) + '</span></div>';
      h += '<div class="row mt-8" style="justify-content:space-between;font-size:12px;color:var(--text-3)">' +
        '<span>已掌握 ' + st.mastered + ' / ' + st.pointsTotal + ' 考点</span><span>已练 ' + st.attempted + ' / ' + st.total + ' 道</span></div>';
      h += progressBar(st.progress);
      h += '<div class="row-wrap mt-8" style="font-size:12px;color:var(--text-3)">' +
        '<span>覆盖 ' + U.pct(st.coverage) + '</span><span>·</span>' +
        '<span>平均 ' + (st.avgRate === null ? '—' : U.pct(st.avgRate)) + '</span><span>·</span>' +
        '<span>错题 ' + st.wrong + '</span></div>';
      h += '<div class="row-wrap mt-8">' +
        '<a class="btn btn-sm btn-ghost" href="#/afternoon?tab=study">考点精讲</a>' +
        '<a class="btn btn-sm btn-ghost" href="#/afternoon?tab=docs&k=' + t.key + '">看讲解</a>' +
        '<a class="btn btn-sm btn-ghost" href="#/afternoon?tab=practice&k=' + t.key + '">去练习</a></div>';
      h += '</div>';
    });
    h += '</div></div>';

    var wrong = unresolvedWrong();
    h += '<div class="card"><div class="card-head"><h2>下午错题</h2>' +
      '<span class="hint">' + wrong.length + ' 道待攻克；得分率 ≥ 60% 自动销号</span></div>';
    if (!wrong.length) {
      h += '<div class="empty">暂无待攻克的下午错题。练习中得分率低于 60% 的题目会出现在这里。</div>';
    } else {
      h += '<table class="table"><thead><tr><th>题目</th><th>题型</th><th>考点</th><th>难度</th><th>最近得分率</th><th>错误次数</th><th>操作</th></tr></thead><tbody>';
      wrong.forEach(function (q) {
        var t = groupOf(q);
        var w = wrongAll()[q.id] || {};
        h += '<tr><td>' + U.esc(questionTitle(q)) + '<div class="dim mono" style="font-size:11.5px">' + q.id + '</div></td>' +
          '<td>' + U.esc(t ? t.short : q.type) + '</td>' +
          '<td>' + (pointsLinkHtml(q.id) || '—') + '</td>' +
          '<td>' + DIFF[diffOf(q)] + '</td>' +
          '<td class="mono">' + (w.lastRate === undefined ? '—' : U.pct(w.lastRate)) + '</td>' +
          '<td class="mono">' + (w.count || 0) + '</td>' +
          '<td><a class="btn btn-sm btn-ghost" href="#/afternoon?tab=practice&k=' + (t ? t.key : 'all') + '&d=' + diffOf(q) + '&start=1">重做</a></td></tr>';
      });
      h += '</tbody></table>';
    }
    h += '</div>';

    var rows = [];
    scoresAll().forEach(function (s) { rows.push({ kind: 'score', ts: s.ts, rec: s }); });
    quizRecordsAll().forEach(function (r) { rows.push({ kind: 'quiz', ts: r.ts, rec: r }); });
    rows.sort(function (a, b) { return (Number(b.ts) || 0) - (Number(a.ts) || 0); });
    h += '<div class="card"><div class="card-head"><h2>最近作答记录</h2><span class="hint">保留全部记录，此处显示最近 10 次；考点自测仅在通过时留痕</span></div>';
    if (!rows.length) {
      h += '<div class="empty">还没有作答记录，先去练一道题目或完成考点自测。</div>';
    } else {
      h += '<table class="table"><thead><tr><th>时间</th><th>题目</th><th>题型</th><th>难度</th><th>得分</th><th>结果</th></tr></thead><tbody>';
      rows.slice(0, 10).forEach(function (row) {
        if (row.kind === 'quiz') {
          h += '<tr><td class="dim">' + U.fmtDateTime(row.rec.ts) + '</td>' +
            '<td>' + quizRecordCell(row.rec) + '</td>' +
            '<td>考点自测</td><td>—</td><td class="mono">—</td>' +
            '<td><span class="badge badge-ok">通过</span></td></tr>';
          return;
        }
        var s = row.rec;
        var t = typeByKey(s.typeKey);
        h += '<tr><td class="dim">' + U.fmtDateTime(s.ts) + '</td>' +
          '<td>' + recordCell(s.title || s.qid, RK.getQuestion(s.qid), answersAll()[s.qid], s) + '</td>' +
          '<td>' + U.esc(t ? t.short : s.type) + '</td>' +
          '<td>' + (DIFF[s.difficulty] || '—') + '</td>' +
          '<td class="mono">' + s.score + ' / ' + s.max + '（' + U.pct(s.rate) + '）</td>' +
          '<td>' + (s.rate >= 0.6 ? '<span class="badge badge-ok">达标</span>' : '<span class="badge badge-bad">需回炉</span>') + '</td></tr>';
      });
      h += '</tbody></table>';
    }
    h += '</div>';

    /* 作答导出：从已保存的逐问作答生成，供阅读、归档或提交给 AI 评判 */
    var exportList = exportRows();
    h += '<div class="card" id="af-export-card"><div class="card-head"><h2>导出作答结果及对应题目</h2>' +
      '<span class="hint">题目原文 + 我的作答 + 题号，按各问 / 各空便于 AI 估分</span></div>';
    if (!exportList.length) {
      h += '<div class="empty">暂无已保存的作答。完成一道下午题后，逐问或逐空作答会自动落盘，可在此导出。</div>';
    } else {
      h += '<p class="dim" style="font-size:12.5px;line-height:1.75;margin:0 0 10px">' +
        '范围：默认全选案例题，可勾选部分题；同一题多次作答只保留最近一次。案例题不含题库参考答案，自评得分仅供参考。' +
        '</p>';
      h += '<div class="row-wrap" style="margin-bottom:8px">' +
        '<button type="button" class="btn btn-sm btn-ghost" data-af-export-bulk="all">全选</button>' +
        '<button type="button" class="btn btn-sm btn-ghost" data-af-export-bulk="none">全不选</button>' +
        '<span class="dim" style="font-size:12px">已保存 ' + exportList.length + ' 道题的作答</span></div>';
      h += '<table class="table"><thead><tr><th style="width:42px">选择</th><th>题号</th><th>题目</th><th>题型</th><th>难度</th><th>得分</th><th>作答时间</th></tr></thead><tbody>';
      exportList.forEach(function (row) {
        var rec = row.rec;
        var t = groupOf(row.q);
        h += '<tr><td><input type="checkbox" data-af-export-id="' + U.esc(rec.qid) + '" checked /></td>' +
          '<td class="mono">' + U.esc(rec.qid) + '</td>' +
          '<td>' + recordCell(questionTitle(row.q), row.q, rec, rec) + '</td>' +
          '<td>' + U.esc(t ? t.short : rec.type) + '</td>' +
          '<td>' + (DIFF[rec.difficulty] || '—') + '</td>' +
          '<td class="mono">' + rec.score + ' / ' + rec.max + '</td>' +
          '<td class="dim">' + U.fmtDateTime(rec.ts) + '</td></tr>';
      });
      h += '</tbody></table>';
      h += '<div class="row-wrap mt-16">' +
        '<button type="button" class="btn" data-af-export="md">导出 Markdown</button>' +
        '<button type="button" class="btn btn-ghost" data-af-export="txt">导出 TXT</button>' +
        '<button type="button" class="btn btn-ghost" data-af-export="json">导出 JSON</button>' +
        '<button type="button" class="btn btn-soft" data-af-export="copy">复制 Markdown</button>' +
        '</div>';
      h += '<div class="dim mt-8" style="font-size:12px;line-height:1.7">Markdown / TXT 为 UTF-8 文本，JSON 含结构化字段与字段说明；复制按钮用于直接粘贴到 AI 对话。</div>';
    }
    h += '</div>';

    return h;
  }

  /* ---------------- 作答导出 ---------------- */
  function exportRows() {
    var all = answersAll();
    return Object.keys(all).map(function (id) {
      var rec = all[id];
      var q = RK.getQuestion(id);
      if (!rec || !q || isFillQ(q)) return null; /* 填空作答由刷题练习的填空专项导出，不混入下午案例导出 */
      return { rec: rec, q: q };
    }).filter(function (r) { return !!r; }).sort(function (a, b) {
      return (Number(b.rec.ts) || 0) - (Number(a.rec.ts) || 0);
    });
  }

  function answerOf(rec, i) {
    var v = rec.answers && rec.answers[String(i)];
    return v && String(v).trim() ? String(v) : '（未作答）';
  }

  /* 填空题逐空导出：我的作答、正误与参考答案来自 afternoon_answers 的 picked */
  function fillRowsOf(q, rec) {
    var picked = (rec && rec.picked && rec.picked.t === 'fill') ? rec.picked : null;
    var detail = RK.answer.judge(q, picked).detail;
    return blanksOf(q).map(function (b, i) {
      return {
        no: i + 1,
        label: b.label || ('第 ' + (i + 1) + ' 空'),
        got: detail[i] ? detail[i].got : '',
        ok: detail[i] ? detail[i].ok : false,
        expect: detail[i] ? detail[i].expect : ((b.expect && b.expect[0]) || '')
      };
    });
  }

  /* 题库题干自带“（1）…（N 分）”，导出时先归一化，避免重复编号和分值 */
  function promptOf(sub, i) {
    var s = String(sub.q || '').trim()
      .replace(/^（\s*\d+\s*）\s*/, '')
      .replace(/（\s*\d+\s*分\s*）\s*$/, '');
    return '（' + (i + 1) + '）' + s + '（' + sub.score + ' 分）';
  }

  /* 作答记录点题目展开：原生 details 默认收起，箭头与「展开 / 收起」显示当前状态 */
  function recordDetailHtml(q, rec, s) {
    if (!q) return '<div class="dim">对应题目已不在题库，仅显示本次作答记录。</div>';
    if (!rec) rec = {};
    var info = s || rec;
    var t = groupOf(q);
    var rate = Number(info.rate) || 0;
    var h = '<div class="af-detail-meta">' +
      '<span>题号 ' + U.esc(q.id) + '</span>' +
      '<span>考点 ' + U.esc(q.topic || '—') + '</span>' +
      '<span>题型 ' + U.esc(t ? t.name : q.type) + '</span>' +
      '<span>难度 ' + (DIFF[info.difficulty] || '—') + '</span>' +
      '<span>作答时间 ' + U.fmtDateTime(info.ts) + '</span>' +
      '<span>得分 ' + (info.score === undefined ? '—' : info.score) + ' / ' + (info.max || q.points || 15) +
      '（' + U.pct(rate) + '）</span>' +
      '<span class="badge ' + (rate >= 0.6 ? 'badge-ok' : 'badge-bad') + '">' +
      (rate >= 0.6 ? '达标' : '需回炉') + '</span></div>';
    h += '<div class="af-detail-block"><div class="af-detail-label">题目原文</div>' +
      '<div class="af-detail-text">' + U.esc(questionStem(q)).replace(/\n/g, '<br>') + '</div></div>';
    if (isFillQ(q)) {
      var fr = fillRowsOf(q, rec);
      h += '<div class="af-detail-block"><div class="af-detail-label">逐空作答与参考答案</div>';
      fr.forEach(function (r) {
        h += '<div class="af-detail-line">（' + r.no + '）' + U.esc(r.label) +
          '：我的 ' + U.esc(r.got || '（未作答）') +
          ' · ' + (r.ok ? '<span class="badge badge-ok">正确</span>' : '<span class="badge badge-bad">错误</span>') +
          ' · 参考 ' + U.esc(r.expect || '—') + '</div>';
      });
      h += '</div>';
      if (q.explanation) {
        h += '<div class="explain" style="margin-top:8px"><div class="ex-title">解析</div>' +
          U.esc(q.explanation) + '</div>';
      }
    } else {
      h += '<div class="af-detail-block"><div class="af-detail-label">逐问作答与参考答案</div>';
      q.questions.forEach(function (sub, i) {
        h += '<div class="af-detail-line"><strong>' + U.esc(promptOf(sub, i)) + '</strong>' +
          '<div>我的：' + U.esc(answerOf(rec, i)) + '</div>' +
          '<div>参考：' + U.esc(sub.answer || '—') + '</div></div>';
      });
      h += '</div>';
      if ((q.tips || []).length) {
        h += '<div class="af-detail-block"><div class="af-detail-label">易错点</div>';
        q.tips.forEach(function (tip) { h += '<div class="af-detail-line">· ' + U.esc(tip) + '</div>'; });
        h += '</div>';
      }
    }
    return h;
  }

  function recordCell(title, q, rec, s) {
    return '<details class="af-rec"><summary class="af-rec-summary">' +
      '<span class="af-chevron" aria-hidden="true"></span>' +
      '<span class="af-rec-title">' + U.esc(title || (q && q.id) || '—') + '</span></summary>' +
      '<div class="af-rec-detail">' + recordDetailHtml(q, rec, s) + '</div></details>';
  }

  /* 考点自测记录与练习记录同表展示，但不进入成绩统计与导出 */
  function quizRecordCell(rec) {
    var p = pointById(rec.pointId);
    var title = (p ? p.id + ' ' + p.title : (rec.pointId || '考点自测')) + ' · 自测';
    var h = '<details class="af-rec"><summary class="af-rec-summary">' +
      '<span class="af-chevron" aria-hidden="true"></span>' +
      '<span class="af-rec-title">' + U.esc(title) + '</span></summary>' +
      '<div class="af-rec-detail"><div class="af-detail-meta">' +
      '<span>考点 ' + U.esc(rec.pointId || '—') + '</span>' +
      '<span>作答时间 ' + U.fmtDateTime(rec.ts) + '</span>' +
      '<span class="badge badge-ok">通过</span></div>' +
      '<div class="af-detail-block"><div class="af-detail-label">自测题</div>' +
      '<div class="af-detail-text">' + U.esc(rec.question || (p && p.quiz && p.quiz.q) || '') + '</div></div>' +
      '<div class="af-detail-block"><div class="af-detail-label">我的作答</div>' +
      '<div class="af-detail-text">' + U.esc(rec.answer || '').replace(/\n/g, '<br>') + '</div></div>' +
      '<div class="af-detail-block"><div class="af-detail-label">关键词命中</div><div class="row-wrap">' +
      (rec.hit || []).map(function (k) {
        return '<span class="badge badge-ok">' + U.esc(k) + '</span>';
      }).join('') +
      (rec.miss || []).map(function (k) {
        return '<span class="badge badge-plain">未命中 ' + U.esc(k) + '</span>';
      }).join('') + '</div></div>';
    if (p) {
      h += '<div class="row-wrap mt-8"><a class="btn btn-sm btn-ghost" href="#/afternoon?tab=study&kp=' +
        encodeURIComponent(rec.pointId) + '">回看考点</a></div>';
    }
    return h + '</div></details>';
  }

  function scopeText(n, total) {
    return n >= total ? '全部作答（' + n + ' 道，同题取最近一次）'
      : '勾选部分（' + n + ' / ' + total + ' 道）';
  }

  function buildMarkdown(rows, scope, title) {
    var lines = [
      '# ' + (title || '下午题作答导出'),
      '',
      '- 导出时间：' + U.fmtDateTime(Date.now()),
      '- 范围：' + scope,
      '- 说明：题目原文取自工作台题库，我的作答为浏览器本地保存的逐问文本；自评得分仅供参考。',
      '',
      '> 请逐问判断正误，按各问分值预估得分，并给出具体改进建议。'
    ];
    rows.forEach(function (row, idx) {
      var q = row.q;
      var rec = row.rec;
      var t = groupOf(q);
      lines.push('', '---', '', '## ' + (idx + 1) + '. ' + q.id + ' · ' + questionTitle(q));
      lines.push('- 题型：' + (t ? t.name : q.type) + '（' + q.type + '）' +
        ' · 考点：' + (q.topic || '—') +
        ' · 难度：' + rec.difficulty + '/3 ' + (DIFF[rec.difficulty] || '') +
        ' · 得分：' + rec.score + '/' + rec.max + '（' + U.pct(rec.rate) + '）' +
        ' · 作答时间：' + U.fmtDateTime(rec.ts));
      lines.push('', '### 题目原文', '', questionStem(q), '');
      if (isFillQ(q)) {
        var fr = fillRowsOf(q, rec);
        lines.push('### 各空与参考答案', '');
        fr.forEach(function (r) {
          lines.push('（' + r.no + '）' + r.label + '｜参考答案：' + r.expect);
        });
        lines.push('', '### 我的作答与逐空正误', '');
        fr.forEach(function (r) {
          lines.push('（' + r.no + '）' + r.label + '：' + (r.got || '（未作答）') +
            '｜' + (r.ok ? '正确' : '错误') + '｜参考答案：' + r.expect, '');
        });
      } else {
        q.questions.forEach(function (sub, i) {
          lines.push(promptOf(sub, i));
        });
        lines.push('', '### 我的作答', '');
        q.questions.forEach(function (sub, i) {
          lines.push('（' + (i + 1) + '）' + answerOf(rec, i), '');
        });
      }
    });
    return lines.join('\n');
  }

  function buildText(rows, scope, title) {
    var lines = [
      title || '下午题作答导出',
      '导出时间：' + U.fmtDateTime(Date.now()),
      '范围：' + scope,
      '说明：题目原文取自工作台题库，我的作答为浏览器本地保存的逐问文本；自评得分仅供参考。',
      '请逐问判断正误，按各问分值预估得分，并给出具体改进建议。'
    ];
    rows.forEach(function (row, idx) {
      var q = row.q;
      var rec = row.rec;
      var t = groupOf(q);
      lines.push('', '========================================', '',
        '【' + (idx + 1) + '】' + q.id + ' · ' + questionTitle(q),
        '题型：' + (t ? t.name : q.type) + '（' + q.type + '）｜考点：' + (q.topic || '—') +
        '｜难度：' + rec.difficulty + '/3 ' + (DIFF[rec.difficulty] || '') +
        '｜得分：' + rec.score + '/' + rec.max + '（' + U.pct(rec.rate) + '）',
        '作答时间：' + U.fmtDateTime(rec.ts), '', '题目原文：', questionStem(q), '');
      if (isFillQ(q)) {
        var fr = fillRowsOf(q, rec);
        lines.push('各空与参考答案：');
        fr.forEach(function (r) {
          lines.push('（' + r.no + '）' + r.label + '｜参考答案：' + r.expect);
        });
        lines.push('', '我的作答与逐空正误：');
        fr.forEach(function (r) {
          lines.push('（' + r.no + '）' + r.label + '：' + (r.got || '（未作答）') +
            '｜' + (r.ok ? '正确' : '错误') + '｜参考答案：' + r.expect, '');
        });
      } else {
        lines.push('各问分值：');
        q.questions.forEach(function (sub, i) {
          lines.push(promptOf(sub, i));
        });
        lines.push('', '我的作答：');
        q.questions.forEach(function (sub, i) {
          lines.push('（' + (i + 1) + '）' + answerOf(rec, i), '');
        });
      }
    });
    return lines.join('\n');
  }

  function buildJson(rows, scope, title) {
    var payload = {
      _meta: {
        format: title ? 'ruankao-sd-fill-answers' : 'ruankao-sd-afternoon-answers',
        title: title || '下午题作答导出',
        version: 1,
        exportedAt: new Date().toISOString(),
        scope: scope,
        instruction: '请逐问判断正误，按各问分值预估得分，并给出具体改进建议。题目原文取自工作台题库，myAnswer 为浏览器本地保存的作答文本，selfScore 仅供参考（填空为自动判分）。'
      },
      items: rows.map(function (row) {
        var q = row.q;
        var rec = row.rec;
        var t = groupOf(q);
        return {
          qid: q.id,
          title: questionTitle(q),
          type: q.type,
          typeName: t ? t.name : q.type,
          topic: q.topic || '',
          difficulty: rec.difficulty,
          difficultyLabel: DIFF[rec.difficulty] || '',
          selfScore: rec.score,
          maxScore: rec.max,
          selfRate: rec.rate,
          answeredAt: U.fmtDateTime(rec.ts),
          background: questionStem(q),
          questions: isFillQ(q) ? [] : q.questions.map(function (sub, i) {
            return {
              no: i + 1,
              prompt: promptOf(sub, i),
              score: sub.score,
              myAnswer: (rec.answers && rec.answers[String(i)]) || ''
            };
          }),
          blanks: isFillQ(q) ? fillRowsOf(q, rec).map(function (r) {
            return {
              no: r.no,
              label: r.label,
              myAnswer: r.got,
              correct: r.ok,
              reference: r.expect
            };
          }) : undefined
        };
      })
    };
    return JSON.stringify(payload, null, 2);
  }

  function build(format, rows, scope, title) {
    if (format === 'txt') return buildText(rows, scope, title);
    if (format === 'json') return buildJson(rows, scope, title);
    return buildMarkdown(rows, scope, title);
  }

  function downloadBlob(text, mime, filename) {
    var blob = new Blob([text], { type: mime });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function showCopyModal(text) {
    RK.modal({
      title: '手动复制 Markdown',
      html: '<p class="dim" style="font-size:12.5px;margin-bottom:8px">浏览器未授权剪贴板，请全选下方文本后按 Ctrl+C（Mac 为 Command+C）。</p>' +
        '<textarea id="af-copy-text" readonly style="width:100%;min-height:320px;padding:10px;border:1px solid var(--border);border-radius:8px;background:var(--surface-2);color:var(--text);font-family:var(--mono);font-size:12px;resize:vertical">' +
        U.esc(text) + '</textarea>',
      cancelText: '关闭',
      okText: null,
      onMount: function (mask) {
        var ta = mask.querySelector('#af-copy-text');
        if (ta) { ta.focus(); ta.select(); }
      }
    });
  }

  function copyText(text, done) {
    function finish(ok) {
      if (ok) done('ok');
      else { showCopyModal(text); done('manual'); }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { finish(true); }, function () { finish(fallbackCopy(text)); });
    } else {
      finish(fallbackCopy(text));
    }
  }

  RK.afternoonExport = {
    rows: exportRows,
    build: build,
    scopeText: scopeText,
    filename: function (ext) { return '下午题作答-' + U.today() + '.' + ext; }
  };

  /* 填空专项对外接口：刷题练习页据此渲染独立区域、跳转逐空作答/错题/导出。
     数据仍复用下午题库与存储键，历史作答与错题记录不失效。 */
  RK.afternoonFill = {
    list: function () { return RK.bank.afternoon.filter(isFillQ); },
    wrong: function () { return unresolvedFillWrong(); },
    exportRows: function () {
      var all = answersAll();
      return Object.keys(all).map(function (id) {
        var rec = all[id];
        var q = RK.getQuestion(id);
        if (!rec || !q || !isFillQ(q)) return null;
        return { rec: rec, q: q };
      }).filter(function (r) { return !!r; }).sort(function (a, b) {
        return (Number(b.rec.ts) || 0) - (Number(a.rec.ts) || 0);
      });
    },
    build: build,
    scopeText: scopeText,
    stats: function () {
      var fills = RK.bank.afternoon.filter(isFillQ);
      var seen = {};
      scoresAll().forEach(function (s) {
        var q = RK.getQuestion(s.qid);
        if (q && isFillQ(q)) seen[s.qid] = true;
      });
      return { total: fills.length, attempted: Object.keys(seen).length, wrong: unresolvedFillWrong().length };
    },
    practiceUrl: '#/afternoon?tab=practice&k=fill&d=all&start=1',
    wrongUrl: '#/afternoon?tab=practice&w=fill&start=1',
    filename: function (ext) { return '填空专项作答-' + U.today() + '.' + ext; }
  };

  /* ---------------- 交互 ---------------- */
  function mount(el, params) {
    var rpKey = params && params.rp ? params.rp : '';
    el.addEventListener('click', function (e) {
      var foldBtn = e.target.closest('[data-af-fold-toggle]');
      if (foldBtn) {
        var kind = foldBtn.getAttribute('data-af-fold-toggle');
        var fkey = foldBtn.getAttribute('data-key');
        var box = foldBtn.closest('.af-fold');
        var opening = !(box && box.classList.contains('is-open'));
        /* 只切换被点击的折叠头；阶段一讲解与阶段二练习状态相互独立 */
        if (box) {
          box.classList.toggle('is-open', opening);
          foldBtn.setAttribute('aria-expanded', opening ? 'true' : 'false');
          var hint = foldBtn.querySelector('.af-fold-hint');
          if (hint) hint.textContent = opening ? '收起' : '展开';
        }
        setFold(kind, fkey, opening);
        return;
      }

      var jumpBtn = e.target.closest('[data-af-act="jump-group"]');
      if (jumpBtn) {
        var jg = jumpBtn.getAttribute('data-key');
        setFold('group', jg, true);
        RK.router.render();
        setTimeout(function () {
          var gEl = document.querySelector('[data-af-group="' + jg + '"]');
          if (!gEl) return;
          /* router.render 会替换 #view 并滚回顶部：定位新节点，并让出顶部 sticky 快捷条 */
          var y = gEl.getBoundingClientRect().top +
            (window.pageYOffset || document.documentElement.scrollTop || 0) - 56;
          try { window.scrollTo(0, Math.max(0, y)); } catch (err) { gEl.scrollIntoView({ block: 'start' }); }
        }, 0);
        return;
      }

      var foldAllBtn = e.target.closest('[data-af-act="fold-all"]');
      if (foldAllBtn) {
        setAllFold(foldAllBtn.getAttribute('data-open') === '1');
        RK.router.render();
        return;
      }

      var unBtn = e.target.closest('[data-af-act="toggle-unmastered"]');
      if (unBtn) {
        var all = foldAll();
        all.onlyUnmastered = !all.onlyUnmastered;
        RK.store.set(KEYS.fold, all);
        RK.router.render();
        return;
      }

      var learnBtn = e.target.closest('[data-af-act="learn"]');
      if (learnBtn) {
        var key = learnBtn.getAttribute('data-key');
        var on = toggleLearned(key);
        RK.toast(on ? '已标记为已读' : '已取消“已读”标记');
        RK.router.render();
        return;
      }

      var quizBtn = e.target.closest('[data-af-act="quiz-check"]');
      if (quizBtn) {
        var qid = quizBtn.getAttribute('data-id');
        var qp = pointById(qid);
        if (!qp || !qp.quiz) return;
        var ta = el.querySelector('[data-af-quiz="' + qid + '"]');
        var ans = ta ? ta.value : '';
        var r = quizCheck(qp, ans);
        var res = el.querySelector('[data-af-quiz-res="' + qid + '"]');
        if (r.passed) {
          setQuizPassed(qid);
          addQuizRecord({
            id: 'AFQ-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
            ts: Date.now(),
            pointId: qid,
            title: qp.title || qid,
            question: qp.quiz.q,
            answer: ans,
            hit: r.hit,
            miss: r.miss,
            passed: true
          });
          if (res) res.textContent = '通过（命中 ' + r.hit.length + '/' + r.hit.length + ' 关键词），可继续重答';
          var qHint = el.querySelector('[data-af-master-hint="' + qid + '"]');
          if (qHint) qHint.textContent = masterHintText(qp, isMastered(qid));
          RK.toast('自测通过，作答已记入学习进度，可继续重答');
        } else if (res) {
          res.textContent = String(ans || '').trim()
            ? ('命中 ' + r.hit.length + '/' + (r.hit.length + r.miss.length) + '；还缺：' + r.miss.join('、'))
            : '请先写出答案再点检查';
        }
        return;
      }

      var masterBtn = e.target.closest('[data-af-act="master"]');
      if (masterBtn) {
        var pid = masterBtn.getAttribute('data-id');
        var pObj = pointById(pid);
        var wasMastered = isMastered(pid);
        if (!wasMastered && pObj && !canMaster(pObj)) {
          RK.toast('先完成下方考点自测，或做关联题达到 60% 得分率');
          return;
        }
        var mastered = toggleMastered(pid);
        masterBtn.textContent = mastered ? '取消“已掌握”标记' : '标记本考点已掌握';
        if (mastered) masterBtn.classList.add('btn-ghost'); else masterBtn.classList.remove('btn-ghost');
        var badge = el.querySelector('[data-af-master-badge="' + pid + '"]');
        if (badge) badge.style.display = mastered ? '' : 'none';
        var mHint = el.querySelector('[data-af-master-hint="' + pid + '"]');
        if (mHint && pObj) mHint.textContent = masterHintText(pObj, mastered);
        var phase2 = el.querySelector('#af-study-phase2');
        if (phase2) phase2.innerHTML = renderStudyPhase2();
        var ps = pointsStats();
        var cnt = el.querySelector('#af-study-mastered-count');
        if (cnt) cnt.textContent = ps.mastered + ' / ' + ps.total;
        var pbar = el.querySelector('#af-study-progress');
        if (pbar) pbar.innerHTML = progressBar(ps.total ? ps.mastered / ps.total : 0);
        if (pObj) {
          var cfg = studyCfg();
          var gList = ((cfg && cfg.points) || []).filter(function (p) { return p.group === pObj.group; });
          var gDone = gList.filter(function (p) { return isMastered(p.id); }).length;
          var gBox = el.querySelector('[data-af-fold="group"][data-key="' + pObj.group + '"]');
          var gBadge = gBox && gBox.querySelector('.badge-plain');
          if (gBadge) gBadge.textContent = gDone + ' / ' + gList.length + ' 已掌握';
        }
        RK.toast(mastered ? '已掌握该考点，阶段二练习已解锁' : '已取消“已掌握”标记，练习已收起');
        return;
      }

      var rsReveal = e.target.closest('[data-af-act="rs-reveal"]');
      if (rsReveal) {
        if (!rpKey) return;
        var rqid = rsReveal.getAttribute('data-id');
        var rrec = realSelfOf(rpKey);
        rrec.answers = rrec.answers || {};
        rrec.revealed = rrec.revealed || {};
        rrec.scores = rrec.scores || {};
        var rbox = el.querySelector('[data-af-rs="' + rqid + '"]');
        var ansMap = {};
        if (rbox) {
          var rTas = rbox.querySelectorAll('[data-af-rs-ans]');
          for (var ri = 0; ri < rTas.length; ri++) {
            var rk = rTas[ri].getAttribute('data-af-rs-ans');
            ansMap[String(rk).split('|')[1]] = rTas[ri].value;
          }
        }
        rrec.answers[rqid] = ansMap;
        rrec.revealed[rqid] = true;
        saveRealSelf(rpKey, rrec);
        var rsBox = el.querySelector('#af-real-self');
        if (rsBox) rsBox.innerHTML = renderRealSelfCards(rpKey);
        return;
      }

      var bulk = e.target.closest ? e.target.closest('[data-af-export-bulk]') : null;
      if (bulk) {
        var check = bulk.getAttribute('data-af-export-bulk') === 'all';
        var allBoxes = el.querySelectorAll('[data-af-export-id]');
        for (var bi = 0; bi < allBoxes.length; bi++) allBoxes[bi].checked = check;
        return;
      }

      var exportBtn = e.target.closest ? e.target.closest('[data-af-export]') : null;
      if (exportBtn) {
        var fmt = exportBtn.getAttribute('data-af-export');
        var allRows = exportRows();
        var boxes = el.querySelectorAll('[data-af-export-id]');
        var ids = [];
        for (var xi = 0; xi < boxes.length; xi++) {
          if (boxes[xi].checked) ids.push(boxes[xi].getAttribute('data-af-export-id'));
        }
        var rows = allRows.filter(function (r) { return ids.indexOf(r.rec.qid) >= 0; });
        if (!rows.length) { RK.toast('请至少勾选一道题'); return; }
        var scope = scopeText(rows.length, allRows.length);
        var text = build(fmt, rows, scope);
        if (fmt === 'copy') {
          copyText(text, function (state) {
            if (state === 'ok') RK.toast('Markdown 已复制到剪贴板');
          });
          return;
        }
        var ext = fmt === 'txt' ? 'txt' : (fmt === 'json' ? 'json' : 'md');
        var mime = 'text/markdown;charset=utf-8';
        if (ext === 'txt') mime = 'text/plain;charset=utf-8';
        if (ext === 'json') mime = 'application/json;charset=utf-8';
        downloadBlob(text, mime, RK.afternoonExport.filename(ext));
        RK.toast('已导出 ' + rows.length + ' 道题（' + ext.toUpperCase() + '）');
        return;
      }

      if (!params.start) return;
      var btn = e.target.closest('[data-af-act]');
      if (!btn || !sess) return;
      var act = btn.getAttribute('data-af-act');
      var qbox = el.querySelector('#af-qbox');
      var counters = el.querySelector('#af-counters');
      if (!qbox) return;

      if (act === 'reset') {
        sess = null;
        RK.router.render();
        return;
      }

      if (!sess.list.length || sess.done) return;
      var q = sess.list[sess.idx];
      var st = stateOf(q);

      if (act === 'submit' && isFillQ(q)) {
        var payload = RK.answer.collect(q, qbox);
        if (!payload) {
          var tip = qbox.querySelector('.q-fill-hint');
          if (tip) { tip.textContent = '请至少填写一个空再提交。'; tip.classList.add('is-warn'); }
          return;
        }
        st.picked = payload;
        st.revealed = true;
        var result = RK.answer.judge(q, payload);
        var fmax = questionMax(q);
        var frate = fmax ? result.score / fmax : 0;
        st.total = result.score;
        st.rate = frate;
        st.saved = true;
        addScore(q, frate, result.score, fmax);
        saveAnswer(q, st, result.score, fmax, frate);
        markWrong(q, frate);
        RK.toast(result.score >= passNeed(fmax) ? '自动判分：达标' : '自动判分：已记入下午错题');
        qbox.innerHTML = renderSessionBox();
        if (counters) counters.innerHTML = renderCounters();
        return;
      }

      if (act === 'reveal' && !isFillQ(q)) {
        var areas = qbox.querySelectorAll('[data-af-ans]');
        var any = false;
        for (var i = 0; i < areas.length; i++) {
          st.answers[i] = String(areas[i].value || '');
          if (st.answers[i].trim()) any = true;
        }
        /* 提交瞬间快照：后续练习修改只改 st.answers，不改动待保存答案 */
        st.lockedAnswers = Object.assign({}, st.answers);
        st.revealed = true;
        if (!any) RK.toast('建议先写下答案，再对照解析；本次仍可直接自评');
        qbox.innerHTML = renderSessionBox();
        if (counters) counters.innerHTML = renderCounters();
        return;
      }

      if (act === 'save' && !isFillQ(q)) {
        var inputs = qbox.querySelectorAll('[data-af-score]');
        var total = 0;
        for (var j = 0; j < q.questions.length; j++) {
          var sub = q.questions[j];
          var input = null;
          for (var k = 0; k < inputs.length; k++) {
            if (inputs[k].getAttribute('data-af-score') === String(j)) { input = inputs[k]; break; }
          }
          var v = input ? checkScoreInput(input, sub.score) : 0;
          st.scores[j] = v;
          total += v;
        }
        var max = questionMax(q);
        var rate = max ? total / max : 0;
        st.total = total;
        st.rate = rate;
        st.saved = true;
        addScore(q, rate, total, max);
        saveAnswer(q, st, total, max, rate);
        markWrong(q, rate);
        RK.toast(rate >= 0.6 ? '自评已保存：达标' : '自评已保存：已记入下午错题');
        qbox.innerHTML = renderSessionBox();
        if (counters) counters.innerHTML = renderCounters();
        return;
      }

      if (act === 'next' && sess.idx < sess.list.length - 1) {
        discardDraft(q);
        sess.idx += 1;
        qbox.innerHTML = renderSessionBox();
        if (counters) counters.innerHTML = renderCounters();
        return;
      }

      if (act === 'prev' && sess.idx > 0) {
        discardDraft(q);
        sess.idx -= 1;
        qbox.innerHTML = renderSessionBox();
        if (counters) counters.innerHTML = renderCounters();
        return;
      }

      if (act === 'finish') {
        discardDraft(q);
        sess.done = true;
        qbox.innerHTML = renderSessionBox();
        if (counters) counters.innerHTML = renderCounters();
      }
    });

    /* 作答草稿实时同步（不落库）与自评分实时合计 */
    el.addEventListener('input', function (e) {
      if (!sess || sess.done) return;
      var ans = e.target.closest ? e.target.closest('[data-af-ans]') : null;
      if (ans) {
        var aq = sess.list[sess.idx];
        if (!aq || isFillQ(aq)) return;
        /* 只改草稿；提交后的快照 lockedAnswers 与作答记录均不受影响 */
        stateOf(aq).answers[ans.getAttribute('data-af-ans')] = String(ans.value || '');
        return;
      }
      var input = e.target.closest ? e.target.closest('[data-af-score]') : null;
      if (!input || !sess || sess.done) return;
      var q = sess.list[sess.idx];
      if (!q || isFillQ(q)) return;
      var st = stateOf(q);
      var total = 0;
      q.questions.forEach(function (sub, i) {
        var box = el.querySelector('[data-af-score="' + i + '"]');
        var v = box ? checkScoreInput(box, sub.score) : (st.scores[i] || 0);
        total += v;
      });
      var label = el.querySelector('#af-total');
      if (label) label.textContent = String(total);
    });

    /* 下拉切换必背句式模块；真题下午卷逐题自评保存分数并刷新总分 */
    el.addEventListener('change', function (e) {
      var cheatSel = e.target.closest ? e.target.closest('[data-af-cheat-group]') : null;
      if (cheatSel) {
        var cheatBody = el.querySelector('[data-af-cheat-body]');
        if (cheatBody) cheatBody.innerHTML = cheatSheetListHtml(cheatSel.value);
        return;
      }
      var inp = e.target.closest ? e.target.closest('[data-af-rs-score]') : null;
      if (!inp || !rpKey) return;
      var v = checkScoreInput(inp, 15);
      inp.value = String(v);
      var rrec = realSelfOf(rpKey);
      rrec.scores = rrec.scores || {};
      rrec.scores[inp.getAttribute('data-af-rs-score')] = v;
      saveRealSelf(rpKey, rrec);
      var tot = realSelfTotal(rpKey);
      var totEl = el.querySelector('#af-rs-total');
      if (totEl) totEl.textContent = tot.total + ' / 75 分';
    });

    /* 考点深链（?tab=study&kp=SP-xxx）：展开考点并滚动定位（延后到 router.render 的 scrollTo(0,0) 之后） */
    if (params && params.kp) {
      var kpId = params.kp;
      setTimeout(function () {
        var kpEl = el.querySelector('[data-af-kp="' + kpId + '"]');
        if (kpEl) { try { kpEl.scrollIntoView({ block: 'center' }); } catch (err) {} }
      }, 0);
    }
  }

  /* ---------------- 路由 ---------------- */
  function isFillParams(params) {
    if (!params) return false;
    if (params.k === 'fill') return true;
    if (params.qid) {
      var q = RK.getQuestion(params.qid);
      return !!(q && isFillQ(q));
    }
    return false;
  }
  function currentTab(params) {
    var t = params.tab || 'overview';
    return ['overview', 'study', 'docs', 'practice', 'progress'].indexOf(t) >= 0 ? t : 'overview';
  }

  RK.router.add('afternoon', {
    title: function (params) {
      var tab = currentTab(params);
      if (params.rp) return '下午真题逐题自评';
      if (params.start && isFillParams(params)) return '填空专项练习';
      if (params.start) return '下午题专项练习';
      if (tab === 'study') return '下午题考点精讲';
      if (tab === 'docs') return '下午题题型讲解';
      if (tab === 'practice') return '下午题专项练习';
      if (tab === 'progress') return '下午题学习进度';
      return '下午题学习';
    },
    sub: function (params) {
      var tab = currentTab(params);
      if (params.rp) return '真题下午卷逐题作答、查看参考答案并按每题 0~15 分自评';
      if (params.start && isFillParams(params)) return '独立于上午选择题与下午案例题的填空题，逐空自动判分、独立错题';
      if (params.start) return '案例逐问自评；低于 60% 自动记入下午错题';
      if (tab === 'study') return '第一阶段逐考点学讲解与作答方法，掌握后解锁第二阶段对应练习';
      if (tab === 'docs') return '题型特征、示例分析与交卷前检查清单；逐考点讲解与作答方法见考点精讲';
      if (tab === 'practice') return '按题型与难度筛选题目，作答结果计入学习进度';
      if (tab === 'progress') return '考点掌握 + 练习覆盖 + 平均得分率，汇总各类题型进度';
      return '要点速览 + 分阶段学习路线 + 各类题型结构化讲解与作答练习';
    },
    render: function (params) {
      var tab = currentTab(params);
      if (tab === 'practice') {
        if (params.rp) return renderRealSelf(params);
        if (params.start) return renderPracticeSession(params);
        return renderPracticeHome(params);
      }
      if (tab === 'study') return renderStudy(params);
      if (tab === 'docs') return renderDocs(params);
      if (tab === 'progress') return renderProgress();
      return renderOverview();
    },
    mount: mount
  });
})(window.RK);
