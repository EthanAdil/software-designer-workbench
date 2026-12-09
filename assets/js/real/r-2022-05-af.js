/* ==========================================================================
 * r-2022-05-af.js —— 2022 年上半年 下午卷（应用技术）真题：只读归档，不判分
 * 来源：docs/真题/2009-2023真题官方卷/2022年上半年下午试卷.pdf
 *       docs/真题/2009-2023真题答案解析/2022年05月软件设计师下午真题及答案解析.pdf
 * 真题原文权利归原命题/出版/整理方，仅本地个人备考使用。
 * 两套来源答案有分歧处不裁决，已在题级 note 与解析易错点标注。
 * ========================================================================== */
(function (RK) {
  'use strict';

  RK.real.registerPaper({
    "key": "2022-05-af",
    "year": 2022,
    "half": "上半年",
    "label": "2022 年上半年 · 下午卷",
    "exam": "软件设计师（中级）· 下午卷（应用技术）",
    "paperType": "afternoon",
    "total": 6,
    "included": 6,
    "absent": "无。",
    "source": "docs/真题/2009-2023真题官方卷/2022年上半年下午试卷.pdf",
    "sourceLabel": "本地官方下午卷",
    "answerSource": "本地 2022年05月下午真题及答案解析",
    "answerSourceUrl": "docs/真题/2009-2023真题答案解析/2022年05月软件设计师下午真题及答案解析.pdf",
    "explanationSource": "依据本地卷面与参考答案整理（四段自编）",
    "verified": "single-source",
    "pending": false,
    "sourceNote": "只读归档：按大题登记，空位与参考答案仅作展示，不接判分器；配图（DFD/UML/ER/类图）见原卷，尚未入库。"
  });

  RK.real.register([
    {
      "id": "ZR-2022-05-AF-01",
      "paper": "2022-05-af",
      "no": 1,
      "module": "software-engineering",
      "topic": "数据流图",
      "kind": "case",
      "figures": [
        { "src": "assets/img/real/2022-05-af/q1-fig1-1.webp", "alt": "图 1-1 上下文数据流图，含实体 E1~E4 与外卖订餐系统", "caption": "图 1-1 上下文数据流图" },
        { "src": "assets/img/real/2022-05-af/q1-fig1-2.webp", "alt": "图 1-2 的 0 层数据流图，含加工 P1~P6、存储 D1~D4、实体 E1~E4", "caption": "图 1-2 0 层数据流图" }
      ],
      "stem": "试题一（共 15 分）\n阅读下列说明和数据流图，回答问题 1 至问题 4。\n【说明】某公司开发外卖订餐系统，功能包括入驻管理、餐品管理、订餐、订单处理、配送、订单评价。收到订餐请求后向外卖平台请求配送，按接单状态与支付结果更新订单状态；商户备餐后由骑手配送，用户扫码确认送达；用户可对餐品与配送服务评价。采用结构化方法得到图 1-1 上下文数据流图与图 1-2 的 0 层数据流图（图见原卷）。\n【问题 1】（4 分）使用说明中的词语，给出图 1-1 中实体 E1~E4 的名称。\n【问题 2】（4 分）使用说明中的词语，给出图 1-2 中数据存储 D1~D4 的名称。\n【问题 3】（4 分）根据说明和图中术语，补充图 1-2 中缺失的数据流及其起点和终点。\n【问题 4】（3 分）根据说明，采用结构化语言描述“订单处理”的加工逻辑。",
      "blanks": [
        { "id": "q1-1", "label": "问题 1 · E1~E4", "answerText": "E1：商户；E2：外卖平台；E3：用户；E4：支付系统" },
        { "id": "q1-2", "label": "问题 2 · D1~D4", "answerText": "D1：用户/商户信息；D2：订餐订单信息；D3：餐品信息；D4：评价信息" },
        { "id": "q1-3", "label": "问题 3 · 缺失数据流", "answerText": "餐单：P3（订餐）→ E3（用户）；订餐请求：P3 → P4（订单处理）；更新订单状态：P4 → D2；配送码：P4（或 P5）→ E3。每条 1 分。" },
        { "id": "q1-4", "label": "问题 4 · 结构化语言", "answerText": "收到订餐请求后向外卖平台请求配送；平台发布配送单由骑手接单并返回接单状态。IF 接单成功 THEN 向支付系统请求支付并接收状态；IF 支付成功 THEN 更新订单为已接单、通知商户打印并通知用户；ELSE 更新为下单失败、请求取消配送并通知用户。ELSE IF 接单失败或超时 THEN 更新为下单失败并通知用户。" }
      ],
      "answerText": "E1 商户 / E2 外卖平台 / E3 用户 / E4 支付系统；D1 用户商户信息 / D2 订餐订单信息 / D3 餐品信息 / D4 评价信息；补 4 条数据流；订单处理用 IF-THEN-ELSE 结构化描述。",
      "explanation": "DFD 题先按说明名词定外部实体与数据存储，再用父子图平衡补数据流；加工逻辑用判定结构逐层写。",
      "group": 1,
      "blank": 0,
      "verified": "single-source",
      "note": "本地卷面 PDF 已含逐题作答；富国解析对 D1~D4 后缀与配送码起点（P4/P5）略有不同，未裁决。"
    },
    {
      "id": "ZR-2022-05-AF-02",
      "paper": "2022-05-af",
      "no": 2,
      "module": "database",
      "topic": "数据库设计",
      "kind": "case",
      "figures": [
        { "src": "assets/img/real/2022-05-af/q2-fig2-1.webp", "alt": "图 2-1 实体联系图，含供应商、医院、被接种者及联系", "caption": "图 2-1 实体联系图" }
      ],
      "stem": "试题二（共 15 分）\n阅读下列说明，回答问题 1 至问题 3。\n【说明】为疫苗接种开发信息系统：记录供应商（名称、地址、电话）、接种医院（名称、地址、电话）、接种者（姓名、身份证号、电话）及接种信息（医院、接种者、供应商名称、接种日期；每天最多一次，可在任意医院）。\n【逻辑结构设计】供应商（供应商名称，地址，电话）；医院（医院名称，地址，电话）；供货（供货商名称，（a），供货内容）；被接种者（姓名，身份证号，电话）；接种（接种者身份证号，（b），医院名称、供应商名称）。\n【问题 1】（4 分）补充图 2-1 实体联系图（不增加新实体）。\n【问题 2】（4 分）补充（a）（b）并标注主键和外键完整性约束。\n【问题 3】（7 分）医院兼有核酸检测业务（每天最多一次、任意医院），增加“被检测者”实体、属性与“检测”联系，并给出新增关系模式。",
      "blanks": [
        { "id": "q2-1", "label": "问题 1 · ER 图补充", "answerText": "补“供应商—医院”之间的供货联系和“医院—被接种者”之间的接种联系（联系属性含接种日期），不新增实体。" },
        { "id": "q2-2", "label": "问题 2 · (a)(b) 与约束", "answerText": "a：医院名称；b：接种日期。供货主键（供货商名称，医院名称），外键供货商名称、医院名称；接种主键（接种者身份证号，接种时间），外键接种者身份证号、医院名称、供应商名称。" },
        { "id": "q2-3", "label": "问题 3 · 新增关系模式", "answerText": "被检测者（身份证号，姓名，地址，电话）；检测（被检测者身份证号，医院名称，检测日期，检测结果）。" }
      ],
      "answerText": "补供货/接种联系；(a) 医院名称、(b) 接种日期并标 PK/FK；新增被检测者与检测关系模式。",
      "explanation": "ER 转关系模式时，多对多联系转为独立关系并把两端主键作为外键；“每天最多一次”使（身份证号，日期）具备主键语义。",
      "group": 1,
      "blank": 0,
      "verified": "single-source",
      "note": "（b）本地卷面写“接种时间”、富国解析写“接种日期”，语义一致，未裁决。"
    },
    {
      "id": "ZR-2022-05-AF-03",
      "paper": "2022-05-af",
      "no": 3,
      "module": "oo-uml",
      "topic": "UML 建模",
      "kind": "case",
      "figures": [
        { "src": "assets/img/real/2022-05-af/q3-fig3-1.webp", "alt": "图 3-1 地址簿管理系统用例图，含 U1~U6", "caption": "图 3-1 用例图" },
        { "src": "assets/img/real/2022-05-af/q3-fig3-2.webp", "alt": "图 3-2 类图，含 AddressBookSystem、AddressBook、AddressBookGUI、PersonAddress", "caption": "图 3-2 类图" }
      ],
      "stem": "试题三（共 15 分）\n阅读下列说明和 UML 图，回答问题 1 至问题 3。\n【说明】人事部门地址簿管理系统管理员工地址记录（姓名、住址、城市、省份、邮编、联系电话）。管理员可添加/修改/删除记录、按姓氏字典序或邮编排序、按邮件标签格式打印；还可为不同部门创建、打开、修改地址簿，系统提供 GUI。图 3-1 为用例图、图 3-2 为类图（图见原卷）。\n【问题 1】（6 分）给出 U1~U6 对应用例名。\n【问题 2】（5 分）给出类 AddressBook 的主要属性和方法及类 PersonAddress 的主要属性。\n【问题 3】（4 分）说明 include 和 extend 关系的含义。",
      "blanks": [
        { "id": "q3-1", "label": "问题 1 · U1~U6", "answerText": "富国解析：U1 按姓氏字典序排序；U2 按邮政编码排序；U3 创建地址簿；U4 修改地址簿；U5 GUI；U6 保存。U1/U2 可互换，本地卷面另列 4 组候选（创建/打开/修改/保存的不同排列）。" },
        { "id": "q3-2", "label": "问题 2 · 类属性与方法", "answerText": "PersonAddress 属性：姓名、住址、城市、省份、邮政编码、联系电话。AddressBook 属性：部门名/编号及上述地址记录信息；方法：添加、修改、删除地址记录，排序、打印，创建、打开、修改地址簿。" },
        { "id": "q3-3", "label": "问题 3 · include / extend", "answerText": "include（包含）：从两个以上用例提取公共行为形成抽象用例，基本用例引用它。extend（扩展）：把异常或可选分支抽象为扩展用例，扩展用例指向基本用例；一个用例可有多个扩展用例。" }
      ],
      "answerText": "U1~U6 用例名（多解）；AddressBook/PersonAddress 属性方法；include 与 extend 语义。",
      "explanation": "用例名从说明中的动词短语直接映射；类属性取说明中的名词，方法取动词；关系语义按公共行为抽取与可选分支扩展区分。",
      "group": 1,
      "blank": 0,
      "verified": "single-source",
      "note": "两来源对 U3~U6 排列不一致，且本地卷面明示“答案不唯一”，保留多解不裁决。"
    },
    {
      "id": "ZR-2022-05-AF-04",
      "paper": "2022-05-af",
      "no": 4,
      "module": "ds-algorithm",
      "topic": "动态规划 · 矩阵连乘",
      "kind": "case",
      "stem": "试题四（共 15 分）\n阅读下列说明和 C 代码，回答问题 1 至问题 3。\n【说明】矩阵连乘满足结合律，不同计算顺序代价不同；具有最优子结构，若在 k 处断开则最优解包含两个子问题的最优解。cost[i][j] 表示 A(i+1)~A(j+1) 的最优计算代价，trace[i][j] 记录划分位置 k。\n【C 代码（节选）】for (i=0;i<n;i++) cost[i][i]=0; for (p=1;p<n;p++) for (i=0;i<n-p;i++) { (1); tempCost=-1; for (k=i;(2);k++) { temp=(3); if (tempCost==-1 || tempCost>temp) { tempCost=temp; tempTrace=k; } } cost[i][j]=tempCost; (4); }\n【问题 1】（8 分）填充（1）~（4）。\n【问题 2】（4 分）算法设计策略及时间复杂度（O 符号）。\n【问题 3】（3 分）n=4、维数序列 15,5,10,20,25，给出最优计算顺序与乘法次数。",
      "blanks": [
        { "id": "q4-1", "label": "问题 1 · (1)~(4)", "answerText": "(1) j = i + p；(2) k < j；(3) cost[i][k] + cost[k+1][j] + seq[i] * seq[k+1] * seq[j+1]；(4) trace[i][j] = tempTrace" },
        { "id": "q4-2", "label": "问题 2 · 策略与复杂度", "answerText": "动态规划；时间复杂度 O(n^3)。" },
        { "id": "q4-3", "label": "问题 3 · 最优顺序与代价", "answerText": "A1 * ((A2 * A3) * A4)（亦写作 A1 * (A2 * A3 * A4)）；5375 次乘法。" }
      ],
      "answerText": "j=i+p、k<j、递推式、trace 赋值；动态规划 O(n^3)；A1*((A2*A3)*A4)，5375。",
      "explanation": "自底向上按链长 p 枚举区间，区间内枚举断点 k 取最小代价；三层循环给出 O(n^3)，trace 记录断点用于还原顺序。",
      "group": 1,
      "blank": 0,
      "verified": "single-source",
      "note": "富国解析第 (3) 空将 seq 误写为 sep，按本地卷面 C 代码变量 seq 记录。"
    },
    {
      "id": "ZR-2022-05-AF-05",
      "paper": "2022-05-af",
      "no": 5,
      "module": "programming-language",
      "topic": "备忘录模式 · C++",
      "kind": "case",
      "stem": "试题五（共 15 分）\n阅读下列说明和 C++ 代码，将应填入（n）处的字句写出。\n【说明】用备忘录（Memento）模式实现操作回退：Memento 保存状态，Originator 创建并存储状态到 Memento，CareTaker 从 Memento 恢复状态。\n【C++ 代码（节选）】Memento saveStateToMemento() { return (1); } void getStateFromMemento(Memento Memento) { state = (2); } class CareTaker { vector<Memento> mementoList; void (3) { mementoList.push_back(state); } (4) { return mementoList[index]; } }; main 中 careTaker->add((5)); careTaker->add((6));\n【问题】填充（1）~（6）。",
      "blanks": [
        { "id": "q5-1", "label": "(1)~(2)", "answerText": "(1) Memento(state)（或 Memento(this->state) / Memento(getState())）；(2) Memento.getState()" },
        { "id": "q5-2", "label": "(3)~(4)", "answerText": "(3) void add(Memento state)；(4) Memento get(int index)" },
        { "id": "q5-3", "label": "(5)~(6)", "answerText": "(5) originator->saveStateToMemento()；(6) originator->saveStateToMemento()" }
      ],
      "answerText": "Memento(state)；Memento.getState()；void add(Memento state)；Memento get(int index)；两次 saveStateToMemento()。",
      "explanation": "Originator 用当前状态构造 Memento，恢复时取回 getState；CareTaker 只负责按索引增删备忘录，不解析状态内容。",
      "group": 1,
      "blank": 0,
      "verified": "single-source",
      "note": "本地卷面按值传递（Memento state），富国解析按指针（Memento *state），两版签名冲突，保留本地卷面口径并标注。"
    },
    {
      "id": "ZR-2022-05-AF-06",
      "paper": "2022-05-af",
      "no": 6,
      "module": "programming-language",
      "topic": "备忘录模式 · Java",
      "kind": "case",
      "stem": "试题六（共 15 分）\n阅读下列说明和 Java 代码，将应填入（n）处的字句写出。\n【说明】同试题五，使用备忘录模式实现操作回退。\n【Java 代码（节选）】public Memento saveStateToMemento() { return (1); } public void getStateFromMemento(Memento Memento) { state = (2); } class CareTaker { private List<Memento> mementoList = new ArrayList<Memento>(); public (3) { mementoList.add(state); } public (4) { return mementoList.get(index); } }; main 中 careTaker.add((5)); careTaker.add((6));\n【问题】填充（1）~（6）。",
      "blanks": [
        { "id": "q6-1", "label": "(1)~(2)", "answerText": "(1) new Memento(state)（或 new Memento(this.state) / new Memento(getState())）；(2) Memento.getState()" },
        { "id": "q6-2", "label": "(3)~(4)", "answerText": "(3) void add(Memento state)；(4) Memento get(int index)" },
        { "id": "q6-3", "label": "(5)~(6)", "answerText": "(5) originator.saveStateToMemento()；(6) originator.saveStateToMemento()" }
      ],
      "answerText": "new Memento(state)；Memento.getState()；void add(Memento state)；Memento get(int index)；两次 saveStateToMemento()。",
      "explanation": "Java 版与 C++ 版结构一致：构造 Memento 保存状态、getState 恢复、CareTaker 用 List 按索引管理；注意 new 与点号调用。",
      "group": 1,
      "blank": 0,
      "verified": "single-source",
      "note": "与试题五为同模式双语言选答题；只读展示，不判定考生选做哪一题。"
    }
  ]);
})(window.RK);
