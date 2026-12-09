/* ==========================================================================
 * favorites.js —— 题目收藏 / 重点标记：存储、条目汇总与共用按钮
 * 两个独立 localStorage 键：rk_sd_favorites、rk_sd_stars
 * 值为数组 [{ id, ts }]，与备份分类、clearAll 共用 RK.store 前缀
 * ========================================================================== */
(function (RK) {
  'use strict';
  var U = RK.U;
  var FAV_KEY = 'favorites';
  var STAR_KEY = 'stars';
  var F = {};

  F.keys = { favorites: FAV_KEY, stars: STAR_KEY };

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
