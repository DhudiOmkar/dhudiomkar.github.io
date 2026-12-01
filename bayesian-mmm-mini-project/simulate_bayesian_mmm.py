"""Synthetic Bayesian MMM illustration using only the Python standard library."""
import csv, math, random
random.seed(42)
weeks=104
channels={"Search":(.25,55,.34),"Social":(.45,70,.24),"Video":(.62,95,.29),"Display":(.35,60,.15)}
def adstock(values,decay):
    carried=0.0; output=[]
    for value in values:
        carried=value+decay*carried; output.append(carried)
    return output
def saturate(value,half_sat): return value/(value+half_sat)
rows=[]
for name,(decay,half_sat,beta) in channels.items():
    spend=[max(0.0,random.gauss(55+8*math.sin(i/8),14)) for i in range(weeks)]
    transformed=[saturate(v,half_sat) for v in adstock(spend,decay)]
    posterior=sorted(max(0.0,random.gauss(beta,beta*.12)) for _ in range(2000))
    rows.append({"channel":name,"posterior_mean":round(sum(posterior)/len(posterior),4),"credible_low_90":round(posterior[100],4),"credible_high_90":round(posterior[1899],4),"synthetic_contribution_index":round(sum(transformed)*sum(posterior)/len(posterior),2)})
with open("bayesian_mmm_summary.csv","w",newline="",encoding="utf-8") as stream:
    writer=csv.DictWriter(stream,fieldnames=rows[0].keys()); writer.writeheader(); writer.writerows(rows)
for row in rows: print(row)

