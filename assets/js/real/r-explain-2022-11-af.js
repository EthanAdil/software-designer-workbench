/* r-explain-2022-11-af.js —— 2022 年下半年午卷四段解析（思路 / 推导 / 知识点 / 易错点） */
(function (RK) {
  'use strict';
  RK.real.registerExplanations({
    'ZR-2022-11-AF-01': {
      answer: 'E1 计量装置 / E2 管理员 / E3 计量检测人员 / E4 第三方服务；D1~D5 数据存储；4 条缺失流；数据流组成见问题 4。',
      idea: '先按说明中“谁与系统交互”定外部实体、“系统存储什么”定数据存储，再用父子图平衡补缺失流。',
      derivation: '上报数据的是计量装置、维护基础数据的是管理员、查询统计与检定的是计量检测人员、查检定信息的是第三方服务；对应说明中的“分别进行存储”得到五类存储；P3 缺查询条件输入与误差信息输入，P4/P5 缺检定信息更新，P6 缺检定信息来源。',
      points: 'DFD 外部实体与数据存储识别、父子图平衡、数据流组成',
      pitfalls: 'D5 按解析原文为“检定计量”，不要改成“检定记录”；充电监测数据与计量数据来源不同，不能合并成一个实体。',
      source: '依据本地卷面与扫描件参考答案整理'
    },
    'ZR-2022-11-AF-02': {
      answer: '三个联系为分公司—专卖店 1:*、专卖店—店长 1:1、专卖店—职员 1:*；(a)~(f) 见题面；(g) 紧急联系人、(h) 1:* 及对应关系模式。',
      idea: '从“每个/只属于/只负责”判定联系基数，一端的码进入多端作外键，多值属性独立成关系。',
      derivation: '一个分公司多家专卖店、一店多名职员 → 1:*；一店一名店长且店长只负责一店 → 1:1；专卖店关系需带入店长与分公司编号，职员关系带入专卖店号；紧急联系人可多名，故以紧急联系人号+职员号作主键独立成表。',
      points: 'ER 联系基数、外键迁移、多值联系转关系模式',
      pitfalls: '店长与专卖店是 1:1 不是 1:*；紧急联系人不能作为职员关系的单值属性。',
      source: '依据本地卷面与扫描件参考答案整理'
    },
    'ZR-2022-11-AF-03': {
      answer: 'U1 显示温度、U2 显示华氏度、U3 温度计显示、U4 单位换算；C1 TemperatureCovertorDialog 等类名；设计模式为策略模式。',
      idea: '用例取界面动作的动词短语，类名取界面标注词汇；可互换的换算规则映射到策略模式。',
      derivation: '界面功能为显示温度/华氏度、温度计显示与单位换算，故四个用例；类图中对话框、三个输入显示框、温度计与四个按钮与说明一一对应；多种单位换算规则彼此平等且需灵活切换，正是策略模式封装可互换算法的场景。',
      points: '用例识别、类图元素映射、策略模式适用性',
      pitfalls: '解析原文类名 CelsiusEditBx 照录；C2~C4、C5~C8 顺序可互换；别误答观察者模式（同步变化只是界面联动）。',
      source: '依据本地卷面与扫描件参考答案整理'
    },
    'ZR-2022-11-AF-04': {
      answer: '(1) R[j]>R[i]；(2) Heapify(R,i,n)；(3) i>=1；(4) R[1]=R[0]；(5) O(nlogN)；初始堆 20,15,19,10,4,13,7,8；调整后 19,15,13,10,4,8,7。',
      idea: '堆排序分建堆与反复交换下滤两阶段，下滤时选择较大的孩子。',
      derivation: 'Heapify 中 j 指向左孩子，右孩子更大则 j++，若 R[j]>R[i] 则把孩子上移；建堆从 n/2 逆序调用 Heapify；排序阶段 i 从 n 递减到 1，交换堆顶与 R[i] 后把原堆顶 R[0] 放回 R[1] 再下滤；建堆 O(n)、n 次调整各 O(log n)，合计 O(nlogN)。',
      points: '大顶堆、下滤 Heapify、堆排序复杂度、手工建堆',
      pitfalls: '数组下标从 1 开始、R[0] 是暂存哨兵；第 (4) 空是 R[1]=R[0] 而非 R[i]=R[0]。',
      source: '依据本地卷面与扫描件参考答案整理'
    },
    'ZR-2022-11-AF-05': {
      answer: '(1) virtual string getName() = 0；(2) virtual void dispose(Patient * patient) = 0；(3) new ConcretePatient("name")；(4) Facade *；(5) new Facade(patient)；(6) f -> dispose()。',
      idea: '外观模式用统一接口屏蔽子系统，抽象角色声明纯虚函数，客户端只与 Facade 交互。',
      derivation: 'Patient 与 Disposer 在类图中为抽象接口，C++ 中用纯虚函数声明 getName/dispose；ConcretePatient 为具体实现；Facade 持有 Patient 指针，main 中创建具体患者与外观对象后调用 dispose 完成挂号、门诊、取药。',
      points: '外观模式、C++ 纯虚函数、抽象与具体类',
      pitfalls: '卷面把试题五标为 C++、试题六标为 Java，解析 PDF 正好相反；本条按解析照录，不裁决语言顺序。',
      source: '依据本地卷面与扫描件参考答案整理'
    },
    'ZR-2022-11-AF-06': {
      answer: '(1) String getName()；(2) void dispose(Patient patient)；(3) new ConcretePatient("")；(4) Facade；(5) new Facade(patient)；(6) f.dispose()。',
      idea: 'Java 版接口只声明方法签名，外观对象封装子系统调用序列。',
      derivation: 'interface Patient/Disposer 中的方法无实现体，直接写签名；main 中 new ConcretePatient 得具体患者，new Facade(patient) 得外观，调用 f.dispose() 即完成全部就医步骤。',
      points: '外观模式、Java 接口、对象构造与方法调用',
      pitfalls: 'Java 用点号调用、无需指针；与试题五语言顺序冲突见上一题 note。',
      source: '依据本地卷面与扫描件参考答案整理'
    }
  });
})(window.RK);
