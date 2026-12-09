/* ==========================================================================
 * r-2022-11-af.js —— 2022 年下半年 下午卷（应用技术）真题：只读归档，不判分
 * 来源：docs/真题/2009-2023真题官方卷/2022年下半年下午试卷.pdf
 *       docs/真题/2009-2023真题答案解析/2022年11月软件设计师下午真题及答案解析.pdf
 * 答案 PDF 为扫描件，经 pypdfium2 渲染后逐页目视转写；
 * 解析 PDF 的试题五/试题六语言与卷面标注相反，按来源照录并在 note 标注，不裁决。
 * ========================================================================== */
(function (RK) {
  'use strict';

  RK.real.registerPaper({
    "key": "2022-11-af",
    "year": 2022,
    "half": "下半年",
    "label": "2022 年下半年 · 下午卷",
    "exam": "软件设计师（中级）· 下午卷（应用技术）",
    "paperType": "afternoon",
    "total": 6,
    "included": 6,
    "absent": "无。",
    "source": "docs/真题/2009-2023真题官方卷/2022年下半年下午试卷.pdf",
    "sourceLabel": "本地官方下午卷",
    "answerSource": "本地 2022年11月下午真题及答案解析（扫描件目视转写）",
    "answerSourceUrl": "docs/真题/2009-2023真题答案解析/2022年11月软件设计师下午真题及答案解析.pdf",
    "explanationSource": "依据本地卷面与参考答案整理（四段自编）",
    "verified": "single-source",
    "pending": false,
    "sourceNote": "只读归档：按大题登记，空位与参考答案仅作展示，不接判分器；配图（DFD/ER/用例图/类图）见原卷，尚未入库。"
  });

  RK.real.register([
    {
      "id": "ZR-2022-11-AF-01",
      "paper": "2022-11-af",
      "no": 1,
      "module": "software-engineering",
      "topic": "数据流图",
      "kind": "case",
      "figures": [
        { "src": "assets/img/real/2022-11-af/q1-fig1-1.webp", "alt": "图 1-1 计量检定云端软件上下文数据流图，含 E1~E4", "caption": "图 1-1 上下文数据流图" },
        { "src": "assets/img/real/2022-11-af/q1-fig1-2.webp", "alt": "图 1-2 计量检定云端软件 0 层数据流图，含 P1~P6、D1~D5", "caption": "图 1-2 0 层数据流图" }
      ],
      "stem": "试题一（共 15 分）\n阅读下列说明和数据流图，回答问题 1 至问题 4。\n【说明】开发计量检定云端软件：数据接收（充电监测数据、计量数据、心跳数据并分别存储）、基础数据维护、数据分析（误差分析、查询统计）、充电桩检定（记录检定结果与时间）、异常告警、检定信息获取（供第三方服务查询）。采用结构化方法得到图 1-1 上下文数据流图与图 1-2 的 0 层数据流图（图见原卷）。\n【问题 1】（4 分）用说明中的词语给出图 1-1 中实体 E1~E4 的名称。\n【问题 2】（5 分）用说明中的词语给出图 1-2 中数据存储 D1~D5 的名称。\n【问题 3】（4 分）根据说明和图中术语，补充图 1-2 中缺失的数据流及其起点和终点。\n【问题 4】（2 分）根据说明，给出“充电监测与计量数据”数据流的组成。",
      "blanks": [
        { "id": "q1-1", "label": "问题 1 · E1~E4", "answerText": "E1 计量装置；E2 管理员；E3 计量检测人员；E4 第三方服务" },
        { "id": "q1-2", "label": "问题 2 · D1~D5", "answerText": "D1 充电检测及计量数据文件；D2 基础信息文件；D3 计量装置心跳数据；D4 充电误差信息；D5 检定计量" },
        { "id": "q1-3", "label": "问题 3 · 缺失数据流", "answerText": "E3→P3 查询和统计条件；P4→P5 更新检定信息（检定记录）；D5→P6 检定信息（检定记录）；D4→P3 充电误差信息" },
        { "id": "q1-4", "label": "问题 4 · 数据流组成", "answerText": "充电过程中电压、电流、电能等充电监测数据和计量数据（充电监测数据为充电桩监测的数据，计量数据为计量装置计量的数据，以秒为间隔单位）。" }
      ],
      "answerText": "E1 计量装置 / E2 管理员 / E3 计量检测人员 / E4 第三方服务；D1~D5 数据存储；补 4 条数据流；数据流组成见问题 4。",
      "explanation": "按说明中的名词区分外部实体与系统内部存储，再用父子图平衡补流；数据流组成取说明中对电压的原始描述。",
      "group": 1,
      "blank": 0,
      "verified": "single-source",
      "note": "答案 PDF 为扫描件，渲染后目视转写；D5 名称按解析原文「检定计量」照录。"
    },
    {
      "id": "ZR-2022-11-AF-02",
      "paper": "2022-11-af",
      "no": 2,
      "module": "database",
      "topic": "数据库设计",
      "kind": "case",
      "figures": [
        { "src": "assets/img/real/2022-11-af/q2-fig2-1.webp", "alt": "图 2-1 营销公司业务管理系统实体联系图", "caption": "图 2-1 实体联系图" }
      ],
      "stem": "试题二（共 15 分）\n阅读下列说明，回答问题 1 至问题 3。\n【说明】营销公司业务管理系统数据库设计：分公司（编号、名称、地址、电话，编号唯一；每个分公司多家专卖店）；专卖店（店号、名称、店长、分公司编号、地址、电话；每店一名店长、店长只负责一店；每店多名职员）；职员（职员号、姓名、专卖店号、岗位、电话、薪资）。\n【逻辑结构设计】分公司（分公司编号，分公司名，地址，电话）；专卖店（专卖店号，专卖店名，（a），地址，电话）；职员（职员号，职员名，（b），岗位，电话，薪资）。\n【问题 1】（6 分）图 2-1 缺少三个联系，补充联系及联系类型。\n【问题 2】（6 分）补（a）（b）属性；给出专卖店主键（c）/外键（d）、职员主键（e）/外键（f）。\n【问题 3】（3 分）每位职员至少填一位紧急联系人（姓名、关系、电话），给出新增实体（g）、联系类型（h）及关系模式。",
      "blanks": [
        { "id": "q2-1", "label": "问题 1 · 三个联系", "answerText": "联系 1 分公司和专卖店 1:*（一对多）；联系 2 专卖店和店长 1:1；联系 3 专卖店和职员 1:*（一对多）" },
        { "id": "q2-2", "label": "问题 2 · (a)~(f)", "answerText": "(a) 店长、分公司编号；(b) 专卖店号；(c) 专卖店号；(d) 店长、分公司编号；(e) 职员号；(f) 专卖店号" },
        { "id": "q2-3", "label": "问题 3 · 紧急联系人", "answerText": "(g) 紧急联系人；(h) 1:*（一对多）；紧急联系人（紧急联系人号，职员号，紧急联系人姓名，与本人关系，联系电话）" }
      ],
      "answerText": "三个联系及 1:* / 1:1 / 1:*；(a)~(f) 属性与 PK/FK；新增紧急联系人实体及关系模式。",
      "explanation": "按需求中的“每个/只属于”判定联系基数；外键由一端的码进入多端关系模式；多值紧急联系人需独立成关系。",
      "group": 1,
      "blank": 0,
      "verified": "single-source",
      "note": "答案按扫描件解析逐字转写。"
    },
    {
      "id": "ZR-2022-11-AF-03",
      "paper": "2022-11-af",
      "no": 3,
      "module": "oo-uml",
      "topic": "UML 建模 · 设计模式",
      "kind": "case",
      "figures": [
        { "src": "assets/img/real/2022-11-af/q3-fig3-1.webp", "alt": "图 3-1 温度控制模块界面，标注 FahrenheitEditBox、TemperatureBar 等控件", "caption": "图 3-1 温度控制模块界面" },
        { "src": "assets/img/real/2022-11-af/q3-fig3-2.webp", "alt": "图 3-2 温度控制用例图，含 U1~U4 与 include 关系", "caption": "图 3-2 用例图" },
        { "src": "assets/img/real/2022-11-af/q3-fig3-3.webp", "alt": "图 3-3 温度控制类图，含 C1~C8", "caption": "图 3-3 类图" }
      ],
      "stem": "试题三（共 15 分）\n阅读下列说明和 UML 图，回答问题 1 至问题 3。\n【说明】温度控制模块界面提供华氏度与摄氏度两种单位，输入一种单位自动换算另一种；Raise/Lower 按钮改变温度值；温度计随数值同步变化。采用面向对象方法得到图 3-2 用例图和图 3-3 类图（图见原卷）。\n【问题 1】（6 分）给出 U1~U4 对应用例名。\n【问题 2】（5 分）给出 C1~C8 对应类名（使用图 3-1 中词汇）。\n【问题 3】（4 分）改造为任意计量单位换算的通用 GUI，应增加哪种设计模式？说明原因（不超过 50 字）。",
      "blanks": [
        { "id": "q3-1", "label": "问题 1 · U1~U4", "answerText": "U1 显示温度；U2 显示华氏度；U3 温度计显示；U4 单位换算" },
        { "id": "q3-2", "label": "问题 2 · C1~C8", "answerText": "C1 TemperatureCovertorDialog；C2~C4（顺序可互换）FahrenheitEditBox、CelsiusEditBx、TemperatureBar；C5~C8（顺序可互换）FahrenheitRaise、FahrenheitLower、CelsiusRaise、CelsiusLower" },
        { "id": "q3-3", "label": "问题 3 · 设计模式", "answerText": "策略模式。原因：多种单位之间不同的换算规则可写成不同算法策略，彼此平等、可按需选择与灵活切换；把具体算法从业务处理中独立封装为算法类，形成可相互替换的算法系列，换算时调用相应策略即可。" }
      ],
      "answerText": "U1~U4 用例名；C1~C8 类名；策略模式及原因。",
      "explanation": "用例按界面功能动词抽取，类名直接取界面标注词汇；多种可互换的换算规则对应策略模式。",
      "group": 1,
      "blank": 0,
      "verified": "single-source",
      "note": "类名 CelsiusEditBx 按解析 PDF 原文照录（疑为 CelsiusEditBox 笔误）；C2~C4、C5~C8 顺序可互换。"
    },
    {
      "id": "ZR-2022-11-AF-04",
      "paper": "2022-11-af",
      "no": 4,
      "module": "ds-algorithm",
      "topic": "堆排序",
      "kind": "case",
      "stem": "试题四（共 15 分）\n阅读下列说明和 C 代码，回答问题 1 至问题 3。\n【说明】非递减堆排序：先构造大顶堆 R[1..n]，再将堆顶与堆末元素交换、规模减 1 并重新调整为大顶堆，重复至只剩一个元素。\n【C 代码节选】void Heapify(int R[MAXITEM], int v, int n){ i=v; j=2*i; R[0]=R[i]; while(j<=n){ if(j<n && R[j]<R[j+1]) j++; if(（1）){ R[i]=R[j]; i=j; j=2*i; } else j=n+1; } R[i]=R[0]; } void HeapSort(int R[MAXITEM], int n){ for(i=n/2;i>=1;i--) （2）; for(i=n;（3）;i--){ R[0]=R[i]; R[i]=R[1]; （4）; Heapify(R,1,i-1); } }\n【问题 1】（8 分）填充（1）~（4）。\n【问题 2】（2 分）时间复杂度（O 符号）。\n【问题 3】（5 分）R=(7,10,13,15,4,20,19,8)，n=8，初始大顶堆（6）与第一次调整后的数组（7）。",
      "blanks": [
        { "id": "q4-1", "label": "问题 1 · (1)~(4)", "answerText": "(1) R[j] > R[i]；(2) Heapify(R,i,n)；(3) i >= 1；(4) R[1] = R[0]" },
        { "id": "q4-2", "label": "问题 2 · 时间复杂度", "answerText": "(5) O(nlogN)" },
        { "id": "q4-3", "label": "问题 3 · 堆序列", "answerText": "(6) 20,15,19,10,4,13,7,8；(7) 19,15,13,10,4,8,7" }
      ],
      "answerText": "R[j]>R[i]、Heapify(R,i,n)、i>=1、R[1]=R[0]；O(nlogN)；初始堆与调整后序列见问题 3。",
      "explanation": "下滤时比较孩子与父结点并取较大者；建堆从 n/2 逆序调用 Heapify；排序阶段把堆顶与末尾互换后重新下滤。",
      "group": 1,
      "blank": 0,
      "verified": "single-source",
      "note": "答案按扫描件解析逐字转写。"
    },
    {
      "id": "ZR-2022-11-AF-05",
      "paper": "2022-11-af",
      "no": 5,
      "module": "programming-language",
      "topic": "外观模式 · C++",
      "kind": "case",
      "figures": [
        { "src": "assets/img/real/2022-11-af/q5-fig5-1.webp", "alt": "图 5-1 外观模式类图，Patient、Disposer、Facade 及子类", "caption": "图 5-1 类图" }
      ],
      "stem": "试题五（共 15 分）\n阅读下列说明和 C++ 代码，将应填入（n）处的字句写出。\n【说明】Facade（外观）模式为多个复杂子系统提供一致接口。以医院为例，患者需完成挂号、门诊、取药，设置接待员代患者完成这些步骤，患者只与接待员交互。类图见图 5-1（见原卷）。\n【C++ 代码节选】class Patient{ public: （1）; }; class Disposer{ public: （2）; }; class Facade{ private: Patient *patient; public: Facade(Patient *patient); void dispose(){ registry->dispose(patient); doctor->dispose(patient); pharmacy->dispose(patient); } }; main 中 Patient *patient = （3）; （4） f = （5）; （6）;\n【问题】填充（1）~（6）。",
      "blanks": [
        { "id": "q5-1", "label": "(1)~(2)", "answerText": "(1) virtual string getName() = 0；(2) virtual void dispose(Patient * patient) = 0" },
        { "id": "q5-2", "label": "(3)~(4)", "answerText": "(3) new ConcretePatient(\"name\")；(4) Facade *" },
        { "id": "q5-3", "label": "(5)~(6)", "answerText": "(5) new Facade(patient)；(6) f -> dispose()" }
      ],
      "answerText": "两个纯虚函数声明；new ConcretePatient(\"name\")；Facade *；new Facade(patient)；f->dispose()。",
      "explanation": "外观模式中 Patient/Disposer 为抽象接口，需声明纯虚函数；Facade 聚合 Patient 指针并统一调用各子系统的 dispose。",
      "group": 1,
      "blank": 0,
      "verified": "single-source",
      "note": "卷面标注试题五为 C++、试题六为 Java；解析 PDF 的试题五却给 C++ 答案、试题六给 Java 答案，按来源照录并标注冲突，未裁决。"
    },
    {
      "id": "ZR-2022-11-AF-06",
      "paper": "2022-11-af",
      "no": 6,
      "module": "programming-language",
      "topic": "外观模式 · Java",
      "kind": "case",
      "figures": [
        { "src": "assets/img/real/2022-11-af/q6-fig6-1.webp", "alt": "图 6-1 外观模式类图，Patient、Disposer、Facade 及子类", "caption": "图 6-1 类图" }
      ],
      "stem": "试题六（共 15 分）\n阅读下列说明和 Java 代码，将应填入（n）处的字句写出。\n【说明】同试题五，使用外观模式简化患者就医流程。类图见图 6-1（见原卷）。\n【Java 代码节选】interface Patient{ （1）; } interface Disposer{ （2）; } class Facade{ private Patient patient; void dispose(){ registry.dispose(patient); doctor.dispose(patient); pharmacy.dispose(patient); } } main 中 Patient patient = （3）; （4） f = （5）; （6）;\n【问题】填充（1）~（6）。",
      "blanks": [
        { "id": "q6-1", "label": "(1)~(2)", "answerText": "(1) String getName()；(2) void dispose(Patient patient)" },
        { "id": "q6-2", "label": "(3)~(4)", "answerText": "(3) new ConcretePatient(\"\")；(4) Facade" },
        { "id": "q6-3", "label": "(5)~(6)", "answerText": "(5) new Facade(patient)；(6) f.dispose()" }
      ],
      "answerText": "String getName()、void dispose(Patient patient)；new ConcretePatient(\"\")；Facade；new Facade(patient)；f.dispose()。",
      "explanation": "Java 版接口方法只声明签名；Facade 持有 Patient 对象并统一调度；main 中构造具体患者与外观对象后调用 dispose。",
      "group": 1,
      "blank": 0,
      "verified": "single-source",
      "note": "卷面标注试题六为 Java；解析 PDF 试题六给 Java 答案，与卷面一致；与试题五语言顺序冲突见上一题 note。"
    }
  ]);
})(window.RK);
