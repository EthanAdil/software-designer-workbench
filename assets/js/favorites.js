/* ==========================================================================
 * favorites.js —— 题目收藏 / 重点标记：存储、条目汇总与共用按钮
 * 两个独立 localStorage 键：rk_sd_favorites、rk_sd_stars，值为数组 [{ id, ts }]
 * 练习记录独立存 rk_sd_fav_practice（对象：题 id → { count, right, wrong, lastOk, ts }），
 * 不写入主答题统计或错题本；与备份分类、clearAll 共用 RK.store 前缀
 * ========================================================================== */
(function (RK) {
  'use strict';
  var U = RK.U;
  var FAV_KEY = 'favorites';
  var STAR_KEY = 'stars';
  var PRACTICE_KEY = 'fav_practice';
  var F = {};

  F.keys = { favorites: FAV_KEY, stars: STAR_KEY, practice: PRACTICE_KEY };

  function read(key) {
    var raw = RK.store.get(key, []);
    if (!Array.isArray(raw)) return [];
    return raw.filter(function (x) {
      return x && typeof x === 'object' && typeof x.id === 'string';
    }).map(function (x) {
      return { id: x.id, ts: Number(x.ts) || 0 };
    });
  }

  function write(key, list) { RK.store.set(key, list); }

  function pos(list, id) {
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return i;
    return -1;
  }

  F.favAll = function () { return read(FAV_KEY); };
  F.starAll = function () { return read(STAR_KEY); };

  F.isFav = function (id) { return pos(read(FAV_KEY), id) >= 0; };
  F.isStar = function (id) { return pos(read(STAR_KEY), id) >= 0; };

  F.set = function (kind, id, on) {
    var key = kind === 'star' ? STAR_KEY : FAV_KEY;
    var list = read(key);
    var i = pos(list, id);
    if (on && i < 0) list.push({ id: id, ts: Date.now() });
    if (!on && i >= 0) list.splice(i, 1);
    write(key, list);
    return !!on;
  };

  F.toggle = function (kind, id) {
    var on = kind === 'star' ? !F.isStar(id) : !F.isFav(id);
    return F.set(kind, id, on);
  };

  F.remove = function (kind, id) { F.set(kind, id, false); };

  F.counts = function () {
    return { favorites: F.favAll().length, stars: F.starAll().length };
  };

  /* ---------------- 收藏题练习记录：独立键，不进主统计与错题本 ----------------
   * 每题 { count, right, wrong, lastOk, ts }：累计练习次数 / 正确 / 错误次数 /
   * 最近一次是否正确 / 最近作答时间；状态由 lastOk 派生（未做 / 正确 / 错误）。
   * 只统计仍存在于题库的题，题库删改后的孤儿记录不计入进度。 */
  function practiceAll() {
    var raw = RK.store.get(PRACTICE_KEY, {});
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
    return raw;
  }
  F.practiceAll = practiceAll;

  F.practiceOf = function (id) {
    var r = practiceAll()[id];
    return r || { count: 0, right: 0, wrong: 0, lastOk: false, ts: 0 };
  };

  /* 状态：未做 todo / 正确 right / 错误 wrong */
  F.practiceState = function (id) {
    var r = practiceAll()[id];
    if (!r || !Number(r.count)) return 'todo';
    return r.lastOk ? 'right' : 'wrong';
  };

  F.practiceAnswer = function (id, ok) {
    var all = practiceAll();
    var r = all[id] || { count: 0, right: 0, wrong: 0, lastOk: false, ts: 0 };
    r.count = (Number(r.count) || 0) + 1;
    if (ok) r.right = (Number(r.right) || 0) + 1;
    else r.wrong = (Number(r.wrong) || 0) + 1;
    r.lastOk = !!ok;
    r.ts = Date.now();
    all[id] = r;
    write(PRACTICE_KEY, all);
    return r;
  };

  /* 进度：给一组题 id，返回已做 / 正确 / 错误 / 正确率与累计作答次数 */
  F.practiceStats = function (ids) {
    var all = practiceAll();
    var done = 0, right = 0, wrong = 0, attempts = 0, totalRight = 0;
    ids.forEach(function (id) {
      var r = all[id];
      if (!r || !Number(r.count)) return;
      done += 1;
      attempts += Number(r.count) || 0;
      totalRight += Number(r.right) || 0;
      if (r.lastOk) right += 1; else wrong += 1;
    });
    return {
      total: ids.length, done: done, todo: ids.length - done,
      right: right, wrong: wrong, attempts: attempts,
      rate: done ? right / done : null
    };
  };

  function question(id) {
    return RK.qIndex[id] || (RK.real && RK.real.qIndex[id]) || null;
  }
  F.question = question;

  F.sourceOf = function (id) {
    return !!(RK.real && RK.real.qIndex[id]) ? 'real' : 'mock';
  };

  /* 汇总两类标记：一条题即使同时收藏和重点也只占一行 */
  F.entries = function () {
    var map = {};
    function add(list, field) {
      list.forEach(function (e) {
        if (!map[e.id]) map[e.id] = { id: e.id, fav: false, star: false, favTs: 0, starTs: 0 };
        map[e.id][field] = true;
        map[e.id][field + 'Ts'] = e.ts || 0;
      });
    }
    add(read(FAV_KEY), 'fav');
    add(read(STAR_KEY), 'star');
    var out = [];
    Object.keys(map).forEach(function (id) {
      var e = map[id];
      var q = question(id);
      e.q = q;
      e.src = F.sourceOf(id);
      e.module = q && q.module ? q.module : '';
      e.paper = q && q.paper ? q.paper : '';
      e.no = q && q.no ? q.no : 0;
      e.stem = q ? String(q.stem || (q.background || q.title || '')) : '';
      e.ts = Math.max(e.favTs, e.starTs);
      out.push(e);
    });
    out.sort(function (a, b) { return b.ts - a.ts; });
    return out;
  };

  /* 题目卡片上的共用按钮：首屏按当前存储直接输出正确状态 */
  function btnHtml(kind, id, on) {
    var eid = U.esc(id);
    var isStar = kind === 'star';
    var label = isStar ? (on ? '◆ 已重点' : '★ 重点') : (on ? '★ 已收藏' : '☆ 收藏');
    var title = isStar ? (on ? '取消重点标记' : '标记为重点') : (on ? '取消收藏' : '收藏本题');
    return '<button type="button" class="btn btn-sm btn-ghost fav-toggle' + (on ? ' is-on' : '') +
      '" data-fav-toggle="' + kind + '" data-id="' + eid + '" aria-pressed="' + (on ? 'true' : 'false') +
      '" title="' + title + '">' + label + '</button>';
  }
  F.buttons = function (id) {
    return '<span class="fav-actions">' + btnHtml('fav', id, F.isFav(id)) + btnHtml('star', id, F.isStar(id)) + '</span>';
  };

  function paint(btn, on, kind) {
    btn.classList.toggle('is-on', on);
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.textContent = kind === 'star'
      ? (on ? '◆ 已重点' : '★ 重点')
      : (on ? '★ 已收藏' : '☆ 收藏');
    btn.title = kind === 'star' ? (on ? '取消重点标记' : '标记为重点') : (on ? '取消收藏' : '收藏本题');
  }

  F.applyStates = function (root) {
    var scope = root || document;
    var fav = read(FAV_KEY);
    var star = read(STAR_KEY);
    if (!scope.querySelectorAll) return;
    Array.prototype.forEach.call(scope.querySelectorAll('[data-fav-toggle]'), function (btn) {
      var id = btn.getAttribute('data-id');
      var kind = btn.getAttribute('data-fav-toggle') === 'star' ? 'star' : 'fav';
      var list = kind === 'star' ? star : fav;
      paint(btn, pos(list, id) >= 0, kind);
    });
  };

  F.init = function () {
    if (F._inited) return;
    F._inited = true;
    document.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      var btn = t.closest('[data-fav-toggle]');
      if (!btn) return;
      var id = btn.getAttribute('data-id');
      var kind = btn.getAttribute('data-fav-toggle') === 'star' ? 'star' : 'fav';
      if (!id) return;
      F.toggle(kind, id);
      F.applyStates(document);
      if (document.dispatchEvent && typeof CustomEvent === 'function') {
        document.dispatchEvent(new CustomEvent('rk:favchange', { detail: { id: id, kind: kind } }));
      }
    });
  };

  RK.favorites = F;
})(window.RK);
