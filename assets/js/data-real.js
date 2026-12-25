/* ==========================================================================
 * data-real.js —— 历年真题题库：独立注册、独立作答记录
 * 与自编题库（RK.bank / RK.qIndex）完全隔离，不影响刷题练习、错题本与掌握度
 * ========================================================================== */
(function (RK) {
  'use strict';

  var R = {
    papers: [],
    paperMap: {},
    questions: [],
    qIndex: {},
    byModule: {},
    byPaper: {},
    explanations: {},
    explanationDup: [],
    /* 缺图待补题：注册时跳过，只进本台账，不进入任何可作答池；补图后去掉题级 figurePending 标记即可回归 */
    pendingFigures: []
  };
  RK.real = R;

  /* 结构化解析：按题目 id 注册 { answer, idea, derivation, points, pitfalls, source }，
     points = 关键知识点，pitfalls = 易错点；与题目数据分离，便于集中维护；
     缺失时由旧 explanation 兜底；重复 id 覆盖会被记录到 explanationDup 供 check-intake 拦截。 */
  R.registerExplanations = function (map) {
    Object.keys(map || {}).forEach(function (id) {
      if (R.explanations[id]) R.explanationDup.push(id);
      R.explanations[id] = map[id];
    });
  };

  /* 选项文本：图片选项（{img,text}）只取文字部分，避免解析里出现 [object Object] */
  function optText(q, i) {
    if (!q.options || q.options[i] === undefined) return '';
    var o = q.options[i];
    if (o && typeof o === 'object') return (RK.media ? RK.media.optionText(o) : String(o.text || ''));
    return String(o);
  }
  R.optText = optText;

  R.explanationFor = function (q) {
    if (!q) return null;
    var e = R.explanations[q.id];
    if (e && e.idea && e.derivation) {
      var answerText = e.answer || optText(q, q.answer) || '（见选项图）';
      return {
        answer: answerText,
        idea: e.idea,
        derivation: e.derivation,
        points: e.points || '',
        pitfalls: e.pitfalls || '',
        source: e.source || (e.selfComposed ? '自编解析' : '原卷解析整理'),
        selfComposed: !!e.selfComposed
      };
    }
    var legacy = String(q.explanation || '');
    var isUrl = /^https?:\/\//.test(legacy.trim());
    return {
      answer: optText(q, q.answer) || '（见选项图）',
      idea: isUrl ? '原卷/来源仅给出答案，未提供公开的解题思路。' : (legacy || '原卷未提供解析。'),
      derivation: isUrl ? '原解析为外部链接，请按题面与对应知识点自行推导。' : '原卷未提供可核对的推导过程。',
      points: '',
      pitfalls: '',
      source: '自编解析',
      selfComposed: true
    };
  };

  R.registerPaper = function (meta) {
    if (!meta || !meta.key || R.paperMap[meta.key]) return;
    var p = {};
    Object.keys(meta).forEach(function (k) { p[k] = meta[k]; });
    p.count = 0;
    p.paperType = p.paperType || 'morning';
    p.verified = p.verified || 'single-source';
    p.pending = !!p.pending;
    R.papers.push(p);
    R.paperMap[p.key] = p;
  };

  /**
   * 注册真题。字段：
   * id / paper / no / module / topic / stem / options / answer / explanation / group / blank / difficulty
   * 可选：year / paperType / kind / source / sourceUrl / answerSource / answerSourceUrl
   *       explanationSource / explanationUrl / verified / figurePending
   * difficulty：1 易 / 2 中 / 3 难，按题面实际认知负荷逐题标注（tools/annotate-difficulty.js），
   *             3:5:2 仅作分布软目标，不按配额机械调档
   * group > 1 表示同一题干的多空题，blank 为第几空（1 起）。
   * 未显式给出的来源/年份/卷型/核对状态从套卷 meta 继承，保持旧数据字段兼容。
   * figurePending=true 表示题干依赖原图但原图未公开、无法唯一作答：注册时只进 R.pendingFigures，
   * 不进 questions/qIndex/byModule/byPaper，也不计入 paper.count；补图后删该标记即回归题池。
   */
  /* 题干展示优化：把填空占位里的题号数字去掉，只保留横线。
     全角 （数字） 是中文卷的填空占位；半角 ______(数字) 是专业英语填空。
     半角 O(1) / range(11) 等正常记号不动。原题号仍在 q-head 的「原题 N」展示。 */
  function cleanStem(s) {
    return String(s || '')
      .replace(/（\s*\d+\s*）/g, '____')
      .replace(/_{2,}\(\s*\d+\s*\)/g, function (m) { return m.replace(/\(\s*\d+\s*\)/, ''); });
  }

  R.register = function (list) {
    (list || []).forEach(function (q) {
      if (!q || !q.id || R.qIndex[q.id]) return;
      if (q.figurePending) {
        if (!R.pendingFigures.some(function (p) { return p.id === q.id; })) R.pendingFigures.push(q);
        return;
      }
      /* 下午案例题的题干含「（1）功能点」等编号，不能当填空占位改写 */
      if (q.kind !== 'case') q.stem = cleanStem(q.stem);
      var p = R.paperMap[q.paper] || {};
      q.kind = q.kind || 'choice';
      q.answer = Number(q.answer);
      q.year = q.year || p.year || 0;
      q.paperType = q.paperType || p.paperType || 'morning';
      q.source = q.source || p.sourceLabel || '';
      q.sourceUrl = q.sourceUrl || p.source || '';
      q.answerSource = q.answerSource || p.answerSource || '';
      q.answerSourceUrl = q.answerSourceUrl || p.answerSourceUrl || '';
      q.explanationSource = q.explanationSource || p.explanationSource || '';
      q.explanationUrl = q.explanationUrl || p.explanationUrl || '';
      q.verified = q.verified || p.verified || 'single-source';
      R.questions.push(q);
      R.qIndex[q.id] = q;
      if (!R.byModule[q.module]) R.byModule[q.module] = [];
      R.byModule[q.module].push(q);
      if (!R.byPaper[q.paper]) R.byPaper[q.paper] = [];
      R.byPaper[q.paper].push(q);
      if (R.paperMap[q.paper]) R.paperMap[q.paper].count += 1;
    });
  };

  R.years = function () {
    var seen = {};
    R.papers.forEach(function (p) { if (p.year) seen[p.year] = true; });
    return Object.keys(seen).map(Number).sort(function (a, b) { return b - a; });
  };

  R.paperTypeLabel = function (type) {
    return type === 'afternoon' ? '下午卷' : '上午卷';
  };

  R.verifiedLabel = function (v) {
    if (v === 'crosschecked') return '已核对';
    if (v === 'recalled') return '回忆版';
    if (v === 'pending') return '待补';
    return '单源';
  };

  /**
   * 多维筛选：years / paperTypes / modules 为空数组表示不限；不传表示不限。
   * 返回题目数组，不改变题目顺序。
   */
  R.filterQuestions = function (opts) {
    opts = opts || {};
    var years = opts.years || [];
    var types = opts.paperTypes || [];
    var modules = opts.modules || [];
    return R.questions.filter(function (q) {
      if (years.length && years.indexOf(q.year) < 0) return false;
      if (types.length && types.indexOf(q.paperType) < 0) return false;
      if (modules.length && modules.indexOf(q.module) < 0) return false;
      return true;
    });
  };

  R.get = function (id) { return R.qIndex[id] || null; };
  R.moduleCount = function (key) { return (R.byModule[key] || []).length; };
  R.paperCount = function (key) { return (R.byPaper[key] || []).length; };

  R.modulePaperCount = function (moduleKey, paperKey) {
    return (R.byPaper[paperKey] || []).filter(function (q) {
      return q.module === moduleKey;
    }).length;
  };

  R.paperModuleCount = function (paperKey) {
    var seen = {};
    (R.byPaper[paperKey] || []).forEach(function (q) { seen[q.module] = true; });
    return Object.keys(seen).length;
  };

  R.coveredModules = function () {
    return RK.MODULES.filter(function (m) { return R.moduleCount(m.key) > 0; });
  };

  /* ------------------------------------------------------------------
   * 真题作答与错题：键前缀 rk_sd_ 仍由 RK.store 统一加，但用独立键名
   * ------------------------------------------------------------------ */
  var KEYS = { answers: 'real_answers', wrong: 'real_wrong' };

  /* 真题错题复习三态：待复习 / 复习中 / 已掌握。
     stage 为新增字段；旧记录只有 resolved 布尔，读取时按 resolved 推导，写操作时同步两者兼容旧视图。 */
  var STAGES = ['todo', 'doing', 'done'];
  var STAGE_LABELS = { todo: '待复习', doing: '复习中', done: '已掌握' };
  R.STAGES = STAGES;
  R.STAGE_LABELS = STAGE_LABELS;

  function stageOf(w) {
    if (!w) return 'todo';
    if (STAGES.indexOf(w.stage) >= 0) return w.stage;
    return w.resolved ? 'done' : 'todo';
  }
  R.stageOf = stageOf;

  /* 13 模块真题累计正确率：与自编 RK.mastery() 同粒度，但只读真题作答 */
  R.mastery = function () {
    var answers = RK.realRecord.answersAll();
    var out = {};
    RK.MODULES.forEach(function (m) { out[m.key] = { total: 0, correct: 0, rate: null }; });
    Object.keys(answers).forEach(function (id) {
      var q = R.qIndex[id];
      if (!q || !out[q.module]) return;
      var a = answers[id] || {};
      out[q.module].total += (a.right || 0) + (a.wrong || 0);
      out[q.module].correct += (a.right || 0);
    });
    Object.keys(out).forEach(function (k) {
      out[k].rate = out[k].total ? out[k].correct / out[k].total : null;
    });
    return out;
  };

  var SCORE_KEY = 'real_scores';

  /* 一次练习小结 → 一条成绩记录；分母只算已作答题，未答不进分母 */
  function buildScore(meta, s) {
    var byMod = {};
    var correct = 0;
    Object.keys(s.picked).forEach(function (i) {
      var q = s.list[Number(i)];
      if (!q) return;
      var ok = s.picked[i] === q.answer;
      if (ok) correct += 1;
      var m = byMod[q.module] || (byMod[q.module] = { key: q.module, total: 0, correct: 0, rate: 0 });
      m.total += 1;
      if (ok) m.correct += 1;
    });
    var byModule = Object.keys(byMod).map(function (k) {
      var m = byMod[k];
      m.rate = m.total ? m.correct / m.total : 0;
      return m;
    });
    var answered = Object.keys(s.picked).length;
    var rate = answered ? correct / answered : 0;
    var ts = Date.now();
    var list = RK.store.get(SCORE_KEY, []);
    var seq = list.filter(function (r) { return r.ts === ts; }).length + 1;
    return {
      id: 'RS-' + ts + '-' + seq,
      ts: ts,
      mode: meta.mode || 'custom',
      paperKey: meta.paperKey || null,
      filter: meta.filter || { years: [], paperTypes: [], modules: [], n: 0 },
      total: s.list.length,
      answered: answered,
      correct: correct,
      rate: rate,
      score: Math.round(rate * 75),
      usedSec: (s.startedAt && s.finishedAt) ? Math.max(0, Math.round((s.finishedAt - s.startedAt) / 1000)) : null,
      byModule: byModule
    };
  }

  RK.realRecord = {
    /* choice 为本次展示选项下标，order 为乱序映射；choiceText 直接存展示文本 */
    answer: RK.createAnswerRecorder(KEYS, {
      source: 'real',
      validate: function (q) { return !!q && !!q.id; },
      id: function (q) { return q.id; },
      choiceText: function (q, choice) {
        return (q.options && q.options[choice] !== undefined) ? q.options[choice] : null;
      },
      onWrong: function (w) { w.stage = 'todo'; },  /* 再次答错回到待复习，但保留已写的错因与结论 */
      onRight: function (w) { w.stage = 'done'; w.resolved = true; w.reviewTs = Date.now(); }
    }),
    /* 错因、结论与复习状态落库；真题错题专用，字段随 real_wrong 一起存，随 v2 备份的 realWrong 类别单独导出 */
    setNote: function (id, patch) {
      var wrong = RK.store.get(KEYS.wrong, {});
      var w = wrong[id];
      if (!w) return false;
      if (patch && typeof patch.cause === 'string') w.cause = patch.cause;
      if (patch && typeof patch.conclusion === 'string') w.conclusion = patch.conclusion;
      if (patch && STAGES.indexOf(patch.stage) >= 0) {
        w.stage = patch.stage;
        w.resolved = (patch.stage === 'done');
        w.reviewTs = Date.now();
        if (patch.stage === 'done') RK.brush.onMaster(w); else RK.brush.onUnmaster(w);
      }
      RK.store.set(KEYS.wrong, wrong);
      return true;
    },
    /* 错因统计：按复习状态、错因、模块计数；「未归因」显式计入，便于发现待整理条目。
     * 只统计题库中仍存在的真题，题库删改后的孤儿记录不计入，避免列表为空时统计仍有数 */
    stats: function () {
      var wrong = RK.realRecord.validWrongAll();
      var stages = { todo: 0, doing: 0, done: 0 };
      var causes = {};
      var modules = {};
      Object.keys(wrong).forEach(function (id) {
        var w = wrong[id];
        stages[stageOf(w)] += 1;
        var c = w.cause || '未归因';
        causes[c] = (causes[c] || 0) + 1;
        var q = R.qIndex[id];
        var m = q ? q.module : 'unknown';
        modules[m] = (modules[m] || 0) + 1;
      });
      return {
        total: Object.keys(wrong).length,
        stages: stages,
        causes: causes,
        modules: modules
      };
    },
    answersAll: function () { return RK.store.get(KEYS.answers, {}); },
    wrongAll: function () { return RK.store.get(KEYS.wrong, {}); },
    /* 题号已不在真题库的旧记录不计入列表、统计与回刷队列；原始记录保留，备份不受影响 */
    validWrongAll: function () {
      var wrong = RK.store.get(KEYS.wrong, {});
      var out = {};
      Object.keys(wrong).forEach(function (id) {
        if (R.qIndex[id]) out[id] = wrong[id];
      });
      return out;
    },
    /* 成绩记录：每次练习完成一条，与 rk_sd_exams 分开 */
    scoresAll: function () { return RK.store.get(SCORE_KEY, []); },
    finishScore: function (meta, s) {
      var row = buildScore(meta, s);
      RK.record.addRealScore(row);
      return row;
    },
    /* 历史回填已撤销：启动时移除此前生成的带 backfill 标记记录，不触碰真实练习成绩 */
    removeBackfilledScores: function () {
      var list = RK.store.get(SCORE_KEY, []);
      var kept = list.filter(function (r) { return !(r && r.backfill); });
      if (kept.length !== list.length) RK.store.set(SCORE_KEY, kept);
      return list.length - kept.length;
    },
    unresolvedIds: function () {
      var wrong = RK.realRecord.validWrongAll();
      return Object.keys(wrong).filter(function (id) { return stageOf(wrong[id]) !== 'done'; });
    },
    removeWrong: function (id) {
      var wrong = RK.store.get(KEYS.wrong, {});
      delete wrong[id];
      RK.store.set(KEYS.wrong, wrong);
    }
  };

  /* ------------------------------------------------------------------
   * 下午真题：考试式作答只记录文本、不判分；分数由用户后期按记录 ID 录入，
   * 与上午真题 real_scores、自编下午题 afternoon_scores 完全隔离。
   * ------------------------------------------------------------------ */
  var AR_KEYS = {
    answers: RK.KEYS.afternoonRealAnswers,
    scores: RK.KEYS.afternoonRealScores
  };

  RK.afternoonRealRecord = {
    answersAll: function () { return RK.store.get(AR_KEYS.answers, []); },
    scoresAll: function () { return RK.store.get(AR_KEYS.scores, []); },

    /* 一次下午卷作答提交 → 一条作答记录；只存逐空文本，无正确率、无折算分 */
    submit: function (list, answers, recordId) {
      var items = [];
      (list || []).forEach(function (q) {
        var a = (answers || {})[q.id] || {};
        var text = {};
        (q.blanks || []).forEach(function (b) {
          var v = String(a[b.id] === undefined ? '' : a[b.id]).trim();
          if (v) text[b.id] = v;
        });
        items.push({
          qid: q.id,
          no: q.no,
          topic: q.topic || '',
          paper: q.paper,
          title: String(q.stem || '').slice(0, 60),
          answers: text
        });
      });
      var all = RK.store.get(AR_KEYS.answers, []);
      var rec = null;
      if (recordId) {
        for (var i = 0; i < all.length; i += 1) {
          if (all[i].id === recordId) { rec = all[i]; break; }
        }
      }
      var first = list && list[0];
      var meta = first && R.paperMap[first.paper];
      if (!rec) {
        var ts = Date.now();
        var seq = all.filter(function (r) { return r.ts === ts; }).length + 1;
        rec = {
          id: 'AFR-' + ts + '-' + seq,
          ts: ts,
          paperKey: first ? first.paper : null,
          paperLabel: meta ? meta.label : ''
        };
        all.push(rec);
      }
      rec.items = items;
      rec.count = items.length;
      rec.answered = items.filter(function (it) { return Object.keys(it.answers).length > 0; }).length;
      rec.updatedTs = Date.now();
      RK.store.set(AR_KEYS.answers, all);
      return rec;
    },

    /* 分数录入：0~75，允许 0.5 分；同一记录重复录入覆盖，按 recordId 关联 */
    setScore: function (recordId, score) {
      var n = Number(score);
      if (!recordId || isNaN(n) || n < 0 || n > 75) return null;
      n = Math.round(n * 2) / 2;
      var all = RK.store.get(AR_KEYS.answers, []);
      var ok = all.some(function (r) { return r.id === recordId; });
      if (!ok) return null;
      var list = RK.store.get(AR_KEYS.scores, []);
      var row = null;
      for (var i = 0; i < list.length; i += 1) {
        if (list[i].recordId === recordId) { row = list[i]; break; }
      }
      if (!row) {
        row = { recordId: recordId, ts: Date.now() };
        list.push(row);
      }
      row.score = n;
      row.updatedTs = Date.now();
      RK.store.set(AR_KEYS.scores, list);
      return row;
    },

    scoreOf: function (recordId) {
      var list = RK.store.get(AR_KEYS.scores, []);
      for (var i = 0; i < list.length; i += 1) {
        if (list[i].recordId === recordId) return list[i];
      }
      return null;
    },

    /* 成绩分析取数：作答记录左连分数记录，未录分的记录仍可见但不进平均分 */
    rows: function () {
      var answers = RK.store.get(AR_KEYS.answers, []);
      return answers.slice().sort(function (a, b) { return b.ts - a.ts; }).map(function (r) {
        var sc = RK.afternoonRealRecord.scoreOf(r.id);
        return {
          id: r.id, ts: r.ts, paperKey: r.paperKey, paperLabel: r.paperLabel,
          count: r.count, answered: r.answered, items: r.items,
          score: sc ? sc.score : null, scoreTs: sc ? (sc.updatedTs || sc.ts) : null
        };
      });
    },

    stats: function () {
      var rows = RK.afternoonRealRecord.rows();
      var scored = rows.filter(function (r) { return r.score !== null; });
      var values = scored.map(function (r) { return r.score; });
      return {
        attempts: rows.length,
        scored: scored.length,
        avg: values.length ? Math.round(values.reduce(function (a, b) { return a + b; }, 0) / values.length * 10) / 10 : null,
        best: values.length ? Math.max.apply(null, values) : null,
        latest: scored.length ? scored[0] : null
      };
    }
  };
})(window.RK);
