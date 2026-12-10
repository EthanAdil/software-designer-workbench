/* 2018 年下半年下午卷（只读归档）；来源：官方合订本 + 官方解析扫描件 OCR */
(function (RK) {
  'use strict';
  RK.real.registerPaper({
    "key": "2018-11-af", "year": 2018, "half": "下半年", "label": "2018 年下半年 · 下午卷",
    "exam": "软件设计师（中级）· 下午卷（应用技术）", "paperType": "afternoon",
    "total": 6, "included": 6, "absent": "无。",
    "source": "docs/真题/2009-2023真题官方卷/02-官方真题-2009上-2021下软件设计师下午试卷.pdf",
    "sourceLabel": "本地官方下午卷合订本",
    "answerSource": "官方真题解析 2013—2018（扫描件 OCR，第 621—640 页）",
    "answerSourceUrl": "docs/真题/2009-2023真题答案解析/官方真题解析-软件设计师2013至2018年试题分析与解答.pdf",
    "explanationSource": "依据卷面与官方解析整理（四段自编）",
    "verified": "single-source", "pending": false,
    "sourceNote": "只读归档；配图见 assets/img/real/2018-11-af/。OCR 误识处按上下文还原并标注。"
  });
  RK.real.register([
    {
      "id": "ZR-2018-11-AF-01", "paper": "2018-11-af", "no": 1,
      "module": "software-engineering", "topic": "数据流图", "kind": "case",
      "figures": [
        { "src": "assets/img/real/2018-11-af/q1-fig1-1.webp", "alt": "图 1-1 房屋中介信息系统上下文数据流图，含 E1~E4", "caption": "图 1-1 上下文数据流图" },
        { "src": "assets/img/real/2018-11-af/q1-fig1-2.webp", "alt": "图 1-2 房屋中介信息系统 0 层数据流图，含 D1~D4", "caption": "图 1-2 0 层数据流图" }
      ],
      "stem": "试题一：房屋中介信息系统（房源采集与管理、客户管理、房源推荐、交易管理、信息查询）。问题1 给图 1-1 中 E1~E4；问题2 给图 1-2 中 D1~D4；问题3 补缺失数据流及起终点；问题4 用结构化语言说明客户信息与房源信息的组成。",
      "blanks": [
        { "id": "q1-1", "label": "E1~E4", "answerText": "E1 客户；E2 经纪人；E3 财务人员；E4 外部网站" },
        { "id": "q1-2", "label": "D1~D4", "answerText": "D1 客户；D2 潜在房源；D3 房源；D4 订单（名称后可带“文件/表”）" },
        { "id": "q1-3", "label": "缺失数据流", "answerText": "潜在房源或潜在客户：D2→P1；客户需求情况：D1→P3；房源状态：P4→D3；交易反馈：P4→E2（顺序不限）" },
        { "id": "q1-4", "label": "数据流组成", "answerText": "客户信息=身份证号+姓名+手机号+需求情况+委托方式；房源信息=基本情况+配套设施+交易类型+委托方式+业主" }
      ],
      "answerText": "E1~E4、D1~D4、4 条缺失流、客户/房源数据流组成。",
      "explanation": "DFD 题按说明角色定外部实体、按“保存”定数据存储，缺流由加工输入输出反推；数据流组成用“+”表示多个属性。",
      "group": 1, "blank": 0, "verified": "single-source", "note": "答案来自扫描版官方解析 OCR。"
    },
    {
      "id": "ZR-2018-11-AF-02", "paper": "2018-11-af", "no": 2,
      "module": "database", "topic": "数据库设计", "kind": "case",
      "figures": [
        { "src": "assets/img/real/2018-11-af/q2-fig2-1.webp", "alt": "图 2-1 集团公司信息管理系统实体联系图", "caption": "图 2-1 实体联系图" }
      ],
      "stem": "试题二：集团公司多分公司信息管理系统。问题1 补图 2-1 的 4 个联系及类型；问题2 补（a）~（c）；问题3 给部门、员工关系模式 PK/FK；问题4 记录部门历任主管任职时间是否需增设实体。",
      "blanks": [
        { "id": "q2-1", "label": "问题1 · 四个联系", "answerText": "分公司—部门：1:*；分公司—经理：1:1；部门—主管：1:1；部门—员工：1:*" },
        { "id": "q2-2", "label": "问题2 · (a)~(c)", "answerText": "(a) 经理（员工号）；(b) 主管号、分公司编号；(c) 隶属部门（部门号）、岗位" },
        { "id": "q2-3", "label": "问题3 · PK/FK", "answerText": "部门主键：部门号；外键：主管号、分公司编号。员工主键：员工号；外键：部门号（隶属部门）" },
        { "id": "q2-4", "label": "问题4 · 历任主管", "answerText": "需要。部门与历任主管是 *:* 联系，应建独立关系模式（部门号，历任主管，任职时间）。" }
      ],
      "answerText": "四个联系；(a)~(c)；部门/员工 PK/FK；历任主管需独立模式。",
      "explanation": "按“每个/多个”定基数，一端码入多端作外键；多对多联系转独立关系模式。",
      "group": 1, "blank": 0, "verified": "single-source", "note": "答案来自扫描版官方解析 OCR。"
    },
    {
      "id": "ZR-2018-11-AF-03", "paper": "2018-11-af", "no": 3,
      "module": "oo-uml", "topic": "UML 建模 · 观察者模式", "kind": "case",
      "figures": [
        { "src": "assets/img/real/2018-11-af/q3-fig3-1.webp", "alt": "图 3-1 SNS 在线群组类图，含 SNSSubject、SNSObserver、SNSGroup 等", "caption": "图 3-1 类图" }
      ],
      "stem": "试题三：社交网络平台在线群组，主页发布/更新后成员自动收到通知，退出后不再接收。问题1 给图 3-1 中 C1~C3 类名；问题2 指出设计模式、意图与适用场合；问题3 群组可嵌套成成员时如何改图。",
      "blanks": [
        { "id": "q3-1", "label": "C1~C3", "answerText": "C1 SNSGroup；C2 SNSUser；C3 SNSAdmin（C2、C3 可互换）" },
        { "id": "q3-2", "label": "模式与意图", "answerText": "观察者（Observer）模式。意图：定义对象间一对多依赖，一个对象状态改变时所有依赖对象自动得到通知并更新。适用：抽象模型两方面相互依赖；一对象改变需同时改变其他对象且不知数量；一对象须通知其他对象但不能假定其是谁。" },
        { "id": "q3-3", "label": "嵌套群组修改", "answerText": "在 SNSSubject 与 SNSObserver 间增加继承关系（SNSObserver 为基类，SNSSubject 为子类）；为 SNSGroup 增加自关联。" }
      ],
      "answerText": "C1~C3；观察者模式与适用场合；SNSSubject/SNSObserver 继承与 SNSGroup 自关联。",
      "explanation": "一对一多自动通知是观察者模式；群组嵌套使群组既是成员又是容器，需自关联与统一抽象。",
      "group": 1, "blank": 0, "verified": "single-source", "note": "答案来自扫描版官方解析 OCR。"
    },
    {
      "id": "ZR-2018-11-AF-04", "paper": "2018-11-af", "no": 4,
      "module": "ds-algorithm", "topic": "动态规划 · 匹配计数", "kind": "case",
      "stem": "试题四：C 代码求两字符串的最长公共子序列/匹配计数（三重循环自底向上）。问题1 填（1）~（4）；问题2 设计策略（5）与时间复杂度（6）；问题3 给出 c[1][6] 等表项结果（7）。",
      "blanks": [
        { "id": "q4-1", "label": "(1)~(4)", "answerText": "(1) max = c[i][j]；(2) t = i；(3) isMatch(B[i]) 或等价形式；(4) c[i][n]" },
        { "id": "q4-2", "label": "(5)~(6)", "answerText": "(5) 动态规划；(6) O(n^3)" },
        { "id": "q4-3", "label": "(7) · 表项结果", "answerText": "c[1][6]=1, c[2][7]=0, c[3][8]=1, c[4][9]=0, c[1][7]=1, c[2][8]=1, c[3][9]=1, c[1][8]=1, c[2][9]=1, c[1][9]=2" }
      ],
      "answerText": "四空代码；动态规划 O(n^3)；表项结果见问题3。",
      "explanation": "三重循环枚举区间与断点，自底向上填表；OCR 中上标丢失，按代码结构还原。",
      "group": 1, "blank": 0, "verified": "single-source", "note": "OCR 将 n^3 识别为 n3，按算法含义还原。"
    },
    {
      "id": "ZR-2018-11-AF-05", "paper": "2018-11-af", "no": 5,
      "module": "programming-language", "topic": "状态模式 · C++", "kind": "case",
      "figures": [
        { "src": "assets/img/real/2018-11-af/q5-fig5-1.webp", "alt": "图 5-1 航空公司会员等级状态图与状态模式类图", "caption": "图 5-1 状态图与类图" }
      ],
      "stem": "试题五（共 15 分）\n阅读下列说明和 C++ 代码，将应填入（n）处的字句写出。\n【说明】航空公司会员积分系统将会员分为普卡（Basic）、银卡（Silver）、金卡（Gold）；会员等级按一年内累计里程调整，采用状态（State）模式实现，状态图与类图见原卷。\n【C++ 代码节选】class CState{ public: （1）; }; class CBasic : public CState{ void travel(int miles, CFrequentFlyer *context){ if(miles>=25000 && miles<50000) （2）; else if(miles>=50000) （3）; } }; class CSilver/CGold 类似，分别通过 context.setState(new CSilver()/new CGold()/new CBasic()) 迁移。\n【问题】填（1）~（5）。",
      "blanks": [
        { "id": "q5-1", "label": "(1)~(5)", "answerText": "(1) virtual double travel(int miles, CFrequentFlyer *context) = 0；(2) context.setState(new CSilver())；(3) context.setState(new CGold())；(4) context.setState(new CSilver())；(5) context.setState(new CBasic())" }
      ],
      "answerText": "抽象 travel 方法与四处状态迁移 setState 调用。",
      "explanation": "状态模式用 CState 子类封装状态，CFrequentFlyer 通过 setState 切换具体状态，travel 按里程触发迁移。",
      "group": 1, "blank": 0, "verified": "single-source",
      "note": "官方解析 OCR 未取得本题答案；2026-12-10 联网检索名校题库 http://m.kaowang.cn/shijuan/11371.html 与 CSDN https://blog.csdn.net/qq_43271844/article/details/121669326 交叉核对补齐，题号与答案对应，标注 single-source·待核对。"
    },
    {
      "id": "ZR-2018-11-AF-06", "paper": "2018-11-af", "no": 6,
      "module": "programming-language", "topic": "状态模式 · Java", "kind": "case",
      "figures": [
        { "src": "assets/img/real/2018-11-af/q6-fig6-1.webp", "alt": "图 6-1 状态模式类图，含 CFrequentFlyer、CState、CBasic、CSilver、CGold", "caption": "图 6-1 状态模式类图" }
      ],
      "stem": "试题六：用 Java 实现状态模式，航空公司常客卡按里程在基本/银卡/金卡状态间转换。填充（1）~（5）。",
      "blanks": [
        { "id": "q6-1", "label": "(1)~(5)", "answerText": "(1) abstract double travel(int miles, CFrequentFlyer context)；(2) context.setState(new CSilver())；(3) context.setState(new CGold())；(4) context.setState(new CSilver())；(5) context.setState(new CBasic())" }
      ],
      "answerText": "抽象 travel 方法与四处状态切换 setState 调用。",
      "explanation": "状态模式把状态封装为 CState 子类，上下文 CFrequentFlyer 通过 setState 切换，travel 按里程触发迁移。",
      "group": 1, "blank": 0, "verified": "single-source", "note": "官方解析该段代码 OCR 有拼写噪声，按类图与上下文还原。"
    }
  ]);
})(window.RK);
