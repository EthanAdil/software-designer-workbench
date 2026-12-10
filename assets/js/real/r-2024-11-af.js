/* 2024 年下半年下午卷片段（只读归档，单源·待核对） */
(function (RK) {
  'use strict';
  RK.real.registerPaper({
    "key": "2024-11-af", "year": 2024, "half": "下半年", "label": "2024 年下半年 · 下午卷（片段）",
    "exam": "软件设计师（中级）· 下午卷（应用技术）", "paperType": "afternoon",
    "total": 6, "included": 1, "absent": "试题二~六：仅有考点或片段答案，题面与答案未同源核对，暂不入库。",
    "source": "docs/真题/（联网片段，未落盘）",
    "sourceLabel": "原创力文档 2024 下半年下午真题及详解（联网片段）",
    "answerSource": "名校题库/原创力文档同源答案片段",
    "answerSourceUrl": "https://m.book118.com/html/2024/0812/8130132023006120.shtm",
    "explanationSource": "依据公开题面与答案片段整理（四段自编）",
    "verified": "single-source", "pending": false,
    "sourceNote": "2026-12-10 联网检索片段入库；仅收题面与答案同源且题号可对应的一题，标注单源·待核对；配图见原卷，未入库。"
  });
  RK.real.register([
    {
      "id": "ZR-2024-11-AF-01", "paper": "2024-11-af", "no": 1,
      "module": "software-engineering", "topic": "数据流图 · 在线作业批改", "kind": "case",
      "stem": "试题一（共 15 分）\n某慕课教育平台拟添加在线作业批改系统：学生提交电子作业并存储；教师下载未批改作业并按题打分与整体评价；上传批改后作业并存储；系统记录分数评价并通知学生；学生可查看批改结果；教务人员抽取批改样本形成抽检报告给教师。数据流图如下。\n【问题 1】（3 分）用说明中的词语给出上下文图实体 E1~E3。\n【问题 2】（4 分）用说明中的词语给出 0 层图数据存储 D1~D4。\n【问题 3】（6 分）补充 0 层图缺失数据流及起点终点。\n【问题 4】（2 分）若通知通过第三方 Email 系统发送，需对两层图做哪些修改？",
      "figures": [{"src": "assets/img/real/2024-11-af/q1-dfd.webp", "alt": "在线作业批改系统上下文图：E1 学生、E2 讲师、E3 教务人员三个外部实体与中心系统", "caption": "上下文数据流图（按答案口径重绘，非原卷图）"}],
      "blanks": [
        { "id": "q1-1", "label": "E1~E3", "answerText": "E1 学生；E2 讲师；E3 教务人员" },
        { "id": "q1-2", "label": "D1~D4", "answerText": "D1 提交的作业表；D2 学生表；D3 讲师表；D4 批改后的作业表" },
        { "id": "q1-3", "label": "缺失数据流", "answerText": "作业提交信息 E1→P1；批改后作业 P4→D4；批改反馈 P5→E1；抽检报告 P7→E3（按图中编号作答，含义正确即可）" },
        { "id": "q1-4", "label": "第三方 Email 修改", "answerText": "在上下文图增加外部实体“第三方 Email 系统”；原“通知学生/讲师”的数据流改为指向该实体，并由该实体向用户发送邮件；0 层图增加 Email 发送加工或将数据流改接至该新实体，保持父子图平衡。" }
      ],
      "answerText": "E1~E3、D1~D4、补流与第三方 Email 修改。",
      "explanation": "按说明角色定实体、按“存储”定数据存储；缺流由加工输入反推；外部通知系统化为外部实体后须同步父子图。",
      "group": 1, "blank": 0, "verified": "single-source",
      "note": "2026-12-10 联网检索补齐；题面取原创力文档 https://max.book118.com/html/2024/0618/8056030110006101.shtm ，答案取同源详解 https://m.book118.com/html/2024/0812/8130132023006120.shtm 。同场次另有考生回忆版场景冲突，题号对应关系待核。"
    }
  ]);
})(window.RK);
