/* ==========================================================================
 * q-media.js —— 看图题的媒体渲染与查看器（零依赖）
 * 职责：
 *   1) 选项/题干中的图片渲染（选项可以是纯文本，也可以是 {img, text}）
 *   2) 题目配图区（q.figures）与图注
 *   3) 全屏查看器：缩放、拖拽、键盘与触屏操作
 * 约定：媒体路径只允许站内相对路径，禁止 http(s):// 与 .. 越界
 * ========================================================================== */
(function (RK) {
  'use strict';
  var U = RK.U;

  var MEDIA = {};

  function safeSrc(src) {
    var s = String(src || '').trim();
    if (!s || /[\s"'<>]/.test(s)) return '';
    if (/^(?:[a-z]+:)?\/\//i.test(s) || s.indexOf('..') >= 0) return '';
    /* 统一带版本戳；data-zoom 回传的已带戳 URL 由 assetUrl 原样返回，不会重复追加 */
    return U.assetUrl(s);
  }

  /* 选项文本：兼容纯字符串与 {img, text} 对象 */
  MEDIA.optionText = function (opt) {
    if (opt === null || opt === undefined) return '';
    if (typeof opt === 'string') return opt;
    return String(opt.text || '');
  };

  MEDIA.optionInner = function (opt) {
    if (opt && typeof opt === 'object' && opt.table) {
      var th = MEDIA.tableHtml(opt.table, 'q-table-opt');
      return (opt.text ? '<span class="opt-text">' + U.esc(opt.text) + '</span>' : '') + th;
    }
    if (opt && typeof opt === 'object' && opt.img) {
      var src = safeSrc(opt.img);
      var h = '';
      if (src) {
        h += '<img class="opt-img" src="' + U.esc(src) + '" alt="' + U.esc(opt.alt || '选项配图') +
          '" loading="lazy" decoding="async" data-zoom="' + U.esc(src) + '" data-zoom-alt="' + U.esc(opt.alt || '') + '" />';
      }
      if (opt.text) h += '<span class="opt-text">' + U.esc(opt.text) + '</span>';
      return h || '<span class="dim">（配图缺失）</span>';
    }
    return U.esc(MEDIA.optionText(opt));
  };

  MEDIA.figuresOf = function (q) {
    if (!q || !q.figures) return [];
    return (Array.isArray(q.figures) ? q.figures : [q.figures]).filter(function (f) {
      return f && safeSrc(f.src);
    });
  };

  MEDIA.renderFigures = function (q) {
    var list = MEDIA.figuresOf(q);
    if (!list.length) return '';
    var h = '<div class="q-figs">';
    list.forEach(function (f, i) {
      var src = safeSrc(f.src);
      h += '<figure class="q-fig">' +
        '<img src="' + U.esc(src) + '" alt="' + U.esc(f.alt || ('题目配图 ' + (i + 1))) +
        '" loading="lazy" decoding="async" data-zoom="' + U.esc(src) + '" data-zoom-alt="' + U.esc(f.alt || '') + '" />' +
        (f.caption ? '<figcaption>' + U.esc(f.caption) + '</figcaption>' : '') +
        '<button type="button" class="btn btn-sm btn-ghost q-fig-zoom" data-zoom="' + U.esc(src) +
        '" data-zoom-alt="' + U.esc(f.alt || '') + '">放大查看</button>' +
        '</figure>';
    });
    return h + '</div>';
  };

  /* ---------------- 表格块 ---------------- */
  MEDIA.tableHtml = function (t, cls) {
    if (!t || !Array.isArray(t.rows) || !t.rows.length) return '';
    var headRows = Math.max(0, t.headerRows === undefined ? 1 : t.headerRows);
    var headCols = Math.max(0, t.headerCols || 0);
    var h = '<div class="q-table-wrap' + (cls ? ' ' + cls : '') + '"><table class="q-table">';
    if (t.caption) h += '<caption>' + U.esc(t.caption) + '</caption>';
    t.rows.forEach(function (row, r) {
      h += '<tr>';
      row.forEach(function (cell, c) {
        var isHead = r < headRows || c < headCols;
        h += '<' + (isHead ? 'th' : 'td') + '>' + U.esc(String(cell)) + '</' + (isHead ? 'th' : 'td') + '>';
      });
      h += '</tr>';
    });
    return h + '</table></div>';
  };

  MEDIA.renderTable = function (q) {
    return MEDIA.tableHtml(q && q.table);
  };

  /* ---------------- 代码块（零依赖高亮） ---------------- */
  var KEYWORDS = ('int char float double void long short unsigned signed struct class public private ' +
    'protected static final abstract return if else for while do switch case break continue new ' +
    'delete this super extends implements try catch finally throw throws import package include ' +
    'define typedef sizeof const volatile enum interface boolean true false null').split(' ');

  function hlLine(line, lang) {
    var out = '';
    var i = 0;
    var n = line.length;
    while (i < n) {
      var rest = line.slice(i);
      var m;
      if (lang !== 'sql' && (m = /^\/\/[^\n]*/.exec(rest))) { out += '<span class="tok-cm">' + U.esc(m[0]) + '</span>'; i += m[0].length; continue; }
      if (lang === 'sql' && (m = /^--[^\n]*/.exec(rest))) { out += '<span class="tok-cm">' + U.esc(m[0]) + '</span>'; i += m[0].length; continue; }
      if ((m = /^["'][^"']*["']/.exec(rest))) { out += '<span class="tok-str">' + U.esc(m[0]) + '</span>'; i += m[0].length; continue; }
      if ((m = /^\d+(\.\d+)?/.exec(rest))) { out += '<span class="tok-num">' + U.esc(m[0]) + '</span>'; i += m[0].length; continue; }
      if ((m = /^[A-Za-z_$][\w$]*/.exec(rest))) {
        if (KEYWORDS.indexOf(m[0]) >= 0) out += '<span class="tok-kw">' + U.esc(m[0]) + '</span>';
        else out += U.esc(m[0]);
        i += m[0].length; continue;
      }
      if ((m = /^[{}()[\];,.<>=+\-*/%!&|?:]+/.exec(rest))) { out += '<span class="tok-op">' + U.esc(m[0]) + '</span>'; i += m[0].length; continue; }
      out += U.esc(line.charAt(i));
      i += 1;
    }
    return out;
  }

  MEDIA.renderCode = function (q) {
    var c = q && q.code;
    if (!c) return '';
    var src = Array.isArray(c.lines) ? c.lines.join('\n') : String(c.src || '');
    if (!src.trim()) return '';
    var lang = String(c.lang || 'c').toLowerCase();
    var lines = src.split('\n');
    var h = '<div class="q-code">';
    if (c.caption || c.lang) {
      h += '<div class="q-code-head"><span>' + U.esc(c.caption || '代码') + '</span>' +
        '<span class="q-code-lang">' + U.esc(lang) + '</span></div>';
    }
    h += '<pre class="q-code-body"><code>';
    lines.forEach(function (line, i) {
      h += '<span class="q-code-line" data-line="' + (i + 1) + '">' + hlLine(line, lang) + '</span>';
    });
    return h + '</code></pre></div>';
  };

  /* 题目附属块统一入口：按 图 → 表 → 代码 的顺序渲染 */
  MEDIA.renderBlocks = function (q) {
    return MEDIA.renderFigures(q) + MEDIA.renderTable(q) + MEDIA.renderCode(q);
  };

  /* ---------------- 查看器 ---------------- */
  var st = { el: null, img: null, scale: 1, x: 0, y: 0, drag: null };

  function apply() {
    if (!st.img) return;
    st.img.style.transform = 'translate(' + st.x + 'px,' + st.y + 'px) scale(' + st.scale + ')';
    var tip = st.el.querySelector('.fig-hint');
    if (tip) tip.textContent = Math.round(st.scale * 100) + '%';
  }

  function close() {
    if (!st.el) return;
    st.el.classList.remove('is-open');
    st.img.removeAttribute('src');
    document.body.style.overflow = '';
    st.scale = 1; st.x = 0; st.y = 0; st.drag = null;
  }

  function open(src, alt) {
    var s = safeSrc(src);
    if (!s) return;
    if (!st.el) {
      st.el = document.createElement('div');
      st.el.className = 'fig-modal';
      st.el.innerHTML =
        '<div class="fig-bar">' +
        '<span class="fig-hint">100%</span>' +
        '<button type="button" class="btn btn-sm" data-zoom-act="out">缩小</button>' +
        '<button type="button" class="btn btn-sm" data-zoom-act="reset">原始</button>' +
        '<button type="button" class="btn btn-sm" data-zoom-act="in">放大</button>' +
        '<button type="button" class="btn btn-sm btn-ghost" data-zoom-act="close">关闭</button>' +
        '</div><div class="fig-stage"><img alt="" /></div>';
      document.body.appendChild(st.el);
      st.img = st.el.querySelector('img');

      st.el.addEventListener('click', function (e) {
        var act = e.target.getAttribute('data-zoom-act');
        if (act === 'close' || (e.target === st.el)) { close(); return; }
        if (act === 'in') st.scale = Math.min(4, st.scale * 1.25);
        else if (act === 'out') st.scale = Math.max(0.5, st.scale / 1.25);
        else if (act === 'reset') { st.scale = 1; st.x = 0; st.y = 0; }
        apply();
      });
      st.el.addEventListener('wheel', function (e) {
        e.preventDefault();
        st.scale = Math.max(0.5, Math.min(4, st.scale * (e.deltaY < 0 ? 1.1 : 0.9)));
        apply();
      }, { passive: false });
      st.el.addEventListener('pointerdown', function (e) {
        if (e.target.tagName !== 'IMG') return;
        st.drag = { x: e.clientX - st.x, y: e.clientY - st.y };
        st.el.setPointerCapture(e.pointerId);
      });
      st.el.addEventListener('pointermove', function (e) {
        if (!st.drag) return;
        st.x = e.clientX - st.drag.x;
        st.y = e.clientY - st.drag.y;
        apply();
      });
      st.el.addEventListener('pointerup', function () { st.drag = null; });
      document.addEventListener('keydown', function (e) {
        if (!st.el.classList.contains('is-open')) return;
        if (e.key === 'Escape') close();
        else if (e.key === '+' || e.key === '=') { st.scale = Math.min(4, st.scale * 1.25); apply(); }
        else if (e.key === '-') { st.scale = Math.max(0.5, st.scale / 1.25); apply(); }
      });
    }
    st.img.setAttribute('src', s);
    st.img.setAttribute('alt', alt || '题目配图');
    st.scale = 1; st.x = 0; st.y = 0;
    st.el.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    apply();
  }

  MEDIA.open = open;
  MEDIA.close = close;

  /* 全站委托：任何 [data-zoom] 元素都能放大，视图渲染后无需重新绑定 */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-zoom]');
    if (!t) return;
    e.preventDefault();
    open(t.getAttribute('data-zoom'), t.getAttribute('data-zoom-alt'));
  });

  RK.media = MEDIA;
})(window.RK);
