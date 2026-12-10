/* 2019 年下半年下午卷（只读归档）；来源：官方合订本 + 官方解析扫描件 OCR */
(function (RK) {
  'use strict';
  RK.real.registerPaper({
    "key": "2019-11-af", "year": 2019, "half": "下半年", "label": "2019 年下半年 · 下午卷",
    "exam": "软件设计师（中级）· 下午卷（应用技术）", "paperType": "afternoon",
    "total": 6, "included": 6, "absent": "无。",
    "source": "docs/真题/2009-2023真题官方卷/02-官方真题-2009上-2021下软件设计师下午试卷.pdf",
    "sourceLabel": "本地官方下午卷合订本",
    "answerSource": "官方真题解析 2017—2019（扫描件 OCR）",
    "answerSourceUrl": "docs/真题/2009-2023真题答案解析/官方真题解析-软件设计师2017至2019年试题分析与解答.pdf",
    "explanationSource": "依据卷面与官方解析整理（四段自编）",
    "verified": "single-source", "pending": false,
    "sourceNote": "只读归档；配图见原卷。OCR 误识处按上下文还原。"
  });
  RK.real.register([
    {
      "id": "ZR-2019-11-AF-01", "paper": "2019-11-af", "no": 1,
      "module": "software-engineering", "topic": "数据流图 · 二手车物流", "kind": "case",
      "stem": "试题一（共 15 分）\n二手车物流系统：订单管理、路线管理、合约管理、寻找物流商等。数据流图如下。问题1 给 E1~E3；问题2 给 D1~D5；问题3 补 3 条缺失数据流；问题4 略。",
      "figures": [{"src": "assets/img/real/2019-11-af/q1-dfd.webp", "alt": "二手车物流系统数据流图：图1-1 上下文图（E1~E3 外部实体），图1-2 0层图（P1~P6 加工、D1~D5 数据存储）", "caption": "图 1-1 / 图 1-2 数据流图（2019 年下半年下午试卷原图）"}],
      "blanks": [
        { "id": "q1-1", "label": "E1~E3", "answerText": "E1 帮买顾问；E2 车辆交易系统；E3 物流商" },
        { "id": "q1-2", "label": "D1~D5", "answerText": "D1 交易线索信息表；D2 订单信息表；D3 路线信息表；D4 合约信息表；D5 物流商信息表" },
        { "id": "q1-3", "label": "缺失数据流", "answerText": "路线信息 D3→P5；物流信息 P5→E2；合约信息 D4→P5" }
      ],
      "answerText": "E1~E3、D1~D5、3 条缺失流。",
      "explanation": "按说明中的参与角色定实体、按“存储”定数据存储，缺流由加工输入输出反推。",
      "group": 1, "blank": 0, "verified": "single-source",
      "note": "2026-12-10 联网检索第一范文网 https://m.diyifanwen.net/c1q6z831ib02xc786b4a94zk8m0hvkq00s0l_7.html 与 CSDN https://blog.csdn.net/shulongjiang/article/details/103207651 同源答案补齐；题级标注待核对。"
    },
    {
      "id": "ZR-2019-11-AF-02", "paper": "2019-11-af", "no": 2,
      "module": "database", "topic": "数据库设计 · 技能培训", "kind": "case",
      "stem": "试题二（共 15 分）\n新员工技能培训管理系统：部门、员工、课程、讲授、培训。实体联系图如下。问题1 补（a）~（c）及缺失联系；问题2 补（d）~（f）；问题3 给主键外键；问题4 判断员工关系是否存在传递依赖。",
      "figures": [{"src": "assets/img/real/2019-11-af/q2-er.webp", "alt": "技能培训系统 E-R 图：部门—负责—(a)，员工—讲授(b)—课程，(c)—培训—课程，(a)(b)(c) 为待填空位", "caption": "图 2-1 实体联系图（2019 年下半年下午试卷原图）"}],
      "blanks": [
        { "id": "q2-1", "label": "(a)~(c) 与联系", "answerText": "(a) 部门负责人；(b) 培训师；(c) 新入职员工；缺失联系：部门—员工隶属联系，1:*（或员工 *:1 部门）" },
        { "id": "q2-2", "label": "(d)~(f)", "answerText": "(d) 岗位、基本工资；(e) 课程号；(f) 新入职员工工号、课程成绩" },
        { "id": "q2-3", "label": "主键外键", "answerText": "员工主键 员工号，外键 部门号；讲授主键 课程号、培训师，外键 课程号、培训师" },
        { "id": "q2-4", "label": "传递依赖", "answerText": "存在。员工号→岗位，岗位→基本工资，故基本工资传递依赖于员工号。" }
      ],
      "answerText": "(a)~(f)、缺失联系、PK/FK 与传递依赖判断。",
      "explanation": "按需求补实体属性与联系，多对多关系用联合主键；岗位决定基本工资形成传递依赖。",
      "group": 1, "blank": 0, "verified": "single-source",
      "note": "2026-12-10 联网检索答案圈 http://mtk.mxqe.com/test/kaoshi/11373.html 与第一范文网同源答案补齐；标注待核对。"
    },

    {
      "id": "ZR-2019-11-AF-03", "paper": "2019-11-af", "no": 3,
      "module": "oo-uml", "topic": "UML 建模 · 牙科诊所", "kind": "case",
      "stem": "试题一：牙科诊所信息管理系统（病人、就诊、发票、治疗项目）。问题1 给 A1~A3 参与者与 U1~U3 用例；问题2 给 C1~C5 类名；问题3 给 C4、C5、Patient、DentalStaff 的关键属性。",
      "blanks": [
        { "id": "q1-1", "label": "A1~A3 / U1~U3", "answerText": "A1 Receptionist（接待员）；A2 DentalStaff（医护人员）；A3 OfficeStaff（办公人员）；U1 Record office visit info（记录就诊信息）；U2 Maintain patient info（记录病人基本信息）；U3 Print invoices（打印发票）" },
        { "id": "q1-2", "label": "C1~C5", "answerText": "C1 PatientInvoice；C2 InsuranceInvoice；C3 Invoice；C4 Procedure；C5 OfficeVisit" },
        { "id": "q1-3", "label": "关键属性", "answerText": "C4：治疗项目名称、治疗项目描述、治疗的牙齿、费用；C5：就诊时间、就诊费用、支付代码、病人支付费用、医保支付费用；Patient：病人姓名、身份证号、出生日期、性别、首次就诊时间、最后一次就诊时间；DentalStaff：姓名、职位、身份证号、家庭住址、联系电话" }
      ],
      "answerText": "参与者/用例、C1~C5 类名、四类关键属性。",
      "explanation": "从说明中的角色、动作、实体直接映射 UML 元素与属性。",
      "group": 1, "blank": 0, "verified": "single-source", "note": "答案来自扫描件 OCR。"
    },
    {
      "id": "ZR-2019-11-AF-04", "paper": "2019-11-af", "no": 4,
      "module": "ds-algorithm", "topic": "动态规划 · 0-1 背包", "kind": "case",
      "stem": "试题四：0-1 背包问题，c[i][j] 为前 i 个物品、容量 j 的最大价值。问题1 填（1）~（4）；问题2 设计策略（5）与求解方式（6）；问题3 v=[0,1,6,18,22,28]、w=[0,1,2,5,6,7]、T=11 的最大价值（7）。",
      "blanks": [
        { "id": "q4-1", "label": "(1)~(4)", "answerText": "(1) c[i][j]；(2) w[i] <= j；(3) Calculate_Max_Value(v,w,i-1,j-w[i]) + v[i]；(4) c[i][j] = temp" },
        { "id": "q4-2", "label": "(5)(6)", "answerText": "(5) 动态规划；(6) 自顶向下" },
        { "id": "q4-3", "label": "(7)", "answerText": "(7) 40" }
      ],
      "answerText": "四空代码、动态规划自顶向下、最大价值 40。",
      "explanation": "记忆化递归先查 c[i][j] 是否算过，再比较装/不装当前物品的最优值。",
      "group": 1, "blank": 0, "verified": "single-source", "note": "答案来自扫描件 OCR。"
    },
    {
      "id": "ZR-2019-11-AF-05", "paper": "2019-11-af", "no": 5,
      "module": "programming-language", "topic": "观察者模式 · C++", "kind": "case",
      "stem": "试题五：C++ 实现观察者模式，OfficeDoc 变化时通知 DocExplorer。填充（1）~（5）。",
      "blanks": [
        { "id": "q5-1", "label": "(1)~(5)", "answerText": "(1) virtual void update() = 0；(2) Observer *；(3) (*iter)->update()；(4) Subject *；(5) Attach(this)" }
      ],
      "answerText": "纯虚 update、Observer 指针、迭代调用 update、Subject 指针与 Attach(this)。",
      "explanation": "抽象观察者声明 update；具体观察者构造时向 Subject 注册自身。",
      "group": 1, "blank": 0, "verified": "single-source", "note": "答案来自扫描件 OCR。"
    },
    {
      "id": "ZR-2019-11-AF-06", "paper": "2019-11-af", "no": 6,
      "module": "programming-language", "topic": "观察者模式 · Java", "kind": "case",
      "stem": "试题六：Java 实现观察者模式，OfficeDoc 变化时通知 DocExplorer。填充（1）~（5）。",
      "blanks": [
        { "id": "q6-1", "label": "(1)~(5)", "answerText": "(1) void update()；(2) Observer；(3) obs.update()；(4) Subject；(5) Attach(this)" }
      ],
      "answerText": "接口 update、Observer 引用、obs.update()、Subject 引用与 Attach(this)。",
      "explanation": "Java 版观察者接口声明 update，具体观察者持有 Subject 引用并在构造时注册。",
      "group": 1, "blank": 0, "verified": "single-source", "note": "答案来自扫描件 OCR。"
    }
  ]);
})(window.RK);
