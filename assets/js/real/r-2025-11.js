/* ==========================================================================
 * r-2025-11.js —— 2025 年下半年 上午卷真题（考生回忆版，单源·待核对）
 * 来源 1~8：希赛网 https://www.educity.cn/ccbp/5437189.html
 * 来源 9~10：希赛架构师公众号（该文标题写「2025 上」，题面与答案同 2025 下
 *            希赛网/信管网答案表一致，故按 2025 下登记；标题差异待核对）
 * 2026-11-25 采集：注明出处，verified=single-source，核对状态「待核对」。
 * ========================================================================== */
(function (RK) {
  var WECHAT = 'http://mp.weixin.qq.com/s?__biz=MzkxOTQ5NDc5NA==&mid=2247524772&idx=2&sn=5083881bc463efd6ddeebc579b3cb5ea';

  RK.real.registerPaper({
    "key": "2025-11",
    "year": 2025,
    "half": "下半年",
    "label": "2025 年下半年",
    "exam": "软件设计师（中级）· 上午卷（综合知识）",
    "paperType": "morning",
    "total": 75,
    "included": 50,
    "absent": "其余题号公开来源未见题面+四选项+答案；已补题号多来自培训练习卷，题号按题面语义对齐，仍待核对。",
    "excluded": "希赛网页面仅显示第 1~8 题；第 9~10 题取自公众号同源回忆题；答案表题号错位，仅按题面语义可对齐者补入，其余题号不猜题。",
    "source": "https://www.educity.cn/ccbp/5437189.html",
    "sourceLabel": "希赛网 / 希赛架构师公众号（考生回忆版·待核对）",
    "answerSource": "希赛网考生回忆版答案（待核对）",
    "answerSourceUrl": "https://www.educity.cn/ccbp/5437189.html",
    "explanationSource": "依据题面与知识点自编（待核对）",
    "verified": "single-source",
    "pending": false,
    "verifyNote": "单源录入·待核对",
    "sourceNote": "2026-12-07 按单源即补口径补入 18 题：题面、四选项与答案取自软考在线、人人文库练习卷、51CTO 回忆题解析文章，题号按题面语义对齐；练习卷与回忆版题号错位、答案与官方口径可能不符的点已写入各题 note，verified 保持 single-source。2026-11-25 采集。第 1~8 题题面与答案同源希赛网；第 9~10 题来自希赛架构师公众号（原文标题为 2025 上，按答案表归到 2025 下，标题归属待核对）。2026-12-07 专项攻坚：新查四季读书网 yeyulingfeng/sjds、信管网、豆丁网、课课家、GitHub awesome-ruankao 等，多只显示第 1~10 题或非本套卷；新增希赛题库逐题页 60492635（第 27 题），并深挖软考在线 paper_id=1051 逐题页与解析接口，按题干空号补入第 33、34、36、37、39、43、45、48、51、59、60、67、70、71~75 题，均标 single-source·待核对，页面批次归属矛盾写入各题 note。2026-12-04 再补：第 17、24 题题面与四选项取自 51CTO 软考标注为 2025 年 11 月回忆版的文章，答案按题面语义与希赛网答案表同序号答案文本交叉核对；第 58 题取自 51CTO 标注 2025 下上午卷第 58 题的学员回忆，单源·待核对。",
    "sourceScope": "希赛网题库逐题页、软考在线逐题页与解析接口、希赛网、希赛架构师公众号、51CTO 软考回忆版专题；希赛网答案表仅用于按题面语义对齐题号，不单独作为题面来源"
  });

  RK.real.register([
    {
      "id": "ZR-2025-11-001", "paper": "2025-11", "no": 1,
      "module": "standard-law", "topic": "软件著作权·署名权",
      "stem": "软件设计师王某根据工作安排参与某软件项目开发，项目中途辞职并将任务交接给李某，项目负责人将开发人员名单中的王某变更为李某，软件开发完成后王某也不再署名。该项目负责人的行为____。",
      "options": ["不构成侵权，因为王某不是软件著作权人", "侵犯了王某的软件著作权", "侵犯了王某作为开发者的署名权", "不构成侵权，因为王某已不是项目组成员"],
      "answer": 2, "explanation": "来源未提供解析，依据题面与知识点自编；单源回忆版，待核对。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025-11-002", "paper": "2025-11", "no": 2,
      "module": "security", "topic": "报文摘要",
      "stem": "下列关于报文摘要的叙述中，错误的是____。",
      "options": ["在物联网环境中，可以为资源受限的传感器生成轻量级摘要", "对电子文档生成摘要，接收方用私钥解密", "对发送方报文生成的摘要值，接收方应重新计算并与原始摘要比对", "报文摘要仅用于验证完整性，传输数据仍需 TLS 加密"],
      "answer": 1, "explanation": "来源未提供解析，依据题面与知识点自编；单源回忆版，待核对。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025-11-003", "paper": "2025-11", "no": 3,
      "module": "software-engineering", "topic": "软件可维护性度量",
      "stem": "____是评估软件可维护性的关键度量。",
      "options": ["用户数量", "功能点数量", "数据库容量", "平均修复时间（MTTR）"],
      "answer": 3, "explanation": "来源未提供解析，依据题面与知识点自编；单源回忆版，待核对。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025-11-004", "paper": "2025-11", "no": 4,
      "module": "os", "topic": "SPOOLing 技术",
      "stem": "使用 SPOOLing 技术的主要目的是____。",
      "options": ["将独占设备虚拟为共享设备", "提高进程并发度", "加快内存访问速度", "提高 CPU 利用率"],
      "answer": 0, "explanation": "来源未提供解析，依据题面与知识点自编；单源回忆版，待核对。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025-11-005", "paper": "2025-11", "no": 5,
      "module": "standard-law", "topic": "软件著作权产生时间",
      "stem": "以下关于软件著作权产生时间的叙述中，正确的是____。",
      "options": ["自开发者获得软件著作权登记证书起", "自开发计划文档完成时", "自软件首次公开发表时", "自软件开发完成之日起"],
      "answer": 3, "explanation": "来源未提供解析，依据题面与知识点自编；单源回忆版，待核对。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025-11-006", "paper": "2025-11", "no": 6,
      "module": "oo-uml", "topic": "面向对象设计原则",
      "stem": "以下____不是面向对象设计的基本原则。",
      "options": ["过程优先", "单一职责", "依赖倒置", "开放-封闭"],
      "answer": 0, "explanation": "来源未提供解析，依据题面与知识点自编；单源回忆版，待核对。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025-11-007", "paper": "2025-11", "no": 7,
      "module": "software-engineering", "topic": "黑盒测试依据",
      "stem": "黑盒测试的主要依据是____。",
      "options": ["代码复杂度", "软件需求规格说明书", "设计文档", "程序内部逻辑"],
      "answer": 1, "explanation": "来源未提供解析，依据题面与知识点自编；单源回忆版，待核对。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025-11-008", "paper": "2025-11", "no": 8,
      "module": "ds-algorithm", "topic": "堆",
      "stem": "以下序列中，满足大顶堆条件的是____。",
      "options": ["50，38，40，28，43，16，25，19", "50，37，45，25，16，40，35，19", "45，25，15，16，24，20，7，10", "55，43，45，48，52，29，75，15"],
      "answer": 1, "explanation": "来源未提供解析，依据题面与知识点自编；单源回忆版，待核对。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025-11-009", "paper": "2025-11", "no": 9,
      "module": "network", "topic": "VLAN 与 OSI 分层",
      "stem": "VLAN 技术基于 MAC 地址实现逻辑分组，工作在 OSI 参考模型的____。",
      "options": ["传输层", "数据链路层", "网络层", "物理层"],
      "answer": 1,
      "source": "希赛架构师公众号（考生回忆版·待核对）", "sourceUrl": WECHAT,
      "answerSource": "希赛架构师公众号回忆版答案（待核对）", "answerSourceUrl": WECHAT,
      "explanation": "来源未提供解析，依据题面与知识点自编；单源回忆版，待核对。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025-11-010", "paper": "2025-11", "no": 10,
      "module": "database", "topic": "SQL HAVING 子句",
      "stem": "在 SQL 查询中，用于过滤分组后数据的子句是____。",
      "options": ["GROUP BY", "HAVING", "ORDER BY", "WHERE"],
      "answer": 1,
      "source": "希赛架构师公众号（考生回忆版·待核对）", "sourceUrl": WECHAT,
      "answerSource": "希赛架构师公众号回忆版答案（待核对）", "answerSourceUrl": WECHAT,
      "explanation": "来源未提供解析，依据题面与知识点自编；单源回忆版，待核对。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025-11-017", "paper": "2025-11", "no": 17,
      "module": "computer-system", "topic": "计算机性能指标·MFLOPS",
      "stem": "每秒百万次浮点运算的英文缩写是____。",
      "options": ["CPI", "MFLOPS", "MIPS", "GFLOPS"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "51CTO 软考标注 2025 年 11 月软件设计师回忆版的真题展示（单源·待核对）", "sourceUrl": "https://rk.51cto.com/article/625570.html",
      "answerSource": "51CTO 回忆版答案；希赛网答案表第 17 项为同一答案文本（待核对）", "answerSourceUrl": "https://www.educity.cn/rk/5433288.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2025-11-024", "paper": "2025-11", "no": 24,
      "module": "os", "topic": "进程状态转换",
      "stem": "在操作系统中，当一个进程从运行状态转变为就绪态时，最可能的原因是____。",
      "options": ["进程等待某一事件（如 I/O 操作）完成", "进程运行时间片用完", "进程执行结束，准备退出", "进程被高优先级进程抢占"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "51CTO 软考标注 2025 年 11 月软件设计师回忆版的真题展示（单源·待核对）", "sourceUrl": "https://rk.51cto.com/article/625621.html",
      "answerSource": "51CTO 回忆版答案；希赛网答案表第 24 项为同一答案文本（待核对）", "answerSourceUrl": "https://www.educity.cn/rk/5433288.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2025-11-058", "paper": "2025-11", "no": 58,
      "module": "ds-algorithm", "topic": "哈夫曼编码合法性",
      "stem": "设有 5 个字符，根据其使用频率为其构造哈夫曼编码。以下编码方案中，____是不可能的。",
      "options": ["{111,110,101,100,0}", "{0000,0001,001,01,1}", "{11,10,01,001,000}", "{11,10,011,010,000}"],
      "answer": 3, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "51CTO 软考 2025 年下半年软件设计师上午卷第 58 题学员回忆版（单源·待核对）", "sourceUrl": "https://rk.51cto.com/article/567400.html",
      "answerSource": "51CTO 学堂学员回忆版答案（单源·待核对）", "answerSourceUrl": "https://rk.51cto.com/article/567400.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    }
,
    {
      "id": "ZR-2025-11-011", "paper": "2025-11", "no": 11,
      "module": "standard-law", "topic": "职务作品著作权",
      "stem": "王某是一名程序员，软件开发完成后按公司规定完成软件文档并上交存档，自己未留存。因撰写论文需要，王某要求借出软件文档原本复印遭拒，公司称该文档属职务作品、著作权归公司。下列叙述中，正确的是____。",
      "options": ["该软件文档属于职务作品，但程序员享有复制权","该软件文档属于职务作品，著作权归公司","该软件文档不属于职务作品，著作权由公司和程序员共同享有","该软件文档不属于职务作品，程序员享有著作权"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（公开回忆版/文档站）", "sourceUrl": "https://www.rkpass.cn/i/tk_timu/fenlei_tk_timu.jsp?paper_id=1051&tihao=45",
      "answerSource": "同源答案（单源·待核对）", "answerSourceUrl": "https://www.rkpass.cn/i/tk_timu/fenlei_tk_timu.jsp?paper_id=1051&tihao=45",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://www.rkpass.cn/i/tk_timu/fenlei_tk_timu.jsp?paper_id=1051&tihao=45；题面与四选项取自软考在线逐题页，答案取同源解析；希赛答案表第 11 项为“员工和项目”，与该题题面不一致，按题面内容对齐题号，矛盾写入 note；不提升 verified。"
    },
    {
      "id": "ZR-2025-11-015", "paper": "2025-11", "no": 15,
      "module": "programming-language", "topic": "编译型与解释型语言",
      "stem": "以下关于编译型与解释型语言的描述，正确的是____。",
      "options": ["编译型语言需要编译器，解释型语言需要解释器","编译型语言执行效率低于解释型","解释型语言可跨平台，编译型不能","Java 是纯解释型语言"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（公开回忆版/文档站）", "sourceUrl": "https://renrendoc.com/paper/479562400.html",
      "answerSource": "同源答案（单源·待核对）", "answerSourceUrl": "https://renrendoc.com/paper/479562400.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://renrendoc.com/paper/479562400.html；题面与四选项取自人人文库整理卷，该卷为培训练习卷而非官方原卷，按单源即补口径录入；不提升 verified。"
    },
    {
      "id": "ZR-2025-11-016", "paper": "2025-11", "no": 16,
      "module": "ds-algorithm", "topic": "完全二叉树叶子结点",
      "stem": "完全二叉树有 1000 个结点，叶子结点数为____。",
      "options": ["500","501","250","251"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（公开回忆版/文档站）", "sourceUrl": "https://renrendoc.com/paper/479562400.html",
      "answerSource": "同源答案（单源·待核对）", "answerSourceUrl": "https://renrendoc.com/paper/479562400.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://renrendoc.com/paper/479562400.html；题面与四选项取自人人文库整理卷，该卷为培训练习卷而非官方原卷，按单源即补口径录入；不提升 verified。"
    },
    {
      "id": "ZR-2025-11-018", "paper": "2025-11", "no": 18,
      "module": "software-engineering", "topic": "黑盒测试方法",
      "stem": "以下属于黑盒测试的是____。",
      "options": ["路径覆盖","等价类划分","条件覆盖","循环覆盖"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（公开回忆版/文档站）", "sourceUrl": "https://renrendoc.com/paper/479562400.html",
      "answerSource": "同源答案（单源·待核对）", "answerSourceUrl": "https://renrendoc.com/paper/479562400.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://renrendoc.com/paper/479562400.html；题面与四选项取自人人文库整理卷，该卷为培训练习卷而非官方原卷，按单源即补口径录入；不提升 verified。"
    },
    {
      "id": "ZR-2025-11-019", "paper": "2025-11", "no": 19,
      "module": "os", "topic": "短作业优先调度",
      "stem": "三个进程到达时间为 0、1、2，执行时间为 5、3、2，采用非抢占短作业优先调度，平均周转时间约为____。",
      "options": ["5","6","7","8"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（公开回忆版/文档站）", "sourceUrl": "https://renrendoc.com/paper/479562400.html",
      "answerSource": "同源答案（单源·待核对）", "answerSourceUrl": "https://renrendoc.com/paper/479562400.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://renrendoc.com/paper/479562400.html；题面与四选项取自人人文库整理卷，该源解析算得约 6.33 并取最接近值 6，按单源即补口径录入；不提升 verified。"
    },
    {
      "id": "ZR-2025-11-020", "paper": "2025-11", "no": 20,
      "module": "software-engineering", "topic": "结构化需求分析工具",
      "stem": "以下不属于结构化需求分析工具的是____。",
      "options": ["数据流图（DFD）","实体-关系图（ER 图）","状态转移图（STD）","数据字典（DD）"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（公开回忆版/文档站）", "sourceUrl": "https://renrendoc.com/paper/479562400.html",
      "answerSource": "同源答案（单源·待核对）", "answerSourceUrl": "https://renrendoc.com/paper/479562400.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://renrendoc.com/paper/479562400.html；题面与四选项取自人人文库整理卷，该卷为培训练习卷而非官方原卷，按单源即补口径录入；不提升 verified。"
    },
    {
      "id": "ZR-2025-11-021", "paper": "2025-11", "no": 21,
      "module": "ds-algorithm", "topic": "连通图最少边数",
      "stem": "某无向图有 10 个顶点，若该图为连通图，则至少需要____条边。",
      "options": ["9","10","45","44"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（公开回忆版/文档站）", "sourceUrl": "https://m.renrendoc.com/paper/534560599.html",
      "answerSource": "同源答案（单源·待核对）", "answerSourceUrl": "https://m.renrendoc.com/paper/534560599.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://m.renrendoc.com/paper/534560599.html；题面与四选项取自人人文库整理卷，该卷为培训练习卷而非官方原卷，按单源即补口径录入；不提升 verified。"
    },
    {
      "id": "ZR-2025-11-022", "paper": "2025-11", "no": 22,
      "module": "ds-algorithm", "topic": "非连通图最多边数",
      "stem": "某无向图有 10 个顶点，若该图为非连通图，则最多需要____条边。",
      "options": ["9","10","36","44"],
      "answer": 2, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（公开回忆版/文档站）", "sourceUrl": "https://m.renrendoc.com/paper/534560599.html",
      "answerSource": "同源答案（单源·待核对）", "answerSourceUrl": "https://m.renrendoc.com/paper/534560599.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://m.renrendoc.com/paper/534560599.html；题面与四选项取自人人文库整理卷，该卷为培训练习卷而非官方原卷，按单源即补口径录入；不提升 verified。"
    },
    {
      "id": "ZR-2025-11-023", "paper": "2025-11", "no": 23,
      "module": "ds-algorithm", "topic": "折半查找比较次数",
      "stem": "采用折半查找法在长度为 15 的有序数组中查找元素，最多需要比较____次即可确定元素是否存在。",
      "options": ["3","4","5","15"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（公开回忆版/文档站）", "sourceUrl": "https://m.renrendoc.com/paper/534560599.html",
      "answerSource": "同源答案（单源·待核对）", "answerSourceUrl": "https://m.renrendoc.com/paper/534560599.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://m.renrendoc.com/paper/534560599.html；题面与四选项取自人人文库整理卷，该卷为培训练习卷而非官方原卷，按单源即补口径录入；不提升 verified。"
    },
    {
      "id": "ZR-2025-11-025", "paper": "2025-11", "no": 25,
      "module": "ds-algorithm", "topic": "嵌套循环时间复杂度",
      "stem": "某算法片段为 for(i=1;i<=n;i*=2) for(j=1;j<=i;j++) s++; 其时间复杂度为____。",
      "options": ["O(n)","O(nlogn)","O(n²)","O(logn)"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（公开回忆版/文档站）", "sourceUrl": "https://m.renrendoc.com/paper/534560599.html",
      "answerSource": "同源答案（单源·待核对）", "answerSourceUrl": "https://m.renrendoc.com/paper/534560599.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://m.renrendoc.com/paper/534560599.html；题面与四选项取自人人文库整理卷，该卷为培训练习卷而非官方原卷，按单源即补口径录入；不提升 verified。"
    },
    {
      "id": "ZR-2025-11-026", "paper": "2025-11", "no": 26,
      "module": "ds-algorithm", "topic": "算法策略匹配",
      "stem": "以下算法应用与对应算法策略匹配错误的是____。",
      "options": ["迪杰斯特拉算法求最短路径——贪心算法","0-1 背包问题的动态规划解法——分治算法","归并排序——分治算法","八皇后问题——回溯算法"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（公开回忆版/文档站）", "sourceUrl": "https://m.renrendoc.com/paper/534560599.html",
      "answerSource": "同源答案（单源·待核对）", "answerSourceUrl": "https://m.renrendoc.com/paper/534560599.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://m.renrendoc.com/paper/534560599.html；题面与四选项取自人人文库整理卷，该卷为培训练习卷而非官方原卷，按单源即补口径录入；不提升 verified。"
    },
    {
      "id": "ZR-2025-11-031", "paper": "2025-11", "no": 31,
      "module": "software-engineering", "topic": "软件配置管理",
      "stem": "配置管理贯穿软件开发全过程。以下内容中，不属于配置管理的是____。",
      "options": ["版本控制","风险管理","变更管理","配置状态报告"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（公开回忆版/文档站）", "sourceUrl": "https://renrendoc.com/paper/458443805.html",
      "answerSource": "同源答案（单源·待核对）", "answerSourceUrl": "https://renrendoc.com/paper/458443805.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://renrendoc.com/paper/458443805.html；题面与四选项取自人人文库整理卷，该卷题号与希赛答案表错位，按题面内容对齐题号，单源录入；不提升 verified。"
    },
    {
      "id": "ZR-2025-11-032", "paper": "2025-11", "no": 32,
      "module": "software-engineering", "topic": "极限编程实践",
      "stem": "极限编程（XP）的十二个最佳实践不包括____。",
      "options": ["小的发布","结对编程","持续集成","精心设计"],
      "answer": 3, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（公开回忆版/文档站）", "sourceUrl": "https://renrendoc.com/paper/458443805.html",
      "answerSource": "同源答案（单源·待核对）", "answerSourceUrl": "https://renrendoc.com/paper/458443805.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://renrendoc.com/paper/458443805.html；题面与四选项取自人人文库整理卷，该卷题号与希赛答案表错位，按题面内容对齐题号，单源录入；不提升 verified。"
    },
    {
      "id": "ZR-2025-11-056", "paper": "2025-11", "no": 56,
      "module": "programming-language", "topic": "中间代码",
      "stem": "关于中间代码的叙述中，正确的是____。",
      "options": ["中间代码常采用符号表来表示","后缀式和三地址码是常用的中间代码","对中间代码进行优化要依据运行程序的机器特性","中间代码不能跨平台"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（公开回忆版/文档站）", "sourceUrl": "https://renrendoc.com/paper/458443805.html",
      "answerSource": "同源答案（单源·待核对）", "answerSourceUrl": "https://renrendoc.com/paper/458443805.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://renrendoc.com/paper/458443805.html；题面与四选项取自人人文库整理卷，该卷题号与希赛答案表错位，按题面内容对齐题号，单源录入；不提升 verified。"
    },
    {
      "id": "ZR-2025-11-057", "paper": "2025-11", "no": 57,
      "module": "programming-language", "topic": "类属机制",
      "stem": "在面向对象技术中，类属是一种参数多态机制。一个类属类是关于一组类的特性抽象，它强调的是这些类的成员特征中____的那些部分，而用变元来表示与具体类型相关的那些部分。",
      "options": ["具体对象无关","具体类型无关","具体对象相关","具体类型相关"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（公开回忆版/文档站）", "sourceUrl": "https://rk.51cto.com/article/620103.html",
      "answerSource": "同源答案（单源·待核对）", "answerSourceUrl": "https://rk.51cto.com/article/620103.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://rk.51cto.com/article/620103.html；题面与四选项取自 51CTO 软考标注为 2025 年下半年软件设计师真题的解析文章，答案同源；不提升 verified。"
    },
    {
      "id": "ZR-2025-11-061", "paper": "2025-11", "no": 61,
      "module": "software-engineering", "topic": "无环依赖原则",
      "stem": "进行面向对象系统设计时，在包的依赖关系图中不允许存在环，这属于____原则。",
      "options": ["单一责任","无环依赖","依赖倒置","里氏替换"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（公开回忆版/文档站）", "sourceUrl": "https://rk.51cto.com/article/361106.html",
      "answerSource": "同源答案（单源·待核对）", "answerSourceUrl": "https://rk.51cto.com/article/361106.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://rk.51cto.com/article/361106.html；题面与四选项取自 51CTO 软考学员回忆题解析文章，答案同源，题号按题面内容对齐；不提升 verified。"
    },
    {
      "id": "ZR-2025-11-065", "paper": "2025-11", "no": 65,
      "module": "programming-language", "topic": "编译与链接",
      "stem": "在程序开发过程中，将高级语言源程序转换为可执行文件的主要步骤包括编译和____；编译过程中，完成语法检查的是____阶段。",
      "options": ["汇编、词法分析","链接、语法分析","解释、语义分析","编辑、代码优化"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（公开回忆版/文档站）", "sourceUrl": "https://rk.51cto.com/article/547761.html",
      "answerSource": "同源答案（单源·待核对）", "answerSourceUrl": "https://rk.51cto.com/article/547761.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://rk.51cto.com/article/547761.html；题面与四选项取自 51CTO 软考标注 2025 年下半年真题的解析文章，答案同源；该题含两空，四选项按空对齐，group=2；不提升 verified。"
    },
    {
      "id": "ZR-2025-11-066", "paper": "2025-11", "no": 66,
      "module": "programming-language", "topic": "编译阶段·语法检查",
      "stem": "在程序开发过程中，将高级语言源程序转换为可执行文件的主要步骤包括编译和____；编译过程中，完成语法检查的是____阶段。",
      "options": ["汇编、词法分析","链接、语法分析","解释、语义分析","编辑、代码优化"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（公开回忆版/文档站）", "sourceUrl": "https://rk.51cto.com/article/547761.html",
      "answerSource": "同源答案（单源·待核对）", "answerSourceUrl": "https://rk.51cto.com/article/547761.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://rk.51cto.com/article/547761.html；与第 65 题共用题干与四选项，本条登记第二空“语法分析”；按单源即补口径录入；不提升 verified。"
    },
    {
      "id": "ZR-2025-11-027", "paper": "2025-11", "no": 27,
      "module": "ds-algorithm", "topic": "哈夫曼树·叶结点路径长度",
      "stem": "根据权值集合{0.10，0.32，0.25，0.08，0.25}构造一棵哈夫曼树H，集合中的每个权值对应H中的一个叶结点，____。",
      "options": ["从H的根结点到权值0.25所表示的两个叶结点路径长度不同", "从H的根结点到其所有叶结点的路径长度相同", "从H的根结点到权值0.08和0.10对应的叶结点路径长度相同", "从H的根结点到权值0.32和0.25的两个叶结点路径长度不同"],
      "answer": 2, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（公开逐题页/考生回忆版）", "sourceUrl": "https://m.educity.cn/tiku/60492635.html",
      "answerSource": "同源解析（单源·待核对）", "answerSourceUrl": "https://m.educity.cn/tiku/60492635.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://m.educity.cn/tiku/60492635.html；题面与四选项取自希赛网题库考生回忆版逐题页，答案取自同站 2025 下半年基础知识真题答案表第 27 项“从H的根结点到权值0.08和0.10对应的叶结点路径长度相同”；逐题页本身隐藏答案，属于同站跨页对齐，答案表题号与逐题页未直接对应，待核对；不提升 verified。"
    },
    {
      "id": "ZR-2025-11-033", "paper": "2025-11", "no": 33,
      "module": "software-engineering", "topic": "软件维护类型",
      "stem": "针对应用在运行期的数据特点，修改其排序算法使其更高效，属于（33)维护。",
      "options": ["正确性", "完善性", "适应性", "预防性"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（公开逐题页/考生回忆版）", "sourceUrl": "https://www.rkpass.cn/tk_timu/6_1051_28_xuanze.html",
      "answerSource": "同源解析（单源·待核对）", "answerSourceUrl": "https://www.rkpass.cn/tk_timu/6_1051_28_xuanze.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://www.rkpass.cn/tk_timu/6_1051_28_xuanze.html；题面与四选项取自软考在线标注为 2025 年下半年软件设计师的逐题页，答案取自同源解析接口；该页 tihao=28 与题干空号（33）不一致，按题干空号对齐题号，页面题号/批次归属待核对；不提升 verified。"
    },
    {
      "id": "ZR-2025-11-034", "paper": "2025-11", "no": 34,
      "module": "software-engineering", "topic": "软件维护类型",
      "stem": "某搜索引擎在使用过程中，若要增加接受语音输入的功能，使得用户可以通过语音输入来进行搜索，此时应对系统进行 (34) 维护。",
      "options": ["适应性", "正确性", "完善性", "预防性"],
      "answer": 2, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（公开逐题页/考生回忆版）", "sourceUrl": "https://www.rkpass.cn/tk_timu/6_1051_65_xuanze.html",
      "answerSource": "同源解析（单源·待核对）", "answerSourceUrl": "https://www.rkpass.cn/tk_timu/6_1051_65_xuanze.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://www.rkpass.cn/tk_timu/6_1051_65_xuanze.html；题面与四选项取自软考在线标注为 2025 年下半年软件设计师的逐题页，答案取自同源解析接口；该页 tihao=65 与题干空号（34）不一致，按题干空号对齐题号，页面题号/批次归属待核对；不提升 verified。"
    },
    {
      "id": "ZR-2025-11-036", "paper": "2025-11", "no": 36,
      "module": "software-engineering", "topic": "单元测试内容",
      "stem": "(36)不是单元测试主要检查的内容。",
      "options": ["全局数据结构", "局部数据结构", "重要的执行路径", "模块接口"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（公开逐题页/考生回忆版）", "sourceUrl": "https://www.rkpass.cn/tk_timu/6_1051_35_xuanze.html",
      "answerSource": "同源解析（单源·待核对）", "answerSourceUrl": "https://www.rkpass.cn/tk_timu/6_1051_35_xuanze.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://www.rkpass.cn/tk_timu/6_1051_35_xuanze.html；题面与四选项取自软考在线标注为 2025 年下半年软件设计师的逐题页，答案取自同源解析接口；该页 tihao=35 与题干空号（36）不一致，按题干空号对齐题号，页面题号/批次归属待核对；不提升 verified。"
    },
    {
      "id": "ZR-2025-11-037", "paper": "2025-11", "no": 37,
      "module": "oo-uml", "topic": "面向对象分析与设计",
      "stem": "下面关于面向对象分析与面向对象设计的说法中，不正确的是（37)。",
      "options": ["面向对象分析描述软件要做什么", "面向对象设计一般不关注技术和实现层面的细节", "面向对象设计侧重于理解解决方案", "面向对象分析侧重于理解问题"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（公开逐题页/考生回忆版）", "sourceUrl": "https://www.rkpass.cn/tk_timu/6_1051_60_xuanze.html",
      "answerSource": "同源解析（单源·待核对）", "answerSourceUrl": "https://www.rkpass.cn/tk_timu/6_1051_60_xuanze.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://www.rkpass.cn/tk_timu/6_1051_60_xuanze.html；题面与四选项取自软考在线标注为 2025 年下半年软件设计师的逐题页，答案取自同源解析接口；该页 tihao=60 与题干空号（37）不一致，按题干空号对齐题号，页面题号/批次归属待核对；不提升 verified。"
    },
    {
      "id": "ZR-2025-11-039", "paper": "2025-11", "no": 39,
      "module": "programming-language", "topic": "方法重载",
      "stem": "一个类可以具有多个同名而参数类型列表不同的方法，被称为方法（39）。",
      "options": ["重载", "标记", "重置", "调用"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（公开逐题页/考生回忆版）", "sourceUrl": "https://www.rkpass.cn/tk_timu/6_1051_53_xuanze.html",
      "answerSource": "同源解析（单源·待核对）", "answerSourceUrl": "https://www.rkpass.cn/tk_timu/6_1051_53_xuanze.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://www.rkpass.cn/tk_timu/6_1051_53_xuanze.html；题面与四选项取自软考在线标注为 2025 年下半年软件设计师的逐题页，答案取自同源解析接口；该页 tihao=53 与题干空号（39）不一致，按题干空号对齐题号，页面题号/批次归属待核对；不提升 verified。"
    },
    {
      "id": "ZR-2025-11-043", "paper": "2025-11", "no": 43,
      "module": "computer-system", "topic": "补码表示范围",
      "stem": "采用n位补码（包含一个符号位）表示数据，可以直接表示数值（  ）。",
      "options": ["2^n", "2^(n-1)", "-2^(n-1)", "-2^n"],
      "answer": 2, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（公开逐题页/考生回忆版）", "sourceUrl": "https://www.rkpass.cn/tk_timu/6_1051_43_xuanze.html",
      "answerSource": "同源解析（单源·待核对）", "answerSourceUrl": "https://www.rkpass.cn/tk_timu/6_1051_43_xuanze.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://www.rkpass.cn/tk_timu/6_1051_43_xuanze.html；题面与四选项取自软考在线标注为 2025 年下半年软件设计师的逐题页，答案取自同源解析接口；该页 tihao=43 与题干空号（43）不一致，按题干空号对齐题号，页面题号/批次归属待核对；不提升 verified。选项中的上标由页面 HTML 还原为幂表达式；"
    },
    {
      "id": "ZR-2025-11-045", "paper": "2025-11", "no": 45,
      "module": "oo-uml", "topic": "UML 部署图",
      "stem": "采用UML进行面向对象开发时，部署图通常在(45)阶段使用。",
      "options": ["实现", "架构设计", "需求分析", "实施"],
      "answer": 3, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（公开逐题页/考生回忆版）", "sourceUrl": "https://www.rkpass.cn/tk_timu/6_1051_5_xuanze.html",
      "answerSource": "同源解析（单源·待核对）", "answerSourceUrl": "https://www.rkpass.cn/tk_timu/6_1051_5_xuanze.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://www.rkpass.cn/tk_timu/6_1051_5_xuanze.html；题面与四选项取自软考在线标注为 2025 年下半年软件设计师的逐题页，答案取自同源解析接口；该页 tihao=5 与题干空号（45）不一致，按题干空号对齐题号，页面题号/批次归属待核对；不提升 verified。"
    },
    {
      "id": "ZR-2025-11-048", "paper": "2025-11", "no": 48,
      "module": "programming-language", "topic": "Python 包管理命令",
      "stem": "用pip安装numpy模块的命令为_(48)",
      "options": ["import numpy", "install numpy", "pip install numpy", "pip numpy"],
      "answer": 2, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（公开逐题页/考生回忆版）", "sourceUrl": "https://www.rkpass.cn/tk_timu/6_1051_50_xuanze.html",
      "answerSource": "同源解析（单源·待核对）", "answerSourceUrl": "https://www.rkpass.cn/tk_timu/6_1051_50_xuanze.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://www.rkpass.cn/tk_timu/6_1051_50_xuanze.html；题面与四选项取自软考在线标注为 2025 年下半年软件设计师的逐题页，答案取自同源解析接口；该页 tihao=50 与题干空号（48）不一致，按题干空号对齐题号，页面题号/批次归属待核对；不提升 verified。"
    },
    {
      "id": "ZR-2025-11-051", "paper": "2025-11", "no": 51,
      "module": "database", "topic": "数据库三级模式与两级映像",
      "stem": "以下关于数据库两级映像的叙述中，正确的是（51）。",
      "options": ["模式/内模式映像实现了外模式到内模式之间的相互转换", "模式/内模式映像实现了概念模式到内模式之间的相互转换", "外模式/内模式的映像实现了外模式到内模式之间的相互转换", "外模式/模式的映像实现了概念模式到内模式之间的相互转换"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（公开逐题页/考生回忆版）", "sourceUrl": "https://www.rkpass.cn/tk_timu/6_1051_68_xuanze.html",
      "answerSource": "同源解析（单源·待核对）", "answerSourceUrl": "https://www.rkpass.cn/tk_timu/6_1051_68_xuanze.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://www.rkpass.cn/tk_timu/6_1051_68_xuanze.html；题面与四选项取自软考在线标注为 2025 年下半年软件设计师的逐题页，答案取自同源解析接口；该页 tihao=68 与题干空号（51）不一致，按题干空号对齐题号，页面题号/批次归属待核对；不提升 verified。"
    },
    {
      "id": "ZR-2025-11-059", "paper": "2025-11", "no": 59,
      "module": "ds-algorithm", "topic": "平衡二叉树",
      "stem": "在(59)中,任意一个结点的左、右子树的高度之差的绝对值不超过1。",
      "options": ["线索二叉树", "最优二叉树", "二叉排序树", "完全二叉树"],
      "answer": 3, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（公开逐题页/考生回忆版）", "sourceUrl": "https://www.rkpass.cn/tk_timu/6_1051_9_xuanze.html",
      "answerSource": "同源解析（单源·待核对）", "answerSourceUrl": "https://www.rkpass.cn/tk_timu/6_1051_9_xuanze.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://www.rkpass.cn/tk_timu/6_1051_9_xuanze.html；题面与四选项取自软考在线标注为 2025 年下半年软件设计师的逐题页，答案取自同源解析接口；该页 tihao=9 与题干空号（59）不一致，按题干空号对齐题号，页面题号/批次归属待核对；不提升 verified。"
    },
    {
      "id": "ZR-2025-11-060", "paper": "2025-11", "no": 60,
      "module": "ds-algorithm", "topic": "栈的典型应用",
      "stem": "栈是一种按“后进先出”原则进行插入和删除操作的数据结构，因此，(60)必须用栈。",
      "options": ["将一个元素序列进行逆置", "可执行程序的装入和卸载", "链表结点的申请和释放", "实现函数或过程的递归调用及返回处理时"],
      "answer": 3, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（公开逐题页/考生回忆版）", "sourceUrl": "https://www.rkpass.cn/tk_timu/6_1051_58_xuanze.html",
      "answerSource": "同源解析（单源·待核对）", "answerSourceUrl": "https://www.rkpass.cn/tk_timu/6_1051_58_xuanze.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://www.rkpass.cn/tk_timu/6_1051_58_xuanze.html；题面与四选项取自软考在线标注为 2025 年下半年软件设计师的逐题页，答案取自同源解析接口；该页 tihao=58 与题干空号（60）不一致，按题干空号对齐题号，页面题号/批次归属待核对；不提升 verified。"
    },
    {
      "id": "ZR-2025-11-067", "paper": "2025-11", "no": 67,
      "module": "security", "topic": "公钥体系用途",
      "stem": "公钥体系中，私钥用于（66),公钥用于（67) 。",
      "options": ["解密和签名", "解密和认证", "加密和认证", "加密和签名"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（公开逐题页/考生回忆版）", "sourceUrl": "https://www.rkpass.cn/tk_timu/6_1051_17_xuanze.html",
      "answerSource": "同源解析（单源·待核对）", "answerSourceUrl": "https://www.rkpass.cn/tk_timu/6_1051_17_xuanze.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://www.rkpass.cn/tk_timu/6_1051_17_xuanze.html；题面与四选项取自软考在线标注为 2025 年下半年软件设计师的逐题页，答案取自同源解析接口；该页 tihao=17 与题干空号（67）不一致，按题干空号对齐题号，页面题号/批次归属待核对；不提升 verified。"
    },
    {
      "id": "ZR-2025-11-070", "paper": "2025-11", "no": 70,
      "module": "multimedia", "topic": "XML 语法规范",
      "stem": "以下不符合XML文档语法规范的是（70) 。",
      "options": ["标记之间可以交叉嵌套", "文档的第一行必须是XML文档声明", "文档必须包含根元素", "每个开始标记必须和结束标记配对使用"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（公开逐题页/考生回忆版）", "sourceUrl": "https://www.rkpass.cn/tk_timu/6_1051_46_xuanze.html",
      "answerSource": "同源解析（单源·待核对）", "answerSourceUrl": "https://www.rkpass.cn/tk_timu/6_1051_46_xuanze.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://www.rkpass.cn/tk_timu/6_1051_46_xuanze.html；题面与四选项取自软考在线标注为 2025 年下半年软件设计师的逐题页，答案取自同源解析接口；该页 tihao=46 与题干空号（70）不一致，按题干空号对齐题号，页面题号/批次归属待核对；不提升 verified。"
    },
    {
      "id": "ZR-2025-11-071", "paper": "2025-11", "no": 71,
      "module": "english", "topic": "专业英语·编程的乐趣",
      "stem": "Why is （71） fun? What delights may its practitioner expect as his reward? First is the sheer joy of making things. As the child delights in his mud pie, so the adult enjoys building things, especially things of his own design. Second is the pleasure of making things that are useful to other people. Third is the fascination of fashioning complex puzzle-like objects of interlocking moving parts and watching them work in subtle cycles, playing out the consequences of principles built in from the beginning. Fourth is the joy of always learning, which springs from the （72） nature of the task. In one way or another the problem is ever new, and its solver learns something: sometimes （73） ，sometimes theoretical, and sometimes both. Finally, there is the delight of working in such a tractable medium. The （74） , like the poet, works only slightly removed from pure thought-stuff. Few media of creation are so flexible, so easy to polish and rework, so readily capable of realizing grand conceptual structures.Yet the program （75） , unlike the poet's words, is real in the sense that it moves and works, producing visible outputs separate from the construct itself. It prints results, draws pictures, produces sounds, moves arms. Programming then is fun because it gratifies creative longings built deep within us and delights sensibilities we have in common with all men.",
      "options": ["writing", "programming", "composing", "working"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 5, "blank": 1,
      "source": "单源·待核对（公开逐题页/考生回忆版）", "sourceUrl": "https://www.rkpass.cn/tk_timu/6_1051_71_xuanze.html",
      "answerSource": "同源解析（单源·待核对）", "answerSourceUrl": "https://www.rkpass.cn/tk_timu/6_1051_71_xuanze.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://www.rkpass.cn/tk_timu/6_1051_71_xuanze.html；题面与四选项取自软考在线标注为 2025 年下半年软件设计师的逐题页，答案取自同源解析接口；该页 tihao=71 对应题干第 71 空，五空共用同一篇文章并按 group=5 登记；页面批次归属待核对；不提升 verified。"
    },
    {
      "id": "ZR-2025-11-072", "paper": "2025-11", "no": 72,
      "module": "english", "topic": "专业英语·编程的乐趣",
      "stem": "Why is （71） fun? What delights may its practitioner expect as his reward? First is the sheer joy of making things. As the child delights in his mud pie, so the adult enjoys building things, especially things of his own design. Second is the pleasure of making things that are useful to other people. Third is the fascination of fashioning complex puzzle-like objects of interlocking moving parts and watching them work in subtle cycles, playing out the consequences of principles built in from the beginning. Fourth is the joy of always learning, which springs from the （72） nature of the task. In one way or another the problem is ever new, and its solver learns something: sometimes （73） ，sometimes theoretical, and sometimes both. Finally, there is the delight of working in such a tractable medium. The （74） , like the poet, works only slightly removed from pure thought-stuff. Few media of creation are so flexible, so easy to polish and rework, so readily capable of realizing grand conceptual structures.Yet the program （75） , unlike the poet's words, is real in the sense that it moves and works, producing visible outputs separate from the construct itself. It prints results, draws pictures, produces sounds, moves arms. Programming then is fun because it gratifies creative longings built deep within us and delights sensibilities we have in common with all men.",
      "options": ["repeating", "basic", "advance", "non-repeating"],
      "answer": 3, "explanation": "四段解析见解析文件。", "group": 5, "blank": 2,
      "source": "单源·待核对（公开逐题页/考生回忆版）", "sourceUrl": "https://www.rkpass.cn/tk_timu/6_1051_72_xuanze.html",
      "answerSource": "同源解析（单源·待核对）", "answerSourceUrl": "https://www.rkpass.cn/tk_timu/6_1051_72_xuanze.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://www.rkpass.cn/tk_timu/6_1051_72_xuanze.html；题面与四选项取自软考在线标注为 2025 年下半年软件设计师的逐题页，答案取自同源解析接口；该页 tihao=72 对应题干第 72 空，五空共用同一篇文章并按 group=5 登记；页面批次归属待核对；不提升 verified。"
    },
    {
      "id": "ZR-2025-11-073", "paper": "2025-11", "no": 73,
      "module": "english", "topic": "专业英语·编程的乐趣",
      "stem": "Why is （71） fun? What delights may its practitioner expect as his reward? First is the sheer joy of making things. As the child delights in his mud pie, so the adult enjoys building things, especially things of his own design. Second is the pleasure of making things that are useful to other people. Third is the fascination of fashioning complex puzzle-like objects of interlocking moving parts and watching them work in subtle cycles, playing out the consequences of principles built in from the beginning. Fourth is the joy of always learning, which springs from the （72） nature of the task. In one way or another the problem is ever new, and its solver learns something: sometimes （73） ，sometimes theoretical, and sometimes both. Finally, there is the delight of working in such a tractable medium. The （74） , like the poet, works only slightly removed from pure thought-stuff. Few media of creation are so flexible, so easy to polish and rework, so readily capable of realizing grand conceptual structures.Yet the program （75） , unlike the poet's words, is real in the sense that it moves and works, producing visible outputs separate from the construct itself. It prints results, draws pictures, produces sounds, moves arms. Programming then is fun because it gratifies creative longings built deep within us and delights sensibilities we have in common with all men.",
      "options": ["lexical", "semantic", "syntactical", "practical"],
      "answer": 3, "explanation": "四段解析见解析文件。", "group": 5, "blank": 3,
      "source": "单源·待核对（公开逐题页/考生回忆版）", "sourceUrl": "https://www.rkpass.cn/tk_timu/6_1051_73_xuanze.html",
      "answerSource": "同源解析（单源·待核对）", "answerSourceUrl": "https://www.rkpass.cn/tk_timu/6_1051_73_xuanze.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://www.rkpass.cn/tk_timu/6_1051_73_xuanze.html；题面与四选项取自软考在线标注为 2025 年下半年软件设计师的逐题页，答案取自同源解析接口；该页 tihao=73 对应题干第 73 空，五空共用同一篇文章并按 group=5 登记；页面批次归属待核对；不提升 verified。"
    },
    {
      "id": "ZR-2025-11-074", "paper": "2025-11", "no": 74,
      "module": "english", "topic": "专业英语·编程的乐趣",
      "stem": "Why is （71） fun? What delights may its practitioner expect as his reward? First is the sheer joy of making things. As the child delights in his mud pie, so the adult enjoys building things, especially things of his own design. Second is the pleasure of making things that are useful to other people. Third is the fascination of fashioning complex puzzle-like objects of interlocking moving parts and watching them work in subtle cycles, playing out the consequences of principles built in from the beginning. Fourth is the joy of always learning, which springs from the （72） nature of the task. In one way or another the problem is ever new, and its solver learns something: sometimes （73） ，sometimes theoretical, and sometimes both. Finally, there is the delight of working in such a tractable medium. The （74） , like the poet, works only slightly removed from pure thought-stuff. Few media of creation are so flexible, so easy to polish and rework, so readily capable of realizing grand conceptual structures.Yet the program （75） , unlike the poet's words, is real in the sense that it moves and works, producing visible outputs separate from the construct itself. It prints results, draws pictures, produces sounds, moves arms. Programming then is fun because it gratifies creative longings built deep within us and delights sensibilities we have in common with all men.",
      "options": ["programmer", "poet", "architect", "doctor"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 5, "blank": 4,
      "source": "单源·待核对（公开逐题页/考生回忆版）", "sourceUrl": "https://www.rkpass.cn/tk_timu/6_1051_74_xuanze.html",
      "answerSource": "同源解析（单源·待核对）", "answerSourceUrl": "https://www.rkpass.cn/tk_timu/6_1051_74_xuanze.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://www.rkpass.cn/tk_timu/6_1051_74_xuanze.html；题面与四选项取自软考在线标注为 2025 年下半年软件设计师的逐题页，答案取自同源解析接口；该页 tihao=74 对应题干第 74 空，五空共用同一篇文章并按 group=5 登记；页面批次归属待核对；不提升 verified。"
    },
    {
      "id": "ZR-2025-11-075", "paper": "2025-11", "no": 75,
      "module": "english", "topic": "专业英语·编程的乐趣",
      "stem": "Why is （71） fun? What delights may its practitioner expect as his reward? First is the sheer joy of making things. As the child delights in his mud pie, so the adult enjoys building things, especially things of his own design. Second is the pleasure of making things that are useful to other people. Third is the fascination of fashioning complex puzzle-like objects of interlocking moving parts and watching them work in subtle cycles, playing out the consequences of principles built in from the beginning. Fourth is the joy of always learning, which springs from the （72） nature of the task. In one way or another the problem is ever new, and its solver learns something: sometimes （73） ，sometimes theoretical, and sometimes both. Finally, there is the delight of working in such a tractable medium. The （74） , like the poet, works only slightly removed from pure thought-stuff. Few media of creation are so flexible, so easy to polish and rework, so readily capable of realizing grand conceptual structures.Yet the program （75） , unlike the poet's words, is real in the sense that it moves and works, producing visible outputs separate from the construct itself. It prints results, draws pictures, produces sounds, moves arms. Programming then is fun because it gratifies creative longings built deep within us and delights sensibilities we have in common with all men.",
      "options": ["scale", "size", "code", "construct"],
      "answer": 3, "explanation": "四段解析见解析文件。", "group": 5, "blank": 5,
      "source": "单源·待核对（公开逐题页/考生回忆版）", "sourceUrl": "https://www.rkpass.cn/tk_timu/6_1051_75_xuanze.html",
      "answerSource": "同源解析（单源·待核对）", "answerSourceUrl": "https://www.rkpass.cn/tk_timu/6_1051_75_xuanze.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://www.rkpass.cn/tk_timu/6_1051_75_xuanze.html；题面与四选项取自软考在线标注为 2025 年下半年软件设计师的逐题页，答案取自同源解析接口；该页 tihao=75 对应题干第 75 空，五空共用同一篇文章并按 group=5 登记；页面批次归属待核对；不提升 verified。"
    }
  ]);
})(window.RK);
