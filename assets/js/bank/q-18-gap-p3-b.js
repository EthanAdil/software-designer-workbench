/* P3 长尾缺口考点自编题 —— 75 题（ds-algorithm 43 / programming-language 32）
 * topic 与真题 module|topic 原文一致，按清单顺序编号 GP-170 ~ GP-244。
 * 答案位置按 0/1/2/3 循环；难度 1/2/3 = 20/38/17；不使用「概念」「记忆」标签。 */
(function (RK) {
  RK.registerQuestions([
    {
      id: 'GP-170', module: 'programming-language', topic: '编程语言范式·函数式', difficulty: 2, points: ['programming-language|语言基础'],
      stem: '函数式程序设计语言的主要特征是（ ）。',
      options: ['以纯函数求值作为主要计算方式，避免副作用和可变状态', '通过赋值语句顺序修改存储单元完成计算', '必须借助指针显式完成存储管理', '只能以类和对象作为程序组织的基本单位'],
      answer: 0,
      explanation: '函数式语言把计算看成数学函数的求值，强调纯函数、引用透明和无副作用，常用递归和高阶函数；以赋值修改状态是命令式语言的特征，显式指针管理多见于 C/C++，以类对象组织程序则是面向对象语言的特点。',
      tags: ['理解']
    },
    {
      id: 'GP-171', module: 'programming-language', topic: '程序翻译·编译与解释', difficulty: 1, points: ['programming-language|编译过程'],
      stem: '关于编译程序与解释程序的区别，正确的是（ ）。',
      options: ['编译程序逐句翻译并立即执行，不生成目标代码', '编译程序先产生目标代码再执行，解释程序逐句分析并直接执行源程序', '解释程序生成的目标代码运行效率通常高于编译程序', '两者都不会对源程序进行语法检查'],
      answer: 1,
      explanation: '编译方式先翻译生成等价的目标程序再运行，解释方式逐条读取源程序、边解释边执行且不产生独立目标代码；解释执行通常更慢，二者都要先做词法和语法分析。',
      tags: ['理解']
    },
    {
      id: 'GP-172', module: 'programming-language', topic: '表达式·后缀式与语法树', difficulty: 2, points: ['programming-language|表达式与程序结构'],
      stem: '表达式 a+b*(c-d) 的后缀式（逆波兰式）是（ ）。',
      options: ['abcd+-*', 'ab+cd-*', 'abcd-*+', 'abcd*-+'],
      answer: 2,
      explanation: '按优先级先算 c-d 得 cd-，再与 b 相乘得 bcd-*，最后与 a 相加得 abcd-*+；abcd+-* 把加号放到了减法之前，ab+cd-* 表示 (a+b)*(c-d)，abcd*-+ 把减号放到了乘法之后，均与原式不符。',
      tags: ['计算', '算法']
    },
    {
      id: 'GP-173', module: 'programming-language', topic: '上下文无关文法', difficulty: 2, points: ['programming-language|文法与自动机'],
      stem: '关于上下文无关文法的描述，正确的是（ ）。',
      options: ['每个产生式左部必须是终结符', '产生式左部只能是单个非终结符，右部也只能是单个非终结符', '它不能描述程序设计语言中的嵌套括号结构', '每个产生式形如 A→α，其中 A 是非终结符，α 是终结符与非终结符组成的串'],
      answer: 3,
      explanation: '上下文无关文法的产生式左部必须是单个非终结符，右部可以是终结符和非终结符组成的任意串；左部为终结符不构成产生式，右部限于单个非终结符过于严格，括号匹配这类嵌套结构恰是上下文无关文法擅长描述的。',
      tags: ['必背', '理解']
    },
    {
      id: 'GP-174', module: 'programming-language', topic: '语法制导翻译', difficulty: 3, points: ['programming-language|编译过程'],
      stem: '语法制导翻译的基本思想是（ ）。',
      options: ['在文法产生式上附加语义动作或属性计算规则，随语法分析完成语义处理', '先生成目标代码，再反向推导源程序的语法结构', '仅依据词法单元的类型直接生成机器指令', '把源程序翻译成另一种高级语言后再重新编译'],
      answer: 0,
      explanation: '语法制导翻译把语义规则与产生式关联，在归约或推导时计算属性并执行语义动作，常用于生成中间代码；先代码再推语法不可行，仅凭词法单元无法完成语义处理，翻译成高级语言属于另一种转换方式而非语法制导本身。',
      tags: ['理解']
    },
    {
      id: 'GP-175', module: 'ds-algorithm', topic: '二叉树顺序存储', difficulty: 1, points: ['ds-algorithm|树与二叉树'],
      stem: '将一棵完全二叉树按层序从上到下、每层从左到右依次存入数组，下标从 1 开始，则下标为 i 的结点其左孩子下标是（ ）。',
      options: ['i/2（向下取整）', '2i', '2i+1', 'i+1'],
      answer: 1,
      explanation: '下标从 1 开始时，结点 i 的双亲为 ⌊i/2⌋，左孩子为 2i，右孩子为 2i+1；若下标从 0 开始则左右孩子分别为 2i+1 和 2i+2。i/2 是求双亲，i+1 只是层序相邻而非孩子关系。',
      tags: ['计算', '理解']
    },
    {
      id: 'GP-176', module: 'ds-algorithm', topic: '哈希表·冲突', difficulty: 1, points: ['ds-algorithm|查找'],
      stem: '哈希表处理冲突时，采用链地址法的基本做法是（ ）。',
      options: ['把冲突元素顺序存入表的下一个空槽位', '用另一个哈希函数重新计算地址直到空位', '把哈希地址相同的元素组织成一个链表挂在表项下', '把冲突元素直接丢弃并重新构造哈希表'],
      answer: 2,
      explanation: '链地址法将同一哈希地址的元素放入同一单链表，表项中存放链表头指针；顺序探查空槽是线性探测法，用另一个函数重算是再哈希法，丢弃元素会造成数据丢失，都不是链地址法。',
      tags: ['高频', '易错']
    },
    {
      id: 'GP-177', module: 'ds-algorithm', topic: '算法复杂度', difficulty: 3, points: ['ds-algorithm|算法设计与复杂度'],
      stem: '某算法的时间复杂度递推式为 T(n)=2T(n/2)+n，则 T(n) 的渐进复杂度是（ ）。',
      options: ['O(log n)', 'O(n)', 'O(n²)', 'O(n log n)'],
      answer: 3,
      explanation: '由主定理，a=2、b=2，log₂2=1，与 f(n)=n 同阶，属于第二种情形，T(n)=Θ(n log n)；O(log n) 是二分查找量级，O(n) 忽略了递归树每层的求和，O(n²) 高估了增长速率。',
      tags: ['计算', '算法']
    },
    {
      id: 'GP-178', module: 'programming-language', topic: '表达式求值·短路', difficulty: 1, points: ['programming-language|表达式与程序结构'],
      stem: '在支持短路求值的语言中，表达式 (x != 0) && (y / x > 1) 当 x 为 0 时（ ）。',
      options: ['整个表达式为假，且不会再计算 y/x', '会先计算 y/x 并引发除零错误', '整个表达式为真', '仅计算 y/x，跳过 x != 0 的判断'],
      answer: 0,
      explanation: '逻辑与采用短路规则：左操作数为假时结果必为假，右操作数不再求值，因此 x 为 0 时不会执行除法，避免除零错误；只有左操作数为真时才继续计算右操作数。',
      tags: ['易错', '理解']
    },
    {
      id: 'GP-179', module: 'programming-language', topic: '表达式·语法树', difficulty: 2, points: ['programming-language|表达式与程序结构'],
      stem: '表达式 a*(b+c)-d 的语法树中，根结点对应的运算符是（ ）。',
      options: ['*', '-', '+', 'd'],
      answer: 1,
      explanation: '语法树按运算的优先级与结合性构造，优先级最低且最后执行的顶层运算作为根结点；该式先算 b+c，再与 a 相乘，最后减 d，因此根是减号，乘号是左子树的根，加号位于更内层，d 是操作数叶子结点。',
      tags: ['理解', '算法']
    },
    {
      id: 'GP-180', module: 'programming-language', topic: '类型转换', difficulty: 2, points: ['programming-language|语言基础'],
      stem: '在 C 语言中，表达式 5 / 2 + 5 % 2 的值（假定均为 int 运算）是（ ）。',
      options: ['1', '2', '3', '4'],
      answer: 2,
      explanation: '两个整型相除执行整除，5/2 得 2；取余运算 5%2 得 1，二者相加为 3；若误把除法当成实数除法就会得到带小数的结果，其余数值也不符合整除与取余的组合。',
      tags: ['易错', '计算']
    },
    {
      id: 'GP-181', module: 'programming-language', topic: '程序设计语言成分', difficulty: 1, points: ['programming-language|语言基础'],
      stem: '程序设计语言的成分通常包括（ ）。',
      options: ['仅有数据成分和运算成分', '仅有控制成分和传输成分', '数据成分、运算成分和控制成分，不包括任何其它成分', '数据成分、运算成分、控制成分和传输成分'],
      answer: 3,
      explanation: '一般把程序设计语言划分为数据成分、运算成分、控制成分和传输成分四类；数据成分描述数据类型与对象，运算成分描述允许的操作，控制成分描述执行顺序，传输成分描述输入输出，缺一不可。',
      tags: ['理解']
    },
    {
      id: 'GP-182', module: 'programming-language', topic: '编译过程·词法分析', difficulty: 1, points: ['programming-language|编译过程'],
      stem: '编译程序进行词法分析时，其主要任务是（ ）。',
      options: ['从左到右扫描源程序，识别出一个个单词（token）并报告词法错误', '分析句子的语法结构并生成语法树', '检查类型是否匹配并生成目标代码', '对中间代码进行优化'],
      answer: 0,
      explanation: '词法分析读入字符流，按构词规则识别关键字、标识符、常数和运算符等单词并输出 token 序列，同时可发现非法字符；识别语法结构是语法分析的任务，类型检查属于语义分析，优化在中间代码阶段进行。',
      tags: ['必背', '理解']
    },
    {
      id: 'GP-183', module: 'ds-algorithm', topic: '二叉树计数', difficulty: 3, points: ['ds-algorithm|树与二叉树'],
      stem: '高度为 h（根为第 1 层）的二叉树最多包含的结点数是（ ）。',
      options: ['2^(h-1)', '2^h - 1', '2h - 1', '2^(h-1) - 1'],
      answer: 1,
      explanation: '满二叉树在每一层都达到最大结点数，第 i 层有 2^(i-1) 个结点，前 h 层求和得 2^h-1；2^(h-1) 只是最后一层的最大结点数，2h-1 是按单链形状的错误估计，2^(h-1)-1 少算了最后一层。',
      tags: ['计算', '算法']
    },
    {
      id: 'GP-184', module: 'ds-algorithm', topic: '散列表·冲突处理', difficulty: 2, points: ['ds-algorithm|查找'],
      stem: '采用线性探测法解决散列表冲突时，查找一个关键字的过程可能（ ）。',
      options: ['完全不需要比较关键字', '只比较一次就必然找到', '沿探测序列逐个比较，遇到空位置即可判定查找失败', '必须遍历整个散列表才能判定失败'],
      answer: 2,
      explanation: '线性探测把冲突元素顺次放入后继槽位，查找时沿同一探测序列逐个比较关键字，遇到从未被占用过的空槽即可判定不存在；仅比较一次不能覆盖冲突情形，而空槽可提前终止查找，因此不必遍历全表。',
      tags: ['易错', '理解']
    },
    {
      id: 'GP-185', module: 'ds-algorithm', topic: '动态规划·设计策略', difficulty: 2, points: ['ds-algorithm|算法设计与复杂度'],
      stem: '动态规划算法与分治法相比，最关键的区别是（ ）。',
      options: ['动态规划只能用于排序问题', '动态规划不使用递归', '分治法必须保存所有子问题的解', '动态规划保存重叠子问题的解以避免重复计算'],
      answer: 3,
      explanation: '动态规划适用于子问题重叠的场景，用表格记录已求解子问题的结果，以空间换时间；分治法通常假设子问题相互独立，并不刻意保存结果。动态规划同样可用递归实现，也不限于排序问题。',
      tags: ['理解', '算法']
    },
    {
      id: 'GP-186', module: 'ds-algorithm', topic: '动态规划·时间复杂度', difficulty: 3, points: ['ds-algorithm|算法设计与复杂度'],
      stem: '用动态规划求解 n 个物品的 0/1 背包问题，背包容量为 W（整数），其时间复杂度为（ ）。',
      options: ['O(nW)', 'O(n log n)', 'O(2^n)', 'O(nW²)'],
      answer: 0,
      explanation: '0/1 背包的状态是前 i 个物品在容量 j 下的最大价值，共 n×W 个状态，每个状态常数时间转移，故为 O(nW)；O(2^n) 是朴素枚举所有物品子集的做法，O(n log n) 与容量无关，O(nW²) 多乘了一个容量因子。',
      tags: ['计算', '算法']
    },
    {
      id: 'GP-187', module: 'ds-algorithm', topic: '动态规划·空间复杂度', difficulty: 2, points: ['ds-algorithm|算法设计与复杂度'],
      stem: '0/1 背包问题用一维数组优化后，若 W 为背包容量，其空间复杂度可降为（ ）。',
      options: ['O(1)', 'O(W)', 'O(n)', 'O(nW)'],
      answer: 1,
      explanation: '每个物品只依赖上一轮容量更小的状态，用长度为 W+1 的一维数组并按容量逆序更新即可，空间为 O(W)；O(1) 无法保存各容量状态，O(n) 与容量无关，O(nW) 是未优化的二维表。',
      tags: ['计算', '算法']
    },
    {
      id: 'GP-188', module: 'ds-algorithm', topic: '矩阵连乘·最优顺序', difficulty: 3, points: ['ds-algorithm|算法设计与复杂度'],
      stem: '矩阵 A1(10×100)、A2(100×5)、A3(5×50) 连乘，采用最优加括号方式所需数乘次数最少为（ ）。',
      options: ['2500', '5000', '7500', '75000'],
      answer: 2,
      explanation: '先算 A1A2 需 10×100×5=5000 次数乘，所得 10×5 矩阵再乘 A3 需 10×5×50=2500 次，合计 7500；若先算 A2A3 则需 25000+50000=75000，5000 和 2500 都只是其中一步的开销。',
      tags: ['计算', '算法']
    },
    {
      id: 'GP-189', module: 'programming-language', topic: '后缀式', difficulty: 2, points: ['programming-language|表达式与程序结构'],
      stem: '用栈求后缀式 3 4 + 5 * 的值，最终栈顶结果是（ ）。',
      options: ['12', '23', '27', '35'],
      answer: 3,
      explanation: '依次压入 3、4，遇加号弹出 4 和 3 相加得 7 压回，再压入 5，遇乘号弹出 5 和 7 相乘得 35；12 和 23 是把运算符误作数字拼接，27 来自错误的运算次序。',
      tags: ['计算', '算法']
    },
    {
      id: 'GP-190', module: 'ds-algorithm', topic: '渐进复杂度比较', difficulty: 2, points: ['ds-algorithm|算法设计与复杂度'],
      stem: '当 n 充分大时，下列复杂度由低到高排列正确的是（ ）。',
      options: ['O(log n) < O(n) < O(n log n) < O(n²)', 'O(n) < O(log n) < O(n²) < O(n log n)', 'O(n log n) < O(n) < O(log n) < O(n²)', 'O(n²) < O(n log n) < O(n) < O(log n)'],
      answer: 0,
      explanation: '对数增长慢于线性，n log n 比 n 多一个对数因子但慢于平方，故顺序为 O(log n)、O(n)、O(n log n)、O(n²)；其它排列都把对数或线性放到了更高的量级。',
      tags: ['计算', '必背']
    },
    {
      id: 'GP-191', module: 'ds-algorithm', topic: '后缀式', difficulty: 1, points: ['ds-algorithm|线性结构'],
      stem: '将中缀表达式 a+b*c 转换为后缀式时，需要使用栈来保存（ ）。',
      options: ['操作数', '运算符', '最终结果', '括号中的操作数'],
      answer: 1,
      explanation: '中缀转后缀时，操作数直接输出，运算符按优先级压入栈中，遇到更低优先级运算符或右括号时出栈输出；栈不用于长期保存操作数或最终结果。',
      tags: ['理解', '算法']
    },
    {
      id: 'GP-192', module: 'programming-language', topic: '编译阶段与类型检查', difficulty: 2, points: ['programming-language|编译过程'],
      stem: '编译过程中，类型检查通常属于（ ）。',
      options: ['词法分析阶段', '语法分析阶段', '语义分析阶段', '目标代码生成阶段'],
      answer: 2,
      explanation: '类型检查需要理解标识符的含义与运算的语义约束，属于语义分析；词法分析只识别单词，语法分析只检查形式结构，代码生成已在处理目标机器指令。',
      tags: ['易错', '理解']
    },
    {
      id: 'GP-193', module: 'programming-language', topic: 'Java 语言特征', difficulty: 2, points: ['programming-language|语言基础'],
      stem: '关于 Java 语言特征的描述，正确的是（ ）。',
      options: ['Java 源程序编译后直接生成特定机器的可执行文件', 'Java 不支持异常处理机制', 'Java 中基本数据类型与引用类型完全相同', 'Java 通过虚拟机执行字节码，具有较好的平台无关性'],
      answer: 3,
      explanation: 'Java 源程序编译生成与平台无关的字节码，由 Java 虚拟机解释或即时编译执行；它提供异常处理机制，并区分 int 等基本类型与对象引用类型。',
      tags: ['理解']
    },
    {
      id: 'GP-194', module: 'programming-language', topic: '语法树·上下文无关文法', difficulty: 2, points: ['programming-language|文法与自动机'],
      stem: '对文法 E→E+T|T，T→T*F|F，F→(E)|id，串 id+id*id 进行推导时，首先被替换的非终结符是（ ）。',
      options: ['E', 'T', 'F', 'id'],
      answer: 0,
      explanation: '从开始符号 E 出发进行最左或最右推导时，第一步只能替换开始符号 E，例如 E⇒E+T⇒T+T⇒F+T⇒id+T；T 和 F 在后续步骤才出现，id 是终结符不能被替换。',
      tags: ['理解', '算法']
    },
    {
      id: 'GP-195', module: 'ds-algorithm', topic: '栈与队列', difficulty: 1, points: ['ds-algorithm|线性结构'],
      stem: '栈和队列的主要区别在于（ ）。',
      options: ['栈只能存整数，队列只能存字符', '栈按后进先出访问元素，队列按先进先出访问元素', '栈必须用链表实现，队列必须用数组实现', '队列不允许插入元素'],
      answer: 1,
      explanation: '栈的插入与删除都在栈顶进行，呈现后进先出；队列在队尾插入、队头删除，呈现先进先出。二者都可用数组或链表实现，也都能插入元素，与元素类型无关。',
      tags: ['必背', '理解']
    },
    {
      id: 'GP-196', module: 'ds-algorithm', topic: '稀疏矩阵', difficulty: 2, points: ['ds-algorithm|线性结构'],
      stem: '对稀疏矩阵采用三元组顺序表存储时，每个非零元素通常记录（ ）。',
      options: ['元素的值和所在行的行号', '元素的值和所在列的列号', '元素的值及其行号、列号', '矩阵的行数和列数'],
      answer: 2,
      explanation: '三元组表用（行号，列号，值）描述每个非零元素，配合矩阵总行数、列数和非零元个数即可还原矩阵；只记行号或只记列号都无法定位元素，矩阵规模信息是整张表的公共参数而非单个元素的记录。',
      tags: ['理解', '计算']
    },
    {
      id: 'GP-197', module: 'ds-algorithm', topic: '哈希查找', difficulty: 2, points: ['ds-algorithm|查找'],
      stem: '散列表的装填因子定义为（ ）。',
      options: ['表中已填元素个数与表长之比再乘以表长', '哈希函数的个数与表长之比', '冲突次数与查找次数之比', '表中元素个数与散列表长度之比'],
      answer: 3,
      explanation: '装填因子等于表中记录数除以表长，反映表的拥挤程度，取值越大冲突概率越高，采用线性探测时通常控制在 0.7 左右；哈希函数个数和冲突次数之比都不是装填因子的定义。',
      tags: ['高频', '计算']
    },
    {
      id: 'GP-198', module: 'ds-algorithm', topic: '排序算法', difficulty: 1, points: ['ds-algorithm|排序'],
      stem: '下列排序算法中，平均时间复杂度为 O(n log n) 且是稳定排序的是（ ）。',
      options: ['归并排序', '快速排序', '堆排序', '简单选择排序'],
      answer: 0,
      explanation: '归并排序始终按分治合并，时间复杂度 O(n log n)，合并时遇相等元素优先取左侧，因而稳定；快速排序平均 O(n log n) 但不稳定，堆排序 O(n log n) 也不稳定，简单选择排序为 O(n²)。',
      tags: ['必背', '理解']
    },
    {
      id: 'GP-199', module: 'ds-algorithm', topic: '分治法复杂度', difficulty: 2, points: ['ds-algorithm|算法设计与复杂度'],
      stem: '二分查找的递推式为 T(n)=T(n/2)+O(1)，其时间复杂度为（ ）。',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
      answer: 1,
      explanation: '每次比较后问题规模减半，共可执行 log₂n 次，故为 O(log n)；O(1) 忽略了递归层数，O(n) 相当于顺序查找，O(n log n) 多算了一个 n 因子。',
      tags: ['计算', '算法']
    },
    {
      id: 'GP-200', module: 'ds-algorithm', topic: '动态规划', difficulty: 2, points: ['ds-algorithm|算法设计与复杂度'],
      stem: '动态规划算法能够显著降低时间开销，主要依赖于问题的（ ）。',
      options: ['子问题相互独立且互不相同', '最优子结构但子问题互不相同', '最优子结构与重叠子问题', '解空间呈树形且无需保存中间结果'],
      answer: 2,
      explanation: '动态规划适用条件是最优子结构和子问题重叠：通过记录重复出现的子问题答案避免重复求解；若子问题互不重叠，分治更合适；只强调最优子结构不足以体现表格化记录的意义。',
      tags: ['算法', '易错']
    },
    {
      id: 'GP-201', module: 'ds-algorithm', topic: '分支限界法', difficulty: 3, points: ['ds-algorithm|算法设计与复杂度'],
      stem: '分支限界法与回溯法的主要区别是（ ）。',
      options: ['分支限界法只适用于排列问题', '回溯法必须用队列实现', '分支限界法不使用限界函数', '分支限界法常以广度优先方式扩展结点并用限界函数剪枝，回溯法多为深度优先搜索'],
      answer: 3,
      explanation: '分支限界法把活结点放入队列或优先队列，按广度优先或最小耗费优先扩展，并用上下界剪去不可能产生最优解的子树；回溯法沿一条路径深度优先搜索再回退，二者都要使用约束或限界条件，也不受问题类型限制。',
      tags: ['理解', '算法']
    },
    {
      id: 'GP-202', module: 'ds-algorithm', topic: '二叉树表示算术表达式', difficulty: 2, points: ['ds-algorithm|树与二叉树'],
      stem: '用二叉树表示算术表达式时，若某结点是二元运算符，则其左右子树分别表示（ ）。',
      options: ['该运算符的左操作数和右操作数对应的子表达式', '运算的优先级和结合性', '表达式中所有操作数之和', '该运算符的计算结果和运算符本身'],
      answer: 0,
      explanation: '表达式树中操作数作为叶子，运算符作为分支结点，左右子树分别是该运算的两个操作数或子表达式；优先级通过树的结构体现而非结点内容，结果与运算符本身不是子树的含义。',
      tags: ['理解', '算法']
    },
    {
      id: 'GP-203', module: 'programming-language', topic: '有限自动机（NFA）', difficulty: 3, points: ['programming-language|文法与自动机'],
      stem: '关于非确定有限自动机（NFA）与确定有限自动机（DFA），正确的是（ ）。',
      options: ['NFA 能识别的语言严格多于 DFA', 'NFA 与 DFA 识别的语言集合相同，NFA 可通过子集构造法转换为 DFA', 'NFA 的每个状态对同一字符只能有一个后继状态', 'DFA 允许 ε 转移而 NFA 不允许'],
      answer: 1,
      explanation: 'NFA 与 DFA 的描述能力等价，均识别正则语言，NFA 可用子集构造法化为等价 DFA；NFA 允许同一字符对应多个后继及 ε 转移，而对同一字符只有一个后继、不允许 ε 转移是 DFA 的约束。',
      tags: ['必背', '理解']
    },
    {
      id: 'GP-204', module: 'programming-language', topic: 'Python 语言特征', difficulty: 2, points: ['programming-language|语言基础'],
      stem: '关于 Python 语言特征的描述，正确的是（ ）。',
      options: ['Python 是静态强类型语言，变量声明时必须写明类型', 'Python 用花括号表示代码块，语句必须以分号结尾', 'Python 是动态类型语言，用缩进表示语句块', 'Python 不支持函数式编程特性'],
      answer: 2,
      explanation: 'Python 在运行时确定变量类型，依靠缩进划分代码块，不需要分号结尾；它同时支持 lambda、map 等函数式特性。静态类型声明和花括号分块分别属于 Java、C 一类语言的典型写法。',
      tags: ['理解']
    },
    {
      id: 'GP-205', module: 'programming-language', topic: 'Python 深度学习库', difficulty: 1, points: ['programming-language|语言基础'],
      stem: '下列 Python 库中，主要用于深度学习框架的是（ ）。',
      options: ['NumPy', 'Pandas', 'Matplotlib', 'PyTorch'],
      answer: 3,
      explanation: 'PyTorch 是主流深度学习框架，提供张量计算与自动求导；NumPy 侧重数值计算与数组，Pandas 用于数据处理与分析，Matplotlib 用于绘图可视化。',
      tags: ['必背']
    },
    {
      id: 'GP-206', module: 'ds-algorithm', topic: '共享栈', difficulty: 2, points: ['ds-algorithm|线性结构'],
      stem: '两个栈共享同一长度为 m 的顺序存储空间，栈 1 的栈底在 0 端，栈 2 的栈底在 m-1 端，则栈满的条件是（ ）。',
      options: ['top1 + 1 == top2', 'top1 == top2 + 1', 'top1 == 0 且 top2 == m-1', 'top1 - top2 == m'],
      answer: 0,
      explanation: '两栈相向增长，栈 1 指针向右、栈 2 指针向左，当两者相邻即 top1+1=top2 时空间耗尽；top1==0 且 top2==m-1 表示两栈都为空，top1-top2==m 在合法状态下不可能出现。',
      tags: ['理解', '计算']
    },
    {
      id: 'GP-207', module: 'ds-algorithm', topic: '循环队列', difficulty: 3, points: ['ds-algorithm|线性结构'],
      stem: '循环队列容量为 m，队头指针 front 指向队头元素，队尾指针 rear 指向队尾元素的下一个位置，且牺牲一个存储单元，则队列满的条件是（ ）。',
      options: ['front == rear', '(rear + 1) % m == front', 'rear - front == m', '(front + 1) % m == rear'],
      answer: 1,
      explanation: '为区分队空与队满，约定队空时 front==rear，队满时队尾的下一个位置恰为队头，即 (rear+1)%m==front；rear-front==m 在合法指针范围内不会出现，(front+1)%m==rear 只说明队列中仅有一个元素。',
      tags: ['计算', '易错']
    },
    {
      id: 'GP-208', module: 'ds-algorithm', topic: '堆的定义与判定', difficulty: 2, points: ['ds-algorithm|树与二叉树'],
      stem: '关于小根堆的描述，正确的是（ ）。',
      options: ['堆中所有结点的值按层序递增排列', '每个结点的值都严格小于其所有后代结点', '它是一棵完全二叉树，且每个结点的值不大于其左右孩子的值', '堆顶元素一定是所有元素中的最大值'],
      answer: 2,
      explanation: '小根堆首先必须是完全二叉树，且满足任意结点不大于其孩子，因此堆顶为最小值；只需满足父子关系即可推出不大于所有后代，按层序递增的要求过强且排除了相等情形，堆顶为最大值是大根堆的性质。',
      tags: ['易错', '理解']
    },
    {
      id: 'GP-209', module: 'ds-algorithm', topic: '归并排序·分治', difficulty: 2, points: ['ds-algorithm|排序'],
      stem: '归并排序采用分治策略，其中“治”这一步骤的主要工作是（ ）。',
      options: ['把数组按值大小划分为两半', '对每个元素单独排序', '在原地交换逆序元素', '将两个已排好序的子序列合并为一个有序序列'],
      answer: 3,
      explanation: '归并排序“分”是把序列从中间位置分成两半，“治”是递归排序后把两个有序子序列归并成一个有序序列；按值划分并非其划分方式，单个元素天然有序，原地交换是交换类排序的做法。',
      tags: ['算法', '理解']
    },
    {
      id: 'GP-210', module: 'ds-algorithm', topic: '归并排序·复杂度', difficulty: 2, points: ['ds-algorithm|排序'],
      stem: '对 n 个元素进行二路归并排序，其额外空间复杂度为（ ）。',
      options: ['O(n)', 'O(log n)', 'O(1)', 'O(n log n)'],
      answer: 0,
      explanation: '归并过程需要与原数组等长的辅助数组存放合并结果，故额外空间为 O(n)；递归栈深度只有 O(log n)，O(1) 是原地排序的复杂度，O(n log n) 是时间复杂度而非空间复杂度。',
      tags: ['计算', '必背']
    },
    {
      id: 'GP-211', module: 'programming-language', topic: '动态绑定', difficulty: 3, points: ['programming-language|语言基础'],
      stem: '面向对象语言中的动态绑定是指（ ）。',
      options: ['在编译时就确定调用哪个方法实现', '在运行时根据对象的实际类型决定调用哪个重写后的方法', '把不同参数个数的方法合并为一个方法', '在子类中重新定义与父类同名但参数不同的方法'],
      answer: 1,
      explanation: '动态绑定把方法调用与实际实现的关联推迟到运行时，依据接收对象的动态类型选择重写版本，是实现多态的关键；编译期确定属于静态绑定，参数个数不同的方法属于重载，重写要求与父类签名一致。',
      tags: ['易错', '理解']
    },
    {
      id: 'GP-212', module: 'programming-language', topic: 'pip 命令', difficulty: 1, points: ['programming-language|语言基础'],
      stem: '在 Python 环境中，用于安装第三方包的命令是（ ）。',
      options: ['python -m venv', 'git clone', 'pip install', 'npm install'],
      answer: 2,
      explanation: 'pip 是 Python 的包管理工具，pip install 后接包名即可从索引安装第三方库；python -m venv 用于创建虚拟环境，git clone 用于克隆代码仓库，npm install 是 Node.js 生态的包安装命令。',
      tags: ['必背']
    },
    {
      id: 'GP-213', module: 'programming-language', topic: 'Python 列表运算', difficulty: 2, points: ['programming-language|语言基础'],
      stem: '执行语句 a = [1, 2, 3] 后再执行 a.append([4, 5])，列表 a 的长度是（ ）。',
      options: ['2', '3', '5', '4'],
      answer: 3,
      explanation: 'append 把参数作为一个整体元素追加到末尾，原列表有 3 个元素，追加一个列表对象后长度为 4，内容为 [1,2,3,[4,5]]；若用 extend 才会把 4、5 拆开追加得到长度 5。',
      tags: ['计算', '易错']
    },
    {
      id: 'GP-214', module: 'programming-language', topic: 'Python 元组', difficulty: 1, points: ['programming-language|语言基础'],
      stem: '关于 Python 元组（tuple）的描述，正确的是（ ）。',
      options: ['元组创建后其元素不能被修改，但可以作为字典的键', '元组与列表完全相同，只是书写时改用圆括号', '元组只能包含数字类型的元素', '元组不能作为函数返回值'],
      answer: 0,
      explanation: '元组是不可变序列，元素可哈希时可用于字典键等需要哈希的场景；它与列表的关键差别正是不可变性，可容纳任意类型元素，也常被用来一次返回多个值。',
      tags: ['易错', '理解']
    },
    {
      id: 'GP-215', module: 'ds-algorithm', topic: '折半查找判定树', difficulty: 3, points: ['ds-algorithm|查找'],
      stem: '对长度为 11 的有序表进行折半查找，其判定树的高度（最多比较层数）为（ ）。',
      options: ['3', '4', '5', '11'],
      answer: 1,
      explanation: '折半查找判定树的高度约为 ⌊log₂n⌋+1，log₂11 介于 3 与 4 之间，取整为 3，故高为 4，最多比较 4 次；3 层最多容纳 7 个结点不足以覆盖 11 个元素，11 是顺序查找的最坏比较次数。',
      tags: ['计算', '算法']
    },
    {
      id: 'GP-216', module: 'ds-algorithm', topic: '排序稳定性', difficulty: 2, points: ['ds-algorithm|排序'],
      stem: '若排序后关键字相等的元素仍保持原来的相对次序，则称该排序算法是（ ）。',
      options: ['高效的', '内部的', '稳定的', '自适应的'],
      answer: 2,
      explanation: '稳定性指关键字相同的记录在排序前后相对次序不变，例如插入排序和归并排序是稳定的；内部排序只说明数据全在内存，高效或自适应描述的是性能特征，与相等元素的次序无关。',
      tags: ['必背', '易错']
    },
    {
      id: 'GP-217', module: 'ds-algorithm', topic: '邻接表与有向图', difficulty: 3, points: ['ds-algorithm|图'],
      stem: '对有向图采用邻接表存储时，求某顶点的入度通常需要（ ）。',
      options: ['直接读取该顶点边链表的结点个数', '遍历该顶点的边链表并对每条边计数', '把邻接表转置后直接读取顶点总数', '遍历所有顶点的边链表，统计指向该顶点的弧的数目'],
      answer: 3,
      explanation: '邻接表中每个顶点的链表只记录从它出发的弧，因此链表长度是出度；要得到入度必须扫描全部边表，统计终点为该顶点的弧，也可另建逆邻接表来加速。',
      tags: ['理解', '计算']
    },
    {
      id: 'GP-218', module: 'programming-language', topic: 'Python 异常', difficulty: 1, points: ['programming-language|语言基础'],
      stem: 'Python 中用于捕获异常并处理的关键字组合是（ ）。',
      options: ['try ... except', 'if ... else', 'for ... else', 'def ... return'],
      answer: 0,
      explanation: 'try 块中放置可能出错的代码，except 捕获指定异常并执行处理逻辑，还可配合 else 和 finally；if...else 用于条件分支，for...else 是循环结构，def...return 用于定义函数与返回值。',
      tags: ['理解']
    },
    {
      id: 'GP-219', module: 'programming-language', topic: 'Python 切片', difficulty: 2, points: ['programming-language|语言基础'],
      stem: '执行 a = [0, 1, 2, 3, 4] 后，表达式 a[1:4] 的结果是（ ）。',
      options: ['[0, 1, 2]', '[1, 2, 3]', '[1, 2, 3, 4]', '[2, 3, 4]'],
      answer: 1,
      explanation: '切片 a[start:end] 包含起始下标元素但不包含结束下标元素，因此取下标 1、2、3 对应的元素，得到 [1,2,3]；包含 4 或包含 0 都是对左闭右开区间规则的误用。',
      tags: ['计算', '易错']
    },
    {
      id: 'GP-220', module: 'programming-language', topic: 'Python 输入', difficulty: 1, points: ['programming-language|语言基础'],
      stem: 'Python 中从键盘读取一行输入并返回字符串的函数是（ ）。',
      options: ['print()', 'len()', 'input()', 'range()'],
      answer: 2,
      explanation: 'input() 读取标准输入的一行文本并以字符串返回，需要数值时再显式转换；print() 用于输出，len() 求长度，range() 生成整数序列。',
      tags: ['必背']
    },
    {
      id: 'GP-221', module: 'ds-algorithm', topic: '栈与出栈序列', difficulty: 3, points: ['ds-algorithm|线性结构'],
      stem: '元素按 1、2、3、4 的顺序依次入栈，入栈与出栈操作可交替进行，则不可能得到的出栈序列是（ ）。',
      options: ['4 3 2 1', '1 2 3 4', '2 1 4 3', '3 1 2 4'],
      answer: 3,
      explanation: '若 3 最先出栈，说明 1、2、3 已依次入栈，此时栈顶是 2，必须先弹出 2 才能取出 1，故 3 1 2 4 不可能；全进后全出、逐个进逐个出、先出 2 再出 1 都是合法的栈操作序列。',
      tags: ['计算', '易错']
    },
    {
      id: 'GP-222', module: 'ds-algorithm', topic: 'B- 树', difficulty: 3, points: ['ds-algorithm|查找'],
      stem: '关于 B 树（B- 树）的描述，正确的是（ ）。',
      options: ['它是一种平衡的多路查找树，所有叶子结点基本在同一层', '每个结点只能存放一个关键字', '它只适合内存中的小规模数据查找', '插入新元素后树的高度必然增加一层'],
      answer: 0,
      explanation: 'B 树是平衡多路查找树，通过限制结点关键字数并保持叶结点同层来减少磁盘 I/O，常用于外存索引；每个结点可含多个关键字，插入时先尝试在结点内调整，只有根结点分裂才会使高度增加。',
      tags: ['必背', '理解']
    },
    {
      id: 'GP-223', module: 'ds-algorithm', topic: '最短路径·Dijkstra', difficulty: 3, points: ['ds-algorithm|图'],
      stem: 'Dijkstra 算法求单源最短路径时，通常要求（ ）。',
      options: ['图中所有边权均为负数', '图中所有边权非负', '图必须是无向图', '图必须是完全图'],
      answer: 1,
      explanation: 'Dijkstra 基于已确定最短距离的顶点逐步松弛，依赖路径长度随扩展单调不减，因此要求边权非负；存在负权边时应改用 Bellman-Ford 等算法，有向图和稀疏图同样可以使用。',
      tags: ['算法', '易错']
    },
    {
      id: 'GP-224', module: 'ds-algorithm', topic: '图的存储结构', difficulty: 2, points: ['ds-algorithm|图'],
      stem: '一个有 n 个顶点、e 条边的无向图采用邻接矩阵存储，该矩阵中非零元素的个数为（ ）。',
      options: ['e', 'n²', '2e', 'n+e'],
      answer: 2,
      explanation: '无向图的邻接矩阵是对称矩阵，每条边 (u,v) 会同时出现在 (u,v) 与 (v,u) 两个位置，因此非零元素共 2e 个；e 是有向图邻接矩阵的非零元素个数，n² 是整个矩阵的规模。',
      tags: ['理解', '计算']
    },
    {
      id: 'GP-225', module: 'ds-algorithm', topic: '归并排序', difficulty: 1, points: ['ds-algorithm|排序'],
      stem: '归并排序反复执行的基本操作是（ ）。',
      options: ['从无序区选最小元素放到有序区末尾', '以某个基准把序列分成两部分', '把大根堆的堆顶与末尾元素交换', '把两个有序子序列合并成一个有序序列'],
      answer: 3,
      explanation: '归并排序的核心是二路归并，即把两个已经有序的子序列按大小比较合并为一个有序序列；选最小元素属于选择排序，按基准划分属于快速排序，交换堆顶与末尾属于堆排序。',
      tags: ['必背', '理解']
    },
    {
      id: 'GP-226', module: 'ds-algorithm', topic: '堆排序', difficulty: 2, points: ['ds-algorithm|排序'],
      stem: '对 n 个元素建立大根堆并进行堆排序，其时间复杂度为（ ）。',
      options: ['O(n log n)', 'O(n)', 'O(n²)', 'O(log n)'],
      answer: 0,
      explanation: '建堆耗时 O(n)，之后做 n 次删除堆顶并向下调整，每次调整与堆高 O(log n) 成正比，故总时间复杂度为 O(n log n)；O(n) 只覆盖建堆，O(n²) 是简单排序的级别。',
      tags: ['计算', '算法']
    },
    {
      id: 'GP-227', module: 'ds-algorithm', topic: '链表', difficulty: 1, points: ['ds-algorithm|线性结构'],
      stem: '与顺序存储相比，链式存储结构的主要优点是（ ）。',
      options: ['可以按序号直接访问任意元素', '插入和删除结点时通常不需要移动大量元素', '每个结点占用的存储空间更小', '存储密度高于顺序表'],
      answer: 1,
      explanation: '链表通过修改指针完成插入删除，不必像顺序表那样搬移后续元素；但链表不能随机访问，需要额外指针域，存储密度低于顺序表。',
      tags: ['理解', '必背']
    },
    {
      id: 'GP-228', module: 'programming-language', topic: '汇编语言', difficulty: 2, points: ['programming-language|语言基础'],
      stem: '关于汇编语言的描述，正确的是（ ）。',
      options: ['汇编语言与机器语言完全无关', '汇编语言是面向问题的高级语言', '汇编语言用助记符表示机器指令，需要经过汇编程序翻译后才能执行', '汇编程序可以把高级语言直接翻译成机器语言'],
      answer: 2,
      explanation: '汇编语言用 ADD、MOV 等助记符和符号地址代替二进制机器码，需由汇编程序翻译成目标代码；它与机器指令基本一一对应，属于低级语言，把高级语言翻译过来的是编译程序。',
      tags: ['理解']
    },
    {
      id: 'GP-229', module: 'programming-language', topic: '重载与覆盖', difficulty: 2, points: ['programming-language|语言基础'],
      stem: '在面向对象语言中，子类重新定义与父类同名且参数表相同的方法，称为（ ）。',
      options: ['重载', '内联', '多态声明', '覆盖（重写）'],
      answer: 3,
      explanation: '覆盖要求子类方法与父类方法具有相同的方法名和参数表，用于改变或扩展父类行为；重载发生在同一作用域内且参数表不同，内联是编译优化手段，多态是一种特性而非该定义。',
      tags: ['易错', '理解']
    },
    {
      id: 'GP-230', module: 'ds-algorithm', topic: '折半查找 ASL', difficulty: 3, points: ['ds-algorithm|查找'],
      stem: '对 11 个有序元素构成的折半查找判定树，在各元素查找概率相等时，成功查找的平均比较次数约为（取整到整数）（ ）。',
      options: ['3', '4', '5', '6'],
      answer: 0,
      explanation: '判定树各层结点数约为 1、2、4、4，等概率下平均比较次数为 (1×1+2×2+3×4+4×4)/11=33/11=3；4 是最大比较次数，5 和 6 高估了平均层数。',
      tags: ['计算', '算法']
    },
    {
      id: 'GP-231', module: 'programming-language', topic: 'C/C++ 局部变量', difficulty: 2, points: ['programming-language|语言基础'],
      stem: '在 C/C++ 中，函数内定义的自动局部变量在未显式初始化时（ ）。',
      options: ['一定被初始化为 0', '其初值是不确定的，使用前应先赋值', '具有静态生存期，函数返回后仍然存在', '只能在声明它的函数中使用且其它函数不能同名'],
      answer: 1,
      explanation: '自动局部变量存放在栈上，未初始化时其值是随机的内存内容；静态局部变量才会自动置 0 并在函数调用间保持，不同函数中的局部变量即使同名也互不冲突。',
      tags: ['易错', '理解']
    },
    {
      id: 'GP-232', module: 'ds-algorithm', topic: '冒泡排序', difficulty: 1, points: ['ds-algorithm|排序'],
      stem: '对 n 个元素进行冒泡排序，若初始序列已经有序且采用“本趟无交换则提前结束”的优化，则时间复杂度为（ ）。',
      options: ['O(n²)', 'O(n log n)', 'O(n)', 'O(1)'],
      answer: 2,
      explanation: '有序序列只需扫描一趟、比较 n-1 次且无交换即可结束，最好情况为 O(n)；未优化或初始逆序时为 O(n²)，O(n log n) 不属于冒泡排序，O(1) 意味着连元素都没有比较。',
      tags: ['必背', '理解']
    },
    {
      id: 'GP-233', module: 'ds-algorithm', topic: '链表操作', difficulty: 2, points: ['ds-algorithm|线性结构'],
      stem: '在单链表中，若仅在结点 p 之后插入新结点 s，正确的指针操作顺序是（ ）。',
      options: ['p->next = s; s->next = p->next;', 's->next = p; p->next = s;', 's->next = p->next->next; p->next = s;', 's->next = p->next; p->next = s;'],
      answer: 3,
      explanation: '必须先把新结点的 next 指向 p 原来的后继，再把 p 的 next 指向 s，否则先改 p->next 会丢失后续链表；s->next=p 会形成回环，跳过一个结点会丢失原后继。',
      tags: ['算法', '易错']
    },
    {
      id: 'GP-234', module: 'ds-algorithm', topic: '树与森林', difficulty: 2, points: ['ds-algorithm|树与二叉树'],
      stem: '将森林转换为二叉树时通常采用左孩子右兄弟表示法，其中结点的右指针指向（ ）。',
      options: ['该结点在原树中的下一个兄弟结点', '该结点的第一个孩子', '该结点的双亲结点', '森林中下一棵树的根结点'],
      answer: 0,
      explanation: '左孩子右兄弟表示法中，左指针指向第一个孩子，右指针指向同一父结点下的下一个兄弟；森林中各棵树的根互为兄弟，也通过右指针串联，但右指针的一般含义仍是兄弟关系。',
      tags: ['必背', '理解']
    },
    {
      id: 'GP-235', module: 'ds-algorithm', topic: '选择排序', difficulty: 1, points: ['ds-algorithm|排序'],
      stem: '对 n 个元素进行简单选择排序，第 i 趟（i 从 1 开始）的主要工作是（ ）。',
      options: ['把第 i 个元素与前 i-1 个元素依次交换', '从第 i 到 n 个元素中选出最小者并与第 i 个位置交换', '将前 i 个元素构造成堆', '把序列分为两部分并分别递归排序'],
      answer: 1,
      explanation: '选择排序每趟在未排序部分中选择关键字最小的记录，与未排序部分的第一个位置交换；逐次向前交换是插入类做法，建堆属于堆排序，递归划分属于快速排序或归并排序。',
      tags: ['理解', '必背']
    },
    {
      id: 'GP-236', module: 'ds-algorithm', topic: '表达式求值·后缀式', difficulty: 3, points: ['ds-algorithm|线性结构'],
      stem: '用栈计算后缀表达式 5 1 2 + 4 * + 3 - 的值是（ ）。',
      options: ['11', '13', '14', '21'],
      answer: 2,
      explanation: '按后缀式顺序：先算 1+2=3，再算 3×4=12，然后 5+12=17，最后 17-3=14；11 和 13 来自加法次序错误，21 来自把减法方向弄反。',
      tags: ['计算', '算法']
    },
    {
      id: 'GP-237', module: 'ds-algorithm', topic: '图的遍历', difficulty: 2, points: ['ds-algorithm|图'],
      stem: '对图进行深度优先搜索（DFS）时，通常借助的数据结构是（ ）。',
      options: ['队列', '优先队列', '串', '栈'],
      answer: 3,
      explanation: '深度优先搜索沿一条路径尽可能深入，需要保存尚未探索的分支，用栈或递归调用栈实现；队列用于广度优先搜索，优先队列用于 Dijkstra 或 Prim 等算法，串不是遍历辅助结构。',
      tags: ['理解', '算法']
    },
    {
      id: 'GP-238', module: 'programming-language', topic: 'C/C++ 局部变量存储', difficulty: 2, points: ['programming-language|语言基础'],
      stem: '在 C/C++ 中，函数内用 static 修饰的局部变量存放在（ ）。',
      options: ['静态存储区，其生存期贯穿整个程序运行期间', '栈区，每次调用函数都重新分配', '堆区，必须由程序员显式释放', '寄存器中，且只能保存整数'],
      answer: 0,
      explanation: 'static 局部变量只初始化一次，存放在静态存储区，函数返回后其值仍保留；自动局部变量在栈上随调用创建销毁，堆区由 malloc 或 new 分配，寄存器存储只是编译优化而非语言规定。',
      tags: ['易错', '理解']
    },
    {
      id: 'GP-239', module: 'programming-language', topic: '解释程序', difficulty: 2, points: ['programming-language|编译过程'],
      stem: '解释程序执行源程序的方式是（ ）。',
      options: ['先生成完整目标程序再一次性运行', '对源程序逐句翻译并立即执行，不产生独立的目标程序', '只检查语法错误，不执行程序', '把源程序转换为汇编语言后交给汇编器'],
      answer: 1,
      explanation: '解释方式逐条读取源程序、边翻译边执行，通常不生成可保存的目标代码，便于调试但运行较慢；先生成目标程序属于编译方式，仅检查语法是语法检查器的工作，转汇编再汇编仍属于编译路线。',
      tags: ['理解']
    },
    {
      id: 'GP-240', module: 'programming-language', topic: 'Python 基础', difficulty: 1, points: ['programming-language|语言基础'],
      stem: '在 Python 中，执行 print(type(3.0)) 输出的类型是（ ）。',
      options: ['int', 'str', 'float', 'bool'],
      answer: 2,
      explanation: '带小数点的 3.0 是浮点数字面量，type 返回 float；整型对应不带小数点的 3，字符串需要引号界定，bool 只有 True 和 False 两个值。',
      tags: ['理解']
    },
    {
      id: 'GP-241', module: 'programming-language', topic: 'Python 异常与语法', difficulty: 2, points: ['programming-language|语言基础'],
      stem: '执行 try 中 x = 1/0、捕获 ZeroDivisionError 后执行 x = 0 的代码段，最终变量 x 的值是（ ）。',
      options: ['1', '报错终止且 x 未定义', '除零结果无穷大', '0'],
      answer: 3,
      explanation: '除零操作抛出 ZeroDivisionError，被捕获后执行处理语句把 x 赋值为 0，程序不会异常终止；Python 中不产生无穷大结果，x 也不会保留除零前的值。',
      tags: ['易错', '理解']
    },
    {
      id: 'GP-242', module: 'ds-algorithm', topic: '栈的应用', difficulty: 1, points: ['ds-algorithm|线性结构'],
      stem: '下列应用中，典型地需要使用栈的是（ ）。',
      options: ['表达式求值与函数调用时的现场保护', '打印任务按顺序排队', '图的广度优先遍历', '按先进先出方式处理消息队列'],
      answer: 0,
      explanation: '栈适合处理需要后进先出的场景，如表达式求值、函数调用返回地址和现场保存、括号匹配；打印排队、广度优先遍历和消息队列都遵循先进先出，应使用队列。',
      tags: ['必背', '理解']
    },
    {
      id: 'GP-243', module: 'ds-algorithm', topic: '分治法·最近点对', difficulty: 3, points: ['ds-algorithm|算法设计与复杂度'],
      stem: '用分治法求平面上 n 个点的最近距离时，合并步骤只需检查分界线两侧条带内的点，其主要依据是（ ）。',
      options: ['任意两点的距离都小于条带宽度', '条带外的点之间及其与对侧点的距离不小于当前已知的最小距离', '点数过多时无法对点排序', '分治法不需要考虑跨分界线的点对'],
      answer: 1,
      explanation: '合并时已知左右两边各自的最小距离 δ，跨分界线的点对若距离小于 δ，两点必须落在分界线两侧各 δ 宽的条带内，条带外点可直接排除；分治必须检查跨边界点对，点数多少与该依据无关。',
      tags: ['算法', '理解']
    },
    {
      id: 'GP-244', module: 'programming-language', topic: '编译过程·语义分析', difficulty: 2, points: ['programming-language|编译过程'],
      stem: '编译程序在语义分析阶段主要完成的工作是（ ）。',
      options: ['识别关键字和标识符等单词', '检查括号是否配对并构造语法树', '检查类型匹配、运算对象合法性等语义约束', '为目标机器分配寄存器并生成指令'],
      answer: 2,
      explanation: '语义分析在语法结构正确的基础上审查含义，如变量是否声明、类型是否匹配、运算对象是否合法，并收集类型信息供后续使用；识别单词属于词法分析，构造语法树属于语法分析，寄存器分配与指令生成属于代码生成。',
      tags: ['理解', '易错']
    }
  ]);
})(window.RK);
