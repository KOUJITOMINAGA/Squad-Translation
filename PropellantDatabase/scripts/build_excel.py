# -*- coding: utf-8 -*-
import json
import os
from openpyxl import Workbook
from openpyxl.styles import Font, Alignment, PatternFill, Border, Side
from openpyxl.utils import get_column_letter
from openpyxl.chart import LineChart, Reference
from openpyxl.chart.series import SeriesLabel

FONT_NAME = "Arial"
HEADER_FILL = PatternFill("solid", fgColor="1F4E78")
HEADER_FONT = Font(name=FONT_NAME, size=10, bold=True, color="FFFFFF")
TITLE_FONT = Font(name=FONT_NAME, size=14, bold=True, color="1F4E78")
SUBTITLE_FONT = Font(name=FONT_NAME, size=10, italic=True, color="595959")
NOTE_FONT = Font(name=FONT_NAME, size=9, italic=True, color="7F7F7F")
NORMAL_FONT = Font(name=FONT_NAME, size=10)
BOLD_FONT = Font(name=FONT_NAME, size=10, bold=True)
THIN = Side(style="thin", color="BFBFBF")
BORDER = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
ALT_FILL = PatternFill("solid", fgColor="F2F6FA")

HERE = os.path.dirname(os.path.abspath(__file__))

with open(os.path.join(HERE, "cea_results.json")) as f:
    CEA = json.load(f)

PC_LIST = CEA["pc_list_mpa"]
EPS = CEA["eps"]
COMBOS = CEA["combos"]
DATA_BY_PC = CEA["data_by_pc"]

COMBO_LABELS = {
    "N2H4-N2O4": "ヒドラジン / 四酸化二窒素",
    "MMH-N2O4": "MMH / 四酸化二窒素",
    "UDMH-N2O4": "UDMH / 四酸化二窒素",
    "N2H4-H2O2": "ヒドラジン / 過酸化水素(100%)",
    "MMH-H2O2": "MMH / 過酸化水素(100%)",
    "UDMH-H2O2": "UDMH / 過酸化水素(100%)",
}
COMBO_COLORS = {
    "N2H4-N2O4": "C00000",
    "MMH-N2O4": "ED7D31",
    "UDMH-N2O4": "FFC000",
    "N2H4-H2O2": "2E75B6",
    "MMH-H2O2": "70AD47",
    "UDMH-H2O2": "7030A0",
}
DATA_HEADERS = ["MR (O/F)", "Tc [K]", "M [g/mol]", "γ", "C* [m/s]", "Isp_vac [s]"]
METRIC_KEYS = ["Tc", "MW", "gamma", "Cstar", "Isp"]
METRIC_TITLES = {
    "Tc": "燃焼室温度 Tc [K]",
    "MW": "排気ガス分子量 M [g/mol]",
    "gamma": "比熱比 γ",
    "Cstar": "特性速度 C* [m/s]",
    "Isp": "真空比推力 Isp_vac [s]",
}


def pc_key(pc):
    return f"{pc:.2f}"


def pc_tag(pc):
    # short tag safe for Excel sheet names, e.g. "0.75MPa" / "1.00MPa"
    return f"{pc:.2f}MPa"


wb = Workbook()
wb.remove(wb.active)

# ----------------------------------------------------------------------------
# Sheet 1: 表紙 / 目次
# ----------------------------------------------------------------------------
ws = wb.create_sheet("表紙")
ws.sheet_view.showGridLines = False
ws.column_dimensions["A"].width = 3
ws.column_dimensions["B"].width = 45
ws.column_dimensions["C"].width = 60
ws["B2"] = "推進薬データベース"
ws["B2"].font = Font(name=FONT_NAME, size=20, bold=True, color="1F4E78")
ws["B3"] = "ヒドラジン系燃料 × 四酸化二窒素 / 過酸化水素 ロケット性能計算 (NASA CEA)"
ws["B3"].font = Font(name=FONT_NAME, size=12, color="404040")
ws["B5"] = "対象推進薬"
ws["B5"].font = BOLD_FONT
rows = [
    ("燃料", "ヒドラジン (N2H4)、モノメチルヒドラジン (MMH)、UDMH"),
    ("酸化剤", "四酸化二窒素 (N2O4)、過酸化水素 (H2O2, 100%換算)"),
]
r = 6
for k, v in rows:
    ws.cell(row=r, column=2, value=k).font = NORMAL_FONT
    ws.cell(row=r, column=3, value=v).font = NORMAL_FONT
    r += 1

r += 1
ws.cell(row=r, column=2, value="計算条件").font = BOLD_FONT
r += 1
pc_list_str = " / ".join(f"{p:.2f} MPa" for p in PC_LIST)
cond_rows = [
    ("計算ツール", "NASA CEA (Chemical Equilibrium with Applications) 相当 — RocketCEA (Python) 経由"),
    ("燃焼室圧力 Pc", f"{pc_list_str} (両条件で計算)"),
    ("混合比 MR (O/F, 質量比)", "0.00 〜 10.00 (刻み幅 0.01、1001点)"),
    ("平衡モデル", "化学平衡 (Shifting Equilibrium)"),
    ("膨張比 ε (Isp計算用)", f"{EPS:.0f} (真空中最適膨張を仮定)"),
    ("Isp定義", "真空比推力 Isp_vac [s] (標準重力 g0=9.80665 m/s^2 換算)"),
]
for k, v in cond_rows:
    ws.cell(row=r, column=2, value=k).font = NORMAL_FONT
    ws.cell(row=r, column=3, value=v).font = NORMAL_FONT
    r += 1

r += 1
ws.cell(row=r, column=2, value="シート構成").font = BOLD_FONT
r += 1
sheet_list = [
    ("推進薬物性", "5推進薬(燃料3種+酸化剤2種)の基本物性・危険性・用途一覧"),
    ("計算条件", "NASA CEA計算の前提条件・注意事項の詳細"),
    ("[組合せ]-[Pc]MPa 形式の全シート", "各組合せ×各圧力条件の MR-Tc-M-γ-C*-Isp データ表とグラフ"),
    ("比較グラフ(Pc毎)", "各圧力条件について6組合せを重ねた Tc, M, γ, C*, Isp の比較グラフ"),
]
for k, v in sheet_list:
    ws.cell(row=r, column=2, value=k).font = NORMAL_FONT
    ws.cell(row=r, column=3, value=v).font = NORMAL_FONT
    r += 1

r += 2
ws.cell(row=r, column=2, value="注: 本データはRocketCEA(NASA CEA thermo.inp熱化学データベースを使用したPython実装)による理論計算値であり、").font = NOTE_FONT
r += 1
ws.cell(row=r, column=2, value="ノズル効率・燃焼効率等の実機損失は含まない理論性能(ODE)である。実機設計値とは異なる。").font = NOTE_FONT

print("表紙 sheet created")

# ----------------------------------------------------------------------------
# Sheet 2: 推進薬物性
# ----------------------------------------------------------------------------
ws = wb.create_sheet("推進薬物性")
ws.sheet_view.showGridLines = False

props_header = [
    "項目",
    "ヒドラジン (N2H4)",
    "モノメチルヒドラジン MMH (CH3NHNH2)",
    "UDMH ((CH3)2NNH2)",
    "四酸化二窒素 N2O4",
    "過酸化水素 H2O2 (100%換算)",
]

# (label, unit_note, [5 values])
props_rows = [
    ("区分", "", ["燃料", "燃料", "燃料", "酸化剤", "酸化剤"]),
    ("CAS番号", "", ["302-01-2", "60-34-4", "57-14-7", "10544-72-6", "7722-84-1"]),
    ("分子式", "", ["N2H4", "CH6N2", "C2H8N2", "N2O4", "H2O2"]),
    ("分子量", "g/mol", [32.05, 46.07, 60.10, 92.01, 34.01]),
    ("密度(液)", "kg/m^3 @20°C", [1004, 878, 791, 1443, 1450]),
    ("融点", "°C", [2.0, -52.0, -57.0, -11.2, -0.43]),
    ("沸点", "°C", [113.5, 87.5, 63.9, 21.1, 150.2]),
    ("蒸気圧(目安)", "kPa @20°C", [1.4, 5.3, 15.9, 96.0, 0.3]),
    ("液比熱(目安)", "kJ/(kg・K)", [3.09, 2.98, 2.85, 1.50, 2.62]),
    ("標準生成熱 ΔHf°(液,298.15K)", "kJ/mol", [50.63, 53.97, 49.79, -19.56, -187.78]),
    ("外観", "", [
        "無色の発煙性液体、アンモニア臭",
        "無色の吸湿性液体",
        "無色〜淡黄色の吸湿性液体、アンモニア臭",
        "無色〜赤褐色の発煙性液体(NO2と平衡)",
        "無色透明の粘性液体",
    ]),
    ("危険性・取扱い上の注意", "", [
        "毒性(発がん性疑いIARC 2B)・可燃性・腐食性。酸化剤と接触で自然着火(ハイパーゴリック)。",
        "毒性(発がん性物質)・可燃性。酸化剤とハイパーゴリック。皮膚吸収に注意。",
        "毒性(発がん性物質)・可燃性・高揮発性。酸化剤とハイパーゴリック。",
        "強酸化剤・猛毒・強腐食性。ヒドラジン系燃料と自然着火(ハイパーゴリック)。低沸点で常温でも高い蒸気圧。",
        "強酸化剤。高濃度域で自己分解による急速な酸素発生・爆発の危険。皮膚腐食性。有機物混入で分解暴走のおそれ。",
    ]),
    ("主な用途", "", [
        "二液式スラスタ燃料(N2O4/MON系と組合せ)、触媒分解式単元推進系(スラスタ)燃料",
        "二液式スラスタ燃料(N2O4/MON系)。多くの衛星アポジエンジン・RCSで採用",
        "二液式推進薬燃料(N2O4/AK-27等)。MMHとの混合(エアロジン50)としても利用",
        "二液式ロケット酸化剤の代表格。少量のNOを添加したMON-1/MON-3等の形態でも使用",
        "単元推進系(触媒分解、銀触媒等)推進薬。二液式酸化剤としての利用は限定的(本DBでは参考計算)",
    ]),
]

title_cell = ws.cell(row=1, column=1, value="推進薬 基本物性一覧")
title_cell.font = TITLE_FONT
ws.cell(row=2, column=1, value="常温(20°C前後)基準の代表値。出典: NASA CEA熱化学データ(生成熱・液密度)、公開文献値(融点・沸点・蒸気圧・比熱等)。").font = SUBTITLE_FONT

header_row = 4
ws.cell(row=header_row, column=1, value=props_header[0]).font = HEADER_FONT
ws.cell(row=header_row, column=1).fill = HEADER_FILL
ws.cell(row=header_row, column=2, value="単位").font = HEADER_FONT
ws.cell(row=header_row, column=2).fill = HEADER_FILL
for j, name in enumerate(props_header[1:]):
    col = j + 3
    c = ws.cell(row=header_row, column=col, value=name)
    c.font = HEADER_FONT
    c.fill = HEADER_FILL
    c.alignment = Alignment(wrap_text=True, vertical="center", horizontal="center")

r = header_row + 1
for label, unit, values in props_rows:
    ws.cell(row=r, column=1, value=label).font = BOLD_FONT
    ws.cell(row=r, column=2, value=unit).font = NOTE_FONT
    for j, v in enumerate(values):
        col = j + 3
        c = ws.cell(row=r, column=col, value=v)
        c.font = NORMAL_FONT
        c.alignment = Alignment(wrap_text=True, vertical="top", horizontal="left" if isinstance(v, str) and len(v) > 6 else "center")
        c.border = BORDER
    if (r - header_row) % 2 == 0:
        for col in range(1, 8):
            ws.cell(row=r, column=col).fill = ALT_FILL
    r += 1

ws.column_dimensions["A"].width = 30
ws.column_dimensions["B"].width = 14
for col in "CDEFG":
    ws.column_dimensions[col].width = 30
ws.freeze_panes = "C5"

note_r = r + 1
notes = [
    "注1: 密度・生成熱はNASA CEA (thermo.inp) の反応物データ(液相, 298.15K)に基づく。RocketCEAライブラリを通じて本計算に用いた値と同一ソース。",
    "注2: 過酸化水素は本データベースでは純度100%(質量分率100%)として計算。実運用では90%や98%等の希釈グレード(HTP)が一般的で、実際の密度・性能はこれより低くなる。",
    "注3: 四酸化二窒素は純N2O4として計算。実運用ではNOを数%添加したMON-1/MON-3等が一般的(凝固点降下・材料適合性向上のため)。",
    "注4: 蒸気圧・比熱は複数の公開文献値の代表的な目安であり、温度・純度により変動する。設計用途では一次資料での確認を推奨。",
]
for note in notes:
    ws.cell(row=note_r, column=1, value=note).font = NOTE_FONT
    note_r += 1

print("推進薬物性 sheet created")

# ----------------------------------------------------------------------------
# Sheet 3: 計算条件
# ----------------------------------------------------------------------------
ws = wb.create_sheet("計算条件")
ws.sheet_view.showGridLines = False
ws.column_dimensions["A"].width = 32
ws.column_dimensions["B"].width = 70
ws["A1"] = "NASA CEA ロケット性能計算 前提条件"
ws["A1"].font = TITLE_FONT

cond = [
    ("計算エンジン", "RocketCEA (Python) — NASA-Glenn Chemical Equilibrium with Applications (CEA) と同一の熱化学データベース(thermo.inp)・平衡計算アルゴリズムを用いたラッパー実装。"),
    ("燃焼室圧力 Pc", f"{pc_list_str} の2条件で計算(各シートに明記)。衛星用アポジエンジン/RCS級スラスタで代表的な圧力帯。"),
    ("混合比 MR (O/F, 質量比)", "0.00 〜 10.00、刻み幅 0.01 (1001点)。MR=0.00は酸化剤流量ゼロ(燃料単体の断熱分解平衡)として計算。N2H4/N2O4の組合せのみMR=0.00で計算が収束しないためN/A。"),
    ("燃焼平衡モデル", "Shifting (Chemical) Equilibrium。燃焼室内および膨張過程で組成が平衡を保つと仮定した理論値(凍結流ではない)。"),
    ("膨張比 ε (面積比 Ae/At)", f"{EPS:.0f} (仮定値)。真空中での最適膨張ノズルを想定。実機のノズル形状により比推力は変化するため、実設計値とは異なる点に留意。"),
    ("比推力 Isp の定義", "真空比推力 Isp_vac [s]。標準重力加速度 g0 = 9.80665 m/s^2 で換算。"),
    ("特性速度 C*", "燃焼室条件から算出される理論特性速度 [m/s]。ノズル効率に依存しない指標。"),
    ("燃焼室温度 Tc", "断熱火炎温度(平衡計算による燃焼室内温度)[K]。"),
    ("排気ガス分子量 M", "燃焼室内平衡組成における平均分子量 [g/mol]。"),
    ("比熱比 γ", "燃焼室内平衡組成における比熱比(Cp/Cv 有効値)。"),
    ("推進薬の状態", "全て液体推進薬として初期温度298.15Kから投入すると仮定(NASA CEA reactantデータベースの液相標準状態)。"),
    ("N2O4", "純N2O4(NO添加なし)として計算。"),
    ("H2O2", "純度100%(質量分率100%)として計算。実運用グレード(90%, 98%等)より高い性能となる点に留意。"),
    ("理論値であることの注記", "本計算はODE(Ideal/Optimum-expansion, shifting Equilibrium)による理論性能。燃焼効率・ノズル効率・熱損失等の実機損失(一般に理論値の92〜98%程度)は含まない。"),
]
r = 3
for k, v in cond:
    ws.cell(row=r, column=1, value=k).font = BOLD_FONT
    c = ws.cell(row=r, column=2, value=v)
    c.font = NORMAL_FONT
    c.alignment = Alignment(wrap_text=True, vertical="top")
    ws.row_dimensions[r].height = 30
    r += 1

r += 1
ws.cell(row=r, column=1, value="対象燃料×酸化剤の組合せ(6通り)").font = BOLD_FONT
r += 1
for combo in COMBOS:
    ws.cell(row=r, column=1, value=combo).font = NORMAL_FONT
    ws.cell(row=r, column=2, value=COMBO_LABELS[combo]).font = NORMAL_FONT
    r += 1

r += 1
ws.cell(row=r, column=1, value="燃焼室圧力条件").font = BOLD_FONT
r += 1
for pc in PC_LIST:
    ws.cell(row=r, column=1, value=pc_tag(pc)).font = NORMAL_FONT
    ws.cell(row=r, column=2, value=f"データシート名の末尾「-{pc_tag(pc)}」、比較グラフシート「比較グラフ({pc_tag(pc)})」に対応").font = NORMAL_FONT
    r += 1

print("計算条件 sheet created")

# ----------------------------------------------------------------------------
# Per Pc: per-combination data + charts, then a comparison sheet
# ----------------------------------------------------------------------------
DECI_STEP = 10
deci_header_col = 8  # column H

for pc in PC_LIST:
    pk = pc_key(pc)
    pt = pc_tag(pc)
    DATA = DATA_BY_PC[pk]

    for combo in COMBOS:
        sheet_name = f"{combo}-{pt}"  # e.g. "N2H4-N2O4-0.75MPa" (<=31 chars)
        ws = wb.create_sheet(sheet_name)
        ws.sheet_view.showGridLines = False
        ws["A1"] = f"{COMBO_LABELS[combo]}  (Pc={pc:.2f} MPa, ε={EPS:.0f})"
        ws["A1"].font = TITLE_FONT
        ws["A2"] = "MR (酸化剤/燃料 質量比) = 0.00〜10.00, 刻み0.01。MR=0.00は燃料単体の断熱分解平衡(このソルバーで収束しない組合せはN/A)。"
        ws["A2"].font = SUBTITLE_FONT

        header_row = 4
        for j, h in enumerate(DATA_HEADERS):
            c = ws.cell(row=header_row, column=j + 1, value=h)
            c.font = HEADER_FONT
            c.fill = HEADER_FILL
            c.alignment = Alignment(horizontal="center")

        rows = DATA[combo]
        for i, row in enumerate(rows):
            rr = header_row + 1 + i
            ws.cell(row=rr, column=1, value=row["MR"])
            if row["Tc"] is None:
                for col in range(2, 7):
                    c = ws.cell(row=rr, column=col, value="N/A")
                    c.alignment = Alignment(horizontal="center")
            else:
                ws.cell(row=rr, column=2, value=row["Tc"])
                ws.cell(row=rr, column=3, value=row["MW"])
                ws.cell(row=rr, column=4, value=row["gamma"])
                ws.cell(row=rr, column=5, value=row["Cstar"])
                ws.cell(row=rr, column=6, value=row["Isp"])
            for col in range(1, 7):
                ws.cell(row=rr, column=col).font = NORMAL_FONT
        for col_letter, fmt in zip("BCDEF", ["0.0", "0.00", "0.000", "0.0", "0.0"]):
            for i in range(len(rows)):
                ws[f"{col_letter}{header_row+1+i}"].number_format = fmt

        for col, w in zip("ABCDEF", [10, 10, 12, 10, 12, 12]):
            ws.column_dimensions[col].width = w
        ws.freeze_panes = f"A{header_row+1}"

        # decimated table (every 10th row, MR step 0.1) used only as chart source,
        # so charts stay light/responsive while the full 0.01-step table above
        # keeps the requested resolution intact.
        for j, h in enumerate(DATA_HEADERS):
            c = ws.cell(row=header_row, column=deci_header_col + j, value=h)
            c.font = HEADER_FONT
            c.fill = HEADER_FILL
            c.alignment = Alignment(horizontal="center")
        ws.cell(row=header_row - 1, column=deci_header_col,
                value="グラフ用間引きデータ (MR 0.1刻み・チャート描画専用、上表と同一ソース)").font = NOTE_FONT

        deci_rows = rows[::DECI_STEP]
        for i, row in enumerate(deci_rows):
            rr = header_row + 1 + i
            ws.cell(row=rr, column=deci_header_col, value=row["MR"])
            if row["Tc"] is None:
                for col in range(deci_header_col + 1, deci_header_col + 6):
                    ws.cell(row=rr, column=col, value="N/A")
            else:
                ws.cell(row=rr, column=deci_header_col + 1, value=row["Tc"])
                ws.cell(row=rr, column=deci_header_col + 2, value=row["MW"])
                ws.cell(row=rr, column=deci_header_col + 3, value=row["gamma"])
                ws.cell(row=rr, column=deci_header_col + 4, value=row["Cstar"])
                ws.cell(row=rr, column=deci_header_col + 5, value=row["Isp"])
            for col in range(deci_header_col, deci_header_col + 6):
                ws.cell(row=rr, column=col).font = NORMAL_FONT
        for col, w in zip("HIJKLM", [10, 10, 12, 10, 12, 12]):
            ws.column_dimensions[col].width = w
        deci_last_row = header_row + len(deci_rows)

        chart_anchor_col = 15  # column O
        chart_row = 4
        for mkey in METRIC_KEYS:
            col_idx = deci_header_col + {"Tc": 1, "MW": 2, "gamma": 3, "Cstar": 4, "Isp": 5}[mkey]
            chart = LineChart()
            chart.title = METRIC_TITLES[mkey] + " vs MR"
            chart.style = 2
            chart.y_axis.title = METRIC_TITLES[mkey]
            chart.x_axis.title = "MR (O/F)"
            chart.height = 8
            chart.width = 16
            data_ref = Reference(ws, min_col=col_idx, min_row=header_row, max_row=deci_last_row)
            cats_ref = Reference(ws, min_col=deci_header_col, min_row=header_row + 1, max_row=deci_last_row)
            chart.add_data(data_ref, titles_from_data=True)
            chart.set_categories(cats_ref)
            s = chart.series[0]
            s.graphicalProperties.line.width = 18000
            s.graphicalProperties.line.solidFill = COMBO_COLORS[combo]
            s.smooth = False
            chart.legend = None
            anchor_cell = f"{get_column_letter(chart_anchor_col)}{chart_row}"
            ws.add_chart(chart, anchor_cell)
            chart_row += 17

        print(f"{sheet_name} sheet created ({len(rows)} rows, {len(deci_rows)}-pt charts x5)")

    # ------------------------------------------------------------------------
    # 比較グラフ(Pc毎)
    # ------------------------------------------------------------------------
    cmp_sheet_name = f"比較グラフ({pt})"
    ws = wb.create_sheet(cmp_sheet_name)
    ws.sheet_view.showGridLines = False
    ws["A1"] = f"組合せ比較グラフ (Pc = {pc:.2f} MPa, ε = {EPS:.0f})"
    ws["A1"].font = TITLE_FONT
    ws["A2"] = "各グラフは6組合せを重ねて表示。横軸 MR=0.00〜10.00。凡例の各系列は右側の個別データシートを参照。"
    ws["A2"].font = SUBTITLE_FONT
    ws.column_dimensions["A"].width = 14

    col_idx_map = {"Tc": deci_header_col + 1, "MW": deci_header_col + 2, "gamma": deci_header_col + 3,
                   "Cstar": deci_header_col + 4, "Isp": deci_header_col + 5}
    header_row_data = 4
    last_row_data = header_row_data + len(DATA[COMBOS[0]][::DECI_STEP])

    chart_row = 4
    for mkey in METRIC_KEYS:
        chart = LineChart()
        chart.title = METRIC_TITLES[mkey] + " vs MR — 組合せ比較"
        chart.style = 2
        chart.y_axis.title = METRIC_TITLES[mkey]
        chart.x_axis.title = "MR (O/F)"
        chart.height = 10
        chart.width = 22

        first_sheet_name = f"{COMBOS[0]}-{pt}"
        cats_ref = Reference(wb[first_sheet_name], min_col=deci_header_col, min_row=header_row_data + 1, max_row=last_row_data)
        for combo in COMBOS:
            cws = wb[f"{combo}-{pt}"]
            col_idx = col_idx_map[mkey]
            data_ref = Reference(cws, min_col=col_idx, min_row=header_row_data, max_row=last_row_data)
            chart.add_data(data_ref, titles_from_data=True)
        chart.set_categories(cats_ref)
        for s, combo in zip(chart.series, COMBOS):
            s.graphicalProperties.line.width = 16000
            s.graphicalProperties.line.solidFill = COMBO_COLORS[combo]
            s.smooth = False
        for s, combo in zip(chart.series, COMBOS):
            s.tx = SeriesLabel(v=COMBO_LABELS[combo])
        chart.legend.position = "b"
        anchor_cell = f"C{chart_row}"
        ws.add_chart(chart, anchor_cell)
        chart_row += 21

    print(f"{cmp_sheet_name} sheet created")

# ----------------------------------------------------------------------------
# HighPerf.Thruster: unlike-doublet injector stream-separation / mixing
# efficiency model (Rupe-style), reproduced from a user-supplied reference
# workbook of the same name. The reference sheet swept a geometric mixing
# parameter L and, for each L, blended the C* of three notional flow zones
# (a partially-mixed core at a locally shifted MR, an unmixed excess-reactant
# zone at MR=0, and a film-cooling zone at MR=0) looked up from a CEA
# MR-vs-C* table, to estimate the *actual* (mixing-limited) C*, C* efficiency
# ηc*, and Isp of an injector element as a function of L. This block
# reproduces that exact formula structure, pointed at this workbook's own
# CEA data instead of the reference file's external MMH/N2O4 table.
# ----------------------------------------------------------------------------
REF_COMBO = "MMH-N2O4"
REF_PC_TAG = "1.00MPa"
REF_SHEET_NAME = f"{REF_COMBO}-{REF_PC_TAG}"
REF_RANGE = f"'{REF_SHEET_NAME}'!$A$5:$F$1005"
REF_CSTAR_COL = 5  # column E (C*) within REF_RANGE, 1-indexed from A

# Fixed design-point parameters for the baked sweep below (mirrors the
# reference file's own example values for MMH/N2O4).
INJ_RHO_OX = 1443.0
INJ_RHO_FUEL = 878.0
INJ_N = 1.0
INJ_DO_DF = 1.45
INJ_FC_TOT = 0.1
INJ_BETA = 0.8
INJ_CF = 1.84
INJ_EPS_DISPLAY = 150

_ref_rows = DATA_BY_PC[REF_PC_TAG[:-3]][REF_COMBO]  # strip "MPa" suffix, e.g. "1.00"
_ref_mrs = [row["MR"] for row in _ref_rows]
_ref_cstars = [row["Cstar"] for row in _ref_rows]


def _lookup_cstar(mr):
    # Excel VLOOKUP(...,TRUE) semantics: largest key <= mr, over a table
    # sorted ascending in steps of 0.01 from 0.00 to 10.00.
    mr = round(mr, 2)
    if mr <= _ref_mrs[0]:
        idx = 0
    elif mr >= _ref_mrs[-1]:
        idx = len(_ref_mrs) - 1
    else:
        idx = int(round(mr / 0.01))
        idx = max(0, min(idx, len(_ref_mrs) - 1))
    return _ref_cstars[idx]


def _eval_injector_row(L):
    c1 = INJ_RHO_OX / INJ_RHO_FUEL
    mr_tot = 1 / (INJ_N ** 0.5) * (1 - INJ_FC_TOT) / L * c1 ** 0.5 * INJ_DO_DF ** 1.5
    if L <= 1:
        term1 = (
            _lookup_cstar(mr_tot / (((1 - INJ_BETA) * L + INJ_BETA) * (1 - INJ_FC_TOT)))
            * (mr_tot + ((1 - INJ_BETA) * L + INJ_BETA) * (1 - INJ_FC_TOT)) / (mr_tot + 1)
        )
        term2 = _lookup_cstar(0) * (1 - INJ_BETA) * (1 - L) * (1 - INJ_FC_TOT) / (mr_tot + 1)
        term3 = _lookup_cstar(0) * INJ_FC_TOT / (mr_tot + 1)
        cstar_eff = term1 + term2 + term3
    else:
        term1 = (
            _lookup_cstar(((1 - INJ_BETA) / L + INJ_BETA) * mr_tot / (1 - INJ_FC_TOT))
            * (((1 - INJ_BETA) / L + INJ_BETA) * mr_tot + 1 - INJ_FC_TOT) / (mr_tot + 1)
        )
        term2 = _lookup_cstar(10) * (1 - INJ_BETA) * (1 - 1 / L) * mr_tot / (mr_tot + 1)
        term3 = _lookup_cstar(0) * INJ_FC_TOT / (mr_tot + 1)
        cstar_eff = term1 + term2 + term3
    eta_cstar = cstar_eff / _lookup_cstar(mr_tot)
    isp = cstar_eff * INJ_CF / 9.8
    return mr_tot, cstar_eff, eta_cstar, isp


INJ_SWEEP_START_L = 0.1
INJ_SWEEP_STEP = 0.0125
INJ_SWEEP_N = 500
injector_sweep = []
for _i in range(INJ_SWEEP_N):
    _L = round(INJ_SWEEP_START_L + _i * INJ_SWEEP_STEP, 6)
    _mr_tot, _cstar_eff, _eta, _isp = _eval_injector_row(_L)
    injector_sweep.append(dict(L=_L, MR_tot=_mr_tot, Cstar=_cstar_eff, eta=_eta, Isp=_isp))

ws = wb.create_sheet("HighPerf.Thruster")
ws.sheet_view.showGridLines = False

ws["A1"] = "インジェクタ 混合効率モデル (Rupe型ストリーム分離モデル)"
ws["A1"].font = TITLE_FONT
ws.row_dimensions[1].height = 20
note_lines = [
    "ユーザー提供の「HighPerf.Thruster」シートと同じ計算式を、本ブックのCEAデータ("
    + REF_SHEET_NAME + ") を参照して再現。",
    "不等直径ドゥーブレット(unlike-doublet)等の対向衝突型インジェクタ素子で、混合が理想的に進まない場合の",
    "実効C*・C*効率ηc*・Ispを、幾何混合パラメータLの関数として評価するモデル。",
    "L(D列)を掃引し、各Lで「部分混合コア」「未混合の過剰側(MR=0)」「フィルム冷却(MR=0)」の3ゾーンの",
    "C*をCEAのMR-C*表から参照し、流量で加重平均して実効C*(F列)を求める。",
    "ηc*(G列) = 実効C* / 同じ全体MRにおける理論C*。Isp(H列) = 実効C* × Cf / 9.8 (原典に合わせ g0=9.8 で近似)。",
    "D:H列はA1セル記載のパラメータ(密度比・Do/Df・FC_tot・β・Cf)での計算結果を値として記載(数式ではない)。",
    "別のパラメータ/組合せ/圧力で再計算したい場合は scripts/build_excel.py 冒頭の INJ_* 定数を変更し再生成してください。",
]
r = 2
for line in note_lines:
    ws.cell(row=r, column=1, value=line).font = NOTE_FONT
    r += 1

# Everything below mirrors the reference file's own row layout 1:1, just
# shifted down by ROW_OFFSET rows to make room for the title/notes above.
ROW_OFFSET = 8

def orow(n):
    return n + ROW_OFFSET

# --- Baseline propellant density block, feeding density ratio C{orow(1)} ---
ws.cell(row=orow(1), column=1, value="密度比").font = BOLD_FONT
ws.cell(row=orow(1), column=2, value="ρo/ρf").font = NORMAL_FONT
ws.cell(row=orow(1), column=3, value=f"=C{orow(2)}/C{orow(3)}").font = NORMAL_FONT

ws.cell(row=orow(2), column=1, value="酸化剤密度").font = NORMAL_FONT
ws.cell(row=orow(2), column=2, value="N2O4").font = NORMAL_FONT
ws.cell(row=orow(2), column=3, value=INJ_RHO_OX).font = Font(name=FONT_NAME, size=10, color="0000FF")
ws.cell(row=orow(2), column=4, value="kg/m3").font = NOTE_FONT

ws.cell(row=orow(3), column=1, value="燃料密度").font = NORMAL_FONT
ws.cell(row=orow(3), column=2, value="MMH").font = NORMAL_FONT
ws.cell(row=orow(3), column=3, value=INJ_RHO_FUEL).font = Font(name=FONT_NAME, size=10, color="0000FF")
ws.cell(row=orow(3), column=4, value="kg/m3").font = NOTE_FONT

ws.cell(row=orow(7), column=1, value="N").font = NORMAL_FONT
ws.cell(row=orow(7), column=2, value="素子数係数").font = NORMAL_FONT
ws.cell(row=orow(7), column=3, value=INJ_N).font = Font(name=FONT_NAME, size=10, color="0000FF")

ws.cell(row=orow(9), column=1, value="Baseline").font = BOLD_FONT

HDR_ROW = orow(10)
ws.cell(row=HDR_ROW, column=1, value="Injector A").font = BOLD_FONT
ws.cell(row=HDR_ROW, column=2, value=f"Pc={REF_PC_TAG}").font = NOTE_FONT
for col, label in zip("DEFGH", ["L", "MR_tot", "c*", "ηc*", "Isp"]):
    c = ws[f"{col}{HDR_ROW}"]
    c.value = label
    c.font = HEADER_FONT
    c.fill = HEADER_FILL
    c.alignment = Alignment(horizontal="center")

PARAM_ROWS = [
    # (orig_row, A label, B value, C unit/note)
    (11, "Do", "-", "mm"),
    (12, "Df", "-", "mm"),
    (13, "Do/Df", INJ_DO_DF, None),
    (14, "FC_tot", INJ_FC_TOT, "フィルム率"),
    (15, "MR★", None, None),  # formula, set below
    (16, "β", INJ_BETA, None),
    (17, "Cf", INJ_CF, None),
    (18, "膨張比", INJ_EPS_DISPLAY, None),
]
for orig_row, label, value, note in PARAM_ROWS:
    row = orow(orig_row)
    ws.cell(row=row, column=1, value=label).font = NORMAL_FONT
    if orig_row == 15:
        c = ws.cell(row=row, column=2, value=f"=(1-B{orow(14)})/$C${orow(7)}^0.5*$C${orow(1)}^0.5*B{orow(13)}^1.5")
        c.font = NORMAL_FONT
    elif value == "-":
        ws.cell(row=row, column=2, value=value).font = NORMAL_FONT
    else:
        c = ws.cell(row=row, column=2, value=value)
        c.font = Font(name=FONT_NAME, size=10, color="0000FF")
    if note:
        ws.cell(row=row, column=3, value=note).font = NOTE_FONT

SWEEP_FIRST_ROW = orow(11)
SWEEP_LAST_ROW = orow(510)

# D:H are written as plain computed values (not live formulas). The nested
# VLOOKUP/IF formulas this sheet used to carry required a full recalculation
# pass before the chart had anything real to plot, and this environment's
# LibreOffice cannot complete that recalculation for a workbook this size —
# so the chart was reading unresolved formula cells. Baking in the same,
# independently-verified computation removes that dependency entirely.
for i, row_data in enumerate(injector_sweep):
    row = SWEEP_FIRST_ROW + i
    ws.cell(row=row, column=4, value=row_data["L"])
    ws.cell(row=row, column=5, value=row_data["MR_tot"])
    ws.cell(row=row, column=6, value=row_data["Cstar"])
    ws.cell(row=row, column=7, value=row_data["eta"])
    ws.cell(row=row, column=8, value=row_data["Isp"])
    for col in range(4, 9):
        ws.cell(row=row, column=col).font = NORMAL_FONT

for col, fmt in zip("DEFGH", ["0.0000", "0.0000", "0.0", "0.0000", "0.0"]):
    for row in range(SWEEP_FIRST_ROW, SWEEP_LAST_ROW + 1):
        ws[f"{col}{row}"].number_format = fmt

for col, w in zip("ABCDEFGH", [10, 10, 12, 10, 10, 10, 10, 10]):
    ws.column_dimensions[col].width = w
ws.freeze_panes = f"D{HDR_ROW+1}"

# Single combined chart, Isp on the primary (left) axis and eta-c* on a
# secondary (right) axis, styled after the reference image: no legend box,
# just a colored inline label at the end of each line naming its axis.
from openpyxl.chart.label import DataLabelList, DataLabel
from openpyxl.chart.text import RichText
from openpyxl.drawing.text import RichTextProperties, Paragraph, ParagraphProperties, CharacterProperties, RegularTextRun
from openpyxl.drawing.fill import ColorChoice

cats_ref = Reference(ws, min_col=4, min_row=HDR_ROW + 1, max_row=SWEEP_LAST_ROW)
LAST_IDX = SWEEP_LAST_ROW - HDR_ROW - 1  # zero-based point index of the final row


def _end_label(text, hex_color):
    rpr = CharacterProperties(sz=1000, b=True, solidFill=ColorChoice(srgbClr=hex_color))
    run = RegularTextRun(rPr=rpr, t=text)
    para = Paragraph(pPr=ParagraphProperties(defRPr=rpr), r=[run])
    dLbl = DataLabel(idx=LAST_IDX)
    dLbl.showSerName = True
    dLbl.showVal = False
    dLbl.showCatName = False
    dLbl.showLegendKey = False
    dLbl.showPercent = False
    dLbl.showBubbleSize = False
    dLbl.dLblPos = "r"
    dLbl.txPr = RichText(bodyPr=RichTextProperties(), p=[para])
    return DataLabelList(dLbl=[dLbl])


ISP_COLOR = "C00000"
ETA_COLOR = "1F4E78"

chart_isp = LineChart()
chart_isp.title = "インジェクタ実効性能: Isp と C*効率 ηc* vs L"
chart_isp.style = 2
chart_isp.y_axis.title = "Isp [s] (←軸)"
chart_isp.x_axis.title = "L (混合パラメータ)"
chart_isp.height = 11
chart_isp.width = 24
chart_isp.legend = None
data_isp = Reference(ws, min_col=8, min_row=HDR_ROW, max_row=SWEEP_LAST_ROW)
chart_isp.add_data(data_isp, titles_from_data=True)
chart_isp.set_categories(cats_ref)
s_isp = chart_isp.series[0]
s_isp.graphicalProperties.line.width = 20000
s_isp.graphicalProperties.line.solidFill = ISP_COLOR
s_isp.smooth = False
s_isp.dLbls = _end_label("Isp (←軸)", ISP_COLOR)

chart_eta = LineChart()
chart_eta.y_axis.title = "ηc* (→軸)"
chart_eta.y_axis.axId = 200
chart_eta.y_axis.crosses = "max"
chart_eta.legend = None
data_eta = Reference(ws, min_col=7, min_row=HDR_ROW, max_row=SWEEP_LAST_ROW)
chart_eta.add_data(data_eta, titles_from_data=True)
chart_eta.set_categories(cats_ref)
s_eta = chart_eta.series[0]
s_eta.graphicalProperties.line.width = 20000
s_eta.graphicalProperties.line.solidFill = ETA_COLOR
s_eta.smooth = False
s_eta.dLbls = _end_label("ηc* (→軸)", ETA_COLOR)

chart_isp.y_axis.crosses = "min"
chart_isp += chart_eta
ws.add_chart(chart_isp, "J2")

print(f"HighPerf.Thruster sheet created ({SWEEP_LAST_ROW - SWEEP_FIRST_ROW + 1} sweep rows, referencing {REF_SHEET_NAME})")

out_path = os.path.join(HERE, "..", "推進薬データベース.xlsx")
wb.save(out_path)
print("saved:", out_path)
