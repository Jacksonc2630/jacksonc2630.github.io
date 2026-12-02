export const metrics = Object.freeze({
  chvi: {name:"Composite heat vulnerability",unit:"index, 0–1",figure:"nyc-composite-index",note:"Higher scores mean greater relative vulnerability in this model."},
  wbgt: {name:"Modeled summer heat",unit:"°C WBGT",figure:"nyc-summer-heat",note:"Wet-bulb globe temperature combines heat and humidity. These are modeled summer averages."},
  svi: {name:"Social vulnerability",unit:"index, 0–1",figure:"nyc-social-vulnerability",note:"Neighborhoods within a borough share its social vulnerability estimate."},
  adaptive_score: {name:"Adaptive capacity",unit:"index, 0–1",figure:"nyc-adaptive-capacity",note:"Higher values indicate more modeled cooling resources. Facility density leaves out hours, capacity, and walking distance."},
});
const boroughs = ["Bronx","Brooklyn","Manhattan","Queens","Staten Island"];

export function parseSummary(csv){
  const [metricsLine,statsLine,boroughLine,...records]=csv.trim().split(/\r?\n/);
  const columns=metricsLine.split(","),stats=statsLine.split(",");
  if(boroughLine?.split(",")[0]!=="borough") throw Error("Missing borough header.");
  const positions=Object.fromEntries(Object.keys(metrics).map(key=>{
    const index=columns.findIndex((name,i)=>name===key&&stats[i]==="mean");
    if(index<1)throw Error("Missing mean for "+key);
    return [key,index];
  }));
  const rows=records.map(line=>{
    const fields=line.split(","),name=fields[0];
    if(!boroughs.includes(name))throw Error("Unexpected borough.");
    const row={name};
    for(const [key,idx] of Object.entries(positions)){
      const raw=fields[idx];
      if(!raw?.trim()||!Number.isFinite(Number(raw)))throw Error("Invalid mean.");
      row[key]=Number(raw);
    }
    return Object.freeze(row);
  });
  if(rows.length!==5 || new Set(rows.map(r=>r.name)).size!==5)throw Error("Expected all five boroughs.");
  return rows;
}
export function rankBoroughs(rows,metric){
  if(!Object.hasOwn(metrics,metric))throw Error("Unknown metric.");
  return [...rows].sort((a,b)=>b[metric]-a[metric]||a.name.localeCompare(b.name));
}
export function selection(rows,metric,name){
  const ranked=rankBoroughs(rows,metric),index=ranked.findIndex(row=>row.name===name);
  if(index<0)throw Error("Unknown borough.");
  return {ranked,row:ranked[index],rank:index+1,metric:metrics[metric]};
}
