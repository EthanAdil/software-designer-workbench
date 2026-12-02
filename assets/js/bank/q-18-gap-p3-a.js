/* P3 长尾缺口考点补齐 —— 78 题（GP-092 ~ GP-169）
 * topic 与真题 module|topic 原文逐字一致；points 沿用既有大纲要点键。
 * 答案位置按 0,1,2,3 循环；难度 1/2/3 = 21/39/18。 */
(function (RK) {
  RK.registerQuestions([
    {
      id: 'GP-092', module: 'computer-system', topic: '浮点数·对阶', difficulty: 2, points: ['computer-system|数据表示与运算'],
      stem: '两浮点数进行加法运算时，首先要对阶，对阶的原则是（ ）。',
      options: ['小阶向大阶看齐，尾数右移', '大阶向小阶看齐，尾数左移', '两阶码取平均值', '阶码较大者减 1 后直接相加'],
      answer: 0,
      explanation: '对阶时若将大阶改为小阶，尾数左移会丢失高位有效位，因此应让小阶向大阶看齐，阶码增大并把尾数右移，保持数值不变。取平均值会改变数值，直接减 1 相加没有完成对阶。',
      tags: ['高频', '易错']
    },
    {
      id: 'GP-093', module: 'os', topic: '文件系统·崩溃一致性', difficulty: 3, points: ['os|文件与设备管理'],
      stem: '文件系统为保证崩溃后元数据的一致性，常采用日志（journaling）机制。其正确做法是（ ）。',
      options: ['直接覆盖元数据，崩溃后无需恢复', '先将修改写入日志区，再更新元数据并提交', '先把元数据全部保存在内存中，定期写回', '每次修改都重新格式化文件系统'],
      answer: 1,
      explanation: '日志文件系统先把事务记录写入日志，再更新实际元数据，提交后崩溃可依据日志重做或撤销，保证一致性。直接覆盖会使中间状态残留，只存内存会丢失数据，重新格式化会清空全部文件。',
      tags: ['理解']
    },
    {
      id: 'GP-094', module: 'os', topic: '设备管理·I/O 软件层次', difficulty: 3, points: ['os|文件与设备管理'],
      stem: '在 I/O 软件层次结构中，负责把上层发来的逻辑块号转换为磁盘的柱面、磁道和扇区地址的是（ ）。',
      options: ['用户层 I/O 软件', '中断处理程序', '设备驱动程序', '设备独立性软件'],
      answer: 2,
      explanation: '设备驱动程序把来自设备独立性软件的逻辑块请求转换成控制器能识别的物理地址并发出命令。用户层软件提供库接口，中断处理程序只响应完成信号，设备独立性软件提供统一接口与缓冲而不涉及具体物理地址。',
      tags: ['理解']
    },
    {
      id: 'GP-095', module: 'database', topic: '关系理论·Armstrong 公理', difficulty: 1, points: ['database|关系代数与规范化'],
      stem: '设关系模式 R(A,B,C) 上有函数依赖集 F={A→B, B→C}，根据 Armstrong 公理可以推出 A→C，依据的是（ ）。',
      options: ['自反律', '增广律', '合并律', '传递律'],
      answer: 3,
      explanation: '由 A→B 与 B→C 通过传递律可得 A→C。自反律是指若 Y 包含于 X 则 X→Y，增广律是在依赖两侧添加相同属性，合并律是把 X→Y 与 X→Z 合并为 X→YZ，均不能直接得出该结论。',
      tags: ['理解']
    },
    {
      id: 'GP-096', module: 'database', topic: '数据仓库·OLAP', difficulty: 1, points: ['database|数据库体系结构'],
      stem: '数据仓库中支持多维分析，能够对数据进行钻取、切片和旋转等操作的技术是（ ）。',
      options: ['OLAP', 'OLTP', 'ETL', 'DBMS'],
      answer: 0,
      explanation: 'OLAP 面向分析型应用，以多维数据模型支持钻取、切片、切块和旋转。OLTP 面向日常事务处理，ETL 负责数据抽取清洗装载，DBMS 是数据库管理系统统称。',
      tags: ['高频']
    },
    {
      id: 'GP-097', module: 'os', topic: 'Linux 文件权限', difficulty: 2, points: ['os|文件与设备管理'],
      stem: 'Linux 中某文件权限为 754，其含义是（ ）。',
      options: ['所有者可读可执行，同组可读可写，其他用户可读', '所有者可读可写可执行，同组可读可执行，其他用户只读', '所有者可读写，同组可执行，其他用户可执行', '所有者只读，同组可写，其他用户可执行'],
      answer: 1,
      explanation: '三位八进制数依次对应所有者、同组用户和其他用户，7=rwx，5=r-x，4=r--，因此 754 表示属主读写执行、同组读执行、其他用户只读。其余选项把各组权限位对应错误。',
      tags: ['计算', '易错']
    },
    {
      id: 'GP-098', module: 'computer-system', topic: 'BIOS', difficulty: 2, points: ['computer-system|总线、I/O 与可靠性'],
      stem: '计算机加电后首先执行、负责硬件自检并引导操作系统的程序存放在（ ）。',
      options: ['主存 RAM 中', '硬盘的系统分区中', '主板上的 BIOS/UEFI 固件中', 'Cache 中'],
      answer: 2,
      explanation: 'BIOS 或 UEFI 固件固化在主板非易失存储器中，加电后首先运行，完成 POST 自检并加载引导程序。RAM 与 Cache 掉电丢失内容，硬盘上的引导程序需由固件装入后才能执行。',
      tags: ['理解']
    },
    {
      id: 'GP-099', module: 'computer-system', topic: '补码表示', difficulty: 2, points: ['computer-system|数据表示与运算'],
      stem: '在 8 位机器字长下，十进制数 -5 的补码表示为（ ）。',
      options: ['00000101', '10000101', '11111010', '11111011'],
      answer: 3,
      explanation: '+5 的 8 位原码为 00000101，求负数补码时对其数值位取反后末位加 1，得到 11111011。00000101 是 +5，10000101 是 -5 的原码，11111010 是取反后未加 1 的结果。',
      tags: ['计算']
    },
    {
      id: 'GP-100', module: 'computer-system', topic: '校验·奇校验', difficulty: 2, points: ['computer-system|数据表示与运算'],
      stem: '采用奇校验传输 8 位数据 10110010 时，校验位应取（ ）。',
      options: ['1', '0', '与数据最高位相同', '无需设置'],
      answer: 0,
      explanation: '数据中共有 4 个 1，为偶数，奇校验要求连同校验位在内 1 的个数为奇数，故校验位取 1。若取 0 则总数为偶数，变成偶校验；校验位取值由数据决定，与最高位无关，也不能省略。',
      tags: ['计算', '易错']
    },
    {
      id: 'GP-101', module: 'os', topic: '死锁·资源分配', difficulty: 3, points: ['os|进程管理'],
      stem: '系统中有 3 个进程，每个进程最多需要 2 台磁带机，当前共有 4 台磁带机且已全部分配。此时系统（ ）。',
      options: ['一定发生死锁', '不会发生死锁', '必然发生饥饿', '已进入不安全状态'],
      answer: 1,
      explanation: '按最坏情况分配，4 台设备分给 3 个进程时至少有一个进程获得 2 台而满足最大需求，执行完毕后释放资源，其余进程可依次完成，因此不会产生死锁。饥饿源于调度策略而非资源数量，此时存在安全序列。',
      tags: ['计算', '易错']
    },
    {
      id: 'GP-102', module: 'os', topic: '文件系统·索引节点', difficulty: 3, points: ['os|文件与设备管理'],
      stem: 'Unix 类文件系统中，索引节点（inode）中通常不保存的是（ ）。',
      options: ['文件大小', '数据块地址', '文件名称', '文件所有者'],
      answer: 2,
      explanation: 'inode 记录文件的元数据和数据块地址，但文件名存放在目录项中，目录项负责把名称映射到 inode 号。文件大小与所有者都属于 inode 的元数据。',
      tags: ['理解']
    },
    {
      id: 'GP-103', module: 'database', topic: '数据库三级模式', difficulty: 1, points: ['database|数据库体系结构'],
      stem: '数据库三级模式结构中，描述全体数据的全局逻辑结构和特征的是（ ）。',
      options: ['外模式', '内模式', '存储模式', '模式'],
      answer: 3,
      explanation: '模式也称概念模式，描述数据库全体数据的全局逻辑结构。外模式描述用户看到的部分数据，内模式又称存储模式，描述物理存储结构。',
      tags: ['必背']
    },
    {
      id: 'GP-104', module: 'database', topic: '分布式数据库·分片透明', difficulty: 2, points: ['database|数据库体系结构'],
      stem: '分布式数据库中，用户只需关心全局关系而不必知道数据被划分为哪些片段以及存放在哪些站点，这称为（ ）。',
      options: ['分片透明', '位置透明', '局部数据模型透明', '复制透明'],
      answer: 0,
      explanation: '分片透明是最高层的透明性，用户不必了解关系的划分方式；位置透明只屏蔽片段的存储站点，局部数据模型透明屏蔽各站点数据模型差异，复制透明屏蔽副本的存在。',
      tags: ['易错']
    },
    {
      id: 'GP-105', module: 'computer-system', topic: '控制器与操作信号', difficulty: 2, points: ['computer-system|CPU 与体系结构'],
      stem: 'CPU 控制器在执行指令时，根据指令操作码和时序信号产生一系列控制信号，其作用是（ ）。',
      options: ['保存运算结果的高位', '控制各部件完成规定的微操作', '扩大主存的物理容量', '决定下一条指令的寻址方式'],
      answer: 1,
      explanation: '控制器根据操作码和时序产生微操作控制信号，驱动运算器、寄存器与总线协同完成指令。保存高位由状态寄存器完成，主存容量由硬件决定，下条指令地址由程序计数器与转移逻辑决定。',
      tags: ['理解']
    },
    {
      id: 'GP-106', module: 'computer-system', topic: 'DMA 方式', difficulty: 1, points: ['computer-system|总线、I/O 与可靠性'],
      stem: 'DMA 传送方式中，数据传输过程由（ ）。',
      options: ['CPU 逐字节执行程序完成', '操作系统在每个时钟周期干预', 'DMA 控制器接管总线完成', '外设直接修改主存且不需任何控制'],
      answer: 2,
      explanation: 'DMA 控制器在获得总线控制权后直接在主存与外设间成块传送数据，CPU 仅在开始与结束时参与。逐字节程序传送属于程序查询或中断方式，操作系统不逐周期干预，外设也不能无控制地修改主存。',
      tags: ['理解']
    },
    {
      id: 'GP-107', module: 'computer-system', topic: '存储局部性', difficulty: 1, points: ['computer-system|存储系统'],
      stem: '程序反复访问最近使用过的数据或相邻存储单元，体现了（ ）。',
      options: ['存储器的随机访问特性', '虚拟存储的置换策略', '总线突发传输', '程序访问的局部性原理'],
      answer: 3,
      explanation: '局部性包括时间局部性和空间局部性，是 Cache 与虚拟存储设计的基础。随机访问描述存取方式与地址无关，置换策略是页面管理算法，突发传输是总线传送方式。',
      tags: ['理解']
    },
    {
      id: 'GP-108', module: 'computer-system', topic: '校验码·CRC', difficulty: 2, points: ['computer-system|总线、I/O 与可靠性'],
      stem: '循环冗余校验（CRC）的基本思想是（ ）。',
      options: ['把数据位视为多项式，用生成多项式相除，将余数作为校验码', '统计数据中 1 的个数并附加奇偶位', '按位取反后再求补', '对每个字节求算术和作为校验字'],
      answer: 0,
      explanation: 'CRC 将数据看成二进制多项式，发送端用约定的生成多项式去除并附上余数，接收端重新计算并比较余数是否为零。统计 1 的个数属于奇偶校验，按位取反求补是补码运算，求算术和属于校验和。',
      tags: ['理解']
    },
    {
      id: 'GP-109', module: 'computer-system', topic: 'RISC', difficulty: 2, points: ['computer-system|CPU 与体系结构'],
      stem: '与 CISC 相比，RISC 指令系统的典型特点是（ ）。',
      options: ['指令数量多且格式复杂', '指令长度固定、种类少，多采用流水线', '大量使用微程序控制', '只能访问存储器不能直接访问寄存器'],
      answer: 1,
      explanation: 'RISC 精简指令种类、采用定长格式和大量寄存器，便于流水线并行，控制多用硬布线。指令多而复杂、微程序控制是 CISC 特征，RISC 采用 load/store 结构但运算在寄存器间进行。',
      tags: ['高频']
    },
    {
      id: 'GP-110', module: 'os', topic: '嵌入式操作系统', difficulty: 2, points: ['os|进程管理'],
      stem: '与通用操作系统相比，嵌入式操作系统最突出的特征是（ ）。',
      options: ['必须支持多用户分时', '必须提供完整的桌面图形界面', '体积小、可裁剪、实时性较强', '只能运行在大型主机上'],
      answer: 2,
      explanation: '嵌入式系统面向特定应用，强调轻量、可裁剪、低功耗和实时响应。多用户分时与完整桌面环境是通用操作系统特征，嵌入式系统通常运行在资源受限的目标板上。',
      tags: ['理解']
    },
    {
      id: 'GP-111', module: 'database', topic: '关系代数·自然连接', difficulty: 3, points: ['database|关系代数与规范化'],
      stem: '关系 R(A,B) 与 S(B,C) 进行自然连接时，结果中属性的个数和连接条件是（ ）。',
      options: ['3 个属性，按 A=C 连接', '4 个属性，按 B=B 连接', '2 个属性，不比较公共属性', '3 个属性，按公共属性 B 等值连接并去除重复列'],
      answer: 3,
      explanation: '自然连接要求两关系在公共属性上取值相等，并在结果中合并同名属性列，因此属性数为 2+2-1=3。保留两列会变成 4 个属性的笛卡尔积筛选，按 A=C 比较则不是自然连接。',
      tags: ['计算', '易错']
    },
    {
      id: 'GP-112', module: 'database', topic: '候选关键字', difficulty: 1, points: ['database|关系代数与规范化'],
      stem: '关系模式 R(学号,姓名,课程号,成绩) 中，能唯一标识每个元组且不含多余属性的属性集称为（ ）。',
      options: ['候选码', '主属性', '外码', '非主属性'],
      answer: 0,
      explanation: '候选码是能唯一标识元组且无冗余的属性集，可从其中选一个作主码。外码用于建立关系之间的联系，主属性是构成候选码的属性，非主属性不参与任何候选码。',
      tags: ['理解']
    },
    {
      id: 'GP-113', module: 'database', topic: '主属性与非主属性', difficulty: 2, points: ['database|关系代数与规范化'],
      stem: '关系模式 R(A,B,C,D) 的候选码为 AB 和 AC，则其中属于非主属性的是（ ）。',
      options: ['A', 'D', 'B', 'C'],
      answer: 1,
      explanation: '出现在任一候选码中的属性称为主属性，因此 A、B、C 都是主属性，D 不在任何候选码中，是非主属性。',
      tags: ['易错']
    },
    {
      id: 'GP-114', module: 'database', topic: 'SQL·权限授予', difficulty: 2, points: ['database|SQL'],
      stem: 'SQL 中把查询 Student 表的权限授予用户 U1 并允许其转授，正确的语句是（ ）。',
      options: ['GRANT SELECT ON Student TO U1;', 'GRANT SELECT TABLE Student TO U1 WITH GRANT OPTION;', 'GRANT SELECT ON Student TO U1 WITH GRANT OPTION;', 'GRANT SELECT TO U1 ON Student WITH ADMIN OPTION;'],
      answer: 2,
      explanation: '标准语法为 GRANT 权限 ON 对象 TO 用户 WITH GRANT OPTION，后者允许被授权者继续转授。缺少 WITH GRANT OPTION 不能转授，ON TABLE 写法与标准不符，ADMIN OPTION 用于角色而非表权限。',
      tags: ['必背']
    },
    {
      id: 'GP-115', module: 'database', topic: '事务并发·封锁', difficulty: 3, points: ['database|事务与并发'],
      stem: '两段锁协议规定事务对数据项的加锁和解锁必须满足（ ）。',
      options: ['先解锁后加锁，可交叉进行', '一次性申请所有锁，事务结束时统一释放', '只允许加共享锁', '分为加锁阶段和解锁阶段，解锁后不再获得新锁'],
      answer: 3,
      explanation: '两段锁协议要求事务先处于加锁阶段，只加锁不解锁，进入解锁阶段后只解锁不加锁，能保证可串行化。加锁解锁交叉进行会破坏协议，一次性申请所有锁属于静态封锁策略，协议并不限制锁类型。',
      tags: ['理解']
    },
    {
      id: 'GP-116', module: 'computer-system', topic: '多级 Cache', difficulty: 2, points: ['computer-system|存储系统'],
      stem: 'CPU 访问数据时先查 L1 Cache，未命中再查 L2、L3，这种多级 Cache 结构的主要目的是（ ）。',
      options: ['在命中率与访问速度、硬件成本之间取得折中', '增大主存的物理容量', '消除 Cache 的不命中', '使所有存储层次访问时间完全相同'],
      answer: 0,
      explanation: '各级 Cache 容量与速度不同，多级结构让频繁使用的数据停留在最快的近端，同时以较低成本获得较大容量。它不能增大主存容量，也不能完全消除失效，各层访问时间依然不同。',
      tags: ['理解']
    },
    {
      id: 'GP-117', module: 'os', topic: 'I/O 软件', difficulty: 1, points: ['os|文件与设备管理'],
      stem: '在 I/O 软件中引入缓冲区的主要目的是（ ）。',
      options: ['提高 CPU 主频', '缓和 CPU 与 I/O 设备速度不匹配的矛盾', '增加磁盘容量', '替代中断处理机制'],
      answer: 1,
      explanation: '缓冲区用于暂存数据，减少 CPU 与慢速设备之间的等待，降低中断频率并提高并行性。它不能提高主频、增加磁盘容量，也不是对中断机制的替代。',
      tags: ['理解']
    },
    {
      id: 'GP-118', module: 'database', topic: '事务特性', difficulty: 2, points: ['database|事务与并发'],
      stem: '事务执行过程中，一个事务提交的结果不应被其他未提交事务看到，这体现了事务的（ ）。',
      options: ['原子性', '一致性', '隔离性', '持久性'],
      answer: 2,
      explanation: '隔离性保证并发事务互不干扰，未提交数据对其他事务不可见。原子性要求事务要么全做要么全不做，一致性要求事务前后数据库满足完整性约束，持久性保证提交后结果不因故障丢失。',
      tags: ['必背']
    },
    {
      id: 'GP-119', module: 'computer-system', topic: '浮点数运算', difficulty: 3, points: ['computer-system|数据表示与运算'],
      stem: '两个浮点数相加的正确步骤通常是（ ）。',
      options: ['直接相加尾数，阶码取较大者', '先相乘再取阶码平均值', '把阶码相加、尾数相减', '先对阶使阶码相同，再对尾数求和，最后规格化'],
      answer: 3,
      explanation: '浮点加减必须先对阶，让小阶向大阶看齐并右移尾数，然后尾数相加减，结果再规格化并舍入。直接加尾数会因阶码不同而错误，求平均值与阶码相加都不是加减法的步骤。',
      tags: ['易错']
    },
    {
      id: 'GP-120', module: 'computer-system', topic: 'DMA 传送', difficulty: 2, points: ['computer-system|总线、I/O 与可靠性'],
      stem: 'DMA 传送开始前，CPU 需要向 DMA 控制器设置的内容不包括（ ）。',
      options: ['下一条指令的操作码', '传送数据的主存起始地址', '传送的字节数', '数据传输方向'],
      answer: 0,
      explanation: 'CPU 初始化 DMA 控制器时要给出主存起始地址、传送字数或字节数以及读写方向，之后由控制器自行完成传送。下一条指令的操作码属于 CPU 取指执行范畴，无需交给 DMA 控制器。',
      tags: ['理解']
    },
    {
      id: 'GP-121', module: 'computer-system', topic: '闪存', difficulty: 2, points: ['computer-system|存储系统'],
      stem: '与 DRAM 相比，Flash 存储器的主要特点是（ ）。',
      options: ['掉电后数据丢失，但速度更快', '掉电后数据不丢失，写入前通常需先擦除块', '只能按字节随机写入且无擦除次数限制', '必须持续刷新才能保持数据'],
      answer: 1,
      explanation: '闪存是非易失存储器，断电后数据保留，写入前需按块擦除且有擦写次数限制。掉电丢失和需要刷新是 DRAM 的特征，闪存也不支持无限制的直接覆盖写。',
      tags: ['理解']
    },
    {
      id: 'GP-122', module: 'computer-system', topic: '磁盘性能', difficulty: 2, points: ['computer-system|存储系统'],
      stem: '磁盘访问时间通常由三部分组成，即（ ）。',
      options: ['寻道时间、传输时间和刷新时间', '编码时间、译码时间和传输时间', '寻道时间、旋转延迟时间和数据传输时间', '缓存命中时间、 Cache 失效时间和主存访问时间'],
      answer: 2,
      explanation: '磁盘一次访问包括磁头移动到目标磁道的寻道时间、等待目标扇区转到磁头下的旋转延迟，以及数据读写的传输时间。刷新属于 DRAM 操作，编码译码与 Cache 时间不属于磁盘访问时间。',
      tags: ['计算']
    },
    {
      id: 'GP-123', module: 'computer-system', topic: '中断与异常', difficulty: 2, points: ['computer-system|总线、I/O 与可靠性'],
      stem: '下列事件中，属于异常而不是外部中断的是（ ）。',
      options: ['键盘按键产生的请求', '定时器到时信号', '网卡收到数据包', '执行除法指令时除数为零'],
      answer: 3,
      explanation: '异常由 CPU 执行指令过程中检测到，例如除数为零、非法操作码或缺页，属于同步事件；键盘、定时器和网卡都属于外部设备异步发出的中断请求。',
      tags: ['易错']
    },
    {
      id: 'GP-124', module: 'tech', topic: '云计算部署模型', difficulty: 1, points: ['tech|云计算与大数据'],
      stem: '云服务商建设机房并运维基础设施，多个不同组织的用户共享同一套云资源，这种部署模型是（ ）。',
      options: ['公有云', '私有云', '社区云', '混合云'],
      answer: 0,
      explanation: '公有云由第三方运营并向公众或多组织开放，资源池共享。私有云仅供单一组织使用，社区云由具有共同诉求的组织共享，混合云组合两种以上部署模型。',
      tags: ['高频']
    },
    {
      id: 'GP-125', module: 'database', topic: 'E-R 图转关系模式', difficulty: 2, points: ['database|ER 模型与关系转换'],
      stem: 'E-R 模型中，实体集“学生”与“课程”之间存在 m:n 联系“选修”且联系本身带有成绩属性，转换为关系模式时（ ）。',
      options: ['只在学生关系中增加课程号', '转换为独立关系模式选修(学号,课程号,成绩)，学号与课程号共同作主键', '只在课程关系中增加学号', '把成绩作为联系实体的码而丢弃学号'],
      answer: 1,
      explanation: 'm:n 联系必须单独转换为一个关系模式，参与双方的主码共同构成该关系的码，联系上的属性一并纳入。把外码只放在一端无法表达多对多，丢弃学号会丢失联系信息。',
      tags: ['理解']
    },
    {
      id: 'GP-126', module: 'database', topic: '函数依赖', difficulty: 2, points: ['database|关系代数与规范化'],
      stem: '在函数依赖 X→Y 中，若 Y 不依赖于 X 的任何真子集，则称（ ）。',
      options: ['Y 部分函数依赖于 X', 'Y 传递函数依赖于 X', 'Y 完全函数依赖于 X', 'X 平凡函数依赖于 Y'],
      answer: 2,
      explanation: '若 Y 依赖于 X 的全部属性而对 X 的任何真子集都不成立，称为完全函数依赖；若只依赖于真子集则是部分依赖；通过中间属性间接得到的是传递依赖。',
      tags: ['易错']
    },
    {
      id: 'GP-127', module: 'computer-system', topic: '寻址方式', difficulty: 1, points: ['computer-system|CPU 与体系结构'],
      stem: '指令中给出的形式地址就是操作数在主存中的实际地址，这种寻址方式是（ ）。',
      options: ['间接寻址', '变址寻址', '相对寻址', '直接寻址'],
      answer: 3,
      explanation: '直接寻址下形式地址即有效地址。间接寻址需先到形式地址指向的单元取出有效地址，变址寻址要加变址寄存器内容，相对寻址以程序计数器内容为基准。',
      tags: ['理解']
    },
    {
      id: 'GP-128', module: 'computer-system', topic: 'PCI 与 SCSI 总线', difficulty: 2, points: ['computer-system|总线、I/O 与可靠性'],
      stem: '关于 PCI 总线和 SCSI 总线的叙述，正确的是（ ）。',
      options: ['PCI 是系统局部总线，SCSI 主要用于连接磁盘等外设', 'PCI 用于连接打印机，SCSI 用于连接显示器', '两者都只能连接一个设备', 'SCSI 是 CPU 与内存之间的专用总线'],
      answer: 0,
      explanation: 'PCI 是高性能局部总线，用于扩展卡与系统互连；SCSI 是外设总线，常用于磁盘、磁带等设备，可挂接多个目标。它们都不是 CPU 与内存的专用通道，也不限于单一设备。',
      tags: ['理解']
    },
    {
      id: 'GP-129', module: 'computer-system', topic: '中断与 DMA', difficulty: 3, points: ['computer-system|总线、I/O 与可靠性'],
      stem: '关于中断方式与 DMA 方式的比较，正确的是（ ）。',
      options: ['两者都需要 CPU 逐个字节传送数据', '中断方式由 CPU 执行服务程序处理数据，DMA 方式由控制器成块传送，仅在首尾需要 CPU', '中断方式只能用于输入不能用于输出', 'DMA 方式完全不需要总线控制权'],
      answer: 1,
      explanation: '中断方式每响应一次中断都要由 CPU 执行服务程序搬移数据，适合低速小量传输；DMA 由控制器接管总线成块传送，CPU 只在启动和结束时干预。DMA 必须获得总线控制权，两种方式都支持输入输出。',
      tags: ['易错']
    },
    {
      id: 'GP-130', module: 'computer-system', topic: 'DRAM 刷新', difficulty: 2, points: ['computer-system|存储系统'],
      stem: 'DRAM 需要定期刷新，根本原因是（ ）。',
      options: ['其存取速度低于 SRAM', '其存储单元由触发器构成，掉电后丢失数据', '其存储电荷会随时间泄漏，即使不断电也需恢复', '其地址线和数据线复用'],
      answer: 2,
      explanation: 'DRAM 用电容保存信息，电荷会随时间泄漏，因此必须周期性读出并重写以维持数据。触发器是 SRAM 的结构，地址复用只是为了减少引脚，速度低不是刷新的原因。',
      tags: ['理解']
    },
    {
      id: 'GP-131', module: 'database', topic: '函数依赖蕴涵', difficulty: 2, points: ['database|关系代数与规范化'],
      stem: '设 F={A→B, B→C, C→D}，下列函数依赖中不能被 F 逻辑蕴涵的是（ ）。',
      options: ['A→C', 'B→D', 'A→D', 'D→A'],
      answer: 3,
      explanation: '由传递律可得 A→C、B→D 和 A→D；但依赖是单向的，从 A 能推出 D 不能反推 D→A，因此该项不被蕴涵。',
      tags: ['算法']
    },
    {
      id: 'GP-132', module: 'database', topic: '关系代数连接', difficulty: 2, points: ['database|关系代数与规范化'],
      stem: 'θ 连接与等值连接的关系是（ ）。',
      options: ['等值连接是 θ 连接中比较条件为等号的特例', 'θ 连接是等值连接的特例', '两者完全相同', 'θ 连接必须去掉重复属性列'],
      answer: 0,
      explanation: 'θ 连接按任意比较条件连接两关系，当比较运算符取等号时即为等值连接。自然连接才会在等值连接基础上去除重复列，因此不能把 θ 连接与去列混为一谈。',
      tags: ['理解']
    },
    {
      id: 'GP-133', module: 'database', topic: '数据库安全机制', difficulty: 2, points: ['database|数据库体系结构'],
      stem: '数据库系统中通过视图机制实现安全控制，其主要作用是（ ）。',
      options: ['加快所有查询的执行速度', '限制用户只能看到允许访问的数据子集', '自动备份数据库', '保证事务的可串行化调度'],
      answer: 1,
      explanation: '视图可以隐藏敏感列和敏感行，只向特定用户呈现经过筛选的数据，是常用的授权手段。它不保证查询加速、不承担备份功能，也不参与并发调度控制。',
      tags: ['理解']
    },
    {
      id: 'GP-134', module: 'multimedia', topic: 'HTML 标记', difficulty: 1, points: ['multimedia|图像'],
      stem: 'HTML 中用于在网页中嵌入图像并设置其替换文本的标记是（ ）。',
      options: ['<br>', '<a>', '<img src="..." alt="...">', '<table>'],
      answer: 2,
      explanation: 'img 标记的 src 指定图像文件，alt 给出图像不可显示时的替换文本。br 用于换行，a 定义超链接，table 定义表格，均不能嵌入图像。',
      tags: ['理解']
    },
    {
      id: 'GP-135', module: 'computer-system', topic: '冯诺依曼结构', difficulty: 1, points: ['computer-system|CPU 与体系结构'],
      stem: '冯诺依曼结构计算机的基本特点不包括（ ）。',
      options: ['由运算器、控制器、存储器、输入和输出设备组成', '采用二进制表示数据和指令', '程序和数据存放在同一存储器中，按地址访问', '指令和数据采用不同的物理存储器分别存放'],
      answer: 3,
      explanation: '冯诺依曼结构的核心之一是存储程序，指令与数据以二进制形式混存于同一存储器并按地址访问。把指令和数据分置不同存储器属于哈佛结构，不属于该结构特点。',
      tags: ['必背']
    },
    {
      id: 'GP-136', module: 'computer-system', topic: 'SRAM 与 DRAM', difficulty: 2, points: ['computer-system|存储系统'],
      stem: '与 DRAM 相比，SRAM 的特点是（ ）。',
      options: ['速度快、不需要刷新、集成度较低', '速度慢、需要定期刷新、集成度高', '掉电后数据不丢失', '每位只用一个晶体管和一个电容'],
      answer: 0,
      explanation: 'SRAM 用触发器保存一位信息，访问速度快且无需刷新，但占用晶体管多、集成度低；DRAM 用电容存储，需要刷新且集成度高。SRAM 同样是易失存储器，掉电后数据丢失。',
      tags: ['易错']
    },
    {
      id: 'GP-137', module: 'computer-system', topic: '中断现场保护', difficulty: 3, points: ['computer-system|总线、I/O 与可靠性'],
      stem: 'CPU 响应中断时保护现场，通常需要保存的内容是（ ）。',
      options: ['只保存程序计数器 PC', '程序计数器、程序状态字及通用寄存器等', '整个主存的内容', 'Cache 中的全部数据'],
      answer: 1,
      explanation: '中断服务程序执行完需回到被中断处继续运行，因此要把 PC、状态寄存器及将被使用的通用寄存器压栈保存。只保存 PC 无法恢复状态与寄存器，主存和 Cache 内容无需保存。',
      tags: ['理解']
    },
    {
      id: 'GP-138', module: 'computer-system', topic: '异步传输', difficulty: 2, points: ['computer-system|总线、I/O 与可靠性'],
      stem: '异步串行通信中，每个字符通常由起始位、数据位、校验位和停止位组成，其中起始位的作用是（ ）。',
      options: ['表示字符传输结束', '提供发送端和接收端的时钟', '通知接收方开始接收一个字符，使双方重新同步', '表示数据出错需要重传'],
      answer: 2,
      explanation: '异步通信没有共同时钟，接收方依靠线路从空闲变为起始电平来启动采样，实现按字符重新同步。停止位表示字符结束，时钟由双方约定波特率产生，出错重传由差错控制协议负责。',
      tags: ['理解']
    },
    {
      id: 'GP-139', module: 'database', topic: '数据字典与视图', difficulty: 1, points: ['database|数据库体系结构'],
      stem: '数据库中数据字典的主要作用是（ ）。',
      options: ['存放用户业务数据的副本', '提高事务的提交速度', '替代 DBMS 的并发控制', '存放数据库中关于数据的数据，即元数据'],
      answer: 3,
      explanation: '数据字典保存表、字段、约束、用户权限等元数据，供 DBMS 和用户查询。它不存放业务数据副本，也不负责加速提交或实现并发控制。',
      tags: ['理解']
    },
    {
      id: 'GP-140', module: 'database', topic: '关系代数等价', difficulty: 3, points: ['database|关系代数与规范化'],
      stem: '关系代数中，σF(R∪S) 与 σF(R)∪σF(S) 相等体现了（ ）。',
      options: ['选择运算对并运算的分配律', '投影运算的串接律', '连接运算的结合律', '差运算的交换律'],
      answer: 0,
      explanation: '选择是对元组逐个判定，先并后选与先选后并结果相同，属于选择对并的分配律。投影串接要求属性集包含关系，连接结合律针对多个连接，差运算不满足交换律。',
      tags: ['理解']
    },
    {
      id: 'GP-141', module: 'computer-system', topic: '指令系统', difficulty: 2, points: ['computer-system|CPU 与体系结构'],
      stem: '某指令系统共有 64 条指令，若采用定长操作码编码，则操作码字段至少需要（ ）。',
      options: ['5 位', '6 位', '7 位', '8 位'],
      answer: 1,
      explanation: '定长操作码需要能表示 64 种操作，2 的 6 次方等于 64，故至少需要 6 位。5 位只能表示 32 条，7 位和 8 位虽够但不是最少位数。',
      tags: ['计算']
    },
    {
      id: 'GP-142', module: 'computer-system', topic: '存储器', difficulty: 1, points: ['computer-system|存储系统'],
      stem: '某计算机的存储层次由寄存器、Cache、主存和辅存组成，其中容量最小、速度最快的是（ ）。',
      options: ['Cache', '主存', '寄存器', '辅存'],
      answer: 2,
      explanation: '寄存器位于 CPU 内部，访问速度最快、容量最小；Cache 次之，主存再次，辅存容量最大但速度最慢。',
      tags: ['理解']
    },
    {
      id: 'GP-143', module: 'computer-system', topic: '补码', difficulty: 1, points: ['computer-system|数据表示与运算'],
      stem: '在机器数表示中，补码的主要优点之一是（ ）。',
      options: ['零有两种表示形式', '符号位不能参与运算', '只能表示正数', '可以把减法运算转换为加法运算，且零的表示唯一'],
      answer: 3,
      explanation: '补码中符号位可与数值位一起参与运算，减法可转化为加上负数的补码，且零只有一种表示。零的两种表示属于原码和反码，补码并不限制只能表示正数。',
      tags: ['必背']
    },
    {
      id: 'GP-144', module: 'os', topic: '段页式存储', difficulty: 3, points: ['os|存储管理'],
      stem: '段页式存储管理中，逻辑地址转换为物理地址的过程是（ ）。',
      options: ['先由段号查段表得到页表始址，再由页号查页表得到块号', '只查页表', '只查段表', '先查页表再查段表'],
      answer: 0,
      explanation: '段页式先按段号在段表中找到该段的页表起始地址，再用段内页号查页表获得物理块号，最后与页内偏移拼接。只查段表或只查页表都不足以定位物理地址。',
      tags: ['理解']
    },
    {
      id: 'GP-145', module: 'os', topic: '磁盘管理', difficulty: 2, points: ['os|文件与设备管理'],
      stem: '磁盘调度算法中，可能导致远离当前磁头的请求长期得不到服务的是（ ）。',
      options: ['先来先服务', '最短寻道时间优先', '扫描算法', '循环扫描算法'],
      answer: 1,
      explanation: '最短寻道时间优先每次选择离当前磁道最近的请求，持续到来的近处请求会使远处请求饥饿。先来先服务按到达顺序服务，扫描和循环扫描按方向移动，都能避免无限期推迟。',
      tags: ['易错']
    },
    {
      id: 'GP-146', module: 'database', topic: 'E-R 模型转换', difficulty: 2, points: ['database|ER 模型与关系转换'],
      stem: 'E-R 模型转换为关系模式时，1:n 联系的一般处理方式是（ ）。',
      options: ['必须转换为一个独立的关系模式', '在 1 端关系模式中加入 n 端的主码作为外码', '在 n 端关系模式中加入 1 端的主码作为外码', '把联系转换为新的实体集'],
      answer: 2,
      explanation: '一对多联系可在多端关系中增加一端的主码作为外码来表示，不必单独建关系；若把外码放在一端则无法表达多个对应对象，独立关系并非必须。',
      tags: ['理解']
    },
    {
      id: 'GP-147', module: 'computer-system', topic: '海明码', difficulty: 3, points: ['computer-system|总线、I/O 与可靠性'],
      stem: '若信息位为 4 位，采用海明码进行一位纠错时，至少需要附加的校验位数是（ ）。',
      options: ['2 位', '4 位', '5 位', '3 位'],
      answer: 3,
      explanation: '设校验位为 r，需满足 2 的 r 次方大于等于信息位数加 r 再加 1。4 位信息位时 r=3 时 8≥8 成立，r=2 时 4≥7 不成立，因此至少 3 位。',
      tags: ['计算']
    },
    {
      id: 'GP-148', module: 'computer-system', topic: '码制', difficulty: 2, points: ['computer-system|数据表示与运算'],
      stem: '机器数中，正数的原码、反码和补码表示相同的码制特点是（ ）。',
      options: ['正数的原码、反码、补码形式相同', '三者在负数表示上也相同', '补码中零有两种表示', '反码的表示范围大于补码'],
      answer: 0,
      explanation: '正数的最高位为符号位 0，原码、反码、补码完全一致；负数的三种码制互不相同。补码中零的表示唯一，反码与补码表示范围相同。',
      tags: ['必背']
    },
    {
      id: 'GP-149', module: 'database', topic: 'ArmStrong公理', difficulty: 2, points: ['database|关系代数与规范化'],
      stem: 'Armstrong 公理中，若 X→Y 且 Z 包含于 Y，则可推出 X→Z，这一推理规则称为（ ）。',
      options: ['合并规则', '分解规则', '伪传递规则', '增广规则'],
      answer: 1,
      explanation: '由 X→Y 且 Z 包含于 Y 得到 X→Z 是分解规则；由 X→Y 与 X→Z 得 X→YZ 是合并规则，由 X→Y 与 WY→Z 得 WX→Z 是伪传递规则，增广规则是在两侧同时添加属性。',
      tags: ['理解']
    },
    {
      id: 'GP-150', module: 'database', topic: '属性', difficulty: 2, points: ['database|ER 模型与关系转换'],
      stem: '关系模式 R(顾客编号, 顾客姓名, 电话) 中，“顾客姓名”称为（ ）。',
      options: ['元组', '关系', '属性', '域'],
      answer: 2,
      explanation: '二维表中的一列称为属性，一行称为元组，整个表称为关系，属性的取值范围称为域。因此顾客姓名是属性而非元组或关系。',
      tags: ['理解']
    },
    {
      id: 'GP-151', module: 'computer-system', topic: '多核处理器', difficulty: 2, points: ['computer-system|CPU 与体系结构'],
      stem: '多核处理器相比单核处理器提升性能的主要途径是（ ）。',
      options: ['提高每个晶体管的电压', '把 Cache 全部移到主板上', '取消指令流水线', '通过多个核心并行执行线程或进程'],
      answer: 3,
      explanation: '多核依靠多个执行核心同时处理不同线程或进程来提高吞吐率，需要软件具备并行性。提高电压不是主要手段，Cache 迁移会降低访问速度，取消流水线反而降低单核性能。',
      tags: ['理解']
    },
    {
      id: 'GP-152', module: 'computer-system', topic: '浮点运算', difficulty: 3, points: ['computer-system|数据表示与运算'],
      stem: '浮点数运算中，尾数相加后结果的最高数值位与符号位相同，此时应进行的操作是（ ）。',
      options: ['左规，即尾数左移并相应减小阶码', '直接输出，无需处理', '阶码加 1', '把尾数右移一位'],
      answer: 0,
      explanation: '尾数求和如果出现非规格化形式，如两个同号数相加导致最高数值位与符号位相同，需要左规：尾数左移直到规格化，同时阶码减去移位数。直接输出会浪费有效位，右移与加阶码是右规操作。',
      tags: ['易错']
    },
    {
      id: 'GP-153', module: 'os', topic: '进程等待状态', difficulty: 1, points: ['os|进程管理'],
      stem: '进程执行过程中因等待 I/O 操作完成而暂停运行，此时进程状态转换为（ ）。',
      options: ['从就绪态进入运行态', '从运行态进入阻塞态', '从阻塞态进入就绪态', '从运行态进入就绪态'],
      answer: 1,
      explanation: '进程因自身请求资源或等待事件而放弃处理机时由运行态转为阻塞态；I/O 完成后由阻塞态转就绪态，被调度选中才进入运行态，时间片到期则由运行态转就绪态。',
      tags: ['理解']
    },
    {
      id: 'GP-154', module: 'computer-system', topic: '存储层次', difficulty: 1, points: ['computer-system|存储系统'],
      stem: '计算机采用层次化存储结构的主要依据是（ ）。',
      options: ['所有存储器的访问时间相同', '主存容量一定大于辅存', '程序访问的局部性原理', 'Cache 容量大于主存'],
      answer: 2,
      explanation: '程序具有时间与空间局部性，使小容量高速存储器能显著提升平均访问速度，这是存储层次的理论基础。各层访问时间不同，主存容量通常小于辅存，Cache 容量小于主存。',
      tags: ['理解']
    },
    {
      id: 'GP-155', module: 'os', topic: 'FAT 文件系统', difficulty: 3, points: ['os|文件与设备管理'],
      stem: 'FAT 文件系统中，文件簇之间的链接关系保存在（ ）。',
      options: ['索引节点中', '目录项中', '超级块中', '文件分配表 FAT 中'],
      answer: 3,
      explanation: 'FAT 用文件分配表记录每个簇的下一簇号，形成链式链接；目录项只保存文件名、起始簇号等元信息。索引节点是 Unix 类文件系统的结构，超级块是整个文件系统的元数据结构。',
      tags: ['理解']
    },
    {
      id: 'GP-156', module: 'os', topic: '位示图计算', difficulty: 2, points: ['os|文件与设备管理'],
      stem: '某磁盘共有 2000 个物理块，若用位示图管理空闲块且每个二进制位对应一个物理块，则位示图至少需要占用的字节数是（ ）。',
      options: ['250', '2000', '125', '100'],
      answer: 0,
      explanation: '每个字节可表示 8 个物理块的状态，2000 除以 8 等于 250，因此位示图需要 250 字节。2000 是按位计数未换算，125 和 100 都少算了一半以上。',
      tags: ['计算']
    },
    {
      id: 'GP-157', module: 'database', topic: 'Armstrong 公理', difficulty: 1, points: ['database|关系代数与规范化'],
      stem: '已知关系模式 R(A,B,C,D) 上的函数依赖集 F={A→B, B→C}，根据 Armstrong 公理推出 A→C 所依据的规则是（ ）。',
      options: ['自反律', '传递律', '分解规则', '合并规则'],
      answer: 1,
      explanation: '由 A→B 和 B→C 依据传递律得到 A→C。自反律只在其右侧属性包含于左侧时成立，分解规则用于拆分右侧属性，合并规则用于合并同左部的依赖。',
      tags: ['理解']
    },
    {
      id: 'GP-158', module: 'database', topic: '关系代数投影', difficulty: 1, points: ['database|关系代数与规范化'],
      stem: '关系代数中，投影运算对应的操作是（ ）。',
      options: ['按条件选择满足条件的元组', '把两个关系的元组两两配对', '从关系中选择若干属性列并去掉重复元组', '从一个关系中减去另一个关系的元组'],
      answer: 2,
      explanation: '投影是从关系的属性集合中挑选指定列，结果中重复元组会被自动消除。按条件选元组是选择运算，两两配对是笛卡尔积，减去元组是差运算。',
      tags: ['理解']
    },
    {
      id: 'GP-159', module: 'database', topic: '范式与多值依赖', difficulty: 3, points: ['database|关系代数与规范化'],
      stem: '关系模式中存在非平凡多值依赖 X→→Y 且 X 不是超码时，该关系模式（ ）。',
      options: ['一定满足 4NF', '一定不满足 2NF', '一定不满足 3NF', '不满足 4NF'],
      answer: 3,
      explanation: '第四范式要求每个非平凡多值依赖的决定因素都是超码，若 X 不是超码则不满足 4NF。多值依赖与函数依赖范式层级不同，不能据此断定不满足 2NF 或 3NF。',
      tags: ['理解']
    },
    {
      id: 'GP-160', module: 'database', topic: 'SQL 权限', difficulty: 1, points: ['database|SQL'],
      stem: 'SQL 中撤销已授予用户权限的语句是（ ）。',
      options: ['REVOKE', 'DELETE', 'DROP', 'ALTER'],
      answer: 0,
      explanation: 'REVOKE 用于收回 GRANT 授予的权限。DELETE 删除表中数据，DROP 删除数据库对象，ALTER 修改对象结构，都不用于权限回收。',
      tags: ['必背']
    },
    {
      id: 'GP-161', module: 'computer-system', topic: '浮点数规格化', difficulty: 2, points: ['computer-system|数据表示与运算'],
      stem: '二进制浮点数采用规格化表示的目的是（ ）。',
      options: ['使阶码始终为 0', '使尾数的最高数值位非零，以充分利用有效位数提高精度', '让所有浮点数的长度都相同且无需阶码', '避免对阶操作'],
      answer: 1,
      explanation: '规格化要求尾数绝对值落在规定区间，使有效数字位数得到充分利用并保证表示唯一。它不改变阶码必须为 0，仍需阶码字段，也不能免除对阶步骤。',
      tags: ['理解']
    },
    {
      id: 'GP-162', module: 'computer-system', topic: '定点纯小数编码', difficulty: 3, points: ['computer-system|数据表示与运算'],
      stem: '用 8 位定点纯小数补码表示 -0.25，其机器码为（ ）。',
      options: ['00100000', '11011111', '11100000', '10100000'],
      answer: 2,
      explanation: '+0.25 的 8 位定点纯小数为 00100000，求负数补码时符号位不变、其余各位取反再末位加 1，得到 11100000。00100000 表示正数，10100000 与 11011111 都不是正确的补码结果。',
      tags: ['计算']
    },
    {
      id: 'GP-163', module: 'computer-system', topic: 'CRC 编码格式', difficulty: 3, points: ['computer-system|总线、I/O 与可靠性'],
      stem: 'CRC 编码中，若生成多项式 G(x) 的最高次幂为 r，则发送端最终发送的码字是（ ）。',
      options: ['仅 r 位校验位', '原信息位直接加上 r 个 0', '信息位取反后接生成多项式', '信息位后接 r 位余数，构成可被 G(x) 整除的码字'],
      answer: 3,
      explanation: '发送端在信息位后补 r 个 0，用 G(x) 相除得到 r 位余数，再把余数附加到原信息位后发送，使整个码字能被 G(x) 整除。只发校验位或只补零都不构成完整码字，取反信息位无意义。',
      tags: ['计算']
    },
    {
      id: 'GP-164', module: 'os', topic: '文件访问权限', difficulty: 3, points: ['os|文件与设备管理'],
      stem: '文件系统采用访问控制列表（ACL）的主要目的是（ ）。',
      options: ['为每个文件精细指定不同用户或用户组的访问权限', '提高磁盘空间利用率', '加快文件检索速度', '自动修复文件损坏'],
      answer: 0,
      explanation: 'ACL 为每个对象列出主体及其权限，能实现比属主/同组/其他更细粒度的授权。它不提升空间利用率、不加速检索，也不具备修复文件的功能。',
      tags: ['理解']
    },
    {
      id: 'GP-165', module: 'database', topic: 'SQL 授权', difficulty: 1, points: ['database|SQL'],
      stem: 'SQL 语句 GRANT UPDATE ON Employee TO U2 的含义是（ ）。',
      options: ['允许 U2 删除 Employee 表', '允许 U2 修改 Employee 表中的数据', '把 Employee 表的属主改为 U2', '允许 U2 查询但不能修改 Employee 表'],
      answer: 1,
      explanation: 'GRANT UPDATE 授予的是对指定表执行更新操作的权限，不涉及删除、查询或对象所有权变更。删除需要 DELETE 权限，查询需要 SELECT 权限，属主变更需使用其他机制。',
      tags: ['必背']
    },
    {
      id: 'GP-166', module: 'database', topic: 'SQL 分组', difficulty: 1, points: ['database|SQL'],
      stem: 'SQL 查询中使用 GROUP BY 子句的作用是（ ）。',
      options: ['按指定条件筛选行', '对查询结果排序', '按一个或多个列的值把行划分成组，以便对各组使用聚合函数', '限定返回的列数'],
      answer: 2,
      explanation: 'GROUP BY 把具有相同列值的元组归为一组，通常与 COUNT、SUM 等聚合函数配合。筛选行用 WHERE，排序用 ORDER BY，限定返回行数可用 TOP 或 LIMIT。',
      tags: ['理解']
    },
    {
      id: 'GP-167', module: 'computer-system', topic: '浮点数运算·溢出', difficulty: 2, points: ['computer-system|数据表示与运算'],
      stem: '浮点数运算中，若运算结果的阶码超过机器所能表示的最大阶码，这种情况称为（ ）。',
      options: ['下溢', '尾数溢出', '阶码下溢', '上溢'],
      answer: 3,
      explanation: '阶码超出最大可表示值时发生上溢，结果视为无穷大或需特殊处理；阶码小于最小可表示值称为下溢，尾数溢出可通过右规调整阶码解决。',
      tags: ['易错']
    },
    {
      id: 'GP-168', module: 'os', topic: 'SPOOLing 技术', difficulty: 2, points: ['os|文件与设备管理'],
      stem: 'SPOOLing 技术的主要作用是（ ）。',
      options: ['把独占设备改造成可共享的逻辑设备', '提高 CPU 主频', '增加内存物理容量', '替代磁盘调度算法'],
      answer: 0,
      explanation: 'SPOOLing 利用磁盘作为缓冲，将慢速独占设备（如打印机）虚拟为多个用户可共享的逻辑设备，提高设备利用率。它不改变 CPU 频率或内存容量，也不取代磁盘调度。',
      tags: ['理解']
    },
    {
      id: 'GP-169', module: 'database', topic: 'SQL HAVING 子句', difficulty: 2, points: ['database|SQL'],
      stem: 'SQL 中 HAVING 子句与 WHERE 子句的主要区别是（ ）。',
      options: ['HAVING 用于排序而 WHERE 用于分组', 'HAVING 对分组后的结果进行筛选，可使用聚合函数；WHERE 在分组前筛选行', '两者完全等价', 'HAVING 只能用于没有 GROUP BY 的查询'],
      answer: 1,
      explanation: 'WHERE 在分组之前过滤元组，不能直接使用聚合函数；HAVING 在 GROUP BY 之后过滤分组，条件中常出现 COUNT、SUM 等聚合结果。排序由 ORDER BY 完成，二者并不等价。',
      tags: ['易错']
    }
  ]);
})(window.RK);
