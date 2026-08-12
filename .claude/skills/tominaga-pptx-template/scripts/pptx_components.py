"""Content-element helpers for the tominaga-pptx-template skill.

These build the "message -> evidence" content patterns (KPI rows, hairline
tables, native charts, chevron process rows) on slides that already exist in
a deck assembled from assets/template.pptx (via add_slide.py + slide XML
edits for placeholder text). Call these with python-pptx AFTER the deck's
slide structure is final -- python-pptx must not be used to duplicate slides
or to set placeholder text via text_frame.text (see the base pptx skill).

Colors default to this template's own tokens (see SKILL.md "コンテンツ要素"):
  accent      002060  (theme accent1 -- same navy used for divider lines)
  accentTint  E6EFFD  (theme accent2 -- same tint used behind the title band)
  ink / ink2 / ink3    262626 / 595959 / 8E8E8E
  hairline    D9D9D9
  fillGray    E7E9EC
  negative    A33C2E
Pass different hex strings only if the user gives a client color to swap in;
never invent additional hues.
"""

from pptx.util import Pt, Emu
from pptx.dml.color import RGBColor
from pptx.oxml.ns import qn
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN

ACCENT = "002060"
ACCENT_TINT = "E6EFFD"
INK = "262626"
INK2 = "595959"
INK3 = "8E8E8E"
HAIRLINE = "D9D9D9"
FILL_GRAY = "E7E9EC"
NEGATIVE = "A33C2E"


def _rgb(hex_str):
    return RGBColor.from_string(hex_str)


# ---------------------------------------------------------------------------
# Tables: no vertical borders, ever. Horizontal hairlines only.
# python-pptx has no high-level border API, so this edits <a:tcPr> directly.
# ---------------------------------------------------------------------------

def set_cell_border(cell, edge, width_pt=None, color=HAIRLINE):
    """edge in {'top','bottom','left','right'}. width_pt=None removes the border."""
    tag = {"top": "a:lnT", "bottom": "a:lnB", "left": "a:lnL", "right": "a:lnR"}[edge]
    tcPr = cell._tc.get_or_add_tcPr()
    for el in tcPr.findall(qn(tag)):
        tcPr.remove(el)
    ln = tcPr.makeelement(qn(tag), {})
    if width_pt is None:
        ln.append(ln.makeelement(qn("a:noFill"), {}))
    else:
        ln.set("w", str(int(Pt(width_pt).emu)))
        ln.set("cap", "flat")
        fill = ln.makeelement(qn("a:solidFill"), {})
        clr = fill.makeelement(qn("a:srgbClr"), {"val": color})
        fill.append(clr)
        ln.append(fill)
    # <a:lnT>/<a:lnB>/<a:lnL>/<a:lnR> must precede fill/other tcPr children in OOXML order.
    tcPr.insert(0, ln)


def style_table(table, has_total_row=False, accent=ACCENT, hairline=HAIRLINE,
                 accent_tint=ACCENT_TINT, ink=INK):
    """Apply the standard look: zero vertical rules, header rule in accent,
    hairline under every body row, optional bold tinted total row. Call once,
    after filling in all cell text."""
    table.first_row = False  # we style the header row ourselves below
    table.horz_banding = False  # no zebra striping -- hairlines only

    n_rows = len(table.rows)
    n_cols = len(table.columns)
    for r in range(n_rows):
        for c in range(n_cols):
            cell = table.cell(r, c)
            set_cell_border(cell, "left", None)
            set_cell_border(cell, "right", None)
            cell.margin_left = Pt(4)
            cell.margin_right = Pt(4)
            for para in cell.text_frame.paragraphs:
                for run in para.runs:
                    run.font.color.rgb = _rgb(ink)

    # Header row: thicker accent rule above and below.
    for c in range(n_cols):
        set_cell_border(table.cell(0, c), "top", 1.5, accent)
        set_cell_border(table.cell(0, c), "bottom", 1.0, accent)
        for para in table.cell(0, c).text_frame.paragraphs:
            for run in para.runs:
                run.font.bold = True

    last = n_rows - 1
    for r in range(1, n_rows):
        is_total = has_total_row and r == last
        for c in range(n_cols):
            cell = table.cell(r, c)
            if is_total:
                cell.fill.solid()
                cell.fill.fore_color.rgb = _rgb(accent_tint)
                set_cell_border(cell, "top", 1.5, accent)
                set_cell_border(cell, "bottom", 1.5, accent)
                for para in cell.text_frame.paragraphs:
                    for run in para.runs:
                        run.font.bold = True
            else:
                cell.fill.background()
                set_cell_border(cell, "bottom", 0.75, hairline)
                set_cell_border(cell, "top", None)


def right_align_numeric_columns(table, col_indices):
    """Call for the columns that hold numbers -- always right-align, never center."""
    for r in range(len(table.rows)):
        for c in col_indices:
            for para in table.cell(r, c).text_frame.paragraphs:
                para.alignment = PP_ALIGN.RIGHT


# ---------------------------------------------------------------------------
# KPI row: numbers side by side, separated by a thin vertical hairline only
# (never boxed). x/y/w/h in inches.
# ---------------------------------------------------------------------------

def add_kpi_row(slide, items, x, y, item_w=2.2, h=0.9, accent=ACCENT, ink3=INK3,
                 hairline=HAIRLINE):
    """items: list of dicts {"value": "12.4", "unit": "億円", "label": "売上高"}."""
    from pptx.util import Inches
    cur_x = x
    for i, item in enumerate(items):
        if i > 0:
            line = slide.shapes.add_connector(1, Inches(cur_x - 0.15), Inches(y),
                                               Inches(cur_x - 0.15), Inches(y + h * 0.7))
            line.line.color.rgb = _rgb(hairline)
            line.line.width = Pt(0.75)
        tb = slide.shapes.add_textbox(Inches(cur_x), Inches(y), Inches(item_w), Inches(h * 0.55))
        tf = tb.text_frame
        tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0
        p = tf.paragraphs[0]
        run_v = p.add_run()
        run_v.text = item["value"]
        run_v.font.size = Pt(30)
        run_v.font.bold = True
        run_v.font.color.rgb = _rgb(accent)
        if item.get("unit"):
            run_u = p.add_run()
            run_u.text = " " + item["unit"]
            run_u.font.size = Pt(14)
            run_u.font.bold = True
            run_u.font.color.rgb = _rgb(accent)

        tb2 = slide.shapes.add_textbox(Inches(cur_x), Inches(y + h * 0.55), Inches(item_w), Inches(h * 0.35))
        tf2 = tb2.text_frame
        tf2.margin_left = tf2.margin_right = tf2.margin_top = tf2.margin_bottom = 0
        p2 = tf2.paragraphs[0]
        run_l = p2.add_run()
        run_l.text = item["label"]
        run_l.font.size = Pt(10.5)
        run_l.font.color.rgb = _rgb(ink3)

        cur_x += item_w + 0.3


# ---------------------------------------------------------------------------
# Chevron process row (max 5 phases). No arrow glyphs, no arrow images.
# ---------------------------------------------------------------------------

def add_chevron_row(slide, labels, x, y, w, h, highlight_indices=(), accent=ACCENT,
                     fill_gray=FILL_GRAY, ink=INK):
    from pptx.util import Inches
    cur_x = x
    for i, label in enumerate(labels):
        shape = slide.shapes.add_shape(MSO_SHAPE.CHEVRON, Inches(cur_x), Inches(y),
                                        Inches(w), Inches(h))
        is_on = i in highlight_indices
        shape.fill.solid()
        shape.fill.fore_color.rgb = _rgb(accent if is_on else fill_gray)
        shape.line.fill.background()
        shape.shadow.inherit = False
        tf = shape.text_frame
        tf.word_wrap = True
        p = tf.paragraphs[0]
        p.alignment = PP_ALIGN.CENTER
        run = p.add_run()
        run.text = label
        run.font.size = Pt(12)
        run.font.bold = True
        run.font.color.rgb = _rgb("FFFFFF" if is_on else ink)
        cur_x += w - w * 0.11  # overlap by the chevron notch so there's no gap


# ---------------------------------------------------------------------------
# Native charts: grey supporting series + one accent series, no rainbow.
# ---------------------------------------------------------------------------

def style_chart(chart, highlight_series_index=0, accent=ACCENT, grey="9D9D9D",
                 hairline=HAIRLINE, show_legend=False):
    chart.has_legend = show_legend
    if show_legend:
        chart.legend.include_in_layout = False
        chart.legend.font.size = Pt(10)
        chart.legend.font.color.rgb = _rgb(INK3)

    for i, series in enumerate(chart.series):
        series.format.fill.solid()
        series.format.fill.fore_color.rgb = _rgb(accent if i == highlight_series_index else grey)
        if hasattr(series, "smooth"):
            series.smooth = False

    plot = chart.plots[0]
    plot.has_data_labels = True
    dl = plot.data_labels
    dl.font.size = Pt(10)
    dl.font.color.rgb = _rgb(INK)
    dl.number_format_is_linked = False

    try:
        value_axis = chart.value_axis
        value_axis.has_major_gridlines = True
        value_axis.major_gridlines.format.line.color.rgb = _rgb(hairline)
        value_axis.major_gridlines.format.line.width = Pt(0.5)
        value_axis.format.line.fill.background()
        value_axis.tick_labels.font.size = Pt(10)
        value_axis.tick_labels.font.color.rgb = _rgb(INK3)

        category_axis = chart.category_axis
        category_axis.has_major_gridlines = False
        category_axis.format.line.color.rgb = _rgb(hairline)
        category_axis.tick_labels.font.size = Pt(10)
        category_axis.tick_labels.font.color.rgb = _rgb(INK3)
    except ValueError:
        pass  # some chart types (e.g. pie) have no value/category axis
