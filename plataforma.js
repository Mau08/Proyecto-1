/* Diferencias entre la versión dentro de Claude y la versión instalable. Lo demás de la app es igual en las dos.
window.MG_WEB = true solo en la versión instalable (lo pone construir.mjs). */
{
const WEB=!!window.MG_WEB, UA=navigator.userAgent, IOS=/iPhone|iPad|iPod/.test(UA)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const P=window.PLAT={web:WEB,ios:IOS,movil:IOS||/Android/.test(UA),instalada:matchMedia('(display-mode: standalone)').matches||navigator.standalone===true,mic:'teclado',ia:false,cambio(){}};
const use=async n=>{try{return window.claude?.use?await window.claude.use(n):null}catch{return null}};
/* ---------- VOZ ---------- */
const NOM={f:/samantha|ava|allison|susan|zoe|nicky|joelle|evelyn|kate|serena|stephanie|martha|karen|catherine|matilda|moira|tessa|fiona|aria|jenny|zira|hazel|sonia|libby|female|google us english|google uk english female/i,m:/aaron|alex\b|tom\b|evan|nathan|daniel|arthur|oliver|jamie|gordon|lee\b|rishi|guy|david|ryan|george|mark\b|uk english male|\bmale/i};
const RARAS=/albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|kathy|ralph|deranged|hysterical|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley/i;
const LOC={us:'en-US',gb:'en-GB',au:'en-AU'};let tts=null,voces=[];const ss=window.speechSynthesis;
const carga=()=>{voces=(ss?.getVoices()||[]).filter(v=>/^en/i.test(v.lang)&&!RARAS.test(v.name))};if(ss){carga();ss.addEventListener?.('voiceschanged',()=>{carga();P.cambio()})}
function voz(k){const[l,g]=k.split('-'),loc=LOC[l]||'en-US',L=v=>v.lang.replace('_','-').toLowerCase();const a=voces.filter(v=>L(v).startsWith(loc.toLowerCase())),b=a.length?a:voces;
  const q=v=>(/enhanced|premium|natural|neural/i.test(v.name)?4:0)+(NOM[g].test(v.name)?6:0)-(NOM[g==='f'?'m':'f'].test(v.name)&&!NOM[g].test(v.name)?5:0)+(v.localService?1:0);
  const v=[...b].sort((x,y)=>q(y)-q(x))[0];return{v,tono:v&&g==='m'&&!NOM.m.test(v.name)?.78:1}}
const CV={'us-f':'airy','gb-f':'glassy','au-f':'airy','us-m':'rounded','gb-m':'buttery'};
let turno=0,muda=0;
P.calla=()=>{turno++;try{tts?.stop()}catch{}try{ss?.cancel()}catch{}};
P.habla=async(t,k='us-f',vel=1)=>{const yo=++turno;t=t.replace(/["“”]/g,'').replace(/ -- /g,', ').replace(/\bcomPARE\b/,'compare').replace(/\bTO\b/,'to').replace(/\bSUM(mer)/,'sum$1');
  if(tts){try{await tts.speak(t,{voice:CV[k]||'airy',rate:Math.max(.7,Math.min(1.5,vel)),language:'en'});return true}catch(e){if(yo!==turno)return false;if(!/busy|rate/.test(e?.code||''))tts=null}}
  if(!ss||!window.SpeechSynthesisUtterance||(muda>1&&!voces.length)){await espera(Math.min(1800,300+t.length*18));return false}
  try{ss.cancel()}catch{}
  for(const fr of t.match(/[^.!?]+[.!?]*["')]*\s*/g)||[t]){if(yo!==turno)return false;if(!fr.trim())continue;
    await new Promise(ok=>{const u=new SpeechSynthesisUtterance(fr.trim()),{v,tono}=voz(k);if(v){u.voice=v;u.lang=v.lang.replace('_','-')}else u.lang='en-US';u.rate=vel*(IOS?.98:.95);u.pitch=tono;let z=setTimeout(ok,2500+fr.length*120/vel),y=setTimeout(()=>{muda++;clearTimeout(z);ok()},2600);u.onstart=()=>{muda=0;clearTimeout(y)};u.onend=u.onerror=()=>{clearTimeout(z);clearTimeout(y);ok()};P._u=u;ss.speak(u)});if(muda>1){try{ss.cancel()}catch{}break}}
  return yo===turno};
P.hayVoz=()=>!!tts||(voces.length>0&&muda<2);
const espera=ms=>new Promise(r=>setTimeout(r,ms));
/* ---------- OÍDO ---------- */
let w=null,pend=new Map(),sec=0;P.oido={estado:'no',p:0};
function worker(){if(w)return w;w=new Worker('./oido.js',{type:'module'});w.onmessage=({data:m})=>{if(m.t==='avance'){P.oido.p=m.p;P.cambio('avance')}else if(m.t==='listo'){P.oido.estado='listo';P.mic='local';P.cambio()}else{const q=pend.get(m.id);if(q){pend.delete(m.id);m.t==='texto'?q.ok(m):q.no(new Error(m.e))}else if(m.t==='error'){P.oido.estado='error';P.oido.e=m.e;P.cambio()}}};w.onerror=()=>{P.oido.estado='error';P.cambio()};return w}
P.preparaOido=()=>{if(!WEB||P.oido.estado==='listo'||P.oido.estado==='bajando')return;P.oido.estado='bajando';P.oido.p=0;P.cambio();try{navigator.storage?.persist?.()}catch{}try{worker().postMessage({t:'prepara'})}catch{P.oido.estado='error';P.cambio()}};
P.oidoGuardado=async()=>{try{const c=await caches.open('mg-oido-1');return(await c.keys()).length>=4}catch{return false}};
const transcribe=a=>new Promise((ok,no)=>{const id=++sec;pend.set(id,{ok,no});worker().postMessage({t:'oye',id,audio:a},[a.buffer]);setTimeout(()=>{if(pend.has(id)){pend.delete(id);no(new Error('tardó'))}},60000)});
let ctx=null,g=null;
function a16(ch,sr){let n=0;for(const c of ch)n+=c.length;const a=new Float32Array(n);let o=0;for(const c of ch){a.set(c,o);o+=c.length}if(sr===16000)return a;const k=sr/16000,m=Math.floor(n/k),b=new Float32Array(m);for(let i=0;i<m;i++){const s=i*k,e=Math.min(n,s+k);let v=0,q=0;for(let j=Math.floor(s);j<e;j++){v+=a[j];q++}b[i]=q?v/q:0}return b}
P.wav=a=>{const b=new DataView(new ArrayBuffer(44+a.length*2)),t=(o,s)=>[...s].forEach((c,i)=>b.setUint8(o+i,c.charCodeAt(0)));t(0,'RIFF');b.setUint32(4,36+a.length*2,true);t(8,'WAVEfmt ');b.setUint32(16,16,true);b.setUint16(20,1,true);b.setUint16(22,1,true);b.setUint32(24,16000,true);b.setUint32(28,32000,true);b.setUint16(32,2,true);b.setUint16(34,16,true);t(36,'data');b.setUint32(40,a.length*2,true);for(let i=0;i<a.length;i++)b.setInt16(44+i*2,Math.max(-1,Math.min(1,a[i]))*32767,true);return new Blob([b],{type:'audio/wav'})};
/* graba: nivel(rms, segundosHablados, segundosCallada) se llama seguido */
P.graba=async nivel=>{
  if(P.mic==='dictado'){let fin='',par='';const d=P._d;g={d,off:[d.onPartial(e=>{par=e.text;nivel?.(.05,1,0,(fin+' '+par).trim())}),d.onFinal(e=>{fin+=' '+e.text;par='';nivel?.(.05,1,0,fin.trim())})],txt:()=>(fin+' '+par).trim(),t0:Date.now()};try{await d.start()}catch(e){g=null;if(e?.code==='not_granted')P.mic='teclado';throw new Error('mic')}return}
  ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();const re=ctx.resume();
  let st;try{st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}})}catch(e){throw new Error(/NotAllowed|Security/.test(e.name)?'permiso':'mic')}
  await re;const src=ctx.createMediaStreamSource(st),ch=[];let piso=.008,hab=0,cal=0;const sr=ctx.sampleRate;
  const mete=c=>{if(!G.on)return;ch.push(c);let v=0;for(let i=0;i<c.length;i+=2)v+=c[i]*c[i];const r=Math.sqrt(v/(c.length/2)),d=c.length/sr;if(r<piso)piso=piso*.95+r*.05;else piso=Math.min(.02,piso*1.0005);if(r>Math.max(.012,piso*2.6)){hab+=d;cal=0}else cal+=d;G.hab=hab;if((G.k=(G.k||0)+1)%4===0||c.length>1000)nivel?.(r,hab,cal)};
  const G=g={on:true,st,src,ch,sr,hab:0};
  try{if(!ctx._mg){await ctx.audioWorklet.addModule('./mic-proceso.js');ctx._mg=1}const n=new AudioWorkletNode(ctx,'mg-mic');n.port.onmessage=e=>mete(e.data);src.connect(n);const z=ctx.createGain();z.gain.value=0;n.connect(z).connect(ctx.destination);G.n=n}
  catch{const n=ctx.createScriptProcessor(4096,1,1);n.onaudioprocess=e=>mete(e.inputBuffer.getChannelData(0).slice(0));src.connect(n);n.connect(ctx.destination);G.n=n}
  G.vig=setTimeout(()=>{if(G.on&&!ch.length)G.mudo=true},3000)};
P.termina=async tirar=>{const G=g;g=null;if(!G)return{txt:'',seg:0};
  if(G.d){try{await G.d.stop()}catch{}G.off.forEach(f=>typeof f==='function'&&f());return{txt:G.txt(),seg:(Date.now()-G.t0)/1000}}
  G.on=false;clearTimeout(G.vig);try{G.src.disconnect();G.n.disconnect()}catch{}G.st.getTracks().forEach(t=>t.stop());if(tirar)return{txt:'',seg:0};
  if(G.mudo||!G.ch.length)throw new Error('mudo');const a=a16(G.ch,G.sr),blob=P.wav(a);let pico=0;for(let i=0;i+800<a.length;i+=800){let v=0;for(let j=i;j<i+800;j+=2)v+=a[j]*a[j];pico=Math.max(pico,Math.sqrt(v/400))}P._mic={pico,hab:G.hab,dur:a.length/16000,sr:G.sr};if(pico<.006)return{txt:'',seg:0,blob};
  const r=await transcribe(a);return{txt:r.s,seg:Math.max(G.hab,Math.min(a.length/16000,r.s.split(' ').length/3)),blob,ms:r.ms}};
P.grabando=()=>!!g;
/* ---------- INTELIGENCIA ARTIFICIAL (opcional, con internet) ---------- */
let sam=null;
P.pregunta=async msgs=>{
  if(sam){const r=await sam(msgs,{cache:false,modelTier:'default'});return r.text}
  const r=await fetch('/api/platica',{method:'POST',headers:{'content-type':'application/json','x-clave':P.clave||''},body:JSON.stringify({msgs})});
  if(!r.ok){const e=new Error(r.status===401?'clave':r.status===429?'limite':'red');throw e}return(await r.json()).texto};
/* ---------- INSTALAR Y ACTUALIZAR (solo versión instalable) ----------
Cada vez que se abre o regresa la app, pregunta si hay versión nueva. Si la hay, se descarga sola y app.js la aplica cuando no hay una plática en curso.
El avance (localStorage) y el modelo de voz (caché mg-oido-1) no se tocan. */
P.version=window.MG_V||'';P.nueva=false;P.incrustado=IOS&&(!/Safari\//.test(UA)||/Instagram|FBAN|FBAV|Line\//.test(UA));
let reg=null,inst=null,ult=0;
if(WEB){addEventListener('beforeinstallprompt',e=>{e.preventDefault();inst=e;P.puedeInstalar=true;P.cambio('instalar')});addEventListener('appinstalled',()=>{inst=null;P.puedeInstalar=false;P.recien=true;P.cambio('instalar')})}
P.instala=async()=>{if(!inst)return false;const e=inst;inst=null;P.puedeInstalar=false;e.prompt();const r=await e.userChoice.catch(()=>null);return r?.outcome==='accepted'};
P.buscaVersion=async()=>{if(P.nueva)return'nueva';if(!reg)return'sin';try{await reg.update();return reg.installing||reg.waiting||P.nueva?'nueva':'igual'}catch{return'sin'}};
function versiones(){if(!('serviceWorker'in navigator))return;const sw=navigator.serviceWorker;let habia=!!sw.controller;
  sw.addEventListener('controllerchange',()=>{if(!habia){habia=true;return}P.nueva=true;P.cambio('version')});
  sw.register('./sw.js',{updateViaCache:'none'}).then(r=>{reg=r}).catch(()=>{});
  const mira=()=>{if(document.hidden)return;if(P.nueva)return P.cambio('version');if(reg&&Date.now()-ult>10000){ult=Date.now();reg.update().catch(()=>{})}};
  document.addEventListener('visibilitychange',mira);addEventListener('pageshow',mira);addEventListener('online',mira);setInterval(mira,18e5)}
/* ---------- GUARDAR ---------- */
let doc=null,sv=0;P.guardaNube=s=>{if(!doc)return;clearTimeout(sv);sv=setTimeout(()=>doc.set({s:JSON.stringify(s),upd:s.upd}).catch(()=>{}),2500)};
P.inicia=async()=>{
  if(WEB){versiones();
    if(await P.oidoGuardado())P.preparaOido();
    fetch('/api/estado').then(r=>r.ok?r.json():null).then(j=>{if(j&&j.ia){P.iaWeb=true;P.ia=!!P.clave;P.cambio()}}).catch(()=>{});return}
  use('tts').then(t=>{tts=t;P.cambio()});
  use('sample').then(s=>{sam=s;P.ia=!!s;P.cambio()});
  use('dictation').then(d=>{if(d){P._d=d;P.mic='dictado';P.cambio()}});
  Promise.all([use('db'),use('user')]).then(async([db,u])=>{if(!db||!u)return;const id=await u.id();if(!id)return;const d=db.doc('data/users/'+id+'/estado/mg');const s=await d.get();if(s.exists&&!s.metadata?.fromCache){const x=s.data();try{P.nube?.(JSON.parse(x.s))}catch{}}doc=d;P.nubeLista?.()}).catch(()=>{});
};
}
