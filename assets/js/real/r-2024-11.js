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
    "included": 28,
    "absent": "公开来源仅覆盖网友回忆的第 1~30 题段；第 31~75 题只见考点回忆或错卷题面，缺少题面完整、四个选项齐全且答案明确的可核对来源，维持缺口。",
    "excluded": "第 1 题依赖目录结构图，本次不新增配图资源，维持缺口；第 18 题数据库恢复答案来源矛盾（希赛网为「约束」，CSDN/回忆版为「冗余」），维持缺口。与现有 15 题重复的来源题号不重复入库。本轮新查的 B站动态、CSDN 143660654/143673144/143712354、srcrs GitHub、rkpass PDF、攻克要塞公众号与人人文库/原创力文档多为考点清单、无答案、无四选项或串卷，未入库。",
    "source": "https://www.educity.cn/zq/5444515.html",
    "sourceLabel": "希赛网（2024 下真题汇总/真题及答案）",
    "answerSource": "希赛网回忆版答案",
    "answerSourceUrl": "https://www.educity.cn/zyys/5353330.html",
    "explanationSource": "自编解析",
    "verified": "recalled",
    "verifyNote": "单源·待核对（回忆版；部分题目由 CSDN 回忆版交叉核对文字与答案）",
    "pending": false,
    "sourceNote": "题面与答案主要来自希赛网回忆版，部分选项文字由 CSDN 回忆版校正；单源·待核对。题号沿用本套卷既有编号，不同来源题号错位且题面重复者不重复入库；答案矛盾/依赖图者维持缺口。第 31 题起：B站 1029647967508758529 仅前 9 题；CSDN 143660654 只有 1~25 考点回忆且无续篇，143673144 只列 1~58 考点无四选项，143712354 有 1~52 题干但无答案；srcrs GitHub、rkpass PDF、攻克要塞公众号与人人文库/原创力文档亦无完整可核对题面，维持缺口。"
  });
  RK.real.register([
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
    }
  ]);
})(window.RK);
