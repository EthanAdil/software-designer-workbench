/* ==========================================================================
 * views-favorites.js —— 收藏 / 重点模块：集中查看、取消标记与分类筛选
 * 路由：#/favorites?s=all|fav|star&src=all|mock|real&m=<module>
 * ========================================================================== */
(function (RK) {
  'use strict';
  var U = RK.U;
  var F = RK.favorites;
  var LETTERS = U.letters;

  function href(p) {
    return '#/favorites?s=' + encodeURIComponent(p.s || 'all') +
      '&src=' + encodeURIComponent(p.src || 'all') +
      '&m=' + encodeURIComponent(p.m || '');
  }

  function chip(label, key, value, p) {
    var q = { s: p.s, src: p.src, m: p.m };
    q[key] = value;
    var on = String(p[key] || (key === 'm' ? '' : 'all')) === String(value);
    return '<a class="btn btn-sm ' + (on ? 'btn-primary' : 'btn-ghost') + '" href="' + href(q) + '">' + U.esc(label) + '</a>';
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
        h += '<li>' + U.esc(b.label || '') + '：' + U.esc(b.answerText || b.answer || '') + '</li>';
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
    var stem = e.stem || (e.q && e.q.title) || '（题面数据缺失）';
    return '<div class="fav-row" data-fav-row="' + U.esc(e.id) + '">' +
      '<div class="fav-row-head">' +
      '<div class="fav-row-main">' +
      '<div class="fav-badges">' + badges.join('') + '</div>' +
      '<div class="fav-row-title">' + U.esc(stem.replace(/\s+/g, ' ').slice(0, 120)) + (stem.length > 120 ? '…' : '') + '</div>' +
      '<div class="fav-row-id">' + U.esc(e.id) + '</div>' +
      '</div>' +
      '<div class="fav-row-actions">' + F.buttons(e.id) +
      '<button type="button" class="btn btn-sm btn-ghost" data-fav-expand="' + U.esc(e.id) + '" aria-expanded="false">展开题目</button>' +
      '</div></div>' +
      '<div class="fav-detail" data-fav-detail="' + U.esc(e.id) + '" hidden>' + detailHtml(e) + '</div>' +
      '</div>';
  }

  RK.router.add('favorites', {
    title: '收藏 / 重点',
    sub: '集中管理已收藏与标记为重点的题目，支持按状态、来源和模块筛选',
    render: function (params) {
      var p = {
        s: params.s === 'fav' || params.s === 'star' ? params.s : 'all',
        src: params.src === 'mock' || params.src === 'real' ? params.src : 'all',
        m: params.m || ''
      };
      var all = F.entries();
      var counts = F.counts();
      var list = all.filter(function (e) {
        if (p.s === 'fav' && !e.fav) return false;
        if (p.s === 'star' && !e.star) return false;
        if (p.src !== 'all' && e.src !== p.src) return false;
        if (p.m && e.module !== p.m) return false;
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
        '<div class="fav-toolbar">' +
        '<span class="dim">状态</span>' + chip('全部', 's', 'all', p) + chip('已收藏', 's', 'fav', p) + chip('重点', 's', 'star', p) +
        '<span class="dim">来源</span>' + chip('全部', 'src', 'all', p) + chip('模拟题', 'src', 'mock', p) + chip('真题', 'src', 'real', p) +
        '<label class="fav-module">模块 <select data-fav-filter="module"><option value="">全部模块</option>';
      modKeys.forEach(function (k) {
        h += '<option value="' + U.esc(k) + '"' + (p.m === k ? ' selected' : '') + '>' + U.esc(RK.moduleName(k)) + '</option>';
      });
      h += '</select></label></div>';

      if (!list.length) {
        h += '<div class="empty">' + (all.length ? '当前筛选条件下没有题目，换个条件试试。' : '还没有收藏或重点题目。在练习或浏览题目时点「收藏」或「重点」即可加入。') + '</div>';
      } else {
        h += '<div class="fav-list">' + list.map(rowHtml).join('') + '</div>';
      }
      return h + '</section>';
    },
    mount: function (el) {
      F.init();
      F.applyStates(el);
      function onChange() { RK.router.render(); }
      document.addEventListener('rk:favchange', onChange);
      var sel = el.querySelector('[data-fav-filter="module"]');
      function onSelect(e) {
        var route = RK.router.parse();
        RK.router.go('/favorites?s=' + encodeURIComponent(route.params.s || 'all') +
          '&src=' + encodeURIComponent(route.params.src || 'all') +
          '&m=' + encodeURIComponent(e.target.value || ''));
      }
      if (sel) sel.addEventListener('change', onSelect);
      function onClick(e) {
        var t = e.target;
        if (!t || !t.closest) return;
        var btn = t.closest('[data-fav-expand]');
        if (!btn) return;
        var id = btn.getAttribute('data-fav-expand');
        var box = el.querySelector('[data-fav-detail="' + id + '"]');
        if (!box) return;
        var open = box.hidden;
        box.hidden = !open;
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        btn.textContent = open ? '收起题目' : '展开题目';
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
