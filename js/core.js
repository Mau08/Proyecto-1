// ===== Núcleo: utilidades, ruido, forma del mundo, colisiones =====
const V3=THREE.Vector3;
const HM=new Float32Array(HN*HN), BIO=new Uint8Array(BN*BN*4);
// caché local para que las siguientes cargas sean rápidas
const Disk={db:null,open(){return new Promise(r=>{try{const q=indexedDB.open('zelxica',1);q.onupgradeneeded=()=>q.result.createObjectStore('k');q.onsuccess=()=>{Disk.db=q.result;r()};q.onerror=()=>r();setTimeout(r,1500)}catch(e){r()}})},get(k){return new Promise(r=>{if(!Disk.db)return r(null);try{const q=Disk.db.transaction('k').objectStore('k').get(k);q.onsuccess=()=>r(q.result||null);q.onerror=()=>r(null)}catch(e){r(null)}})},put(k,v){try{Disk.db&&Disk.db.transaction('k','readwrite').objectStore('k').put(v,k)}catch(e){}}};
const WVER='w4';
async function buildWorld(tick){const c=await Disk.get('mundo');if(c&&c.v==WVER&&c.h.length==HM.length&&c.b.length==BIO.length){HM.set(c.h);BIO.set(c.b);return}
 const jobs=[];for(let a=0;a<HN;a+=48)jobs.push(['h',a,Math.min(HN,a+48)]);for(let a=0;a<BN;a+=64)jobs.push(['b',a,Math.min(BN,a+64)]);const tot=jobs.length;let done=0;const put=(k,a,r)=>{k=='h'?HM.set(r,a*HN):BIO.set(r,a*BN*4);done++;tick(done/tot)};
 const nw=Math.max(1,Math.min(8,(navigator.hardwareConcurrency||4)-1));let ok=false;try{ok=await new Promise(res=>{let live=0,bad=false;const fail=()=>{bad=true;res(false)};for(let i=0;i<nw;i++){const w=new Worker('js/altura.js');live++;const nx=()=>{if(bad)return w.terminate();const j=jobs.shift();if(!j){w.terminate();if(--live==0)res(true);return}w._j=j;w.postMessage(j)};w.onmessage=e=>{put(...e.data);nx()};w.onerror=()=>{if(w._j)jobs.push(w._j);fail()};nx()}})}catch(e){}
 if(!ok)while(jobs.length){const[k,a,b]=jobs.shift();put(k,a,k=='h'?worldRows(a,b):bioRows(a,b));await new Promise(r=>setTimeout(r,0))}
 for(let j=0;j<BN;j++)for(let i=0;i<BN;i++){const x=(i+.5)*W/BN-W/2,z=(j+.5)*W/BN-W/2,h=hAt(x,z),q=(j*BN+i)*4,D=BIO[q+1]/255;if(h<=1.5)BIO[q+2]=0;const path=BIO[q+2]/255;BIO[q+3]*=h<1.6||h>165?0:smooth(1.6,3.2,h)*smooth(.72,.86,nAt(x,z).y)*(1-D*.94)*smooth(165,110,h)*(1-path)}
 Disk.put('mundo',{v:WVER,h:HM.slice(),b:BIO.slice()})}
let CUEVA=null;
function hAt(x,z){if(CUEVA&&x<-1390&&z>1390)return CUEVA(x,z);let u=(x+W/2)/CELL-.5,v=(z+W/2)/CELL-.5;u=clamp(u,0,HN-1.001);v=clamp(v,0,HN-1.001);const i=u|0,j=v|0,a=u-i,b=v-j,k=j*HN+i;
 return (HM[k]*(1-a)+HM[k+1]*a)*(1-b)+(HM[k+HN]*(1-a)+HM[k+HN+1]*a)*b}
const _n=new V3();
function nAt(x,z,o=_n){const e=CELL;return o.set(hAt(x-e,z)-hAt(x+e,z),2*e,hAt(x,z-e)-hAt(x,z+e)).normalize()}
function bioAt(x,z){const i=clamp((x+W/2)/W*BN|0,0,BN-1),j=clamp((z+W/2)/W*BN|0,0,BN-1),q=(j*BN+i)*4;return{J:BIO[q]/255,D:BIO[q+1]/255,path:BIO[q+2]/255,g:BIO[q+3]/255}}

// --- colisionadores sólidos ---
const SOL=new Map(), SC=12;
function addSolid(s){const ex=s.r||s.hx,ez=s.r||s.hz;for(let i=Math.floor((s.x-ex-1)/SC);i<=Math.floor((s.x+ex+1)/SC);i++)for(let j=Math.floor((s.z-ez-1)/SC);j<=Math.floor((s.z+ez+1)/SC);j++){const k=i*4096+j;let a=SOL.get(k);if(!a)SOL.set(k,a=[]);a.push(s)}return s}
const near=(x,z)=>SOL.get(Math.floor(x/SC)*4096+Math.floor(z/SC))||[];
const STEP=.62;
function groundAt(x,z,y){let g=hAt(x,z);for(const s of near(x,z)){if(s.off||s.top>y+STEP||s.top<g)continue;if(s.r?Math.hypot(x-s.x,z-s.z)<s.r:Math.abs(x-s.x)<s.hx&&Math.abs(z-s.z)<s.hz)g=s.top}return g}
function pushOut(p,rad){for(const s of near(p.x,p.z)){if(s.off||s.top<=p.y+STEP||(s.bot!==undefined&&s.bot>p.y+1.7))continue;
 if(s.r){const dx=p.x-s.x,dz=p.z-s.z,d=Math.hypot(dx,dz),m=s.r+rad;if(d<m){const k=m/(d||.01);p.x=s.x+dx*k;p.z=s.z+dz*k}}
 else{const dx=p.x-s.x,dz=p.z-s.z,ox=s.hx+rad-Math.abs(dx),oz=s.hz+rad-Math.abs(dz);if(ox>0&&oz>0){if(ox<oz)p.x+=Math.sign(dx)*ox;else p.z+=Math.sign(dz)*oz}}}}

// --- uniformes globales y niebla atmosférica común a todos los materiales ---
const U={uTime:{value:0},uSunDir:{value:new V3(0,1,0)},uLightDir:{value:new V3(0,1,0)},uSunCol:{value:new THREE.Color()},uFogSun:{value:new THREE.Color()},uZen:{value:new THREE.Color()},uHor:{value:new THREE.Color()},uNight:{value:0},
 uH:{value:null},uN:{value:null},uBio:{value:null},uNoise:{value:null},uCam:{value:new V3()},uPl:{value:new V3()},uCloud:{value:.45},uWind:{value:1},uFlash:{value:0},uRain:{value:0},uBow:{value:0}};
const C=THREE.ShaderChunk;
C.fog_pars_vertex='#ifdef USE_FOG\nvarying vec3 vFogV;\n#endif';
C.fog_vertex='#ifdef USE_FOG\nvFogV=(vec4(mvPosition.xyz,0.)*viewMatrix).xyz;\n#endif';
C.fog_pars_fragment=`#ifdef USE_FOG
uniform vec3 fogColor;uniform float fogDensity;varying vec3 vFogV;uniform vec3 uSunDir,uFogSun;
vec3 applyFog(vec3 c){float d=length(vFogV);vec3 r=vFogV/d;float y0=cameraPosition.y,dy=r.y*.012;
 float a=exp(-max(y0,0.)*.012)*(abs(dy)<1e-5?d:(1.-exp(-clamp(d*dy,-6.,60.)))/dy);
 float f=1.-exp(-(a*fogDensity+d*fogDensity*.35));float s=pow(max(dot(r,uSunDir),0.),6.);
 return mix(c,fogColor+uFogSun*s,clamp(f,0.,1.));}
#endif`;
C.fog_fragment='';
C.opaque_fragment+='\n#ifdef USE_FOG\ngl_FragColor.rgb=applyFog(gl_FragColor.rgb);\n#endif\n';
// en teléfonos el color se afina aquí, sin pasos extra: más contraste y saturación
C.tonemapping_fragment=`#if defined( TONE_MAPPING )
 gl_FragColor.rgb=toneMapping(gl_FragColor.rgb);{vec3 c=gl_FragColor.rgb;c=mix(vec3(dot(c,vec3(.25,.65,.1))),c,1.2);c=clamp(c,0.,1.);gl_FragColor.rgb=mix(c,c*c*(3.-2.*c),.34);}
#endif`;
// aplica los uniformes globales a un material y permite parches de código
function patch(m,fn,key){m.onBeforeCompile=s=>{for(const k in U)s.uniforms[k]=U[k];fn&&fn(s);for(const k of['vertexShader','fragmentShader'])s[k]=s[k].replace(/#define (STANDARD|LAMBERT)/,'\n$&')};m.customProgramCacheKey=()=>key||'base';return m}
const rep=(s,w,a,b)=>{s[w]=s[w].replace(a,b)};
const GLSL_NOISE=`float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}
float h31(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float vn3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+1.),f.x),f.y),f.z);}`;
const GLSL_HT=`uniform highp sampler2D uH;uniform sampler2D uBio;
float hTex(vec2 p){vec2 u=clamp((p+${W/2}.)/${CELL}-.5,0.,${HN}.-1.01);ivec2 i=ivec2(u);vec2 f=u-vec2(i);
 return mix(mix(texelFetch(uH,i,0).r,texelFetch(uH,i+ivec2(1,0),0).r,f.x),mix(texelFetch(uH,i+ivec2(0,1),0).r,texelFetch(uH,i+ivec2(1,1),0).r,f.x),f.y);}`;
// sombra de las montañas a gran distancia: se marcha el mapa de alturas hacia el Sol
const GLSL_MTN=`float mtnSh(vec3 p){float s=1.,t=16.;for(int i=0;i<9;i++){vec3 q=p+uLightDir*t;float h=texture2D(uN,(q.xz+${W/2}.)/${W}.).a;s=min(s,.5+(q.y-h+1.5)*7./t);t*=1.58;}return clamp(s,0.,1.);}`;
// --- calidad ---
const TOUCH=matchMedia('(pointer:coarse)').matches;
const TIERS=[ // baja, media, alta, ultra
 {n:'Baja',px:.7,shadow:1024,sr:34,grass:9500,gs:36,trees:42,post:0,refl:0,far:900,cell:1.35,flow:900},
 {n:'Media',px:.85,shadow:1536,sr:48,grass:22000,gs:64,trees:62,post:1,refl:0,far:1400,cell:1.1,flow:2200},
 {n:'Alta',px:1,shadow:2048,sr:62,grass:46000,gs:84,trees:95,post:1,refl:1,far:2200,cell:1,flow:4500},
 {n:'Ultra',px:1.5,shadow:4096,sr:80,grass:95000,gs:110,trees:130,post:1,refl:1,far:2600,cell:1,flow:8000}];
