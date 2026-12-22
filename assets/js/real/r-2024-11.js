/* ==========================================================================
 * r-2024-11.js —— 2024 年下半年 上午卷真题（公开来源可核对子集）
 * 来源：希赛网 2024 下基础知识真题汇总/真题及答案（网友回忆版，2024-11）。
 * 仅收录题面完整、答案明确的题目；缺图 / OCR 残缺 / 题号冲突者不录。
 * 真题原文权利归原命题/出版/整理方，本库仅本地个人备考使用。
 * ========================================================================== */
(function (RK) {
  RK.real.registerPaper({
    "key": "2024-11",
    "year": 2024,
    "half": "下半年",
    "label": "2024 年下半年",
    "exam": "软件设计师（中级）· 上午卷（综合知识）",
    "paperType": "morning",
    "total": 75,
    "included": 54,
    "absent": "可作答 54 题；另第 34、55 题因原图未公开、无法唯一作答暂隐藏（figurePending，见 docs/平台开发/当前任务计划.md 待补图台账），补图后恢复。原缺口：第 57~75 题（共 19 题）：公开来源仅有考点清单、缺图题面、错卷或按知识点重排且无题号，维持缺口。rkpass 916 为旧题拼装（71~75 为 2014 年 11 月原题），原由其补入的第 60~62、64、66~75 题已移除；恢复缺口待可核对原卷。2026-12-08 复核 916 逐题页：第 57/58/59/65 题对应页为旧题或空号不符、第 63 题页缺失；新查来源亦未补齐，仍维持 57~75 缺口。",
    "excluded": "第 1 题按单源即补口径以文字题面补入（依赖目录结构图，未新增配图资源，题型记为 choice）；第 18 题按单源即补口径采信 51CTO 回忆版答案「冗余」，希赛网「约束」矛盾写入题级 note。与现有题重复的来源题号不重复入库。rkpass 916 为旧题拼装（71~75 为 2014 年 11 月原题），已移除 60~75 共 14 题；恢复缺口待可核对原卷。本轮新查的 B站动态、CSDN 143660654/143673144/143712354、srcrs GitHub、rkpass PDF、攻克要塞公众号与人人文库/原创力文档多为考点清单、无答案、无四选项或串卷，未入库。",
    "source": "https://www.educity.cn/zq/5444515.html",
    "sourceLabel": "希赛网（2024 下真题汇总/真题及答案）",
    "answerSource": "希赛网回忆版答案",
    "answerSourceUrl": "https://www.educity.cn/zyys/5353330.html",
    "explanationSource": "自编解析",
    "verified": "recalled",
    "verifyNote": "单源·待核对（回忆版；部分题目由 CSDN 回忆版交叉核对文字与答案）",
    "pending": false,
    "sourceNote": "题面与答案主要来自希赛网回忆版，部分选项文字由 CSDN 回忆版校正；单源·待核对。题号沿用本套卷既有编号，不同来源题号错位且题面重复者不重复入库。2026-12-08 专项攻坚：找到软考在线 2024 下 paper_id=916（https://www.rkpass.cn/kemu06.html），深挖 tihao 与 /i/tk_jiexi.jsp 解析接口，曾按空号补入第 60~62、64、66~75 题，含 71~75 同文英语五空；后续复核确认 rkpass 916 为旧题拼装（71~75「Teams are required for most engineering projects」为 2014 年 11 月真题，软考吧 2014-11 第 432~436 题；其余同批可信度低），已移除 60~75 共 14 题，恢复缺口待可核对原卷。2026-12-07 按单源即补口径补入两题：第 1 题题面、四选项与答案取希赛网 `https://www.educity.cn/npdp/5444515.html`（答案 B：相对路径 flash\\、绝对路径 \\Swtools\\flash\\），依赖的目录结构图未入库，矛盾点为 B 站同题编号为第 9 题且未给答案；第 18 题题面、四选项与答案取 51CTO `https://rk.51cto.com/article/685536.html`（答案 A：冗余），希赛网回忆版标「约束」，矛盾写入题级 note。两题 verified 均保持 recalled/single-source，不提升为 crosschecked。2026-12-07 按单源即补口径再补入 26 题：第 31—56 题的题面与四选项取 CSDN「2024下半年软件设计师真题（考生回忆版）」`https://blog.csdn.net/scx_yatoy/article/details/144409718`（该页按知识点重排、以红色标注参考答案，本库按题面内容对齐题号并另取答案；考生自述一次通过，标注缺图/答案存疑者已在题级 note 写明）；答案另据希赛回忆版、icode.best 回忆稿、CSDN 143660654/143757071、srcrs.github.io 与 51CTO 回忆稿逐题核对，矛盾点写入题级 note，verified 保持 recalled/single-source，不提升 crosschecked。第 57 题起：B站 1029647967508758529 仅前 9 题；CSDN 143660654 只有 1~25 考点回忆且无续篇，143673144 只列 1~58 考点无四选项，143712354 有 1~52 题干但无答案；icode.best 303406392392077/567551394143636 与 srcrs.github.io 只给考点+答案、多无四选项；希赛网仅 (1)(2)(3) 三页覆盖 1~30；人人文库 462172986/465746254 与原创力文档为通用模拟题或错卷；攻克要塞公众号与 rkpass PDF 亦无完整可核对题面，维持缺口。2026-12-08 复核 paper_id=916：tihao 57（Windows 查看 DHCP）、58（软件系统文档，空号 34）、59（软件维护）、65（对象状态，空号 38）均非本卷第 57/58/59/65 题，tihao 63 页面 404；tihao 36 的二叉树高度题经 51CTO https://rk.51cto.com/article/671024.html 标注为 2016 年 5 月第 59 题（该源答案 D，rkpass 解析给 A），可证 916 系旧题拼装卷、题干空号为原卷题号而非本卷题号，故第 57/58/59/63/65 题维持缺口，不按 tihao 硬补；既有第 60—62、64、66—75 题按空号对齐存在同类风险；2026-12-08 已复核确认为旧题（71~75 为 2014 年 11 月真题）并全部移除。另查希赛 5353327—5353332（仅 1~30）、CSDN 144409718/143673144（按知识点重排，57~59 为中断/状态机等，非本卷题号）、人人文库 440055861/465746254/462172986（通用模拟卷或另一批次）、srcrs.github.io 与 B 站 1029647967508758529 均无本卷第 57/58/59/63/65 题的题面+四选项+答案，维持缺口。2026-12-08 单源新源专项：WebFetch 核查 https://www.youlu.com/rkzj/article/CA20241110000000000046 （仅第 1~4 题，均属现有题）、公众号攻克要塞 2247491582（正文仅广告与图书推荐，无题面四选项答案）、GitHub xiaomabenten/chenyu0532 的 API tree（README 宣称 2024 下，实际仓库仅到 2024 上，无 2024 下真题文件）、51CTO 新文 620108/620103/531188/538787/606643/638263（按题干关键词分别命中 2009 下软设、2004 上软设、2010 下信息系统监理师、2014 下软件评测师、本卷已有第 21 题、2026 下，年份错标或重复，整页不采信）、https://www.cnitpm.com/examst/13660772/ （2025 下专题仅 1~10，2024 下无完整页）、https://m.book118.com/html/2024/0812/5324102034011310.shtm 与 https://renrendoc.com/paper/315253535.html （错卷/旧题）、百度文库 a727265901d276a20029bd64783e0912a2167cbd（题面与已知答案表第 1~3 题不符）、CSDN devpress 154608513、https://icode.best/i/567551394143636 与 https://www.dn580.com/hlw/1754613907a3812684.html （仅考点回忆或无四选项），https://www.daanwo.com/info/link/15195.html 被安全检测拦截且搜索摘要显示仅 30 题；未找到第 57~75 题的题面+四选项+答案+年份正确来源，维持缺口。2026-12-09 全新渠道攻坚：考试宝 www.kaoshibao.com（首页/分类页可见，搜索页 https://www.kaoshibao.com/search/?keyword=软件设计师 报「出错了」，站内无软件设计师真题入口）、试题通 www.shitatong.com（WebFetch 本地回退禁用）、刷题网/考网题库 tk.mxqe.com 与 kaowang.cn（仅 2011—2023 年卷，无 2024 下）、优路教育 https://www.youlu.com/rkzj/article/CA20241110000000000046 （仅 4 题且均已在库）、叁贰捌电脑帮 https://www.dn580.com/hlw/1754613907a3812684.html （仅考点回忆、选项残缺）、博客园 https://www.cnblogs.com/Candies/p/18217790 （2024 上部分题）、四季读书网 https://sjds.net/766311.html （仅两题解析）、人人文库 440055861 与 315253535（后者上传时间 2024-03-04 早于 2024 下考试，第 57 题为线性表、第 67 题为 IPv6 隧道，系旧卷错标年份）、希赛公众号 2247612907 真题合集内的 CND 英文完形段属「网络工程师基础知识」PDF 摘要且无答案，均不采；Jina Reader r.jina.ai 各 URL 被 WebFetch 本地回退禁用；简繁/英文关键词与新公众号「程序员储物箱」等亦无第 57~75 题单源，维持缺口。"
  });
  RK.real.register([
    {
      "id": "ZR-2024-11-001", "paper": "2024-11", "no": 1,
      "module": "os", "topic": "文件路径·相对路径与绝对路径",
      "stem": "若某文件系统的目录结构如下图所示（原卷图未入库，下图按答案口径重绘），假设用户要访问文件 fault.swf，且当前工作目录为 Swtools，则该文件的相对路径和绝对路径分别为____。",
      "figures": [{"src": "assets/img/real/2024-11/q1-directory.webp", "alt": "目录结构：根目录\\ → Swtools → flash → fault.swf，当前工作目录 Swtools", "caption": "目录结构示意图（按答案口径重绘，非原卷图）"}],
      "options": ["\\Swtools\\flash\\ 和 flash\\", "flash\\ 和 \\Swtools\\flash\\", "Swtools\\flash 和 \\flash\\", "\\flash 和 \\Swtools\\flash\\"],
      "answer": 1, "explanation": "回忆版未提供解析，四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网（2024 下基础知识真题汇总）", "sourceUrl": "https://www.educity.cn/npdp/5444515.html",
      "answerSource": "希赛网回忆版答案（单源·待核对）", "answerSourceUrl": "https://www.educity.cn/npdp/5444515.html",
      "explanationSource": "https://www.educity.cn/npdp/5444515.html", "verified": "recalled",
      "note": "单源·待核对；另 1 源（B 站 1029647967508758529）同题面但编号为第 9 题且未给答案，矛盾点：题号体系错位、来源未给答案且本套卷未入库原目录结构图；本源取 B（相对路径 flash\\，绝对路径 \\Swtools\\flash\\），不提升 verified。"
    },
    {
      "id": "ZR-2024-11-002", "paper": "2024-11", "no": 2,
      "module": "software-engineering", "topic": "详细设计",
      "stem": "详细设计结束后，重点审查的内容不包括____。",
      "options": ["数据流图", "算法", "数据结构", "软件界面"],
      "answer": 0, "explanation": "回忆版未提供解析。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2024-11-003", "paper": "2024-11", "no": 3,
      "module": "ds-algorithm", "topic": "图的矩阵表示",
      "stem": "一个有向图具有拓扑排序序列，则该图的邻接矩阵必定为____矩阵。",
      "options": ["三角", "一般", "对称", "稀疏"],
      "answer": 0, "explanation": "回忆版未提供解析。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2024-11-004", "paper": "2024-11", "no": 4,
      "module": "software-engineering", "topic": "软件可维护性",
      "stem": "以下软件工程行为中，____不能提高软件的可维护性。",
      "options": ["重视程序的结构设计，使程序具有较好的层次结构", "尽可能在软件开发过程中保证各阶段文档的正确性", "尽可能利用硬件的特点", "在进行概要设计时，应加强模块间的联系"],
      "answer": 3, "explanation": "回忆版未提供解析。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2024-11-005", "paper": "2024-11", "no": 5,
      "module": "network", "topic": "端口号",
      "stem": "访问 Web 服务器默认使用的端口号是____。",
      "options": ["53", "110", "80", "23"],
      "answer": 2, "explanation": "回忆版未提供解析。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2024-11-006", "paper": "2024-11", "no": 6,
      "module": "software-engineering", "topic": "数据流图",
      "stem": "在数据流图中，____不属于待开发系统的内容。",
      "options": ["外部主体", "数据加工", "数据存储", "数据流"],
      "answer": 0, "explanation": "回忆版未提供解析。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2024-11-008", "paper": "2024-11", "no": 8,
      "module": "ds-algorithm", "topic": "线性表",
      "stem": "以下关于单链表存储结构特征的叙述中，错误的是____。",
      "options": ["可随机访问表中的任一元素结点", "在表中任意位置插入和删除都不用移动其他元素结点", "表中结点所占用存储空间的地址不必是连续的", "所需空间与结点个数成正比"],
      "answer": 0, "explanation": "回忆版未提供解析。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2024-11-021", "paper": "2024-11", "no": 21,
      "module": "security", "topic": "访问控制",
      "stem": "访问控制的策略主要分为三类，正确的是____。",
      "options": ["基于时间的访问控制、自主访问控制和强制访问控制", "自主访问控制、强制访问控制和基于角色的访问控制", "基于角色的访问控制、基于时间的访问控制和自主访问控制", "强制访问控制、基于角色的访问控制和基于时间的访问控制"],
      "answer": 1, "explanation": "回忆版未提供解析。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2024-11-022", "paper": "2024-11", "no": 22,
      "module": "software-engineering", "topic": "软件风险",
      "stem": "“开发了一个没有人真正需要的软件系统”属于____风险。",
      "options": ["商业", "管理", "技术", "项目"],
      "answer": 0, "explanation": "回忆版未提供解析。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2024-11-024", "paper": "2024-11", "no": 24,
      "module": "database", "topic": "参照完整性",
      "stem": "关系型数据库的参考完整性约束可以通过____来实现。",
      "options": ["主码", "候选码", "超码", "外码"],
      "answer": 3, "explanation": "回忆版未提供解析。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2024-11-025", "paper": "2024-11", "no": 25,
      "module": "ds-algorithm", "topic": "折半查找",
      "stem": "设某线性表的元素存储在有序顺序表 A[1..20] 中，表中元素互异，用折半查找（向下取整）在 A[] 中查找 key，若 key 等于 A[13]，则查找过程中参与比较的元素依次为 A[10]、____。",
      "options": ["A[15]、A[12]、A[13]", "A[16]、A[15]、A[13]", "A[15]、A[14]、A[13]", "A[16]、A[14]、A[13]"],
      "answer": 0, "explanation": "回忆版未提供解析。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2024-11-026", "paper": "2024-11", "no": 26,
      "module": "security", "topic": "信息安全属性",
      "stem": "____不属于信息安全的基本要素。",
      "options": ["可重用性", "保密性", "完整性", "可控性"],
      "answer": 0, "explanation": "回忆版未提供解析。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2024-11-027", "paper": "2024-11", "no": 27,
      "module": "software-engineering", "topic": "软件过程模型",
      "stem": "____适合于面向对象的开发方法，是一种以用户需求为动力，以对象作为驱动的模型。",
      "options": ["统一过程模型", "瀑布模型", "喷泉模型", "螺旋模型"],
      "answer": 2, "explanation": "回忆版未提供解析。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2024-11-028", "paper": "2024-11", "no": 28,
      "module": "database", "topic": "SQL 授权",
      "stem": "____操作可以对 SQL 访问控制进行授权。",
      "options": ["DELETE", "GRANT", "REVOKE", "DROP"],
      "answer": 1, "explanation": "回忆版未提供解析。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2024-11-029", "paper": "2024-11", "no": 29,
      "module": "ds-algorithm", "topic": "排序",
      "stem": "要在 O(nlgn) 时间内，对数据进行稳定排序，则应选择____排序算法。",
      "options": ["快速", "归并", "堆", "直接插入"],
      "answer": 1, "explanation": "回忆版未提供解析。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2024-11-030", "paper": "2024-11", "no": 30,
      "module": "database", "topic": "SQL 分组",
      "stem": "对数据库查询结果进行分组，可以使用____子句实现。",
      "options": ["GROUP BY", "HAVING", "WHERE", "ORDER BY"],
      "answer": 0, "explanation": "回忆版未提供解析。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2024-11-007", "paper": "2024-11", "no": 7,
      "module": "programming-language", "topic": "Python 字典",
      "stem": "字典是 Python 语言中的一个复合数据类型，现定义字典 dict1 如下，则不正确的语句为____。dict1={'name':'David','age':10,'class':'first'}",
      "options": ["print(dict1['name'])", "del dict1", "del dict1[1]", "dict1['age']=15"],
      "answer": 2, "explanation": "回忆版未提供解析。", "group": 1, "blank": 0,
      "source": "希赛网（回忆版）/ CSDN（回忆版校正）", "sourceUrl": "https://www.educity.cn/kbyy/5353329.html",
      "answerSource": "希赛网回忆版答案（CSDN 回忆版核对）", "answerSourceUrl": "https://blog.csdn.net/qq_33414403/article/details/161657059",
      "explanationSource": "自编解析", "verified": "recalled"
    },
    {
      "id": "ZR-2024-11-009", "paper": "2024-11", "no": 9,
      "module": "computer-system", "topic": "CISC 与 RISC",
      "stem": "与 RISC 计算机相比，不属于 CISC 计算机特征的是____。",
      "options": ["指令长度固定", "寻址方式多", "执行一条指令用的时钟周期多", "指令类型多"],
      "answer": 0, "explanation": "回忆版未提供解析。", "group": 1, "blank": 0,
      "source": "希赛网（回忆版）", "sourceUrl": "https://www.educity.cn/kbyy/5353329.html",
      "answerSource": "希赛网回忆版答案", "answerSourceUrl": "https://www.educity.cn/kbyy/5353329.html",
      "explanationSource": "自编解析", "verified": "recalled"
    },
    {
      "id": "ZR-2024-11-010", "paper": "2024-11", "no": 10,
      "module": "database", "topic": "函数依赖集等价",
      "stem": "两个函数依赖集 F 和 G 等价是指____。",
      "options": ["F→G", "F⁺=G⁺", "G→F", "F=G"],
      "answer": 1, "explanation": "回忆版未提供解析。", "group": 1, "blank": 0,
      "source": "希赛网（回忆版）", "sourceUrl": "https://www.educity.cn/kbyy/5353329.html",
      "answerSource": "希赛网回忆版答案", "answerSourceUrl": "https://www.educity.cn/kbyy/5353329.html",
      "explanationSource": "自编解析", "verified": "recalled"
    },
    {
      "id": "ZR-2024-11-011", "paper": "2024-11", "no": 11,
      "module": "network", "topic": "网络连通性测试",
      "stem": "可以使用____命令测试网络的连通性。",
      "options": ["telnet", "netstat", "ping", "nslookup"],
      "answer": 2, "explanation": "回忆版未提供解析。", "group": 1, "blank": 0,
      "source": "希赛网（回忆版）", "sourceUrl": "https://www.educity.cn/rk/5353327.html",
      "answerSource": "希赛网回忆版答案", "answerSourceUrl": "https://www.educity.cn/rk/5353327.html",
      "explanationSource": "自编解析", "verified": "recalled"
    },
    {
      "id": "ZR-2024-11-012", "paper": "2024-11", "no": 12,
      "module": "network", "topic": "TCP/IP 应用层协议",
      "stem": "下列协议属于 TCP/IP 模型中的应用层协议的是____。",
      "options": ["DNS", "HDLC", "ICMP", "IP"],
      "answer": 0, "explanation": "回忆版未提供解析。", "group": 1, "blank": 0,
      "source": "希赛网（回忆版）", "sourceUrl": "https://www.educity.cn/rk/5353327.html",
      "answerSource": "希赛网回忆版答案", "answerSourceUrl": "https://www.educity.cn/rk/5353327.html",
      "explanationSource": "自编解析", "verified": "recalled"
    },
    {
      "id": "ZR-2024-11-013", "paper": "2024-11", "no": 13,
      "module": "security", "topic": "宏病毒",
      "stem": "某个病毒表现为通过电子邮件向通讯簿的联系人发送邮件，并通过邮件自带的 Word 文档附件感染主机。该病毒属于____。",
      "options": ["木马病毒", "CIH 病毒", "蠕虫病毒", "宏病毒"],
      "answer": 3, "explanation": "回忆版未提供解析。", "group": 1, "blank": 0,
      "source": "希赛网（回忆版）", "sourceUrl": "https://www.educity.cn/rk/5353327.html",
      "answerSource": "希赛网回忆版答案（CSDN 回忆版核对）", "answerSourceUrl": "https://www.educity.cn/rk/5353327.html",
      "explanationSource": "自编解析", "verified": "recalled"
    },
    {
      "id": "ZR-2024-11-014", "paper": "2024-11", "no": 14,
      "module": "standard-law", "topic": "软件著作权",
      "stem": "甲公司发布了一款名为“智慧助手”的智能手机应用，其竞争对手乙公司紧随其后开发并发布了一款名为“智能帮手”的应用，其界面设计和功能与“智慧助手”基本一致。以下叙述中，正确的是____。",
      "options": ["乙公司侵犯了甲公司的商标权", "乙公司侵犯了甲公司的著作权", "乙公司没有侵犯甲公司的任何知识产权", "乙公司侵犯了甲公司的专利权"],
      "answer": 1, "explanation": "回忆版未提供解析。", "group": 1, "blank": 0,
      "source": "希赛网（回忆版）/ CSDN（回忆版校正）", "sourceUrl": "https://www.educity.cn/rk/5353327.html",
      "answerSource": "希赛网回忆版答案（CSDN 回忆版核对）", "answerSourceUrl": "https://www.educity.cn/rk/5353327.html",
      "explanationSource": "自编解析", "verified": "recalled"
    },
    {
      "id": "ZR-2024-11-015", "paper": "2024-11", "no": 15,
      "module": "network", "topic": "ARP",
      "stem": "在 TCP/IP 体系结构中，____协议实现 IP 地址到 MAC 地址的转换。",
      "options": ["ARP", "ICMP", "TCP", "RARP"],
      "answer": 0, "explanation": "回忆版未提供解析。", "group": 1, "blank": 0,
      "source": "希赛网（回忆版）", "sourceUrl": "https://www.educity.cn/rk/5353327.html",
      "answerSource": "希赛网回忆版答案", "answerSourceUrl": "https://www.educity.cn/rk/5353327.html",
      "explanationSource": "自编解析", "verified": "recalled"
    },
    {
      "id": "ZR-2024-11-016", "paper": "2024-11", "no": 16,
      "module": "os", "topic": "进程调度",
      "stem": "在操作系统中，进程调度的主要目的是____。",
      "options": ["合理分配 CPU 时间，提高 CPU 利用率", "提高计算机的运行速度", "减少进程的等待时间", "增加系统的吞吐量"],
      "answer": 0, "explanation": "回忆版未提供解析。", "group": 1, "blank": 0,
      "source": "希赛网（回忆版）", "sourceUrl": "https://www.educity.cn/rk/5353327.html",
      "answerSource": "希赛网回忆版答案", "answerSourceUrl": "https://www.educity.cn/rk/5353327.html",
      "explanationSource": "自编解析", "verified": "recalled"
    },
    {
      "id": "ZR-2024-11-017", "paper": "2024-11", "no": 17,
      "module": "ds-algorithm", "topic": "堆排序与 Top-K",
      "stem": "希望用最快的速度挑选出 1000 个无序元素中前 10 个最大的元素，则最好选择____排序算法。",
      "options": ["冒泡", "基数", "堆", "快速"],
      "answer": 2, "explanation": "回忆版未提供解析。", "group": 1, "blank": 0,
      "source": "希赛网（回忆版）", "sourceUrl": "https://www.educity.cn/rk/5353327.html",
      "answerSource": "希赛网回忆版答案", "answerSourceUrl": "https://www.educity.cn/rk/5353327.html",
      "explanationSource": "自编解析", "verified": "recalled"
    },
    {
      "id": "ZR-2024-11-018", "paper": "2024-11", "no": 18,
      "module": "database", "topic": "数据库恢复技术",
      "stem": "数据库恢复技术靠的是____。",
      "options": ["冗余", "存取控制", "加密", "约束"],
      "answer": 0, "explanation": "回忆版未提供解析，四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "51CTO 软考（2411 软设选择题·学员回忆版）", "sourceUrl": "https://rk.51cto.com/article/685536.html",
      "answerSource": "51CTO 学员回忆版答案（单源·待核对）", "answerSourceUrl": "https://rk.51cto.com/article/685536.html",
      "explanationSource": "https://rk.51cto.com/article/685536.html", "verified": "single-source",
      "note": "单源·待核对；另 1 源（希赛网回忆版）给「约束」，矛盾点：希赛回忆版列约束为答案，51CTO 与 CSDN 回忆版均列冗余；本源按备份、日志、镜像等冗余数据用于故障后恢复，完整性约束只做事前防错判定为冗余，不提升 verified。"
    },
    {
      "id": "ZR-2024-11-019", "paper": "2024-11", "no": 19,
      "module": "computer-system", "topic": "补码",
      "stem": "设码长为 8，已知 X 是整数且 [X]补=11111111，则 X 的真值为____。",
      "options": ["1", "-1", "127", "255"],
      "answer": 1, "explanation": "回忆版未提供解析。", "group": 1, "blank": 0,
      "source": "希赛网（回忆版）", "sourceUrl": "https://www.educity.cn/rk/5353327.html",
      "answerSource": "希赛网回忆版答案", "answerSourceUrl": "https://www.educity.cn/rk/5353327.html",
      "explanationSource": "自编解析", "verified": "recalled"
    },
    {
      "id": "ZR-2024-11-020", "paper": "2024-11", "no": 20,
      "module": "computer-system", "topic": "海明码校验位",
      "stem": "为实现海明码纠错，对于 16 位信息位，最少应附加的校验码为____位。",
      "options": ["5", "4", "6", "3"],
      "answer": 0, "explanation": "回忆版未提供解析。", "group": 1, "blank": 0,
      "source": "希赛网（回忆版）", "sourceUrl": "https://www.educity.cn/kbyy/5353329.html",
      "answerSource": "希赛网回忆版答案", "answerSourceUrl": "https://www.educity.cn/kbyy/5353329.html",
      "explanationSource": "自编解析", "verified": "recalled"
    },
    {
      "id": "ZR-2024-11-023", "paper": "2024-11", "no": 23,
      "module": "programming-language", "topic": "C/C++ 函数声明",
      "stem": "在 C/C++ 程序中，函数 fun 无返回值、无参数，对该函数的正确声明是____。",
      "options": ["fun(void);", "void fun(...);", "void fun(void,...)", "void fun(void);"],
      "answer": 3, "explanation": "回忆版未提供解析。", "group": 1, "blank": 0,
      "source": "希赛网（回忆版）/ CSDN（回忆版校正）", "sourceUrl": "https://www.educity.cn/rk/5353330.html",
      "answerSource": "希赛网回忆版答案（CSDN 回忆版核对）", "answerSourceUrl": "https://blog.csdn.net/qq_33414403/article/details/161657059",
      "explanationSource": "自编解析", "verified": "recalled"
    },
    {
      "id": "ZR-2024-11-031", "paper": "2024-11", "no": 31,
      "module": "programming-language", "topic": "Python 列表推导式",
      "stem": "Python 列表推导式 [a*a for a in range(5) if a%2] 的运行结果是____。",
      "options": ["[0,1,2,4,9]", "[0,4,16]", "[1,9]", "[1,9,25]"],
      "answer": 2, "explanation": "单源·待核对；四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN 考生回忆版（按知识点重排）", "sourceUrl": "https://blog.csdn.net/scx_yatoy/article/details/144409718",
      "answerSource": "CSDN 考生回忆版标红答案（icode.best 与 srcrs 回忆稿核对）", "answerSourceUrl": "https://icode.best/i/303406392392077",
      "explanationSource": "https://blog.csdn.net/scx_yatoy/article/details/144409718", "verified": "single-source",
      "note": "单源·待核对；来源 https://blog.csdn.net/scx_yatoy/article/details/144409718（红色标注参考答案，抓取时颜色丢失，取值为 [1,9]）；另据 https://icode.best/i/303406392392077 与 https://srcrs.github.io/posts/2024/11/10/ruankao-sd-by-2024 同为 [1,9]；该页按知识点重排，题号为本库按题面内容对齐，不提升 verified。"
    },
    {
      "id": "ZR-2024-11-032", "paper": "2024-11", "no": 32,
      "module": "programming-language", "topic": "Python 语法",
      "stem": "下列 Python 定义调用语句中，语法错误的是____。",
      "options": ["def fun(x,y)", "return x,y,x+y", "print(\"x+y\",x+y)", "a,b,c = fun(1,2)"],
      "answer": 0, "explanation": "单源·待核对；四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN 考生回忆版（按知识点重排）", "sourceUrl": "https://blog.csdn.net/scx_yatoy/article/details/144409718",
      "answerSource": "CSDN 考生回忆版标红答案（CSDN 143660654 核对）", "answerSourceUrl": "https://blog.csdn.net/qq_31066637/article/details/143660654",
      "explanationSource": "https://blog.csdn.net/scx_yatoy/article/details/144409718", "verified": "single-source",
      "note": "单源·待核对；来源 https://blog.csdn.net/scx_yatoy/article/details/144409718；答案据 https://blog.csdn.net/qq_31066637/article/details/143660654「def fun 后要有冒号」判定为缺少冒号的定义语句；该页按知识点重排，题号按题面内容对齐，不提升 verified。"
    },
    {
      "id": "ZR-2024-11-033", "paper": "2024-11", "no": 33,
      "module": "programming-language", "topic": "C/C++ 数组形参",
      "stem": "在 C/C++ 程序中，形参传入一个数组时，实际传入的是____。",
      "options": ["数组首元素地址", "数组的全部元素的值拷贝", "数组的全部元素的地址拷贝", "数组首元素值"],
      "answer": 0, "explanation": "单源·待核对；四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN 考生回忆版（按知识点重排）", "sourceUrl": "https://blog.csdn.net/scx_yatoy/article/details/144409718",
      "answerSource": "CSDN 考生回忆版标红答案（icode.best 回忆稿核对）", "answerSourceUrl": "https://icode.best/i/303406392392077",
      "explanationSource": "https://blog.csdn.net/scx_yatoy/article/details/144409718", "verified": "single-source",
      "note": "单源·待核对；来源 https://blog.csdn.net/scx_yatoy/article/details/144409718；另据 https://icode.best/i/303406392392077「c++数组实参传入 首地址」与 https://srcrs.github.io/posts/2024/11/10/ruankao-sd-by-2024 同为数组首元素地址；题号按题面内容对齐，不提升 verified。"
    },
    {
      "id": "ZR-2024-11-034", "paper": "2024-11", "no": 34,
      "module": "software-engineering", "topic": "项目进度·松弛时间",
      "figurePending": true,
      "stem": "某项目活动图给出各活动的持续时间，某任务的松弛时间为____。",
      "options": ["11", "9", "16", "7"],
      "answer": 3, "explanation": "单源·待核对；四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN 考生回忆版（按知识点重排）", "sourceUrl": "https://blog.csdn.net/scx_yatoy/article/details/144409718",
      "answerSource": "CSDN 考生回忆版标红答案（icode.best 回忆稿核对）", "answerSourceUrl": "https://icode.best/i/303406392392077",
      "explanationSource": "https://blog.csdn.net/scx_yatoy/article/details/144409718", "verified": "single-source",
      "note": "单源·待核对；来源 https://blog.csdn.net/scx_yatoy/article/details/144409718；残缺点：原题活动图缺失，该页以历年真题图代替；答案另据 https://icode.best/i/303406392392077「松弛时间 45-38=7」与 https://blog.csdn.net/Jason_Yansir/article/details/143757071 核对；题号按题面内容对齐，不提升 verified。"
    },
    {
      "id": "ZR-2024-11-035", "paper": "2024-11", "no": 35,
      "module": "oo-uml", "topic": "UML 活动图",
      "stem": "UML 图中最适合描述业务处理流程的是____图。",
      "options": ["活动", "用例", "对象", "类"],
      "answer": 0, "explanation": "单源·待核对；四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN 考生回忆版（按知识点重排）", "sourceUrl": "https://blog.csdn.net/scx_yatoy/article/details/144409718",
      "answerSource": "CSDN 考生回忆版标红答案（CSDN 估分帖核对）", "answerSourceUrl": "https://blog.csdn.net/Jason_Yansir/article/details/143757071",
      "explanationSource": "https://blog.csdn.net/scx_yatoy/article/details/144409718", "verified": "single-source",
      "note": "单源·待核对；来源 https://blog.csdn.net/scx_yatoy/article/details/144409718；另据 https://blog.csdn.net/Jason_Yansir/article/details/143757071「UML 活动图使用」与 https://icode.best/i/303406392392077 核对；题号按题面内容对齐，不提升 verified。"
    },
    {
      "id": "ZR-2024-11-036", "paper": "2024-11", "no": 36,
      "module": "oo-uml", "topic": "UML 序列图泳道",
      "stem": "UML 序列图中，外围分栏框标识的是____。",
      "options": ["活动", "泳道", "动作", "判定"],
      "answer": 1, "explanation": "单源·待核对；四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN 考生回忆版（按知识点重排）", "sourceUrl": "https://blog.csdn.net/scx_yatoy/article/details/144409718",
      "answerSource": "CSDN 考生回忆版标红答案（icode.best 回忆稿核对）", "answerSourceUrl": "https://icode.best/i/303406392392077",
      "explanationSource": "https://blog.csdn.net/scx_yatoy/article/details/144409718", "verified": "single-source",
      "note": "单源·待核对；来源 https://blog.csdn.net/scx_yatoy/article/details/144409718；残缺点：原题图示缺失，答案另据 https://icode.best/i/303406392392077「时序图外围的图形代表什么？泳道」核对；题号按题面内容对齐，不提升 verified。"
    },
    {
      "id": "ZR-2024-11-037", "paper": "2024-11", "no": 37,
      "module": "oo-uml", "topic": "UML 序列图概念",
      "stem": "关于序列图的描述，正确的是____。",
      "options": ["以时间顺序组织的对象之间的交互活动", "一组对象、接口、协作和它们之间的关系", "某一时刻一组对象以及它们之间的关系", "在系统内从一个活动到另一个活动的流程"],
      "answer": 0, "explanation": "单源·待核对；四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN 考生回忆版（按知识点重排）", "sourceUrl": "https://blog.csdn.net/scx_yatoy/article/details/144409718",
      "answerSource": "CSDN 考生回忆版标红答案（CSDN 估分帖核对）", "answerSourceUrl": "https://blog.csdn.net/Jason_Yansir/article/details/143757071",
      "explanationSource": "https://blog.csdn.net/scx_yatoy/article/details/144409718", "verified": "single-source",
      "note": "单源·待核对；来源 https://blog.csdn.net/scx_yatoy/article/details/144409718；另据 https://blog.csdn.net/Jason_Yansir/article/details/143757071「序列图根据时间序列展示对象如何进行协作」核对；题号按题面内容对齐，不提升 verified。"
    },
    {
      "id": "ZR-2024-11-038", "paper": "2024-11", "no": 38,
      "module": "ds-algorithm", "topic": "非连通图顶点数",
      "stem": "一个非连通无向图共有 28 条边，则该图至少有____个顶点。",
      "options": ["8", "9", "7", "10"],
      "answer": 1, "explanation": "单源·待核对；四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN 考生回忆版（按知识点重排）", "sourceUrl": "https://blog.csdn.net/scx_yatoy/article/details/144409718",
      "answerSource": "CSDN 考生回忆版标红答案（CSDN 143660654 核对）", "answerSourceUrl": "https://blog.csdn.net/qq_31066637/article/details/143660654",
      "explanationSource": "https://blog.csdn.net/scx_yatoy/article/details/144409718", "verified": "single-source",
      "note": "单源·待核对；来源 https://blog.csdn.net/scx_yatoy/article/details/144409718；矛盾点：https://icode.best/i/303406392392077 把同题答案记为 12，而 https://blog.csdn.net/qq_31066637/article/details/143660654 与 https://blog.csdn.net/Jason_Yansir/article/details/143757071 记为 9；本源取 9（28 条边恰为 8 个顶点的完全图，非连通至少 9 点），不提升 verified。"
    },
    {
      "id": "ZR-2024-11-039", "paper": "2024-11", "no": 39,
      "module": "oo-uml", "topic": "UML 泛化关系",
      "stem": "用例与用例之间、参与者与参与者之间都可以存在的关系是____。",
      "options": ["关联", "泛化", "包含", "扩展"],
      "answer": 1, "explanation": "单源·待核对；四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN 考生回忆版（按知识点重排）", "sourceUrl": "https://blog.csdn.net/scx_yatoy/article/details/144409718",
      "answerSource": "CSDN 考生回忆版标红答案（CSDN 估分帖核对）", "answerSourceUrl": "https://blog.csdn.net/Jason_Yansir/article/details/143757071",
      "explanationSource": "https://blog.csdn.net/scx_yatoy/article/details/144409718", "verified": "single-source",
      "note": "单源·待核对；来源 https://blog.csdn.net/scx_yatoy/article/details/144409718；另据 https://blog.csdn.net/Jason_Yansir/article/details/143757071 与 https://icode.best/i/303406392392077 均记为泛化；题号按题面内容对齐，不提升 verified。"
    },
    {
      "id": "ZR-2024-11-040", "paper": "2024-11", "no": 40,
      "module": "software-engineering", "topic": "白盒测试·路径覆盖",
      "stem": "对下图所示程序流程图进行路径覆盖测试，至少需要____个测试用例。（原卷图未入库，下图按公开解析口径重绘）",
      "figures": [{"src": "assets/img/real/2024-11/q40-41-flow.webp", "alt": "程序控制流图：11 个结点、13 条有向边，判定结点 3/5/7，结点 3 可直接到出口 11", "caption": "程序控制流图（按公开解析口径重绘，非原卷图）"}],
      "options": ["3", "4", "5", "6"],
      "answer": 1, "explanation": "单源·待核对；四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN 考生回忆版（按知识点重排）", "sourceUrl": "https://blog.csdn.net/scx_yatoy/article/details/144409718",
      "answerSource": "CSDN 考生回忆版标红答案（icode.best/srcrs 核对）", "answerSourceUrl": "https://icode.best/i/303406392392077",
      "explanationSource": "https://blog.csdn.net/scx_yatoy/article/details/144409718", "verified": "single-source",
      "note": "单源·待核对；来源 https://blog.csdn.net/scx_yatoy/article/details/144409718；原题流程图缺失，现按公开解析给出的 11 结点/13 边/4 条路径重绘示意图（非原卷图）；答案另据 https://icode.best/i/303406392392077「路径覆盖 4」与 https://srcrs.github.io/posts/2024/11/10/ruankao-sd-by-2024「4、4」核对；题号按题面内容对齐，不提升 verified。"
    },
    {
      "id": "ZR-2024-11-041", "paper": "2024-11", "no": 41,
      "module": "software-engineering", "topic": "McCabe 环路复杂度",
      "stem": "采用 McCabe 方法计算下图所示程序图的环路复杂度为____。（原卷图未入库，下图按公开解析口径重绘）",
      "figures": [{"src": "assets/img/real/2024-11/q40-41-flow.webp", "alt": "程序控制流图：11 个结点、13 条有向边，判定结点 3/5/7，结点 3 可直接到出口 11", "caption": "程序控制流图（按公开解析口径重绘，非原卷图）"}],
      "options": ["3", "4", "5", "6"],
      "answer": 1, "explanation": "单源·待核对；四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN 考生回忆版（按知识点重排）", "sourceUrl": "https://blog.csdn.net/scx_yatoy/article/details/144409718",
      "answerSource": "CSDN 考生回忆版标红答案（icode.best/srcrs 核对）", "answerSourceUrl": "https://icode.best/i/303406392392077",
      "explanationSource": "https://blog.csdn.net/scx_yatoy/article/details/144409718", "verified": "single-source",
      "note": "单源·待核对；来源 https://blog.csdn.net/scx_yatoy/article/details/144409718；原题流程图缺失，现按公开解析给出的 11 结点/13 边/4 条路径重绘示意图（非原卷图），据此 V(G)=13-11+2=4；答案另据 https://icode.best/i/303406392392077「环路复杂度 4」与 https://srcrs.github.io/posts/2024/11/10/ruankao-sd-by-2024 核对；题号按题面内容对齐，不提升 verified。"
    },
    {
      "id": "ZR-2024-11-042", "paper": "2024-11", "no": 42,
      "module": "ds-algorithm", "topic": "表达式求值栈容量",
      "stem": "算术表达式 (4+(8-2*3))/3 用栈求值时，操作数栈的最小容量为____。",
      "options": ["6", "5", "4", "3"],
      "answer": 2, "explanation": "单源·待核对；四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN 考生回忆版（按知识点重排）", "sourceUrl": "https://blog.csdn.net/scx_yatoy/article/details/144409718",
      "answerSource": "CSDN 考生回忆版标红答案（CSDN 143660654 核对）", "answerSourceUrl": "https://blog.csdn.net/qq_31066637/article/details/143660654",
      "explanationSource": "https://blog.csdn.net/scx_yatoy/article/details/144409718", "verified": "single-source",
      "note": "单源·待核对；来源 https://blog.csdn.net/scx_yatoy/article/details/144409718；答案另据 https://blog.csdn.net/qq_31066637/article/details/143660654「栈元素 4 个」核对；不同来源表达式的具体数字略有出入，按本源题面计算；题号按题面内容对齐，不提升 verified。"
    },
    {
      "id": "ZR-2024-11-043", "paper": "2024-11", "no": 43,
      "module": "oo-uml", "topic": "访问者模式识别",
      "stem": "某类图中含有 accept 方法，该设计属于____设计模式。",
      "options": ["中介者", "观察者", "访问者", "命令"],
      "answer": 2, "explanation": "单源·待核对；四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN 考生回忆版（按知识点重排）", "sourceUrl": "https://blog.csdn.net/scx_yatoy/article/details/144409718",
      "answerSource": "CSDN 考生回忆版标红答案（icode.best 回忆稿核对）", "answerSourceUrl": "https://icode.best/i/303406392392077",
      "explanationSource": "https://blog.csdn.net/scx_yatoy/article/details/144409718", "verified": "single-source",
      "note": "单源·待核对；来源 https://blog.csdn.net/scx_yatoy/article/details/144409718；残缺点：原题类图缺失；答案另据 https://icode.best/i/303406392392077「有关键字 accept 是访问者模式」核对；题号按题面内容对齐，不提升 verified。"
    },
    {
      "id": "ZR-2024-11-044", "paper": "2024-11", "no": 44,
      "module": "oo-uml", "topic": "访问者模式意图",
      "stem": "访问者模式适用于____。",
      "options": ["许多相关的类仅仅是行为有异", "一个对象结构包含很多类对象，它们有不同的接口，而用户想对这些对象实施一些依赖于其具体类的操作", "一组对象以定义良好但复杂的方式进行通信，产生的相互依赖关系结构混乱且难以理解", "在不同的时刻指定、排列和执行请求"],
      "answer": 1, "explanation": "单源·待核对；四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN 考生回忆版（按知识点重排）", "sourceUrl": "https://blog.csdn.net/scx_yatoy/article/details/144409718",
      "answerSource": "CSDN 考生回忆版标红答案（访问者模式标准意图核对）", "answerSourceUrl": "https://icode.best/i/303406392392077",
      "explanationSource": "https://blog.csdn.net/scx_yatoy/article/details/144409718", "verified": "single-source",
      "note": "单源·待核对；来源 https://blog.csdn.net/scx_yatoy/article/details/144409718；该页以红色标注参考答案，按访问者模式标准意图（对对象结构中各元素施加依赖其具体类型的操作）核对；题号按题面内容对齐，不提升 verified。"
    },
    {
      "id": "ZR-2024-11-045", "paper": "2024-11", "no": 45,
      "module": "oo-uml", "topic": "访问者模式类型",
      "stem": "上述设计模式属于____模式。",
      "options": ["类结构型", "对象结构型", "类行为型", "对象行为型"],
      "answer": 3, "explanation": "单源·待核对；四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN 考生回忆版（按知识点重排）", "sourceUrl": "https://blog.csdn.net/scx_yatoy/article/details/144409718",
      "answerSource": "CSDN 考生回忆版标红答案（icode.best 回忆稿核对）", "answerSourceUrl": "https://icode.best/i/303406392392077",
      "explanationSource": "https://blog.csdn.net/scx_yatoy/article/details/144409718", "verified": "single-source",
      "note": "单源·待核对；来源 https://blog.csdn.net/scx_yatoy/article/details/144409718；另据 https://icode.best/i/303406392392077「对象行为型模式」与 https://blog.csdn.net/Jason_Yansir/article/details/143757071「行为型对象」核对；题号按题面内容对齐，不提升 verified。"
    },
    {
      "id": "ZR-2024-11-046", "paper": "2024-11", "no": 46,
      "module": "database", "topic": "函数依赖推理",
      "stem": "下列关于函数依赖推理的规则中，错误的是____。",
      "options": ["A→B，A→C，则 A→AB，A→AC", "A→BC，则 B→C", "A→B，WB→C，则 AW→C", "A→B，则 AC→BC"],
      "answer": 1, "explanation": "单源·待核对；四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN 考生回忆版（按知识点重排）", "sourceUrl": "https://blog.csdn.net/scx_yatoy/article/details/144409718",
      "answerSource": "CSDN 考生回忆版标红答案（icode.best 回忆稿核对）", "answerSourceUrl": "https://icode.best/i/303406392392077",
      "explanationSource": "https://blog.csdn.net/scx_yatoy/article/details/144409718", "verified": "single-source",
      "note": "单源·待核对；来源 https://blog.csdn.net/scx_yatoy/article/details/144409718；答案另据 https://icode.best/i/303406392392077「A→BC 推 B→C 不符合合并/分解律」核对；题号按题面内容对齐，不提升 verified。"
    },
    {
      "id": "ZR-2024-11-047", "paper": "2024-11", "no": 47,
      "module": "security", "topic": "被动攻击",
      "stem": "网络通信四种基本攻击形式中，属于被动攻击的是____。",
      "options": ["截获", "中断", "篡改", "伪造"],
      "answer": 0, "explanation": "单源·待核对；四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN 考生回忆版（按知识点重排）", "sourceUrl": "https://blog.csdn.net/scx_yatoy/article/details/144409718",
      "answerSource": "CSDN 考生回忆版标红答案（希赛回忆版核对）", "answerSourceUrl": "https://www.educity.cn/rk/5353329.html",
      "explanationSource": "https://blog.csdn.net/scx_yatoy/article/details/144409718", "verified": "single-source",
      "note": "单源·待核对；来源 https://blog.csdn.net/scx_yatoy/article/details/144409718；另据 https://www.educity.cn/rk/5353329.html 与 https://icode.best/i/303406392392077 均为截获；题号按题面内容对齐，不提升 verified。"
    },
    {
      "id": "ZR-2024-11-048", "paper": "2024-11", "no": 48,
      "module": "ds-algorithm", "topic": "哈夫曼树",
      "stem": "根据权值序列 [0.08,0.25,0.25,0.3,0.12] 构造哈夫曼树，正确的是____。",
      "options": ["结点 0.08 和结点 0.12 在同一层", "根结点到结点 0.08 和结点 0.12 的路径最短", "根结点到结点 0.3 的路径最长", "根结点到所有叶子结点的路径长度相同"],
      "answer": 0, "explanation": "单源·待核对；四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN 考生回忆版（按知识点重排）", "sourceUrl": "https://blog.csdn.net/scx_yatoy/article/details/144409718",
      "answerSource": "CSDN 考生回忆版标红答案（icode.best/CSDN 143660654 核对）", "answerSourceUrl": "https://icode.best/i/303406392392077",
      "explanationSource": "https://blog.csdn.net/scx_yatoy/article/details/144409718", "verified": "single-source",
      "note": "单源·待核对；来源 https://blog.csdn.net/scx_yatoy/article/details/144409718；另据 https://icode.best/i/303406392392077 与 https://blog.csdn.net/qq_31066637/article/details/143660654「0.08 与 0.12 在同一层」核对；不同来源权值写法略有出入（0.8 或 0.3），按本源题面；题号按题面内容对齐，不提升 verified。"
    },
    {
      "id": "ZR-2024-11-049", "paper": "2024-11", "no": 49,
      "module": "ds-algorithm", "topic": "平衡二叉树",
      "stem": "构造一棵高度为 5 的平衡二叉树，至少需要____个结点。",
      "options": ["11", "12", "15", "16"],
      "answer": 1, "explanation": "单源·待核对；四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN 考生回忆版（按知识点重排）", "sourceUrl": "https://blog.csdn.net/scx_yatoy/article/details/144409718",
      "answerSource": "CSDN 考生回忆版标红答案（icode.best/CSDN 估分帖核对）", "answerSourceUrl": "https://icode.best/i/303406392392077",
      "explanationSource": "https://blog.csdn.net/scx_yatoy/article/details/144409718", "verified": "single-source",
      "note": "单源·待核对；来源 https://blog.csdn.net/scx_yatoy/article/details/144409718；另据 https://icode.best/i/303406392392077「平衡二叉树最少 12」与 https://blog.csdn.net/Jason_Yansir/article/details/143757071 核对；题号按题面内容对齐，不提升 verified。"
    },
    {
      "id": "ZR-2024-11-050", "paper": "2024-11", "no": 50,
      "module": "computer-system", "topic": "指令周期",
      "stem": "一个指令周期是指____。",
      "options": ["执行一条指令的时间", "一个时钟周期", "一条指令的访存时间", "取指令以及执行指令的时间"],
      "answer": 3, "explanation": "单源·待核对；四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN 考生回忆版（按知识点重排）", "sourceUrl": "https://blog.csdn.net/scx_yatoy/article/details/144409718",
      "answerSource": "CSDN 考生回忆版标红答案（icode.best/CSDN 估分帖核对）", "answerSourceUrl": "https://icode.best/i/303406392392077",
      "explanationSource": "https://blog.csdn.net/scx_yatoy/article/details/144409718", "verified": "single-source",
      "note": "单源·待核对；来源 https://blog.csdn.net/scx_yatoy/article/details/144409718；另据 https://icode.best/i/303406392392077「指令周期指取指+执行」与 https://blog.csdn.net/Jason_Yansir/article/details/143757071 核对；题号按题面内容对齐，不提升 verified。"
    },
    {
      "id": "ZR-2024-11-051", "paper": "2024-11", "no": 51,
      "module": "computer-system", "topic": "中断特征",
      "stem": "下列叙述中，不属于中断特征的是____。",
      "options": ["保存现场的目的是中断处理结束后可以返回执行原程序", "CPU 与外设并行工作", "CPU 主动查询外设", "使用堆栈保护断点和现场"],
      "answer": 2, "explanation": "单源·待核对；四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN 考生回忆版（按知识点重排）", "sourceUrl": "https://blog.csdn.net/scx_yatoy/article/details/144409718",
      "answerSource": "CSDN 考生回忆版标红答案（icode.best 回忆稿核对）", "answerSourceUrl": "https://icode.best/i/303406392392077",
      "explanationSource": "https://blog.csdn.net/scx_yatoy/article/details/144409718", "verified": "single-source",
      "note": "单源·待核对；来源 https://blog.csdn.net/scx_yatoy/article/details/144409718；答案另据 https://icode.best/i/303406392392077「中断不包括哪个？cpu 主动查询」核对；题号按题面内容对齐，不提升 verified。"
    },
    {
      "id": "ZR-2024-11-052", "paper": "2024-11", "no": 52,
      "module": "oo-uml", "topic": "对象状态",
      "stem": "对象的基本信息和属性值表示对象的____。",
      "options": ["行为", "状态", "消息", "标识"],
      "answer": 1, "explanation": "单源·待核对；四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN 考生回忆版（按知识点重排）", "sourceUrl": "https://blog.csdn.net/scx_yatoy/article/details/144409718",
      "answerSource": "CSDN 考生回忆版标红答案（icode.best 回忆稿核对）", "answerSourceUrl": "https://icode.best/i/303406392392077",
      "explanationSource": "https://blog.csdn.net/scx_yatoy/article/details/144409718", "verified": "single-source",
      "note": "单源·待核对；来源 https://blog.csdn.net/scx_yatoy/article/details/144409718；矛盾点：https://icode.best/i/303406392392077 同题选项顺序不同（其状态为第一项），本源取「状态」；题号按题面内容对齐，不提升 verified。"
    },
    {
      "id": "ZR-2024-11-053", "paper": "2024-11", "no": 53,
      "module": "oo-uml", "topic": "面向对象测试层次",
      "stem": "测试一组协同工作的类之间的相互作用属于____层。",
      "options": ["模板", "系统", "类", "算法"],
      "answer": 0, "explanation": "单源·待核对；四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN 考生回忆版（按知识点重排）", "sourceUrl": "https://blog.csdn.net/scx_yatoy/article/details/144409718",
      "answerSource": "CSDN 考生回忆版标红答案（icode.best/CSDN 估分帖核对）", "answerSourceUrl": "https://icode.best/i/303406392392077",
      "explanationSource": "https://blog.csdn.net/scx_yatoy/article/details/144409718", "verified": "single-source",
      "note": "单源·待核对；来源 https://blog.csdn.net/scx_yatoy/article/details/144409718；另据 https://icode.best/i/303406392392077「测试一组协同工作的类 模板层」与 https://blog.csdn.net/Jason_Yansir/article/details/143757071 核对；题号按题面内容对齐，不提升 verified。"
    },
    {
      "id": "ZR-2024-11-054", "paper": "2024-11", "no": 54,
      "module": "software-engineering", "topic": "开放封闭原则",
      "stem": "开放封闭原则是指____。",
      "options": ["对扩展关闭，对修改开放", "对扩展开放，对修改开放", "对扩展开放，对修改关闭", "对扩展关闭，对修改关闭"],
      "answer": 2, "explanation": "单源·待核对；四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN 考生回忆版（按知识点重排）", "sourceUrl": "https://blog.csdn.net/scx_yatoy/article/details/144409718",
      "answerSource": "CSDN 考生回忆版标红答案（icode.best/CSDN 估分帖核对）", "answerSourceUrl": "https://icode.best/i/303406392392077",
      "explanationSource": "https://blog.csdn.net/scx_yatoy/article/details/144409718", "verified": "single-source",
      "note": "单源·待核对；来源 https://blog.csdn.net/scx_yatoy/article/details/144409718；另据 https://icode.best/i/303406392392077「开放封闭原则 对扩展开放，对修改封闭」与 https://blog.csdn.net/Jason_Yansir/article/details/143757071 核对；题号按题面内容对齐，不提升 verified。"
    },
    {
      "id": "ZR-2024-11-055", "paper": "2024-11", "no": 55,
      "module": "ds-algorithm", "topic": "二叉树算术表达式",
      "figurePending": true,
      "stem": "某二叉树表示算术表达式，该表达式为____。",
      "options": ["a/((b-c)*d)", "a/b-c*d", "a/(b-c)*d", "a/(b-c*d)"],
      "answer": 0, "explanation": "单源·待核对；四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN 考生回忆版（按知识点重排）", "sourceUrl": "https://blog.csdn.net/scx_yatoy/article/details/144409718",
      "answerSource": "CSDN 考生回忆版标红答案（icode.best/srcrs 核对）", "answerSourceUrl": "https://icode.best/i/303406392392077",
      "explanationSource": "https://blog.csdn.net/scx_yatoy/article/details/144409718", "verified": "single-source",
      "note": "单源·待核对；来源 https://blog.csdn.net/scx_yatoy/article/details/144409718；残缺点：原题二叉树图缺失；矛盾点：https://icode.best/i/303406392392077 与 https://srcrs.github.io/posts/2024/11/10/ruankao-sd-by-2024 记作 a/((b+c)*d)，本源为 b-c，按本源题面取，不提升 verified。"
    },
    {
      "id": "ZR-2024-11-056", "paper": "2024-11", "no": 56,
      "module": "os", "topic": "页式存储地址转换",
      "kind": "figure-choice",
      "figures": [{"src": "assets/img/real/2024-11/q56-pagetable.webp", "alt": "页表：页面大小 4KB，页号 0 对应物理块 2，页号 1 对应物理块 3；逻辑地址 5844", "caption": "页表结构（按公开解析口径重绘，非原卷图）"}],
      "stem": "某页式存储系统中，页表如下图所示，进程逻辑地址十进制为 5844，其对应的物理地址为____。（原卷图未入库，下图按公开解析口径重绘）",
      "options": ["5328", "9340", "14036", "3456"],
      "answer": 2, "explanation": "单源·待核对；四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN 考生回忆版（按知识点重排）", "sourceUrl": "https://blog.csdn.net/scx_yatoy/article/details/144409718",
      "answerSource": "CSDN 考生回忆版标红答案（CSDN 143660654 核对）", "answerSourceUrl": "https://blog.csdn.net/qq_31066637/article/details/143660654",
      "explanationSource": "https://blog.csdn.net/scx_yatoy/article/details/144409718", "verified": "single-source",
      "note": "单源·待核对；来源 https://blog.csdn.net/scx_yatoy/article/details/144409718；残缺点：原题页表图示缺失，2026-12-22 按公开解析 https://rk.51cto.com/article/605544 给出的页面大小 4KB、页号 0→物理块 2、页号 1→物理块 3 重绘页表（非原卷图），5844÷4096=1 余 1748，物理地址 3×4096+1748=14036；答案另据 https://blog.csdn.net/qq_31066637/article/details/143660654「页式存储 14036」核对；题号按题面内容对齐，不提升 verified。"
    }
  ]);
})(window.RK);
