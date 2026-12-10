/* 2018 下半年午卷四段解析 */
(function (RK) {
  'use strict';
  RK.real.registerExplanations({
    'ZR-2018-11-AF-01': { answer: 'E1 客户/E2 经纪人/E3 财务人员/E4 外部网站；D1 客户/D2 潜在房源/D3 房源/D4 订单；4 条缺流；客户与房源信息组成。', idea: '按说明角色定实体、按存储定数据存储、按加工输入输出反推缺流。', derivation: '外部网站提供潜在房源、经纪人登记与交易、财务人员收费、客户查询；存储对应客户、潜在房源、房源、订单；交易反馈与房源状态更新是图中缺流。', points: 'DFD 分层与数据流组成', pitfalls: '数据流组成用“+”连接属性，别遗漏委托方式。', source: '依据官方解析整理' },
    'ZR-2018-11-AF-02': { answer: '分公司—部门 1:*、分公司—经理 1:1、部门—主管 1:1、部门—员工 1:*；(a)~(c) 与 PK/FK；历任主管需独立模式。', idea: '按“每个/多个”定联系基数，一端码作外键，多对多转独立关系。', derivation: '分公司与部门、部门与员工均一对多；经理与主管均唯一，故 1:1；历任主管与部门是多对多，需建（部门号，历任主管，任职时间）。', points: 'ER 联系、外键、多对多分解', pitfalls: '经理与主管不是同一实体；别把历任主管塞进部门单值属性。', source: '依据官方解析整理' },
    'ZR-2018-11-AF-03': { answer: 'C1 SNSGroup/C2 SNSUser/C3 SNSAdmin；观察者模式；增加 SNSSubject 与 SNSObserver 继承及 SNSGroup 自关联。', idea: '一对多自动通知对应观察者模式，群组嵌套需要自关联与统一抽象。', derivation: '主页内容变化通知全部关注者，符合观察者语义；群组可作为另一群组组员，说明群组既是观察者又是目标，需继承统一基类并加自关联。', points: '观察者模式、UML 类图、自关联', pitfalls: 'C2/C3 可互换；别误答组合模式。', source: '依据官方解析整理' },
    'ZR-2018-11-AF-04': { answer: '(1) max=c[i][j]；(2) t=i；(3) isMatch(B[i])；(4) c[i][n]；动态规划 O(n^3)；表项结果见题。', idea: '三重循环自底向上填表，枚举区间左右端与断点。', derivation: '外层控制规模，内层枚举匹配位置，用 max 与 isMatch 更新表项；三重循环得 O(n^3)。', points: '动态规划、填表顺序、复杂度', pitfalls: 'OCR 把 n^3 识别为 n3，按算法含义还原。', source: '依据官方解析整理' },
    'ZR-2018-11-AF-06': { answer: '(1) abstract double travel(int miles, CFrequentFlyer context)；(2)~(5) 四处 context.setState(new CState())。', idea: '状态模式把状态封装为类，上下文按里程切换状态。', derivation: 'CState 声明抽象 travel；CBasic/CSilver/CGold 实现并按里程调用 context.setState 迁移；OCR 拼写噪声按类图与上下文还原。', points: '状态模式、抽象类、状态迁移', pitfalls: '本题（Java 版）与试题五（C++ 版）答案同源、签名不同，勿混用。', source: '依据官方解析整理' },
    'ZR-2018-11-AF-05': { answer: '(1) virtual double travel(int miles, CFrequentFlyer *context)=0；(2)~(5) 四处 context.setState(new CState())。', idea: '状态模式把状态封装为类，上下文按里程切换状态。', derivation: 'CState 声明抽象 travel；CSilver/CGold/CBasic 实现并按里程触发 setState 迁移。', points: '状态模式、C++ 纯虚函数', pitfalls: '第（3）空原解析代码条件有异议，按同源答案照录。', source: '依据名校题库与 CSDN 答案整理（2026-12-10 检索）' },
  });
})(window.RK);
