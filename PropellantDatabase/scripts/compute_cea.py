import json
import os
import time
from rocketcea.cea_obj_w_units import CEA_Obj

HERE = os.path.dirname(os.path.abspath(__file__))

PC_LIST_MPA = [0.75, 1.0, 1.25, 1.5]
EPS = 50.0  # assumed vacuum area ratio (documented assumption)

combos = [
    ("N2H4", "N2O4"),
    ("MMH", "N2O4"),
    ("UDMH", "N2O4"),
    ("N2H4", "H2O2"),
    ("MMH", "H2O2"),
    ("UDMH", "H2O2"),
]

MRs = [round(0.01 * i, 2) for i in range(0, 1001)]  # 0.00 ... 10.00

data_by_pc = {}
t0 = time.time()
for Pc_MPa in PC_LIST_MPA:
    pc_key = f"{Pc_MPa:.2f}"
    results = {}
    for fuel, ox in combos:
        key = f"{fuel}-{ox}"
        c = CEA_Obj(
            oxName=ox, fuelName=fuel,
            isp_units='sec', cstar_units='m/s', pressure_units='MPa',
            temperature_units='K', sonic_velocity_units='m/s',
            enthalpy_units='J/g', density_units='kg/m^3',
            specific_heat_units='J/kg-K',
        )
        rows = []
        for MR in MRs:
            if MR == 0.0:
                rows.append(dict(MR=MR, Tc=None, MW=None, gamma=None, Cstar=None, Isp=None))
                continue
            try:
                IspVac, Cstar, Tc, MW, gam = c.get_IvacCstrTc_ChmMwGam(Pc=Pc_MPa, MR=MR, eps=EPS)
                if Tc == 0.0 and Cstar == 0.0:
                    raise RuntimeError("non-converged (zero) result")
                rows.append(dict(MR=MR, Tc=Tc, MW=MW, gamma=gam, Cstar=Cstar, Isp=IspVac))
            except Exception:
                rows.append(dict(MR=MR, Tc=None, MW=None, gamma=None, Cstar=None, Isp=None))
        results[key] = rows
        n_ok = sum(1 for r in rows if r["Tc"] is not None)
        print(f"Pc={pc_key}MPa", key, "done:", n_ok, "/", len(rows), "converged")
    data_by_pc[pc_key] = results

print("elapsed sec:", time.time() - t0)

out_path = os.path.join(HERE, "cea_results.json")
with open(out_path, "w") as f:
    json.dump({
        "pc_list_mpa": PC_LIST_MPA,
        "eps": EPS,
        "combos": [f"{f}-{o}" for f, o in combos],
        "data_by_pc": data_by_pc,
    }, f)
print("saved to", out_path)
