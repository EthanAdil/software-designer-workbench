/* ==========================================================================
 * r-2020-11-af.js —— 2020 年下半年 下午卷（应用技术）真题：只读归档，不判分
 * 来源：docs/真题/2009-2023真题答案解析/2020年11月软件设计师下午真题及答案解析.pdf
 * 本地卷面与答案同文件；试题二问题 1 解析未给出答案，按需求推导并标「待核」。
 * 本地原卷仅含试题六（无试题五），照实登记，不补造。
 * ========================================================================== */
(function (RK) {
  'use strict';

  RK.real.registerPaper({
    "key": "2020-11-af",
    "year": 2020,
    "half": "下半年",
    "label": "2020 年下半年 · 下午卷",
    "exam": "软件设计师（中级）· 下午卷（应用技术）",
    "paperType": "afternoon",
    "total": 6,
    "included": 5,
    "absent": "试题五：本地原卷未包含（仅试题六），不补造。",
    "source": "docs/真题/2009-2023真题答案解析/2020年11月软件设计师下午真题及答案解析.pdf",
    "sourceLabel": "本地 2020 年 11 月下午真题及解析",
    "answerSource": "同一本地 PDF（卷内附答案）",
    "answerSourceUrl": "docs/真题/2009-2023真题答案解析/2020年11月软件设计师下午真题及答案解析.pdf",
    "explanationSource": "依据本地卷面与参考答案整理（四段自编）",
    "verified": "single-source",
    "pending": false,
    "sourceNote": "只读归档：按大题登记，空位与参考答案仅作展示，不接判分器；配图（DFD/ER/用例图/类图）见原卷，尚未入库。"
  });

  RK.real.register([
    {
      "id": "ZR-2020-11-AF-01",
      "paper": "2020-11-af",
      "no": 1,
      "difficulty": 3,
      "module": "software-engineering",
      "topic": "数据流图",
      "kind": "case",
      "figures": [
        { "src": "assets/img/real/2020-11-af/q1-fig1-1.webp", "alt": "图 1-1 智能检测系统上下文数据流图，含 E1~E4", "caption": "图 1-1 上下文数据流图" },
        { "src": "assets/img/real/2020-11-af/q1-fig1-2.webp", "alt": "图 1-2 智能检测系统数据流图，含 D1~D3", "caption": "图 1-2 数据流图" }
      ],
      "stem": "试题一（共 15 分）\n阅读下列说明和数据流图，回答问题 1 至问题 4。\n【说明】某工厂智能检测系统：基础信息管理、检测模型部署、图像采集、缺陷检测（一张图像不合格即产品不合格，记录产品型号与不合格类型）、质量检测（展示检测情况、质量报警、远程控制）、模型监控。采用结构化方法得到图 1-1 上下文数据流图与图 1-2 数据流图（图见原卷）。\n【问题 1】（4 分）用说明中的语句给出图 1-1 实体 E1~E4 名称。\n【问题 2】（3 分）用说明中的语句给出图 1-2 数据存储 D1~D3 名称。\n【问题 3】（5 分）补齐图 1-2 中缺失的数据流及其起点和终点。\n【问题 4】（3 分）用结构化语言描述“缺陷检测”的加工逻辑。",
      "blanks": [
        { "id": "q1-1", "label": "问题 1 · E1~E4", "answerText": "E1 检测设备；E2 管理员；E3 检测业务员；E4 监控人员" },
        { "id": "q1-2", "label": "问题 2 · D1~D3", "answerText": "D1 模型信息表；D2 检测信息表；D3 基础信息表" },
        { "id": "q1-3", "label": "问题 3 · 缺失数据流", "answerText": "产品监测信息：P2→P3；监控规则：D3→P5；远程控制命令：E3→P5；基础信息：D3→P6" },
        { "id": "q1-4", "label": "问题 4 · 结构化语言", "answerText": "接收到产品检测信息；对所有图像进行检测；IF 一个产品出现一张图像检测不合格 THEN 该产品不合格，不合格产品的检测结果包括产品型号和不合格类型；ENDIF" }
      ],
      "answerText": "E1~E4 实体、D1~D3 存储、4 条缺失流、缺陷检测结构化描述。",
      "explanation": "按说明中的参与者与“系统存储”措辞识别实体和存储；缺流由各加工的输入需求反推；加工逻辑用 IF 判定。",
      "group": 1,
      "blank": 0,
      "verified": "single-source",
      "note": "答案取自本地 PDF 卷内附答案。"
    },
    {
      "id": "ZR-2020-11-AF-02",
      "paper": "2020-11-af",
      "no": 2,
      "difficulty": 3,
      "module": "database",
      "topic": "数据库设计",
      "kind": "case",
      "stem": "试题二（共 15 分）\n阅读下列说明，回答问题 1 至问题 4。\n【说明】M 集团多分公司管理平台：分公司（编号、名称、经理号、联系地址、电话；每分公司一名经理、多个仅为本分公司服务的业务部）；业务部（编号、名称、地址、电话、分公司编号；一名主管、多名职员）；职员（职员号、姓名、所属业务部编号、岗位、电话、家庭成员姓名、成员关系）。\n【逻辑结构设计】分公司（分公司编号，名称，（a），联系地址）；业务部（业务部编号，名称，（b），电话）；职员（职员号，姓名，岗位，（c），电话，家庭成员姓名，成员关系）。\n【问题 1】（4 分）补充 4 个联系及联系类型（1:1、1:n、m:n）。\n【问题 2】（3 分）补（a）~（c）属性。\n【问题 3】（4 分）分析分公司、业务部关系模式的主键和外键。\n【问题 4】（4 分）职员有多名家属成员时关系模式存在什么问题？如何解决？",
      "blanks": [
        { "id": "q2-1", "label": "问题 1 · 四个联系（待核）", "answerText": "解析未给出本题答案。按需求描述可推：分公司—经理 1:1、分公司—业务部 1:*、业务部—主管 1:1、业务部—职员 1:*（推导结果，待核）" },
        { "id": "q2-2", "label": "问题 2 · (a)~(c)", "answerText": "(a) 经理号，电话；(b) 地址，分公司编号，主管号；(c) 所属业务部编号" },
        { "id": "q2-3", "label": "问题 3 · 主键外键", "answerText": "分公司主键：分公司编号；分公司外键：经理号。业务部主键：业务部编号；业务部外键：分公司编号，主管号" },
        { "id": "q2-4", "label": "问题 4 · 冗余问题", "answerText": "职员关系模式存在数据冗余、修改异常、插入异常、删除异常。应分解为：职员1（职员号，姓名，岗位，所属业务部编号，电话）；职员2（职员号，家庭成员姓名，成员关系）。" }
      ],
      "answerText": "(a)~(c) 属性、PK/FK、关系模式分解；问题 1 解析缺答案，按需求推导并标待核。",
      "explanation": "一端的码进入多端作外键；多值家庭成员导致冗余与异常，需按函数依赖分解为两个关系。",
      "group": 1,
      "blank": 0,
      "verified": "single-source",
      "note": "问题 1 的答案为按题干需求推导（非解析原文），已标「待核」；其余空取自卷内附答案。"
    },
    {
      "id": "ZR-2020-11-AF-03",
      "paper": "2020-11-af",
      "no": 3,
      "difficulty": 3,
      "module": "oo-uml",
      "topic": "UML 建模",
      "kind": "case",
      "stem": "试题三（共 15 分）\n阅读下列说明和 UML 图，回答问题 1 至问题 3。\n【说明】房产信息管理系统：房产（Property）分住宅（House）与公寓（Cando）；房产经纪（Agent）负责销售，一套房产同一时段仅一名经纪负责并记录起止时间；用户含经纪与管理员（Manager），需身份验证；经纪录入/查询/修改房产（修改需管理员审批授权）；管理员导出列表、归档、删除房产。\n【问题 1】（7 分）给出 A1~A2 参与者、U1~U3 用例名称及（a）（b）用例关系。\n【问题 2】（6 分）给出 C1~C6 对应类名。\n【问题 3】（2 分）给出 AgentList 的主要属性。",
      "blanks": [
        { "id": "q3-1", "label": "问题 1 · 参与者/用例/关系", "answerText": "A1 房产经纪；A2 系统管理员；U1 审批授权；U2 修改房产信息；U3 删除房产信息；（a）<<include>>；（b）<<extend>>" },
        { "id": "q3-2", "label": "问题 2 · C1~C6", "answerText": "C1 Property；C2 House；C3 Cando；C4 User；C5 Manager；C6 Agent" },
        { "id": "q3-3", "label": "问题 3 · AgentList 属性", "answerText": "AgentList 的主要属性有：房产经纪负责该房产的起始时间和结束时间。" }
      ],
      "answerText": "A1/A2、U1~U3、include/extend；C1~C6 类名；AgentList 起止时间属性。",
      "explanation": "参与者从系统外部角色抽取，用例从动词短语抽取；审批是修改的包含行为、删除是扩展行为；类图按泛化层次对应三类房产与三类用户。",
      "group": 1,
      "blank": 0,
      "verified": "single-source",
      "note": "答案取自本地 PDF 卷内附答案。"
    },
    {
      "id": "ZR-2020-11-AF-04",
      "paper": "2020-11-af",
      "no": 4,
      "difficulty": 3,
      "module": "ds-algorithm",
      "topic": "希尔排序",
      "kind": "case",
      "stem": "试题四（共 15 分）\n阅读下列说明和 C 代码，回答问题 1 至问题 3。\n【说明】希尔排序：步长序列 delta1=n/2，后续每个为前一个的一半，deltak=1；按步长分 k 趟，对同组元素作直接插入排序。\n【C 代码节选】k=n; delta=malloc(...); i=0; do { （1）; delta[i++]=k; } while（（2））; i=0; while（（3））{ for(k=delta[i]; k<n; ++k) if(data[k]<data[k-dk]) { t=data[k]; for(j=k-dk; j>=0 && t<data[j]; j-=dk) data[j+dk]=data[j]; （4）; } ++i; }\n【问题 1】（8 分）填充（1）~（4）。\n【问题 2】（4 分）时间复杂度与是否稳定。\n【问题 3】（3 分）对 (15,9,7,8,20,-1,4) 希尔排序第一趟后的数组（7）。",
      "blanks": [
        { "id": "q4-1", "label": "问题 1 · (1)~(4)", "answerText": "(1) k /= 2（或 k = k / 2）；(2) k > 1；(3) data[k-dk] > data[k]（或 data[k] < data[k-dk]）；(4) data[j+dk] = t" },
        { "id": "q4-2", "label": "问题 2 · 复杂度与稳定性", "answerText": "(5) 小于；(6) 否（不稳定）" },
        { "id": "q4-3", "label": "问题 3 · 第一趟结果", "answerText": "(7) (4, 9, -1, 8, 20, 7, 15)" }
      ],
      "answerText": "k/=2、k>1、比较条件、data[j+dk]=t；复杂度小于 O(n^2)、不稳定；第一趟结果见问题 3。",
      "explanation": "步长序列由 n/2 逐次减半至 1；每趟按 dk 分组做插入排序，暂存 t 最后回填；分组插入会跳过不同组元素，故不稳定。",
      "group": 1,
      "blank": 0,
      "verified": "single-source",
      "note": "答案取自本地 PDF 卷内附答案；问题 2 题干为比较级填空（小于/等于/大于）。"
    },
    {
      "id": "ZR-2020-11-AF-05",
      "paper": "2020-11-af",
      "no": 5,
      "difficulty": 3,
      "module": "programming-language",
      "topic": "中介者模式 · Java",
      "kind": "case",
      "figures": [
        { "src": "assets/img/real/2020-11-af/q6-fig6-1.webp", "alt": "原卷图 6-1 中介者模式类图，含 WebServiceMediator、WebService、Amazon、Ebay", "caption": "原卷图 6-1 类图" }
      ],
      "stem": "试题五（共 15 分）\n阅读下列说明和 Java 代码，将应填入（n）处的字句写出。\n【说明】整合不同电商平台的支付接口，采用中介者（Mediator）模式使客户无需关心具体支付接口，类图见原卷图 6-1。\n【Java 代码节选】interface WebServiceMediator{ public （1）; public void SetAmazon(WebService amazon); public void SetEbay(WebService ebay); } abstract class WebService{ protected （2） mediator; public abstract void SetMediator(WebServiceMediator mediator); public （3）; public abstract void search(double money); } class ConcreteServiceMediator ... buy(double money, WebService service){ if(service==amazon) amazon.search(money); else ebay.search(money); } class Amazon/Ebuy extends WebService{ buyService(double money){ （4）/（5）; } }\n【问题】填充（1）~（5）。",
      "blanks": [
        { "id": "q5-1", "label": "(1)~(3)", "answerText": "(1) void buy(double money, WebService service)；(2) WebServiceMediator；(3) abstract void buyService(double money)" },
        { "id": "q5-2", "label": "(4)~(5)", "answerText": "(4) mediator.buy(money, this)；(5) mediator.buy(money, this)" }
      ],
      "answerText": "void buy(double money, WebService service)；WebServiceMediator；abstract void buyService(double money)；两处 mediator.buy(money, this)。",
      "explanation": "中介者接口声明 buy 与两个 setter；抽象同事类持有中介者引用并声明抽象 buyService；具体同事把购买请求转发给中介者，由中介者决定调用哪个服务。",
      "group": 1,
      "blank": 0,
      "verified": "single-source",
      "note": "按只选 Java 题口径，原试题五顺延为试题五。"
    }
  ]);
})(window.RK);
