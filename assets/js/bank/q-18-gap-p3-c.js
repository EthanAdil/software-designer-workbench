/* P3 长尾缺口考点自编题 —— 105 题（software-engineering 55 / oo-uml 36 / standard-law 14）
 * topic 与真题 module|topic 原文逐字一致；points 沿用大纲要点键，不改动既有口径。
 * 答案位置按 0/1/2/3 循环；难度 1/2/3 = 28/53/24；不打「概念」「记忆」标签。 */
(function (RK) {
  RK.registerQuestions([
    {
      id: 'GP-245', module: 'software-engineering', topic: '结构化分析·数据字典', difficulty: 1, points: ['software-engineering|需求工程'],
      stem: '在结构化分析中，数据字典用于对数据流图中出现的数据元素、数据结构和数据流进行定义。下列关于数据字典作用的叙述中，正确的是（ ）。',
      options: ['为数据流图中的名字给出明确定义，是分析与设计之间的重要桥梁', '描述加工之间的控制关系和调用顺序', '仅记录系统的输入输出接口格式', '替代数据流图描述系统的处理逻辑'],
      answer: 0,
      explanation: '数据字典为数据流图中的每个名字给出精确定义，是需求分析与后续设计之间的重要桥梁。加工之间的控制关系由结构图描述，数据字典不描述控制关系；它也不只记录接口格式，更不能替代数据流图描述处理逻辑。',
      tags: ['高频']
    },
    {
      id: 'GP-246', module: 'software-engineering', topic: '结构化分析·加工描述', difficulty: 2, points: ['software-engineering|需求工程'],
      stem: '当一个加工的逻辑涉及多个条件的组合、且每种条件组合对应不同动作时，最适合用于描述该加工逻辑的工具是（ ）。',
      options: ['结构化自然语言', '判定表', '数据流图', '程序流程图'],
      answer: 1,
      explanation: '判定表能清晰列出所有条件组合与对应动作，适合描述多条件组合的加工逻辑。结构化自然语言适合顺序执行的逻辑；数据流图描述数据流动而不描述加工细节；程序流程图是详细设计工具，不用于需求分析阶段的加工说明。',
      tags: ['易错']
    },
    {
      id: 'GP-247', module: 'software-engineering', topic: '成本估算·COCOMOII', difficulty: 3, points: ['software-engineering|维护与项目管理'],
      stem: 'COCOMO II 的工作量估算式中引入规模指数 E，当 E 大于 1 时，说明（ ）。',
      options: ['项目规模越大，单位规模所需工作量越小', '项目规模与工作量呈线性关系', '项目规模越大，单位规模所需工作量越大', '工作量与项目规模无关'],
      answer: 2,
      explanation: 'COCOMO II 中工作量与规模的 E 次幂成正比，E 反映规模经济性的影响。E 大于 1 表示规模不经济，即规模越大单位规模成本越高；E 等于 1 才是线性关系；E 小于 1 才表示规模经济。工作量显然与规模相关。',
      tags: ['理解']
    },
    {
      id: 'GP-248', module: 'software-engineering', topic: '开发模型·增量模型', difficulty: 1, points: ['software-engineering|开发模型'],
      stem: '关于增量模型的特点，下列叙述正确的是（ ）。',
      options: ['各增量构件必须同时开发、同时集成', '在需求分析完成前不能开始任何编码工作', '每个增量完成后都无需测试即可交付', '分批交付产品，用户可及早看到部分功能并给出反馈'],
      answer: 3,
      explanation: '增量模型把系统分解为多个增量构件逐个开发集成、分批交付，用户能较早看到部分功能并反馈。各增量可分批开发集成，不必同时开发；增量模型可在需求逐步明确中滚动开发；每个增量仍需测试验证。',
      tags: ['高频']
    },
    {
      id: 'GP-249', module: 'software-engineering', topic: '维护工具', difficulty: 2, points: ['software-engineering|维护与项目管理'],
      stem: '在软件维护中，从已有程序代码出发抽取其抽象结构、帮助维护人员理解系统的工具属于（ ）。',
      options: ['逆向工程工具', '正向工程工具', '再工程工具', '结构化分析工具'],
      answer: 0,
      explanation: '逆向工程从已有代码出发抽取设计信息和抽象结构，帮助理解系统，是典型的维护支持工具。正向工程是从抽象到代码的过程；再工程是在逆向工程基础上修改并重建系统，范围更广；结构化分析工具属于需求分析阶段。',
      tags: ['易错']
    },
    {
      id: 'GP-250', module: 'software-engineering', topic: '概要设计', difficulty: 1, points: ['software-engineering|结构化设计（耦合与内聚）'],
      stem: '软件概要设计阶段的主要任务是（ ）。',
      options: ['确定每个模块的算法和数据结构细节', '划分软件模块并确定模块之间的调用关系和接口', '编写详细的项目进度计划', '设计具体的测试用例'],
      answer: 1,
      explanation: '概要设计（总体设计）确定系统的总体结构，划分模块、定义模块间的调用关系和接口。模块内部算法与数据结构属于详细设计；进度计划属于项目管理；测试用例设计属于测试阶段。',
      tags: ['必背']
    },
    {
      id: 'GP-251', module: 'software-engineering', topic: '模块设计·耦合', difficulty: 1, points: ['software-engineering|结构化设计（耦合与内聚）'],
      stem: '两个模块之间仅通过参数传递简单数据，不存在控制信息或公共数据依赖，这种耦合属于（ ）。',
      options: ['控制耦合', '公共耦合', '数据耦合', '内容耦合'],
      answer: 2,
      explanation: '数据耦合是模块间仅通过参数传递数据的耦合，耦合度最低、最理想。控制耦合传递控制信息；公共耦合共享全局数据区；内容耦合直接访问另一模块内部数据，耦合度最高。',
      tags: ['高频']
    },
    {
      id: 'GP-252', module: 'software-engineering', topic: '软件调试', difficulty: 1, points: ['software-engineering|软件测试'],
      stem: '软件测试中，发现错误之后定位错误位置、分析错误原因并予以改正的活动称为（ ）。',
      options: ['测试', '验证', '确认', '调试'],
      answer: 3,
      explanation: '调试是在测试发现错误后定位错误位置、分析原因并改正的过程。测试的任务是发现错误；验证与确认是检查软件是否满足需求的活动，不负责错误的定位与修正。',
      tags: ['易错']
    },
    {
      id: 'GP-253', module: 'oo-uml', topic: '对象状态', difficulty: 1, points: ['oo-uml|面向对象基础'],
      stem: '在面向对象方法中，对象在其生命周期内由属性值集合所决定的状况称为对象的（ ）。',
      options: ['状态', '行为', '操作', '标识'],
      answer: 0,
      explanation: '对象的状态由一组属性值刻画；行为是对象对外呈现的服务；操作是行为的实现；标识用于区分不同对象。题干描述的是属性取值决定的状况，即状态。',
      tags: ['理解']
    },
    {
      id: 'GP-254', module: 'standard-law', topic: '著作权法律文件', difficulty: 1, points: ['standard-law|著作权'],
      stem: '我国为保护计算机软件著作权而制定的专门行政法规是（ ）。',
      options: ['中华人民共和国著作权法', '计算机软件保护条例', '软件产品管理办法', '中华人民共和国专利法'],
      answer: 1,
      explanation: '计算机软件保护条例是为实施著作权法、专门保护软件著作权而制定的行政法规。著作权法是上位法律而非专门针对软件的行政法规；软件产品管理办法侧重行业管理；专利法保护的是发明创造。',
      tags: ['必背']
    },
    {
      id: 'GP-255', module: 'software-engineering', topic: '结构化分析输出', difficulty: 2, points: ['software-engineering|需求工程'],
      stem: '结构化分析方法的典型输出成果不包括（ ）。',
      options: ['数据流图', '数据字典', '程序流程图', '加工说明'],
      answer: 2,
      explanation: '结构化分析的输出包括数据流图、数据字典和加工说明（小说明）。程序流程图属于详细设计阶段描述程序控制流程的工具，不是分析阶段的产物。',
      tags: ['易错']
    },
    {
      id: 'GP-256', module: 'software-engineering', topic: '模块化设计', difficulty: 1, points: ['software-engineering|结构化设计（耦合与内聚）'],
      stem: '模块化设计所追求的基本目标是（ ）。',
      options: ['使每个模块尽可能大以减少模块数量', '使模块之间联系尽可能紧密以提高效率', '使模块内部尽量包含多种不同功能', '高内聚、低耦合，使模块相对独立'],
      answer: 3,
      explanation: '模块化设计的基本原则是高内聚低耦合，使每个模块功能单一、模块间联系尽量少，从而提高可理解性、可测试性和可维护性。模块过大或联系过紧都会降低独立性。',
      tags: ['必背']
    },
    {
      id: 'GP-257', module: 'software-engineering', topic: '数据流图·模块耦合', difficulty: 3, points: ['software-engineering|结构化设计（耦合与内聚）'],
      stem: '若两个模块之间的接口中传递的是数据结构而非简单数据项，则这种耦合属于（ ）。',
      options: ['标记耦合', '数据耦合', '控制耦合', '外部耦合'],
      answer: 0,
      explanation: '标记耦合也称特征耦合，指模块间传递的是数据结构，接收方只使用其中部分字段。数据耦合传递简单数据项，耦合度更低；控制耦合传递控制信息；外部耦合指模块与外部环境关联。',
      tags: ['易错']
    },
    {
      id: 'GP-258', module: 'standard-law', topic: '知识产权·职务发明', difficulty: 1, points: ['standard-law|专利与商标'],
      stem: '职工在执行本单位任务过程中完成的发明创造，其申请专利的权利属于（ ）。',
      options: ['该职工个人', '该单位', '职工与单位共有', '国家'],
      answer: 1,
      explanation: '职务发明创造是执行本单位任务或主要利用本单位物质技术条件完成的发明创造，申请专利的权利属于单位。发明人享有署名和获得奖励报酬的权利，但不拥有专利申请权。',
      tags: ['必背']
    },
    {
      id: 'GP-259', module: 'standard-law', topic: '知识产权·软件复制', difficulty: 2, points: ['standard-law|侵权与责任'],
      stem: '未经软件著作权人许可，擅自将软件安装到多台计算机上使用且超出授权许可范围，这种行为属于（ ）。',
      options: ['合理使用', '法定许可', '侵犯软件著作权', '强制许可'],
      answer: 2,
      explanation: '超出许可范围复制、使用软件属于侵犯著作权的行为。合理使用与法定许可都是有法律明确限定情形的例外，需符合特定条件且不损害权利人合法利益；强制许可主要适用于专利领域。',
      tags: ['易错']
    },
    {
      id: 'GP-260', module: 'standard-law', topic: '知识产权·商标注册', difficulty: 2, points: ['standard-law|专利与商标'],
      stem: '我国商标注册实行的主要原则是（ ）。',
      options: ['先使用原则', '自愿注册且必须使用原则', '自动取得原则', '申请在先原则'],
      answer: 3,
      explanation: '我国商标注册以申请在先为原则，两个以上申请人就相同或类似商品申请相同或近似商标时，初步审定并公告申请在先的商标。商标权需经注册取得，不是自动产生或单纯依使用取得。',
      tags: ['必背']
    },
    {
      id: 'GP-261', module: 'software-engineering', topic: '数据流图·建模原则', difficulty: 2, points: ['software-engineering|需求工程'],
      stem: '绘制分层数据流图时应遵循的基本分解原则是（ ）。',
      options: ['自顶向下、逐层分解，保持父图与子图的数据流平衡', '一次性把所有加工细化到最底层', '每层加工数量越多越好', '子图可以增加父图中不存在的数据流'],
      answer: 0,
      explanation: '分层数据流图遵循自顶向下逐层分解，并保证父图与子图在输入输出数据流上的平衡（守恒）。一次细化到底不符合逐步求精；每层加工数量应适度；子图不能凭空增加父图没有的对外数据流。',
      tags: ['高频']
    },
    {
      id: 'GP-262', module: 'software-engineering', topic: '结构图', difficulty: 1, points: ['software-engineering|结构化设计（耦合与内聚）'],
      stem: '结构化设计中的程序结构图主要用于描述（ ）。',
      options: ['系统中数据的流动与加工过程', '模块之间的调用关系与模块间的信息传递', '程序的机器指令执行顺序', '数据库的物理存储结构'],
      answer: 1,
      explanation: '结构图以图形方式描述软件的模块层次、模块间调用关系以及调用中传递的参数信息。数据流动与加工由数据流图描述；指令执行顺序和存储结构分别属于程序实现与数据库设计范畴。',
      tags: ['理解']
    },
    {
      id: 'GP-263', module: 'software-engineering', topic: '团队沟通路径', difficulty: 2, points: ['software-engineering|维护与项目管理'],
      stem: '一个项目团队共有 5 名成员，若成员之间两两都需要直接沟通，则沟通路径的总数为（ ）。',
      options: ['5', '15', '10', '20'],
      answer: 2,
      explanation: 'n 个人的团队两两沟通的路径数为 n(n-1)/2，5 人时为 5×4÷2=10 条。这一公式说明随人数增加沟通成本呈平方级增长，因此大型团队需要分组和明确的沟通机制。',
      tags: ['计算', '高频']
    },
    {
      id: 'GP-264', module: 'software-engineering', topic: '进度管理·关键路径', difficulty: 3, points: ['software-engineering|维护与项目管理'],
      stem: '某项目活动网络图中，关键路径持续 20 天，另一条非关键路径持续 16 天且总时差为 4 天。若该非关键路径上的活动延误 5 天，则项目总工期将（ ）。',
      options: ['不变', '缩短 1 天', '延长 4 天', '延长 1 天'],
      answer: 3,
      explanation: '非关键路径总时差为 4 天，延误 5 天会超出时差 1 天，使该路径变为 21 天，超过原关键路径 20 天，项目总工期因此延长 1 天。',
      tags: ['计算', '易错']
    },
    {
      id: 'GP-265', module: 'software-engineering', topic: '敏捷·XP 实践', difficulty: 1, points: ['software-engineering|开发模型'],
      stem: '极限编程（XP）中，两名程序员共同使用一台计算机开发，一人编写代码、一人审查，这种实践称为（ ）。',
      options: ['结对编程', '集体代码所有权', '持续集成', '测试驱动开发'],
      answer: 0,
      explanation: '结对编程是两人共用一台机器协同编码的实践，有助于提高代码质量和知识共享。集体代码所有权指任何人可修改任何代码；持续集成强调频繁集成；测试驱动开发是先写测试再写代码。',
      tags: ['高频']
    },
    {
      id: 'GP-266', module: 'software-engineering', topic: '界面设计准则', difficulty: 2, points: ['software-engineering|详细设计与复杂度'],
      stem: '人机界面设计中，为减少用户操作负担、降低出错概率，下列做法符合界面设计准则的是（ ）。',
      options: ['尽量使用专业术语以体现系统专业性', '提供一致的术语、布局和操作方式，并对破坏性操作给出确认提示', '将所有功能按钮集中堆放在同一页面', '对用户错误不作任何提示以免打扰用户'],
      answer: 1,
      explanation: '良好界面应保持一致性和提供错误预防与帮助，对破坏性操作要求确认以减少误操作。使用晦涩术语会增加理解成本；功能堆砌会降低可用性；对错误不提示会使用户无所适从。',
      tags: ['理解']
    },
    {
      id: 'GP-267', module: 'software-engineering', topic: '黑盒测试·用例设计', difficulty: 1, points: ['software-engineering|软件测试'],
      stem: '黑盒测试设计测试用例时，主要依据的是（ ）。',
      options: ['程序内部逻辑结构', '源代码的控制流', '软件的需求规格说明', '程序的圈复杂度'],
      answer: 2,
      explanation: '黑盒测试把程序看作不透明盒子，依据需求规格说明检查功能是否符合要求，不考虑内部逻辑。程序内部逻辑、控制流和圈复杂度都是白盒测试关注的依据。',
      tags: ['必背']
    },
    {
      id: 'GP-268', module: 'oo-uml', topic: '方法重载', difficulty: 1, points: ['oo-uml|面向对象基础'],
      stem: '在同一个类中定义多个同名方法，但参数个数或参数类型不同，这种机制称为（ ）。',
      options: ['方法覆盖', '多态', '封装', '方法重载'],
      answer: 3,
      explanation: '方法重载是同一类中同名方法具有不同参数列表，属于编译期多态。方法覆盖是子类重新定义父类方法；多态是更广泛的概念，包含重载与覆盖；封装是隐藏内部实现。',
      tags: ['易错']
    },
    {
      id: 'GP-269', module: 'oo-uml', topic: '组成关系', difficulty: 2, points: ['oo-uml|面向对象基础'],
      stem: '若类 A 的对象中包含类 B 的对象作为组成部分，且 B 对象不能脱离 A 对象独立存在，则 A 与 B 之间的关系是（ ）。',
      options: ['组成（复合）', '聚合', '关联', '泛化'],
      answer: 0,
      explanation: '组成（复合）是强形式的聚合，部分与整体同生共死，不能独立存在。聚合中部分可独立存在；关联是一般的对象联系；泛化是继承关系。',
      tags: ['易错']
    },
    {
      id: 'GP-270', module: 'oo-uml', topic: '单一职责原则', difficulty: 2, points: ['oo-uml|面向对象分析与设计'],
      stem: '面向对象设计的单一职责原则（SRP）主张（ ）。',
      options: ['一个类应尽量提供更多的功能接口', '一个类只应有一个引起它变化的原因', '子类必须能够替换其父类', '客户端不应依赖它不需要的接口'],
      answer: 1,
      explanation: '单一职责原则指一个类只承担一项职责，即只有一个引起其变化的原因。子类可替换父类是里氏替换原则；客户端不依赖不需要的接口是接口隔离原则；提供更多接口与该原则相悖。',
      tags: ['必背']
    },
    {
      id: 'GP-271', module: 'oo-uml', topic: '聚合对象', difficulty: 2, points: ['oo-uml|面向对象基础'],
      stem: '聚合关系所描述的“整体—部分”结构中，部分对象的特点是（ ）。',
      options: ['部分对象与整体对象具有相同的生命周期', '部分对象只能属于一个整体对象', '部分对象可以脱离整体对象而独立存在', '部分对象必须是整体对象的内部类'],
      answer: 2,
      explanation: '聚合是弱的整体—部分关系，部分可以独立存在并可被多个整体共享。整体与部分同生命周期是组成（复合）的特征；部分只能隶属一个整体并非聚合的必然要求；聚合不要求内部类。',
      tags: ['易错']
    },
    {
      id: 'GP-272', module: 'oo-uml', topic: 'UML 部署图', difficulty: 1, points: ['oo-uml|UML 图'],
      stem: 'UML 中用于描述系统运行时硬件节点以及软件构件在这些节点上分布情况的图是（ ）。',
      options: ['类图', '顺序图', '构件图', '部署图'],
      answer: 3,
      explanation: '部署图展示系统运行时的物理节点（硬件）及其上部署的构件，反映软件到硬件的映射。类图描述类的静态结构；顺序图描述对象交互的时间顺序；构件图描述软件构件及其依赖，不涉及硬件节点。',
      tags: ['高频']
    },
    {
      id: 'GP-273', module: 'oo-uml', topic: '设计模式·责任链', difficulty: 2, points: ['oo-uml|设计模式（按目的分三类）'],
      stem: '多个对象都有机会处理同一请求，请求沿着对象链依次传递，直到有对象处理它为止。这种设计模式是（ ）。',
      options: ['职责链（责任链）模式', '命令模式', '策略模式', '中介者模式'],
      answer: 0,
      explanation: '职责链模式让多个处理者串成链，请求沿链传递直至被处理，降低请求发送者与接收者的耦合。命令模式把请求封装为对象；策略模式封装可互换的算法族；中介者用中心对象减少对象间耦合。',
      tags: ['理解']
    },
    {
      id: 'GP-274', module: 'oo-uml', topic: '设计模式·迭代器', difficulty: 2, points: ['oo-uml|设计模式（按目的分三类）'],
      stem: '需要顺序访问一个聚合对象中的各个元素，而又不暴露该对象的内部表示。应采用的模式是（ ）。',
      options: ['组合模式', '迭代器模式', '访问者模式', '适配器模式'],
      answer: 1,
      explanation: '迭代器模式提供顺序访问聚合元素的方法而不暴露其内部表示。组合模式描述树形结构；访问者模式在不改变元素类的前提下增加新操作；适配器模式用于接口转换。',
      tags: ['理解']
    },
    {
      id: 'GP-275', module: 'oo-uml', topic: '设计模式分类', difficulty: 1, points: ['oo-uml|设计模式（按目的分三类）'],
      stem: '按目的划分，GOF 设计模式可分为创建型、结构型和行为型三类。下列模式中属于创建型模式的是（ ）。',
      options: ['适配器模式', '装饰模式', '单例模式', '观察者模式'],
      answer: 2,
      explanation: '创建型模式关注对象的创建，包括单例、工厂方法、抽象工厂、建造者和原型。适配器与装饰属于结构型模式，观察者属于行为型模式。',
      tags: ['必背']
    },
    {
      id: 'GP-276', module: 'oo-uml', topic: '设计模式·观察者', difficulty: 2, points: ['oo-uml|设计模式（按目的分三类）'],
      stem: '一个对象状态发生变化时，需要自动通知并更新所有依赖它的对象，且两者之间保持松耦合。应采用的模式是（ ）。',
      options: ['代理模式', '命令模式', '模板方法模式', '观察者模式'],
      answer: 3,
      explanation: '观察者模式定义对象间一对多依赖，当主题状态改变时自动通知所有观察者。代理模式为对象提供替身以控制访问；命令模式封装请求；模板方法定义算法骨架，均不描述一对多的自动通知。',
      tags: ['高频']
    },
    {
      id: 'GP-277', module: 'software-engineering', topic: '敏捷·Scrum', difficulty: 1, points: ['software-engineering|开发模型'],
      stem: 'Scrum 敏捷方法中，负责维护产品待办列表、确定优先级并代表客户利益的角色是（ ）。',
      options: ['产品负责人', 'Scrum Master', '开发团队', '项目经理'],
      answer: 0,
      explanation: '产品负责人负责管理产品待办列表并按业务价值排序。Scrum Master 负责流程推动与消除障碍；开发团队负责交付增量；Scrum 中没有传统项目经理角色。',
      tags: ['高频']
    },
    {
      id: 'GP-278', module: 'software-engineering', topic: 'CMM', difficulty: 3, points: ['software-engineering|维护与项目管理'],
      stem: 'CMM 中成熟度等级处于第 2 级（可重复级）的组织，其主要特征是（ ）。',
      options: ['过程已实现标准化并在全组织内推广', '已建立基本的项目管理过程，可重复以往成功经验', '过程已量化管理并持续优化', '过程处于无序状态、依赖个人英雄主义'],
      answer: 1,
      explanation: '第 2 级为可重复级，建立了基本项目管理规程，能跟踪成本、进度和功能，可重复类似项目的成功经验。第 3 级为已定义级（标准化推广）；第 4 级量化管理、第 5 级持续优化；无序状态属于第 1 级初始级。',
      tags: ['必背']
    },
    {
      id: 'GP-279', module: 'software-engineering', topic: 'MVC', difficulty: 2, points: ['software-engineering|详细设计与复杂度'],
      stem: 'MVC 架构模式中，负责封装业务数据和业务规则、并通知视图更新的部分是（ ）。',
      options: ['View（视图）', 'Controller（控制器）', 'Model（模型）', 'Filter（过滤器）'],
      answer: 2,
      explanation: 'MVC 中模型封装业务数据与规则，是应用的核心；视图负责展示；控制器接收用户输入并协调模型与视图。过滤器属于管道—过滤器架构风格，不是 MVC 的组成部分。',
      tags: ['理解']
    },
    {
      id: 'GP-280', module: 'software-engineering', topic: '文档撰写阶段', difficulty: 1, points: ['software-engineering|维护与项目管理'],
      stem: '在软件开发过程中，需求规格说明书的编写一般应在（ ）。',
      options: ['项目立项之前', '编码实现阶段', '系统交付之后', '需求分析阶段'],
      answer: 3,
      explanation: '需求规格说明书是需求分析阶段的产物，经评审后作为设计、编码、测试及验收的依据。立项前信息不足；编码和交付都晚于需求阶段，此时编写本末倒置。',
      tags: ['理解']
    },
    {
      id: 'GP-281', module: 'oo-uml', topic: '类的成员', difficulty: 1, points: ['oo-uml|面向对象基础'],
      stem: '在 UML 类图中，类的成员通常包括（ ）。',
      options: ['属性和操作', '节点和构件', '用例和参与者', '状态和转换'],
      answer: 0,
      explanation: '类的成员是属性（数据成员）和操作（方法）。节点与构件出现在部署图和构件图中；用例与参与者属于用例图；状态与转换属于状态图。',
      tags: ['必背']
    },
    {
      id: 'GP-282', module: 'oo-uml', topic: '类之间的关系', difficulty: 1, points: ['oo-uml|面向对象基础'],
      stem: 'UML 类图中，表示“一般—特殊”继承关系、即子类继承父类的关系称为（ ）。',
      options: ['关联', '泛化', '聚合', '依赖'],
      answer: 1,
      explanation: '泛化表示一般类与特殊类之间的继承关系。关联表示对象间的一般联系；聚合表示整体—部分关系；依赖表示一个类的变化影响另一个类，均不表示继承。',
      tags: ['高频']
    },
    {
      id: 'GP-283', module: 'oo-uml', topic: '开闭原则', difficulty: 2, points: ['oo-uml|面向对象分析与设计'],
      stem: '面向对象设计的开闭原则（OCP）的核心思想是（ ）。',
      options: ['类应尽量少、方法应尽量多', '子类可以替换父类出现在任何地方', '对扩展开放、对修改关闭', '只使用继承而不使用组合'],
      answer: 2,
      explanation: '开闭原则要求软件实体对扩展开放、对修改关闭，即通过扩展而非修改来适应变化。子类替换父类是里氏替换原则；多用组合少用继承是合成复用原则，与开闭原则的表述不同。',
      tags: ['必背']
    },
    {
      id: 'GP-284', module: 'software-engineering', topic: '成本估算', difficulty: 3, points: ['software-engineering|维护与项目管理'],
      stem: '下列软件成本估算方法中，通过历史项目的规模与工作量数据拟合模型、并据此预测新项目工作量的是（ ）。',
      options: ['德尔菲技术', '类比估算法', '自顶向下估算法', '回归分析（经验模型）法'],
      answer: 3,
      explanation: '经验模型（如回归分析、COCOMO）利用历史数据建立规模与工作量的数学关系进行预测。德尔菲技术是专家匿名多轮打分；类比估算参照相似项目；自顶向下从整体预算分摊。',
      tags: ['理解']
    },
    {
      id: 'GP-285', module: 'software-engineering', topic: '软件质量属性', difficulty: 3, points: ['software-engineering|详细设计与复杂度'],
      stem: '软件质量属性中，描述系统在规定条件和时间内完成规定功能的能力的属性是（ ）。',
      options: ['可靠性', '可维护性', '可移植性', '易用性'],
      answer: 0,
      explanation: '可靠性指系统在规定条件和规定时间内无故障完成规定功能的能力。可维护性关注修改的难易程度；可移植性关注跨环境迁移；易用性关注用户使用是否方便。',
      tags: ['易错']
    },
    {
      id: 'GP-286', module: 'software-engineering', topic: '性能优化', difficulty: 2, points: ['software-engineering|详细设计与复杂度'],
      stem: '系统性能优化时，若要定位程序执行中耗时最多的代码路径，通常应首先采用的方法是（ ）。',
      options: ['凭经验直接重写所有代码', '使用性能剖析工具进行热点分析', '单纯增加服务器硬件投入', '减少测试用例数量'],
      answer: 1,
      explanation: '性能优化应先通过剖析工具找出真正的性能热点，再有针对性优化。盲目重写所有代码缺乏依据；堆硬件不能根治算法问题；减少测试与优化无关。',
      tags: ['理解']
    },
    {
      id: 'GP-287', module: 'software-engineering', topic: '软件可靠性', difficulty: 3, points: ['software-engineering|维护与项目管理'],
      stem: '软件可靠性与硬件可靠性的一个重要区别是，软件在测试和排错过程中其可靠性通常（ ）。',
      options: ['随时间推移自然下降', '始终保持不变', '随错误不断排除而提高', '与测试活动无关'],
      answer: 2,
      explanation: '软件不会像硬件那样因磨损老化而可靠性下降，随着测试和排错发现并修正缺陷，可靠性会逐步提高。因此自然会下降、保持不变和与测试无关都不符合软件可靠性的特点。',
      tags: ['易错']
    },
    {
      id: 'GP-288', module: 'oo-uml', topic: '面向对象语言', difficulty: 1, points: ['oo-uml|面向对象基础'],
      stem: '下列语言中，被广泛认为是纯粹面向对象、几乎所有事物都是对象的语言是（ ）。',
      options: ['C', 'COBOL', 'Fortran', 'Smalltalk'],
      answer: 3,
      explanation: 'Smalltalk 是典型的纯面向对象语言，一切皆为对象。C 是过程式语言；COBOL 面向商业数据处理；Fortran 面向科学计算，均非面向对象语言。',
      tags: ['必背']
    },
    {
      id: 'GP-289', module: 'oo-uml', topic: '继承与分类', difficulty: 1, points: ['oo-uml|面向对象基础'],
      stem: '在面向对象方法中，通过定义“is-a”关系实现代码复用并体现一般与特殊关系的是（ ）。',
      options: ['继承', '组合', '聚合', '关联'],
      answer: 0,
      explanation: '继承表达“is-a”的一般—特殊关系，子类自动获得父类属性和操作。组合与聚合表达“has-a”的整体—部分关系；关联是一般对象联系，不体现分类层次。',
      tags: ['高频']
    },
    {
      id: 'GP-290', module: 'standard-law', topic: '商标权', difficulty: 3, points: ['standard-law|专利与商标'],
      stem: '商标权人禁止他人未经许可在相同或类似商品上使用相同或近似商标的权利称为（ ）。',
      options: ['商标使用权', '商标专用权', '商标转让权', '商标许可权'],
      answer: 1,
      explanation: '商标注册人享有商标专用权，即独占使用该商标并禁止他人侵权的权利。使用权强调权利人自己使用；转让权与许可权是处分商标的具体方式，都不等同于禁止他人侵权的独占效力。',
      tags: ['易错']
    },
    {
      id: 'GP-291', module: 'standard-law', topic: '软件侵权', difficulty: 2, points: ['standard-law|侵权与责任'],
      stem: '下列行为中，通常不构成侵犯软件著作权的是（ ）。',
      options: ['未经许可复制并销售他人软件', '未经许可将他人软件上传至网络供下载', '为学习研究少量引用他人软件思想且不复制其表达', '破解软件授权机制后分发'],
      answer: 2,
      explanation: '著作权保护表达而不保护思想，为学习研究合理使用且不复制表达的少量引用不构成侵权。复制销售、网络传播、破解授权后分发都侵犯了著作权人的复制权、信息网络传播权等权益。',
      tags: ['易错']
    },
    {
      id: 'GP-292', module: 'software-engineering', topic: '数据字典加工逻辑', difficulty: 2, points: ['software-engineering|需求工程'],
      stem: '在数据字典中，对数据流图中某个加工的处理逻辑进行描述的部分称为（ ）。',
      options: ['数据流条目', '数据项条目', '数据存储条目', '加工条目（小说明）'],
      answer: 3,
      explanation: '数据字典由数据流、数据项、数据存储和加工（小说明）等条目组成，其中加工条目描述处理的逻辑。其他条目分别描述数据流的组成、数据元素定义和存储结构。',
      tags: ['理解']
    },
    {
      id: 'GP-293', module: 'software-engineering', topic: '模块作用域与控制域', difficulty: 3, points: ['software-engineering|结构化设计（耦合与内聚）'],
      stem: '结构化设计中，模块的作用域是指（ ）。',
      options: ['该模块中判定所影响到的所有模块的集合', '该模块直接调用的所有下层模块的集合', '该模块可以访问的全部全局数据', '该模块所能处理的输入输出数据范围'],
      answer: 0,
      explanation: '模块的作用域指模块内一个判定所影响的模块范围，控制域指该模块本身及其所有直属与间接下属模块。良好的设计要求作用域落在控制域之内。直接下层模块、全局数据和输入输出范围都不是作用域的定义。',
      tags: ['易错']
    },
    {
      id: 'GP-294', module: 'oo-uml', topic: '面向对象分析活动', difficulty: 3, points: ['oo-uml|面向对象分析与设计'],
      stem: '面向对象分析（OOA）阶段的主要活动不包括（ ）。',
      options: ['识别对象与类', '设计类和方法的具体实现算法', '识别对象的属性', '确定对象之间的关系与交互'],
      answer: 1,
      explanation: 'OOA 关注“做什么”，包括识别对象与类、属性、关系与交互等，不涉及具体实现细节。设计类和方法的具体实现算法属于面向对象设计阶段的任务。',
      tags: ['易错']
    },
    {
      id: 'GP-295', module: 'oo-uml', topic: '接口隔离原则', difficulty: 2, points: ['oo-uml|面向对象分析与设计'],
      stem: '接口隔离原则（ISP）主张（ ）。',
      options: ['接口应包含尽量多的方法以减少接口数量', '客户端应当依赖具体类而非抽象', '不应强迫客户端依赖它不需要的接口', '子类必须完全实现父类的所有方法'],
      answer: 2,
      explanation: '接口隔离原则要求把庞大接口拆分为多个专门的小接口，使客户只依赖其需要的接口。接口方法越多越好与该原则相反；依赖抽象是依赖倒置原则；子类实现父类方法是实现继承的要求。',
      tags: ['必背']
    },
    {
      id: 'GP-296', module: 'oo-uml', topic: '状态图建模对象', difficulty: 1, points: ['oo-uml|UML 图'],
      stem: 'UML 状态图主要用于描述（ ）。',
      options: ['类的静态属性与方法', '多个对象之间消息传递的时间顺序', '系统的物理部署结构', '一个对象在其生命周期内状态随事件变化的规律'],
      answer: 3,
      explanation: '状态图描述单个对象在事件驱动下状态的变化、转换及触发条件。类的静态结构由类图描述；消息传递顺序由顺序图描述；物理部署由部署图描述。',
      tags: ['理解']
    },
    {
      id: 'GP-297', module: 'oo-uml', topic: '状态图概念', difficulty: 1, points: ['oo-uml|UML 图'],
      stem: 'UML 状态图中，引起对象从一种状态转移到另一种状态的事情称为（ ）。',
      options: ['事件', '动作', '操作', '对象'],
      answer: 0,
      explanation: '状态转换由事件触发，事件是引起状态改变的事情。动作是转换时执行的行为；消息是对象间通信；对象是状态图描述的主体，均非触发转换的原因。',
      tags: ['理解']
    },
    {
      id: 'GP-298', module: 'oo-uml', topic: '命令模式分类', difficulty: 2, points: ['oo-uml|设计模式（按目的分三类）'],
      stem: '按 GOF 目的分类，命令模式属于（ ）。',
      options: ['创建型模式', '行为型模式', '结构型模式', '架构型模式'],
      answer: 1,
      explanation: '命令模式将请求封装为对象，属于行为型模式。创建型关注对象创建，结构型关注类与对象的组合，GOF 的目的分类中并无架构型模式这一类。',
      tags: ['必背']
    },
    {
      id: 'GP-299', module: 'standard-law', topic: '软件著作权法律体系', difficulty: 2, points: ['standard-law|著作权'],
      stem: '我国保护软件著作权的法律体系中，处于最高法律效力层级的是（ ）。',
      options: ['计算机软件保护条例', '软件著作权登记办法', '中华人民共和国著作权法', '著作权法实施条例'],
      answer: 2,
      explanation: '著作权法由全国人大常委会制定，是保护软件著作权的基本法律，效力层级最高。计算机软件保护条例是行政法规，实施条例和登记办法属于更下位的法规或规章。',
      tags: ['必背']
    },
    {
      id: 'GP-300', module: 'standard-law', topic: '委托开发著作权归属', difficulty: 3, points: ['standard-law|著作权'],
      stem: '合同未作明确约定时，委托开发的软件其著作权归属（ ）。',
      options: ['一律归委托人所有', '一律归受托人所有', '由国家所有', '由双方约定，无约定时归受托人'],
      answer: 3,
      explanation: '委托开发的软件著作权归属由委托人与受托人通过合同约定；合同未作明确约定或没有订立合同的，著作权归受托人。因此既非一律归委托人，也非一律归国家或受托人之外的第三方。',
      tags: ['易错']
    },
    {
      id: 'GP-301', module: 'standard-law', topic: '软件侵权与善意持有人', difficulty: 3, points: ['standard-law|侵权与责任'],
      stem: '根据计算机软件保护条例，不知情且无合理理由应当知道是侵权复制品的善意持有人，其正确处理方式是（ ）。',
      options: ['不承担赔偿责任，但应停止使用并销毁侵权复制品', '取得该软件的完整著作权', '可以任意复制并转售该软件', '必须加倍赔偿权利人损失'],
      answer: 0,
      explanation: '条例规定，不知道且无合理理由应当知道是侵权复制品的持有人不承担赔偿责任，但应停止使用并销毁；若销毁造成重大损失，支付合理费用后可继续使用。善意持有不产生著作权，也不得擅自复制转售，更不需加倍赔偿。',
      tags: ['易错']
    },
    {
      id: 'GP-302', module: 'software-engineering', topic: '分层数据流图', difficulty: 2, points: ['software-engineering|需求工程'],
      stem: '对父图中某个加工进行分解得到子图时，子图的输入输出数据流必须与父图该加工的输入输出数据流保持一致，这称为（ ）。',
      options: ['模块独立性', '数据流平衡（守恒）', '数据一致性', '加工内聚'],
      answer: 1,
      explanation: '父图与子图之间输入输出数据流必须保持一致，即数据流平衡或守恒，是分层数据流图的基本原则。模块独立性和加工内聚属于结构化设计概念，数据一致性的表述过于笼统。',
      tags: ['高频']
    },
    {
      id: 'GP-303', module: 'software-engineering', topic: '风险监测', difficulty: 2, points: ['software-engineering|维护与项目管理'],
      stem: '项目风险管理中，风险监测与控制的主要目的是（ ）。',
      options: ['在项目启动前一次性消除所有风险', '把所有风险都转移给第三方', '跟踪已识别风险、发现新风险并评估应对措施的效果', '将项目成本降到最低'],
      answer: 2,
      explanation: '风险监测贯穿项目全过程，用于跟踪已识别风险、识别新风险、执行并评估风险应对计划。风险不可能一次消除；转移只是应对策略之一；降低成本不是风险监测的直接目的。',
      tags: ['理解']
    },
    {
      id: 'GP-304', module: 'software-engineering', topic: '敏捷统一过程', difficulty: 2, points: ['software-engineering|开发模型'],
      stem: '敏捷统一过程（AUP）在统一过程的基础上强调（ ）。',
      options: ['严格的文档驱动和阶段关卡', '每个阶段必须产出完整的正式文档', '只在项目末期交付一次成果', '迭代增量、轻量级实践与持续交付可运行软件'],
      answer: 3,
      explanation: 'AUP 采用迭代增量方式，强调简洁的轻量级实践和频繁交付可运行软件。文档驱动、繁重的正式文档和一次性交付都是传统重型过程的特点，与敏捷理念相悖。',
      tags: ['理解']
    },
    {
      id: 'GP-305', module: 'software-engineering', topic: '语句覆盖', difficulty: 1, points: ['software-engineering|软件测试'],
      stem: '白盒测试中，语句覆盖的含义是（ ）。',
      options: ['使程序中每条可执行语句至少执行一次', '使程序中每个判定的每种可能取值至少执行一次', '使程序中每条可能路径至少执行一次', '使程序中每个条件的所有取值组合至少执行一次'],
      answer: 0,
      explanation: '语句覆盖要求每条可执行语句至少执行一次，是最弱的逻辑覆盖标准。判定覆盖针对判定的取值；路径覆盖要求遍历所有路径；条件组合覆盖针对条件取值组合，强度都更高。',
      tags: ['必背']
    },
    {
      id: 'GP-306', module: 'software-engineering', topic: 'McCabe 环路复杂性', difficulty: 3, points: ['software-engineering|详细设计与复杂度'],
      stem: '某程序流程图的判定节点数为 4，则根据 McCabe 方法，其环路复杂度为（ ）。',
      options: ['4', '5', '3', '6'],
      answer: 1,
      explanation: 'McCabe 环路复杂度等于判定节点数加 1（也可由边数减节点数加 2 计算），故为 4+1=5。它表示程序中线性独立路径的条数，可用来估计所需测试用例数。',
      tags: ['计算', '高频']
    },
    {
      id: 'GP-307', module: 'oo-uml', topic: '面向对象设计活动', difficulty: 2, points: ['oo-uml|面向对象分析与设计'],
      stem: '面向对象设计（OOD）阶段的主要活动不包括（ ）。',
      options: ['设计类的属性和操作的具体实现', '设计对象之间的交互与接口', '编写软件需求规格说明书', '设计系统的体系结构与子系统划分'],
      answer: 2,
      explanation: 'OOD 关注如何实现分析模型，包括类的设计、交互接口设计和体系结构设计。编写需求规格说明书属于需求分析阶段的任务，不在 OOD 的范围内。',
      tags: ['易错']
    },
    {
      id: 'GP-308', module: 'oo-uml', topic: '类间关系', difficulty: 3, points: ['oo-uml|面向对象基础'],
      stem: 'UML 类图中，用带箭头的虚线表示、说明一个类的变化可能影响另一个类的关系是（ ）。',
      options: ['泛化', '实现', '关联', '依赖'],
      answer: 3,
      explanation: '依赖用带箭头的虚线表示，指一个类以某种方式依赖于另一个类，后者变化可能影响前者。泛化是实线空心三角；实现是虚线空心三角；关联通常是实线，都不符合虚线箭头的描述。',
      tags: ['易错']
    },
    {
      id: 'GP-309', module: 'oo-uml', topic: '聚合关系', difficulty: 2, points: ['oo-uml|面向对象基础'],
      stem: 'UML 类图中，表示聚合关系的图形符号是（ ）。',
      options: ['带空心菱形的实线', '带实心菱形的实线', '带空心三角形的实线', '带箭头的虚线'],
      answer: 0,
      explanation: '聚合用带空心菱形的实线表示，菱形靠近整体一端。实心菱形表示组成（复合）关系；空心三角形表示泛化；虚线箭头表示依赖。',
      tags: ['必背']
    },
    {
      id: 'GP-310', module: 'standard-law', topic: '专利申请权', difficulty: 1, points: ['standard-law|专利与商标'],
      stem: '两个以上申请人分别就同样的发明创造申请专利时，我国专利法规定专利权授予（ ）。',
      options: ['最先完成发明创造的人', '最先提出申请的人', '发明人所在单位', '由双方抽签决定'],
      answer: 1,
      explanation: '我国专利法采用先申请原则，同样的发明创造专利权授予最先申请的人，而不是最先完成发明的人。单位享有申请权仅限于职务发明情形，抽签决定没有法律依据。',
      tags: ['必背']
    },
    {
      id: 'GP-311', module: 'software-engineering', topic: '边界值分析', difficulty: 2, points: ['software-engineering|软件测试'],
      stem: '边界值分析法选择测试用例的基本思想是（ ）。',
      options: ['随机抽取输入数据', '只选取输入范围的中间值', '选取输入等价类边界及其附近的值作为测试用例', '只测试最大合法输入值'],
      answer: 2,
      explanation: '边界值分析基于错误多发生在边界附近的经验，选取边界及紧邻边界的值（如边界值、略小于和略大于边界）作为测试用例。随机取值、只取中间值或仅取最大值都不能有效覆盖边界错误。',
      tags: ['高频']
    },
    {
      id: 'GP-312', module: 'software-engineering', topic: '无环依赖原则', difficulty: 3, points: ['software-engineering|结构化设计（耦合与内聚）'],
      stem: '面向对象设计的无环依赖原则（ADP）要求（ ）。',
      options: ['所有包之间都存在双向依赖', '包之间的依赖关系可以形成循环以提高内聚', '每个包都直接依赖于最高层包', '包之间的依赖关系必须是有向无环的'],
      answer: 3,
      explanation: '无环依赖原则要求包之间的依赖图是有向无环图，避免循环依赖造成修改困难和发布顺序无法确定的问题。循环依赖与双向依赖都违背该原则。',
      tags: ['理解']
    },
    {
      id: 'GP-313', module: 'oo-uml', topic: 'OOA 活动', difficulty: 2, points: ['oo-uml|面向对象分析与设计'],
      stem: '面向对象分析中，识别对象与类的一种常用方法是考察需求描述中的（ ）。',
      options: ['名词和名词短语，将其候选为对象', '动词和动词短语，将其候选为对象', '所有形容词', '仅界面的标题文字'],
      answer: 0,
      explanation: '常用的名词识别法从需求描述中的名词和名词短语出发发现候选对象与类，动词往往对应操作或方法。形容词和界面标题不是识别对象的主要依据。',
      tags: ['易错']
    },
    {
      id: 'GP-314', module: 'oo-uml', topic: '面向对象程序设计语言', difficulty: 1, points: ['oo-uml|面向对象基础'],
      stem: '下列语言中，支持类、继承、多态和封装等面向对象特性的是（ ）。',
      options: ['Pascal', 'Java', 'Assembly', 'ANSI C'],
      answer: 1,
      explanation: 'Java 是典型的面向对象语言，支持类、继承、多态与封装。Pascal、汇编语言和 ANSI C 都是过程式语言，不具备完整的面向对象机制。',
      tags: ['必背']
    },
    {
      id: 'GP-315', module: 'standard-law', topic: '著作权权利', difficulty: 2, points: ['standard-law|著作权'],
      stem: '著作权中的发表权、署名权、修改权和保护作品完整权属于（ ）。',
      options: ['财产权', '邻接权', '人身权（精神权利）', '专利权'],
      answer: 2,
      explanation: '发表权、署名权、修改权和保护作品完整权属于著作人身权，与作者人身不可分离，一般不可转让。财产权指复制权、发行权等经济权利；邻接权是传播者的权利；专利权属于工业产权。',
      tags: ['必背']
    },
    {
      id: 'GP-316', module: 'software-engineering', topic: '软件架构', difficulty: 2, points: ['software-engineering|详细设计与复杂度'],
      stem: '软件架构设计主要关注的是（ ）。',
      options: ['单个函数内部代码的编写风格', '测试用例的具体输入数据', '变量命名规范', '系统的总体组织结构、构件划分及其交互关系'],
      answer: 3,
      explanation: '软件架构关注系统的高层结构，包括构件、连接件、交互与约束。函数内部风格、变量命名属于编码细节；测试用例数据属于测试设计，都不是架构层面的关注点。',
      tags: ['理解']
    },
    {
      id: 'GP-317', module: 'oo-uml', topic: '面向对象分析', difficulty: 2, points: ['oo-uml|面向对象分析与设计'],
      stem: '面向对象分析的目标是（ ）。',
      options: ['建立描述问题域的面向对象模型，明确系统“做什么”', '确定程序的运行效率指标', '编写系统全部代码', '制定项目进度和成本计划'],
      answer: 0,
      explanation: 'OOA 通过对问题域中对象、属性、关系和行为的抽象建立分析模型，回答“做什么”。运行效率与编码、进度计划分别属于设计实现与项目管理范畴。',
      tags: ['理解']
    },
    {
      id: 'GP-318', module: 'oo-uml', topic: 'UML 构件图', difficulty: 1, points: ['oo-uml|UML 图'],
      stem: 'UML 构件图主要用于描述（ ）。',
      options: ['对象之间消息传递的时间顺序', '软件构件之间的组织、依赖关系及其接口', '系统的物理硬件节点', '对象状态随事件的变化'],
      answer: 1,
      explanation: '构件图展示软件构件（如模块、库、文件）及其依赖与接口。消息时间顺序由顺序图描述；硬件节点由部署图描述；状态变化由状态图描述。',
      tags: ['必背']
    },
    {
      id: 'GP-319', module: 'software-engineering', topic: '系统设计原则', difficulty: 2, points: ['software-engineering|详细设计与复杂度'],
      stem: '系统设计应遵循的模块化、抽象、信息隐藏等原则，其共同目标是（ ）。',
      options: ['使系统尽可能复杂以增强功能', '提高模块之间的耦合度', '降低系统复杂性、提高可理解性与可维护性', '减少文档编写'],
      answer: 2,
      explanation: '模块化、抽象和信息隐藏等设计原则的共同目的是控制复杂性、增强模块独立性和可维护性。提高耦合度与这些原则相反；减少文档不是设计原则的目标。',
      tags: ['理解']
    },
    {
      id: 'GP-320', module: 'software-engineering', topic: '软件架构风格', difficulty: 3, points: ['software-engineering|详细设计与复杂度'],
      stem: '管道—过滤器架构风格的典型特点是（ ）。',
      options: ['所有构件共享同一全局数据结构', '构件之间通过共享内存直接通信', '系统必须由单个中央控制器统一调度', '数据流经一系列构件，每个构件处理输入并产生输出传给下一个'],
      answer: 3,
      explanation: '管道—过滤器风格中，过滤器独立处理数据，通过管道连接形成数据流。共享全局数据结构是仓库风格；中央控制器调度是其他风格的特征，都不是管道—过滤器的特点。',
      tags: ['理解']
    },
    {
      id: 'GP-321', module: 'software-engineering', topic: '系统维护内容', difficulty: 2, points: ['software-engineering|维护与项目管理'],
      stem: '为适应运行环境（如操作系统、数据库）变化而对软件进行的修改，属于（ ）。',
      options: ['适应性维护', '改正性维护', '完善性维护', '预防性维护'],
      answer: 0,
      explanation: '适应性维护是为适应软硬件环境变化而修改软件。改正性维护是修复发现的错误；完善性维护是增加或改进功能；预防性维护是为未来的可维护性主动改进。',
      tags: ['必背']
    },
    {
      id: 'GP-322', module: 'oo-uml', topic: '消息', difficulty: 2, points: ['oo-uml|面向对象基础'],
      stem: '在面向对象方法中，对象之间请求服务、传递信息的机制称为（ ）。',
      options: ['属性', '消息', '类', '状态'],
      answer: 1,
      explanation: '消息是对象间通信的机制，发送消息即调用接收对象的操作。属性是对象的数据成员；类是对象的抽象模板；状态是属性值的集合。',
      tags: ['理解']
    },
    {
      id: 'GP-323', module: 'oo-uml', topic: 'UML包图', difficulty: 2, points: ['oo-uml|UML 图'],
      stem: 'UML 中用于对模型元素分组组织、并表示包之间依赖关系的图是（ ）。',
      options: ['顺序图', '状态图', '包图', '活动图'],
      answer: 2,
      explanation: '包图把相关的模型元素归入同一个包，展示包之间的依赖与层次关系，用于组织大型模型。顺序图、状态图和活动图分别描述交互、状态和流程，都不用于元素分组。',
      tags: ['理解']
    },
    {
      id: 'GP-324', module: 'software-engineering', topic: '统一过程', difficulty: 3, points: ['software-engineering|开发模型'],
      stem: '统一过程（UP/RUP）的四个阶段是（ ）。',
      options: ['需求、设计、编码、测试', '计划、执行、检查、改进', '分析、设计、实现、维护', '初始、细化、构造、交付'],
      answer: 3,
      explanation: '统一过程的四个阶段依次为初始、细化、构造和交付，每个阶段可包含多次迭代。其他选项分别是通用工程循环或一般软件生命周期的划分。',
      tags: ['必背']
    },
    {
      id: 'GP-325', module: 'oo-uml', topic: '面向对象测试层次', difficulty: 2, points: ['oo-uml|面向对象分析与设计'],
      stem: '面向对象软件测试中，针对单个类及其方法进行的测试通常称为（ ）。',
      options: ['类测试', '系统集成测试', '验收测试', '性能测试'],
      answer: 0,
      explanation: '类测试是面向对象测试的基础层次，验证类的方法及状态行为是否符合规约。系统集成测试关注多个类协作；验收测试由用户验证需求；性能测试关注非功能指标。',
      tags: ['理解']
    },
    {
      id: 'GP-326', module: 'software-engineering', topic: '项目估算', difficulty: 3, points: ['software-engineering|维护与项目管理'],
      stem: '在项目估算中，功能点方法度量软件规模的主要依据是（ ）。',
      options: ['源程序的物理行数', '用户输入、输出、查询、文件和接口等功能需求的数量与复杂度', '开发人员的工作年限', '项目的文档页数'],
      answer: 1,
      explanation: '功能点从用户视角按外部输入、外部输出、外部查询、内部逻辑文件和外部接口文件等功能类型及其复杂度度量规模，与实现语言无关。源代码行数是另一种规模度量；人员经验和文档页数不是规模度量依据。',
      tags: ['易错']
    },
    {
      id: 'GP-327', module: 'software-engineering', topic: '基于构件开发', difficulty: 2, points: ['software-engineering|开发模型'],
      stem: '基于构件的软件开发（CBSD）的核心思想是（ ）。',
      options: ['每次开发都从零开始编写全部代码', '只使用本团队自行编写的代码', '通过复用已有的、接口规范的构件来组装系统', '完全不需要进行系统设计'],
      answer: 2,
      explanation: '基于构件开发强调复用符合标准接口的现成构件，通过组装快速构建系统。它并非从零写代码或只用自己的代码；即便复用构件也需要进行架构与集成设计。',
      tags: ['理解']
    },
    {
      id: 'GP-328', module: 'software-engineering', topic: '测试原则', difficulty: 2, points: ['software-engineering|软件测试'],
      stem: '关于软件测试的基本原则，下列说法正确的是（ ）。',
      options: ['测试的目的是证明程序没有错误', '穷尽测试可以在有限时间内完成', '测试应在编码全部完成后才开始', '测试应尽早进行，并且应覆盖有效和无效的输入情况'],
      answer: 3,
      explanation: '测试原则是尽早测试、持续测试，测试用例既要包含合法输入也要包含非法输入。测试的目的是发现错误而非证明无错；穷尽测试通常不可行；测试活动应在需求阶段就开始规划。',
      tags: ['必背']
    },
    {
      id: 'GP-329', module: 'software-engineering', topic: '软件工程标准化', difficulty: 2, points: ['software-engineering|维护与项目管理'],
      stem: '软件工程标准化的主要作用是（ ）。',
      options: ['统一术语、过程和产品规范，提高软件质量与可移植性', '取代所有设计人员的创造性工作', '保证软件永远不会出现缺陷', '显著降低软件开发的沟通需求'],
      answer: 0,
      explanation: '标准化通过统一术语、过程和产品规范提升质量、可维护性和可移植性。标准不能取代设计者的创造，也不能保证零缺陷；标准化本身也不能消除沟通需求。',
      tags: ['理解']
    },
    {
      id: 'GP-330', module: 'oo-uml', topic: '装饰模式', difficulty: 2, points: ['oo-uml|设计模式（按目的分三类）'],
      stem: '需要在不改变对象自身类的前提下，动态地给对象增加新的职责，应采用的模式是（ ）。',
      options: ['代理模式', '装饰模式', '工厂方法模式', '外观模式'],
      answer: 1,
      explanation: '装饰模式通过包装对象动态叠加职责，比继承更灵活。代理模式控制对对象的访问；工厂方法处理对象创建；外观模式为子系统提供统一入口。',
      tags: ['理解']
    },
    {
      id: 'GP-331', module: 'standard-law', topic: '知识产权特性', difficulty: 2, points: ['standard-law|标准化'],
      stem: '知识产权作为一种无形财产权，其最本质的特点是（ ）。',
      options: ['具有实物形态', '可以无限期永久独占', '客体是无形的智力成果，具有专有性和时间性', '随物品买卖自动转移'],
      answer: 2,
      explanation: '知识产权的客体是无形的智力成果，具有专有性、地域性和时间性。它不具有实物形态；除部分权利外都有法定期限；其转移需依法定程序，不随物品买卖自动转移。',
      tags: ['理解']
    },
    {
      id: 'GP-332', module: 'software-engineering', topic: '瀑布模型', difficulty: 2, points: ['software-engineering|开发模型'],
      stem: '瀑布模型最突出的特点是（ ）。',
      options: ['各阶段可以随意反复迭代', '在需求变更前能频繁交付增量', '测试活动贯穿并领先于开发', '阶段按顺序线性推进，每个阶段完成后才进入下一阶段'],
      answer: 3,
      explanation: '瀑布模型将生命周期划分为顺序衔接的阶段，强调阶段间的顺序性和依赖性。随意迭代、频繁交付增量是敏捷或增量模型的特征；测试领先于开发属于 V 模型的理念。',
      tags: ['必背']
    },
    {
      id: 'GP-333', module: 'software-engineering', topic: '结构化分析方法', difficulty: 2, points: ['software-engineering|需求工程'],
      stem: '结构化分析方法的基本思想是（ ）。',
      options: ['自顶向下、逐层分解，面向数据流进行需求分析', '自底向上、先实现底层模块', '以对象的封装和继承为核心', '先编写代码再补充需求'],
      answer: 0,
      explanation: '结构化分析以数据流为中心，采用自顶向下、逐步求精、分层分解的方式分析问题。自底向上不是其原则；封装与继承属于面向对象方法；先编码后补需求违背需求工程规律。',
      tags: ['必背']
    },
    {
      id: 'GP-334', module: 'oo-uml', topic: '观察者模式', difficulty: 3, points: ['oo-uml|设计模式（按目的分三类）'],
      stem: '在观察者模式中，当主题状态变化时，通常采用的通知方式是（ ）。',
      options: ['主题直接修改观察者的内部数据', '主题调用已注册的观察者接口方法通知其更新', '观察者不断轮询主题的状态', '由第三方数据库触发更新'],
      answer: 1,
      explanation: '观察者模式中主题维护观察者列表，状态改变时通过统一接口调用通知各观察者。直接修改观察者数据会破坏封装；轮询是另一种机制但不符合该模式的定义；数据库触发与该模式无关。',
      tags: ['易错']
    },
    {
      id: 'GP-335', module: 'software-engineering', topic: '面向对象设计原则', difficulty: 2, points: ['software-engineering|详细设计与复杂度'],
      stem: '面向对象设计中，合成复用原则提倡（ ）。',
      options: ['尽量使用继承而非组合', '尽量减少类的数量', '尽量使用组合或聚合而非继承来复用功能', '所有类都必须有子类'],
      answer: 2,
      explanation: '合成复用原则主张优先通过组合或聚合复用现有功能，而不是通过继承，以降低耦合、提高灵活性。优先继承与该原则相反；减少类数量或强制有子类都不是该原则的内容。',
      tags: ['理解']
    },
    {
      id: 'GP-336', module: 'oo-uml', topic: 'UML 泛化关系', difficulty: 2, points: ['oo-uml|UML 图'],
      stem: 'UML 类图中，泛化关系所表达的含义是（ ）。',
      options: ['整体与部分之间的关系', '两个类之间简单的引用关系', '一个类依赖于另一个类的变化', '特殊类（子类）继承一般类（父类）的结构与行为'],
      answer: 3,
      explanation: '泛化表示一般—特殊关系，即子类继承父类的属性和操作。整体—部分是聚合或组合；简单引用是关联；依赖表示一个类的变化影响另一个类。',
      tags: ['高频']
    },
    {
      id: 'GP-337', module: 'software-engineering', topic: '白盒测试覆盖率', difficulty: 3, points: ['software-engineering|软件测试'],
      stem: '在常见逻辑覆盖标准中，覆盖强度最高的是（ ）。',
      options: ['路径覆盖', '语句覆盖', '判定覆盖', '条件覆盖'],
      answer: 0,
      explanation: '常见逻辑覆盖由弱到强大致为语句覆盖、判定覆盖、条件覆盖、判定—条件覆盖、条件组合覆盖和路径覆盖，路径覆盖要求覆盖所有可能路径，强度最高。',
      tags: ['必背']
    },
    {
      id: 'GP-338', module: 'software-engineering', topic: '面向对象测试层次', difficulty: 2, points: ['software-engineering|软件测试'],
      stem: '面向对象测试中，用于验证多个类协作完成用例功能的测试层次是（ ）。',
      options: ['方法级测试', '类间集成测试', '单元测试', '代码走查'],
      answer: 1,
      explanation: '类间集成测试关注多个类之间通过消息协作是否正确完成功能。方法级测试针对单个方法；单元测试常针对单个类；代码走查是静态审查手段，不是测试层次。',
      tags: ['理解']
    },
    {
      id: 'GP-339', module: 'software-engineering', topic: '软件质量保证活动', difficulty: 2, points: ['software-engineering|维护与项目管理'],
      stem: '软件质量保证（SQA）活动的主要目标是（ ）。',
      options: ['直接编写和测试全部代码', '代替项目组完成需求变更', '通过过程监督与审计，保证项目遵循既定标准和过程', '只负责软件的最终交付'],
      answer: 2,
      explanation: 'SQA 通过制定标准、过程审计和评审来监督项目遵循既定规程，确保过程质量和产品质量。编写代码、完成需求变更和最终交付都不是 SQA 的职责。',
      tags: ['理解']
    },
    {
      id: 'GP-340', module: 'software-engineering', topic: '软件文档作用', difficulty: 2, points: ['software-engineering|维护与项目管理'],
      stem: '软件文档在软件工程中的主要作用是（ ）。',
      options: ['替代源代码的执行', '降低对测试的需求', '仅用于对外宣传', '作为开发各阶段之间的通信媒介，并为维护和验收提供依据'],
      answer: 3,
      explanation: '文档记录各阶段成果，是人员之间交流的媒介，也是维护、评审和验收的重要依据。文档不能替代代码执行，也不能减少必要的测试，更不只是宣传材料。',
      tags: ['理解']
    },
    {
      id: 'GP-341', module: 'software-engineering', topic: '软件风险分类', difficulty: 3, points: ['software-engineering|维护与项目管理'],
      stem: '因需求频繁变更、进度压力过大而导致项目无法按期完成的风险属于（ ）。',
      options: ['项目风险', '技术风险', '商业风险', '法律风险'],
      answer: 0,
      explanation: '项目风险指可能影响项目进度、成本、资源的风险，如需求变更、进度压力。技术风险关注技术实现的难度与可行性；商业风险关注市场和成本收益；法律风险涉及合规问题。',
      tags: ['易错']
    },
    {
      id: 'GP-342', module: 'software-engineering', topic: '集成测试', difficulty: 2, points: ['software-engineering|软件测试'],
      stem: '集成测试主要发现的问题是（ ）。',
      options: ['单个模块内部算法错误', '模块之间接口调用与数据传递的错误', '用户需求的遗漏', '文档格式不规范'],
      answer: 1,
      explanation: '集成测试把模块组装起来测试，重点发现接口不匹配、参数传递错误等模块间交互问题。模块内部算法由单元测试发现；需求遗漏属于需求验证或验收测试的关注点；文档格式与集成测试无关。',
      tags: ['高频']
    },
    {
      id: 'GP-343', module: 'standard-law', topic: '软件著作权·署名权', difficulty: 2, points: ['standard-law|著作权'],
      stem: '软件著作权中的署名权是指（ ）。',
      options: ['决定软件是否公开发表的权利', '许可他人使用软件并获得报酬的权利', '表明开发者身份、在软件上署名的权利', '修改软件并保护作品完整的权利'],
      answer: 2,
      explanation: '署名权是表明开发者身份并在软件上署名的权利。决定是否发表是发表权；许可使用并获酬属于财产权；修改和保护作品完整分别是修改权与保护作品完整权。',
      tags: ['必背']
    },
    {
      id: 'GP-344', module: 'software-engineering', topic: '软件可维护性度量', difficulty: 3, points: ['software-engineering|维护与项目管理'],
      stem: '度量软件可维护性时，通常关注的子特性是（ ）。',
      options: ['软件的代码行总数', '开发团队人数', '软件的市场售价', '可理解性、可测试性和可修改性'],
      answer: 3,
      explanation: '可维护性通常采用可理解性、可测试性、可修改性等子特性度量，反映修改软件的难易程度。代码行数、团队人数和市场售价都不能直接衡量可维护性。',
      tags: ['理解']
    },
    {
      id: 'GP-345', module: 'standard-law', topic: '软件著作权产生时间', difficulty: 1, points: ['standard-law|著作权'],
      stem: '根据我国著作权法及相关条例，软件著作权的产生时间是（ ）。',
      options: ['软件开发完成之日起', '软件著作权登记之日起', '软件首次公开发表之日起', '软件通过验收之日起'],
      answer: 0,
      explanation: '著作权自作品创作完成之日起自动产生，软件著作权亦不例外，登记只是对抗第三人等的手续而非权利产生要件。发表和验收都不是权利产生的时间点。',
      tags: ['必背']
    },
    {
      id: 'GP-346', module: 'oo-uml', topic: '面向对象设计原则', difficulty: 2, points: ['oo-uml|面向对象分析与设计'],
      stem: '面向对象设计的里氏替换原则（LSP）强调的是（ ）。',
      options: ['客户只依赖其需要的接口', '子类对象应能替换父类对象而不破坏程序正确性', '一个类只有一个引起变化的原因', '优先使用组合而非继承'],
      answer: 1,
      explanation: '里氏替换原则要求父类出现的地方都可以用子类替换而不影响正确性。客户依赖所需接口是接口隔离原则；一个类一个变化原因是单一职责原则；优先组合是合成复用原则。',
      tags: ['必背']
    },
    {
      id: 'GP-347', module: 'software-engineering', topic: '黑盒测试依据', difficulty: 3, points: ['software-engineering|软件测试'],
      stem: '黑盒测试中，等价类划分法划分等价类的主要依据是（ ）。',
      options: ['程序的内部逻辑结构', '代码的分支覆盖率', '需求规格说明中对输入域的规定', '模块的圈复杂度'],
      answer: 2,
      explanation: '等价类划分依据需求规格说明中规定的输入取值范围和规则，把输入域划分为若干等价类。内部逻辑、分支覆盖率和圈复杂度都属于白盒测试关注的内部实现信息。',
      tags: ['易错']
    },
    {
      id: 'GP-348', module: 'oo-uml', topic: 'UML 类图关系·关联', difficulty: 2, points: ['oo-uml|UML 图'],
      stem: 'UML 类图中，关联关系通常表示（ ）。',
      options: ['子类对父类的继承', '整体与部分之间的强包含关系', '一个类的变化对另一个类的影响', '两个类之间存在的、可标注重数的结构化联系'],
      answer: 3,
      explanation: '关联表示类之间的结构化联系，可标注重数（如一对多）和角色名。继承是泛化；整体—部分强包含是组成；一个类的变化影响另一个类是依赖。',
      tags: ['理解']
    },
    {
      id: 'GP-349', module: 'oo-uml', topic: 'UML 类图关系·组合', difficulty: 3, points: ['oo-uml|UML 图'],
      stem: 'UML 类图中，组合（复合）关系与聚合关系的主要区别是（ ）。',
      options: ['组合中部分对象与整体对象同生共死，聚合中部分可独立存在', '组合用空心菱形表示，聚合用实心菱形表示', '组合只能用于类与接口之间', '组合表示继承，聚合表示关联'],
      answer: 0,
      explanation: '组合是强聚合，部分随整体创建和销毁，不能独立存在；聚合中部分可独立存在。图形上组合用实心菱形、聚合用空心菱形；二者都是整体—部分关系，都不表示继承。',
      tags: ['易错']
    }
  ]);
})(window.RK);
