/* r-explain-2020-11-af.js —— 2020 年下半年午卷四段解析（思路 / 推导 / 知识点 / 易错点） */
(function (RK) {
  'use strict';
  RK.real.registerExplanations({
    'ZR-2020-11-AF-01': {
      answer: 'E1 检测设备 / E2 管理员 / E3 检测业务员 / E4 监控人员；D1 模型信息表 / D2 检测信息表 / D3 基础信息表；4 条缺失流；缺陷检测结构化描述。',
      idea: '按说明中的交互角色定外部实体、按“系统存储”定数据存储，缺流由加工输入需求反推。',
      derivation: '检测设备上报图像、管理员设置基础信息并部署模型、检测业务员接收质量信息、监控人员接收模型运行情况；对应存储为模型、检测、基础信息；P2→P3 传产品监测信息、D3→P5 传监控规则、E3→P5 传远程控制命令、D3→P6 传基础信息；一张图像不合格即判产品不合格，是典型的 IF 判定。',
      points: 'DFD 实体/存储识别、补流、结构化语言',
      pitfalls: '“远程控制命令”来自检测业务员而非检测设备；结构化描述需写明不合格结果包含产品型号与不合格类型。',
      source: '依据本地卷面与卷内参考答案整理'
    },
    'ZR-2020-11-AF-02': {
      answer: '(a) 经理号、电话；(b) 地址、分公司编号、主管号；(c) 所属业务部编号；分公司 PK 分公司编号 / FK 经理号；业务部 PK 业务部编号 / FK 分公司编号、主管号；多值家属导致冗余与异常，需分解为职员1/职员2。',
      idea: '由“每个/多个”确定联系基数并把一端主码迁入另一端作外键；多值属性违反 1NF，需分表。',
      derivation: '分公司含经理号与电话、业务部含地址/分公司编号/主管号、职员含所属业务部编号；经理号与主管号分别是经理、主管实体的码，作外键；家庭成员姓名与成员关系在同一职员上可重复多组，形成部分依赖与冗余，分解为职员基本表与家属表。',
      points: '外键迁移、关系模式规范化、1NF 分解',
      pitfalls: '问题 1 解析未给答案，推导的四个联系已标「待核」；不要将家庭成员作为单值属性保留在职员表中。',
      source: '依据本地卷面与卷内参考答案整理'
    },
    'ZR-2020-11-AF-03': {
      answer: 'A1 房产经纪 / A2 系统管理员；U1 审批授权 / U2 修改房产信息 / U3 删除房产信息；(a) include、(b) extend；C1 Property / C2 House / C3 Cando / C4 User / C5 Manager / C6 Agent；AgentList 属性为负责该房产的起止时间。',
      idea: '参与者取系统外部角色，用例取动词；公共行为用 include，可选/条件行为用 extend；类图按泛化层次映射。',
      derivation: '经纪录入与查询房产，修改需管理员审批 → 审批授权是修改的包含用例；删除由管理员在停售后执行，属扩展；Property 泛化出 House/Cando，User 泛化出 Manager/Agent；经纪与房产间的多对多联系需带起止时间，故 AgentList 记录这两个属性。',
      points: '参与者/用例识别、include 与 extend、类图泛化、关联类属性',
      pitfalls: 'U1~U3 名称按卷面解析照录；AgentList 是关联类，别把经纪姓名当它的属性。',
      source: '依据本地卷面与卷内参考答案整理'
    },
    'ZR-2020-11-AF-04': {
      answer: '(1) k/=2；(2) k>1；(3) data[k-dk]>data[k]；(4) data[j+dk]=t；(5) 小于；(6) 否；(7) (4,9,-1,8,20,7,15)。',
      idea: '希尔排序按步长分组做直接插入排序，步长逐次减半至 1。',
      derivation: 'do 循环先 k/=2 再记录步长，直到 k<=1 停止；每趟按 dk 比较 data[k] 与 data[k-dk]，若逆序则暂存 t、搬移元素后回填 data[j+dk]=t；分组插入会跳过异组元素，故不稳定，平均复杂度低于 O(n^2)；n=7 时首趟 dk=3，按三组插入得 (4,9,-1,8,20,7,15)。',
      points: '希尔排序、步长序列、插入排序、稳定性',
      pitfalls: '第 (2) 空是 k>1 而非 k>=1；第 (4) 空回填位置是 j+dk。',
      source: '依据本地卷面与卷内参考答案整理'
    },
    'ZR-2020-11-AF-06': {
      answer: '(1) void buy(double money, WebService service)；(2) WebServiceMediator；(3) abstract void buyService(double money)；(4)(5) mediator.buy(money, this)。',
      idea: '中介者模式用中介对象封装同事间的交互，同事只依赖中介者接口。',
      derivation: 'WebServiceMediator 声明 buy 与两个 setter；抽象 WebService 持有中介者引用并声明抽象 buyService；Amazon/Ebay 的 buyService 把请求转发给 mediator.buy(money, this)，由具体中介者选择调用哪个平台的 search。',
      points: '中介者模式、Java 接口与抽象类、this 引用',
      pitfalls: '本地原卷只有试题六，不要补造试题五；具体同事调用的是 mediator.buy，不是直接调 search。',
      source: '依据本地卷面与卷内参考答案整理'
    }
  });
})(window.RK);
