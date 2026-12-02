/* ==========================================================================
 * r-2026-05.js —— 2026 年上半年 上午卷·专业英语（考生回忆版，单源·待核对）
 * 来源：希赛网公众号《速来估分！26上软考「软件设计师」真题答案已出》
 *       http://mp.weixin.qq.com/s?__biz=Mzg2NDExMzM3Ng==&mid=2247618867&idx=6&sn=553dbf6dee2b810bf0b8000df6b1fa5a
 * 原卷题号 3~7（LLM 与软件设计），5 空共用题干；英文原文仅做断词与空格规范化，
 * 不改词序与选项。2026-11-25 采集，verified=single-source，核对状态「待核对」。
 * ========================================================================== */
(function (RK) {
  var SRC = 'http://mp.weixin.qq.com/s?__biz=Mzg2NDExMzM3Ng==&mid=2247618867&idx=6&sn=553dbf6dee2b810bf0b8000df6b1fa5a';
  var E21 = 'https://m.educity.cn/rk/5523483.html';
  var E31 = 'https://m.educity.cn/rk/5523749.html';
  var E41 = 'https://m.educity.cn/rk/5523750.html';
  var E51 = 'https://m.educity.cn/rk/5523751.html';
  var E61 = 'https://m.educity.cn/rk/5523753.html';
  var A14 = 'http://mp.weixin.qq.com/s?__biz=MzIyNDc3Mzg2OA==&mid=2247502826&idx=6&sn=2ffc6cfaa65da822d09bf80990241925';
  var A21 = 'https://programb.blog.csdn.net/article/details/161895048';
  var A34 = 'http://www.hqwc.cn/a/1382222.html';
  var A61 = 'http://mp.weixin.qq.com/s?__biz=MzYyMTI0MjM2OQ==&mid=2247484615&idx=1&sn=7fad860b70c70712d0195a5b5b4c842e';
  var passage ='The emergence of Large Language Models (LLMs) has fundamentally shifted modern software design toward a highly ______ and interactive process. By interpreting complex, often ambiguous business requirements, these models can instantly generate ______ code for various UML diagrams, such as Mermaid or PlantUML, which allows architects to visualize system structures in seconds. Beyond simple visualization, LLMs now act as advanced "reasoning partners" that help technical leaders select the most suitable ______ patterns, such as Microservices or Event-Driven systems, based on specific project constraints like scalability and budget. While these AI tools significantly enhance the ______ between high-level design documents and actual code implementation, human oversight remains indispensable. Professional architects must meticulously verify all AI-generated outputs to prevent technical ______ - plausible but incorrect suggestions ensuring that the final system remains secure, performant and maintainable over the long term.';

  RK.real.registerPaper({
    "key": "2026-05",
    "year": 2026,
    "half": "上半年",
    "label": "2026 年上半年",
    "exam": "软件设计师（中级）· 上午卷（综合知识）",
    "paperType": "morning",
    "total": 75,
    "included": 48,
    "absent": "第 1~2、8~9、28、35、48、71~75 等题缺图、答案矛盾或体裁不符；其余题号公开材料未见题面+答案。",
    "excluded": "第 1~2 题缺程序流程图；第 8~9 题依赖活动图且不同公众号答案不一致；第 28、35、48 题缺图；第 71~75 题公开英语题与原文填空体裁不符；第 16、27 题答案与题面/推导矛盾，维持缺口。",
    "source": SRC,
    "sourceLabel": "希赛网公众号（考生回忆版·待核对）",
    "answerSource": "希赛网公众号回忆版答案（待核对）",
    "answerSourceUrl": SRC,
    "explanationSource": "依据短文语境与知识点自编（待核对）",
    "verified": "single-source",
    "pending": false,
    "verifyNote": "单源录入·待核对",
    "sourceNote": "2026-12-02 补充：第 3~7 题维持希赛公众号原文；新增题面取自希赛网分段页，答案取自希赛公众号答案回忆、CSDN 题目总结或个人学习笔记页。题面与答案分源但逐题匹配，仍按单源·待核对管理。第 16、27、35 题存在选项/答案矛盾，未入库。",
    "sourceScope": "希赛网分段页、希赛公众号、CSDN、夜雨聆风、个人学习笔记页；人人文库多份 2026 真题卷与已核对题号错位，未采信"
  });

  RK.real.register([
    {
      "id": "ZR-2026-05-003", "paper": "2026-05", "no": 3,
      "module": "english", "topic": "LLM 与软件设计",
      "stem": passage,
      "options": ["competitive", "collaborative", "manual", "destructive"],
      "answer": 1, "explanation": "来源未提供解析，依据短文语境自编；单源回忆版，待核对。", "group": 5, "blank": 1
    },
    {
      "id": "ZR-2026-05-004", "paper": "2026-05", "no": 4,
      "module": "english", "topic": "LLM 与软件设计",
      "stem": passage,
      "options": ["invisible", "encrypted", "physical", "executable"],
      "answer": 3, "explanation": "来源未提供解析，依据短文语境自编；单源回忆版，待核对。", "group": 5, "blank": 2
    },
    {
      "id": "ZR-2026-05-005", "paper": "2026-05", "no": 5,
      "module": "english", "topic": "LLM 与软件设计",
      "stem": passage,
      "options": ["service", "architectural", "idiom", "design"],
      "answer": 1, "explanation": "来源未提供解析，依据短文语境自编；单源回忆版，待核对。", "group": 5, "blank": 3
    },
    {
      "id": "ZR-2026-05-006", "paper": "2026-05", "no": 6,
      "module": "english", "topic": "LLM 与软件设计",
      "stem": passage,
      "options": ["distance", "resistance", "consistency", "conflict"],
      "answer": 2, "explanation": "来源未提供解析，依据短文语境自编；单源回忆版，待核对。", "group": 5, "blank": 4
    },
    {
      "id": "ZR-2026-05-007", "paper": "2026-05", "no": 7,
      "module": "english", "topic": "LLM 与软件设计",
      "stem": passage,
      "options": ["calculation", "meditation", "acceleration", "hallucination"],
      "answer": 3, "explanation": "来源未提供解析，依据短文语境自编；单源回忆版，待核对。", "group": 5, "blank": 5
    },
    {
      "id": "ZR-2026-05-014", "paper": "2026-05", "no": 14,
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
      "module": "oo-uml", "topic": "类与对象实例",
      "stem": "以下关于面向对象技术中类和对象的关系描述，正确的是____；____体现了类和对象的关系。",
      "options": ["汽车颜色和那一辆白色比亚迪", "汽车和刹车功能", "汽车和汽车颜色", "汽车和那一辆白色比亚迪"],
      "answer": 3, "explanation": "四段解析见解析文件。", "group": 2, "blank": 2,
      "source": "希赛网考生回忆版题面", "sourceUrl": "https://www.educity.cn/rk/5523482.html",
      "answerSource": "希赛公众号答案回忆（单源·待核对）", "answerSourceUrl": A14,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-021", "paper": "2026-05", "no": 21,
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
      "module": "network", "topic": "网络协议三要素",
      "stem": "网络协议的三要素通常指____。",
      "options": ["语法、语义、时延", "语法、语义、时序", "语义、时序、时延", "语法、时序、时延"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E21,
      "answerSource": "CSDN 题目总结答案（单源·待核对）", "answerSourceUrl": A21,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-034", "paper": "2026-05", "no": 34,
      "module": "oo-uml", "topic": "继承",
      "stem": "以动物分类为例，猫是一种动物，猫不需要重新定义“呼吸”和“睡觉”的方法，直接使用动物类的方法，这一面向对象技术是____。",
      "options": ["实例化", "继承", "封装", "依赖"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E31,
      "answerSource": "个人学习笔记答案（单源·待核对）", "answerSourceUrl": A34,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-036", "paper": "2026-05", "no": 36,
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
      "module": "ds-algorithm", "topic": "排序算法",
      "stem": "下列排序算法中，____在第一趟排序结束后，不保证能将最小（或最大）元素放在其最终位置上。",
      "options": ["简单选择排序", "归并排序", "冒泡排序", "堆排序"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E41,
      "answerSource": "个人学习笔记答案（单源·待核对）", "answerSourceUrl": A34,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    },
    {
      "id": "ZR-2026-05-049", "paper": "2026-05", "no": 49,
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
      "module": "network", "topic": "码分多址",
      "stem": "无线多址接入时，每个用户可以在相同时间使用相同频带通信，依靠不同编码区分用户的技术是____。",
      "options": ["频分复用", "时分复用", "码分复用", "波分复用"],
      "answer": 2, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": E61,
      "answerSource": "希赛公众号答案回忆（单源·待核对）", "answerSourceUrl": A61,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    }
  ]);
})(window.RK);
