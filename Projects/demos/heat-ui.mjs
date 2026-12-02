import {metrics,parseSummary,selection} from "./heat-data.mjs";
const byId=id=>document.getElementById(id);
const metricSelect=byId("heat-metric"),boroughSelect=byId("heat-borough"),status=byId("heat-status");
function option(value,text){const node=document.createElement("option");node.value=value;node.textContent=text;return node;}
async function start(){
  const response=await fetch(new URL("./borough-summary.csv",import.meta.url));
  if(!response.ok)throw Error("Data unavailable.");
  const rows=parseSummary(await response.text());
  for(const [value,meta] of Object.entries(metrics))metricSelect.append(option(value,meta.name));
  for(const {name} of rows)boroughSelect.append(option(name,name));
  function render(){
    const key=metricSelect.value,{ranked,row,rank,metric}=selection(rows,key,boroughSelect.value);
    const formatted=row[key].toFixed(4);
    status.textContent=row.name+" averages "+formatted+" ("+metric.unit+"), ranking "+rank+" of 5 from highest to lowest.";
    byId("heat-note").textContent=metric.note;
    byId("heat-map").src="assets/"+metric.figure+".webp";
    byId("heat-map").alt="Neighborhood map of "+metric.name.toLowerCase()+" across New York City";
    byId("heat-caption").textContent="Neighborhood map · "+metric.name+". The table gives borough averages.";
    byId("heat-label").textContent=metric.name+" ("+metric.unit+")";
    const body=byId("heat-table");body.replaceChildren();
    for(const item of ranked){
      const tr=document.createElement("tr"),th=document.createElement("th"),td=document.createElement("td");
      th.scope="row";th.textContent=item.name+(item.name===row.name?" (selected)":"");td.textContent=item[key].toFixed(4);
      tr.append(th,td);body.append(tr);
    }
  }
  metricSelect.disabled=false;boroughSelect.disabled=false;
  metricSelect.addEventListener("change",render);boroughSelect.addEventListener("change",render);render();
}
start().catch(()=>{status.textContent="The data could not be loaded. Open the linked source table to inspect the values.";});
