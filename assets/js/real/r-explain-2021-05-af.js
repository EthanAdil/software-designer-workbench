/* r-explain-2021-05-af.js —— 2021 年上半年午卷四段解析 */
(function (RK) {
  'use strict';
  RK.real.registerExplanations({
    'ZR-2021-05-AF-01': {
      answer: 'E1~E5 车辆/车主/支付系统/管理人员/道闸控制系统；D1~D3 停车记录表/会员信息表/基础信息表；4 条缺流；道闸控制两层 IF。',
      idea: '按交互角色定实体、按“系统存储”定数据存储，缺流由加工输入反推。',
      derivation: '车辆入场出场、车主注册充值、支付系统结算、管理人员维护与告警、道闸控制系统执行放行；对应三类存储；P1 需向 P5 发控制请求、P3 需计费规则、余额更新写 D2、P5 改空余车位写 D3。',
      points: 'DFD 实体与存储、补流、结构化语言',
      pitfalls: '“道闸控制系统”是外部实体不是加工；异常分支必须写告警，不能只写正常放行。',
      source: '依据本地卷面与卷内批注整理'
    },
    'ZR-2021-05-AF-02': {
      answer: '(a) 团购点编号、(b) 客户电话；供货 PK（供货商编号，团购点编号），订单 PK 订单编号、FK 团购点编号与客户电话；新增快递（快递编号，客户电话，日期）。',
      idea: '多对多联系用两端码联合主键；多值业务独立成关系模式。',
      derivation: '供应商与团购点多对多，供货关系须以两编号联合定位；订单由团购点与客户共同确定，故两编号作外键；代收快递是每个客户可多件的业务，增加快递实体与收取联系。',
      points: 'ER 联系、联合主键、外键、实体扩充',
      pitfalls: 'ER 基数来自图片手写标注，已标「待核」；别把快递作为客户的多值属性。',
      source: '依据本地卷面与卷内批注整理'
    },
    'ZR-2021-05-AF-03': {
      answer: 'A1 患者/A2 快递人员/A3 药师；U1 确认处方/U2 支付方式/U3 微信/U4 支付宝；C1 支付方式/C2 微信/C3 支付宝/C4 处方/C5 药品；include/extend/generalize 语义。',
      idea: '用例与类从说明中的角色、动作和名词直接映射，关系语义按复用/可选/继承区分。',
      derivation: '患者、快递人员、药师是系统外角色；确认处方与支付方式来自功能描述，微信与支付宝是支付方式的具体化；处方与药品是核心业务名词；include 表必然复用、extend 表条件分支、generalize 表父子替换。',
      points: '参与者与用例识别、类图映射、UML 三种关系',
      pitfalls: 'U3/U4 与 C2/C3 可互换；别把支付方式泛化误写成 extend。',
      source: '依据本地卷面与卷内批注整理'
    },
    'ZR-2021-05-AF-04': {
      answer: '(1) i<=N；(2) j=i+r-1；(3) temp<m[i][j]；(4) S[i][j]+1, j；动态规划，O(n^3)/O(n^2)。',
      idea: '按子问题规模自底向上枚举区间与断点，取最小权值并记录断点。',
      derivation: 'r 从 2 到 N，右端 j=i+r-1；初始化 k=i 的候选，再枚举其他 k，若 temp 更小则更新 m 与 S；输出时按 S 递归分割。二维 m/S 占 O(n^2)，规模×区间×断点三重循环得 O(n^3)。',
      points: '动态规划、区间 DP、复杂度分析',
      pitfalls: '解析代码印刷有笔误（k<=N-r+1、for(k=j+1;k<j)），按批注答案记录。',
      source: '依据本地卷面与卷内批注整理'
    },
    'ZR-2021-05-AF-06': {
      answer: '(1) protected；(2) abstract boolean addMenuElement(MenuComponent element)；(3) abstract List<MenuComponent> getElement()；(4) List<MenuComponent> elementsList；(5) mainMenu.addMenuElement(subMenu)。',
      idea: '组合模式用抽象构件统一叶子与容器，容器持有子组件集合。',
      derivation: 'name 需被子类访问故 protected；抽象构件声明增删和获取子元素；Menu 用 List 保存子菜单或菜单项；main 中先构造主菜单与子菜单，再把子菜单加入主菜单。',
      points: '组合模式、抽象类、Java 泛型集合',
      pitfalls: '原卷无试题五，不要补造；MenuItem 的增删返回 false 是叶子节点的合法实现。',
      source: '依据本地卷面与卷内批注整理'
    }
  });
})(window.RK);
