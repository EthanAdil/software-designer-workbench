/* 2018 上半年午卷四段解析 */
(function (RK) {
  'use strict';
  RK.real.registerExplanations({
    'ZR-2018-05-AF-01': { answer: 'E1 客户/E2 医生/E3 主管；D1 通用信息/D2 预约数据/D3 医生/D4 医生出诊时间/D5 药品；4 条缺流；预约处理四子加工。', idea: '按说明角色定实体、按存储定数据存储、按加工输入反推缺流。', derivation: '主管提交报表请求、医生安排出诊并开处方、客户查询与预约，构成三类外部实体；对应五类存储；P2 删除出诊安排、P4 读药品库存并回写治疗信息为缺流。', points: 'DFD 分层、父子图平衡', pitfalls: '“药品”是存储不是外部实体；缺流顺序不限。', source: '依据官方解析整理' },
    'ZR-2018-05-AF-02': { answer: '补配送员—托运公司—订单三方多对多运送联系；(a) 顾客编号、(b) 商品条码；新增顾客地址弱实体并改运送关系。', idea: '多对多联系独立成模式，弱实体依附强实体。', derivation: '采购商品由配送员装箱交托运公司按订单运送，三方共同参与；订单需记录顾客与商品条码；多地址使顾客地址成为弱实体，运送时选择具体地址。', points: 'ER 联系、弱实体、关系模式修改', pitfalls: '别把顾客地址合并为顾客的单值属性。', source: '依据官方解析整理' },
    'ZR-2018-05-AF-03': { answer: 'A1 Driver/A2 Central system/A3 Traffic advice center/A4 Regional center；U1~U5 为透支交易、失败交易、创建交易、记录交通事件、磁卡充值；C1~C6 为中心系统、龙门架、车道、雷达、数码相机、无线传输器。', idea: '从用例表与说明中映射参与者和用例，类图按整体—部分关系对应设备。', derivation: '透支与失败交易是正常收费的扩展用例；Region center 与 Traffic advice center 共同完成交通事件用例；龙门架聚合车道，车道聚合三种设备。', points: '用例图、扩展关系、类图聚合', pitfalls: 'U1/U2 可互换；C4~C6 顺序按原图。', source: '依据官方解析整理' },
    'ZR-2018-05-AF-04': { answer: '(1) i<=n；(2) i<=j；(3) temp>=p[i]+r[j-i]?temp:p[i]+r[j-i]；(4) r[j]=temp；(5) 动态规划；(6) O(2^n)；(7) O(n^2)。', idea: '直接递归实现最优子结构，自底向上用表格消除重复计算。', derivation: '自顶向下枚举最左切割段 i 并递归剩余长度；自底向上按规模 j 递增计算 r[j]，内层比较当前最优与 p[i]+r[j-i]。', points: '动态规划、递归与迭代实现、复杂度', pitfalls: 'OCR 把 2^n 识别为 2，按算法含义还原。', source: '依据官方解析整理' },
    'ZR-2018-05-AF-05': { answer: '(1) virtual void buildPartA()=0；(2) virtual Product* getResult()=0；(3) product->setPartA；(4) product->setPartB；(5) builder->buildPartA()/buildPartB()。', idea: '生成器模式用抽象接口隔离构建过程与表示。', derivation: 'Builder 声明纯虚构建步骤和取结果；ConcreteBuilder 调用 Product 的 setPartA/B 装配；Director 用 builder 指针组织构建顺序。', points: '生成器模式、纯虚函数、指针调用', pitfalls: 'C++ 版返回 Product*。', source: '依据官方解析整理' },
    'ZR-2018-05-AF-06': { answer: '(1) void buildPartA()；(2) Product getResult()；(3) product.setPartA；(4) product.setPartB；(5) builder.buildPartA()/buildPartB()。', idea: 'Java 版用接口声明构建步骤，具体构建器装配产品。', derivation: '接口 Builder 声明 buildPartA 与 getResult；ConcreteBuilder 调用 Product 的 setPart 方法；Director.construct 通过接口调用步骤。', points: '生成器模式、Java 接口', pitfalls: '官方解析第（4）空印为 setPartA，按代码上下文与 C++ 版记为 setPartB 并标待核。', source: '依据官方解析整理' }
  });
})(window.RK);
