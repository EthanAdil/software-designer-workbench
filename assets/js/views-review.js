/* ==========================================================================
 * views-review.js —— 错题本 + 成绩分析
 * ========================================================================== */
(function (RK) {
  var U = RK.U;
  var LETTERS = U.letters;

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

  /* 导出文件统一走 Blob → 临时链接 → 自动回收 */
  function downloadBlob(text, mime, filename) {
    var blob = new Blob([text], { type: mime });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  /* 选项乱序后对齐正确答案与当时所选，两组错题详情共用 */
  function choiceDisplay(q, info) {
    var order = (info.order && info.order.length === q.options.length) ? info.order : null;
    var opts = order ? order.map(function (i) { return q.options[i]; }) : q.options;
    var answerIdx = order ? order.indexOf(q.answer) : q.answer;
    var pickedIdx = (info.choice === undefined || info.choice === null) ? -1 : info.choice;
    if (info.choiceText) {
      var found = opts.indexOf(info.choiceText);
      if (found >= 0) pickedIdx = found;
    }
    return { opts: opts, answerIdx: answerIdx, pickedIdx: pickedIdx };
  }

  /* 每题的错因下拉 + 一句话结论输入；值直接落在 wrong 记录上 */
  function noteRow(qid, info) {
    var cause = info.cause || '';
    var opts = '<option value="">未归因</option>';
    RK.CAUSES.forEach(function (c) {
      opts += '<option value="' + U.esc(c) + '"' + (cause === c ? ' selected' : '') + '>' + U.esc(c) + '</option>';
    });
    return '<div class="note-row">' +
      '<label class="note-field"><span class="note-label">错因</span>' +
      '<select data-note="cause" data-qid="' + U.esc(qid) + '">' + opts + '</select></label>' +
      '<label class="note-field"><span class="note-label">一句话结论</span>' +
      '<input type="text" data-note="conclusion" data-qid="' + U.esc(qid) + '" maxlength="80" ' +
      'placeholder="下次怎么做？如：先写满 n 位再换算" value="' + U.esc(info.conclusion || '') + '" /></label>' +
      '</div>';
  }

  /* ---------------- 错题本分类：真题 / 模拟题，与成绩分析同款标签 ---------------- */
  var reviewTab = 'real';

  /* ---------------- 真题错题：错因整理、三态复习、统计 ---------------- */
  var realFilter = { stage: 'all', cause: 'all', countTier: 'all' };
  /* 答错次数分档：与错题统计卡「错误次数分层」同口径（1 / 2-3 / 4+） */
  var REAL_COUNT_TIERS = [
    { key: 'all', label: '全部' },
    { key: '1', label: '1 次' },
    { key: '2-3', label: '2-3 次' },
    { key: '4+', label: '4+ 次' }
  ];
  function realCountTierOf(count) {
    var n = Math.max(1, Number(count) || 1);
    return n === 1 ? '1' : n <= 3 ? '2-3' : '4+';
  }

  /* ---------------- 错题列表分页：状态仅本次会话，随切页 / 切条数即时重渲染 ---------------- */
  var PAGE_SIZES = [10, 20, 40, 100];
  var pageState = {
    real: { size: 20, page: 1 },
    mockTodo: { size: 20, page: 1 },
    mockDone: { size: 20, page: 1 },
    /* 成绩分析各记录表与错题本共用分页状态结构，仅会话内保留 */
    statsReal: { size: 20, page: 1 },
    statsMock: { size: 20, page: 1 },
    statsPractice: { size: 20, page: 1 },
    statsBrush: { size: 20, page: 1 },
    statsAfternoonReal: { size: 20, page: 1 },
    statsUnified: { size: 20, page: 1 }
  };

  /* 校正页码：数据变少或条数变大后落到最后一页，空数据时回到第 1 页 */
  function pageSlice(key, total) {
    var st = pageState[key] || (pageState[key] = { size: 20, page: 1 });
    var size = PAGE_SIZES.indexOf(st.size) >= 0 ? st.size : 20;
    var pages = Math.max(1, Math.ceil(total / size));
    var page = Math.min(pages, Math.max(1, Math.round(st.page) || 1));
    st.size = size;
    st.page = page;
    return {
      size: size, page: page, pages: pages, total: total,
      start: (page - 1) * size, end: Math.min(total, page * size)
    };
  }

  /* 页码窗口：最多显示 7 个位置，跨越较多页时用省略号收拢 */
  function pageNums(page, pages) {
    if (pages <= 7) {
      var all = [];
      for (var i = 1; i <= pages; i++) all.push(i);
      return all;
    }
    var out = [1];
    var lo = Math.max(2, page - 1);
    var hi = Math.min(pages - 1, page + 1);
    if (lo > 2) out.push('…');
    for (var j = lo; j <= hi; j++) out.push(j);
    if (hi < pages - 1) out.push('…');
    out.push(pages);
    return out;
  }

  function pagerHtml(key, total, name) {
    if (!total) return '';
    var p = pageSlice(key, total);
    var sizes = PAGE_SIZES.map(function (n) {
      return '<button type="button" class="seg-btn' + (p.size === n ? ' is-on' : '') +
        '" data-pg-key="' + key + '" data-pg-size="' + n + '">' + n + '</button>';
    }).join('');
    var nums = pageNums(p.page, p.pages).map(function (n) {
      if (n === '…') return '<span class="pager-gap">…</span>';
      return '<button type="button" class="pager-page' + (n === p.page ? ' is-on' : '') +
        '" data-pg-key="' + key + '" data-pg-page="' + n + '"' +
        (n === p.page ? ' aria-current="page"' : '') + '>' + n + '</button>';
    }).join('');
    return '<div class="pager" data-pager="' + key + '">' +
      '<div class="pager-main"><span class="pager-label">' + U.esc(name) + '</span>' +
      '<span class="dim">每页</span><div class="seg seg-pg">' + sizes + '</div><span class="dim">条</span>' +
      '<div class="pager-nav">' +
      '<button type="button" class="btn btn-sm btn-ghost" data-pg-key="' + key + '" data-pg-step="-1"' +
      (p.page <= 1 ? ' disabled' : '') + '>上一页</button>' + nums +
      '<button type="button" class="btn btn-sm btn-ghost" data-pg-key="' + key + '" data-pg-step="1"' +
      (p.page >= p.pages ? ' disabled' : '') + '>下一页</button></div></div>' +
      '<div class="pager-status dim">共 ' + p.total + ' 条 · 当前 ' + (p.start + 1) + '–' + p.end +
      ' 条 · 第 ' + p.page + ' / ' + p.pages + ' 页</div></div>';
  }

  /* 真题错题的错因下拉 + 自由结论，附按错因自动生成的结论建议 */
  function realNoteRow(qid, info) {
    var cause = info.cause || '';
    var opts = '<option value="">未归因</option>';
    RK.CAUSES.forEach(function (c) {
      opts += '<option value="' + U.esc(c) + '"' + (cause === c ? ' selected' : '') + '>' + U.esc(c) + '</option>';
    });
    var advice = cause ? RK.causeAdvice(cause) : '';
    return '<div class="note-row">' +
      '<label class="note-field"><span class="note-label">错因</span>' +
      '<select data-note="cause" data-note-src="real" data-qid="' + U.esc(qid) + '">' + opts + '</select></label>' +
      '<label class="note-field"><span class="note-label">一句话结论</span>' +
      '<input type="text" data-note="conclusion" data-note-src="real" data-qid="' + U.esc(qid) + '" maxlength="120" ' +
      'placeholder="写下这次的具体动作，可覆盖下方建议" value="' + U.esc(info.conclusion || '') + '" /></label>' +
      '</div>' +
      '<div class="ex-suggest" data-advice>' + (advice ?
        '<span class="ex-label">结论建议</span><span>' + U.esc(advice) + '</span>' :
        '<span class="dim">选择错因后自动生成一条可执行的结论建议；上面的自由结论可覆盖它。</span>') + '</div>';
  }

  /* 三态复习标记：待复习 / 复习中 / 已掌握，切换即落库并同步旧 resolved */
  function stageRow(qid, stage) {
    var h = '<div class="row-wrap mt-8 stage-row">';
    RK.real.STAGES.forEach(function (s) {
      h += '<button type="button" class="btn btn-sm ' + (s === stage ? '' : 'btn-ghost') +
        '" data-stage="' + s + '" data-qid="' + U.esc(qid) + '">' +
        U.esc(RK.real.STAGE_LABELS[s]) + '</button>';
    });
    return h + '</div>';
  }

  /* 统计条：按计数降序显示，分母为本组总数 */
  function statBars(counts, total, emptyText) {
    var keys = Object.keys(counts).sort(function (a, b) {
      return counts[b] - counts[a] || String(a).localeCompare(String(b));
    });
    if (!keys.length) return '<div class="dim" style="font-size:12.5px">' + U.esc(emptyText) + '</div>';
    var h = '<div class="stat-list">';
    keys.forEach(function (k) {
      h += '<div class="stat-row"><span class="stat-name">' + U.esc(k) + '</span>' +
        '<span class="stat-bar">' + RK.ui.bar(total ? counts[k] / total : 0) + '</span>' +
        '<span class="mono stat-count">' + counts[k] + '</span></div>';
    });
    return h + '</div>';
  }

  /* ---------------- 已掌握回刷：规则、提醒与进度 ---------------- */
  function brushKpi(label, value, small) {
    return '<div class="kpi"><span class="kpi-label">' + U.esc(label) + '</span>' +
      '<span class="kpi-value">' + value + (small ? ' <small>' + U.esc(small) + '</small>' : '') + '</span></div>';
  }

  function brushInfo(w) {
    if (!w) return '';
    var n = Number(w.brushCount) || 0;
    var last = w.lastBrush === 'right' ? '答对' : (w.lastBrush === 'wrong' ? '答错' : '未回刷');
    var when = w.lastBrushTs ? U.fmtDateTime(w.lastBrushTs) : '';
    var due = Number(w.brushDueTs) || 0;
    return '回刷 ' + n + ' 次 · 最近 ' + last + (when ? '（' + when + '）' : '') +
      ' · 下次 ' + (due ? U.fmtDateTime(due) : '未排期');
  }

  function renderBrushCard() {
    var st = RK.brush.stats();
    var rule = st.rule;
    var progress = st.mastered ? (st.mastered - st.due) / st.mastered : 0;
    var h = '<div class="card mt-16" id="brush-card"><div class="card-head"><h2>已掌握题目回刷</h2>' +
      '<span class="hint">规则：rk_sd_review_brush · 回刷记录随错题一起备份 · 统计独立于真题 / 练习分析</span></div>' +
      '<p class="dim" style="font-size:12.5px;line-height:1.75">已掌握不等于永久记住。按规则把已掌握题重新放回复习队列：答错立即退回未掌握，答对恢复已掌握并顺延下次回刷；遗忘曲线阶梯为 1 / 2 / 4 / 7 / 15 / 30 天。回刷作答独立统计，不进入真题成绩、练习成绩与公共模块掌握度。</p>' +
      '<details class="mt-8" style="border:1px solid var(--border);border-radius:8px;padding:10px 12px">' +
      '<summary style="cursor:pointer;font-size:13px;font-weight:600">回刷规则说明（触发 / 频率 / 筛选排序 / 完成 / 状态）</summary>' +
      '<div class="dim" style="font-size:12.5px;line-height:1.85;margin-top:10px">' +
      '<div><strong>触发条件</strong>：只有进入「已掌握」状态的错题会进入回刷池——真题为三态中的「已掌握」，自编题为「已掌握」标记。手动模式下全部已掌握题随时可回刷；固定间隔与遗忘曲线模式下，只有到期（下次回刷时间 ≤ 当前）或从未排期的旧记录才进入待回刷，未到期的跳过。入口为本卡下方两个回刷按钮，练习首页也显示待回刷数与入口。</div>' +
      '<div><strong>回刷频率</strong>：手动触发不排期，完全由你点按钮发起；固定间隔默认 7 天，可在上方改成 1–365 天，每次答对后按该天数顺延；遗忘曲线按 1 / 2 / 4 / 7 / 15 / 30 天六阶，首次标记已掌握排第 1 阶（1 天），答对逐级升阶至最高 30 天，答错清零重来。</div>' +
      '<div><strong>错题筛选与排序</strong>：先按已掌握过滤，再按到期时间过滤（手动模式跳过到期判断）；真题与自编题分池，分别由「回刷已掌握真题」「回刷已掌握自编题」进入。队列按下次回刷时间升序排列，最早到期的排在最前，无排期旧记录视为 0 同样优先。</div>' +
      '<div><strong>完成判定</strong>：答完队列最后一题并点「完成」才结算本轮会话；每题作答即时写回错题记录（回刷次数、最近结果）与独立回刷流水（阶梯 / 状态变化），不写累计作答与成绩记录。会话小结显示已答题数 / 总题数与正确率；巩固进度按 (已掌握 − 待回刷) / 已掌握 计算，手动模式不显示进度条。</div>' +
      '<div><strong>状态流转</strong>：答对保留已掌握状态并按规则顺延下次回刷；答错立即退回未掌握（真题回「待复习」、自编取消已掌握），同时清空排期与曲线阶数，下次重新掌握时从第 1 阶开始。错题本内也可手动标记已掌握或重新加入复习，效果与答对 / 答错一致，且保留原错因与一句话结论。</div>' +
      '</div></details>' +
      '<div class="row-wrap mt-8" style="gap:8px"><span class="dim" style="font-size:12.5px">回刷规则</span>' +
      '<div class="seg" id="brush-mode">';
    [['manual', '手动触发'], ['interval', '固定间隔'], ['curve', '遗忘曲线']].forEach(function (pair) {
      h += '<button type="button" class="seg-btn' + (rule.mode === pair[0] ? ' is-on' : '') +
        '" data-brush-mode="' + pair[0] + '">' + pair[1] + '</button>';
    });
    h += '</div><label class="note-field"><span class="note-label">间隔天数</span>' +
      '<input type="number" min="1" max="365" step="1" data-brush-days value="' + rule.days + '"' +
      (rule.mode === 'interval' ? '' : ' disabled') + ' /></label></div>';
    h += '<div class="grid grid-4 mt-16">' +
      brushKpi('已掌握合计', st.mastered, '题') +
      brushKpi('待回刷', st.due, '题') +
      brushKpi('累计回刷', st.count, '次') +
      brushKpi('回刷正确率', st.rate === null ? '—' : U.pct(st.rate)) + '</div>';
    h += '<div class="dim mt-8" style="font-size:12px">真题：已掌握 ' + st.real.mastered + ' / 待回刷 ' + st.real.due +
      ' · 自编：已掌握 ' + st.mock.mastered + ' / 待回刷 ' + st.mock.due +
      (rule.mode === 'manual' ? ' · 手动模式下全部已掌握题均可随时回刷' : ' · 已排期巩固进度 ' + U.pct(progress)) + '</div>';
    if (rule.mode !== 'manual') h += RK.ui.bar(progress);
    h += '<div class="row-wrap mt-8">' +
      '<a class="btn btn-sm btn-soft" href="#/real?b=1">回刷已掌握真题（' + st.real.due + '）</a>' +
      '<a class="btn btn-sm btn-ghost" href="#/practice?b=1">回刷已掌握自编题（' + st.mock.due + '）</a>' +
      '<a class="btn btn-sm btn-ghost" href="#/stats?tab=brush">查看错题回刷分析</a></div>';
    return h + '</div>';
  }

  /* 错因筛选：自定义下拉，触发器与弹层同宽，复用工作台 token（原生 select 弹层无法定制） */
  function causeSelectHtml(realStats) {
    var values = ['all'].concat(RK.CAUSES);
    if (realStats.causes['未归因'] || !Object.keys(realStats.causes).length) values.push('未归因');
    var label = realFilter.cause === 'all' ? '全部错因' : realFilter.cause;
    var h = '<div class="cause-select" data-cause-select>' +
      '<button type="button" class="cause-trigger" data-cause-toggle aria-haspopup="listbox" aria-expanded="false" ' +
      'title="按错因筛选真题错题"><span class="cause-trigger-text">' + U.esc(label) + '</span>' +
      '<span class="cause-caret" aria-hidden="true"></span></button>' +
      '<div class="cause-menu" role="listbox" aria-label="错因筛选">';
    values.forEach(function (v) {
      var on = realFilter.cause === v;
      h += '<button type="button" class="cause-option' + (on ? ' is-selected' : '') +
        '" role="option" aria-selected="' + (on ? 'true' : 'false') +
        '" data-cause-value="' + U.esc(v) + '">' + U.esc(v === 'all' ? '全部错因' : v) + '</button>';
    });
    return h + '</div></div>';
  }

  /* ---------------- 导出备份：版本、分类与结构说明 ----------------
   * v1（旧备份）：仅 exportedAt + answers / wrong / exams / tasks，继续兼容导入。
   * v2：新增 _meta（format / version / mode / categories / schema），根字段按需包含 11 类；
   *     _meta.categories 决定恢复时覆盖哪些类别，未包含的类别保持本机不变。
   *     真题成绩记录（realScores）在 v2 内扩展，旧备份缺此类时导入跳过。
   */
  var BACKUP_FORMAT = 'ruankao-sd-backup';
  var BACKUP_VERSION = 2;
  var BACKUP_CATEGORIES = [
    { key: 'answers', label: '自编作答', store: 'answers', type: 'object',
      desc: '题号 → { right, wrong, last, ts }：累计答对/答错次数、最近是否答对、时间戳',
      read: function () { return RK.record.answersAll(); } },
    { key: 'wrong', label: '自编错题（含错因/结论）', store: 'wrong', type: 'object',
      desc: '题号 → { count, choice, choiceText, order, resolved, cause, conclusion, ts, brushCount, brushRight, lastBrush, lastBrushTs, brushLevel, brushDueTs }；后六项为回刷记录',
      read: function () { return RK.record.wrongAll(); } },
    { key: 'exams', label: '成绩记录', store: 'exams', type: 'array',
      desc: '数组，每次测评/模拟考试一条：{ paperId, name, kind, score, total, passScore, ts, usedSec, byModule }；byModule 为 [{ key, total, right }]，旧记录可能没有',
      read: function () { return RK.record.examsAll(); } },
    { key: 'tasks', label: '计划打卡', store: 'tasks', type: 'object',
      desc: '任务 id → true',
      read: function () { return RK.tasks.all(); } },
    { key: 'practiceScores', label: '练习成绩记录', store: 'practice_scores', type: 'array',
      desc: '数组，每次完成自编练习一条：{ id, ts, mode, title, total, answered, correct, usedSec, items }；items 为 [{ id, ok }]，题型/模块/考点按题号派生',
      read: function () { return RK.record.practiceScoresAll(); } },
    { key: 'realAnswers', label: '真题作答', store: 'real_answers', type: 'object',
      desc: '真题 id → { right, wrong, last, ts }，与自编作答相互独立',
      read: function () { return RK.realRecord.answersAll(); } },
    { key: 'realWrong', label: '真题错题（含复习状态）', store: 'real_wrong', type: 'object',
      desc: '真题 id → { count, choice, choiceText, order, resolved, stage, cause, conclusion, reviewTs, ts, brushCount, brushRight, lastBrush, lastBrushTs, brushLevel, brushDueTs }；stage 为 todo / doing / done，后六项为回刷记录',
      read: function () { return RK.realRecord.wrongAll(); } },
    { key: 'realScores', label: '真题成绩记录', store: 'real_scores', type: 'array',
      desc: '数组，每次真题练习一条：{ id, ts, mode, paperKey, filter, total, answered, correct, rate, score, usedSec, byModule }；usedSec 为会话创建到完成的秒数',
      read: function () { return RK.realRecord.scoresAll(); } },
    { key: 'realSel', label: '真题筛选记忆', store: 'real_sel', type: 'object',
      desc: '{ y, t, m, n }：年份、上下午、模块与题量',
      read: function () { return RK.store.get('real_sel', {}); } },
    { key: 'practiceSel', label: '练习筛选记忆', store: 'practice_sel', type: 'object',
      desc: '{ c, n }：已选模块 key 数组与题量档位',
      read: function () { return RK.store.get('practice_sel', {}); } },
    { key: 'afternoonAnswers', label: '下午题作答', store: 'afternoon_answers', type: 'object',
      desc: '题号 → { id, ts, qid, title, type, typeKey, difficulty, score, max, rate, answers }；answers 为逐问作答文本，同题保留最近一次',
      read: function () { return RK.store.get('afternoon_answers', {}); } },
    { key: 'afternoonRealAnswers', label: '下午真题作答', store: 'afternoon_real_answers', type: 'array',
      desc: '数组，每次下午真题作答一条：{ id, ts, paperKey, paperLabel, count, answered, items }；items 为逐题逐空文本，不判分',
      read: function () { return RK.afternoonRealRecord.answersAll(); } },
    { key: 'afternoonRealScores', label: '下午真题录入分数', store: 'afternoon_real_scores', type: 'array',
      desc: '数组：{ recordId, ts, score, updatedTs }；recordId 关联下午真题作答记录，score 为 0~75 本人录入分',
      read: function () { return RK.afternoonRealRecord.scoresAll(); } },
    { key: 'afternoonMastered', label: '下午题考点掌握标记', store: 'afternoon_mastered_points', type: 'object',
      desc: '考点 id → true；标记“已掌握”的考点集合，用于两阶段学习门禁与进度统计',
      read: function () { return RK.store.get('afternoon_mastered_points', {}); } },
    { key: 'afternoonQuizPassed', label: '下午题考点自测通过记录', store: 'afternoon_quiz_passed', type: 'object',
      desc: '考点 id → true；通过考点自测的关键词检查记录',
      read: function () { return RK.store.get('afternoon_quiz_passed', {}); } },
    { key: 'afternoonQuizRecords', label: '下午题考点自测作答记录', store: 'afternoon_quiz_records', type: 'array',
      desc: '数组，每次自测通过一条：{ id, ts, pointId, title, question, answer, hit, miss, passed }；hit/miss 为命中/缺失关键词',
      read: function () { return RK.store.get('afternoon_quiz_records', []); } },
    { key: 'afternoonRealSelf', label: '下午真题逐题自评记录', store: 'afternoon_real_self', type: 'object',
      desc: '套卷 key → { answers: { qid: { blankId: 文本 } }, revealed: { qid: true }, scores: { qid: 0~15 }, ts }；每题 15 分自评，满分 75',
      read: function () { return RK.store.get('afternoon_real_self', {}); } },
    { key: 'favorites', label: '题目收藏', store: 'favorites', type: 'array',
      desc: '数组：[{ id, ts }]，题目 id 与收藏时间戳；与重点标记相互独立',
      read: function () { return RK.favorites ? RK.favorites.favAll() : []; } },
    { key: 'stars', label: '重点标记', store: 'stars', type: 'array',
      desc: '数组：[{ id, ts }]，题目 id 与重点标记时间戳；与收藏相互独立',
      read: function () { return RK.favorites ? RK.favorites.starAll() : []; } },
    { key: 'favPractice', label: '收藏题练习记录', store: 'fav_practice', type: 'object',
      desc: '题 id → { count, right, wrong, lastOk, ts }：收藏 / 重点题的练习次数、累计对错与最近结果；独立于主统计与错题本',
      read: function () { return RK.favorites ? RK.favorites.practiceAll() : {}; } },
    { key: 'brushRule', label: '已掌握回刷规则', store: 'review_brush', type: 'object',
      desc: '{ mode, days }：mode 为 manual / interval / curve，days 为固定间隔天数；每题回刷次数与最近结果随两类错题记录一起导出',
      read: function () { return RK.brush.rule(); } },
    { key: 'brushLogs', label: '错题回刷流水', store: 'brush_logs', type: 'array',
      desc: '数组，每次回刷作答一条：{ id, ts, source, qid, label, module, right, levelBefore, levelAfter, masteredBefore, masteredAfter, transition }；transition 为 promoted / kept / regressed，与作答 / 成绩记录完全隔离',
      read: function () { return RK.brush.logsAll(); } }
  ];
  /* 对外暴露备份真源，供 tools/verify-backup.js 校验键一一对应与导入回读 */
  RK.backup = {
    format: BACKUP_FORMAT,
    version: BACKUP_VERSION,
    categories: BACKUP_CATEGORIES,
    build: buildBackup,
    parse: parseBackup
  };

  function isPlainObject(v) {
    return !!v && typeof v === 'object' && !Array.isArray(v);
  }

  function backupCat(key) {
    for (var i = 0; i < BACKUP_CATEGORIES.length; i++) {
      if (BACKUP_CATEGORIES[i].key === key) return BACKUP_CATEGORIES[i];
    }
    return null;
  }

  function validBackupValue(cat, value) {
    return cat.type === 'array' ? Array.isArray(value) : isPlainObject(value);
  }

  function buildBackup(keys) {
    var iso = new Date().toISOString();
    var schema = {};
    var payload = {
      _meta: {
        format: BACKUP_FORMAT,
        version: BACKUP_VERSION,
        exportedAt: iso,
        mode: keys.length === BACKUP_CATEGORIES.length ? 'full' : 'selected',
        categories: keys.slice(),
        schema: schema
      },
      exportedAt: iso
    };
    keys.forEach(function (key) {
      var cat = backupCat(key);
      var value = cat.read();
      if (!validBackupValue(cat, value)) throw new Error('「' + cat.label + '」数据格式异常，已停止导出');
      payload[key] = value;
      schema[key] = { label: cat.label, storage: 'rk_sd_' + cat.store, type: cat.type, desc: cat.desc };
    });
    return payload;
  }

  function backupCounts(data, keys) {
    return keys.map(function (key) {
      var cat = backupCat(key);
      var value = data[key];
      return {
        label: cat ? cat.label : key,
        count: Array.isArray(value) ? value.length : Object.keys(value).length
      };
    });
  }

  function setBackupProgress(el, text, failed) {
    var box = el && el.querySelector('#backup-progress');
    if (!box) return;
    box.textContent = text;
    box.style.color = failed ? 'var(--danger)' : '';
  }

  /* 三步反馈 + 全程异常兜底：任何一步失败都保留按钮可用并给出明确提示 */
  function runExport(el, btn, keys) {
    if (btn && btn.getAttribute('data-busy') === '1') return;
    if (!keys.length) { RK.toast('请至少勾选一类数据'); return; }
    if (btn) { btn.setAttribute('data-busy', '1'); btn.disabled = true; }
    setBackupProgress(el, '1/3 正在读取本机数据…');
    setTimeout(function () {
      var payload;
      try {
        payload = buildBackup(keys);
      } catch (e) {
        setBackupProgress(el, '导出失败：' + (e && e.message ? e.message : '数据读取异常'), true);
        RK.toast('导出失败：数据校验未通过');
        if (btn) { btn.disabled = false; btn.removeAttribute('data-busy'); }
        return;
      }
      setBackupProgress(el, '2/3 数据校验完成，正在生成文件…');
      setTimeout(function () {
        try {
          var text = JSON.stringify(payload, null, 2);
          downloadBlob(text, 'application/json;charset=utf-8', 'ruankao-sd-backup-' + U.today() + '.json');
          setBackupProgress(el, '3/3 导出完成：' + keys.length + ' 类数据 · ' +
            (text.length / 1024).toFixed(1) + ' KB');
          RK.toast('已导出' + (payload._meta.mode === 'full' ? '完整' : '选择性') + '备份');
        } catch (e) {
          setBackupProgress(el, '导出失败：' + (e && e.message ? e.message : '无法生成文件'), true);
          RK.toast('导出失败，请重试');
        } finally {
          if (btn) { btn.disabled = false; btn.removeAttribute('data-busy'); }
        }
      }, 30);
    }, 30);
  }

  /* 备份导入：结构校验通过后弹窗确认，确认后才覆盖 localStorage */

  /* 解析时只认 _meta.categories 列出的类别；旧备份无 _meta，按 v1 四字段处理 */
  function parseBackup(text) {
    var data;
    try { data = JSON.parse(text); } catch (e) { return { error: '不是合法的 JSON 文件' }; }
    if (!isPlainObject(data)) return { error: '备份根节点应为对象' };

    var meta = data._meta;
    var keys;
    if (meta !== undefined) {
      if (!isPlainObject(meta)) return { error: '_meta 格式不正确' };
      if (meta.format !== BACKUP_FORMAT) return { error: '不是本系统的备份文件' };
      if (meta.version !== BACKUP_VERSION) {
        return { error: '备份版本 v' + U.esc(meta.version) + ' 不支持，当前为 v' + BACKUP_VERSION };
      }
      if (!Array.isArray(meta.categories) || !meta.categories.length) {
        return { error: '_meta.categories 缺失或为空' };
      }
      keys = meta.categories.slice();
    } else {
      keys = ['answers', 'wrong', 'exams', 'tasks'];
    }

    for (var i = 0; i < keys.length; i++) {
      var cat = backupCat(keys[i]);
      if (!cat) return { error: '包含未知的数据类别：' + keys[i] };
      if (!validBackupValue(cat, data[keys[i]])) return { error: '字段格式不正确：' + keys[i] };
    }
    return { data: data, keys: keys, meta: meta };
  }

  function importBackup(text) {
    var parsed = parseBackup(text);
    if (parsed.error) { RK.toast('导入失败：' + parsed.error); return; }

    var counts = backupCounts(parsed.data, parsed.keys);
    var summary = counts.map(function (c) { return c.label + ' ' + c.count + ' 条'; }).join(' · ');
    var exportedAt = (parsed.meta && parsed.meta.exportedAt) || parsed.data.exportedAt;
    var when = '';
    if (exportedAt) {
      var ts = Date.parse(exportedAt);
      if (!isNaN(ts)) when = U.fmtDateTime(ts);
    }
    var version = parsed.meta ? BACKUP_VERSION : 1;
    var html = '<p class="muted">备份中的 ' + counts.length + ' 类数据将覆盖本机对应内容；' +
      '未包含的类别保持本机不变，覆盖后不可撤销。</p>' +
      '<p>' + U.esc(summary) + '</p>' +
      (when ? '<p class="dim" style="font-size:12px">导出时间：' + U.esc(when) +
        ' · 版本 v' + version + '</p>' : '');

    RK.modal({
      title: '确认导入备份？',
      html: html,
      okText: '覆盖导入',
      onOk: function () {
        var originals = {};
        var failed = '';
        try {
          parsed.keys.forEach(function (key) {
            var cat = backupCat(key);
            originals[key] = RK.store.get(cat.store, cat.type === 'array' ? [] : {});
            RK.store.set(cat.store, parsed.data[key]);
          });
          parsed.keys.forEach(function (key) {
            var cat = backupCat(key);
            if (JSON.stringify(RK.store.get(cat.store, null)) !== JSON.stringify(parsed.data[key])) {
              failed = cat.label;
            }
          });
        } catch (e) { failed = e && e.message ? e.message : '写入异常'; }

        if (failed) {
          Object.keys(originals).forEach(function (key) {
            RK.store.set(backupCat(key).store, originals[key]);
          });
          RK.toast('导入失败：' + failed + ' 未能写入，已还原本机数据');
          return false;
        }
        RK.toast('已导入 ' + parsed.keys.length + ' 类数据');
        RK.router.render();
        return true;
      }
    });
  }

  /* 错题本标签：复用成绩分析 stats-tabs 样式；两个面板常驻 DOM，切换只改可见性 */
  function renderReviewTabs() {
    var realOn = reviewTab === 'real';
    return '<div class="stats-tabs mt-16" role="tablist" aria-label="错题本分类">' +
      '<button type="button" class="stats-tab' + (realOn ? ' active' : '') +
      '" data-review-tab="real" role="tab" aria-selected="' + realOn +
      '" aria-controls="review-panel-real">真题错题</button>' +
      '<button type="button" class="stats-tab' + (realOn ? '' : ' active') +
      '" data-review-tab="mock" role="tab" aria-selected="' + !realOn +
      '" aria-controls="review-panel-mock">模拟题错题</button>' +
      '</div>';
  }

  /* 标签维度独立统计：真题读 rk_sd_real_wrong，模拟题读 rk_sd_wrong。
   * 五个维度共用同一组分母（本标签有效错题数）；题号已不在题库的孤儿记录不计入，
   * 保证统计与列表一致；切换标签只换数据源，不改口径，故两组可直接对比。
   * 时间维度基于每题最后一次答错时间 ts，是存量结构视角，不是逐次新增趋势。
   */
  function reviewStatsData(kind) {
    var isReal = kind === 'real';
    var wrong = isReal ? RK.realRecord.validWrongAll() : RK.record.validWrongAll();
    var ids = Object.keys(wrong);
    var causes = {}, modules = {}, status = {};
    var tiers = [0, 0, 0];
    var times = [0, 0, 0, 0];
    var now = Date.now();
    var week = 7 * 86400000, month = 30 * 86400000;

    ids.forEach(function (id) {
      var w = wrong[id];
      var c = w.cause || '未归因';
      causes[c] = (causes[c] || 0) + 1;

      var q = isReal ? RK.real.get(id) : RK.getQuestion(id);
      var m = q ? RK.moduleName(q.module) : 'unknown';
      modules[m] = (modules[m] || 0) + 1;

      var st = isReal ? RK.real.STAGE_LABELS[RK.real.stageOf(w)] : (w.resolved ? '已掌握' : '待攻克');
      status[st] = (status[st] || 0) + 1;

      var n = Math.max(1, Number(w.count) || 1);
      tiers[n === 1 ? 0 : n <= 3 ? 1 : 2] += 1;

      var ts = Number(w.ts);
      if (!ts || !isFinite(ts)) {
        times[3] += 1;
      } else {
        var age = now - ts;
        if (age <= week) times[0] += 1;
        else if (age <= month) times[1] += 1;
        else times[2] += 1;
      }
    });

    return { total: ids.length, causes: causes, modules: modules, status: status, tiers: tiers, times: times };
  }

  function renderReviewStats(kind) {
    var d = reviewStatsData(kind);
    var isReal = kind === 'real';
    var label = isReal ? '真题' : '模拟题';
    var source = isReal ? 'rk_sd_real_wrong' : 'rk_sd_wrong';
    var groupTitle = label + '错题（' + d.total + '）';

    var h = '<div class="card mt-16" id="review-stats-' + kind + '">';
    h += '<div class="card-head"><h2>错题统计 · ' + label + '</h2>' +
      '<span class="hint">数据源：' + source + ' · ' + d.total + ' 题 · 随错题增删、错因与状态修改实时重算</span></div>';
    h += '<p class="dim" style="font-size:12.5px;line-height:1.75;margin:0 0 12px">' +
      '口径：各维度分母均为本标签错题数（' + d.total + '）；两个标签共用同一套维度定义、各自独立计算，不混算。</p>';
    h += '<h3 style="font-size:14px;margin:4px 0 8px">错因统计</h3>';
    h += '<div class="stat-grid">';
    h += '<div class="stat-group"><h3>' + groupTitle + '</h3>' +
      '<div class="dim" style="font-size:12px;margin-bottom:6px">按错因</div>' +
      statBars(d.causes, d.total, '暂无错题') +
      '<div class="dim" style="font-size:12px;margin:10px 0 6px">按模块</div>' +
      statBars(d.modules, d.total, '暂无错题') + '</div>';
    h += '<div class="stat-group"><h3>复习 / 掌握状态（' + d.total + '）</h3>' +
      '<div class="dim" style="font-size:12px;margin-bottom:6px">' +
      (isReal ? '真题三态：待复习 / 复习中 / 已掌握' : '待攻克 / 已掌握') + '</div>' +
      statBars(d.status, d.total, '暂无错题') + '</div>';
    h += '</div>';

    h += '<div class="grid grid-2 stats-chart-grid mt-16">';
    h += '<div class="card" style="box-shadow:none;background:var(--surface-2)">' +
      '<div class="card-head"><h2>错误次数分层</h2><span class="hint">按 count 累计答错次数</span></div>' +
      '<div class="chart-wrap"><canvas class="chart" id="review-count-' + kind + '"></canvas></div>' +
      '<div class="dim mt-8" style="font-size:12px">1 次 / 2-3 次 / 4+ 次；按每题累计答错次数分档，反映顽固错题占比。</div></div>';
    h += '<div class="card" style="box-shadow:none;background:var(--surface-2)">' +
      '<div class="card-head"><h2>最近答错时间分布</h2><span class="hint">按 ts 存量分桶</span></div>' +
      '<div class="chart-wrap"><canvas class="chart" id="review-time-' + kind + '"></canvas></div>' +
      '<div class="dim mt-8" style="font-size:12px">按每题最后一次答错时间分桶；存量结构视角，不是逐次新增趋势。无时间多为旧记录或导入数据。</div></div>';
    h += '</div>';

    return h + '</div>';
  }

  /* 隐藏面板里的 canvas 宽度为 0，只画当前可见标签的两张图；切标签时再补画 */
  function mountReviewStats(el) {
    var d = reviewStatsData(reviewTab);
    var count = el.querySelector('#review-count-' + reviewTab);
    if (count) {
      RK.drawBars(count, [
        { label: '1 次', value: d.tiers[0] },
        { label: '2-3 次', value: d.tiers[1] },
        { label: '4+ 次', value: d.tiers[2] }
      ], { height: 200 });
    }
    var time = el.querySelector('#review-time-' + reviewTab);
    if (time) {
      RK.drawBars(time, [
        { label: '近 7 天', value: d.times[0] },
        { label: '近 30 天', value: d.times[1] },
        { label: '30 天前', value: d.times[2] },
        { label: '无时间', value: d.times[3] }
      ], { height: 200 });
    }
  }

  /* 错因 / 结论落库后只替换当前标签的统计卡，不整页重渲染，避免收起已展开的详情 */
  function refreshReviewStats(el) {
    var old = el.querySelector('#review-stats-' + reviewTab);
    if (!old || !old.parentNode) return;
    var box = document.createElement('div');
    box.innerHTML = renderReviewStats(reviewTab);
    var fresh = box.firstChild;
    if (!fresh) return;
    old.parentNode.replaceChild(fresh, old);
    mountReviewStats(el);
  }

  /* ============================ 错题本 ============================ */
  RK.router.add('review', {
    title: '错题本',
    sub: '真题 / 模拟题分类浏览：真题错题重点管理（错因 + 建议 + 三态复习），模拟题错题沿用原流程',
    render: function () {
      /* 只读取题库中仍存在的错题：题库删改后的孤儿记录全部隐藏，
       * 使 KPI、统计卡与列表共用同一分母，清空后同步归零 */
      var wrong = RK.record.validWrongAll();
      var ids = Object.keys(wrong);
      var unresolved = ids.filter(function (id) { return !wrong[id].resolved; });
      var resolved = ids.filter(function (id) { return wrong[id].resolved; });
      var realWrong = RK.realRecord.validWrongAll();
      var realStats = RK.realRecord.stats();

      var h = renderBrushCard();
      h += renderReviewTabs();

      /* ---------- 标签页一：真题错题（置顶、独立存储、重点管理） ---------- */
      h += '<section id="review-panel-real" role="tabpanel" aria-label="真题错题"' +
        (reviewTab === 'real' ? '' : ' hidden') + '>';
      h += '<div class="card mt-16" id="real-wrong-top"><div class="card-head"><h2>真题错题 · 重点管理</h2>' +
        '<div class="row-wrap" style="justify-content:flex-end">' +
        '<a class="btn btn-sm btn-soft" href="#/real?w=1">重做待复习真题</a>' +
        '<a class="btn btn-sm btn-ghost" href="#/real">回真题题库</a></div></div>';
      h += '<p class="dim" style="font-size:12.5px;line-height:1.75;margin-bottom:10px">' +
        '真题优先级高于自编模拟题，故置顶展示。作答仍独立存 `rk_sd_real_wrong`，作为 v2 备份的 `realWrong` 类别单独导出；' +
        '错因、结论建议与复习状态随真题记录保存，两组错题互不混算。</p>';
      h += '<div class="grid grid-4">' +
        '<div class="kpi"><span class="kpi-label">待复习</span><span class="kpi-value">' + realStats.stages.todo + ' <small>题</small></span></div>' +
        '<div class="kpi"><span class="kpi-label">复习中</span><span class="kpi-value">' + realStats.stages.doing + ' <small>题</small></span></div>' +
        '<div class="kpi"><span class="kpi-label">已掌握</span><span class="kpi-value">' + realStats.stages.done + ' <small>题</small></span></div>' +
        '<div class="kpi"><span class="kpi-label">真题合计</span><span class="kpi-value">' + realStats.total + ' <small>题</small></span></div>' +
        '</div>';

      h += '<div class="row-wrap mt-16" style="gap:8px"><span class="dim" style="font-size:12.5px">筛选</span>' +
        '<div class="seg" id="real-stage-filter">';
      [['all', '全部'], ['todo', '待复习'], ['doing', '复习中'], ['done', '已掌握']].forEach(function (pair) {
        h += '<button type="button" class="seg-btn' + (realFilter.stage === pair[0] ? ' is-on' : '') +
          '" data-filter-stage="' + pair[0] + '">' + pair[1] + '</button>';
      });
      h += '</div><span class="dim" style="font-size:12.5px">答错次数</span>' +
        '<div class="seg" id="real-count-filter">';
      REAL_COUNT_TIERS.forEach(function (tier) {
        h += '<button type="button" class="seg-btn' + (realFilter.countTier === tier.key ? ' is-on' : '') +
          '" data-filter-count="' + tier.key + '">' + tier.label + '</button>';
      });
      h += '</div>' + causeSelectHtml(realStats);
      if (realFilter.stage !== 'all' || realFilter.countTier !== 'all' || realFilter.cause !== 'all') {
        h += '<button type="button" class="btn btn-sm btn-ghost" data-filter-reset>清空筛选</button>';
      }
      h += '</div>';

      var realList = [];
      var realTotals = {};
      Object.keys(realWrong).forEach(function (id) {
        var q = RK.real.get(id);
        if (!q) return;
        var st = RK.real.stageOf(realWrong[id]);
        if (realFilter.stage !== 'all' && st !== realFilter.stage) return;
        if (realFilter.countTier !== 'all' && realCountTierOf(realWrong[id].count) !== realFilter.countTier) return;
        if (realFilter.cause !== 'all' && (realWrong[id].cause || '未归因') !== realFilter.cause) return;
        realList.push({ q: q, info: realWrong[id], stage: st });
        realTotals[q.module] = (realTotals[q.module] || 0) + 1;
      });
      var realShown = realList.length;
      var realPage = pageSlice('real', realShown);

      if (!realStats.total) {
        h += RK.ui.empty('暂无真题错题。到「真题题库」做一套卷，答错的题会自动收录到这里。');
      } else if (!realShown) {
        h += RK.ui.empty('当前筛选没有匹配题目，点「清空筛选」查看全部。');
      } else {
        h += pagerHtml('real', realShown, '真题错题');
        var realGroups = {};
        realList.slice(realPage.start, realPage.end).forEach(function (item) {
          (realGroups[item.q.module] = realGroups[item.q.module] || []).push(item);
        });
        Object.keys(realGroups).forEach(function (key) {
          var list = realGroups[key];
          h += '<div class="point-block"><h4><i class="dot" style="background:' + RK.moduleColor(key) + '"></i> ' +
            U.esc(RK.moduleName(key)) + '（本页 ' + list.length + ' / 共 ' + realTotals[key] + '）</h4>';
          list.forEach(function (item) {
            var q = item.q;
            var info = item.info;
            var d = choiceDisplay(q, info);
            var opts = d.opts;
            var answerIdx = d.answerIdx;
            var pickedIdx = d.pickedIdx;
            var ex = RK.real.explanationFor(q);
            h += '<details style="border-bottom:1px solid var(--border);padding:8px 0">' +
              '<summary style="cursor:pointer;font-size:13.5px">' + U.esc(q.stem.slice(0, 58)) + '… ' +
              '<span class="badge badge-plain">真题 · 原题 ' + U.esc(q.no) + '</span>' +
              (q.group > 1 ? '<span class="badge badge-plain">第 ' + q.blank + ' / ' + q.group + ' 空</span>' : '') +
              '<span class="badge badge-bad">错 ' + U.esc(info.count || 0) + ' 次</span>' +
              '<span class="badge badge-ok" data-stage-badge>' + U.esc(RK.real.STAGE_LABELS[item.stage]) + '</span>' +
              '<span class="badge ' + (info.cause ? 'badge-warn' : 'badge-plain') + '" data-cause-badge>' +
              U.esc(info.cause || '未归因') + '</span></summary>' +
              '<div class="q-stem mt-8" style="font-size:13.5px">' + renderStem(q) + '</div>' +
              (RK.favorites ? RK.favorites.buttons(q.id) : '') +
              RK.media.renderBlocks(q) +
              '<div class="row-wrap mt-8 tag-row">' +
              '<span class="badge badge-plain">' + U.esc(RK.moduleName(q.module)) + '</span>' +
              '<span class="badge badge-plain">' + U.esc(q.year || '未知') + ' 年</span>' +
              (q.paper && RK.real.paperMap[q.paper] ? '<span class="badge badge-plain">' + U.esc(RK.real.paperMap[q.paper].label) + '</span>' : '') +
              '</div>' +
              optionsHint(q) +
              '<div class="opts">';
            opts.forEach(function (opt, i) {
              var cls = 'opt is-dim';
              if (i === answerIdx) cls = 'opt is-correct';
              else if (i === pickedIdx) cls = 'opt is-wrong';
              h += '<div class="' + cls + '"><span class="opt-key">' + LETTERS[i] + '</span>' + RK.media.optionInner(opt) + '</div>';
            });
            h += '</div>';
            h += '<div class="explain"><div class="ex-title ok">正确答案 ' + U.esc(ex.answer) + '</div>' +
              '<div class="ex-sec"><span class="ex-label">解题思路</span><span>' + U.esc(ex.idea) + '</span></div>' +
              '<div class="ex-sec"><span class="ex-label">推导过程</span><span>' + U.esc(ex.derivation) + '</span></div>' +
              (ex.points ? '<div class="ex-sec"><span class="ex-label">关键知识点</span><span>' + U.esc(ex.points) + '</span></div>' : '') +
              (ex.pitfalls ? '<div class="ex-sec"><span class="ex-label">易错点</span><span>' + U.esc(ex.pitfalls) + '</span></div>' : '') +
              '<div class="ex-source">解析来源：' + U.esc(ex.source) + '</div></div>';
            h += realNoteRow(q.id, info);
            h += stageRow(q.id, item.stage);
            h += '<div class="dim mt-8" style="font-size:12px">' + U.esc(brushInfo(info)) + '</div>';
            h += '<div class="row mt-8"><a class="btn btn-sm btn-ghost" href="#/real?q=' + encodeURIComponent(q.id) + '">单题重做</a>' +
              '<a class="btn btn-sm btn-ghost" href="#/knowledge?m=' + encodeURIComponent(q.module) + '">看该模块要点</a>' +
              '<button class="btn btn-sm btn-ghost" data-remove-real="' + U.esc(q.id) + '">移除</button></div>';
            h += '</details>';
          });
          h += '</div>';
        });
        h += pagerHtml('real', realShown, '真题错题');
      }
      h += '</div>';
      h += renderReviewStats('real');
      h += '</section>';

      /* ---------- 标签页二：模拟题错题（原自编错题流程保留） ---------- */
      h += '<section id="review-panel-mock" role="tabpanel" aria-label="模拟题错题"' +
        (reviewTab === 'mock' ? '' : ' hidden') + '>';
      h += '<div class="grid grid-3 mt-16">' +
        '<div class="card"><div class="kpi"><span class="kpi-label">自编待攻克</span>' +
        '<span class="kpi-value">' + unresolved.length + ' <small>题</small></span></div></div>' +
        '<div class="card"><div class="kpi"><span class="kpi-label">自编已掌握</span>' +
        '<span class="kpi-value">' + resolved.length + ' <small>题</small></span></div></div>' +
        '<div class="card"><div class="kpi"><span class="kpi-label">自编收录</span>' +
        '<span class="kpi-value">' + ids.length + ' <small>题</small></span></div></div>' +
        '</div>';
      h += '<p class="dim" style="font-size:12.5px;line-height:1.75;margin:10px 0 0">' +
        '口径：刷题、阶段测评与模拟考试中答错的自编题；与「真题错题」分开存储、互不混算。' +
        '错因、结论与掌握状态沿用原流程。</p>';

      if (!ids.length) {
        h += '<div class="card mt-16">' + RK.ui.empty('模拟题错题本还是空的。先去刷题或做一套模拟考试，答错的题会自动收录。') +
          '<div class="row-wrap center mt-16" style="justify-content:center"><a class="btn" href="#/practice">去刷题</a>' +
          '<a class="btn btn-ghost" href="' + encodeURI('docs/05-错题周次归档.html') +
          '" target="_blank" rel="noopener">打开错题周次归档</a>' +
          '</div></div>';
        h += renderReviewStats('mock') + '</section>';
        return h;
      }

      var todoList = [];
      var todoTotals = {};
      unresolved.forEach(function (id) {
        var q = RK.getQuestion(id);
        if (!q) return;
        todoList.push({ q: q, info: wrong[id] });
        todoTotals[q.module] = (todoTotals[q.module] || 0) + 1;
      });
      var todoPage = pageSlice('mockTodo', todoList.length);

      h += '<div class="card mt-16"><div class="card-head"><h2>自编待攻克清单</h2>' +
        '<div class="row-wrap" style="justify-content:flex-end">' +
        '<a class="btn btn-sm btn-soft" href="#/practice?w=1">全部重做</a>' +
        '<a class="btn btn-sm btn-ghost" href="' + encodeURI('docs/05-错题周次归档.html') +
        '" target="_blank" rel="noopener">打开错题周次归档</a>' +
        '</div></div>';
      if (!todoList.length) {
        h += RK.ui.empty('自编待攻克清单已清空，保持住');
      } else {
        h += pagerHtml('mockTodo', todoList.length, '自编待攻克');
      }

      var todoGroups = {};
      todoList.slice(todoPage.start, todoPage.end).forEach(function (item) {
        (todoGroups[item.q.module] = todoGroups[item.q.module] || []).push(item);
      });
      Object.keys(todoGroups).forEach(function (key) {
        var list = todoGroups[key];
        h += '<div class="point-block"><h4><i class="dot" style="background:' + RK.moduleColor(key) + '"></i> ' +
          U.esc(RK.moduleName(key)) + '（本页 ' + list.length + ' / 共 ' + todoTotals[key] + '）</h4>';
        list.forEach(function (item) {
          var q = item.q;
          var info = item.info;
          var d = choiceDisplay(q, info);
          var opts = d.opts;
          var answerIdx = d.answerIdx;
          var pickedIdx = d.pickedIdx;
          h += '<details style="border-bottom:1px solid var(--border);padding:8px 0">' +
            '<summary style="cursor:pointer;font-size:13.5px">' + U.esc(q.stem.slice(0, 58)) + '… ' +
            '<span class="badge badge-bad">错 ' + info.count + ' 次</span>' +
            '<span class="badge ' + (info.cause ? 'badge-warn' : 'badge-plain') + '" data-cause-badge>' +
            U.esc(info.cause || '未归因') + '</span></summary>' +
            '<div class="q-stem mt-8" style="font-size:13.5px">' + U.esc(q.stem) + '</div>' +
            (RK.favorites ? RK.favorites.buttons(q.id) : '') +
            RK.media.renderBlocks(q) +
            '<div class="opts">';
          opts.forEach(function (opt, i) {
            var cls = 'opt is-dim';
            if (i === answerIdx) cls = 'opt is-correct';
            else if (i === pickedIdx) cls = 'opt is-wrong';
            h += '<div class="' + cls + '"><span class="opt-key">' + LETTERS[i] + '</span>' + RK.media.optionInner(opt) + '</div>';
          });
          h += '</div>';
          h += '<div class="explain"><div class="ex-title ok">正确答案 ' + LETTERS[answerIdx] + '</div>' + U.esc(q.explanation) + '</div>';
          h += noteRow(q.id, info);
          h += '<div class="dim mt-8" style="font-size:12px">' + U.esc(brushInfo(info)) + '</div>';
          h += '<div class="row mt-8"><a class="btn btn-sm btn-ghost" href="#/knowledge?m=' + q.module + '">看该模块要点</a>' +
            '<button class="btn btn-sm btn-ghost" data-master="' + U.esc(q.id) + '">标记已掌握</button>' +
            '<button class="btn btn-sm btn-ghost" data-remove="' + q.id + '">移除</button></div>';
          h += '</details>';
        });
        h += '</div>';
      });
      if (todoList.length) h += pagerHtml('mockTodo', todoList.length, '自编待攻克');
      h += '</div>';

      var doneList = [];
      resolved.forEach(function (id) {
        var q = RK.getQuestion(id);
        if (q) doneList.push({ q: q, info: wrong[id] });
      });
      var donePage = pageSlice('mockDone', doneList.length);

      if (doneList.length) {
        h += '<div class="card mt-16"><div class="card-head"><h2>自编已掌握</h2>' +
          '<span class="hint">答对后自动标记，可再次移除</span></div>';
        h += pagerHtml('mockDone', doneList.length, '自编已掌握');
        doneList.slice(donePage.start, donePage.end).forEach(function (item) {
          var q = item.q;
          h += '<div class="task"><span class="task-text">' + U.esc(q.stem.slice(0, 60)) + '… <span class="dim">(' + q.id + ')</span></span>' +
            '<span class="badge badge-ok">已掌握</span>' +
            '<span class="dim mono" style="font-size:11.5px">' + U.esc(brushInfo(item.info)) + '</span>' +
            '<button class="btn btn-sm btn-ghost" data-unmaster="' + U.esc(q.id) + '">重新加入复习</button>' +
            '<button class="btn btn-sm btn-ghost" data-remove="' + q.id + '">移除</button></div>';
        });
        h += pagerHtml('mockDone', doneList.length, '自编已掌握');
        h += '</div>';
      }
      h += renderReviewStats('mock') + '</section>';

      return h;
    },
    mount: function (el) {
      Array.prototype.forEach.call(el.querySelectorAll('[data-review-tab]'), function (btn) {
        btn.addEventListener('click', function () {
          var next = btn.getAttribute('data-review-tab');
          if (next === reviewTab) return;
          reviewTab = next;
          Array.prototype.forEach.call(el.querySelectorAll('[data-review-tab]'), function (tab) {
            var on = tab.getAttribute('data-review-tab') === reviewTab;
            tab.classList.toggle('active', on);
            tab.setAttribute('aria-selected', on ? 'true' : 'false');
          });
          var realPanel = el.querySelector('#review-panel-real');
          var mockPanel = el.querySelector('#review-panel-mock');
          if (realPanel) realPanel.hidden = reviewTab !== 'real';
          if (mockPanel) mockPanel.hidden = reviewTab !== 'mock';
          mountReviewStats(el);
        });
      });

      function closeCauseMenu() {
        var wrap = el.querySelector('[data-cause-select]');
        if (!wrap) return;
        wrap.classList.remove('is-open');
        var toggle = wrap.querySelector('[data-cause-toggle]');
        if (toggle) toggle.setAttribute('aria-expanded', 'false');
      }
      function onDocClick(e) {
        var wrap = el.querySelector('[data-cause-select]');
        if (!wrap || !wrap.classList.contains('is-open')) return;
        if (e.target && e.target.closest && e.target.closest('[data-cause-select]')) return;
        closeCauseMenu();
      }
      function onKeyDown(e) {
        if (e.key === 'Escape' || e.keyCode === 27) closeCauseMenu();
      }
      document.addEventListener('click', onDocClick);
      document.addEventListener('keydown', onKeyDown);

      el.addEventListener('click', function (e) {
        /* 分页：每页条数 / 页码 / 上一页下一页，切条数回到第 1 页 */
        var pg = e.target.closest('[data-pg-size], [data-pg-page], [data-pg-step]');
        if (pg) {
          var key = pg.getAttribute('data-pg-key');
          var ps = pageState[key];
          if (!ps) return;
          if (pg.hasAttribute('data-pg-size')) {
            ps.size = Number(pg.getAttribute('data-pg-size')) || 20;
            ps.page = 1;
          } else if (pg.hasAttribute('data-pg-page')) {
            ps.page = Number(pg.getAttribute('data-pg-page')) || 1;
          } else {
            ps.page += Number(pg.getAttribute('data-pg-step')) || 0;
          }
          RK.router.render();
          return;
        }

        /* 错因自定义下拉：展开 / 收起 */
        var toggle = e.target.closest('[data-cause-toggle]');
        if (toggle) {
          var wrap = toggle.closest('[data-cause-select]');
          var open = !wrap.classList.contains('is-open');
          wrap.classList.toggle('is-open', open);
          toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
          return;
        }
        var causeOpt = e.target.closest('[data-cause-value]');
        if (causeOpt) {
          realFilter.cause = causeOpt.getAttribute('data-cause-value') || 'all';
          pageState.real.page = 1;
          RK.router.render();
          return;
        }

        /* 真题筛选：三态快捷切换 */
        var fs = e.target.closest('[data-filter-stage]');
        if (fs) {
          realFilter.stage = fs.getAttribute('data-filter-stage');
          pageState.real.page = 1;
          RK.router.render();
          return;
        }
        /* 真题筛选：答错次数分档 */
        var fc = e.target.closest('[data-filter-count]');
        if (fc) {
          realFilter.countTier = fc.getAttribute('data-filter-count') || 'all';
          pageState.real.page = 1;
          RK.router.render();
          return;
        }
        if (e.target.closest('[data-filter-reset]')) {
          realFilter.stage = 'all';
          realFilter.countTier = 'all';
          realFilter.cause = 'all';
          pageState.real.page = 1;
          RK.router.render();
          return;
        }

        /* 真题三态复习标记：手动切换即落库 */
        var st = e.target.closest('[data-stage]');
        if (st) {
          var sid = st.getAttribute('data-qid');
          var sv = st.getAttribute('data-stage');
          if (RK.realRecord.setNote(sid, { stage: sv })) {
            RK.toast('复习状态：' + RK.real.STAGE_LABELS[sv]);
            RK.router.render();
          }
          return;
        }

        var rr = e.target.closest('[data-remove-real]');
        if (rr) {
          RK.realRecord.removeWrong(rr.getAttribute('data-remove-real'));
          RK.toast('已从真题错题移除');
          RK.router.render();
          return;
        }

        /* 回刷规则切换：保存后立即重算到期与统计 */
        var bm = e.target.closest('[data-brush-mode]');
        if (bm) {
          var mode = bm.getAttribute('data-brush-mode');
          var dayInput = el.querySelector('[data-brush-days]');
          RK.brush.setRule(mode, dayInput && dayInput.value);
          RK.toast('回刷规则：' + RK.brush.modeLabel(mode));
          RK.router.render();
          return;
        }

        /* 自编题：手动标记已掌握 / 重新加入复习队列 */
        var mb = e.target.closest('[data-master]');
        if (mb) {
          if (RK.record.setMastered(mb.getAttribute('data-master'), true)) {
            RK.toast('已标记为已掌握，并加入回刷队列');
            RK.router.render();
          }
          return;
        }
        var ub = e.target.closest('[data-unmaster]');
        if (ub) {
          if (RK.record.setMastered(ub.getAttribute('data-unmaster'), false)) {
            RK.toast('已退回待攻克，重新加入复习队列');
            RK.router.render();
          }
          return;
        }

        var btn = e.target.closest('[data-remove]');
        if (!btn) return;
        RK.record.removeWrong(btn.getAttribute('data-remove'));
        RK.toast('已从错题本移除');
        RK.router.render();
      });

      /* 错因 / 结论：change 时落库，不打断输入 */
      el.addEventListener('change', function (e) {
        var bd = e.target.closest('[data-brush-days]');
        if (bd) {
          var rule = RK.brush.rule();
          var n = Number(bd.value);
          if (!n || n < 1 || n > 365 || Math.round(n) !== n) {
            RK.toast('间隔天数需为 1—365 的整数');
            bd.value = rule.days;
            return;
          }
          RK.brush.setRule(rule.mode, n);
          RK.toast('固定间隔：' + RK.brush.rule().days + ' 天');
          RK.router.render();
          return;
        }
        var field = e.target.closest('[data-note]');
        if (!field) return;
        var qid = field.getAttribute('data-qid');
        var kind = field.getAttribute('data-note');
        var value = String(field.value || '').trim();

        if (field.getAttribute('data-note-src') === 'real') {
          var patch = {};
          patch[kind] = value;
          RK.realRecord.setNote(qid, patch);
          var box = e.target.closest('details');
          if (kind === 'cause' && box) {
            var badge = box.querySelector('[data-cause-badge]');
            if (badge) {
              badge.textContent = value || '未归因';
              badge.className = 'badge ' + (value ? 'badge-warn' : 'badge-plain');
            }
            var adviceBox = box.querySelector('[data-advice]');
            if (adviceBox) {
              adviceBox.innerHTML = value ?
                '<span class="ex-label">结论建议</span><span>' + U.esc(RK.causeAdvice(value)) + '</span>' :
                '<span class="dim">选择错因后自动生成一条可执行的结论建议；上面的自由结论可覆盖它。</span>';
            }
            RK.toast(value ? '真题错因已记录：' + value : '已清除真题错因');
          } else {
            RK.toast(value ? '真题结论已保存' : '已清除真题结论');
          }
          refreshReviewStats(el);
          return;
        }

        var selfPatch = {};
        selfPatch[kind] = value;
        RK.record.setNote(qid, selfPatch);
        if (kind === 'cause') {
          var sBadge = e.target.closest('details');
          sBadge = sBadge && sBadge.querySelector('[data-cause-badge]');
          if (sBadge) {
            sBadge.textContent = value || '未归因';
            sBadge.className = 'badge ' + (value ? 'badge-warn' : 'badge-plain');
          }
          RK.toast(value ? '错因已记录：' + value : '已清除错因');
        } else {
          RK.toast(value ? '结论已保存' : '已清除结论');
        }
        refreshReviewStats(el);
      });

      mountReviewStats(el);

      return function () {
        document.removeEventListener('click', onDocClick);
        document.removeEventListener('keydown', onKeyDown);
      };
    }
  });

  /* ---------------- 真题成绩分析：独立统计，不混入 exams ----------------
   * 一条记录 = 一次完成的真题练习；筛选只在内存，不落盘。
   */
  var rsFilter = { years: [], types: [], modules: [], mode: '', range: 'all' };

  function rsYears() {
    var out = [];
    (RK.real.papers || []).forEach(function (p) {
      if (p.count && out.indexOf(p.year) < 0) out.push(p.year);
    });
    return out.sort(function (a, b) { return b - a; });
  }

  function rsPaperTypes() {
    var out = [];
    (RK.real.papers || []).forEach(function (p) {
      if (p.count && out.indexOf(p.paperType) < 0) out.push(p.paperType);
    });
    return out;
  }

  function rsFiltered() {
    var span = rsFilter.range === '7d' ? 7 * 86400000 : rsFilter.range === '30d' ? 30 * 86400000 : 0;
    var now = Date.now();
    return RK.realRecord.scoresAll().filter(function (r) {
      if (span && !(r.ts && r.ts >= now - span)) return false;
      if (rsFilter.mode && r.mode !== rsFilter.mode) return false;
      var f = r.filter || {};
      if (rsFilter.years.length && !(f.years || []).some(function (y) { return rsFilter.years.indexOf(y) >= 0; })) return false;
      if (rsFilter.types.length && !(f.paperTypes || []).some(function (t) { return rsFilter.types.indexOf(t) >= 0; })) return false;
      if (rsFilter.modules.length) {
        var mods = (r.byModule || []).map(function (m) { return m.key; });
        if (!mods.some(function (k) { return rsFilter.modules.indexOf(k) >= 0; })) return false;
      }
      return true;
    }).sort(function (a, b) { return a.ts - b.ts; });
  }

  /* 当前阶段目标分：按计划阶段日期取 58 / 62 / 66 / 70，考后取最后阶段 */
  function rsCurrentTarget() {
    var stages = (window.RK_PLAN && window.RK_PLAN.stages) || [];
    if (!stages.length) return 70;
    var now = Date.now();
    for (var i = 0; i < stages.length; i++) {
      var parts = String(stages[i].range || '').split('~');
      var start = Date.parse(parts[0] ? parts[0].trim() : '');
      var end = Date.parse(parts[1] ? parts[1].trim() : '');
      if (!isNaN(start) && !isNaN(end) && now >= start && now <= end) return stages[i].targetScore;
    }
    return stages[stages.length - 1].targetScore;
  }

  /* 历史累计：只读 real_answers，展示成绩功能上线前 / 未完成会话的逐题作答，不写 real_scores */
  function rsHistoryCumulative() {
    var answers = RK.realRecord.answersAll();
    var total = 0, correct = 0, covered = 0, lastTs = 0;
    Object.keys(answers).forEach(function (id) {
      var a = answers[id] || {};
      var right = a.right || 0;
      var wrong = a.wrong || 0;
      if (right + wrong <= 0) return;
      covered += 1;
      total += right + wrong;
      correct += right;
      if (a.ts && a.ts > lastTs) lastTs = a.ts;
    });
    return { total: total, correct: correct, covered: covered, rate: total ? correct / total : null, lastTs: lastTs };
  }

  function rsAdvice() {
    var mastery = RK.real.mastery();
    var wrong = RK.realRecord.wrongAll();
    var pending = {};
    var causeCount = {};
    Object.keys(wrong).forEach(function (id) {
      var q = RK.real.qIndex[id];
      if (!q || !q.module) return;
      if (RK.real.stageOf(wrong[id]) !== 'done') pending[q.module] = (pending[q.module] || 0) + 1;
      var k = q.module + '|' + (wrong[id].cause || '未归因');
      causeCount[k] = (causeCount[k] || 0) + 1;
    });

    var weak = RK.MODULES.map(function (m) {
      var s = mastery[m.key] || { rate: null, total: 0 };
      return { key: m.key, name: m.name, weight: m.weight, rate: s.rate, total: s.total, pending: pending[m.key] || 0 };
    }).filter(function (x) {
      return x.rate !== null && x.rate < 0.60 && x.total >= 3;
    }).sort(function (a, b) { return a.rate - b.rate; });

    weak.forEach(function (x) {
      var cause = '未归因', best = 0;
      Object.keys(causeCount).forEach(function (k) {
        if (k.indexOf(x.key + '|') !== 0 || causeCount[k] <= best) return;
        best = causeCount[k];
        cause = k.slice(x.key.length + 1);
      });
      x.cause = cause;
    });

    var ranked = weak.slice().map(function (x) {
      return { key: x.key, name: x.name, score: x.weight * (1 - x.rate) + 0.5 * Math.min(x.pending, 5) };
    }).sort(function (a, b) { return b.score - a.score; }).slice(0, 3);

    var all = RK.realRecord.scoresAll();
    var last = all.length ? all[all.length - 1] : null;
    return {
      weak: weak.slice(0, 3),
      ranked: ranked,
      target: last ? Math.min(last.score + (last.score < 45 ? 5 : 3), rsCurrentTarget()) : null,
      modTargets: weak.slice(0, 3).map(function (x) {
        return { name: x.name, from: x.rate, to: Math.min(x.rate + 0.10, 0.80) };
      }),
      hasScores: !!last
    };
  }

  /* 下钻状态只在内存；按真题题目自带 topic 聚合累计正确率，与精要考点对照同源 */
  var rsDrill = null;

  function rsTopicDrill(moduleKey) {
    var answers = RK.realRecord.answersAll();
    var byTopic = {};
    Object.keys(answers).forEach(function (id) {
      var q = RK.real.qIndex[id];
      if (!q || q.module !== moduleKey) return;
      var a = answers[id] || {};
      var t = q.topic || '未标注考点';
      var row = byTopic[t] || (byTopic[t] = { topic: t, total: 0, correct: 0 });
      row.total += (a.right || 0) + (a.wrong || 0);
      row.correct += (a.right || 0);
    });
    return Object.keys(byTopic).map(function (k) {
      var r = byTopic[k];
      r.rate = r.total ? r.correct / r.total : null;
      return r;
    }).sort(function (a, b) { return (a.rate || 0) - (b.rate || 0); });
  }

  function rsSelect(label, attr, options) {
    /* 控件名为单数（year/type/module），状态字段为复数（years/types/modules） */
    var field = attr === 'year' ? 'years' : attr === 'type' ? 'types' : attr === 'module' ? 'modules' : attr;
    var current = attr === 'range' ? rsFilter.range : attr === 'mode' ? rsFilter.mode :
      (rsFilter[field] && rsFilter[field].length ? rsFilter[field][0] : '');
    var allOn = current === '' || current === 'all';
    var found = allOn;
    var h = '<label>' + label + ' <select data-rs="' + attr + '">' +
      '<option value=""' + (allOn ? ' selected' : '') + '>全部</option>';
    options.forEach(function (o) {
      var on = !allOn && String(o.value) === String(current);
      if (on) found = true;
      h += '<option value="' + U.esc(o.value) + '"' +
        (on ? ' selected' : '') + '>' + U.esc(o.label) + '</option>';
    });
    /* 当前筛选值不在可选列表中时补一项，避免筛选生效却看不到 */
    if (!found) {
      h += '<option value="' + U.esc(current) + '" selected>' + U.esc(current) + '</option>';
    }
    return h + '</select></label>';
  }

  function renderRealStats() {
    var scores = RK.realRecord.scoresAll();
    var list = rsFiltered();
    var adv = rsAdvice();
    var h = '<div class="card mt-16" id="real-stats">';
    h += '<div class="card-head"><h2>真题成绩分析</h2>' +
      '<span class="hint">每次完成练习记一条 · 与测评/模考成绩分开统计</span></div>';

    h += '<div class="rs-advice"><div class="rs-advice-title">复习建议 · 基于真题练习</div>';
    if (!adv.hasScores) {
      h += RK.ui.empty('完成一次真题练习后生成复习建议');
    } else if (!adv.weak.length) {
      h += '<div class="dim" style="font-size:12.5px">当前没有正确率低于 60%（且样本 ≥ 3 题）的薄弱模块，保持节奏。</div>';
    } else {
      h += '<div class="rs-advice-grid">';
      h += '<div><div class="rs-advice-sub">薄弱知识点</div>';
      adv.weak.forEach(function (x) {
        h += '<div class="rs-advice-row"><a href="#/real?m=' + encodeURIComponent(x.key) + '">' + U.esc(x.name) + '</a>' +
          '<span class="dim mono">' + U.pct(x.rate) + ' · ' + x.total + ' 题 · 主错因 ' + U.esc(x.cause) + '</span>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-drill="' + U.esc(x.key) + '">考点下钻</button></div>';
      });
      h += '</div><div><div class="rs-advice-sub">复习优先级</div>';
      adv.ranked.forEach(function (x, i) {
        h += '<div class="rs-advice-row"><span class="badge ' +
          (i === 0 ? 'badge-bad' : i === 1 ? 'badge-warn' : 'badge-plain') + '">' + (i + 1) + '</span>' +
          U.esc(x.name) + '<span class="dim mono">' + x.score.toFixed(1) + '</span></div>';
      });
      h += '</div><div><div class="rs-advice-sub">下次提升目标</div>';
      h += '<div class="rs-advice-row">折算分 <strong class="mono">' + adv.target + '</strong> / 75</div>';
      adv.modTargets.forEach(function (x) {
        h += '<div class="rs-advice-row">' + U.esc(x.name) +
          '<span class="mono">' + U.pct(x.from) + ' → ' + U.pct(x.to) + '</span></div>';
      });
      h += '</div></div>';
    }
    h += '</div>';

    var hist = rsHistoryCumulative();
    h += '<div class="card mt-16" style="box-shadow:none;background:var(--surface-2)">' +
      '<div class="card-head"><h2>历史累计（真题作答）</h2><span class="hint">逐题累计 · 不计入成绩与趋势</span></div>' +
      (hist.total ?
        '<div class="grid grid-4">' +
        '<div class="kpi"><span class="kpi-label">累计作答</span><span class="kpi-value">' + hist.total + ' <small>题次</small></span></div>' +
        '<div class="kpi"><span class="kpi-label">累计答对</span><span class="kpi-value">' + hist.correct + ' <small>题次</small></span></div>' +
        '<div class="kpi"><span class="kpi-label">累计正确率</span><span class="kpi-value">' + U.pct(hist.rate) + '</span></div>' +
        '<div class="kpi"><span class="kpi-label">最近作答</span><span class="kpi-value" style="font-size:16px">' +
          U.fmtDateTime(hist.lastTs) + '</span></div>' +
        '</div>' : RK.ui.empty('暂无真题作答记录')) +
      '<div class="dim mt-8" style="font-size:12px">只读 rk_sd_real_answers（含成绩功能上线前与未完成会话的逐题累计），不生成成绩记录、不进 KPI / 趋势；下方成绩统计仍只统计点过「完成练习，查看小结」的会话。</div>' +
      '</div>';

    if (rsDrill && RK.MODULE_MAP[rsDrill]) {
      var drillRows = rsTopicDrill(rsDrill);
      h += '<div class="rs-drill mt-8">';
      h += '<div class="row" style="justify-content:space-between">' +
        '<div class="rs-advice-sub">考点下钻 · ' + U.esc(RK.moduleName(rsDrill)) + '（按真题 topic 聚合）</div>' +
        '<button type="button" class="btn btn-sm btn-ghost" data-drill="">收起</button></div>';
      if (!drillRows.length) {
        h += RK.ui.empty('该模块暂无真题作答记录');
      } else {
        h += '<table class="table"><thead><tr><th>考点（topic）</th><th>作答</th><th>正确率</th><th>评价</th></tr></thead><tbody>';
        drillRows.forEach(function (x) {
          var rate = x.rate || 0;
          h += '<tr><td>' + U.esc(x.topic) + '</td>' +
            '<td class="mono">' + x.correct + ' / ' + x.total + '</td>' +
            '<td>' + RK.ui.bar(rate) + '<span class="dim" style="font-size:12px">' + U.pct(rate) + '</span></td>' +
            '<td>' + (rate < 0.6 ? RK.ui.badge('薄弱', 'badge-bad') :
              rate < 0.8 ? RK.ui.badge('待巩固', 'badge-warn') : RK.ui.badge('扎实', 'badge-ok')) + '</td></tr>';
        });
        h += '</tbody></table>';
      }
      h += '</div>';
    }

    var avg = scores.length ? scores.reduce(function (n, r) { return n + (r.rate || 0); }, 0) / scores.length : null;
    var best = scores.length ? Math.max.apply(null, scores.map(function (r) { return r.score || 0; })) : null;
    var latest = scores.length ? scores[scores.length - 1] : null;
    h += '<div class="grid grid-4 mt-16">' +
      '<div class="kpi"><span class="kpi-label">真题练习</span><span class="kpi-value">' + scores.length + ' <small>次</small></span></div>' +
      '<div class="kpi"><span class="kpi-label">平均得分率</span><span class="kpi-value">' + (avg === null ? '—' : U.pct(avg)) + '</span></div>' +
      '<div class="kpi"><span class="kpi-label">最近折算分</span><span class="kpi-value">' + (latest ? latest.score : '—') + ' <small>/ 75</small></span></div>' +
      '<div class="kpi"><span class="kpi-label">最高折算分</span><span class="kpi-value">' + (best === null ? '—' : best) + ' <small>/ 75</small></span></div>' +
      '</div>';

    h += '<div class="rs-filter mt-16" id="rs-filter">' +
      rsSelect('年份', 'year', rsYears().map(function (y) { return { value: y, label: y + ' 年' }; })) +
      rsSelect('卷型', 'type', rsPaperTypes().map(function (t) {
        return { value: t, label: RK.real.paperTypeLabel(t) };
      })) +
      rsSelect('模块', 'module', RK.MODULES.map(function (m) { return { value: m.key, label: m.short }; })) +
      rsSelect('模式', 'mode', [{ value: 'paper', label: '整卷' }, { value: 'custom', label: '自选' }]) +
      rsSelect('时间', 'range', [
        { value: '7d', label: '近 7 天' }, { value: '30d', label: '近 30 天' }
      ]) +
      '<button type="button" class="btn btn-sm btn-ghost" data-act="rs-clear">清空筛选</button></div>';
    var customCount = scores.filter(function (r) { return r.mode === 'custom'; }).length;
    h += '<div class="dim mt-8" style="font-size:12px">共 ' + scores.length + ' 条成绩：自选 ' + customCount +
      ' · 整卷 ' + (scores.length - customCount) + '。筛选同时作用于趋势图、分布图与记录表；模块雷达与模块柱状按全部真题作答累计，不受筛选影响。筛选不落盘，在当前页面会话内保留，刷新后重置。</div>';

    var legend = '<div class="rs-legend">' +
      (list.length >= 2 ? '<span><i style="background:#4c66f0"></i>真题（' + list.length + ' 次）</span>' : '') +
      '</div>';
    var trendReady = list.length >= 2;

    h += '<div class="grid grid-2 stats-chart-grid mt-16">';
    h += '<div class="card" style="box-shadow:none;background:var(--surface-2)">' +
      '<div class="card-head"><h2>真题成绩趋势</h2><span class="hint">折算 75 分 · 虚线 45 分</span></div>' +
      (trendReady ? legend + '<div class="chart-wrap"><canvas class="chart" id="rs-line"></canvas></div>' :
        RK.ui.empty('至少完成两次真题练习后显示趋势')) +
      '<div class="dim mt-8" style="font-size:12px">横轴为「第 N 次」练习，按时间升序等距铺开，不代表同一日期。</div></div>';
    h += '<div class="card" style="box-shadow:none;background:var(--surface-2)">' +
      '<div class="card-head"><h2>模块掌握度雷达</h2><span class="hint">真题累计正确率 · 每圈 25%</span></div>' +
      '<div class="chart-wrap"><canvas class="chart" id="rs-radar"></canvas></div>' +
      '<div class="dim mt-8" style="font-size:12px">只读真题作答，与上方自编模块掌握度分开统计。</div></div>';
    h += '</div>';

    h += '<div class="grid grid-2 stats-chart-grid mt-16">';
    h += '<div class="card" style="box-shadow:none;background:var(--surface-2)">' +
      '<div class="card-head"><h2>模块得分率</h2><span class="hint">按正确率排序，便于精确比较</span></div>' +
      '<div class="chart-wrap"><canvas class="chart" id="rs-mod-bars"></canvas></div></div>';
    h += '<div class="card" style="box-shadow:none;background:var(--surface-2)">' +
      '<div class="card-head"><h2>得分率分布</h2><span class="hint">按筛选后的练习次数分档</span></div>' +
      '<div class="chart-wrap"><canvas class="chart" id="rs-dist"></canvas></div></div>';
    h += '</div>';

    h += '<div class="divider"></div><h3 style="font-size:14px;margin-bottom:8px">真题成绩记录 <span class="dim mono">' +
      list.length + ' / ' + scores.length + '</span></h3>';
    if (!list.length) {
      h += RK.ui.empty(scores.length ? '当前筛选条件下没有记录' : '还没有真题成绩记录，完成一次真题练习后自动生成');
    } else {
      var recordOrder = list.slice().reverse();
      var recordPage = pageSlice('statsReal', recordOrder.length);
      h += pagerHtml('statsReal', recordOrder.length, '真题成绩');
      h += '<table class="table"><thead><tr><th>日期</th><th>模式</th><th>年份 / 卷型</th><th>题量</th>' +
        '<th>答对</th><th>得分率</th><th>折算分</th><th>用时</th></tr></thead><tbody>';
      recordOrder.slice(recordPage.start, recordPage.end).forEach(function (r) {
        var f = r.filter || {};
        var src;
        if (r.paperKey) {
          src = paperLabelOf(r.paperKey);
        } else {
          var bits = [];
          if (f.years && f.years.length) bits.push(f.years.join('/') + ' 年');
          if (f.paperTypes && f.paperTypes.length) {
            bits.push(f.paperTypes.map(function (t) { return RK.real.paperTypeLabel(t); }).join('/'));
          }
          var mods = f.modules || [];
          if (mods.length) {
            var names = mods.map(function (k) { return RK.moduleName(k); });
            bits.push(names.length > 3 ? names.slice(0, 3).join('/') + ' 等 ' + names.length + ' 个模块' : names.join('/'));
          }
          if (f.n) bits.push(f.n + ' 题档');
          src = bits.length ? bits.join(' · ') : '自选';
        }
        h += '<tr><td class="dim nowrap">' + U.fmtDateTime(r.ts) + '</td>' +
          '<td class="dim">' + (r.mode === 'paper' ? '整卷' : '自选') + '</td>' +
          '<td>' + U.esc(src) + '</td>' +
          '<td class="mono">' + r.correct + ' / ' + r.answered + ' <span class="dim">(' + r.total + ')</span></td>' +
          '<td class="mono">' + r.correct + '</td>' +
          '<td>' + RK.ui.bar(r.rate) + '<span class="dim" style="font-size:12px">' + U.pct(r.rate) + '</span></td>' +
          '<td class="mono"><strong>' + r.score + '</strong></td>' +
          '<td class="dim">' + (r.usedSec === undefined || r.usedSec === null ? '—' : U.fmtDuration(r.usedSec)) + '</td></tr>';
      });
      h += '</tbody></table>';
      h += pagerHtml('statsReal', recordOrder.length, '真题成绩');
    }
    h += '</div>';
    return h;
  }

  function paperLabelOf(key) {
    var p = RK.real.paperMap[key];
    return p ? p.label : key;
  }

  function mountRealStats(el) {
    var list = rsFiltered();
    var line = el.querySelector('#rs-line');
    if (line && list.length >= 2) {
      RK.drawLine(line, [list.map(function (r) { return r.score; })], {
        max: 75, passLine: 45, height: 220
      });
    }

    var radar = el.querySelector('#rs-radar');
    if (radar) {
      var mastery = RK.real.mastery();
      RK.drawRadar(radar, RK.MODULES.map(function (m) {
        var s = mastery[m.key] || { rate: null };
        return { label: m.short, value: s.rate === null ? 0 : s.rate, color: m.color };
      }));
    }

    var modBars = el.querySelector('#rs-mod-bars');
    if (modBars) {
      var m2 = RK.real.mastery();
      var items = RK.MODULES.map(function (m) {
        return { label: m.short, value: m2[m.key].rate === null ? 0 : m2[m.key].rate, color: m.color };
      }).sort(function (a, b) { return b.value - a.value; });
      RK.drawBars(modBars, items, { max: 1, height: 200 });
    }

    var dist = el.querySelector('#rs-dist');
    if (dist) {
      var buckets = [0, 0, 0, 0];
      list.forEach(function (r) {
        var p = (r.rate || 0) * 100;
        buckets[p < 45 ? 0 : p < 60 ? 1 : p < 75 ? 2 : 3] += 1;
      });
      RK.drawBars(dist, [
        { label: '<45%', value: buckets[0] }, { label: '45~59%', value: buckets[1] },
        { label: '60~74%', value: buckets[2] }, { label: '≥75%', value: buckets[3] }
      ], { height: 200 });
    }

    var box = el.querySelector('#rs-filter');
    if (box) {
      Array.prototype.forEach.call(box.querySelectorAll('[data-rs]'), function (input) {
        input.addEventListener('change', function () {
          var key = input.getAttribute('data-rs');
          var val = input.value;
          if (key === 'range') rsFilter.range = val || 'all';
          else if (key === 'mode') rsFilter.mode = val;
          else {
            /* 控件名为单数（year/type/module），状态字段为复数 */
            var field = key === 'year' ? 'years' : key === 'type' ? 'types' : 'modules';
            rsFilter[field] = val ? [field === 'years' ? Number(val) : val] : [];
          }
          pageState.statsReal.page = 1;
          RK.router.render();
        });
      });
      var clearBtn = box.querySelector('[data-act="rs-clear"]');
      if (clearBtn) {
        clearBtn.addEventListener('click', function () {
          rsFilter = { years: [], types: [], modules: [], mode: '', range: 'all' };
          pageState.statsReal.page = 1;
          RK.router.render();
        });
      }
    }

    Array.prototype.forEach.call(el.querySelectorAll('[data-drill]'), function (btn) {
      btn.addEventListener('click', function () {
        rsDrill = btn.getAttribute('data-drill') || null;
        RK.router.render();
      });
    });
  }

  /* ---------------- 模拟题成绩分析：阶段测评 + 模考，不含真题与下午卷 ----------------
   * 一条记录 = 一次完成的测评/模考；筛选只在内存，不落盘。
   * 模块图只统计带 byModule 明细的记录，旧记录不会按整体得分率倒推。
   */
  var statsTab = 'real';
  var msFilter = { kinds: [], range: 'all', result: '' };
  var msDrill = null;

  function msRecords() {
    return RK.record.examsAll().filter(function (e) {
      return e.kind === 'stage' || e.kind === 'mock';
    }).sort(function (a, b) { return (a.ts || 0) - (b.ts || 0); });
  }

  function msRate(e) {
    return e.total ? (e.score || 0) / e.total : null;
  }

  function msScore(e) {
    return e.total ? Math.round((e.score || 0) / e.total * 75) : (e.score || 0);
  }

  function msPass(e) {
    return (e.score || 0) >= (e.passScore || 45);
  }

  function msKindLabel(kind) {
    return kind === 'stage' ? '阶段测评' : kind === 'mock' ? '模拟考试' : kind || '—';
  }

  function msFiltered() {
    var span = msFilter.range === '7d' ? 7 * 86400000 : msFilter.range === '30d' ? 30 * 86400000 : 0;
    var now = Date.now();
    return msRecords().filter(function (e) {
      if (span && !(e.ts && e.ts >= now - span)) return false;
      if (msFilter.kinds.length && msFilter.kinds.indexOf(e.kind) < 0) return false;
      if (msFilter.result === 'pass' && !msPass(e)) return false;
      if (msFilter.result === 'fail' && msPass(e)) return false;
      return true;
    });
  }

  function msMastery(list) {
    var out = {};
    var detailed = 0;
    RK.MODULES.forEach(function (m) {
      out[m.key] = { key: m.key, total: 0, right: 0, rate: null };
    });
    list.forEach(function (e) {
      var mods = e.byModule || [];
      if (!mods.length) return;
      detailed += 1;
      mods.forEach(function (s) {
        var row = out[s.key];
        if (!row) return;
        row.total += s.total || 0;
        row.right += s.right || 0;
      });
    });
    RK.MODULES.forEach(function (m) {
      var row = out[m.key];
      row.rate = row.total ? row.right / row.total : null;
    });
    return { byKey: out, detailed: detailed };
  }

  function msAdvice(list, info) {
    var weak = RK.MODULES.map(function (m) {
      var s = info.byKey[m.key];
      return { key: m.key, name: m.name, weight: m.weight, rate: s.rate, total: s.total };
    }).filter(function (x) {
      return x.rate !== null && x.rate < 0.60 && x.total >= 3;
    }).sort(function (a, b) { return a.rate - b.rate; });

    var ranked = weak.slice().map(function (x) {
      return { key: x.key, name: x.name, score: x.weight * (1 - x.rate) + 0.05 * Math.min(x.total, 10) };
    }).sort(function (a, b) { return b.score - a.score; }).slice(0, 3);

    var last = list.length ? list[list.length - 1] : null;
    var lastScore = last ? msScore(last) : 0;
    return {
      weak: weak.slice(0, 3),
      ranked: ranked,
      target: last ? Math.min(lastScore + (lastScore < 45 ? 5 : 3), rsCurrentTarget()) : null,
      modTargets: weak.slice(0, 3).map(function (x) {
        return { name: x.name, from: x.rate, to: Math.min(x.rate + 0.10, 0.80) };
      }),
      hasScores: !!last
    };
  }

  function msCumulative(list) {
    var total = 0, passed = 0, rateSum = 0, rateCount = 0, lastTs = 0;
    list.forEach(function (e) {
      total += 1;
      if (msPass(e)) passed += 1;
      var r = msRate(e);
      if (r !== null) { rateSum += r; rateCount += 1; }
      if (e.ts && e.ts > lastTs) lastTs = e.ts;
    });
    return { total: total, passed: passed, rate: rateCount ? rateSum / rateCount : null, lastTs: lastTs };
  }

  function msModuleRows(list, key) {
    var out = [];
    list.forEach(function (e) {
      var stat = null;
      (e.byModule || []).forEach(function (s) {
        if (s.key === key) stat = s;
      });
      if (!stat || !stat.total) return;
      out.push({
        ts: e.ts, name: e.name, kind: e.kind,
        right: stat.right || 0, total: stat.total,
        rate: (stat.right || 0) / stat.total
      });
    });
    return out.reverse();
  }

  function msSelect(label, attr, options) {
    var current = attr === 'range' ? msFilter.range : attr === 'result' ? msFilter.result :
      (msFilter.kinds.length ? msFilter.kinds[0] : '');
    var allOn = !current || current === 'all';
    var found = allOn;
    var h = '<label>' + label + ' <select data-ms="' + attr + '">' +
      '<option value=""' + (allOn ? ' selected' : '') + '>全部</option>';
    options.forEach(function (o) {
      var on = !allOn && String(o.value) === String(current);
      if (on) found = true;
      h += '<option value="' + U.esc(o.value) + '"' +
        (on ? ' selected' : '') + '>' + U.esc(o.label) + '</option>';
    });
    if (!found) {
      h += '<option value="' + U.esc(current) + '" selected>' + U.esc(current) + '</option>';
    }
    return h + '</select></label>';
  }

  function renderMockStats() {
    var all = msRecords();
    var list = msFiltered();
    var info = msMastery(list);
    var adv = msAdvice(list, info);
    var h = '<div class="card mt-16" id="mock-stats">';
    h += '<div class="card-head"><h2>模拟题成绩分析</h2>' +
      '<span class="hint">阶段测评 + 模拟考试 · 与真题成绩分开统计</span></div>';

    h += '<div class="rs-advice"><div class="rs-advice-title">复习建议 · 基于测评 / 模考</div>';
    if (!adv.hasScores) {
      h += RK.ui.empty('完成一次阶段测评或模拟考试后生成复习建议');
    } else if (!adv.weak.length) {
      h += '<div class="dim" style="font-size:12.5px">当前没有正确率低于 60%（且样本 ≥ 3 题）的薄弱模块，保持节奏。</div>';
    } else {
      h += '<div class="rs-advice-grid">';
      h += '<div><div class="rs-advice-sub">薄弱模块</div>';
      adv.weak.forEach(function (x) {
        h += '<div class="rs-advice-row"><span>' + U.esc(x.name) + '</span>' +
          '<span class="dim mono">' + U.pct(x.rate) + ' · ' + x.total + ' 题</span>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-ms-drill="' + U.esc(x.key) + '">模块明细</button></div>';
      });
      h += '</div><div><div class="rs-advice-sub">复习优先级</div>';
      adv.ranked.forEach(function (x, i) {
        h += '<div class="rs-advice-row"><span class="badge ' +
          (i === 0 ? 'badge-bad' : i === 1 ? 'badge-warn' : 'badge-plain') + '">' + (i + 1) + '</span>' +
          U.esc(x.name) + '<span class="dim mono">' + x.score.toFixed(1) + '</span></div>';
      });
      h += '</div><div><div class="rs-advice-sub">下次提升目标</div>';
      h += '<div class="rs-advice-row">折算分 <strong class="mono">' + adv.target + '</strong> / 75</div>';
      adv.modTargets.forEach(function (x) {
        h += '<div class="rs-advice-row">' + U.esc(x.name) +
          '<span class="mono">' + U.pct(x.from) + ' → ' + U.pct(x.to) + '</span></div>';
      });
      h += '</div></div>';
    }
    h += '</div>';

    var cum = msCumulative(list);
    h += '<div class="card mt-16" style="box-shadow:none;background:var(--surface-2)">' +
      '<div class="card-head"><h2>历史累计（测评 / 模考成绩）</h2>' +
      '<span class="hint">按成绩记录累计 · 不计入真题统计</span></div>' +
      (cum.total ?
        '<div class="grid grid-4">' +
        '<div class="kpi"><span class="kpi-label">累计场次</span><span class="kpi-value">' + cum.total + ' <small>次</small></span></div>' +
        '<div class="kpi"><span class="kpi-label">平均得分率</span><span class="kpi-value">' + U.pct(cum.rate) + '</span></div>' +
        '<div class="kpi"><span class="kpi-label">达标场次</span><span class="kpi-value">' + cum.passed + ' <small>/ ' + cum.total + '</small></span></div>' +
        '<div class="kpi"><span class="kpi-label">最近考试</span><span class="kpi-value" style="font-size:16px">' +
          U.fmtDateTime(cum.lastTs) + '</span></div>' +
        '</div>' : RK.ui.empty('暂无测评 / 模考成绩记录')) +
      '<div class="dim mt-8" style="font-size:12px">只统计 kind 为 stage / mock 的记录；下午卷、真题练习与自编练习均不在本板块内。</div>' +
      '</div>';

    if (msDrill && RK.MODULE_MAP[msDrill]) {
      var drillRows = msModuleRows(list, msDrill);
      h += '<div class="rs-drill mt-8">';
      h += '<div class="row" style="justify-content:space-between">' +
        '<div class="rs-advice-sub">模块明细 · ' + U.esc(RK.moduleName(msDrill)) + '（按考试记录的 byModule 聚合）</div>' +
        '<button type="button" class="btn btn-sm btn-ghost" data-ms-drill="">收起</button></div>';
      if (!drillRows.length) {
        h += RK.ui.empty('该模块暂无包含明细的考试记录');
      } else {
        h += '<table class="table"><thead><tr><th>日期</th><th>试卷</th><th>类型</th><th>答对 / 作答</th><th>正确率</th><th>评价</th></tr></thead><tbody>';
        drillRows.forEach(function (x) {
          h += '<tr><td class="dim nowrap">' + U.fmtDateTime(x.ts) + '</td>' +
            '<td>' + U.esc(x.name) + '</td>' +
            '<td class="dim">' + msKindLabel(x.kind) + '</td>' +
            '<td class="mono">' + x.right + ' / ' + x.total + '</td>' +
            '<td>' + RK.ui.bar(x.rate) + '<span class="dim" style="font-size:12px">' + U.pct(x.rate) + '</span></td>' +
            '<td>' + (x.rate < 0.6 ? RK.ui.badge('薄弱', 'badge-bad') :
              x.rate < 0.8 ? RK.ui.badge('待巩固', 'badge-warn') : RK.ui.badge('扎实', 'badge-ok')) + '</td></tr>';
        });
        h += '</tbody></table>';
      }
      h += '</div>';
    }

    var avg = list.length ? list.reduce(function (n, e) {
      var r = msRate(e);
      return n + (r === null ? 0 : r);
    }, 0) / list.length : null;
    var best = list.length ? Math.max.apply(null, list.map(function (e) { return msScore(e); })) : null;
    var latest = list.length ? list[list.length - 1] : null;
    h += '<div class="grid grid-4 mt-16">' +
      '<div class="kpi"><span class="kpi-label">模考场次</span><span class="kpi-value">' + list.length + ' <small>次</small></span></div>' +
      '<div class="kpi"><span class="kpi-label">平均得分率</span><span class="kpi-value">' + (avg === null ? '—' : U.pct(avg)) + '</span></div>' +
      '<div class="kpi"><span class="kpi-label">最近折算分</span><span class="kpi-value">' + (latest ? msScore(latest) : '—') + ' <small>/ 75</small></span></div>' +
      '<div class="kpi"><span class="kpi-label">最高折算分</span><span class="kpi-value">' + (best === null ? '—' : best) + ' <small>/ 75</small></span></div>' +
      '</div>';

    h += '<div class="rs-filter mt-16" id="ms-filter">' +
      msSelect('类型', 'kind', [{ value: 'stage', label: '阶段测评' }, { value: 'mock', label: '模拟考试' }]) +
      msSelect('结果', 'result', [{ value: 'pass', label: '达标' }, { value: 'fail', label: '未达标' }]) +
      msSelect('时间', 'range', [
        { value: '7d', label: '近 7 天' }, { value: '30d', label: '近 30 天' }
      ]) +
      '<button type="button" class="btn btn-sm btn-ghost" data-act="ms-clear">清空筛选</button></div>';
    h += '<div class="dim mt-8" style="font-size:12px">共 ' + all.length + ' 条成绩：阶段测评 ' +
      all.filter(function (e) { return e.kind === 'stage'; }).length + ' · 模拟考试 ' +
      all.filter(function (e) { return e.kind === 'mock'; }).length +
      '。筛选同时作用于趋势图、分布图与记录表；模块图按筛选后记录中带 byModule 明细的场次累计（当前 ' +
      info.detailed + ' / ' + list.length + ' 条有明细）。筛选不落盘，刷新后重置。</div>';

    h += '<div class="grid grid-2 stats-chart-grid mt-16">';
    h += '<div class="card" style="box-shadow:none;background:var(--surface-2)">' +
      '<div class="card-head"><h2>模考成绩趋势</h2><span class="hint">折算 75 分 · 虚线 45 分</span></div>' +
      (list.length >= 2 ?
        '<div class="rs-legend"><span><i style="background:#e0554b"></i>测评 / 模考（' + list.length + ' 次）</span></div>' +
        '<div class="chart-wrap"><canvas class="chart" id="ms-line"></canvas></div>' :
        RK.ui.empty('至少完成两次测评或模考后显示趋势')) +
      '<div class="dim mt-8" style="font-size:12px">横轴为「第 N 次」考试，按时间升序等距铺开，不代表同一日期。</div></div>';
    h += '<div class="card" style="box-shadow:none;background:var(--surface-2)">' +
      '<div class="card-head"><h2>模块掌握度雷达</h2><span class="hint">考试模块明细 · 每圈 25%</span></div>' +
      (info.detailed ? '<div class="chart-wrap"><canvas class="chart" id="ms-radar"></canvas></div>' :
        RK.ui.empty('考试记录保存模块明细后显示')) +
      '<div class="dim mt-8" style="font-size:12px">只统计带 byModule 的考试记录，与真题作答和全部练习分开。</div></div>';
    h += '</div>';

    h += '<div class="grid grid-2 stats-chart-grid mt-16">';
    h += '<div class="card" style="box-shadow:none;background:var(--surface-2)">' +
      '<div class="card-head"><h2>模块得分率</h2><span class="hint">按正确率排序，便于精确比较</span></div>' +
      (info.detailed ? '<div class="chart-wrap"><canvas class="chart" id="ms-mod-bars"></canvas></div>' :
        RK.ui.empty('考试记录保存模块明细后显示')) + '</div>';
    h += '<div class="card" style="box-shadow:none;background:var(--surface-2)">' +
      '<div class="card-head"><h2>得分率分布</h2><span class="hint">按筛选后的考试场次分档</span></div>' +
      (list.length ? '<div class="chart-wrap"><canvas class="chart" id="ms-dist"></canvas></div>' :
        RK.ui.empty('当前筛选条件下没有考试记录')) + '</div>';
    h += '</div>';

    h += '<div class="divider"></div><h3 style="font-size:14px;margin-bottom:8px">测评 / 模考成绩记录 <span class="dim mono">' +
      list.length + ' / ' + all.length + '</span></h3>';
    if (!list.length) {
      h += RK.ui.empty(all.length ? '当前筛选条件下没有记录' : '还没有测评 / 模考成绩，完成一次考试后自动生成');
    } else {
      var recordOrder = list.slice().reverse();
      var recordPage = pageSlice('statsMock', recordOrder.length);
      h += pagerHtml('statsMock', recordOrder.length, '模考成绩');
      h += '<table class="table"><thead><tr><th>日期</th><th>类型</th><th>试卷</th><th>得分</th>' +
        '<th>得分率</th><th>折算分</th><th>用时</th><th>结果</th></tr></thead><tbody>';
      recordOrder.slice(recordPage.start, recordPage.end).forEach(function (e) {
        var rate = msRate(e);
        h += '<tr><td class="dim nowrap">' + U.fmtDateTime(e.ts) + '</td>' +
          '<td class="dim">' + msKindLabel(e.kind) + '</td>' +
          '<td>' + U.esc(e.name) + '</td>' +
          '<td class="mono"><strong>' + e.score + '</strong> / ' + e.total + '</td>' +
          '<td>' + RK.ui.bar(rate) + '<span class="dim" style="font-size:12px">' + U.pct(rate) + '</span></td>' +
          '<td class="mono"><strong>' + msScore(e) + '</strong></td>' +
          '<td class="dim">' + (e.usedSec ? U.fmtDuration(e.usedSec) : '—') + '</td>' +
          '<td>' + (msPass(e) ? RK.ui.badge('达标', 'badge-ok') : RK.ui.badge('未达标', 'badge-bad')) + '</td></tr>';
      });
      h += '</tbody></table>';
      h += pagerHtml('statsMock', recordOrder.length, '模考成绩');
    }
    h += '</div>';
    return h;
  }

  function mountMockStats(el) {
    var list = msFiltered();
    var info = msMastery(list);

    var line = el.querySelector('#ms-line');
    if (line && list.length >= 2) {
      RK.drawLine(line, [list.map(function (e) { return msScore(e); })], {
        max: 75, passLine: 45, height: 220, colors: ['#e0554b']
      });
    }

    var radar = el.querySelector('#ms-radar');
    if (radar && info.detailed) {
      RK.drawRadar(radar, RK.MODULES.map(function (m) {
        var s = info.byKey[m.key];
        return { label: m.short, value: s.rate === null ? 0 : s.rate, color: m.color };
      }));
    }

    var bars = el.querySelector('#ms-mod-bars');
    if (bars && info.detailed) {
      var items = RK.MODULES.map(function (m) {
        var s = info.byKey[m.key];
        return { label: m.short, value: s.rate === null ? 0 : s.rate, color: m.color };
      }).sort(function (a, b) { return b.value - a.value; });
      RK.drawBars(bars, items, { max: 1, height: 200 });
    }

    var dist = el.querySelector('#ms-dist');
    if (dist) {
      var buckets = [0, 0, 0, 0];
      list.forEach(function (e) {
        var r = msRate(e);
        if (r === null) return;
        var p = r * 100;
        buckets[p < 45 ? 0 : p < 60 ? 1 : p < 75 ? 2 : 3] += 1;
      });
      RK.drawBars(dist, [
        { label: '<45%', value: buckets[0] }, { label: '45~59%', value: buckets[1] },
        { label: '60~74%', value: buckets[2] }, { label: '≥75%', value: buckets[3] }
      ], { height: 200 });
    }

    var box = el.querySelector('#ms-filter');
    if (box) {
      Array.prototype.forEach.call(box.querySelectorAll('[data-ms]'), function (input) {
        input.addEventListener('change', function () {
          var key = input.getAttribute('data-ms');
          var val = input.value;
          if (key === 'range') msFilter.range = val || 'all';
          else if (key === 'result') msFilter.result = val;
          else msFilter.kinds = val ? [val] : [];
          pageState.statsMock.page = 1;
          RK.router.render();
        });
      });
      var clearBtn = box.querySelector('[data-act="ms-clear"]');
      if (clearBtn) {
        clearBtn.addEventListener('click', function () {
          msFilter = { kinds: [], range: 'all', result: '' };
          msDrill = null;
          pageState.statsMock.page = 1;
          RK.router.render();
        });
      }
    }

    Array.prototype.forEach.call(el.querySelectorAll('[data-ms-drill]'), function (btn) {
      btn.addEventListener('click', function () {
        msDrill = btn.getAttribute('data-ms-drill') || null;
        RK.router.render();
      });
    });
  }

  /* ---------------- 自编练习成绩分析：一次完成练习一条会话记录 ----------------
   * 题型 / 模块 / 考点由 items[].id 在 qIndex 上派生，不在记录里冗余；
   * 历史累计作答（无会话时间）单独展示，不伪装成会话记录。
   */
  var psFilter = { kinds: [], modules: [], modes: [], range: 'all' };
  var psDrill = null;

  var KIND_LABELS = {
    choice: '选择题', 'figure-choice': '看图选择', 'table-choice': '表格选择',
    'code-choice': '代码选择', 'table-fill': '表格填空', 'code-fill': '代码填空',
    'figure-short': '看图简答', case: '案例题'
  };
  function kindLabel(kind) { return KIND_LABELS[kind] || kind || '选择题'; }
  function psModeLabel(mode) {
    return mode === 'm' ? '模块专项' : mode === 'c' ? '自选模块' : mode === 'w' ? '错题重做' : '随机练习';
  }

  function psItems(list) {
    var out = [];
    (list || []).forEach(function (r) {
      (r.items || []).forEach(function (it) {
        var q = RK.statQuestion(it);
        if (!q) return;
        out.push({ id: it.id, q: q, ok: !!it.ok, ts: r.ts, rec: r });
      });
    });
    return out;
  }

  function psInRange(ts) {
    var span = psFilter.range === '7d' ? 7 * 86400000 : psFilter.range === '30d' ? 30 * 86400000 : 0;
    return !span || !!(ts && ts >= Date.now() - span);
  }

  function psFiltered() {
    return RK.record.practiceScoresAll().filter(function (r) {
      if (!psInRange(r.ts)) return false;
      if (psFilter.modes.length && psFilter.modes.indexOf(r.mode) < 0) return false;
      if (psFilter.kinds.length || psFilter.modules.length) {
        var hit = (r.items || []).some(function (it) {
          var q = RK.statQuestion(it);
          if (!q) return false;
          if (psFilter.kinds.length && psFilter.kinds.indexOf(q.kind || 'choice') < 0) return false;
          if (psFilter.modules.length && psFilter.modules.indexOf(q.module) < 0) return false;
          return true;
        });
        if (!hit) return false;
      }
      return true;
    }).sort(function (a, b) { return (a.ts || 0) - (b.ts || 0); });
  }

  function psFilteredItems(list) {
    return psItems(list).filter(function (it) {
      if (psFilter.kinds.length && psFilter.kinds.indexOf(it.q.kind || 'choice') < 0) return false;
      if (psFilter.modules.length && psFilter.modules.indexOf(it.q.module) < 0) return false;
      return true;
    });
  }

  function psMastery(items) {
    var out = {};
    RK.MODULES.forEach(function (m) { out[m.key] = { key: m.key, total: 0, right: 0, rate: null }; });
    items.forEach(function (it) {
      var row = out[it.q.module];
      if (!row) return;
      row.total += 1;
      if (it.ok) row.right += 1;
    });
    RK.MODULES.forEach(function (m) {
      var row = out[m.key];
      row.rate = row.total ? row.right / row.total : null;
    });
    return out;
  }

  function psTopicDrill(items, moduleKey) {
    var byTopic = {};
    items.forEach(function (it) {
      if (it.q.module !== moduleKey) return;
      var t = it.q.topic || '未标注考点';
      var row = byTopic[t] || (byTopic[t] = { topic: t, total: 0, right: 0 });
      row.total += 1;
      if (it.ok) row.right += 1;
    });
    return Object.keys(byTopic).map(function (k) {
      var r = byTopic[k];
      r.rate = r.right / r.total;
      return r;
    }).sort(function (a, b) { return a.rate - b.rate; });
  }

  function psAdvice(items, info) {
    var weak = RK.MODULES.map(function (m) {
      var s = info[m.key];
      return { key: m.key, name: m.name, weight: m.weight, rate: s.rate, total: s.total };
    }).filter(function (x) { return x.rate !== null && x.rate < 0.60 && x.total >= 3; })
      .sort(function (a, b) { return a.rate - b.rate; });
    var topics = {};
    items.forEach(function (it) {
      var k = it.q.module + '|' + (it.q.topic || '未标注考点');
      var row = topics[k] || (topics[k] = { key: k, module: it.q.module, topic: it.q.topic || '未标注考点', total: 0, right: 0 });
      row.total += 1;
      if (it.ok) row.right += 1;
    });
    var weakTopics = Object.keys(topics).map(function (k) {
      var r = topics[k];
      r.rate = r.right / r.total;
      return r;
    }).filter(function (x) { return x.rate < 0.60 && x.total >= 3; })
      .sort(function (a, b) { return a.rate - b.rate; }).slice(0, 3);
    var ranked = weak.slice().map(function (x) {
      return { key: x.key, name: x.name, score: x.weight * (1 - x.rate) + 0.05 * Math.min(x.total, 10) };
    }).sort(function (a, b) { return b.score - a.score; }).slice(0, 3);
    return { weak: weak.slice(0, 3), weakTopics: weakTopics, ranked: ranked, hasScores: items.length > 0 };
  }

  function psSelect(attr, label, options) {
    var field = attr === 'kind' ? 'kinds' : attr === 'module' ? 'modules' : 'modes';
    var current = attr === 'range' ? psFilter.range : (psFilter[field].length ? psFilter[field][0] : '');
    var allOn = !current || current === 'all';
    var found = allOn;
    var h = '<label>' + label + ' <select data-ps="' + attr + '"><option value=""' +
      (allOn ? ' selected' : '') + '>全部</option>';
    options.forEach(function (o) {
      var on = !allOn && String(o.value) === String(current);
      if (on) found = true;
      h += '<option value="' + U.esc(o.value) + '"' + (on ? ' selected' : '') + '>' + U.esc(o.label) + '</option>';
    });
    if (!found) h += '<option value="' + U.esc(current) + '" selected>' + U.esc(current) + '</option>';
    return h + '</select></label>';
  }

  function renderPracticeStats() {
    var all = RK.record.practiceScoresAll();
    var list = psFiltered();
    var items = psFilteredItems(list);
    var info = psMastery(items);
    var adv = psAdvice(items, info);

    var h = '<div class="card mt-16" id="practice-stats">';
    h += '<div class="card-head"><h2>练习成绩分析</h2>' +
      '<span class="hint">自编刷题 · 完成一次练习记一条 · 与真题 / 测评模考分开统计</span></div>';

    h += '<div class="rs-advice"><div class="rs-advice-title">复习建议 · 基于自编练习</div>';
    if (!adv.hasScores) {
      h += RK.ui.empty('完成一次自编练习后生成复习建议');
    } else if (!adv.weak.length && !adv.weakTopics.length) {
      h += '<div class="dim" style="font-size:12.5px">当前没有正确率低于 60%（且样本 ≥ 3 题）的薄弱模块或考点，保持节奏。</div>';
    } else {
      h += '<div class="rs-advice-grid">';
      h += '<div><div class="rs-advice-sub">薄弱模块</div>';
      adv.weak.forEach(function (x) {
        h += '<div class="rs-advice-row"><a href="#/practice?m=' + encodeURIComponent(x.key) + '">' + U.esc(x.name) + '</a>' +
          '<span class="dim mono">' + U.pct(x.rate) + ' · ' + x.total + ' 题</span>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-ps-drill="' + U.esc(x.key) + '">考点下钻</button></div>';
      });
      if (!adv.weak.length) h += '<div class="dim" style="font-size:12px">暂无薄弱模块</div>';
      h += '</div><div><div class="rs-advice-sub">薄弱考点</div>';
      adv.weakTopics.forEach(function (x) {
        h += '<div class="rs-advice-row"><span>' + U.esc(RK.moduleName(x.module)) + ' · ' + U.esc(x.topic) + '</span>' +
          '<span class="dim mono">' + U.pct(x.rate) + ' · ' + x.total + ' 题</span></div>';
      });
      if (!adv.weakTopics.length) h += '<div class="dim" style="font-size:12px">暂无薄弱考点（样本 ≥ 3 题）</div>';
      h += '</div><div><div class="rs-advice-sub">复习优先级</div>';
      adv.ranked.forEach(function (x, i) {
        h += '<div class="rs-advice-row"><span class="badge ' +
          (i === 0 ? 'badge-bad' : i === 1 ? 'badge-warn' : 'badge-plain') + '">' + (i + 1) + '</span>' +
          U.esc(x.name) + '<span class="dim mono">' + x.score.toFixed(1) + '</span></div>';
      });
      if (!adv.ranked.length) h += '<div class="dim" style="font-size:12px">暂无需要优先回炉的模块</div>';
      h += '</div></div>';
    }
    h += '</div>';

    var legacy = RK.record.answersAll();
    var legacyTotal = 0, legacyRight = 0;
    Object.keys(legacy).forEach(function (id) {
      var a = legacy[id] || {};
      legacyTotal += (a.right || 0) + (a.wrong || 0);
      legacyRight += (a.right || 0);
    });
    h += '<div class="card mt-16" style="box-shadow:none;background:var(--surface-2)">' +
      '<div class="card-head"><h2>历史累计（自编作答）</h2><span class="hint">逐题累计 · 无会话时间，不计入 KPI / 趋势</span></div>' +
      (legacyTotal ? '<div class="grid grid-3">' +
        '<div class="kpi"><span class="kpi-label">累计作答</span><span class="kpi-value">' + legacyTotal + ' <small>题次</small></span></div>' +
        '<div class="kpi"><span class="kpi-label">累计答对</span><span class="kpi-value">' + legacyRight + ' <small>题次</small></span></div>' +
        '<div class="kpi"><span class="kpi-label">累计正确率</span><span class="kpi-value">' + U.pct(legacyRight / legacyTotal) + '</span></div>' +
        '</div>' : RK.ui.empty('暂无自编作答记录')) +
      '<div class="dim mt-8" style="font-size:12px">练习会话记录功能上线前的逐题作答仍在这里可见；它只有累计值与最近作答时间，无法还原到某次练习，因此不参与下方按时间段的统计。</div>' +
      '</div>';

    var right = items.filter(function (it) { return it.ok; }).length;
    var rate = items.length ? right / items.length : null;
    var lastItems = list.length ? psFilteredItems([list[list.length - 1]]) : [];
    var lastRight = lastItems.filter(function (it) { return it.ok; }).length;
    h += '<div class="grid grid-4 mt-16">' +
      '<div class="kpi"><span class="kpi-label">练习场次</span><span class="kpi-value">' + list.length + ' <small>次</small></span></div>' +
      '<div class="kpi"><span class="kpi-label">刷题数量</span><span class="kpi-value">' + items.length + ' <small>题次</small></span></div>' +
      '<div class="kpi"><span class="kpi-label">正确率</span><span class="kpi-value">' + U.pct(rate) + '</span></div>' +
      '<div class="kpi"><span class="kpi-label">最近正确率</span><span class="kpi-value">' +
        U.pct(lastItems.length ? lastRight / lastItems.length : null) + '</span></div>' +
      '</div>';

    var kinds = [];
    items.forEach(function (it) {
      var k = it.q.kind || 'choice';
      if (kinds.indexOf(k) < 0) kinds.push(k);
    });
    h += '<div class="rs-filter mt-16" id="ps-filter">' +
      psSelect('range', '时间', [{ value: '7d', label: '近 7 天' }, { value: '30d', label: '近 30 天' }]) +
      psSelect('kind', '题型', kinds.map(function (k) { return { value: k, label: kindLabel(k) }; })) +
      psSelect('module', '模块', RK.MODULES.map(function (m) { return { value: m.key, label: m.short }; })) +
      psSelect('mode', '模式', [{ value: 'r', label: '随机练习' }, { value: 'm', label: '模块专项' },
        { value: 'c', label: '自选模块' }, { value: 'w', label: '错题重做' }]) +
      '<button type="button" class="btn btn-sm btn-ghost" data-act="ps-clear">清空筛选</button></div>';
    h += '<div class="dim mt-8" style="font-size:12px">共 ' + all.length + ' 条会话记录，当前 ' + list.length +
      ' 条 / ' + items.length + ' 题次。时间按完成时刻筛选；题型取题目 kind、模块 / 考点取题目元数据；筛选同时作用于 KPI、图表、记录表与考点下钻，不落盘。</div>';

    if (psDrill && RK.MODULE_MAP[psDrill]) {
      var drillRows = psTopicDrill(items, psDrill);
      h += '<div class="rs-drill mt-8">';
      h += '<div class="row" style="justify-content:space-between">' +
        '<div class="rs-advice-sub">考点下钻 · ' + U.esc(RK.moduleName(psDrill)) + '（按练习题目 topic 聚合）</div>' +
        '<button type="button" class="btn btn-sm btn-ghost" data-ps-drill="">收起</button></div>';
      if (!drillRows.length) h += RK.ui.empty('该模块在当前筛选下暂无练习作答');
      else {
        h += '<table class="table"><thead><tr><th>考点（topic）</th><th>作答</th><th>正确率</th><th>评价</th></tr></thead><tbody>';
        drillRows.forEach(function (x) {
          h += '<tr><td>' + U.esc(x.topic) + '</td><td class="mono">' + x.right + ' / ' + x.total + '</td>' +
            '<td>' + RK.ui.bar(x.rate) + '<span class="dim" style="font-size:12px">' + U.pct(x.rate) + '</span></td>' +
            '<td>' + (x.rate < 0.6 ? RK.ui.badge('薄弱', 'badge-bad') :
              x.rate < 0.8 ? RK.ui.badge('待巩固', 'badge-warn') : RK.ui.badge('扎实', 'badge-ok')) + '</td></tr>';
        });
        h += '</tbody></table>';
      }
      h += '</div>';
    }

    h += '<div class="grid grid-2 stats-chart-grid mt-16">';
    h += '<div class="card" style="box-shadow:none;background:var(--surface-2)">' +
      '<div class="card-head"><h2>练习正确率趋势</h2><span class="hint">最近 12 次 · 虚线 60%</span></div>' +
      (list.length >= 2 ? '<div class="chart-wrap"><canvas class="chart" id="ps-line"></canvas></div>' :
        RK.ui.empty('至少完成两次练习后显示趋势')) +
      '<div class="dim mt-8" style="font-size:12px">横轴为「第 N 次」练习，按完成时间升序等距铺开。</div></div>';
    h += '<div class="card" style="box-shadow:none;background:var(--surface-2)">' +
      '<div class="card-head"><h2>模块掌握度雷达</h2><span class="hint">练习逐题正确率 · 每圈 25%</span></div>' +
      '<div class="chart-wrap"><canvas class="chart" id="ps-radar"></canvas></div>' +
      '<div class="dim mt-8" style="font-size:12px">按当前筛选后的练习作答计算；未练模块落在圆心。</div></div>';
    h += '</div>';

    h += '<div class="grid grid-2 stats-chart-grid mt-16">';
    h += '<div class="card" style="box-shadow:none;background:var(--surface-2)">' +
      '<div class="card-head"><h2>题型正确率</h2><span class="hint">按题目 kind 聚合</span></div>' +
      (items.length ? '<div class="chart-wrap"><canvas class="chart" id="ps-kind-bars"></canvas></div>' :
        RK.ui.empty('当前筛选条件下没有练习作答')) + '</div>';
    h += '<div class="card" style="box-shadow:none;background:var(--surface-2)">' +
      '<div class="card-head"><h2>场次正确率分布</h2><span class="hint">按筛选后的练习场次分档</span></div>' +
      (list.length ? '<div class="chart-wrap"><canvas class="chart" id="ps-dist"></canvas></div>' :
        RK.ui.empty('当前筛选条件下没有练习记录')) + '</div>';
    h += '</div>';

    h += '<div class="divider"></div><h3 style="font-size:14px;margin-bottom:8px">练习记录 <span class="dim mono">' +
      list.length + ' / ' + all.length + '</span></h3>';
    if (!list.length) {
      h += RK.ui.empty(all.length ? '当前筛选条件下没有记录' : '还没有练习记录，完成一次刷题后自动生成');
    } else {
      var recordOrder = list.slice().reverse();
      var recordPage = pageSlice('statsPractice', recordOrder.length);
      h += pagerHtml('statsPractice', recordOrder.length, '练习记录');
      h += '<table class="table"><thead><tr><th>日期</th><th>模式</th><th>题量</th><th>答对</th>' +
        '<th>正确率</th><th>用时</th><th>覆盖模块</th></tr></thead><tbody>';
      recordOrder.slice(recordPage.start, recordPage.end).forEach(function (r) {
        var rItems = psFilteredItems([r]);
        var mods = [];
        rItems.forEach(function (it) {
          if (mods.indexOf(it.q.module) < 0) mods.push(it.q.module);
        });
        var modText = mods.length > 3 ? mods.slice(0, 3).map(RK.moduleName).join('/') + ' 等 ' + mods.length + ' 个' :
          mods.map(RK.moduleName).join('/');
        var rRight = rItems.filter(function (it) { return it.ok; }).length;
        var rRate = rItems.length ? rRight / rItems.length : null;
        h += '<tr><td class="dim nowrap">' + U.fmtDateTime(r.ts) + '</td>' +
          '<td class="dim">' + psModeLabel(r.mode) + '</td>' +
          '<td class="mono">' + rRight + ' / ' + rItems.length + ' <span class="dim">(' + r.total + ')</span></td>' +
          '<td class="mono">' + rRight + '</td>' +
          '<td>' + RK.ui.bar(rRate) + '<span class="dim" style="font-size:12px">' + U.pct(rRate) + '</span></td>' +
          '<td class="dim">' + (r.usedSec === undefined || r.usedSec === null ? '—' : U.fmtDuration(r.usedSec)) + '</td>' +
          '<td>' + U.esc(modText || '—') + '</td></tr>';
      });
      h += '</tbody></table>';
      h += pagerHtml('statsPractice', recordOrder.length, '练习记录');
    }
    h += '</div>';
    return h;
  }

  function mountPracticeStats(el) {
    var list = psFiltered();
    var items = psFilteredItems(list);

    var line = el.querySelector('#ps-line');
    if (line && list.length >= 2) {
      RK.drawLine(line, [list.slice(-12).map(function (r) {
        var rows = psFilteredItems([r]);
        var ok = rows.filter(function (it) { return it.ok; }).length;
        return Math.round((rows.length ? ok / rows.length : 0) * 100);
      })], { max: 100, passLine: 60, height: 220, colors: ['#0ea5a4'] });
    }

    var radar = el.querySelector('#ps-radar');
    if (radar) {
      var info = psMastery(items);
      RK.drawRadar(radar, RK.MODULES.map(function (m) {
        var s = info[m.key];
        return { label: m.short, value: s.rate === null ? 0 : s.rate, color: m.color };
      }));
    }

    var kindBars = el.querySelector('#ps-kind-bars');
    if (kindBars) {
      var byKind = {};
      items.forEach(function (it) {
        var k = it.q.kind || 'choice';
        var row = byKind[k] || (byKind[k] = { total: 0, right: 0 });
        row.total += 1;
        if (it.ok) row.right += 1;
      });
      RK.drawBars(kindBars, Object.keys(byKind).map(function (k) {
        var row = byKind[k];
        return { label: kindLabel(k) + ' · ' + row.total + ' 题', value: row.right / row.total };
      }), { max: 1, height: 200 });
    }

    var dist = el.querySelector('#ps-dist');
    if (dist) {
      var buckets = [0, 0, 0, 0];
      list.forEach(function (r) {
        var rows = psFilteredItems([r]);
        var ok = rows.filter(function (it) { return it.ok; }).length;
        var p = (rows.length ? ok / rows.length : 0) * 100;
        buckets[p < 60 ? 0 : p < 75 ? 1 : p < 90 ? 2 : 3] += 1;
      });
      RK.drawBars(dist, [
        { label: '<60%', value: buckets[0] }, { label: '60~74%', value: buckets[1] },
        { label: '75~89%', value: buckets[2] }, { label: '≥90%', value: buckets[3] }
      ], { height: 200 });
    }

    var box = el.querySelector('#ps-filter');
    if (box) {
      Array.prototype.forEach.call(box.querySelectorAll('[data-ps]'), function (input) {
        input.addEventListener('change', function () {
          var key = input.getAttribute('data-ps');
          var val = input.value;
          if (key === 'range') psFilter.range = val || 'all';
          else {
            var field = key === 'kind' ? 'kinds' : key === 'module' ? 'modules' : 'modes';
            psFilter[field] = val ? [val] : [];
          }
          psDrill = null;
          pageState.statsPractice.page = 1;
          RK.router.render();
        });
      });
      var clearBtn = box.querySelector('[data-act="ps-clear"]');
      if (clearBtn) clearBtn.addEventListener('click', function () {
        psFilter = { kinds: [], modules: [], modes: [], range: 'all' };
        psDrill = null;
        pageState.statsPractice.page = 1;
        RK.router.render();
      });
    }

    Array.prototype.forEach.call(el.querySelectorAll('[data-ps-drill]'), function (btn) {
      btn.addEventListener('click', function () {
        psDrill = btn.getAttribute('data-ps-drill') || null;
        RK.router.render();
      });
    });
  }

  /* ---------------- 错题回刷分析：独立统计维度，与真题 / 练习分析完全隔离 ----------------
   * KPI 与错题本回刷卡同源（RK.brush.stats()，含历史错题字段）；
   * 掌握度变化、趋势、模块分布与逐题明细来自 rk_sd_brush_logs（每次回刷作答一条）。
   * 回刷作答不写 answers / real_answers，回刷会话不写 practice_scores / real_scores。
   */
  var bsFilter = { source: '', module: '', range: 'all' };
  var BS_SOURCES = [
    { key: 'real', label: '真题', color: '#4c66f0' },
    { key: 'mock', label: '自编', color: '#0ea5a4' }
  ];
  var BS_TRANSITIONS = [
    { key: 'promoted', label: '巩固升阶', cls: 'badge-ok' },
    { key: 'kept', label: '保持已掌握', cls: 'badge-plain' },
    { key: 'regressed', label: '答错退回', cls: 'badge-bad' }
  ];

  function bsAgg(list) {
    var out = { total: list.length, right: 0, promoted: 0, kept: 0, regressed: 0, rate: null };
    list.forEach(function (l) {
      if (l.right) out.right += 1;
      if (l.transition === 'promoted') out.promoted += 1;
      else if (l.transition === 'regressed') out.regressed += 1;
      else out.kept += 1;
    });
    out.rate = out.total ? out.right / out.total : null;
    return out;
  }

  function bsFilteredLogs(logs) {
    var span = bsFilter.range === '7d' ? 7 * 86400000 : bsFilter.range === '30d' ? 30 * 86400000 : 0;
    var now = Date.now();
    return (logs || []).filter(function (l) {
      if (span && !(l.ts && l.ts >= now - span)) return false;
      if (bsFilter.source && l.source !== bsFilter.source) return false;
      if (bsFilter.module && l.module !== bsFilter.module) return false;
      return true;
    });
  }

  function bsSelect(label, attr, options) {
    var current = attr === 'range' ? bsFilter.range : bsFilter[attr];
    var allOn = !current || current === 'all';
    var found = allOn;
    var h = '<label>' + label + ' <select data-bs="' + attr + '"><option value=""' +
      (allOn ? ' selected' : '') + '>全部</option>';
    options.forEach(function (o) {
      var on = !allOn && String(o.value) === String(current);
      if (on) found = true;
      h += '<option value="' + U.esc(o.value) + '"' + (on ? ' selected' : '') + '>' + U.esc(o.label) + '</option>';
    });
    if (!found) h += '<option value="' + U.esc(current) + '" selected>' + U.esc(current) + '</option>';
    return h + '</select></label>';
  }

  function renderBrushStats() {
    var a = RK.brush.analysis();
    var st = a.stats;
    var logs = bsFilteredLogs(a.logs);
    var agg = bsAgg(logs);
    var h = '<div class="card mt-16" id="brush-stats">';
    h += '<div class="card-head"><h2>错题回刷分析</h2>' +
      '<span class="hint">独立统计维度 · 不计入真题成绩、练习成绩与公共模块掌握度</span></div>';
    h += '<div class="dim" style="font-size:12px;line-height:1.8">口径：累计回刷次数与正确率与「错题本 → 已掌握题目回刷」同源（含历史错题字段）；' +
      '掌握度变化、趋势、模块分布与逐题明细取独立流水 <span class="mono">rk_sd_brush_logs</span>（本版起记录）。' +
      '回刷作答只更新错题状态与本流水，不写累计作答 <span class="mono">answers / real_answers</span>，也不写成绩记录；历史已混入的旧记录保留不回填。</div>';

    h += '<div class="grid grid-4 mt-16">' +
      '<div class="kpi"><span class="kpi-label">累计回刷</span><span class="kpi-value">' + st.count + ' <small>次</small></span></div>' +
      '<div class="kpi"><span class="kpi-label">回刷正确率</span><span class="kpi-value">' + U.pct(st.rate) + '</span></div>' +
      '<div class="kpi"><span class="kpi-label">已掌握 / 待回刷</span><span class="kpi-value" style="font-size:18px">' +
        st.mastered + ' <small>/ ' + st.due + ' 题</small></span></div>' +
      '<div class="kpi"><span class="kpi-label">掌握度变化（流水）</span><span class="kpi-value" style="font-size:18px">' +
        agg.promoted + ' <small>升阶 / ' + agg.regressed + ' 退回</small></span></div>' +
      '</div>';

    h += '<div class="divider"></div><h3 style="font-size:14px;margin-bottom:8px">来源分池对照</h3>';
    h += '<table class="table"><thead><tr><th>来源</th><th>已掌握</th><th>待回刷</th><th>累计回刷</th>' +
      '<th>回刷正确率</th><th>巩固升阶</th><th>答错退回</th></tr></thead><tbody>';
    BS_SOURCES.forEach(function (s) {
      var row = st[s.key];
      var lrows = bsAgg(logs.filter(function (l) { return l.source === s.key; }));
      h += '<tr><td><i class="dot" style="background:' + s.color + '"></i> ' + s.label + '</td>' +
        '<td class="mono">' + row.mastered + '</td><td class="mono">' + row.due + '</td>' +
        '<td class="mono">' + row.count + '</td><td>' + RK.ui.bar(row.rate) +
        '<span class="dim" style="font-size:12px">' + U.pct(row.rate) + '</span></td>' +
        '<td class="mono">' + lrows.promoted + '</td><td class="mono">' + lrows.regressed + '</td></tr>';
    });
    h += '</tbody></table>';

    h += '<div class="rs-filter mt-16" id="bs-filter">' +
      bsSelect('来源', 'source', BS_SOURCES.map(function (s) { return { value: s.key, label: s.label }; })) +
      bsSelect('模块', 'module', RK.MODULES.map(function (m) { return { value: m.key, label: m.short }; })) +
      bsSelect('时间', 'range', [{ value: '7d', label: '近 7 天' }, { value: '30d', label: '近 30 天' }]) +
      '<button type="button" class="btn btn-sm btn-ghost" data-act="bs-clear">清空筛选</button></div>';
    h += '<div class="dim mt-8" style="font-size:12px">共 ' + a.logs.length + ' 条回刷流水，当前 ' + logs.length +
      ' 条 · ' + agg.right + ' 题次答对 · ' + U.pct(agg.rate) +
      '。筛选作用于下方图表与逐题明细，不落盘；上方 KPI 与来源分池按全量统计。</div>';

    h += '<div class="grid grid-2 stats-chart-grid mt-16">';
    h += '<div class="card" style="box-shadow:none;background:var(--surface-2)">' +
      '<div class="card-head"><h2>回刷正确率趋势</h2><span class="hint">按日 · 虚线 60%</span></div>' +
      (bsDayRows(logs).length >= 2 ? '<div class="chart-wrap"><canvas class="chart" id="bs-line"></canvas></div>' :
        RK.ui.empty('至少两天有回刷流水后显示趋势')) +
      '<div class="dim mt-8" style="font-size:12px">仅统计当前筛选下的回刷流水；按日期升序等距铺开。</div></div>';
    h += '<div class="card" style="box-shadow:none;background:var(--surface-2)">' +
      '<div class="card-head"><h2>掌握度变化构成</h2><span class="hint">逐题阶梯与状态流转</span></div>' +
      (logs.length ? '<div class="chart-wrap"><canvas class="chart" id="bs-change-bars"></canvas></div>' :
        RK.ui.empty('暂无回刷流水')) +
      '<div class="dim mt-8" style="font-size:12px">巩固升阶＝曲线模式阶梯上升；保持已掌握＝答对未升阶；答错退回＝退回未掌握并清零阶梯。</div></div>';
    h += '</div>';

    h += '<div class="grid grid-2 stats-chart-grid mt-16">';
    h += '<div class="card" style="box-shadow:none;background:var(--surface-2)">' +
      '<div class="card-head"><h2>按模块回刷正确率</h2><span class="hint">按当前筛选</span></div>' +
      (logs.length ? '<div class="chart-wrap"><canvas class="chart" id="bs-module-bars"></canvas></div>' :
        RK.ui.empty('当前筛选条件下没有回刷流水')) + '</div>';
    h += '<div class="card" style="box-shadow:none;background:var(--surface-2)">' +
      '<div class="card-head"><h2>当前掌握阶梯分布</h2><span class="hint">遗忘曲线 0~5 阶 · 已掌握题数</span></div>' +
      '<div class="chart-wrap"><canvas class="chart" id="bs-level-bars"></canvas></div>' +
      '<div class="dim mt-8" style="font-size:12px">取两类有效错题中的已掌握题，按每题 <span class="mono">brushLevel</span> 计数；手动 / 固定间隔模式停在 0 阶。</div></div>';
    h += '</div>';

    h += '<div class="divider"></div><h3 style="font-size:14px;margin-bottom:8px">逐题回刷明细 <span class="dim mono">' +
      logs.length + ' / ' + a.logs.length + '</span></h3>';
    var rows = logs.slice().reverse();
    if (!rows.length) {
      h += RK.ui.empty(a.logs.length ? '当前筛选条件下没有回刷记录' :
        '暂无回刷流水，完成一次「回刷已掌握真题 / 自编题」后自动生成');
    } else {
      var pg = pageSlice('statsBrush', rows.length);
      h += pagerHtml('statsBrush', rows.length, '回刷明细');
      h += '<table class="table"><thead><tr><th>时间</th><th>来源</th><th>模块</th><th>题目</th>' +
        '<th>结果</th><th>阶梯变化</th><th>掌握度变化</th></tr></thead><tbody>';
      rows.slice(pg.start, pg.end).forEach(function (l) {
        var tr = BS_TRANSITIONS.filter(function (x) { return x.key === l.transition; })[0] || BS_TRANSITIONS[1];
        var modName = l.module && RK.MODULE_MAP[l.module] ? RK.moduleName(l.module) : '—';
        var src = BS_SOURCES.filter(function (s) { return s.key === l.source; })[0];
        h += '<tr><td class="dim nowrap">' + U.fmtDateTime(l.ts) + '</td>' +
          '<td>' + (src ? '<i class="dot" style="background:' + src.color + '"></i> ' + src.label : U.esc(l.source || '—')) + '</td>' +
          '<td>' + U.esc(modName) + '</td>' +
          '<td class="mono" style="font-size:12px">' + U.esc(l.label || l.qid) + '</td>' +
          '<td>' + (l.right ? RK.ui.badge('答对', 'badge-ok') : RK.ui.badge('答错', 'badge-bad')) + '</td>' +
          '<td class="mono">' + (Number(l.levelBefore) || 0) + ' → ' + (Number(l.levelAfter) || 0) + ' 阶</td>' +
          '<td>' + RK.ui.badge(tr.label, tr.cls) + '</td></tr>';
      });
      h += '</tbody></table>';
      h += pagerHtml('statsBrush', rows.length, '回刷明细');
    }
    h += '</div>';
    return h;
  }

  function bsDayRows(logs) {
    var byDay = {};
    logs.forEach(function (l) {
      var d = U.fmtDate(l.ts || Date.now());
      var row = byDay[d] || (byDay[d] = { date: d, total: 0, right: 0 });
      row.total += 1;
      if (l.right) row.right += 1;
    });
    return Object.keys(byDay).sort().map(function (k) {
      var d = byDay[k];
      d.rate = Math.round(d.right / d.total * 100);
      return d;
    });
  }

  function mountBrushStats(el) {
    var a = RK.brush.analysis();
    var logs = bsFilteredLogs(a.logs);
    var agg = bsAgg(logs);

    var line = el.querySelector('#bs-line');
    if (line) {
      var days = bsDayRows(logs);
      if (days.length >= 2) RK.drawLine(line, [days.slice(-12).map(function (d) { return d.rate; })],
        { max: 100, passLine: 60, height: 220, colors: ['#8b5cf6'] });
    }
    var change = el.querySelector('#bs-change-bars');
    if (change) {
      RK.drawBars(change, BS_TRANSITIONS.map(function (t) {
        return { label: t.label, value: agg[t.key] };
      }), { height: 200 });
    }
    var modBars = el.querySelector('#bs-module-bars');
    if (modBars) {
      var byMod = {};
      logs.forEach(function (l) {
        var row = byMod[l.module] || (byMod[l.module] = { total: 0, right: 0 });
        row.total += 1;
        if (l.right) row.right += 1;
      });
      var keys = Object.keys(byMod).filter(function (k) { return !!RK.MODULE_MAP[k]; })
        .sort(function (x, y) { return byMod[y].total - byMod[x].total; }).slice(0, 8);
      RK.drawBars(modBars, keys.map(function (k) {
        return { label: RK.MODULE_MAP[k].short + ' · ' + byMod[k].total, value: byMod[k].right / byMod[k].total };
      }), { max: 1, height: 200 });
    }
    var levelBars = el.querySelector('#bs-level-bars');
    if (levelBars) {
      var levels = [0, 0, 0, 0, 0, 0];
      [['real', RK.realRecord.validWrongAll(), true], ['mock', RK.record.validWrongAll(), false]].forEach(function (row) {
        Object.keys(row[1]).forEach(function (id) {
          var w = row[1][id];
          if (!RK.brush.isMastered(w, row[2])) return;
          var lv = Math.min(Math.max(0, Number(w.brushLevel) || 0), 5);
          levels[lv] += 1;
        });
      });
      RK.drawBars(levelBars, levels.map(function (n, i) {
        return { label: i + ' 阶', value: n };
      }), { height: 200 });
    }

    var box = el.querySelector('#bs-filter');
    if (box) {
      Array.prototype.forEach.call(box.querySelectorAll('[data-bs]'), function (input) {
        input.addEventListener('change', function () {
          var key = input.getAttribute('data-bs');
          bsFilter[key] = key === 'range' ? (input.value || 'all') : input.value;
          pageState.statsBrush.page = 1;
          RK.router.render();
        });
      });
      var clearBtn = box.querySelector('[data-act="bs-clear"]');
      if (clearBtn) clearBtn.addEventListener('click', function () {
        bsFilter = { source: '', module: '', range: 'all' };
        pageState.statsBrush.page = 1;
        RK.router.render();
      });
    }
  }

  /* ---------------- 综合视图：真题 + 练习 + 测评/模考同屏对照 ----------------
   * 所有来源归一为 { source, ts, answered, correct, rate, score, byModule, detail }。
   * 只有练习记录带逐题明细，因此题型筛选只对练习生效（界面明示）。
   */
  var unFilter = { sources: ['real', 'practice', 'exam'], kinds: [], modules: [], range: 'all' };
  var UN_SOURCES = [
    { key: 'real', label: '真题', color: '#4c66f0' },
    { key: 'practice', label: '自编练习', color: '#0ea5a4' },
    { key: 'exam', label: '测评 / 模考', color: '#e0554b' }
  ];

  function unRecords() {
    var out = [];
    RK.realRecord.scoresAll().forEach(function (r) {
      out.push({ source: 'real', ts: r.ts, label: r.paperKey ? paperLabelOf(r.paperKey) : '真题自选',
        total: r.total, answered: r.answered, correct: r.correct, rate: r.rate, score: r.score,
        usedSec: r.usedSec, byModule: r.byModule || [], detail: false });
    });
    RK.record.practiceScoresAll().forEach(function (r) {
      var rate = r.answered ? r.correct / r.answered : null;
      var byMod = {};
      (r.items || []).forEach(function (it) {
        var q = RK.statQuestion(it);
        if (!q) return;
        var row = byMod[q.module] || (byMod[q.module] = { key: q.module, total: 0, right: 0 });
        row.total += 1;
        if (it.ok) row.right += 1;
      });
      out.push({ source: 'practice', ts: r.ts, label: psModeLabel(r.mode),
        total: r.total, answered: r.answered, correct: r.correct, rate: rate,
        score: rate === null ? null : Math.round(rate * 75), usedSec: r.usedSec,
        byModule: Object.keys(byMod).map(function (k) { return byMod[k]; }), detail: true, raw: r });
    });
    RK.record.examsAll().forEach(function (e) {
      if (e.kind !== 'stage' && e.kind !== 'mock') return;
      out.push({ source: 'exam', ts: e.ts, label: e.name,
        total: e.total, answered: e.total, correct: e.score, rate: msRate(e), score: msScore(e),
        usedSec: e.usedSec, byModule: e.byModule || [], detail: false });
    });
    return out.sort(function (a, b) { return (a.ts || 0) - (b.ts || 0); });
  }

  function unFiltered() {
    var span = unFilter.range === '7d' ? 7 * 86400000 : unFilter.range === '30d' ? 30 * 86400000 : 0;
    var now = Date.now();
    return unRecords().filter(function (r) {
      if (span && !(r.ts && r.ts >= now - span)) return false;
      if (unFilter.sources.indexOf(r.source) < 0) return false;
      if (unFilter.modules.length && !(r.byModule || []).some(function (m) {
        return unFilter.modules.indexOf(m.key) >= 0;
      })) return false;
      if (unFilter.kinds.length) {
        if (!r.detail) return false;
        var hit = (r.raw.items || []).some(function (it) {
          var q = RK.statQuestion(it);
          return q && unFilter.kinds.indexOf(q.kind || 'choice') >= 0;
        });
        if (!hit) return false;
      }
      return true;
    });
  }

  function unModuleStats(list) {
    var out = {};
    UN_SOURCES.forEach(function (s) { out[s.key] = {}; });
    RK.MODULES.forEach(function (m) {
      UN_SOURCES.forEach(function (s) { out[s.key][m.key] = { total: 0, right: 0 }; });
    });
    list.forEach(function (r) {
      UN_SOURCES.forEach(function (s) {
        if (r.source !== s.key) return;
        (r.byModule || []).forEach(function (m) {
          var row = out[s.key][m.key];
          if (!row) return;
          row.total += m.total || 0;
          row.right += m.right !== undefined ? m.right : (m.correct || 0);
        });
      });
    });
    return out;
  }

  function unTopicWeak(list) {
    var byTopic = {};
    list.forEach(function (r) {
      if (!r.detail) return;
      (r.raw.items || []).forEach(function (it) {
        var q = RK.statQuestion(it);
        if (!q) return;
        var k = q.module + '|' + (q.topic || '未标注考点');
        var row = byTopic[k] || (byTopic[k] = { key: k, module: q.module, topic: q.topic || '未标注考点', total: 0, right: 0 });
        row.total += 1;
        if (it.ok) row.right += 1;
      });
    });
    var realAnswers = RK.realRecord.answersAll();
    Object.keys(realAnswers).forEach(function (id) {
      var q = RK.real.qIndex[id];
      if (!q || !q.module) return;
      var a = realAnswers[id] || {};
      var n = (a.right || 0) + (a.wrong || 0);
      if (!n) return;
      var k = q.module + '|' + (q.topic || '未标注考点');
      var row = byTopic[k] || (byTopic[k] = { key: k, module: q.module, topic: q.topic || '未标注考点', total: 0, right: 0 });
      row.total += n;
      row.right += (a.right || 0);
    });
    return Object.keys(byTopic).map(function (k) {
      var r = byTopic[k];
      r.rate = r.right / r.total;
      return r;
    }).filter(function (x) { return x.total >= 3 && x.rate < 0.60; })
      .sort(function (a, b) { return a.rate - b.rate; }).slice(0, 8);
  }

  function unWeekBuckets(list) {
    var now = Date.now();
    var buckets = [];
    for (var i = 7; i >= 0; i--) {
      var end = now - i * 7 * 86400000;
      buckets.push({ start: end - 7 * 86400000, end: end, label: U.fmtDate(end - 7 * 86400000) });
    }
    var out = {};
    UN_SOURCES.forEach(function (s) { out[s.key] = []; });
    buckets.forEach(function (b) {
      UN_SOURCES.forEach(function (s) {
        var rows = list.filter(function (r) {
          return r.source === s.key && r.ts >= b.start && r.ts < b.end && r.rate !== null && r.rate !== undefined;
        });
        var sum = rows.reduce(function (n, r) { return n + r.rate; }, 0);
        out[s.key].push(rows.length ? Math.round(sum / rows.length * 75) : 0);
      });
    });
    return { labels: buckets.map(function (b) { return b.label; }), series: out };
  }

  function renderUnifiedStats() {
    var all = unRecords();
    var list = unFiltered();
    var stats = unModuleStats(list);
    var weak = unTopicWeak(list);
    var weeks = unWeekBuckets(list);
    var answered = list.reduce(function (n, r) { return n + (r.answered || 0); }, 0);
    var correct = list.reduce(function (n, r) { return n + (r.correct || 0); }, 0);
    var recent = list.filter(function (r) { return r.ts && r.ts >= Date.now() - 30 * 86400000; });

    var h = '<div class="card mt-16" id="unified-stats">';
    h += '<div class="card-head"><h2>综合学习视图</h2>' +
      '<span class="hint">真题 · 自编练习 · 测评模考同屏对照 · 按来源观察练习效果</span></div>';

    h += '<div class="grid grid-4">' +
      '<div class="kpi"><span class="kpi-label">总场次</span><span class="kpi-value">' + list.length + ' <small>次</small></span></div>' +
      '<div class="kpi"><span class="kpi-label">总题次</span><span class="kpi-value">' + answered + ' <small>题次</small></span></div>' +
      '<div class="kpi"><span class="kpi-label">综合正确率</span><span class="kpi-value">' + U.pct(answered ? correct / answered : null) + '</span></div>' +
      '<div class="kpi"><span class="kpi-label">近 30 天题次</span><span class="kpi-value">' +
        recent.reduce(function (n, r) { return n + (r.answered || 0); }, 0) + ' <small>题次</small></span></div>' +
      '</div>';

    h += '<div class="rs-filter mt-16" id="un-filter">' +
      '<label>来源 <select data-un="source"><option value="">全部</option>' +
      UN_SOURCES.map(function (s) {
        return '<option value="' + s.key + '"' + (unFilter.sources.length === 1 && unFilter.sources[0] === s.key ? ' selected' : '') +
          '>' + s.label + '</option>';
      }).join('') + '</select></label>' +
      '<label>时间 <select data-un="range"><option value=""' + (unFilter.range === 'all' ? ' selected' : '') + '>全部</option>' +
      '<option value="7d"' + (unFilter.range === '7d' ? ' selected' : '') + '>近 7 天</option>' +
      '<option value="30d"' + (unFilter.range === '30d' ? ' selected' : '') + '>近 30 天</option></select></label>' +
      '<label>题型 <select data-un="kind"><option value=""' + (!unFilter.kinds.length ? ' selected' : '') + '>全部</option>' +
      Object.keys(KIND_LABELS).map(function (k) {
        return '<option value="' + k + '"' + (unFilter.kinds.length === 1 && unFilter.kinds[0] === k ? ' selected' : '') +
          '>' + KIND_LABELS[k] + '</option>';
      }).join('') + '</select></label>' +
      '<label>模块 <select data-un="module"><option value=""' + (!unFilter.modules.length ? ' selected' : '') + '>全部</option>' +
      RK.MODULES.map(function (m) {
        return '<option value="' + m.key + '"' + (unFilter.modules.length === 1 && unFilter.modules[0] === m.key ? ' selected' : '') +
          '>' + m.short + '</option>';
      }).join('') + '</select></label>' +
      '<button type="button" class="btn btn-sm btn-ghost" data-act="un-clear">清空筛选</button></div>';
    h += '<div class="dim mt-8" style="font-size:12px">共 ' + all.length + ' 条记录，当前 ' + list.length +
      ' 条。时间按完成时刻筛选；模块按试卷 / 练习的 byModule 明细筛选；题型只对含逐题明细的自编练习生效，真题与测评模考记录只有模块明细，选中题型时不参与统计。筛选不落盘。</div>';

    h += '<div class="divider"></div><h3 style="font-size:14px;margin-bottom:8px">来源对照</h3>';
    h += '<table class="table"><thead><tr><th>来源</th><th>场次</th><th>题次</th><th>答对</th>' +
      '<th>正确率</th><th>平均折算分</th><th>最近记录</th></tr></thead><tbody>';
    UN_SOURCES.forEach(function (s) {
      var rows = list.filter(function (r) { return r.source === s.key; });
      var n = rows.reduce(function (a, r) { return a + (r.answered || 0); }, 0);
      var ok = rows.reduce(function (a, r) { return a + (r.correct || 0); }, 0);
      var scored = rows.filter(function (r) { return r.score !== null && r.score !== undefined; });
      var avgScore = scored.length ? Math.round(scored.reduce(function (a, r) { return a + r.score; }, 0) / scored.length) : null;
      var lastTs = rows.length ? rows[rows.length - 1].ts : null;
      h += '<tr><td><i class="dot" style="background:' + s.color + '"></i> ' + s.label + '</td>' +
        '<td class="mono">' + rows.length + '</td><td class="mono">' + n + '</td><td class="mono">' + ok + '</td>' +
        '<td>' + RK.ui.bar(n ? ok / n : null) + '<span class="dim" style="font-size:12px">' + U.pct(n ? ok / n : null) + '</span></td>' +
        '<td class="mono">' + (avgScore === null ? '—' : avgScore + ' / 75') + '</td>' +
        '<td class="dim">' + (lastTs ? U.fmtDateTime(lastTs) : '—') + '</td></tr>';
    });
    h += '</tbody></table>';

    h += '<div class="grid grid-2 stats-chart-grid mt-16">';
    h += '<div class="card" style="box-shadow:none;background:var(--surface-2)">' +
      '<div class="card-head"><h2>近 8 周正确率趋势</h2><span class="hint">折算 75 分 · 每 7 天一档</span></div>' +
      '<div class="rs-legend">' + UN_SOURCES.map(function (s) {
        return '<span><i style="background:' + s.color + '"></i>' + s.label + '</span>';
      }).join('') + '</div>' +
      '<div class="chart-wrap"><canvas class="chart" id="un-line"></canvas></div>' +
      '<div class="dim mt-8" style="font-size:12px">0 表示该周该来源没有记录；横轴为按周对齐的日期，不是「第 N 次」。</div></div>';
    h += '<div class="card" style="box-shadow:none;background:var(--surface-2)">' +
      '<div class="card-head"><h2>薄弱考点 TOP</h2><span class="hint">真题累计 + 练习逐题 · 正确率升序</span></div>';
    if (!weak.length) h += RK.ui.empty('当前筛选下没有正确率低于 60%（样本 ≥ 3 题）的考点');
    else {
      h += '<table class="table"><thead><tr><th>考点</th><th>作答</th><th>正确率</th></tr></thead><tbody>';
      weak.forEach(function (x) {
        h += '<tr><td>' + U.esc(RK.moduleName(x.module)) + ' · ' + U.esc(x.topic) + '</td>' +
          '<td class="mono">' + x.right + ' / ' + x.total + '</td>' +
          '<td>' + RK.ui.bar(x.rate) + '<span class="dim" style="font-size:12px">' + U.pct(x.rate) + '</span></td></tr>';
      });
      h += '</tbody></table>';
    }
    h += '<div class="dim mt-8" style="font-size:12px">测评 / 模考记录只有模块明细，不参与考点聚合。</div></div>';
    h += '</div>';

    h += '<div class="divider"></div><h3 style="font-size:14px;margin-bottom:8px">模块掌握度对照 <span class="dim mono">按当前筛选</span></h3>';
    h += '<table class="table"><thead><tr><th>模块</th>' +
      UN_SOURCES.map(function (s) { return '<th style="width:130px">' + s.label + '</th>'; }).join('') +
      '<th style="width:130px">合计</th></tr></thead><tbody>';
    RK.MODULES.forEach(function (m) {
      var cells = UN_SOURCES.map(function (s) {
        var row = stats[s.key][m.key];
        return '<td>' + (row.total ? RK.ui.bar(row.right / row.total) +
          '<span class="dim" style="font-size:12px">' + U.pct(row.right / row.total) + ' · ' + row.total + ' 题</span>' : '<span class="dim">—</span>') + '</td>';
      }).join('');
      var mt = 0, mr = 0;
      UN_SOURCES.forEach(function (s) {
        var row = stats[s.key][m.key];
        mt += row.total; mr += row.right;
      });
      h += '<tr><td><i class="dot" style="background:' + m.color + '"></i> ' + U.esc(m.name) + '</td>' + cells +
        '<td>' + (mt ? RK.ui.bar(mr / mt) + '<span class="dim" style="font-size:12px">' + U.pct(mr / mt) + ' · ' + mt + ' 题</span>' : '<span class="dim">—</span>') + '</td></tr>';
    });
    h += '</tbody></table>';

    h += '<div class="divider"></div><h3 style="font-size:14px;margin-bottom:8px">统一记录流 <span class="dim mono">' +
      list.length + ' / ' + all.length + '</span></h3>';
    if (!list.length) h += RK.ui.empty('当前筛选条件下没有记录');
    else {
      var recordOrder = list.slice().reverse();
      var recordPage = pageSlice('statsUnified', recordOrder.length);
      h += pagerHtml('statsUnified', recordOrder.length, '综合记录');
      h += '<table class="table"><thead><tr><th>日期</th><th>来源</th><th>内容</th><th>题量</th>' +
        '<th>答对</th><th>正确率</th><th>折算分</th><th>用时</th></tr></thead><tbody>';
      recordOrder.slice(recordPage.start, recordPage.end).forEach(function (r) {
        var src = UN_SOURCES.filter(function (s) { return s.key === r.source; })[0];
        h += '<tr><td class="dim nowrap">' + U.fmtDateTime(r.ts) + '</td>' +
          '<td>' + (src ? '<i class="dot" style="background:' + src.color + '"></i> ' + src.label : r.source) + '</td>' +
          '<td>' + U.esc(r.label) + '</td>' +
          '<td class="mono">' + r.correct + ' / ' + r.answered + '</td>' +
          '<td class="mono">' + r.correct + '</td>' +
          '<td>' + RK.ui.bar(r.rate) + '<span class="dim" style="font-size:12px">' + U.pct(r.rate) + '</span></td>' +
          '<td class="mono">' + (r.score === null || r.score === undefined ? '—' : r.score) + '</td>' +
          '<td class="dim">' + (r.usedSec ? U.fmtDuration(r.usedSec) : '—') + '</td></tr>';
      });
      h += '</tbody></table>';
      h += pagerHtml('statsUnified', recordOrder.length, '综合记录');
    }
    h += '</div>';
    return h;
  }

  function mountUnifiedStats(el) {
    var list = unFiltered();
    var weeks = unWeekBuckets(list);
    var line = el.querySelector('#un-line');
    if (line) {
      var series = UN_SOURCES.map(function (s) { return weeks.series[s.key]; });
      RK.drawLine(line, series, {
        max: 75, passLine: 45, height: 220,
        colors: UN_SOURCES.map(function (s) { return s.color; })
      });
    }
    var box = el.querySelector('#un-filter');
    if (box) {
      Array.prototype.forEach.call(box.querySelectorAll('[data-un]'), function (input) {
        input.addEventListener('change', function () {
          var key = input.getAttribute('data-un');
          var val = input.value;
          if (key === 'range') unFilter.range = val || 'all';
          else if (key === 'source') unFilter.sources = val ? [val] : UN_SOURCES.map(function (s) { return s.key; });
          else {
            var field = key === 'kind' ? 'kinds' : 'modules';
            unFilter[field] = val ? [val] : [];
          }
          pageState.statsUnified.page = 1;
          RK.router.render();
        });
      });
      var clearBtn = box.querySelector('[data-act="un-clear"]');
      if (clearBtn) clearBtn.addEventListener('click', function () {
        unFilter = { sources: UN_SOURCES.map(function (s) { return s.key; }), kinds: [], modules: [], range: 'all' };
        pageState.statsUnified.page = 1;
        RK.router.render();
      });
    }
  }

  /* URL 参数 tab 可指定页签，便于从其他页面直达；无参数时沿用页内状态 */
  function resolveTab(params) {
    var tab = params && params.tab;
    return (tab === 'real' || tab === 'afternoonReal' || tab === 'practice' || tab === 'mock' || tab === 'brush' || tab === 'unified') ? tab : statsTab;
  }

  /* 下午真题成绩：作答记录与分数按 recordId 关联，独立统计，不混入其他成绩来源 */
  function renderAfternoonRealStats() {
    var st = RK.afternoonRealRecord.stats();
    var rows = RK.afternoonRealRecord.rows();
    var h = '<section class="card"><div class="card-head"><h2>下午真题分析</h2>' +
      '<span class="hint">考试式作答仅记录文本，不自动判分；分数由本人按作答记录 ID 录入</span></div>';
    h += '<div class="grid grid-3">' +
      '<div class="kpi"><span class="kpi-label">作答次数</span><span class="kpi-value">' + st.attempts + '</span></div>' +
      '<div class="kpi"><span class="kpi-label">已录分</span><span class="kpi-value">' + st.scored + ' <small>次</small></span></div>' +
      '<div class="kpi"><span class="kpi-label">平均 / 最高</span><span class="kpi-value">' +
      (st.avg === null ? '—' : st.avg + ' / ' + st.best) + ' <small>/ 75</small></span></div></div>';
    h += '<div class="dim mt-8" style="font-size:12px">取数口径：仅下午真题作答记录与本人录入分数；不混入上午真题 real_scores、自编下午题 afternoon_scores 与模考 exams。</div>';
    h += '</section>';

    h += '<div class="card mt-16"><div class="card-head"><h2>作答记录与分数录入</h2>' +
      '<span class="hint">分数 0~75，可填 0.5；重复录入覆盖同一记录</span></div>';
    if (!rows.length) {
      h += '<div class="empty">还没有下午真题作答记录。到「真题题库 → 下午卷」按考试方式完成一套后，会在此生成记录。</div></div>';
      return h;
    }
    var rowPage = pageSlice('statsAfternoonReal', rows.length);
    h += pagerHtml('statsAfternoonReal', rows.length, '下午真题记录');
    h += '<table class="table"><thead><tr><th>记录 ID</th><th>套卷</th><th>作答时间</th><th>大题 / 已作答</th><th>分数</th><th>录入</th></tr></thead><tbody>';
    rows.slice(rowPage.start, rowPage.end).forEach(function (r) {
      h += '<tr><td class="mono" style="font-size:11.5px">' + U.esc(r.id) + '</td>' +
        '<td>' + U.esc(r.paperLabel || r.paperKey || '—') + '</td>' +
        '<td class="mono">' + U.fmtDateTime(r.ts) + '</td>' +
        '<td class="mono">' + r.answered + ' / ' + r.count + '</td>' +
        '<td class="mono"><strong>' + (r.score === null ? '—' : r.score) + '</strong></td>' +
        '<td><div class="row" style="gap:6px"><input type="number" min="0" max="75" step="0.5" ' +
        'value="' + (r.score === null ? '' : r.score) + '" placeholder="0~75" ' +
        'data-af-real-score="' + U.esc(r.id) + '" style="width:88px" />' +
        '<button type="button" class="btn btn-sm" data-act="af-real-score-save" data-id="' + U.esc(r.id) + '">保存</button></div></td></tr>';
    });
    h += '</tbody></table>';
    h += pagerHtml('statsAfternoonReal', rows.length, '下午真题记录');
    h += '</div>';
    return h;
  }

  function renderStatsTabs(tab) {
    var tabs = [
      { key: 'real', label: '真题分析' },
      { key: 'afternoonReal', label: '下午真题分析' },
      { key: 'practice', label: '练习分析' },
      { key: 'mock', label: '模拟题分析' },
      { key: 'brush', label: '错题回刷分析' },
      { key: 'unified', label: '综合视图' }
    ];
    return '<div class="stats-tabs" role="tablist" aria-label="成绩分析分类">' +
      tabs.map(function (t) {
        var on = tab === t.key;
        return '<button type="button" class="stats-tab' + (on ? ' active' : '') +
          '" data-stats-tab="' + t.key + '" role="tab" aria-selected="' + on + '">' + t.label + '</button>';
      }).join('') + '</div>';
  }

  /* ============================ 成绩分析 ============================ */
  RK.router.add('stats', {
    title: '成绩分析',
    sub: '真题 / 练习 / 测评模考 / 错题回刷与综合视图、模块掌握度、复习建议、数据备份',
    render: function (params) {
      var mastery = RK.mastery();
      var tab = resolveTab(params);
      var h = renderStatsTabs(tab);
      h += '<div class="dim mt-8" style="font-size:12px;line-height:1.8">口径分界线：2026-12-24 起回刷作答只写独立流水 <span class="mono">rk_sd_brush_logs</span>，不再进入真题/练习成绩与公共模块掌握度；此前已混入的旧记录保留不回填，跨该日期的折线趋势与正确率不可直接连比。计划配额 531 为首轮精做口径，不是题库上限。</div>';
      h += tab === 'real' ? renderRealStats() :
        tab === 'afternoonReal' ? renderAfternoonRealStats() :
          tab === 'practice' ? renderPracticeStats() :
            tab === 'mock' ? renderMockStats() :
              tab === 'brush' ? renderBrushStats() : renderUnifiedStats();

      h += '<section class="stats-common">' +
        '<div class="stats-common-head"><div><h2>公共统计 · 模块掌握度</h2>' +
        '<p>口径：全部作答记录（练习 + 考试），不随上方真题 / 练习 / 模考 / 综合页签切换</p></div>' +
        '<span class="badge badge-plain">公共区</span></div>';
      h += '<div class="card"><div class="card-head"><h2>模块掌握度雷达</h2>' +
        '<span class="hint">13 个模块累计正确率，网格每圈 25%；未练模块记 0</span></div>';
      h += '<div class="chart-wrap"><canvas class="chart" id="radar-chart"></canvas></div>';
      h += '<div class="dim mt-8" style="font-size:12px">与下方「模块掌握度」表同源：按全部作答记录（练习 + 考试）计算正确率；无作答记录的模块落在圆心。</div>';
      h += '</div>';

      h += '<div class="card mt-16"><div class="card-head"><h2>模块掌握度</h2>' +
        '<span class="hint">基于全部作答记录（练习 + 考试）</span></div>';
      h += '<table class="table"><thead><tr><th>模块</th><th style="width:80px">权重</th><th style="width:80px">作答</th><th style="width:120px">正确率</th><th style="width:90px">评价</th></tr></thead><tbody>';
      RK.MODULES.forEach(function (m) {
        var s = mastery[m.key];
        h += '<tr><td><i class="dot" style="background:' + m.color + '"></i> ' + U.esc(m.name) + '</td>' +
          '<td class="mono">' + m.weight + '</td>' +
          '<td class="mono">' + s.total + '</td>' +
          '<td>' + RK.ui.bar(s.rate) + '<span class="dim" style="font-size:12px">' + (s.rate === null ? '未练' : U.pct(s.rate)) + '</span></td>' +
          '<td>' + (s.rate === null ? '<span class="dim">—</span>' :
            s.rate >= 0.75 ? RK.ui.badge('扎实', 'badge-ok') :
              s.rate >= 0.55 ? RK.ui.badge('待巩固', 'badge-warn') : RK.ui.badge('薄弱', 'badge-bad')) + '</td></tr>';
      });
      h += '</tbody></table></div>';
      h += '</section>';

      h += '<div class="divider"></div>';

      var weeks = RK.weeklyHours();
      var doneHours = 0, activeWeeks = 0;
      weeks.forEach(function (wk) {
        doneHours += wk.hours;
        if (wk.hours > 0) activeWeeks += 1;
      });
      h += '<div class="card mt-16"><div class="card-head"><h2>每周已完成计划时长</h2>' +
        '<span class="hint">共 ' + weeks.length + ' 周 · 累计 ' + doneHours + ' 小时 / ' + activeWeeks + ' 周有打卡</span></div>';
      if (!weeks.length) {
        h += RK.ui.empty('学习计划数据未加载');
      } else {
        h += '<div class="chart-wrap"><canvas class="chart" id="weekly-chart"></canvas></div>';
      }
      h += '<div class="dim mt-8" style="font-size:12px">口径：按任务所属计划周汇总「已打卡任务的计划 hours」，未打卡不计。打卡记录没有时间戳，这不是实测学习用时；与「学习计划 → 累计投入」同源。</div>';
      h += '</div>';

      h += '<div class="card mt-16"><div class="card-head"><h2>数据管理</h2>' +
        '<span class="hint">数据仅存于本机浏览器，换设备需手动备份</span></div>';
      h += '<div class="row-wrap" style="align-items:center">' +
        '<label style="display:inline-flex;align-items:center;gap:6px;font-size:13px">' +
        '<input type="radio" name="backup-mode" value="full" checked /> 完整导出</label>' +
        '<label style="display:inline-flex;align-items:center;gap:6px;font-size:13px">' +
        '<input type="radio" name="backup-mode" value="selected" /> 选择性导出</label></div>';
      h += '<div id="backup-cats" style="display:none;margin-top:10px;padding:10px;border:1px solid rgba(128,128,128,.35);border-radius:8px">' +
        '<div class="dim" style="font-size:12px;margin-bottom:6px">勾选要包含的数据类别（默认全选）：</div>' +
        '<div class="row-wrap">' + BACKUP_CATEGORIES.map(function (c) {
          return '<label style="display:inline-flex;align-items:center;gap:5px;font-size:13px">' +
            '<input type="checkbox" data-backup-key="' + c.key + '" checked /> ' + U.esc(c.label) + '</label>';
        }).join('') + '</div></div>';
      h += '<div id="backup-progress" class="dim mt-8" style="font-size:12px;min-height:18px" role="status" aria-live="polite"></div>';
      h += '<div class="row-wrap">' +
        '<button class="btn btn-ghost" data-act="export">导出备份（JSON）</button>' +
        '<button class="btn btn-ghost" data-act="import">导入备份（JSON）</button>' +
        '<button class="btn btn-ghost" data-act="clear">清空全部记录</button>' +
        '<input type="file" id="import-file" accept=".json,application/json" hidden />' +
        '</div>';
      h += '<div class="dim mt-8" style="font-size:12px">完整导出含全部 ' + BACKUP_CATEGORIES.length +
        ' 类数据；选择性导出仅含勾选类别，导入时未包含的类别保持本机不变。备份内 _meta 记录版本、模式、类别与各字段说明；旧版四字段备份仍可导入。</div>';
      h += '</div>';

      return h;
    },

    mount: function (el, params) {
      var tab = resolveTab(params);
      Array.prototype.forEach.call(el.querySelectorAll('[data-stats-tab]'), function (btn) {
        btn.addEventListener('click', function () {
          var next = btn.getAttribute('data-stats-tab');
          if (next === resolveTab(RK.router.parse().params)) return;
          statsTab = next;
          /* 带 ?tab= 直达时同步 URL，否则点击会被 URL 参数覆盖回旧页签 */
          if (RK.router.parse().params.tab) {
            var path = '#/stats?tab=' + next;
            if (window.location.hash === path) RK.router.render();
            else window.location.hash = path;
          } else RK.router.render();
        });
      });

      if (tab === 'real') mountRealStats(el);
      else if (tab === 'afternoonReal') { /* 分数录入在下方统一 click 委托处理，无图表 */ }
      else if (tab === 'practice') mountPracticeStats(el);
      else if (tab === 'mock') mountMockStats(el);
      else if (tab === 'brush') mountBrushStats(el);
      else mountUnifiedStats(el);

      var radar = el.querySelector('#radar-chart');
      if (radar) {
        var mastery = RK.mastery();
        RK.drawRadar(radar, RK.MODULES.map(function (m) {
          var s = mastery[m.key] || { rate: null };
          return { label: m.short, value: s.rate === null ? 0 : s.rate, color: m.color };
        }));
      }

      var weekly = el.querySelector('#weekly-chart');
      if (weekly) {
        RK.drawBars(weekly, RK.weeklyHours().map(function (wk) {
          return { label: wk.label, value: wk.hours };
        }), { height: 200 });
      }

      var modeRadios = el.querySelectorAll('input[name="backup-mode"]');
      Array.prototype.forEach.call(modeRadios, function (radio) {
        radio.addEventListener('change', function () {
          if (!radio.checked) return;
          var box = el.querySelector('#backup-cats');
          if (box) box.style.display = radio.value === 'selected' ? 'block' : 'none';
          setBackupProgress(el, radio.value === 'full' ?
            '完整导出：将包含全部 ' + BACKUP_CATEGORIES.length + ' 类数据' :
            '选择性导出：仅包含勾选的数据类别');
        });
      });

      /* 分页：与错题本同一套 data-pg-* 委托与状态处理，切条数回到第 1 页 */
      el.addEventListener('click', function (e) {
        var pg = e.target.closest('[data-pg-size], [data-pg-page], [data-pg-step]');
        if (!pg) return;
        var key = pg.getAttribute('data-pg-key');
        var ps = pageState[key];
        if (!ps) return;
        if (pg.hasAttribute('data-pg-size')) {
          ps.size = Number(pg.getAttribute('data-pg-size')) || 20;
          ps.page = 1;
        } else if (pg.hasAttribute('data-pg-page')) {
          ps.page = Number(pg.getAttribute('data-pg-page')) || 1;
        } else {
          ps.page += Number(pg.getAttribute('data-pg-step')) || 0;
        }
        RK.router.render();
      });

      el.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-act]');
        if (!btn) return;
        var act = btn.getAttribute('data-act');

        if (act === 'af-real-score-save') {
          var id = btn.getAttribute('data-id');
          var input = el.querySelector('[data-af-real-score="' + id + '"]');
          var raw = input ? String(input.value || '') : '';
          if (!raw.trim()) { RK.toast('请先填写分数'); return; }
          var saved = RK.afternoonRealRecord.setScore(id, raw);
          if (!saved) { RK.toast('分数需为 0~75'); return; }
          RK.toast('已保存 ' + saved.score + ' 分');
          RK.router.render();
          return;
        }

        if (act === 'import') {
          var fileInput = el.querySelector('#import-file');
          if (fileInput) fileInput.click();
          return;
        }

        if (act === 'export') {
          var checked = el.querySelector('input[name="backup-mode"]:checked');
          var keys;
          if (checked && checked.value === 'selected') {
            keys = [];
            Array.prototype.forEach.call(el.querySelectorAll('[data-backup-key]'), function (cb) {
              if (cb.checked) keys.push(cb.getAttribute('data-backup-key'));
            });
          } else {
            keys = BACKUP_CATEGORIES.map(function (c) { return c.key; });
          }
          runExport(el, btn, keys);
        }

        if (act === 'clear') {
          RK.modal({
            title: '确认清空全部记录？',
            html: '<p class="muted">将删除计划打卡、错题本、作答统计、成绩记录、题目收藏与重点标记，且无法恢复。建议先导出备份。</p>',
            okText: '确认清空',
            onOk: function () {
              RK.record.clearAll();
              RK.toast('已清空');
              RK.router.render();
              return true;
            }
          });
        }
      });

      var importInput = el.querySelector('#import-file');
      if (importInput) {
        importInput.addEventListener('change', function () {
          var file = importInput.files && importInput.files[0];
          importInput.value = '';   /* 允许连续选择同一个文件 */
          if (!file) return;
          if (file.size > 5 * 1024 * 1024) {
            RK.toast('文件过大，备份通常不超过 1MB');
            return;
          }
          var reader = new FileReader();
          reader.onload = function () { importBackup(String(reader.result || '')); };
          reader.onerror = function () { RK.toast('读取文件失败'); };
          reader.readAsText(file, 'utf-8');
        });
      }
    }
  });
})(window.RK);
