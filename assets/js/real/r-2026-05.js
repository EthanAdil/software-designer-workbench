/* ==========================================================================
 * r-2026-05.js —— 2026 年上半年 上午卷（考生回忆版，单源·待核对）
 * 来源：希赛网公众号《速来估分！26上软考「软件设计师」真题答案已出》
 *       http://mp.weixin.qq.com/s?__biz=Mzg2NDExMzM3Ng==&mid=2247618867&idx=6&sn=553dbf6dee2b810bf0b8000df6b1fa5a
 * 原卷题号 3~7（LLM 与软件设计），5 空共用题干；英文原文仅做断词与空格规范化，
 * 不改词序与选项。2026-11-25 采集，verified=single-source，核对状态「待核对」。
 * 2026-12-04 配图题补录：第 1~2、8~9、28、35 题原图转存 WebP 后入库；
 * 第 48 题公开答案与本地原图位数不一致，第 74~75 题无公开答案，维持缺口。
 * ========================================================================== */
(function (RK) {
  var SRC = 'http://mp.weixin.qq.com/s?__biz=Mzg2NDExMzM3Ng==&mid=2247618867&idx=6&sn=553dbf6dee2b810bf0b8000df6b1fa5a';
  var E12 = 'https://m.educity.cn/rk/5523479.html';
  var E21 = 'https://m.educity.cn/rk/5523483.html';
  var E31 = 'https://m.educity.cn/rk/5523749.html';
  var E41 = 'https://m.educity.cn/rk/5523750.html';
  var E51 = 'https://m.educity.cn/rk/5523751.html';
  var E61 = 'https://m.educity.cn/rk/5523753.html';
  var A14 = 'http://mp.weixin.qq.com/s?__biz=MzIyNDc3Mzg2OA==&mid=2247502826&idx=6&sn=2ffc6cfaa65da822d09bf80990241925';
  var A21 = 'https://programb.blog.csdn.net/article/details/161895048';
  var A34 = 'http://www.hqwc.cn/a/1382222.html';
  var A61 = 'http://mp.weixin.qq.com/s?__biz=MzYyMTI0MjM2OQ==&mid=2247484615&idx=1&sn=7fad860b70c70712d0195a5b5b4c842e';
  var LBT = 'https://mp.weixin.qq.com/s?__biz=MzYzNzkyODcyMQ==&mid=2247483890&idx=2&sn=00a2b6fb9fe968e2779538f33ddb79d5';
  var E7175 = 'https://m.educity.cn/rk/5523754.html';
  /* 2026-12-08 单源即补：题面取希赛分段页，答案取公开解析页（均标注 2026 上半年） */
  var E1113 = 'https://www.educity.cn/rk/5523482.html';
  var E2930 = 'https://m.educity.cn/rk/5523483.html';
  var E3133 = 'https://www.educity.cn/rk/5523749.html';
  var A2605SUM = 'https://programb.blog.csdn.net/article/details/161895023';
  var A2605FULL = 'https://blog.csdn.net/qq_21318849/article/details/164121905';
  var A2605INHERIT = 'https://rk.51cto.com/article/691955.html';
  var A2605RECUR = 'https://rk.51cto.com/article/633469.html';
  var A2605RISK = 'https://rk.51cto.com/article/691957.html';
  var YYLF = 'https://www.yeyulingfeng.com/a/1376843.html';
  var YYLF35 = 'https://www.yeyulingfeng.com/a/893359.html';
  /* 2026-12-08：希赛分段页 5523482 的智能家居设计模式题组（第 10~13 题共用题干） */
  var patternStem = '欲设计一套智能家居系统，针对特定需求采用适合的设计模式：系统中只需要一个“中央控制器”实例，该需求适合采用____进行设计；控制器需要支持接入不同品牌的灯具（飞利浦、小米等），控制接口要统一，接入新的接口不兼容灯具时不修改原有系统代码，该需求适合采用____进行设计；当传感器检测到温度变化时，空调、加湿器和窗帘等多个设备需要自动做出响应，该需求适合采用____进行设计；系统需要实现“一键场景”功能，开发者将“调光”“开机”“放幕布”等动作封装为实现了统一接口的类，使得“按钮”对象无需了解具体设备细节，只需持有这些动作对象并在点击时触发即可，这一需求适合采用____进行设计。';
  var passage ='The emergence of Large Language Models (LLMs) has fundamentally shifted modern software design toward a highly ______ and interactive process. By interpreting complex, often ambiguous business requirements, these models can instantly generate ______ code for various UML diagrams, such as Mermaid or PlantUML, which allows architects to visualize system structures in seconds. Beyond simple visualization, LLMs now act as advanced "reasoning partners" that help technical leaders select the most suitable ______ patterns, such as Microservices or Event-Driven systems, based on specific project constraints like scalability and budget. While these AI tools significantly enhance the ______ between high-level design documents and actual code implementation, human oversight remains indispensable. Professional architects must meticulously verify all AI-generated outputs to prevent technical ______ - plausible but incorrect suggestions ensuring that the final system remains secure, performant and maintainable over the long term.';

  RK.real.registerPaper({
    "key": "2026-05",
    "year": 2026,
    "half": "上半年",
    "label": "2026 年上半年",
    "exam": "软件设计师（中级）· 上午卷（综合知识）",
    "paperType": "morning",
    "total": 75,
    "included": 75,
    "absent": "无；75 题已齐。2026-12-08 按单源即补口径以希赛分段页题面+公开解析答案补入第 10~13、17~20、29~33 题共 13 题，全部标 single-source·待核对。",
    "excluded": "rkpass（软考在线）2026 上卷为旧题拼装（第 33 题＝2021 上第 4 题、第 17 题＝2018 下第 53 题、第 13 题＝2022 上第 34 题、第 20 题＝2022 上第 17/18 题），已移除由其补入的 13 题；本轮改由希赛分段页题面与 CSDN/51CTO 公开解析补齐，不再采用 rkpass。曾据 rkpass 逐页 product_id 解析接口取答案，与公众号/CSDN/罗卜头回忆版的题号或表述差异见原题级 note。",
    "source": SRC,
    "sourceLabel": "希赛网公众号（考生回忆版·待核对）",
    "answerSource": "希赛网公众号回忆版答案（待核对）",
    "answerSourceUrl": SRC,
    "explanationSource": "依据短文语境与知识点自编（待核对）",
    "verified": "single-source",
    "pending": false,
    "verifyNote": "单源录入·待核对",
    "sourceNote": "2026-12-07 按单源即补口径补入第 74~75 题：题面、四选项与状态机原图取自希赛网分段页 5523754，原页无答案，按公开原图与 UML 状态机动作执行顺序推导得 x=3、最终状态 B，标 recalled·待核对，不提升 verified；其余 13 个缺口题号公开材料仍未见题面+四选项+答案。2026-12-02 补充：第 3~7 题维持希赛公众号原文；新增题面取自希赛网分段页，答案取自希赛公众号答案回忆、CSDN 题目总结或个人学习笔记页。2026-12-04 裁定：第 16 题子网掩码取 255.255.255.224，罗卜头公众号与希赛详细复盘均给出该值且四选项齐全，CSDN 161442842 的答案与自身推导矛盾，故按可核对值补入；第 71~73 题希赛分段页给出真实中文题面，个人学习笔记/CSDN 与夜雨聆风给出答案，按题面补入。第 1~2 题流程图原图 https://img.kuaiwenyun.com/images/article/2026-05/963/Uvk5TAMKbh.png 、第 8~9 题活动图原图 https://img.kuaiwenyun.com/images/article/2026-05/161/zyVdPjRSx5.png 、第 28 题地址变换图 https://img.kuaiwenyun.com/images/article/2026-05/382/TtT5kKBb8N.png 、第 35 题邻接矩阵图 https://img.kuaiwenyun.com/images/article/2026-05/136/GjQhNCXQu1.png 、第 48 题段页式地址结构图 https://img.kuaiwenyun.com/images/article/2026-05/203/cFqzD9ghJH.png 、第 74~75 题状态机图 https://img.kuaiwenyun.com/images/article/2026-05/65/v9tzqJAgjy.png 均已定位；按活动图逐边计算最长工期 64、关键路径 3 条，与希赛及罗卜头答案一致，另一复盘文章的 2 条为误。2026-12-04 配图题续补：六张原图均已下载并转存为 assets/img/real/2026-05/ 下的 WebP（q01-flow、q08-activity、q28-address、q35-matrix、q48-segment、q74-state）。第 1~2、8~9 题题面取自希赛分段页 5523479，答案取自希赛与罗卜头公众号答案页，按流程图复核语句覆盖 2、路径覆盖 8、McCabe 5，按活动图逐边复核最长工期 64、关键路径 3 条，故补入；第 28 题题面取自希赛 5523483，答案取 CSDN 161895048，按原图页表复核 9000 对应物理地址 21288，故补入；第 35 题题面取自希赛 5523749，答案取夜雨聆风 893359，按原图矩阵复核为有向强连通，故补入；个人学习笔记 1382222 对该矩阵给出的“不连通”结论与矩阵可达性不符，未采。第 48 题公开答案按九位段号、十一位页号、十二位页内偏移得出 512 段/2048 页/4K，与本地原图 31~21、20~10、9~0 的位数划分不符，未找到与该原图一致的公开答案，维持缺口；第 74~75 题希赛 5523754 已公开题面与选项但无公开答案，仅存档状态机图维持缺口。2026-12-07 按单源即补口径补入两题：第 27 题题面、四选项与答案取自 51CTO `https://rk.51cto.com/article/633466.html`（答案 A：按插入顺序模拟，A 序列左子树为 65→85→90 链状，B/C/D 均以 85 为左子树根）；另两源 CSDN 161895048 给 D、CSDN 161442842 给 B，矛盾写入题级 note。第 48 题题面、四选项与答案取自个人学习笔记页 `http://www.hqwc.cn/a/1382222.html`（答案 A：段号 9 位得 512 段、页号 11 位得 2048 页、页内 12 位得 4K）；希赛分段页 5523750 题面四选项相同但未给答案，本地原图位数与该公开答案口径不符，矛盾写入题级 note。两题 verified 均保持 single-source。；2026-12-08 rkpass 深挖：paper_id=1072，逐页 product_id 调 tk_jiexi.jsp 补入第 10~13、17~20、29~33 题共 13 题，75 题已满。2026-12-08 复核裁定：rkpass（软考在线）2026 上卷为旧题拼装（第 33 题＝2021 上第 4 题、第 17 题＝2018 下第 53/54 题、第 13 题＝2022 上第 34 题、第 20 题＝2022 上第 17/18 题），已移除由其补入的第 10~13、17~20、29~33 题共 13 题，本套剩余 62 题均取自希赛公众号/希赛网公开原图、罗卜头公众号、51CTO 与个人学习笔记等可核对来源；恢复缺口待可核对原卷。2026-12-08 全新来源补缺：第 10~13 题（智能家居设计模式题组）题面与四选项取自希赛网分段页 https://www.educity.cn/rk/5523482.html （标题“2026年5月23日软考软件设计师考试《基础知识》真题及答案(11-20)”），答案取 CSDN https://programb.blog.csdn.net/article/details/161895023 （2026上半年真题完整解析）；第 17~20 题（字符串+浮点数静态语义错误、缓冲技术目的、运算器组成、系统调用内核态）题面四选项同取 5523482，答案取 CSDN 161895023；第 29~30 题（软件可维护性影响因素、语义分析语法制导翻译）题面四选项取自希赛分段页 https://m.educity.cn/rk/5523483.html （标题“2026年5月23日…(21-30)”），答案取 CSDN 161895023；第 31~33 题（继承、递归式复杂度、风险转移）题面四选项取自希赛分段页 https://www.educity.cn/rk/5523749.html （标题“2026年5月23日…(31-40)”），答案取 51CTO 单题解析 691955/633469/691957（所属试卷标注 2026 年 5 月/6 月软件设计师选择题回忆版）。年份核对：上述题干关键词 WebSearch 均命中标注 2026 上半年软件设计师的页面，未发现标为其他年份/科目的同题；十三题均标 single-source·待核对，不提升 verified。",
    "sourceScope": "希赛网分段页、希赛公众号、罗卜头公众号、CSDN、夜雨聆风、个人学习笔记页；人人文库多份 2026 真题卷与已核对题号错位，未采信"
  });

  RK.real.register([
    {
      "id": "ZR-2026-05-001", "paper": "2026-05", "no": 1,
      "difficulty": 3,
      "module": "software-engineering", "topic": "白盒测试·语句覆盖与路径覆盖",
      "kind": "figure-choice",
      "figures": [
        {"src": "assets/img/real/2026-05/q01-flow.webp", "alt": "程序流程图：Start 经 S1 到 J1，真分支到 S2、假分支到 S3，汇合到 J2；J2 真分支经 S4 到 J3，J3 真分支经 S6、假分支直接汇合；J2 假分支经 S5 到 J4，J4 真分支退出、假分支经 S7 回到 S5；最后经 S8 到 End", "caption": "图 1-1 白盒测试流程图"}
      ],
      "stem": "以下流程图中，要进行语句覆盖和路径覆盖测试，则需要的最少测试用例数分别为____。",
      "options": ["2和6", "2和8", "4和8", "4和6"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E12,
      "answerSource": "希赛公众号答案回忆（与罗卜头公众号一致，单源·待核对）", "answerSourceUrl": A14,
      "explanationSource": "依据原图与白盒测试定义自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-002", "paper": "2026-05", "no": 2,
      "difficulty": 3,
      "module": "software-engineering", "topic": "白盒测试·McCabe 环路复杂度",
      "kind": "figure-choice",
      "figures": [
        {"src": "assets/img/real/2026-05/q01-flow.webp", "alt": "程序流程图：Start 经 S1 到 J1，真分支到 S2、假分支到 S3，汇合到 J2；J2 真分支经 S4 到 J3，J3 真分支经 S6、假分支直接汇合；J2 假分支经 S5 到 J4，J4 真分支退出、假分支经 S7 回到 S5；最后经 S8 到 End", "caption": "图 1-1 白盒测试流程图"}
      ],
      "stem": "采用 McCabe 度量法计算该程序的环路复杂度为____。",
      "options": ["4", "5", "6", "3"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E12,
      "answerSource": "希赛公众号答案回忆（与罗卜头公众号一致，单源·待核对）", "answerSourceUrl": A14,
      "explanationSource": "依据原图与 McCabe 公式自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-003", "paper": "2026-05", "no": 3,
      "difficulty": 2,
      "module": "english", "topic": "LLM 与软件设计",
      "stem": passage,
      "options": ["competitive", "collaborative", "manual", "destructive"],
      "answer": 1, "explanation": "来源未提供解析，依据短文语境自编；单源回忆版，待核对。", "group": 5, "blank": 1
    },
    {
      "id": "ZR-2026-05-004", "paper": "2026-05", "no": 4,
      "difficulty": 2,
      "module": "english", "topic": "LLM 与软件设计",
      "stem": passage,
      "options": ["invisible", "encrypted", "physical", "executable"],
      "answer": 3, "explanation": "来源未提供解析，依据短文语境自编；单源回忆版，待核对。", "group": 5, "blank": 2
    },
    {
      "id": "ZR-2026-05-005", "paper": "2026-05", "no": 5,
      "difficulty": 2,
      "module": "english", "topic": "LLM 与软件设计",
      "stem": passage,
      "options": ["service", "architectural", "idiom", "design"],
      "answer": 1, "explanation": "来源未提供解析，依据短文语境自编；单源回忆版，待核对。", "group": 5, "blank": 3
    },
    {
      "id": "ZR-2026-05-006", "paper": "2026-05", "no": 6,
      "difficulty": 2,
      "module": "english", "topic": "LLM 与软件设计",
      "stem": passage,
      "options": ["distance", "resistance", "consistency", "conflict"],
      "answer": 2, "explanation": "来源未提供解析，依据短文语境自编；单源回忆版，待核对。", "group": 5, "blank": 4
    },
    {
      "id": "ZR-2026-05-007", "paper": "2026-05", "no": 7,
      "difficulty": 2,
      "module": "english", "topic": "LLM 与软件设计",
      "stem": passage,
      "options": ["calculation", "meditation", "acceleration", "hallucination"],
      "answer": 3, "explanation": "来源未提供解析，依据短文语境自编；单源回忆版，待核对。", "group": 5, "blank": 5
    },
    {
      "id": "ZR-2026-05-008", "paper": "2026-05", "no": 8,
      "difficulty": 3,
      "module": "software-engineering", "topic": "进度管理·关键路径长度",
      "kind": "figure-choice",
      "figures": [
        {"src": "assets/img/real/2026-05/q08-activity.webp", "alt": "项目活动图：A 分向 B、C、D，经 E、F、G、H、I、J、K 汇入 L；边上持续时间为 A→B21、A→C18、A→D16、B→E15、C→E14、C→F18、C→G20、D→F20、D→G24、E→H10、F→H12、F→I10、G→J8、H→L16、I→L10、J→K10、K→L6", "caption": "图 8-1 项目活动图"}
      ],
      "stem": "下图是一个软件项目的活动图，其中顶点表示项目里程碑，连接顶点的边表示包含的活动，边上的权重表示活动的持续时间（天），则关键路径长度为____天。",
      "options": ["62", "64", "58", "56"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E12,
      "answerSource": "希赛公众号答案回忆（与罗卜头公众号一致，单源·待核对）", "answerSourceUrl": A14,
      "explanationSource": "依据活动图逐边推演自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-009", "paper": "2026-05", "no": 9,
      "difficulty": 3,
      "module": "software-engineering", "topic": "进度管理·关键路径条数",
      "kind": "figure-choice",
      "figures": [
        {"src": "assets/img/real/2026-05/q08-activity.webp", "alt": "项目活动图：A 分向 B、C、D，经 E、F、G、H、I、J、K 汇入 L；边上持续时间为 A→B21、A→C18、A→D16、B→E15、C→E14、C→F18、C→G20、D→F20、D→G24、E→H10、F→H12、F→I10、G→J8、H→L16、I→L10、J→K10、K→L6", "caption": "图 8-1 项目活动图"}
      ],
      "stem": "该活动图中，一共有____条关键路径。",
      "options": ["4", "3", "2", "1"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E12,
      "answerSource": "希赛公众号答案回忆（与罗卜头公众号一致，单源·待核对）", "answerSourceUrl": A14,
      "explanationSource": "依据活动图逐边推演自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-010", "paper": "2026-05", "no": 10,
      "difficulty": 3,
      "module": "oo-uml", "topic": "单例模式·中央控制器",
      "stem": patternStem,
      "options": ["工厂方法模式（Factory Method）", "单例模式（Singleton）", "抽象工厂模式（Abstract Factory）", "生成器模式（Builder）"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 4, "blank": 1,
      "source": "希赛网 2026 上半年考生回忆版题面（智能家居设计模式题组）", "sourceUrl": E1113,
      "answerSource": "CSDN 2026 上半年真题解析（programb 题目总结，标注单例）", "answerSourceUrl": A2605SUM,
      "explanationSource": "依据题面与设计模式定义自编（待核对）", "verified": "single-source",
      "note": "单源·待核对。题面与四选项来自希赛网 2026年5月23日软件设计师《基础知识》真题(11-20)分段页（年份核对：页面标题含“2026年5月23日软考软件设计师考试《基础知识》真题”，与题干关键词“智能家居 中央控制器”跨页比对一致）；答案来自 CSDN 同场回忆版解析（题干关键词命中“系统只需要一个中央控制器实例→B 单例”），四选项与希赛页逐字一致。年份核对证据：题干关键词 WebSearch 命中均标注 2026 上半年软件设计师，无其他年份/科目标注。"
    },
    {
      "id": "ZR-2026-05-011", "paper": "2026-05", "no": 11,
      "difficulty": 3,
      "module": "oo-uml", "topic": "适配器模式·接口统一",
      "stem": patternStem,
      "options": ["适配器模式（Adapter）", "代理模式（Proxy）", "外观模式（Facade）", "装饰器模式（Decorator）"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 4, "blank": 2,
      "source": "希赛网 2026 上半年考生回忆版题面（智能家居设计模式题组）", "sourceUrl": E1113,
      "answerSource": "CSDN 2026 上半年真题解析（programb 题目总结，标注适配器）", "answerSourceUrl": A2605SUM,
      "explanationSource": "依据题面与设计模式定义自编（待核对）", "verified": "single-source",
      "note": "单源·待核对。题面与四选项来自希赛网 2026年5月23日软件设计师基础知识真题(11-20)；答案为 CSDN 同场回忆版“接入不同品牌灯具、接口统一、不修改原有代码→A 适配器模式”。年份核对：题干关键词“不同品牌灯具 飞利浦 小米 控制接口统一”WebSearch 命中均标注 2026 上半年软件设计师。"
    },
    {
      "id": "ZR-2026-05-012", "paper": "2026-05", "no": 12,
      "difficulty": 3,
      "module": "oo-uml", "topic": "观察者模式·状态通知",
      "stem": patternStem,
      "options": ["观察者模式（Observer）", "迭代器模式（Iterator）", "备忘录模式（Memento）", "策略模式（Strategy）"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 4, "blank": 3,
      "source": "希赛网 2026 上半年考生回忆版题面（智能家居设计模式题组）", "sourceUrl": E1113,
      "answerSource": "CSDN 2026 上半年真题解析（programb 题目总结，标注观察者）", "answerSourceUrl": A2605SUM,
      "explanationSource": "依据题面与设计模式定义自编（待核对）", "verified": "single-source",
      "note": "单源·待核对。题面与四选项来自希赛网 2026年5月23日软件设计师基础知识真题(11-20)；答案为 CSDN 同场回忆版“传感器温度变化，空调、加湿器、窗帘多设备自动响应→A 观察者模式”。年份核对：题干关键词“传感器 温度变化 空调 加湿器 窗帘 观察者”WebSearch 命中均标注 2026 上半年软件设计师。"
    },
    {
      "id": "ZR-2026-05-013", "paper": "2026-05", "no": 13,
      "difficulty": 3,
      "module": "oo-uml", "topic": "命令模式·请求封装",
      "stem": patternStem,
      "options": ["备忘录模式（Memento）", "命令模式（Command）", "状态模式（Stare）", "策略模式（Strategy）"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 4, "blank": 4,
      "source": "希赛网 2026 上半年考生回忆版题面（智能家居设计模式题组）", "sourceUrl": E1113,
      "answerSource": "CSDN 2026 上半年真题解析（programb 题目总结，标注命令模式）", "answerSourceUrl": A2605SUM,
      "explanationSource": "依据题面与设计模式定义自编（待核对）", "verified": "single-source",
      "note": "单源·待核对。题面与四选项来自希赛网 2026年5月23日软件设计师基础知识真题(11-20)；答案为 CSDN 同场回忆版“调光、开机、放幕布封装为统一接口类，按钮持有动作对象→B 命令模式”（希赛页 C 选项原文拼写为 Stare，按原文保留）。年份核对：题干关键词“一键场景 调光 开机 放幕布 按钮”WebSearch 命中均标注 2026 上半年软件设计师。"
    },
    {
      "id": "ZR-2026-05-014", "paper": "2026-05", "no": 14,
      "difficulty": 1,
      "module": "oo-uml", "topic": "类与对象关系",
      "stem": "以下关于面向对象技术中类和对象的关系描述，正确的是____；____体现了类和对象的关系。",
      "options": ["类是对象的具体实例", "一个类只能创建一个对象", "类是模板，对象是根据模板创建的实例", "对象是抽象的，类是具体的"],
      "answer": 2, "explanation": "四段解析见解析文件。", "group": 2, "blank": 1,
      "source": "希赛网考生回忆版题面", "sourceUrl": "https://www.educity.cn/rk/5523482.html",
      "answerSource": "希赛公众号答案回忆（单源·待核对）", "answerSourceUrl": A14,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-015", "paper": "2026-05", "no": 15,
      "difficulty": 1,
      "module": "oo-uml", "topic": "类与对象实例",
      "stem": "以下关于面向对象技术中类和对象的关系描述，正确的是____；____体现了类和对象的关系。",
      "options": ["汽车颜色和那一辆白色比亚迪", "汽车和刹车功能", "汽车和汽车颜色", "汽车和那一辆白色比亚迪"],
      "answer": 3, "explanation": "四段解析见解析文件。", "group": 2, "blank": 2,
      "source": "希赛网考生回忆版题面", "sourceUrl": "https://www.educity.cn/rk/5523482.html",
      "answerSource": "希赛公众号答案回忆（单源·待核对）", "answerSourceUrl": A14,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-016", "paper": "2026-05", "no": 16,
      "difficulty": 2,
      "module": "network", "topic": "C 类地址子网掩码",
      "stem": "若 C 类地址每个子网主机数是 30 台，则子网掩码是____。",
      "options": ["255.255.255.192", "255.255.255.0", "255.255.255.224", "255.255.255.248"],
      "answer": 2, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "罗卜头考证公众号考生回忆版（完整题面）", "sourceUrl": LBT,
      "answerSource": "罗卜头考证公众号回忆版答案，与希赛详细复盘一致（裁定后单源）", "answerSourceUrl": LBT,
      "explanationSource": "依据子网划分计算与公开解析自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-017", "paper": "2026-05", "no": 17,
      "difficulty": 2,
      "module": "programming-language", "topic": "字符串与浮点数的静态语义错误",
      "stem": "若某 C/C++ 程序中有表达式 \"start\"+2.71828，则____。",
      "options": ["编译通过，运行时报错", "编译时报错，属于静态语义错误", "编译时报错，属于语法错误", "编译或运行时都不报告错误或警告"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网 2026 上半年考生回忆版题面", "sourceUrl": E1113,
      "answerSource": "CSDN 2026 上半年真题解析（programb 题目总结，标注静态语义错误）", "answerSourceUrl": A2605SUM,
      "explanationSource": "依据类型检查规则自编（待核对）", "verified": "single-source",
      "note": "单源·待核对。题面与四选项来自希赛网 2026年5月23日软件设计师基础知识真题(11-20)分段页；答案为 CSDN 同场回忆版“start+2.71828→编译时报错，属于静态语义错误”。年份核对：题干关键词“start 2.71828 静态语义错误”WebSearch 命中均标注 2026 上半年软件设计师，无其他年份/科目标注。"
    },
    {
      "id": "ZR-2026-05-018", "paper": "2026-05", "no": 18,
      "difficulty": 1,
      "module": "os", "topic": "缓冲技术目的",
      "stem": "设备管理中，引入缓冲技术的主要目的是____。",
      "options": ["减少内存占用", "简化设备驱动程序", "提高设备利用率", "缓和 CPU 与 I/O 设备速度不匹配的矛盾"],
      "answer": 3, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网 2026 上半年考生回忆版题面", "sourceUrl": E1113,
      "answerSource": "CSDN 2026 上半年真题解析（programb 题目总结，标注缓和速度不匹配）", "answerSourceUrl": A2605SUM,
      "explanationSource": "依据缓冲技术原理自编（待核对）", "verified": "single-source",
      "note": "单源·待核对。题面与四选项来自希赛网 2026年5月23日软件设计师基础知识真题(11-20)；答案为 CSDN 同场回忆版“缓冲技术主要目的→缓和 CPU 与 I/O 设备速度不匹配的矛盾”。年份核对：题干关键词“引入缓冲技术的主要目的”WebSearch 命中均标注 2026 上半年软件设计师。"
    },
    {
      "id": "ZR-2026-05-019", "paper": "2026-05", "no": 19,
      "difficulty": 2,
      "module": "computer-system", "topic": "运算器组成",
      "stem": "计算机系统中，CPU 的运算器承担执行各种算术运算和逻辑运算的工作，运算器主要由算术逻辑单元、____、状态寄存器和通用寄存器等组成。",
      "options": ["累加器", "指令寄存器", "程序计数器", "时序电路"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网 2026 上半年考生回忆版题面", "sourceUrl": E1113,
      "answerSource": "CSDN 2026 上半年真题解析（programb 题目总结，标注累加器）", "answerSourceUrl": A2605SUM,
      "explanationSource": "依据运算器与控制器组成自编（待核对）", "verified": "single-source",
      "note": "单源·待核对。题面与四选项来自希赛网 2026年5月23日软件设计师基础知识真题(11-20)；答案为 CSDN 同场回忆版“运算器组成→累加器”。年份核对：题干关键词“运算器 算术逻辑单元 状态寄存器 通用寄存器”WebSearch 命中均标注 2026 上半年软件设计师。"
    },
    {
      "id": "ZR-2026-05-020", "paper": "2026-05", "no": 20,
      "difficulty": 2,
      "module": "os", "topic": "系统调用与态切换",
      "stem": "用户程序在用户态下执行系统调用时，CPU 会从用户态切换到____。",
      "options": ["阻塞态", "内核态", "等待态", "就绪态"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网 2026 上半年考生回忆版题面", "sourceUrl": E1113,
      "answerSource": "CSDN 2026 上半年真题解析（programb 题目总结，标注内核态）", "answerSourceUrl": A2605SUM,
      "explanationSource": "依据 CPU 执行状态切换自编（待核对）", "verified": "single-source",
      "note": "单源·待核对。题面与四选项来自希赛网 2026年5月23日软件设计师基础知识真题(11-20)；答案为 CSDN 同场回忆版“系统调用时 CPU 从用户态切换到内核态”。年份核对：题干关键词“系统调用 用户态 内核态”WebSearch 命中均标注 2026 上半年软件设计师。"
    },
    {
      "id": "ZR-2026-05-021", "paper": "2026-05", "no": 21,
      "difficulty": 2,
      "module": "database", "topic": "事务隔离级别",
      "stem": "在数据库管理系统中，隔离级别安全性最高的是____。",
      "options": ["SERIALIZABLE", "REPEATABLE READ", "READ COMMITTED", "READ UNCOMMITTED"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E21,
      "answerSource": "CSDN 题目总结答案（单源·待核对）", "answerSourceUrl": A21,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-022", "paper": "2026-05", "no": 22,
      "difficulty": 2,
      "module": "computer-system", "topic": "DRAM 与 SRAM",
      "stem": "以下关于 DRAM、SRAM 存储器的叙述中，正确的是____。①DRAM 芯片比 SRAM 芯片的集成度高 ②DRAM 芯片比 SRAM 芯片的制造成本高 ③DRAM 芯片比 SRAM 芯片的工作速度快 ④DRAM 芯片工作时需要刷新，SRAM 芯片工作时不需要刷新",
      "options": ["②③", "①②", "①④", "③④"],
      "answer": 2, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E21,
      "answerSource": "CSDN 题目总结答案（单源·待核对）", "answerSourceUrl": A21,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-023", "paper": "2026-05", "no": 23,
      "difficulty": 2,
      "module": "database", "topic": "数据库范式",
      "stem": "若关系模式 R 每个非主属性完全函数依赖于主键，则 R 满足____。",
      "options": ["3NF", "2NF", "1NF", "BCNF"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E21,
      "answerSource": "CSDN 题目总结答案（单源·待核对）", "answerSourceUrl": A21,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-024", "paper": "2026-05", "no": 24,
      "difficulty": 1,
      "module": "database", "topic": "数据库索引",
      "stem": "创建索引的主要目的是____。",
      "options": ["保证数据完整性", "提高查询速度", "简化表结构", "节省存储空间"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E21,
      "answerSource": "CSDN 题目总结答案（单源·待核对）", "answerSourceUrl": A21,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-025", "paper": "2026-05", "no": 25,
      "difficulty": 2,
      "module": "security", "topic": "报文摘要",
      "stem": "以下关于报文摘要的说法错误的是____。",
      "options": ["报文摘要采用 MD5 算法比 SHA-256 算法更安全", "报文摘要无法逆向推导出原始报文", "报文摘要的长度由散列函数决定", "报文摘要随信息原文的变化而变化"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E21,
      "answerSource": "CSDN 题目总结答案（单源·待核对）", "answerSourceUrl": A21,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-026", "paper": "2026-05", "no": 26,
      "difficulty": 1,
      "module": "network", "topic": "网络协议三要素",
      "stem": "网络协议的三要素通常指____。",
      "options": ["语法、语义、时延", "语法、语义、时序", "语义、时序、时延", "语法、时序、时延"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E21,
      "answerSource": "CSDN 题目总结答案（单源·待核对）", "answerSourceUrl": A21,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-027", "paper": "2026-05", "no": 27,
      "difficulty": 2,
      "module": "ds-algorithm", "topic": "二叉排序树构造",
      "stem": "根据以下序列构造的二叉排序树中，____与其他 3 个序列所构造的结果不同。",
      "options": ["(95, 65, 85, 90, 115, 100, 125)", "(95, 85, 65, 90, 115, 125, 100)", "(95, 115, 100, 125, 85, 65, 90)", "(95, 85, 90, 65, 115, 100, 125)"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "51CTO 软考（二叉排序树插入顺序差异解析）", "sourceUrl": "https://rk.51cto.com/article/633466.html",
      "answerSource": "51CTO 公开答案（单源·待核对）", "answerSourceUrl": "https://rk.51cto.com/article/633466.html",
      "explanationSource": "https://rk.51cto.com/article/633466.html", "verified": "single-source",
      "note": "单源·待核对；另 2 源给不同答案（CSDN 161895048 给 D、CSDN 161442842 给 B），矛盾点：三源答案互斥；本源按插入顺序逐层模拟，A 序列让 65 先成为 95 左子树根并挂出 65→85→90 链，B/C/D 均以 85 为左子树根形成分叉，据此判 A 不同，不提升 verified。"
    },
    {
      "id": "ZR-2026-05-028", "paper": "2026-05", "no": 28,
      "difficulty": 3,
      "module": "os", "topic": "页式存储地址变换",
      "kind": "figure-choice",
      "figures": [
        {"src": "assets/img/real/2026-05/q28-address.webp", "alt": "地址变换图：控制寄存器含页表长度与页表地址；逻辑地址为十进制 9000；页表中页号 0、1、2 分别对应页框号 3、2、5；输出为物理地址 a", "caption": "图 28-1 页式地址变换示意图"}
      ],
      "stem": "页式存储系统的逻辑地址是由页号和页内地址两部分组成。假定页面的大小为 4K，地址变换过程如下图所示，图中逻辑地址用十进制表示。图中的逻辑地址经过变换后的十进制物理地址 a 应为____。",
      "options": ["9000", "21288", "13096", "41768"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E21,
      "answerSource": "CSDN 题目总结答案（单源·待核对）", "answerSourceUrl": A21,
      "explanationSource": "依据原图页表与分页公式自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-029", "paper": "2026-05", "no": 29,
      "difficulty": 1,
      "module": "software-engineering", "topic": "软件可维护性影响因素",
      "stem": "软件可维护性的主要影响因素不包括____。",
      "options": ["文档完整性", "代码行数", "可理解性", "可测试性"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网 2026 上半年考生回忆版题面", "sourceUrl": E2930,
      "answerSource": "CSDN 2026 上半年真题解析（programb 题目总结，标注代码行数）", "answerSourceUrl": A2605SUM,
      "explanationSource": "依据可维护性属性自编（待核对）", "verified": "single-source",
      "note": "单源·待核对。题面与四选项来自希赛网 2026年5月23日软件设计师基础知识真题(21-30)分段页；答案为 CSDN 同场回忆版“软件可维护性不包括→代码行数”。年份核对：题干关键词“软件可维护性 影响因素 可理解性 可测试性”WebSearch 命中均标注 2026 上半年软件设计师。"
    },
    {
      "id": "ZR-2026-05-030", "paper": "2026-05", "no": 30,
      "difficulty": 2,
      "module": "programming-language", "topic": "语义分析与语法制导翻译",
      "stem": "编译器的语义分析常采用语法制导翻译的方法，处理包含变量的表达式的主要目标是____。",
      "options": ["计算表达式的值", "构造表达式的分析树", "生成中间代码", "填写符号表"],
      "answer": 2, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网 2026 上半年考生回忆版题面", "sourceUrl": E2930,
      "answerSource": "CSDN 2026 上半年真题解析（programb 题目总结，标注生成中间代码）", "answerSourceUrl": A2605SUM,
      "explanationSource": "依据编译各阶段职责自编（待核对）", "verified": "single-source",
      "note": "单源·待核对。题面与四选项来自希赛网 2026年5月23日软件设计师基础知识真题(21-30)；答案为 CSDN 同场回忆版“语义分析的主要目标→生成中间代码”。年份核对：题干关键词“语义分析 语法制导翻译 变量 表达式”WebSearch 命中均标注 2026 上半年软件设计师。"
    },
    {
      "id": "ZR-2026-05-031", "paper": "2026-05", "no": 31,
      "difficulty": 1,
      "module": "oo-uml", "topic": "继承·复用父类方法",
      "stem": "以动物分类为例，猫是一种动物，猫不需要重新定义“呼吸”和“睡觉”的方法，直接使用动物类的“呼吸”和“睡觉”方法，这一面向对象技术是____。",
      "options": ["实例化", "继承", "封装", "依赖"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网 2026 上半年考生回忆版题面", "sourceUrl": E3133,
      "answerSource": "51CTO 软考单题解析（明确标注 2026 年 5 月软件设计师回忆版，答案 B）", "answerSourceUrl": A2605INHERIT,
      "explanationSource": "依据 is-a 关系与继承定义自编（待核对）", "verified": "single-source",
      "note": "单源·待核对。题面与四选项来自希赛网 2026年5月23日软件设计师基础知识真题(31-40)；答案来自 51CTO 软考逐题解析页，其“所属试卷”明确标注“2026年5月软件设计师选择题(回忆版)”“题目所属科目：软件设计师”。年份核对：题干关键词“以动物分类为例 猫是一种动物 呼吸 睡觉”WebSearch 命中 51CTO 691955（2026 年 5 月）与 633467（标为 2025 年 06 月，属同题不同年份标注的冲突，本源取明确标注 2026 年 5 月的 691955，不提升 verified）。"
    },
    {
      "id": "ZR-2026-05-032", "paper": "2026-05", "no": 32,
      "difficulty": 2,
      "module": "ds-algorithm", "topic": "递归式时间复杂度",
      "stem": "某算法的时间复杂度由递归式 T(n)=2T(n/2)+nlogn 定义，其渐近紧致界为____。",
      "options": ["Θ(n²)", "Θ(n log n)", "Θ(n log²n)", "Θ(n² logn)"],
      "answer": 2, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网 2026 上半年考生回忆版题面", "sourceUrl": E3133,
      "answerSource": "51CTO 软考单题解析（递归树法，答案 Θ(n log²n)）", "answerSourceUrl": A2605RECUR,
      "explanationSource": "依据递归树逐层累加自编（待核对）", "verified": "single-source",
      "note": "单源·待核对。题面与四选项来自希赛网 2026年5月23日软件设计师基础知识真题(31-40)，希赛页选项顺序为 A Θ(n2)、B Θ(n log n)、C Θ(n log2n)、D Θ(n2 logn)，正确项为 C（Θ(n log²n)），本库选项按此逐字录入；51CTO 633469 同题选项顺序不同（D 为 Θ(n log²n)）但结论一致。年份核对：题干关键词“T(n)=2T(n/2)+nlogn”WebSearch 命中 51CTO 633469/643166 均标注“2026 年 06 月软件设计师选择题(回忆版)”，与希赛 2026 年 5 月 23 日同场，题目内容逐字一致。"
    },
    {
      "id": "ZR-2026-05-033", "paper": "2026-05", "no": 33,
      "difficulty": 1,
      "module": "software-engineering", "topic": "风险转移",
      "stem": "针对已识别的风险，采取“购买商业保险”或“签订固定价格合同”的措施属于风险控制中的____。",
      "options": ["风险缓解", "风险转移", "风险接受", "风险规避"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网 2026 上半年考生回忆版题面", "sourceUrl": E3133,
      "answerSource": "51CTO 软考单题解析（明确标注 2026 年 5 月软件设计师回忆版，答案 B）", "answerSourceUrl": A2605RISK,
      "explanationSource": "依据风险应对策略定义自编（待核对）", "verified": "single-source",
      "note": "单源·待核对。题面与四选项来自希赛网 2026年5月23日软件设计师基础知识真题(31-40)；答案来自 51CTO 软考逐题解析页 691957，其“所属试卷”明确标注“2026年5月软件设计师选择题(回忆版)”。年份核对：题干关键词“购买商业保险 签订固定价格合同 风险控制”WebSearch 命中 51CTO 691957/642889 均标注 2026 年软件设计师回忆版，无其他年份/科目标注。"
    },
    {
      "id": "ZR-2026-05-034", "paper": "2026-05", "no": 34,
      "difficulty": 1,
      "module": "oo-uml", "topic": "继承",
      "stem": "以动物分类为例，猫是一种动物，猫不需要重新定义“呼吸”和“睡觉”的方法，直接使用动物类的方法，这一面向对象技术是____。",
      "options": ["实例化", "继承", "封装", "依赖"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E31,
      "answerSource": "个人学习笔记答案（单源·待核对）", "answerSourceUrl": A34,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-035", "paper": "2026-05", "no": 35,
      "difficulty": 2,
      "module": "ds-algorithm", "topic": "图的邻接矩阵与强连通",
      "kind": "figure-choice",
      "figures": [
        {"src": "assets/img/real/2026-05/q35-matrix.webp", "alt": "七阶带权邻接矩阵，无穷表示无边；有限值边包括 1→2 为 12、1→7 为 8、2→4 为 11、3→1 为 10、3→7 为 9、4→7 为 8、5→3 为 11、6→4 为 15、6→5 为 8、7→2 为 13、7→5 为 12、7→6 为 8", "caption": "图 35-1 带权有向图邻接矩阵"}
      ],
      "stem": "某图的邻接矩阵如下所示，以下叙述中正确的是____。",
      "options": ["该图是无向图且具有唯一的最小生成树", "该图是有向图且具有唯一的拓扑序列", "该图是有向图且强连通", "该图是无向图且不连通"],
      "answer": 2, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E31,
      "answerSource": "夜雨聆风逐题解析页答案（单源·待核对）", "answerSourceUrl": YYLF35,
      "explanationSource": "依据原图可达性复核自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-036", "paper": "2026-05", "no": 36,
      "difficulty": 1,
      "module": "network", "topic": "吞吐率",
      "stem": "____表示在单位时间内通过网络（或信道、接口）的数据量。",
      "options": ["吞吐率", "利用率", "速率", "带宽"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E31,
      "answerSource": "个人学习笔记答案（单源·待核对）", "answerSourceUrl": A34,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-037", "paper": "2026-05", "no": 37,
      "difficulty": 1,
      "module": "software-engineering", "topic": "MTBF",
      "stem": "MTBF（平均无故障时间）越长，通常说明系统的____。",
      "options": ["可靠性越高", "可靠性越低", "测试越不充分", "可维护性越差"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E31,
      "answerSource": "个人学习笔记答案（单源·待核对）", "answerSourceUrl": A34,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-038", "paper": "2026-05", "no": 38,
      "difficulty": 1,
      "module": "software-engineering", "topic": "顺序内聚",
      "stem": "某模块包含获取用户登录信息、验证密码、记录登录日志和跳转主页等操作，这些操作必须按固定顺序执行且后续操作依赖前序结果，该模块的内聚类型是____。",
      "options": ["时间内聚", "顺序内聚", "功能内聚", "偶然内聚"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E31,
      "answerSource": "个人学习笔记答案（单源·待核对）", "answerSourceUrl": A34,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-039", "paper": "2026-05", "no": 39,
      "difficulty": 2,
      "module": "ds-algorithm", "topic": "回溯算法",
      "stem": "以下关于回溯算法的叙述中，正确的是____。",
      "options": ["同一问题用回溯算法求解的计算效率往往比动态规划更高", "回溯算法通过深度优先搜索并使用剪枝减少无效搜索", "0-1 背包问题不能用回溯算法求解，只能用动态规划求解", "回溯算法不需要存储中间结果，空间复杂度较低"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E31,
      "answerSource": "个人学习笔记答案（单源·待核对）", "answerSourceUrl": A34,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-040", "paper": "2026-05", "no": 40,
      "difficulty": 2,
      "module": "ds-algorithm", "topic": "二叉树遍历",
      "stem": "设某二叉树的层序遍历序列为 ABCDEF、中序遍历序列为 BDAFEC，则____正确描述了该二叉树。",
      "options": ["D 为 B 的左孩子、E 为 B 的右孩子", "E 为 C 的右孩子、F 为 E 的右孩子", "D 为 C 的右孩子、E 为 B 的左孩子", "E 为 C 的左孩子、F 为 E 的左孩子"],
      "answer": 3, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E31,
      "answerSource": "个人学习笔记答案（单源·待核对）", "answerSourceUrl": A34,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-041", "paper": "2026-05", "no": 41,
      "difficulty": 2,
      "module": "os", "topic": "时间片轮转调度",
      "stem": "时间片轮转调度算法中，时间片设置过大将退化为____。",
      "options": ["多级反馈队列", "短作业优先", "优先级调度", "先来先服务"],
      "answer": 3, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E41,
      "answerSource": "个人学习笔记答案（单源·待核对）", "answerSourceUrl": A34,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-042", "paper": "2026-05", "no": 42,
      "difficulty": 1,
      "module": "software-engineering", "topic": "等价类划分",
      "stem": "等价类划分的主要目的是____。",
      "options": ["简化编码", "减少冗余测试用例，提高测试效率", "保证百分之百缺陷发现率", "替代系统测试"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E41,
      "answerSource": "个人学习笔记答案（单源·待核对）", "answerSourceUrl": A34,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-043", "paper": "2026-05", "no": 43,
      "difficulty": 2,
      "module": "standard-law", "topic": "专利权客体",
      "stem": "以下关于计算机程序的智力成果中，能取得专利权的是____。",
      "options": ["计算机编程规范", "程序的测试用例", "源程序代码", "计算机算法"],
      "answer": 3, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E41,
      "answerSource": "个人学习笔记答案（单源·待核对）", "answerSourceUrl": A34,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-044", "paper": "2026-05", "no": 44,
      "difficulty": 1,
      "module": "software-engineering", "topic": "软件容错",
      "stem": "软件容错技术的主要目的是____。",
      "options": ["减少开发成本", "完全消除缺陷", "简化测试流程", "出现故障时软件仍能正常运行"],
      "answer": 3, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E41,
      "answerSource": "个人学习笔记答案（单源·待核对）", "answerSourceUrl": A34,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-045", "paper": "2026-05", "no": 45,
      "difficulty": 2,
      "module": "oo-uml", "topic": "开放-封闭原则",
      "stem": "对支付系统的支付方式进行扩展，原本只支持一种支付，现增加另一种支付，不需要修改原有业务逻辑代码，只需新增一个支付实现类并配置即可。这体现了____原则。",
      "options": ["开放-封闭", "单一职责", "依赖倒置", "里氏替换"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E41,
      "answerSource": "个人学习笔记答案（单源·待核对）", "answerSourceUrl": A34,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-046", "paper": "2026-05", "no": 46,
      "difficulty": 1,
      "module": "network", "topic": "IPv6 地址类型",
      "stem": "IPv6 数据包的目的地址的三种基本类型中不包括____。",
      "options": ["多播", "广播", "单播", "任播"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E41,
      "answerSource": "个人学习笔记答案（单源·待核对）", "answerSourceUrl": A34,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-047", "paper": "2026-05", "no": 47,
      "difficulty": 2,
      "module": "ds-algorithm", "topic": "排序算法",
      "stem": "下列排序算法中，____在第一趟排序结束后，不保证能将最小（或最大）元素放在其最终位置上。",
      "options": ["简单选择排序", "归并排序", "冒泡排序", "堆排序"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E41,
      "answerSource": "个人学习笔记答案（单源·待核对）", "answerSourceUrl": A34,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-048", "paper": "2026-05", "no": 48,
      "difficulty": 2,
      "module": "os", "topic": "段页式存储地址结构",
      "stem": "假设某段页式存储管理系统中的地址结构如下图所示（两图位数口径不同，见配图说明；按题面文字与选项作答），则系统____。",
      "options": ["最多可有512个段，每个段最大允许有2048个页，页的大小为4K", "最多可有2048个段，每个段的大小均为512个页，页的大小为4K", "最多可有1024个段，每个段的大小均为1024个页，页的大小为2K", "最多可有2048个段，每个段最大允许有2048个页，页的大小为1K"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "figures": [{"src": "assets/img/real/2026-05/q48-segment.webp", "alt": "本地原卷图：段号11位(31-21)、页号11位(20-10)、页内地址10位(9-0)", "caption": "图一：本地原卷图（11/11/10 位，与答案口径不符，仅供对照）"}, {"src": "assets/img/real/2026-05/q48-segment-answer.webp", "alt": "按答案口径重绘：段号9位、页号11位、页内偏移12位", "caption": "图二：按题目答案口径重绘（9/11/12 位，据此选 A）"}],
      "source": "个人学习笔记（2026 年 5 月软件设计师综合知识真题回忆版）", "sourceUrl": A34,
      "answerSource": "个人学习笔记答案（单源·待核对）", "answerSourceUrl": A34,
      "explanationSource": "http://www.hqwc.cn/a/1382222.html", "verified": "single-source",
      "note": "单源·待核对；另 1 源（希赛分段页 5523750）给出相同题面与四选项但无公开答案，矛盾点：本源按九位段号、十一位页号、十二位页内偏移算得 512 段/2048 页/4K，本地已定位原图 q48-segment.webp 显示十一位段号、十一位页号、十位页内偏移，位数口径与原图不符；本源取 A，不提升 verified，未挂原图以免图文矛盾。"
    },
    {
      "id": "ZR-2026-05-049", "paper": "2026-05", "no": 49,
      "difficulty": 1,
      "module": "oo-uml", "topic": "封装",
      "stem": "面向对象技术中，封装的主要目的是____。",
      "options": ["实现代码的跨平台运行", "提高程序的执行速度", "隐藏对象的内部细节，只对外暴露必要的接口", "让代码可以被随意修改"],
      "answer": 2, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E41,
      "answerSource": "个人学习笔记答案（单源·待核对）", "answerSourceUrl": A34,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-050", "paper": "2026-05", "no": 50,
      "difficulty": 1,
      "module": "software-engineering", "topic": "软件过程改进",
      "stem": "软件过程改进（SPI）的基本目标是____。",
      "options": ["系统性提升过程能力与产品质量", "降低成本", "缩短开发周期", "减少人员数量"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E41,
      "answerSource": "个人学习笔记答案（单源·待核对）", "answerSourceUrl": A34,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-051", "paper": "2026-05", "no": 51,
      "difficulty": 1,
      "module": "security", "topic": "数字签名应用",
      "stem": "数字签名的应用通常不包括____。",
      "options": ["SSL/TLS 证书", "电子合同", "密码存储", "APK 签名"],
      "answer": 2, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E51,
      "answerSource": "个人学习笔记答案（单源·待核对）", "answerSourceUrl": A34,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-052", "paper": "2026-05", "no": 52,
      "difficulty": 2,
      "module": "computer-system", "topic": "带符号整数表示范围",
      "stem": "用 n 个二进制位表示的带符号整数的最大值是____。",
      "options": ["2^n - 1", "2^n", "2^(n-1)", "2^(n-1) - 1"],
      "answer": 3, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E51,
      "answerSource": "个人学习笔记答案（单源·待核对）", "answerSourceUrl": A34,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-053", "paper": "2026-05", "no": 53,
      "difficulty": 2,
      "module": "programming-language", "topic": "Python is 与 ==",
      "stem": "以下关于 Python 中 is 和 == 的叙述中，正确的是____。",
      "options": ["== 判断内存地址是否相同，is 判断值是否相等", "数字类型不能用 is 比较，只能用 == 比较", "is 判断内存地址是否相同，== 判断值是否相等", "is 和 == 完全等价"],
      "answer": 2, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E51,
      "answerSource": "个人学习笔记答案（单源·待核对）", "answerSourceUrl": A34,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-054", "paper": "2026-05", "no": 54,
      "difficulty": 2,
      "module": "security", "topic": "RSA 算法",
      "stem": "基于大数分解困难性而开发的非对称加密算法是____。",
      "options": ["RSA", "RC4", "MD5", "DES"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E51,
      "answerSource": "个人学习笔记答案（单源·待核对）", "answerSourceUrl": A34,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-055", "paper": "2026-05", "no": 55,
      "difficulty": 2,
      "module": "database", "topic": "实体完整性",
      "stem": "实体完整性规则要求关系的主键____。",
      "options": ["不能重复且不能为空", "可以为空不能重复", "既可以为空也可以重复", "可以重复但不能为空"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E51,
      "answerSource": "个人学习笔记答案（单源·待核对）", "answerSourceUrl": A34,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-056", "paper": "2026-05", "no": 56,
      "difficulty": 2,
      "module": "computer-system", "topic": "存储芯片数量",
      "stem": "某系统内存按字节编址，地址空间为 90000H~CFFFFH，若用 16K×8 位的存储芯片构造，至少需要____片。",
      "options": ["16", "32", "8", "4"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E51,
      "answerSource": "个人学习笔记答案（单源·待核对）", "answerSourceUrl": A34,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-057", "paper": "2026-05", "no": 57,
      "difficulty": 1,
      "module": "ds-algorithm", "topic": "顺序存储结构",
      "stem": "线性表采用顺序存储结构的优点之一是____。",
      "options": ["按需动态分配存储空间", "可随机访问表中的元素", "可有效利用地址不连续的碎片化存储空间", "插入和删除元素的运算效率高"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E51,
      "answerSource": "个人学习笔记答案（单源·待核对）", "answerSourceUrl": A34,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-058", "paper": "2026-05", "no": 58,
      "difficulty": 2,
      "module": "oo-uml", "topic": "UML 多重度",
      "stem": "关于作者（Author）写书（Book）的 UML 类图，连线两端“1”和“*”表达的业务规则是____。",
      "options": ["一个作者可以写零本或多本书", "一本书可以由多个作者共同编写", "作者和书之间没有明确的数量关系", "一个作者只能写一本书"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E51,
      "answerSource": "个人学习笔记答案（单源·待核对）", "answerSourceUrl": A34,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-059", "paper": "2026-05", "no": 59,
      "difficulty": 1,
      "module": "os", "topic": "虚拟内存",
      "stem": "虚拟内存技术的主要目的是____。",
      "options": ["提高 CPU 利用率", "简化程序设计", "加快内存访问速度", "扩大逻辑内存容量"],
      "answer": 3, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E51,
      "answerSource": "个人学习笔记答案（单源·待核对）", "answerSourceUrl": A34,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-060", "paper": "2026-05", "no": 60,
      "difficulty": 2,
      "module": "network", "topic": "防火墙",
      "stem": "在企业内部网与外部网之间，____技术用于检查网络请求分组是否合法，保护网络资源不被非法使用。",
      "options": ["入侵检测", "地址转换", "防病毒", "防火墙"],
      "answer": 3, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E51,
      "answerSource": "个人学习笔记答案（单源·待核对）", "answerSourceUrl": A34,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-061", "paper": "2026-05", "no": 61,
      "difficulty": 1,
      "module": "standard-law", "topic": "软件署名权",
      "stem": "项目核心开发人员离职后，负责人将其从开发人员名单中替换为他人，该行为____。",
      "options": ["不构成侵权，因为其不是软件著作权人", "不构成侵权，属于正常管理权", "构成侵权，侵犯其署名权", "构成侵权，侵犯其专利权"],
      "answer": 2, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E61,
      "answerSource": "希赛公众号答案回忆（单源·待核对）", "answerSourceUrl": A61,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-062", "paper": "2026-05", "no": 62,
      "difficulty": 1,
      "module": "programming-language", "topic": "Python 列表推导式",
      "stem": "执行 nums=[1,2,3] 后，表达式 [i*2 for i in nums if i>1] 的结果是____。",
      "options": ["[]", "[4,6]", "[2,4,6]", "[6]"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E61,
      "answerSource": "希赛公众号答案回忆（单源·待核对）", "answerSourceUrl": A61,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-063", "paper": "2026-05", "no": 63,
      "difficulty": 1,
      "module": "ds-algorithm", "topic": "双向链表插入",
      "stem": "某线性表采用双向循环链表存储，若在 p 所指结点之后插入 s 所指结点，正确的操作序列是____。",
      "options": ["先改 p 的后继，再回填各前驱，最后改 s 的后继", "先回填原后继的前驱，再改 p 的后继，最后改 s 的前驱和后继", "先设 s 的前驱和后继，再改 p 的后继，最后回填原后继的前驱", "先设 s 的后继和前驱，再回填原后继的前驱，最后改 p 的后继"],
      "answer": 3, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E61,
      "answerSource": "希赛公众号答案回忆（单源·待核对）", "answerSourceUrl": A61,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-064", "paper": "2026-05", "no": 64,
      "difficulty": 2,
      "module": "computer-system", "topic": "指令周期",
      "stem": "以下关于指令周期的叙述中，错误的是____。",
      "options": ["不同指令的指令周期不一定相同", "CPU 从主存取出并执行一条指令的时间称为指令周期", "一个指令周期通常包含多个机器周期", "每个指令周期都包含一个中断响应机器周期"],
      "answer": 3, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E61,
      "answerSource": "希赛公众号答案回忆（单源·待核对）", "answerSourceUrl": A61,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-065", "paper": "2026-05", "no": 65,
      "difficulty": 2,
      "module": "programming-language", "topic": "NFA 不确定性",
      "stem": "有限自动机中，非确定有限自动机的不确定性表现为____。①可以存在标记为空串的状态转移 ②同一状态下对同一字符可以有多个下一状态转移 ③存在多个终态",
      "options": ["仅①", "①②③", "仅②", "仅①和②"],
      "answer": 3, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E61,
      "answerSource": "希赛公众号答案回忆（单源·待核对）", "answerSourceUrl": A61,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-066", "paper": "2026-05", "no": 66,
      "difficulty": 1,
      "module": "oo-uml", "topic": "运行时多态",
      "stem": "以下场景中，____体现了运行时多态。",
      "options": ["封装了私有属性", "子类覆盖父类的方法，父类引用指向子类对象时执行子类的方法", "同一个类中有多个同名但参数类型列表不同的方法", "一个类继承了多个父类"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E61,
      "answerSource": "希赛公众号答案回忆（单源·待核对）", "answerSourceUrl": A61,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-067", "paper": "2026-05", "no": 67,
      "difficulty": 2,
      "module": "software-engineering", "topic": "DFD 父子图平衡",
      "stem": "某分层数据流图中，父图加工有三个输入数据流和两个输出数据流，分解子图时没有发生数据流分解与合并，下列____违反父子图平衡原则。",
      "options": ["子图有三个输入数据流和两个输出数据流", "子图内部加工数量多于一个", "子图有两个输入数据流和三个输出数据流", "子图包含数据存储"],
      "answer": 2, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E61,
      "answerSource": "希赛公众号答案回忆（单源·待核对）", "answerSourceUrl": A61,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-068", "paper": "2026-05", "no": 68,
      "difficulty": 2,
      "module": "oo-uml", "topic": "UML 组合关系",
      "stem": "房屋与房间的 UML 类图中，实心菱形连线表示____。",
      "options": ["实现关系", "聚合关系，房屋拆除后房间仍可独立存在", "组合关系，房屋和房间具有相同生命周期", "泛化关系，房屋是房间的子类"],
      "answer": 2, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E61,
      "answerSource": "希赛公众号答案回忆（单源·待核对）", "answerSourceUrl": A61,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-069", "paper": "2026-05", "no": 69,
      "difficulty": 1,
      "module": "programming-language", "topic": "Python 切片赋值",
      "stem": "执行 lst=[1,2,3,4,5] 和 lst[1:4]=[] 后，lst 的值为____。",
      "options": ["[4,5]", "[2,3,4]", "[1]", "[1,5]"],
      "answer": 3, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E61,
      "answerSource": "希赛公众号答案回忆（单源·待核对）", "answerSourceUrl": A61,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-070", "paper": "2026-05", "no": 70,
      "difficulty": 2,
      "module": "network", "topic": "码分多址",
      "stem": "无线多址接入时，每个用户可以在相同时间使用相同频带通信，依靠不同编码区分用户的技术是____。",
      "options": ["频分复用", "时分复用", "码分复用", "波分复用"],
      "answer": 2, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E61,
      "answerSource": "希赛公众号答案回忆（单源·待核对）", "answerSourceUrl": A61,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-071", "paper": "2026-05", "no": 71,
      "difficulty": 2,
      "module": "security", "topic": "WannaCry 与 SMB 漏洞",
      "stem": "WannaCry（永恒之蓝）是利用____协议漏洞进行攻击的恶意代码，用于获取系统最高权限。",
      "options": ["SSH", "SMB", "HTTP", "TCP"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E7175,
      "answerSource": "个人学习笔记/CSDN 解析与夜雨聆风软题库答案一致（单源·待核对）", "answerSourceUrl": A34,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-072", "paper": "2026-05", "no": 72,
      "difficulty": 1,
      "module": "software-engineering", "topic": "软件文档一致性",
      "stem": "以下关于软件文档的叙述中，正确的是____。",
      "options": ["项目结束后再补写文档即可", "文档应与软件产品保持一致", "文档内容越详细质量越高", "敏捷开发不需要任何文档"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E7175,
      "answerSource": "个人学习笔记/CSDN 回忆版答案（单源·待核对）", "answerSourceUrl": A34,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-073", "paper": "2026-05", "no": 73,
      "difficulty": 2,
      "module": "standard-law", "topic": "计算机软件保护条例",
      "stem": "根据《计算机软件保护条例》，以下说法错误的是____。",
      "options": ["受保护的软件必须固化在有形物体上，如硬盘、光盘、软盘等", "接受他人委托而进行开发的软件，其著作权的归属应由委托人与受托人签订书面合同约定；如果没有签订合同或在合同中未规定，则其著作权由受托人享有", "如果开发者在单位或组织任职期间所开发的软件符合一定条件，则软件著作权应归单位或组织所有", "用户为了研究某软件内含的思想和原理，以安装、储存、显示等方式使用该软件的复制品，可不向软件著作权人支付报酬，但必须经其许可"],
      "answer": 3, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E7175,
      "answerSource": "个人学习笔记/CSDN 回忆版答案（单源·待核对）", "answerSourceUrl": A34,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-074", "paper": "2026-05", "no": 74,
      "difficulty": 3,
      "module": "programming-language", "topic": "UML 状态机·动作执行顺序",
      "kind": "figure-choice",
      "figures": [{"src":"assets/img/real/2026-05/q74-state.webp","alt":"UML 状态机图：初始态进入 A，A 的入口动作 x=2、内部事件 e1 动作 x=x^2、出口动作 x--；A 经 e2[x<4]/x++ 到 B，经 e2[x>=4] 到 C；B 的入口动作 x++、内部事件 e1 动作 x=x/2、e3 动作 x++；B 经 e2[x>=5] 到 C；C 的入口动作 x=x+3，C 经 e2 到 B","caption":"2026 上半年第 74~75 题 UML 状态机图"}],
      "stem": "以下 UML 状态机图中，执行事件序列 e2、e3、e1、e2、e3 后，x 的值为____；此时所处的状态是____。",
      "options": ["4","3","2","9"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 2, "blank": 1,
      "source": "希赛网分段页题面与状态机原图（单源·待核对）", "sourceUrl": "https://www.educity.cn/rk/5523754.html",
      "answerSource": "按公开状态机原图与 UML 语义推导（recalled·待核对）", "answerSourceUrl": "https://www.educity.cn/rk/5523754.html",
      "explanationSource": "依据状态机语义自编（待核对）", "verified": "recalled",
      "note": "单源·待核对；来源 URL https://www.educity.cn/rk/5523754.html；题面、四选项与状态机原图取自希赛网分段页，该页未给出答案；按公开原图与 UML 状态机执行顺序（先执行源状态出口动作、再执行迁移动作、最后执行目标状态入口动作）推导：初始进入 A 时 x=2，首个 e2 满足 x<4，离开 A 执行 x-- 得 1、迁移 x++ 得 2、进入 B 执行 x++ 得 3；B 中 e3 使 x=4，e1 使 x=2，后续 e2 不满足 x>=5 故停留在 B，末次 e3 使 x=3；故取 3。答案系按图推导而非来源直接给出，标 recalled·待核对，不提升 verified。"
    },
    {
      "id": "ZR-2026-05-075", "paper": "2026-05", "no": 75,
      "difficulty": 3,
      "module": "programming-language", "topic": "UML 状态机·状态判定",
      "kind": "figure-choice",
      "figures": [{"src":"assets/img/real/2026-05/q74-state.webp","alt":"UML 状态机图：初始态进入 A，A 的入口动作 x=2、内部事件 e1 动作 x=x^2、出口动作 x--；A 经 e2[x<4]/x++ 到 B，经 e2[x>=4] 到 C；B 的入口动作 x++、内部事件 e1 动作 x=x/2、e3 动作 x++；B 经 e2[x>=5] 到 C；C 的入口动作 x=x+3，C 经 e2 到 B","caption":"2026 上半年第 74~75 题 UML 状态机图"}],
      "stem": "以下 UML 状态机图中，执行事件序列 e2、e3、e1、e2、e3 后，x 的值为____；此时所处的状态是____。",
      "options": ["A","已结束","B","C"],
      "answer": 2, "explanation": "四段解析见解析文件。", "group": 2, "blank": 2,
      "source": "希赛网分段页题面与状态机原图（单源·待核对）", "sourceUrl": "https://www.educity.cn/rk/5523754.html",
      "answerSource": "按公开状态机原图与 UML 语义推导（recalled·待核对）", "answerSourceUrl": "https://www.educity.cn/rk/5523754.html",
      "explanationSource": "依据状态机语义自编（待核对）", "verified": "recalled",
      "note": "单源·待核对；来源 URL https://www.educity.cn/rk/5523754.html；题面、四选项与状态机原图取自希赛网分段页，该页未给出答案；按公开原图推导最终停留在状态 B，故取 B；与第 74 题共用题干与 state 图，答案系按图推导，标 recalled·待核对，不提升 verified。"
    }
  ]);
})(window.RK);
