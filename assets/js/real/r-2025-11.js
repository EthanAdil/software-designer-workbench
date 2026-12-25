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
    "included": 37,
    "absent": "第 11~14、28~30、33、40~55、59~60、62~64、67~75 题（共 38 题）：其中第 11、33~37、39、41~45、48~52、54、59~60、62~64、67、69~75 题（31 题）原由 rkpass 逐题页补入，经核对该卷为旧题拼装，已整批移除；其余第 12~14、28~30、38、40、46~47、53、55、68 题公开来源仍仅有答案关键词、缺图题面或错卷，维持缺口。恢复缺口待可核对原卷。",
    "excluded": "rkpass（软考在线）2025 下卷为旧题拼装（第 43 题＝2018 下第 3 题、第 41 题＝2019 上第 66 题、第 44 题＝2019 上第 59 题、第 33 题＝2011 下第 33 题），已移除由其补入的 31 题；恢复缺口待可核对原卷。希赛网页面仅显示第 1~8 题；第 9~10 题取自公众号同源回忆题；答案表题号错位，仅按题面语义可对齐者补入，其余题号不猜题。",
    "source": "https://www.educity.cn/ccbp/5437189.html",
    "sourceLabel": "希赛网 / 希赛架构师公众号（考生回忆版·待核对）",
    "answerSource": "希赛网考生回忆版答案（待核对）",
    "answerSourceUrl": "https://www.educity.cn/ccbp/5437189.html",
    "explanationSource": "依据题面与知识点自编（待核对）",
    "verified": "single-source",
    "pending": false,
    "verifyNote": "单源录入·待核对",
    "sourceNote": "2026-12-07 按单源即补口径补入 18 题：题面、四选项与答案取自软考在线、人人文库练习卷、51CTO 回忆题解析文章，题号按题面语义对齐；练习卷与回忆版题号错位、答案与官方口径可能不符的点已写入各题 note，verified 保持 single-source。2026-11-25 采集。第 1~8 题题面与答案同源希赛网；第 9~10 题来自希赛架构师公众号（原文标题为 2025 上，按答案表归到 2025 下，标题归属待核对）。2026-12-08 专项攻坚：继续深挖软考在线 paper_id=1051 的 tihao 与 /i/tk_jiexi.jsp 解析接口，按题干空号/知识点分布索引补入第 35、41、42、44、49、50、52、54、62~64、69 题；页面 tihao、空号与考点索引三者不一致处写入题级 note，verified 保持 single-source。2026-12-07 专项攻坚：新查四季读书网 yeyulingfeng/sjds、信管网、豆丁网、课课家、GitHub awesome-ruankao 等，多只显示第 1~10 题或非本套卷；新增希赛题库逐题页 60492635（第 27 题），并深挖软考在线 paper_id=1051 逐题页与解析接口，按题干空号补入第 33、34、36、37、39、43、45、48、51、59、60、67、70、71~75 题，均标 single-source·待核对，页面批次归属矛盾写入各题 note。2026-12-04 再补：第 17、24 题题面与四选项取自 51CTO 软考标注为 2025 年 11 月回忆版的文章，答案按题面语义与希赛网答案表同序号答案文本交叉核对；第 58 题取自 51CTO 标注 2025 下上午卷第 58 题的学员回忆，单源·待核对。2026-12-08 复核裁定：rkpass（软考在线）2025 下卷为旧题拼装（第 43 题与 2018 下第 3 题逐字相同、第 41 题＝2019 上第 66 题、第 44 题＝2019 上第 59 题、第 33 题＝2011 下第 33 题），已移除由其补入的第 11、33~37、39、41~45、48~52、54、59~60、62~64、67、69~75 题共 31 题，本套剩余 31 题为希赛 1~10、51CTO 17/24/58 及人人文库/51CTO 练习卷来源题；恢复缺口待可核对原卷。2026-12-08 单源新源专项：广搜并 WebFetch 核查信管网 2025 下专题 https://www.cnitpm.com/examst/13660772/ （页面仅第 1~10 题，在线考试需登录）、51CTO 新文 531188/538787/594979/620108/606643/638263（按题干关键词分别命中 2010 下信息系统监理师、2014 下软件评测师、2026 下、2009 下软设、本卷已有第 21 题、2026 下；年份错标或重复，整页不采信）、百度文库 a727265901d276a20029bd64783e0912a2167cbd（第 1 题为 CPU 组成，与已知 2025 下第 1 题署名权答案表不符，模拟卷）、公众号中教文化/中教文化考研 2247505596/2247490381（仅答案关键词无题面四选项）、GitHub xiaomabenten/chenyu0532 资源树（无 2025 下真题文件）、devpress 154608513 与 360/docin/book118/蚂蚁文库新页（仅考点回忆、错卷或生成式练习卷）；未找到题面+四选项+答案齐全且年份可核对的第 11 题以后新来源，维持缺口。2026-12-09 全新渠道专项：Archive.org Wayback（CDX API、/web/2024/ 快照、archive.org/wayback/available）经 WebFetch 与 curl 均被网络/工具策略阻断，无法读取历史快照；微信公众号文章直达检索（51CTO软考、希赛软考、程序员古德、码农张三等）命中希赛软考 2247562755「25下软件设计师真题答案」仅第 1—30 题答案文本、无题面四选项，希赛 2247524797 仅第 1—10 题（已收）；考试宝/试题通/刷题网/考试资料网检索无本卷题面，ruankaotiku.net 无 2025 年页面；繁体/简繁关键词仅命中生成式练习卷（icyanblue.com/post/5413.html 明示「编制，适配备考练习使用」，第 1 题为链表而非署名权，不采）；GitHub 代码搜索须登录，grep.app/api/search 对「2025年下半年软件设计师」0 命中；Jina Reader 代理域名被 WebFetch 阻断。原创力文档 8054075133010011 标题标 2025 下但第 1 题为嵌入式 32 位定长指令（与希赛第 1 题署名权不符）且预览加载失败，判为生成式练习卷未采；第 11~14、28~30、33~55、59~60、62~64、67~75 题维持缺口。",
    "sourceScope": "希赛网题库逐题页、软考在线逐题页与解析接口、希赛网、希赛架构师公众号、51CTO 软考回忆版专题；希赛网答案表仅用于按题面语义对齐题号，不单独作为题面来源"
  });

  RK.real.register([
    {
      "id": "ZR-2025-11-001", "paper": "2025-11", "no": 1,
      "difficulty": 1,
      "module": "standard-law", "topic": "软件著作权·署名权",
      "stem": "软件设计师王某根据工作安排参与某软件项目开发，项目中途辞职并将任务交接给李某，项目负责人将开发人员名单中的王某变更为李某，软件开发完成后王某也不再署名。该项目负责人的行为____。",
      "options": ["不构成侵权，因为王某不是软件著作权人", "侵犯了王某的软件著作权", "侵犯了王某作为开发者的署名权", "不构成侵权，因为王某已不是项目组成员"],
      "answer": 2, "explanation": "来源未提供解析，依据题面与知识点自编；单源回忆版，待核对。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025-11-002", "paper": "2025-11", "no": 2,
      "difficulty": 2,
      "module": "security", "topic": "报文摘要",
      "stem": "下列关于报文摘要的叙述中，错误的是____。",
      "options": ["在物联网环境中，可以为资源受限的传感器生成轻量级摘要", "对电子文档生成摘要，接收方用私钥解密", "对发送方报文生成的摘要值，接收方应重新计算并与原始摘要比对", "报文摘要仅用于验证完整性，传输数据仍需 TLS 加密"],
      "answer": 1, "explanation": "来源未提供解析，依据题面与知识点自编；单源回忆版，待核对。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025-11-003", "paper": "2025-11", "no": 3,
      "difficulty": 1,
      "module": "software-engineering", "topic": "软件可维护性度量",
      "stem": "____是评估软件可维护性的关键度量。",
      "options": ["用户数量", "功能点数量", "数据库容量", "平均修复时间（MTTR）"],
      "answer": 3, "explanation": "来源未提供解析，依据题面与知识点自编；单源回忆版，待核对。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025-11-004", "paper": "2025-11", "no": 4,
      "difficulty": 1,
      "module": "os", "topic": "SPOOLing 技术",
      "stem": "使用 SPOOLing 技术的主要目的是____。",
      "options": ["将独占设备虚拟为共享设备", "提高进程并发度", "加快内存访问速度", "提高 CPU 利用率"],
      "answer": 0, "explanation": "来源未提供解析，依据题面与知识点自编；单源回忆版，待核对。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025-11-005", "paper": "2025-11", "no": 5,
      "difficulty": 1,
      "module": "standard-law", "topic": "软件著作权产生时间",
      "stem": "以下关于软件著作权产生时间的叙述中，正确的是____。",
      "options": ["自开发者获得软件著作权登记证书起", "自开发计划文档完成时", "自软件首次公开发表时", "自软件开发完成之日起"],
      "answer": 3, "explanation": "来源未提供解析，依据题面与知识点自编；单源回忆版，待核对。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025-11-006", "paper": "2025-11", "no": 6,
      "difficulty": 1,
      "module": "oo-uml", "topic": "面向对象设计原则",
      "stem": "以下____不是面向对象设计的基本原则。",
      "options": ["过程优先", "单一职责", "依赖倒置", "开放-封闭"],
      "answer": 0, "explanation": "来源未提供解析，依据题面与知识点自编；单源回忆版，待核对。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025-11-007", "paper": "2025-11", "no": 7,
      "difficulty": 1,
      "module": "software-engineering", "topic": "黑盒测试依据",
      "stem": "黑盒测试的主要依据是____。",
      "options": ["代码复杂度", "软件需求规格说明书", "设计文档", "程序内部逻辑"],
      "answer": 1, "explanation": "来源未提供解析，依据题面与知识点自编；单源回忆版，待核对。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025-11-008", "paper": "2025-11", "no": 8,
      "difficulty": 2,
      "module": "ds-algorithm", "topic": "堆",
      "stem": "以下序列中，满足大顶堆条件的是____。",
      "options": ["50，38，40，28，43，16，25，19", "50，37，45，25，16，40，35，19", "45，25，15，16，24，20，7，10", "55，43，45，48，52，29，75，15"],
      "answer": 1, "explanation": "来源未提供解析，依据题面与知识点自编；单源回忆版，待核对。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025-11-009", "paper": "2025-11", "no": 9,
      "difficulty": 1,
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
      "difficulty": 1,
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
      "difficulty": 1,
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
      "difficulty": 1,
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
      "difficulty": 2,
      "module": "ds-algorithm", "topic": "哈夫曼编码合法性",
      "stem": "设有 5 个字符，根据其使用频率为其构造哈夫曼编码。以下编码方案中，____是不可能的。",
      "options": ["{111,110,101,100,0}", "{0000,0001,001,01,1}", "{11,10,01,001,000}", "{11,10,011,010,000}"],
      "answer": 3, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "51CTO 软考 2025 年下半年软件设计师上午卷第 58 题学员回忆版（单源·待核对）", "sourceUrl": "https://rk.51cto.com/article/567400.html",
      "answerSource": "51CTO 学堂学员回忆版答案（单源·待核对）", "answerSourceUrl": "https://rk.51cto.com/article/567400.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2025-11-015", "paper": "2025-11", "no": 15,
      "difficulty": 2,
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
      "difficulty": 2,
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
      "difficulty": 1,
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
      "difficulty": 2,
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
      "difficulty": 2,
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
      "difficulty": 2,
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
      "difficulty": 2,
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
      "difficulty": 2,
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
      "difficulty": 2,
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
      "difficulty": 2,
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
      "difficulty": 1,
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
      "difficulty": 1,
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
      "difficulty": 2,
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
      "difficulty": 1,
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
      "difficulty": 1,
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
      "difficulty": 2,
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
      "difficulty": 2,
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
      "difficulty": 2,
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
      "id": "ZR-2025-11-034", "paper": "2025-11", "no": 34,
      "difficulty": 1,
      "module": "software-engineering", "topic": "内聚类型",
      "stem": "以下内聚类型中，内聚程度最高的是（34）。",
      "options": ["逻辑内聚", "时间内聚", "功能内聚", "通信内聚"],
      "answer": 2, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（人人文库）", "sourceUrl": "https://m.renrendoc.com/paper/534560599.html",
      "answerSource": "同页答案与解析（单源·待核对）", "answerSourceUrl": "https://m.renrendoc.com/paper/534560599.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "2026-12-10 联网补入；题面、四选项与答案取自人人文库《2025年下半年（软件设计师）基础知识真题+答案》第 34 题，单源·待核对，不提升 verified。"
    },
    {
      "id": "ZR-2025-11-035", "paper": "2025-11", "no": 35,
      "difficulty": 1,
      "module": "software-engineering", "topic": "耦合类型",
      "stem": "以下耦合类型中，耦合程度最低的是（35）。",
      "options": ["数据耦合", "控制耦合", "公共耦合", "内容耦合"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（人人文库）", "sourceUrl": "https://m.renrendoc.com/paper/534560599.html",
      "answerSource": "同页答案与解析（单源·待核对）", "answerSourceUrl": "https://m.renrendoc.com/paper/534560599.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "2026-12-10 联网补入；同源题面与答案，单源·待核对。"
    },
    {
      "id": "ZR-2025-11-036", "paper": "2025-11", "no": 36,
      "difficulty": 1,
      "module": "software-engineering", "topic": "黑盒测试",
      "stem": "以下测试方法中，属于黑盒测试的是（36）。",
      "options": ["语句覆盖", "判定覆盖", "边界值分析", "路径覆盖"],
      "answer": 2, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（人人文库）", "sourceUrl": "https://m.renrendoc.com/paper/534560599.html",
      "answerSource": "同页答案与解析（单源·待核对）", "answerSourceUrl": "https://m.renrendoc.com/paper/534560599.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "2026-12-10 联网补入；同源题面与答案，单源·待核对。"
    },
    {
      "id": "ZR-2025-11-037", "paper": "2025-11", "no": 37,
      "difficulty": 2,
      "module": "software-engineering", "topic": "确认测试",
      "stem": "检查软件产品是否符合需求定义的测试阶段是（37）。",
      "options": ["单元测试", "集成测试", "确认测试", "系统测试"],
      "answer": 2, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（人人文库）", "sourceUrl": "https://m.renrendoc.com/paper/534560599.html",
      "answerSource": "同页答案与解析（单源·待核对）", "answerSourceUrl": "https://m.renrendoc.com/paper/534560599.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "2026-12-10 联网补入；同源题面与答案，单源·待核对。"
    },
    {
      "id": "ZR-2025-11-038", "paper": "2025-11", "no": 38,
      "difficulty": 3,
      "module": "software-engineering", "topic": "关键路径",
      "stem": "某软件项目的活动图如下，顶点表示项目里程碑，边表示活动，边上的数字表示活动持续时间（天）：A→B(3)、A→C(2)、B→D(5)、C→D(3)、D→E(2)、D→F(3)、E→G(4)、F→G(5)。该项目的关键路径长度为（38）天。",
      "options": ["14", "15", "16", "17"],
      "answer": 2, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（人人文库）", "sourceUrl": "https://m.renrendoc.com/paper/534560599.html",
      "answerSource": "同页答案与解析（单源·待核对）", "answerSourceUrl": "https://m.renrendoc.com/paper/534560599.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "2026-12-10 联网补入；题面含活动图文字化边表，答案同源；单源·待核对。"
    },
    {
      "id": "ZR-2025-11-039", "paper": "2025-11", "no": 39,
      "difficulty": 3,
      "module": "software-engineering", "topic": "松弛时间",
      "stem": "使用第 38 题的活动图，活动 E 的松弛时间为（39）天。",
      "options": ["0", "1", "2", "3"],
      "answer": 2, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（人人文库）", "sourceUrl": "https://m.renrendoc.com/paper/534560599.html",
      "answerSource": "同页答案与解析（单源·待核对）", "answerSourceUrl": "https://m.renrendoc.com/paper/534560599.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "2026-12-10 联网补入；题面与第 38 题共用活动图，答案同源；单源·待核对。"
    }
  ]);
})(window.RK);
