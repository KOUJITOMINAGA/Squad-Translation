#!/usr/bin/env python3
"""Step A implementation: unify fonts to Meiryo UI and direct colors to theme
scheme colors across ppt/slides/*.xml. Slide layouts/masters are left untouched
since they already conform to the template."""
import glob
import json
import re

from lxml import etree

A_NS = "http://schemas.openxmlformats.org/drawingml/2006/main"
NSMAP = {"a": A_NS}

FONT_MAP = {
    "Yu Gothic": "Meiryo UI",
    "Yu Gothic Medium": "Meiryo UI",
    "游ゴシック": "Meiryo UI",
    "Segoe UI": "Meiryo UI",
    "Segoe UI Semibold": "Meiryo UI",
    "Segoe UI Black": "Meiryo UI",
    "Arial": "Meiryo UI",
    "Arial Black": "Meiryo UI",
    "Avenir Next": "Meiryo UI",
    "Avenir Next Demi Bold": "Meiryo UI",
    "Avenir Next LT Pro Demi": "Meiryo UI",
    "Avenir Next Medium": "Meiryo UI",
    "Futura Medium": "Meiryo UI",
    "Hiragino Mincho Pro W3": "Meiryo UI",
    "Hiragino Sans W6": "Meiryo UI",
    "Times New Roman": "Meiryo UI",
    "Meiryo": "Meiryo UI",
    "システムフォント（レギュラー）": "Meiryo UI",
}
# Left untouched: "Wingdings" (bullet glyphs), "+mn-ea", "+mj-cs" (theme refs)

with open("color_mapping.json", encoding="utf-8") as f:
    COLOR_MAP = {k.upper(): v["target_role"] for k, v in json.load(f).items()}

font_changes = 0
color_changes = 0

TARGET_GLOBS = [
    "unpacked/ppt/slides/slide*.xml",
    "unpacked/ppt/charts/chart*.xml",
]

for path in sorted(p for g in TARGET_GLOBS for p in glob.glob(g)):
    parser = etree.XMLParser(remove_blank_text=False)
    tree = etree.parse(path, parser)
    root = tree.getroot()
    changed = False

    for tag in ("latin", "ea", "cs"):
        for el in root.iter(f"{{{A_NS}}}{tag}"):
            face = el.get("typeface")
            if face in FONT_MAP:
                el.set("typeface", FONT_MAP[face])
                font_changes += 1
                changed = True

    for el in root.iter(f"{{{A_NS}}}buFont"):
        face = el.get("typeface")
        if face in FONT_MAP:
            el.set("typeface", FONT_MAP[face])
            font_changes += 1
            changed = True

    for el in list(root.iter(f"{{{A_NS}}}srgbClr")):
        val = el.get("val", "").upper()
        role = COLOR_MAP.get(val)
        if role is None:
            continue
        el.tag = f"{{{A_NS}}}schemeClr"
        el.set("val", role)
        color_changes += 1
        changed = True

    if changed:
        tree.write(path, xml_declaration=True, encoding="UTF-8", standalone=True)

print(f"font attribute changes: {font_changes}")
print(f"color element changes: {color_changes}")
