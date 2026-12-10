/* 2019 上半年午卷四段解析 */
(function (RK) {
  'use strict';
  RK.real.registerExplanations({
    'ZR-2019-05-AF-01': { answer: 'E1~E5 学生卡/管理人员/班主任/家长/医护系统；D1~D4 学生状态/学生/校园场所/课表；缺流任3条；学生状态与学生信息组成。', idea: '按说明角色定实体、按存储定数据存储，多值家长用重复度表示。', derivation: '学生卡上报健康数据，班主任与家长参与，医护系统为外部系统；缺流由 P3/P4/P5/P6 输入输出反推；1{家长ID}* 表示至少一个家长。', points: 'DFD、重复度表示', pitfalls: '家长信息也可来自 D5；答案任写 3 条即可。', source: '依据官方解析整理' },
    'ZR-2019-05-AF-02': { answer: '(a) 公司代码、(b) 投资方编号；投资联系增加投资额与投资时间，关系模式见题。', idea: '联系属性进入关系模式，已有多方联系无需新增实体。', derivation: '投资方通过项目与创业公司关联，投资额与投资时间是投资联系本身的属性，直接补入项目关系模式。', points: 'ER 联系属性、模式扩充', pitfalls: '别把投资额当独立实体。', source: '依据官方解析整理' },
    'ZR-2019-05-AF-03': { answer: 'A1 Buyer/A2 Warehouseman/A3 Dispatcher；U1 注册/U2 打印订单/U3 在线购买；购书事件流；C1 Customer/C2 Order/C3 Books。', idea: '参与者取业务角色，用例取动作；事件流按正常与异常分支展开。', derivation: '采购、仓储、派送为三类外部角色；库存不足、注册码错误、打印订单为备选流；核心实体为顾客、订单、书籍。', points: '用例与事件流、类图映射', pitfalls: '备选流要覆盖库存与验证码两类错误。', source: '依据官方解析整理' },
    'ZR-2019-05-AF-04': { answer: '(1) queen[i]==queen[j]；(2) 1；(3) Place(i)；(4) Nqueen(j+1)；回溯法；n=4 有 2 组解。', idea: '逐行放置皇后，冲突则回溯到上一行。', derivation: 'Place 检查同列与同斜线；Nqueen 递归放下一行，到达末行即得到一组解。', points: '回溯法、N 皇后', pitfalls: 'OCR 变量名有噪声，按算法含义还原。', source: '依据官方解析整理' },
    'ZR-2019-05-AF-05': { answer: '(1) void stop()；(2) BrakeBehavior；(3) wheel.stop()；(4) wheel=behavior；(5) brake()。', idea: '策略模式把刹车行为封装为可替换接口，Car 持有接口并委托调用。', derivation: 'BrakeBehavior 接口声明 stop；具体策略实现不同刹车痕迹；构造器注入策略，brake() 中委托 wheel.stop()。', points: '策略模式、Java 接口', pitfalls: 'Java 版接口方法无 abstract 关键字也可。', source: '依据名校题库与希赛（2026-12-10 检索）整理' },
    'ZR-2019-05-AF-06': { answer: '(1) virtual void stop()=0；(2) BrakeBehavior*；(3) wheel->stop()；(4) wheel=behavior；(5) brake()。', idea: 'C++ 策略接口用纯虚函数，Car 持有策略指针并通过指针委托。', derivation: 'BrakeBehavior 声明纯虚 stop；具体策略实现；构造器注入指针，brake 中 wheel->stop()。', points: '策略模式、纯虚函数、指针调用', pitfalls: '第（2）空为指针类型，不是对象类型。', source: '依据名校题库（2026-12-10 检索）整理' },
  });
})(window.RK);
