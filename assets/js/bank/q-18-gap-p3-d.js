/* P3 长尾缺口考点补齐 —— 83 题（network 44 / security 34 / english 5）
 * 按真题 module|topic 原文逐字补自编题，每个 topic 恰好一题，ID GP-350 ~ GP-432。
 * points 沿用大纲要点键；答案位置按 0/1/2/3 循环；难度 1/2/3 = 22/42/19。 */
(function (RK) {
  RK.registerQuestions([
    {
      id: 'GP-350', module: 'security', topic: '远程管理·SSH', difficulty: 2, points: ['security|安全体系与管理'],
      stem: '管理员需要从办公网段远程登录服务器执行命令，要求登录口令和会话内容都不被明文窃听。下列协议中能够满足该要求的是（ ）。',
      options: ['SSH', 'Telnet', 'FTP', 'SNMP'],
      answer: 0,
      explanation: 'SSH 通过加密通道提供远程命令行登录，可防止口令和会话内容被截获。Telnet 以明文传送口令，FTP 用于文件传输，SNMP 用于网络管理，都不能满足加密远程登录的要求。',
      tags: ['高频']
    },
    {
      id: 'GP-351', module: 'security', topic: '内网安全管理', difficulty: 1, points: ['security|安全体系与管理'],
      stem: '为防止内部用户访问未经授权的服务器，管理员按部门划分不同网段，并在出口设备上限制跨网段访问。该措施主要体现的安全原则是（ ）。',
      options: ['完全信任内网', '最小权限与纵深防御', '以加密代替访问控制', '仅依赖防病毒软件'],
      answer: 1,
      explanation: '按部门隔离并限制跨网段访问体现了最小权限与纵深防御，即默认不信任、只开放必要通路。完全信任内网与隔离做法相悖，加密不能替代访问控制，防病毒软件也无法承担网络边界管控。',
      tags: ['理解']
    },
    {
      id: 'GP-352', module: 'security', topic: '重放攻击', difficulty: 2, points: ['security|网络攻击与防护'],
      stem: '攻击者截获了合法用户登录时发送的认证报文，稍后原样重新发送该报文冒充用户登录。这种攻击属于（ ）。',
      options: ['中间人攻击', '拒绝服务攻击', '重放攻击', 'SQL 注入攻击'],
      answer: 2,
      explanation: '把截获的合法报文原样再次发送以骗取认证正是重放攻击，通常用时间戳、随机数或一次性口令防御。中间人攻击强调插入通信双方之间转发或篡改，拒绝服务攻击以耗尽资源为目的，SQL 注入针对数据库输入拼接。',
      tags: ['易错']
    },
    {
      id: 'GP-353', module: 'network', topic: '网络设备·物理层', difficulty: 1, points: ['network|分层模型'],
      stem: '在 OSI 参考模型中，只负责比特流传送、不解析帧地址和 IP 地址的设备是（ ）。',
      options: ['以太网交换机', '路由器', '网桥', '集线器'],
      answer: 3,
      explanation: '集线器工作在物理层，只把收到的比特信号向所有端口转发，不识别 MAC 地址或 IP 地址。以太网交换机和网桥工作在数据链路层并依据 MAC 地址转发，路由器工作在网络层并依据 IP 地址转发。',
      tags: ['高频']
    },
    {
      id: 'GP-354', module: 'network', topic: 'DNS 查询', difficulty: 3, points: ['network|应用层与网络管理'],
      stem: '本地域名服务器收到主机的查询请求后没有缓存结果，便先向根域名服务器查询，再按指引依次向顶级域和权威域名服务器查询，最后把结果返回主机。本地域名服务器采用的查询方式是（ ）。',
      options: ['迭代查询', '递归查询', '反向查询', '增量查询'],
      answer: 0,
      explanation: '本地域名服务器自己一步步向各级服务器询问属于迭代查询；递归查询则是由被请求的服务器负责查到最终结果后再返回。反向查询是由 IP 反查域名，增量查询不是 DNS 的标准查询方式。',
      tags: ['易错']
    },
    {
      id: 'GP-355', module: 'security', topic: 'DES 算法', difficulty: 2, points: ['security|密码学基础'],
      stem: '关于 DES 分组加密算法，下列说法正确的是（ ）。',
      options: ['使用 128 位密钥的公开密钥算法', '使用 56 位有效密钥的对称分组算法', '基于大整数分解难题的非对称算法', '只能用于生成报文摘要的算法'],
      answer: 1,
      explanation: 'DES 是对称分组加密算法，分组长度 64 位，有效密钥长度 56 位，加解密使用同一密钥。它不是公开密钥算法，不依赖大整数分解，也不用于生成报文摘要。',
      tags: ['必背']
    },
    {
      id: 'GP-356', module: 'network', topic: '接入网·ADSL', difficulty: 1, points: ['network|传输介质与编码'],
      stem: 'ADSL 作为一种宽带接入技术，使用的传输介质是（ ）。',
      options: ['光纤到户', '同轴电缆', '普通电话双绞线', '五类非屏蔽双绞线以太网'],
      answer: 2,
      explanation: 'ADSL 利用普通电话线的铜质双绞线，在语音频段之外划分出上下行数据频道，实现非对称宽带接入。光纤到户属于 FTTH，同轴电缆用于 HFC 等接入方式，五类双绞线用于以太网布线。',
      tags: ['理解']
    },
    {
      id: 'GP-357', module: 'network', topic: '网络命令·DNS', difficulty: 2, points: ['network|应用层与网络管理'],
      stem: '在 Windows 命令行中，若要查询某域名对应的 IP 地址并查看域名服务器的工作情况，应使用的命令是（ ）。',
      options: ['ping', 'ipconfig', 'tracert', 'nslookup'],
      answer: 3,
      explanation: 'nslookup 专门用于向域名服务器查询域名与 IP 地址的对应关系并查看解析结果。ping 主要测试连通性，ipconfig 查看本机 TCP/IP 配置，tracert 用于跟踪到达目标的路由路径。',
      tags: ['高频']
    },
    {
      id: 'GP-358', module: 'network', topic: 'TCP/IP 分层', difficulty: 3, points: ['network|分层模型'],
      stem: '与 OSI 参考模型相比，TCP/IP 模型把若干层的功能合并到了应用层。被合并进来的是（ ）。',
      options: ['会话层和表示层', '物理层和数据链路层', '网络层和传输层', '传输层和会话层'],
      answer: 0,
      explanation: 'TCP/IP 把 OSI 的会话层、表示层与应用层功能统一由应用层实现，例如 HTTP、FTP、SMTP 都包含会话管理和数据格式处理。物理层与数据链路层通常合称网络接口层，网络层和传输层仍各自独立。',
      tags: ['理解']
    },
    {
      id: 'GP-359', module: 'network', topic: 'CSS 样式表', difficulty: 2, points: ['network|应用层与网络管理'],
      stem: '若希望同一站点所有页面共享一套字体与颜色设置，同时仍能单独调整某个页面的局部样式，最合适的做法是（ ）。',
      options: ['把所有样式都写在 HTML 正文标签内', '用外部样式表定义公共样式，并对单个页面用内部样式表补充', '为每个页面分别编写完全不同的内联样式', '把样式信息写入 DNS 记录'],
      answer: 1,
      explanation: '外部样式表便于全站统一维护，内部样式表可对本页做局部覆盖，二者结合既能复用又能定制。全部内联会造成大量重复且难以维护，逐页完全不同会失去一致性，DNS 记录与网页样式无关。',
      tags: ['理解']
    },
    {
      id: 'GP-360', module: 'network', topic: '网络命令·IP 释放', difficulty: 1, points: ['network|应用层与网络管理'],
      stem: '在 Windows 主机上，若要释放当前通过 DHCP 租用的 IP 地址，应使用的命令是（ ）。',
      options: ['ipconfig /renew', 'ping -a', 'ipconfig /release', 'netstat -a'],
      answer: 2,
      explanation: 'ipconfig /release 用于向 DHCP 服务器归还当前租用的 IP 地址，ipconfig /renew 则是重新申请或续租地址。ping -a 用于解析主机名，netstat -a 用于查看当前连接与监听端口。',
      tags: ['必背']
    },
    {
      id: 'GP-361', module: 'security', topic: '电子邮件安全协议', difficulty: 2, points: ['security|认证与签名'],
      stem: '要在不安全网络中发送邮件，既加密邮件内容又对发件人身份进行数字签名。下列方案能够满足的是（ ）。',
      options: ['仅使用 SMTP 明文传送', '使用 HTTP 代替邮件协议', '只对邮件主题进行编码', '使用 PGP 或 S/MIME'],
      answer: 3,
      explanation: 'PGP 与 S/MIME 都能对邮件内容加密并进行数字签名，可同时保证机密性、完整性与身份认证。SMTP 明文传送不提供保护，改用 HTTP 不能解决安全问题，仅对主题编码不涉及正文加密和签名。',
      tags: ['高频']
    },
    {
      id: 'GP-362', module: 'security', topic: '身份认证·数字证书', difficulty: 2, points: ['security|认证与签名'],
      stem: '浏览器通过验证服务器提供的数字证书确认网站身份。该证书把网站域名与公钥绑定，并由可信第三方证明其真实性，这个第三方是（ ）。',
      options: ['CA 认证中心', 'DHCP 服务器', 'DNS 根服务器', '默认网关'],
      answer: 0,
      explanation: '数字证书由 CA 认证中心签发，CA 用自己的私钥对包含站点域名和公钥的证书签名，浏览器用 CA 公钥验证。DHCP 负责地址分配，DNS 根服务器负责域名解析起点，默认网关负责跨网段转发，都不签发证书。',
      tags: ['高频']
    },
    {
      id: 'GP-363', module: 'security', topic: '浏览器隐私模式', difficulty: 1, points: ['security|安全体系与管理'],
      stem: '浏览器提供的无痕（隐私）浏览窗口，其主要作用是（ ）。',
      options: ['使本机所有网络访问都经过加密代理', '不在本机保存浏览历史、Cookie 和表单记录', '彻底隐藏用户的真实 IP 地址', '阻止所有恶意网站的攻击'],
      answer: 1,
      explanation: '无痕浏览只在会话期间不保留本地历史、Cookie 和表单记录，关闭窗口后即清除。它不会自动经过加密代理，不会隐藏 IP 地址，也不能抵御所有恶意攻击。',
      tags: ['易错']
    },
    {
      id: 'GP-364', module: 'network', topic: 'HTTP 请求过程', difficulty: 2, points: ['network|应用层与网络管理'],
      stem: '浏览器访问用域名表示的网页时，通常先获得服务器 IP 地址，再建立连接并请求页面。把域名转换为 IP 地址所依据的协议是（ ）。',
      options: ['HTTP', 'SMTP', 'DNS', 'ARP'],
      answer: 2,
      explanation: 'DNS 负责把域名解析为 IP 地址，是浏览器发起 HTTP 请求前的关键步骤。HTTP 用于传送网页内容，SMTP 用于发送邮件，ARP 用于把 IP 地址解析为局域网内的 MAC 地址。',
      tags: ['高频']
    },
    {
      id: 'GP-365', module: 'network', topic: 'TCP 与 UDP', difficulty: 2, points: ['network|TCP 与 UDP'],
      stem: '与 TCP 相比，UDP 更适合实时性要求高、能容忍少量数据丢失的应用。下列应用中通常采用 UDP 的是（ ）。',
      options: ['网页浏览', '文件传输', '电子邮件发送', '语音通话'],
      answer: 3,
      explanation: '语音通话等实时业务更看重低时延，偶尔丢包不影响整体可懂度，因此常用 UDP。网页浏览、文件传输和邮件发送都要求数据完整可靠到达，通常使用面向连接、提供确认与重传的 TCP。',
      tags: ['理解']
    },
    {
      id: 'GP-366', module: 'network', topic: '无线网络', difficulty: 2, points: ['network|传输介质与编码'],
      stem: 'IEEE 802.11 系列标准定义的是（ ）。',
      options: ['无线局域网的介质访问控制与物理层规范', '有线以太网的令牌传递规范', '光纤骨干网的同步复用规范', '广域网的分组交换接口规范'],
      answer: 0,
      explanation: 'IEEE 802.11 定义无线局域网的介质访问控制与物理层规范，采用 CSMA/CA 方式争用信道。令牌环对应 802.5，光纤同步复用属于传输网技术，广域网分组交换接口也不属于 802.11 的范畴。',
      tags: ['必背']
    },
    {
      id: 'GP-367', module: 'security', topic: '邮件安全协议', difficulty: 3, points: ['security|认证与签名'],
      stem: '要求发出的邮件只有指定收件人能阅读，且收件人能确认邮件在传输中未被篡改。若采用基于公钥体制的邮件安全方案，正确做法是（ ）。',
      options: ['用发件人的私钥加密正文，并用收件人的私钥签名', '用收件人的公钥加密正文，并用发件人的私钥对摘要签名', '用发件人的公钥加密正文，并用收件人的公钥签名', '用双方共享的对称密钥加密后公开发布密钥'],
      answer: 1,
      explanation: '只有收件人能阅读，应使用收件人的公钥加密；要证明来源且防篡改，应由发件人用自己的私钥对摘要签名。用发件人私钥加密会让所有人都能用其公钥解开，用公钥签名无法认证，公开对称密钥更谈不上机密性。',
      tags: ['易错']
    },
    {
      id: 'GP-368', module: 'security', topic: '公开密钥算法', difficulty: 2, points: ['security|密码学基础'],
      stem: '下列算法中，属于公开密钥（非对称）加密算法的是（ ）。',
      options: ['DES', 'AES', 'RSA', 'MD5'],
      answer: 2,
      explanation: 'RSA 基于大整数分解的困难性，使用公钥和私钥成对密钥，属于非对称加密算法。DES 和 AES 是对称分组加密算法，MD5 是生成报文摘要的散列算法，都不是公钥加密算法。',
      tags: ['必背']
    },
    {
      id: 'GP-369', module: 'security', topic: 'Kerberos·重放攻击', difficulty: 3, points: ['security|认证与签名'],
      stem: 'Kerberos 认证中，客户端凭票据向应用服务器请求服务。为防止攻击者在有效期内截获票据并再次使用，Kerberos 在票据和认证体中设置了（ ）。',
      options: ['仅用户名与口令', '固定的服务端口号', '对称加密算法名称', '时间戳与一次性认证体并配合有效期检查'],
      answer: 3,
      explanation: 'Kerberos 依靠时间戳、认证体的一次性以及票据有效期识别并拒绝被重复使用的旧票据，从而抵御重放攻击。只带用户名口令、固定端口或算法名称都无法判断一份认证信息是否被重放。',
      tags: ['易错']
    },
    {
      id: 'GP-370', module: 'network', topic: 'IPv6 地址空间', difficulty: 1, points: ['network|IP 地址与子网'],
      stem: 'IPv6 地址的总长度是（ ）。',
      options: ['128', '32', '64', '48'],
      answer: 0,
      explanation: 'IPv6 地址长度为 128 位，通常写成 8 组十六进制数，地址空间远大于 32 位的 IPv4。64 位常见于接口标识部分，48 位常见于 MAC 地址，都不是 IPv6 地址总长度。',
      tags: ['必背']
    },
    {
      id: 'GP-371', module: 'network', topic: '无线通信', difficulty: 2, points: ['network|传输介质与编码'],
      stem: '无线局域网中，两个站点发送数据前先侦听信道，若信道忙则随机退避后再试。这种介质访问控制机制称为（ ）。',
      options: ['CSMA/CD', 'CSMA/CA', '令牌环', '时分复用'],
      answer: 1,
      explanation: '无线局域网采用 CSMA/CA，即载波侦听多路访问/冲突避免，因为无线环境下站点难以及时检测冲突，只能通过退避和确认帧尽量避免冲突。CSMA/CD 用于有线以太网检测冲突，令牌环和时分复用是另外的访问控制方式。',
      tags: ['易错']
    },
    {
      id: 'GP-372', module: 'network', topic: '电子邮件·MIME', difficulty: 2, points: ['network|应用层与网络管理'],
      stem: '传统 SMTP 只能传送 7 位 ASCII 文本。为了在邮件中附带图片、音频等非文本内容，需要使用的扩展机制是（ ）。',
      options: ['ARP', 'SNMP', 'MIME', 'DHCP'],
      answer: 2,
      explanation: 'MIME 通过定义内容类型和编码方式，使邮件可以携带二进制附件和多媒体内容。ARP 用于地址解析，SNMP 用于网络管理，DHCP 用于动态分配 IP 地址，均与邮件内容格式无关。',
      tags: ['理解']
    },
    {
      id: 'GP-373', module: 'security', topic: '认证与加密', difficulty: 2, points: ['security|认证与签名'],
      stem: '关于认证与加密的关系，下列说法正确的是（ ）。',
      options: ['加密一定能证明发送者身份', '认证一定能保证内容的机密性', '数字签名可以替代数据加密', '认证确认身份与完整性，加密保证机密性，两者通常需配合使用'],
      answer: 3,
      explanation: '认证解决是谁发出的、内容是否被改动的问题，加密解决别人能否看懂的问题，二者目标不同。仅加密无法可靠证明身份，仅认证也不能防止信息泄露，数字签名主要用于认证和完整性而不提供机密性。',
      tags: ['理解']
    },
    {
      id: 'GP-374', module: 'network', topic: 'DHCP', difficulty: 2, points: ['network|应用层与网络管理'],
      stem: '内网主机开机后自动获得 IP 地址、子网掩码、默认网关和 DNS 服务器地址，这一过程依赖的协议是（ ）。',
      options: ['DHCP', 'SNMP', 'SMTP', 'IGMP'],
      answer: 0,
      explanation: 'DHCP 通过租约方式为主机动态分配 IP 地址及掩码、网关、DNS 等配置信息。SNMP 用于网络管理，SMTP 用于发送邮件，IGMP 用于组播成员管理，都不承担地址分配功能。',
      tags: ['高频']
    },
    {
      id: 'GP-375', module: 'network', topic: '域名与 URL', difficulty: 1, points: ['network|应用层与网络管理'],
      stem: '在 URL “http://www.example.com:8080/path” 中，8080 表示的是（ ）。',
      options: ['协议版本号', '服务器监听的端口号', '文件路径的深度', '域名解析的生存时间'],
      answer: 1,
      explanation: 'URL 中域名后以冒号跟随的数字是端口号，表示客户端要连接的服务器服务端口；未显式写出时 http 默认使用 80。它不是协议版本、路径深度，也不是 DNS 缓存的生存时间。',
      tags: ['理解']
    },
    {
      id: 'GP-376', module: 'network', topic: '域名系统', difficulty: 2, points: ['network|应用层与网络管理'],
      stem: 'DNS 采用分布式层次结构管理域名空间，其中负责管理 “com”“cn” 这类后缀的服务器是（ ）。',
      options: ['根域名服务器', '本地域名服务器', '顶级域名服务器', '权威域名服务器'],
      answer: 2,
      explanation: '顶级域名服务器负责管理 com、cn 等顶级域，并指出该域下各权威域名服务器的位置。根服务器只指出顶级域名服务器的位置，本地域名服务器代用户发起查询，权威域名服务器保存具体域名的记录。',
      tags: ['高频']
    },
    {
      id: 'GP-377', module: 'security', topic: 'SSH', difficulty: 1, points: ['security|安全体系与管理'],
      stem: 'SSH 协议默认使用的 TCP 端口号是（ ）。',
      options: ['20', '23', '25', '22'],
      answer: 3,
      explanation: 'SSH 默认使用 TCP 22 端口提供加密的远程登录服务。20 端口用于 FTP 数据传输，23 端口用于明文 Telnet，25 端口用于 SMTP 邮件发送。',
      tags: ['必背']
    },
    {
      id: 'GP-378', module: 'security', topic: '拒绝服务攻击', difficulty: 2, points: ['security|网络攻击与防护'],
      stem: '攻击者控制大量主机同时向某网站发送海量请求，耗尽其带宽或连接资源，使正常用户无法访问。这种攻击是（ ）。',
      options: ['分布式拒绝服务攻击', '重放攻击', '社会工程学攻击', '缓冲区溢出攻击'],
      answer: 0,
      explanation: '利用多台受控主机同时发起流量洪泛以耗尽目标资源，属于分布式拒绝服务攻击。重放攻击是重复发送合法报文骗取认证，社会工程学依靠欺骗获取信息，缓冲区溢出利用程序内存写入缺陷。',
      tags: ['高频']
    },
    {
      id: 'GP-379', module: 'security', topic: '非对称加密', difficulty: 3, points: ['security|密码学基础'],
      stem: '在非对称加密体系中，甲要把机密文件发给乙，为保证只有乙能解密，用于加密的密钥应是（ ）。',
      options: ['甲的私钥', '乙的公钥', '甲的公钥', '乙的私钥'],
      answer: 1,
      explanation: '公钥加密体系中，用某人的公钥加密的数据只能由对应私钥解开，因此用乙的公钥加密可保证只有持有乙私钥的人能阅读。用甲的私钥加密任何人都能用甲的公钥解开，甲的公钥与乙的私钥都不符合该场景。',
      tags: ['易错']
    },
    {
      id: 'GP-380', module: 'security', topic: 'SQL 注入', difficulty: 2, points: ['security|网络攻击与防护'],
      stem: '某登录页面把用户输入的用户名直接拼接到 SQL 查询语句中，攻击者在输入框填入特殊字符串使查询条件恒为真，从而绕过口令校验。这种漏洞属于（ ）。',
      options: ['跨站脚本', '缓冲区溢出', 'SQL 注入', '中间人攻击'],
      answer: 2,
      explanation: '把用户输入当作 SQL 语句的一部分执行、改变原有查询语义，就是 SQL 注入。跨站脚本是把脚本注入网页在浏览器中执行，缓冲区溢出针对内存写入越界，中间人攻击发生在通信链路层面。',
      tags: ['高频']
    },
    {
      id: 'GP-381', module: 'network', topic: 'IPSec', difficulty: 3, points: ['network|分层模型'],
      stem: 'IPSec 可为 IP 通信提供安全服务。下列关于 IPSec 的叙述中，正确的是（ ）。',
      options: ['只能在应用层对邮件正文加密', '认证头主要提供加密功能，封装安全载荷只提供认证', '工作在数据链路层，仅保护同一局域网内的帧', '可在网络层对 IP 报文提供认证和加密，支持隧道模式与传输模式'],
      answer: 3,
      explanation: 'IPSec 工作在网络层，认证头主要提供数据源认证和完整性，封装安全载荷可提供加密并也可认证；它支持传输模式和隧道模式，常用于 VPN。把它限定在应用层或数据链路层都不正确，对两种协议功能的描述也正好说反了。',
      tags: ['理解']
    },
    {
      id: 'GP-382', module: 'network', topic: 'IPv6', difficulty: 3, points: ['network|IP 地址与子网'],
      stem: 'IPv6 地址中表示地址前缀长度的方法是（ ）。',
      options: ['像 IPv4 一样写出 “/64” 形式的前缀长度', '用点分十进制写出四段数字', '用固定的 8 位二进制表示', '在地址末尾附加一个校验位'],
      answer: 0,
      explanation: 'IPv6 与 IPv4 一样使用无类前缀表示法，例如 2001:db8::/64 表示前 64 位为网络前缀。点分十进制是 IPv4 的写法，IPv6 用冒号分隔的十六进制；前缀长度不固定为 8 位，也没有校验位。',
      tags: ['理解']
    },
    {
      id: 'GP-383', module: 'network', topic: 'URL 默认协议', difficulty: 1, points: ['network|应用层与网络管理'],
      stem: '用户在浏览器地址栏只输入 “www.example.com” 而未写明协议时，浏览器通常默认采用的协议是（ ）。',
      options: ['FTP', 'HTTP', 'SMTP', 'Telnet'],
      answer: 1,
      explanation: '浏览器对未指明协议的网址通常默认按 HTTP（或升级为 HTTPS）访问网页。FTP 用于文件传输，SMTP 用于发送邮件，Telnet 用于远程登录，都不是浏览网页的默认选择。',
      tags: ['易错']
    },
    {
      id: 'GP-384', module: 'network', topic: '邮件发送协议', difficulty: 2, points: ['network|应用层与网络管理'],
      stem: '电子邮件从发件人提交到邮件服务器，再由邮件服务器转发到收件人服务器，通常使用的协议是（ ）。',
      options: ['POP3', 'IMAP', 'SMTP', 'SNMP'],
      answer: 2,
      explanation: 'SMTP 负责邮件发送与服务器间转发，默认使用 TCP 25 端口。POP3 和 IMAP 用于收件人从服务器取回邮件，SNMP 用于网络管理。',
      tags: ['必背']
    },
    {
      id: 'GP-385', module: 'network', topic: 'DNS 缓存', difficulty: 2, points: ['network|应用层与网络管理'],
      stem: '域名解析结果会在各级域名服务器和本机中缓存一段时间，控制该缓存时间的 DNS 记录字段是（ ）。',
      options: ['A', 'CNAME', 'NS', 'TTL'],
      answer: 3,
      explanation: 'TTL（生存时间）规定解析结果可被缓存的秒数，过期后必须重新查询。A 记录把域名指向 IPv4 地址，CNAME 是别名记录，NS 指出负责该域的域名服务器。',
      tags: ['必背']
    },
    {
      id: 'GP-386', module: 'network', topic: '网络设计目标', difficulty: 1, points: ['network|分层模型'],
      stem: '网络系统设计中通常追求的主要目标是（ ）。',
      options: ['可靠性、可用性与可扩展性', '尽可能增加协议层次之间的耦合', '取消所有冗余链路', '让所有设备使用同一厂商的私有协议'],
      answer: 0,
      explanation: '网络设计强调可靠、可用、可扩展与可管理，通过层次化和冗余提高整体质量。加强层次耦合、取消冗余、锁定私有协议都会降低可维护性和可靠性。',
      tags: ['理解']
    },
    {
      id: 'GP-387', module: 'security', topic: '计算机病毒防治', difficulty: 1, points: ['security|网络攻击与防护'],
      stem: '下列措施中，对预防计算机病毒感染最有效的是（ ）。',
      options: ['只使用管理员账号登录日常办公', '及时更新系统补丁并保持防病毒软件开启且更新病毒库', '关闭所有网络服务且不安装任何软件', '定期格式化硬盘'],
      answer: 1,
      explanation: '打补丁可堵住漏洞，防病毒软件配合最新病毒库能及时发现并清除恶意代码，是防治病毒的基本手段。长期使用管理员账号会扩大危害，极端地关闭一切服务不现实，格式化硬盘属于事后措施且代价过大。',
      tags: ['理解']
    },
    {
      id: 'GP-388', module: 'security', topic: 'AES 分组加密', difficulty: 3, points: ['security|密码学基础'],
      stem: '关于 AES 分组加密算法，下列说法正确的是（ ）。',
      options: ['分组长度为 64 位且密钥固定为 56 位', '属于公钥密码体制，密钥成对使用', '分组长度为 128 位，密钥长度可为 128、192 或 256 位', '是一种用于生成定长摘要的散列算法'],
      answer: 2,
      explanation: 'AES 是对称分组加密标准，分组固定为 128 位，支持 128/192/256 位密钥。64 位分组、56 位密钥属于 DES 的特征；AES 不是公钥算法，也不产生散列摘要。',
      tags: ['必背']
    },
    {
      id: 'GP-389', module: 'network', topic: 'IGMP 与远程登录', difficulty: 3, points: ['network|应用层与网络管理'],
      stem: '某主机要加入一个组播组接收视频流，管理员还需远程配置该主机。关于所用协议，下列说法正确的是（ ）。',
      options: ['IGMP 用于远程登录，Telnet 用于报告组播成员关系', 'IGMP 与 Telnet 都工作在物理层', 'IGMP 使用 TCP 25 端口，Telnet 使用 UDP 53 端口', 'IGMP 用于主机向路由器报告组播组成员关系，Telnet 提供远程登录'],
      answer: 3,
      explanation: 'IGMP 是互联网组管理协议，主机用它向相邻组播路由器声明加入或离开某个组播组；Telnet 提供明文远程命令行登录，默认 TCP 23 端口。把两者功能互换、都说成物理层或给出错误端口都不正确。',
      tags: ['易错']
    },
    {
      id: 'GP-390', module: 'network', topic: '包过滤防火墙', difficulty: 2, points: ['network|应用层与网络管理'],
      stem: '包过滤防火墙决定转发或丢弃数据包时，主要依据的信息是（ ）。',
      options: ['源/目的 IP 地址、端口号和协议类型等头部字段', '网页正文中的关键字', '用户输入的口令明文', '文件的哈希摘要'],
      answer: 0,
      explanation: '包过滤工作在网络层和传输层，按数据包的源地址、目的地址、协议类型与端口等头部字段匹配规则。它不检查应用层正文内容，也不以口令或文件摘要作为过滤依据。',
      tags: ['理解']
    },
    {
      id: 'GP-391', module: 'network', topic: 'DMZ 与网络安全区域', difficulty: 2, points: ['network|应用层与网络管理'],
      stem: '企业把对外提供服务的 Web、邮件服务器放在与内网隔离的独立区域，即使该区域主机被攻破，攻击者也难以直接访问内部数据库。这个区域称为（ ）。',
      options: ['核心交换区', 'DMZ（隔离区）', '管理 VLAN', '本地回环区'],
      answer: 1,
      explanation: 'DMZ 是位于内外网之间的隔离区域，用于放置对外服务主机，并通过防火墙策略限制其对内网的访问。核心交换区负责高速数据汇聚，管理 VLAN 用于设备管理，回环区是本机的虚拟接口。',
      tags: ['理解']
    },
    {
      id: 'GP-392', module: 'security', topic: '网上支付与支付网关', difficulty: 2, points: ['security|安全体系与管理'],
      stem: '在电子商务支付流程中，支付网关的主要作用是（ ）。',
      options: ['替代 DNS 完成域名解析', '向客户端动态分配 IP 地址', '在银行专用网络与互联网之间转换并保护支付信息', '压缩网页图片以加快显示'],
      answer: 2,
      explanation: '支付网关连接商家、消费者与银行清算网络，负责协议转换、格式转换和安全隔离，保护支付数据。域名解析由 DNS 完成，地址分配由 DHCP 完成，图片压缩属于内容优化。',
      tags: ['理解']
    },
    {
      id: 'GP-393', module: 'network', topic: 'ARP 请求', difficulty: 2, points: ['network|IP 地址与子网'],
      stem: '主机知道同一局域网内目标主机的 IP 地址，但不知道其 MAC 地址时，会通过 ARP（ ）。',
      options: ['向域名服务器查询名称', '向默认网关发送加密隧道请求', '单播发送 ARP 响应报文', '广播发送 ARP 请求报文'],
      answer: 3,
      explanation: 'ARP 请求以广播方式在局域网内发送，询问拥有该 IP 地址的主机，目标主机才会应答；ARP 响应是单播发送的。ARP 与域名查询、加密隧道无关，因此前两种说法都不成立。',
      tags: ['高频']
    },
    {
      id: 'GP-394', module: 'network', topic: 'ARP 响应', difficulty: 2, points: ['network|IP 地址与子网'],
      stem: '收到广播 ARP 请求并发现请求中的 IP 地址与自己相符的主机，会（ ）。',
      options: ['以单播方式回复自己的 MAC 地址', '再次广播同样的 ARP 请求', '向域名服务器注册该 IP 地址', '丢弃该报文且不做任何回应'],
      answer: 0,
      explanation: '目标主机识别出请求中的 IP 是自己后，会以单播 ARP 响应把自己的 MAC 地址告诉请求者，请求者据此更新 ARP 缓存。重复广播、向域名服务器注册或静默丢弃都不符合 ARP 协议行为。',
      tags: ['高频']
    },
    {
      id: 'GP-395', module: 'english', topic: '软件工程师与 DevOps', difficulty: 2, points: ['english|高频题材'],
      stem: 'A software engineer in a DevOps team cooperates closely with operations staff. The nearest meaning of the word “cooperates” is （ ）。',
      options: ['competes', 'collaborates', 'avoids', 'delays'],
      answer: 1,
      explanation: 'cooperate 意为“合作、协作”，与 collaborate 同义。compete 是竞争，avoid 是回避，delay 是推迟，均不符合句意。',
      tags: ['英语']
    },
    {
      id: 'GP-396', module: 'english', topic: 'DevOps 支持', difficulty: 2, points: ['english|高频题材'],
      stem: 'DevOps practices support faster delivery by automating repetitive tasks. The nearest meaning of the word “automating” is （ ）。',
      options: ['making tasks more complex', 'assigning tasks to new staff', 'making tasks run by machines with little human work', 'recording tasks on paper'],
      answer: 2,
      explanation: 'automate 指“使自动化”，即让机器按预设流程执行、减少人工干预。使任务更复杂、换人去做或纸质记录都不符合其含义。',
      tags: ['英语']
    },
    {
      id: 'GP-397', module: 'english', topic: '持续开发', difficulty: 2, points: ['english|高频题材'],
      stem: 'In continuous development, small changes are integrated frequently so that problems are found early. The term “continuous development” refers to （ ）。',
      options: ['writing all code in one final step', 'testing only after release', 'working without any version control', 'frequently integrating and improving code during development'],
      answer: 3,
      explanation: '持续开发强调在开发过程中频繁集成小改动、持续验证与改进，以便尽早发现问题。一次性完成全部编码、发布后才测试或不用版本控制都与之相反。',
      tags: ['英语']
    },
    {
      id: 'GP-398', module: 'english', topic: '自动化过程', difficulty: 1, points: ['english|解题方法'],
      stem: 'In a DevOps context the verb “deploy” most nearly means （ ）。',
      options: ['release an application to a running environment', 'delete all source code', 'write a design document', 'buy new hardware'],
      answer: 0,
      explanation: 'deploy 在 DevOps 语境中指把应用发布、部署到运行环境。删除源代码、撰写设计文档或采购硬件都不是其含义。',
      tags: ['英语']
    },
    {
      id: 'GP-399', module: 'english', topic: 'DevOps 工作流', difficulty: 2, points: ['english|解题方法'],
      stem: 'A typical DevOps workflow includes plan, code, build, test, release, deploy, operate and monitor. The stage that verifies whether the code works as expected is called （ ）。',
      options: ['plan', 'test', 'deploy', 'monitor'],
      answer: 1,
      explanation: '在工作流中，test（测试）环节用于验证代码是否符合预期。plan 是计划，deploy 是部署上线，monitor 是上线后监控运行状态。',
      tags: ['英语']
    },
    {
      id: 'GP-400', module: 'security', topic: '安全文件传输', difficulty: 3, points: ['security|安全体系与管理'],
      stem: '甲要把合同文件传给乙，要求传输过程加密且能验证服务器身份。下列协议中最适合的是（ ）。',
      options: ['TFTP', 'Telnet', 'SFTP', 'SNMP'],
      answer: 2,
      explanation: 'SFTP 基于 SSH，提供加密通道和主机身份认证，可安全传输文件。TFTP 是无连接、无认证的简单文件传输协议，Telnet 以明文远程登录，SNMP 用于网络管理。',
      tags: ['理解']
    },
    {
      id: 'GP-401', module: 'security', topic: '杀毒软件', difficulty: 1, points: ['security|网络攻击与防护'],
      stem: '关于杀毒软件的使用，下列说法正确的是（ ）。',
      options: ['安装一次即可永久免疫所有新病毒', '只要开启防火墙就不再需要杀毒软件', '查杀病毒时不需要更新病毒库', '应定期更新病毒库并扫描，同时配合系统补丁'],
      answer: 3,
      explanation: '新病毒不断出现，必须定期更新病毒库并扫描，同时打补丁减少感染途径。杀毒软件不能提供永久免疫，防火墙与杀毒软件功能互补不能相互替代，不更新病毒库将漏掉新威胁。',
      tags: ['理解']
    },
    {
      id: 'GP-402', module: 'security', topic: '访问控制列表', difficulty: 3, points: ['security|安全体系与管理'],
      stem: '路由器上配置的访问控制列表若最后没有显式写出允许规则，通常隐含的处理是（ ）。',
      options: ['拒绝所有未被明确允许的流量', '允许所有未被明确拒绝的流量', '把流量全部转发给默认网关', '把流量全部丢弃并发送重定向报文'],
      answer: 0,
      explanation: '访问控制列表按自上而下顺序匹配，末尾隐含一条“拒绝所有”的规则，因此未被任何允许条目匹配的报文会被丢弃。默认允许会使前面拒绝规则之外的流量全部放行，转发给网关或发送重定向都不是其默认行为。',
      tags: ['易错']
    },
    {
      id: 'GP-403', module: 'network', topic: '远程登录协议', difficulty: 1, points: ['network|应用层与网络管理'],
      stem: '远程登录协议 Telnet 默认使用的 TCP 端口号是（ ）。',
      options: ['21', '23', '22', '80'],
      answer: 1,
      explanation: 'Telnet 默认使用 TCP 23 端口，以明文方式传送远程会话。21 端口用于 FTP 控制连接，22 端口用于加密的 SSH，80 端口用于 HTTP。',
      tags: ['必背']
    },
    {
      id: 'GP-404', module: 'network', topic: '无痕浏览', difficulty: 1, points: ['network|应用层与网络管理'],
      stem: '关于浏览器的无痕浏览模式，下列说法错误的是（ ）。',
      options: ['关闭窗口后不保留浏览历史', '不会长期保存 Cookie 中的登录状态', '可使本机访问完全匿名且不可被网站识别', '仍可能留下下载文件等本地痕迹'],
      answer: 2,
      explanation: '无痕模式只清除本机会话记录，网站仍可通过 IP、账号登录或指纹识别等方式识别用户，因此“完全匿名不可识别”的说法错误。不保留历史、不长期保存 Cookie 以及下载文件仍会留存都是其真实特点。',
      tags: ['易错']
    },
    {
      id: 'GP-405', module: 'security', topic: 'Web 安全', difficulty: 3, points: ['security|网络攻击与防护'],
      stem: '某论坛允许用户在评论中提交 HTML 内容，页面直接显示该内容后，其他用户浏览时弹出恶意脚本窗口。该漏洞属于（ ）。',
      options: ['SQL 注入', '重放攻击', '跨站请求伪造', '跨站脚本（XSS）'],
      answer: 3,
      explanation: '用户提交的脚本被浏览器当作页面代码执行，是典型的跨站脚本（XSS）。SQL 注入针对数据库查询，重放攻击重用合法报文，跨站请求伪造是诱导已登录用户提交非本意请求，都不符合题干现象。',
      tags: ['高频']
    },
    {
      id: 'GP-406', module: 'network', topic: '远程登录', difficulty: 1, points: ['network|应用层与网络管理'],
      stem: '管理员需要远程登录一台 Linux 服务器并以加密方式执行命令，应优先选用的协议是（ ）。',
      options: ['SSH', 'Telnet', 'FTP', 'HTTP'],
      answer: 0,
      explanation: 'SSH 为远程登录提供加密通道和身份认证，适合替代明文 Telnet。Telnet 明文传输口令，FTP 用于文件传输，HTTP 用于网页访问，均不适合作为安全的远程登录手段。',
      tags: ['高频']
    },
    {
      id: 'GP-407', module: 'network', topic: 'HTTP/HTTPS', difficulty: 2, points: ['network|应用层与网络管理'],
      stem: 'HTTPS 与 HTTP 的主要区别在于（ ）。',
      options: ['HTTPS 使用 UDP 而 HTTP 使用 TCP', 'HTTPS 在 HTTP 与 TCP 之间加入 SSL/TLS 层实现加密与身份认证', 'HTTPS 只能传送文本而 HTTP 可以传送图片', 'HTTPS 不需要域名解析'],
      answer: 1,
      explanation: 'HTTPS 在 HTTP 之下加入 SSL/TLS 安全层，通过证书验证服务器身份并加密传输内容，默认使用 TCP 443 端口；HTTP 默认使用 TCP 80。两者都基于 TCP，都能传送多媒体内容，也都依赖域名解析。',
      tags: ['高频']
    },
    {
      id: 'GP-408', module: 'network', topic: 'IP/MAC', difficulty: 3, points: ['network|IP 地址与子网'],
      stem: '在局域网通信中，IP 地址与 MAC 地址的作用分别是（ ）。',
      options: ['IP 地址在物理层寻址，MAC 地址在应用层寻址', '两者都在网络层用于跨路由器寻址', 'IP 地址用于网络层逻辑寻址，MAC 地址用于链路层物理寻址', 'MAC 地址用于全球范围寻址，IP 地址仅在同一网段有效'],
      answer: 2,
      explanation: 'IP 地址是网络层的逻辑地址，用于跨网络寻址和路由选择；MAC 地址是数据链路层的物理地址，用于同一链路内定位网卡。把 IP 归为物理层、认为两者都在网络层或把 MAC 用于全球寻址都不正确。',
      tags: ['理解']
    },
    {
      id: 'GP-409', module: 'security', topic: '入侵检测与防御', difficulty: 3, points: ['security|网络攻击与防护'],
      stem: '关于 IDS（入侵检测系统）与 IPS（入侵防御系统），下列说法正确的是（ ）。',
      options: ['IDS 部署在数据流路径中并直接阻断攻击', 'IPS 只能记录日志而不能采取动作', '两者功能完全相同，只是名称不同', 'IDS 旁路检测并告警，IPS 串联在链路中可实时阻断攻击'],
      answer: 3,
      explanation: 'IDS 通常以旁路方式监听流量，发现异常时告警；IPS 串联在网络路径中，可在检测到攻击时立即丢弃报文加以阻断。把 IDS 说成直接阻断、IPS 说成只能记录，或认为两者等价，都不准确。',
      tags: ['易错']
    },
    {
      id: 'GP-410', module: 'network', topic: 'www服务', difficulty: 1, points: ['network|应用层与网络管理'],
      stem: 'WWW 服务默认使用的 TCP 端口号是（ ）。',
      options: ['80', '21', '25', '110'],
      answer: 0,
      explanation: 'WWW 即万维网服务，基于 HTTP 协议，默认使用 TCP 80 端口。21 端口用于 FTP 控制连接，25 端口用于 SMTP，110 端口用于 POP3。',
      tags: ['必背']
    },
    {
      id: 'GP-411', module: 'network', topic: 'SNMP服务', difficulty: 3, points: ['network|应用层与网络管理'],
      stem: '网络管理员使用 SNMP 收集设备运行状态。关于 SNMP 的传输与操作，下列说法正确的是（ ）。',
      options: ['管理站读取代理信息使用 UDP 162 端口，告警使用 UDP 161 端口', '管理站读取代理信息使用 UDP 161 端口，代理主动上报告警使用 UDP 162 端口', 'SNMP 基于 TCP 25 端口并需要三次握手', 'SNMP 只能用于配置路由器而不能读取状态'],
      answer: 1,
      explanation: 'SNMP 代理在 UDP 161 端口接收读取与设置请求，管理站在 UDP 162 端口接收 Trap 告警。把两个端口说反、认为使用 TCP 25，或否认其读取状态的能力，均不正确。',
      tags: ['易错']
    },
    {
      id: 'GP-412', module: 'network', topic: 'DNS服务', difficulty: 1, points: ['network|应用层与网络管理'],
      stem: 'DNS 服务进行普通域名解析查询时，通常使用的传输层协议与端口是（ ）。',
      options: ['TCP 80', 'TCP 25', 'UDP 53', 'UDP 161'],
      answer: 2,
      explanation: 'DNS 常规查询使用 UDP 53 端口，报文较短时无需建立连接；区域传送等场景可能使用 TCP 53。TCP 80 用于 HTTP，TCP 25 用于 SMTP，UDP 161 用于 SNMP。',
      tags: ['必背']
    },
    {
      id: 'GP-413', module: 'security', topic: '安全协议', difficulty: 2, points: ['security|安全体系与管理'],
      stem: '下列协议与其安全用途的对应关系中，正确的是（ ）。',
      options: ['SSL/TLS 用于动态分配 IP 地址', 'PGP 用于域名解析', 'SET 用于远程终端登录', 'IPSec 用于在网络层保护 IP 通信'],
      answer: 3,
      explanation: 'IPSec 在网络层为 IP 报文提供认证与加密。SSL/TLS 用于传输层安全通信而非地址分配，PGP 用于邮件加密签名而非域名解析，SET 是安全电子交易协议而非远程登录协议。',
      tags: ['理解']
    },
    {
      id: 'GP-414', module: 'security', topic: '公开密钥加密', difficulty: 2, points: ['security|密码学基础'],
      stem: '公开密钥加密体制中，关于密钥分发下列说法正确的是（ ）。',
      options: ['公钥可以公开分发，私钥必须由所有者妥善保管', '公钥和私钥都可以公开发布', '私钥应随公钥一起发布以便对方验证', '每次通信前必须把私钥安全传送给对方'],
      answer: 0,
      explanation: '公钥体系中公钥可以公开传播，私钥只能由拥有者保存，绝不外泄。若把私钥发布或传送给对方，就破坏了非对称体制的安全基础，任何人都能冒充该用户。',
      tags: ['必背']
    },
    {
      id: 'GP-415', module: 'network', topic: 'POP3 端口', difficulty: 1, points: ['network|应用层与网络管理'],
      stem: 'POP3 协议默认使用的 TCP 端口号是（ ）。',
      options: ['110', '25', '143', '80'],
      answer: 1,
      explanation: 'POP3 默认使用 TCP 110 端口供客户端下载邮件。25 端口用于 SMTP 发送邮件，143 端口用于 IMAP，80 端口用于 HTTP。',
      tags: ['必背']
    },
    {
      id: 'GP-416', module: 'security', topic: '防火墙功能', difficulty: 1, points: ['security|网络攻击与防护'],
      stem: '防火墙的基本功能是（ ）。',
      options: ['查杀本机已感染的病毒', '为用户口令生成摘要', '按安全策略控制进出网络的访问', '自动修复操作系统漏洞'],
      answer: 2,
      explanation: '防火墙在内外网边界按规则检查并控制数据流的进出，是访问控制设备。查杀病毒由防病毒软件完成，口令摘要由散列算法生成，系统漏洞修补依靠补丁管理。',
      tags: ['理解']
    },
    {
      id: 'GP-417', module: 'network', topic: 'TCP 序号单位', difficulty: 3, points: ['network|TCP 与 UDP'],
      stem: 'TCP 某连接的起始序号为 1000，发送方连续发出 3 个报文段，每个报文段携带 100 字节数据，则这 3 个报文段全部发出后下一个待发送字节的序号是（ ）。',
      options: ['1003', '1100', '1200', '1300'],
      answer: 3,
      explanation: 'TCP 序号按字节计数而不是按报文段计数。起始序号 1000，3 个各 100 字节的报文段共占用 300 个字节序号，发完后下一个字节序号为 1300；1003 是误按报文段个数计算，1200 只是第三个报文段的起始序号。',
      tags: ['计算', '易错']
    },
    {
      id: 'GP-418', module: 'network', topic: '网络体系结构', difficulty: 2, points: ['network|分层模型'],
      stem: '计算机网络采用分层体系结构的主要好处是（ ）。',
      options: ['各层相对独立，便于实现、维护与标准化', '使所有层使用同一套协议', '取消层间接口以提高效率', '让物理层负责全部差错控制'],
      answer: 0,
      explanation: '分层把复杂问题分解为若干相对独立的功能模块，层间通过标准接口交互，便于实现、排错和互换设备。各层功能不同不可能统一协议，取消接口会破坏独立性，差错控制主要由数据链路层和传输层承担。',
      tags: ['理解']
    },
    {
      id: 'GP-419', module: 'network', topic: '以太网交换机层次', difficulty: 2, points: ['network|分层模型'],
      stem: '普通以太网交换机工作在 OSI 参考模型的（ ）。',
      options: ['物理层', '数据链路层', '网络层', '应用层'],
      answer: 1,
      explanation: '以太网交换机根据帧中的 MAC 地址进行转发，属于数据链路层设备；三层交换机才具备网络层路由功能。集线器工作在物理层，路由器工作在网络层，应用层协议由主机上的程序实现。',
      tags: ['高频']
    },
    {
      id: 'GP-420', module: 'network', topic: '以太网交换机管理对象', difficulty: 2, points: ['network|分层模型'],
      stem: '以太网交换机建立转发表并依据该表进行帧转发，表中主要记录的内容是（ ）。',
      options: ['IP 地址与子网掩码', '域名与 TTL 值', 'MAC 地址与端口的对应关系', 'TCP 端口号与连接状态'],
      answer: 2,
      explanation: '交换机读取进入端口的帧的源 MAC 地址，学习“MAC 地址—端口”映射并写入转发表，转发时按目的 MAC 查表。IP 地址与路由由路由器处理，域名与 TTL 属于 DNS，TCP 端口属于传输层。',
      tags: ['理解']
    },
    {
      id: 'GP-421', module: 'network', topic: 'HTTPS 协议', difficulty: 2, points: ['network|应用层与网络管理'],
      stem: 'HTTPS 默认使用的 TCP 端口号是（ ）。',
      options: ['20', '23', '80', '443'],
      answer: 3,
      explanation: 'HTTPS 在 TLS 保护下提供网页访问，默认使用 TCP 443 端口；普通 HTTP 使用 80 端口。20 端口用于 FTP 数据连接，23 端口用于 Telnet。',
      tags: ['必背']
    },
    {
      id: 'GP-422', module: 'security', topic: 'VLAN 作用', difficulty: 2, points: ['security|安全体系与管理'],
      stem: '在交换网络中划分 VLAN 的主要作用是（ ）。',
      options: ['在逻辑上隔离广播域，限制广播传播范围', '增加物理交换机的端口数量', '把 IP 地址转换为 MAC 地址', '对所有应用层数据加密'],
      answer: 0,
      explanation: 'VLAN 在二层交换机上按逻辑划分广播域，不同 VLAN 之间的广播不会互相传播，需通过三层设备才能通信，有利于隔离和安全管理。它不增加物理端口，地址转换由 ARP 完成，也不提供应用层加密。',
      tags: ['理解']
    },
    {
      id: 'GP-423', module: 'network', topic: '网络配置查看命令', difficulty: 1, points: ['network|应用层与网络管理'],
      stem: '在 Windows 主机上查看完整 TCP/IP 配置信息（包括 MAC 地址、DNS 服务器等）应使用（ ）。',
      options: ['ping', 'ipconfig /all', 'tracert', 'nslookup'],
      answer: 1,
      explanation: 'ipconfig /all 显示网卡的详细配置，包括 IP 地址、掩码、网关、DNS 与物理地址。ping 用于测试连通性，tracert 跟踪路径，nslookup 查询域名解析。',
      tags: ['必背']
    },
    {
      id: 'GP-424', module: 'security', topic: '数据可靠性措施', difficulty: 2, points: ['security|安全体系与管理'],
      stem: '为防止服务器硬盘故障导致数据丢失，最直接有效的措施是（ ）。',
      options: ['增加 CPU 主频', '扩大内存容量', '定期备份并采用 RAID 等冗余存储', '关闭系统日志'],
      answer: 2,
      explanation: '备份与冗余存储能在磁盘损坏时恢复数据，是保障数据可靠性的直接手段。提高 CPU 主频、扩大内存只影响性能，关闭日志反而削弱故障追踪能力。',
      tags: ['理解']
    },
    {
      id: 'GP-425', module: 'security', topic: '数据库攻击术语', difficulty: 3, points: ['security|网络攻击与防护'],
      stem: '攻击者向数据库查询接口提交参数时，通过拼接 UNION SELECT 语句把额外数据读入页面结果。这种攻击技术称为（ ）。',
      options: ['跨站脚本攻击', '会话固定攻击', '拒绝服务攻击', 'SQL 注入攻击'],
      answer: 3,
      explanation: '在输入参数中夹带 UNION SELECT 等语句片段以改变查询语义、读取额外数据，是 SQL 注入的典型手法。跨站脚本在浏览器执行脚本，会话固定针对会话标识，拒绝服务以耗尽资源为目的。',
      tags: ['易错']
    },
    {
      id: 'GP-426', module: 'security', topic: 'Hash 算法识别', difficulty: 2, points: ['security|密码学基础'],
      stem: '下列算法中，属于散列（Hash）算法的是（ ）。',
      options: ['SHA-1', 'RSA', 'AES', 'DES'],
      answer: 0,
      explanation: 'SHA-1 把任意长度输入映射为固定长度摘要，属于散列算法。RSA 是非对称加密算法，AES 和 DES 是对称分组加密算法，均不是摘要算法。',
      tags: ['必背']
    },
    {
      id: 'GP-427', module: 'security', topic: '哈希算法辨析', difficulty: 3, points: ['security|密码学基础'],
      stem: '关于 MD5 与 SHA 系列散列算法，下列说法正确的是（ ）。',
      options: ['散列算法可以用密钥解密还原出原文', 'MD5 产生 128 位摘要，SHA-1 产生 160 位摘要', '散列值长度随输入长度线性增长', '散列算法主要用于对数据进行加密传输'],
      answer: 1,
      explanation: 'MD5 输出 128 位摘要，SHA-1 输出 160 位摘要，摘要长度固定且不随输入变化。散列是单向函数，不能用密钥解密还原原文，其用途是完整性校验而非加密传输。',
      tags: ['易错']
    },
    {
      id: 'GP-428', module: 'security', topic: '报文摘要目的', difficulty: 2, points: ['security|认证与签名'],
      stem: '数据传输前计算报文摘要，接收方重新计算后再比较，其主要目的是（ ）。',
      options: ['提高数据压缩率', '隐藏发送方 IP 地址', '检测数据在传输过程中是否被篡改', '加快路由器的转发速度'],
      answer: 2,
      explanation: '摘要具有雪崩效应，内容稍有变化摘要就会明显不同，因此比对摘要可验证数据完整性、发现篡改。它与压缩、隐藏 IP 或提高转发速度没有关系。',
      tags: ['理解']
    },
    {
      id: 'GP-429', module: 'security', topic: '信息安全属性', difficulty: 1, points: ['security|安全体系与管理'],
      stem: '信息安全的三个基本属性（CIA）是（ ）。',
      options: ['完整性、可用性、可审计性', '机密性、可靠性、可维护性', '可控性、不可否认性、可恢复性', '机密性、完整性、可用性'],
      answer: 3,
      explanation: '信息安全的三要素是机密性、完整性和可用性，简称 CIA。可审计性、不可否认性等属于扩展的安全需求，不属于这三个基本属性。',
      tags: ['必背']
    },
    {
      id: 'GP-430', module: 'network', topic: '组播地址', difficulty: 2, points: ['network|IP 地址与子网'],
      stem: 'IPv4 中 D 类地址用于组播，其地址范围是（ ）。',
      options: ['224.0.0.0 到 239.255.255.255', '127.0.0.0 到 127.255.255.255', '192.168.0.0 到 192.168.255.255', '10.0.0.0 到 10.255.255.255'],
      answer: 0,
      explanation: 'D 类组播地址的最高 4 位为 1110，范围为 224.0.0.0～239.255.255.255。127 段是回环地址，192.168 和 10 段是私有单播地址。',
      tags: ['必背']
    },
    {
      id: 'GP-431', module: 'security', topic: '邮件安全·MIME', difficulty: 2, points: ['security|认证与签名'],
      stem: 'S/MIME 是在 MIME 基础上发展而来的邮件安全协议，它提供的主要安全服务是（ ）。',
      options: ['动态主机配置与地址租约管理', '邮件加密与数字签名', '域名到 IP 地址的解析', '局域网内 MAC 地址解析'],
      answer: 1,
      explanation: 'S/MIME 利用公钥体制对邮件内容加密并提供数字签名，保证机密性、完整性与来源认证。地址租约由 DHCP 管理，域名解析由 DNS 完成，MAC 地址解析由 ARP 完成。',
      tags: ['理解']
    },
    {
      id: 'GP-432', module: 'network', topic: 'VLAN 与 OSI 分层', difficulty: 3, points: ['network|分层模型'],
      stem: 'IEEE 802.1Q 通过在以太网帧中插入 VLAN 标签区分不同虚拟局域网。关于该标签与 OSI 分层的关系，下列说法正确的是（ ）。',
      options: ['VLAN 标签由网络层的 IP 首部字段实现', 'VLAN 标签属于应用层的会话标识', 'VLAN 标签位于数据链路层帧中，交换机据此隔离广播域', 'VLAN 标签只存在于物理层的电信号中'],
      answer: 2,
      explanation: '802.1Q 在以太网帧的源 MAC 地址之后插入 4 字节标签，属于数据链路层处理，交换机依据其中的 VLAN ID 转发并隔离广播域。它不是 IP 首部字段、应用层会话标识，也不是物理层电信号。',
      tags: ['易错']
    }
  ]);
})(window.RK);
