/* ==========================================================================
 * r-2023-05-af.js —— 2023 年上半年 下午卷（应用技术）真题：只读归档
 * 来源：docs/真题/2009-2023真题官方卷/2023年上半年下午试卷-更新中.pdf
 *       docs/真题/2009-2023真题答案解析/【富国老师】2023年上半年软件设计师下午真题及参考答案.pdf
 * 试题四题干在原卷标「更新中」，暂不入库；试题五/六图亦标「更新中」。
 * ========================================================================== */
(function (RK) {
  'use strict';

  RK.real.registerPaper({
    "key": "2023-05-af",
    "year": 2023,
    "half": "上半年",
    "label": "2023 年上半年 · 下午卷",
    "exam": "软件设计师（中级）· 下午卷（应用技术）",
    "paperType": "afternoon",
    "total": 6,
    "included": 5,
    "absent": "试题四：原卷题干标「更新中」，暂不入库。",
    "source": "docs/真题/2009-2023真题官方卷/2023年上半年下午试卷-更新中.pdf",
    "sourceLabel": "本地 2023 上半年下午卷（更新中）",
    "answerSource": "富国老师 2023 上半年下午真题及参考答案",
    "answerSourceUrl": "docs/真题/2009-2023真题答案解析/【富国老师】2023年上半年软件设计师下午真题及参考答案.pdf",
    "explanationSource": "依据本地卷面与参考答案整理（四段自编）",
    "verified": "single-source",
    "pending": false,
    "sourceNote": "只读归档；配图按图号裁切自本地 PDF，见 assets/img/real/2023-05-af/。"
  });

  RK.real.register([
    {
      "id": "ZR-2023-05-AF-01",
      "paper": "2023-05-af",
      "no": 1,
      "module": "software-engineering",
      "topic": "数据流图",
      "kind": "case",
      "figures": [
        { "src": "assets/img/real/2023-05-af/q1-fig1-1.webp", "alt": "图 1-1 农事管理服务平台上下文数据流图，含 E1~E4", "caption": "图 1-1 上下文数据流图" },
        { "src": "assets/img/real/2023-05-af/q1-fig1-2.webp", "alt": "图 1-2 农事管理服务平台 0 层数据流图，含 P1~P5、D1~D4", "caption": "图 1-2 0 层数据流图" }
      ],
      "stem": "试题一（共 15 分）\n阅读下列说明和图，回答问题 1 至问题 4。\n【说明】农事管理服务平台：人员管理（管理员管租户、租户管农户）、基地管理、种植管理（农事过程、提醒、逾期告警）、投入品管理、信息服务（查询、对比、统计、第三方 APP 接口）。\n【问题 1】（4 分）用说明中的词语给出图 1-1 中 E1~E4 名称。\n【问题 2】（4 分）用说明中的词语给出图 1-2 中 D1~D4 名称。\n【问题 3】（4 分）补充图 1-2 中缺失的数据流及起点终点。\n【问题 4】（3 分）给出“农事信息请求”数据流的组成。",
      "blanks": [
        { "id": "q1-1", "label": "问题 1 · E1~E4", "answerText": "E1 平台管理员；E2 农户；E3 租户；E4 第三方软件" },
        { "id": "q1-2", "label": "问题 2 · D1~D4", "answerText": "D1 人员表；D2 基地及地块数据表；D3 农事过程表；D4 农事活动表" },
        { "id": "q1-3", "label": "问题 3 · 缺失数据流", "answerText": "投入品消耗：D4→P4；农事过程信息：D3→P5；农事活动信息：D4→P5；实施计划：D3→P3" },
        { "id": "q1-4", "label": "问题 4 · 数据流组成", "answerText": "账号、密码、查询" }
      ],
      "answerText": "E1~E4、D1~D4、4 条缺失流、农事信息请求由账号/密码/查询组成。",
      "explanation": "按说明中的角色与“存储”措辞识别实体和存储；第三方接口请求必带账号与查询条件。",
      "group": 1,
      "blank": 0,
      "verified": "single-source",
      "note": "答案取自富国老师参考答案。"
    },
    {
      "id": "ZR-2023-05-AF-02",
      "paper": "2023-05-af",
      "no": 2,
      "module": "database",
      "topic": "数据库设计",
      "kind": "case",
      "figures": [
        { "src": "assets/img/real/2023-05-af/q2-fig2-1.webp", "alt": "图 2-1 汽车零件采购系统实体联系图，含供应商、零件、车型与采购联系", "caption": "图 2-1 实体联系图" }
      ],
      "stem": "试题二（共 15 分）\n阅读下列说明，回答问题 1 至问题 3。\n【说明】新能源汽车零件采购系统：供应商（名称、地址、电话）、零件（编码、名称、价格）、车型（编号、名称、规格）；某车型某零件可从多家供应商采购，还记录采购数量与日期。\n【逻辑结构设计】采购（车型编号，供应商名称，（a），（b），采购日期）。\n【问题 1】（5 分）补充图 2-1 实体联系图（不增加新实体）。\n【问题 2】（3 分）补（a）（b）并标注 PK/FK。\n【问题 3】（7 分）新增门店销售情况：给出新增实体、联系及关系模式并标 PK/FK。",
      "blanks": [
        { "id": "q2-1", "label": "问题 1 · ER 补充", "answerText": "补零件—采购、车型—采购、供应商—采购三条联系（采购为多对多联系，连接车型、零件、供应商）" },
        { "id": "q2-2", "label": "问题 2 · (a)(b)", "answerText": "(a) 零件编码；(b) 采购数量；采购主键为（车型编号，供应商名称，零件编码），外键车型编号、供应商名称、零件编码" },
        { "id": "q2-3", "label": "问题 3 · 门店销售", "answerText": "新增“门店”实体与“销售”联系；门店（编号，地址，电话）；销售（车型编号，门店编号，销售数量，销售日期）。" }
      ],
      "answerText": "(a) 零件编码、(b) 采购数量及 PK/FK；新增门店与销售关系模式。",
      "explanation": "采购是车型、零件、供应商三方联系；多对多须用两端码联合主键；门店销售独立成关系模式。",
      "group": 1,
      "blank": 0,
      "verified": "single-source",
      "note": "问题 1 按解析 ER 图与说明整理。"
    },
    {
      "id": "ZR-2023-05-AF-03",
      "paper": "2023-05-af",
      "no": 3,
      "module": "oo-uml",
      "topic": "UML 建模 · 观察者模式",
      "kind": "case",
      "figures": [
        { "src": "assets/img/real/2023-05-af/q3-fig3-1.webp", "alt": "图 3-1 数字图书馆用例图，含浏览资源、下载资源、检索资源及 include 关系", "caption": "图 3-1 用例图" },
        { "src": "assets/img/real/2023-05-af/q3-fig3-2.webp", "alt": "图 3-2 数字图书馆初始类图，含 MinorDB、C1~C8 与 Search 等类", "caption": "图 3-2 类图" }
      ],
      "stem": "试题三（共 15 分）\n某高校数字图书馆系统：镜像数据库（MinorDB）提供会议论文、期刊论文、学位论文浏览/检索/下载；用户含学生、教师、其他人员；提供按题名/作者/来源检索；记录下载次数。\n【问题 1】（8 分）给出图 3-1 中 C1~C8 对应类名。\n【问题 2】（4 分）给出 C1~C4 关键属性。\n【问题 3】（3 分）用户关注资源他引次数变化时通知用户，应增加哪种设计模式？说明原因。",
      "blanks": [
        { "id": "q3-1", "label": "问题 1 · C1~C8", "answerText": "C1 Resoure；C2 ConferencePaper；C3 JounalArticle；C4 Thesis；C5 User；C6 Student；C7 Teacher；C8 Staff（C6~C8 顺序可互换）" },
        { "id": "q3-2", "label": "问题 2 · C1~C4 属性", "answerText": "C1：题名、作者、发表时间、来源、被引次数、下载次数；C2：会议名称、召开时间、召开地点；C3：期刊名称、出版月份、期号、主办单位；C4：学位类别、毕业学校、专业、指导教师" },
        { "id": "q3-3", "label": "问题 3 · 设计模式", "answerText": "观察者模式。当一个对象状态改变时，所有依赖它的对象都得到通知并自动更新，符合资源他引次数变化时通知关注用户的需求。" }
      ],
      "answerText": "C1~C8 类名、C1~C4 关键属性、观察者模式及原因。",
      "explanation": "类名与属性直接取自说明中的实体描述；一对多自动通知是观察者模式的典型场景。",
      "group": 1,
      "blank": 0,
      "verified": "single-source",
      "note": "类名 Resoure/JounalArticle 为解析原文拼写，照录。"
    },
    {
      "id": "ZR-2023-05-AF-05",
      "paper": "2023-05-af",
      "no": 5,
      "module": "programming-language",
      "topic": "策略模式 · Java",
      "kind": "case",
      "stem": "试题五（共 15 分）\n阅读下列说明和 Java 代码，将应填入（n）处的字句写出。\n【说明】类 Interval 表示由上下界定义的区间，要求用不同格式显示，采用策略模式；类图如下（原卷标注“更新中”，按代码结构重绘）。\n【Java 代码节选】interface PrintStrategy{ public （1）; } class Intervals{ public void printInterval(PrintStrategy pr){ （2）; } } class PrintIntervalsComma/Dots/Line implements PrintStrategy{ public void doPrint(Interval val){...} } public static PrintStrategy getStrategy(TYPE type){ switch(type){ case COMMA: （3）; break; case DOTS: （4）; break; case LINE: （5）; } }\n【问题】填（1）~（5）。",
      "figures": [{"src": "assets/img/real/2023-05-af/q5-strategy-class.webp", "alt": "策略模式类图：Intervals 持有 PrintStrategy 接口，三个 PrintIntervalsXxx 实现类", "caption": "图 5-1 类图（原卷标注更新中，按代码结构重绘）"}],
      "blanks": [
        { "id": "q5-1", "label": "(1)~(2)", "answerText": "(1) void doPrint(Interval val)（或 abstract void doPrint(Interval val)）；(2) pr.doPrint(this)" },
        { "id": "q5-2", "label": "(3)~(5)", "answerText": "(3) st = new PrintIntervalsComma()；(4) st = new PrintIntervalsDots()；(5) st = new PrintIntervalsLine()" }
      ],
      "answerText": "void doPrint(Interval val)、pr.doPrint(this) 与三个具体策略构造。",
      "explanation": "策略接口声明打印方法；上下文把自身传给策略；工厂方法按枚举构造对应策略对象。",
      "group": 1,
      "blank": 0,
      "verified": "single-source",
      "note": "原卷图 5-1 标「更新中」，未裁图；题干未写图号。"
    },
    {
      "id": "ZR-2023-05-AF-06",
      "paper": "2023-05-af",
      "no": 6,
      "module": "programming-language",
      "topic": "策略模式 · C++",
      "kind": "case",
      "stem": "试题六（共 15 分）\n阅读下列说明和 C++ 代码，将应填入（n）处的字句写出。\n【说明】同试题五，用策略模式实现区间不同格式显示，类图如下（原卷标注“更新中”，按代码结构重绘）。\n【问题】填（1）~（5）。",
      "figures": [{"src": "assets/img/real/2023-05-af/q5-strategy-class.webp", "alt": "策略模式类图：Intervals 持有 PrintStrategy 接口，三个 PrintIntervalsXxx 实现类", "caption": "图 5-1 类图（与试题五共用，原卷标注更新中，按代码结构重绘）"}],
      "blanks": [
        { "id": "q6-1", "label": "(1)~(2)", "answerText": "(1) virtual void doPrint(Interval *val) = 0；(2) ptr->doPrint(this)" },
        { "id": "q6-2", "label": "(3)~(5)", "answerText": "(3) st = new PrintIntervalsComma()；(4) st = new PrintIntervalsDots()；(5) st = new PrintIntervalsLine()" }
      ],
      "answerText": "纯虚 doPrint、ptr->doPrint(this) 与三个具体策略构造。",
      "explanation": "C++ 版策略接口用纯虚函数，上下文通过指针调用策略并传入 this。",
      "group": 1,
      "blank": 0,
      "verified": "single-source",
      "note": "原卷未给出试题六完整代码，仅答案可核对；照录答案。"
    }
  ]);
})(window.RK);
