/* 2019 下半年午卷四段解析 */
(function (RK) {
  'use strict';
  RK.real.registerExplanations({
    'ZR-2019-11-AF-03': { answer: 'A1 Receptionist/A2 DentalStaff/A3 OfficeStaff；U1~U3 记录就诊、维护病人信息、打印发票；C1~C5 PatientInvoice、InsuranceInvoice、Invoice、Procedure、OfficeVisit；属性见题。', idea: '从牙科诊所说明中的角色、动作、实体直接映射 UML 元素与属性。', derivation: '接待员、医护、办公人员为外部角色；就诊记录、病人信息、发票为用例；两类发票泛化自 Invoice，治疗项目与就诊为关联类。', points: '用例/类图映射、属性抽取', pitfalls: '属性按说明原文照录，不要自行归并。', source: '依据官方解析整理' },
    'ZR-2019-11-AF-04': { answer: '(1) c[i][j]；(2) w[i]<=j；(3) Calculate_Max_Value(v,w,i-1,j-w[i])+v[i]；(4) c[i][j]=temp；动态规划自顶向下；(7) 40。', idea: '记忆化递归，先查表再比较装与不装当前物品。', derivation: 'c 初始化为 -1 表示未计算；若容量够则取装与不装的最大值并写回表中。', points: '0-1 背包、记忆化搜索', pitfalls: '求解方式是自顶向下，不是自底向上。', source: '依据官方解析整理' },
    'ZR-2019-11-AF-05': { answer: '(1) virtual void update()=0；(2) Observer*；(3) (*iter)->update()；(4) Subject*；(5) Attach(this)。', idea: 'C++ 观察者模式用纯虚更新接口，具体观察者向目标注册。', derivation: 'Subject 保存 Observer 指针列表，通知时迭代调用 update；具体观察者构造时 Attach(this)。', points: '观察者模式、C++ 纯虚函数', pitfalls: '第（4）空为 Subject* 而非 Observer*。', source: '依据官方解析整理' },
    'ZR-2019-11-AF-06': { answer: '(1) void update()；(2) Observer；(3) obs.update()；(4) Subject；(5) Attach(this)。', idea: 'Java 版接口声明 update，具体观察者持有目标引用并注册。', derivation: 'Observer 接口声明更新方法；DocExplorer 实现并在构造中调用 officeDoc.Attach(this)，通知时逐个调用 update。', points: '观察者模式、Java 接口', pitfalls: '本题为试题六（Java）；试题一/二已于 2026-12-10 联网补齐。', source: '依据官方解析整理' },
    'ZR-2019-11-AF-01': { answer: 'E1 帮买顾问/E2 车辆交易系统/E3 物流商；D1~D5 交易线索/订单/路线/合约/物流商信息表；三条缺流。', idea: '按说明角色定实体、按“存储”定数据存储、按加工输入输出反推缺流。', derivation: '帮买顾问发起订单并管理路线合约，交易系统提供线索，物流商承运；缺流由 P5 与各存储的连接推出。', points: 'DFD、补流', pitfalls: 'Q4 公开答案略，本记录不补造。', source: '依据第一范文网与 CSDN（2026-12-10 检索）整理' },
    'ZR-2019-11-AF-02': { answer: '(a) 部门负责人/(b) 培训师/(c) 新入职员工；补部门—员工 1:*；(d)~(f)；PK/FK；存在岗位→基本工资传递依赖。', idea: '按需求补属性与联系，多对多转联合主键，函数依赖判传递。', derivation: '员工隶属部门，培训师与课程多对多；不同岗位对应不同基本工资，形成 员工号→岗位→基本工资。', points: 'ER 联系、联合主键、传递依赖', pitfalls: '讲授关系主键为课程号+培训师。', source: '依据答案圈与第一范文网（2026-12-10 检索）整理' },
  });
})(window.RK);
