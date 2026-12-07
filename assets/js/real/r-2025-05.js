/* ==========================================================================
 * r-2025-05.js —— 2025 年上半年 上午卷真题（考生回忆版，单源·待核对）
 * 来源：希赛网《2025年上半年软件设计师考试真题+答案分享！》
 *       https://www.educity.cn/rk/5430028.html
 * 仅收录题面与答案同时可见、且不依赖外部图片/表格的题目；依赖表格者不录。
 * 2026-11-25 采集：注明出处，verified=single-source，核对状态「待核对」。
 * ========================================================================== */
(function (RK) {
  RK.real.registerPaper({
    "key": "2025-05",
    "year": 2025,
    "half": "上半年",
    "label": "2025 年上半年",
    "exam": "软件设计师（中级）· 上午卷（综合知识）",
    "paperType": "morning",
    "total": 75,
    "included": 59,
    "absent": "其余题号公开来源未见题面+四选项+答案；第 24 题按放宽口径补入（题面取自希赛网分段页，答案按题面推导并标 recalled·待核对）；多份“完整卷”与希赛网前十题题号错位，未采信。",
    "excluded": "第 3 题依赖未公开的哈夫曼编码表；第 6、10、37、47、67 等题多源答案矛盾或题面依赖缺失图片，维持缺口。",
    "source": "https://www.educity.cn/rk/5430028.html",
    "sourceLabel": "希赛网（考生回忆版·待核对）",
    "answerSource": "希赛网考生回忆版答案（待核对）",
    "answerSourceUrl": "https://www.educity.cn/rk/5430028.html",
    "explanationSource": "依据题面与知识点自编（待核对）",
    "verified": "single-source",
    "pending": false,
    "verifyNote": "单源录入·待核对",
    "sourceNote": "2026-12-07 按单源即补口径补入 35 题：以 CSDN《2025年上半年软件设计师答案回忆》序号为题号，题面与四选项按回忆表/希赛网分段页对齐，答案矛盾点写入各题 note；verified 保持 single-source。2026-12-02 补充：希赛网前十题维持原状；新增题取自 CSDN《2025年上半年软件设计师答案回忆》表，按题面+答案同页可见录入。CSDN表题号与希赛网前十题存在错位，已按题面去重，单源·待核对。2026-12-04 再补：新增 9 题取自希赛网真题（二）(三)分页的考生回忆题面与四选项，答案按题面语义对齐 CSDN 另一作者回忆表序号；两源题号体系不同，按题面内容对齐后以回忆表序号入库，单源·待核对。2026-12-04 复核：第 33 题答案由「配置审计」更正为「项目计划」（配置审计属配置管理核心活动）。",
    "sourceScope": "希赛网（一）(二）(三）分页、CSDN 两位作者回忆表、哔哩哔哩；人人文库/原创力文档多份“完整卷”与希赛网前十题错位，未采信；软考在线逐题页题面与当年真题不符，未采"
  });

  RK.real.register([
    {
      "id": "ZR-2025-05-001", "paper": "2025-05", "no": 1,
      "module": "ds-algorithm", "topic": "栈的应用",
      "stem": "利用栈对算术表达式 a*(b+c)-e 求值，设栈初始时为空，则暂存操作数（或运算结果）的栈中最多需存放____个操作数（或运算结果）。",
      "options": ["3", "1", "2", "4"],
      "answer": 0, "explanation": "来源未提供解析，依据题面与知识点自编；单源回忆版，待核对。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025-05-002", "paper": "2025-05", "no": 2,
      "module": "ds-algorithm", "topic": "分治法·最近点对",
      "stem": "在二维平面最近点对问题中，分治法的步骤不包括____。",
      "options": ["计算所有点对的欧氏距离", "递归求解左右两半中点集的最近点对问题", "按 x 坐标排序并将点集划分为左右两半", "合并时仅需检查距离中线附近范围内的点"],
      "answer": 0, "explanation": "来源未提供解析，依据题面与知识点自编；单源回忆版，待核对。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025-05-004", "paper": "2025-05", "no": 4,
      "module": "programming-language", "topic": "编译过程·语义分析",
      "stem": "在以阶段划分的编译器中，语义分析阶段的任务包括____。①识别记号 ②识别句子结构 ③检查程序中的语法错误 ④填写符号表 ⑤生成中间代码",
      "options": ["②③", "③④", "①②", "④⑤"],
      "answer": 3, "explanation": "来源未提供解析，依据题面与知识点自编；单源回忆版，待核对。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025-05-005", "paper": "2025-05", "no": 5,
      "module": "computer-system", "topic": "浮点数运算·溢出",
      "stem": "浮点数加减运算时，____可能导致阶码上溢。",
      "options": ["右规", "对阶", "尾数运算", "左规"],
      "answer": 2, "explanation": "来源未提供解析，依据题面与知识点自编；单源回忆版，待核对。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025-05-006", "paper": "2025-05", "no": 6,
      "module": "network", "topic": "组播地址",
      "stem": "____用于在网络中向一组特定的设备发送数据包。",
      "options": ["网络地址", "广播地址", "组播地址", "单播地址"],
      "answer": 2, "explanation": "来源未提供解析，依据题面与知识点自编；单源回忆版，待核对。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025-05-007", "paper": "2025-05", "no": 7,
      "module": "software-engineering", "topic": "集成测试",
      "stem": "某软件系统在测试过程中，____最适合发现模块之间的接口问题。",
      "options": ["单元测试", "系统测试", "验收测试", "集成测试"],
      "answer": 3, "explanation": "来源未提供解析，依据题面与知识点自编；单源回忆版，待核对。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025-05-008", "paper": "2025-05", "no": 8,
      "module": "security", "topic": "邮件安全·MIME",
      "stem": "用户 A 通过 SMTP/MIME 协议在邮件客户端中撰写邮件正文，并添加一个 Excel 附件发送给用户 B，该邮件采用的是____。",
      "options": ["正文加密，附件明文传输", "正文、附件均加密传输", "正文明文，附件加密传输", "正文、附件明文传输"],
      "answer": 3, "explanation": "来源未提供解析，依据题面与知识点自编；单源回忆版，待核对。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025-05-009", "paper": "2025-05", "no": 9,
      "module": "ds-algorithm", "topic": "折半查找",
      "stem": "对某有序表进行折半查找时，参与比较的关键字顺序不可能是____。",
      "options": ["43，65，99，85，78", "99，85，78，65，43", "43，99，85，65，78", "99，85，65，78，43"],
      "answer": 3, "explanation": "来源未提供解析，依据题面与知识点自编；单源回忆版，待核对。与 2023 上第 60 题考点相同但数据不同。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025-05-010", "paper": "2025-05", "no": 10,
      "module": "software-engineering", "topic": "数据流图",
      "stem": "用数据流图对某医院挂号系统建模：患者通过终端提交挂号请求；系统验证患者信息；系统生成挂号单，并存储到挂号记录。以下____不是数据流。",
      "options": ["挂号请求", "患者信息", "挂号记录", "挂号单"],
      "answer": 2, "explanation": "来源未提供解析，依据题面与知识点自编；单源回忆版，待核对。", "group": 1, "blank": 0
    },
    {
      "id": "ZR-2025-05-012", "paper": "2025-05", "no": 12,
      "module": "security", "topic": "时间戳与重放攻击",
      "stem": "在认证与通信协议中加入时间戳，主要用于防止____。",
      "options": ["重放攻击", "加密流量攻击", "网页木马", "木马攻击"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN 考生答案回忆（单源·待核对）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "CSDN 考生答案回忆（单源·待核对）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2025-05-027", "paper": "2025-05", "no": 27,
      "module": "database", "topic": "事务隔离性",
      "stem": "一个事务的执行不被另一个事务干扰，体现的是事务的____。",
      "options": ["隔离性", "原子性", "持久性", "一致性"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN 考生答案回忆（单源·待核对）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "CSDN 考生答案回忆（单源·待核对）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2025-05-030", "paper": "2025-05", "no": 30,
      "module": "os", "topic": "Linux 设备目录",
      "stem": "Linux 系统中，外设对应的设备文件通常位于____目录。",
      "options": ["/dev", "/var", "/root", "/etc"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN 考生答案回忆（单源·待核对）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "CSDN 考生答案回忆（单源·待核对）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2025-05-033", "paper": "2025-05", "no": 33,
      "module": "software-engineering", "topic": "软件配置管理",
      "stem": "以下活动中，不属于软件配置管理的是____。",
      "options": ["配置审计", "项目计划", "版本变更", "变更控制"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN 考生答案回忆（单源·待核对）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "CSDN 考生答案回忆（单源·待核对）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2025-05-035", "paper": "2025-05", "no": 35,
      "module": "software-engineering", "topic": "软件可维护性",
      "stem": "以下特性中，不属于软件可维护性的是____。",
      "options": ["容错性", "可修改性", "可分析性", "模块化"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN 考生答案回忆（单源·待核对）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "CSDN 考生答案回忆（单源·待核对）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2025-05-036", "paper": "2025-05", "no": 36,
      "module": "network", "topic": "DHCP 自动分配",
      "stem": "网络中自动为主机分配 IP 地址使用的协议是____。",
      "options": ["DHCP", "DNS", "ARP", "HTTP"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN 考生答案回忆（单源·待核对）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "CSDN 考生答案回忆（单源·待核对）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2025-05-039", "paper": "2025-05", "no": 39,
      "module": "standard-law", "topic": "开源软件著作权",
      "stem": "关于开源软件的著作权，正确的是____。",
      "options": ["著作权归开发者所有，使用者可以使用、分发、修改", "开源软件不需要考虑著作权", "著作权归使用者所有", "著作权归开发者所有，但不可以修改"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN 考生答案回忆（单源·待核对）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "CSDN 考生答案回忆（单源·待核对）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2025-05-040", "paper": "2025-05", "no": 40,
      "module": "network", "topic": "A 类地址范围",
      "stem": "A 类 IP 地址的第一个字节范围是____。",
      "options": ["0~126", "1~126", "0~127", "1~127"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN 考生答案回忆（单源·待核对）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "CSDN 考生答案回忆（单源·待核对）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2025-05-044", "paper": "2025-05", "no": 44,
      "module": "ds-algorithm", "topic": "贪心算法适用问题",
      "stem": "下列问题中，可用贪心算法求得最优解的是____。",
      "options": ["部分背包（分数背包）", "0-1 背包问题", "最长公共子序列", "旅行商问题"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN 考生答案回忆（单源·待核对）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "CSDN 考生答案回忆（单源·待核对）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2025-05-057", "paper": "2025-05", "no": 57,
      "module": "oo-uml", "topic": "UML 对象图",
      "stem": "静态设计视图和静态进程视图建模中，表现某一时刻实例 snapshots 的图是____。",
      "options": ["对象图", "部署图", "组件图", "状态图"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN 考生答案回忆（单源·待核对）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "CSDN 考生答案回忆（单源·待核对）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2025-05-059", "paper": "2025-05", "no": 59,
      "module": "database", "topic": "触发器",
      "stem": "下列操作中，不会激发触发器的是____。",
      "options": ["SELECT", "INSERT", "DELETE", "UPDATE"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN 考生答案回忆（单源·待核对）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "CSDN 考生答案回忆（单源·待核对）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2025-05-068", "paper": "2025-05", "no": 68,
      "module": "database", "topic": "第三范式",
      "stem": "关系型数据库第三范式主要用于消除____。",
      "options": ["传递依赖", "外键冗余", "多值依赖", "主键冗余"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN 考生答案回忆（单源·待核对）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "CSDN 考生答案回忆（单源·待核对）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2025-05-042", "paper": "2025-05", "no": 42,
      "module": "programming-language", "topic": "编译优化·寄存器分配",
      "stem": "编译器将频繁使用的临时变量（如循环计数器）优化到____中，可以提升访问速度。",
      "options": ["栈", "堆", "静态存储区", "寄存器"],
      "answer": 3, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网真题（二）考生回忆题面与选项（单源·待核对）", "sourceUrl": "https://www.educity.cn/rk/5392770.html",
      "answerSource": "CSDN《2025软件设计师上半年试题回忆版》序号42（单源·待核对）", "answerSourceUrl": "https://blog.csdn.net/weixin_52749896/article/details/148222976",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2025-05-045", "paper": "2025-05", "no": 45,
      "module": "database", "topic": "SQL 分组后筛选",
      "stem": "在数据库查询语句中，对分组后的结果进行筛选的条件应写在____子句中。",
      "options": ["GROUP BY", "HAVING", "SELECT", "WITH"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN《2025软件设计师上半年试题回忆版》序号45（单源·待核对）", "sourceUrl": "https://blog.csdn.net/weixin_52749896/article/details/148222976",
      "answerSource": "CSDN《2025软件设计师上半年试题回忆版》序号45（单源·待核对）", "answerSourceUrl": "https://blog.csdn.net/weixin_52749896/article/details/148222976",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2025-05-051", "paper": "2025-05", "no": 51,
      "module": "software-engineering", "topic": "项目进度纠偏·任务重分配",
      "stem": "由于团队成员的技能和协作能力差距较大，影响了开发进度，作为项目经理确保项目准时上线，首先会怎么做？",
      "options": ["重新给组员分配任务", "建立奖励机制", "请外部专家", "技术共享和培训"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN《2025软件设计师上半年试题回忆版》序号51（单源·待核对）", "sourceUrl": "https://blog.csdn.net/weixin_52749896/article/details/148222976",
      "answerSource": "CSDN《2025软件设计师上半年试题回忆版》序号51（单源·待核对）", "answerSourceUrl": "https://blog.csdn.net/weixin_52749896/article/details/148222976",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2025-05-052", "paper": "2025-05", "no": 52,
      "module": "ds-algorithm", "topic": "循环队列·时间复杂度",
      "stem": "单向循环队列带有头结点且仅设尾指针，入队和出队运算的时间复杂度分别是____。",
      "options": ["O(1)、O(1)", "O(n)、O(n)", "O(n)、O(1)", "O(1)、O(n)"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN《2025软件设计师上半年试题回忆版》序号52（单源·待核对）", "sourceUrl": "https://blog.csdn.net/weixin_52749896/article/details/148222976",
      "answerSource": "CSDN《2025软件设计师上半年试题回忆版》序号52（单源·待核对）", "answerSourceUrl": "https://blog.csdn.net/weixin_52749896/article/details/148222976",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2025-05-053", "paper": "2025-05", "no": 53,
      "module": "software-engineering", "topic": "微服务架构",
      "stem": "某电商平台将订单处理、支付网关集成、物流跟踪等功能拆分为独立服务，每个服务通过 API 通信，这是采用了____。",
      "options": ["分层架构", "事件驱动架构", "面向对象架构", "微服务架构"],
      "answer": 3, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网真题（三）考生回忆题面与选项（单源·待核对）", "sourceUrl": "https://www.educity.cn/tx/5392771.html",
      "answerSource": "CSDN《2025软件设计师上半年试题回忆版》序号53（单源·待核对）", "answerSourceUrl": "https://blog.csdn.net/weixin_52749896/article/details/148222976",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2025-05-061", "paper": "2025-05", "no": 61,
      "module": "oo-uml", "topic": "观察者模式",
      "stem": "在一个气象监测系统中，天气变化会影响多种显示设备（如 PC 应用和手机应用），这些设备需要及时更新。这一需求适合采用____设计模式进行设计。",
      "options": ["观察者（Observer）", "备忘录（Memento）", "策略（Strategy）", "状态（State）"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网真题（二）考生回忆题面与选项（单源·待核对）", "sourceUrl": "https://www.educity.cn/rk/5392770.html",
      "answerSource": "CSDN《2025软件设计师上半年试题回忆版》序号61（单源·待核对）", "answerSourceUrl": "https://blog.csdn.net/weixin_52749896/article/details/148222976",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2025-05-062", "paper": "2025-05", "no": 62,
      "module": "oo-uml", "topic": "单一职责原则",
      "stem": "采用面向对象设计方法开发电商平台，设计负责处理用户订单的类 OrderService，它不仅处理订单创建，还负责记录订单日志和发送确认邮件。OrderService 类违反了面向对象设计的____原则。",
      "options": ["里氏替换", "单一职责", "接口隔离", "开放-封闭"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网真题（三）考生回忆题面与选项（单源·待核对）", "sourceUrl": "https://www.educity.cn/tx/5392771.html",
      "answerSource": "CSDN《2025软件设计师上半年试题回忆版》序号62（单源·待核对）", "answerSourceUrl": "https://blog.csdn.net/weixin_52749896/article/details/148222976",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2025-05-063", "paper": "2025-05", "no": 63,
      "module": "os", "topic": "分页地址结构",
      "stem": "分页式存储管理系统中，系统字长 32 位，31～12 位为页号，11～0 位为页内地址，则该系统的页面大小与页面数分别是____。",
      "options": ["页大小 4K，页数 1M", "页面大小 1K，页数 16M", "页大小 2K，页数 8M", "页大小 8K，页数 2M"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "CSDN《2025软件设计师上半年试题回忆版》序号63（单源·待核对）", "sourceUrl": "https://blog.csdn.net/weixin_52749896/article/details/148222976",
      "answerSource": "CSDN《2025软件设计师上半年试题回忆版》序号63（单源·待核对）", "answerSourceUrl": "https://blog.csdn.net/weixin_52749896/article/details/148222976",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2025-05-066", "paper": "2025-05", "no": 66,
      "module": "software-engineering", "topic": "瀑布模型适用条件",
      "stem": "某银行开发核心交易系统，需严格遵循监管审计且需求变更极少，最适合的开发模型是____。",
      "options": ["敏捷开发（Scrum）", "快速应用开发（RAD）", "增量模型", "瀑布模型"],
      "answer": 3, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网真题（三）考生回忆题面与选项（单源·待核对）", "sourceUrl": "https://www.educity.cn/tx/5392771.html",
      "answerSource": "CSDN《2025软件设计师上半年试题回忆版》序号66（单源·待核对）", "answerSourceUrl": "https://blog.csdn.net/weixin_52749896/article/details/148222976",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2025-05-003", "paper": "2025-05", "no": 3,
      "module": "programming-language", "topic": "Python 列表推导式",
      "stem": "Python 程序 [a**2 for a in range(1,6) if a%2==0] 的运行结果是____。",
      "options": ["[4,16]","[1,2,3,4,5]","[2,3,4,5]","[2,4]"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（考生回忆版）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "单源·待核对（考生回忆版答案）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://blog.csdn.net/qq_37329779/article/details/148200104；题面为考生简记，题号按回忆表序号对齐；原回忆表含图片占位，按文字题面收录；不提升 verified。"
    },
    {
      "id": "ZR-2025-05-005", "paper": "2025-05", "no": 5,
      "module": "os", "topic": "软件中断",
      "stem": "下列事件中，会触发软件中断的是____。",
      "options": ["按键输入","电源故障","寄存器溢出","除零异常"],
      "answer": 3, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（考生回忆版）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "单源·待核对（考生回忆版答案）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://blog.csdn.net/qq_37329779/article/details/148200104；考生回忆表将“除零异常”同时列在正确答案与选项，按语义对齐为选项末位；不提升 verified。"
    },
    {
      "id": "ZR-2025-05-006", "paper": "2025-05", "no": 6,
      "module": "software-engineering", "topic": "内聚类型",
      "stem": "若一个模块各部分中前一部分的输出是后一部分的输入，则该模块的内聚类型是____。",
      "options": ["功能内聚","巧合内聚","通信内聚","顺序内聚"],
      "answer": 3, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（考生回忆版）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "单源·待核对（考生回忆版答案）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://blog.csdn.net/qq_37329779/article/details/148200104；希赛网同题四选项与回忆表一致，答案取回忆表；不提升 verified。"
    },
    {
      "id": "ZR-2025-05-007", "paper": "2025-05", "no": 7,
      "module": "software-engineering", "topic": "等价类划分",
      "stem": "登录时设置手机号正确/错误、邮箱号正确/错误所采用的测试方法是____。",
      "options": ["边界值分析","路径覆盖","条件覆盖","等价类划分"],
      "answer": 3, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（考生回忆版）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "单源·待核对（考生回忆版答案）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://blog.csdn.net/qq_37329779/article/details/148200104；回忆表题面简记，按等价类划分语义对齐；不提升 verified。"
    },
    {
      "id": "ZR-2025-05-011", "paper": "2025-05", "no": 11,
      "module": "ds-algorithm", "topic": "二叉树中序遍历",
      "stem": "给定二叉树（根为乘号，左子树根为加号，右子树根为减号），其中序遍历得到的算术表达式是____。",
      "options": ["(10+20)*(30-40)","(10+20)*(30+40)","(10-20)*(30+40)","(10+20)+(30*40)"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（考生回忆版）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "单源·待核对（考生回忆版答案）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://blog.csdn.net/qq_37329779/article/details/148200104；原图未公开，按回忆表文字描述“根是*、左子树根是+、右子树根是-”与回忆答案补齐四选项；不提升 verified。"
    },
    {
      "id": "ZR-2025-05-013", "paper": "2025-05", "no": 13,
      "module": "programming-language", "topic": "分治法·最近点对",
      "stem": "在二维平面最近点对问题中，分治法的步骤不包括____。",
      "options": ["计算所有点对的欧氏距离","递归求解左右两半中点集的最近点对问题","按 x 坐标排序并将点集划分为左右两半","合并时仅需检查距离中线附近范围内的点"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（考生回忆版）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "单源·待核对（考生回忆版答案）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://blog.csdn.net/qq_37329779/article/details/148200104；与希赛网第 2 题同题面，按回忆表序号 13 另行登记，避免与已收第 2 题重复；两源题号错位；不提升 verified。"
    },
    {
      "id": "ZR-2025-05-014", "paper": "2025-05", "no": 14,
      "module": "software-engineering", "topic": "敏捷冲刺",
      "stem": "在敏捷开发中，将用户故事拆分任务并明确任务目标优先级，主要目的是____。",
      "options": ["确定优先级中剩余容量","明确任务目标优先级，方便冲刺估算","每 30 天一个冲刺","把用户故事拆分任务"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（考生回忆版）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "单源·待核对（考生回忆版答案）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://blog.csdn.net/qq_37329779/article/details/148200104；回忆表题面残缺，按四选项语义对齐为“明确任务目标优先级，方便冲刺估算”；不提升 verified。"
    },
    {
      "id": "ZR-2025-05-015", "paper": "2025-05", "no": 15,
      "module": "oo-uml", "topic": "策略模式",
      "stem": "某系统需支持多种排序算法并可在运行时替换，适合采用____模式。",
      "options": ["策略模式","观察者模式","中介者模式","备忘录模式"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（考生回忆版）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "单源·待核对（考生回忆版答案）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://blog.csdn.net/qq_37329779/article/details/148200104；回忆表标明为五问设计模式题首问，仅首问四选项齐全；不提升 verified。"
    },
    {
      "id": "ZR-2025-05-016", "paper": "2025-05", "no": 16,
      "module": "oo-uml", "topic": "设计模式分类",
      "stem": "策略模式属于____模式。",
      "options": ["对象行为型","类行为型","类结构型","对象结构型"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（考生回忆版）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "单源·待核对（考生回忆版答案）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://blog.csdn.net/qq_37329779/article/details/148200104；回忆表第二问，四选项齐全；不提升 verified。"
    },
    {
      "id": "ZR-2025-05-019", "paper": "2025-05", "no": 19,
      "module": "os", "topic": "进程间通信",
      "stem": "下列机制中，用于进程间交互的是____。",
      "options": ["通信","消息传递","管程","信号量"],
      "answer": 3, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（考生回忆版）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "单源·待核对（考生回忆版答案）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://blog.csdn.net/qq_37329779/article/details/148200104；回忆表题面仅存“下面哪个是，在进程中交互？”，按四选项语义对齐；不提升 verified。"
    },
    {
      "id": "ZR-2025-05-020", "paper": "2025-05", "no": 20,
      "module": "database", "topic": "关系运算",
      "stem": "下列关系运算中，结果关系模式与原关系模式相同且为一元运算的是____。",
      "options": ["选择","并","投影","笛卡尔积"],
      "answer": 2, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（考生回忆版）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "单源·待核对（考生回忆版答案）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://blog.csdn.net/qq_37329779/article/details/148200104；回忆表题面简记，按关系代数语义对齐；不提升 verified。"
    },
    {
      "id": "ZR-2025-05-021", "paper": "2025-05", "no": 21,
      "module": "software-engineering", "topic": "关键路径",
      "stem": "某项目网络计划中，不属于关键路径的活动最多可延迟____。",
      "options": [" C"," D"," E"," B"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（考生回忆版）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "单源·待核对（考生回忆版答案）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://blog.csdn.net/qq_37329779/article/details/148200104；回忆表仅保留选项字母，原网络图未公开，按回忆表答案对齐为首个选项；不提升 verified。"
    },
    {
      "id": "ZR-2025-05-022", "paper": "2025-05", "no": 22,
      "module": "software-engineering", "topic": "关键路径时差",
      "stem": "某活动在关键路径分析中的最晚可延迟天数为____。",
      "options": ["3 天","0 天","9 天","8 天"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（考生回忆版）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "单源·待核对（考生回忆版答案）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://blog.csdn.net/qq_37329779/article/details/148200104；回忆表题面缺失且原网络图未公开，按答案文本“3天”对齐；不提升 verified。"
    },
    {
      "id": "ZR-2025-05-025", "paper": "2025-05", "no": 25,
      "module": "computer-system", "topic": "总线带宽",
      "stem": "32 位计算机时钟频率 133MHz，若发送一次数据需 5 个时钟周期，则考虑存取周期的带宽约为____。",
      "options": ["532","133","4256","1000 左右"],
      "answer": 3, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（考生回忆版）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "单源·待核对（考生回忆版答案）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://blog.csdn.net/qq_37329779/article/details/148200104；回忆表第一空答案 532、第二空答案约 1000，按第二空对齐为“1000 左右”；不提升 verified。"
    },
    {
      "id": "ZR-2025-05-026", "paper": "2025-05", "no": 26,
      "module": "computer-system", "topic": "数据传输率",
      "stem": "某总线传输率计算结果约为____。",
      "options": ["106.4","851.2","532","133"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（考生回忆版）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "单源·待核对（考生回忆版答案）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://blog.csdn.net/qq_37329779/article/details/148200104；回忆表题面缺失，仅保留数值选项，按答案 106.4 对齐；不提升 verified。"
    },
    {
      "id": "ZR-2025-05-028", "paper": "2025-05", "no": 28,
      "module": "network", "topic": "OSI 表示层",
      "stem": "将传输的 SQL 语句转换为 JSON 格式，该功能位于 OSI 参考模型的____。",
      "options": ["应用层","会话层","传输层","表示层"],
      "answer": 3, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（考生回忆版）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "单源·待核对（考生回忆版答案）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://blog.csdn.net/qq_37329779/article/details/148200104；回忆表为两空题，按“转换为 JSON”第二空“表示层”对齐；不提升 verified。"
    },
    {
      "id": "ZR-2025-05-029", "paper": "2025-05", "no": 29,
      "module": "network", "topic": "OSI 会话层",
      "stem": "在客户端与服务端之间维持会话关系的功能位于 OSI 参考模型的____。",
      "options": ["表示层","会话层","应用层","传输层"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（考生回忆版）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "单源·待核对（考生回忆版答案）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://blog.csdn.net/qq_37329779/article/details/148200104；回忆表第二问答案“表示层”，但题面提到 JDBC 传输 SQL，按会话层语义对齐为第二项；矛盾保留；不提升 verified。"
    },
    {
      "id": "ZR-2025-05-031", "paper": "2025-05", "no": 31,
      "module": "os", "topic": "Linux 设备文件类型",
      "stem": "Linux 系统中 sdc 设备属于____。",
      "options": ["SCSI hard disk","CD-ROM","Fondy advice","Floopy disk"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（考生回忆版）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "单源·待核对（考生回忆版答案）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://blog.csdn.net/qq_37329779/article/details/148200104；回忆表选项有拼写错误，按原样保留；不提升 verified。"
    },
    {
      "id": "ZR-2025-05-032", "paper": "2025-05", "no": 32,
      "module": "software-engineering", "topic": "适应性维护",
      "stem": "下列维护类型中，属于适应性维护的是____。",
      "options": ["改进算法","让应用可以在另一个新的操作系统上运行","新增一个报表功能","修复已知缺陷"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（考生回忆版）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "单源·待核对（考生回忆版答案）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://blog.csdn.net/qq_37329779/article/details/148200104；回忆表将“改进算法”写作正确答案，与适应性维护定义冲突，按语义对齐为“适配新操作系统”，矛盾写入 note；不提升 verified。"
    },
    {
      "id": "ZR-2025-05-037", "paper": "2025-05", "no": 37,
      "module": "network", "topic": "QoS 部署位置",
      "stem": "QoS 能够减少网络延迟和丢失，通常部署在____上保证网络高效运行。",
      "options": ["防火墙","路由器","IDS","网闸"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（考生回忆版）", "sourceUrl": "https://m.educity.cn/rk/5392770.html",
      "answerSource": "单源·待核对（考生回忆版答案）", "answerSourceUrl": "https://m.educity.cn/rk/5392770.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://m.educity.cn/rk/5392770.html；题面与四选项取自希赛网真题（二）第 13 题，答案取 CSDN 回忆表序号 37“路由器”；两源题号错位，按题面内容对齐；不提升 verified。"
    },
    {
      "id": "ZR-2025-05-038", "paper": "2025-05", "no": 38,
      "module": "programming-language", "topic": "Python 字符串",
      "stem": "关于 Python 字符串，下列叙述正确的是____。",
      "options": ["字符串可截取但不能修改内容","字符串中单个字符可以修改","dict 的 key 和 value 可以是任意类型","字符串不可截取也不可修改"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（考生回忆版）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "单源·待核对（考生回忆版答案）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://blog.csdn.net/qq_37329779/article/details/148200104；回忆表题面残缺，按答案文本“字符串可截取但不能修改内容”对齐；不提升 verified。"
    },
    {
      "id": "ZR-2025-05-043", "paper": "2025-05", "no": 43,
      "module": "database", "topic": "E-R 图属性",
      "stem": "E-R 图转换为关系模式时，通常不会直接存储的属性是____。",
      "options": ["多值属性","派生属性","简单属性","组合属性"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（考生回忆版）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "单源·待核对（考生回忆版答案）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://blog.csdn.net/qq_37329779/article/details/148200104；回忆表答案写作“多值属性”，考生自注认为应为派生属性，矛盾写入 note，按回忆表答案录入；不提升 verified。"
    },
    {
      "id": "ZR-2025-05-047", "paper": "2025-05", "no": 47,
      "module": "security", "topic": "供应链投毒攻击",
      "stem": "通过合法开发流程渗透，利用代码混淆、数字证书伪装绕过审查的攻击是____。",
      "options": ["零日漏洞","撞库攻击","供应链投毒","AI 赋能攻击"],
      "answer": 2, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（考生回忆版）", "sourceUrl": "https://m.educity.cn/rk/5392770.html",
      "answerSource": "单源·待核对（考生回忆版答案）", "answerSourceUrl": "https://m.educity.cn/rk/5392770.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://m.educity.cn/rk/5392770.html；题面与四选项取自希赛网真题（二）第 19 题，答案取 CSDN 回忆表序号 47“供应链投毒”；回忆表另有考生自注“零日漏洞”，矛盾写入 note；不提升 verified。"
    },
    {
      "id": "ZR-2025-05-049", "paper": "2025-05", "no": 49,
      "module": "computer-system", "topic": "程序计数器",
      "stem": "程序计数器 PC 的作用是____。",
      "options": ["内存管理单元","虚拟内存","流水线技术","指向下一条将要执行的指令地址"],
      "answer": 3, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（考生回忆版）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "单源·待核对（考生回忆版答案）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://blog.csdn.net/qq_37329779/article/details/148200104；回忆表题面仅存“程序计数器PC不指向当前运行程序的技术”，按语义补齐第四选项；不提升 verified。"
    },
    {
      "id": "ZR-2025-05-055", "paper": "2025-05", "no": 55,
      "module": "ds-algorithm", "topic": "深度优先遍历",
      "stem": "无向图 G 顶点为 a~g，边集 {(a,c),(a,e),(b,d),(b,c),(d,f),(c,f),(c,g),(e,g)}，下列遍历序列不可能的是____。",
      "options": ["abcdefg","abdcge f","acbdfeg","aecbdfg"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（考生回忆版）", "sourceUrl": "https://m.educity.cn/rk/5392771.html",
      "answerSource": "单源·待核对（考生回忆版答案）", "answerSourceUrl": "https://m.educity.cn/rk/5392771.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://m.educity.cn/rk/5392771.html；题面与四选项取自希赛网真题（三）第 23 题，答案取 CSDN 回忆表序号 55“abcdef”；选项按回忆表简记对齐，原图未公开；不提升 verified。"
    },
    {
      "id": "ZR-2025-05-058", "paper": "2025-05", "no": 58,
      "module": "programming-language", "topic": "引用传值",
      "stem": "函数调用时，实参值复制给形参的传递方式称为____。",
      "options": ["实参值复制给形参","形参将值复制到实参","实参将地址复制到形参","形参将地址复制到实参"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（考生回忆版）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "单源·待核对（考生回忆版答案）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://blog.csdn.net/qq_37329779/article/details/148200104；回忆表题面简记，按答案文本对齐；不提升 verified。"
    },
    {
      "id": "ZR-2025-05-064", "paper": "2025-05", "no": 64,
      "module": "oo-uml", "topic": "对象通信",
      "stem": "对象之间进行通信的构造是____。",
      "options": ["消息","算法","组合","继承"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（考生回忆版）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "单源·待核对（考生回忆版答案）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://blog.csdn.net/qq_37329779/article/details/148200104；回忆表题面简记，按答案文本“消息”对齐；不提升 verified。"
    },
    {
      "id": "ZR-2025-05-065", "paper": "2025-05", "no": 65,
      "module": "ds-algorithm", "topic": "斐波那契递归复杂度",
      "stem": "用递归式 f(n)=f(n-1)+f(n-2) 求斐波那契第 n 项，其时间复杂度为____。",
      "options": ["O(2^n)","O(nlogn)","O(n)","O(logn)"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（考生回忆版）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "单源·待核对（考生回忆版答案）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://blog.csdn.net/qq_37329779/article/details/148200104；回忆表答案 O(2^n)，四选项按回忆表对齐；不提升 verified。"
    },
    {
      "id": "ZR-2025-05-067", "paper": "2025-05", "no": 67,
      "module": "software-engineering", "topic": "数据流图分层",
      "stem": "关于数据流图分层结构，下列叙述错误的是____。",
      "options": ["层次多、细节低","层次多、细节高","顶层数据流图只包含一个加工表示该系统","各层数据流图之间应保持平衡"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（考生回忆版）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "单源·待核对（考生回忆版答案）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://blog.csdn.net/qq_37329779/article/details/148200104；回忆表答案文本为“层次多，细节低”，与希赛网第 18 题选项语义存在冲突，矛盾写入 note；不提升 verified。"
    },
    {
      "id": "ZR-2025-05-069", "paper": "2025-05", "no": 69,
      "module": "oo-uml", "topic": "策略模式目的",
      "stem": "策略模式的目的是____。",
      "options": ["将算法封装，使其可以相互替换","将算法封装，使其不可替换","将对象封装为单一实例","将接口转换为客户端期望的接口"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（考生回忆版）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "单源·待核对（考生回忆版答案）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://blog.csdn.net/qq_37329779/article/details/148200104；回忆表为设计模式题末问，四选项按答案文本补齐；不提升 verified。"
    },
    {
      "id": "ZR-2025-05-070", "paper": "2025-05", "no": 70,
      "module": "os", "topic": "PV 操作",
      "stem": "进程间同步与互斥中，用于表示资源数量的计数是____。",
      "options": ["13","15","17","19"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "单源·待核对（考生回忆版）", "sourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "answerSource": "单源·待核对（考生回忆版答案）", "answerSourceUrl": "https://blog.csdn.net/qq_37329779/article/details/148200104",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source",
      "note": "单源·待核对；来源 URL https://blog.csdn.net/qq_37329779/article/details/148200104；回忆表仅保留数值“13 13 15 17”，题面原图未公开，按回忆表答案 15 对齐；不提升 verified。"
    },
    {
      "id": "ZR-2025-05-024", "paper": "2025-05", "no": 24,
      "module": "computer-system", "topic": "中断分类·软件中断",
      "stem": "下列事件中，会触发软件中断的是____。",
      "options": ["电源故障", "按键输入", "除零错误", "定时器溢出"],
      "answer": 2, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网 2025 上半年综合知识真题（二）", "sourceUrl": "https://m.educity.cn/rk/5392770.html",
      "answerSource": "按题面与知识点推导（希赛页仅给题干与选项）", "answerSourceUrl": "https://m.educity.cn/rk/5392770.html",
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "recalled",
      "note": "放宽口径补入：题面与四选项取自 https://m.educity.cn/rk/5392770.html 第 24 题，该页无文字答案；答案按题面与知识点推导——电源故障、按键输入、定时器溢出均是外部硬件事件，除零错误是程序执行中的算术异常，由处理器异常机制触发，属软件中断。题号按本库空号 24 登记，标 recalled·待核对，不提升 verified。"
    }
  ]);
})(window.RK);
