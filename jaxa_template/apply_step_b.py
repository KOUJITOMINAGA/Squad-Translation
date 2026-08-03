#!/usr/bin/env python3
"""Step B implementation:
1. Delete slide 13 (book license notice) and its notes.
2. Rewrite slide 55's leftover book-specific instruction note.
3. Add a usage-guide slide + 10 section-divider slides.
4. Reorder the deck into the agreed 10-category section structure.
"""
import os
import re

BASE = "unpacked"
SLIDES = f"{BASE}/ppt/slides"
RELS = f"{SLIDES}/_rels"
NOTES = f"{BASE}/ppt/notesSlides"
NOTES_RELS = f"{NOTES}/_rels"
CT_PATH = f"{BASE}/[Content_Types].xml"
PRES_PATH = f"{BASE}/ppt/presentation.xml"
PRES_RELS_PATH = f"{BASE}/ppt/_rels/presentation.xml.rels"

SLIDE_CT = "application/vnd.openxmlformats-officedocument.presentationml.slide+xml"

# ---------------------------------------------------------------------------
# 1. Fix slide 55's leftover book-specific instruction text
# ---------------------------------------------------------------------------
p = f"{SLIDES}/slide55.xml"
s = open(p, encoding="utf-8").read()
old = "本書の手順に従って、ぼかしを適用した画像を背景に挿入ください。"
new = "背景にはお好みの画像(ぼかし推奨)を挿入してください。"
if old in s:
    s = s.replace(old, new)
    open(p, "w", encoding="utf-8").write(s)
    print("slide55 note rewritten")
else:
    print("slide55 note already rewritten, skipping")

# ---------------------------------------------------------------------------
# 2. Delete slide 13 + notesSlide1
# ---------------------------------------------------------------------------
for f in (f"{SLIDES}/slide13.xml", f"{RELS}/slide13.xml.rels",
          f"{NOTES}/notesSlide1.xml", f"{NOTES_RELS}/notesSlide1.xml.rels"):
    if os.path.exists(f):
        os.remove(f)
        print("removed", f)

ct = open(CT_PATH, encoding="utf-8").read()
for target in ("/ppt/slides/slide13.xml", "/ppt/notesSlides/notesSlide1.xml"):
    pattern = re.compile(r'<Override PartName="' + re.escape(target) + r'"[^>]*?/>')
    ct, n = pattern.subn("", ct)
    assert n in (0, 1), target
open(CT_PATH, "w", encoding="utf-8").write(ct)

pres_rels = open(PRES_RELS_PATH, encoding="utf-8").read()
pattern = re.compile(r'<Relationship Id="rId14"[^>]*?/>')
pres_rels, n = pattern.subn("", pres_rels)
assert n in (0, 1)
open(PRES_RELS_PATH, "w", encoding="utf-8").write(pres_rels)
print("slide13 fully removed from package")

# ---------------------------------------------------------------------------
# 3. New slide parts: 1 usage-guide + 10 section dividers
# ---------------------------------------------------------------------------
DIVIDER_TEMPLATE = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"><p:cSld><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
<p:sp><p:nvSpPr><p:cNvPr id="2" name="Title 1"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr><p:ph type="title"/></p:nvPr></p:nvSpPr><p:spPr/><p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:r><a:rPr lang="ja-JP" altLang="en-US" dirty="0"/><a:t>{title}</a:t></a:r></a:p></p:txBody></p:sp>
<p:sp><p:nvSpPr><p:cNvPr id="3" name="Heading"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr><p:ph type="body" sz="quarter" idx="13"/></p:nvPr></p:nvSpPr><p:spPr/><p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:r><a:rPr lang="en-US" altLang="ja-JP" dirty="0"/><a:t>{heading}</a:t></a:r></a:p></p:txBody></p:sp>
<p:sp><p:nvSpPr><p:cNvPr id="4" name="Body"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr><p:ph type="body" sz="quarter" idx="12"/></p:nvPr></p:nvSpPr><p:spPr/><p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:r><a:rPr lang="ja-JP" altLang="en-US" dirty="0"/><a:t>{body}</a:t></a:r></a:p></p:txBody></p:sp>
</p:spTree></p:cSld><p:clrMapOvr><a:overrideClrMapping bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/></p:clrMapOvr></p:sld>"""

DIVIDER_RELS = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout7.xml"/></Relationships>"""

GUIDE_RELS = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout11.xml"/></Relationships>"""

GUIDE_ITEMS = [
    "1. 表紙・扉・目次 — 発表の導入・アジェンダに(8枚)",
    "2. 会社・組織紹介 — 会社概要・沿革・ミッション・メンバー紹介に(13枚)",
    "3. 実績・データ訴求 — 数字とグラフで成果を示すときに(14枚)",
    "4. 比較・分析 — 競合比較や市場ポジショニングの整理に(10枚)",
    "5. 料金・プラン — 料金プランの提示に(4枚)",
    "6. フロー・プロセス — 業務フローや手順の説明に(7枚)",
    "7. FAQ — よくある質問への回答に(2枚)",
    "8. 事例・お客様の声 — 導入事例やお客様の声の紹介に(3枚)",
    "9. 訴求・告知 — セミナーや講座、課題提起の訴求に(11枚)",
    "10. まとめ・CTA — 締めくくりやお問い合わせ誘導に(1枚)",
]

GUIDE_BODY_PARAS = "".join(
    f'<a:p><a:r><a:rPr lang="ja-JP" altLang="en-US" sz="1600" dirty="0"/><a:t>{item}</a:t></a:r></a:p>'
    for item in GUIDE_ITEMS
)

GUIDE_TEMPLATE = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"><p:cSld><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
<p:sp><p:nvSpPr><p:cNvPr id="2" name="Title 1"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr><p:ph type="title"/></p:nvPr></p:nvSpPr><p:spPr/><p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:r><a:rPr lang="ja-JP" altLang="en-US" dirty="0"/><a:t>本テンプレートの使い方</a:t></a:r></a:p></p:txBody></p:sp>
<p:sp><p:nvSpPr><p:cNvPr id="3" name="Body"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr><p:ph type="body" sz="quarter" idx="12"/></p:nvPr></p:nvSpPr><p:spPr/><p:txBody><a:bodyPr><a:normAutofit/></a:bodyPr><a:lstStyle/>{body}</p:txBody></p:sp>
</p:spTree></p:cSld><p:clrMapOvr><a:overrideClrMapping bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/></p:clrMapOvr></p:sld>""".replace("{body}", GUIDE_BODY_PARAS)

DIVIDERS = [
    ("1. 表紙・扉・目次", "COVER / CONTENTS", "発表の導入・アジェンダ(全8枚)"),
    ("2. 会社・組織紹介", "COMPANY / ORGANIZATION", "会社概要・沿革・ミッション・メンバー紹介など(全13枚)"),
    ("3. 実績・データ訴求", "PERFORMANCE / DATA", "数字とグラフで実績・成果を示す(全14枚)"),
    ("4. 比較・分析", "COMPARISON / ANALYSIS", "競合比較・市場ポジショニング・分析(全10枚)"),
    ("5. 料金・プラン", "PRICING", "料金プランの提示(全4枚)"),
    ("6. フロー・プロセス", "FLOW / PROCESS", "業務フロー・手順の説明(全7枚)"),
    ("7. FAQ", "FAQ", "よくある質問への回答(全2枚)"),
    ("8. 事例・お客様の声", "CASE STUDIES / VOICE", "導入事例・お客様の声の紹介(全3枚)"),
    ("9. 訴求・告知", "PROMOTION", "セミナー・講座・課題提起の訴求(全11枚)"),
    ("10. まとめ・CTA", "CLOSING", "締めくくり・お問い合わせ誘導(全1枚)"),
]

# new slide file numbers: 91 = guide, 92-101 = dividers 1-10
new_slide_num = 91
open(f"{SLIDES}/slide{new_slide_num}.xml", "w", encoding="utf-8").write(GUIDE_TEMPLATE)
open(f"{RELS}/slide{new_slide_num}.xml.rels", "w", encoding="utf-8").write(GUIDE_RELS)
print(f"created slide{new_slide_num}.xml (usage guide)")

divider_slide_nums = []
for i, (title, heading, body) in enumerate(DIVIDERS, start=1):
    num = 91 + i
    divider_slide_nums.append(num)
    xml = DIVIDER_TEMPLATE.format(title=title, heading=heading, body=body)
    open(f"{SLIDES}/slide{num}.xml", "w", encoding="utf-8").write(xml)
    open(f"{RELS}/slide{num}.xml.rels", "w", encoding="utf-8").write(DIVIDER_RELS)
    print(f"created slide{num}.xml (divider: {title})")

NEW_SLIDE_NUMS = [91] + divider_slide_nums  # 91..101

# ---------------------------------------------------------------------------
# 4. Content_Types + presentation.xml.rels entries for the new slides
# ---------------------------------------------------------------------------
ct = open(CT_PATH, encoding="utf-8").read()
inserts = "".join(
    f'<Override PartName="/ppt/slides/slide{n}.xml" ContentType="{SLIDE_CT}"/>'
    for n in NEW_SLIDE_NUMS
)
assert "</Types>" in ct
ct = ct.replace("</Types>", inserts + "</Types>")
open(CT_PATH, "w", encoding="utf-8").write(ct)
print("Content_Types updated")

pres_rels = open(PRES_RELS_PATH, encoding="utf-8").read()
existing_rids = [int(m) for m in re.findall(r'Id="rId(\d+)"', pres_rels)]
next_rid = max(existing_rids) + 1
NEW_RID_MAP = {}  # slide_num -> rId
inserts = []
for n in NEW_SLIDE_NUMS:
    rid = f"rId{next_rid}"
    NEW_RID_MAP[n] = rid
    inserts.append(
        f'<Relationship Id="{rid}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide{n}.xml"/>'
    )
    next_rid += 1
assert "</Relationships>" in pres_rels
pres_rels = pres_rels.replace("</Relationships>", "".join(inserts) + "</Relationships>")
open(PRES_RELS_PATH, "w", encoding="utf-8").write(pres_rels)
print("presentation.xml.rels updated:", NEW_RID_MAP)

# ---------------------------------------------------------------------------
# 5. Reorder sldIdLst per the agreed section structure
# ---------------------------------------------------------------------------
def rid_for(slide_num):
    if slide_num in NEW_RID_MAP:
        return NEW_RID_MAP[slide_num]
    return f"rId{slide_num + 1}"

SECTION1 = [28, 30, 33, 57, 58, 80, 82, 83]
SECTION2 = [14, 19, 22, 23, 25, 29, 32, 59, 73, 81, 86, 87, 89]
SECTION3 = [17, 18, 26, 27, 40, 65, 66, 67, 68, 69, 70, 71, 72, 90]
SECTION4 = [15, 41, 42, 46, 47, 49, 54, 74, 78, 88]
SECTION5 = [36, 48, 75, 76]
SECTION6 = [21, 31, 43, 44, 51, 53, 77]
SECTION7 = [38, 56]
SECTION8 = [16, 24, 45]
SECTION9 = [34, 35, 37, 39, 50, 52, 55, 60, 79, 84, 85]
SECTION10 = [20]
PARTS = [61, 62, 63, 64]
FRONT_BLANKS = list(range(2, 13))  # slide2..slide12

order = [1, 91] + FRONT_BLANKS
order += [92] + SECTION1
order += [93] + SECTION2
order += [94] + SECTION3
order += [95] + SECTION4
order += [96] + SECTION5
order += [97] + SECTION6
order += [98] + SECTION7
order += [99] + SECTION8
order += [100] + SECTION9
order += PARTS
order += [101] + SECTION10

assert len(order) == len(set(order)), "duplicate slide in order"
all_expected = set([1] + FRONT_BLANKS + list(range(14, 91)) + NEW_SLIDE_NUMS)
assert set(order) == all_expected, (set(order) ^ all_expected)
print(f"final slide count: {len(order)}")

pres = open(PRES_PATH, encoding="utf-8").read()
m = re.search(r"<p:sldIdLst>.*?</p:sldIdLst>", pres, re.S)
assert m
existing_ids = [int(i) for i in re.findall(r'<p:sldId id="(\d+)"', pres)]

# Build id map for existing slides from the current sldIdLst (rid -> id)
rid_to_id = dict(re.findall(r'<p:sldId id="(\d+)" r:id="(rId\d+)"', pres))
id_by_rid = {v: k for k, v in rid_to_id.items()}

new_sldidlst = "<p:sldIdLst>"
next_id = max(existing_ids) + 1
for n in order:
    rid = rid_for(n)
    if n in NEW_SLIDE_NUMS:
        sid = next_id
        next_id += 1
    else:
        sid = id_by_rid[rid]
    new_sldidlst += f'<p:sldId id="{sid}" r:id="{rid}"/>'
new_sldidlst += "</p:sldIdLst>"

pres = pres[:m.start()] + new_sldidlst + pres[m.end():]
open(PRES_PATH, "w", encoding="utf-8").write(pres)
print("presentation.xml sldIdLst rebuilt, total slides:", len(order))
