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
import math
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

def draw_q2024_flow():
    """2024-11 第40/41题：路径覆盖 4 条、McCabe 环路复杂度 4 的程序图"""
    im, d = canvas(900, 520)
    fs = font(16); fnum = font(18); fsmall = font(13)
    d.text((25, 10), "程序控制流图（按公开解析的路径与结点口径重绘，非原卷图）", font=font(20), fill=(0, 0, 0))

    pos = {
        1: (70, 270), 2: (170, 270), 3: (280, 270), 4: (390, 270), 5: (500, 270),
        6: (610, 170), 7: (610, 370), 8: (730, 430), 9: (730, 370), 10: (730, 170),
        11: (830, 270),
    }
    r = 22

    def unit(a, b):
        dx, dy = b[0] - a[0], b[1] - a[1]
        n = math.hypot(dx, dy) or 1
        return dx / n, dy / n

    def arrow(a, b, lab=None, lab_pos=None):
        ux, uy = unit(a, b)
        p1 = (a[0] + ux * (r + 2), a[1] + uy * (r + 2))
        p2 = (b[0] - ux * (r + 3), b[1] - uy * (r + 3))
        d.line((p1[0], p1[1], p2[0], p2[1]), fill="black", width=2)
        ang = math.atan2(uy, ux)
        wing = 9
        a1, a2 = ang + math.pi * 0.82, ang - math.pi * 0.82
        d.polygon([
            p2,
            (p2[0] + wing * math.cos(a1), p2[1] + wing * math.sin(a1)),
            (p2[0] + wing * math.cos(a2), p2[1] + wing * math.sin(a2)),
        ], fill="black")
        if lab and lab_pos:
            d.text(lab_pos, lab, font=fsmall, fill=(0, 0, 0))

    # 先画边，结点后画以遮住线端
    arrow(pos[1], pos[2])
    arrow(pos[2], pos[3])
    arrow(pos[3], pos[4], "Y", (330, 240))
    arrow(pos[4], pos[5])
    arrow(pos[5], pos[6], "Y", (545, 205))
    arrow(pos[5], pos[7], "N", (545, 335))
    arrow(pos[6], pos[10])
    arrow(pos[7], pos[9], "Y", (658, 345))
    arrow(pos[7], pos[8], "N", (652, 410))
    arrow(pos[8], pos[9])
    arrow(pos[9], pos[10])
    arrow(pos[10], pos[11])

    # 判定结点 3 直接到出口 11（折线走上方，避免穿过图中间）
    d.line((280, 270 - r - 2, 280, 80), fill="black", width=2)
    d.line((280, 80, 830, 80), fill="black", width=2)
    arrow((830, 80), pos[11], "直接结束", (505, 60))

    for n, (x, y) in pos.items():
        col = (230, 240, 250) if n in (3, 5, 7) else (255, 255, 255)
        d.ellipse((x - r, y - r, x + r, y + r), fill=col, outline="black", width=2)
        b = d.textbbox((0, 0), str(n), font=fnum)
        d.text((x - (b[2] - b[0]) / 2 - b[0], y - (b[3] - b[1]) / 2 - b[1]), str(n), font=fnum, fill="black")
        if n in (3, 5, 7):
            b2 = d.textbbox((0, 0), "判定", font=fsmall)
            d.text((x - (b2[2] - b2[0]) / 2, y + r + 4), "判定", font=fsmall, fill=(0, 0, 0))

    d.text((25, 468), "11 个结点、13 条有向边；路径 4 条；V(G)=13-11+2=4", font=fs, fill=(0, 0, 0))
    d.text((25, 494), "浅蓝结点为判定点；该图按公开解析口径重绘，仅用于核对路径覆盖与环路复杂度。", font=fsmall, fill=(0, 0, 0))
    out = OUT / "2024-11" / "q40-41-flow.webp"
    out.parent.mkdir(parents=True, exist_ok=True)
    im.save(out, "WEBP", quality=90)
    print("saved", out)


def draw_q2024_pagetable():
    """2024-11 第56题：页表（公开解析给出 4KB 页、0→2、1→3，原卷图未公开）"""
    im, d = canvas(780, 450)
    f = font(22); fs = font(18); ft = font(20)
    d.text((25, 14), "页表结构（按公开解析口径重绘，非原卷图）", font=ft, fill=(0, 0, 0))
    d.text((40, 62), "页面大小：4KB = 4096 字节；逻辑地址 5844（十进制）", font=fs, fill=(0, 0, 0))
    # 页表：表头两列 + 两行映射
    x0, y0 = 150, 120
    cw, ch = 220, 70
    d.rectangle((x0, y0, x0 + cw, y0 + ch), outline="black", width=2)
    d.rectangle((x0 + cw, y0, x0 + 2 * cw, y0 + ch), outline="black", width=2)
    d.text((x0 + 70, y0 + 20), "页号", font=f, fill=(0, 0, 0))
    d.text((x0 + cw + 75, y0 + 20), "物理块号", font=f, fill=(0, 0, 0))
    for i, (pg, blk) in enumerate([("0", "2"), ("1", "3")]):
        yy = y0 + ch * (i + 1)
        d.rectangle((x0, yy, x0 + cw, yy + ch), outline="black", width=2)
        d.rectangle((x0 + cw, yy, x0 + 2 * cw, yy + ch), outline="black", width=2)
        b = d.textbbox((0, 0), pg, font=f)
        d.text((x0 + (cw - (b[2] - b[0])) / 2 - b[0], yy + 18), pg, font=f, fill=(0, 0, 0))
        b = d.textbbox((0, 0), blk, font=f)
        d.text((x0 + cw + (cw - (b[2] - b[0])) / 2 - b[0], yy + 18), blk, font=f, fill=(0, 0, 0))
    d.text((40, 355), "5844 ÷ 4096 = 1 余 1748：页号 1 → 物理块 3，页内偏移 1748", font=fs, fill=(0, 0, 0))
    d.text((40, 395), "公开解析来源：rk.51cto.com/article/605544；本图仅还原页表口径，非原卷图。",
           font=font(15), fill=(90, 90, 90))
    out = OUT / "2024-11" / "q56-pagetable.webp"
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
    ap.add_argument("--only", help="只生成指定图（如 q48 / dir / dfd24 / observer / strategy）")
    args = ap.parse_args()
    jobs = {
        "q48": draw_q48_answer,
        "strategy": draw_q2023_strategy,
        "dir": draw_q2024_dir,
        "flow": draw_q2024_flow,
        "pagetable": draw_q2024_pagetable,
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
