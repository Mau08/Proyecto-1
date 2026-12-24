// ===== Forma del mundo: funciones puras, compartidas con los trabajadores en segundo plano =====
const clamp=(x,a,b)=>x<a?a:x>b?b:x, lerp=(a,b,t)=>a+(b-a)*t, TAU=Math.PI*2;
const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
const damp=(a,b,k,dt)=>lerp(a,b,1-Math.exp(-k*dt));
const angDiff=(a,b)=>{let d=(b-a)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return d};
function rng(seed){let s=seed>>>0;return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const R=rng(7);
// --- ruido Perlin 2D ---
const P=new Uint8Array(512);{const r=rng(1521),a=[...Array(256).keys()];for(let i=255;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}for(let i=0;i<512;i++)P[i]=a[i&255]}
const GX=[1,-1,1,-1,1.4,-1.4,0,0],GY=[1,1,-1,-1,0,0,1.4,-1.4];
function noise(x,y){const X=Math.floor(x),Y=Math.floor(y),fx=x-X,fy=y-Y,u=fx*fx*fx*(fx*(fx*6-15)+10),v=fy*fy*fy*(fy*(fy*6-15)+10),
 a=P[X&255]+(Y&255),b=P[X+1&255]+(Y&255),g=(h,p,q)=>GX[h&7]*p+GY[h&7]*q;
 const n0=g(P[a&511],fx,fy),n1=g(P[b&511],fx-1,fy),n2=g(P[a+1&511],fx,fy-1),n3=g(P[b+1&511],fx-1,fy-1);
 const p=n0+(n1-n0)*u,q=n2+(n3-n2)*u;return p+(q-p)*v}
function fbm(x,y,o=4){let s=0,a=.5;for(let i=0;i<o;i++){s+=a*noise(x,y);x=x*2.03+17.1;y=y*2.03+9.7;a*=.5}return s}
function ridged(x,y,o=5){let s=0,a=.5,w=1;for(let i=0;i<o;i++){let n=1-Math.abs(noise(x,y));n*=n*w;w=clamp(n*1.6,0,1);s+=n*a;x=x*2.07+3.3;y=y*2.07+7.1;a*=.5}return s}

// --- lugares ---
const W=3200, HN=1536, CELL=W/HN;
const VOLC={x:60,z:-600}, LAKE={x:260,z:120}, PRISM={x:490,z:-240};
const SHRINES=[
 {id:0,name:'Pradera de Citlali',x:-150,z:-50,r:30,h:15,boss:'Chaneque Mayor'},
 {id:1,name:'Prismas Basálticos',x:478,z:-228,r:24,h:1.2,boss:'Gólem de Basalto'},
 {id:2,name:'Pirámide de la Huasteca',x:430,z:520,r:52,h:16,boss:'Camazotz, señor murciélago'},
 {id:3,name:'Atlantes de Tula',x:-560,z:230,r:52,h:24,boss:'Rey Calavera'},
 {id:4,name:'Cráter del Volcán',x:VOLC.x,z:VOLC.z,r:46,h:262,boss:'Xiuhcóatl, serpiente de fuego'},
 {id:5,name:'Nevado de las Lagunas',x:-820,z:-760,r:30,h:232,boss:'Iztac, el gólem de hielo'},
 {id:6,name:'Cenote Sagrado',x:960,z:570,r:30,h:9,boss:'Kukul, guardián del cenote'},
 {id:7,name:'Barranca del Nahual',x:-1090,z:330,r:34,h:78,boss:'Gran Nahual'}];
const NEV={x:-820,z:-760},CENS=[[890,500,23],[1035,610,21],[950,700,17],[1080,470,18],[840,620,15]],FLOR={x:-330,z:860,r:330},BOSM={x:820,z:-640,r:300};
// pozas termales en terrazas
const POZAS=[...Array(9)].map((_,i)=>({x:-560+Math.sin(i*1.9)*20+i*3,z:-372+i*21,r:9+(i*5)%5,h:74-i*7}));
const REG=[['Pozas termales',-545,-285],['Campos de cempasúchil',-330,860],['Bosque de las monarcas',820,-640],['Tierra de cenotes',960,520],['Barrancas',-1060,520],['Costa del jade',1330,60]];
const VILLAGE={x:10,z:205,r:36,h:12.5},GATE={x:-215,z:165,r:13},MIC={x:1480,z:1480,h:8},MIN_={x:-1480,z:1480},CANCHA={x:-180,z:112,y:11.7};
const BOCAS=[[-105,10,'Mina de la pradera',9.4],[430,440,'Gruta de la selva',18],[-430,180,'Tiro del desierto',22]];
const RIVERS=[[[464,-203],[430,-155],[385,-100],[330,10]],[[290,215],[345,330],[310,470],[330,640],[430,780],[440,1000],[520,1200],[500,1500]]];
function segDist(px,pz,a,b){const dx=b[0]-a[0],dz=b[1]-a[1],t=clamp(((px-a[0])*dx+(pz-a[1])*dz)/(dx*dx+dz*dz),0,1);return Math.hypot(px-a[0]-dx*t,pz-a[1]-dz*t)}
function riverDist(x,z){let d=1e9;for(const r of RIVERS)for(let i=0;i<r.length-1;i++)d=Math.min(d,segDist(x,z,r[i],r[i+1]));return d}
function biomeW(x,z){const n=fbm(x*.004+50,z*.004,3)*140;
 const D=smooth(-300,-400,x+n)*smooth(-330,-230,z+n);
 const J=smooth(120,230,x+n)*smooth(290,380,z-n)+0;
 const M=smooth(-170,-300,z+n);
 const fl=smooth(FLOR.r*1.25,FLOR.r*.8,Math.hypot(x-FLOR.x,z-FLOR.z)+n*.3),ce=smooth(330,230,Math.hypot(x-960,z-580)+n*.3),D2=D*(1-fl);
 return{D:D2,J:J*(1-D2)*(1-fl)*(1-.55*ce),M:M,F:fl,C:ce,B:smooth(-770,-880,x+n)*smooth(-260,-160,z)}}
function rawH(x,z){
 const r=Math.hypot(x,z),e=1430+190*fbm(x*.0021+9,z*.0021,3),land=smooth(e,e-250,r),b=biomeW(x,z);
 let h=11+13*fbm(x*.0045,z*.0045,4)+3.2*fbm(x*.018,z*.018,3);
 if(b.J>0)h=lerp(h,14+44*Math.max(0,fbm(x*.0065+4,z*.0065,4)+.12)+3*fbm(x*.03,z*.03,2),b.J);
 if(b.D>0){const m=fbm(x*.0052+80,z*.0052,4),mes=smooth(.06,.13,m)*30+smooth(.2,.26,m)*26,du=5*Math.abs(noise(x*.014+z*.006,z*.02));h=lerp(h,20+mes+du+4*fbm(x*.02,z*.02,3),b.D)}
 if(b.M>0){const wx=x+40*noise(x*.006,z*.006),wz=z+40*noise(x*.006+30,z*.006);const rg=ridged(wx*.0034+2,wz*.0034+5,6);h+=b.M*(Math.pow(rg,1.7)*245-14)}
 if(b.F>0)h=lerp(h,16+15*fbm(x*.0055+3,z*.0055,3)+1.5*fbm(x*.02,z*.02,2),b.F);
 if(b.C>0)h=lerp(h,9.5+3*fbm(x*.01,z*.01,3),b.C);
 if(b.B>0){const q=Math.abs(noise(x*.0042+11,z*.0042+4)+.3*noise(x*.012,z*.012)),cn=smooth(.05,.24,q);const lev=cn*96,st=Math.floor(lev/14)*14+14*smooth(.55,1,(lev/14)%1);h=lerp(h,4+st+4*fbm(x*.02,z*.02,3),b.B)}
 {const d=Math.hypot(x-NEV.x,z-NEV.z);if(d<440){const t=1-d/440,c=322*Math.pow(t,1.45)+Math.abs(noise(Math.atan2(z-NEV.z,x-NEV.x)*4,d*.005))*34*smooth(50,170,d)*t;h=lerp(h,Math.max(h*.4+c*.9,c),smooth(440,230,d));if(d<98)h=Math.min(h,232+Math.pow(Math.max(0,d-58)/36,1.7)*36+1.4*noise(x*.08,z*.08))}}
 {const t=clamp((z+405)/215,0,1),d=Math.hypot(x+557-Math.sin(t*9)*14,z+405-t*215);if(d<125)h=lerp(h,lerp(82,17,t)-1.5+Math.max(0,d-34)*.16+3*noise(x*.03,z*.03),smooth(125,52,d))}
 for(const p of POZAS){const d=Math.hypot(x-p.x,z-p.z);if(d<p.r*2.4)h=lerp(h,d<p.r?p.h-1.0*(1-(d/p.r)**4):p.h+.25-(d-p.r)*.05,smooth(p.r*2.4,p.r*1.15,d))}
 const dv=Math.hypot(x-VOLC.x,z-VOLC.z);
 if(dv<470){const a=Math.atan2(z-VOLC.z,x-VOLC.x),t=1-dv/470,c=350*Math.pow(t,1.75)+Math.abs(noise(a*5,dv*.004))*26*smooth(40,150,dv)*t;
  h=lerp(h,Math.max(h*.35+c,c),smooth(470,250,dv)); if(dv<92)h=Math.min(h,262+Math.pow(Math.max(0,dv-48)/40,1.6)*40+2*noise(x*.1,z*.1))}
 const dp=Math.hypot(x-PRISM.x,z-PRISM.z); if(dp<230)h=lerp(h,46+4*noise(x*.03,z*.03),smooth(230,75,dp));
 const dl=Math.hypot((x-LAKE.x)/185,(z-LAKE.z)/140)+.28*fbm(x*.011,z*.011,3);
 if(dl<1.35)h=lerp(h,dl<1?-1-17*(1-dl*dl):-1+(dl-1)*14,smooth(1.35,1.0,dl));
 const rd=riverDist(x,z)+7*noise(x*.03,z*.03); if(rd<46){h=lerp(h,rd<11?-3.4+rd*.2:-1.2+(rd-11)*.35,smooth(46,13,rd))}
 if(dp<46.5){const ds=Math.hypot(x-478,z+228);h=lerp(1.3,-.72,smooth(18,24,ds))+.15*noise(x*.2,z*.2)}
 h=lerp(-26+6*fbm(x*.01,z*.01,2),h,land);
 for(const s of SHRINES){const d=Math.hypot(x-s.x,z-s.z);if(d<s.r*1.9&&s.id!=1&&s.id!=4&&s.id!=5)h=lerp(h,s.h,smooth(s.r*1.9,s.r,d))}
 for(const c of CENS){const d=Math.hypot(x-c[0],z-c[1])+1.6*noise(x*.13,z*.13);if(d<c[2]+3)h=lerp(h,-9+3*(d/c[2])**2,smooth(c[2]+1.6,c[2]-1.2,d))}
 {const d=Math.hypot(x-VILLAGE.x,z-VILLAGE.z);if(d<64)h=lerp(h,VILLAGE.h,smooth(64,37,d))}{const d=Math.hypot(x-GATE.x,z-GATE.z);if(d<30)h=lerp(h,14,smooth(30,12,d))}{const d=Math.max(Math.abs(x-CANCHA.x)-24,Math.abs(z-CANCHA.z)-15,0);if(d<22)h=lerp(h,CANCHA.y-.25,smooth(22,1,d))}for(const b of BOCAS){const d=Math.hypot(x-b[0],z-b[1]-1);if(d<20)h=lerp(h,b[3],smooth(20,8,d))}
 {const d=Math.hypot(x-MIC.x,z-MIC.z);if(d<95)h=d<32?MIC.h+.12*noise(x*.3,z*.3):d<62?MIC.h+30*smooth(32,40,d)+7*Math.abs(noise(x*.09,z*.09))*smooth(32,40,d):lerp(MIC.h+30,-24,smooth(62,92,d))}
 return h}

const BN=1024;
const PATHS=[[[0,60],[-60,20],[-150,-50]],[[0,60],[70,-40],[180,-120],[330,-150],[430,-175]],[[0,60],[10,178],[10,232],[70,262],[190,330],[300,420],[430,470]],[[-150,-50],[-280,60],[-420,170],[-560,230]],[[10,205],[-90,175],[-215,172]],[[-150,-50],[-90,-200],[-10,-340],[60,-470]],
 [[-90,-200],[-260,-230],[-420,-200],[-540,-180]],[[-540,-180],[-640,-420],[-760,-560]],[[10,232],[-60,420],[-190,620],[-320,800]],[[430,470],[600,540],[780,560],[960,560]],[[-560,230],[-760,300],[-920,310],[-1090,330]],[[430,-175],[600,-330],[720,-500],[820,-640]],[[330,-150],[620,-40],[950,20],[1290,60]]];
// un trabajador calcula una franja de renglones
function worldRows(a,b){const h=new Float32Array((b-a)*HN);for(let j=a;j<b;j++)for(let i=0;i<HN;i++)h[(j-a)*HN+i]=rawH((i+.5)*CELL-W/2,(j+.5)*CELL-W/2);return h}
function bioRows(a,b){const o=new Uint8Array((b-a)*BN*4);const box=PATHS.map(p=>[Math.min(...p.map(q=>q[0]))-12,Math.max(...p.map(q=>q[0]))+12,Math.min(...p.map(q=>q[1]))-12,Math.max(...p.map(q=>q[1]))+12]);
 for(let j=a;j<b;j++)for(let i=0;i<BN;i++){const x=(i+.5)*W/BN-W/2,z=(j+.5)*W/BN-W/2,w=biomeW(x,z),q=((j-a)*BN+i)*4;let pd=1e9;PATHS.forEach((p,n)=>{const c=box[n];if(x<c[0]||x>c[1]||z<c[2]||z>c[3])return;for(let k=0;k<p.length-1;k++)pd=Math.min(pd,segDist(x,z,p[k],p[k+1]))});if(pd<20)pd+=5*noise(x*.05,z*.05);
  const vd=Math.hypot(x-VILLAGE.x,z-VILLAGE.z),path=Math.max(smooth(4.2,1.6,pd),smooth(18,13,vd+2*noise(x*.2,z*.2)));let sh=1;for(const s of SHRINES)sh*=smooth(s.r*.55,s.r*.95,Math.hypot(x-s.x,z-s.z));for(const p of POZAS)sh*=smooth(p.r*1.1,p.r*1.6,Math.hypot(x-p.x,z-p.z));
  o[q]=w.J*255;o[q+1]=Math.max(w.D,w.B)*255;o[q+2]=path*255;o[q+3]=sh*(1-smooth(110,96,Math.hypot(x-MIC.x,z-MIC.z)))*(1-smooth(15,9,Math.hypot(x-GATE.x,z-GATE.z)))*smooth(20,24,Math.abs(x-CANCHA.x)+(Math.abs(z-CANCHA.z)>14?9:0))*BOCAS.reduce((s,b)=>s*smooth(4,7,Math.hypot(x-b[0],z-b[1]-2)),1)*255}return o}
if(typeof window==='undefined')self.onmessage=e=>{const[k,a,b]=e.data,r=k=='h'?worldRows(a,b):bioRows(a,b);self.postMessage([k,a,r],[r.buffer])};
