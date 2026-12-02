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
    "included": 21,
    "absent": "公开来源未见其余题号的完整题面与答案；多份“完整卷”与希赛网前十题题号错位，未采信。",
    "excluded": "第 3 题依赖未公开的哈夫曼编码表；第 16 题等图片题、选项残缺或答案矛盾题维持缺口。",
    "source": "https://www.educity.cn/rk/5430028.html",
    "sourceLabel": "希赛网（考生回忆版·待核对）",
    "answerSource": "希赛网考生回忆版答案（待核对）",
    "answerSourceUrl": "https://www.educity.cn/rk/5430028.html",
    "explanationSource": "依据题面与知识点自编（待核对）",
    "verified": "single-source",
    "pending": false,
    "verifyNote": "单源录入·待核对",
    "sourceNote": "2026-12-02 补充：希赛网前十题维持原状；新增题取自 CSDN《2025年上半年软件设计师答案回忆》表，按题面+答案同页可见录入。CSDN表题号与希赛网前十题存在错位，已按题面去重，单源·待核对。",
    "sourceScope": "希赛网、CSDN、哔哩哔哩；人人文库/原创力文档多份“完整卷”与希赛网前十题错位，未采信"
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
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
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
    }
  ]);
})(window.RK);
