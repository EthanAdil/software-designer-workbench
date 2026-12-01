/* r-explain-2022c.js —— 2022 下半年真题四段解析（46~75） */
(function (RK) {
  RK.real.registerExplanations({
    'ZR-2022-11-046': {
      idea: '责任链模式适用于「能处理请求的对象集合在运行时应被动态指定」的场景。',
      derivation: '题干中日志处理对象按级别串联、可灵活增删调整处理者，处理请求的对象集合是动态决定的，符合责任链的适用情形。保存状态供恢复是备忘录模式，条件语句多分支可用策略模式替代。选「可处理一个请求的对象集合应被动态指定」。',
      points: '责任链适用于多个对象都可能处理同一请求、处理者集合需运行时动态确定的场景；发送者无需知道最终由谁处理；链序会影响结果。',
      pitfalls: '把动态指定处理者误解为动态选择算法；忽略链上无人处理时的兜底。',
      selfComposed: true
    },
    'ZR-2022-11-047': {
      idea: '用一个统一接口把不同接口（驱动方法）转换为客户端期望的接口，是适配器模式的用途。',
      derivation: '电能与光能汽车驱动方法各异，客户端希望调用统一驱动接口。适配器模式把一个类的接口转换成客户希望的另一个接口，屏蔽差异；中介者降低对象间耦合，观察者实现发布订阅，访问者对元素增加新操作。选「适配器」。',
      points: '适配器把一个类的接口转换成客户希望的另一个接口，使接口不兼容的类协同工作；分对象适配器与类适配器；用于复用已有组件。',
      pitfalls: '把适配器与装饰器混淆，装饰器增强功能而不改接口；以为适配器修改原类接口。',
      selfComposed: true
    },
    'ZR-2022-11-048': {
      idea: 'Python 异常处理关键字是 try、except、else、finally，raise 用于主动抛出异常。',
      derivation: 'Python 用 except 捕获异常，不存在 catch 关键字（那是 Java/C++ 的用法）。try...except、try...except...finally、raise 都是合法结构。故选 try...catch... 不是合法异常处理结构。',
      points: 'Python 用 try、except、else、finally 处理异常；没有 catch 关键字；raise 用于主动抛出异常。',
      pitfalls: '把 Java 或 C++ 的 catch 套到 Python；认为 finally 只在无异常时执行。',
      selfComposed: true
    },
    'ZR-2022-11-049': {
      idea: '切片 [start:stop:step] 中 step 为负表示反向取，取到 stop（不含）为止。',
      derivation: 'list(range(11)) 为 [0..10]。[10:0:-2] 从下标 10 开始、步长 −2、到下标 0 之前停止，依次取下标 10、8、6、4、2，对应值 [10,8,6,4,2]；下标 0 因不含终点而被排除。选该项。',
      points: '切片 [start:stop:step] 不包含 stop 下标对应元素；step 为负表示从后向前取，默认起点为末尾；步长绝对值决定跨度。',
      pitfalls: '把终点下标当成包含在内；反向切片时仍按正步长推起止位置。',
      selfComposed: true
    },
    'ZR-2022-11-052': {
      idea: '候选键由能否唯一决定全部属性判断；非主属性对码的传递依赖会造成冗余与操作异常。',
      derivation: '教师号→（姓名、部门号、岗位、联系地址），再由岗位→薪资，故教师号的闭包包含全部属性，教师号是主键。薪资通过岗位间接依赖教师号，形成传递依赖，导致同一岗位的薪资重复存储、插入无教师岗位薪资困难、删除教师丢失薪资信息，即存在冗余及插入/删除异常。选该项。',
      points: '主键是能唯一决定全部属性的最小属性组；非主属性对码的传递依赖造成冗余；冗余会引发插入、删除与更新异常。',
      pitfalls: '把含主键的超级键当成主键；只看能否决定全部属性而忽略最小性。',
      selfComposed: true
    },
    'ZR-2022-11-053': {
      idea: '范式判定：有传递依赖且已消除部分依赖时最高达到 2NF。',
      derivation: '关系 T 的属性都完全依赖于单一主键教师号（无部分依赖），满足 2NF；但存在非主属性薪资对教师号的传递依赖（教师号→岗位→薪资），不满足 3NF。故最高达到 2NF。',
      points: '2NF 要求消除非主属性对码的部分依赖；3NF 要求再消除非主属性对码的传递依赖；存在传递依赖时最高只达 2NF。',
      pitfalls: '把传递依赖误判为部分依赖；认为达到 2NF 就自然满足 3NF。',
      selfComposed: true
    },
    'ZR-2022-11-056': {
      idea: '数据库故障分事务故障、系统故障、介质故障，按故障影响范围与原因区分。',
      derivation: '表达式 x/y 中 y=0 导致除零错误，是事务程序执行中因逻辑/输入错误引发的异常，只影响当前事务，撤销该事务即可恢复，属于事务故障。系统故障指宕机，介质故障指磁盘损坏。选「事务故障」。',
      points: '事务故障源于事务内部逻辑错误、输入错误或死锁，只影响该事务；系统故障指宕机断电，需重做已提交事务；介质故障靠备份恢复。',
      pitfalls: '把除零等程序错误当成系统故障；认为事务故障要恢复整个数据库。',
      selfComposed: true
    },
    'ZR-2022-11-058': {
      idea: '中序遍历顺序为左子树—根—右子树，据此判断两结点的先后。',
      derivation: '若中序遍历中 n 排在 m 之前，说明 m 位于 n 的右子树一侧（或在 n 右边），即 m 在 n 的右边。若 m 是 n 的左子孙则会排在 n 之前，与题意相反。选「m 在 n 的右边」。',
      points: '中序遍历按左子树、根、右子树的次序访问；左子树结点全部先于根，右子树结点全部后于根；据此可判断两结点的左右位置。',
      pitfalls: '把中序当先序，误以为根最先访问；忽略中序先后只反映左右位置关系。',
      selfComposed: true
    },
    'ZR-2022-11-059': {
      idea: '邻接矩阵用 n×n 的二维数组记录任意两顶点间是否相邻。',
      derivation: 'n 个顶点的图，邻接矩阵每个顶点对应一行一列，矩阵规模为 n×n = n²，与边数 e 无关。选 n²。',
      points: 'n 个顶点的邻接矩阵为 n×n 数组，空间 O(n²) 且与边数无关；无向图矩阵对称，有向图一般不对称；适合稠密图。',
      pitfalls: '把邻接矩阵空间算成 O(n+e)；认为稀疏图也适合用邻接矩阵存储。',
      selfComposed: true
    },
    'ZR-2022-11-060': {
      idea: 'B- 树与 B+ 树的关键区别之一是叶子结点是否用指针串成有序链表。',
      derivation: 'B- 树根最多 m 棵子树、所有叶子在同一层、结点内关键字有序，这些都是正确性质。把叶子结点用指针链接成有序表是 B+ 树的特征，B- 树没有。选该项为错误说法。',
      points: 'm 阶 B- 树根最多 m 棵子树，所有叶子在同一层；结点内关键字有序；叶子串成有序链表是 B+ 树的特征。',
      pitfalls: '把 B+ 树的叶链特征安到 B- 树；记错根结点子树数的下限。',
      selfComposed: true
    },
    'ZR-2022-11-061': {
      idea: '比较常见排序的辅助空间：归并 O(n)，快排 O(logn) 递归栈，堆排/冒泡 O(1)。',
      derivation: '归并排序需要与原数组等长的辅助数组，空间 O(n)；快速排序递归栈平均 O(logn)；堆排序与冒泡排序只需常数额外空间。故占用辅助空间最多的是归并排序。',
      points: '归并排序需与原表等长的辅助数组，空间 O(n)；快速排序递归栈平均 O(logn)、最坏 O(n)；堆排序与冒泡排序为 O(1)。',
      pitfalls: '把快排递归栈忽略成常数空间；用时间复杂度代替辅助空间比较。',
      selfComposed: true
    },
    'ZR-2022-11-062': {
      idea: '折半查找每次把查找区间减半并独立求解子问题，属于分治策略。',
      derivation: '折半查找把有序表分成两半，依据比较结果只在其中一半继续查找，是「分解—求解子问题」的分治思想（退化的分治，只解一个子问题）。动态规划、贪心、回溯均不符合。选「分治」。',
      points: '折半查找每轮把有序区间对半划分，只在可能的一半继续；属分治思想，每轮只求解一个子问题；要求顺序存储且有序。',
      pitfalls: '把折半查找归为贪心或动态规划；忽略其只适用于有序顺序表。',
      selfComposed: true
    },
    'ZR-2022-11-063': {
      idea: '折半查找的平均比较次数由判定树各结点的层数求和得到。',
      derivation: '对 10 个元素构造折半查找判定树，成功查找各元素比较次数之和为 29，元素数 10，平均 29/10；失败查找对应外部结点（共 11 个）比较次数之和为 39，平均 39/11。选「29/10 和 39/11」。',
      points: '判定树内部结点对应成功查找，外部结点对应失败查找；成功平均比较次数为内部结点比较次数之和除以元素个数；失败除以外部结点数。',
      pitfalls: '把成功与失败的比较次数之和混用；外部结点数误取为元素个数而非其加一。',
      selfComposed: true
    },
    'ZR-2022-11-064': {
      idea: 'Dijkstra 算法每一步在当前未确定集合中选取距离源点最近的顶点，是贪心选择。',
      derivation: 'Dijkstra 每次局部地选择当前最短距离的顶点并确定其最短路径，不做全局回溯，这种「每步取当前最优」的策略属于贪心算法。分治、动态规划、回溯均非其策略。选「贪心算法」。',
      points: 'Dijkstra 每步从未确定集合中选距源点最近的顶点并确定其最短路径；这是每步取局部最优的贪心策略；要求边权非负。',
      pitfalls: '把 Dijkstra 当成动态规划；忽略负权边会让贪心选择失效。',
      selfComposed: true
    },
    'ZR-2022-11-066': {
      idea: 'VLAN 标签（802.1Q tag）被插入以太网 MAC 帧中，因此工作在第二层。',
      derivation: 'VLAN tag 是加在以太网帧首部的字段，用于标识帧所属虚拟局域网，由数据链路层设备（交换机）识别与处理，不涉及 IP 层。故在 OSI 的数据链路层实现。选「数据链路层」。',
      points: 'VLAN 标签按 802.1Q 插入以太网 MAC 帧，用于标识帧所属虚拟局域网；交换机据此划分广播域；该处理属数据链路层。',
      pitfalls: '把 VLAN 划到网络层；认为 VLAN 的作用是隔离 IP 子网并做路由。',
      selfComposed: true
    },
    'ZR-2022-11-067': {
      idea: 'Telnet 是明文远程登录协议，传输层基于 TCP。',
      derivation: 'Telnet 使用 TCP 23 端口建立可靠连接进行远程终端登录；它是明文传输（不安全），属于 C/S 而非 B/S，也不是分布式协议。选「基于 TCP」。',
      points: 'Telnet 基于 TCP，使用 23 端口；账号与口令明文传输，易被窃听；加密远程登录应使用 22 端口的 SSH。',
      pitfalls: '把 Telnet 说成基于 UDP；认为 Telnet 提供加密通道。',
      selfComposed: true
    },
    'ZR-2022-11-068': {
      idea: 'HTTPS = HTTP + SSL/TLS，加密传输、默认 443；HTTP 明文、默认 80。',
      derivation: '电子支付涉及敏感信息，必须使用加密的 HTTPS 保护传输安全，使用 HTTP 会有被窃听篡改的风险，故「电子支付类网站应使用 HTTP」错误。其余关于加密与端口的叙述均正确。',
      points: 'HTTPS 由 HTTP 与 SSL/TLS 组合，默认 443 端口；提供加密传输、身份认证与完整性校验；HTTP 为 80 端口明文。',
      pitfalls: '把 80 与 443 端口弄反；认为 HTTPS 只加密登录页面。',
      selfComposed: true
    },
    'ZR-2022-11-069': {
      idea: '把域名转换为 IP 地址是域名系统 DNS 的功能。',
      derivation: 'DNS（域名系统）负责域名与 IP 地址之间的解析映射；IP 地址解析（ARP）是 IP 到 MAC，路由选择由路由协议完成，传输控制是 TCP。选「域名解析」。',
      points: 'DNS 完成域名到 IP 地址的解析；ARP 完成 IP 地址到 MAC 地址的解析；路由选择由路由协议完成，传输控制由 TCP 负责。',
      pitfalls: '把域名解析与地址解析混为一谈；把 DNS 当成路由选择协议。',
      selfComposed: true
    },
    'ZR-2022-11-070': {
      idea: 'IP 地址逻辑可复用（尤其私有地址），而 MAC 地址由厂商烧录、全球唯一。',
      derivation: 'MAC 地址由 IEEE 分配给厂商并烧入网卡，具有全球唯一性；IP 地址可按网络拓扑动态分配、重复使用，私有地址在不同内网可重复。故「MAC 地址不具有唯一性」的说法错误。选该项。',
      points: 'MAC 地址由厂商烧录，设计上全球唯一；IP 地址按网络拓扑分配，可重复使用；私有地址可在不同内网重复出现。',
      pitfalls: '把 IP 地址的全球唯一当成必然；认为 MAC 地址可跨网段直接路由。',
      selfComposed: true
    },
    'ZR-2022-11-071': {
      idea: '英语填空考固定搭配：architecture style（架构风格）。',
      derivation: '句意「面向服务是一种架构风格，而 Web 服务是一种实现技术」。architectural style 是软件架构领域的标准术语，与后文 implementation technology 相对。选 style。',
      points: '面向服务是一种架构风格（architectural style）；Web 服务是该风格下的一种实现技术；风格描述构件组织与交互的惯用模式。',
      pitfalls: '把架构风格与实现技术等同；忽略 style 与实现技术的对应关系。',
      selfComposed: true
    },
    'ZR-2022-11-072': {
      idea: '英语填空与上一空呼应：Web 服务是一种实现技术（implementation technology）。',
      derivation: '前半句说面向服务是架构风格（architectural style），后半句对照说明 Web 服务是实现层面的技术，用 implementation technology 表达最恰当。选 technology。',
      points: '架构风格回答系统如何组织，实现技术回答用什么手段落地；Web 服务基于标准协议实现服务调用；二者抽象层次不同。',
      pitfalls: '把 Web 服务本身当成一种架构风格；混用 technology 与 style 的语义。',
      selfComposed: true
    },
    'ZR-2022-11-073': {
      idea: '英语填空：服务是定义良好接口（well-defined interfaces）的独立进程。',
      derivation: '空格描述服务之间「communicate using local channels」，前面应为「well-defined interfaces（定义良好的接口）」，这是 SOA 中服务的典型特征。functions/logics/formats 均不合搭配。选 interfaces。',
      points: 'SOA 中服务通过定义良好的接口对外暴露能力；接口作为服务契约屏蔽实现细节；服务之间借助规定通道通信并独立演化。',
      pitfalls: '用 functions 或 formats 代替 interfaces；忽略接口是服务契约的载体。',
      selfComposed: true
    },
    'ZR-2022-11-074': {
      idea: '英语填空：Web 服务非常适合作为面向服务环境的基础。',
      derivation: '句意「虽然 Web 服务非常适合作为面向服务环境的基础，但其定义并不要求体现 SOA 原则」。be well-suited as 表示「很适合作为」，符合语境。regarded 需搭配 as 但语义为「被认为」，不如 well-suited 贴切。选 well-suited。',
      points: 'be well-suited as 表示很适合作为；Web 服务常作为面向服务环境的基础；但遵循 SOA 原则并不强制使用 Web 服务。',
      pitfalls: '把 be regarded as 与 be well-suited as 混同；忽略后半句的转折语义。',
      selfComposed: true
    },
    'ZR-2022-11-075': {
      idea: '英语填空：无状态性（statelessness）常被视为 Web 服务的关键特征。',
      derivation: '后文「there is no technical reason that they should be stateless」明确提示本空主题是「无状态」，故填 statelessness，与后文 stateless 呼应。distribution/interconnection/dependence 均与后文不呼应。选 statelessness。',
      points: '无状态性指服务不保存跨请求的会话状态；无状态便于水平伸缩与故障恢复；后文 stateless 与该空形成词性呼应。',
      pitfalls: '被 distribution、interconnection 等词干扰；忽略后文 stateless 的复现提示。',
      selfComposed: true
    },
    'ZR-2022-11-017': {
      idea: '关键路径是活动图中耗时最长的路径，其长度即项目最短工期。',
      derivation: '各路径耗时：A→B→E→G→J 为 44；A→C→F→G→J 为 47；A→C→F→H→J 为 54；A→C→F→I→J 为 16+9+18+15=58；A→D→F→I→J 为 53。最长 58 天，故关键路径长度为 58。',
      points: '关键路径是从起点到终点耗时最长的路径；工期取关键路径长度；关键活动松弛为 0。',
      pitfalls: '把最短路径当工期；漏算 A→C→F→I→J 这条 58 天路径。',
      selfComposed: true
    },
    'ZR-2022-11-018': {
      idea: '关键路径上的活动延期会直接影响总工期，需找出属于关键路径的活动。',
      derivation: '关键路径 A→C→F→I→J 上的活动为 A→C、C→F、F→I、I→J。选项中只有 C→F 属于关键路径；A→B、D→F、F→H 均在非关键路径上，有松弛时间。',
      points: '关键活动松弛时间为 0；非关键活动延期在松弛范围内不影响工期；关键路径可能不唯一。',
      pitfalls: '只看活动耗时长短；忽略活动是否在关键路径上。',
      selfComposed: true
    },
    'ZR-2022-11-024': {
      idea: '源进程执行完要向每个后继发 V；后继进程开始前要对其每条入边执行 P。',
      derivation: 'P1 无前驱，执行完要通知 P2、P3，故①为 V(S1)V(S2)；P2 执行完要通知 P3、P4，故②为 V(S3)V(S4)。',
      points: '一条前趋边对应一个信号量；前驱结束 V、后继开始 P；信号量初值 0。',
      pitfalls: '把 P1 写成 P 操作；P2 结束只发一个 V。',
      selfComposed: true
    },
    'ZR-2022-11-025': {
      idea: 'P3 等待 P2 的信号，P4 执行完要通知 P5、P6。',
      derivation: 'P3 的前驱是 P2（经 S3），故③为 P(S3)；P4 的后继是 P5、P6（经 S6、S7），故④为 V(S6)V(S7)。',
      points: '多后继要发多个 V；P 操作在进程开始处；V 操作在进程结束处。',
      pitfalls: '把③写成 V(S3)；P4 漏发一个 V。',
      selfComposed: true
    },
    'ZR-2022-11-026': {
      idea: 'P5 执行完通知 P6，P6 有两个前驱 P4、P5，开始前要分别等待。',
      derivation: 'P5 的后继是 P6（经 S8），故⑤为 V(S8)；P6 的前驱是 P4（S7）与 P5（S8），故⑥为 P(S7)P(S8)。',
      points: '多前驱进程需对每条入边执行 P；V 不阻塞；前驱完成后信号量加 1。',
      pitfalls: 'P6 只等待一个前驱；把 V(S8) 写在 P6 开头。',
      selfComposed: true
    },
    'ZR-2022-11-027': {
      idea: '段页式地址按段号、页号、页内地址分段，位数决定各字段容量。',
      derivation: '段号占 31~22 共 10 位，最多 2^10=1024 个段；页号占 21~12 共 10 位，每段最多 1024 个页；页内地址占 11~0 共 12 位，页大小 2^12=4KB。',
      points: '段号位数决定段数；页号位数决定每段页数；页内地址位数决定页大小。',
      pitfalls: '把「最大允许」说成「均为」；位数与 2 的幂换算错误。',
      selfComposed: true
    },
    'ZR-2022-11-042': {
      idea: '活动图的分支表示可选路径，分叉/汇合表示并发，需按图形判断 A1 后的可能序列。',
      derivation: 'A1 后经判定分支：一条直接到 A2，执行后汇合；另一条到 A3，再分叉为 A4、A5 并发执行，之后汇合。故可能是 A2，或 A3、A4、A5。',
      points: '菱形为判定分支；粗黑线为分叉/汇合；并发活动可同时执行。',
      pitfalls: '把 A2 与 A3 当成顺序执行；忽略 A4、A5 的并发关系。',
      selfComposed: true
    },
    'ZR-2022-11-050': {
      idea: 'input() 返回字符串类型，即使用户输入数字也不会自动转成整数。',
      derivation: '输入 123 后，x 得到字符串 "123"；若要整数需用 int(input())。选项中的 123 是整数，1,2,3 与 1 2 3 是分隔形式，均不符合。',
      points: 'input() 返回 str；int()/float() 可转换；字符串字面量带引号。',
      pitfalls: '认为输入数字就得到整数；忽略 input 的返回值类型。',
      selfComposed: true
    },
    'ZR-2022-11-051': {
      idea: '多对多联系转换为独立关系模式，关键字由两端实体的关键字组合。',
      derivation: 'E1 与 E2 多对多，一个 E1 可关联多个 E2，反之亦然；独立关系模式需用（E1 关键字，E2 关键字）唯一标识一个联系实例，联系属性作为非主属性。',
      points: '1:1 可合并或加外键；1:n 在 n 端加外键；m:n 必须建独立关系，键为两端关键字组合。',
      pitfalls: '只取一端关键字；把联系属性当主键。',
      selfComposed: true
    },
    'ZR-2022-11-054': {
      idea: '选择条件按关系模式的列号定位，员工号是 E 的第 1 列。',
      derivation: 'E（员工号，员工名，部门名，电话，家庭住址）中员工号为第 1 列，故筛选 005 员工写作 σ1="005"(E)；σ2 会筛员工名，σ 作用于 P 则列含义不同。',
      points: '关系代数列号按模式属性顺序从 1 开始；σ 按行筛选；选择条件列号要与关系对应。',
      pitfalls: '把员工号当第 2 列；对 P 做员工号筛选。',
      selfComposed: true
    },
    'ZR-2022-11-055': {
      idea: '先筛选工程名为虎头山隧道的 P，再投影工程号、工程名，最后与 EP 连接。',
      derivation: 'P（工程号，工程名，前期工程号）中工程名为第 2 列，故写作 π1,2 σ2="虎头山隧道"(P)，再与 EP 自然连接；若先对 EP 筛选会缺少工程名。',
      points: '投影列号按 P 的属性顺序；自然连接按公共属性工程号连接；选择与投影顺序影响结果。',
      pitfalls: '投影列号写成 2,3；对 EP 而不是 P 做工程名筛选。',
      selfComposed: true
    },
    'ZR-2022-11-057': {
      idea: '栈的后进先出决定出栈序列的约束，P3=4 时前两个出栈元素不能违反栈序。',
      derivation: '若 P1=3、P2=1，则 3 先于 1 出栈；但 1 先入栈、3 后入栈会压在 1 上，1 不可能先于 3 出栈，故 3,1 不可能。6,5 可先入 6、5 再出；2,3 与 3,5 均存在合法操作序列。',
      points: '栈后进先出；出栈序列受入栈顺序约束；P3=4 说明 4 第三个出栈。',
      pitfalls: '只看出栈数字大小；忽略入栈顺序对栈顶的约束。',
      selfComposed: true
    },
    'ZR-2022-11-065': {
      idea: 'Dijkstra 按路径长度递增逐步确定最短路径，比较各条候选路径取最小。',
      derivation: 'A→E 候选：A→C→E=1+6=7；A→B→E=6+3=9；A→C→F→E=1+4+1=6；A→D→F→E=2+2+1=5。最小为 5。',
      points: 'Dijkstra 属贪心策略；每次选当前距离最小的未确定顶点；边权非负。',
      pitfalls: '只走一条直观路径；漏算 A→D→F→E。',
      selfComposed: true
    }
  });
})(window.RK);
