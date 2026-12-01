'use strict';
// Browser-only scenario demonstrator: no physiological classification or private engine.
function evidenceDecision({consent,purpose,context,quality,trend}){
 if(consent!==true||purpose!=='personal')return {status:'Denied',reason:'This example authorizes personal assessment only.'};
 if(context!=='matched')return {status:'Inconclusive',reason:'Comparable loading, posture and electrode response have not been established.'};
 if(quality!=='pass')return {status:'Withheld',reason:'The selected recording fails the illustrative quality screen.'};
 if(trend==='mixed')return {status:'Inconclusive',reason:'Frequency descriptors or analysis windows disagree.'};
 if(trend==='decline')return {status:'Consistent spectral decline',reason:'Descriptive electrical evidence only; the cause is not established.'};
 return {status:'No clear spectral decline',reason:'This does not establish absence of fatigue.'};
}
if(typeof document!=='undefined'){
 const el=id=>document.getElementById(id);
 const events=[];
 const plot=()=>{
  const c=el('evidence-wave'),ctx=c.getContext('2d'),mode=el('ev-quality').value;
  ctx.clearRect(0,0,c.width,c.height);ctx.strokeStyle='#67dec1';ctx.lineWidth=1.5;ctx.beginPath();
  for(let i=0;i<c.width;i++){
   const v=(Math.sin(i*.67)+.55*Math.sin(i*1.27)+.35*Math.sin(i*2.1))*(.45+.55*Math.sin(i*.013)**2);
   const y=c.height/2+v*(mode==='fail'?3:22)+(mode==='fail'?40*Math.sin(i*.08):0);
   if(i===0)ctx.moveTo(i,y);else ctx.lineTo(i,y);
  }ctx.stroke();
 };
 const reset=()=>{el('ev-result').textContent='Request not evaluated. Select conditions and run assessment.';el('ev-detail').textContent='';};
 for(const id of ['ev-consent','ev-purpose','ev-context','ev-quality','ev-trend'])el(id).addEventListener('change',()=>{reset();plot();});
 el('ev-run').addEventListener('click',()=>{
  const r=evidenceDecision({consent:el('ev-consent').checked,purpose:el('ev-purpose').value,context:el('ev-context').value,quality:el('ev-quality').value,trend:el('ev-trend').value});
  el('ev-result').textContent=r.status;el('ev-detail').textContent=r.reason;
  events.unshift(r.status);el('ev-audit').textContent=events.slice(0,8).join(' · ');
 });
 el('ev-revoke').addEventListener('click',()=>{el('ev-consent').checked=false;reset();events.unshift('Consent revoked');el('ev-audit').textContent=events.slice(0,8).join(' · ');});
 plot();
}
if(typeof module!=='undefined')module.exports={evidenceDecision};
