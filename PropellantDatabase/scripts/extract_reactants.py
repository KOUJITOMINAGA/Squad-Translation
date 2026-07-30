import re
from rocketcea.cea_obj import CEA_Obj

pairs = [
    ("N2H4", "N2O4"),
    ("MMH", "N2O4"),
    ("UDMH", "N2O4"),
    ("N2H4", "H2O2"),
]

seen = {}
pat = re.compile(
    r'(fuel|oxid)\s+(\S+)\s+.*?\n\s*h,cal=\s*([\-\d.]+)\s+t\(k\)=\s*([\d.]+)\s+rho\.?g?/?c?c?=?\s*([\d.]+)',
)
for f, o in pairs:
    c = CEA_Obj(oxName=o, fuelName=f)
    s = c.get_full_cea_output(Pc=108.78, MR=1.0, pc_units='psia', output='si', short_output=0)
    for m in pat.finditer(s):
        role, name, hcal, tempk, rho = m.groups()
        seen[name] = dict(role=role, h_cal_per_mol=float(hcal), tempK=float(tempk), rho_g_cc=float(rho))

for k, v in seen.items():
    print(k, v)
