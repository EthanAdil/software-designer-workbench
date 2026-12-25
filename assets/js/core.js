/* ==========================================================================
 * core.js —— 基础设施：模块定义、存储、题库注册、路由、通用工具
 * 全部挂在 window.RK 下，使用经典 script 加载，保证 file:// 双击可用
 * ========================================================================== */
window.RK = window.RK || {};

(function (RK) {
  'use strict';

  /* 资源版本：以 index.html 中 core.js 自身的 ?v= 为全站单一来源（file:// 下同样可用） */
  RK.ASSET_VERSION = (function () {
    var tag = document.currentScript || document.querySelector('script[src*="core.js"]');
    var m = tag && /(?:^|[?&])v=([^&#]+)/.exec(tag.src || '');
    return m ? m[1] : '';
  })();

  /* ------------------------------------------------------------------
   * 1. 考试常量
   * ------------------------------------------------------------------ */
  RK.EXAM = {
    name: '2027 年上半年 · 软件设计师（中级）',
    date: '2027-05-22',
    dateNote: '按往年 5 月下旬推算，实际以准考证为准',
    signup: '预计 2027-03 上旬开启报名，需关注中国计算机技术职业资格网',
    passScore: 45,
    morning: {
      name: '基础知识（综合知识）',
      count: 75,
      score: 75,
      minutes: 120,
      desc: '75 道单项选择题，每题 1 分，45 分合格'
    },
    afternoon: {
      name: '应用技术（案例分析）',
      count: 5,
      score: 75,
      minutes: 120,
      desc: '5 道大题（4 必答 + Java 代码题），45 分合格'
    }
  };

  /* ------------------------------------------------------------------
   * 2. 知识模块定义（weight = 上午卷典型题量，合计 75）
   * ------------------------------------------------------------------ */
  /* aliases：计划文案、文档标题、题库前缀里出现过的其它叫法，用于互查与显示（不参与组卷） */
  RK.MODULES = [
    { key: 'computer-system', name: '计算机组成与体系结构', short: '组成原理', aliases: ['计算机组成', 'CS'], weight: 7, color: '#4c66f0', doc: 'docs/02-知识点精要/01-计算机组成与体系结构.html' },
    { key: 'os', name: '操作系统', short: '操作系统', aliases: ['OS'], weight: 6, color: '#8b5cf6', doc: 'docs/02-知识点精要/02-操作系统.html' },
    { key: 'ds-algorithm', name: '数据结构与算法', short: '数据结构', aliases: ['DS'], weight: 8, color: '#0ea5a4', doc: 'docs/02-知识点精要/03-数据结构与算法.html' },
    { key: 'programming-language', name: '程序设计语言与编译', short: '程序语言', aliases: ['程序设计语言', '程序语言与编译', '编译原理', 'PL'], weight: 5, color: '#f59e0b', doc: 'docs/02-知识点精要/04-程序设计语言与编译原理.html' },
    { key: 'software-engineering', name: '软件工程', short: '软件工程', aliases: ['SE'], weight: 12, color: '#e0554b', doc: 'docs/02-知识点精要/05-软件工程.html' },
    { key: 'oo-uml', name: '面向对象与 UML', short: '面向对象', aliases: ['UML', 'OO'], weight: 9, color: '#d946ef', doc: 'docs/02-知识点精要/06-面向对象与UML.html' },
    { key: 'database', name: '数据库系统', short: '数据库', aliases: ['DB'], weight: 7, color: '#0d9488', doc: 'docs/02-知识点精要/07-数据库系统.html' },
    { key: 'network', name: '计算机网络', short: '网络', aliases: ['NET'], weight: 6, color: '#2563eb', doc: 'docs/02-知识点精要/08-计算机网络.html' },
    { key: 'security', name: '信息安全', short: '信息安全', aliases: ['安全', 'SEC'], weight: 3, color: '#b45309', doc: 'docs/02-知识点精要/09-信息安全与知识产权.html' },
    { key: 'standard-law', name: '标准化与知识产权', short: '标准法规', aliases: ['法规', 'LAW'], weight: 3, color: '#64748b', doc: 'docs/02-知识点精要/09-信息安全与知识产权.html' },
    { key: 'multimedia', name: '多媒体基础', short: '多媒体', aliases: ['MM'], weight: 2, color: '#db2777', doc: 'docs/02-知识点精要/10-多媒体与专业英语.html' },
    { key: 'english', name: '专业英语', short: '专业英语', aliases: ['英语', 'ENG'], weight: 5, color: '#475569', doc: 'docs/02-知识点精要/10-多媒体与专业英语.html' },
    { key: 'tech', name: '新技术应用', short: '新技术', aliases: ['TECH'], weight: 2, color: '#0891b2', doc: 'docs/02-知识点精要/11-新技术应用.html' }
  ];

  RK.MODULE_MAP = {};
  RK.MODULES.forEach(function (m) { RK.MODULE_MAP[m.key] = m; });

  /* 错因固定分类：错题本下拉、CSV 与文档模板共用同一套口径 */
  RK.CAUSES = ['概念混淆', '公式记错', '计算失误', '审题偏差', '知识盲区', '术语不熟', '时间不够', '蒙对未掌握'];

  /* 按错因给出的一条可执行建议；真题错题归因后自动展示，仍允许自由结论覆盖 */
  RK.CAUSE_ADVICE = {
    '概念混淆': '回到对应模块精讲，把易混概念列成对照表（相同点 / 不同点 / 适用条件），再重做同要点题。',
    '公式记错': '先默写公式与适用条件，再代入本题数据验算一遍；把易错系数单独记进结论。',
    '计算失误': '草稿按位或按步写全，算完用估算或反向代入复核一次，别只凭心算选答案。',
    '审题偏差': '圈出题干的否定词、限定条件与“不属于”类措辞，读完选项再回题干逐项核对。',
    '知识盲区': '定位到该题要点的精讲与题库同要点题，补齐基础后再重做，不要只背本题答案。',
    '术语不熟': '把术语的中英文、缩写与定义抄成小卡片，专业英语题先判考点再选。',
    '时间不够': '限时重做本题（建议 60 秒上限），超时立即看解析并标记，回头再练答题节奏。',
    '蒙对未掌握': '按错题处理：闭卷复述推导过程，能讲通且与解析一致后才标记为已掌握。'
  };
  RK.causeAdvice = function (cause) { return RK.CAUSE_ADVICE[cause] || ''; };

  RK.moduleName = function (key) {
    return RK.MODULE_MAP[key] ? RK.MODULE_MAP[key].name : key;
  };
  RK.moduleColor = function (key) {
    return RK.MODULE_MAP[key] ? RK.MODULE_MAP[key].color : '#8b95ab';
  };

  /* ------------------------------------------------------------------
   * 3. 本地存储（localStorage 降级到内存）
   * ------------------------------------------------------------------ */
  var PREFIX = 'rk_sd_';
  var memoryStore = {};

  function hasLS() {
    try {
      var k = PREFIX + '__t';
      window.localStorage.setItem(k, '1');
      window.localStorage.removeItem(k);
      return true;
    } catch (e) { return false; }
  }
  var LS_OK = hasLS();

  RK.store = {
    get: function (key, fallback) {
      try {
        var raw = LS_OK ? window.localStorage.getItem(PREFIX + key) : memoryStore[key];
        if (raw === null || raw === undefined) return fallback;
        return JSON.parse(raw);
      } catch (e) { return fallback; }
    },
    set: function (key, value) {
      try {
        var raw = JSON.stringify(value);
        if (LS_OK) window.localStorage.setItem(PREFIX + key, raw);
        else memoryStore[key] = raw;
      } catch (e) { /* 配额或隐私模式，静默降级 */ }
    },
    del: function (key) {
      try {
        if (LS_OK) window.localStorage.removeItem(PREFIX + key);
        else delete memoryStore[key];
      } catch (e) { /* 忽略 */ }
    }
  };

  /* ------------------------------------------------------------------
   * 4. 题库注册
   * ------------------------------------------------------------------ */
  RK.bank = { morning: [], afternoon: [] };
  RK.fillByModule = {};
  RK.byModule = {};
  RK.qIndex = {};

  RK.registerQuestions = function (list) {
    (list || []).forEach(function (q) {
      if (!q || !q.id) return;
      if (RK.qIndex[q.id]) {
        console.warn('[题库] 题目 id 重复，已跳过：' + q.id);
        return;
      }
      if (!q.kind) q.kind = 'choice';
      /* 与真题字段对齐：topicKey 为细粒度考点键，group/blank 为多空连题结构（存量自编题均为单空） */
      if (!q.topicKey) q.topicKey = q.module + '|' + q.topic;
      if (q.group === undefined) q.group = 1;
      if (q.blank === undefined) q.blank = 0;
      RK.bank.morning.push(q);
      RK.qIndex[q.id] = q;
      if (!RK.byModule[q.module]) RK.byModule[q.module] = [];
      RK.byModule[q.module].push(q);
    });
  };

  /* 填空题归属下午题库的「填空专项」：保留 kind 与 blanks，逐空自动判分；不进上午模块池 */
  RK.registerFill = function (list) {
    (list || []).forEach(function (q) {
      if (!q || !q.id) return;
      if (RK.qIndex[q.id]) {
        console.warn('[题库] 题目 id 重复，已跳过：' + q.id);
        return;
      }
      q.type = 'fill';
      q.group = 1;
      if (q.blank === undefined) q.blank = 0;
      if (!q.topicKey) q.topicKey = q.module + '|' + q.topic;
      RK.bank.afternoon.push(q);
      RK.qIndex[q.id] = q;
      if (!RK.fillByModule[q.module]) RK.fillByModule[q.module] = [];
      RK.fillByModule[q.module].push(q);
    });
  };

  RK.registerAfternoon = function (list) {
    (list || []).forEach(function (q) {
      if (!q || !q.id) return;
      if (RK.qIndex[q.id]) {
        console.warn('[题库] 题目 id 重复，已跳过：' + q.id);
        return;
      }
      q.kind = 'case';
      RK.bank.afternoon.push(q);
      RK.qIndex[q.id] = q;
    });
  };

  RK.getQuestion = function (id) { return RK.qIndex[id] || null; };

  /**
   * 生成一次作答用的乱序副本：
   * - options 按随机顺序重排，answer 同步映射到新下标，判题逻辑无需改动
   * - order[d] = 第 d 个展示项在原题 options 中的下标，写入错题本后可按同一顺序还原
   * - 原题对象不改动，题库顺序保持稳定
   */
  RK.variant = function (q) {
    if (!q || !q.options || q.options.length < 2) return q;
    /* 选择题与看图选择题都参与选项乱序；图片选项作为整体对象移动，answer 同步映射 */
    if (q.kind !== 'choice' && q.kind !== 'figure-choice') return q;
    var order = U.shuffle(q.options.map(function (_, i) { return i; }));
    var v = {};
    Object.keys(q).forEach(function (k) { v[k] = q[k]; });
    v.options = order.map(function (i) { return q.options[i]; });
    v.answer = order.indexOf(q.answer);
    v.order = order;
    return v;
  };

  /* ------------------------------------------------------------------
   * 5. 做题与考试记录
   * ------------------------------------------------------------------ */
  var KEYS = {
    answers: 'answers',
    wrong: 'wrong',
    exams: 'exams',
    tasks: 'tasks',
    practiceScores: 'practice_scores',
    realAnswers: 'real_answers',
    realWrong: 'real_wrong',
    realScores: 'real_scores',
    realSel: 'real_sel',
    practiceSel: 'practice_sel',
    afternoonAnswers: 'afternoon_answers',
    afternoonRealAnswers: 'afternoon_real_answers',
    afternoonRealScores: 'afternoon_real_scores',
    afternoonMastered: 'afternoon_mastered_points',
    afternoonQuizPassed: 'afternoon_quiz_passed',
    afternoonQuizRecords: 'afternoon_quiz_records',
    afternoonRealSelf: 'afternoon_real_self',
    favorites: 'favorites',
    stars: 'stars',
    favPractice: 'fav_practice',
    theme: 'theme',
    brushRule: 'review_brush',
    brushLogs: 'brush_logs'
  };
  RK.KEYS = KEYS;

  /* ------------------------------------------------------------------
   * 5a. 已掌握回刷：规则、到期排期与回刷记录
   * 规则全局存 rk_sd_review_brush；每题的 brushCount / brushRight / lastBrush /
   * lastBrushTs / brushLevel / brushDueTs 随错题记录一起存，旧记录缺字段按缺省值处理。
   * ------------------------------------------------------------------ */
  var DAY_MS = 24 * 60 * 60 * 1000;
  var CURVE_DAYS = [1, 2, 4, 7, 15, 30];
  var BRUSH_MODES = ['manual', 'interval', 'curve'];

  RK.brush = {
    CURVE_DAYS: CURVE_DAYS,
    MODES: BRUSH_MODES,
    rule: function () {
      var r = RK.store.get(KEYS.brushRule, {});
      var mode = BRUSH_MODES.indexOf(r && r.mode) >= 0 ? r.mode : 'manual';
      var days = r && Number(r.days);
      if (!days || !isFinite(days) || days < 1) days = 7;
      return { mode: mode, days: Math.min(365, Math.round(days)) };
    },
    modeLabel: function (mode) {
      return mode === 'interval' ? '固定间隔' : (mode === 'curve' ? '遗忘曲线' : '手动触发');
    },
    setRule: function (mode, days) {
      if (BRUSH_MODES.indexOf(mode) < 0) return false;
      var n = Number(days);
      if (!n || !isFinite(n) || n < 1) n = 7;
      RK.store.set(KEYS.brushRule, { mode: mode, days: Math.min(365, Math.round(n)) });
      return true;
    },
    isMastered: function (w, isReal) {
      if (!w) return false;
      if (isReal) return !!(RK.real && RK.real.stageOf(w) === 'done');
      return !!w.resolved;
    },
    /* 手动标记已掌握：按当前规则排下一次到期；手动模式完全由用户触发，不排期 */
    onMaster: function (w) {
      if (!w) return;
      var r = RK.brush.rule();
      w.brushLevel = 0;
      if (r.mode === 'interval') w.brushDueTs = Date.now() + r.days * DAY_MS;
      else if (r.mode === 'curve') w.brushDueTs = Date.now() + CURVE_DAYS[0] * DAY_MS;
      else w.brushDueTs = 0;
    },
    /* 退回未掌握：清排期与阶梯，再次掌握时从第一阶开始 */
    onUnmaster: function (w) {
      if (!w) return;
      w.brushDueTs = 0;
      w.brushLevel = 0;
    },
    /* 回刷作答：累计次数与最近结果；答对顺延到期，答错清排期由原状态逻辑退回未掌握。
     * 返回阶梯前后值，供独立回刷流水记录掌握度变化 */
    applyAnswer: function (w, isRight) {
      if (!w) return null;
      var now = Date.now();
      var r = RK.brush.rule();
      var levelBefore = Number(w.brushLevel) || 0;
      w.brushCount = (Number(w.brushCount) || 0) + 1;
      if (isRight) w.brushRight = (Number(w.brushRight) || 0) + 1;
      w.lastBrush = isRight ? 'right' : 'wrong';
      w.lastBrushTs = now;
      if (!isRight) { RK.brush.onUnmaster(w); return { levelBefore: levelBefore, levelAfter: 0 }; }
      if (r.mode === 'curve') {
        var lv = Math.min(levelBefore + 1, CURVE_DAYS.length - 1);
        w.brushLevel = lv;
        w.brushDueTs = now + CURVE_DAYS[lv] * DAY_MS;
      } else if (r.mode === 'interval') {
        w.brushDueTs = now + r.days * DAY_MS;
      } else {
        w.brushDueTs = 0;
      }
      return { levelBefore: levelBefore, levelAfter: Number(w.brushLevel) || 0 };
    },
    /* 手动模式取全部已掌握题；自动模式取已到期题，旧记录未排期按到期处理；
     * 只取题库中仍存在的题，题库删改后遗留的孤儿记录不进入回刷队列 */
    dueIds: function (isReal) {
      var wrong = isReal ? RK.realRecord.validWrongAll() : RK.record.validWrongAll();
      var rule = RK.brush.rule();
      var now = Date.now();
      return Object.keys(wrong).filter(function (id) {
        var w = wrong[id];
        if (!RK.brush.isMastered(w, isReal)) return false;
        if (rule.mode === 'manual') return true;
        var due = Number(w.brushDueTs) || 0;
        return !due || due <= now;
      }).sort(function (a, b) {
        return (Number(wrong[a].brushDueTs) || 0) - (Number(wrong[b].brushDueTs) || 0);
      });
    },
    /* 回刷进度：真题与模拟题各算各的已掌握/待回刷，累计次数与正确率合并；
     * 统计基数与回刷队列一致，均只认题库中仍存在的题 */
    stats: function () {
      var rule = RK.brush.rule();
      var now = Date.now();
      var out = {
        rule: rule, mastered: 0, due: 0, count: 0, right: 0,
        real: { mastered: 0, due: 0, count: 0, right: 0, rate: null },
        mock: { mastered: 0, due: 0, count: 0, right: 0, rate: null }
      };
      [['real', RK.realRecord.validWrongAll(), true], ['mock', RK.record.validWrongAll(), false]].forEach(function (row) {
        var key = row[0];
        var isReal = row[2];
        Object.keys(row[1]).forEach(function (id) {
          var w = row[1][id];
          var n = Number(w.brushCount) || 0;
          var r = Number(w.brushRight) || 0;
          out.count += n;
          out.right += r;
          out[key].count += n;
          out[key].right += r;
          if (!RK.brush.isMastered(w, isReal)) return;
          out.mastered += 1;
          out[key].mastered += 1;
          var due = Number(w.brushDueTs) || 0;
          if (rule.mode === 'manual' || !due || due <= now) {
            out.due += 1;
            out[key].due += 1;
          }
        });
      });
      out.rate = out.count ? out.right / out.count : null;
      ['real', 'mock'].forEach(function (k) {
        out[k].rate = out[k].count ? out[k].right / out[k].count : null;
      });
      return out;
    },
    /* 独立回刷流水：每次回刷作答一条，与 answers / real_answers / *_scores 完全隔离 */
    logsAll: function () {
      var list = RK.store.get(KEYS.brushLogs, []);
      return Array.isArray(list) ? list : [];
    },
    addLog: function (row) {
      var list = RK.brush.logsAll();
      var ts = Date.now();
      var seq = list.filter(function (r) { return r.ts === ts; }).length + 1;
      row.id = row.id || ('BL-' + ts + '-' + seq);
      row.ts = ts;
      list.push(row);
      RK.store.set(KEYS.brushLogs, list);
      return row;
    },
    /* transition：答错退回未掌握=regressed；曲线模式阶梯上升=promoted；其余=kept */
    logAnswer: function (info) {
      var q = info.source === 'real'
        ? (RK.real && RK.real.qIndex && RK.real.qIndex[info.id])
        : RK.qIndex[info.id];
      var label = info.id;
      if (q && q.paper && q.no !== undefined) label = q.paper + ' 第 ' + q.no + ' 题';
      else if (q && q.topic) label = info.id + ' · ' + q.topic;
      return RK.brush.addLog({
        source: info.source,
        qid: info.id,
        label: label,
        module: (q && q.module) || '',
        right: !!info.right,
        levelBefore: Number(info.levelBefore) || 0,
        levelAfter: Number(info.levelAfter) || 0,
        masteredBefore: !!info.masteredBefore,
        masteredAfter: !!info.masteredAfter,
        transition: !info.right ? 'regressed' : (info.levelAfter > info.levelBefore ? 'promoted' : 'kept')
      });
    },
    /* 回刷分析取数：KPI 与 stats() 同源（含历史错题字段）；
     * 掌握度变化、趋势、模块分布与逐题明细取独立流水（自本版起记录） */
    analysis: function () {
      var st = RK.brush.stats();
      var logs = RK.brush.logsAll().slice().sort(function (a, b) { return (a.ts || 0) - (b.ts || 0); });
      function agg(list) {
        var out = { total: list.length, right: 0, promoted: 0, kept: 0, regressed: 0, rate: null };
        list.forEach(function (l) {
          if (l.right) out.right += 1;
          if (l.transition === 'promoted') out.promoted += 1;
          else if (l.transition === 'regressed') out.regressed += 1;
          else out.kept += 1;
        });
        out.rate = out.total ? out.right / out.total : null;
        return out;
      }
      var byDay = {};
      var byModule = {};
      logs.forEach(function (l) {
        var day = U.fmtDate(l.ts || Date.now());
        var d = byDay[day] || (byDay[day] = { date: day, total: 0, right: 0, rate: null });
        d.total += 1;
        if (l.right) d.right += 1;
        if (l.module) {
          var m = byModule[l.module] || (byModule[l.module] = {
            key: l.module, total: 0, right: 0, promoted: 0, kept: 0, regressed: 0, rate: null
          });
          m.total += 1;
          if (l.right) m.right += 1;
          if (l.transition === 'promoted') m.promoted += 1;
          else if (l.transition === 'regressed') m.regressed += 1;
          else m.kept += 1;
        }
      });
      return {
        stats: st,
        logs: logs,
        overall: agg(logs),
        realLogs: agg(logs.filter(function (l) { return l.source === 'real'; })),
        mockLogs: agg(logs.filter(function (l) { return l.source === 'mock'; })),
        byDay: Object.keys(byDay).sort().map(function (k) {
          var d = byDay[k]; d.rate = d.right / d.total; return d;
        }),
        byModule: Object.keys(byModule).map(function (k) {
          var m = byModule[k]; m.rate = m.right / m.total; return m;
        }).sort(function (a, b) { return b.total - a.total; })
      };
    }
  };

  /* 按本次展示顺序取出所选选项文本；缺少 order 时按题库原顺序兜底 */
  RK.pickText = function (qid, choice, order) {
    var q = RK.qIndex[qid];
    if (!q || !q.options || choice === undefined || choice === null || choice < 0) return null;
    var idx = (order && order.length && order[choice] !== undefined) ? order[choice] : choice;
    var text = q.options[idx];
    if (text === undefined) return null;
    return (RK.media && typeof text === 'object') ? RK.media.optionText(text) : text;
  };

  /* 自编与真题共用作答累计；真题通过 cfg 指定 id、选项文本与复习三态的额外字段。
   * 源头隔离：brush=true 的回刷作答只更新错题状态与 rk_sd_brush_logs 流水，
   * 不写 answers / real_answers，也不由会话完成回调写 practice_scores / real_scores。 */
  RK.createAnswerRecorder = function (keys, cfg) {
    return function (q, isRight, choice, order, brush) {
      if (cfg.validate && !cfg.validate(q)) return;
      var id = cfg.id(q);
      var source = cfg.source || 'mock';
      if (!brush) {
        var all = RK.store.get(keys.answers, {});
        var item = all[id] || { right: 0, wrong: 0 };
        if (isRight) item.right += 1; else item.wrong += 1;
        item.last = !!isRight;
        item.ts = Date.now();
        all[id] = item;
        RK.store.set(keys.answers, all);
      }

      var wrong = RK.store.get(keys.wrong, {});
      if (!isRight) {
        var w = wrong[id] || { count: 0 };
        w.count += 1;
        w.choice = (choice === undefined ? null : choice);
        /* 记录本次选项顺序，错题本按同一顺序回放，避免重排后“你选”标错位置 */
        w.order = (order && order.length ? order.slice() : null);
        /* 另存所选选项文本：选项重排后旧 order 会失效，文本可让“我的答案”继续正确展示 */
        w.choiceText = cfg.choiceText(q, choice, order);
        w.ts = Date.now();
        var before = brush ? RK.brush.isMastered(w, source === 'real') : false;
        if (cfg.onWrong) cfg.onWrong(w, brush);
        w.resolved = false;
        if (brush) {
          var chg = RK.brush.applyAnswer(w, false);
          RK.brush.logAnswer({ source: source, id: id, right: false,
            masteredBefore: before, masteredAfter: RK.brush.isMastered(w, source === 'real'),
            levelBefore: chg ? chg.levelBefore : 0, levelAfter: chg ? chg.levelAfter : 0 });
        }
        wrong[id] = w;
        RK.store.set(keys.wrong, wrong);
      } else if (wrong[id]) {
        var w2 = wrong[id];
        var before2 = brush ? RK.brush.isMastered(w2, source === 'real') : false;
        if (cfg.onRight) cfg.onRight(w2, brush);
        else w2.resolved = true;
        if (brush) {
          var chg2 = RK.brush.applyAnswer(w2, true);
          RK.brush.logAnswer({ source: source, id: id, right: true,
            masteredBefore: before2, masteredAfter: RK.brush.isMastered(w2, source === 'real'),
            levelBefore: chg2 ? chg2.levelBefore : 0, levelAfter: chg2 ? chg2.levelAfter : 0 });
        }
        RK.store.set(keys.wrong, wrong);
      }
    };
  };

  RK.record = {
    /* 单题作答累计：{ right, wrong, last, ts }；order 为本次展示的选项顺序 */
    answer: RK.createAnswerRecorder(KEYS, {
      source: 'mock',
      id: function (qid) { return qid; },
      choiceText: function (qid, choice, order) { return RK.pickText(qid, choice, order); }
    }),
    answersAll: function () { return RK.store.get(KEYS.answers, {}); },
    wrongAll: function () { return RK.store.get(KEYS.wrong, {}); },
    /* 题库删改后可能留下题号已不存在的错题记录：列表、统计与回刷只认有效题，原始记录仍保留在存储与备份中 */
    validWrongAll: function () {
      var wrong = RK.store.get(KEYS.wrong, {});
      var out = {};
      Object.keys(wrong).forEach(function (id) {
        if (RK.qIndex[id]) out[id] = wrong[id];
      });
      return out;
    },
    removeWrong: function (qid) {
      var wrong = RK.store.get(KEYS.wrong, {});
      delete wrong[qid];
      RK.store.set(KEYS.wrong, wrong);
    },
    /* 错因与一句话结论：随错题记录一起存 localStorage，重复答错不会清空 */
    setNote: function (qid, patch) {
      var wrong = RK.store.get(KEYS.wrong, {});
      var w = wrong[qid];
      if (!w) return false;
      if (patch && typeof patch.cause === 'string') w.cause = patch.cause;
      if (patch && typeof patch.conclusion === 'string') w.conclusion = patch.conclusion;
      RK.store.set(KEYS.wrong, wrong);
      return true;
    },
    /* 手动标记 / 取消已掌握：保留错因与结论，回刷排期随状态重置 */
    setMastered: function (qid, mastered) {
      var wrong = RK.store.get(KEYS.wrong, {});
      var w = wrong[qid];
      if (!w) return false;
      w.resolved = !!mastered;
      if (mastered) RK.brush.onMaster(w); else RK.brush.onUnmaster(w);
      RK.store.set(KEYS.wrong, wrong);
      return true;
    },
    examsAll: function () { return RK.store.get(KEYS.exams, []); },
    addExam: function (row) {
      var list = RK.store.get(KEYS.exams, []);
      list.push(row);
      RK.store.set(KEYS.exams, list);
    },
    /* 自编练习成绩：每次完成练习一条，items 为 [{ id, ok }]，供时间段/题型/考点统计 */
    practiceScoresAll: function () { return RK.store.get(KEYS.practiceScores, []); },
    addPracticeScore: function (row) {
      var list = RK.store.get(KEYS.practiceScores, []);
      list.push(row);
      RK.store.set(KEYS.practiceScores, list);
      return row;
    },
    /* 真题成绩：与 exams 分开存，每次真题练习完成一条 */
    realScoresAll: function () { return RK.store.get(KEYS.realScores, []); },
    addRealScore: function (row) {
      var list = RK.store.get(KEYS.realScores, []);
      list.push(row);
      RK.store.set(KEYS.realScores, list);
      return row;
    },
    /* 统一清理：除主题外，KEYS 中全部键（含 real_answers / real_wrong / real_scores / real_sel）一并删除 */
    clearAll: function () {
      Object.keys(KEYS).forEach(function (k) {
        if (k !== 'theme') RK.store.del(KEYS[k]);
      });
    }
  };

  /* 模块掌握度：基于累计作答正确率 */
  RK.mastery = function () {
    var answers = RK.record.answersAll();
    var out = {};
    RK.MODULES.forEach(function (m) {
      out[m.key] = { total: 0, right: 0, rate: null };
    });
    Object.keys(answers).forEach(function (qid) {
      var q = RK.qIndex[qid];
      if (!q || !out[q.module]) return;
      out[q.module].total += answers[qid].right + answers[qid].wrong;
      out[q.module].right += answers[qid].right;
    });
    Object.keys(out).forEach(function (k) {
      out[k].rate = out[k].total ? out[k].right / out[k].total : null;
    });
    return out;
  };

  /* 计划任务打卡 */
  RK.tasks = {
    all: function () { return RK.store.get(KEYS.tasks, {}); },
    isDone: function (id) { return !!RK.tasks.all()[id]; },
    toggle: function (id) {
      var all = RK.tasks.all();
      if (all[id]) delete all[id]; else all[id] = true;
      RK.store.set(KEYS.tasks, all);
      return !!all[id];
    }
  };

  /**
   * 每周「已完成计划时长」统计。
   * 口径：打卡记录只有 {任务id: true}、没有时间戳，因此按任务所属计划周汇总，
   * 只累加已打卡任务的 hours；这是计划投入完成量，不是实测学习用时。
   * 返回 [{ no, label, hours, checked, total, title }]，按周序升序。
   */
  RK.weeklyHours = function () {
    var plan = window.RK_PLAN;
    if (!plan || !plan.stages) return [];
    var done = RK.tasks.all();
    var out = [];
    plan.stages.forEach(function (stage) {
      (stage.weeks || []).forEach(function (week) {
        var hours = 0, checked = 0;
        (week.tasks || []).forEach(function (t) {
          if (done[t.id]) { checked += 1; hours += Number(t.hours) || 0; }
        });
        out.push({
          no: week.no,
          label: 'W' + week.no,
          hours: hours,
          checked: checked,
          total: (week.tasks || []).length,
          title: week.title || ''
        });
      });
    });
    return out.sort(function (a, b) { return a.no - b.no; });
  };

  /* ------------------------------------------------------------------
   * 6. 通用工具
   * ------------------------------------------------------------------ */
  var U = {};

  U.esc = function (s) {
    return String(s === undefined || s === null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  };

  /* 站内资源 URL 统一带版本戳；外部链接与已带 v= 的地址原样返回，避免重复追加 */
  U.assetUrl = function (url) {
    var s = String(url || '').trim();
    if (!s || !RK.ASSET_VERSION) return s;
    if (/^(?:[a-z]+:)?\/\//i.test(s)) return s;
    if (/[?&]v=/.test(s)) return s;
    return s + (s.indexOf('?') >= 0 ? '&' : '?') + 'v=' + RK.ASSET_VERSION;
  };

  U.pad = function (n) { return n < 10 ? '0' + n : '' + n; };

  U.shuffle = function (arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  };

  U.sample = function (arr, n) {
    return U.shuffle(arr).slice(0, n);
  };

  U.letters = ['A', 'B', 'C', 'D', 'E', 'F'];

  U.today = function () {
    var d = new Date();
    return d.getFullYear() + '-' + U.pad(d.getMonth() + 1) + '-' + U.pad(d.getDate());
  };

  U.parseDate = function (str) {
    var p = String(str).split('-');
    return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]), 0, 0, 0);
  };

  U.daysBetween = function (a, b) {
    var d1 = typeof a === 'string' ? U.parseDate(a) : a;
    var d2 = typeof b === 'string' ? U.parseDate(b) : b;
    return Math.round((d2 - d1) / 86400000);
  };

  U.fmtDate = function (ts) {
    var d = new Date(ts);
    return d.getFullYear() + '-' + U.pad(d.getMonth() + 1) + '-' + U.pad(d.getDate());
  };

  U.fmtDateTime = function (ts) {
    var d = new Date(ts);
    return U.fmtDate(ts) + ' ' + U.pad(d.getHours()) + ':' + U.pad(d.getMinutes());
  };

  U.fmtDuration = function (sec) {
    sec = Math.max(0, Math.round(sec));
    var h = Math.floor(sec / 3600);
    var m = Math.floor((sec % 3600) / 60);
    var s = sec % 60;
    if (h > 0) return h + ' 小时 ' + m + ' 分';
    return m + ' 分 ' + U.pad(s) + ' 秒';
  };

  U.fmtClock = function (sec) {
    sec = Math.max(0, Math.round(sec));
    var h = Math.floor(sec / 3600);
    var m = Math.floor((sec % 3600) / 60);
    var s = sec % 60;
    return (h > 0 ? U.pad(h) + ':' : '') + U.pad(m) + ':' + U.pad(s);
  };

  U.pct = function (v) {
    if (v === null || v === undefined || isNaN(v)) return '—';
    return Math.round(v * 100) + '%';
  };

  U.rateClass = function (rate) {
    if (rate === null || rate === undefined) return '';
    if (rate >= 0.75) return 'ok';
    if (rate >= 0.55) return 'warn';
    return 'bad';
  };

  RK.U = U;

  /* ------------------------------------------------------------------
   * 7. 组卷
   * ------------------------------------------------------------------ */
  /**
   * rules: [{ module: 'software-engineering', count: 13 }, ...]
   * 返回按规则抽出的题目数组；某模块题量不足时取全部。
   */
  /* accept 为可选题型过滤函数；模考卷固定单选，练习页不过滤 */
  RK.buildPaper = function (rules, accept) {
    var picked = [];
    var used = {};
    (rules || []).forEach(function (rule) {
      var pool = (RK.byModule[rule.module] || []).filter(function (q) {
        return !used[q.id] && (!accept || accept(q));
      });
      var take = U.sample(pool, Math.min(rule.count, pool.length));
      take.forEach(function (q) { used[q.id] = true; picked.push(q); });
    });
    return U.shuffle(picked);
  };

  /* ------------------------------------------------------------------
   * 7b. 真题命题规则抽题引擎
   * 口径（2026-12-09 用户确认）：
   *   - 考点 = module|topic；权重 = 该考点在全部上午真题中的出现题数
   *   - 题型结构 = 上午真题 kind 分布；难度配比 = 易:中:难 3:5:2
   *   - 真题已逐题标注 difficulty（1 易 / 2 中 / 3 难），3:5:2 为软目标；
   *     认知层次仍由同考点自编题 tags 代理映射
   *   - 真题与模拟题按考点配对接力：先真题后模拟题，逐对可追溯
   * ------------------------------------------------------------------ */
  RK.paperEngine = (function () {
    var DIFF_BAG = [1, 1, 1, 2, 2, 2, 2, 2, 3, 3];
    var COG_RULES = [
      { key: '记忆', tags: ['记忆', '必背'] },
      { key: '理解', tags: ['概念', '分析'] },
      { key: '应用', tags: ['计算', '应用'] }
    ];

    function topicKey(q) {
      return (q && q.module ? q.module : '') + '|' + (q && q.topic ? q.topic : '未标注考点');
    }

    function cognitiveOf(q) {
      var tags = (q && q.tags) || [];
      for (var i = 0; i < COG_RULES.length; i++) {
        for (var j = 0; j < tags.length; j++) {
          if (COG_RULES[i].tags.indexOf(tags[j]) >= 0) return COG_RULES[i].key;
        }
      }
      return '理解';
    }

    function dominant(list, getter, fallback) {
      var count = {};
      list.forEach(function (q) { var k = String(getter(q)); count[k] = (count[k] || 0) + 1; });
      var best = fallback;
      var max = -1;
      Object.keys(count).forEach(function (k) { if (count[k] > max) { max = count[k]; best = k; } });
      return best;
    }

    function mockIndex() {
      var byTopic = {};
      var byModule = {};
      RK.bank.morning.forEach(function (q) {
        var k = topicKey(q);
        if (!byTopic[k]) byTopic[k] = [];
        byTopic[k].push(q);
        if (!byModule[q.module]) byModule[q.module] = [];
        byModule[q.module].push(q);
      });
      return { byTopic: byTopic, byModule: byModule };
    }

    function mockMeta(q) {
      return { difficulty: Number(q.difficulty) || 2, cognitive: cognitiveOf(q), proxy: false };
    }

    function realMeta(q, idx) {
      var same = idx.byTopic[topicKey(q)] || [];
      var pool = same.length ? same : (idx.byModule[q.module] || []);
      /* 真题已按题面实际认知负荷逐题标注 difficulty，直接采用；认知层次仍由同考点自编题 tags 代理 */
      var d = Number(q.difficulty);
      if ([1, 2, 3].indexOf(d) < 0) d = 2;
      return {
        difficulty: d,
        cognitive: pool.length ? dominant(pool, cognitiveOf, '理解') : '理解',
        proxy: false,
        proxyCount: 0
      };
    }

    function metaFor(q, source, idx) {
      return source === 'real' ? realMeta(q, idx) : mockMeta(q);
    }

    function realStats() {
      var weights = {};
      var kinds = {};
      var total = 0;
      ((RK.real && RK.real.questions) || []).forEach(function (q) {
        if (q.paperType !== 'morning') return;
        var k = topicKey(q);
        weights[k] = (weights[k] || 0) + 1;
        var kind = q.kind || 'choice';
        kinds[kind] = (kinds[kind] || 0) + 1;
        total += 1;
      });
      return { weights: weights, kinds: kinds, total: total };
    }

    /* 最大余数法：考点权重 → 抽题配额；不足配额时按权重回填，保证总题量不缩水 */
    function allocate(keys, n, weights, wsum, groups) {
      var w = function (k) { return weights[k] || 1; };
      var raw = keys.map(function (k) { return { key: k, v: n * w(k) / wsum }; });
      var want = {};
      var used = 0;
      raw.forEach(function (r) { want[r.key] = Math.floor(r.v); used += want[r.key]; });
      raw.slice().sort(function (a, b) {
        return (b.v - Math.floor(b.v)) - (a.v - Math.floor(a.v)) || (w(b.key) - w(a.key));
      }).forEach(function (r) { if (used < n) { want[r.key] += 1; used += 1; } });
      if (n >= keys.length) {
        keys.forEach(function (k) {
          if (want[k] > 0) return;
          var donor = null;
          keys.forEach(function (d) {
            if (d === k || want[d] <= 1) return;
            var surplus = want[d] - n * w(d) / wsum;
            if (!donor || surplus > donor.surplus) donor = { key: d, surplus: surplus };
          });
          if (donor) { want[donor.key] -= 1; want[k] = 1; }
        });
      }
      var cap = {};
      var got = 0;
      keys.forEach(function (k) { cap[k] = Math.min(want[k], groups[k].length); got += cap[k]; });
      var deficit = n - got;
      var byW = keys.slice().sort(function (a, b) { return w(b) - w(a); });
      while (deficit > 0) {
        var moved = false;
        for (var i = 0; i < byW.length && deficit > 0; i++) {
          if (cap[byW[i]] < groups[byW[i]].length) { cap[byW[i]] += 1; deficit -= 1; moved = true; }
        }
        if (!moved) break;
      }
      var out = [];
      keys.forEach(function (k) { for (var j = 0; j < cap[k]; j++) out.push({ key: k }); });
      return out;
    }

    /* seen 为可选「本轮已抽过的题 id」映射：新题足够时只在新题里抽，避免跨会话重复。
     * strict=true 时若要点内全是旧题则返回 null，让调用方跳到其它要点。 */
    function pick(list, used, diffTarget, kindTarget, source, idx, seen, strict) {
      var cand = (list || []).filter(function (q) { return !used[q.id]; });
      if (!cand.length) return null;
      if (seen) {
        var fresh = cand.filter(function (q) { return !seen[q.id]; });
        if (fresh.length) cand = fresh;
        else if (strict) return null;
      }
      var byDiff = cand.filter(function (q) { return metaFor(q, source, idx).difficulty === Number(diffTarget); });
      var base = byDiff.length ? byDiff : cand;
      var byKind = base.filter(function (q) { return (q.kind || 'choice') === kindTarget; });
      var pool = byKind.length ? byKind : base;
      return pool[Math.floor(Math.random() * pool.length)];
    }

    /* 可复现伪随机源（mulberry32）：仅包裹 select 调用期间，不影响全局 Math.random */
    function makeRng(seed) {
      var a = (Number(seed) || 0) >>> 0;
      return function () {
        a |= 0;
        a = (a + 0x6D2B79F5) | 0;
        var t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }

    /* 难度回填：目标 3:5:2；考点内凑不齐时在同模块内调剂，保持模块与可追溯信息一致 */
    function rebalance(list, trace, target, source, idx, seen, accept, pool) {
      seen = seen || {};
      var cur = { 1: 0, 2: 0, 3: 0 };
      trace.forEach(function (x) { if (cur[x.difficulty] !== undefined) cur[x.difficulty] += 1; });
      /* pool 存在时只在当前筛选范围内回填，避免难度调剂把年份/模块/来源范围外的题带进来 */
      var all = pool || (source === 'real'
        ? ((RK.real && RK.real.questions) || []).filter(function (q) { return q.paperType === 'morning'; })
        : RK.bank.morning);
      if (accept) all = all.filter(accept);
      var used = {};
      list.forEach(function (q) { used[q.id] = true; });
      [1, 2, 3].forEach(function (need) {
        var guard = 0;
        while (cur[need] < target[need] && guard++ < trace.length) {
          var donor = null;
          [1, 2, 3].forEach(function (d) {
            if (donor === null && d !== need && cur[d] > target[d]) donor = d;
          });
          if (donor === null) break;
          var si = -1;
          for (var k = 0; k < trace.length; k++) {
            if (trace[k].difficulty === donor) { si = k; break; }
          }
          if (si < 0) break;
          var repls = [];
          for (var n = 0; n < all.length; n++) {
            var cand = all[n];
            if (used[cand.id] || cand.module !== trace[si].module) continue;
            if (metaFor(cand, source, idx).difficulty !== need) continue;
            /* 覆盖优先：本轮已做过的题不参与回填，宁可难度配比不达标也不重复出题 */
            if (seen[cand.id]) continue;
            repls.push(cand);
          }
          /* 候选先打乱再取，消除数据源顺序偏置；种子抽题时同样可复现 */
          var repl = repls.length ? U.shuffle(repls)[0] : null;
          if (!repl) break;
          var old = list[si];
          delete used[old.id];
          used[repl.id] = true;
          list[si] = repl;
          var m2 = metaFor(repl, source, idx);
          trace[si] = {
            topicKey: topicKey(repl), module: repl.module, topic: repl.topic || '未标注考点',
            difficulty: m2.difficulty, cognitive: m2.cognitive, kind: repl.kind || 'choice',
            proxy: m2.proxy, source: source
          };
          cur[donor] -= 1;
          cur[need] += 1;
        }
      });
    }

    function diffTarget(n) {
      var t = { 1: Math.round(n * 0.3), 2: Math.round(n * 0.5), 3: 0 };
      t[3] = Math.max(0, n - t[1] - t[2]);
      return t;
    }

    /* 按真题规则从任意题库抽题；source 决定元数据代理方向。
     * seen 可选：覆盖优先，先跨要点只抽未做过的题，全池新题不足才回退。 */
    function select(pool, n, source, seen, accept, seed) {
      if (!pool || !pool.length || n <= 0) return { list: [], trace: [] };
      var hasSeed = seed !== undefined && seed !== null && seed !== '';
      var origRandom = Math.random;
      if (hasSeed) Math.random = makeRng(seed);
      try {
        return selectInner(pool, n, source, seen, accept);
      } finally {
        if (hasSeed) Math.random = origRandom;
      }
    }

    function selectInner(pool, n, source, seen, accept) {
      var idx = mockIndex();
      var stats = realStats();
      var groups = {};
      var order = [];
      pool.forEach(function (q) {
        var k = topicKey(q);
        if (!groups[k]) { groups[k] = []; order.push(k); }
        groups[k].push(q);
      });
      var weights = {};
      order.forEach(function (k) { weights[k] = stats.weights[k] || 1; });
      var slots;
      if (seen) {
        /* 覆盖优先：按「本轮已抽次数少、真题权重高」动态轮询要点，
         * 避免 allocate 固定把配额给高权重要点导致其它考点永远抽不到 */
        var taken = {};
        Object.keys(seen).forEach(function (id) {
          var q = source === 'real'
            ? (RK.real && RK.real.qIndex && RK.real.qIndex[id]) : null;
          if (q) { var k = topicKey(q); taken[k] = (taken[k] || 0) + 1; }
        });
        var ordered = order.slice().sort(function (a, b) {
          return (taken[a] || 0) - (taken[b] || 0) || weights[b] - weights[a] || (Math.random() - 0.5);
        });
        slots = [];
        var want = Math.min(n, pool.length);
        for (var i = 0; i < want; i++) slots.push({ key: ordered[i % ordered.length] });
      } else {
        var wsum = 0;
        order.forEach(function (k) { wsum += weights[k]; });
        slots = allocate(order, Math.min(n, pool.length), weights, wsum, groups);
      }

      var kindBag = [];
      Object.keys(stats.kinds).forEach(function (k) {
        var c = Math.round(slots.length * stats.kinds[k] / (stats.total || 1));
        for (var i = 0; i < c; i++) kindBag.push(k);
      });
      while (kindBag.length < slots.length) kindBag.push('choice');
      kindBag.length = slots.length;
      U.shuffle(kindBag);

      var diffBag = [];
      for (var i = 0; i < slots.length; i++) diffBag.push(DIFF_BAG[i % DIFF_BAG.length]);
      U.shuffle(diffBag);

      var used = {};
      var list = [];
      var trace = [];

      function add(slot, q) {
        used[q.id] = true;
        list.push(q);
        var m = metaFor(q, source, idx);
        trace.push({
          topicKey: slot.key, module: q.module, topic: q.topic || '未标注考点',
          difficulty: m.difficulty, cognitive: m.cognitive, kind: q.kind || 'choice',
          proxy: m.proxy, source: source
        });
      }

      /* 阶段一：按 slot 要点只抽未做过的题，旧题要点跳过。
       * 阶段二：仍未凑满时，跨全部要点补未做过的题；只有全池无新题才回退旧题。 */
      for (var si = 0; si < slots.length && list.length < slots.length; si++) {
        var slot = slots[si];
        var q = pick(groups[slot.key], used, diffBag[si], kindBag[si], source, idx, seen, true);
        if (q) add(slot, q);
      }
      if (list.length < slots.length) {
        /* 跨要点全局补新题：按要点排序轮询，直到所有新题用尽 */
        var order2 = order.slice().sort(function (a, b) { return weights[b] - weights[a]; });
        var cursor = 0;
        var guard = 0;
        while (list.length < slots.length && guard++ <= slots.length * order2.length) {
          var got = false;
          for (var t = 0; t < order2.length && list.length < slots.length; t++) {
            var k = order2[(cursor + t) % order2.length];
            var fresh = (groups[k] || []).filter(function (x) { return !used[x.id] && (!seen || !seen[x.id]); });
            if (!fresh.length) continue;
            var pickIdx = kindBag.length ? (list.length % kindBag.length) : 0;
            add({ key: k }, fresh[Math.floor(Math.random() * fresh.length)]);
            cursor = (cursor + t + 1) % order2.length;
            got = true;
            break;
          }
          if (!got) break;
        }
      }
      /* 最后兜底：全池新题确实不足才用旧题补齐，保证题量不缩水 */
      for (var sj = 0; sj < slots.length && list.length < slots.length; sj++) {
        var slot2 = slots[sj];
        var q2 = pick(groups[slot2.key], used, diffBag[sj], kindBag[sj], source, idx, seen, false);
        if (q2) add(slot2, q2);
      }
      rebalance(list, trace, diffTarget(list.length), source, idx, seen, accept, pool);
      return { list: list, trace: trace };
    }

    /* 自选模块练习：按模块题量配额，真题 + 同考点模拟题配对接力，先真题后模拟题 */
    function paired(opts) {
      var items = opts.items || [];
      var idx = mockIndex();
      var usedMock = {};
      var realList = [];
      var realTrace = [];
      var needMock = [];
      items.forEach(function (it) {
        var total = Math.max(1, Number(it.count) || 0);
        var nReal = Math.ceil(total / 2);
        var nMock = Math.floor(total / 2);
        var realAll = ((RK.real && RK.real.questions) || []).filter(function (q) {
          return q.paperType === 'morning' && q.module === it.key;
        });
        var mockAll = RK.bank.morning.filter(function (q) { return q.module === it.key; });
        if (!realAll.length || !mockAll.length) return;
        var rs = select(realAll, nReal, 'real');
        rs.trace.forEach(function (rt, i) {
          if (!rs.list[i]) return;
          realList.push(rs.list[i]);
          realTrace.push(rt);
          needMock.push(i < nMock);
        });
      });
      /* 全局统一难度预算：避免按模块小样本取整后高档全部丢失 */
      rebalance(realList, realTrace, diffTarget(realList.length), 'real', idx);

      var list = [];
      var trace = [];
      var pairTrace = [];
      realTrace.forEach(function (rt, i) {
        var realQ = realList[i];
        list.push(realQ);
        trace.push(rt);
        if (!needMock[i]) return;
        var k = rt.topicKey;
        var same = (idx.byTopic[k] || []).filter(function (q) { return !usedMock[q.id]; });
        var approx = false;
        if (!same.length) {
          approx = true;
          same = (idx.byModule[rt.module] || []).filter(function (q) { return !usedMock[q.id]; });
        }
        var mq = pick(same, usedMock, rt.difficulty, rt.kind, 'mock', idx);
        if (!mq) return;
        usedMock[mq.id] = true;
        list.push(mq);
        var mm = mockMeta(mq);
        trace.push({
          topicKey: k, module: rt.module, topic: rt.topic,
          difficulty: mm.difficulty, cognitive: mm.cognitive, kind: mq.kind || 'choice',
          proxy: false, source: 'mock'
        });
        pairTrace.push({
          topicKey: k, module: rt.module, topic: rt.topic,
          realId: realQ.id, mockId: mq.id,
          difficulty: rt.difficulty, mockDifficulty: mm.difficulty,
          cognitive: rt.cognitive, kind: rt.kind, approx: approx, proxy: rt.proxy
        });
      });
      return { list: list, trace: trace, pairs: pairTrace };
    }

    /* 大纲要点索引：一题可挂多个要点，专业英语两点共用同批题属预期 */
    function syllabusIndex() {
      var byPoint = {};
      RK.bank.morning.forEach(function (q) {
        (q.points || []).forEach(function (k) {
          if (!byPoint[k]) byPoint[k] = [];
          byPoint[k].push(q);
        });
      });
      return byPoint;
    }

    /* 真题考点 → 大纲要点：同 module|topic 的自编题点为主要点；无同名题时按模块要点均摊 */
    function realPointWeights() {
      var idx = mockIndex();
      var weight = {};
      ((RK.real && RK.real.questions) || []).forEach(function (q) {
        if (q.paperType !== 'morning') return;
        var mocks = idx.byTopic[topicKey(q)] || [];
        var keys = [];
        if (mocks.length) {
          var count = {};
          mocks.forEach(function (m) {
            (m.points || []).forEach(function (p) { count[p] = (count[p] || 0) + 1; });
          });
          Object.keys(count).sort(function (a, b) { return count[b] - count[a]; }).slice(0, 1).forEach(function (p) {
            keys.push(p);
          });
        } else {
          var mod = RK.syllabus && RK.syllabus.modules[q.module];
          ((mod && mod.points) || []).forEach(function (p) { keys.push(q.module + '|' + p.title); });
        }
        keys.forEach(function (p) { weight[p] = (weight[p] || 0) + 1; });
      });
      return weight;
    }

    /* 自选模块练习：按大纲要点抽模拟题；真题只提供要点权重与小结对照，不进入练习列表
     * 覆盖优先：opts.seen 为「本轮已抽过的题 id」映射，优先从未抽过的题中取；
     * 仅当候选要点可见题全部抽过才回退全池，保证跨会话累计覆盖不遗漏。 */
    function bySyllabus(opts) {
      var items = opts.items || [];
      var seen = opts.seen || {};
      var idx = mockIndex();
      var byPoint = syllabusIndex();
      var weights = realPointWeights();
      var stats = realStats();
      var used = {};
      var list = [];
      var trace = [];
      var pointRows = [];

      var totalWanted = 0;
      items.forEach(function (it) { totalWanted += Math.max(1, Number(it.count) || 0); });
      var kindBag = [];
      Object.keys(stats.kinds).forEach(function (k) {
        var c = Math.round(totalWanted * stats.kinds[k] / (stats.total || 1));
        for (var i = 0; i < c; i++) kindBag.push(k);
      });
      while (kindBag.length < totalWanted) kindBag.push('choice');
      U.shuffle(kindBag);
      var kindCursor = 0;

      function add(q, key, module) {
        used[q.id] = true;
        list.push(q);
        var m = mockMeta(q);
        var title = key.indexOf('|') >= 0 ? key.slice(key.indexOf('|') + 1) : key;
        trace.push({
          topicKey: key, module: module, topic: title,
          difficulty: m.difficulty, cognitive: m.cognitive, kind: q.kind || 'choice',
          proxy: false, source: 'mock'
        });
        pointRows.push({
          topicKey: key, module: module, topic: title, realCount: weights[key] || 0,
          mockId: q.id, difficulty: m.difficulty, cognitive: m.cognitive, kind: q.kind || 'choice'
        });
      }

      items.forEach(function (it) {
        var count = Math.max(1, Number(it.count) || 0);
        var mod = RK.syllabus && RK.syllabus.modules[it.key];
        var keys = ((mod && mod.points) || []).map(function (p) { return it.key + '|' + p.title; })
          .filter(function (k) { return (byPoint[k] || []).length > 0; });
        if (!keys.length) return;

        /* 要点按真题权重降序排、同权重内随机；游标每抽一题前进，低权重要点也能轮到。
         * 权重只决定起点与优先次序，不再是「分不到配额就永远抽不到」的硬约束。 */
        var order = keys.slice().sort(function (a, b) {
          return (weights[b] || 1) - (weights[a] || 1) || (Math.random() - 0.5);
        });
        var cursor = 0;
        var placed = 0;
        /* 两阶段：先跨要点只抽未做过的题；整模块新题抽完才回退全池。
         * 单个要点耗尽时跳到其它要点，不提前把旧题混进来。 */
        var phases = [true, false];
        for (var ph = 0; ph < phases.length && placed < count; ph++) {
          var onlyFresh = phases[ph];
          var guard = 0;
          while (placed < count && guard++ <= count * order.length) {
            var advanced = false;
            for (var t = 0; t < order.length && placed < count; t++) {
              var key = order[(cursor + t) % order.length];
              var pool = (byPoint[key] || []).filter(function (q) {
                return !used[q.id] && (!onlyFresh || !seen[q.id]);
              });
              if (!pool.length) continue;
              var kind = kindBag[kindCursor++ % kindBag.length] || 'choice';
              /* 题型只作软倾向：匹配不到就放宽，不因 kind 把候选池收窄到抽不到新题 */
              var byKind = pool.filter(function (q) { return (q.kind || 'choice') === kind; });
              var base = byKind.length ? byKind : pool;
              add(base[Math.floor(Math.random() * base.length)], key, it.key);
              placed++;
              cursor = (cursor + t + 1) % order.length;
              advanced = true;
              break;
            }
            if (!advanced) break;
          }
        }
        /* 兜底：本轮配额仍未凑满时跨要点补齐，仍保证单次会话内不重复 */
        if (placed < count) {
          var rest = [];
          keys.forEach(function (k) {
            (byPoint[k] || []).forEach(function (q) { if (!used[q.id]) rest.push({ key: k, q: q }); });
          });
          U.shuffle(rest);
          for (var r = 0; r < rest.length && placed < count; r++) {
            add(rest[r].q, rest[r].key, it.key);
            placed++;
          }
        }
      });

      /* 难度配比与题型分布在全局统一调剂，调剂后同步对照表 */
      rebalance(list, trace, diffTarget(list.length), 'mock', idx, seen);
      pointRows.forEach(function (row, i) {
        row.difficulty = trace[i] ? trace[i].difficulty : row.difficulty;
        row.mockId = list[i] ? list[i].id : row.mockId;
        row.kind = trace[i] ? trace[i].kind : row.kind;
      });
      return { list: list, trace: trace, pairs: pointRows };
    }

    /* 自选真题练习·上午题：同一套命题规则，只从真题池抽 */
    function real(opts) {
      var pool = ((RK.real && RK.real.questions) || []).filter(function (q) {
        if (q.paperType !== 'morning') return false;
        if (opts.modules && opts.modules.length && opts.modules.indexOf(q.module) < 0) return false;
        if (opts.years && opts.years.length && opts.years.indexOf(q.year) < 0) return false;
        if (opts.verified) {
          var v = q.verified || ((RK.real.paperMap[q.paper] || {}).verified || '');
          if (v !== opts.verified) return false;
        }
        return true;
      });
      var accept = opts.verified ? function (q) {
        var v = q.verified || ((RK.real.paperMap[q.paper] || {}).verified || '');
        return v === opts.verified;
      } : null;
      var r = select(pool, Number(opts.total) || 0, 'real', opts.seen, accept, opts.seed);
      r.matched = pool.length;
      r.seed = opts.seed === undefined ? null : Number(opts.seed);
      return r;
    }

    return {
      topicKey: topicKey,
      cognitiveOf: cognitiveOf,
      realStats: realStats,
      select: select,
      paired: paired,
      bySyllabus: bySyllabus,
      real: real,
      meta: metaFor
    };
  })();

  /* 练习成绩 items 可能来自真题（mixed 模式）；统计层统一解析，避免只认自编 qIndex */
  RK.statQuestion = function (it) {
    if (!it) return null;
    if (it.source === 'real') return (RK.real && RK.real.qIndex[it.id]) || null;
    return RK.qIndex[it.id] || null;
  };

  /* ------------------------------------------------------------------
   * 8. 提示与弹层
   * ------------------------------------------------------------------ */
  var toastTimer = null;
  RK.toast = function (msg) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2200);
  };

  RK.modal = function (opts) {
    var mask = document.createElement('div');
    mask.className = 'modal-mask';
    mask.innerHTML =
      '<div class="modal" role="dialog" aria-modal="true">' +
      '<h3>' + U.esc(opts.title || '') + '</h3>' +
      '<div class="modal-body">' + (opts.html || '') + '</div>' +
      '<div class="row mt-24" style="justify-content:flex-end">' +
      (opts.cancelText === null ? '' : '<button class="btn btn-ghost" data-act="cancel" type="button">' + U.esc(opts.cancelText || '取消') + '</button>') +
      (opts.okText ? '<button class="btn" data-act="ok" type="button">' + U.esc(opts.okText) + '</button>' : '') +
      '</div></div>';
    document.body.appendChild(mask);

    function close() {
      if (mask.parentNode) mask.parentNode.removeChild(mask);
    }
    mask.addEventListener('click', function (e) {
      var act = e.target.getAttribute && e.target.getAttribute('data-act');
      if (act === 'cancel') { close(); if (opts.onCancel) opts.onCancel(); }
      if (act === 'ok') {
        var keep = opts.onOk ? opts.onOk(mask) : false;
        if (keep !== false) close();
      }
      if (e.target === mask) { close(); if (opts.onCancel) opts.onCancel(); }
    });
    if (opts.onMount) opts.onMount(mask);
    return { el: mask, close: close };
  };

  /* ------------------------------------------------------------------
   * 9. 折线图（原生 canvas，无依赖）
   * series 为数值数组（单线）或数组的数组（多线对照，opts.colors 指定颜色）
   * ------------------------------------------------------------------ */
  RK.drawLine = function (canvas, series, opts) {
    if (!canvas) return;
    opts = opts || {};
    var c = chartCanvas(canvas, opts.height || 200);
    var ctx = c.ctx;
    var cssW = c.w;
    var cssH = c.h;

    var padL = 34, padR = 14, padT = 14, padB = 24;
    var w = cssW - padL - padR;
    var h = cssH - padT - padB;
    var maxY = opts.max || 75;
    var minY = 0;

    var styles = getComputedStyle(document.body);
    var cBorder = styles.getPropertyValue('--border').trim() || '#e3e8f2';
    var cText = styles.getPropertyValue('--text-3').trim() || '#8b95ab';

    ctx.strokeStyle = cBorder;
    ctx.lineWidth = 1;
    ctx.font = '10px -apple-system, "Segoe UI", sans-serif';
    ctx.fillStyle = cText;

    for (var i = 0; i <= 4; i++) {
      var y = padT + (h / 4) * i;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(padL + w, y);
      ctx.stroke();
      var v = Math.round(maxY - (maxY - minY) / 4 * i);
      ctx.fillText(String(v), 6, y + 3);
    }

    if (opts.passLine !== undefined) {
      var py = padT + h - (opts.passLine - minY) / (maxY - minY) * h;
      ctx.save();
      ctx.strokeStyle = '#d94f45';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(padL, py);
      ctx.lineTo(padL + w, py);
      ctx.stroke();
      ctx.restore();
    }

    series = series || [];
    if (!series.length) return;

    var multi = Array.isArray(series[0]);
    var lines = multi ? series : [series];
    var palette = opts.colors || ['#4c66f0', '#e0554b', '#0ea5a4', '#8b5cf6'];

    lines.forEach(function (line, li) {
      if (!line || !line.length) return;
      var color = palette[li % palette.length];
      var stepX = line.length > 1 ? w / (line.length - 1) : 0;
      var pts = line.map(function (v, idx) {
        var val = Number(v) || 0;
        return {
          x: padL + stepX * idx,
          y: padT + h - (Math.max(minY, Math.min(maxY, val)) - minY) / (maxY - minY) * h,
          v: v
        };
      });

      ctx.beginPath();
      pts.forEach(function (p, idx) {
        if (idx === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
      });
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.stroke();

      /* 单序列保留原面积填充；多序列不填充，避免叠色误读 */
      if (!multi) {
        ctx.lineTo(pts[pts.length - 1].x, padT + h);
        ctx.lineTo(pts[0].x, padT + h);
        ctx.closePath();
        ctx.fillStyle = 'rgba(76,102,240,.10)';
        ctx.fill();
      }

      ctx.fillStyle = color;
      pts.forEach(function (p) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
        ctx.fill();
      });
    });
  };

  /* 通用：按容器宽度和 DPR 准备画布；返回 ctx / cssW / cssH */
  function chartCanvas(canvas, height) {
    var dpr = window.devicePixelRatio || 1;
    var cssW = canvas.clientWidth || 640;
    var cssH = height || 200;
    canvas.width = cssW * dpr;
    canvas.height = cssH * dpr;
    canvas.style.height = cssH + 'px';
    var ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssW, cssH);
    return { ctx: ctx, w: cssW, h: cssH };
  }

  function chartColors() {
    var styles = getComputedStyle(document.body);
    return {
      border: styles.getPropertyValue('--border').trim() || '#e3e8f2',
      text: styles.getPropertyValue('--text-3').trim() || '#8b95ab',
      primary: styles.getPropertyValue('--primary').trim() || '#4c66f0'
    };
  }

  /**
   * 模块雷达图：items = [{ label, value(0~1), color }]，每圈网格 25%。
   * value 为 null / 0 表示该模块未练，落在圆心。
   */
  RK.drawRadar = function (canvas, items, opts) {
    if (!canvas) return;
    opts = opts || {};
    items = items || [];
    var n = items.length;
    if (n < 3) return;

    var cssW = canvas.clientWidth || 420;
    var height = opts.height || Math.max(280, Math.min(cssW, 380));
    var c = chartCanvas(canvas, height);
    var ctx = c.ctx;
    var col = chartColors();
    var cx = c.w / 2;
    var cy = c.h / 2 + 4;
    var r = Math.max(40, Math.min(c.w / 2, c.h / 2) - 46);
    var angle = function (i) { return -Math.PI / 2 + i * 2 * Math.PI / n; };
    var point = function (i, ratio) {
      var a = angle(i);
      return { x: cx + Math.cos(a) * r * ratio, y: cy + Math.sin(a) * r * ratio };
    };
    var ratioOf = function (it) { return Math.max(0, Math.min(1, Number(it.value) || 0)); };

    ctx.lineWidth = 1;
    ctx.strokeStyle = col.border;
    for (var ring = 1; ring <= 4; ring++) {
      ctx.beginPath();
      for (var i = 0; i < n; i++) {
        var p = point(i, ring / 4);
        if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
      }
      ctx.closePath();
      ctx.stroke();
    }
    for (var a = 0; a < n; a++) {
      var end = point(a, 1);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(end.x, end.y);
      ctx.stroke();
    }

    ctx.font = '10px -apple-system, "Segoe UI", "PingFang SC", sans-serif';
    items.forEach(function (it, idx) {
      var ang = angle(idx);
      var lp = { x: cx + Math.cos(ang) * (r + 14), y: cy + Math.sin(ang) * (r + 14) };
      var cos = Math.cos(ang), sin = Math.sin(ang);
      ctx.textAlign = cos > 0.25 ? 'left' : cos < -0.25 ? 'right' : 'center';
      ctx.textBaseline = sin > 0.5 ? 'top' : sin < -0.5 ? 'bottom' : 'middle';
      ctx.fillStyle = it.color || col.text;
      ctx.fillText(it.label, lp.x, lp.y);
    });

    ctx.beginPath();
    items.forEach(function (it, idx) {
      var p = point(idx, ratioOf(it));
      if (idx === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
    });
    ctx.closePath();
    ctx.fillStyle = 'rgba(76,102,240,.16)';
    ctx.strokeStyle = col.primary;
    ctx.lineWidth = 2;
    ctx.fill();
    ctx.stroke();

    items.forEach(function (it, idx) {
      var p = point(idx, ratioOf(it));
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2.6, 0, Math.PI * 2);
      ctx.fillStyle = it.color || col.primary;
      ctx.fill();
    });
  };

  /**
   * 周学习时长柱状图：items = [{ label, value, color? }]。
   * 柱宽按周数自适应（29 周也能一屏看完），标签按间隔抽稀避免重叠。
   */
  RK.drawBars = function (canvas, items, opts) {
    if (!canvas) return;
    opts = opts || {};
    items = items || [];
    var c = chartCanvas(canvas, opts.height || 200);
    var ctx = c.ctx;
    var col = chartColors();
    var padL = 30, padR = 10, padT = 12, padB = 24;
    var w = c.w - padL - padR;
    var h = c.h - padT - padB;
    var maxV = 0;
    items.forEach(function (it) { maxV = Math.max(maxV, Number(it.value) || 0); });
    var maxY = opts.max || Math.max(4, Math.ceil((maxV + 2) / 4) * 4);

    ctx.strokeStyle = col.border;
    ctx.lineWidth = 1;
    ctx.fillStyle = col.text;
    ctx.font = '10px -apple-system, "Segoe UI", sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (var g = 0; g <= 4; g++) {
      var y = padT + h / 4 * g;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(padL + w, y);
      ctx.stroke();
      ctx.fillText(String(Math.round(maxY - maxY / 4 * g)), padL - 6, y);
    }

    if (!items.length) return;
    var slot = w / items.length;
    var bw = Math.max(3, Math.min(opts.barWidth || 26, slot - 3));
    var labelStep = Math.max(1, Math.ceil(items.length / 8));
    items.forEach(function (it, idx) {
      var v = Math.max(0, Number(it.value) || 0);
      var bh = Math.min(1, v / maxY) * h;
      var x = padL + slot * idx + (slot - bw) / 2;
      var y = padT + h - bh;
      ctx.fillStyle = it.color || col.primary;
      ctx.fillRect(x, y, bw, bh);
      if (v > 0 && bw >= 8) {
        ctx.fillStyle = col.text;
        ctx.font = '9px -apple-system, "Segoe UI", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText(String(v), x + bw / 2, y - 1);
      }
      if (idx % labelStep === 0 || idx === items.length - 1) {
        ctx.fillStyle = col.text;
        ctx.font = '10px -apple-system, "Segoe UI", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText(it.label, padL + slot * idx + slot / 2, padT + h + 5);
      }
    });
  };

  /* ------------------------------------------------------------------
   * 10. 路由
   * ------------------------------------------------------------------ */
  RK.router = {
    routes: {},
    _unmount: null,
    add: function (name, view) { this.routes[name] = view; },
    parse: function () {
      var hash = window.location.hash.replace(/^#\/?/, '');
      if (!hash) return { name: 'dashboard', params: {} };
      var qi = hash.indexOf('?');
      var name = qi >= 0 ? hash.slice(0, qi) : hash;
      var params = {};
      if (qi >= 0) {
        hash.slice(qi + 1).split('&').forEach(function (pair) {
          if (!pair) return;
          var kv = pair.split('=');
          params[decodeURIComponent(kv[0])] = decodeURIComponent(kv[1] || '');
        });
      }
      return { name: name || 'dashboard', params: params };
    },
    go: function (path) {
      if (window.location.hash === '#' + path) this.render();
      else window.location.hash = path;
    },
    render: function () {
      var r = this.parse();
      var view = this.routes[r.name];
      if (!view) {
        console.warn('[路由] 未注册：' + r.name + '，已回退到总览');
        view = this.routes.dashboard;
      }
      if (this._unmount) {
        try { this._unmount(); } catch (e) { console.warn(e); }
        this._unmount = null;
      }
      var titleEl = document.getElementById('page-title');
      var subEl = document.getElementById('page-sub');
      var oldView = document.getElementById('view');
      if (!view || !oldView) return;

      /* 用全新元素替换旧视图容器，避免多次渲染时 mount 里的事件监听叠加 */
      var viewEl = oldView.cloneNode(false);
      oldView.parentNode.replaceChild(viewEl, oldView);

      titleEl.textContent = typeof view.title === 'function' ? view.title(r.params) : (view.title || '');
      subEl.textContent = typeof view.sub === 'function' ? view.sub(r.params) : (view.sub || '');
      viewEl.innerHTML = view.render(r.params);

      var route = view.navRoute || r.name;
      Array.prototype.forEach.call(document.querySelectorAll('.nav-item'), function (a) {
        a.classList.toggle('active', a.getAttribute('data-route') === route);
      });

      if (view.mount) {
        try {
          var cleanup = view.mount(viewEl, r.params);
          if (typeof cleanup === 'function') this._unmount = cleanup;
        } catch (e) {
          console.error('[视图挂载失败]', route, e);
        }
      }
      window.scrollTo(0, 0);
    }
  };

  /* ------------------------------------------------------------------
   * 11. 主题
   * ------------------------------------------------------------------ */
  RK.theme = {
    apply: function (t) {
      document.body.setAttribute('data-theme', t === 'dark' ? 'dark' : 'light');
      RK.store.set(KEYS.theme, t);
    },
    init: function () {
      var saved = RK.store.get(KEYS.theme, null);
      if (!saved) {
        var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        saved = prefersDark ? 'dark' : 'light';
      }
      this.apply(saved);
    },
    toggle: function () {
      var cur = document.body.getAttribute('data-theme');
      this.apply(cur === 'dark' ? 'light' : 'dark');
    }
  };

  /* ------------------------------------------------------------------
   * 12. 渲染片段
   * ------------------------------------------------------------------ */
  RK.ui = {
    bar: function (rate, cls) {
      var w = rate === null || rate === undefined ? 0 : Math.round(rate * 100);
      return '<div class="bar ' + (cls || U.rateClass(rate)) + '"><i style="width:' + w + '%"></i></div>';
    },
    badge: function (text, kind) {
      return '<span class="badge ' + (kind || '') + '">' + U.esc(text) + '</span>';
    },
    empty: function (text) {
      return '<div class="empty">' + U.esc(text) + '</div>';
    }
  };
})(window.RK);
