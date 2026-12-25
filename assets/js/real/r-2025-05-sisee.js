/* ==========================================================================
 * r-2025-05-sisee.js —— 2025 年上半年 上午卷（希赛公开 1–30 题核对版）
 * 来源：希赛网 2025 上综合知识真题（一）(二)(三)
 * 说明：希赛公开页仅 1–30 题；31–75 未公开，本卷只收 1–30，不猜补。
 * ========================================================================== */
(function (RK) {
  RK.real.registerPaper({
    "key": "2025-05-sisee",
    "year": 2025,
    "half": "上半年",
    "label": "2025 年上半年（希赛 1–30）",
    "exam": "软件设计师（中级）· 上午卷（综合知识）",
    "paperType": "morning",
    "total": 30,
    "included": 30,
    "absent": "希赛公开页仅 1–30 题；31–75 未公开，本卷不猜补，待材料到位后另卷补齐。",
    "excluded": "原 2025-05 的 75 题回忆版保留为独立套卷，不因本卷重排而删除。",
    "source": "https://www.educity.cn/rk/5392767.html",
    "sourceLabel": "希赛网 2025 上综合知识真题（一）(二)(三)",
    "answerSource": "希赛网答案页 + 题面推导（单源·待核对）",
    "answerSourceUrl": "https://www.educity.cn/rk/5430028.html",
    "explanationSource": "依据题面与对应知识点自编（待核对）",
    "verified": "single-source",
    "pending": false,
    "verifyNote": "单源·待核对；题号按希赛公开页 1–30 原序",
    "sourceScope": "https://www.educity.cn/rk/5392767.html；https://www.educity.cn/rk/5392770.html；https://www.educity.cn/rk/5392771.html"
  });

  RK.real.register([
    {
      "id": "ZR-2025S-001", "paper": "2025-05-sisee", "no": 1,
      "difficulty": 2,
      "module": "ds-algorithm", "topic": "栈的应用",
      "stem": "利用栈对算术表达式 a*(b+c)-e 求值，设栈初始时为空，则暂存操作数（或运算结果）的栈中最多需存放____个操作数（或运算结果）。",
      "options": ["3", "1", "2", "4"], "answer": 0,
      "explanation": "四段解析见解析文件。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025S-002", "paper": "2025-05-sisee", "no": 2,
      "difficulty": 2,
      "module": "ds-algorithm", "topic": "分治法·最近点对",
      "stem": "在二维平面最近点对问题中，分治法的步骤不包括____。",
      "options": ["计算所有点对的欧氏距离", "递归求解左右两半中点集的最近点对问题", "按 x 坐标排序并将点集划分为左右两半", "合并时仅需检查距离中线 δ 范围内的点"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025S-003", "paper": "2025-05-sisee", "no": 3,
      "difficulty": 2,
      "module": "ds-algorithm", "topic": "哈夫曼编码译码",
      "stem": "已知字符集为 {a,b,c,d,e,f,g,h}，各字符的哈夫曼编码如下表所示，则对编码序列 010101100011001001001111 的译码结果为____。",
      "table": {
        "headerRows": 1, "headerCols": 1,
        "rows": [
          ["字符", "a", "b", "c", "d", "e", "f", "g", "h"],
          ["哈夫曼编码", "0100", "10", "0000", "0101", "001", "011", "11", "0001"]
        ]
      },
      "options": ["daceabdg", "dabccabg", "dfhbabfg", "dfaecbfg"],
      "answer": 2, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025S-004", "paper": "2025-05-sisee", "no": 4,
      "difficulty": 2,
      "module": "programming-language", "topic": "编译过程·语义分析",
      "stem": "在以阶段划分的编译器中，语义分析阶段的任务包括____。①识别记号 ②识别句子结构 ③检查程序中的语法错误 ④填写符号表 ⑤生成中间代码",
      "options": ["②③", "③④", "①②", "④⑤"], "answer": 3,
      "explanation": "四段解析见解析文件。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025S-005", "paper": "2025-05-sisee", "no": 5,
      "difficulty": 1,
      "module": "computer-system", "topic": "浮点数运算·溢出",
      "stem": "浮点数加减运算时，____可能导致阶码上溢。",
      "options": ["右规", "对阶", "尾数运算", "左规"], "answer": 2,
      "explanation": "四段解析见解析文件。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025S-006", "paper": "2025-05-sisee", "no": 6,
      "difficulty": 1,
      "module": "network", "topic": "组播地址",
      "stem": "____用于在网络中向一组特定的设备发送数据包。",
      "options": ["网络地址", "广播地址", "组播地址", "单播地址"], "answer": 2,
      "explanation": "四段解析见解析文件。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025S-007", "paper": "2025-05-sisee", "no": 7,
      "difficulty": 1,
      "module": "software-engineering", "topic": "集成测试",
      "stem": "某软件系统在测试过程中，____最适合发现模块之间的接口问题。",
      "options": ["单元测试", "系统测试", "验收测试", "集成测试"], "answer": 3,
      "explanation": "四段解析见解析文件。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025S-008", "paper": "2025-05-sisee", "no": 8,
      "difficulty": 1,
      "module": "security", "topic": "邮件安全·MIME",
      "stem": "用户 A 通过 SMTP/MIME 协议在邮件客户端中撰写邮件正文，并添加一个 Excel 附件发送给用户 B，该邮件采用的是____。",
      "options": ["正文加密，附件明文传输", "正文、附件均加密传输", "正文明文，附件加密传输", "正文、附件均明文传输"],
      "answer": 3, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025S-009", "paper": "2025-05-sisee", "no": 9,
      "difficulty": 2,
      "module": "ds-algorithm", "topic": "折半查找",
      "stem": "对某有序表进行折半查找时，参与比较的关键字顺序不可能是____。",
      "options": ["43，65，99，85，78", "99，85，78，65，43", "43，99，85，65，78", "99，85，65，78，43"],
      "answer": 3, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025S-010", "paper": "2025-05-sisee", "no": 10,
      "difficulty": 3,
      "module": "software-engineering", "topic": "数据流图",
      "stem": "用数据流图对某医院挂号系统建模：患者通过终端提交挂号请求；系统验证患者信息；系统生成挂号单，并存储到挂号记录。以下____不是数据流。",
      "options": ["挂号请求", "患者信息", "挂号记录", "挂号单"], "answer": 2,
      "explanation": "四段解析见解析文件。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025S-011", "paper": "2025-05-sisee", "no": 11,
      "difficulty": 2,
      "module": "ds-algorithm", "topic": "循环队列·时间复杂度",
      "stem": "设链队列 Q 用含头结点的循环单链表表示，且仅设尾指针 rear，假设队列中有 n 个元素结点，则入队列和出队列运算的时间复杂度分别为____。",
      "options": ["O(1)、O(1)", "O(1)、O(n)", "O(n)、O(1)", "O(n)、O(n)"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025S-012", "paper": "2025-05-sisee", "no": 12,
      "difficulty": 2,
      "module": "programming-language", "topic": "编译优化·寄存器分配",
      "stem": "编译器将频繁使用的临时变量（如循环计数器）优化到____中，可以提升访问速度。",
      "options": ["栈", "堆", "静态存储区", "寄存器"], "answer": 3,
      "explanation": "四段解析见解析文件。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025S-013", "paper": "2025-05-sisee", "no": 13,
      "difficulty": 1,
      "module": "network", "topic": "QoS 部署位置",
      "stem": "QoS 是网络的一种安全机制，确保重要业务量不会延迟或丢弃。通常情况下 QoS 被部署在____上保证网络的高效运行。",
      "options": ["网闸", "防火墙", "路由器", "IDS"], "answer": 2,
      "explanation": "四段解析见解析文件。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025S-014", "paper": "2025-05-sisee", "no": 14,
      "difficulty": 1,
      "module": "standard-law", "topic": "知识产权的法定时间性",
      "stem": "下列各项中，具有法定时间性的知识产权是____。①商业秘密权 ②专利权 ③商标权 ④著作权",
      "options": ["仅①③", "仅②④", "①②③④", "仅②③④"], "answer": 3,
      "explanation": "四段解析见解析文件。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025S-015", "paper": "2025-05-sisee", "no": 15,
      "difficulty": 2,
      "module": "oo-uml", "topic": "观察者模式",
      "stem": "在一个气象监测系统中，天气变化会影响多种显示设备（如 PC 应用和手机应用），这些设备需要及时更新。这一需求适合采用____设计模式进行设计。",
      "options": ["观察者（Observer）", "备忘录（Memento）", "策略（Strategy）", "状态（State）"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025S-016", "paper": "2025-05-sisee", "no": 16,
      "difficulty": 1,
      "module": "os", "topic": "分页地址结构",
      "stem": "在分页管理系统中，逻辑地址由页面编号和偏移值构成。如下所示的逻辑地址表示____。",
      "figures": [{ "src": "assets/img/real/2025-05-sisee/q16-address.webp", "alt": "32 位逻辑地址：31～12 位为页号，11～0 位为页内偏移", "caption": "逻辑地址结构（31～12 位页号，11～0 位偏移）" }],
      "options": ["页面大小为 2K，每个页面最大为 8M", "页面大小为 4K，每个页面最大为 1M", "页面大小为 8K，每个页面最大为 2M", "页面大小为 1K，每个页面最大为 16M"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025S-017", "paper": "2025-05-sisee", "no": 17,
      "difficulty": 1,
      "module": "standard-law", "topic": "开源软件著作权",
      "stem": "关于开源软件的著作权，以下说法正确的是____。",
      "options": ["开源软件不涉及著作权问题", "开源软件的著作权归使用者所有", "开源软件的著作权归开发者所有，使用者不能进行任何修改", "开源软件的著作权归开发者所有，但使用者可以自由使用、修改和分发"],
      "answer": 3, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025S-018", "paper": "2025-05-sisee", "no": 18,
      "difficulty": 3,
      "module": "software-engineering", "topic": "数据流图分层",
      "stem": "以下关于数据流图分层结构的叙述中，不正确的是____。",
      "options": ["各层数据流图之间应该保持“平衡”关系", "顶层数据流图只包含一个处理框，表示待开发的系统", "数据流图的层次越多，细节程度越低", "分层的数据流图可以清晰地表达系统的层次结构，使系统更易于理解"],
      "answer": 2, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025S-019", "paper": "2025-05-sisee", "no": 19,
      "difficulty": 2,
      "module": "security", "topic": "供应链投毒攻击",
      "stem": "____攻击的技术实现路径主要是通过合法开发流程渗透，利用代码混淆、数字证书伪装绕过审查。",
      "options": ["零日漏洞", "撞库攻击", "供应链投毒", "AI 赋能攻击"], "answer": 2,
      "explanation": "四段解析见解析文件。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025S-020", "paper": "2025-05-sisee", "no": 20,
      "difficulty": 2,
      "module": "database", "topic": "第三范式",
      "stem": "在关系数据库中，第三范式的主要目的是消除____类型的问题。",
      "options": ["多值依赖", "传递依赖", "外键冗余", "主键冗余"], "answer": 1,
      "explanation": "四段解析见解析文件。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025S-021", "paper": "2025-05-sisee", "no": 21,
      "difficulty": 1,
      "module": "software-engineering", "topic": "内聚类型",
      "stem": "某模块的各个部分中，前一部分处理的输出是后一部分处理的输入，则该模块的内聚类型为____。",
      "options": ["顺序内聚", "功能内聚", "通信内聚", "巧合内聚"], "answer": 0,
      "explanation": "四段解析见解析文件。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025S-022", "paper": "2025-05-sisee", "no": 22,
      "difficulty": 1,
      "module": "software-engineering", "topic": "微服务架构",
      "stem": "某电商平台将订单处理、支付网关集成、物流跟踪等功能拆分为独立服务，每个服务通过 API 通信，这是采用了____。",
      "options": ["分层架构", "事件驱动架构", "面向对象架构", "微服务架构"], "answer": 3,
      "explanation": "四段解析见解析文件。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025S-023", "paper": "2025-05-sisee", "no": 23,
      "difficulty": 2,
      "module": "ds-algorithm", "topic": "深度优先遍历",
      "stem": "无向图 G 的顶点集合 V={a,b,c,d,e,f}，边集 E={(a,b),(a,c),(b,d),(b,e),(c,d),(c,e),(c,f),(d,f)}，对 G 进行深度优先遍历，结果不可能是____。",
      "options": ["acfdbe", "acebdf", "abdefe", "abcdef"], "answer": 2,
      "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "note": "希赛题面选项 C 为 abdefe（e 重复且漏 c），选项 D 为 abcdef；按题给边集穷举，C、D 均不是合法 DFS 序列，原题/转录存在冲突。暂按 C 登记，待核对。"
    },
    {
      "id": "ZR-2025S-024", "paper": "2025-05-sisee", "no": 24,
      "difficulty": 1,
      "module": "computer-system", "topic": "中断分类·软件中断",
      "stem": "下列事件中，会触发软件中断的是____。",
      "options": ["电源故障", "按键输入", "除零错误", "定时器溢出"], "answer": 2,
      "explanation": "四段解析见解析文件。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025S-025", "paper": "2025-05-sisee", "no": 25,
      "difficulty": 2,
      "module": "ds-algorithm", "topic": "递归复杂度·主定理",
      "stem": "某递归算法的时间复杂度计算公式为 T(n)=4T(n/2)+nlgn，其中 n 为问题规模，则该算法的时间复杂度是____。",
      "options": ["O(nlgn)", "O(n^3)", "O(n^2)", "O(n^2lgn)"], "answer": 2,
      "explanation": "四段解析见解析文件。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025S-026", "paper": "2025-05-sisee", "no": 26,
      "difficulty": 2,
      "module": "software-engineering", "topic": "瀑布模型适用条件",
      "stem": "某银行开发核心交易系统，需严格遵循监管审计且需求变更极少，最适合的开发模型是____。",
      "options": ["敏捷开发（Scrum）", "快速应用开发（RAD）", "增量模型", "瀑布模型"], "answer": 3,
      "explanation": "四段解析见解析文件。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025S-027", "paper": "2025-05-sisee", "no": 27,
      "difficulty": 1,
      "module": "software-engineering", "topic": "项目团队能力建设",
      "stem": "在软件项目团队中，成员的技能水平和协作能力差异较大，导致项目进度受阻。为提高团队整体效率，项目经理应优先考虑____。",
      "options": ["重新分配团队成员任务", "引入外部专家指导", "增加项目奖励机制", "开展内部技能分享与培训"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025S-028", "paper": "2025-05-sisee", "no": 28,
      "difficulty": 2,
      "module": "ds-algorithm", "topic": "贪心算法适用问题",
      "stem": "以下问题中，肯定可以用贪心算法求得最优解的是____。",
      "options": ["旅行商问题（TSP）", "最大公共子序列（LCS）", "部分（分数）背包问题", "0-1 背包问题"],
      "answer": 2, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025S-029", "paper": "2025-05-sisee", "no": 29,
      "difficulty": 2,
      "module": "software-engineering", "topic": "ISO 25010 可维护性",
      "stem": "ISO/IEC 25010:2023 标准中，____不属于可维护性的子特性。",
      "options": ["可修改性（Modifiability）", "可分析性（Analysability）", "模块化（Modularity）", "容错性（Fault Tolerance）"],
      "answer": 3, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025S-030", "paper": "2025-05-sisee", "no": 30,
      "difficulty": 1,
      "module": "oo-uml", "topic": "单一职责原则",
      "stem": "采用面向对象设计方法开发电商平台，设计负责处理用户订单的类 OrderService，它不仅处理订单创建，还负责记录订单日志和发送确认邮件。OrderService 类违反了面向对象设计____原则。",
      "options": ["里氏替换", "单一职责", "接口隔离", "开放-封闭"], "answer": 1,
      "explanation": "四段解析见解析文件。", "group": 1, "blank": 0
    }
  ]);
})(window.RK);
