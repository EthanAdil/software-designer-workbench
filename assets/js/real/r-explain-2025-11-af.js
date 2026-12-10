/* 2025 下半年午卷片段四段解析 */
(function (RK) {
  'use strict';
  RK.real.registerExplanations({
    'ZR-2025-11-AF-05': { answer: 'Subject/Observer 接口、EventManager、空调与灯光两个观察者、模式优势。', idea: '一对多事件通知场景用观察者模式，把事件源与设备控制器解耦。', derivation: 'EventManager 维护观察者列表，离家/回家事件触发 notifyObservers；各控制器在 update 中按事件执行自身动作。', points: '观察者模式、Java 接口与集合', pitfalls: '同场次另有考点回忆版，题面不同源，本条按单源片段入库并标注待核对。', source: '依据人人文库片段（2026-12-10 检索）整理' }
  });
})(window.RK);
