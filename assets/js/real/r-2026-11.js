/* ==========================================================================
 * r-2026-11.js —— 2026 年下半年 上午卷真题（考生回忆版，单源·待核对）
 * 来源：希赛网公众号《速来估分！26下软考「软件设计师」真题答案已出（10.24）》
 *       http://mp.weixin.qq.com/s?__biz=MzU4NjA2MDIxNw==&mid=2247570348&idx=6&sn=6679227e625fc6aff800ac12c7bd9728
 * 仅收录原文自带题干、两组选项与答案的第 1~2 题（同题干双空）；其余题号未录入。
 * 2026-11-25 采集，verified=single-source，核对状态「待核对」。
 * ========================================================================== */
(function (RK) {
  var SRC = 'http://mp.weixin.qq.com/s?__biz=MzU4NjA2MDIxNw==&mid=2247570348&idx=6&sn=6679227e625fc6aff800ac12c7bd9728';
  var E1 = 'https://m.educity.cn/rk/5545984.html';
  var E11 = 'https://m.educity.cn/rk/5545985.html';
  var E21 = 'https://m.educity.cn/rk/5545986.html';
  var E31 = 'https://m.educity.cn/rk/5546025.html';
  var E41 = 'https://m.educity.cn/rk/5546026.html';
  var E51 = 'https://m.educity.cn/rk/5546028.html';
  var E61 = 'https://m.educity.cn/rk/5546029.html';
  var KK = 'https://m.blog.kokojia.com/ruank/b-4563.html';
  function item(no, module, topic, text, options, answer, srcUrl, group, blank, difficulty) {
    return {
      "id": "ZR-2026-11-" + ('00' + no).slice(-3), "paper": "2026-11", "no": no,
      "module": module, "topic": topic, "stem": text, "options": options,
      "answer": answer, "difficulty": difficulty, "explanation": "四段解析见解析文件。", "group": group || 1, "blank": blank || 0,
      "source": "希赛网考生回忆版题面", "sourceUrl": srcUrl,
      "answerSource": "课课家考生回忆版答案（单源·待核对）", "answerSourceUrl": KK,
      "explanationSource": "依据题面与知识点自编（待核对）", "verified": "single-source"
    };
  }
  var stem ='某业务场景中：①一个 A 对象可对应多个 B 对象；②C 对象包含多个 D 对象，且 C 不存在时 D 也不再存在。在 UML 类图中，A 与 B、C 与 D 的关系分别应表示为____、____。';

  RK.real.registerPaper({
    "key": "2026-11",
    "year": 2026,
    "half": "下半年",
    "label": "2026 年下半年",
    "exam": "软件设计师（中级）· 上午卷（综合知识）",
    "paperType": "morning",
    "total": 75,
    "included": 70,
    "absent": "第 71~75 题（共 5 题）：原由 rkpass 逐题页补入，经核对该卷为旧题拼装（第 71~75 题与 2012 上第 71~75 题逐字相同），已整批移除；恢复缺口待可核对原卷。本套卷公开来源仅见孤立词汇题，体裁与原文填空不符，未采；检索到的原文填空体裁题面属系统架构设计师科目而非软件设计师，不采；其余题号已齐。",
    "excluded": "rkpass（软考在线）2026 下卷为旧题拼装（第 71~75 题＝2012 上第 71~75 题原题），已移除由其补入的 5 题；恢复缺口待可核对原卷。第 71~75 题专业英语：课课家给出孤立词汇题（体裁不符，未采）；夜雨聆风/系统架构师复盘给出黑板架构原文填空体裁题面+答案，但属系统架构设计师科目而非软件设计师，不采；第 15、19、39、65、43、48 题按 2026-12-04 单源即补口径以课课家回忆版补入，答案与推导冲突或代码残缺或原图缺失的矛盾点已写入各题 note。2026-12-08 全新来源广搜专业英语第 71~75 题：课课家 88978（https://m.kokojia.com/article/88978.html）与 89462（https://m.kokojia.com/article/89462.html）页面标题明确为「2026 下半年软件设计师模拟大考试卷／模考试卷」，属模拟题非真题，且第 71~75 题为孤立词汇题（面向对象/DFD 数据存储/白盒测试/ACID/持续集成），体裁并非原文段落+5 空，不采；夜雨聆风 1506413 英语主题为黑板架构、归属系统架构设计师高级科目，不采；CSDN zhaodecang 156014335 的 DevOps 英语段（focus/operational/functional/continuous/integrate）属备考文章示例，页面无 2026 下半年归属标注且被安全验证拦截，不采；suichentree.github.io 软件设计师笔记 14 英语的 Agile/Scrum 与 2022 下 class/inheritance 题均标为往年真题，非 2026 下；微信复盘文 2247484117 仅称「专业英语出现 AI、DevOps 词汇」，无原文、无选项、无答案；人人文库 530718156《2026 年软考软件设计师真题》第 71~75 题为孤立词汇题（SRS/Singleton/Atomicity/IP/Compiling），体裁不符且与该卷已收题号错位，疑为拼装卷，不采。无任一同卷来源给出「原文段落+5 空」且属软件设计师科目的真题，第 71~75 维持缺口。",
    "source": SRC,
    "sourceLabel": "希赛网公众号（考生回忆版·待核对）",
    "answerSource": "希赛网公众号回忆版答案（待核对）",
    "answerSourceUrl": SRC,
    "explanationSource": "依据题面与知识点自编（待核对）",
    "verified": "single-source",
    "pending": false,
    "verifyNote": "单源录入·待核对",
    "sourceNote": "2026-12-07 复核专业英语缺口：课课家 4563 页第 71~75 题为孤立词汇题（敏捷、类、可靠性、一致性、观察者），按用户口径不采；夜雨聆风 1506413 与系统架构师复盘文章提供黑板架构原文填空体裁的完整题面+选项+答案，但归属系统架构设计师科目，非本套软件设计师卷，不采；故 71~75 维持缺口。2026-12-02 补充：第 1~2 题维持希赛公众号原文。新增题的题面逐题取自希赛网分段页，答案取自课课家考生回忆版答案解析；题面与课课家同题一致者才入库。2026-12-04 复核：第 15 题课课家标总移动 182，但其服务序列先到一百五十磁道再到五十八磁道，违背最短寻道优先，按队列应为 214；第 19 题课课家以卡特兰数标六，与以 d 开头的合法出栈序列枚举不符；第 39 题课课家标 32 而其解析算出 16KB；第 65 题课课家标三个候选码，按函数依赖闭包实为两个。四题于 2026-12-07 按单源即补口径补入，各题 note 记录矛盾点，verified 保持 single-source。第 43 题课课家页代码仅余函数首行与一个追加语句，调用行缺失，按该源四选项与答案补入；第 48 题仅有文字多重度描述，未找到公开原图，按文字题面补入；第 71~75 题孤立词汇题体裁不符维持缺口。仍按单源·待核对管理。2026-12-08 复核裁定：rkpass（软考在线）2026 下卷为旧题拼装，第 71~75 题与 2012 上第 71~75 题逐字相同，已移除由其补入的 5 题，本套剩余 70 题；恢复缺口待可核对原卷。2026-12-09 全新渠道攻坚：希赛汇总页 https://m.educity.cn/rk/5545988.html 明列分段页仅 1-10、11-20、21-30、31-40、41-50、51-60、61-70，无 71~75 页；信管网每日一练 https://www.cnitpm.com/pm1/189283g5465td6ob.html 的 cloud computing 原文段发布于 2026-07-17（早于 10 月考试），51CTO https://rk.51cto.com/article/670273.html 标其所属试卷为 2014 年 5 月软设，软考吧 chapterId a227ca968 与 ouer.net/n071s.html 的同文亦为往年题，年份不符；人人文库 532921410（cloud/AI/DevOps 阅读题号 31~40，非原文+5 空）、533006879 与 527119378（71~75 为孤立词汇题）、课课家 88978/89462（标题为模拟卷）、夜雨聆风 1506413（架构师科目）均不采；考试宝/试题通/刷题网与 Jina Reader r.jina.ai 无有效结果或被 WebFetch 本地回退禁用；维持 71~75 缺口。",
    "sourceScope": "希赛公众号、希赛网分段页、课课家、51CTO；课课家专业英语段未采信"
  });

  RK.real.register([
    {
      "id": "ZR-2026-11-001", "paper": "2026-11", "no": 1,
      "difficulty": 3,
      "module": "oo-uml", "topic": "UML 类图关系·关联",
      "stem": stem,
      "options": ["继承", "关联", "实现接口", "组合"],
      "answer": 1, "explanation": "来源未提供解析，依据题面与知识点自编；单源回忆版，待核对。", "group": 2, "blank": 1
    },
    {
      "id": "ZR-2026-11-002", "paper": "2026-11", "no": 2,
      "difficulty": 3,
      "module": "oo-uml", "topic": "UML 类图关系·组合",
      "stem": stem,
      "options": ["依赖", "聚合", "关联", "组合"],
      "answer": 3, "explanation": "来源未提供解析，依据题面与知识点自编；单源回忆版，待核对。", "group": 2, "blank": 2
    },
    item(3, 'oo-uml', '装饰器模式', '某点单系统支持订购饮品，基础饮品固定在运行时动态叠加配料；该设计适合采用____；其核心特征是____；配料与基础饮品应____；类图中配料通常____。', ['观察者模式', '生成器模式', '装饰器模式', '工厂方法模式'], 2, E1, 4, 1, 2),
    item(4, 'oo-uml', '装饰器模式特征', '某点单系统支持订购饮品，基础饮品固定在运行时动态叠加配料；该设计适合采用____；其核心特征是____；配料与基础饮品应____；类图中配料通常____。', ['只创建一个基础饮品实例并在不同用户间复用', '运行时用配料对象层层包裹基础饮品', '所有配料创建后都不能改变', '编译期通过条件分支选择唯一类实现'], 1, E1, 4, 2, 2),
    item(5, 'oo-uml', '共同抽象类型', '某点单系统支持订购饮品，基础饮品固定在运行时动态叠加配料；该设计适合采用____；其核心特征是____；配料与基础饮品应____；类图中配料通常____。', ['配料之间必须通过继承形成严格线性链路', '配料与基础饮品实现同一抽象接口或继承同一抽象类', '基础饮品必须是抽象类，配料必须是具体类', '配料不需要继承任何接口或父类'], 1, E1, 4, 3, 2),
    item(6, 'oo-uml', '装饰器类图', '某点单系统支持订购饮品，基础饮品固定在运行时动态叠加配料；该设计适合采用____；其核心特征是____；配料与基础饮品应____；类图中配料通常____。', ['配料与基础饮品只能是关联', '配料与基础饮品没有任何关系', '配料通过组合关系持有基础饮品，并实现或继承基础饮品类型', '配料与基础饮品只能是继承或实现'], 2, E1, 4, 4, 2),
    item(7, 'programming-language', '正则表达式标识符', '正则表达式 [a-zA-Z][a-zA-Z0-9]* 最常用于表示____的识别规则。', ['运算符', '字符串字面量', '整型常量', '标识符'], 3, E1, undefined, undefined, 1),
    item(8, 'ds-algorithm', '有序表归并比较次数', '两个长度均为 n 的递增有序表归并为一个递增有序表，最少比较次数为____。', ['2n', 'n-1', 'n+1', 'n'], 3, E1, undefined, undefined, 2),
    item(9, 'software-engineering', '单一职责原则', '某购物车类同时负责维护明细、计算优惠、校验资格和推送通知，业务规则变化时都需修改该类。该设计违反了____原则。', ['开放-封闭', '单一职责', '里氏替换', '依赖倒置'], 1, E1, undefined, undefined, 2),
    item(10, 'computer-system', 'CRC 循环冗余校验', '以下关于循环冗余校验码的叙述中，正确的是____。', ['利用奇偶性进行检错和纠错', '除数用生成多项式来表示', '校验码位数越少校验能力越强', '数据位长度与校验位长度必须相同'], 1, E1, undefined, undefined, 2),
    item(11, 'network', '子网网络地址', 'IP 地址 172.16.10.66/16 的网络地址是____。', ['172.16.10.1', '172.16.10.255', '172.16.0.0', '172.16.10.0'], 2, E11, undefined, undefined, 2),
    item(12, 'software-engineering', '等价类划分', '某登录模块要求用户名长度为 6 到 20，密码非空且长度为 8 到 30。采用等价类划分进行黑盒测试时，最符合的做法是____。', ['只取若干随机长度的输入', '把合法区间、小于下限、大于上限划为等价类并各选代表值', '对每个长度都测一遍', '只测合法输入'], 1, E11, undefined, undefined, 2),
    item(13, 'network', 'TCP 校验和层次', '依据 ISO/IEC 7498-2 的分层防护思想，TCP 校验和在____实现。', ['传输层', '会话层', '数据链路层', '网络层'], 0, E11, undefined, undefined, 2),
    item(14, 'database', '无损分解与依赖保持', '关系模式 R(A,B,C) 的函数依赖为 A→B、B→C，分解为 R1(A,B) 和 R2(B,C)，该分解____。', ['无损连接、不保持函数依赖', '有损连接、保持函数依赖', '无损连接、保持函数依赖', '有损连接、不保持函数依赖'], 2, E11, undefined, undefined, 2),
    {
      "id": "ZR-2026-11-015", "paper": "2026-11", "no": 15,
      "difficulty": 2,
      "module": "os", "topic": "磁盘调度·最短寻道优先",
      "stem": "磁头在 100 号磁道，请求队列 55、58、39、18、90、150。采用 SSTF 算法，总移动磁道数为____。",
      "options": ["214", "50", "228", "182"],
      "answer": 0, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "课课家考生回忆版（单源·待核对）", "sourceUrl": KK,
      "answerSource": "课课家考生回忆版答案（单源·待核对）", "answerSourceUrl": KK,
      "explanationSource": "https://m.blog.kokojia.com/ruank/b-4563.html", "verified": "single-source",
      "note": "单源·待核对；课课家所给服务序列在 90 号之后先到 150 号再到 58 号，违背最短寻道优先，且其序列距离和为 202 而非所写 182（182 实为 100→150→90→58→55→39→18 的电梯算法结果）。按 SSTF 逐次就近：100→90→58→55→39→18→150，总移动 10+32+3+16+21+132=214。2026-12-27 按题意与算法定义订正答案为 214，题面仍单源，verified 不提升。"
    },
    item(16, 'os', '页号位数', '逻辑地址 32 位，页面大小 2KB，采用一级页表，页号占____位。', ['11 位', '12 位', '21 位', '16 位'], 2, E11, undefined, undefined, 1),
    item(17, 'standard-law', '职务软件著作权', '员工在职期间开发软件且无特别约定，著作权归____。', ['员工和单位共有', '员工个人', '国家', '单位'], 3, E11, undefined, undefined, 1),
    item(18, 'computer-system', '分离指令与数据 Cache', '指令 Cache 与数据 Cache 分离的主要目的是____。', ['提高地址映射速度', '缩短平均访存时间', '降低指令流水线的资源冲突率', '提高 Cache 命中率'], 2, E11, undefined, undefined, 2),
    {
      "id": "ZR-2026-11-019", "paper": "2026-11", "no": 19,
      "difficulty": 1,
      "module": "ds-algorithm", "topic": "栈的出栈序列计数",
      "stem": "a、b、c、d、e 依次入栈，入栈后可停留、可出栈，出栈后不再入栈。以 d 开头的出栈序列个数为____。",
      "options": ["3", "6", "5", "4"],
      "answer": 3, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "课课家考生回忆版（单源·待核对）", "sourceUrl": KK,
      "answerSource": "课课家考生回忆版答案（单源·待核对）", "answerSourceUrl": KK,
      "explanationSource": "https://m.blog.kokojia.com/ruank/b-4563.html", "verified": "single-source",
      "note": "单源·待核对；课课家答案 6 有误，系误用完整排列的卡特兰数口径。按栈约束枚举：d 首个出栈时 a、b、c 已入栈且 e 只能在 d 出栈后入栈，合法序列仅 4 条（decba、dceba、dcbea、dcbae）。2026-12-14 采纳枚举结论，答案由 6 订正为 4；题面仍单源，verified 不提升。"
    },
    item(20, 'programming-language', '宏展开优先级', '宏定义 #define SQUARE(x) x*x，调用 SQUARE(1+2) 的正确叙述是____。', ['展开为带括号的两个因式相乘，结果符合设计意图', '因宏参数重复计算导致结果不符合设计意图', '因运算符优先级导致结果不符合设计意图', '因结合性导致结果不符合设计意图'], 2, E11, undefined, undefined, 1),
    item(21, 'ds-algorithm', '三对角矩阵压缩存储', '三对角矩阵 A[1..99,1..99] 按行优先存入 B[1..295]，A[32,33] 在 B 中的下标为____。', ['92', '94', '93', '95'], 3, E21, undefined, undefined, 1),
    item(22, 'database', '范式判定', '关系模式 R(A,B,C,D) 的函数依赖为 AB→C、C→D、D→A，R 最高属于____。', ['3NF', 'BCNF', '2NF', '1NF'], 0, E21, undefined, undefined, 1),
    item(23, 'network', 'ICMP 协议', '____是 IP 协议的补充，用于在 IP 网络中传递控制消息和错误报告。', ['ARP', 'ICMP', 'PPP', 'IGMP'], 1, E21, undefined, undefined, 1),
    item(24, 'network', 'TCP 紧急标志', 'TCP 首部中，____字段用于标记紧急数据需优先处理。', ['ACK', 'SYN', 'RST', 'URG'], 3, E21, undefined, undefined, 1),
    item(25, 'computer-system', 'DMA 方式', '关于 DMA 的叙述中，错误的是____。', ['通过执行程序在内存与 I/O 设备之间传送数据', '通过 DMA 控制器在内存与 I/O 设备之间直接传送数据', '一个完整 DMA 过程的启动和结束处理由 CPU 完成', '一个完整 DMA 过程包含中断请求处理'], 0, E21, undefined, undefined, 2),
    item(26, 'software-engineering', '正确性维护', '软件运行中发现输入数据编码格式不正确导致计算结果错误，需要修正。这属于____维护。', ['完善性', '正确性', '适应性', '预防性'], 1, E21, undefined, undefined, 2),
    item(27, 'software-engineering', '软件配置管理', '软件配置管理的核心活动不包括____。', ['版本控制', '代码自动生成', '变更控制', '配置审计'], 1, E21, undefined, undefined, 1),
    item(28, 'os', 'PV 操作信号量初值', '缓冲区大小为 x、初始为空，PV 操作中 empty、full、mutex 的初始值分别是____。', ['empty=x，full=0，mutex=0', 'empty=0，full=x，mutex=0', 'empty=0，full=x，mutex=1', 'empty=x，full=0，mutex=1'], 3, E21, undefined, undefined, 2),
    item(29, 'ds-algorithm', '完全二叉树叶子数', '完全二叉树有 1000 个结点，叶子结点个数是____。', ['250', '499', '500', '489'], 2, E21, undefined, undefined, 2),
    item(30, 'software-engineering', '模块化原则', '将订单、支付、库存等功能拆分为独立服务，体现了软件工程的____原则。', ['信息隐藏', '模块化', '抽象', '逐步求精'], 1, E21, undefined, undefined, 1),
    item(31, 'software-engineering', '条件覆盖', '对伪代码 if(a>0 && b>0) c=1; else if(a>0 || b>0) 进行测试：采用条件覆盖至少需要____个用例使所有基本条件真假取值至少出现一次；采用判定覆盖至少需要____个用例使每个判定真假分支至少执行一次。', ['5', '2', '4', '3'], 2, E31, 2, 1, 3),
    item(32, 'software-engineering', '判定覆盖', '对伪代码 if(a>0 && b>0) c=1; else if(a>0 || b>0) 进行测试：采用条件覆盖至少需要____个用例使所有基本条件真假取值至少出现一次；采用判定覆盖至少需要____个用例使每个判定真假分支至少执行一次。', ['5', '3', '2', '4'], 1, E31, 2, 2, 3),
    item(33, 'ds-algorithm', 'Dijkstra 算法性质', 'Dijkstra 算法本质上是____，该算法不能处理____。', ['贪心算法', '动态规划', '分治法', '回溯法'], 0, E31, 2, 1, 2),
    item(34, 'ds-algorithm', 'Dijkstra 算法限制', 'Dijkstra 算法本质上是____，该算法不能处理____。', ['负权图', '非负权图', '稀疏图', '无向图'], 0, E31, 2, 2, 2),
    item(35, 'oo-uml', '封装', '电子书类 EBook 将文件大小设计为私有成员体现____，其与 Book 的关系适合采用____。', ['多态', '继承', '抽象', '封装'], 3, E31, 2, 1, 1),
    item(36, 'oo-uml', '继承关系', '电子书类 EBook 将文件大小设计为私有成员体现____，其与 Book 的关系适合采用____。', ['多态', '抽象', '封装', '继承'], 3, E31, 2, 2, 1),
    item(37, 'software-engineering', '功能内聚', '模块专门负责文件导入这一个功能，属于____内聚；其中打开、读、写、关闭按固定顺序执行，属于____内聚。', ['功能', '时间', '顺序', '逻辑'], 0, E31, 2, 1, 1),
    item(38, 'software-engineering', '顺序内聚', '模块专门负责文件导入这一个功能，属于____内聚；其中打开、读、写、关闭按固定顺序执行，属于____内聚。', ['顺序', '时间', '功能', '逻辑'], 0, E31, 2, 2, 1),
    {
      "id": "ZR-2026-11-039", "paper": "2026-11", "no": 39,
      "difficulty": 1,
      "module": "computer-system", "topic": "主存地址区间容量",
      "stem": "按字节编址，地址区间 0000A000～0000DFFF 的容量为____KB。",
      "options": ["8", "64", "16", "32"],
      "answer": 2, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "课课家考生回忆版（单源·待核对）", "sourceUrl": KK,
      "answerSource": "用户给定答案（2026-12-22 按解析核算订正；原课课家所列答案 32 与解析矛盾）", "answerSourceUrl": KK,
      "explanationSource": "https://m.blog.kokojia.com/ruank/b-4563.html", "verified": "single-source",
      "note": "单源·待核对；2026-12-22 按用户给定答案与解析核算订正为 16：DFFF − A000 + 1 = 0x4000 = 16384 字节 = 16 KB；原所列答案 32 与解析矛盾，已按解析订正；题面仍为回忆版，不提升 verified。"
    },
    item(40, 'database', '左外连接', '保留左表所有记录、右表无匹配时填空值的连接方式是____。', ['内连接', '交叉连接', '左外连接', '右外连接'], 2, E31, undefined, undefined, 2),
    item(41, 'computer-system', 'DMA 数据传送', '以数据块为单位传输、传输过程不需 CPU 干预、由专门硬件控制器直接完成内存与外设数据交换的是____。', ['直接内存访问方式', '程序直接控制方式', '中断驱动方式', '通道控制方式'], 0, E41, undefined, undefined, 2),
    item(42, 'programming-language', '词法分析', '编译过程中，____阶段将连续空格、制表符和换行符合并或丢弃。', ['语义分析', '语法分析', '符号表管理', '词法分析'], 3, E41, undefined, undefined, 1),
    {
      "id": "ZR-2026-11-043", "paper": "2026-11", "no": 43,
      "difficulty": 2,
      "module": "programming-language", "topic": "Python 可变默认参数",
      "stem": "Python 代码的输出结果是____。def func(a, b=[]): b.append(a)",
      "options": ["[1,2] 与 [1,2]", "[1] 与 [1,2]", "[1] 与 [2]", "[1] 与 [2,1]"],
      "answer": 1, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "课课家考生回忆版（单源·待核对）", "sourceUrl": KK,
      "answerSource": "课课家考生回忆版答案（单源·待核对）", "answerSourceUrl": KK,
      "explanationSource": "https://m.blog.kokojia.com/ruank/b-4563.html", "verified": "single-source",
      "note": "单源·待核对；另 1 源（牛客网同考点完整代码题）给三次累加输出，矛盾点：课课家页代码仅余函数首行与一个追加语句、调用行缺失，四选项与答案按该源给出；本源按该源两次调用口径取 [1] 与 [1,2]，不提升 verified。"
    },
    item(44, 'programming-language', 'Python 类属性', '关于 Python 代码 class Employee: count=0 的叙述中，正确的是____。', ['count 被所有实例共享', '不符合 Python 语法要求', 'count 只属于某个具体实例', 'count 只能存在于初始化方法中'], 0, E41, undefined, undefined, 2),
    item(45, 'software-engineering', 'DFD 数据存储', '需保存订单记录以便后续查询与对账，在数据流图中应表示为____。', ['处理过程', '外部实体', '数据流', '数据存储'], 3, E41, undefined, undefined, 2),
    item(46, 'computer-system', 'CPU 组成', 'CPU 中不包括____。', ['通用寄存器', '地址译码器', '指令寄存器', '地址寄存器'], 1, E41, undefined, undefined, 1),
    item(47, 'ds-algorithm', '哈夫曼编码长度', '六个字符出现次数为 5、24、8、15、36、12，构造哈夫曼编码后，六个字符的编码长度依次为____。', ['3,3,3,3,3,3', '5,2,5,3,1,4', '4,2,4,2,2,3', '4,2,4,3,1,4'], 2, E41, undefined, undefined, 2),
    {
      "id": "ZR-2026-11-048", "paper": "2026-11", "no": 48,
      "difficulty": 2,
      "module": "oo-uml", "topic": "UML 多重度",
      "stem": "一个 Student 关联 Contact 的个数满足____。",
      "options": ["≥1", "≤3", "≥1 且 ≤3", "1 或 3"],
      "answer": 2, "explanation": "四段解析见解析文件。", "group": 1, "blank": 0,
      "source": "课课家考生回忆版（单源·待核对）", "sourceUrl": KK,
      "answerSource": "课课家考生回忆版答案（单源·待核对）", "answerSourceUrl": KK,
      "explanationSource": "https://m.blog.kokojia.com/ruank/b-4563.html", "verified": "single-source",
      "note": "单源·待核对；公开来源仅课课家给出文字题面与答案，矛盾点：原多重度图未在公开来源中找到，无法核对图上标注；本源按文字描述 1..3 取至少一且至多三，不提升 verified。"
    },
    item(49, 'standard-law', '专利权与著作权', '软件专利权与软件著作权的根本区别在于____。', ['保护地域范围不同', '是否需要登记', '保护的是思想还是表达', '保护期限不同'], 2, E41, undefined, undefined, 1),
    item(50, 'oo-uml', '重载与重写', '关于重载与重写的叙述中，正确的是____。', ['重载和重写均为运行时多态', '重载和重写均为编译时多态', '重载和重写均发生在子类与父类之间', '重载为编译时多态，重写体现运行时多态'], 3, E41, undefined, undefined, 1),
    item(51, 'ds-algorithm', '矩阵链乘', '矩阵链乘最优加括号为两个子链相乘，则递推式中乘法代价部分为____。', ['用左子链、右子链与三个维度相乘', '用左半矩阵与右半矩阵直接相乘', '只计算两个子问题代价之和', '使用四个维度相乘'], 0, E51, undefined, undefined, 1),
    item(52, 'software-engineering', '软件复用', '关于软件复用的叙述中，正确的是____。', ['一定降低软件质量', '只适合大型企业', '包括代码、设计、需求、测试用例等多个层面', '仅指代码层面复用'], 2, E51, undefined, undefined, 1),
    item(53, 'software-engineering', '数据耦合', '模块通过整数参数传递数据给另一模块，这种耦合属于____。', ['外部耦合', '标记耦合', '控制耦合', '数据耦合'], 3, E51, undefined, undefined, 1),
    item(54, 'os', '虚拟存储器容量', '虚拟存储器的最大可寻址容量主要受____限制。', ['磁盘缓冲区大小', '外存物理容量', '内存物理容量', 'CPU 虚拟地址长度'], 3, E51, undefined, undefined, 2),
    item(55, 'security', '堡垒机作用', '部署堡垒机的主要作用是____。', ['加密数据传输', '过滤网络流量', '监控内部网络', '防止外部攻击'], 2, E51, undefined, undefined, 1),
    item(56, 'security', '数字签名', '关于数字签名的叙述中，错误的是____。', ['接收方能够核实发送方签名', '要保证完整性需对整个报文进行数字签名', '任何人包括接收方都不能伪造签名', '发送方事后不能抵赖签名'], 1, E51, undefined, undefined, 1),
    item(57, 'software-engineering', '可靠性需求', '系统要求支持全天候不间断运行，属于软件需求中的____。', ['可靠性需求', '安全性需求', '性能需求', '功能需求'], 0, E51, undefined, undefined, 2),
    item(58, 'ds-algorithm', '无向连通网性质', '关于无向连通网的叙述中，正确的个数为____。①邻接矩阵一定对称 ②最小生成树一定唯一 ③深度优先生成树一定是一条链 ④广度优先生成树高度一定不超过二层', ['1', '0', '2', '3'], 0, E51, undefined, undefined, 3),
    item(59, 'os', '信号量初值', 'x 个进程共享资源，每次最多允许 y 个进程同时访问，信号量初值应为____。', ['x-y', 'y', 'x', '1'], 1, E51, undefined, undefined, 2),
    item(60, 'software-engineering', '敏捷开发', '需求变化快、团队规模小，最适合采用____指导开发。', ['螺旋模型', '敏捷开发', 'V 模型', '瀑布模型'], 1, E51, undefined, undefined, 2),
    item(61, 'database', '实体完整性', '要求关系的主键值不能为空，属于____。', ['用户定义的完整性规则', '域完整性规则', '实体完整性规则', '参照完整性规则'], 2, E61, undefined, undefined, 2),
    item(62, 'network', '路由器转发依据', '路由器依据 IP 包头中____字段确定返回路径。', ['源 IP 地址', '目的 IP 地址', '生存时间', '序列号'], 1, E61, undefined, undefined, 2),
    item(63, 'network', '网络层功能', '把协议数据单元从源端传到目的端、为分组交换网上不同主机提供通信服务的是____。', ['数据链路层', '传输层', '会话层', '网络层'], 3, E61, undefined, undefined, 1),
    item(64, 'oo-uml', '序列图 alt 片段', '序列图中 alt[stockerror] 块用于建模____。', ['完成循环', '显示第二张图', '异常或选择场景', '测试属性'], 2, E61, undefined, undefined, 2),
    {
      "id": "ZR-2026-11-065", "paper": "2026-11", "no": 65,
      "difficulty": 2,
      "module": "database", "topic": "关系模式候选键",
      "stem": "关系模式 R<U,F>，U={A,B,C,D,E}，F={A→B, BC→D, ACD→B, D→E, B→C}，候选键个数为____。",
      "options": ["2", "3", "4", "1"],
      "answer": 3, "explanation": "2026-12-27 核查按属性闭包订正为 D（1 个候选键：A）。", "group": 1, "blank": 0,
      "source": "课课家考生回忆版（单源·待核对）", "sourceUrl": KK,
      "answerSource": "课课家考生回忆版答案（单源·待核对）", "answerSourceUrl": KK,
      "explanationSource": "https://m.blog.kokojia.com/ruank/b-4563.html", "verified": "single-source",
      "note": "单源·待核对；2026-12-27 核查按闭包计算订正：A→B→C→D→E，A+ 覆盖 U 且 A 为单属性最小集，故候选键唯一为 A（个数 1，选 D）；来源答案 3 及另源 2 均不成立，题面仍为回忆版，不提升 verified。"
    },
    item(66, 'database', '共享锁兼容', '事务对数据对象加了共享锁后，其他事务对该对象____。', ['不能加共享锁，也不能加排他锁', '不能加共享锁，可以加排他锁', '可以加共享锁，不能加排他锁', '可以加共享锁，也可以加排他锁'], 2, E61, undefined, undefined, 2),
    item(67, 'security', 'SQL 注入防御', '对 SQL 注入攻击最有效的防范手段是____。', ['安装防火墙', '定期更新操作系统', '预编译或参数化查询', '使用转义编码'], 2, E61, undefined, undefined, 1),
    item(68, 'standard-law', '专利侵权判定', '乙公司独立开发功能相同、技术方案落入甲公司方法专利保护范围的软件并销售，该行为____。', ['不侵权，因为源代码完全不同', '不侵权，因为独立开发', '侵权，因为技术方案落入专利保护范围', '侵权，但仅侵犯著作权'], 2, E61, undefined, undefined, 1),
    item(69, 'programming-language', 'JIT 编译', '运行时将字节码转换为机器码并缓存以提高执行效率的是____。', ['预编译头', '静态编译', '即时编译', '动态链接'], 2, E61, undefined, undefined, 2),
    item(70, 'network', 'JWT 组成', 'JSON Web Token 由____三部分组成。', ['载荷、签名和加密', '头部、载荷和签名', '头部、签名和加密', '头部、载荷和加密'], 1, E61, undefined, undefined, 1)
  ]);
})(window.RK);
