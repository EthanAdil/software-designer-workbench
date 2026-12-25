/* ==========================================================================
 * r-2021-11-af.js —— 2021 年下半年 下午卷（应用技术）真题：只读归档
 * 来源：docs/真题/2009-2023真题答案解析/2021年11月软件设计师下午真题及答案解析.pdf
 * 试题二 ER 图解析页带手写批注，暂不入库；原卷无试题五，照实登记。
 * ========================================================================== */
(function (RK) {
  'use strict';

  RK.real.registerPaper({
    "key": "2021-11-af",
    "year": 2021,
    "half": "下半年",
    "label": "2021 年下半年 · 下午卷",
    "exam": "软件设计师（中级）· 下午卷（应用技术）",
    "paperType": "afternoon",
    "total": 6,
    "included": 4,
    "absent": "试题二：解析页 ER 图带手写批注，暂不入库；试题五：本地原卷未包含。",
    "source": "docs/真题/2009-2023真题答案解析/2021年11月软件设计师下午真题及答案解析.pdf",
    "sourceLabel": "本地 2021 年 11 月下午真题及解析",
    "answerSource": "同一本地 PDF（卷内答案与批注）",
    "answerSourceUrl": "docs/真题/2009-2023真题答案解析/2021年11月软件设计师下午真题及答案解析.pdf",
    "explanationSource": "依据本地卷面与参考答案整理（四段自编）",
    "verified": "single-source",
    "pending": false,
    "sourceNote": "只读归档：按大题登记；配图按图号裁切自本地 PDF，见 assets/img/real/2021-11-af/。"
  });

  RK.real.register([
    {
      "id": "ZR-2021-11-AF-01",
      "paper": "2021-11-af",
      "no": 1,
      "difficulty": 3,
      "module": "software-engineering",
      "topic": "数据流图",
      "kind": "case",
      "figures": [
        { "src": "assets/img/real/2021-11-af/q1-fig1-1.webp", "alt": "图 1-1 智慧农业平台上下文数据流图，含 E1~E4", "caption": "图 1-1 上下文数据流图" },
        { "src": "assets/img/real/2021-11-af/q1-fig1-2.webp", "alt": "图 1-2 智慧农业平台 0 层数据流图，含 P1~P5、D1~D4", "caption": "图 1-2 0 层数据流图" }
      ],
      "stem": "试题一（共 15 分）\n阅读下列说明和数据流图，回答问题 1 至问题 4。\n【说明】智慧农业平台：信息维护、数据采集、数据处理、远程控制、可视化。采用结构化方法得到图 1-1 上下文数据流图和图 1-2 的 0 层数据流图。\n【问题 1】（4 分）用说明中的词语给出 E1~E4 名称。\n【问题 2】（4 分）用说明中的词语给出 D1~D4 名称。\n【问题 3】（4 分）补充图 1-2 中缺失的数据流及起点终点。\n【问题 4】（3 分）“数据处理”可分解为哪些子加工？进一步分解需注意哪三种常见错误？",
      "blanks": [
        { "id": "q1-1", "label": "问题 1 · E1~E4", "answerText": "E1 传感器；E2 农业专家；E3 农业人员；E4 控制器" },
        { "id": "q1-2", "label": "问题 2 · D1~D4", "answerText": "D1 监控处理规则表；D2 监测信息表；D3 分析结果表；D4 预测信息表" },
        { "id": "q1-3", "label": "问题 3 · 缺失数据流", "answerText": "分析结果 P3→P5；历史监测信息 D2→P3；预测信息 P3→P5；监控处理规则 D1→P4；请求 E2→P5" },
        { "id": "q1-4", "label": "问题 4 · 子加工与错误", "answerText": "子加工：监测分析实时监测信息；分析结果可视化、存储、远程控制；综合统计和预测历史监测信息；预测信息可视化、存储。注意三错误：加工有输入但无输出；加工有输出但无输入；加工输入不足以产生输出。" }
      ],
      "answerText": "E1~E4、D1~D4、5 条缺失流、数据处理子加工与三类错误。",
      "explanation": "按说明中的主动角色定外部实体、按“存储”措辞定数据存储；分层分解时每个加工须有充分输入输出。",
      "group": 1,
      "blank": 0,
      "verified": "single-source",
      "note": "答案取自本地 PDF。"
    },
    {
      "id": "ZR-2021-11-AF-03",
      "paper": "2021-11-af",
      "no": 3,
      "difficulty": 3,
      "module": "oo-uml",
      "topic": "UML 建模 · 吃金币游戏",
      "kind": "case",
      "figures": [
        { "src": "assets/img/real/2021-11-af/q3-fig3-1.webp", "alt": "图 3-1 迷宫游戏用例图，含用户、建立迷宫、操作机器人、U1~U3", "caption": "图 3-1 用例图" },
        { "src": "assets/img/real/2021-11-af/q3-fig3-2.webp", "alt": "图 3-2 迷宫游戏类图，含 C1~C8（机器人、计时器、小精灵、幽灵、传感器、迷宫）", "caption": "图 3-2 类图" }
      ],
      "stem": "试题三（共 15 分）\n阅读下列说明和 UML 图，回答问题 1 至问题 3。\n【说明】吃金币游戏：迷宫中有小精灵与幽灵，传感器探测墙与金币/幽灵，计时器支持定时事件；用户可用编辑器编写迷宫文件并导入建立自定义迷宫。图 3-1 为用例图、图 3-2 为类图。\n【问题 1】（6 分）给出 A1~A2 参与者、U1~U3 用例名及用例间关系。\n【问题 2】（5 分）给出 C1~C8 类名。\n【问题 3】（4 分）解释图中 include 与 extend 的含义。",
      "blanks": [
        { "id": "q3-1", "label": "问题 1 · 参与者/用例/关系", "answerText": "A1 用户；A2 编辑（编辑器）；U1 编写迷宫文件；U2 导入迷宫文件；U3 设置计时器；U1、U2 与建立迷宫为泛化关系；U3 与操作机器人为包含关系" },
        { "id": "q3-2", "label": "问题 2 · C1~C8", "answerText": "C1 机器人；C2 计时器；C3 小精灵；C4 幽灵；C5 传感器；C6 前向传感器；C7 近距离传感器；C8 迷宫" },
        { "id": "q3-3", "label": "问题 3 · include / extend", "answerText": "include：沿箭头方向，箭头指向的用例是上层用例，上层用例执行必然包含下层用例。extend：沿箭头相反方向，箭头指向的用例是上层用例，上层用例执行时不一定执行扩展用例。" }
      ],
      "answerText": "A1/A2、U1~U3、泛化与包含；C1~C8 类名；include/extend 语义。",
      "explanation": "参与者取系统外角色，用例取用户动作；类图按说明中的传感器、机器人、迷宫等实体映射；包含是必然复用、扩展是条件触发。",
      "group": 1,
      "blank": 0,
      "verified": "single-source",
      "note": "答案取自本地 PDF 批注。"
    },
    {
      "id": "ZR-2021-11-AF-04",
      "paper": "2021-11-af",
      "no": 4,
      "difficulty": 3,
      "module": "ds-algorithm",
      "topic": "动态规划 · 编辑距离",
      "kind": "case",
      "stem": "试题四（共 15 分）\n阅读下列说明和 C 代码，回答问题 1 至问题 3。\n【说明】编辑距离是把一个字符串变换为另一个字符串所需最小操作数（插入、删除、修改），d[i][j] 记录子问题最优解。\n【C 代码节选】for(i=0;i<=len1;i++) d[i][0]=i; for(j=0;j<=len2;j++) （1）; for(i=1;i<=len1;i++) for(j=1;j<=len2;j++) if（（2）） d[i][j]=d[i-1][j-1]; else { temp=min(d[i-1][j]+1,d[i][j-1]+1); d[i][j]=min(temp,（3）); } return （4）;\n【问题 1】（8 分）填（1）~（4）。\n【问题 2】（4 分）设计策略（5）与时间复杂度（6）。\n【问题 3】（3 分）A=CTGA、B=ACGCTA 的编辑距离（7）。",
      "blanks": [
        { "id": "q4-1", "label": "问题 1 · (1)~(4)", "answerText": "(1) d[0][j] = j；(2) str1[i-1] == str2[j-1]；(3) d[i-1][j-1] + 1；(4) d[len1][len2]" },
        { "id": "q4-2", "label": "问题 2 · 策略与复杂度", "answerText": "(5) 动态规划法；(6) O(mn)（或 O(m*n)）" },
        { "id": "q4-3", "label": "问题 3 · 编辑距离", "answerText": "(7) 4" }
      ],
      "answerText": "d[0][j]=j、字符相等判断、替换代价、d[len1][len2]；动态规划 O(mn)；编辑距离 4。",
      "explanation": "初始化首行首列为插入/删除代价；字符相同继承左上角，否则取删除、插入、替换三者最小；双层循环得 O(mn)。",
      "group": 1,
      "blank": 0,
      "verified": "single-source",
      "note": "答案取自本地 PDF。"
    },
    {
      "id": "ZR-2021-11-AF-05",
      "paper": "2021-11-af",
      "no": 5,
      "difficulty": 3,
      "module": "programming-language",
      "topic": "享元模式 · Java",
      "kind": "case",
      "figures": [
        { "src": "assets/img/real/2021-11-af/q6-fig6-1.webp", "alt": "原卷图 6-1 享元模式类图，含 PieceBoard、Piece、PiecePos、BlackPiece、WhitePiece", "caption": "原卷图 6-1 类图" }
      ],
      "stem": "试题五（共 15 分）\n阅读下列说明和 Java 代码，将应填入（n）处的字句写出。\n【说明】网络围棋用享元模式节省内存，棋子颜色与位置分离。\n【Java 代码节选】abstract class Piece{ protected PieceColor m_color; protected PiecePos m_pos; public Piece(...); （1）; } class PieceBoard{ private static final ArrayList<（2）> m_arrayPiece = new ArrayList(); public void SetPiece(PieceColor color, PiecePos pos){ （3） piece=null; if(color==BLACK){ piece=new BlackPiece(color,pos); （4）; } else { piece=new WhitePiece(color,pos); （5）; } m_arrayPiece.add(piece); } }\n【问题】填（1）~（5）。",
      "blanks": [
        { "id": "q5-1", "label": "(1)~(3)", "answerText": "(1) public abstract void draw()；(2) Piece；(3) Piece" },
        { "id": "q5-2", "label": "(4)~(5)", "answerText": "(4) piece.draw()；(5) piece.draw()" }
      ],
      "answerText": "public abstract void draw()；Piece；Piece；两处 piece.draw()。",
      "explanation": "享元模式中 Piece 为抽象享元，声明 draw；棋盘用 List<Piece> 保存具体棋子，落子后调用 draw 显示。",
      "group": 1,
      "blank": 0,
      "verified": "single-source",
      "note": "原卷无试题五，照实登记；原卷图 6-1 已裁切挂载。"
    }
  ]);
})(window.RK);
