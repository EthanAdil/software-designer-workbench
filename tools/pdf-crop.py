#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
pdf-crop.py —— 从真题 PDF 里裁出矢量图（没有独立图片对象的图）

思路：
  1) pypdfium2 渲染整页为位图；
  2) 用 `pdftotext -bbox` 取该页所有词的坐标，在位图上涂白 → 剩下就是线条/图形；
  3) 在「本题题干」到「下一题题干」的纵向带内，取剩余墨迹的外接框裁切并导出 WebP。

用法：
  python tools/pdf-crop.py --pdf <pdf> --probe "35."                 # 查某文本出现在哪页
  python tools/pdf-crop.py --pdf <pdf> --page 6 --from "35." --to "36." --out out.webp
  python tools/pdf-crop.py --pdf <pdf> --page 6 --from "35." --to "36." --debug page.png
"""
import argparse
import os
import re
import subprocess
import sys

try:
    import pypdfium2 as pdfium
    from PIL import Image, ImageDraw
except ImportError:  # pragma: no cover
    sys.exit("需要 pypdfium2 与 Pillow：pip install pypdfium2 pillow")

def page_blocks(page):
    """返回 [(text, (l, b, r, t))]，坐标为 PDF 点，原点左下"""
    tp = page.get_textpage()
    out = []
    for i in range(tp.count_rects()):
        rect = tp.get_rect(i)
        txt = tp.get_text_bounded(*rect)
        if txt:
            out.append((txt, rect))
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--pdf", required=True)
    ap.add_argument("--page", type=int, default=None, help="0 基页码")
    ap.add_argument("--probe", default=None)
    ap.add_argument("--from", dest="frm", default=None)
    ap.add_argument("--to", dest="to", default=None)
    ap.add_argument("--scale", type=float, default=3.0)
    ap.add_argument("--pad", type=int, default=12)
    ap.add_argument("--max-width", type=int, default=1400)
    ap.add_argument("--out", default=None)
    ap.add_argument("--debug", default=None)
    ap.add_argument("--auto", default=None, help="自动切块：输出前缀，如 .codebuddy/tmp/fig")
    ap.add_argument("--merge", type=int, default=10, help="相邻墨迹带间距小于该值则合并（像素）")
    ap.add_argument("--masked", default=None, help="导出去掉文字后的整页图（调试用）")
    ap.add_argument("--box", default=None, help="按页面百分比裁切：l,t,r,b（0~100），需同时给 --out")
    ap.add_argument("--stitch", default=None, nargs="+", help="跨页拼接：给出若干已裁好的图片，纵向拼接后输出")
    args = ap.parse_args()

    if args.stitch:
        if not args.out:
            sys.exit("--stitch 需要 --out")
        imgs = [Image.open(f).convert("RGB") for f in args.stitch]
        w = max(i.width for i in imgs)
        h = sum(i.height for i in imgs) + 10 * (len(imgs) - 1)
        canvas = Image.new("RGB", (w, h), "white")
        y = 0
        for im in imgs:
            canvas.paste(im, ((w - im.width) // 2, y))
            y += im.height + 10
        canvas.save(args.out, "WEBP", quality=90, method=6)
        print(f"拼接 {len(imgs)} 张 -> {args.out}  {canvas.size[0]}x{canvas.size[1]}")
        return

    pdf = pdfium.PdfDocument(args.pdf)

    if args.probe:
        n = 0
        for i in range(len(pdf)):
            for txt, box in page_blocks(pdf[i]):
                if args.probe in txt:
                    print(f"page {i}: {txt!r} box={tuple(round(v, 1) for v in box)}")
                    n += 1
        print(f"共 {n} 处")
        return

    if args.page is None and not args.auto:
        sys.exit("需要 --page")
    if args.auto and args.page is None:
        sys.exit("--auto 需要 --page")

    if (args.masked or args.box) and args.page is not None:
        page = pdf[args.page]
        W, H = page.get_size()
        img = page.render(scale=args.scale).to_pil().convert("RGB")
        sx, sy = img.width / W, img.height / H
        draw = ImageDraw.Draw(img)
        for _t, (l, b, r, t) in page_blocks(page):
            draw.rectangle([l * sx - 2, (H - t) * sy - 2, r * sx + 2, (H - b) * sy + 2], fill="white")
        if args.masked:
            img.save(args.masked)
            print("导出", args.masked, img.size)
        if args.box:
            if not args.out:
                sys.exit("--box 需要 --out")
            l, t, r, b = [float(v) for v in args.box.split(",")]
            box = (int(img.width * l / 100), int(img.height * t / 100),
                   int(img.width * r / 100), int(img.height * b / 100))
            fig = img.crop(box)
            fig.save(args.out, "WEBP", quality=90, method=6)
            print("导出", args.out, fig.size)
        return

    if args.auto:
        page = pdf[args.page]
        W, H = page.get_size()
        img = page.render(scale=args.scale).to_pil().convert("RGB")
        sx, sy = img.width / W, img.height / H
        draw = ImageDraw.Draw(img)
        for _t, (l, b, r, t) in page_blocks(page):
            draw.rectangle([l * sx - 2, (H - t) * sy - 2, r * sx + 2, (H - b) * sy + 2], fill="white")
        gray = img.convert("L").point(lambda v: 255 if v < 235 else 0)
        px = gray.load()
        rows = [any(px[x, y] for x in range(0, gray.width, 2)) for y in range(gray.height)]
        bands, start = [], None
        gap = 0
        mg = args.merge
        for y, ink in enumerate(rows):
            if ink:
                if start is None:
                    start = y
                gap = 0
            elif start is not None:
                gap += 1
                if gap > mg:
                    bands.append((start, y - gap)); start = None; gap = 0
        if start is not None:
            bands.append((start, len(rows) - 1))
        n = 0
        for (y0, y1) in bands:
            if y1 - y0 < 45:
                continue
            strip = gray.crop((0, y0, gray.width, y1 + 1))
            bbox = strip.getbbox()
            if not bbox:
                continue
            l, t, r, b = bbox
            if r - l < 90:
                continue
            pad = 6
            fig = img.crop((max(0, l - pad), max(0, y0 + t - pad), min(img.width, r + pad), min(img.height, y0 + b + pad)))
            n += 1
            out = f"{args.auto}_{n}.webp"
            fig.save(out, "WEBP", quality=90, method=6)
            print(f"{out}  {fig.size[0]}x{fig.size[1]}  y={y0}-{y1}")
        print(f"共 {n} 块")
        return

    if args.page is None or not args.out:
        sys.exit("需要 --page 与 --out")

    page = pdf[args.page]
    W, H = page.get_size()
    img = page.render(scale=args.scale).to_pil().convert("RGB")
    sx, sy = img.width / W, img.height / H
    draw = ImageDraw.Draw(img)
    words = page_blocks(page)

    # 1) 文字涂白（含 2px 外扩，避免字缘残留）
    for txt, (l, t, r, b) in words:
        draw.rectangle([l * sx - 2, t * sy - 2, r * sx + 2, b * sy + 2], fill="white")

    # 2) 纵向带
    def anchor(text):
        ys = [(H - t) * sy for txt, (l, b, r, t) in words if text in txt]
        return min(ys) if ys else None

    y_top = anchor(args.frm) if args.frm else 0
    if y_top is None:
        sys.exit(f"未找到起点文本：{args.frm}")
    y_bot = anchor(args.to) if args.to else img.height
    if y_bot is None:
        y_bot = img.height
    if y_bot <= y_top:
        y_top, y_bot = y_bot, y_top

    if args.debug:
        dbg = img.copy()
        ImageDraw.Draw(dbg).rectangle([0, y_top, img.width, y_bot], outline="red", width=3)
        dbg.save(args.debug)

    # 3) 墨迹外接框
    crop = img.crop((0, int(y_top), img.width, int(y_bot)))
    mask = crop.convert("L").point(lambda v: 255 if v < 235 else 0)
    bbox = mask.getbbox()
    if not bbox:
        sys.exit("带内没有剩余墨迹：可能该题无图，或图被文字框覆盖")

    l, t, r, b = bbox
    l = max(0, l - args.pad); t = max(0, t - args.pad)
    r = min(crop.width, r + args.pad); b = min(crop.height, b + args.pad)
    fig = crop.crop((l, t, r, b))
    if fig.width > args.max_width:
        ratio = args.max_width / fig.width
        fig = fig.resize((args.max_width, int(fig.height * ratio)), Image.LANCZOS)

    fig.save(args.out, "WEBP", quality=90, method=6)
    print(f"导出 {args.out}  {fig.size[0]}x{fig.size[1]}  {os.path.getsize(args.out)//1024} KB")


if __name__ == "__main__":
    main()
