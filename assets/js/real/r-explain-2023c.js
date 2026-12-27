/* r-explain-2023c.js —— 2023 上半年真题四段解析（43~75） */
(function (RK) {
  RK.real.registerExplanations({
    'ZR-2023-05-041': {
      idea: '序列图强调对象之间按时间顺序的交互：横轴排对象，纵轴表时间，消息箭头表示调用次序。',
      derivation: '题干几种说法分别对应不同的图：周边环境中对外提供的可见服务是用例图；某一时刻的一组对象及其关系是对象图；系统内从一个活动到另一个活动的流程是活动图；按时间顺序组织的对象间交互活动才是序列图。序列图用生命线与消息箭头刻画消息收发的先后，故其描述为以时间顺序组织的对象之间的交互活动。',
      points: '序列图由对象生命线与消息组成，纵向表时间、横向排对象；用例图描述系统对外可见的服务；对象图是某一时刻的对象快照；活动图描述活动与控制流。',
      pitfalls: '把序列图与通信图、对象图混淆；误以为序列图描述系统对外的功能服务。',
      source: 'docs/真题/2009-2023真题答案解析/【富国老师】2023年上半年软件设计师上午真题及答案解析.pdf'
    },
    'ZR-2023-05-042': {
      idea: 'Loop(1..2) 是循环组合片段：片段内消息整体重复 1 到 2 次，片段外的消息在循环结束后才执行。',
      derivation: '片段内先发消息 a（:A 到 :B），再发消息 b（:B 到 :C），按图中自上而下、自左向右的次序执行；消息 c 位于片段之外，只有循环结束才发送。循环执行一次得到 a→b→c，执行两次得到 a→b→a→b→c。循环必须整体重复，不能先发 c 再回头补循环，也不能跳过片段直接发 c。',
      points: '组合片段 Loop(n..m) 表示片段内消息重复 n 至 m 次；片段外消息位于循环之后；消息次序由纵向位置与箭头方向确定。',
      pitfalls: '认为可以先发 c 再补做循环；认为最少次数为零而跳过片段；把 a 与 b 的先后颠倒。',
      source: 'docs/真题/2009-2023真题答案解析/【富国老师】2023年上半年软件设计师上午真题及答案解析.pdf'
    },
    'ZR-2023-05-043': {
      idea: 'UML 包是模型元素的组织单元，包内元素须名称唯一，一个元素只能被一个包拥有。',
      derivation: '包可以拥有类、接口、构件、节点，也可嵌套其他包，且同一包内元素不能重名。但一个模型元素只能归属一个包，不能同时被多个包拥有，故「一个元素可以被多个包拥有」不正确。',
      points: '包可拥有类、接口、构件、节点并可嵌套；同一包内元素名唯一；一个元素只能属于一个包。',
      pitfalls: '认为一个元素可被多个包同时拥有；把包内元素重名当成允许。',
      selfComposed: true
    },
    'ZR-2023-05-044': {
      idea: '用复制已有实例代替新建、并要求被复制类声明克隆接口的做法，是原型模式。',
      derivation: '类图中 Resume 与 WorkExperience 都实现 cloneable 接口并带有 clone()，生成新简历时先复制现有简历对象，再按需替换其中的工作经历，既复用代码又让每份简历内容不同。这正符合原型模式的定义：用原型实例指定创建对象的种类，通过复制这些原型创建新对象。',
      points: '原型模式以复制代替新建，适合创建成本高或结构复杂的对象；被复制类需实现带 clone 的接口；按成员类型选择深拷贝或浅拷贝。',
      pitfalls: '把复制创建对象误认为工厂方法或生成器；忽略成员对象的深拷贝，导致副本与原对象共享引用。',
      source: 'docs/真题/2009-2023真题答案解析/【富国老师】2023年上半年软件设计师上午真题及答案解析.pdf'
    },
    'ZR-2023-05-045': {
      idea: '设计模式按用途分为创建型、结构型、行为型，原型模式关注对象创建，属创建型。',
      derivation: '原型模式解决的是如何创建对象，用复制现有实例产生新实例，与单例、工厂方法、抽象工厂、生成器同属创建型；结构型关注类与对象的组合方式，行为型关注职责分配与对象间交互。故原型模式属于创建型。',
      points: '创建型含单例、工厂方法、抽象工厂、生成器、原型；结构型含适配器、桥接、组合、装饰、外观、享元、代理；行为型含职责链、命令、解释器、迭代器、中介者、备忘录、观察者、状态、策略、模板方法、访问者。',
      pitfalls: '把原型模式归入结构型或行为型；以为复制对象属于对象间的交互职责。',
      source: 'docs/真题/2009-2023真题答案解析/【富国老师】2023年上半年软件设计师上午真题及答案解析.pdf'
    },
    'ZR-2023-05-046': {
      idea: '同一需求有多种实现方式（不同定价策略），且需要能灵活替换，适合用策略模式。',
      derivation: '根据季节、节假日推出不同的定价算法（淡季打折、一口价等），本质是一组可互换的算法，希望彼此独立、便于切换扩展，正是策略模式的应用场景。状态模式强调随内部状态改变行为，观察者用于通知，命令封装请求。选「策略模式」。',
      points: '策略模式封装一族可互换的算法；客户可在运行时切换策略；新增算法无需修改原有代码。',
      pitfalls: '把随内部状态改变行为当成策略模式；混淆策略与状态模式。',
      selfComposed: true
    },
    'ZR-2023-05-047': {
      idea: '策略模式的意图是把一系列算法封装起来并使它们可相互替换。',
      derivation: '策略模式定义一族算法，各自封装成类，客户可按需要选择并互换，使算法变化独立于使用它的客户。A 是命令模式意图，B 是观察者，C 是状态模式。选「定义一系列的算法，把它们一个个封装起来，并且使它们可以相互替换」。',
      points: '策略模式定义并封装一系列算法，使其可相互替换；算法变化独立于使用它的客户；符合开闭原则。',
      pitfalls: '把命令模式封装请求的意图当成策略意图；混淆策略与状态模式。',
      selfComposed: true
    },
    'ZR-2023-05-048': {
      idea: 'Python 内置函数 type() 返回对象的类型。',
      derivation: 'type(x) 返回对象 x 的类型；str() 转字符串，id() 返回对象内存地址标识，object() 创建基础对象。故选 type()。',
      points: 'type() 返回对象所属类型；str() 转为字符串；id() 返回对象标识；isinstance() 判断类型归属。',
      pitfalls: '把 id() 当成返回类型；混淆 type 与 isinstance 的用途。',
      selfComposed: true
    },
    'ZR-2023-05-049': {
      idea: 'Python 中单元素元组必须在元素后加逗号，(1) 只是带括号的整数。',
      derivation: '(1,2,1,2) 是元组；1,2,1,2 以逗号分隔也是元组；tuple() 创建空元组；而 (1) 中括号仅作分组，结果是整数 1，不是元组。故 (1) 不能定义元组。',
      points: '单元素元组须写成带逗号的形式；逗号而非括号决定是否为元组；tuple() 生成空元组；元组不可变。',
      pitfalls: '把 (1) 当成单元素元组；只依赖括号而忽略逗号。',
      selfComposed: true
    },
    'ZR-2023-05-050': {
      idea: 'Python 没有 switch...case 语句（3.10 前的传统说法），选择结构用 if...elif...else。',
      derivation: 'for 可迭代序列、for/while 后可接 else、支持嵌套循环均是 Python 特性。传统 Python 不提供 switch...case 语句，选择结构用 if 系列表示。故「可以用 if...else 和 switch...case」的说法不正确。',
      points: 'Python 多用 if...elif...else 表示多分支；for 与 while 后可带 else；传统版本无 switch 语句。',
      pitfalls: '误以为 Python 支持 switch...case；把 for...else 的 else 当作条件分支。',
      selfComposed: true
    },
    'ZR-2023-05-051': {
      idea: '数据库三级模式抽象层次从高到低为：视图层（外模式）→ 逻辑层（概念模式）→ 物理层（内模式）。',
      derivation: '视图层是最高抽象、面向用户；逻辑层描述整体逻辑结构，比视图层低一层；物理层描述存储细节，层次最低。故「物理层是比逻辑层更高一层的抽象」错误，物理层应更低。',
      points: '外模式面向用户视图；概念模式描述全局逻辑结构；内模式描述物理存储；抽象层次由上到下依次降低。',
      pitfalls: '把物理层当成最高抽象；颠倒外模式、概念模式与内模式的层次。',
      selfComposed: true
    },
    'ZR-2023-05-052': {
      idea: 'Armstrong 公理的自反律：若 Y⊆X⊆U，则 X→Y 成立。',
      derivation: '自反律指属性集 X 必然函数决定其任意子集 Y（Y⊆X）。B 是传递律，C 是分解规则，D 是合并规则。选「若 Y⊆X⊆U，则 X→Y 为 F 所蕴含」。',
      points: '自反律：Y⊆X 时 X→Y 成立；增广律：X→Y 则 XZ→YZ；传递律：X→Y、Y→Z 则 X→Z。',
      pitfalls: '把分解规则与合并规则误当自反律；混淆三条 Armstrong 公理。',
      selfComposed: true
    },
    'ZR-2023-05-053': {
      idea: '候选码是能决定全部属性的最小属性集，通过求属性闭包判断。',
      derivation: '对 F={AB→C, CD→B}：ABD 的闭包，由 AB→C 得 ABC，含 D 后由 CD→B 已满足，闭包含全部 ABCD；ACD 的闭包，由 CD→B 得 B，再由 AB→C 满足，闭包也含全部。且二者都是最小集，故有 ABD 和 ACD 两个候选码。选该项。',
      points: '候选码是能决定全部属性且无冗余的最小属性集；用属性闭包判断；ABD 与 ACD 的闭包都是全部属性。',
      pitfalls: '漏掉一个候选码而只答一个；把超码当成候选码，忽略最小性要求。',
      selfComposed: true
    },
    'ZR-2023-05-054': {
      idea: '主属性指出现在任意候选码中的属性，其余为非主属性。',
      derivation: '由上一题候选码为 ABD 和 ACD，A、B、C、D 四个属性都至少出现在一个候选码中，故主属性 4 个，非主属性 0 个。选「4 和 0」。',
      points: '主属性是出现在任一候选码中的属性；非主属性不出现在任何候选码中；本题四个属性全为主属性。',
      pitfalls: '把主属性理解为某一个候选码的全部属性；漏算只出现在另一候选码中的属性。',
      selfComposed: true
    },
    'ZR-2023-05-055': {
      idea: 'SQL 授权语法为 GRANT 权限 ON 对象 TO 用户。',
      derivation: '授予插入权限须写 INSERT 并紧跟 ON 指明对象表：GRANT INSERT ON TABLE Students TO User1。空一应填「INSERT ON」。选该项。',
      points: '授权语句格式为 GRANT 权限 ON 对象 TO 用户；权限后必须跟 ON；INSERT 表示插入权限。',
      pitfalls: '漏写 ON 造成语法错误；把权限关键字与对象名的顺序颠倒。',
      selfComposed: true
    },
    'ZR-2023-05-056': {
      idea: 'GRANT ... WITH GRANT OPTION 表示被授权者可以把该权限再授予他人。',
      derivation: '按题意应允许 User1 转授权限，标准语法是在 GRANT 语句末尾加 WITH GRANT OPTION；WITH CHECK OPTION 用于视图约束，PUBLIC 指所有用户。按标准语义此处应为 WITH GRANT OPTION。',
      points: 'WITH GRANT OPTION 允许被授权者转授权限；WITH CHECK OPTION 约束视图更新；PUBLIC 表示全体用户。',
      pitfalls: '把 WITH CHECK OPTION 当成转授权限；混淆转授权与视图校验。',
      selfComposed: true
    },
    'ZR-2023-05-057': {
      idea: '用栈求值算术表达式时，操作数栈的深度取决于表达式嵌套的最深待结合层次。',
      derivation: '对 10*(40-30/5)+20：先压 10、40、30、5，此时栈深 4；算 30/5=6 得 10、40、6；再算 40-6=34 得 10、34；算 10*34=340 得 340；压 20 得 340、20；最后相加。栈最大深度为 4，故容量至少 4。选 4。',
      points: '操作数栈深度由表达式嵌套的最深层次决定；先算乘除后算加减；括号内先求值。',
      pitfalls: '只按括号层数估算栈深；忽略乘号左侧的操作数 10 仍留在栈中。',
      selfComposed: true
    },
    'ZR-2023-05-058': {
      idea: '哈夫曼编码是前缀码，码长必须满足 Kraft 不等式 Σ2^(−li) ≤ 1，否则无法构成前缀码。',
      derivation: '前三组码长的 Kraft 和均为 1；第四组码长为 2、2、3、3、3，Σ2^(−li)=1/4+1/4+1/8+1/8+1/8=7/8<1：虽无前缀冲突，但哈夫曼树必为满二叉树（每个内部结点都有两个孩子，Kraft 和恰为 1），该码组无法构成满二叉树，故不可能。选项中的首字符是数字 0，不是字母 O。',
      points: '哈夫曼编码是前缀码；码长满足 Kraft 不等式 Σ2^(−li)≤1；频率高的字符码字更短；等长码也可满足前缀条件。',
      pitfalls: '只检查两两前缀关系而漏算 Kraft 和；把码字首字符的数字 0 看成字母 O。',
      selfComposed: true
    },
    'ZR-2023-05-059': {
      idea: '邻接表上广度优先遍历每访问一个顶点扫描其边表一次，复杂度为顶点数加弧数。',
      derivation: 'BFS 中每个顶点入队出队一次（O(n)），每条弧在扫描邻接表时各被检查一次（有向图 e 条弧，O(e)），总时间复杂度 O(n+e)。选 O(n+e)。',
      points: '邻接表上 BFS 时间 O(n+e)；每个顶点入队出队一次；每条弧扫描一次；邻接矩阵存储则为 O(n²)。',
      pitfalls: '把邻接表遍历记成 O(n²)；忽略有向图按弧数而非边数计。',
      selfComposed: true
    },
    'ZR-2023-05-060': {
      idea: '折半查找每次把查找区间对半分，比较的关键字序列必须对应同一棵判定树上自根向下的路径。',
      derivation: '序列 90,85,61,77,42：先在 90 比较后转左半区，再 85 后继续左半区到 61，接着却出现 77——它位于 61 的右侧而超出当前区间约束，判定树路径不可能这样跳转。其余序列都符合逐次折半的区间收缩。',
      points: '折半查找每次比较后区间折半；比较序列须对应判定树上自根向下的路径；判定树是二叉排序树。',
      pitfalls: '只看数值大小不看区间收缩；忽略转向后关键字须落在新的区间内。',
      selfComposed: true
    },
    'ZR-2023-05-061': {
      idea: '森林转二叉树用左孩子—右兄弟表示法：第一棵树为根，其余树成为根的右孩子链。',
      derivation: '转换后二叉树的根是第一棵树；其右子树由第二、第三棵树依次作为右兄弟串成，包含第二棵树的 n_2 个结点和第三棵树的 n_3 个结点，共 n_2+n_3。选该项。',
      points: '森林转二叉树采用左孩子右兄弟表示；第一棵树的根成为二叉树根；其余树依次成为根的右孩子链。',
      pitfalls: '把右子树当成第一棵树；计算时漏加第三棵树的结点数。',
      selfComposed: true
    },
    'ZR-2023-05-062': {
      idea: '常见 O(nlogn) 排序算法中，稳定的是归并排序。',
      derivation: '归并排序时间复杂度 O(nlogn) 且稳定（相等元素相对次序不变）。堆排序与快速排序虽也是 O(nlogn) 但不稳定，直接插入排序稳定但为 O(n²)。故选归并排序。',
      points: '归并排序 O(nlogn) 且稳定；堆排序与快速排序不稳定；直接插入排序稳定但为 O(n²)。',
      pitfalls: '把快速排序当成稳定排序；只记时间复杂度而忽略稳定性。',
      selfComposed: true
    },
    'ZR-2023-05-063': {
      idea: '要求 O(nlogn) 且原地（辅助空间 O(1)）的排序是堆排序。',
      derivation: '堆排序时间复杂度 O(nlogn)，只需常数辅助空间，属于原地排序。归并排序需 O(n) 辅助数组，快速排序平均需 O(logn) 递归栈，均不满足空间 O(1)。选堆排序。',
      points: '堆排序 O(nlogn) 且辅助空间 O(1)；归并排序需 O(n) 辅助数组；快速排序递归栈平均 O(logn)。',
      pitfalls: '误认为快速排序空间为 O(1)；把归并排序当成原地排序。',
      selfComposed: true
    },
    'ZR-2023-05-064': {
      idea: 'Kruskal 每次选权值最小且不成环的边，逐步扩大森林直到连通，是典型的贪心策略。',
      derivation: '算法按边权递增依次考察：先取 A-C(1)、D-F(2)、B-E(3)，此时 A、C 与 D、F 与 B、E 各自成片；再取 C-E(4) 把 B、E 一侧并入，取 C-F(4) 把 D、F 一侧并入，共 5 条边连通 6 个顶点。每步都取当前最优且不反悔，既不回溯也不分解子问题，故设计策略为贪心法。',
      points: 'Kruskal 属贪心，按边权递增选边并用并查集判环，复杂度 O(elog2e)，适合稀疏图；Prim 同属贪心，按顶点扩展，适合稠密图。',
      pitfalls: '把 Kruskal 当成动态规划或分治；忘记判环而选出回路。',
      source: 'docs/真题/2009-2023真题答案解析/【富国老师】2023年上半年软件设计师上午真题及答案解析.pdf'
    },
    'ZR-2023-05-065': {
      idea: '最小生成树的权值等于所选 n-1 条边的权值之和。',
      derivation: '按 Kruskal 依次选入 A-C(1)、D-F(2)、B-E(3)、C-E(4)、C-F(4)，合计 1+2+3+4+4=14。复核：六个顶点全部连通且无回路，边数 5 恰为顶点数减一，符合生成树要求。',
      points: '最小生成树恰好 n-1 条边且无回路；同一图的最小生成树可能不唯一，但权值唯一；Kruskal 与 Prim 得到的权值相同。',
      pitfalls: '漏选 C-F(4) 导致只有 5 个顶点连通；把 8 或 9 这样的大边选入使总权值偏大。',
      source: 'docs/真题/2009-2023真题答案解析/【富国老师】2023年上半年软件设计师上午真题及答案解析.pdf'
    },
    'ZR-2023-05-066': {
      idea: 'WWW（万维网）以 HTTP 作为其应用层控制与传输协议。',
      derivation: '浏览器与 Web 服务器之间用 HTTP 请求/响应交互，故 WWW 的控制协议是 HTTP。FTP 用于文件传输，SSL 是安全层，DNS 做域名解析。选 HTTP。',
      points: 'WWW 以 HTTP 作为应用层控制协议；HTTP 默认 80 端口；FTP 传文件、DNS 解析域名。',
      pitfalls: '把 SSL 或 FTP 当成 WWW 的控制协议；混淆应用层协议与安全层。',
      selfComposed: true
    },
    'ZR-2023-05-067': {
      idea: 'Linux 下常用的 Web 服务器是 Apache（IIS 是 Windows 平台的）。',
      derivation: 'Apache 是 Linux 上最典型的 Web 服务器；IIS 属于 Windows，NFS 是网络文件系统，MySQL 是数据库。选 Apache。',
      points: 'Apache 是 Linux 平台的主流 Web 服务器；IIS 运行于 Windows；NFS 是网络文件系统，MySQL 是数据库。',
      pitfalls: '把 IIS 当成 Linux 上的 Web 服务器；混淆 Web 服务器与数据库。',
      selfComposed: true
    },
    'ZR-2023-05-068': {
      idea: '按本题来源口径，Apache 的默认 Web 目录记为 /home/httpd。',
      derivation: '四个备选项中，/etc/httpd 是配置目录、/var/log/httpd 是日志目录、/etc/home 非标准路径，本题登记的默认 Web 文档目录为 /home/httpd。选该项（不同发行版默认路径有差异，考试按题面给定口径）。',
      points: 'Apache 配置目录为 /etc/httpd；日志目录为 /var/log/httpd；默认网页目录按发行版与题面口径确定。',
      pitfalls: '把配置目录当成网页根目录；忽略不同发行版的路径差异。',
      selfComposed: true
    },
    'ZR-2023-05-069': {
      idea: 'SNMP（简单网络管理协议）在传输层使用 UDP。',
      derivation: 'SNMP 基于 UDP 工作，管理站与代理之间用无连接的报文交换（默认端口 161/162），开销小。TCP/IP/ICMP 都不是其传输层协议。选 UDP。',
      points: 'SNMP 基于 UDP 传输；代理默认监听 161 端口，陷阱报文发往 162；轮询与中断通告结合。',
      pitfalls: '误认为 SNMP 使用 TCP；混淆 161 与 162 端口的用途。',
      selfComposed: true
    },
    'ZR-2023-05-070': {
      idea: '网页打不开但即时聊天正常，说明网络连接与 IP 正常，问题在域名解析。',
      derivation: '即时聊天软件使用正常表明 IP 连通性、网卡、链路都正常；网页需先把域名解析为 IP，若 DNS 配置错误则域名无法解析，导致打不开网页。选「DNS 配置错误」。',
      points: '网页访问需先把域名解析为 IP；即时通信可直连 IP；DNS 故障时域名无法解析而 IP 仍通。',
      pitfalls: '把故障归为网卡或链路不通；忽略 IP 可通而域名不通这一现象。',
      selfComposed: true
    },
    'ZR-2023-05-071': {
      idea: '英语填空：低代码通过可视化（visual）构件块自动生成代码。',
      derivation: '后文举例 drag-and-drop、pull-down menu interfaces 都是可视化操作，故填 visual building blocks（可视化构件块）。component-based/object-oriented/structural 均不能概括拖拽下拉的可视特征。选 visual。',
      points: '低代码通过可视化构件块自动生成代码；拖拽与下拉菜单属可视化操作；构件可复用。',
      pitfalls: '忽略拖拽与下拉菜单体现的是可视化操作；把面向对象或结构化当成其特征。',
      selfComposed: true
    },
    'ZR-2023-05-072': {
      idea: '英语填空：这种自动化（automation）让低代码用户专注于差异化部分。',
      derivation: '空格指代前文「通过可视化构件块自动代码生成」这一机制，This automation allows users to focus on the differentiator 语义连贯。block/function/method 不能概括前文整段机制。选 automation。',
      points: 'automation 指代前文由可视化构件块自动生成代码的机制；this 承接上文整段机制。',
      pitfalls: '只按空格前后的单词选词；忽略 this 指代的是整段自动化机制。',
      selfComposed: true
    },
    'ZR-2023-05-073': {
      idea: '英语填空：无代码完全依赖可视化工具，采取彻底「放手（hands-off）」的方式。',
      derivation: '前半句说低代码仍有脚本或手工编码的「handholding」，用 while 对比，无代码则 completely hands-off（完全不需手工介入），与 100% dependence on visual tools 呼应。选 hands-off。',
      points: 'hands-off 表示完全不手工介入；while 引导前后两种情况对比；无代码对可视化工具的依赖比例更高。',
      pitfalls: '把 hands-off 理解成贬义的放手不管；忽略与 handholding 的对照关系。',
      selfComposed: true
    },
    'ZR-2023-05-074': {
      idea: '英语填空：IDE 带有内置（built-in）特性，如 API、代码模板、可复用插件。',
      derivation: '所列举的 APIs、code templates、reusable plug-in modules 是 IDE 自带的内置功能，用 built-in features 表达最准确。reusable 只能形容插件，不能概括全部。选 built-in。',
      points: 'built-in features 指 IDE 自带特性；API、代码模板与可复用插件均属内置；built-in 修饰整体特性。',
      pitfalls: '用 reusable 概括全部特性；忽略 reusable 只修饰插件模块。',
      selfComposed: true
    },
    'ZR-2023-05-075': {
      idea: '英语填空：低代码让专业开发者把精力转向「最后一公里」的开发（development）。',
      derivation: '句意为低代码主要用于自动化通用编码环节，从而把精力重新投向最后 mile 的 development（真正的开发难点）。the last mile of development 是常见表达，与前文 redirect effort 呼应。选 development。',
      points: 'the last mile of development 指开发中最后的一公里；redirect effort 表示转移精力。',
      pitfalls: '填 coding 或 programming 而忽略固定搭配；脱离上下文语义选词。',
      selfComposed: true
    }
  });
})(window.RK);
