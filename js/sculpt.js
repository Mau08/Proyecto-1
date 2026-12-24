// ===== Escultor: convierte primitivas SDF en mallas suaves con huesos y materiales =====
// material: [rugosidad, metal, relieve, emisión] + frecuencia del relieve
const MT={skin:[.52,0,.05,0,90],cloth:[.95,0,.16,0,120],leather:[.62,0,.35,0,60],gold:[.3,.75,.12,0,40],jade:[.22,.1,.1,0,30],hair:[.42,0,.6,0,55],fur:[.9,0,.5,0,60],hide:[.8,0,.42,0,34],rock:[.95,0,1.7,0,5],bone:[.6,0,.4,0,30],glow:[.5,0,0,2.4,1],eye:[.08,0,0,0,1],horn:[.45,0,.5,0,26],obs:[.12,.25,.25,0,14],feather:[.6,0,.4,0,50]};
function mkPrim(o){ // t: cap(a,b,r,r2) | ell(c,r[3],e) | box(c,r[3],rd,e)
 const q={...o,k:o.k??.03,m:MT[o.m||'skin'],w:o.w??1};q.col=new THREE.Color(o.c).toArray();
 if(o.t=='cap'){q.d=[o.b[0]-o.a[0],o.b[1]-o.a[1],o.b[2]-o.a[2]];q.l2=q.d[0]**2+q.d[1]**2+q.d[2]**2||1e-9;q.r2=o.r2??o.r;q.ctr=[0,1,2].map(i=>(o.a[i]+o.b[i])/2);q.br=Math.sqrt(q.l2)/2+Math.max(q.r,q.r2)}
 else{q.ctr=o.p;q.br=Math.hypot(...(o.t=='ell'?[Math.max(...o.r),0,0]:o.r))+(o.rd||0);if(o.e){q.inv=new THREE.Matrix3().setFromMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...o.e)).transpose()).elements}}
 return q}
function pd(q,x,y,z){if(q.t=='cap'){const ax=x-q.a[0],ay=y-q.a[1],az=z-q.a[2],d=q.d;let t=(ax*d[0]+ay*d[1]+az*d[2])/q.l2;t=t<0?0:t>1?1:t;const px=ax-d[0]*t,py=ay-d[1]*t,pz=az-d[2]*t;return Math.sqrt(px*px+py*py+pz*pz)-q.r-(q.r2-q.r)*t}
 x-=q.p[0];y-=q.p[1];z-=q.p[2];if(q.inv){const e=q.inv,a=e[0]*x+e[3]*y+e[6]*z,b=e[1]*x+e[4]*y+e[7]*z;z=e[2]*x+e[5]*y+e[8]*z;x=a;y=b}
 if(q.t=='ell'){const r=q.r,a=x/r[0],b=y/r[1],c=z/r[2],k0=Math.sqrt(a*a+b*b+c*c);if(k0<1e-4)return -Math.min(r[0],r[1],r[2]);const k1=Math.sqrt(a*a/(r[0]*r[0])+b*b/(r[1]*r[1])+c*c/(r[2]*r[2]));return k0*(k0-1)/k1}
 const r=q.r,a=Math.abs(x)-r[0],b=Math.abs(y)-r[1],c=Math.abs(z)-r[2],A=a>0?a:0,B=b>0?b:0,D=c>0?c:0;return Math.sqrt(A*A+B*B+D*D)+Math.min(0,Math.max(a,b,c))-(q.rd||0)}
function field(P,x,y,z){let d=1e3;for(let i=0;i<P.length;i++){const q=P[i];const lb=Math.sqrt((x-q.ctr[0])**2+(y-q.ctr[1])**2+(z-q.ctr[2])**2)-q.br;if(q.sub){if(lb>.05)continue;const e=-pd(q,x,y,z),h=Math.max(q.k-Math.abs(d-e),0)/q.k;d=Math.max(d,e)+h*h*q.k*.25;continue}
 if(lb>d+q.k)continue;const e=pd(q,x,y,z),h=Math.max(q.k-Math.abs(d-e),0)/q.k;d=Math.min(d,e)-h*h*q.k*.25}return d}
// Surface nets con bloques vacíos descartados
function sculpt(prims,cell,bones,blend=.07,disp){const P=prims.map(mkPrim),lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];for(const q of P)if(!q.sub)for(let i=0;i<3;i++){lo[i]=Math.min(lo[i],q.ctr[i]-q.br);hi[i]=Math.max(hi[i],q.ctr[i]+q.br)}
 const n=[0,1,2].map(i=>{lo[i]-=cell*2.3;return Math.ceil((hi[i]+cell*2-lo[i])/cell)+1}),[nx,ny,nz]=n,F=new Float32Array(nx*ny*nz).fill(1),B=5;
 for(let k=0;k<nz;k+=B)for(let j=0;j<ny;j+=B)for(let i=0;i<nx;i+=B){const c=field(P,lo[0]+(i+B/2)*cell,lo[1]+(j+B/2)*cell,lo[2]+(k+B/2)*cell);const skip=Math.abs(c)>B*cell*1.35;
  for(let z=k;z<Math.min(nz,k+B);z++)for(let y=j;y<Math.min(ny,j+B);y++)for(let x=i;x<Math.min(nx,i+B);x++)F[(z*ny+y)*nx+x]=skip?c:field(P,lo[0]+x*cell,lo[1]+y*cell,lo[2]+z*cell)}
 const id=new Int32Array(nx*ny*nz).fill(-1),V=[],I=[],at=(x,y,z)=>F[(z*ny+y)*nx+x];
 for(let z=0;z<nz-1;z++)for(let y=0;y<ny-1;y++)for(let x=0;x<nx-1;x++){let m=0;const q=(z*ny+y)*nx+x,o=[q,q+1,q+nx,q+nx+1,q+nx*ny,q+nx*ny+1,q+nx*ny+nx,q+nx*ny+nx+1];for(let i=0;i<8;i++)if(F[o[i]]<0)m|=1<<i;if(m==0||m==255)continue;
  let sx=0,sy=0,sz=0,c=0;for(const[a,b]of[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]]){const fa=F[o[a]],fb=F[o[b]];if((fa<0)==(fb<0))continue;const t=fa/(fa-fb);sx+=(a&1)+((b&1)-(a&1))*t;sy+=(a>>1&1)+((b>>1&1)-(a>>1&1))*t;sz+=(a>>2)+((b>>2)-(a>>2))*t;c++}
  id[q]=V.length/3;V.push(lo[0]+(x+sx/c)*cell,lo[1]+(y+sy/c)*cell,lo[2]+(z+sz/c)*cell)}
 const quad=(a,b,c,d,f)=>{if(a<0||b<0||c<0||d<0)return;f?I.push(a,b,c,a,c,d):I.push(a,c,b,a,d,c)};
 for(let z=1;z<nz-1;z++)for(let y=1;y<ny-1;y++)for(let x=1;x<nx-1;x++){const q=(z*ny+y)*nx+x,s=F[q]<0,X=1,Y=nx,Z=nx*ny;
  if(s!=(F[q+X]<0))quad(id[q-Y-Z],id[q-Z],id[q],id[q-Y],s);if(s!=(F[q+Y]<0))quad(id[q-X-Z],id[q-X],id[q],id[q-Z],s);if(s!=(F[q+Z]<0))quad(id[q-X-Y],id[q-Y],id[q],id[q-X],s)}
 const N=V.length/3,nor=new Float32Array(N*3),col=new Float32Array(N*3),mt=new Float32Array(N*4),fq=new Float32Array(N),si=new Uint16Array(N*4),sw=new Float32Array(N*4),e=cell*.4,bi={};Object.keys(bones).forEach((b,i)=>bi[b]=i);
 for(let i=0;i<N;i++){let x=V[i*3],y=V[i*3+1],z=V[i*3+2],gx,gy,gz;for(let it=0;it<2;it++){const d=field(P,x,y,z);gx=field(P,x+e,y,z)-field(P,x-e,y,z);gy=field(P,x,y+e,z)-field(P,x,y-e,z);gz=field(P,x,y,z+e)-field(P,x,y,z-e);const l=1/(Math.hypot(gx,gy,gz)||1);gx*=l;gy*=l;gz*=l;const s=clamp(d,-cell*.6,cell*.6);x-=gx*s;y-=gy*s;z-=gz*s}
  let dm=1e9;const ds=[];for(const q of P){if(q.sub)continue;const d=pd(q,x,y,z);ds.push(d);if(d<dm)dm=d}
  const bw={};let cr=0,cg=0,cb=0,cw=0;const M=[0,0,0,0,0];let j=0;for(const q of P){if(q.sub)continue;const d=ds[j++]-dm;const cwid=q.cb??cell*.55;let w=Math.max(0,1-d/cwid);if(w>0){w*=w;cr+=q.col[0]*w;cg+=q.col[1]*w;cb+=q.col[2]*w;for(let k=0;k<5;k++)M[k]+=q.m[k]*w;cw+=w}
   const bl=blend*q.w;let v=Math.max(0,1-d/bl);if(v>0){v*=v;if(typeof q.bn=='string')bw[q.bn]=(bw[q.bn]||0)+v;else{let t=0;if(q.t=='cap'){t=clamp(((x-q.a[0])*q.d[0]+(y-q.a[1])*q.d[1]+(z-q.a[2])*q.d[2])/q.l2,0,1)}bw[q.bn[0]]=(bw[q.bn[0]]||0)+v*(1-t);bw[q.bn[1]]=(bw[q.bn[1]]||0)+v*t}}}
  if(disp){const s=disp(x,y,z,[cr/cw,cg/cw,cb/cw]);if(s){cr=s[0]*cw;cg=s[1]*cw;cb=s[2]*cw}}
  V[i*3]=x;V[i*3+1]=y;V[i*3+2]=z;nor.set([gx,gy,gz],i*3);col.set([cr/cw,cg/cw,cb/cw],i*3);mt.set([M[0]/cw,M[1]/cw,M[2]/cw,M[3]/cw],i*4);fq[i]=M[4]/cw;
  const L=Object.entries(bw).sort((a,b)=>b[1]-a[1]).slice(0,4),t=L.reduce((a,b)=>a+b[1],0);L.forEach((b,k)=>{si[i*4+k]=bi[b[0]];sw[i*4+k]=b[1]/t})}
 return{V,nor,col,mt,fq,si,sw,I}}
function mergeParts(parts){const g=new THREE.BufferGeometry(),cat=(k,T)=>{const L=parts.reduce((a,p)=>a+p[k].length,0),o=new T(L);let i=0;for(const p of parts){o.set(p[k],i);i+=p[k].length}return o};
 g.setAttribute('position',new THREE.BufferAttribute(cat('V',Float32Array),3));g.setAttribute('normal',new THREE.BufferAttribute(cat('nor',Float32Array),3));g.setAttribute('color',new THREE.BufferAttribute(cat('col',Float32Array),3));g.setAttribute('aM',new THREE.BufferAttribute(cat('mt',Float32Array),4));g.setAttribute('aF',new THREE.BufferAttribute(cat('fq',Float32Array),1));g.setAttribute('skinIndex',new THREE.BufferAttribute(cat('si',Uint16Array),4));g.setAttribute('skinWeight',new THREE.BufferAttribute(cat('sw',Float32Array),4));
 const I=[];let o=0;for(const p of parts){for(const i of p.I)I.push(i+o);o+=p.V.length/3}g.setIndex(I);g.boundingSphere=new THREE.Sphere(new V3(0,1,0),6);return g}
// material PBR con relieve procedural anclado al cuerpo
function bodyMat(hq,o={}){const u={uHit:{value:0},uTint:{value:new THREE.Color(o.tint||0xffffff)},uGl:{value:new THREE.Color(o.glow||0)},uDis:{value:0}};
 const m=patch(new THREE.MeshStandardMaterial({vertexColors:true}),s=>{Object.assign(s.uniforms,u);
 s.vertexShader='attribute vec4 aM;attribute float aF;varying vec4 vM;varying float vF;varying vec3 vBp;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvM=aM;vF=aF;vBp=position;');
 s.fragmentShader='varying vec4 vM;varying float vF;varying vec3 vBp;uniform float uHit,uDis;uniform vec3 uTint,uGl,uLightDir,uSunCol;'+GLSL_NOISE+s.fragmentShader
 .replace('#include <color_fragment>',`#include <color_fragment>
  float bn=vn3(vBp*vF);float bn2=vn3(vBp*vF*.27+7.);diffuseColor.rgb*=uTint*mix(1.,.45+.75*bn+.4*bn2,min(vM.z*.8,.9));
  if(uDis>0.){float q=vn3(vBp*9.);if(q<uDis)discard;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.),step(q,uDis+.06));}`)
 .replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(vM.x+(bn-.5)*.25*vM.z,.05,1.);').replace('#include <metalnessmap_fragment>','float metalnessFactor=vM.y;')
 .replace('#include <normal_fragment_maps>',hq?`{float fd=length(vFogV);if(fd<26.){vec3 q=vBp*vF;float e=.35;vec3 gr=vec3(vn3(q+vec3(e,0,0)),vn3(q+vec3(0,e,0)),vn3(q+vec3(0,0,e)))-bn;normal=normalize(normal-(viewMatrix*vec4(gr,0.)).xyz*vM.z*.9*(1.-fd/26.));}}`:'')
 .replace('#include <emissivemap_fragment>',`totalEmissiveRadiance+=vColor*vM.w+uGl*(.35+.65*smoothstep(.45,.7,vn3(vBp*4.+7.)))+vec3(1.,.5,.35)*uHit;
  {vec3 vv=normalize(vFogV);vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz);float rim=pow(1.-max(dot(wn,-vv),0.),3.5);totalEmissiveRadiance+=(diffuseColor.rgb*.6+.05)*rim*(uSunCol*(.10+.55*pow(max(dot(vv,uLightDir),0.),2.))+.02);}`)},'body'+(hq?1:0));
 m.u=u;if(hq&&Env.tex){m.envMap=Env.tex;m.envMapIntensity=.55;Env.mats.add(m);m.addEventListener('dispose',()=>Env.mats.delete(m))}return m}
// define esqueleto: {nombre:[padre,x,y,z]} posiciones absolutas en reposo
class Rig{constructor(def,geo,mat){this.b={};const L=[];for(const k in def){const[p,x,y,z]=def[k],b=new THREE.Bone();b.name=k;b.w=[x,y,z];if(p){const q=this.b[p];b.position.set(x-q.w[0],y-q.w[1],z-q.w[2]);q.add(b)}else b.position.set(x,y,z);b.rest=b.position.clone();this.b[k]=b;L.push(b)}
  this.g=new THREE.Group();this.root=L[0];const inv=L.map(b=>new THREE.Matrix4().makeTranslation(-b.w[0],-b.w[1],-b.w[2]));this.mesh=new THREE.SkinnedMesh(geo,mat);this.mesh.add(L[0]);this.mesh.bind(new THREE.Skeleton(L,inv),new THREE.Matrix4());this.mesh.castShadow=this.mesh.receiveShadow=true;this.mesh.boundingSphere=new THREE.Sphere(new V3(0,1,0),4);this.g.add(this.mesh);this.t={};for(const k in def)this.t[k]=[0,0,0]}
 // fija objetivo de rotación
 s(k,x=0,y=0,z=0){const t=this.t[k];if(t){t[0]=x;t[1]=y;t[2]=z}}
 zero(){for(const k in this.t){const t=this.t[k];t[0]=t[1]=t[2]=0}}
 apply(dt,k=16){const a=1-Math.exp(-k*dt);for(const n in this.t){const r=this.b[n].rotation,t=this.t[n];r.x+=(t[0]-r.x)*a;r.y+=(t[1]-r.y)*a;r.z+=(t[2]-r.z)*a}}}
