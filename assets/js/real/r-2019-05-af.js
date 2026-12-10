/* 2019 年上半年下午卷（只读归档）；来源：官方合订本 + 官方解析扫描件 OCR */
(function (RK) {
  'use strict';
  RK.real.registerPaper({
    "key": "2019-05-af", "year": 2019, "half": "上半年", "label": "2019 年上半年 · 下午卷",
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
      "id": "ZR-2019-05-AF-01", "paper": "2019-05-af", "no": 1,
      "module": "software-engineering", "topic": "数据流图", "kind": "case",
      "figures": [
        { "src": "assets/img/real/2019-05-af/q1-fig1-2.webp", "alt": "图 1-2 校园健康管理系统 0 层数据流图，含 P1~P6、D1~D5", "caption": "图 1-2 0 层数据流图" }
      ],
      "stem": "试题一：校园健康管理系统（学生卡采集心率/体温/位置，到课检查，汇总在校情况，家长注册，基础信息维护）。问题1 给 E1~E5；问题2 给 D1~D4；问题3 补图 1-2 缺失数据流（任写 3 条）；问题4 用结构化语言描述“学生状态”“学生信息”的组成。",
      "blanks": [
        { "id": "q1-1", "label": "E1~E5", "answerText": "E1 学生卡；E2 管理人员；E3 班主任；E4 家长；E5 医护机构健康服务系统" },
        { "id": "q1-2", "label": "D1~D4", "answerText": "D1 学生状态；D2 学生；D3 校园场所；D4 课表（名称后可带“信息/文件/表”）" },
        { "id": "q1-3", "label": "缺失数据流（任 3 条）", "answerText": "课表信息 D4→P3；场所信息 D3→P3；家长信息 D5→P3；课表信息 D4→P4；场所信息 D3→P4；家长信息 D5→P4；家长ID P6→D2；家长注册申请 P5→P6" },
        { "id": "q1-4", "label": "数据流组成", "answerText": "学生状态=学生卡ID+心率+体温+位置+时间；学生信息=学生ID+学生卡ID+1{家长ID}*+班主任ID+班级" }
      ],
      "answerText": "E1~E5、D1~D4、缺失流（任3条）、两个数据流组成。",
      "explanation": "按说明角色定实体、按“存储”定数据存储；一对多家长用 1{家长ID}* 表示。",
      "group": 1, "blank": 0, "verified": "single-source", "note": "答案来自扫描件 OCR。"
    },
    {
      "id": "ZR-2019-05-AF-02", "paper": "2019-05-af", "no": 2,
      "module": "database", "topic": "数据库设计", "kind": "case",
      "stem": "试题二：创业孵化平台数据库设计（投资方、创业公司、项目、员工、孵化和投资）。问题1 补 ER 图联系；问题2 补（a）（b）；问题3 新需求“投资额/投资时间”如何修改 ER 与关系模式。",
      "blanks": [
        { "id": "q2-1", "label": "问题1 · ER 补充", "answerText": "补孵化（孵化公司—创业公司）、创业（创业公司—员工）、投资（投资方—项目）等联系，类型按说明为 1:* 或 *:*" },
        { "id": "q2-2", "label": "问题2 · (a)(b)", "answerText": "(a) 公司代码；(b) 投资方编号" },
        { "id": "q2-3", "label": "问题3 · 新需求", "answerText": "不需要新增实体；在“投资”联系上增加属性投资额、投资时间，关系模式：项目（项目编号，创业公司代码，投资方编号，孵化公司员工工号，投资额，投资时间）" }
      ],
      "answerText": "补 ER 联系；(a) 公司代码、(b) 投资方编号；投资联系补投资额与时间。",
      "explanation": "联系属性入关系模式；已有多方联系无需新增实体。",
      "group": 1, "blank": 0, "verified": "single-source", "note": "答案来自扫描件 OCR，ER 联系描述按解析图还原。"
    },
    {
      "id": "ZR-2019-05-AF-03", "paper": "2019-05-af", "no": 3,
      "module": "oo-uml", "topic": "UML 建模 · 网上书店", "kind": "case",
      "stem": "试题三：网上书籍销售系统。问题1 给参与者 A1~A3 与用例 U1~U3；问题2 写出“在线购买书籍”基本事件流与备选事件流；问题3 给类 C1~C3 名称。",
      "blanks": [
        { "id": "q3-1", "label": "A1~A3 / U1~U3", "answerText": "A1 Buyer（采购人员）；A2 Warehouseman（仓库管理员）；A3 Dispatcher（派送人员）；U1 Register details（注册）；U2 Print order（打印订单）；U3 Buy books（在线购买书籍）" },
        { "id": "q3-2", "label": "事件流", "answerText": "基本流：顾客登录系统，浏览书籍信息，选择书籍及数量，进入验证界面输入注册码，生成订单。备选流：购买数量大于库存提示库存不足；注册码不正确提示验证码错误；顾客要求打印订单信息。" },
        { "id": "q3-3", "label": "C1~C3", "answerText": "C1 Customer；C2 Order；C3 Books" }
      ],
      "answerText": "参与者/用例、购书事件流、C1~C3 类名。",
      "explanation": "用例事件流按说明的正常与异常分支写；类名取说明中的核心实体。",
      "group": 1, "blank": 0, "verified": "single-source", "note": "答案来自扫描件 OCR。"
    },
    {
      "id": "ZR-2019-05-AF-04", "paper": "2019-05-af", "no": 4,
      "module": "ds-algorithm", "topic": "回溯法 · N 皇后", "kind": "case",
      "stem": "试题四：N 皇后问题 C 代码。问题1 填（1）~（4）；问题2 设计策略（5）；问题3 n=4 时解的个数（6）与摆放方案（7）。",
      "blanks": [
        { "id": "q4-1", "label": "(1)~(4)", "answerText": "(1) queen[i] == queen[j]（或等价）；(2) 1；(3) Place(i)；(4) Nqueen(j+1)" },
        { "id": "q4-2", "label": "(5) 策略", "answerText": "(5) 回溯法" },
        { "id": "q4-3", "label": "(6)(7)", "answerText": "(6) 2；(7) (2,4,1,3) 与 (3,1,4,2)" }
      ],
      "answerText": "四空代码；回溯法；n=4 有 2 组解。",
      "explanation": "Place 检查同列与同斜线，Nqueen 递归放置下一行；n=4 两组解。",
      "group": 1, "blank": 0, "verified": "single-source", "note": "OCR 变量名 i/j 有噪声，按算法含义还原。"
    },
    {
      "id": "ZR-2019-05-AF-05", "paper": "2019-05-af", "no": 5,
      "module": "programming-language", "topic": "策略模式 · Java", "kind": "case",
      "stem": "试题五（共 15 分）\n某汽车竞速游戏需模拟长轮胎和短轮胎急刹车的不同痕迹，并支持后续扩展，采用策略（Strategy）模式，类图如下。\n【Java 代码节选】interface BrakeBehavior{ public （1）; } class LongWheelBrake/ShortWheelBrake implements BrakeBehavior{ public void stop(){...} } abstract class Car{ protected （2） wheel; public void brake(){ （3）; } } class ShortWheelCar extends Car{ public ShortWheelCar(BrakeBehavior behavior){ （4）; } } main 中 car1.（5）;\n【问题】填（1）~（5）。",
      "figures": [{"src": "assets/img/real/2019-05-af/q5-class.webp", "alt": "策略模式类图：Car 聚合 BrakeBehavior，派生 ShortWheelCar、LongWheelCar；BrakeBehavior 派生 LongWheelBrake、ShortWheelBrake", "caption": "图 5-1 类图（2019 年上半年下午试卷原图）"}],
      "blanks": [
        { "id": "q5-1", "label": "(1)~(5)", "answerText": "(1) void stop()；(2) BrakeBehavior；(3) wheel.stop()；(4) wheel = behavior；(5) brake()" }
      ],
      "answerText": "void stop()、BrakeBehavior、wheel.stop()、wheel=behavior、brake()。",
      "explanation": "策略模式把刹车行为封装为接口，Car 持有接口引用并在 brake 中委托调用；构造器注入具体策略。",
      "group": 1, "blank": 0, "verified": "single-source",
      "note": "2026-12-10 联网检索名校题库 https://m.kaowang.cn/shijuan/11372.html 与希赛 https://www.educity.cn/rk/1976379.html 核对补齐；标注待核对。"
    },
    {
      "id": "ZR-2019-05-AF-06", "paper": "2019-05-af", "no": 6,
      "module": "programming-language", "topic": "策略模式 · C++", "kind": "case",
      "stem": "试题六（共 15 分）\n同试题五，用 C++ 实现策略模式。\n【C++ 代码节选】class BrakeBehavior{ public: （1）; }; class LongWheelBrake/ShortWheelBrake : public BrakeBehavior{ void stop(){...} }; class Car{ protected: （2） wheel; public: void brake(){ （3）; } }; class ShortWheelCar : public Car{ ShortWheelCar(BrakeBehavior* behavior){ （4）; } }; main 中 BrakeBehavior* brake=new ShortWheelBrake(); ShortWheelCar car1(brake); car1.（5）;\n【问题】填（1）~（5）。",
      "blanks": [
        { "id": "q6-1", "label": "(1)~(5)", "answerText": "(1) virtual void stop() = 0；(2) BrakeBehavior*；(3) wheel->stop()；(4) wheel = behavior；(5) brake()" }
      ],
      "answerText": "virtual void stop()=0、BrakeBehavior*、wheel->stop()、wheel=behavior、brake()。",
      "explanation": "C++ 版策略接口用纯虚函数，Car 持有策略指针并通过指针调用 stop；构造器注入具体策略。",
      "group": 1, "blank": 0, "verified": "single-source",
      "note": "2026-12-10 联网检索名校题库 https://m.kaowang.cn/shijuan/11372.html 核对补齐；标注待核对。"
    }
  ]);
})(window.RK);
