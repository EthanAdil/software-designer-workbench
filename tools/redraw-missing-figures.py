#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
redraw-missing-figures.py —— 为无原图可用的缺图题按答案口径重绘示意图

仅用 Pillow（项目既有依赖），输出 WebP 到 assets/img/real/<卷>/。
每个重绘图都在题面 figures 中标注"按答案重绘，非原卷图"，避免与真题原图混淆。

用法：python tools/redraw-missing-figures.py            # 生成全部
      python tools/redraw-missing-figures.py --only q48 # 只生成某个
"""
import argparse
import os
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "img" / "real"

# 宋体/黑体：Windows 常见路径，找不到则回退默认
FONT_CANDIDATES = [
    "C:/Windows/Fonts/msyh.ttc",   # 微软雅黑
    "C:/Windows/Fonts/simsun.ttc", # 宋体
    "C:/Windows/Fonts/simhei.ttf", # 黑体
]

def font(size, bold=False):
    for p in FONT_CANDIDATES:
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, size)
            except Exception:
                pass
    return ImageFont.load_default()

def canvas(w, h, bg=(255, 255, 255)):
    im = Image.new("RGB", (w, h), bg)
    return im, ImageDraw.Draw(im)

def centered_box(d, box, text, fnt, fill=(0, 0, 0), outline=(0, 0, 0), width=2, bg=(255, 255, 255)):
    d.rectangle(box, fill=bg, outline=outline, width=width)
    x0, y0, x1, y1 = box
    b = d.textbbox((0, 0), text, font=fnt)
    tw, th = b[2] - b[0], b[3] - b[1]
    d.text(((x0 + x1 - tw) / 2 - b[0], (y0 + y1 - th) / 2 - b[1]), text, font=fnt, fill=fill)

def draw_q2023_strategy():
    """2023-05 试题五/六：策略模式类图（区间多种格式显示）"""
    im, d = canvas(820, 430)
    f = font(22); fs = font(17)
    d.text((25, 12), "策略模式类图（按题目答案重绘，原卷图标注“更新中”）", font=font(20), fill=(0, 0, 0))
    # Intervals（上下文）
    centered_box(d, (60, 70, 250, 170), "Intervals\n-printInterval(pr)", f, width=2)
    # PrintStrategy（接口）
    centered_box(d, (530, 70, 790, 170), "<<interface>>\nPrintStrategy\n+doPrint(val)", fs, width=2)
    # 关联：Intervals -> PrintStrategy
    d.line((250, 120, 530, 120), fill="black", width=2)
    d.text((350, 100), "持有策略", font=fs, fill=(0, 0, 0))
    # 三个具体策略
    names = ["PrintIntervalsComma", "PrintIntervalsDots", "PrintIntervalsLine"]
    for i, nm in enumerate(names):
        x = 60 + i * 255
        centered_box(d, (x, 280, x + 225, 370), nm + "\n+doPrint(val)", fs, width=2)
        d.line((660, 170, x + 112, 280), fill="black", width=2)  # 实现线（示意）
    d.text((660, 200), "implements", font=fs, fill=(0, 0, 0))
    out = OUT / "2023-05-af" / "q5-strategy-class.webp"
    out.parent.mkdir(parents=True, exist_ok=True)
    im.save(out, "WEBP", quality=90)
    print("saved", out)

def draw_q2024_dir():
    """2024-11 第1题：目录结构（相对路径 flash\\，绝对路径 \\Swtools\\flash\\）"""
    im, d = canvas(760, 420)
    f = font(22); fs = font(18)
    d.text((25, 12), "文件系统目录结构（按题目答案重绘）", font=font(20), fill=(0, 0, 0))
    # 根目录
    centered_box(d, (300, 65, 460, 125), "根目录 \\", f, width=2)
    # Swtools 子目录
    centered_box(d, (300, 175, 460, 235), "Swtools", f, width=2)
    d.line((380, 125, 380, 175), fill="black", width=2)
    # flash 子目录
    centered_box(d, (300, 285, 460, 345), "flash", f, width=2)
    d.line((380, 235, 380, 285), fill="black", width=2)
    # fault.swf 文件
    centered_box(d, (530, 285, 740, 345), "fault.swf", f, width=2)
    d.line((460, 315, 530, 315), fill="black", width=2)
    d.text((40, 370), "当前工作目录：Swtools；目标文件 fault.swf 位于其 flash 子目录。", font=fs, fill=(0, 0, 0))
    d.text((40, 395), "相对路径 flash\\；绝对路径 \\Swtools\\flash\\ → 答案 B", font=fs, fill=(0, 0, 0))
    out = OUT / "2024-11" / "q1-directory.webp"
    out.parent.mkdir(parents=True, exist_ok=True)
    im.save(out, "WEBP", quality=90)
    print("saved", out)

def draw_q2024_dfd():
    """2024-11 试题一：在线作业批改系统上下文图（E1学生/E2讲师/E3教务人员）"""
    im, d = canvas(820, 420)
    f = font(20); fs = font(17)
    d.text((25, 12), "在线作业批改系统上下文数据流图（按题目答案重绘）", font=font(20), fill=(0, 0, 0))
    centered_box(d, (330, 165, 490, 245), "在线作业\n批改系统", f, width=2)
    ext = [("E1 学生", 60), ("E2 讲师", 340), ("E3 教务人员", 620)]
    for nm, x in ext:
        centered_box(d, (x, 300, x + 150, 370), nm, fs, width=2)
        d.line((x + 75, 300, 410, 245), fill="black", width=2)
    d.text((60, 390), "D1 提交的作业表、D2 学生表、D3 讲师表、D4 批改后的作业表（0 层图数据存储）", font=fs, fill=(0, 0, 0))
    out = OUT / "2024-11-af" / "q1-dfd.webp"
    out.parent.mkdir(parents=True, exist_ok=True)
    im.save(out, "WEBP", quality=90)
    print("saved", out)

def draw_q2025_observer():
    """2025-11 试题五：观察者模式类图"""
    im, d = canvas(880, 500)
    f = font(20); fs = font(17)
    d.text((25, 12), "观察者模式类图（按题目答案重绘）", font=font(20), fill=(0, 0, 0))
    centered_box(d, (40, 70, 250, 160), "<<interface>>\nSubject\n+attach/detach\n+notifyObservers", fs, width=2)
    centered_box(d, (600, 70, 840, 160), "<<interface>>\nObserver\n+update(event)", fs, width=2)
    centered_box(d, (40, 270, 250, 360), "EventManager\n(implements Subject)", fs, width=2)
    d.line((145, 160, 145, 270), fill="black", width=2)
    d.line((250, 315, 600, 115), fill="black", width=2)
    centered_box(d, (330, 270, 590, 360), "AirConditioner / LightController\n(implements Observer)", fs, width=2)
    d.line((600, 115, 590, 270), fill="black", width=2)
    d.text((40, 400), "事件：离家 → 关闭空调与灯光；回家 → 打开空调(26℃)并调灯光为暖光", font=fs, fill=(0, 0, 0))
    d.text((40, 430), "主题与观察者解耦，新增设备无需修改 EventManager。", font=fs, fill=(0, 0, 0))
    out = OUT / "2025-11-af" / "q5-observer-class.webp"
    out.parent.mkdir(parents=True, exist_ok=True)
    im.save(out, "WEBP", quality=90)
    print("saved", out)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", help="只生成指定图（如 q48 / dir / dfd24 / observer / strategy / dfd24af）")
    args = ap.parse_args()
    jobs = {
        "q48": draw_q48_answer,
        "strategy": draw_q2023_strategy,
        "dir": draw_q2024_dir,
        "dfd24af": draw_q2024_dfd,
        "observer": draw_q2025_observer,
    }
    for name, fn in jobs.items():
        if args.only and args.only != name:
            continue
        fn()

def draw_q48_answer():
    """按答案口径重绘段页式地址结构：9位段号/11位页号/12位页内偏移"""
    im, d = canvas(900, 260)
    f = font(24); fs = font(20)
    d.text((30, 18), "段页式地址结构（按题目答案口径重绘：9/11/12）", font=font(21), fill=(0, 0, 0))
    # 32位：段号9(31-23)、页号11(22-12)、页内12(11-0)
    x0, y0, h = 40, 90, 70
    segw, pgw, offw = 9 * 24, 11 * 24, 12 * 24
    d.rectangle((x0, y0, x0 + segw, y0 + h), outline="black", width=2)
    d.rectangle((x0 + segw, y0, x0 + segw + pgw, y0 + h), outline="black", width=2)
    d.rectangle((x0 + segw + pgw, y0, x0 + segw + pgw + offw, y0 + h), outline="black", width=2)
    d.text((x0 + segw//2 - 40, y0 + 22), "段号(9位)", font=fs, fill=(0, 0, 0))
    d.text((x0 + segw + pgw//2 - 40, y0 + 22), "页号(11位)", font=fs, fill=(0, 0, 0))
    d.text((x0 + segw + pgw + offw//2 - 50, y0 + 22), "页内偏移(12位)", font=fs, fill=(0, 0, 0))
    for x, lab in [(x0, "31"), (x0 + segw, "23"), (x0 + segw + pgw, "12"), (x0 + segw + pgw + offw, "0")]:
        d.text((x - 5, y0 - 30), lab, font=fs, fill=(0, 0, 0))
    d.text((40, 185), "最多 512 段、每段最多 2048 页、页大小 4K → 答案 A", font=fs, fill=(0, 0, 0))
    d.text((40, 220), "注：本地另有原图 q48-segment.webp 显示 11/11/10 位数，与本图口径不同，两图并列供核对。", font=font(16), fill=(120, 0, 0))
    out = OUT / "2026-05" / "q48-segment-answer.webp"
    out.parent.mkdir(parents=True, exist_ok=True)
    im.save(out, "WEBP", quality=90)
    print("saved", out)

if __name__ == "__main__":
    main()
