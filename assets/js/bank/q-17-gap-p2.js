/* 次高频缺口考点补齐 —— 49 题（649 → 698）
 * 2026-12-01：按 docs/07 第八节 P2 清单（真题同考点 2 题但模拟题无同名考点）逐点补自编题。
 * topic 与真题 module|topic 原文一致；points 沿用 57 个大纲要点键，不改动既有口径。
 * 答案位置 0/1/2/3 = 13/12/12/12；不打「概念」「记忆」标签。 */
(function (RK) {
  RK.registerQuestions([
    {
      id: 'GP-043', module: 'computer-system', topic: '浮点数表示', difficulty: 2, points: ['computer-system|数据表示与运算'],
      stem: '对于阶码位数相同、尾数位数不同的两种浮点数格式，在其它规定相同的情况下，尾数较长的格式（ ）。',
      options: ['表示范围不变、精度更高', '表示范围更大、精度不变', '表示范围更小、精度更低', '范围与精度都不变'],
      answer: 0,
      explanation: '阶码位数决定可表示的指数范围，尾数位数决定有效数字位数（精度）。尾数变长而阶码不变时，数值范围不变，精度提高。',
      tags: ['理解']
    },
    {
      id: 'GP-044', module: 'computer-system', topic: '内存编址与芯片数', difficulty: 2, points: ['computer-system|存储系统'],
      stem: '内存按字节编址，地址从 A0000H 到 CFFFFH，该地址空间共（ ）字节。',
      options: ['131072', '196608', '163840', '262144'],
      answer: 1,
      explanation: '末地址减首地址再加 1：CFFFFH−A0000H+1=30000H=3×16⁴=196608 字节（192KB）。若用 64K×8bit 芯片则需 3 片。',
      tags: ['计算']
    },
    {
      id: 'GP-045', module: 'computer-system', topic: '校验码·海明码', difficulty: 3, points: ['computer-system|数据表示与运算'],
      stem: '对 32 位信息位采用海明码纠错，至少需要的校验位数为（ ）。',
      options: ['5', '7', '6', '8'],
      answer: 2,
      explanation: '海明码需满足 2^k ≥ n+k+1。n=32 时 k=6 得 64≥39 成立，k=5 得 32≥38 不成立，故至少需要 6 位校验位。',
      tags: ['计算']
    },
    {
      id: 'GP-046', module: 'computer-system', topic: '中断·保存现场', difficulty: 1, points: ['computer-system|CPU 与体系结构'],
      stem: 'CPU 响应中断时保存现场，其主要目的是（ ）。',
      options: ['提高中断响应速度', '扩大中断嵌套层数', '改变中断优先级', '保证中断返回后原程序继续执行'],
      answer: 3,
      explanation: '现场包括 PC、状态寄存器和通用寄存器等。保存它们是为了在中断服务结束后恢复原程序状态，使原程序从断点处正确继续执行。',
      tags: ['必背']
    },
    {
      id: 'GP-047', module: 'computer-system', topic: 'CPU 组成', difficulty: 1, points: ['computer-system|CPU 与体系结构'],
      stem: 'CPU 的基本组成部件不包括（ ）。',
      options: ['硬盘控制器', '程序计数器', '指令译码器', '算术逻辑单元'],
      answer: 0,
      explanation: 'CPU 由运算器（ALU）、控制器（PC、IR、译码器、时序部件）和寄存器组组成。硬盘控制器属于 I/O 接口部件，不在 CPU 内部。',
      tags: ['必背']
    },
    {
      id: 'GP-048', module: 'computer-system', topic: 'I/O 控制方式', difficulty: 2, points: ['computer-system|总线、I/O 与可靠性'],
      stem: '在微型计算机中，管理键盘最适合的 I/O 控制方式是（ ）。',
      options: ['DMA 方式', '中断方式', '程序查询方式', '通道方式'],
      answer: 1,
      explanation: '键盘输入随机且数据量小，中断方式既避免查询等待浪费 CPU，又不像 DMA 或通道那样需要复杂硬件，最适合低速随机设备。',
      tags: ['高频']
    },
    {
      id: 'GP-049', module: 'computer-system', topic: 'RISC 与 CISC', difficulty: 2, points: ['computer-system|CPU 与体系结构'],
      stem: '关于 RISC 与 CISC，下列叙述正确的是（ ）。',
      options: ['RISC 指令数量多且长度可变', 'CISC 采用大量通用寄存器且指令定长', 'RISC 指令种类少、格式规整，多数指令一个周期完成', 'RISC 几乎不使用流水线'],
      answer: 2,
      explanation: 'RISC 精简指令、格式规整、多为单周期并大量使用寄存器与流水线；CISC 指令丰富、长度可变、寻址方式多，常需多周期。',
      tags: ['理解']
    },
    {
      id: 'GP-050', module: 'database', topic: '分布式数据库', difficulty: 2, points: ['database|数据库体系结构'],
      stem: '分布式数据库中，某场地故障时系统可用其它场地的副本继续服务而不致整体瘫痪，这称为（ ）。',
      options: ['数据独立性', '位置透明性', '逻辑完整性', '可用性'],
      answer: 3,
      explanation: '副本冗余使单点故障不影响整体服务，体现分布式数据库的可用性。位置透明性指用户不必知道数据存放场地，数据独立性指程序与数据结构分离。',
      tags: ['理解']
    },
    {
      id: 'GP-051', module: 'database', topic: '函数依赖与范式', difficulty: 2, points: ['database|关系代数与规范化'],
      stem: '关系模式 R(A,B,C) 满足 F={A→B, B→C}，则属性集 A 关于 F 的闭包 A⁺ 为（ ）。',
      options: ['{A,B,C}', '{A,B}', '{A,C}', '{B,C}'],
      answer: 0,
      explanation: '由 A→B 得 B，再由 B→C 得 C，故 A⁺={A,B,C}，A 可决定所有属性，是候选码。闭包计算是判断候选码与范式的基础。',
      tags: ['计算']
    },
    {
      id: 'GP-052', module: 'database', topic: '三级模式结构', difficulty: 1, points: ['database|数据库体系结构'],
      stem: '数据库三级模式结构中，描述全体数据的逻辑结构和特征、与具体应用无关的是（ ）。',
      options: ['外模式', '模式', '内模式', '存储模式'],
      answer: 1,
      explanation: '模式（概念模式）描述数据库全体数据的逻辑结构，是全局视角；外模式是用户视角，内模式描述物理存储。聚簇索引改变的是内模式。',
      tags: ['必背']
    },
    {
      id: 'GP-053', module: 'database', topic: 'SQL·视图', difficulty: 2, points: ['database|SQL'],
      stem: '关于 SQL 中的视图，下列叙述正确的是（ ）。',
      options: ['视图一定可以更新', '视图占用与基表相同的存储空间', '视图是虚表，其内容由查询定义', '视图不能出现在 FROM 子句中'],
      answer: 2,
      explanation: '视图是由 SELECT 定义的虚表，本身不存储数据；只有满足特定条件的视图才可更新。视图可以像基表一样出现在查询中。',
      tags: ['理解']
    },
    {
      id: 'GP-054', module: 'ds-algorithm', topic: '堆', difficulty: 2, points: ['ds-algorithm|树与二叉树'],
      stem: '下列序列中，满足大顶堆（最大堆）条件的是（ ）。',
      options: ['(1,3,2,8,7,5,6,4)', '(2,8,7,1,3,5,6,4)', '(9,5,6,2,3,1,4,7)', '(9,7,6,4,5,3,2,1)'],
      answer: 3,
      explanation: '大顶堆要求任一结点不小于其左右孩子。序列 (9,7,6,4,5,3,2,1) 按层序逐项检查均满足；其余序列存在父结点小于孩子的情况。',
      tags: ['理解']
    },
    {
      id: 'GP-055', module: 'ds-algorithm', topic: '二叉树高度', difficulty: 1, points: ['ds-algorithm|树与二叉树'],
      stem: '当二叉树结点数确定时，高度最小的二叉树是（ ）。',
      options: ['完全二叉树', '每个结点只有右孩子的树', '每个结点只有左孩子的树', '只有根结点的树'],
      answer: 0,
      explanation: '完全二叉树按层从左到右填充，使结点尽可能集中在浅层，因此结点数固定时高度最小，为 ⌊log₂n⌋+1；单支树高度最大为 n。',
      tags: ['必背']
    },
    {
      id: 'GP-056', module: 'ds-algorithm', topic: '二分查找', difficulty: 1, points: ['ds-algorithm|查找'],
      stem: '在长度为 n 的有序顺序表上进行二分查找，最坏情况下的比较次数约为（ ）。',
      options: ['O(n)', 'O(log₂n)', 'O(n log n)', 'O(1)'],
      answer: 1,
      explanation: '二分查找每次把查找区间缩小一半，最坏比较次数为 ⌊log₂n⌋+1，时间复杂度 O(log₂n)，前提是顺序存储且有序。',
      tags: ['计算']
    },
    {
      id: 'GP-057', module: 'ds-algorithm', topic: '哈夫曼编码', difficulty: 2, points: ['ds-algorithm|树与二叉树'],
      stem: '构造哈夫曼树时，带权路径长度 WPL 的计算依据是（ ）。',
      options: ['各字符编码长度的算术平均', '固定长度编码的总位数', '各字符频率与其码长乘积之和', '哈夫曼树的结点总数'],
      answer: 2,
      explanation: 'WPL=Σ(字符频率×该字符码长)，即哈夫曼树的带权路径长度，反映压缩后的总码长；算法让高频字符码长更短以最小化 WPL。',
      tags: ['计算']
    },
    {
      id: 'GP-058', module: 'ds-algorithm', topic: '双端队列', difficulty: 2, points: ['ds-algorithm|线性结构'],
      stem: '若双端队列规定从 A 端入队的元素必须从 A 端出队、从 B 端入队的元素必须从 B 端出队，则该结构等价于（ ）。',
      options: ['一个先进先出队列', '一个循环队列', '一个最小堆', '两个共享栈底的栈'],
      answer: 3,
      explanation: 'A 端入 A 端出符合后进先出，B 端入 B 端出同样符合后进先出，因此整体等价于两个栈底相连的栈；只有允许异端出入时才可能构成队列语义。',
      tags: ['理解']
    },
    {
      id: 'GP-059', module: 'ds-algorithm', topic: '贪心·最小生成树', difficulty: 2, points: ['ds-algorithm|图'],
      stem: 'Kruskal 算法求最小生成树时，每次选择（ ）。',
      options: ['当前未选边中权值最小且不构成回路的边', '当前权值最大的边', '距已选顶点最近的顶点', '任意一条未选边'],
      answer: 0,
      explanation: 'Kruskal 按权值递增排序所有边，依次选取不构成回路的边直到选出 n-1 条，属于贪心策略；Prim 则从顶点出发每次选最近的邻接顶点。',
      tags: ['算法']
    },
    {
      id: 'GP-060', module: 'ds-algorithm', topic: '贪心算法', difficulty: 2, points: ['ds-algorithm|算法设计与复杂度'],
      stem: '下列问题中，用贪心算法能保证求得最优解的是（ ）。',
      options: ['0/1 背包问题', '最小生成树问题', '旅行售货员问题', '所有 NP 完全问题'],
      answer: 1,
      explanation: '最小生成树（Kruskal/Prim）、哈夫曼编码、活动安排等满足贪心选择性质与最优子结构，贪心可得最优解；0/1 背包与旅行售货员问题不能保证。',
      tags: ['理解']
    },
    {
      id: 'GP-061', module: 'ds-algorithm', topic: '栈·单链表', difficulty: 2, points: ['ds-algorithm|线性结构'],
      stem: '用不带头结点的单链表实现栈，并以头指针作为栈顶指针，则入栈和出栈操作分别在（ ）进行。',
      options: ['表尾、表尾', '表尾、表头', '表头、表头', '表头、表尾'],
      answer: 2,
      explanation: '以头指针为栈顶时，入栈即在表头插入，出栈即从表头删除，两者都是 O(1)。若在表尾操作则需查找前驱，退化为 O(n)。',
      tags: ['理解']
    },
    {
      id: 'GP-062', module: 'ds-algorithm', topic: 'Huffman 编码', difficulty: 1, points: ['ds-algorithm|树与二叉树'],
      stem: '哈夫曼编码属于（ ）。',
      options: ['定长编码', '有损压缩编码', '纠错编码', '前缀编码（无损压缩）'],
      answer: 3,
      explanation: '哈夫曼编码是变长前缀编码，任一字符编码都不是另一字符编码的前缀，可无歧义解码，属无损压缩；它既非定长编码，也非纠错码。',
      tags: ['必背']
    },
    {
      id: 'GP-063', module: 'network', topic: '电子邮件协议', difficulty: 1, points: ['network|应用层与网络管理'],
      stem: '下列协议中，不用于电子邮件收发的是（ ）。',
      options: ['FTP', 'SMTP', 'POP3', 'IMAP'],
      answer: 0,
      explanation: 'SMTP 用于发送邮件，POP3 与 IMAP 用于接收邮件；FTP 用于文件传输，不是邮件协议。',
      tags: ['必背']
    },
    {
      id: 'GP-064', module: 'network', topic: '邮件协议', difficulty: 1, points: ['network|应用层与网络管理'],
      stem: '客户机从 POP3 服务器下载邮件时，默认使用的 TCP 端口是（ ）。',
      options: ['25', '110', '143', '80'],
      answer: 1,
      explanation: 'SMTP 用 25，POP3 用 110，IMAP 用 143，HTTP 用 80。邮件三大协议的默认端口是常考点。',
      tags: ['必背']
    },
    {
      id: 'GP-065', module: 'network', topic: 'TCP/IP 与 OSI 分层', difficulty: 1, points: ['network|分层模型'],
      stem: '在 TCP/IP 网络中负责建立可靠连接、在 OSI/RM 中对应传输层的功能位于（ ）。',
      options: ['网络接口层', '网络层', '传输层', '应用层'],
      answer: 2,
      explanation: 'TCP 提供面向连接的可靠传输，对应 OSI 传输层；IP 位于网络层，提供无连接的尽力交付服务。',
      tags: ['必背']
    },
    {
      id: 'GP-066', module: 'network', topic: 'URL 与域名', difficulty: 1, points: ['network|应用层与网络管理'],
      stem: '在 URL「http://www.example.com.cn/channel/index.htm」中，「www.example.com.cn」表示（ ）。',
      options: ['协议类型', '文件路径', '端口号', '主机名（域名）'],
      answer: 3,
      explanation: 'URL 由协议、主机名、可选端口和路径组成。www.example.com.cn 是主机名，/channel/index.htm 是路径，http 是协议。',
      tags: ['必背']
    },
    {
      id: 'GP-067', module: 'oo-uml', topic: '继承', difficulty: 1, points: ['oo-uml|面向对象基础'],
      stem: '面向对象方法中，继承机制的主要作用是（ ）。',
      options: ['实现代码复用并支持多态', '隐藏对象内部实现', '描述对象之间的消息传递', '定义系统的功能模块'],
      answer: 0,
      explanation: '继承让子类自动拥有父类的属性和方法，实现代码复用，并为多态（动态绑定）提供基础。封装隐藏实现，消息传递属于交互建模。',
      tags: ['必背']
    },
    {
      id: 'GP-068', module: 'oo-uml', topic: '设计模式·原型', difficulty: 2, points: ['oo-uml|设计模式（按目的分三类）'],
      stem: '需要以已有对象为模板，通过复制生成多个相似但细节不同的对象（如简历中的工作经历），应采用的模式是（ ）。',
      options: ['工厂方法模式', '原型模式', '单例模式', '适配器模式'],
      answer: 1,
      explanation: '原型模式通过克隆已有对象创建新对象，避免重复初始化与大量相似子类，适合对象差异只在少量属性的场景。',
      tags: ['高频']
    },
    {
      id: 'GP-069', module: 'oo-uml', topic: 'UML 活动图', difficulty: 1, points: ['oo-uml|UML 图'],
      stem: 'UML 活动图主要用于建模（ ）。',
      options: ['对象的静态结构', '类之间的继承关系', '业务流程中的活动、分支与并发', '对象间消息的时间顺序'],
      answer: 2,
      explanation: '活动图描述系统的动态行为，展示活动、判定分支、并发分叉与汇合，适合建模业务流程；类图描述静态结构，顺序图强调消息时间顺序。',
      tags: ['理解']
    },
    {
      id: 'GP-070', module: 'oo-uml', topic: 'UML 类图', difficulty: 2, points: ['oo-uml|UML 图'],
      stem: 'UML 类图中，表示整体与部分关系且部分可独立存在的关联是（ ）。',
      options: ['泛化', '实现', '依赖', '聚合'],
      answer: 3,
      explanation: '聚合表示弱的整体-部分关系，部分可脱离整体存在；组合是强整体-部分，部分随整体消亡；泛化是继承，实现是接口实现，依赖是使用关系。',
      tags: ['易错']
    },
    {
      id: 'GP-071', module: 'os', topic: '磁盘存取时间', difficulty: 1, points: ['os|文件与设备管理'],
      stem: '磁盘访问一次数据所需时间通常不包括（ ）。',
      options: ['CPU 指令译码时间', '寻道时间', '旋转延迟', '数据传输时间'],
      answer: 0,
      explanation: '磁盘存取时间 = 寻道时间 + 旋转延迟 + 数据传输时间，均属机械与传输开销；CPU 指令译码属于处理器内部操作。',
      tags: ['必背']
    },
    {
      id: 'GP-072', module: 'os', topic: '进程状态转换', difficulty: 1, points: ['os|进程管理'],
      stem: '进程由阻塞态转换为就绪态，通常是由于（ ）。',
      options: ['时间片用完', '所等待的事件已经发生', '被调度程序选中', '创建了新进程'],
      answer: 1,
      explanation: '等待的事件（如 I/O 完成）发生后，进程从阻塞态进入就绪态；时间片用完是运行态→就绪态，被调度选中是就绪态→运行态。',
      tags: ['必背']
    },
    {
      id: 'GP-073', module: 'os', topic: '文件管理·位示图', difficulty: 2, points: ['os|文件与设备管理'],
      stem: '文件系统采用位示图管理磁盘空闲块，若字长为 32 位、磁盘共有 32768 个物理块，则位示图至少占用（ ）个字。',
      options: ['256', '512', '1024', '2048'],
      answer: 2,
      explanation: '每个物理块对应 1 个二进制位，32768 块需 32768 位；按每字 32 位计算，共需 32768/32=1024 个字。',
      tags: ['计算']
    },
    {
      id: 'GP-074', module: 'programming-language', topic: '编译过程·语法分析', difficulty: 1, points: ['programming-language|编译过程'],
      stem: '编译程序中，主要任务是检查源程序语句结构是否合法的是（ ）阶段。',
      options: ['词法分析', '语义分析', '代码生成', '语法分析'],
      answer: 3,
      explanation: '词法分析识别单词，语法分析检查句子结构是否符合文法，语义分析检查类型等语义约束，代码生成产生目标代码。',
      tags: ['必背']
    },
    {
      id: 'GP-075', module: 'programming-language', topic: '符号表', difficulty: 1, points: ['programming-language|编译过程'],
      stem: '编译过程中用于记录源程序中各符号的类型、作用域等属性，以辅助语义检查与代码生成的数据结构是（ ）。',
      options: ['符号表', '语法树', '中间代码队列', '常量池'],
      answer: 0,
      explanation: '符号表在编译各阶段被不断查询和更新，保存标识符的名字、类型、作用域、地址等信息；语法树描述结构，常量池只保存常量。',
      tags: ['必背']
    },
    {
      id: 'GP-076', module: 'programming-language', topic: 'Python 列表', difficulty: 2, points: ['programming-language|语言基础'],
      stem: '执行 x=[1,2,3]; x.append([4,5]) 后，列表 x 为（ ）。',
      options: ['[1,2,3,4,5]', '[1,2,3,[4,5]]', '[1,2,3]', '[[4,5]]'],
      answer: 1,
      explanation: 'append 把参数作为单个元素追加，因此列表变成含 4 个元素、最后一个是子列表 [4,5]；若用 extend 才会展开成 [1,2,3,4,5]。',
      tags: ['易错']
    },
    {
      id: 'GP-077', module: 'security', topic: '报文摘要', difficulty: 1, points: ['security|认证与签名'],
      stem: '使用报文摘要算法的主要目的是（ ）。',
      options: ['加密报文内容', '压缩存储空间', '验证报文完整性', '提高传输速率'],
      answer: 2,
      explanation: '报文摘要（如 MD5、SHA）生成固定长度散列值，用于检测数据是否被篡改，即验证完整性；它不可逆，不是加密，也不用于提速。',
      tags: ['必背']
    },
    {
      id: 'GP-078', module: 'security', topic: '防火墙', difficulty: 2, points: ['security|网络攻击与防护'],
      stem: '能够对应用层通信数据流进行监控和过滤的防火墙是（ ）。',
      options: ['包过滤防火墙', '状态检测防火墙', '电路级网关', '应用层网关（代理防火墙）'],
      answer: 3,
      explanation: '应用层网关工作在 OSI 应用层，可理解并过滤应用层协议内容；包过滤只看 IP 与端口，状态检测跟踪连接状态，都无法深入应用层语义。',
      tags: ['理解']
    },
    {
      id: 'GP-079', module: 'security', topic: '哈希算法·MD5', difficulty: 1, points: ['security|密码学基础'],
      stem: 'MD5 算法对任意长度输入产生的摘要长度为（ ）位。',
      options: ['128', '64', '160', '256'],
      answer: 0,
      explanation: 'MD5 输出 128 位（16 字节）摘要；SHA-1 为 160 位，SHA-256 为 256 位。MD5 已被证明存在碰撞，不适合高安全要求场景。',
      tags: ['必背']
    },
    {
      id: 'GP-080', module: 'software-engineering', topic: '白盒测试·路径覆盖', difficulty: 2, points: ['software-engineering|软件测试'],
      stem: '白盒测试中的路径覆盖是指（ ）。',
      options: ['每个判定至少取一次真和假', '程序中每条可能路径都至少执行一次', '每条语句至少执行一次', '每个条件的所有组合至少出现一次'],
      answer: 1,
      explanation: '路径覆盖要求覆盖程序中所有可能路径，是最强的逻辑覆盖；语句覆盖最弱，判定覆盖只覆盖判定的真假分支，条件组合覆盖针对条件取值组合。',
      tags: ['理解']
    },
    {
      id: 'GP-081', module: 'software-engineering', topic: '风险管理', difficulty: 2, points: ['software-engineering|维护与项目管理'],
      stem: '关于软件项目风险管理，下列叙述不正确的是（ ）。',
      options: ['风险识别应贯穿项目全过程', '风险通常具有不确定性和损失性', '风险一旦识别就必须立即消除全部风险', '风险可通过规避、转移、减轻等方式应对'],
      answer: 2,
      explanation: '风险只能管理与缓解，不可能全部立即消除；识别、分析、规划应对、监控是标准流程。规避、转移、减轻、接受都是常见应对策略。',
      tags: ['理解']
    },
    {
      id: 'GP-082', module: 'software-engineering', topic: '甘特图', difficulty: 2, points: ['software-engineering|维护与项目管理'],
      stem: '关于甘特图，下列叙述不正确的是（ ）。',
      options: ['用横条表示任务的起止时间', '能直观显示任务进度', '便于查看任务的时间安排', '能清晰表达任务之间的复杂依赖关系'],
      answer: 3,
      explanation: '甘特图擅长展示任务时间安排与进度，但难以清晰表达复杂的前后依赖关系；网络图更适合表达依赖关系与关键路径。',
      tags: ['理解']
    },
    {
      id: 'GP-083', module: 'software-engineering', topic: '过程改进·CMMI', difficulty: 3, points: ['software-engineering|开发模型'],
      stem: 'CMMI 连续式模型中，使用量化（统计学）手段管理过程的能力等级是（ ）。',
      options: ['4 级（定量管理）', '2 级（已管理）', '3 级（已定义）', '1 级（已执行）'],
      answer: 0,
      explanation: 'CMMI 连续式能力等级 4 为「定量管理」，使用统计与量化手段管理过程；3 级为已定义，2 级为已管理，5 级为持续优化。',
      tags: ['必背']
    },
    {
      id: 'GP-084', module: 'software-engineering', topic: '螺旋模型', difficulty: 2, points: ['software-engineering|开发模型'],
      stem: '关于螺旋模型，下列叙述不正确的是（ ）。',
      options: ['强调风险分析', '适合需求明确且风险较低的小型项目', '每一圈包含制定计划、风险分析、实施工程和客户评估', '结合了原型与瀑布模型的特点'],
      answer: 1,
      explanation: '螺旋模型以风险分析为核心，适合大型、高风险项目；对需求明确、风险低的小型项目反而显得开销过大。',
      tags: ['理解']
    },
    {
      id: 'GP-085', module: 'software-engineering', topic: '模块设计', difficulty: 2, points: ['software-engineering|结构化设计（耦合与内聚）'],
      stem: '下列关于模块设计的叙述中，不正确的是（ ）。',
      options: ['模块应具有高内聚、低耦合', '模块规模应适中', '模块之间耦合度越高越好', '模块的作用域应在控制域之内'],
      answer: 2,
      explanation: '模块设计追求高内聚低耦合，耦合越高独立性越差、越难维护。模块规模适中、作用域落在控制域内都是良好的启发式设计原则。',
      tags: ['理解']
    },
    {
      id: 'GP-086', module: 'software-engineering', topic: '软件设计原则', difficulty: 2, points: ['software-engineering|结构化设计（耦合与内聚）'],
      stem: '关于软件设计原则，下列叙述不正确的是（ ）。',
      options: ['抽象与逐步求精有助于控制复杂度', '信息隐藏有利于降低模块间耦合', '模块独立性可用内聚与耦合度量', '设计应追求每个模块尽可能多地承担功能'],
      answer: 3,
      explanation: '模块应职责单一、功能适中；让模块承担过多功能会降低内聚、增加耦合。抽象、逐步求精、信息隐藏与高内聚低耦合都是核心设计原则。',
      tags: ['理解']
    },
    {
      id: 'GP-087', module: 'software-engineering', topic: '系统测试目标', difficulty: 2, points: ['software-engineering|软件测试'],
      stem: '软件测试中的系统测试，其主要测试目标来自于（ ）阶段。',
      options: ['需求分析', '详细设计', '编码', '单元测试'],
      answer: 0,
      explanation: '系统测试验证系统是否满足需求规格说明书中规定的功能与非功能要求，因此测试目标来自需求分析阶段；单元测试依据详细设计，集成测试依据概要设计。',
      tags: ['必背']
    },
    {
      id: 'GP-088', module: 'software-engineering', topic: '原型模型', difficulty: 1, points: ['software-engineering|开发模型'],
      stem: '用户希望系统尽快投入使用，并在使用过程中不断完善功能，最适宜采用的软件过程模型是（ ）。',
      options: ['瀑布模型', '原型模型', '螺旋模型', 'V 模型'],
      answer: 1,
      explanation: '原型模型先快速构建可运行原型交付用户试用，根据反馈迭代完善，适合需求不明确、希望尽早使用的场景。瀑布与 V 模型要求需求明确。',
      tags: ['高频']
    },
    {
      id: 'GP-089', module: 'standard-law', topic: '软件著作权归属', difficulty: 2, points: ['standard-law|著作权'],
      stem: '软件设计师李工在职期间按公司规定完成软件开发并申请著作权，该软件的著作权（ ）。',
      options: ['归李工个人所有', '归公司与李工共有', '归公司所有', '进入公有领域'],
      answer: 2,
      explanation: '公民为完成法人工作任务所开发的软件，著作权由法人享有（职务作品），作者享有署名权。除非另有约定，公司作为著作权人。',
      tags: ['易错']
    },
    {
      id: 'GP-090', module: 'standard-law', topic: '委托开发著作权', difficulty: 3, points: ['standard-law|著作权'],
      stem: '甲接受乙公司委托开发软件，合同未约定著作权归属，则该软件的著作权（ ）。',
      options: ['必然归委托方乙公司', '必然归双方共有', '自动进入公有领域', '合同未约定时归受托人甲'],
      answer: 3,
      explanation: '委托开发的著作权归属由合同约定；合同未明确约定时，著作权属于受托人。这与职务作品不同，后者通常归单位所有。',
      tags: ['易错']
    },
    {
      id: 'GP-091', module: 'standard-law', topic: '知识产权保护期', difficulty: 2, points: ['standard-law|专利与商标'],
      stem: '下列知识产权中，保护期有可能无限期拥有的是（ ）。',
      options: ['商标权', '发明专利权', '实用新型专利权', '软件著作权'],
      answer: 0,
      explanation: '商标权经续展可长期甚至无限期保有；发明专利权 20 年、实用新型 10 年、软件著作权为作者终生加死后 50 年，均有固定期限。',
      tags: ['易错']
    }
  ]);
})(window.RK);
