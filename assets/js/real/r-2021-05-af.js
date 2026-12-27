/* ==========================================================================
 * r-2021-05-af.js —— 2021 年上半年 下午卷（应用技术）真题：只读归档
 * 来源：docs/真题/2009-2023真题答案解析/2021年05月软件设计师下午真题及答案解析.pdf
 * 部分答案以图片批注形式存在，经 pypdfium2 渲染后目视转写；原卷无试题五，照实登记。
 * ========================================================================== */
(function (RK) {
  'use strict';

  RK.real.registerPaper({
    "key": "2021-05-af",
    "year": 2021,
    "half": "上半年",
    "label": "2021 年上半年 · 下午卷",
    "exam": "软件设计师（中级）· 下午卷（应用技术）",
    "paperType": "afternoon",
    "total": 6,
    "included": 5,
    "absent": "试题五：本地原卷未包含（仅试题六），不补造。",
    "source": "docs/真题/2009-2023真题答案解析/2021年05月软件设计师下午真题及答案解析.pdf",
    "sourceLabel": "本地 2021 年 05 月下午真题及解析",
    "answerSource": "同一本地 PDF（卷内批注答案）",
    "answerSourceUrl": "docs/真题/2009-2023真题答案解析/2021年05月软件设计师下午真题及答案解析.pdf",
    "explanationSource": "依据本地卷面与参考答案整理（四段自编）",
    "verified": "single-source",
    "pending": false,
    "sourceNote": "只读归档：按大题登记，空位与参考答案仅作展示；配图见原卷，尚未入库。"
  });

  RK.real.register([
    {
      "id": "ZR-2021-05-AF-01",
      "paper": "2021-05-af",
      "no": 1,
      "difficulty": 3,
      "module": "software-engineering",
      "topic": "数据流图",
      "kind": "case",
      "figures": [
        { "src": "assets/img/real/2021-05-af/q1-fig1-1.webp", "alt": "图 1-1 无人值守停车系统上下文数据流图，含 E1~E5", "caption": "图 1-1 上下文数据流图" },
        { "src": "assets/img/real/2021-05-af/q1-fig1-2.webp", "alt": "图 1-2 无人值守停车系统 0 层数据流图，含 P1~P6、D1~D3", "caption": "图 1-2 0 层数据流图" }
      ],
      "stem": "试题一（共 15 分）\n阅读下列说明和数据流图，回答问题 1 至问题 4。\n【说明】无人值守停车系统：信息维护、会员注册（手机号、车牌号、充值、支付授权）、车牌识别与道闸控制、计费（会员余额/授权账号支付、临时停车扫码支付）、道闸控制（正常放行则记录入场或更新出库，异常则告警）。采用结构化方法得到图 1-1 上下文图与图 1-2 的 0 层图（图见原卷）。\n【问题 1】（5 分）给出实体 E1~E5 名称。\n【问题 2】（3 分）给出数据存储 D1~D3 名称。\n【问题 3】（4 分）补充缺失数据流及起点终点。\n【问题 4】（3 分）用结构化语言描述“道闸控制”的加工逻辑。",
      "blanks": [
        { "id": "q1-1", "label": "问题 1 · E1~E5", "answerText": "E1 车辆；E2 车主；E3 支付系统；E4 管理人员；E5 道闸控制系统" },
        { "id": "q1-2", "label": "问题 2 · D1~D3", "answerText": "D1 停车记录表；D2 会员信息表；D3 基础信息表" },
        { "id": "q1-3", "label": "问题 3 · 缺失数据流", "answerText": "道闸控制请求：P1→P5；计费规则：D3→P3；更新余额：P3→D2；修改空余车位数：P5→D3" },
        { "id": "q1-4", "label": "问题 4 · 结构化语言", "answerText": "收到道闸控制请求；IF 道闸执行状态为正常放行 THEN IF 入场车辆 THEN 将车牌号及入场时间存入停车记录、修改空余车位数 ELSE 更新停车状态、修改空余车位数；ELSE 向管理人员发送异常告警信息；ENDIF" }
      ],
      "answerText": "E1~E5、D1~D3、4 条缺失流、道闸控制结构化描述。",
      "explanation": "按说明中的交互对象定实体、按“系统存储”定数据存储；缺流由加工输入反推；道闸控制是两层 IF 判定。",
      "group": 1,
      "blank": 0,
      "verified": "single-source",
      "note": "答案取自卷内批注。"
    },
    {
      "id": "ZR-2021-05-AF-02",
      "paper": "2021-05-af",
      "no": 2,
      "difficulty": 3,
      "module": "database",
      "topic": "数据库设计",
      "kind": "case",
      "figures": [
        { "src": "assets/img/real/2021-05-af/q2-fig2-1.webp", "alt": "图 2-1 社区蔬菜团购网站实体联系图", "caption": "图 2-1 实体联系图" }
      ],
      "stem": "试题二（共 15 分）\n阅读下列说明，回答问题 1 至问题 3。\n【说明】社区蔬菜团购网站：供应商、团购点、客户（可在不同团购点下单，不直接与供应商联系）、订单（订单编号、团购点编号、客户电话、订单内容、日期）。\n【逻辑结构设计】供货（供货商编号，（a））；订单（订单编号，团购点编号，订单内容，日期，（b））。\n【问题 1】（6 分）补充图 2-1 实体联系图。\n【问题 2】（4 分）补（a）（b）及完整性约束。\n【问题 3】（5 分）增加“快递”实体及客户—快递“收取”联系，给出关系模式。",
      "blanks": [
        { "id": "q2-1", "label": "问题 1 · ER 补充（待核）", "answerText": "按解析图批注：蔬菜供应商—社区团购点“供货”联系为 *:*；社区团购点—客户之间的“订单”联系标注团购点端 *、客户端 1（图示标注，待核）" },
        { "id": "q2-2", "label": "问题 2 · (a)(b) 与约束", "answerText": "(a) 团购点编号；(b) 客户电话。供货主键（供货商编号，团购点编号），外键供货商编号、团购点编号；订单主键订单编号，外键团购点编号、客户电话" },
        { "id": "q2-3", "label": "问题 3 · 快递实体", "answerText": "新增“快递”实体及客户—快递“收取”联系（客户端 1、快递端 *）；快递（快递编号，客户电话，日期）。" }
      ],
      "answerText": "(a) 团购点编号、(b) 客户电话及 PK/FK；新增快递实体与收取联系。",
      "explanation": "多对多供货须以两端码联合主键；订单由团购点与客户共同定位，两端码作外键；代收快递是多值联系，独立成实体。",
      "group": 1,
      "blank": 0,
      "verified": "single-source",
      "note": "问题 1、3 的基数为解析图片手写标注，照录并标「待核」。"
    },
    {
      "id": "ZR-2021-05-AF-03",
      "paper": "2021-05-af",
      "no": 3,
      "difficulty": 3,
      "module": "oo-uml",
      "topic": "UML 建模 · 用例关系",
      "kind": "case",
      "stem": "试题三（共 15 分）\n阅读下列说明和 UML 图，回答问题 1 至问题 3。\n【说明】中医医院线上抓药 APP：患者扫码注册并凭病历号获取信息；登录；确认处方（选处方与数量、是否煎制、自取或送药上门、微信/支付宝支付）；药师处理处方并煎制；快递人员派送、患者凭验证码收货。\n【问题 1】（7 分）给出 A1~A3 参与者与 U1~U4 用例名。\n【问题 2】（5 分）给出 C1~C5 类名。\n【问题 3】（3 分）解释 include、extend、generalize 关系内涵。",
      "blanks": [
        { "id": "q3-1", "label": "问题 1 · A1~A3 / U1~U4", "answerText": "A1 患者；A2 快递人员；A3 药师。U1 确认处方；U2 支付方式；U3 微信；U4 支付宝（U3 与 U4 可以互换）" },
        { "id": "q3-2", "label": "问题 2 · C1~C5", "answerText": "C1 支付方式；C2 微信；C3 支付宝（C2 与 C3 可以互换）；C4 处方；C5 药品" },
        { "id": "q3-3", "label": "问题 3 · 三种关系", "answerText": "include：一个用例包含另一个用例，基本用例执行时被包含用例一定会执行，虚线箭头由基本用例指向被包含用例，标 <<include>>。extend：用例执行时可能出现特殊情况或可选情况而执行扩展用例，虚线箭头由扩展用例指向基本用例，标 <<extend>>。generalize：父用例泛化子用例，子用例继承父用例全部属性和行为，父用例出现的地方子用例都可替换。" }
      ],
      "answerText": "A1~A3、U1~U4；C1~C5；include/extend/generalize 语义。",
      "explanation": "参与者从系统外部角色抽取，用例和类取说明中的名词动词；三种关系分别对应必然复用、条件扩展与父子替换。",
      "group": 1,
      "blank": 0,
      "verified": "single-source",
      "note": "U3/U4、C2/C3 可互换；答案来自解析图片批注。"
    },
    {
      "id": "ZR-2021-05-AF-04",
      "paper": "2021-05-af",
      "no": 4,
      "difficulty": 3,
      "module": "ds-algorithm",
      "topic": "动态规划 · 凸多边形三角剖分",
      "kind": "case",
      "stem": "试题四（共 15 分）\n阅读下列说明和 C 代码，回答问题 1 至问题 2。\n【说明】凸多边形最优三角剖分：m[i][j] 为 V_{i-1}..V_j 的最优剖分权值，S[i][j] 记录 k 值；m[i][j]=min(m[i][k]+m[k+1][j]+W(V_{i-1}V_kV_j))。\n【C 代码节选】for(r=2;（1）;r++){ for(i=1;i<=N-r+1;i++){ （2）; m[i][j]=m[i][j]+m[i+1][j]+get_triangle_weight(i-1,i,j); S[i][j]=i; for(k=j+1;k<j;k++){ temp=m[i][k]+m[k+1][j]+get_triangle_weight(i-1,k,j); if(（3）){ m[i][j]=temp; S[i][j]=k; } } } } print_triangle 中递归 print_triangle(（4）)。\n【问题 1】（8 分）填（1）~（4）。\n【问题 2】（7 分）设计策略、时间复杂度（6）与空间复杂度（7）。",
      "blanks": [
        { "id": "q4-1", "label": "问题 1 · (1)~(4)", "answerText": "(1) i <= N；(2) j = i + r - 1；(3) temp < m[i][j]；(4) S[i][j] + 1, j" },
        { "id": "q4-2", "label": "问题 2 · 策略与复杂度", "answerText": "(5) 动态规划；(6) O(n^3)；(7) O(n^2)" }
      ],
      "answerText": "i<=N、j=i+r-1、temp<m[i][j]、S[i][j]+1 j；动态规划，O(n^3)/O(n^2)。",
      "explanation": "按子问题规模 r 自底向上枚举区间，区间内枚举断点 k 取最小权值；状态 m 为二维表占 O(n^2)，三重循环得 O(n^3)。",
      "group": 1,
      "blank": 0,
      "verified": "single-source",
      "note": "解析代码印刷有 k<=N-r+1 等笔误，答案按卷内批注照录。"
    },
    {
      "id": "ZR-2021-05-AF-05",
      "paper": "2021-05-af",
      "no": 5,
      "difficulty": 3,
      "module": "programming-language",
      "topic": "组合模式 · Java",
      "kind": "case",
      "stem": "试题五（共 15 分）\n阅读下列说明和 Java 代码，将应填入（n）处的字句写出。\n【说明】用组合（Composite）模式实现层叠菜单，菜单项 MenuItem 与子菜单 Menu 统一继承 MenuComponent。\n【代码节选】abstract class MenuComponent{ (1) String name; public void printName(){...} public (2); public abstract boolean removeMenuElement(MenuComponent element); public (3); } class Menu extends MenuComponent{ private (4); public Menu(String name){ this.elementList = new ArrayList<MenuComponent>(); } ... } main 中 MenuComponent mainMenu=new Menu(\"Insert\"); MenuComponent subMenu=new Menu(\"Chart\"); MenuComponent element=new MenuItem(\"On This Sheet\"); (5); subMenu.addMenuElement(element);\n【问题】填（1）~（5）。",
      "blanks": [
        { "id": "q5-1", "label": "(1)~(3)", "answerText": "(1) protected；(2) abstract boolean addMenuElement(MenuComponent element)；(3) abstract List<MenuComponent> getElement()" },
        { "id": "q5-2", "label": "(4)~(5)", "answerText": "(4) List<MenuComponent> elementsList；(5) mainMenu.addMenuElement(subMenu)" }
      ],
      "answerText": "protected；两个抽象方法声明；List<MenuComponent> elementsList；mainMenu.addMenuElement(subMenu)。",
      "explanation": "组合模式把叶子与容器统一到抽象构件；抽象方法声明增删与取子元素，容器实现时持有 List；main 把子菜单挂到主菜单。",
      "group": 1,
      "blank": 0,
      "verified": "single-source",
      "note": "原卷无试题五，照实登记，不补造。"
    }
  ]);
})(window.RK);
