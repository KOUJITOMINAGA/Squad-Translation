#!/usr/bin/env python3
"""Step C implementation: add 10 missing slide types (with sample content)
and slot them into the existing Step B section structure."""
import re

BASE = "unpacked"
SLIDES = f"{BASE}/ppt/slides"
RELS = f"{SLIDES}/_rels"
CT_PATH = f"{BASE}/[Content_Types].xml"
PRES_PATH = f"{BASE}/ppt/presentation.xml"
PRES_RELS_PATH = f"{BASE}/ppt/_rels/presentation.xml.rels"
SLIDE_CT = "application/vnd.openxmlformats-officedocument.presentationml.slide+xml"

A = "Meiryo UI"


def esc(t):
    return t.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def title_box(shape_id, text):
    return (
        f'<p:sp><p:nvSpPr><p:cNvPr id="{shape_id}" name="Title"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>'
        f'<p:spPr><a:xfrm><a:off x="927100" y="289669"/><a:ext cx="16687800" cy="1077996"/></a:xfrm>'
        f'<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr>'
        f'<p:txBody><a:bodyPr wrap="square"><a:noAutofit/></a:bodyPr><a:lstStyle/>'
        f'<a:p><a:r><a:rPr lang="ja-JP" altLang="en-US" sz="4000" b="1" dirty="0">'
        f'<a:solidFill><a:schemeClr val="accent1"/></a:solidFill>'
        f'<a:latin typeface="{A}"/><a:ea typeface="{A}"/></a:rPr><a:t>{esc(text)}</a:t></a:r></a:p>'
        f'</p:txBody></p:sp>'
    )


def rect_sp(shape_id, x, y, cx, cy, fill, lines, text_color="bg1", sz=1400,
            bold=False, geom="roundRect", align="ctr", anchor="ctr", line_color=None):
    if isinstance(lines, str):
        lines = [lines]
    b_attr = ' b="1"' if bold else ""
    paras = "".join(
        f'<a:p><a:pPr algn="{align}"/><a:r><a:rPr lang="ja-JP" altLang="en-US" sz="{sz}"{b_attr} dirty="0">'
        f'<a:solidFill><a:schemeClr val="{text_color}"/></a:solidFill>'
        f'<a:latin typeface="{A}"/><a:ea typeface="{A}"/></a:rPr><a:t>{esc(line)}</a:t></a:r></a:p>'
        for line in lines
    )
    ln = f'<a:ln w="19050"><a:solidFill><a:schemeClr val="{line_color}"/></a:solidFill></a:ln>' if line_color else ""
    return (
        f'<p:sp><p:nvSpPr><p:cNvPr id="{shape_id}" name="Rect{shape_id}"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>'
        f'<p:spPr><a:xfrm><a:off x="{x}" y="{y}"/><a:ext cx="{cx}" cy="{cy}"/></a:xfrm>'
        f'<a:prstGeom prst="{geom}"><a:avLst/></a:prstGeom>'
        f'<a:solidFill><a:schemeClr val="{fill}"/></a:solidFill>{ln}</p:spPr>'
        f'<p:txBody><a:bodyPr anchor="{anchor}" wrap="square"><a:normAutofit/></a:bodyPr><a:lstStyle/>{paras}</p:txBody></p:sp>'
    )


def ellipse_sp(shape_id, x, y, cx, cy, fill, text="", text_color="bg1", sz=1400, bold=True):
    b_attr = ' b="1"' if bold else ""
    if text:
        para = (
            f'<a:p><a:pPr algn="ctr"/><a:r><a:rPr lang="ja-JP" altLang="en-US" sz="{sz}"{b_attr} dirty="0">'
            f'<a:solidFill><a:schemeClr val="{text_color}"/></a:solidFill>'
            f'<a:latin typeface="{A}"/></a:rPr><a:t>{esc(text)}</a:t></a:r></a:p>'
        )
    else:
        para = '<a:p><a:endParaRPr lang="ja-JP"/></a:p>'
    return (
        f'<p:sp><p:nvSpPr><p:cNvPr id="{shape_id}" name="Oval{shape_id}"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>'
        f'<p:spPr><a:xfrm><a:off x="{x}" y="{y}"/><a:ext cx="{cx}" cy="{cy}"/></a:xfrm>'
        f'<a:prstGeom prst="ellipse"><a:avLst/></a:prstGeom><a:solidFill><a:schemeClr val="{fill}"/></a:solidFill></p:spPr>'
        f'<p:txBody><a:bodyPr anchor="ctr"/><a:lstStyle/>{para}</p:txBody></p:sp>'
    )


def line_cxn(shape_id, x1, y1, x2, y2, color="accent4", w=19050):
    flip_h = "1" if x2 < x1 else "0"
    flip_v = "1" if y2 < y1 else "0"
    off_x, off_y = min(x1, x2), min(y1, y2)
    ext_cx, ext_cy = max(abs(x2 - x1), 1), max(abs(y2 - y1), 1)
    return (
        f'<p:cxnSp><p:nvCxnSpPr><p:cNvPr id="{shape_id}" name="Line{shape_id}"/><p:cNvCxnSpPr/><p:nvPr/></p:nvCxnSpPr>'
        f'<p:spPr><a:xfrm flipH="{flip_h}" flipV="{flip_v}"><a:off x="{off_x}" y="{off_y}"/><a:ext cx="{ext_cx}" cy="{ext_cy}"/></a:xfrm>'
        f'<a:prstGeom prst="line"><a:avLst/></a:prstGeom>'
        f'<a:ln w="{w}"><a:solidFill><a:schemeClr val="{color}"/></a:solidFill></a:ln></p:spPr></p:cxnSp>'
    )


SLD_OPEN = (
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'
    '<p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" '
    'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" '
    'xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"><p:cSld><p:spTree>'
    '<p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>'
    '<p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/>'
    '<a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>'
)
SLD_CLOSE = '</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sld>'

BLANK_RELS = (
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
    '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" '
    'Target="../slideLayouts/slideLayout22.xml"/></Relationships>'
)
BULLET_RELS = (
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
    '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" '
    'Target="../slideLayouts/slideLayout11.xml"/></Relationships>'
)
DIVIDER_RELS = (
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
    '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" '
    'Target="../slideLayouts/slideLayout7.xml"/></Relationships>'
)

# ===========================================================================
# 102: 組織図(ツリー型)
# ===========================================================================
sid = 1
shapes = [title_box(2, "組織図")]
sid = 2


def nid():
    global sid
    sid += 1
    return sid


top_w, top_h = 4400000, 700000
top_x = (18288000 - top_w) // 2
top_y = 1750000
shapes.append(rect_sp(nid(), top_x, top_y, top_w, top_h, "accent1", "代表取締役社長", sz=1600, bold=True))

mid_labels = ["営業本部", "開発本部", "管理本部"]
mid_w, mid_h = 3800000, 650000
mid_y = 3450000
gap = (18288000 - 3 * mid_w) // 4
mid_xs = [gap + i * (mid_w + gap) for i in range(3)]
for label, x in zip(mid_labels, mid_xs):
    shapes.append(line_cxn(nid(), top_x + top_w // 2, top_y + top_h, x + mid_w // 2, mid_y, color="accent4"))
    shapes.append(rect_sp(nid(), x, mid_y, mid_w, mid_h, "accent2", label, sz=1500, bold=True))

leaf_labels = [["営業1課", "営業2課"], ["開発1課", "開発2課"], ["総務", "経理"]]
leaf_w, leaf_h = 1750000, 600000
leaf_y = 5000000
for (x, mid_label), leaves in zip(zip(mid_xs, mid_labels), leaf_labels):
    leaf_gap = 120000
    total_leaf_w = len(leaves) * leaf_w + (len(leaves) - 1) * leaf_gap
    start_x = x + mid_w // 2 - total_leaf_w // 2
    for j, leaf in enumerate(leaves):
        lx = start_x + j * (leaf_w + leaf_gap)
        shapes.append(line_cxn(nid(), x + mid_w // 2, mid_y + mid_h, lx + leaf_w // 2, leaf_y, color="accent4"))
        shapes.append(rect_sp(nid(), lx, leaf_y, leaf_w, leaf_h, "accent4", leaf, sz=1300))

slide102 = SLD_OPEN + "".join(shapes) + SLD_CLOSE

# ===========================================================================
# 103: 今後の展望・ロードマップ
# ===========================================================================
shapes = [title_box(2, "今後の展望・ロードマップ")]
sid = 2
spine_y = 5000000
spine_h = 900000
shapes.append(rect_sp(nid(), 1400000, spine_y, 15488000, spine_h, "accent1", "", geom="rightArrow"))
years = ["2025", "2026", "2027", "2028"]
milestones = [
    "新規事業領域への参入",
    "海外市場への展開開始",
    "主力製品のシェア拡大",
    "次世代プロジェクト始動",
]
n = len(years)
seg = 14400000 // n
for i, (year, ms) in enumerate(zip(years, milestones)):
    cx = 1400000 + seg // 2 + i * seg + 600000
    shapes.append(ellipse_sp(nid(), cx - 300000, spine_y + spine_h // 2 - 300000, 600000, 600000, "bg1", "", ))
    shapes.append(ellipse_sp(nid(), cx - 220000, spine_y + spine_h // 2 - 220000, 440000, 440000, "accent1", ""))
    if i % 2 == 0:
        ty = spine_y - 1900000
        line_y2 = spine_y
    else:
        ty = spine_y + spine_h + 300000
        line_y2 = spine_y + spine_h
    shapes.append(line_cxn(nid(), cx, line_y2, cx, ty + (1200000 if i % 2 == 0 else 0), color="accent4"))
    shapes.append(rect_sp(nid(), cx - 900000, ty, 1800000, 1200000, "bg1",
                           ["", ms], text_color="dk1", sz=1200, bold=False, geom="rect", anchor="b"))
    shapes.append(rect_sp(nid(), cx - 900000, ty - 420000, 1800000, 400000, "accent2",
                           year, sz=1400, bold=True))

slide103 = SLD_OPEN + "".join(shapes) + SLD_CLOSE

# ===========================================================================
# 104: SWOT分析
# ===========================================================================
shapes = [title_box(2, "SWOT分析")]
sid = 2
qw, qh = 8000000, 3600000
qgap = 288000
qx0, qy0 = 1144000, 1900000
quadrants = [
    ("強み (Strengths)", "accent1", qx0, qy0, ["・自社独自の技術力", "・高い顧客満足度", "・強固なブランド認知"]),
    ("弱み (Weaknesses)", "hlink", qx0 + qw + qgap, qy0, ["・限定的な海外展開", "・人材リソースの不足", "・コスト構造の課題"]),
    ("機会 (Opportunities)", "accent5", qx0, qy0 + qh + qgap, ["・市場の成長トレンド", "・新規顧客層の拡大", "・技術革新による効率化"]),
    ("脅威 (Threats)", "accent6", qx0 + qw + qgap, qy0 + qh + qgap, ["・競合他社の台頭", "・規制環境の変化", "・原材料コストの上昇"]),
]
for label, color, x, y, bullets in quadrants:
    shapes.append(rect_sp(nid(), x, y, qw, 700000, color, label, sz=1800, bold=True, geom="roundRect"))
    shapes.append(rect_sp(nid(), x, y + 750000, qw, qh - 750000, "bg2", bullets, text_color="dk1",
                           sz=1400, align="l", anchor="t", geom="rect"))

slide104 = SLD_OPEN + "".join(shapes) + SLD_CLOSE

# ===========================================================================
# 105: 拠点・アクセスマップ
# ===========================================================================
shapes = [title_box(2, "拠点・アクセスマップ")]
sid = 2
shapes.append(rect_sp(nid(), 1144000, 1900000, 8500000, 6900000, "accent4", "MAP",
                       text_color="bg1", sz=2400, bold=True, geom="rect"))
offices = [
    ("本社", "東京都港区〇〇1-1-1", "TEL: 03-0000-0000"),
    ("大阪支社", "大阪府大阪市〇〇2-2-2", "TEL: 06-0000-0000"),
    ("福岡支社", "福岡県福岡市〇〇3-3-3", "TEL: 092-000-0000"),
]
oy = 1900000
for name, addr, tel in offices:
    shapes.append(rect_sp(nid(), 10200000, oy, 900000, 700000, "accent1", name, sz=1400, bold=True))
    shapes.append(rect_sp(nid(), 11250000, oy, 6000000, 700000, "bg2", [addr, tel], text_color="dk1",
                           sz=1300, align="l", anchor="ctr", geom="rect"))
    oy += 900000

slide105 = SLD_OPEN + "".join(shapes) + SLD_CLOSE

# ===========================================================================
# 106: 画像ギャラリー
# ===========================================================================
shapes = [title_box(2, "画像ギャラリー")]
sid = 2
cols, rows = 3, 2
gw, gh = 5200000, 3300000
gxgap, gygap = 300000, 400000
gx0 = (18288000 - (cols * gw + (cols - 1) * gxgap)) // 2
gy0 = 2000000
for r in range(rows):
    for c in range(cols):
        x = gx0 + c * (gw + gxgap)
        y = gy0 + r * (gh + gygap)
        shapes.append(rect_sp(nid(), x, y, gw, gh - 500000, "accent4", "Photo", sz=1800, bold=True, geom="rect"))
        shapes.append(rect_sp(nid(), x, y + gh - 480000, gw, 480000, "bg1",
                               f"写真キャプション {r * cols + c + 1}", text_color="dk1", sz=1200, geom="rect"))

slide106 = SLD_OPEN + "".join(shapes) + SLD_CLOSE

# ===========================================================================
# 107: ガントチャート(プロジェクトスケジュール)
# ===========================================================================
shapes = [title_box(2, "プロジェクトスケジュール")]
sid = 2
months = ["1月", "2月", "3月", "4月", "5月", "6月"]
chart_x0, chart_y0 = 4200000, 2000000
label_w = 3200000
col_w = (18288000 - chart_x0 - label_w - 800000) // len(months)
for i, m in enumerate(months):
    shapes.append(rect_sp(nid(), chart_x0 + label_w + i * col_w, chart_y0, col_w, 500000,
                           "accent2", m, sz=1300, bold=True))

tasks = [
    ("要件定義", 0, 1),
    ("設計", 1, 2),
    ("開発", 2, 3),
    ("テスト", 4, 2),
    ("リリース準備", 5, 1),
]
row_h = 750000
colors = ["accent1", "accent2", "accent3", "accent5", "hlink"]
for i, (task, start, span) in enumerate(tasks):
    y = chart_y0 + 550000 + i * row_h
    shapes.append(rect_sp(nid(), chart_x0, y, label_w - 100000, row_h - 100000, "bg2",
                           task, text_color="dk1", sz=1300, align="l", geom="rect"))
    bx = chart_x0 + label_w + start * col_w
    shapes.append(rect_sp(nid(), bx, y, span * col_w - 80000, row_h - 100000,
                           colors[i % len(colors)], "", geom="roundRect"))

slide107 = SLD_OPEN + "".join(shapes) + SLD_CLOSE

# ===========================================================================
# 108: 出典・参考文献 (bullet layout, layout11)
# ===========================================================================
refs = [
    "[1] 〇〇省「令和6年度 △△に関する調査報告書」",
    "[2] 総務省統計局「人口推計」2024年",
    "[3] 〇〇株式会社「業界動向レポート」2024年版",
    "[4] 社内調査データ(2024年〇月時点)",
    "",
    "※本スライドは出典記載のサンプル形式です。実際の発表内容に合わせて更新してください。",
]
refs_paras = "".join(
    f'<a:p><a:r><a:rPr lang="ja-JP" altLang="en-US" sz="1800" dirty="0"/><a:t>{esc(r)}</a:t></a:r></a:p>' if r else '<a:p><a:endParaRPr lang="ja-JP" sz="1800"/></a:p>'
    for r in refs
)
slide108 = (
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'
    '<p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" '
    'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" '
    'xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"><p:cSld><p:spTree>'
    '<p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>'
    '<p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/>'
    '<a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>'
    '<p:sp><p:nvSpPr><p:cNvPr id="2" name="Title 1"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr>'
    '<p:nvPr><p:ph type="title"/></p:nvPr></p:nvSpPr><p:spPr/><p:txBody><a:bodyPr/><a:lstStyle/>'
    '<a:p><a:r><a:rPr lang="ja-JP" altLang="en-US" dirty="0"/><a:t>出典・参考文献</a:t></a:r></a:p></p:txBody></p:sp>'
    '<p:sp><p:nvSpPr><p:cNvPr id="3" name="Body"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr>'
    '<p:nvPr><p:ph type="body" sz="quarter" idx="12"/></p:nvPr></p:nvSpPr><p:spPr/>'
    f'<p:txBody><a:bodyPr><a:normAutofit/></a:bodyPr><a:lstStyle/>{refs_paras}</p:txBody></p:sp>'
    + SLD_CLOSE
)

# ===========================================================================
# 109: 用語集(Glossary) - table
# ===========================================================================
glossary = [
    ("KPI", "重要業績評価指標。目標達成度を測る定量的な指標。"),
    ("KGI", "経営目標達成指標。最終的なゴールを示す指標。"),
    ("TAM/SAM/SOM", "市場規模を段階的に示す指標(獲得可能な市場の大きさ)。"),
    ("CVR", "コンバージョン率。成果に至った割合。"),
    ("PDCA", "計画・実行・評価・改善のサイクル。"),
    ("ROI", "投資対効果。投じた費用に対して得られた利益の割合。"),
]


def tc(text, header=False):
    sz = "1800" if header else "1500"
    bold = ' b="1"' if header else ""
    fill = '<a:solidFill><a:schemeClr val="accent1"/></a:solidFill>' if header else '<a:noFill/>'
    color = "bg1" if header else "dk1"
    return (
        '<a:tc><a:txBody><a:bodyPr/><a:lstStyle/>'
        f'<a:p><a:pPr algn="l"/><a:r><a:rPr lang="ja-JP" altLang="en-US" sz="{sz}"{bold} dirty="0">'
        f'<a:solidFill><a:schemeClr val="{color}"/></a:solidFill></a:rPr><a:t>{esc(text)}</a:t></a:r></a:p>'
        f'</a:txBody><a:tcPr marL="137139" marR="137139" marT="68569" marB="68569" anchor="ctr">{fill}</a:tcPr></a:tc>'
    )


rows_xml = f'<a:tr h="700000">{tc("用語", True)}{tc("説明", True)}</a:tr>'
for term, defn in glossary:
    rows_xml += f'<a:tr h="900000">{tc(term)}{tc(defn)}</a:tr>'

slide109 = (
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'
    '<p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" '
    'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" '
    'xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"><p:cSld><p:spTree>'
    '<p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>'
    '<p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/>'
    '<a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>'
    + title_box(2, "用語集") +
    '<p:graphicFrame><p:nvGraphicFramePr><p:cNvPr id="3" name="Table 1"/>'
    '<p:cNvGraphicFramePr><a:graphicFrameLocks noGrp="1"/></p:cNvGraphicFramePr><p:nvPr/></p:nvGraphicFramePr>'
    '<p:xfrm><a:off x="1144000" y="1900000"/><a:ext cx="16000000" cy="6900000"/></p:xfrm>'
    '<a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/table"><a:tbl>'
    '<a:tblPr firstRow="1"><a:tableStyleId>{5C22544A-7EE6-4342-B048-85BDC9FD1C3A}</a:tableStyleId></a:tblPr>'
    '<a:tblGrid><a:gridCol w="4000000"/><a:gridCol w="12000000"/></a:tblGrid>'
    f'{rows_xml}</a:tbl></a:graphicData></a:graphic></p:graphicFrame>'
    + SLD_CLOSE
)

# ===========================================================================
# 110: 単一引用・メッセージスライド
# ===========================================================================
shapes = []
sid = 1
shapes.append(
    '<p:sp><p:nvSpPr><p:cNvPr id="2" name="Quote Mark"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>'
    '<p:spPr><a:xfrm><a:off x="1400000" y="1600000"/><a:ext cx="1600000" cy="1600000"/></a:xfrm>'
    '<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr>'
    '<p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:r>'
    f'<a:rPr lang="en-US" sz="14000" b="1" dirty="0"><a:solidFill><a:schemeClr val="accent1"/>'
    '<a:alpha val="35000"/></a:solidFill><a:latin typeface="Georgia"/></a:rPr><a:t>&#8220;</a:t></a:r></a:p></p:txBody></p:sp>'
)
shapes.append(
    '<p:sp><p:nvSpPr><p:cNvPr id="3" name="Quote Text"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>'
    '<p:spPr><a:xfrm><a:off x="2100000" y="3200000"/><a:ext cx="14088000" cy="2600000"/></a:xfrm>'
    '<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr>'
    '<p:txBody><a:bodyPr anchor="ctr" wrap="square"><a:normAutofit/></a:bodyPr><a:lstStyle/>'
    '<a:p><a:pPr algn="l"/><a:r><a:rPr lang="ja-JP" altLang="en-US" sz="3600" b="1" dirty="0">'
    '<a:solidFill><a:schemeClr val="dk1"/></a:solidFill><a:latin typeface="Meiryo UI"/></a:rPr>'
    '<a:t>ここに伝えたいメッセージや引用文を、一文で力強く記載します。</a:t></a:r></a:p></p:txBody></p:sp>'
)
shapes.append(
    '<p:sp><p:nvSpPr><p:cNvPr id="4" name="Attribution"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>'
    '<p:spPr><a:xfrm><a:off x="2100000" y="6100000"/><a:ext cx="14088000" cy="600000"/></a:xfrm>'
    '<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr>'
    '<p:txBody><a:bodyPr anchor="t" wrap="square"/><a:lstStyle/>'
    '<a:p><a:pPr algn="l"/><a:r><a:rPr lang="ja-JP" altLang="en-US" sz="1600" dirty="0">'
    '<a:solidFill><a:schemeClr val="accent4"/></a:solidFill><a:latin typeface="Meiryo UI"/></a:rPr>'
    '<a:t>― 発言者名・役職名</a:t></a:r></a:p></p:txBody></p:sp>'
)
slide110 = SLD_OPEN + "".join(shapes) + SLD_CLOSE

# ===========================================================================
# 111: 付録(Appendix) 扉
# ===========================================================================
slide111 = (
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'
    '<p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" '
    'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" '
    'xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"><p:cSld><p:spTree>'
    '<p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>'
    '<p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/>'
    '<a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>'
    '<p:sp><p:nvSpPr><p:cNvPr id="2" name="Title 1"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr>'
    '<p:nvPr><p:ph type="title"/></p:nvPr></p:nvSpPr><p:spPr/><p:txBody><a:bodyPr/><a:lstStyle/>'
    '<a:p><a:r><a:rPr lang="ja-JP" altLang="en-US" dirty="0"/><a:t>11. 付録(Appendix)</a:t></a:r></a:p></p:txBody></p:sp>'
    '<p:sp><p:nvSpPr><p:cNvPr id="3" name="Heading"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr>'
    '<p:nvPr><p:ph type="body" sz="quarter" idx="13"/></p:nvPr></p:nvSpPr><p:spPr/><p:txBody><a:bodyPr/><a:lstStyle/>'
    '<a:p><a:r><a:rPr lang="en-US" altLang="ja-JP" dirty="0"/><a:t>APPENDIX</a:t></a:r></a:p></p:txBody></p:sp>'
    '<p:sp><p:nvSpPr><p:cNvPr id="4" name="Body"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr>'
    '<p:nvPr><p:ph type="body" sz="quarter" idx="12"/></p:nvPr></p:nvSpPr><p:spPr/><p:txBody><a:bodyPr/><a:lstStyle/>'
    '<a:p><a:r><a:rPr lang="ja-JP" altLang="en-US" dirty="0"/><a:t>出典・参考文献、用語集など巻末資料(全2枚)</a:t></a:r></a:p></p:txBody></p:sp>'
    '</p:spTree></p:cSld><p:clrMapOvr><a:overrideClrMapping bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" '
    'accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" '
    'accent6="accent6" hlink="hlink" folHlink="folHlink"/></p:clrMapOvr></p:sld>'
)

NEW_SLIDES = {
    102: (slide102, BLANK_RELS),
    103: (slide103, BLANK_RELS),
    104: (slide104, BLANK_RELS),
    105: (slide105, BLANK_RELS),
    106: (slide106, BLANK_RELS),
    107: (slide107, BLANK_RELS),
    108: (slide108, BULLET_RELS),
    109: (slide109, BLANK_RELS),
    110: (slide110, BLANK_RELS),
    111: (slide111, DIVIDER_RELS),
}

for num, (xml, rels) in NEW_SLIDES.items():
    open(f"{SLIDES}/slide{num}.xml", "w", encoding="utf-8").write(xml)
    open(f"{RELS}/slide{num}.xml.rels", "w", encoding="utf-8").write(rels)
    print(f"created slide{num}.xml")

# ---------------------------------------------------------------------------
# Content_Types + presentation.xml.rels
# ---------------------------------------------------------------------------
ct = open(CT_PATH, encoding="utf-8").read()
new_nums = sorted(NEW_SLIDES)
inserts = "".join(
    f'<Override PartName="/ppt/slides/slide{n}.xml" ContentType="{SLIDE_CT}"/>' for n in new_nums
)
if f"/ppt/slides/slide{new_nums[0]}.xml" not in ct:
    ct = ct.replace("</Types>", inserts + "</Types>")
    open(CT_PATH, "w", encoding="utf-8").write(ct)
    print("Content_Types updated")
else:
    print("Content_Types already contains new slides, skipping")

pres_rels = open(PRES_RELS_PATH, encoding="utf-8").read()
NEW_RID_MAP = {}
if f'Target="slides/slide{new_nums[0]}.xml"' not in pres_rels:
    existing_rids = [int(m) for m in re.findall(r'Id="rId(\d+)"', pres_rels)]
    next_rid = max(existing_rids) + 1
    inserts = []
    for n in new_nums:
        rid = f"rId{next_rid}"
        NEW_RID_MAP[n] = rid
        inserts.append(
            f'<Relationship Id="{rid}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide{n}.xml"/>'
        )
        next_rid += 1
    pres_rels = pres_rels.replace("</Relationships>", "".join(inserts) + "</Relationships>")
    open(PRES_RELS_PATH, "w", encoding="utf-8").write(pres_rels)
    print("presentation.xml.rels updated:", NEW_RID_MAP)
else:
    # recover mapping from file
    for n in new_nums:
        m = re.search(rf'<Relationship Id="(rId\d+)"[^>]*Target="slides/slide{n}\.xml"', pres_rels)
        NEW_RID_MAP[n] = m.group(1)
    print("presentation.xml.rels already updated, recovered mapping:", NEW_RID_MAP)

# ---------------------------------------------------------------------------
# Reorder sldIdLst: slot new slides into existing sections
# ---------------------------------------------------------------------------
pres = open(PRES_PATH, encoding="utf-8").read()
current_rids = re.findall(r'<p:sldId id="\d+" r:id="(rId\d+)"/>', pres)

pres_rels_now = open(PRES_RELS_PATH, encoding="utf-8").read()
rid_to_target = dict(re.findall(r'<Relationship Id="(rId\d+)"[^>]*Target="slides/slide(\d+)\.xml"', pres_rels_now))
target_to_rid = {v: k for k, v in rid_to_target.items()}


def slide_num_for_rid(rid):
    return int(rid_to_target[rid])


current_order = [slide_num_for_rid(r) for r in current_rids]

if 102 in current_order:
    print("New slides already present in sldIdLst order, skipping reorder")
else:
    def insert_after(order, after_num, new_nums_to_insert):
        idx = order.index(after_num)
        return order[:idx + 1] + new_nums_to_insert + order[idx + 1:]

    order = current_order
    order = insert_after(order, 89, [102, 103, 105, 110])  # after last 会社組織紹介 member (89)
    order = insert_after(order, 88, [104])  # after last 比較分析 member (88)
    order = insert_after(order, 77, [107])  # after last フロー・プロセス member (77)
    order = insert_after(order, 45, [106])  # after last 事例・お客様の声 member (45)
    order = order + [111, 108, 109]  # new Appendix section at the very end

    assert len(order) == len(set(order)), "duplicate slide number in new order"
    assert set(order) == set(current_order) | set(new_nums), (set(order) ^ (set(current_order) | set(new_nums)))

    m = re.search(r"<p:sldIdLst>.*?</p:sldIdLst>", pres, re.S)
    existing_ids = [int(i) for i in re.findall(r'<p:sldId id="(\d+)"', pres)]
    rid_to_id = dict(re.findall(r'<p:sldId id="(\d+)" r:id="(rId\d+)"', pres))
    id_by_rid = {v: k for k, v in rid_to_id.items()}
    next_id = max(existing_ids) + 1

    new_sldidlst = "<p:sldIdLst>"
    for n in order:
        if n in NEW_RID_MAP:
            rid = NEW_RID_MAP[n]
            sid_ = next_id
            next_id += 1
        else:
            rid = target_to_rid[str(n)]
            sid_ = id_by_rid[rid]
        new_sldidlst += f'<p:sldId id="{sid_}" r:id="{rid}"/>'
    new_sldidlst += "</p:sldIdLst>"

    pres = pres[:m.start()] + new_sldidlst + pres[m.end():]
    open(PRES_PATH, "w", encoding="utf-8").write(pres)
    print("presentation.xml sldIdLst rebuilt, total slides:", len(order))
