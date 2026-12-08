/* 考点缺口 + 看图题补齐 —— 23 题（1028 → 1051）
 * 2026-12-07：按 module|topic 精确匹配，真题 772 个考点中 249 个无同名模拟题；
 *   本批补 P1（真题同考点≥3 题）5 个、P2（2 题）10 个，共 15 题；
 *   另按 figure-choice 题型新增 8 题，配图复用 assets/img/real/ 真题裁切图。
 * 自编题，不冒充真题；难度按对应真题的年份/题型/考点自然对齐，不打「概念」「记忆」标签。
 * 答案位置 0/1/2/3 = 8/5/7/3；难度 1/2/3 = 3/18/2。 */
(function (RK) {
  RK.registerQuestions([
    {
      id: 'GK-001', module: 'english', topic: '专业英语·编程的乐趣', difficulty: 2, points: ['english|高频题材'],
      stem: 'Programming is often described as a creative activity: the pleasure comes from turning an abstract idea into a working ______ that other people can use.',
      options: ['artifact', 'document', 'schedule', 'budget'],
      answer: 0,
      explanation: '语境把编程比作创造活动，强调把抽象想法变成他人可用的成品或构造物，artifact 最贴合；文档、进度表与预算都不是程序本身。',
      tags: ['理解']
    },
    {
      id: 'GK-002', module: 'security', topic: '数字证书', difficulty: 2, points: ['security|认证与签名'],
      stem: '关于 X.509 数字证书，下列说法中正确的是（ ）。',
      options: ['证书中只包含用户公钥，不含身份信息', '证书由 CA 签名，用于绑定实体身份与公钥', '证书一经签发永久有效，无需吊销机制', '用户私钥由 CA 保存以便统一解密数据'],
      answer: 1,
      explanation: 'X.509 证书把实体身份与公钥绑定并由 CA 数字签名，含有效期与吊销状态；私钥由持有者自行保管，CA 不保存用户私钥。',
      tags: ['必背']
    },
    {
      id: 'GK-003', module: 'oo-uml', topic: '设计模式·生成器', difficulty: 2, points: ['oo-uml|设计模式（按目的分三类）'],
      stem: '需要分步骤构造一个复杂对象，且同样的构造过程要能产出不同表示，应采用的模式是（ ）。',
      options: ['工厂方法', '生成器', '原型', '单例'],
      answer: 1,
      explanation: '生成器模式把复杂对象的构造过程与表示分离，同一构建步骤可由不同具体生成器产出不同表示；工厂方法只负责创建对象，原型通过复制，单例保证唯一实例。',
      tags: ['理解']
    },
    {
      id: 'GK-004', module: 'programming-language', topic: 'Python 列表推导式', difficulty: 1, points: ['programming-language|语言基础'],
      stem: '执行 Python 表达式 [x*x for x in range(5) if x % 2 == 1] 的结果是（ ）。',
      options: ['[0, 1, 4, 9, 16]', '[1, 9]', '[1, 3, 5]', '[1, 4, 9, 16]'],
      answer: 1,
      explanation: 'range(5) 产生 0 到 4，条件 x%2==1 只保留 1 和 3，分别平方得 1 和 9。',
      tags: ['计算']
    },
    {
      id: 'GK-005', module: 'software-engineering', topic: '软件配置管理', difficulty: 2, points: ['software-engineering|维护与项目管理'],
      stem: '在软件配置管理中，记录配置项版本变化并支持回溯到任一历史状态的活动是（ ）。',
      options: ['配置审计', '版本控制', '变更控制', '状态报告'],
      answer: 1,
      explanation: '版本控制保存配置项历次版本并支持回溯；配置审计检查配置项完整性，变更控制审批变更请求，状态报告记录与发布配置状态。',
      tags: ['理解']
    },
    {
      id: 'GK-006', module: 'software-engineering', topic: '白盒测试·覆盖率', difficulty: 2, points: ['software-engineering|软件测试'],
      stem: '对含有判定条件的程序，若要求每个判定的每种可能结果至少执行一次，对应的覆盖准则是（ ）。',
      options: ['语句覆盖', '判定覆盖', '条件覆盖', '路径覆盖'],
      answer: 1,
      explanation: '判定覆盖要求每个判定的真、假分支至少各执行一次；语句覆盖只要求每条语句被执行，条件覆盖关注每个条件的取值，路径覆盖要求覆盖所有路径。',
      tags: ['易错']
    },
    {
      id: 'GK-007', module: 'oo-uml', topic: 'UML·对象图', difficulty: 2, points: ['oo-uml|UML 图'],
      stem: 'UML 对象图与类图的主要区别是（ ）。',
      options: ['对象图描述继承关系，类图描述对象实例', '对象图展示某一时刻的对象及其链接，类图描述类的静态结构', '对象图只能用于数据库建模，类图只能用于概要设计', '对象图不显示多重度，类图必须显示多重度'],
      answer: 1,
      explanation: '对象图是类图在某一时刻的实例快照，显示具体对象及对象间链接；类图描述类的静态结构与关系，不绑定具体实例。',
      tags: ['理解']
    },
    {
      id: 'GK-008', module: 'security', topic: 'SQL 注入防御', difficulty: 2, points: ['security|网络攻击与防护'],
      stem: '防范 SQL 注入最有效的措施是（ ）。',
      options: ['限制用户输入长度', '使用参数化查询或预编译语句', '定期更新操作系统补丁', '在数据库前部署网络防火墙'],
      answer: 1,
      explanation: '参数化查询把用户输入作为数据绑定到参数，SQL 结构与数据分离，从根本上阻止注入；长度限制、补丁与网络防火墙只能缓解或无关。',
      tags: ['必背']
    },
    {
      id: 'GK-009', module: 'os', topic: '段页式存储地址结构', difficulty: 2, points: ['os|存储管理'],
      stem: '在段页式存储管理中，逻辑地址通常由哪三部分组成（ ）。',
      options: ['段号、页号、页内偏移', '段号、段内偏移、页号', '页号、段号、块号', '段长、页长、偏移量'],
      answer: 0,
      explanation: '段页式先把作业分段、每段再分页，逻辑地址为段号加段内页号再加页内偏移；地址变换先查段表得到页表始址，再查页表得到物理块号。',
      tags: ['理解']
    },
    {
      id: 'GK-010', module: 'ds-algorithm', topic: '平衡二叉树', difficulty: 2, points: ['ds-algorithm|树与二叉树'],
      stem: '平衡二叉树（AVL 树）中，任一结点的平衡因子定义为（ ）。',
      options: ['左子树结点数与右子树结点数之差', '左子树高度与右子树高度之差', '左孩子与右孩子的权值之差', '所在层数与树高之差'],
      answer: 1,
      explanation: 'AVL 树要求任一结点左右子树高度之差的绝对值不超过 1，这个差即平衡因子；高度差超限需通过旋转恢复平衡。',
      tags: ['必背']
    },
    {
      id: 'GK-011', module: 'computer-system', topic: '指令周期', difficulty: 1, points: ['computer-system|CPU 与体系结构'],
      stem: '一个完整的指令周期通常包括（ ）。',
      options: ['仅取指令', '仅执行指令', '取指令、译码、执行等阶段', '仅访问主存'],
      answer: 2,
      explanation: '指令周期是 CPU 取出并执行一条指令的全部时间，至少包含取指与执行，通常还细分为译码、地址计算、取操作数与写回等阶段。',
      tags: ['理解']
    },
    {
      id: 'GK-012', module: 'software-engineering', topic: '顺序内聚', difficulty: 2, points: ['software-engineering|结构化设计（耦合与内聚）'],
      stem: '模块内各成分必须按特定次序执行，前一成分的输出作为后一成分的输入，这种内聚是（ ）。',
      options: ['巧合内聚', '逻辑内聚', '顺序内聚', '功能内聚'],
      answer: 2,
      explanation: '顺序内聚强调成分之间存在顺序依赖、前一输出是后一输入；通信内聚强调操作同一数据集，功能内聚要求只完成单一功能。',
      tags: ['易错']
    },
    {
      id: 'GK-013', module: 'software-engineering', topic: '等价类划分', difficulty: 2, points: ['software-engineering|软件测试'],
      stem: '黑盒测试中，等价类划分方法的基本思想是（ ）。',
      options: ['把输入域划分为若干子集，每子集选取代表值测试', '枚举程序所有执行路径', '只测试边界值不测试内部值', '按代码结构划分测试单元'],
      answer: 0,
      explanation: '等价类划分把输入域按预期行为相同的原则分成有效类与无效类，每类取代表值即可；枚举路径属白盒，边界值分析常与其配合。',
      tags: ['理解']
    },
    {
      id: 'GK-014', module: 'database', topic: '实体完整性', difficulty: 1, points: ['database|关系代数与规范化'],
      stem: '关系数据库中的实体完整性规则要求（ ）。',
      options: ['每个关系必须有外键', '主键属性不能取空值且不能重复', '所有属性都必须非空', '外键值必须等于被参照关系的主键值'],
      answer: 1,
      explanation: '实体完整性保证每个元组可唯一标识，即主键非空且唯一；外键取空或匹配被参照主键属参照完整性。',
      tags: ['必背']
    },
    {
      id: 'GK-015', module: 'oo-uml', topic: 'UML 多重度', difficulty: 2, points: ['oo-uml|UML 图'],
      stem: 'UML 类图中关联端标注「1..*」表示（ ）。',
      options: ['恰好一个实例', '零个或多个实例', '一个或多个实例', '最多一个实例'],
      answer: 2,
      explanation: '多重度 1..* 表示至少 1 个、上限不限；0..* 才是零个或多个，1 表示恰好一个，0..1 表示零个或一个。',
      tags: ['理解']
    },
    {
      id: 'GK-016', module: 'programming-language', topic: '正规式与 NFA', difficulty: 2, points: ['programming-language|文法与自动机'],
      stem: '观察图中 NFA，下列字符串中能被该自动机接受的是（ ）。',
      options: ['aa', 'b', 'ba', 'bb'],
      answer: 0,
      explanation: '初态 0 读入 a 到状态 1，经 ε 转移到状态 4，再读入 a 到终态 5，故串 aa 被接受；从初态 0 没有读入 b 的转移，因此 ba 与 bb 都无法起步。该 NFA 识别的语言可用正规式 ab*a 描述。',
      tags: ['看图'],
      kind: 'figure-choice',
      figures: [{ src: 'assets/img/real/2018-05/q49-nfa.webp', alt: 'NFA 状态转换图：0 经 a 到 1；1 经 ε 到 2、经 ε 到 4；2 经 b 到 3，3 经 b 回到 2、经 ε 到 4；4 经 a 到终态 5', caption: '练习用 NFA 状态转换示意' }]
    },
    {
      id: 'GK-017', module: 'software-engineering', topic: '白盒测试·McCabe', difficulty: 2, points: ['software-engineering|详细设计与复杂度'],
      stem: '根据图中程序流程图，采用 McCabe 方法计算其环路复杂度为（ ）。',
      options: ['1', '2', '3', '4'],
      answer: 2,
      explanation: '流程图含两个判定节点（X>0 或 Y>0、Z>5），连通分量为 1，环路复杂度为判定数加 1。',
      tags: ['看图', '计算'],
      kind: 'figure-choice',
      figures: [{ src: 'assets/img/real/2018-05/q35-flow.webp', alt: '程序流程图：输入 X、Y、Z 后判定 X>0 或 Y>0，再判定 Z>5，最后输出 Z', caption: '练习用程序流程示意' }]
    },
    {
      id: 'GK-018', module: 'computer-system', topic: '系统可靠性', difficulty: 3, points: ['computer-system|总线、I/O 与可靠性'],
      stem: '图中系统由三个部件并联部分与两个部件并联部分串联构成。若每个部件可靠度均为 R，该系统可靠度是（ ）。',
      options: ['1 减去 5 个部件都失效的概率', '两个并联可靠度的乘积', 'R 的 5 次方', '1 减去 R 的 5 次方'],
      answer: 1,
      explanation: '三个部件并联的可靠度为一减去三者全失效的概率，两个部件并联同理；两部分串联时系统可靠度等于两个并联可靠度相乘。',
      tags: ['看图', '计算'],
      kind: 'figure-choice',
      figures: [{ src: 'assets/img/real/2018-11/q4-reliab.webp', alt: '可靠性结构框图：三个部件并联后与两个部件并联串联', caption: '练习用系统可靠性结构示意' }]
    },
    {
      id: 'GK-019', module: 'os', topic: '段页式存储', difficulty: 2, points: ['os|存储管理'],
      stem: '图中 32 位段页式逻辑地址里，段号占 10 位、页号占 10 位，则页内地址占（ ）。',
      options: ['10 位', '11 位', '12 位', '14 位'],
      answer: 2,
      explanation: '32 位地址减去段号 10 位与页号 10 位，页内地址为 12 位，对应 4KB 页面大小。',
      tags: ['看图', '计算'],
      kind: 'figure-choice',
      figures: [{ src: 'assets/img/real/2022-11/q27-address.webp', alt: '段页式地址结构：31 至 22 位段号，21 至 12 位页号，11 至 0 位页内地址', caption: '练习用段页式地址结构示意' }]
    },
    {
      id: 'GK-020', module: 'ds-algorithm', topic: '贪心·最小生成树', difficulty: 2, points: ['ds-algorithm|图'],
      stem: '图中带权无向图里，权值最小的边是（ ）。',
      options: ['A-B', 'A-C', 'D-F', 'C-E'],
      answer: 1,
      explanation: '图中 A-C 边权值为 1，小于 D-F 的 2、C-E 的 4 与 A-B 的 8，是权值最小的边。',
      tags: ['看图'],
      kind: 'figure-choice',
      figures: [{ src: 'assets/img/real/2023-05/q64-mst.webp', alt: '无向带权图：A-B 8、A-C 1、A-D 5、B-C 5、B-E 3、C-D 5、C-E 4、C-F 4、D-F 2、E-F 9', caption: '练习用带权无向图示意' }]
    },
    {
      id: 'GK-021', module: 'oo-uml', topic: 'UML 类图', difficulty: 2, points: ['oo-uml|UML 图'],
      stem: '图中类 A 与类 B 存在关联，A 端多重度标注为 1。该标注表示（ ）。',
      options: ['一个 A 实例可关联任意多个 B 实例', '每个 B 实例恰好关联一个 A 实例', '系统中只能有一个 A 类', 'A 与 B 之间存在继承关系'],
      answer: 1,
      explanation: '关联端多重度描述相对端每个实例对应的本端实例数，A 端为 1 表示每个 B 实例恰好对应一个 A 实例。',
      tags: ['看图', '易错'],
      kind: 'figure-choice',
      figures: [{ src: 'assets/img/real/2019-11/q42-uml.webp', alt: 'UML 类图：类 A 与类 B 之间为关联关系，A 端多重度 1、B 端 4；类 B 自包含，两端多重度为 1 与 n', caption: '练习用 UML 类图示意' }]
    },
    {
      id: 'GK-022', module: 'oo-uml', topic: 'UML 状态图', difficulty: 2, points: ['oo-uml|UML 图'],
      stem: '图中复合状态 C 的子状态 B 标注了 entry/a-o，其含义是（ ）。',
      options: ['进入状态 B 时执行动作 a-o', '退出状态 B 时执行动作 a-o', '状态 B 持续期间反复执行 a-o', '状态 B 是初始状态'],
      answer: 0,
      explanation: 'UML 状态图中 entry 动作在进入该状态时执行一次，exit 动作在离开时执行一次，do 活动在状态内持续执行。',
      tags: ['看图', '必背'],
      kind: 'figure-choice',
      figures: [{ src: 'assets/img/real/2021-05/q42-state.webp', alt: '状态图：复合状态 C 含子状态 A（do/count、exit/++）和 B（entry/a-o、do/print、exit/a++）', caption: '练习用 UML 状态图示意' }]
    },
    {
      id: 'GK-023', module: 'programming-language', topic: '有限自动机', difficulty: 2, points: ['programming-language|文法与自动机'],
      stem: '图中 DFA 以 S0 为初态、S2 为终态。下列字符串中能被接受的是（ ）。',
      options: ['0', '1', '11', '10'],
      answer: 2,
      explanation: 'S0 读入 1 到 S1，S1 再读入 1 到终态 S2，故串 11 被接受；单个 0 停留在 S0、单个 1 停在 S1、10 回到 S0，均不被接受。',
      tags: ['看图'],
      kind: 'figure-choice',
      figures: [{ src: 'assets/img/real/2020-11/q50-dfa.webp', alt: '有限自动机：S0 为初态，读入 0 自环、读入 1 到 S1；S1 读入 0 回 S0、读入 1 到 S2；S2 为终态且对 0、1 均自环', caption: '练习用 DFA 状态转换示意' }]
    }
  ]);
})(window.RK);
