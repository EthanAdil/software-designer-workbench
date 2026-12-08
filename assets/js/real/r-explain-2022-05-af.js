/* r-explain-2022-05-af.js —— 2022 上下午卷四段解析（思路 / 推导 / 知识点 / 易错点） */
(function (RK) {
  'use strict';
  RK.real.registerExplanations({
    'ZR-2022-05-AF-01': {
      answer: '实体 E1 商户 / E2 外卖平台 / E3 用户 / E4 支付系统；存储 D1 用户商户信息 / D2 订餐订单信息 / D3 餐品信息 / D4 评价信息；补 4 条数据流；订单处理用 IF-THEN-ELSE 描述。',
      idea: '先按说明中的名词区分系统边界内外的对象，再用父子图输入输出流集合一致检查缺流。',
      derivation: '“外卖平台”“支付系统”“商户”“用户”在边界外且交换数据 → 外部实体；“系统存储商户/用户信息、订餐订单、餐品、评价”→ 数据存储；订餐流程中餐单、订餐请求、订单状态、配送码均有明确起终点 → 补为数据流；接单与支付的两层分支映射为嵌套 IF。',
      points: 'DFD 四要素、父子图平衡、加工逻辑结构化语言',
      pitfalls: '把“订单信息表”误当外部实体；配送码起点在 P4/P5 两来源不一致，需按图核对；别把控制流画成数据流。',
      source: '依据本地卷面与参考答案整理'
    },
    'ZR-2022-05-AF-02': {
      answer: '补供货与接种联系；(a) 医院名称、(b) 接种日期并标 PK/FK；新增被检测者（身份证号，姓名，地址，电话）与检测（被检测者身份证号，医院名称，检测日期，检测结果）。',
      idea: '从需求描述抽实体与联系，再把多对多联系转成独立关系模式，并把两端主键带作外键。',
      derivation: '供应商与医院多对多 → 供货关系；医院与被接种者多对多且含日期 → 接种关系；“每天最多一次”使（身份证号，日期）可作主键；核酸检测同构，增加被检测者与检测联系。',
      points: 'ER 图补全、联系转关系模式、主键与外键',
      pitfalls: '（b）在卷面写“接种时间”、解析写“接种日期”，语义一致但字样不同；关系模式别漏标 PK/FK。',
      source: '依据本地卷面与参考答案整理'
    },
    'ZR-2022-05-AF-03': {
      answer: 'U1 排序（姓氏字典序）、U2 排序（邮编）、U3~U6 为创建/修改/GUI/保存（多解）；类属性取说明名词，方法取说明动词；include 抽公共行为，extend 表可选分支。',
      idea: '用例来自说明中的动词短语，类属性来自名词短语，UML 关系语义按“公共抽取”与“可选扩展”区分。',
      derivation: '说明列出排序两种方式、创建/打开/修改/保存/GUI 等动作，故 U1~U6 可在这些动作间排列；PersonAddress 的属性直接对应地址记录字段，AddressBook 另加部门信息并承担管理操作；include 与 extend 分别对应共用行为抽取和异常/可选分支。',
      points: '用例图识别、类属性与方法抽取、include/extend 语义',
      pitfalls: '本题官方卷面明示答案不唯一，两来源 U3~U6 排列不同，不要强行统一；别把排序动作漏成非用例。',
      source: '依据本地卷面与参考答案整理'
    },
    'ZR-2022-05-AF-04': {
      answer: '(1) j=i+p；(2) k<j；(3) cost[i][k]+cost[k+1][j]+seq[i]*seq[k+1]*seq[j+1]；(4) trace[i][j]=tempTrace；动态规划，O(n^3)；A1*((A2*A3)*A4)，5375。',
      idea: '矩阵连乘按链长自底向上枚举区间，区间内枚举断点取最小代价，trace 记录断点以便还原顺序。',
      derivation: '外层 p 为链长，故右端 j=i+p；断点 k 从左端 i 到 j-1，故 k<j；代价为左子链代价 + 右子链代价 + 两子结果相乘次数 seq[i]*seq[k+1]*seq[j+1]；最优断点写入 trace。三重循环（p、i、k）得 O(n^3)；代入维数序列算出最小 5375。',
      points: '动态规划、最优子结构、矩阵连乘递推式、时间复杂度',
      pitfalls: '递推式别写成 sep（富国解析笔误），原代码变量为 seq；复杂度不是 O(n^2)；最优顺序可不唯一。',
      source: '依据本地卷面与参考答案整理'
    },
    'ZR-2022-05-AF-05': {
      answer: '(1) Memento(state)；(2) Memento.getState()；(3) void add(Memento state)；(4) Memento get(int index)；(5)(6) originator->saveStateToMemento()。',
      idea: '备忘录模式中 Originator 负责生成与恢复状态，CareTaker 只按索引保存/取回备忘录。',
      derivation: 'saveStateToMemento 用当前 state 构造 Memento；恢复时 getState 取回；CareTaker 的 vector<Memento> 决定 add 的形参是 Memento、get 的返回是 Memento；main 中两次保存即两次调用 saveStateToMemento。',
      points: '备忘录模式、Originator/CareTaker 职责、C++ 类声明补全',
      pitfalls: '本地卷面按值传递（Memento state），富国解析按指针（Memento *state），签名冲突需按原卷；别把状态字段暴露给 CareTaker。',
      source: '依据本地卷面与参考答案整理'
    },
    'ZR-2022-05-AF-06': {
      answer: '(1) new Memento(state)；(2) Memento.getState()；(3) void add(Memento state)；(4) Memento get(int index)；(5)(6) originator.saveStateToMemento()。',
      idea: 'Java 版与 C++ 版同构，注意 new 构造与对象点号调用。',
      derivation: 'Originator 返回 new Memento(state)；恢复用 Memento.getState()；CareTaker 的 List<Memento> 决定 add/get 签名；main 中每次状态变更后保存一次。',
      points: '备忘录模式、Java List 容器、对象构造与方法签名',
      pitfalls: '与试题五为二选一题，别把 C++ 的 -> 或指针写法带进 Java；调用主体是 originator 而非 careTaker。',
      source: '依据本地卷面与参考答案整理'
    }
  });
})(window.RK);
