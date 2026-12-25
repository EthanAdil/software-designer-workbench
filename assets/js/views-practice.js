/* ==========================================================================
 * views-practice.js —— 刷题练习：自选模块组合 / 随机 / 按模块 / 错题重做
 * ========================================================================== */
(function (RK) {
  var U = RK.U;
  var LETTERS = U.letters;
  var EX = RK.exercise;
  var session = null;

  /* 与真题练习同口径：题干横线处恢复原题号高亮，选项上方标注对应原题号 */
  var BLANK_RE = /_{2,}|（\s*\d*\s*）|\(\s*\)/g;
  function blankLabel(q) {
    if (!q || !(q.group > 1) || !(q.blank >= 1)) return '';
    return '第 ' + q.blank + ' / ' + q.group + ' 空';
  }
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
  function optionsHint(q) {
    if (!q || !q.no) return '';
    var label = blankLabel(q);
    return '<div class="opts-hint">以下选项对应原题（' + q.no + '）' +
      (label ? '，即题干' + label + '；其余横线请在同一原题的其他题目中作答' : '') + '。</div>';
  }

  var SCALES = [20, 30, 40, 75];   /* 自选模块练习的总题量档位 */
  var SEL_KEY = 'practice_sel';    /* 勾选模块与档位记忆，前缀 rk_sd_ 由 RK.store 统一加 */
  var COVER_KEY = 'practice_cover'; /* 跨会话覆盖记录：{ [模块key]: [当前轮已抽过的题id...] } */

  /**
   * 自选模块练习的题量分配：
   * - 本次题量 = round(档位 × 勾选模块权重和 / 75)，即一份「缩小版上午卷」；全选 13 模块时权重和正好 75，
   *   各模块题数等于该模块上午卷权重
   * - 最大余数法取整：先取 floor，余额给小数部分最大的模块，同余数按权重降序
   * - 档位够分（总题量 ≥ 勾选模块数）时保证每个模块至少 1 题，从「超出理想值最多」的模块挪
   * - 某模块题库不够时按权重从高到低把余量补给仍有余量的模块，保证总数不缩水
   * 返回 { total, items: [{ key, count }] }，各模块题数不会超出该模块题库。
   */
  function planCombined(mods, scale) {
    if (!mods || !mods.length) return { total: 0, items: [] };
    var wsum = 0;
    mods.forEach(function (m) { wsum += m.weight; });
    var total = Math.max(1, Math.round(scale * wsum / 75));

    var want = {};
    var ideal = {};
    var used = 0;
    var raw = mods.map(function (m) {
      var v = total * m.weight / wsum;
      want[m.key] = Math.floor(v);
      ideal[m.key] = v;
      used += want[m.key];
      return { key: m.key, weight: m.weight, v: v };
    });
    raw.slice().sort(function (a, b) {
      return (b.v - Math.floor(b.v)) - (a.v - Math.floor(a.v)) || b.weight - a.weight;
    }).forEach(function (r) {
      if (used < total) { want[r.key] += 1; used += 1; }
    });

    if (total >= mods.length) {
      mods.forEach(function (m) {
        if (want[m.key] > 0) return;
        var donor = null;
        mods.forEach(function (d) {
          if (d.key === m.key || want[d.key] <= 1) return;
          var surplus = want[d.key] - ideal[d.key];
          if (!donor || surplus > donor.surplus) donor = { key: d.key, surplus: surplus };
        });
        if (donor) { want[donor.key] -= 1; want[m.key] = 1; }
      });
    }

    var cap = {};
    var got = 0;
    mods.forEach(function (m) {
      cap[m.key] = Math.min(want[m.key], (RK.byModule[m.key] || []).length);
      got += cap[m.key];
    });

    var deficit = total - got;
    var order = mods.slice().sort(function (a, b) { return b.weight - a.weight; });
    while (deficit > 0) {
      var moved = false;
      for (var i = 0; i < order.length && deficit > 0; i++) {
        var key = order[i].key;
        if (cap[key] < (RK.byModule[key] || []).length) {
          cap[key] += 1; deficit -= 1; moved = true;
        }
      }
      if (!moved) break;
    }

    var items = [];
    var sum = 0;
    mods.forEach(function (m) {
      if (cap[m.key] > 0) { items.push({ key: m.key, count: cap[m.key] }); sum += cap[m.key]; }
    });
    return { total: sum, items: items };
  }

  /* 跨会话覆盖记录：按模块独立记录当前轮已抽过的题 id，抽满一轮后清空重新计 */
  function coverRead() {
    var v = RK.store.get(COVER_KEY, null);
    return (v && Object.prototype.toString.call(v) === '[object Object]') ? v : {};
  }

  function coverWrite(v) { RK.store.set(COVER_KEY, v); }

  function coverSeen(keys) {
    var data = coverRead();
    var out = {};
    keys.forEach(function (k) { (data[k] || []).forEach(function (id) { out[id] = true; }); });
    return out;
  }

  function coverStats(keys) {
    var data = coverRead();
    return keys.map(function (k) {
      var total = (RK.byModule[k] || []).length;
      return { key: k, total: total, done: Math.min((data[k] || []).length, total) };
    });
  }

  function coverLine(keys) {
    var parts = coverStats(keys).map(function (c) {
      return U.esc(RK.MODULE_MAP[c.key].short) + ' ' + c.done + '/' + c.total;
    });
    return '本轮覆盖：' + (parts.length ? parts.join(' · ') : '未勾选模块') +
      ' <button type="button" class="btn btn-sm btn-ghost" data-act="combo-reset">重置覆盖进度</button>';
  }

  function coverMark(keys, questions) {
    var data = coverRead();
    keys.forEach(function (k) {
      var pool = RK.byModule[k] || [];
      if (!pool.length) return;
      var ids = data[k] || [];
      var has = {};
      ids.forEach(function (id) { has[id] = true; });
      questions.forEach(function (q) {
        if (q.module === k && !has[q.id]) { ids.push(q.id); has[q.id] = true; }
      });
      data[k] = ids.length >= pool.length ? [] : ids;  /* 一轮抽满，下一轮从头开始 */
    });
    coverWrite(data);
  }

  function coverReset(keys) {
    var data = coverRead();
    keys.forEach(function (k) { delete data[k]; });
    coverWrite(data);
  }

  function combinedList(keys, scale) {
    var mods = [];
    keys.forEach(function (k) { if (RK.MODULE_MAP[k]) mods.push(RK.MODULE_MAP[k]); });
    return RK.paperEngine.bySyllabus({ items: planCombined(mods, scale).items, seen: coverSeen(keys) });
  }

  function savedSelection() {
    var saved = RK.store.get(SEL_KEY, null);
    var keys;
    var scale = 30;
    if (saved && Object.prototype.toString.call(saved.c) === '[object Array]') {
      /* 存过就照存：全不选也保留为空，刷新后不擅自回填全部模块 */
      keys = saved.c.filter(function (k) { return !!RK.MODULE_MAP[k]; });
    } else {
      keys = RK.MODULES.map(function (m) { return m.key; });
    }
    if (saved && SCALES.indexOf(Number(saved.n)) >= 0) scale = Number(saved.n);
    return { keys: keys, scale: scale };
  }

  function saveSelection(keys, scale) {
    RK.store.set(SEL_KEY, { c: keys || [], n: Number(scale) || 30 });
  }

  /* 完成练习落一条会话记录；逐题 id + 对错 + 来源，题型/模块/考点在统计时按来源索引派生 */
  function recordScore(s) {
    /* 源头隔离：回刷会话只写 rk_sd_brush_logs 与错题状态，不写练习成绩记录 */
    if (s.mode === 'b') return;
    var items = [];
    s.list.forEach(function (q, i) {
      if (s.picked[i] === undefined || !q || !q.id) return;
      items.push({
        id: q.id,
        ok: RK.answer ? RK.answer.isRight(q, s.picked[i]) : (s.picked[i] === q.answer),
        source: (s.trace && s.trace[i] ? s.trace[i].source : 'mock')
      });
    });
    var ts = s.finishedAt || Date.now();
    RK.record.addPracticeScore({
      id: 'PS-' + ts + '-' + Math.random().toString(36).slice(2, 7),
      ts: ts,
      mode: s.mode,
      title: s.title,
      total: s.list.length,
      answered: items.length,
      correct: items.filter(function (it) { return it.ok; }).length,
      usedSec: s.startedAt ? Math.max(0, Math.round((ts - s.startedAt) / 1000)) : null,
      items: items,
      pairs: s.pairs || []
    });
  }

  function buildList(params) {
    if (params.q) {
      var one = RK.getQuestion(params.q);
      return one ? [one] : [];
    }
    if (params.b) {
      return RK.brush.dueIds(false).map(function (id) {
        return RK.getQuestion(id);
      }).filter(Boolean);
    }
    if (params.w) {
      var wrong = RK.record.wrongAll();
      var ids = Object.keys(wrong).filter(function (id) { return !wrong[id].resolved; });
      return ids.map(function (id) { return RK.getQuestion(id); }).filter(Boolean);
    }
    if (params.m && RK.byModule[params.m]) {
      return U.shuffle(RK.byModule[params.m]);
    }
    if (params.c) {
      var keys = params.c.split(',');
      var built = combinedList(keys, Number(params.n) || 30);
      coverMark(keys, built.list || built);
      return built;
    }
    var n = Number(params.r) || 30;
    return U.sample(RK.bank.morning, n);
  }

  function signature(params) {
    return [params.q || '', params.m || '', params.r || '', params.w || '', params.b || '', params.c || '', params.n || ''].join('|');
  }

  function ensureSession(params) {
    var sig = signature(params);
    /* 每次进入练习页都重新组队并重排选项，同一入口再次进入顺序也会变；
       会话内作答/翻页/收藏只重绘 qbox，不会走到这里，进行中的进度不受影响 */
    var built = buildList(params);
    var list = (built.list || built).map(RK.variant);
    var mode = params.q ? 'q' : (params.b ? 'b' : (params.w ? 'w' : (params.m ? 'm' : (params.c ? 'c' : 'r'))));
    var title = '随机练习';
    if (mode === 'q') title = '单题练习 · ' + params.q;
    else if (mode === 'b') title = '已掌握题目回刷';
    else if (mode === 'w') title = '错题重做';
    else if (mode === 'm') title = RK.moduleName(params.m) + ' · 专项练习';
    else if (mode === 'c') {
      var keys = params.c.split(',').filter(function (k) { return !!RK.MODULE_MAP[k]; });
      title = '自选模块练习 · ' + keys.length + ' 个模块 · ' + (Number(params.n) || 30) + ' 题档';
    }
    session = EX.createSession(sig, list, mode, title);
    session.trace = built.trace || [];
    session.pairs = built.pairs || [];
    return session;
  }

  /* 真题用四段解析；模拟题沿用题库自带解析 */
  function explanationHtml(q, tr) {
    if (!(tr && tr.source === 'real') || !RK.real) return U.esc(q.explanation || '');
    var ex = RK.real.explanationFor(q);
    var h = '<div class="ex-sec"><span class="ex-label">解题思路</span><span>' + U.esc(ex.idea) + '</span></div>' +
      '<div class="ex-sec"><span class="ex-label">推导过程</span><span>' + U.esc(ex.derivation) + '</span></div>';
    if (ex.points) h += '<div class="ex-sec"><span class="ex-label">关键知识点</span><span>' + U.esc(ex.points) + '</span></div>';
    if (ex.pitfalls) h += '<div class="ex-sec"><span class="ex-label">易错点</span><span>' + U.esc(ex.pitfalls) + '</span></div>';
    return h + '<div class="ex-source">解析来源：' + U.esc(ex.source) + '</div>';
  }

  /* 错题重做会话的移出入口：仅 ?w=1 出现；记录已不在错题本时显示为已完成状态 */
  function removeWrongRow(qid) {
    var inBook = !!RK.record.wrongAll()[qid];
    return '<div class="row-wrap mt-8" style="gap:8px">' +
      '<button type="button" class="btn btn-sm btn-ghost" data-remove-wrong="' + U.esc(qid) + '"' +
      (inBook ? '' : ' disabled') + '>' + (inBook ? '移出错题本' : '已移出错题本') + '</button>' +
      '<span class="dim" style="font-size:12px">非知识盲区做错的题可移出；移出后不再进入错题本列表与回刷统计</span></div>';
  }

  /* ---------------- 题目区渲染 ---------------- */
  function renderBox() {
    var s = session;
    if (!s.list.length) {
      var tip = '';
      if (s.mode === 'q') tip = '该自编题号不存在，请返回题号检索核对。';
      else if (s.mode === 'b') tip = '暂无待回刷的自编题；可到错题本手动标记已掌握或调整回刷规则。';
      else if (s.mode === 'w') tip = '先去刷题积累错题，或错题已全部掌握。';
      else if (s.mode === 'c') tip = '勾选的模块题库为空，换一组模块试试。';
      return '<div class="empty">当前没有可练的题目。' + tip + '</div>';
    }
    if (s.done) return renderSummary();

    var q = s.list[s.idx];
    var picked = s.picked[s.idx];
    var answered = picked !== undefined;
    var mod = RK.MODULE_MAP[q.module];
    var tr = s.trace && s.trace[s.idx];
    var h = '';

    h += '<div class="q-head">';
    if (tr) {
      h += '<span class="badge ' + (tr.source === 'real' ? 'badge-ok' : 'badge-plain') + '">' +
        (tr.source === 'real' ? '真题' : '模拟题') + '</span>';
    }
    h += '<span class="badge" style="background:' + (mod ? mod.color : '#666') + ';color:#fff">' + U.esc(mod ? mod.short : q.module) + '</span>';
    if (q.topic) h += '<span class="badge badge-plain">' + U.esc(q.topic) + '</span>';
    var diff = (tr && tr.difficulty) || q.difficulty;
    if (diff) h += '<span class="badge badge-plain">难度 ' + diff + '/3' + (tr && tr.proxy ? '（代理）' : '') + '</span>';
    if (tr && tr.cognitive) h += '<span class="badge badge-plain">' + U.esc(tr.cognitive) + '</span>';
    h += '<span class="spacer"></span><span class="q-index">' + q.id + '</span>';
    if (RK.favorites) h += RK.favorites.buttons(q.id);
    h += '</div>';

    h += '<div class="q-stem">' + renderStem(q) + '</div>';
    h += RK.media.renderBlocks(q);
    var fill = RK.answer.isFill(q);
    if (fill) {
      h += RK.answer.renderInputs(q, answered ? picked : null);
      if (!answered) h += '<div class="q-actions"><button type="button" class="btn" data-submit>提交本题</button></div>';
    } else {
      if (tr && tr.source === 'real') h += optionsHint(q);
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

    if (answered && fill) {
      h += RK.answer.renderFeedback(q, picked);
      h += '<div class="explain">' + explanationHtml(q, tr) + '</div>';
    } else if (answered) {
      var ok = picked === q.answer;
      h += '<div class="explain"><div class="ex-title ' + (ok ? 'ok' : 'bad') + '">' +
        (ok ? '回答正确' : '回答错误，正确答案 ' + LETTERS[q.answer]) + '</div>' + explanationHtml(q, tr) + '</div>';
    }

    h += EX.toolbar(s);
    if (s.mode === 'w') h += removeWrongRow(q.id);

    return h;
  }

  function renderSummary() {
    var s = session;
    var h = EX.summaryHead(s);
    if (s.mode === 'b') {
      h += '<div class="dim mt-8" style="font-size:12.5px">本次为已掌握题目回刷：逐题结果写入独立回刷流水，不进入练习成绩、模块掌握度与复习建议。可在「错题本 → 已掌握题目回刷」或「成绩分析 → 错题回刷分析」查看。</div>';
    }
    h += EX.wrongList(s, '本次错题（已自动进入错题本）', function (q) {
      return '<div class="task"><span class="task-text">' + U.esc(q.stem.slice(0, 46)) + '… <span class="dim">（' + q.id + '）</span></span></div>';
    });

    if (s.trace && s.trace.length) {
      var byDiff = { 1: 0, 2: 0, 3: 0 };
      var topics = {};
      s.trace.forEach(function (t) {
        if (byDiff[t.difficulty] !== undefined) byDiff[t.difficulty] += 1;
        if (t.topicKey) topics[t.topicKey] = true;
      });
      h += '<div class="divider"></div><div class="dim" style="font-size:12.5px;line-height:1.8">' +
        '本次抽题结构：模拟题 <strong>' + s.trace.length + '</strong> 题 · ' +
        '大纲考点 ' + Object.keys(topics).length + ' 个 · 难度 易 ' + byDiff[1] + ' / 中 ' + byDiff[2] + ' / 难 ' + byDiff[3] +
        '（目标 3:5:2）· 考点权重取真题出现频次。</div>';
    }

    if (s.pairs && s.pairs.length) {
      h += '<div class="divider"></div><h3 style="font-size:14px;margin-bottom:8px">大纲考点对照（真题权重 → 模拟题）</h3>';
      h += '<table class="table"><thead><tr><th>大纲要点</th><th>真题权重</th><th>模拟题</th><th>难度</th><th>题型</th></tr></thead><tbody>';
      s.pairs.forEach(function (p) {
        h += '<tr><td>' + U.esc(p.topic) + '</td>' +
          '<td class="mono">' + (p.realCount || 0) + ' 题</td>' +
          '<td>' + (p.mockId ? U.esc(p.mockId) : '<span class="dim">同要点无题</span>') + '</td>' +
          '<td class="mono">' + p.difficulty + '</td>' +
          '<td>' + U.esc(p.kind || 'choice') + '</td></tr>';
      });
      h += '</tbody></table>';
      h += '<div class="dim mt-8" style="font-size:12px">真题只用于要点权重与对照，不进入本次练习；每题按大纲要点从自编题库抽取。</div>';
    }

    h += '<div class="row mt-16">' +
      '<button class="btn" data-act="reset">再练一遍</button>' +
      '<a class="btn btn-ghost" href="#/practice">返回练习首页</a>' +
      '<a class="btn btn-ghost" href="#/review">查看错题本</a>' +
      '</div>';
    return h;
  }

  function renderCounters() {
    return EX.counters(session);
  }

  /* ---------------- 自选模块练习（首页勾选器） ---------------- */
  function renderComboCard() {
    var sel = savedSelection();
    var h = '<div class="card mt-16"><div class="card-head"><h2>自选模块练习</h2>' +
      '<span class="hint">按大纲 57 要点抽模拟题 · 真题只作权重与对照</span></div>';
    h += '<p class="dim" style="font-size:12.5px;margin-bottom:10px;line-height:1.75">' +
      '模块范围 = 勾选模块；题量 = 档位 × 模块权重合计 ÷ 75（缩小版上午卷）。' +
      '优先抽本轮未做过的题，逐次累计覆盖所选模块全部题目，抽满一轮后自动开启新一轮；' +
      '要点按真题权重排序轮询，题型与难度只作软倾向（易:中:难 ≈ 3:5:2），认知层次由 tags 代理；' +
      '真题不进入练习列表，小结列出要点权重与对应模拟题。</p>';
    h += '<div class="mod-pick">';
    RK.MODULES.forEach(function (m) {
      var on = sel.keys.indexOf(m.key) >= 0;
      var pool = (RK.byModule[m.key] || []).length;
      h += '<label class="mod-pick-item' + (on ? ' is-on' : '') + '">' +
        '<input type="checkbox" data-mod="' + m.key + '"' + (on ? ' checked' : '') + '>' +
        '<i class="dot" style="background:' + m.color + '"></i>' +
        '<span>' + U.esc(m.short) + '</span>' +
        '<span class="mod-pick-meta">' + m.weight + '/卷 · 题库 ' + pool + '</span>' +
        '</label>';
    });
    h += '</div>';
    h += '<div class="row mt-8" style="gap:8px">' +
      '<span class="dim" style="font-size:12.5px">选择模块</span>' +
      '<span class="spacer"></span>' +
      '<button type="button" class="btn btn-sm btn-ghost" data-act="combo-all">全选</button>' +
      '<button type="button" class="btn btn-sm btn-ghost" data-act="combo-none">全不选</button>' +
      '</div>';
    h += '<div class="row mt-16" style="flex-wrap:wrap;gap:12px">' +
      '<span class="dim" style="font-size:12.5px">题量档</span><div class="seg" id="combo-scale">';
    SCALES.forEach(function (n) {
      h += '<button type="button" class="seg-btn' + (sel.scale === n ? ' is-on' : '') + '" data-scale="' + n + '">' + n + ' 题</button>';
    });
    h += '</div><span class="spacer"></span>' +
      '<button type="button" class="btn" data-act="combo-start">开始练习</button></div>';
    h += '<div class="mt-8" id="combo-cover" style="font-size:12.5px;color:var(--text-2)">' + coverLine(sel.keys) + '</div>';
    h += '<div class="mt-8" id="combo-preview" style="font-size:12.5px;color:var(--text-2);line-height:1.75"></div>';
    h += '</div>';
    return h;
  }

  function pickedKeys(el) {
    var out = [];
    var inputs = el.querySelectorAll('.mod-pick input[data-mod]');
    for (var i = 0; i < inputs.length; i++) {
      if (inputs[i].checked) out.push(inputs[i].getAttribute('data-mod'));
    }
    return out;
  }

  function pickedScale(el) {
    var on = el.querySelector('#combo-scale .seg-btn.is-on');
    return on ? Number(on.getAttribute('data-scale')) : 30;
  }

  function previewCombined(el) {
    var coverBox = el.querySelector('#combo-cover');
    if (coverBox) coverBox.innerHTML = coverLine(pickedKeys(el));
    var box = el.querySelector('#combo-preview');
    if (!box) return;
    var keys = pickedKeys(el);
    if (!keys.length) {
      box.innerHTML = '未勾选模块：至少勾选 1 个模块才能开始。';
      return;
    }
    var mods = [];
    keys.forEach(function (k) { if (RK.MODULE_MAP[k]) mods.push(RK.MODULE_MAP[k]); });
    var plan = planCombined(mods, pickedScale(el));
    var parts = plan.items.map(function (it) {
      return U.esc(RK.MODULE_MAP[it.key].short) + ' ' + it.count;
    });
    box.innerHTML = '本次将抽 <strong>' + plan.total + '</strong> 题：' + parts.join(' · ') +
      '<br>优先抽本轮未做过的题，要点按真题权重排序轮询；题型与难度只作软倾向' +
      '（易:中:难 ≈ 3:5:2），认知层次由 tags 代理；真题不在本次练习中出题。题库不足时按实际题量出题。';
  }

  function mountHome(el) {
    previewCombined(el);

    el.addEventListener('change', function (e) {
      var input = e.target.closest ? e.target.closest('.mod-pick input[data-mod]') : null;
      if (!input) return;
      if (input.parentNode && input.parentNode.classList) {
        input.parentNode.classList.toggle('is-on', input.checked);
      }
      saveSelection(pickedKeys(el), pickedScale(el));
      previewCombined(el);
    });

    el.addEventListener('click', function (e) {
      var reset = e.target.closest ? e.target.closest('[data-act="combo-reset"]') : null;
      if (reset) {
        coverReset(pickedKeys(el));
        RK.toast('已重置所选模块的覆盖进度，将从未抽过的题重新开始');
        previewCombined(el);
        return;
      }

      var bulk = e.target.closest ? e.target.closest('[data-act="combo-all"],[data-act="combo-none"]') : null;
      if (bulk) {
        var check = bulk.getAttribute('data-act') === 'combo-all';
        var boxes = el.querySelectorAll('.mod-pick input[data-mod]');
        for (var j = 0; j < boxes.length; j++) {
          boxes[j].checked = check;
          if (boxes[j].parentNode && boxes[j].parentNode.classList) {
            boxes[j].parentNode.classList.toggle('is-on', check);
          }
        }
        saveSelection(pickedKeys(el), pickedScale(el));
        previewCombined(el);
        return;
      }

      var seg = e.target.closest ? e.target.closest('#combo-scale .seg-btn') : null;
      if (seg) {
        var btns = el.querySelectorAll('#combo-scale .seg-btn');
        for (var i = 0; i < btns.length; i++) btns[i].classList.remove('is-on');
        seg.classList.add('is-on');
        saveSelection(pickedKeys(el), pickedScale(el));
        previewCombined(el);
        return;
      }

      var start = e.target.closest ? e.target.closest('[data-act="combo-start"]') : null;
      if (start) {
        var keys = pickedKeys(el);
        if (!keys.length) { RK.toast('请至少勾选 1 个模块'); return; }
        var scale = pickedScale(el);
        saveSelection(keys, scale);
        RK.router.go('/practice?c=' + keys.join(',') + '&n=' + scale);
        return;
      }

      var fillBtn = e.target.closest ? e.target.closest('[data-fill-export]') : null;
      if (fillBtn) {
        var F = RK.afternoonFill;
        if (!F) return;
        var rows = F.exportRows();
        if (!rows.length) { RK.toast('还没有填空作答记录，先完成一组填空练习'); return; }
        var fmt = fillBtn.getAttribute('data-fill-export');
        var text = F.build(fmt, rows, F.scopeText(rows.length, rows.length), '填空专项作答导出');
        var mime = fmt === 'json' ? 'application/json' : 'text/plain;charset=utf-8';
        var blob = new Blob([text], { type: mime });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = F.filename(fmt);
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      }
    });
  }

  /* ---------------- 填空专项（独立区域，非上午选择题 / 非下午案例题） ---------------- */
  function renderFillZone() {
    var F = RK.afternoonFill;
    if (!F) return '';
    var st = F.stats();
    var h = '<section class="card mt-16 practice-fill-zone" id="practice-fill-zone">' +
      '<div class="card-head"><h2>填空专项 · 独立练习</h2>' +
      '<span class="hint">独立于上午选择题与下午案例题 · 逐空自动判分 · 独立错题与导出</span></div>' +
      '<p class="dim" style="font-size:13px;line-height:1.8;margin:0 0 12px">' +
      '这里是把上午卷考点改写的多空题，用于训练从表格 / 代码 / 规则中逐空推导。作答、错题、导出都与上午 / 下午模块分开，互不混淆。' +
      '</p>';
    h += '<div class="grid grid-3">' +
      '<div class="kpi"><span class="kpi-label">专项题量</span><span class="kpi-value">' + st.total + ' <small>道</small></span></div>' +
      '<div class="kpi"><span class="kpi-label">已练过</span><span class="kpi-value">' + st.attempted + ' <small>道</small></span></div>' +
      '<div class="kpi"><span class="kpi-label">待攻克错题</span><span class="kpi-value">' + st.wrong + ' <small>道</small></span></div>' +
      '</div>';
    h += '<div class="row-wrap mt-16">' +
      '<a class="btn" href="' + F.practiceUrl + '">开始填空练习</a>' +
      '<a class="btn btn-ghost' + (st.wrong ? '' : ' is-disabled') + '" href="' + F.wrongUrl + '"' +
      (st.wrong ? '' : ' aria-disabled="true" style="opacity:.5;pointer-events:none"') + '>重做填空错题（' + st.wrong + '）</a>' +
      '<span class="spacer"></span>' +
      '<button type="button" class="btn btn-sm btn-soft" data-fill-export="md">导出 Markdown</button>' +
      '<button type="button" class="btn btn-sm btn-ghost" data-fill-export="txt">导出 TXT</button>' +
      '<button type="button" class="btn btn-sm btn-ghost" data-fill-export="json">导出 JSON</button>' +
      '</div>';
    h += '</section>';
    return h;
  }

  /* ---------------- 视图 ---------------- */
  RK.router.add('practice', {
    title: '刷题练习',
    sub: '点击选项立即判题并显示解析，答错自动进入错题本',
    render: function (params) {
      var isSession = params.q || params.m || params.r || params.w || params.b || params.c;

      if (!isSession) {
        var h = '';
        var wrong = RK.record.validWrongAll();
        var unresolved = Object.keys(wrong).filter(function (id) { return !wrong[id].resolved; }).length;

        h += '<div class="grid grid-3">';
        h += '<div class="card"><div class="card-head"><h2>随机练习</h2></div>' +
          '<p class="dim" style="font-size:13px">从全部题库中随机抽 30 题，适合碎片时间保持手感。</p>' +
          '<a class="btn mt-8" href="#/practice?r=30">开始 30 题</a></div>';
        h += '<div class="card"><div class="card-head"><h2>错题重做</h2></div>' +
          '<p class="dim" style="font-size:13px">当前待攻克错题 <strong>' + unresolved + '</strong> 题（答对后自动标记为已掌握）。</p>' +
          '<a class="btn mt-8" href="#/practice?w=1"' + (unresolved ? '' : ' style="opacity:.5;pointer-events:none"') + '>开始重做</a></div>';
        h += '<div class="card"><div class="card-head"><h2>当前总量</h2></div>' +
          '<div class="kpi"><span class="kpi-value">' + RK.bank.morning.length + ' <small>题</small></span>' +
          '<span class="dim" style="font-size:12px">覆盖 ' + RK.MODULES.length + ' 个模块，按考点权重分布</span></div></div>';
        h += '</div>';

        var bs = RK.brush.stats();
        h += '<div class="card mt-16"><div class="card-head"><h2>已掌握题目回刷</h2>' +
          '<span class="hint">待回刷 ' + bs.mock.due + ' 题 · 规则：' + U.esc(RK.brush.modeLabel(bs.rule.mode)) +
          (bs.rule.mode === 'interval' ? '（' + bs.rule.days + ' 天）' : '') + '</span></div>' +
          '<p class="dim" style="font-size:13px">从已掌握的自编题中按规则抽题，答错自动退回未掌握，答对恢复并顺延下次回刷。</p>' +
          '<div class="row-wrap mt-8"><a class="btn btn-sm btn-soft" href="#/practice?b=1"' +
          (bs.mock.due ? '' : ' style="opacity:.5;pointer-events:none"') + '>开始回刷</a>' +
          '<a class="btn btn-sm btn-ghost" href="#/review">到错题本看回刷统计</a></div></div>';

        h += renderComboCard();

        var mastery = RK.mastery();
        h += '<div class="card mt-16"><div class="card-head"><h2>按模块练习</h2><span class="hint">题目数量与上午卷权重一致</span></div>';
        h += '<div class="grid grid-3">';
        RK.MODULES.forEach(function (m) {
          var count = (RK.byModule[m.key] || []).length;
          var s = mastery[m.key];
          h += '<div class="card module-card" style="box-shadow:none;background:var(--surface-2)">' +
            '<div class="mod-top"><span class="mod-name"><i class="dot" style="background:' + m.color + '"></i> ' + U.esc(m.name) + '</span>' +
            '<span class="mod-weight">' + m.weight + ' 题/卷</span></div>' +
            '<div class="row" style="justify-content:space-between;font-size:12px;color:var(--text-3)">' +
            '<span>题库 ' + count + ' 题</span><span>' + (s.rate === null ? '未练' : U.pct(s.rate)) + '</span></div>' +
            RK.ui.bar(s.rate) +
            '<div class="row-wrap"><a class="btn btn-sm btn-soft" href="#/practice?m=' + m.key + '">开始练习</a>' +
            '<a class="btn btn-sm btn-ghost" href="#/knowledge?m=' + m.key + '">看要点</a></div>' +
            '</div>';
        });
        h += '</div></div>';
        h += renderFillZone();
        return h;
      }

      var s = ensureSession(params);
      return '<div class="card">' +
        '<div class="row" id="prac-counters" style="margin-bottom:14px">' + renderCounters() + '</div>' +
        '<div id="qbox">' + renderBox() + '</div>' +
        '</div>';
    },

    mount: function (el, params) {
      /* 首页：绑定勾选器、题量档与开始按钮 */
      if (!params.q && !params.c && !params.m && !params.r && !params.w && !params.b) {
        mountHome(el);
        return;
      }
      if (!session) return;

      EX.mount(el, {
        getSession: function () { return session; },
        setSession: function (s) { session = s; },
        answer: function (q, ok, i, order) {
          var src = session.trace && session.trace[i] ? session.trace[i].source : 'mock';
          if (src === 'real') RK.realRecord.answer(q, ok, i, order);
          else RK.record.answer(q.id, ok, i, order, !!(session && session.mode === 'b'));
        },
        onFinish: recordScore,
        renderBox: renderBox,
        renderCounters: renderCounters,
        qbox: '#qbox',
        counters: '#prac-counters'
      });

      /* 错题重做：把当前题移出错题本并从本次队列跳过，保持其余题的作答进度 */
      el.addEventListener('click', function (e) {
        var btn = e.target.closest ? e.target.closest('[data-remove-wrong]') : null;
        if (!btn || btn.disabled || !session) return;
        RK.record.removeWrong(btn.getAttribute('data-remove-wrong'));
        EX.drop(session, session.idx);
        RK.toast('已移出错题本，本题不再出现在错题本与回刷统计');
        var box = el.querySelector('#qbox');
        if (box) box.innerHTML = renderBox();
        var row = el.querySelector('#prac-counters');
        if (row) row.innerHTML = renderCounters();
      });
    }
  });
})(window.RK);
