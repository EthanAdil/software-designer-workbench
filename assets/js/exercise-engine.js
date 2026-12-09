/* ==========================================================================
 * exercise-engine.js —— 自编练习与真题练习共用的会话、计数、小结与事件
 * 只抽取两者完全一致的交互骨架；题目渲染与解析差异仍由各视图提供
 * ========================================================================== */
(function (RK) {
  var U = RK.U;

  RK.exercise = {
    createSession: function (sig, list, mode, title) {
      return {
        sig: sig, mode: mode, list: list, idx: 0,
        picked: {}, correct: 0, wrong: 0, done: false, title: title,
        startedAt: Date.now()
      };
    },

    counters: function (s) {
      if (!s.list.length) return '';
      var answered = Object.keys(s.picked).length;
      var rate = answered ? s.correct / answered : null;
      return '<span class="mono">第 ' + Math.min(s.idx + 1, s.list.length) + ' / ' + s.list.length + ' 题</span>' +
        '<span class="spacer"></span>' +
        '<span class="badge badge-ok">正确 ' + s.correct + '</span>' +
        '<span class="badge badge-bad">错误 ' + s.wrong + '</span>' +
        '<span class="badge badge-plain">正确率 ' + (rate === null ? '—' : U.pct(rate)) + '</span>';
    },

    /* 从会话队列移除指定题：其余题的作答下标同步左移，正确 / 错误计数重算，
     * 供错题重做会话「移出错题本」后原地跳过该题；题目本身已由调用方从错题本删除 */
    drop: function (s, idx) {
      if (!s || !s.list || idx < 0 || idx >= s.list.length) return false;
      s.list.splice(idx, 1);
      if (s.trace) s.trace.splice(idx, 1);
      var picked = {};
      s.correct = 0;
      s.wrong = 0;
      Object.keys(s.picked).forEach(function (key) {
        var i = Number(key);
        if (i === idx) return;
        var at = i > idx ? i - 1 : i;
        picked[at] = s.picked[key];
        var q = s.list[at];
        if (!q) return;
        if (RK.answer ? RK.answer.isRight(q, s.picked[key]) : (s.picked[key] === q.answer)) s.correct += 1;
        else s.wrong += 1;
      });
      s.picked = picked;
      if (s.idx >= s.list.length) s.idx = s.list.length - 1;
      if (s.idx < 0) s.idx = 0;
      return true;
    },

    toolbar: function (s) {
      var h = '<div class="q-toolbar">';
      h += '<button class="btn btn-ghost" data-act="prev"' + (s.idx === 0 ? ' disabled' : '') + '>上一题</button>';
      if (s.picked[s.idx] !== undefined) {
        if (s.idx === s.list.length - 1) h += '<button class="btn" data-act="finish">完成练习，查看小结</button>';
        else h += '<button class="btn" data-act="next">下一题</button>';
      } else {
        h += '<span class="dim" style="font-size:12.5px">' +
        (RK.answer && RK.answer.isFill(s.list[s.idx]) ? '填写后点「提交本题」判分' : '选择一个答案后立即判题') + '</span>';
      }
      h += '<span class="spacer"></span>';
      h += '<button class="btn btn-sm btn-ghost" data-act="reset">重新开始</button></div>';
      return h;
    },

    summaryHead: function (s) {
      var total = s.list.length;
      var answeredCount = Object.keys(s.picked).length;
      var rate = answeredCount ? s.correct / answeredCount : 0;
      var h = '<div class="card-head"><h2>练习小结</h2><span class="hint">' + U.esc(s.title) + '</span></div>';
      h += '<div class="grid grid-3">' +
        '<div class="kpi"><span class="kpi-label">已答</span><span class="kpi-value">' + answeredCount + ' <small>/ ' + total + '</small></span></div>' +
        '<div class="kpi"><span class="kpi-label">正确率</span><span class="kpi-value">' + U.pct(rate) + '</span></div>' +
        '<div class="kpi"><span class="kpi-label">错题</span><span class="kpi-value">' + s.wrong + ' <small>题</small></span></div>' +
        '</div>';
      return h + '<div class="mt-16">' + RK.ui.bar(rate) + '</div>';
    },

    wrongList: function (s, label, rowHtml) {
      var wrongList = [];
      Object.keys(s.picked).forEach(function (i) {
        var q = s.list[Number(i)];
        if (q && RK.answer && !RK.answer.isRight(q, s.picked[i])) wrongList.push(q);
      });
      if (!wrongList.length) return '';
      var h = '<div class="divider"></div><div class="dim" style="font-size:12.5px;margin-bottom:6px">' + label + '</div>';
      wrongList.forEach(function (q) { h += rowHtml(q); });
      return h;
    },

    /* cfg: getSession / setSession / answer / renderBox / renderCounters / qbox / counters */
    mount: function (el, cfg) {
      el.addEventListener('click', function (e) {
        var s = cfg.getSession();
        if (!s) return;

        var opt = e.target.closest('[data-opt]');
        if (opt && !s.done) {
          var i = Number(opt.getAttribute('data-opt'));
          if (s.picked[s.idx] !== undefined) return;
          var q = s.list[s.idx];
          s.picked[s.idx] = i;
          var ok = i === q.answer;
          if (ok) s.correct += 1; else s.wrong += 1;
          cfg.answer(q, ok, i, q.order);
          el.querySelector(cfg.qbox).innerHTML = cfg.renderBox();
          var counters = el.querySelector(cfg.counters);
          if (counters) counters.innerHTML = cfg.renderCounters();
          return;
        }

        /* 填空类题目：点「提交本题」时收集输入并判分（选择题仍为点选即判） */
        var submit = e.target.closest('[data-submit]');
        if (submit && !s.done && RK.answer) {
          var fq = s.list[s.idx];
          var payload = RK.answer.collect(fq, el.querySelector(cfg.qbox));
          if (!payload) {
            var tip = el.querySelector('.q-fill-hint');
            if (tip) { tip.textContent = '请至少填写一个空再提交。'; tip.classList.add('is-warn'); }
            return;
          }
          s.picked[s.idx] = payload;
          var fr = RK.answer.judge(fq, payload);
          if (fr.ok) s.correct += 1; else s.wrong += 1;
          cfg.answer(fq, fr.ok, null, null);
          el.querySelector(cfg.qbox).innerHTML = cfg.renderBox();
          var c2 = el.querySelector(cfg.counters);
          if (c2) c2.innerHTML = cfg.renderCounters();
          return;
        }

        var actEl = e.target.closest('[data-act]');
        if (!actEl) return;
        var act = actEl.getAttribute('data-act');
        if (act === 'next') {
          if (s.idx < s.list.length - 1) s.idx += 1;
          el.querySelector(cfg.qbox).innerHTML = cfg.renderBox();
        } else if (act === 'prev') {
          if (s.idx > 0) s.idx -= 1;
          el.querySelector(cfg.qbox).innerHTML = cfg.renderBox();
        } else if (act === 'finish') {
          s.done = true;
          if (!s.finishedAt) s.finishedAt = Date.now();
          /* 成绩落盘只做一次：重复点「完成」或重渲染不会重复计数 */
          if (cfg.onFinish && !s.scoreRecorded) {
            s.scoreRecorded = true;
            cfg.onFinish(s);
          }
          el.querySelector(cfg.qbox).innerHTML = cfg.renderBox();
        } else if (act === 'reset') {
          cfg.setSession(null);
          RK.router.render();
          return;
        }
        var row = el.querySelector(cfg.counters);
        if (row) row.innerHTML = cfg.renderCounters();
      });
    }
  };
})(window.RK);
