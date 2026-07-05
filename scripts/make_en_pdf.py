#!/usr/bin/env python3
# Builds an English-overlay translation of the HDKJK007 / W42 spec PDF.
# Each page = the original rendered page with English overlaid: text columns
# translated in place (white panels), diagram titles/labels/legends overlaid.
# Output: public/doors/HDKJK007-W42-spec-EN.pdf
import os
from PIL import Image, ImageDraw, ImageFont

SRC = "public/doors"
REG = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
BLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
def F(sz, bold=False): return ImageFont.truetype(BLD if bold else REG, sz)
CJKF = "/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc"
def CJ(sz): return ImageFont.truetype(CJKF, sz)

def wrap(draw, text, font, maxw):
    words, lines, cur = text.split(" "), [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if draw.textlength(t, font=font) <= maxw or not cur:
            cur = t
        else:
            lines.append(cur); cur = w
    if cur: lines.append(cur)
    return lines

def para(draw, x, y, text, font, maxw, fill=(15,30,51), gap=9, lh=None):
    lh = lh or (font.size + 10)
    for ln in wrap(draw, text, font, maxw):
        draw.text((x, y), ln, font=font, fill=fill); y += lh
    return y + gap

def box(draw, xy, fill): draw.rectangle(xy, fill=fill)

def page(n):
    return Image.open(f"{SRC}/spec-p{n}.png").convert("RGB")

pages = []
WHITE = (255,255,255)

# ---------- Page 1 ----------
im = page(1); d = ImageDraw.Draw(im)
box(d,(335,238,1170,332),WHITE)
d.text((350,250),"Beijing Hongdian Technology Co., Ltd.",font=F(38,True),fill=(15,30,51))
box(d,(168,360,1172,448),WHITE)
d.text((180,376),"HDKJK007 — Door Open / Close System Specification",font=F(31,True),fill=(15,30,51))
box(d,(150,824,1176,1530),WHITE)
y=846; lab=F(28,True); val=F(28)
rows=[("Product model:","HDKJK007"),("Product name:","W42 door opener"),
      ("Working voltage:","DC 24 V"),("Motor power:","62 W"),("Housing material:",""),
      ("    Dimensions:","160 (L) × 46 (W) × 85 (H) mm"),
      ("    Material:","aluminium-alloy gearbox housing"),
      ("    Colour:","lead-grey (aluminium) + black"),
      ("Output torque:","≤ 350 kgf·cm"),("Working temperature:","−20 °C to 45 °C"),
      ("Control method:","(continued on next page)")]
for k,v in rows:
    d.text((180,y),k,font=lab,fill=(15,30,51))
    if v: d.text((180+max(360,d.textlength(k,font=lab)+24),y),v,font=val,fill=(40,55,80))
    y+=60
pages.append(im)

# ---------- Page 2 ----------
im = page(2); d = ImageDraw.Draw(im)
box(d,(150,140,1176,930),WHITE)
y=158
d.text((180,y),"Control interfaces:",font=F(28,True),fill=(15,30,51)); y+=52
for t in ["1.  Dry-contact interfaces × 2",
          "2.  Universal door-lock & access-control interface × 1",
          "3.  Serial communication interface × 1"]:
    d.text((205,y),t,font=F(27),fill=(40,55,80)); y+=48
y=para(d,180,y+4,"Compatible locks: smart locks, electronic locks, access control, building intercoms, card readers and other door-control devices available on the market.",F(27),1000,fill=(40,55,80))
y+=6
d.text((180,y),"Electrical characteristics:",font=F(28,True),fill=(15,30,51)); y+=52
for t in ["Working voltage:  DC 24 V",
          "Current:  standby 28 mA · no-load 100–300 mA · max 2200 mA (2.2 A)",
          "Open / close cycles:  100,000+ (standard door, 24-hour auto cycling)",
          "Communication:  Bluetooth",
          "Configuration:  WeChat mini-program (via Bluetooth)"]:
    y=para(d,205,y,t,F(27),980,fill=(40,55,80),gap=4)
pages.append(im)

# ---------- Page 3 ----------
im = page(3); d = ImageDraw.Draw(im)
box(d,(150,150,930,238),WHITE)
d.text((180,164),"Interface — detailed description",font=F(34,True),fill=(15,30,51))
box(d,(150,660,1180,1535),WHITE)
y=678
terms=[("①","Door-closed output (single-door): outputs a low-level signal once the door is fully closed. Left pin = signal, right pin = ground."),
("②","Lock / access sense: connect across a smart-lock motor (to detect rotation) or an access-control maglock. Max 30 V; polarity-independent."),
("③","Dry-contact OPEN trigger: low-level, built-in 3.3 V pull-up. Left = ground; right = signal 2 then signal 1. Short signal 1 to ground to open; signal 2 identical."),
("④","Serial communication: for control / configuration. 9600 baud."),
("⑤ ⑧ ⑩","Reserved interfaces (currently unused)."),
("⑥ ⑦","24 V DC power: observe polarity; reverse-connection protected."),
("⑨","Anti-pinch: low-level, built-in 3.3 V pull-up. Short to ground to trigger.")]
for n,t in terms:
    d.text((180,y),n,font=F(27,True),fill=(29,78,216))
    y=para(d,300,y,t,F(26),880,fill=(40,55,80),gap=12)
pages.append(im)

# ---------- dark-diagram helper ----------
def dark_at(im,x,y): return im.getpixel((x,y))

# ---------- Page 4 ----------
im = page(4); d = ImageDraw.Draw(im); dk=dark_at(im,210,340)
box(d,(168,140,945,226),WHITE)
d.text((180,154),"Exterior dimensions (opener · push rod · slide rail)",font=F(33,True),fill=(15,30,51))
box(d,(452,298,800,354),dk); d.text((480,310),"Door operator — dimensions",font=F(26,True),fill=WHITE)
box(d,(452,898,702,956),dk); d.text((475,912),"Push rod & slide rail",font=F(26,True),fill=WHITE)
box(d,(170,1255,1050,1340),WHITE)
para(d,180,1262,"Drawing labels:  堵头 = end cap · 推杆 = push rod · 滑块 = slider · 滑轨 = rail.  All dimensions in mm.",CJ(22),860,fill=(40,55,80),gap=2)
pages.append(im)

# ---------- Page 5 ----------
im = page(5); d = ImageDraw.Draw(im); dk=dark_at(im,210,340)
box(d,(168,158,530,232),WHITE)
d.text((180,172),"Installation cut-out drawing",font=F(33,True),fill=(15,30,51))
box(d,(338,304,744,386),dk); d.text((362,332),"Opener mounting-hole layout",font=F(25,True),fill=WHITE)
box(d,(450,898,747,956),dk); d.text((472,912),"Rail mounting-hole layout",font=F(25,True),fill=WHITE)
box(d,(170,1285,1055,1440),WHITE)
para(d,180,1292,"Key notes:  4× M5 screw holes.  Opener cut-out depth > 100 mm; rail cut-out depth 19 mm.  Cut at, or a few mm from, the step edge.  Vertical labels mark the door-leaf top edge / door-frame top edge (hinge side).  Dimensions in mm.",F(23),870,fill=(40,55,80),gap=2)
pages.append(im)

# ---------- Page 6 ----------
im = page(6); d = ImageDraw.Draw(im); dk=dark_at(im,210,330)
box(d,(168,158,808,236),WHITE)
d.text((180,172),"Cut-out & installation diagrams",font=F(33,True),fill=(15,30,51))
box(d,(666,284,1010,354),dk); d.text((680,308),"Cut-out location diagram",font=F(22,True),fill=WHITE)
box(d,(532,666,762,763),dk); d.text((546,676),"Opener install",font=F(22,True),fill=WHITE); d.text((546,706),"45° top view",font=F(22,True),fill=WHITE)
box(d,(790,666,1014,763),dk); d.text((800,676),"Rail install",font=F(22,True),fill=WHITE); d.text((800,706),"45° bottom view",font=F(22,True),fill=WHITE)
box(d,(170,905,1055,1010),WHITE)
para(d,180,912,"Labels:  门梁 = lintel · 门框 = door frame · 门板 = door leaf · 推杆 = push rod · 导轨 / 滑轨 = rail · 开门机 = opener.",CJ(22),870,fill=(40,55,80),gap=2)
pages.append(im)

# ---------- Page 7 ----------
im = page(7); d = ImageDraw.Draw(im); dk=dark_at(im,1000,400)
box(d,(168,158,712,238),WHITE)
d.text((180,176),"Door-opener pre-embedded wiring diagram",font=F(31,True),fill=(15,30,51))
box(d,(424,502,985,695),dk)
d.text((435,512),"Red:  opener power + anti-pinch signal wires",font=F(27,True),fill=(239,68,68))
d.text((435,572),"Green:  main opener ↔ door-lock signal wire",font=F(27,True),fill=(34,197,94))
d.text((435,632),"Yellow:  anti-pinch sensor wire",font=F(27,True),fill=(234,179,8))
pages.append(im)

out = f"{SRC}/HDKJK007-W42-spec-EN.pdf"
pages[0].save(out, save_all=True, append_images=pages[1:], format="PDF", resolution=144.0)
# also save page PNGs for the on-page preview
for i,p in enumerate(pages,1): p.save(f"{SRC}/spec-en-p{i}.png")
print("wrote", out, "and", len(pages), "EN page PNGs")
