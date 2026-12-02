import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {parseSummary,rankBoroughs,selection,metrics} from "../Projects/demos/heat-data.mjs";
const csv=fs.readFileSync(new URL("../Projects/demos/borough-summary.csv",import.meta.url),"utf8");
test("preserve the four published means for all five boroughs",()=>{
 const rows=parseSummary(csv);assert.equal(rows.length,5);
 assert.deepEqual(rows.map(r=>[r.wbgt,r.svi,r.adaptive_score,r.chvi]),[
 [17.3991,.8507,.0451,.8610],[17.2542,.6431,.0756,.6225],
 [17.5267,.5665,.1003,.6249],[17.2423,.6224,.0482,.6196],[17.5016,.4535,.0102,.5819]]);
 assert.equal(rows[0].chvi.toFixed(4),"0.8610");
});
test("all rankings preserve source order and selection",()=>{
 const rows=parseSummary(csv),original=rows.slice();
 for(const metric of Object.keys(metrics)){
   const ranked=rankBoroughs(rows,metric);assert.deepEqual(rows,original);
   for(const [i,row] of ranked.entries()){
     assert.equal(selection(rows,metric,row.name).rank,i+1);
     if(i)assert.ok(ranked[i-1][metric]>=row[metric]);
   }
 }
 assert.equal(rankBoroughs(rows,"wbgt")[0].name,"Manhattan");
 assert.throws(()=>selection(rows,"chvi","Unknown"));assert.throws(()=>rankBoroughs(rows,"oops"));
});
test("malformed or incomplete data fails before displaying rankings",()=>{
 for(const corrupt of [csv.replace("17.3991",""),csv.replace("Bronx,","Queens,"),csv.replaceAll("chvi","oops")]) assert.throws(()=>parseSummary(corrupt));
});
