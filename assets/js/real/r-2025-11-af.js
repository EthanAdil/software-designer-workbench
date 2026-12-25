/* 2025 年下半年下午卷片段（只读归档，单源·待核对） */
(function (RK) {
  'use strict';
  RK.real.registerPaper({
    "key": "2025-11-af", "year": 2025, "half": "下半年", "label": "2025 年下半年 · 下午卷（片段）",
    "exam": "软件设计师（中级）· 下午卷（应用技术）", "paperType": "afternoon",
    "total": 6, "included": 1, "absent": "试题一~四、六：仅有考点回忆或题面片段，暂不入库。",
    "source": "docs/真题/（联网片段，未落盘）",
    "sourceLabel": "人人文库 2025 下半年下午试卷含答案（联网片段）",
    "answerSource": "同页题面与参考答案片段",
    "answerSourceUrl": "https://renrendoc.com/paper/440841033.html",
    "explanationSource": "依据公开题面与答案片段整理（四段自编）",
    "verified": "single-source", "pending": false,
    "sourceNote": "2026-12-10 联网检索片段入库；同一场次另有考点回忆版（视频学习网站/租车平台/无人机配送/N 皇后/桥接模式），与本页题面不同源，列入清单待核，不混入库。"
  });
  RK.real.register([
    {
      "id": "ZR-2025-11-AF-05", "paper": "2025-11-af", "no": 5,
      "difficulty": 3,
      "module": "programming-language", "topic": "观察者模式 · 智能家居联动", "kind": "case",
      "stem": "试题五（共 15 分）\n某智能家居系统需实现空调、灯光联动：离家事件关闭空调与灯光；回家事件打开空调（26℃）并调灯光为暖光。采用观察者（Observer）模式，类图如下。\n【问题 1】（4 分）定义抽象主题 Subject 与抽象观察者 Observer。\n【问题 2】（4 分）设计具体主题 EventManager，含注册/注销观察者与通知方法。\n【问题 3】（4 分）设计具体观察者“空调控制器”“灯光控制器”，实现 Observer 接口。\n【问题 4】（3 分）说明观察者模式在本场景的优势（至少两点）。",
      "figures": [{"src": "assets/img/real/2025-11-af/q5-observer-class.webp", "alt": "观察者模式类图：Subject/Observer 接口，EventManager 实现 Subject，AirConditioner/LightController 实现 Observer", "caption": "观察者模式类图（按答案口径重绘，非原卷图）"}],
      "blanks": [
        { "id": "q5-1", "label": "问题 1", "answerText": "interface Subject { void attach(Observer o); void detach(Observer o); void notifyObservers(String event); }；interface Observer { void update(String event); }" },
        { "id": "q5-2", "label": "问题 2", "answerText": "class EventManager implements Subject { private List<Observer> observers=new ArrayList<>(); public void attach(Observer o){observers.add(o);} public void detach(Observer o){observers.remove(o);} public void notifyObservers(String event){for(Observer o:observers) o.update(event);} }" },
        { "id": "q5-3", "label": "问题 3", "answerText": "class AirConditioner implements Observer { public void update(String event){ if(event.equals(\"离家\")) 关闭空调(); else if(event.equals(\"回家\")) 打开空调(26); } }；class LightController implements Observer { public void update(String event){ if(event.equals(\"离家\")) 关闭灯光(); else if(event.equals(\"回家\")) 调为暖光(); } }" },
        { "id": "q5-4", "label": "问题 4", "answerText": "主题与观察者解耦，新增设备无需修改 EventManager；一次事件可通知多个设备，联动规则集中且易扩展。" }
      ],
      "answerText": "Subject/Observer 接口、EventManager、两个具体观察者与模式优势。",
      "explanation": "观察者模式定义一对多依赖，主题状态变化自动通知所有观察者；本场景中事件管理器为具体主题，设备控制器为具体观察者。",
      "group": 1, "blank": 0, "verified": "single-source",
      "note": "2026-12-10 联网检索补齐；来源 https://renrendoc.com/paper/440841033.html ，答案按原页片段整理；同场次考点回忆版题面不同源，待核对。"
    }
  ]);
})(window.RK);
