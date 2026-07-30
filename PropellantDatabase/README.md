# 推進薬データベース (Propellant Database)

液体ロケット推進薬(ヒドラジン系燃料 × 酸化剤)の基本物性と、NASA CEA相当の化学平衡計算による
理論ロケット性能をまとめたExcelデータベースです。

## ファイル

- `推進薬データベース.xlsx` — 成果物本体
- `scripts/compute_cea.py` — RocketCEA (NASA CEA thermo.inp相当データベースを用いたPython実装) で
  燃焼室圧力 Pc = 0.75 / 1.00 / 1.25 / 1.50 MPa、混合比 MR = 0.00〜10.00 (刻み0.01) の性能計算を実行し `cea_results.json` を生成
- `scripts/extract_reactants.py` — CEA熱化学データベースから各推進薬の反応物データ(生成熱・液密度)を抽出する補助スクリプト
- `scripts/build_excel.py` — `cea_results.json` を読み込み、openpyxlで `推進薬データベース.xlsx` を構築
- `scripts/cea_results.json` — 計算済み生データ(再計算不要でExcelを再生成可能)

再生成する場合:
```bash
pip install rocketcea openpyxl
cd scripts
python3 compute_cea.py   # cea_results.json を生成
python3 build_excel.py   # 推進薬データベース.xlsx を生成
```

## 対象推進薬

| 区分 | 推進薬 |
|---|---|
| 燃料 | ヒドラジン (N2H4)、モノメチルヒドラジン MMH、UDMH |
| 酸化剤 | 四酸化二窒素 (N2O4)、過酸化水素 (H2O2, 純度100%換算) |

## Excel構成

1. **表紙** — 概要・計算条件サマリ・シート一覧
2. **推進薬物性** — 5推進薬の分子量・密度・融点・沸点・蒸気圧・比熱・生成熱・危険性・用途
3. **計算条件** — NASA CEA計算の前提条件詳細
4. **[組合せ]-[Pc]MPa 形式の全24シート**
   （例: `N2H4-N2O4-0.75MPa`, `N2H4-N2O4-1.00MPa`, `N2H4-N2O4-1.25MPa`, `N2H4-N2O4-1.50MPa`, ... 6組合せ×4圧力）
   — 各組合せ・各圧力条件の MR (0.00〜10.00, 1001点) に対する Tc・M・γ・C*・Isp データ表 + グラフ
5. **比較グラフ(0.75MPa) / (1.00MPa) / (1.25MPa) / (1.50MPa)** — 各圧力条件について6組合せを重ねた Tc, M, γ, C*, Isp の比較グラフ

## 主要な前提条件

- 燃焼室圧力: Pc = 0.75 / 1.00 / 1.25 / 1.50 MPa の4条件
- 混合比: MR (O/F 質量比) = 0.00〜10.00, 刻み0.01（MR=0.00は燃焼不成立のためN/A）
- 平衡モデル: Shifting (Chemical) Equilibrium
- 比推力: 真空比推力 Isp_vac、膨張比 ε = 50 (仮定値、真空最適膨張)
- 推進薬状態: 液体、298.15K基準（NASA CEA reactantデータベースの標準状態）
- N2O4は純N2O4（NO添加なし）、H2O2は純度100%として計算
- 燃焼効率・ノズル効率等の実機損失を含まない理論値(ODE)

詳細はワークブック内「計算条件」シートを参照してください。
