/* r-explain-2023-05-af.js —— 2023 年上半年午卷四段解析 */
(function (RK) {
  'use strict';
  RK.real.registerExplanations({
    'ZR-2023-05-AF-01': {
      answer: 'E1 平台管理员 / E2 农户 / E3 租户 / E4 第三方软件；D1 人员表 / D2 基地及地块数据表 / D3 农事过程表 / D4 农事活动表；4 条缺流；请求由账号、密码、查询组成。',
      idea: '按说明中的管理角色与外部接口定实体、按“存储”措辞定数据存储。',
      derivation: '管理员、租户、农户构成人员层级，第三方软件通过 APP 接口访问；存储对应人员、基地地块、农事过程与活动；缺流由各加工输入需求反推，接口请求须带账号与查询条件。',
      points: 'DFD 实体/存储识别、补流、数据流组成',
      pitfalls: '第三方软件是外部实体而非内部加工；农事信息请求不含具体农事数据。',
      source: '依据本地卷面与富国参考答案整理'
    },
    'ZR-2023-05-AF-02': {
      answer: '(a) 零件编码、(b) 采购数量；采购主键（车型编号，供应商名称，零件编码）；新增门店（编号，地址，电话）与销售（车型编号，门店编号，销售数量，销售日期）。',
      idea: '三方多对多联系用三个实体码联合主键；新业务独立成实体与联系。',
      derivation: '某车型某零件可由多供应商采购，采购需由车型、零件、供应商共同定位；供应商名称与零件编码作外键；门店销售是新的多对多业务，单独建实体与关系模式。',
      points: 'ER 联系、联合主键、外键、模式扩充',
      pitfalls: '采购日期不能替代零件编码作主键；销售关系需带车型与门店两码。',
      source: '依据本地卷面与富国参考答案整理'
    },
    'ZR-2023-05-AF-03': {
      answer: 'C1 Resoure / C2 ConferencePaper / C3 JounalArticle / C4 Thesis / C5 User / C6 Student / C7 Teacher / C8 Staff；C1~C4 关键属性见题；设计模式为观察者模式。',
      idea: '类名与属性从说明中的实体描述直接映射；一对多自动通知对应观察者。',
      derivation: '镜像数据库、三类论文与用户角色构成类层次；各类属性取说明字段；他引次数变化需通知所有关注用户，符合观察者“状态改变自动通知依赖对象”的语义。',
      points: '类图映射、关键属性、观察者模式',
      pitfalls: '解析原文拼写 Resoure/JounalArticle 照录；C6~C8 顺序可互换。',
      source: '依据本地卷面与富国参考答案整理'
    },
    'ZR-2023-05-AF-05': {
      answer: '(1) void doPrint(Interval val)；(2) pr.doPrint(this)；(3) st = new PrintIntervalsComma()；(4) st = new PrintIntervalsDots()；(5) st = new PrintIntervalsLine()。',
      idea: '策略模式把格式算法封装为独立类，上下文持策略接口并委托打印。',
      derivation: 'PrintStrategy 声明 doPrint；Intervals.printInterval 把自身传给策略；getStrategy 按枚举返回对应具体策略实例。',
      points: '策略模式、Java 接口、工厂式构造',
      pitfalls: '原卷图 5-1 标「更新中」，未入库配图；别把格式逻辑写回上下文类。',
      source: '依据本地卷面与富国参考答案整理'
    },
    'ZR-2023-05-AF-06': {
      answer: '(1) virtual void doPrint(Interval *val) = 0；(2) ptr->doPrint(this)；(3) st = new PrintIntervalsComma()；(4) st = new PrintIntervalsDots()；(5) st = new PrintIntervalsLine()。',
      idea: 'C++ 策略接口用纯虚函数，上下文通过指针调用并传入自身指针。',
      derivation: '抽象策略声明纯虚 doPrint；具体策略实现不同输出格式；工厂按类型 new 出具体策略，上下文以 ptr->doPrint(this) 委托。',
      points: '策略模式、C++ 纯虚函数、指针调用',
      pitfalls: '原卷仅给答案，代码题干未完整提供；照录答案，不补造代码。',
      source: '依据本地卷面与富国参考答案整理'
    }
  });
})(window.RK);
