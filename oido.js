/* Oído de la app (solo versión instalable): reconoce inglés DENTRO del teléfono, sin internet.
Modelo Moonshine tiny (MIT, Moonshine AI) sobre ONNX Runtime Web (MIT). Corre en un Worker para no trabar la pantalla. */
import * as ort from './oido/ort.wasm.bundle.min.mjs';
const CACHE='mg-oido-1', BASE='./oido/';
const F=[['ort-wasm-simd-threaded.wasm',14848852],['encoder_model.onnx',7937661],['decoder_model_merged.onnx',20243286],['vocab.json',0]];
let enc,dec,voc,listo=null;
async function trae(n,avisa){const u=new URL(BASE+n,self.location).href;let c=null,r=null;try{c=await caches.open(CACHE);r=await c.match(u)}catch{}
  if(r){const b=await r.arrayBuffer();avisa(b.byteLength);return b}
  r=await fetch(u);if(!r.ok)throw new Error('http '+r.status);const rd=r.body.getReader(),ps=[];let n2=0;for(;;){const{done,value}=await rd.read();if(done)break;ps.push(value);n2+=value.length;avisa(value.length)}
  const b=new Uint8Array(n2);let o=0;for(const p of ps){b.set(p,o);o+=p.length}
  if(c)try{await c.put(u,new Response(b,{headers:{'content-type':r.headers.get('content-type')||'application/octet-stream'}}))}catch{}
  return b.buffer}
function prepara(){return listo||(listo=(async()=>{const tot=F.reduce((a,f)=>a+f[1],0);let v=0;const av=n=>{v+=n;postMessage({t:'avance',p:Math.min(.99,v/tot)})};
  const b=[];for(const f of F)b.push(await trae(f[0],av));
  ort.env.wasm.numThreads=1;ort.env.wasm.wasmBinary=b[0];const o={executionProviders:['wasm']};
  enc=await ort.InferenceSession.create(new Uint8Array(b[1]),o);dec=await ort.InferenceSession.create(new Uint8Array(b[2]),o);voc=JSON.parse(new TextDecoder().decode(b[3]));
})().catch(e=>{listo=null;throw e}))}
const texto=ids=>{let s='',by=[];const fl=()=>{if(by.length){s+=new TextDecoder().decode(new Uint8Array(by));by=[]}};for(const i of ids){const w=voc[i]||'';const m=/^<0x([0-9A-F]{2})>$/.exec(w);if(m)by.push(parseInt(m[1],16));else{fl();s+=w}}fl();return s.replace(/\u2581/g,' ').trim()};
async function trozo(a){const e=await enc.run({input_values:new ort.Tensor('float32',a,[1,a.length])});let pk={};for(let i=0;i<6;i++)for(const x of['decoder','encoder'])for(const k of['key','value'])pk[`past_key_values.${i}.${x}.${k}`]=new ort.Tensor('float32',new Float32Array(0),[0,8,1,36]);
  const ids=[];let last=1;const max=Math.ceil(a.length/16000*6.5)+2;
  for(let i=0;i<max;i++){const o=await dec.run({input_ids:new ort.Tensor('int64',BigInt64Array.from([BigInt(last)]),[1,1]),encoder_hidden_states:e.last_hidden_state,use_cache_branch:new ort.Tensor('bool',[i>0]),...pk});
    const l=o.logits.data;let b=0;for(let j=1;j<l.length;j++)if(l[j]>l[b])b=j;if(b===2)break;ids.push(b);last=b;
    const n=ids.length;if(n>12&&ids.slice(-4).join()===ids.slice(-8,-4).join()&&ids.slice(-4).join()===ids.slice(-12,-8).join()){ids.length-=8;break}
    for(const k in pk)if(i===0||k.includes('decoder'))pk[k]=o[k.replace('past_key_values','present')]}
  return texto(ids)}
/* quita silencios del principio, del final y pausas largas (pensar una palabra no debe romper el reconocimiento) y empareja el volumen */
function limpia(a){const W=320,n=Math.floor(a.length/W),r=new Float32Array(n);let pico=0;for(let i=0;i<n;i++){let v=0;for(let j=0;j<W;j++)v+=a[i*W+j]**2;r[i]=Math.sqrt(v/W);if(r[i]>pico)pico=r[i]}
  const t=Math.max(.004,pico*.05),ok=new Uint8Array(n),B=12;for(let i=0;i<n;i++)if(r[i]>=t)for(let j=Math.max(0,i-B);j<=Math.min(n-1,i+B);j++)ok[j]=1;
  let m=0;for(const x of ok)m+=x;const b=new Float32Array(m*W);let o=0;for(let i=0;i<n;i++)if(ok[i]){b.set(a.subarray(i*W,(i+1)*W),o);o+=W}
  const g=Math.min(6,.16/Math.max(.01,pico));for(let k=0;k<b.length;k++)b[k]=Math.max(-1,Math.min(1,b[k]*g));return b}
/* corta los audios largos en la pausa más callada entre 10 y 18 segundos */
function partes(a){const out=[];let p=0;const S=16000;while(a.length-p>20*S){let best=p+18*S,bv=1e9;for(let q=p+10*S;q<p+18*S;q+=800){let v=0;for(let i=q;i<q+4800;i+=4)v+=a[i]*a[i];if(v<bv){bv=v;best=q+2400}}out.push(a.slice(p,best));p=best}out.push(a.slice(p));return out.filter(x=>x.length>4000)}
onmessage=async({data:m})=>{try{await prepara();if(m.t==='prepara')return postMessage({t:'listo'});
  const t0=performance.now();let s='';for(const q of partes(limpia(m.audio))){let x=await trozo(q);if(!x&&q.length>12000){const z=new Float32Array(q.length+4800);z.set(q,4800);x=await trozo(z)}s+=' '+x}
  postMessage({t:'texto',id:m.id,s:s.trim(),ms:Math.round(performance.now()-t0)})}catch(e){postMessage({t:'error',id:m.id,e:String(e&&e.message||e)})}};
