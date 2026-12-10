/* 2018 年上半年下午卷（只读归档）；来源：官方合订本 + 官方解析扫描件 OCR */
(function (RK) {
  'use strict';
  RK.real.registerPaper({
    "key": "2018-05-af", "year": 2018, "half": "上半年", "label": "2018 年上半年 · 下午卷",
    "exam": "软件设计师（中级）· 下午卷（应用技术）", "paperType": "afternoon",
    "total": 6, "included": 6, "absent": "无。",
    "source": "docs/真题/2009-2023真题官方卷/02-官方真题-2009上-2021下软件设计师下午试卷.pdf",
    "sourceLabel": "本地官方下午卷合订本",
    "answerSource": "官方真题解析 2013—2018（扫描件 OCR）",
    "answerSourceUrl": "docs/真题/2009-2023真题答案解析/官方真题解析-软件设计师2013至2018年试题分析与解答.pdf",
    "explanationSource": "依据卷面与官方解析整理（四段自编）",
    "verified": "single-source", "pending": false,
    "sourceNote": "只读归档；配图见 assets/img/real/2018-05-af/。OCR 文字可能有误，按原图复核。"
  });
  RK.real.register([
    {
      "id": "ZR-2018-05-AF-01", "paper": "2018-05-af", "no": 1,
      "module": "software-engineering", "topic": "数据流图", "kind": "case",
      "figures": [
        { "src": "assets/img/real/2018-05-af/q1-fig1-1.webp", "alt": "图 1-1 医疗管理系统上下文数据流图，含 E1~E3", "caption": "图 1-1 上下文数据流图" },
        { "src": "assets/img/real/2018-05-af/q1-fig1-2.webp", "alt": "图 1-2 医疗管理系统 0 层数据流图，含 P1~P5、D1~D5", "caption": "图 1-2 0 层数据流图" }
      ],
      "stem": "试题一：医疗管理系统（通用信息查询、医生聘用、预约处理、药品管理、报表创建）。问题1 给 E1~E3；问题2 给 D1~D5；问题3 补图 1-2 缺失数据流及起终点；问题4 说明“预约处理”的子加工与父子图平衡。",
      "blanks": [
        { "id": "q1-1", "label": "E1~E3", "answerText": "E1 客户；E2 医生；E3 主管" },
        { "id": "q1-2", "label": "D1~D5", "answerText": "D1 通用信息；D2 预约数据；D3 医生；D4 医生出诊时间；D5 药品（名称后可带“文件/表”）" },
        { "id": "q1-3", "label": "缺失数据流", "answerText": "更新的出诊时间 P3→D4；删除的医生出诊安排 P2→D4；药品库存信息 D5→P4；治疗信息 P4→D2（顺序不限）" },
        { "id": "q1-4", "label": "子加工与平衡", "answerText": "预约处理分解为安排出诊时间、预约查询、创建预约、预约反馈；父图加工的输入输出数据流须与子图数量和名字相同，或父图一条流对应子图若干流且其并集等于父图该流。" }
      ],
      "answerText": "E1~E3、D1~D5、4 条缺失流、预约处理四子加工与 DFD 平衡口径。",
      "explanation": "DFD 题按说明角色定外部实体、按“存储”定数据存储，缺流由加工输入反推；分层建模须保持父子图平衡。",
      "group": 1, "blank": 0, "verified": "single-source", "note": "答案来自扫描版官方解析 OCR，已按图核对。"
    },
    {
      "id": "ZR-2018-05-AF-02", "paper": "2018-05-af", "no": 2,
      "module": "database", "topic": "数据库设计", "kind": "case",
      "figures": [
        { "src": "assets/img/real/2018-05-af/q2-fig2-1.webp", "alt": "图 2-1 海外代购系统实体联系图，含代购员、订单、顾客、配送员、托运公司", "caption": "图 2-1 实体联系图" }
      ],
      "stem": "试题二：海外代购公司数据库设计。问题1 补图 2-1 联系；问题2 补（a）（b）；问题3 增加“顾客地址”弱实体并修改运送关系模式。",
      "blanks": [
        { "id": "q2-1", "label": "问题 1 · ER 补充", "answerText": "补配送员、托运公司、订单三方参与的“运送”多对多联系（* : *）" },
        { "id": "q2-2", "label": "问题 2 · (a)(b)", "answerText": "(a) 顾客编号；(b) 商品条码" },
        { "id": "q2-3", "label": "问题 3 · 顾客地址", "answerText": "增加“顾客地址”弱实体（顾客 1 : * 顾客地址）；运送关系增加属性“顾客地址”：运送（运送ID，配送员工号，托运公司编号，订单ID，顾客地址，发运时间）" }
      ],
      "answerText": "补三方运送联系；(a) 顾客编号、(b) 商品条码；新增顾客地址弱实体并改运送关系。",
      "explanation": "多对多联系用独立关系模式；弱实体依附顾客，运送时须记录所选地址。",
      "group": 1, "blank": 0, "verified": "single-source", "note": "答案来自扫描版官方解析 OCR。"
    },
    {
      "id": "ZR-2018-05-AF-03", "paper": "2018-05-af", "no": 3,
      "module": "oo-uml", "topic": "UML 建模 · ETC", "kind": "case",
      "figures": [
        { "src": "assets/img/real/2018-05-af/q3-fig3-1.webp", "alt": "图 3-1 ETC 系统用例图，含 A1~A4 与 U1~U5", "caption": "图 3-1 用例图" },
        { "src": "assets/img/real/2018-05-af/q3-fig3-2.webp", "alt": "图 3-2 ETC 系统分析类图，含 C1~C6", "caption": "图 3-2 分析类图" }
      ],
      "stem": "试题三：ETC 不停车收费系统。问题1 给 A1~A4 参与者；问题2 按表 3-1 给 U1~U5 用例；问题3 给 C1~C6 类名。",
      "blanks": [
        { "id": "q3-1", "label": "A1~A4", "answerText": "A1 Driver（驾驶员）；A2 Central system；A3 Traffic advice center；A4 Regional center" },
        { "id": "q3-2", "label": "U1~U5", "answerText": "U1 Underpaid transaction；U2 Record Illegal use；U3 Create transaction；U4 Record traffic event；U5 Charge card" },
        { "id": "q3-3", "label": "C1~C6", "answerText": "C1 Central system；C2 Toll gantry；C3 Traffic lane；C4 Radar sensor；C5 Digital Camera；C6 Radio transceiver" }
      ],
      "answerText": "A1~A4 参与者、U1~U5 用例、C1~C6 类名。",
      "explanation": "参与者与用例由表 3-1 与说明中的动作主体对应；类图按“部分—整体”关系映射设备与中心。",
      "group": 1, "blank": 0, "verified": "single-source", "note": "答案来自扫描版官方解析 OCR。"
    },
    {
      "id": "ZR-2018-05-AF-04", "paper": "2018-05-af", "no": 4,
      "module": "ds-algorithm", "topic": "动态规划 · 钢条切割", "kind": "case",
      "stem": "试题四：钢条切割收益最大化，给出递归式 rn=max(pi+rn-i)。问题1 填 C 代码（1）~（4）；问题2 设计策略（5）及自顶向下（6）、自底向上（7）时间复杂度。",
      "blanks": [
        { "id": "q4-1", "label": "(1)~(4)", "answerText": "(1) i<=n；(2) i<=j；(3) temp >= p[i]+r[j-i] ? temp : p[i]+r[j-i]（或等效）；(4) r[j] = temp" },
        { "id": "q4-2", "label": "(5)~(7)", "answerText": "(5) 动态规划；(6) O(2^n)；(7) O(n^2)" }
      ],
      "answerText": "(1) i<=n、(2) i<=j、(3) 取较大收益、(4) r[j]=temp；动态规划；O(2^n)/O(n^2)。",
      "explanation": "自顶向下直接递归会重复计算子问题，指数复杂度；自底向上双重循环得 O(n^2)。",
      "group": 1, "blank": 0, "verified": "single-source", "note": "OCR 将 2^n 识别为 0(2)，按算法含义还原。"
    },
    {
      "id": "ZR-2018-05-AF-05", "paper": "2018-05-af", "no": 5,
      "module": "programming-language", "topic": "生成器模式 · C++", "kind": "case",
      "figures": [
        { "src": "assets/img/real/2018-05-af/q5-fig5-1.webp", "alt": "图 5-1 生成器模式类图（C++），含 Director、Builder、ConcreteBuilder、Product", "caption": "图 5-1 生成器模式类图" }
      ],
      "stem": "试题五：用 C++ 实现生成器（Builder）模式，类图见原卷；填充（1）~（5）。",
      "blanks": [
        { "id": "q5-1", "label": "(1)~(5)", "answerText": "(1) virtual void buildPartA() = 0；(2) virtual Product* getResult() = 0；(3) product->setPartA；(4) product->setPartB；(5) builder->buildPartA() 或 builder->buildPartB()" }
      ],
      "answerText": "两个纯虚接口、两处 setPart、一处 buildPart 调用。",
      "explanation": "Builder 抽象接口声明构建步骤与取结果；ConcreteBuilder 调用 Product 的 setPartA/B 装配；Director 通过 builder 指针调用构建步骤。",
      "group": 1, "blank": 0, "verified": "single-source", "note": "答案来自扫描版官方解析 OCR。"
    },
    {
      "id": "ZR-2018-05-AF-06", "paper": "2018-05-af", "no": 6,
      "module": "programming-language", "topic": "生成器模式 · Java", "kind": "case",
      "figures": [
        { "src": "assets/img/real/2018-05-af/q6-fig6-1.webp", "alt": "图 6-1 生成器模式类图（Java），含 Director、Builder、ConcreteBuilder、Product", "caption": "图 6-1 生成器模式类图" }
      ],
      "stem": "试题六：用 Java 实现生成器（Builder）模式，类图见原卷；填充（1）~（5）。",
      "blanks": [
        { "id": "q6-1", "label": "(1)~(5)", "answerText": "(1) void buildPartA()；(2) Product getResult()；(3) product.setPartA；(4) product.setPartB；(5) builder.buildPartA() 或 builder.buildPartB()" }
      ],
      "answerText": "两个接口方法声明、两处 setPart、一处 buildPart 调用。",
      "explanation": "Java 版接口只声明签名；具体构建器调用 Product 的 setPart 装配；Director.construct 通过接口调用构建步骤。",
      "group": 1, "blank": 0, "verified": "single-source", "note": "官方解析第（4）空印为 product.setPartA，按代码上下文与 C++ 版对应为 setPartB；标注待核。"
    }
  ]);
})(window.RK);
