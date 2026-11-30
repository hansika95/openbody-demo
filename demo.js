'use strict';
const $=id=>document.getElementById(id);let samples=[],events=[];
function policy(consent,disclosure,operation){return consent===true&&(operation==='analyse'||(operation==='export'&&disclosure===true));}
function rms(x){return Math.sqrt(x.reduce((a,b)=>a+b*b,0)/x.length);}
function draw(){const f=Number($('freq').value);$('hz').textContent=f;samples=Array.from({length:2500},(_,i)=>Math.sin(2*Math.PI*f*i/250));const c=$('wave'),ctx=c.getContext('2d');ctx.clearRect(0,0,c.width,c.height);ctx.strokeStyle='#67dec1';ctx.beginPath();samples.slice(0,250).forEach((v,i)=>{const x=i*c.width/249,y=75-v*50;i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.stroke();}
function log(message){events.unshift(message);$('audit').textContent=events.slice(0,12).join('\n');$('result').textContent=message;}
function request(op){if(!policy($('consent').checked,$('export').checked,op)){log('Denied: '+op);return;}const record={source:'synthetic',purpose:'research',RMS:rms(samples),units:'arbitrary'};log('Allowed: '+op+'\n'+JSON.stringify(record,null,2));if(op==='export'){const url=URL.createObjectURL(new Blob([JSON.stringify(record,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='openbody-synthetic.json';a.click();URL.revokeObjectURL(url);}}
if(typeof document!=='undefined'){$('freq').oninput=draw;$('analyse').onclick=()=>request('analyse');$('share').onclick=()=>request('export');$('revoke').onclick=()=>{$('consent').checked=false;$('export').checked=false;log('Consent revoked; future requests denied.');};$('consent').onchange=()=>log('Analysis consent changed');$('export').onchange=()=>log('Disclosure consent changed');draw();}
if(typeof module!=='undefined')module.exports={policy,rms};
