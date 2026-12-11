/* ==========================================================================
 * views-favorites.js —— 收藏 / 重点模块：查看、筛选、逐题练习与进度统计
 * 路由：#/favorites?s=all|fav|star&src=all|mock|real&m=<module>&st=all|todo|done|right|wrong
 * 练习记录独立存 rk_sd_fav_practice，不写入主答题统计与错题本；成绩由 EX 会话内存计数。
 * ========================================================================== */
(function (RK) {
  'use strict';
  var U = RK.U;
  var F = RK.favorites;
  var EX = RK.exercise;
  var LETTERS = U.letters;

  /* 会话仅存在内存，离开本页即丢弃；mode：all（全部收藏可判分题）/ wrong（重练错题）/ one（单题） */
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

  function href(p) {
    return '#/favorites?s=' + encodeURIComponent(p.s || 'all') +
      '&src=' + encodeURIComponent(p.src || 'all') +
      '&st=' + encodeURIComponent(p.st || 'all') +
      '&m=' + encodeURIComponent(p.m || '');
  }

  function chip(label, key, value, p) {
    var q = { s: p.s, src: p.src, st: p.st, m: p.m };
    q[key] = value;
    var on = String(p[key] || (key === 'm' ? '' : 'all')) === String(value);
    return '<a class="btn btn-sm ' + (on ? 'btn-primary' : 'btn-ghost') + '" href="' + href(q) + '">' + U.esc(label) + '</a>';
  }

  /* 可判分题：选择类（有 options 与合法 answer 下标）或填空类（blanks + 判分答案） */
  function practiceable(q) {
    if (!q) return false;
    if (RK.answer && RK.answer.isFill(q)) return true;
    if (Array.isArray(q.options) && q.options.length && typeof q.answer === 'number' &&
        q.answer % 1 === 0 && q.answer >= 0 && q.answer < q.options.length) return true;
    return false;
  }

  function practiceBadge(id) {
    var st = F.practiceState(id);
    var r = F.practiceOf(id);
    if (st === 'right') return '<span class="badge badge-ok">已做 · 正确 ' + r.count + ' 次</span>';
    if (st === 'wrong') return '<span class="badge badge-bad">已做 · 错误 ' + r.count + ' 次</span>';
    return '<span class="badge badge-plain">未做</span>';
  }

  function detailHtml(e) {
    var q = e.q;
    if (!q) return '<div class="empty">题目数据已不存在，收藏记录保留在此，可取消标记。</div>';
    var h = '<div class="fav-stem">' + U.esc(e.stem).replace(/\n/g, '<br />') + '</div>';
    if (RK.media) h += RK.media.renderBlocks(q);
    if (Array.isArray(q.options) && q.options.length) {
      h += '<ol class="fav-opts">';
      q.options.forEach(function (o, i) {
        h += '<li><span class="fav-opt-key">' + LETTERS[i] + '.</span> ' +
          (RK.media ? RK.media.optionInner(o) : U.esc(RK.media ? RK.media.optionText(o) : o)) + '</li>';
      });
      h += '</ol>';
    }
    if (Array.isArray(q.blanks)) {
      h += '<ul class="fav-blanks">';
      q.blanks.forEach(function (b) {
        h += '<li>' + U.esc(b.label || '') + '：' + U.esc(b.answerText || b.answer || [].concat(b.expect || [])[0] || '') + '</li>';
      });
      h += '</ul>';
    }
    if (q.answer !== undefined && q.answer !== null && Array.isArray(q.options)) {
      h += '<div class="fav-answer">参考答案：' + U.esc(LETTERS[q.answer] || q.answer) + '</div>';
    }
    if (q.explanation) h += '<div class="fav-explain">' + U.esc(q.explanation) + '</div>';
    if (e.src === 'real') {
      h += '<div class="fav-jump"><a class="btn btn-sm btn-ghost" href="#/real?q=' + U.esc(e.id) + '">在真题题库中打开</a></div>';
    }
    return h;
  }

  function rowHtml(e) {
    var badges = ['<span class="badge">' + (e.src === 'real' ? '真题' : '模拟题') + '</span>'];
    if (e.module) badges.push('<span class="badge">' + U.esc(RK.moduleName(e.module)) + '</span>');
    if (e.paper) badges.push('<span class="badge">' + U.esc(e.paper) + '</span>');
    if (e.no) badges.push('<span class="badge">' + U.esc('第 ' + e.no + ' 题') + '</span>');
    if (e.fav && e.star) badges.push('<span class="badge badge-warn">收藏 + 重点</span>');
    else if (e.fav) badges.push('<span class="badge">已收藏</span>');
    else badges.push('<span class="badge badge-warn">重点</span>');
    badges.push(practiceBadge(e.id));
    var stem = e.stem || (e.q && e.q.title) || '（题面数据缺失）';
    var actions = '';
    if (practiceable(e.q)) {
      actions += '<button type="button" class="btn btn-sm btn-ghost" data-fav-prac-one="' + U.esc(e.id) + '">练本题</button>';
    }
    return '<div class="fav-row" data-fav-row="' + U.esc(e.id) + '">' +
      '<div class="fav-row-head">' +
      '<div class="fav-row-main">' +
      '<div class="fav-badges">' + badges.join('') + '</div>' +
      '<div class="fav-row-title">' + U.esc(stem.replace(/\s+/g, ' ').slice(0, 120)) + (stem.length > 120 ? '…' : '') + '</div>' +
      '<div class="fav-row-id">' + U.esc(e.id) + '</div>' +
      '</div>' +
      '<div class="fav-row-actions">' + actions + F.buttons(e.id) +
      '<button type="button" class="btn btn-sm btn-ghost" data-fav-expand="' + U.esc(e.id) + '" aria-expanded="false">展开题目</button>' +
      '</div></div>' +
      '<div class="fav-detail" data-fav-detail="' + U.esc(e.id) + '" hidden>' + detailHtml(e) + '</div>' +
      '</div>';
  }

  /* 进度条：以当前列表（已按收藏状态 / 来源 / 模块筛选）中的可判分题为分母 */
  function progressHtml(entries) {
    var pool = entries.filter(function (e) { return practiceable(e.q); }).map(function (e) { return e.id; });
    var st = F.practiceStats(pool);
    var h = '<div class="fav-progress"><div class="fav-progress-head">' +
      '<span>刷题进度</span><span class="dim">可练 ' + st.total + ' 题 · ' +
      '未做 ' + st.todo + ' · 已做 ' + st.done + '（正确 ' + st.right + ' / 错误 ' + st.wrong + '） · ' +
      '累计作答 ' + st.attempts + ' 次 · 正确率 ' +
      (st.rate === null ? '—' : U.pct(st.rate)) + '</span></div>' +
      RK.ui.bar(st.rate === null ? 0 : st.rate) + '</div>';
    return h;
  }

  /* ---------------- 逐题练习区 ---------------- */
  function explanationHtml(q, src) {
    if (src === 'real' && RK.real && RK.real.explanationFor) {
      var ex = RK.real.explanationFor(q);
      var h = '<div class="ex-sec"><span class="ex-label">解题思路</span><span>' + U.esc(ex.idea || '') + '</span></div>' +
        '<div class="ex-sec"><span class="ex-label">推导过程</span><span>' + U.esc(ex.derivation || '') + '</span></div>';
      if (ex.points) h += '<div class="ex-sec"><span class="ex-label">关键知识点</span><span>' + U.esc(ex.points) + '</span></div>';
      if (ex.pitfalls) h += '<div class="ex-sec"><span class="ex-label">易错点</span><span>' + U.esc(ex.pitfalls) + '</span></div>';
      return h + '<div class="ex-source">解析来源：' + U.esc(ex.source || '') + '</div>';
    }
    return '<div class="ex-sec"><span class="ex-label">解析</span><span>' + U.esc(q.explanation || '暂无解析') + '</span></div>';
  }

  function practiceBoxHtml() {
    var s = session;
    if (!s) return '<div class="empty">练习会话已结束。</div>';
    if (!s.list.length) {
      return '<div class="q-head"><span class="badge badge-plain">' + U.esc(s.title) + '</span>' +
        '<span class="spacer"></span><button class="btn btn-sm btn-ghost" data-fav-back>返回列表</button></div>' +
        '<div class="empty">当前没有可练的题目。先收藏或标记几道选择 / 填空题，再来刷题。</div>';
    }
    if (s.done) {
      var h = EX.summaryHead(s);
      h += EX.wrongList(s, '本次错题（已计入收藏题练习记录，不进错题本）', function (q) {
        return '<div class="task"><span class="task-text">' + U.esc(String(q.stem || '').slice(0, 46)) + '… <span class="dim">（' + U.esc(q.id) + '）</span></span></div>';
      });
      h += '<div class="row mt-16">' +
        '<button class="btn" data-fav-redo-wrong>重练本次错题</button>' +
        '<button class="btn btn-ghost" data-fav-again>再练一遍</button>' +
        '<button class="btn btn-ghost" data-fav-back>返回列表</button></div>';
      return h;
    }

    var q = s.list[s.idx];
    var src = s.src[s.idx];
    var picked = s.picked[s.idx];
    var answered = picked !== undefined;
    var mod = RK.MODULE_MAP[q.module];
    var h2 = '<div class="q-head">' +
      '<span class="badge ' + (src === 'real' ? 'badge-ok' : 'badge-plain') + '">' + (src === 'real' ? '真题' : '模拟题') + '</span>';
    if (mod) h2 += '<span class="badge" style="background:' + mod.color + ';color:#fff">' + U.esc(mod.short) + '</span>';
    h2 += '<span class="spacer"></span><span class="q-index">' + U.esc(q.id) + '</span>' +
      (RK.favorites ? RK.favorites.buttons(q.id) : '') + '</div>';

    h2 += '<div class="q-stem">' + (src === 'real' ? renderStem(q) : U.esc(String(q.stem || '')).replace(/\n/g, '<br />')) + '</div>';
    if (RK.media) h2 += RK.media.renderBlocks(q);
    var fill = RK.answer && RK.answer.isFill(q);
    if (fill) {
      h2 += RK.answer.renderInputs(q, answered ? picked : null);
      if (!answered) h2 += '<div class="q-actions"><button type="button" class="btn" data-submit>提交本题</button></div>';
    } else {
      if (src === 'real') h2 += optionsHint(q);
      h2 += '<div class="opts">';
      q.options.forEach(function (opt, i) {
        var cls = 'opt';
        if (answered) {
          if (i === q.answer) cls += ' is-correct';
          else if (i === picked) cls += ' is-wrong';
          else cls += ' is-dim';
        }
        h2 += '<div class="' + cls + '" data-opt="' + i + '">' +
          '<span class="opt-key">' + LETTERS[i] + '</span>' + RK.media.optionInner(opt) + '</div>';
      });
      h2 += '</div>';
    }

    if (answered) {
      if (fill) h2 += RK.answer.renderFeedback(q, picked);
      else {
        var ok = picked === q.answer;
        h2 += '<div class="explain"><div class="ex-title ' + (ok ? 'ok' : 'bad') + '">' +
          (ok ? '回答正确' : '回答错误，正确答案 ' + LETTERS[q.answer]) + '</div></div>';
      }
      h2 += '<div class="explain">' + explanationHtml(q, src) + '</div>';
    }

    h2 += EX.toolbar(s);
    h2 += '<div class="row mt-8"><button class="btn btn-sm btn-ghost" data-fav-back>退出练习，返回列表</button></div>';
    return h2;
  }

  function practiceHtml() {
    return '<section class="card fav-page fav-practice">' +
      '<div class="fav-progress-head"><span>' + U.esc(session.title) + '</span>' +
      '<span class="dim">作答独立记录，不写入总正确率与错题本</span></div>' +
      '<div id="fav-counters" class="fav-counters">' + EX.counters(session) + '</div>' +
      '<div id="fav-qbox" class="fav-qbox">' + practiceBoxHtml() + '</div>' +
      '</section>';
  }

  function start(title, entries) {
    var list = [];
    var src = [];
    var items = [];
    entries.forEach(function (e) {
      if (!practiceable(e.q)) return;
      list.push(RK.variant ? RK.variant(e.q) : e.q);
      src.push(e.src);
      items.push(e);
    });
    var s = EX.createSession('fav:' + title + ':' + Date.now(), list, 'fav', title);
    s.src = src;
    s.items = items;
    session = s;
    RK.router.render();
  }

  RK.router.add('favorites', {
    title: '收藏 / 重点',
    sub: '集中管理已收藏与重点标记的题目，支持按状态、来源、模块筛选与逐题练习',
    render: function (params) {
      var p = {
        s: params.s === 'fav' || params.s === 'star' ? params.s : 'all',
        src: params.src === 'mock' || params.src === 'real' ? params.src : 'all',
        st: ['todo', 'done', 'right', 'wrong'].indexOf(params.st) >= 0 ? params.st : 'all',
        m: params.m || ''
      };
      if (session) return practiceHtml();

      var all = F.entries();
      var counts = F.counts();
      var list = all.filter(function (e) {
        if (p.s === 'fav' && !e.fav) return false;
        if (p.s === 'star' && !e.star) return false;
        if (p.src !== 'all' && e.src !== p.src) return false;
        if (p.m && e.module !== p.m) return false;
        var st = F.practiceState(e.id);
        if (p.st === 'todo' && st !== 'todo') return false;
        if (p.st === 'done' && st === 'todo') return false;
        if (p.st === 'right' && st !== 'right') return false;
        if (p.st === 'wrong' && st !== 'wrong') return false;
        return true;
      });
      var mods = {};
      all.forEach(function (e) { if (e.module) mods[e.module] = true; });
      var modKeys = Object.keys(mods).sort(function (a, b) {
        return RK.moduleName(a).localeCompare(RK.moduleName(b), 'zh');
      });

      var h = '<section class="card fav-page">' +
        '<div class="fav-summary"><span>已收藏 <b>' + counts.favorites + '</b> 题</span>' +
        '<span>已标重点 <b>' + counts.stars + '</b> 题</span>' +
        '<span>合计 <b>' + all.length + '</b> 题</span></div>' +
        progressHtml(all) +
        '<div class="fav-toolbar">' +
        '<span class="dim">状态</span>' + chip('全部', 's', 'all', p) + chip('已收藏', 's', 'fav', p) + chip('重点', 's', 'star', p) +
        '<span class="dim">做题</span>' + chip('全部', 'st', 'all', p) + chip('未做', 'st', 'todo', p) +
        chip('已做', 'st', 'done', p) + chip('正确', 'st', 'right', p) + chip('错误', 'st', 'wrong', p) +
        '<span class="dim">来源</span>' + chip('全部', 'src', 'all', p) + chip('模拟题', 'src', 'mock', p) + chip('真题', 'src', 'real', p) +
        '<label class="fav-module">模块 <select data-fav-filter="module"><option value="">全部模块</option>';
      modKeys.forEach(function (k) {
        h += '<option value="' + U.esc(k) + '"' + (p.m === k ? ' selected' : '') + '>' + U.esc(RK.moduleName(k)) + '</option>';
      });
      h += '</select></label></div>' +
        '<div class="row-wrap fav-prac-actions">' +
        '<button type="button" class="btn btn-sm btn-primary" data-fav-prac="all">开始刷题</button>' +
        '<button type="button" class="btn btn-sm btn-ghost" data-fav-prac="wrong">重练错题</button>' +
        '<span class="dim" style="font-size:12px">仅练习可判分的选择题与填空题；计入当前筛选范围</span></div>';

      if (!list.length) {
        h += '<div class="empty">' + (all.length ? '当前筛选条件下没有题目，换个条件试试。' : '还没有收藏或重点题目。在练习或浏览题目时点「收藏」或「重点」即可加入。') + '</div>';
      } else {
        h += '<div class="fav-list">' + list.map(rowHtml).join('') + '</div>';
      }
      return h + '</section>';
    },
    mount: function (el, params) {
      F.init();
      F.applyStates(el);

      /* 练习态不因收藏按钮切换而整页重渲染，避免打断当前作答 */
      function onChange() { if (!session) RK.router.render(); }
      document.addEventListener('rk:favchange', onChange);

      if (session) {
        EX.mount(el, {
          getSession: function () { return session; },
          setSession: function (s) { session = s; },
          answer: function (q, ok) { F.practiceAnswer(q.id, !!ok); },
          renderBox: practiceBoxHtml,
          renderCounters: function () { return EX.counters(session); },
          qbox: '#fav-qbox', counters: '#fav-counters'
        });
        el.addEventListener('click', function (e) {
          if (!e.target || !e.target.closest) return;
          var t = e.target;
          if (t.closest('[data-fav-back]')) { session = null; RK.router.render(); return; }
          if (t.closest('[data-fav-again]')) {
            var s = session;
            start(s.title, s.items || []);
            return;
          }
          if (t.closest('[data-fav-redo-wrong]')) {
            var cur = session;
            var wrongEntries = [];
            Object.keys(cur.picked).forEach(function (key) {
              var i = Number(key);
              var vq = cur.list[i];
              if (vq && !RK.answer.isRight(vq, cur.picked[key])) wrongEntries.push(cur.items[i]);
            });
            if (!wrongEntries.length) { RK.toast('本次没有错题'); return; }
            start('重练本次错题', wrongEntries);
            return;
          }
        });
        return function () {
          if (document.removeEventListener) document.removeEventListener('rk:favchange', onChange);
        };
      }

      var sel = el.querySelector('[data-fav-filter="module"]');
      function onSelect(e) {
        var route = RK.router.parse();
        RK.router.go('/favorites?s=' + encodeURIComponent(route.params.s || 'all') +
          '&st=' + encodeURIComponent(route.params.st || 'all') +
          '&src=' + encodeURIComponent(route.params.src || 'all') +
          '&m=' + encodeURIComponent(e.target.value || ''));
      }
      if (sel) sel.addEventListener('change', onSelect);

      function currentEntries() {
        var route = RK.router.parse().params;
        return F.entries().filter(function (e) {
          if (route.s === 'fav' && !e.fav) return false;
          if (route.s === 'star' && !e.star) return false;
          if (route.src === 'mock' || route.src === 'real') {
            if (e.src !== route.src) return false;
          }
          if (route.m && e.module !== route.m) return false;
          return true;
        });
      }

      function onClick(e) {
        var t = e.target;
        if (!t || !t.closest) return;
        var btn = t.closest('[data-fav-expand]');
        if (btn) {
          var id = btn.getAttribute('data-fav-expand');
          var box = el.querySelector('[data-fav-detail="' + id + '"]');
          if (!box) return;
          var open = box.hidden;
          box.hidden = !open;
          btn.setAttribute('aria-expanded', open ? 'true' : 'false');
          btn.textContent = open ? '收起题目' : '展开题目';
          return;
        }
        var prac = t.closest('[data-fav-prac]');
        if (prac) {
          var mode = prac.getAttribute('data-fav-prac');
          if (mode === 'wrong') {
            var wrongs = currentEntries().filter(function (e) {
              return practiceable(e.q) && F.practiceState(e.id) === 'wrong';
            });
            if (!wrongs.length) { RK.toast('当前筛选范围内没有错题可重练'); return; }
            start('重练收藏错题', wrongs);
          } else {
            start('收藏题练习', currentEntries());
          }
          return;
        }
        var one = t.closest('[data-fav-prac-one]');
        if (one) {
          var oid = one.getAttribute('data-fav-prac-one');
          var entry = F.entries().filter(function (e) { return e.id === oid; })[0];
          if (entry && practiceable(entry.q)) start('单题练习 · ' + oid, [entry]);
        }
      }
      el.addEventListener('click', onClick);
      return function () {
        if (document.removeEventListener) document.removeEventListener('rk:favchange', onChange);
        if (sel && sel.removeEventListener) sel.removeEventListener('change', onSelect);
        if (el.removeEventListener) el.removeEventListener('click', onClick);
      };
    }
  });
})(window.RK);
