/* ==========================================================================
 * q-answer.js —— 填空类题目的作答、归一化与判分（表格填空 / 代码填空 / 简答）
 * 与选择题的区别：picked 不是选项下标，而是 { t:'fill', v:{ blankId: 文本 } }
 * 判分口径：逐空归一化后精确匹配，支持 alternatives；不做模糊编辑距离
 * ========================================================================== */
(function (RK) {
  'use strict';
  var U = RK.U;

  var ANS = {};

  ANS.FILL_KINDS = ['table-fill', 'code-fill', 'figure-short'];

  ANS.isFill = function (q) {
    return !!(q && ANS.FILL_KINDS.indexOf(q.kind) >= 0 && q.blanks && q.blanks.length);
  };

  /* 归一化：全角→半角、去首尾与多余空白、可选忽略大小写与中英文标点差异 */
  ANS.normalize = function (s, o) {
    var t = String(s === undefined || s === null ? '' : s);
    t = t.replace(/[\uFF01-\uFF5E]/g, function (c) {
      return String.fromCharCode(c.charCodeAt(0) - 0xFEE0);
    }).replace(/\u3000/g, ' ');
    t = t.replace(/[，。；：、？！“”‘’（）《》]/g, function (c) {
      return ({ '，': ',', '。': '.', '；': ';', '：': ':', '、': ',', '？': '?', '！': '!',
        '“': '"', '”': '"', '‘': "'", '’': "'", '（': '(', '）': ')', '《': '<', '》': '>' })[c] || c;
    });
    if (o && o.ignoreSpace) t = t.replace(/\s+/g, '');
    else t = t.replace(/\s+/g, ' ').replace(/ ?([,.;:!?()<>]) ?/g, '$1');
    t = t.trim();
    if (o && o.caseSensitive === false) t = t.toLowerCase();
    return t;
  };

  function matchOne(value, blank) {
    var opts = { ignoreSpace: blank.ignoreSpace !== false, caseSensitive: blank.caseSensitive !== false };
    var got = ANS.normalize(value, opts);
    var list = [].concat(blank.expect || []).concat(blank.alternatives || []);
    for (var i = 0; i < list.length; i += 1) {
      if (got !== '' && got === ANS.normalize(list[i], opts)) return true;
    }
    return false;
  }

  ANS.judge = function (q, payload) {
    var blanks = (q && q.blanks) || [];
    var v = (payload && payload.v) || {};
    var detail = [];
    var hit = 0;
    blanks.forEach(function (b) {
      var ok = matchOne(v[b.id], b);
      if (ok) hit += 1;
      detail.push({ id: b.id, label: b.label || b.id, ok: ok, got: String(v[b.id] || ''), expect: [].concat(b.expect || [])[0] || '' });
    });
    return { ok: blanks.length > 0 && hit === blanks.length, score: hit, max: blanks.length, detail: detail };
  };

  /* 选择题按下标比较，填空题走 judge；统一给引擎与错题本使用 */
  ANS.isRight = function (q, picked) {
    if (picked === undefined || picked === null) return false;
    if (ANS.isFill(q)) return ANS.judge(q, picked).ok;
    return picked === q.answer;
  };

  /* 从作答区收集用户输入：每个 [data-blank] 一个空 */
  ANS.collect = function (q, root) {
    if (!root) return null;
    var v = {};
    var any = false;
    (q.blanks || []).forEach(function (b) {
      var el = root.querySelector('[data-blank="' + b.id + '"]');
      var val = el ? String(el.value || '').trim() : '';
      v[b.id] = val;
      if (val) any = true;
    });
    return any ? { t: 'fill', v: v } : null;
  };

  ANS.renderInputs = function (q, picked) {
    var v = (picked && picked.v) || {};
    var done = !!picked;
    var h = '<div class="q-fill">';
    h += '<div class="q-fill-hint">按空填写，点「提交本题」判分；判分后显示每空对错。</div>';
    (q.blanks || []).forEach(function (b, i) {
      var id = U.esc(b.id);
      var val = v[b.id] === undefined ? '' : v[b.id];
      var cls = 'q-fill-row';
      var mark = '';
      if (done) {
        var ok = ANS.judge(q, picked).detail[i];
        cls += ok && ok.ok ? ' is-ok' : ' is-bad';
        mark = ok && ok.ok ? '<span class="q-fill-mark ok">正确</span>'
          : '<span class="q-fill-mark bad">应为 ' + U.esc(ok ? ok.expect : '') + '</span>';
      }
      h += '<label class="' + cls + '"><span class="q-fill-label">' + U.esc(b.label || ('第 ' + (i + 1) + ' 空')) + '</span>' +
        '<input type="text" data-blank="' + id + '" value="' + U.esc(val) + '"' +
        (done ? ' disabled' : '') +
        ' placeholder="' + U.esc(b.placeholder || '') + '" autocomplete="off" spellcheck="false" />' +
        mark + '</label>';
    });
    return h + '</div>';
  };

  ANS.renderFeedback = function (q, picked) {
    var r = ANS.judge(q, picked);
    return '<div class="explain"><div class="ex-title ' + (r.ok ? 'ok' : 'bad') + '">' +
      (r.ok ? '回答正确' : '回答错误') + '（' + r.score + ' / ' + r.max + ' 空）</div></div>';
  };

  /* 供题干里的空位编号与 blanks 对齐（可选） */
  ANS.blankLabel = function (q, id) {
    var list = (q && q.blanks) || [];
    for (var i = 0; i < list.length; i += 1) if (list[i].id === id) return list[i].label || ('第 ' + (i + 1) + ' 空');
    return id;
  };

  RK.answer = ANS;
})(window.RK);
