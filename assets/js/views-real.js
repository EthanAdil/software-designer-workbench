/* ==========================================================================
 * views-real.js —— 历年真题题库：按模块 / 年份浏览，单题判题与练习小结
 * 交互与 views-practice.js 保持一致，但题库与作答记录完全独立
 * ========================================================================== */
(function (RK) {
  var U = RK.U;
  var LETTERS = U.letters;
  var EX = RK.exercise;
  var session = null;
  /* 题干填空占位：历史数据里的（数字）在注册时已转为横线；此处兼容旧的全/半角空括号 */
  var BLANK_RE = /_{2,}|（\s*\d*\s*）|\(\s*\)/g;

  function blankLabel(q) {
    if (!q || !(q.group > 1) || !(q.blank >= 1)) return '';
    return '第 ' + q.blank + ' / ' + q.group + ' 空';
  }

  /* 题干横线在当前空位恢复原卷题号，其它空位仍保留横线 */
  function renderStem(q) {
    var stem = String(q.stem || '');
    var num = q.no ? '（' + q.no + '）' : '';
    if (!blankLabel(q)) {
      if (!num) return U.esc(stem);
      var one = stem.match(/_{2,}|（\s*\d*\s*）|\(\s*\)/);
      if (!one) return U.esc(stem);
      var at = stem.indexOf(one[0]);
      return U.esc(stem.slice(0, at)) + '<span class="blank-mark is-current">' + num + '</span>' +
        U.esc(stem.slice(at + one[0].length));
    }
    var out = '';
    var last = 0;
    var n = 0;
    var m;
    BLANK_RE.lastIndex = 0;
    while ((m = BLANK_RE.exec(stem)) !== null) {
      n += 1;
      out += U.esc(stem.slice(last, m.index));
      if (n === q.blank) out += '<span class="blank-mark is-current">' + num + '</span>';
      else out += U.esc(m[0]);
      last = m.index + m[0].length;
    }
    return out + U.esc(stem.slice(last));
  }

  /* 选项区明确标注对应原题号；多空题再说明当前空位 */
  function optionsHint(q) {
    if (!q || !q.no) return '';
    var label = blankLabel(q);
    return '<div class="opts-hint">以下选项对应原题（' + q.no + '）' +
      (label ? '，即题干' + label + '；其余横线请在同一原题的其他题目中作答' : '') + '。</div>';
  }
  var SEL_KEY = 'real_sel';
  var COVER_KEY = 'real_cover'; /* 跨会话覆盖记录：{ [模块key]: [当前轮已抽过的真题id...] } */
  /* 0 = 全部匹配题；75 = 上午卷满卷题量，与真题总题量一致 */
  var SCALES = [0, 20, 30, 50, 75];
  /* 下午卷考试结构：五类各 1 题，题序按卷面试题一~五；Java 只取程序语言模块中的 Java 题 */
  var AF_SLOTS = [
    { key: 'se', label: '软件工程', module: 'software-engineering' },
    { key: 'db', label: '数据库', module: 'database' },
    { key: 'oo', label: '面向对象', module: 'oo-uml' },
    { key: 'ds', label: '数据结构', module: 'ds-algorithm' },
    { key: 'java', label: '程序语言Java', module: 'programming-language', javaOnly: true }
  ];

  function paperLabel(key) {
    return RK.real.paperMap[key] ? RK.real.paperMap[key].label : key;
  }

  function paperShort(key) {
    var p = RK.real.paperMap[key];
    return p ? (p.year + ' ' + p.half.replace('半年', '')) : key;
  }

  function splitParam(v) {
    return String(v || '').split(',').filter(function (x) { return !!x; });
  }

  function yearPaperCount(year) {
    return RK.real.papers.filter(function (p) { return p.year === year; })
      .reduce(function (n, p) { return n + p.count; }, 0);
  }

  function dataYears() {
    return RK.real.years().filter(function (y) { return yearPaperCount(y) > 0; });
  }

  function loadedModules() {
    return RK.MODULES.filter(function (m) { return RK.real.moduleCount(m.key) > 0; });
  }

  function sourceLink(label, url) {
    if (!label) return '未标注';
    var text = U.esc(label);
    return url ? '<a href="' + U.esc(url) + '" target="_blank" rel="noopener">' + text + '</a>' : text;
  }

  function verifiedBadge(v) {
    var cls = v === 'crosschecked' ? 'badge-ok' : 'badge-plain';
    return '<span class="badge ' + cls + '">' + U.esc(RK.real.verifiedLabel(v)) + '</span>';
  }

  function savedSelection() {
    var years = dataYears();
    var modules = loadedModules().map(function (m) { return m.key; });
    var sel = { years: years, types: ['morning'], modules: modules, n: 0, verifiedOnly: false };
    var saved = RK.store.get(SEL_KEY, null);
    if (saved) {
      sel.verifiedOnly = !!saved.v;
      if (Object.prototype.toString.call(saved.y) === '[object Array]') {
        sel.years = saved.y.map(Number).filter(function (y) { return dataYears().indexOf(y) >= 0; });
      }
      if (Object.prototype.toString.call(saved.m) === '[object Array]') {
        sel.modules = saved.m.filter(function (k) { return !!RK.MODULE_MAP[k]; });
      }
      if (SCALES.indexOf(Number(saved.n)) >= 0) sel.n = Number(saved.n);
      if (Object.prototype.toString.call(saved.t) === '[object Array]' && saved.t.length) {
        var valid = saved.t.filter(function (x) { return x === 'morning' || x === 'afternoon'; });
        if (valid.length) sel.types = valid;
      }
    }
    return sel;
  }

  function saveSelection(sel) {
    RK.store.set(SEL_KEY, { y: sel.years || [], t: sel.types || ['morning'], m: sel.modules || [], n: Number(sel.n) || 0, v: sel.verifiedOnly ? 1 : 0 });
  }

  function verifiedOf(q) {
    return q.verified || (RK.real.paperMap[q.paper] || {}).verified || '';
  }

  function filterVerified(list, only) {
    return only ? list.filter(function (q) { return verifiedOf(q) === 'crosschecked'; }) : list;
  }

  function checkedSelection(el) {
    var years = [];
    var modules = [];
    var yearsEl = el.querySelectorAll('.real-year input[data-year]');
    for (var i = 0; i < yearsEl.length; i++) {
      if (yearsEl[i].checked) years.push(Number(yearsEl[i].getAttribute('data-year')));
    }
    var modsEl = el.querySelectorAll('.real-mod input[data-mod]');
    for (var j = 0; j < modsEl.length; j++) {
      if (modsEl[j].checked) modules.push(modsEl[j].getAttribute('data-mod'));
    }
    var seg = el.querySelector('#real-scale .seg-btn.is-on');
    var typeEl = el.querySelector('#real-type .seg-btn.is-on');
    var vEl = el.querySelector('#real-verified input[data-verified]');
    var types = typeEl ? [typeEl.getAttribute('data-type')] : ['morning'];
    return { years: years, types: types, modules: modules,
      n: seg ? Number(seg.getAttribute('data-scale')) : 0, verifiedOnly: !!(vEl && vEl.checked) };
  }

  function customPool(params) {
    var years = splitParam(params.y).map(Number);
    var types = splitParam(params.t);
    var modules = splitParam(params.m);
    return filterVerified(RK.real.filterQuestions({
      years: years,
      paperTypes: types.length ? types : ['morning'],
      modules: modules
    }), params.v === '1');
  }

  function isAfternoon(types) {
    return types.length === 1 && types[0] === 'afternoon';
  }

  /* 下午题型由大纲固定，模块筛选不参与；范围只由年份决定 */
  function afternoonPlanByYears(years, verifiedOnly) {
    var pool = filterVerified(RK.real.filterQuestions({ years: years, paperTypes: ['afternoon'] }), verifiedOnly);
    var slots = AF_SLOTS.map(function (slot) {
      return {
        slot: slot,
        candidates: pool.filter(function (q) {
          return q.module === slot.module && (!slot.javaOnly || /Java/i.test(String(q.topic || '')));
        })
      };
    });
    var missing = slots.filter(function (s) { return !s.candidates.length; });
    return { slots: slots, missing: missing, ok: !missing.length };
  }

  function afternoonHint(plan) {
    var missing = plan.missing.map(function (s) { return s.slot.label + ' 0 题'; }).join('、');
    return '下午题按考试规则固定五类各 1 题；所选年份范围内 ' + missing +
      '，无法组卷。严格口径不跨类补齐、也不超出所选年份，请放宽年份后重试。';
  }

  function afternoonSummary(plan) {
    return plan.slots.map(function (s) {
      return s.slot.label + ' ' + s.candidates.length + '/1';
    }).join(' · ');
  }

  function buildAfternoonCustom(params) {
    var plan = afternoonPlanByYears(splitParam(params.y).map(Number), params.v === '1');
    if (!plan.ok) return { list: [], trace: [], traceKind: 'afternoon', error: afternoonHint(plan) };
    var used = {};
    var list = [];
    var trace = [];
    for (var i = 0; i < plan.slots.length; i++) {
      var slot = plan.slots[i];
      var bag = slot.candidates.filter(function (q) { return !used[q.id]; });
      if (!bag.length) {
        return { list: [], trace: [], traceKind: 'afternoon',
          error: '下午题同套内出现重复题目，无法按五类各 1 组卷；请重新选择范围。' };
      }
      var q = U.sample(bag, 1)[0];
      used[q.id] = true;
      list.push(q);
      trace.push({ slot: slot.slot.label, key: slot.slot.key, count: 1, qid: q.id });
    }
    return { list: list, trace: trace, traceKind: 'afternoon' };
  }

  /* 跨会话覆盖记录：按模块存当前轮已抽过的真题 id，抽满该模块题池自动清零开新一轮 */
  function coverRead() {
    var v = RK.store.get(COVER_KEY, null);
    return (v && Object.prototype.toString.call(v) === '[object Object]') ? v : {};
  }

  function coverWrite(v) { RK.store.set(COVER_KEY, v); }

  /* 覆盖范围统一按「当前年份 × 模块 × 来源筛选」定义；模块存储保持向后兼容 */
  function coverScopePool(keys, years, verifiedOnly) {
    return filterVerified(RK.real.filterQuestions({
      years: years, paperTypes: ['morning'], modules: keys
    }), verifiedOnly);
  }

  function coverSeen(keys, years, verifiedOnly) {
    var data = coverRead();
    var out = {};
    var scopeIds = null;
    if (years && years.length) {
      scopeIds = {};
      coverScopePool(keys, years, verifiedOnly).forEach(function (q) { scopeIds[q.id] = true; });
    }
    keys.forEach(function (k) {
      (data[k] || []).forEach(function (id) {
        if (!scopeIds || scopeIds[id]) out[id] = true;
      });
    });
    return out;
  }

  function coverMark(keys, questions, years, verifiedOnly) {
    var data = coverRead();
    var scopeByMod = {};
    coverScopePool(keys, years, verifiedOnly).forEach(function (q) {
      (scopeByMod[q.module] = scopeByMod[q.module] || {})[q.id] = true;
    });
    keys.forEach(function (k) {
      var pool = RK.real.byModule[k] || [];
      if (!pool.length) return;
      var ids = data[k] || [];
      var has = {};
      ids.forEach(function (id) { has[id] = true; });
      questions.forEach(function (q) {
        if (q.module === k && !has[q.id]) { ids.push(q.id); has[q.id] = true; }
      });
      var scoped = scopeByMod[k] || {};
      var scopedIds = Object.keys(scoped);
      /* 当前范围本轮抽满时只清该范围 id，保留其它年份范围已覆盖进度，避免层级错位 */
      var scopeDone = scopedIds.length > 0 && scopedIds.every(function (id) { return has[id]; });
      if (scopeDone) ids = ids.filter(function (id) { return !scoped[id]; });
      else if (ids.length >= pool.length) ids = [];
      data[k] = ids;
    });
    coverWrite(data);
  }

  function coverDoneInPool(keys, years, verifiedOnly) {
    var seen = coverSeen(keys, years, verifiedOnly);
    var done = 0;
    var total = 0;
    coverScopePool(keys, years, verifiedOnly).forEach(function (q) {
      total++;
      if (seen[q.id]) done++;
    });
    return { done: done, total: total };
  }

  function coverReset(keys, years, verifiedOnly) {
    var data = coverRead();
    var scopeIds = {};
    coverScopePool(keys, years, verifiedOnly).forEach(function (q) { scopeIds[q.id] = true; });
    var full = !years || !years.length;
    keys.forEach(function (k) {
      if (full && !verifiedOnly) delete data[k];
      else data[k] = (data[k] || []).filter(function (id) { return !scopeIds[id]; });
    });
    coverWrite(data);
  }

  function buildCustom(params) {
    var types = splitParam(params.t);
    var n = Number(params.n) || 0;
    /* 下午题按考试结构五类各 1 题；上午题走统一的命题规则抽题 */
    if (isAfternoon(types)) return buildAfternoonCustom(params);
    if (types.length === 1 && types[0] === 'morning') {
      var mods = splitParam(params.m);
      var years = splitParam(params.y).map(Number);
      var seed = params.seed ? Number(params.seed) : Math.floor(Math.random() * 1e9);
      /* 档位 0 = 全部匹配题；按与预览一致的口径补出实际题量，避免 n=0 时抽成空卷 */
      var matched = n > 0 ? n : RK.real.filterQuestions({
        years: years, paperTypes: ['morning'], modules: mods
      }).length;
      var onlyVerified = params.v === '1';
      var built = RK.paperEngine.real({
        years: years,
        modules: mods,
        total: matched,
        verified: onlyVerified ? 'crosschecked' : '',
        seen: coverSeen(mods, years, onlyVerified),
        seed: seed
      });
      coverMark(mods, built.list, years, onlyVerified);
      return built;
    }
    var pool = customPool(params);
    return n > 0 ? U.sample(pool, Math.min(n, pool.length)) : U.shuffle(pool);
  }

  function isSession(params) {
    return !!(params.q || params.p || params.m || params.w || params.b || params.s) && !params.browse;
  }

  function buildList(params) {
    if (params.q) {
      var one = RK.real.get(params.q);
      return one ? [one] : [];
    }
    if (params.b) {
      return RK.brush.dueIds(true).map(function (id) {
        return RK.real.get(id);
      }).filter(Boolean);
    }
    if (params.w) {
      return RK.realRecord.unresolvedIds().map(function (id) {
        return RK.real.get(id);
      }).filter(Boolean);
    }
    if (params.s) return buildCustom(params);
    var pool;
    if (params.p && RK.real.byPaper[params.p]) {
      pool = RK.real.byPaper[params.p].slice();
    } else if (params.m && RK.real.byModule[params.m]) {
      pool = RK.real.byModule[params.m].slice();
    } else {
      pool = RK.real.questions.slice();
    }
    if (params.p && params.m) {
      pool = pool.filter(function (q) { return q.module === params.m; });
    }
    /* 整卷保持原题号顺序；按模块 / 全库随机打乱，和现有刷题练习一致 */
    return params.p ? pool : U.shuffle(pool);
  }

  function titleOf(params) {
    if (params.b) return '已掌握真题回刷';
    if (params.w) return '真题错题重做';
    if (params.q) {
      var q = RK.real.get(params.q);
      return q ? paperLabel(q.paper) + ' · 第 ' + q.no + ' 题' : '真题单题';
    }
    if (params.s) {
      var years = splitParam(params.y);
      if (isAfternoon(splitParam(params.t))) {
        return '自选真题练习 · 下午题五类各 1 · ' + (years.length ? years.join('/') + ' 年' : '全部年份');
      }
      var mods = splitParam(params.m);
      var n = Number(params.n) || 0;
      return '自选真题练习 · ' + (years.length ? years.join('/') + ' 年' : '全部年份') +
        ' · ' + (mods.length ? mods.length + ' 个模块' : '全部模块') +
        (n > 0 ? ' · ' + n + ' 题档' : ' · 全部匹配题');
    }
    if (params.p && params.m) {
      return paperLabel(params.p) + ' · ' + RK.moduleName(params.m);
    }
    if (params.p) return paperLabel(params.p) + ' · 整套练习';
    if (params.m) return RK.moduleName(params.m) + ' · 历年真题';
    return '全部真题随机练';
  }

  function signature(params) {
    return [params.q || '', params.p || '', params.m || '', params.w || '', params.b || '',
      params.s || '', params.y || '', params.t || '', params.n || '', params.v || '', params.seed || ''].join('|');
  }

  /* 成绩记录的来源快照：整卷记套卷 key，其余记自选条件（单题/错题重做条件为空） */
  function scoreMetaOf(params) {
    if (params.p) return { mode: 'paper', paperKey: params.p, filter: null };
    var aft = isAfternoon(splitParam(params.t));
    return {
      mode: 'custom',
      paperKey: null,
      filter: {
        years: splitParam(params.y).map(Number),
        paperTypes: splitParam(params.t),
        modules: aft ? [] : splitParam(params.m),
        n: aft ? 5 : (Number(params.n) || 0),
        verifiedOnly: params.v === '1',
        seed: params.seed ? Number(params.seed) : null
      }
    };
  }

  function ensureSession(params) {
    var sig = signature(params);
    /* 每次进入真题练习都重新组队并重排选项，同一入口再次进入顺序也会变；
       会话内作答/翻页/收藏只重绘 qbox，不会走到这里，进行中的进度不受影响 */
    var built = buildList(params);
    var list = (built.list || built).map(RK.variant);
    session = EX.createSession(sig, list,
      params.b ? 'b' : (params.w ? 'w' : (params.q ? 'q' : (params.s ? 's' : (params.p && params.m ? 'pm' : (params.p ? 'p' : (params.m ? 'm' : 'all')))))),
      titleOf(params));
    session.scoreMeta = scoreMetaOf(params);
    session.trace = built.trace || [];
    session.traceKind = built.traceKind || '';
    session.seed = built.seed || (params.seed ? Number(params.seed) : null);
    session.replayUrl = params.s ? '#/real?s=1&y=' + (params.y || '') + '&t=' + (params.t || 'morning') +
      '&m=' + (params.m || '') + '&n=' + (params.n || '') + '&v=' + (params.v === '1' ? 1 : 0) +
      '&seed=' + (session.seed || '') : '';
    session.afternoonHint = built.error || '';
    /* 下午案例题的考试式作答：逐问文本 + 是否已提交；不写 picked，不参与自动判分 */
    session.caseAnswers = {};
    session.afRealRecordId = null;
    return session;
  }

  /* 真题错题重做会话的移出入口：仅 ?w=1 出现，记录已不在错题本时显示为已完成状态 */
  function removeWrongRow(qid) {
    var inBook = !!RK.realRecord.wrongAll()[qid];
    return '<div class="row-wrap mt-8" style="gap:8px">' +
      '<button type="button" class="btn btn-sm btn-ghost" data-remove-wrong="' + U.esc(qid) + '"' +
      (inBook ? '' : ' disabled') + '>' + (inBook ? '移出错题本' : '已移出错题本') + '</button>' +
      '<span class="dim" style="font-size:12px">非知识盲区做错的题可移出；移出后不再进入错题本列表与回刷统计</span></div>';
  }

  /* ---------------- 题目区 ---------------- */
  function renderBox() {
    var s = session;
    if (!s.list.length) {
      var tip = '当前没有可练的真题。';
      if (s.mode === 'b') tip = '暂无待回刷的已掌握真题；可到错题本手动标记或调整回刷规则。';
      else if (s.mode === 'w') tip = '暂无待复习的真题错题；先去练几道真题吧。';
      else if (s.mode === 's') tip = s.afternoonHint || '当前筛选组合没有题目，请回到真题首页放宽年份或模块。';
      else if (s.mode === 'q') tip = '这道真题不存在，可能链接有误。';
      return '<div class="empty">' + tip + '</div>';
    }
    if (s.done) return renderSummary();

    var q = s.list[s.idx];
    var picked = s.picked[s.idx];
    var isCase = q.paperType === 'afternoon' && q.kind === 'case';
    var caseSt = isCase ? (s.caseAnswers[s.idx] ||
      (s.caseAnswers[s.idx] = { answers: {}, revealed: false, recordId: null })) : null;
    var answered = picked !== undefined || (isCase && caseSt.revealed);
    var mod = RK.MODULE_MAP[q.module];
    var h = '';

    h += '<div class="q-head">';
    if (mod) h += '<span class="badge" style="background:' + mod.color + ';color:#fff">' + U.esc(mod.short) + '</span>';
    if (q.topic) h += '<span class="badge badge-plain">' + U.esc(q.topic) + '</span>';
    h += '<span class="badge badge-plain">' + U.esc(paperShort(q.paper)) + '</span>';
    if (q.difficulty) h += '<span class="badge badge-plain">难度 ' + q.difficulty + '/3</span>';
    h += verifiedBadge(q.verified);
    var blank = blankLabel(q);
    if (blank) h += '<span class="badge badge-plain">' + blank + '</span>';
    h += '<span class="spacer"></span><span class="q-index">原题 ' + q.no + '</span>';
    if (RK.favorites) h += RK.favorites.buttons(q.id);
    h += '</div>';

    h += '<div class="q-stem">' + (isCase ? U.esc(q.stem).replace(/\n/g, '<br />') : renderStem(q)) + '</div>';
    h += RK.media.renderBlocks(q);
    var fill = RK.answer.isFill(q);
    if (fill) {
      h += RK.answer.renderInputs(q, answered ? picked : null);
      if (!answered) h += '<div class="q-actions"><button type="button" class="btn" data-submit>提交本题</button></div>';
    } else if (!isCase) {
      h += optionsHint(q);
      h += '<div class="opts">';
      q.options.forEach(function (opt, i) {
        var cls = 'opt';
        if (answered) {
          if (i === q.answer) cls += ' is-correct';
          else if (i === picked) cls += ' is-wrong';
          else cls += ' is-dim';
        }
        h += '<div class="' + cls + '" data-opt="' + i + '">' +
          '<span class="opt-key">' + LETTERS[i] + '</span>' + RK.media.optionInner(opt) + '</div>';
      });
      h += '</div>';
    }

    if (isCase) {
      /* 考试式作答：提交前不显示参考答案，也不判分 */
      h += '<div class="case-exam">';
      (q.blanks || []).forEach(function (b, i) {
        var key = s.idx + '|' + b.id;
        h += '<div class="af-sub"><div class="af-sub-head"><span class="af-sub-q">' +
          U.esc(b.label || ('问题 ' + (i + 1))) + '</span>' +
          '<span class="badge badge-plain">每题 15 分</span></div>' +
          '<textarea class="af-ans" data-af-real-ans="' + U.esc(key) + '"' +
          (caseSt.revealed ? ' disabled' : '') +
          ' placeholder="按真题考试方式逐问作答">' + U.esc(caseSt.answers[b.id] || '') + '</textarea></div>';
      });
      h += '</div>';
      if (caseSt.revealed) {
        h += '<div class="case-answers">';
        (q.blanks || []).forEach(function (b, i) {
          h += '<div class="case-answer-row"><span class="case-answer-label">' + U.esc(b.label || ('问题 ' + (i + 1))) + '</span>' +
            '<span class="case-answer-text">' + U.esc(b.answerText || '') + '</span></div>';
        });
        h += '</div>';
        var caseEx = RK.real.explanationFor(q);
        h += '<div class="explain"><div class="ex-title">参考答案 · 不自动判分</div>' +
          '<div class="ex-sec"><span class="ex-label">参考答案</span><span class="ex-answer">' + U.esc(q.answerText || caseEx.answer || '') + '</span></div>' +
          '<div class="ex-sec"><span class="ex-label">解题思路</span><span>' + U.esc(caseEx.idea) + '</span></div>' +
          '<div class="ex-sec"><span class="ex-label">推导过程</span><span>' + U.esc(caseEx.derivation) + '</span></div>' +
          (caseEx.points ? '<div class="ex-sec"><span class="ex-label">关键知识点</span><span>' + U.esc(caseEx.points) + '</span></div>' : '') +
          (caseEx.pitfalls ? '<div class="ex-sec"><span class="ex-label">易错点</span><span>' + U.esc(caseEx.pitfalls) + '</span></div>' : '') +
          '<div class="ex-source">解析来源：' + U.esc(caseEx.source) +
          '<br />题面：' + sourceLink(q.source, q.sourceUrl) +
          ' · 答案：' + sourceLink(q.answerSource, q.answerSourceUrl) +
          ' · 原解析出处：' + U.esc(q.explanationSource || '未提供') + '</div></div>' +
          '<div class="dim" style="font-size:12px;margin-top:8px">作答已保存' +
          (caseSt.recordId ? '（记录 ' + U.esc(caseSt.recordId) + '）' : '') +
          '；分数请在「成绩分析 → 下午真题分析」按记录录入。</div>';
      }
    } else if (answered && fill) {
      h += RK.answer.renderFeedback(q, picked);
      if (q.explanation) h += '<div class="explain"><div class="ex-sec"><span class="ex-label">解析</span><span>' + U.esc(q.explanation) + '</span></div></div>';
    } else if (answered) {
      var ok = picked === q.answer;
      var ex = RK.real.explanationFor(q);
      h += '<div class="explain"><div class="ex-title ' + (ok ? 'ok' : 'bad') + '">' +
        (ok ? '回答正确' : '回答错误') + '</div>' +
        '<div class="ex-sec"><span class="ex-label">答案</span>' +
        '<span class="ex-answer">' + U.esc(ex.answer ? (ex.answer + '（' + LETTERS[q.answer] + '）') : LETTERS[q.answer]) + '</span></div>' +
        '<div class="ex-sec"><span class="ex-label">解题思路</span><span>' + U.esc(ex.idea) + '</span></div>' +
        '<div class="ex-sec"><span class="ex-label">推导过程</span><span>' + U.esc(ex.derivation) + '</span></div>' +
        (ex.points ? '<div class="ex-sec"><span class="ex-label">关键知识点</span><span>' + U.esc(ex.points) + '</span></div>' : '') +
        (ex.pitfalls ? '<div class="ex-sec"><span class="ex-label">易错点</span><span>' + U.esc(ex.pitfalls) + '</span></div>' : '') +
        '<div class="ex-source">解析来源：' + U.esc(ex.source) +
        (ex.selfComposed ? '（依据题面与对应知识点编写，供理解答案来源参考）' : '') +
        '<br />题面：' + sourceLink(q.source, q.sourceUrl) +
        ' · 答案：' + sourceLink(q.answerSource, q.answerSourceUrl) +
        ' · 原解析出处：' + U.esc(q.explanationSource || '未提供') +
        '</div></div>';
    }

    if (isCase) {
      h += '<div class="q-toolbar">' +
        '<button class="btn btn-ghost" data-act="prev"' + (s.idx === 0 ? ' disabled' : '') + '>上一题</button>' +
        (!caseSt.revealed ? '<button class="btn" data-act="af-real-submit">提交作答并查看参考答案</button>' :
          (s.idx === s.list.length - 1 ? '<button class="btn" data-act="finish">完成作答</button>' : '<button class="btn" data-act="next">下一题</button>')) +
        '<span class="spacer"></span><button class="btn btn-sm btn-ghost" data-act="reset">重新开始</button></div>';
    } else {
      h += EX.toolbar(s);
      if (s.mode === 'w') h += removeWrongRow(q.id);
    }

    return h;
  }

  function renderSummary() {
    var s = session;
    var h = EX.summaryHead(s);
    if (s.mode === 'b') {
      h += '<div class="dim mt-8" style="font-size:12.5px">本次为已掌握真题回刷：逐题结果写入独立回刷流水，不进入真题成绩、真题掌握度与复习建议。可在「错题本 → 已掌握题目回刷」或「成绩分析 → 错题回刷分析」查看。</div>';
    }

    /* 按模块拆本次正确率，便于查漏补缺 */
    var byMod = {};
    Object.keys(s.picked).forEach(function (i) {
      var q = s.list[Number(i)];
      if (!q) return;
      var m = byMod[q.module] || (byMod[q.module] = { total: 0, right: 0 });
      m.total += 1;
      if (RK.answer ? RK.answer.isRight(q, s.picked[i]) : (s.picked[i] === q.answer)) m.right += 1;
    });
    var modKeys = Object.keys(byMod);
    if (modKeys.length > 1) {
      h += '<div class="divider"></div><h3 style="font-size:14px;margin-bottom:8px">本次模块正确率</h3>';
      h += '<table class="table"><tbody>';
      modKeys.forEach(function (k) {
        var m = byMod[k];
        h += '<tr><td>' + U.esc(RK.moduleName(k)) + '</td>' +
          '<td class="mono">' + m.right + ' / ' + m.total + '</td>' +
          '<td class="mono">' + U.pct(m.right / m.total) + '</td></tr>';
      });
      h += '</tbody></table>';
    }

    if (s.trace && s.trace.length) {
      h += '<div class="divider"></div><div class="dim" style="font-size:12.5px;line-height:1.8">';
      if (s.traceKind === 'afternoon') {
        h += '本次抽题结构：' + s.trace.map(function (t) {
          return U.esc(t.slot) + ' ' + t.count;
        }).join(' · ') + '（五类各 1，同套不重复，按卷面题序作答）。';
      } else {
        var diff = { 1: 0, 2: 0, 3: 0 };
        var topics = {};
        s.trace.forEach(function (t) {
          if (diff[t.difficulty] !== undefined) diff[t.difficulty] += 1;
          if (t.topicKey) topics[t.topicKey] = true;
        });
        h += '本次抽题结构：考点 ' + Object.keys(topics).length + ' 个 · 难度 易 ' + diff[1] + ' / 中 ' + diff[2] + ' / 难 ' + diff[3] +
          '（目标 3:5:2，软目标）· 题型按上午真题分布。难度取真题标注字段；认知层次由同考点自编题 tags 代理。';
      }
      if (s.seed !== null && s.seed !== undefined) {
        h += '<br>随机种子 <span class="mono">' + s.seed + '</span>' +
          (s.replayUrl ? ' · <a href="' + U.esc(s.replayUrl) + '">按同种子复现本卷</a>' : '') +
          '（覆盖进度继续推进，故复现仅在同轮覆盖状态不变时保证同题）。';
      }
      h += '</div>';
    }

    h += EX.wrongList(s, '本次错题（已自动进入真题错题，不影响现有错题本）', function (q) {
      return '<div class="task"><span class="task-text">' + U.esc(q.stem.slice(0, 46)) + '… ' +
        '<span class="dim">（' + U.esc(paperShort(q.paper)) + ' 原题 ' + q.no + '）</span></span></div>';
    });
    h += '<div class="row mt-16">' +
      '<button class="btn" data-act="reset">再练一遍</button>' +
      '<a class="btn btn-ghost" href="#/real">返回真题首页</a>' +
      '<a class="btn btn-ghost" href="#/real?w=1">查看真题错题</a>' +
      '</div>';
    return h;
  }

  function renderCounters() {
    return EX.counters(session);
  }

  /* ---------------- 首页 ---------------- */
  function moduleCard(m) {
    var count = RK.real.moduleCount(m.key);
    var parts = [];
    RK.real.papers.forEach(function (p) {
      var n = RK.real.modulePaperCount(m.key, p.key);
      if (n) parts.push(paperShort(p.key) + ' ' + n);
    });
    var h = '<div class="card module-card" style="box-shadow:none;background:var(--surface-2)">';
    h += '<div class="mod-top"><span class="mod-name"><i class="dot" style="background:' + m.color + '"></i> ' + U.esc(m.name) + '</span>' +
      '<span class="mod-weight">' + m.weight + ' 题/卷</span></div>';
    var shown = parts.slice(0, 2).join(' · ');
    if (parts.length > 2) shown += ' 等 ' + parts.length + ' 套';
    h += '<div class="row" style="justify-content:space-between;font-size:12px;color:var(--text-3)">' +
      '<span>真题 ' + count + ' 题</span><span>' + (count ? U.esc(shown) : '已入库套卷无题位') + '</span></div>';
    if (count) {
      h += '<div class="row-wrap mt-8"><a class="btn btn-sm btn-soft" href="#/real?m=' + encodeURIComponent(m.key) + '">开始练习</a>' +
        '<a class="btn btn-sm btn-ghost" href="#/real?m=' + encodeURIComponent(m.key) + '&browse=1">浏览题目</a>' +
        '<a class="btn btn-sm btn-ghost" href="#/knowledge?m=' + encodeURIComponent(m.key) + '">看要点</a></div>';
    } else {
      h += '<div class="dim mt-8" style="font-size:12px;line-height:1.7">已入库上午卷没有出现该模块的题目，可先用自编题库练习。</div>' +
        '<div class="row-wrap mt-8"><a class="btn btn-sm btn-ghost" href="#/practice?m=' + encodeURIComponent(m.key) + '">做自编题</a>' +
        '<a class="btn btn-sm btn-ghost" href="#/knowledge?m=' + encodeURIComponent(m.key) + '">看要点</a></div>';
    }
    h += '</div>';
    return h;
  }

  function renderBuilder() {
    var sel = savedSelection();
    var h = '<div class="card real-builder"><div class="card-head"><h2>自选真题练习</h2>' +
      '<span class="hint">上午按年份 / 模块组合；下午按大纲固定五类各 1 题</span></div>';
    h += '<p class="dim" style="font-size:12.5px;line-height:1.75;margin-bottom:10px">' +
      '上午题：年份与模块至少各选 1 个，题量档只设上限，匹配题不足时按实际题量出题；按真题命题规则抽题（考点权重取真题出现频次，题型按上午真题分布，难度 3:5:2），优先抽当前轮未做过的题、累计覆盖所选范围全部真题，抽满一轮自动重开；点选立即判题并显示四段解析，答错进真题错题清单。<br>' +
      '下午题：题型由大纲固定为软件工程 / 数据库 / 面向对象 / 数据结构 / 程序语言 Java 各 1 题，仅按年份限定范围，模块与题量档不参与；范围内某类不足则不开练，不跨类补齐、不超出所选年份，同套不重复。' +
      '2025 / 2026 部分为单源回忆题（待核对），不能当完整套卷计时。</p>';

    h += '<div class="real-filter-row"><span class="real-filter-label">年份</span><div class="mod-pick real-year">';
    RK.real.years().forEach(function (y) {
      var n = yearPaperCount(y);
      var on = sel.years.indexOf(y) >= 0;
      h += '<label class="mod-pick-item' + (on ? ' is-on' : '') + (n ? '' : ' is-off') + '">' +
        '<input type="checkbox" data-year="' + y + '"' + (on ? ' checked' : '') + (n ? '' : ' disabled') + '>' +
        '<span>' + y + ' 年</span><span class="mod-pick-meta">' + (n ? n + ' 题' : '待补') + '</span></label>';
    });
    h += '</div></div>';

    h += '<div class="real-filter-row"><span class="real-filter-label">卷型</span>' +
      '<div class="seg" id="real-type">' +
      '<button type="button" class="seg-btn' + (sel.types.indexOf('morning') >= 0 ? ' is-on' : '') + '" data-type="morning">上午卷 · 选择题</button>' +
      '<button type="button" class="seg-btn' + (sel.types.indexOf('afternoon') >= 0 ? ' is-on' : '') + '" data-type="afternoon">下午卷 · 只读归档</button>' +
      '</div><span class="dim" style="font-size:12px">下午卷按固定五类各 1 题组卷，不自动判分</span></div>';

    h += '<div class="real-filter-row" id="real-mod-row"><span class="real-filter-label">模块</span><div class="mod-pick real-mod">';
    RK.MODULES.forEach(function (m) {
      var n = RK.real.moduleCount(m.key);
      var on = sel.modules.indexOf(m.key) >= 0;
      h += '<label class="mod-pick-item' + (on ? ' is-on' : '') + (n ? '' : ' is-off') + '">' +
        '<input type="checkbox" data-mod="' + m.key + '"' + (on ? ' checked' : '') + (n ? '' : ' disabled') + '>' +
        '<i class="dot" style="background:' + m.color + '"></i>' +
        '<span>' + U.esc(m.short) + '</span><span class="mod-pick-meta">' + n + ' 题</span></label>';
    });
    h += '</div></div>';

    h += '<div class="real-filter-row" id="real-verified" style="display:' + (sel.types.indexOf('afternoon') >= 0 ? 'none' : '') + '">' +
      '<span class="real-filter-label">来源</span><label class="mod-pick-item' + (sel.verifiedOnly ? ' is-on' : '') + '" style="display:inline-flex;align-items:center;gap:6px">' +
      '<input type="checkbox" data-verified="1"' + (sel.verifiedOnly ? ' checked' : '') + '>' +
      '<span>仅已核对（crosschecked）</span></label>' +
      '<span class="dim" style="font-size:12px">默认包含单源 / 回忆版「待核对」题；钩选后只练双源已核对题</span></div>';

    h += '<div class="row mt-8" style="gap:8px;flex-wrap:wrap">' +
      '<button type="button" class="btn btn-sm btn-ghost" data-act="year-all">全选年份</button>' +
      '<button type="button" class="btn btn-sm btn-ghost" data-act="year-none">清空年份</button>' +
      '<span id="real-mod-bulk" style="display:inline-flex;gap:8px;align-items:center;flex-wrap:wrap">' +
      '<span class="dim" style="font-size:12px">|</span>' +
      '<button type="button" class="btn btn-sm btn-ghost" data-act="mod-all">全选模块</button>' +
      '<button type="button" class="btn btn-sm btn-ghost" data-act="mod-none">清空模块</button>' +
      '</span></div>';

    h += '<div class="row mt-16" style="flex-wrap:wrap;gap:12px">' +
      '<span id="real-scale-wrap" style="display:inline-flex;gap:8px;align-items:center;flex-wrap:wrap">' +
      '<span class="dim" style="font-size:12.5px">题量档</span><div class="seg" id="real-scale">';
    SCALES.forEach(function (n) {
      h += '<button type="button" class="seg-btn' + (sel.n === n ? ' is-on' : '') + '" data-scale="' + n + '">' +
        (n > 0 ? n + ' 题' : '全部') + '</button>';
    });
    h += '</div></span><span class="spacer"></span><button type="button" class="btn" data-act="real-start">开始练习</button></div>';
    h += '<div class="mt-8" id="real-cover" style="font-size:12.5px;color:var(--text-2)"></div>';
    h += '<div class="mt-8 real-preview" id="real-preview"></div>';
    h += '</div>';
    return h;
  }

  function renderHome() {
    if (!RK.real.papers.length) {
      return '<div class="card"><div class="empty">真题数据未加载：请检查 index.html 是否已注册 assets/js/real/ 下的套卷脚本。</div></div>';
    }
    var total = RK.real.questions.length;
    var covered = RK.real.coveredModules().length;
    var unresolved = RK.realRecord.unresolvedIds();
    var loaded = RK.real.papers.filter(function (p) { return p.count > 0; });
    var pending = RK.real.papers.filter(function (p) { return !p.count; });
    var loadedLabels = loaded.map(function (p) { return p.label; }).join(' / ');

    var h = '';

    h += renderBuilder();

    h += '<div class="card mt-16"><div class="card-head"><h2>题号检索</h2>' +
      '<span class="hint">支持真题与自编题，输入完整或开头题号，如 OO-004 / ZR-2020-11-001</span></div>' +
      '<div class="q-fill-row"><input id="real-qid-search" type="text" autocomplete="off" ' +
      'placeholder="输入题号，回车检索" aria-label="题号检索">' +
      '<button type="button" class="btn" data-act="real-qid-search">检索</button></div>' +
      '<div id="real-qid-results" class="mt-8"></div></div>';

    h += '<div class="card mt-16"><div class="card-head"><h2>历年真题 · 上午卷</h2>' +
      '<span class="hint">' + loaded.length + ' 套已入库 / ' + pending.length + ' 套待补 · ' + total + ' 题</span></div>' +
      '<p class="dim" style="font-size:13px;line-height:1.8;margin-bottom:10px">' +
      '已入库 ' + U.esc(loadedLabels) + '；2025 / 2026 只收公开的少量考生回忆题（单源·待核对），不是完整套卷。' +
      '真题按原卷题号与答案整理，按现有 13 个知识模块归类。练习流程与「刷题练习」一致：点击选项立即判题并显示四段解析，' +
      '答错进入独立的真题错题清单。真题作答不进入自编题库的掌握度、错题本与成绩统计。' +
      '</p>' +
      '<div class="grid grid-3">' +
      '<div class="kpi"><span class="kpi-label">真题总量</span><span class="kpi-value">' + total + ' <small>题</small></span></div>' +
      '<div class="kpi"><span class="kpi-label">覆盖模块</span><span class="kpi-value">' + covered + ' <small>/ ' + RK.MODULES.length + '</small></span></div>' +
      '<div class="kpi"><span class="kpi-label">待复习真题错题</span><span class="kpi-value">' + unresolved.length + ' <small>题</small></span></div>' +
      '</div>' +
      '<div class="row-wrap mt-16">' +
      loaded.slice().sort(function (a, b) { return a.key < b.key ? 1 : -1; }).map(function (p, i) {
        return '<a class="btn' + (i === 0 ? '' : ' btn-ghost') + '" href="#/real?p=' + encodeURIComponent(p.key) + '">练 ' + U.esc(p.label) + ' 整套</a>';
      }).join('') +
      '<a class="btn btn-ghost" href="#/real?w=1"' + (unresolved.length ? '' : ' style="opacity:.5;pointer-events:none"') + '>重做真题错题</a>' +
      '<a class="btn btn-ghost" href="#/real?b=1"' + (RK.brush.dueIds(true).length ? '' : ' style="opacity:.5;pointer-events:none"') + '>回刷已掌握真题</a>' +
      '<a class="btn btn-ghost" href="#/stats">真题成绩分析</a>' +
      '</div></div>';

    h += '<div class="card mt-16"><div class="card-head"><h2>按模块浏览</h2>' +
      '<span class="hint">点「浏览题目」看该模块历年题位与题干，点「开始练习」直接刷</span></div>';
    h += '<div class="grid grid-3">';
    RK.MODULES.forEach(function (m) { h += moduleCard(m); });
    h += '</div></div>';

    h += '<div class="card mt-16"><div class="card-head"><h2>按年份浏览</h2>' +
      '<span class="hint">整卷练习保持原题号顺序，方便对照原卷</span></div>';
    h += '<div class="grid grid-2">';
    RK.real.papers.forEach(function (p) {
      var modules = RK.real.paperModuleCount(p.key);
      var isPending = !p.count;
      h += '<div class="card module-card" style="box-shadow:none;background:var(--surface-2)">' +
        '<div class="mod-top"><span class="mod-name">' + U.esc(p.label) + ' ' + U.esc(RK.real.paperTypeLabel(p.paperType)) + '</span>' +
        '<span class="mod-weight">' + (isPending ? '待补' : p.count + ' / ' + p.total + ' 题') + '</span></div>' +
        '<div class="row-wrap" style="gap:6px;margin-top:6px">' +
        '<span class="badge badge-plain">' + U.esc(RK.real.paperTypeLabel(p.paperType)) + '</span>' +
        verifiedBadge(p.verified) +
        (isPending ? '<span class="badge badge-plain">未入库</span>' : '<span class="badge badge-plain">' + modules + ' 个模块</span>') +
        '</div>' +
        '<div class="dim mt-8" style="font-size:12.5px;line-height:1.75">' +
        U.esc(isPending ? p.absent : (p.absent || ('覆盖 ' + modules + ' 个模块。'))) + '</div>' +
        (p.excluded ? '<div class="dim mt-8" style="font-size:12px;line-height:1.75">' + U.esc(p.excluded) + '</div>' : '') +
        '<div class="dim mt-8" style="font-size:12px;line-height:1.75">来源：' +
        sourceLink(p.sourceLabel || p.source, p.source) +
        (p.answerSource ? ' · 答案：' + sourceLink(p.answerSource, p.answerSourceUrl) : '') + '</div>' +
        (isPending ? '' : '<div class="row-wrap mt-8"><a class="btn btn-sm btn-soft" href="#/real?p=' + encodeURIComponent(p.key) + '">整套练习</a>' +
          '<a class="btn btn-sm btn-ghost" href="#/real?p=' + encodeURIComponent(p.key) + '&browse=1">浏览题目</a></div>') +
        '</div>';
    });
    h += '</div></div>';

    h += '<div class="card mt-16"><div class="card-head"><h2>真题错题</h2>' +
      '<span class="hint">独立存储 rk_sd_real_*，错因与复习标记统一在「错题本」置顶区管理</span></div>';
    if (unresolved.length) {
      h += '<p class="dim" style="font-size:13px">当前有 <strong>' + unresolved.length + '</strong> 道真题错题待复习（含复习中）。答对后自动标记为已掌握。</p>' +
        '<div class="row-wrap mt-8"><a class="btn" href="#/real?w=1">开始重做</a>' +
        '<a class="btn btn-ghost" href="#/review">到错题本整理错因</a></div>';
    } else {
      h += '<p class="dim" style="font-size:13px">暂无待复习的真题错题。做完一套卷后，错题会自动出现在「错题本」置顶区。</p>' +
        '<div class="row-wrap mt-8"><a class="btn btn-ghost" href="#/review">查看错题本</a></div>';
    }
    var brushDue = RK.brush.dueIds(true).length;
    h += '<p class="dim mt-8" style="font-size:12.5px">已掌握题目待回刷 <strong>' + brushDue + '</strong> 题（规则：' +
      U.esc(RK.brush.modeLabel(RK.brush.rule().mode)) + '）。答错自动退回未掌握。</p>' +
      '<div class="row-wrap"><a class="btn btn-sm btn-ghost" href="#/real?b=1"' +
      (brushDue ? '' : ' style="opacity:.5;pointer-events:none"') + '>开始回刷</a></div>';
    h += '</div>';

    h += '<div class="card mt-16"><div class="card-head"><h2>数据与来源说明</h2></div>' +
      '<p class="dim" style="font-size:12.5px;line-height:1.8">' +
      '已入库套卷：' + U.esc(loadedLabels) + '。2025 / 2026 按单源口径收录少量考生回忆题，出处逐题标注、核对状态为「单源」，来源说明中标「待核对」。' +
      '每题判题后会显示题面来源、答案来源与核对状态（已核对 / 单源 / 回忆版 / 待补）。' +
      '真题原文与解析的权利归原命题、出版或整理方，本库仅本地个人备考使用。' +
      '依赖原卷配图、表格、程序或 OCR 残缺的题目未录入，题号已写在各套卷卡片上。' +
      '多媒体与新技术在已入库套卷中没有对应题目，卡片显示为 0 题。' +
      '</p></div>';

    return h;
  }

  /* ---------------- 题号检索 ---------------- */
  function qidMatches(raw) {
    var key = String(raw || '').trim().toUpperCase();
    if (key.length < 2) return { key: key, short: true, exact: [], prefix: [] };
    var exact = [];
    var prefix = [];
    function scan(index, source) {
      if (!index) return;
      Object.keys(index).forEach(function (id) {
        var q = index[id];
        if (!q) return;
        var upper = String(id).toUpperCase();
        var hit = { id: id, q: q, source: source };
        if (upper === key) exact.push(hit);
        else if (upper.indexOf(key) === 0) prefix.push(hit);
      });
    }
    scan(RK.real.qIndex, '真题');
    scan(RK.qIndex, '自编');
    function cmp(a, b) { return a.id < b.id ? -1 : (a.id > b.id ? 1 : 0); }
    exact.sort(cmp); prefix.sort(cmp);
    return { key: key, short: false, exact: exact, prefix: prefix };
  }

  function renderQidResults(raw) {
    var r = qidMatches(raw);
    if (!r.key) return '<div class="dim" style="font-size:12.5px">输入题号后按回车或点「检索」。</div>';
    if (r.short) return '<div class="dim" style="font-size:12.5px">请至少输入 2 个字符。</div>';
    var hits = r.exact.concat(r.prefix);
    if (!hits.length) {
      return '<div class="empty">未找到「' + U.esc(String(raw).trim()) + '」。真题 ID 形如 ZR-2020-11-001，自编题 ID 形如 OO-004。</div>';
    }
    var shown = hits.slice(0, 20);
    var h = '<div class="dim" style="font-size:12.5px;margin-bottom:6px">' +
      '匹配 ' + hits.length + ' 题' + (hits.length > shown.length ? '（显示前 20 题）' : '') +
      (r.exact.length ? ' · 精确匹配优先' : ' · 前缀匹配') + '</div><div class="real-list">';
    shown.forEach(function (hit) {
      var q = hit.q;
      var mod = RK.MODULE_MAP[q.module];
      var href = hit.source === '真题' ? '#/real?q=' : '#/practice?q=';
      h += '<a class="real-item" href="' + href + encodeURIComponent(hit.id) + '">' +
        '<span class="mono" style="flex:0 0 108px;font-size:12px;color:var(--text-2)">' + U.esc(hit.id) + '</span>' +
        '<span class="real-main">' +
        '<span class="real-title">' + U.esc(q.topic || hit.source) +
        (q.module && RK.moduleName ? ' · ' + U.esc(RK.moduleName(q.module)) : '') + '</span>' +
        '<span class="real-stem">' + U.esc(String(q.stem || '').slice(0, 72)) + '</span>' +
        '</span>' +
        '<span class="badge badge-plain">' + hit.source + '</span>' +
        (mod ? '<span class="badge" style="background:' + mod.color + ';color:#fff">' + U.esc(mod.short) + '</span>' : '') +
        '</a>';
    });
    return h + '</div>';
  }

  /* ---------------- 浏览列表 ---------------- */
  function renderBrowse(params) {
    var list;
    var title;
    var sub;
    var startLink;
    if (params.q) {
      return renderHome();
    }
    if (params.p && params.m) {
      list = (RK.real.byPaper[params.p] || []).filter(function (q) { return q.module === params.m; });
      title = paperLabel(params.p) + ' · ' + RK.moduleName(params.m);
      sub = '这套卷中该模块的题位';
      startLink = '#/real?p=' + encodeURIComponent(params.p) + '&m=' + encodeURIComponent(params.m);
    } else if (params.p) {
      list = (RK.real.byPaper[params.p] || []).slice();
      title = paperLabel(params.p) + ' · 题目列表';
      sub = '按原题号排列，共 ' + list.length + ' 题';
      startLink = '#/real?p=' + encodeURIComponent(params.p);
    } else if (params.m) {
      list = (RK.real.byModule[params.m] || []).slice().sort(function (a, b) {
        return a.paper === b.paper ? a.no - b.no : (a.paper < b.paper ? -1 : 1);
      });
      title = RK.moduleName(params.m) + ' · 历年真题';
      sub = '已入库上午卷中该模块的题位，共 ' + list.length + ' 题';
      startLink = '#/real?m=' + encodeURIComponent(params.m);
    } else {
      return renderHome();
    }

    var h = '';
    h += '<div class="card"><div class="row" style="align-items:flex-start">' +
      '<div><h2 style="font-size:18px">' + U.esc(title) + '</h2>' +
      '<div class="dim mt-8" style="font-size:12.8px">' + U.esc(sub) + '</div></div>' +
      '<span class="spacer"></span>' +
      '<div class="row-wrap">' +
      (list.length ? '<a class="btn" href="' + startLink + '">开始练习</a>' : '') +
      '<a class="btn btn-ghost" href="#/real">返回真题首页</a></div></div></div>';

    h += '<div class="card mt-16">';
    if (!list.length) {
      var paper = params.p ? RK.real.paperMap[params.p] : null;
      if (paper && !paper.count) {
        h += '<div class="empty">' + U.esc(paper.label) + ' 暂未入库：' +
          U.esc(paper.absent || '公开来源未提供可核对题面。') + '</div>' +
          '<div class="dim mt-8" style="font-size:12.5px;line-height:1.8">来源：' +
          sourceLink(paper.sourceLabel || paper.source, paper.source) +
          (paper.sourceNote ? ' · ' + U.esc(paper.sourceNote) : '') + '</div>';
      } else {
        h += '<div class="empty">该分类下暂无真题。可回到真题首页换一个模块，或先做现有自编题库。</div>';
      }
      h += '</div>';
      return h;
    }
    h += '<div class="real-list">';
    list.forEach(function (q) {
      var mod = RK.MODULE_MAP[q.module];
      h += '<a class="real-item" href="#/real?q=' + encodeURIComponent(q.id) + '">' +
        '<span class="real-no">' + q.no + '</span>' +
        '<span class="real-main">' +
        '<span class="real-title">' + U.esc(q.topic || '真题') +
        (blankLabel(q) ? ' <span class="dim">（题干' + blankLabel(q) + '）</span>' : '') + '</span>' +
        '<span class="real-stem">' + U.esc(q.stem.slice(0, 88)) + (q.stem.length > 88 ? '…' : '') + '</span>' +
        '</span>' +
        '<span class="badge badge-plain">' + U.esc(paperShort(q.paper)) + '</span>' +
        (mod ? '<span class="badge" style="background:' + mod.color + ';color:#fff">' + U.esc(mod.short) + '</span>' : '') +
        '</a>';
    });
    h += '</div></div>';
    h += '<div class="card mt-16"><div class="dim" style="font-size:12.5px;line-height:1.8">' +
      '点任意一题可单独练习并立即看解析；「开始练习」按当前筛选范围组题。' +
      '整卷练习保持原题号顺序，按模块练习会随机打乱题序。' +
      '</div></div>';
    return h;
  }

  function previewReal(el) {
    var box = el.querySelector('#real-preview');
    if (!box) return;
    var sel = checkedSelection(el);
    var coverBox = el.querySelector('#real-cover');
    if (coverBox) {
      if (!sel.years.length || !sel.modules.length || isAfternoon(sel.types)) {
        coverBox.innerHTML = '';
      } else {
        var cov = coverDoneInPool(sel.modules, sel.years, sel.verifiedOnly);
        coverBox.innerHTML = '当前范围本轮已覆盖 <strong>' + cov.done + '</strong> / ' + cov.total + ' 题' +
          (cov.total && cov.done >= cov.total ? '（本轮已满，下次抽题自动开启新一轮）' : '') +
          ' <button type="button" class="btn btn-sm btn-ghost" data-act="real-cover-reset">重置覆盖进度</button>';
      }
    }
    var aft = isAfternoon(sel.types);
    var modRow = el.querySelector('#real-mod-row');
    var modBulk = el.querySelector('#real-mod-bulk');
    var scaleWrap = el.querySelector('#real-scale-wrap');
    var verifiedRow = el.querySelector('#real-verified');
    if (modRow) modRow.style.display = aft ? 'none' : '';
    if (modBulk) modBulk.style.display = aft ? 'none' : '';
    if (scaleWrap) scaleWrap.style.display = aft ? 'none' : '';
    if (verifiedRow) verifiedRow.style.display = aft ? 'none' : '';
    if (!sel.years.length) {
      box.innerHTML = '请至少选择 1 个年份。';
      return;
    }
    if (aft) {
      var plan = afternoonPlanByYears(sel.years, sel.verifiedOnly);
      var head = '下午题按考试规则固定抽 5 题：' + U.esc(afternoonSummary(plan)) +
        '（可用题数 / 应抽题数），仅按年份限定范围。';
      if (!plan.ok) {
        box.innerHTML = head + '<br><strong>无法组卷</strong>：' + U.esc(afternoonHint(plan));
        return;
      }
      box.innerHTML = head + '<br>题序按卷面：软件工程 → 数据库 → 面向对象 → 数据结构 → 程序语言 Java；同套不重复。' +
        '点「开始练习」即确认该结构，每次开始重新随机。';
      return;
    }
    if (!sel.modules.length) {
      box.innerHTML = '请至少选择 1 个模块。';
      return;
    }
    var pool = filterVerified(RK.real.filterQuestions({ years: sel.years, paperTypes: sel.types, modules: sel.modules }), sel.verifiedOnly);
    if (!pool.length) {
      box.innerHTML = sel.verifiedOnly ? '当前筛选范围内没有「已核对」真题，请放宽年份/模块或取消仅已核对。' : '当前组合没有匹配题目，请放宽年份或模块。';
      return;
    }
    var mods = {};
    pool.forEach(function (q) { mods[q.module] = (mods[q.module] || 0) + 1; });
    var parts = Object.keys(mods).map(function (k) {
      return RK.MODULE_MAP[k].short + ' ' + mods[k];
    });
    var take = sel.n > 0 ? Math.min(sel.n, pool.length) : pool.length;
    var head = '匹配 <strong>' + pool.length + '</strong> 题，本次抽 <strong>' + take + '</strong> 题：' +
      U.esc(parts.join(' · '));
    if (sel.types.length === 1 && sel.types[0] === 'morning') {
      var mp = RK.paperEngine.real({ years: sel.years, modules: sel.modules, total: take,
        verified: sel.verifiedOnly ? 'crosschecked' : '', seen: coverSeen(sel.modules, sel.years, sel.verifiedOnly) });
      var diff = { 1: 0, 2: 0, 3: 0 };
      var topics = {};
      mp.trace.forEach(function (t) {
        if (diff[t.difficulty] !== undefined) diff[t.difficulty] += 1;
        if (t.topicKey) topics[t.topicKey] = true;
      });
      box.innerHTML = head + '<br>上午题按真题命题规则抽取（结构预览，每次开始重新随机）：考点 ' +
        Object.keys(topics).length + ' 个 · 难度 易 ' + diff[1] + ' / 中 ' + diff[2] + ' / 难 ' + diff[3] +
        '（目标 3:5:2）· 题型按上午真题分布 · 优先抽本轮未做过的题。';
    }
  }

  function mountHome(el) {
    previewReal(el);

    var qidInput = el.querySelector('#real-qid-search');
    var qidBox = el.querySelector('#real-qid-results');
    if (qidInput && qidBox) {
      qidInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') { e.preventDefault(); qidBox.innerHTML = renderQidResults(qidInput.value); }
      });
    }
    el.addEventListener('click', function (e) {
      var qidBtn = e.target.closest ? e.target.closest('[data-act="real-qid-search"]') : null;
      if (qidBtn && qidInput && qidBox) {
        qidBox.innerHTML = renderQidResults(qidInput.value);
        return;
      }
    });

    el.addEventListener('change', function (e) {
      var input = e.target.closest ? e.target.closest('.real-year input[data-year],.real-mod input[data-mod],#real-verified input[data-verified]') : null;
      if (!input) return;
      if (input.parentNode && input.parentNode.classList) {
        input.parentNode.classList.toggle('is-on', input.checked);
      }
      saveSelection(checkedSelection(el));
      previewReal(el);
    });

    el.addEventListener('click', function (e) {
      var bulk = e.target.closest ? e.target.closest('[data-act="year-all"],[data-act="year-none"],[data-act="mod-all"],[data-act="mod-none"]') : null;
      if (bulk) {
        var act = bulk.getAttribute('data-act');
        var isYear = act.indexOf('year') === 0;
        var check = act.indexOf('-all') >= 0;
        var boxes = el.querySelectorAll(isYear ? '.real-year input[data-year]' : '.real-mod input[data-mod]');
        for (var i = 0; i < boxes.length; i++) {
          if (boxes[i].disabled) continue;
          boxes[i].checked = check;
          if (boxes[i].parentNode && boxes[i].parentNode.classList) {
            boxes[i].parentNode.classList.toggle('is-on', check);
          }
        }
        saveSelection(checkedSelection(el));
        previewReal(el);
        return;
      }

      var typeSeg = e.target.closest ? e.target.closest('#real-type .seg-btn') : null;
      if (typeSeg) {
        var typeBtns = el.querySelectorAll('#real-type .seg-btn');
        for (var t = 0; t < typeBtns.length; t++) typeBtns[t].classList.remove('is-on');
        typeSeg.classList.add('is-on');
        saveSelection(checkedSelection(el));
        previewReal(el);
        return;
      }

      var seg = e.target.closest ? e.target.closest('#real-scale .seg-btn') : null;
      if (seg) {
        var btns = el.querySelectorAll('#real-scale .seg-btn');
        for (var j = 0; j < btns.length; j++) btns[j].classList.remove('is-on');
        seg.classList.add('is-on');
        saveSelection(checkedSelection(el));
        previewReal(el);
        return;
      }

      var coverBtn = e.target.closest ? e.target.closest('[data-act="real-cover-reset"]') : null;
      if (coverBtn) {
        var cur = checkedSelection(el);
        coverReset(cur.modules, cur.years, cur.verifiedOnly);
        RK.toast('已重置当前范围的覆盖进度，将从未做过的题重新开始');
        previewReal(el);
        return;
      }

      var start = e.target.closest ? e.target.closest('[data-act="real-start"]') : null;
      if (!start) return;
      var sel = checkedSelection(el);
      if (!sel.years.length) { RK.toast('请至少选择 1 个年份'); return; }
      var aft = isAfternoon(sel.types);
      if (aft) {
        var afPlan = afternoonPlanByYears(sel.years);
        if (!afPlan.ok) { RK.toast('下午题无法组卷：' + afternoonHint(afPlan)); return; }
      } else if (!sel.modules.length) {
        RK.toast('请至少选择 1 个模块');
        return;
      }
      var pool = RK.real.filterQuestions({ years: sel.years, paperTypes: sel.types,
        modules: aft ? [] : sel.modules });
      if (!pool.length) { RK.toast('当前组合没有匹配题目'); return; }
      saveSelection(sel);
      RK.router.go('/real?s=1&y=' + sel.years.join(',') + '&t=' + sel.types.join(',') +
        '&m=' + (aft ? '' : sel.modules.join(',')) + '&n=' + (aft ? 0 : sel.n) +
        '&v=' + (sel.verifiedOnly ? 1 : 0) + '&seed=' + Math.floor(Math.random() * 1e9));
    });
  }

  /* ---------------- 路由 ---------------- */
  RK.router.add('real', {
    title: '真题题库',
    sub: '2018 上 — 2026 下（部分单源·待核对） · 上午按命题规则抽题 / 下午固定五类各 1 · 按年份 / 卷型 / 模块自选',
    render: function (params) {
      if (params.browse) return renderBrowse(params);
      if (!isSession(params)) return renderHome();
      var s = ensureSession(params);
      if (!s.list.length) {
        var tip = '当前没有可练的真题。';
        if (params.b) tip = '暂无待回刷的已掌握真题；可到错题本手动标记或调整回刷规则。';
        else if (params.w) tip = '暂无待复习的真题错题；先去练几道真题吧。';
        else if (params.s) tip = s.afternoonHint || '当前筛选组合没有题目，请回到真题首页放宽年份或模块。';
        else if (params.m) tip = RK.moduleName(params.m) + ' 在已入库上午卷中没有对应题目，可先用自编题库练习。';
        else if (params.q) tip = '这道真题不存在，可能链接有误。';
        var emptyBtns = '<a class="btn btn-ghost" href="#/real">返回真题首页</a>';
        if (params.m) {
          emptyBtns += '<a class="btn" href="#/practice?m=' + encodeURIComponent(params.m) + '">做自编题</a>';
        }
        return '<div class="card"><div class="empty">' + U.esc(tip) + '</div>' +
          '<div class="row mt-16">' + emptyBtns + '</div></div>';
      }
      return '<div class="card">' +
        '<div class="row" id="real-counters" style="margin-bottom:14px">' + renderCounters() + '</div>' +
        '<div id="real-qbox">' + renderBox() + '</div>' +
        '</div>';
    },

    mount: function (el, params) {
      if (params.browse) return;
      if (!isSession(params)) {
        mountHome(el);
        return;
      }
      if (!session) return;
      /* 下午案例题：考试式提交只落盘作答文本，不写 picked、不生成真题成绩 */
      el.addEventListener('click', function (e) {
        var btn = e.target.closest ? e.target.closest('[data-act="af-real-submit"]') : null;
        if (!btn || !session) return;
        var s = session;
        var cur = s.list[s.idx];
        if (!cur || cur.paperType !== 'afternoon' || cur.kind !== 'case') return;
        s.list.forEach(function (q, i) {
          if (q.paperType !== 'afternoon' || q.kind !== 'case') return;
          var st = s.caseAnswers[i] || (s.caseAnswers[i] = { answers: {}, revealed: false, recordId: null });
          (q.blanks || []).forEach(function (b) {
            var input = el.querySelector('[data-af-real-ans="' + i + '|' + b.id + '"]');
            st.answers[b.id] = input ? String(input.value || '') : '';
          });
        });
        var payload = {};
        s.list.forEach(function (q, i) {
          if (q.paperType === 'afternoon' && q.kind === 'case') payload[q.id] = s.caseAnswers[i].answers;
        });
        var rec = RK.afternoonRealRecord.submit(s.list, payload, s.afRealRecordId);
        s.afRealRecordId = rec.id;
        s.list.forEach(function (q, i) {
          if (q.paperType === 'afternoon' && q.kind === 'case') s.caseAnswers[i].recordId = rec.id;
        });
        s.caseAnswers[s.idx].revealed = true;
        var box = el.querySelector('#real-qbox');
        if (box) box.innerHTML = renderBox();
        RK.toast('作答已保存，不自动判分；分数请到成绩分析录入');
      });
      EX.mount(el, {
        getSession: function () { return session; },
        setSession: function (s) { session = s; },
        answer: function (q, ok, i, order) {
          RK.realRecord.answer(q, ok, i, order, !!(session && session.mode === 'b'));
        },
        onFinish: function (s) {
          /* 源头隔离：回刷会话只写 rk_sd_brush_logs 与真题错题状态，不写真题成绩记录 */
          if (s.mode === 'b') return;
          var hasCase = s.list.some(function (q) { return q.paperType === 'afternoon' && q.kind === 'case'; });
          if (hasCase) return;
          RK.realRecord.finishScore(s.scoreMeta, s);
        },
        renderBox: renderBox,
        renderCounters: renderCounters,
        qbox: '#real-qbox',
        counters: '#real-counters'
      });

      /* 真题错题重做：移出后从本次队列跳过，保持其余题作答进度 */
      el.addEventListener('click', function (e) {
        var btn = e.target.closest ? e.target.closest('[data-remove-wrong]') : null;
        if (!btn || btn.disabled || !session) return;
        RK.realRecord.removeWrong(btn.getAttribute('data-remove-wrong'));
        EX.drop(session, session.idx);
        RK.toast('已移出真题错题，本题不再出现在错题本与回刷统计');
        var box = el.querySelector('#real-qbox');
        if (box) box.innerHTML = renderBox();
        var row = el.querySelector('#real-counters');
        if (row) row.innerHTML = renderCounters();
      });
    }
  });
})(window.RK);
