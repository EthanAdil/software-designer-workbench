/* 高频缺口考点补齐 —— 42 题（607 → 649）
 * 2026-12-01：按 docs/07 第八节 P1 清单（真题同考点≥3 题但模拟题无同名考点）逐点补自编题。
 * topic 与真题 module|topic 原文一致；points 沿用 57 个大纲要点键，不改动既有口径。
 * 答案位置 0/1/2/3 = 11/11/10/10；难度 1/2/3 = 13/21/8；新增题不打「概念」「记忆」标签。 */
(function (RK) {
  RK.registerQuestions([
    {
      id: 'GP-001', module: 'software-engineering', topic: '进度管理·活动图', difficulty: 2, points: ['software-engineering|维护与项目管理'],
      stem: '某项目的活动图（AOE 网）中，从起点到终点的最长路径长度为 18 天，该路径称为（ ）。',
      options: ['关键路径', '松弛路径', '最短路径', '平均路径'],
      answer: 0,
      explanation: 'AOE 网中从源点到汇点的最长路径决定项目的最短完成时间，称为关键路径；关键路径上的活动松弛时间为 0，延误会直接推迟工期。',
      tags: ['高频']
    },
    {
      id: 'GP-002', module: 'oo-uml', topic: '设计模式·桥接', difficulty: 2, points: ['oo-uml|设计模式（按目的分三类）'],
      stem: '需要把抽象与实现分离，使两者可独立变化。例如 Web 应用框架中的应用类型（博客、新闻、商店）与主题样式（浅色、深色）可自由组合，应采用的模式是（ ）。',
      options: ['适配器模式', '桥接模式', '装饰模式', '组合模式'],
      answer: 1,
      explanation: '桥接模式将抽象与实现解耦，使二者可独立扩展，用组合代替继承，避免应用类型与主题样式形成类 explosion。适配器解决接口不兼容，装饰动态叠加职责，组合描述树形结构。',
      tags: ['高频']
    },
    {
      id: 'GP-003', module: 'os', topic: '进程同步·PV 操作', difficulty: 2, points: ['os|进程管理'],
      stem: '用 PV 操作实现进程互斥时，信号量 S 初值为 1。若某进程执行 P(S) 后 S 变为 0，此时另一进程再执行 P(S) 将（ ）。',
      options: ['立即进入临界区', '使 S 变为负数后继续', '被阻塞并进入等待队列', '唤醒一个等待进程'],
      answer: 2,
      explanation: 'S 初值 1 表示临界区空闲。第一次 P(S) 后 S=0，该进程进入临界区；第二次 P(S) 使 S=-1，表示已有一个进程等待，执行该操作的进程被阻塞。V(S) 使 S 加 1，若 S≤0 则唤醒一个等待进程。',
      tags: ['易错']
    },
    {
      id: 'GP-004', module: 'software-engineering', topic: '白盒测试·McCabe', difficulty: 2, points: ['software-engineering|详细设计与复杂度'],
      stem: '采用 McCabe 度量法计算程序环路复杂度，若程序流程图中有判定节点 4 个、连通分量数为 1，则环路复杂度为（ ）。',
      options: ['3', '4', '6', '5'],
      answer: 3,
      explanation: '环路复杂度 V(G)=判定节点数+连通分量数=4+1=5，也可用边数-节点数+2 计算。环路复杂度给出达到基本路径覆盖所需的最少测试用例数。',
      tags: ['计算']
    },
    {
      id: 'GP-005', module: 'os', topic: '进程同步·前趋图', difficulty: 2, points: ['os|进程管理'],
      stem: '前趋图中若存在弧 P1→P2 和 P1→P3，表示（ ）。',
      options: ['P1 必须先于 P2 和 P3 完成', 'P2 与 P3 必须先于 P1 完成', 'P2 与 P3 之间必须互斥', '三个进程可任意并发执行'],
      answer: 0,
      explanation: '前趋图中的有向边表示偏序约束，弧尾结点必须先于弧头结点完成。P1→P2、P1→P3 意味着 P1 是 P2 和 P3 的前驱；P2 与 P3 之间没有直接约束，可并发。用 PV 实现时通常在 P1 结束时对相应信号量做 V，在 P2、P3 开头做 P。',
      tags: ['理解']
    },
    {
      id: 'GP-006', module: 'ds-algorithm', topic: '图的存储与遍历', difficulty: 2, points: ['ds-algorithm|图'],
      stem: '对有 n 个顶点、e 条边的无向图采用邻接矩阵存储，进行深度优先遍历的时间复杂度为（ ）。',
      options: ['O(n+e)', 'O(n²)', 'O(e)', 'O(n log n)'],
      answer: 1,
      explanation: '邻接矩阵为 n×n，DFS 每访问一个顶点都要扫描整行矩阵以寻找邻接点，共扫描 n 行，故为 O(n²)，与边数无关。邻接表存储时为 O(n+e)。',
      tags: ['计算']
    },
    {
      id: 'GP-007', module: 'english', topic: '低代码', difficulty: 1, points: ['english|高频题材'],
      stem: 'Low-code platforms mainly reduce development effort by ( ).',
      options: ['writing every module from scratch', 'removing all testing activities', 'using visual modeling and prebuilt components', 'replacing databases with spreadsheets'],
      answer: 2,
      explanation: '低代码平台通过可视化建模、拖拽组件与预置模板减少手工编码量，而非取消测试或用电子表格替代数据库。与之相对的无代码（no-code）面向业务人员，几乎不写代码。',
      tags: ['英语']
    },
    {
      id: 'GP-008', module: 'english', topic: '系统支持与运维（词汇）', difficulty: 1, points: ['english|高频题材'],
      stem: 'Before an information system can be ( ) into production, it must be operated and tested in a staging environment.',
      options: ['designed', 'coded', 'specified', 'deployed'],
      answer: 3,
      explanation: 'deploy into production 指把系统部署到生产环境；design、coding、specify 属于开发早期活动，与 staging environment 的语境不符。',
      tags: ['英语']
    },
    {
      id: 'GP-009', module: 'english', topic: 'LLM 与软件设计', difficulty: 1, points: ['english|高频题材'],
      stem: 'When large language models are used in software design, a key risk is that generated code may be ( ) and require human review.',
      options: ['plausible but incorrect', 'deterministic', 'always compilable', 'free of dependencies'],
      answer: 0,
      explanation: 'LLM 生成的代码常「看起来合理但实际错误」（plausible but incorrect），因此必须人工复核与测试；它不保证确定性、可编译或无依赖。',
      tags: ['英语']
    },
    {
      id: 'GP-010', module: 'oo-uml', topic: '多态', difficulty: 1, points: ['oo-uml|面向对象基础'],
      stem: '同一消息作用于不同类的对象时产生不同的行为，这种特性称为（ ）。',
      options: ['封装', '多态', '继承', '重载'],
      answer: 1,
      explanation: '多态指同一消息可调用不同类对象的方法，呈现不同行为，通常通过继承与动态绑定实现。重载是编译期静态绑定，封装隐藏内部实现，继承是代码复用机制。',
      tags: ['高频']
    },
    {
      id: 'GP-011', module: 'oo-uml', topic: 'UML 状态图', difficulty: 2, points: ['oo-uml|UML 图'],
      stem: '在 UML 状态图中，描述对象在某种条件下从一种状态改变到另一种状态的部件称为（ ）。',
      options: ['消息（message）', '关联（association）', '迁移（transition）', '用例（use case）'],
      answer: 2,
      explanation: '状态图由状态、迁移、事件和动作组成；迁移用带箭头的线表示，可标注事件与监护条件，描述状态之间的改变。消息属于顺序图或通信图，关联属于类图，用例属于用例图。',
      tags: ['理解']
    },
    {
      id: 'GP-012', module: 'software-engineering', topic: '软件质量模型', difficulty: 2, points: ['software-engineering|软件测试'],
      stem: '在 ISO/IEC 9126 质量模型中，「在规定条件下维持其性能水平的能力」所对应的质量特性是（ ）。',
      options: ['功能性', '易用性', '可维护性', '可靠性'],
      answer: 3,
      explanation: '可靠性包含成熟性、容错性、易恢复性等子特性，强调在规定时间和条件下维持性能水平。功能性关注是否满足需求，易用性关注学习与使用成本，可维护性关注修改的难易程度。',
      tags: ['高频']
    },
    {
      id: 'GP-013', module: 'computer-system', topic: '系统可靠性', difficulty: 3, points: ['computer-system|总线、I/O 与可靠性'],
      stem: '某系统由两个可靠度均为 R 的部件串联组成，则系统的可靠度为（ ）。',
      options: ['R²', '1-(1-R)²', '2R', 'R/2'],
      answer: 0,
      explanation: '串联系统要求所有部件都正常，可靠度为各部件可靠度之积 R×R=R²。并联系统只要有一个正常即可，可靠度为 1-(1-R)²。混淆串并联是本题最常见错误。',
      tags: ['计算', '易错']
    },
    {
      id: 'GP-014', module: 'database', topic: '关系代数与 SQL', difficulty: 2, points: ['database|关系代数与规范化'],
      stem: '关系代数表达式 π(A,C)(σ(B>10)(R)) 对应的 SQL 子句是（ ）。',
      options: ['SELECT A,C FROM R HAVING B>10', 'SELECT A,C FROM R WHERE B>10', 'SELECT B FROM R WHERE A,C>10', 'SELECT * FROM R WHERE B>10'],
      answer: 1,
      explanation: 'π 为投影，对应 SELECT 后的列；σ 为选择，对应 WHERE 条件。HAVING 用于分组后的过滤，不能替代选择运算；SELECT * 未做投影。',
      tags: ['计算']
    },
    {
      id: 'GP-015', module: 'ds-algorithm', topic: '贪心·区间覆盖', difficulty: 3, points: ['ds-algorithm|算法设计与复杂度'],
      stem: '用贪心算法在一条直线上放置最少的消防栓覆盖所有房子（每个消防栓覆盖范围固定），正确的贪心策略是（ ）。',
      options: ['把所有可选消防栓按结束时间（右端点）从早到晚排序后依次选取', '从最左未覆盖的房子出发，在所有能覆盖该房子的消防栓中选取右端点最远的', '把所有可选消防栓按开始时间从早到晚排序后依次选取', '按房子编号顺序，逐个为每个房子单独配置一个消防栓'],
      answer: 1,
      explanation: '区间覆盖的标准贪心：设 p 为当前最左未覆盖点，在所有满足左端点 ≤ p 的消防栓中选出右端点最大的一个，使覆盖向右延伸最远，再更新 p 重复上述过程，直到覆盖全部房子，此策略可证明得到最少消防栓数。按结束时间最早选取是"活动安排"问题的贪心策略，用于区间覆盖时可能错失更优解；按开始时间排序或逐个房子单独配置同样不能保证最优。',
      tags: ['算法']
    },
    {
      id: 'GP-016', module: 'oo-uml', topic: 'UML 序列图', difficulty: 1, points: ['oo-uml|UML 图'],
      stem: 'UML 顺序图（序列图）主要强调（ ）。',
      options: ['类的静态属性与方法', '系统的功能模块划分', '数据在存储中的物理布局', '对象之间消息传递的时间顺序'],
      answer: 3,
      explanation: '顺序图是交互图，纵轴为时间、横轴为对象，用生命线、消息箭头和激活条展示对象间消息的时间次序。类图描述静态结构，通信图强调对象间的组织关系而非时间顺序。',
      tags: ['高频']
    },
    {
      id: 'GP-017', module: 'standard-law', topic: '知识产权', difficulty: 2, points: ['standard-law|著作权'],
      stem: '著作权中，保护期不受限制的权利是（ ）。',
      options: ['署名权', '发表权', '复制权', '发行权'],
      answer: 0,
      explanation: '著作权中的署名权、修改权、保护作品完整权永久受保护；发表权与财产权（复制权、发行权等）有期限，一般为作者终生及死后 50 年。',
      tags: ['易错']
    },
    {
      id: 'GP-018', module: 'computer-system', topic: '程序计数器', difficulty: 1, points: ['computer-system|CPU 与体系结构'],
      stem: 'CPU 执行指令过程中，用于指示下一条将要执行指令地址的是（ ）。',
      options: ['指令寄存器 IR', '程序计数器 PC', '地址寄存器 AR', '累加器 AC'],
      answer: 1,
      explanation: '程序计数器 PC 保存下一条指令的地址，顺序执行时自动加 1，转移指令时装入目标地址。指令寄存器保存当前取出的指令，地址寄存器保存访存地址，累加器保存运算结果。',
      tags: ['必背']
    },
    {
      id: 'GP-019', module: 'computer-system', topic: '流水线', difficulty: 2, points: ['computer-system|性能指标'],
      stem: '流水线的吞吐率是指单位时间内流水线处理的任务数，当各段执行时间不等时，吞吐率是（ ）的倒数。',
      options: ['最快段执行时间', '各段平均执行时间', '最慢段执行时间', '所有段执行时间之和'],
      answer: 2,
      explanation: '流水线各段需同步，时钟周期由最慢段（瓶颈段）决定，故最大吞吐率为最慢段执行时间的倒数。平均或求和都不能反映瓶颈限制。',
      tags: ['计算']
    },
    {
      id: 'GP-020', module: 'computer-system', topic: '中断', difficulty: 2, points: ['computer-system|CPU 与体系结构'],
      stem: '中断向量提供的是（ ）。',
      options: ['被中断程序的断点地址', '中断源的优先级', '中断屏蔽字', '中断服务程序的入口地址'],
      answer: 3,
      explanation: '中断向量是中断服务程序入口地址（或指向入口的指针），CPU 响应中断后通过向量表找到对应服务程序。断点由硬件自动压栈保存，优先级与屏蔽字用于裁决。',
      tags: ['必背']
    },
    {
      id: 'GP-021', module: 'database', topic: '关系模式', difficulty: 3, points: ['database|关系代数与规范化'],
      stem: '设关系模式 R(A,B,C,D) 的函数依赖集 F={A→BC, B→D}，则属性集 A 关于 F 的闭包 A⁺ 为（ ）。',
      options: ['{A,B,C,D}', '{A,B,C}', '{A,B,D}', '{A,C,D}'],
      answer: 0,
      explanation: '由 A→BC 得 B、C；再由 B→D 得 D；故 A⁺={A,B,C,D}，A 是 R 的候选码。求闭包是判断候选码与范式的基础。',
      tags: ['计算']
    },
    {
      id: 'GP-022', module: 'database', topic: '自然连接', difficulty: 3, points: ['database|关系代数与规范化'],
      stem: '关系 R(A,B,C,D) 与 S(C,D,E) 进行自然连接，结果关系的属性列数为（ ）。',
      options: ['7', '5', '4', '6'],
      answer: 1,
      explanation: '自然连接按同名属性 C、D 等值连接并去掉重复列，结果属性为 A,B,C,D,E 共 5 列。若不去重则是 7 列，那是笛卡尔积加选择的结果。',
      tags: ['计算', '易错']
    },
    {
      id: 'GP-023', module: 'ds-algorithm', topic: '矩阵压缩存储', difficulty: 3, points: ['ds-algorithm|线性结构'],
      stem: '对 5 阶三对角矩阵按行压缩存储（只存主对角线及其相邻两条对角线上的元素），需要的存储单元数为（ ）。',
      options: ['15', '25', '13', '11'],
      answer: 2,
      explanation: '三对角矩阵首行和末行各 2 个元素，中间 n-2 行各 3 个，合计 2×2+3×(n-2)=3n-2。n=5 时为 13。若按 n²=25 存储则完全没有压缩。',
      tags: ['计算']
    },
    {
      id: 'GP-024', module: 'ds-algorithm', topic: '贪心·活动安排', difficulty: 2, points: ['ds-algorithm|算法设计与复杂度'],
      stem: '活动安排问题：从若干起止时间已知的活动中选择最多互不冲突的活动，经典贪心策略是（ ）。',
      options: ['按开始时间从早到晚选择', '按持续时间从短到长选择', '按活动编号顺序选择', '按结束时间从早到晚选择'],
      answer: 3,
      explanation: '按结束时间最早优先选择，可为后续活动留下最多时间，是最优贪心策略。按开始时间或最短时长选择都可能漏掉更多兼容活动。',
      tags: ['算法']
    },
    {
      id: 'GP-025', module: 'oo-uml', topic: '绑定', difficulty: 2, points: ['oo-uml|面向对象基础'],
      stem: '过程调用与响应调用所需的代码在编译时确定，这种绑定方式称为（ ）。',
      options: ['静态绑定', '动态绑定', '运行时绑定', '延迟绑定'],
      answer: 0,
      explanation: '编译时确定调用目标为静态绑定（早绑定）；运行时根据对象实际类型确定为动态绑定（晚绑定），是多态的实现基础。',
      tags: ['理解']
    },
    {
      id: 'GP-026', module: 'oo-uml', topic: '类与对象关系', difficulty: 1, points: ['oo-uml|面向对象分析与设计'],
      stem: '在面向对象分析中，「学生」是抽象概念，「张三」是具体个体；二者分别对应（ ）。',
      options: ['对象、类', '类、对象', '属性、方法', '接口、实现'],
      answer: 1,
      explanation: '类是具有相同属性和行为的对象的抽象描述，对象是类的实例。「学生」为类，「张三」为该类的一个实例对象。',
      tags: ['必背']
    },
    {
      id: 'GP-027', module: 'oo-uml', topic: '命令模式', difficulty: 2, points: ['oo-uml|设计模式（按目的分三类）'],
      stem: '「将一个请求封装为一个对象，从而可用不同请求对客户进行参数化，并支持撤销与排队」描述的是（ ）。',
      options: ['策略模式', '观察者模式', '命令模式', '工厂方法模式'],
      answer: 2,
      explanation: '命令模式把请求封装成命令对象，使发出请求的对象与执行请求的对象解耦，便于记录日志、撤销重做和排队。策略模式封装算法族，观察者用于发布订阅。',
      tags: ['高频']
    },
    {
      id: 'GP-028', module: 'oo-uml', topic: '中介者模式', difficulty: 2, points: ['oo-uml|设计模式（按目的分三类）'],
      stem: '多个对象之间存在复杂的多对多交互时，用一个中介对象封装对象间的交互，使对象不必显式相互引用，该模式是（ ）。',
      options: ['观察者模式', '代理模式', '外观模式', '中介者模式'],
      answer: 3,
      explanation: '中介者模式通过集中交互逻辑把网状依赖变为星形依赖，降低对象间耦合。观察者是一对多通知，代理控制访问，外观为子系统提供统一入口。',
      tags: ['理解']
    },
    {
      id: 'GP-029', module: 'oo-uml', topic: 'UML 通信图', difficulty: 2, points: ['oo-uml|UML 图'],
      stem: 'UML 通信图（协作图）主要强调（ ）。',
      options: ['对象间的组织关系与消息传递', '消息的时间先后顺序', '类的继承层次', '状态迁移条件'],
      answer: 0,
      explanation: '通信图强调参与交互的对象及其链接关系，消息用带序号的箭头标注以体现顺序；顺序图则更强调时间轴。两者都属交互图，可相互转换。',
      tags: ['易错']
    },
    {
      id: 'GP-030', module: 'oo-uml', topic: 'UML 协作图', difficulty: 1, points: ['oo-uml|UML 图'],
      stem: '在 UML 中，与顺序图同属交互图、但更侧重对象间链接关系的图是（ ）。',
      options: ['类图', '通信图（协作图）', '组件图', '部署图'],
      answer: 1,
      explanation: 'UML 2.0 把协作图称为通信图，与顺序图同属交互图；类图、组件图、部署图属于结构图，不描述消息交互。',
      tags: ['高频']
    },
    {
      id: 'GP-031', module: 'os', topic: '磁盘调度', difficulty: 3, points: ['os|文件与设备管理'],
      stem: '磁盘调度中，磁头从 15 号柱面出发，请求序列为 20、10、30、18。若采用最短移臂优先（SSTF）算法，下一个服务的请求是（ ）。',
      options: ['20', '10', '18', '30'],
      answer: 2,
      explanation: 'SSTF 每次选择与当前磁头位置距离最近的请求。从 15 出发，到 18 距离 3，到 20 距离 5，到 10 距离 5，到 30 距离 15，故先服务 18。SSTF 可能产生饥饿。',
      tags: ['计算']
    },
    {
      id: 'GP-032', module: 'os', topic: '文件系统·目录与路径', difficulty: 1, points: ['os|文件与设备管理'],
      stem: '在文件系统中，从根目录开始逐级写出到达某文件的完整路径称为（ ）。',
      options: ['相对路径', '工作路径', '逻辑路径', '绝对路径'],
      answer: 3,
      explanation: '绝对路径从根目录出发，唯一确定文件位置；相对路径从当前工作目录出发。两者组合可得到同一文件的全文件名。',
      tags: ['必背']
    },
    {
      id: 'GP-033', module: 'os', topic: 'PV 操作与前趋图', difficulty: 2, points: ['os|进程管理'],
      stem: '前趋图中 P1 是 P2 的直接前驱。用 PV 操作实现同步时，正确的做法是在（ ）。',
      options: ['P1 结束后执行 V，P2 开始前执行 P', 'P1 开始前执行 P，P2 结束后执行 V', 'P1 和 P2 开始前都执行 P', 'P1 和 P2 结束后都执行 V'],
      answer: 0,
      explanation: '前驱完成后用 V 唤醒后继，后继开始前用 P 等待前驱信号，信号量初值 0。顺序颠倒会导致无法同步或死锁。',
      tags: ['易错']
    },
    {
      id: 'GP-034', module: 'programming-language', topic: '正规式与 NFA', difficulty: 3, points: ['programming-language|文法与自动机'],
      stem: '正规式 a(b|c)* 描述的语言是（ ）。',
      options: ['包含至少一个 a 的字符串', '以 a 开头、后跟任意个 b 或 c 的字符串', '以 b 或 c 结尾的字符串', '仅含 a、b、c 且长度相等的字符串'],
      answer: 1,
      explanation: '连接表示顺序，星号表示前一个字符类可重复 0 次或多次，括号用于分组。故 a(b|c)* 是以 a 开头、其后为任意个 b 或 c 的串，包括单独的 a。',
      tags: ['计算']
    },
    {
      id: 'GP-035', module: 'programming-language', topic: 'python语言', difficulty: 1, points: ['programming-language|语言基础'],
      stem: '在 Python 中，用于获取对象类型的内置函数是（ ）。',
      options: ['typeof()', 'gettype()', 'type()', 'classof()'],
      answer: 2,
      explanation: 'Python 用 type(obj) 返回对象类型，isinstance(obj, cls) 判断是否为某类实例。其他三个不是 Python 内置函数。',
      tags: ['必背']
    },
    {
      id: 'GP-036', module: 'security', topic: '计算机病毒', difficulty: 1, points: ['security|网络攻击与防护'],
      stem: '计算机病毒区别于一般程序的最本质特征是（ ）。',
      options: ['运行速度快', '占用内存大', '由高级语言编写', '自我复制与传播能力'],
      answer: 3,
      explanation: '病毒通过自我复制并附着到其他程序或文档中传播，这是其本质特征；木马侧重远程控制，蠕虫可独立传播。运行速度、内存占用、实现语言都不是判据。',
      tags: ['高频']
    },
    {
      id: 'GP-037', module: 'software-engineering', topic: '结构化分析', difficulty: 1, points: ['software-engineering|需求工程'],
      stem: '结构化分析方法中，数据流图（DFD）中的数据流表示（ ）。',
      options: ['数据的流向', '数据存储的物理位置', '模块的调用关系', '程序的控制流'],
      answer: 0,
      explanation: 'DFD 用数据流、加工、数据存储和外部实体描述系统逻辑功能，箭头表示数据流向；不涉及物理实现、模块调用或控制流。数据字典对各元素作定义。',
      tags: ['必背']
    },
    {
      id: 'GP-038', module: 'software-engineering', topic: '模块耦合', difficulty: 2, points: ['software-engineering|结构化设计（耦合与内聚）'],
      stem: '模块 A 直接转入模块 B 内部执行其部分代码，这种耦合属于（ ）。',
      options: ['数据耦合', '内容耦合', '标记耦合', '控制耦合'],
      answer: 1,
      explanation: '内容耦合指一个模块直接访问另一模块内部数据或转入其内部执行，耦合度最高、最应避免。数据耦合仅传递简单数据，标记耦合传递数据结构，控制耦合传递控制信息。',
      tags: ['高频']
    },
    {
      id: 'GP-039', module: 'software-engineering', topic: '软件可维护性', difficulty: 3, points: ['software-engineering|维护与项目管理'],
      stem: '用 MTTF（平均无故障时间）与 MTTR（平均修复时间）表示，软件可用性通常计算为（ ）。',
      options: ['MTTR/(MTTF+MTTR)', 'MTTF/MTTR', 'MTTF/(MTTF+MTTR)', 'MTTF+MTTR'],
      answer: 2,
      explanation: '可用性 = MTTF/(MTTF+MTTR)，即可工作时间占总时间的比例。把分子分母颠倒得到的是不可用性。',
      tags: ['计算', '易错']
    },
    {
      id: 'GP-040', module: 'software-engineering', topic: '软件维护类型', difficulty: 3, points: ['software-engineering|维护与项目管理'],
      stem: '因外部环境或数据格式发生变化而对软件进行的修改，属于（ ）维护。',
      options: ['改正性', '完善性', '预防性', '适应性'],
      answer: 3,
      explanation: '适应性维护是为适应变化的运行环境（如数据格式、操作系统、法规）而修改；改正性针对错误，完善性针对功能扩充与性能改进，预防性为提高可维护性。',
      tags: ['高频']
    },
    {
      id: 'GP-041', module: 'software-engineering', topic: '软件文档', difficulty: 3, points: ['software-engineering|维护与项目管理'],
      stem: '在系统规划与系统分析阶段，用户与系统分析人员交流主要使用的文档是（ ）。',
      options: ['可行性研究报告与需求说明书', '详细设计说明书', '源程序清单', '测试报告'],
      answer: 0,
      explanation: '规划阶段产出可行性研究报告，分析阶段产出需求规格说明书，都是用户与分析人员沟通的依据。详细设计、源程序、测试报告属于后续开发阶段的产物。',
      tags: ['理解']
    },
    {
      id: 'GP-042', module: 'software-engineering', topic: '项目风险', difficulty: 3, points: ['software-engineering|维护与项目管理'],
      stem: '下列情形中，属于软件项目风险的是（ ）。',
      options: ['系统采用面向对象方法开发', '关键开发人员可能在项目中途离职', '项目使用版本管理工具', '需求说明书已通过评审'],
      answer: 1,
      explanation: '风险是不确定且会造成损失的事件，关键人员流失是典型项目风险。采用某种开发方法、使用工具、通过评审都不属于风险事件。',
      tags: ['理解']
    }
  ]);
})(window.RK);
