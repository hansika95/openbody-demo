'use strict';
// Browser-only scenario demonstrator: no physiological classification or private engine.
function evidenceDecision({consent,purpose,context,quality,trend}){
 if(consent!==true||purpose!=='personal')return {status:'Denied',reason:'You need to allow personal analysis first. Your permission does not cover requests from employers or insurers.'};
 if(context!=='matched')return {status:'Inconclusive',reason:'We cannot tell whether the effort, body position or sensor contact stayed the same.'};
 if(quality!=='pass')return {status:'Withheld',reason:'This example signal is not reliable enough to support an assessment.'};
 if(trend==='mixed')return {status:'Inconclusive',reason:'The measurements do not agree, so there is not enough evidence for a clear answer.'};
 if(trend==='decline')return {status:'Consistent spectral decline',reason:'The electrical signal shifted towards lower frequencies. This may be consistent with fatigue, but does not prove what caused the change.'};
 return {status:'No clear spectral decline',reason:'The measurements do not show a clear drop. This does not mean the muscle is definitely free of fatigue.'};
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
 const reset=()=>{el('ev-result').textContent='Choose your options and check the request.';el('ev-detail').textContent='';};
 for(const id of ['ev-consent','ev-purpose','ev-context','ev-quality','ev-trend'])el(id).addEventListener('change',()=>{reset();plot();});
 el('ev-run').addEventListener('click',()=>{
  const r=evidenceDecision({consent:el('ev-consent').checked,purpose:el('ev-purpose').value,context:el('ev-context').value,quality:el('ev-quality').value,trend:el('ev-trend').value});
  el('ev-result').textContent=({'Denied':'Permission needed','Withheld':'Signal not reliable enough','Inconclusive':'Not enough evidence','Consistent spectral decline':'A clear shift towards lower frequencies','No clear spectral decline':'No clear drop in frequency'})[r.status]||r.status;el('ev-detail').textContent=r.reason;
  events.unshift(r.status);el('ev-audit').textContent=events.slice(0,8).join(' · ');
 });
 el('ev-revoke').addEventListener('click',()=>{el('ev-consent').checked=false;reset();events.unshift('Consent revoked');el('ev-audit').textContent=events.slice(0,8).join(' · ');});
 plot();
}
if(typeof module!=='undefined')module.exports={evidenceDecision};
