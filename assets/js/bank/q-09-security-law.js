/* 信息安全（15 题）+ 标准化与知识产权（15 题） */
(function (RK) {
  RK.registerQuestions([
    {
      id: 'SEC-001', module: 'security', topic: '密码学', difficulty: 1, points: ['security|密码学基础'],
      stem: '下列属于对称加密算法的是（ ）。',
      options: ['DES', 'RSA', 'ECC', 'DSA'],
      answer: 0,
      explanation: '对称加密：DES、3DES、AES、IDEA、RC4；非对称：RSA、ECC、DSA、ElGamal。对称加密速度快，适合大数据量加密，但密钥分发困难。',
      tags: ['记忆', '必背']
    },
    {
      id: 'SEC-002', module: 'security', topic: '数字签名', difficulty: 2, points: ['security|认证与签名'],
      stem: '数字签名的正确做法是（ ）。',
      options: ['接收方用私钥签名，发送方用公钥验证', '发送方用私钥对消息摘要签名，接收方用发送方公钥验证', '发送方用公钥签名，接收方用私钥验证', '发送方用对称密钥签名，接收方用同一密钥验证'],
      answer: 1,
      explanation: '签名用发送方私钥（只有他能做，保证不可否认），验证用发送方公钥（大家都有）。注意与"加密传输"方向相反：加密用接收方公钥，解密用接收方私钥。',
      tags: ['概念', '高频']
    },
    {
      id: 'SEC-003', module: 'security', topic: '哈希', difficulty: 2, points: ['security|密码学基础'],
      stem: '关于哈希（散列）函数，下列说法正确的是（ ）。',
      options: ['哈希函数属于对称加密', 'SHA-1 输出 128 位摘要', 'MD5 输出 128 位摘要，SHA-1 输出 160 位，二者均不可逆', '哈希函数可以解密还原原文'],
      answer: 2,
      explanation: '哈希是单向压缩，不可逆，用于完整性校验与口令存储。MD5 输出 128 位（16 字节），SHA-1 输出 160 位（20 字节），SHA-256 输出 256 位。',
      tags: ['记忆', '易错']
    },
    {
      id: 'SEC-004', module: 'security', topic: 'PKI', difficulty: 2, points: ['security|认证与签名'],
      stem: '数字证书的主要作用是（ ）。',
      options: ['对文件内容进行压缩', '提高网络传输带宽', '替代对称加密算法', '证明公钥与持有者身份的绑定关系，防止中间人攻击'],
      answer: 3,
      explanation: '数字证书由 CA 签发，包含持有者信息、公钥与 CA 签名，用于证明"这个公钥确实属于这个人"。它解决公钥的真实性，是 HTTPS 信任链的基础。',
      tags: ['概念']
    },
    {
      id: 'SEC-005', module: 'security', topic: '防护技术', difficulty: 2, points: ['security|网络攻击与防护'],
      stem: '工作在应用层、能对具体应用协议内容进行细粒度控制的防火墙是（ ）。',
      options: ['应用代理防火墙', '包过滤防火墙', '状态检测防火墙', '网络地址转换设备'],
      answer: 0,
      explanation: '包过滤防火墙在网络层检查源/目的地址与端口，速度快但粒度粗；应用代理在应用层解析协议内容，安全性高但性能开销大。',
      tags: ['概念']
    },
    {
      id: 'SEC-006', module: 'security', topic: '恶意代码', difficulty: 2, points: ['security|网络攻击与防护'],
      stem: '不需要宿主程序、能通过网络自主复制传播的恶意代码是（ ）。',
      options: ['逻辑炸弹', '蠕虫', '病毒', '木马'],
      answer: 1,
      explanation: '病毒需寄生在宿主文件中才能传播；蠕虫可独立运行并利用网络漏洞自主扩散；木马伪装成正常程序以获取控制权；逻辑炸弹在特定条件下触发破坏。',
      tags: ['概念', '高频']
    },

    {
      id: 'LAW-001', module: 'standard-law', topic: '著作权', difficulty: 2, points: ['standard-law|著作权'],
      stem: '自然人的作品，其发表权与财产权的保护期为（ ）。',
      options: ['首次发表后 20 年', '永久保护', '作者终生及死后 50 年', '作者终生及死后 20 年'],
      answer: 2,
      explanation: '署名权、修改权、保护作品完整权永久保护；发表权与著作财产权为作者终生加死后 50 年（截止于第 50 年的 12 月 31 日）。法人作品为首次发表后 50 年。',
      tags: ['记忆', '必背']
    },
    {
      id: 'LAW-002', module: 'standard-law', topic: '专利', difficulty: 2, points: ['standard-law|专利与商标'],
      stem: '发明专利、实用新型专利、外观设计专利的保护期分别为（ ）。',
      options: ['10 年、20 年、10 年', '20 年、10 年、10 年', '15 年、10 年、20 年', '20 年、10 年、15 年'],
      answer: 3,
      explanation: '发明专利 20 年、实用新型 10 年、外观设计 15 年（2021 年修法后由 10 年延长为 15 年），均自申请日起算。旧版教材或旧题可能仍写外观设计 10 年。',
      tags: ['记忆', '易错']
    },
    {
      id: 'LAW-003', module: 'standard-law', topic: '标准化', difficulty: 1, points: ['standard-law|标准化'],
      stem: '我国国家标准代号中，GB/T 表示（ ）。',
      options: ['推荐性国家标准', '强制性国家标准', '国家军用标准', '企业标准'],
      answer: 0,
      explanation: 'GB 为强制性国家标准，GB/T 为推荐性国家标准；GJB 为国家军用标准；Q/ 开头为企业标准；DB 为地方标准；SJ 为电子行业标准。',
      tags: ['记忆']
    },
    {
      id: 'LAW-004', module: 'standard-law', topic: '著作权', difficulty: 3, points: ['standard-law|著作权'],
      stem: '甲委托乙开发一套软件，合同中未约定著作权归属，则著作权归（ ）。',
      options: ['国家所有', '乙（受托方）', '甲（委托方）', '双方共有'],
      answer: 1,
      explanation: '委托开发合同中，著作权归属由合同约定；无书面约定或约定不明时，著作权归受托方（开发者）。这是最容易被直觉答错的考点。',
      tags: ['概念', '易错']
    },
    {
      id: 'LAW-005', module: 'standard-law', topic: '商标', difficulty: 1, points: ['standard-law|专利与商标'],
      stem: '注册商标的有效期为 10 年，期满（ ）。',
      options: ['只能续展一次', '续展后有效期缩短为 5 年', '可以续展，每次续展有效期 10 年，且次数不限', '不得续展，需重新申请'],
      answer: 2,
      explanation: '商标注册有效期为 10 年，自核准注册之日起算；期满需要继续使用的，应在期满前 12 个月内办理续展，每次续展 10 年，可无限次续展（与专利不同）。',
      tags: ['记忆']
    },
    {
      id: 'LAW-006', module: 'standard-law', topic: '软件著作权', difficulty: 2, points: ['standard-law|著作权'],
      stem: '软件著作权保护的对象是（ ）。',
      options: ['软件开发所用的算法和思想', '软件的处理过程与运行方法', '软件所依赖的硬件设计', '计算机程序及其有关文档'],
      answer: 3,
      explanation: '软件著作权保护"程序及其文档"的表达形式，不保护开发所用的思想、处理过程、操作方法、数学概念。若算法具备新颖性、创造性、实用性，可通过专利保护。',
      tags: ['概念', '高频']
    },
    {
      id: 'SEC-007', module: 'security', topic: '密码学', difficulty: 1, points: ['security|密码学基础'],
      stem: 'AES 算法支持的密钥长度为（ ）。',
      options: ['128/192/256 位', '56 位', '64/128 位', '1024/2048 位'],
      answer: 0,
      explanation: 'AES 是分组长度固定 128 位、密钥可选 128/192/256 位的对称加密算法，取代了密钥仅 56 位的 DES。1024/2048 位是 RSA 的典型密钥长度，属非对称算法。',
      tags: ['记忆', '必背']
    },
    {
      id: 'SEC-008', module: 'security', topic: '密码学', difficulty: 2, points: ['security|密码学基础'],
      stem: 'TLS 采用"非对称加密协商会话密钥、对称加密传输数据"的混合体制，主要原因是（ ）。',
      options: ['非对称加密不需要密钥', '兼顾密钥分发的安全性与大数据量加密的效率', '非对称加密的速度比对称加密更快', '对称加密无法保证数据完整性'],
      answer: 1,
      explanation: '非对称加密解决了密钥分发与身份认证问题，但运算开销大、速度慢；对称加密速度快，但密钥需安全传递。混合体制用非对称加密安全地传递一次性会话密钥，再用对称密钥加密海量数据。',
      tags: ['概念', '高频']
    },
    {
      id: 'SEC-009', module: 'security', topic: 'MAC', difficulty: 2, points: ['security|认证与签名'],
      stem: '使用共享密钥生成消息认证码（MAC/HMAC）可以保证完整性与认证，但不能提供（ ）。',
      options: ['消息来源认证', '抗篡改能力', '不可否认性', '数据完整性'],
      answer: 2,
      explanation: 'MAC 的生成与验证都用同一共享密钥，通信双方都能生成合法 MAC，因此无法向第三方证明"消息确实是某一方发的"，即不提供不可否认性。数字签名用私钥签名、公钥验证，才能实现不可否认。',
      tags: ['概念', '易错']
    },
    {
      id: 'SEC-010', module: 'security', topic: '数字签名', difficulty: 2, points: ['security|认证与签名'],
      stem: '数字签名能够提供的安全服务是（ ）。',
      options: ['机密性与完整性，但不提供不可否认性', '只提供机密性', '机密性、完整性、可用性三者兼备', '完整性与不可否认性，但不提供机密性'],
      answer: 3,
      explanation: '签名过程是"对消息摘要用私钥加密"，验证时用公钥解密比对摘要，因此可发现篡改（完整性）并确认签名者身份（不可否认性）。签名不隐藏消息内容，机密性需另行加密。',
      tags: ['概念', '高频']
    },
    {
      id: 'SEC-011', module: 'security', topic: '防护技术', difficulty: 1, points: ['security|网络攻击与防护'],
      stem: 'DDoS 攻击的主要特征是（ ）。',
      options: ['利用大量分布的主机同时向目标发起请求，耗尽目标资源', '在目标主机上植入木马长期潜伏', '通过篡改 DNS 记录劫持域名', '伪造源 IP 进行单包探测'],
      answer: 0,
      explanation: 'DDoS（分布式拒绝服务）通过控制大量"肉鸡"或利用反射放大，同时向目标发送海量请求，耗尽带宽、连接数或 CPU，使正常用户无法访问。防御手段包括流量清洗、限速与任播分散。',
      tags: ['概念', '高频']
    },
    {
      id: 'SEC-012', module: 'security', topic: '防护技术', difficulty: 2, points: ['security|网络攻击与防护'],
      stem: '与 IDS 相比，IPS 的主要特点是（ ）。',
      options: ['仅能检测病毒，不能检测入侵', '串接在网络链路中，可对检测到的攻击主动阻断', '只旁路监听，不干扰正常流量', '只能记录日志，不能告警'],
      answer: 1,
      explanation: 'IDS 以旁路方式被动监听、发现异常后告警，不影响业务；IPS 串接在链路中，检测到攻击可实时丢弃或阻断流量，但部署不当可能成为性能瓶颈或单点故障。',
      tags: ['概念', '易错']
    },
    {
      id: 'SEC-013', module: 'security', topic: '安全体系', difficulty: 1, points: ['security|安全体系与管理'],
      stem: '下列各项中，不属于信息安全基本要素的是（ ）。',
      options: ['完整性', '不可否认性', '可扩展性', '机密性'],
      answer: 2,
      explanation: '信息安全五要素为机密性、完整性、可用性、可控性、不可否认性。可扩展性是软件设计层面的质量属性，不属于信息安全要素。',
      tags: ['记忆', '必背']
    },
    {
      id: 'SEC-014', module: 'security', topic: '安全体系', difficulty: 2, points: ['security|安全体系与管理'],
      stem: '我国网络安全等级保护制度将信息系统划分为（ ）个安全保护等级。',
      options: ['3 个', '4 个', '6 个', '5 个'],
      answer: 3,
      explanation: '等级保护分五级：一级（用户自主保护）至五级（专控保护），级别越高要求越严。金融、电力、医疗等关键信息基础设施通常要求三级及以上，需定期开展等级测评。',
      tags: ['记忆', '高频']
    },
    {
      id: 'SEC-015', module: 'security', topic: '安全体系', difficulty: 2, points: ['security|安全体系与管理'],
      stem: '信息安全风险评估的三个基本要素是（ ）。',
      options: ['资产、威胁、脆弱性', '用户、密码、权限', '硬件、软件、网络', '加密、认证、审计'],
      answer: 0,
      explanation: '风险评估围绕资产（有价值的信息与系统）、威胁（可能造成损害的因素）与脆弱性（可被利用的弱点）展开，综合三者评估风险大小，再依据风险等级选择规避、降低、转移或接受等处置措施。',
      tags: ['概念']
    },

    {
      id: 'LAW-007', module: 'standard-law', topic: '标准化', difficulty: 2, points: ['standard-law|标准化'],
      stem: '国家标准实施后，一般每隔（ ）年复审一次。',
      options: ['2', '5', '3', '10'],
      answer: 1,
      explanation: '标准实施后一般每 5 年复审一次，根据复审结论确定继续有效、修订或废止。标准复审保证了标准的时效性，避免技术落后或与现行法规冲突。',
      tags: ['记忆']
    },
    {
      id: 'LAW-008', module: 'standard-law', topic: '标准化', difficulty: 1, points: ['standard-law|标准化'],
      stem: '我国地方标准的代号是（ ）。',
      options: ['SJ', 'Q', 'DB', 'GB'],
      answer: 2,
      explanation: '标准代号：GB 强制性国家标准、GB/T 推荐性国家标准、DB 地方标准、SJ 电子行业标准、HB 航空行业标准、Q/ 企业标准。国际标准由 ISO、IEC、ITU 等组织发布。',
      tags: ['记忆']
    },
    {
      id: 'LAW-009', module: 'standard-law', topic: '著作权', difficulty: 3, points: ['standard-law|著作权'],
      stem: '一般职务作品的著作权归属是（ ）。',
      options: ['著作权与使用权全部归单位', '著作权归单位，作者仅有署名权', '著作权归国家所有', '著作权归作者，单位在其业务范围内享有两年优先使用权'],
      answer: 3,
      explanation: '一般职务作品著作权归作者（如教师编写的教案），单位有权在其业务范围内优先使用，作品完成两年内未经单位同意作者不得许可第三人以同样方式使用。特殊职务作品（主要利用单位物质技术条件且由单位承担责任）作者仅享有署名权。',
      tags: ['概念', '易错']
    },
    {
      id: 'LAW-010', module: 'standard-law', topic: '著作权', difficulty: 1, points: ['standard-law|著作权'],
      stem: '关于著作权，下列说法正确的是（ ）。',
      options: ['作品创作完成即自动产生，登记不是取得权利的前提', '必须办理登记才能取得著作权', '必须发表后才受著作权保护', '著作权只保护思想，不保护表达'],
      answer: 0,
      explanation: '著作权自作品创作完成之日起自动产生，登记（包括软件著作权登记）是自愿的，主要作用是公示与举证。著作权保护的是表达形式，不保护思想、方法、算法本身。',
      tags: ['概念', '必背']
    },
    {
      id: 'LAW-011', module: 'standard-law', topic: '专利', difficulty: 1, points: ['standard-law|专利与商标'],
      stem: '授予发明和实用新型专利的实质性条件是（ ）。',
      options: ['价值性、保密性、实用性', '新颖性、创造性、实用性', '独创性、可复制性、合法性', '新颖性、独创性、美观性'],
      answer: 1,
      explanation: '发明与实用新型须具备三性：新颖性（不属于现有技术）、创造性（与现有技术相比有突出的实质性特点和显著进步）、实用性（能制造使用并产生积极效果）。外观设计专利的条件是新设计、富有美感并适于工业应用。',
      tags: ['记忆', '必背']
    },
    {
      id: 'LAW-012', module: 'standard-law', topic: '商业秘密', difficulty: 2, points: ['standard-law|专利与商标'],
      stem: '商业秘密的保护期限是（ ）。',
      options: ['首次发表后 50 年', '固定 10 年，可续展', '无固定期限，只要满足不为公众知悉、有商业价值并采取保密措施即受保护', '申请日起 20 年'],
      answer: 2,
      explanation: '商业秘密不适用专利、商标那种法定的保护期，而是"只要秘密状态未被破坏就持续受保护"，一旦被公开即失去保护。其构成要件：不为公众所知悉、具有商业价值、权利人采取了保密措施。',
      tags: ['概念', '易错']
    },
    {
      id: 'LAW-013', module: 'standard-law', topic: '侵权', difficulty: 2, points: ['standard-law|侵权与责任'],
      stem: '下列行为中，属于著作权合理使用的是（ ）。',
      options: ['将他人软件复制后出售给同事', '未经许可把他人小说改编成电影并公映', '超出许可数量在公司的服务器上安装软件', '为个人学习、研究而使用他人已发表的作品'],
      answer: 3,
      explanation: '合理使用指法律允许的、可不经许可且不付报酬的使用，如个人学习研究、新闻报道、课堂教学少量引用等，但应指明作者与作品名称且不得影响作品的正常使用。其余三项均为侵权行为。',
      tags: ['概念', '高频']
    },
    {
      id: 'LAW-014', module: 'standard-law', topic: '侵权', difficulty: 1, points: ['standard-law|侵权与责任'],
      stem: '下列行为中，构成软件著作权侵权的是（ ）。',
      options: ['超出许可协议允许的数量安装、使用软件', '为学习目的阅读软件源代码', '购买正版软件后备份一份防止损坏', '在论文中引用软件的设计思想'],
      answer: 0,
      explanation: '超许可数量安装属于未经许可的复制，构成侵权。合法备份、学习研究、借鉴思想与算法均不侵权（著作权保护表达而不保护思想）。反编译若超出法律允许的范围（如为兼容性研究）也可能侵权。',
      tags: ['概念']
    },
    {
      id: 'LAW-015', module: 'standard-law', topic: '侵权', difficulty: 3, points: ['standard-law|侵权与责任'],
      stem: '根据《计算机软件保护条例》，软件复制品的发行者不能证明其发行的复制品有合法来源的，应当（ ）。',
      options: ['一律由最终用户承担责任', '承担法律责任', '不承担任何责任', '只承担道义责任'],
      answer: 1,
      explanation: '条例规定：软件复制品的出版者、制作者不能证明其出版、制作有合法授权的，或者复制品的发行者、出租者不能证明其发行、出租的复制品有合法来源的，应当承担法律责任。能证明合法来源的，实践中可免除赔偿责任，但仍须停止销售侵权复制品。',
      tags: ['概念', '难点']
    }
    ,
    {
      id: 'SEC-022', module: 'security', topic: '安全属性·可控性', difficulty: 2, points: ['security|安全体系与管理'],
      stem: '依据安全策略对信息的访问和传播进行授权、监控与调整，使系统始终处于预期的受控状态，这体现的信息安全基本属性是（ ）。',
      options: ['可用性', '可控性', '不可否认性', '完整性'],
      answer: 1,
      explanation: '可控性指对信息的访问、传播与使用实施授权和监控，使系统保持可管理的受控状态；可用性指授权用户在需要时可正常使用系统，不可否认性指行为者无法抵赖自己的行为，完整性指信息不被未授权篡改。可审计性通常作为可控性的支撑属性，通过日志与审查实现。',
      tags: ['概念']
    },
    {
      id: 'SEC-023', module: 'security', topic: '认证方式', difficulty: 1, points: ['security|认证与签名'],
      stem: '身份认证三要素中，"用户名 + 口令"属于（ ）。',
      options: ['用户知道的东西', '用户拥有的东西', '用户具备的特征', '用户所在的位置'],
      answer: 0,
      explanation: '认证三要素：所知道的（口令/PIN）、所拥有的（证书/令牌）、所具备的（指纹/虹膜）。单因素口令最弱，多因素组合更安全。',
      tags: ['概念']
    },
    {
      id: 'SEC-025', module: 'security', topic: '访问控制', difficulty: 2, points: ['security|认证与签名'],
      stem: '依据安全标签实施强制授权访问的模型是（ ）。',
      options: ['DAC', 'RBAC', 'MAC', 'ABAC'],
      answer: 2,
      explanation: 'MAC 强制访问控制由系统按安全标签决定访问权限，用户不能自主转让；DAC 由资源所有者自主授权，RBAC 把权限绑定角色。',
      tags: ['概念', '易错']
    },
    {
      id: 'SEC-026', module: 'security', topic: 'Web安全', difficulty: 2, points: ['security|网络攻击与防护'],
      stem: '通过在输入中拼接 SQL 语句以操纵后台数据库的攻击是（ ）。',
      options: ['XSS', 'CSRF', 'DDoS', 'SQL 注入'],
      answer: 3,
      explanation: 'SQL 注入把恶意 SQL 拼进输入参数，从而绕过认证或读写数据；XSS 注入脚本到页面，CSRF 冒用用户身份发请求，DDoS 耗尽资源。',
      tags: ['概念', '易错']
    },
    {
      id: 'SEC-027', module: 'security', topic: '漏洞扫描', difficulty: 1, points: ['security|网络攻击与防护'],
      stem: '主动探测系统已知漏洞并给出清单的安全工具是（ ）。',
      options: ['漏洞扫描器', '防火墙', '入侵检测系统', '防病毒软件'],
      answer: 0,
      explanation: '漏洞扫描器按规则主动探测主机/应用的已知漏洞；IDS 被动检测告警、IPS 主动阻断，防火墙按策略过滤流量，防病毒针对恶意代码。',
      tags: ['概念']
    },
    {
      id: 'LAW-022', module: 'standard-law', topic: '标准化', difficulty: 1, points: ['standard-law|标准化'],
      stem: '标准代号 GB/T 表示（ ）。',
      options: ['强制性国家标准', '推荐性国家标准', '行业标准', '地方标准'],
      answer: 1,
      explanation: 'GB 为强制性国家标准，GB/T 为推荐性国家标准；DB 为地方标准，Q 为企业标准，SJ 为电子行业行业标准。',
      tags: ['概念']
    },
    {
      id: 'LAW-023', module: 'standard-law', topic: '法人软件著作权保护期', difficulty: 2, points: ['standard-law|著作权'],
      stem: '关于法人软件著作权与自然软件著作权的保护期，下列说法正确的是（ ）。',
      options: ['法人软件为作者终生及死后 50 年，自然人软件为首次发表后 50 年', '法人软件为首次发表后 50 年（截止于第 50 年的 12 月 31 日），自然人软件为作者终生及死后 50 年', '二者均为首次发表后 50 年，且创作完成即起算', '二者均永久保护，无期限限制'],
      answer: 1,
      explanation: '《计算机软件保护条例》：法人或其他组织的软件著作权保护期为 50 年，截止于软件首次发表后第 50 年的 12 月 31 日（开发完成后 50 年内未发表的不再保护）；自然人的软件著作权为终生及死后 50 年，合作开发的截止于最后死亡者死后第 50 年的 12 月 31 日。署名权、修改权、保护作品完整权则永久保护。',
      tags: ['概念', '必背']
    },
    {
      id: 'LAW-024', module: 'standard-law', topic: '合作开发软件著作权归属', difficulty: 2, points: ['standard-law|著作权'],
      stem: '甲、乙两单位合作开发一套软件，各部分紧密耦合、无法分割使用，且双方未约定著作权归属。该软件的著作权应（ ）。',
      options: ['归牵头单位甲所有', '归出资较多的一方所有', '由甲、乙共同享有，通过协商一致行使', '归国家所有'],
      answer: 2,
      explanation: '《计算机软件保护条例》：合作开发软件的著作权归属由书面合同约定；无约定或约定不明，软件可以分割使用的，各开发者对各自开发的部分单独享有著作权（不得扩展到整体）；不能分割使用的，由各合作开发者共同享有，通过协商一致行使。本题明确无法分割，故为共同享有。与委托开发（无约定归受托方）不同。',
      tags: ['概念', '易错']
    },
    {
      id: 'LAW-025', module: 'standard-law', topic: '专利与知识产权', difficulty: 1, points: ['standard-law|专利与商标'],
      stem: '我国发明专利的保护期为（ ）。',
      options: ['20 年', '10 年', '15 年', '50 年'],
      answer: 0,
      explanation: '发明专利 20 年、实用新型 10 年、外观设计 15 年，均自申请日起算；商标 10 年且可无限续展。',
      tags: ['概念', '必背']
    },
    {
      id: 'LAW-026', module: 'standard-law', topic: '商标', difficulty: 1, points: ['standard-law|专利与商标'],
      stem: '注册商标保护期届满后的正确处理是（ ）。',
      options: ['自动失效且不可恢复', '可以续展，每次 10 年', '自动转为商业秘密', '保护期延长到 50 年'],
      answer: 1,
      explanation: '商标保护期 10 年，期满前可申请续展，每次续展 10 年、次数不限；这是与专利保护期最易混的数字。',
      tags: ['概念']
    }
  ]);
})(window.RK);
