// ===== Terreno, texturas generadas en GPU, agua y cascada =====
const GLSL_TILE=`float hh(vec2 p,float s){p=mod(p,s);return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float tn(vec2 u,float s){u*=s;vec2 i=floor(u),f=fract(u);f=f*f*(3.-2.*f);return mix(mix(hh(i,s),hh(i+vec2(1,0),s),f.x),mix(hh(i+vec2(0,1),s),hh(i+1.,s),f.x),f.y);}
float tf(vec2 u,float s){float a=.5,r=0.;for(int i=0;i<5;i++){r+=a*tn(u+float(i)*.137,s);s*=2.;a*=.5;}return r/.97;}
vec3 tv(vec2 u,float s){u*=s;vec2 i=floor(u),f=fract(u);float a=9.,b=9.,id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=i+g;vec2 o=vec2(hh(c,s),hh(c+57.3,s));float d=length(g+o-f);if(d<a){b=a;a=d;id=hh(c+13.7,s);}else if(d<b)b=d;}return vec3(a,b,id);}`;
function bake(rend,size,frag,opt={}){const rt=new THREE.WebGLRenderTarget(size,opt.h||size,{type:opt.type||THREE.UnsignedByteType,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter,magFilter:THREE.LinearFilter,wrapS:THREE.RepeatWrapping,wrapT:THREE.RepeatWrapping,depthBuffer:false});
 rt.texture.anisotropy=opt.an||4;const m=new THREE.ShaderMaterial({vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 vU;'+GLSL_TILE+frag,depthTest:false,toneMapped:false,blending:THREE.NoBlending});
 const s=new THREE.Scene(),q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m);q.frustumCulled=false;s.add(q);const o=rend.getRenderTarget();rend.setRenderTarget(rt);rend.render(s,new THREE.Camera());rend.setRenderTarget(o);m.dispose();return rt.texture}
function bakeT(rend,size,body,tx,an){const rt=new THREE.WebGLRenderTarget(size,size,{generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter,magFilter:THREE.LinearFilter,wrapS:THREE.RepeatWrapping,wrapT:THREE.RepeatWrapping,depthBuffer:false});rt.texture.anisotropy=an;const m=new THREE.ShaderMaterial({uniforms:{c:{value:tx.c},n:{value:tx.n}},vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 vU;uniform sampler2D c,n;void main(){'+body+'}',depthTest:false,toneMapped:false,blending:THREE.NoBlending}),s=new THREE.Scene(),q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m);q.frustumCulled=false;s.add(q);rend.setRenderTarget(rt);rend.render(s,new THREE.Camera());rend.setRenderTarget(null);m.dispose();return rt.texture}
const MATS={ // cada función devuelve color (raíz cuadrada) y altura
 grass:`vec4 M(vec2 u){float a=tf(u,5.),b=tf(u+vec2(.3,.7),24.);float st=pow(tn(vec2(u.x+.03*tn(u,9.),u.y)*1.,96.)*.5+tn(vec2(u.y,u.x+.02*a),128.)*.5,1.5);vec3 v=tv(u,30.);float leaf=smoothstep(.34,.1,v.x)*step(.55,v.z);
  vec3 c=mix(vec3(.085,.115,.03),vec3(.18,.215,.062),st*1.1);c=mix(c,vec3(.17,.12,.06),smoothstep(.52,.75,a)*.65);c=mix(c,mix(vec3(.24,.16,.06),vec3(.2,.22,.07),v.z*2.-1.),leaf*.55);c*=.55+.8*b;return vec4(c,st*.45+leaf*.35+b*.3);}`,
 rock:`vec4 M(vec2 u){vec2 w=u+.16*vec2(tf(u,4.),tf(u+.4,4.))+.03*vec2(tf(u,18.),tf(u+.7,18.));vec3 v=tv(vec2(w.x,w.y),4.),v2=tv(w+.31,11.);float cr=smoothstep(0.,.05,v.y-v.x+.05*tf(u,24.)-.02),c2=smoothstep(-.02,.2,v2.y-v2.x);float rd=1.-abs(tf(w,7.)*2.-1.),r2=1.-abs(tf(w+.2,19.)*2.-1.);float f=tf(w,10.),g=tf(u,48.);float h=.38*rd*rd+.22*r2*r2+.2*v.z*f+.2*f*mix(.7,1.,c2);h*=mix(.7,1.,cr);h+=.12*g;
  vec3 c=mix(vec3(.12,.115,.11),vec3(.37,.35,.32),h*1.15);c*=mix(.66,1.,cr)*mix(.88,1.,c2);c=mix(c,vec3(.27,.23,.13),smoothstep(.6,.8,tf(u+.6,8.))*.4);c*=.7+.6*g;return vec4(c,h);}`,
 sand:`vec4 M(vec2 u){float w=tf(u,4.);float r=.5+.5*sin((u.y+.05*sin(u.x*12.566)+.13*w)*6.28318*15.);float g=tn(u,240.);vec3 v=tv(u,26.);float peb=smoothstep(.2,.08,v.x)*step(.86,v.z);vec3 c=mix(vec3(.40,.30,.19),vec3(.58,.46,.31),r*.07+w*.93)*(.82+.32*g);c=mix(c,vec3(.3,.26,.22),peb*.8);return vec4(c,r*.08+g*.1+w*.3+peb*.35);}`,
 dirt:`vec4 M(vec2 u){float a=tf(u,7.),g=tf(u,60.);vec2 w=u+.012*vec2(tf(u,30.),tf(u+.5,30.));vec3 v=tv(w,26.);float p=smoothstep(.12+.3*fract(v.z*7.),.06,v.x)*step(.62,v.z);vec3 c=mix(vec3(.14,.092,.052),vec3(.29,.2,.12),a)*(.6+.75*g);c=mix(c,vec3(.24,.2,.16)*(.5+.8*fract(v.z*13.)),p*.7);return vec4(c,a*.35+p*.35+g*.25);}`};
const Terr={};
Terr.initTex=async function(rend,q){const sz=q>1?1024:512,an=q>1?8:q?4:2;Terr.tex={};
 U.uNoise.value=bake(rend,512,`void main(){float a=tf(vU,4.),b=tf(vU+.37,9.),v=tv(vU,8.).x;gl_FragColor=vec4(smoothstep(.2,.8,a),smoothstep(.2,.8,b),v,tn(vU,128.));}`,{an:2});
 const L=new THREE.TextureLoader(),im=n=>new Promise(r=>L.load('img/'+n+'.jpg',x=>{x.wrapS=x.wrapT=THREE.RepeatWrapping;r(x)},0,()=>r(null)));const PH={grass:'pasto',rock:'roca',sand:'arena',dirt:'tierra'},ph={};await Promise.all(Object.entries(PH).flatMap(([k,f])=>[im(f+'_c').then(x=>ph[k+'c']=x),im(f+'_n').then(x=>ph[k+'n']=x)]).concat(im('hojas_c').then(x=>ph.leaf=x)));
 const pb=(c,n,fr)=>bakeT(rend,sz,fr,{c,n},an);if(ph.leaf)U.t_leaf={value:pb(ph.leaf,ph.leaf,'gl_FragColor=vec4(texture2D(c,vU).rgb,dot(texture2D(c,vU).rgb,vec3(.33)));')};
 for(const k in MATS){if(ph[k+'c']&&ph[k+'n']){U['t_'+k]={value:pb(ph[k+'c'],ph[k+'n'],'gl_FragColor=vec4(texture2D(c,vU).rgb,texture2D(n,vU).b);')};if(q>0)U['n_'+k]={value:pb(ph[k+'c'],ph[k+'n'],'vec2 g=texture2D(n,vU).rg*2.-1.;gl_FragColor=vec4(normalize(vec3(g*1.25,1.))*.5+.5,texture2D(n,vU).b);')};continue}const a=bake(rend,sz,MATS[k]+'void main(){vec4 c=M(vU);gl_FragColor=vec4(sqrt(c.rgb),c.a);}',{an});
  const n=q>0?bake(rend,sz,MATS[k]+`void main(){float e=1./${sz}.;float h=M(vU).a;vec2 g=vec2(M(vU+vec2(e,0)).a-h,M(vU+vec2(0,e)).a-h)*${(sz/70).toFixed(1)};vec3 n=normalize(vec3(-g,1.));gl_FragColor=vec4(n*.5+.5,h);}`,{an}):null;U['t_'+k]={value:a};if(n)U['n_'+k]={value:n}}
 U.nWater={value:bake(rend,512,`float H(vec2 u){float a=0.;for(int i=0;i<9;i++){float k=float(i);vec2 d=floor(vec2(sin(k*2.4)*5.+.5,cos(k*2.4)*4.+3.5+k*.7));a+=pow(.5+.5*sin(6.28318*(dot(d,u))+k*1.7+3.*tn(u,4.)),1.6)/(1.+k*.4);}return a*.12+tf(u,10.)*.35;}
 void main(){float e=1./512.,h=H(vU);vec2 g=vec2(H(vU+vec2(e,0))-h,H(vU+vec2(0,e))-h)*32.;gl_FragColor=vec4(normalize(vec3(-g,1.))*.5+.5,h);}`,{an})};
 const h=new THREE.DataTexture(HM,HN,HN,THREE.RedFormat,THREE.FloatType);h.needsUpdate=true;U.uH.value=h;
 const nh=new Uint16Array(HN*HN*4),f=THREE.DataUtils.toHalfFloat;for(let i=0;i<HN*HN;i++){const X=i%HN,Z=i/HN|0,l=HM[Z*HN+Math.max(0,X-1)],r=HM[Z*HN+Math.min(HN-1,X+1)],u=HM[Math.max(0,Z-1)*HN+X],d=HM[Math.min(HN-1,Z+1)*HN+X],nx=(l-r)/(2*CELL),nz=(u-d)/(2*CELL),k=1/Math.hypot(nx,1,nz);nh[i*4]=f(nx*k);nh[i*4+1]=f(k);nh[i*4+2]=f(nz*k);nh[i*4+3]=f(HM[i])}
 const n=new THREE.DataTexture(nh,HN,HN,THREE.RGBAFormat,THREE.HalfFloatType);n.minFilter=n.magFilter=THREE.LinearFilter;n.needsUpdate=true;U.uN.value=n;
 const b=new THREE.DataTexture(BIO,BN,BN,THREE.RGBAFormat);b.minFilter=b.magFilter=THREE.LinearFilter;b.needsUpdate=true;U.uBio.value=b};
// tinte del pasto: lo comparten terreno y briznas para que se fundan
const GLSL_TINT=`vec3 grassTint(vec2 p,vec4 b,float y){float n=texture2D(uNoise,p*.0021).r,m=texture2D(uNoise,p*.013).g;
 vec3 c=mix(vec3(.9,1.05,.55),vec3(1.5,1.22,.5),smoothstep(.42,.75,n)*.75);c=mix(c,vec3(.62,.95,.42),smoothstep(.55,.3,n)*.6);
 c=mix(c,vec3(.45,.92,.34),b.r*.85);c=mix(c,vec3(1.7,1.25,.65),b.g);c=mix(c,vec3(.75,.85,.55),smoothstep(60.,140.,y)*.7);return c*(.72+.5*m);}`;
Terr.build=function(scene,q){
 const m=Terr.mat=patch(new THREE.MeshStandardMaterial({roughness:1,metalness:0}),s=>{
  s.vertexShader='varying vec3 vWp;\n'+GLSL_HT.replace('uniform sampler2D uBio;','')+'\n'+s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position;vWp=(modelMatrix*vec4(position,1.)).xyz;transformed.y+=hTex(vWp.xz);vWp.y=transformed.y;');
  s.fragmentShader=(q>0?'#define DETAIL\n':'')+(q>1?'#define HQ\n':'')+`varying vec3 vWp;uniform sampler2D uN,uBio,uNoise,t_leaf,t_grass,t_rock,t_sand,t_dirt,n_grass,n_rock,n_sand,n_dirt;uniform float uTime,uCloud;uniform vec3 uLightDir;
  uniform float uRain,uNight;uniform vec3 uHor;uniform sampler2D nWater;vec3 tN,tE;float tR,tCS;`+GLSL_MTN+GLSL_TINT+s.fragmentShader;
  rep(s,'fragmentShader','#include <map_fragment>',`{
   vec2 uv0=(vWp.xz+${W/2}.)/${W}.;vec4 nh=texture2D(uN,uv0);vec3 n=normalize(nh.xyz);vec4 b=texture2D(uBio,uv0);
   float dist=length(vWp-cameraPosition),y=vWp.y;vec2 q3=vWp.xz+vWp.y*vec2(.83,-.71);float mn=texture2D(uNoise,q3*.011).r,mn2=texture2D(uNoise,q3*.06).g;
   vec2 u1=vWp.xz*.31,u2=vWp.xz*.057;float far=smoothstep(14.,90.,dist);
   #define TX(t) mix(texture2D(t,u1),texture2D(t,u2),far*.72)
   vec4 g=TX(t_grass);g.rgb*=g.rgb;g.rgb=mix(vec3(dot(g.rgb,vec3(.4,.5,.1))),g.rgb,.72)*vec3(.40,.46,.50);g.rgb*=grassTint(vWp.xz,b,y);{float lf=clamp(max(b.r,smoothstep(-120.,-320.,vWp.z)*(1.-b.g))*smoothstep(.42,.62,mn2*.6+mn*.4)*1.3,0.,.85);vec4 l=TX(t_leaf);l.rgb*=l.rgb;l.rgb*=mix(vec3(.62,.50,.36),vec3(.40,.42,.26),b.r);g=mix(g,l,lf*smoothstep(.2,.6,l.a+lf*.4));}
   {float fm=smoothstep(350.,250.,length(vWp.xz-vec2(-330.,860.))+mn*40.);g.rgb=mix(g.rgb,vec3(.62,.21,.008)*(.45+.9*g.a),fm*(.18+.62*smoothstep(8.,45.,distance(cameraPosition,vWp)))*smoothstep(.30,.55,mn2*.5+mn*.5));}g.rgb*=mix(.50,.98,smoothstep(.25,.75,mn2*.65+mn*.35));vec4 d=TX(t_dirt);d.rgb*=d.rgb;d.rgb=mix(vec3(dot(d.rgb,vec3(.4,.5,.1))),d.rgb,.55)*vec3(1.16,.88,.66)*(.7+.5*mn2);vec4 sa=TX(t_sand);sa.rgb*=sa.rgb;sa.rgb*=vec3(1.65,1.38,1.04);sa.rgb=mix(sa.rgb,sa.rgb*vec3(1.05,.78,.55),b.g);
   vec3 w=abs(n);w=pow(w,vec3(5.));w/=w.x+w.y+w.z;const float rs=.13;float rf=smoothstep(12.,90.,dist);vec4 ro=vec4(0.);
   #define TRI(s) (texture2D(t_rock,vWp.zy*s)*w.x+texture2D(t_rock,vWp.xz*s)*w.y+texture2D(t_rock,vWp.xy*s)*w.z)
   #ifdef DETAIL
    ro=mix(TRI(.13),TRI(.031),rf*.85);
   #else
    ro=TRI(.05);
   #endif
   ro.rgb*=ro.rgb;ro.rgb*=vec3(.86,.80,.74);ro.rgb*=.55+.9*ro.a;
   float band=texture2D(uNoise,vec2(y*.03+mn*.25,.3)).g;ro.rgb=mix(ro.rgb,ro.rgb*mix(vec3(1.45,.76,.47),vec3(1.55,1.06,.7),band),b.g);
   ro.rgb=mix(ro.rgb,ro.rgb*vec3(.72,.95,.5),b.r*.7*mn2+.35*smoothstep(90.,20.,y)*mn2*(1.-b.g));ro.rgb*=.44+.4*mn;
   float dv=length(vWp.xz-vec2(${VOLC.x}.,${VOLC.z}.));float vol=smoothstep(330.,150.,dv);ro.rgb=mix(ro.rgb,ro.rgb*vec3(.62,.5,.47),vol);
   ro.rgb*=.75+.5*texture2D(t_rock,vWp.xz*.011+vWp.y*.013).a;float slope=1.-n.y;float kr=smoothstep(.13,.3,slope+(ro.a-.45)*.16+(mn2-.5)*.1);kr=max(kr,smoothstep(120.,205.,y+mn*50.)*.85);
   float ks=max(smoothstep(2.6,1.,y+mn2*1.2)*(1.-kr*.6),b.g*(1.-kr));float kd=clamp(b.b*1.25+(d.a-.5)*b.b,0.,1.);kd=max(kd,(1.-b.a)*(1.-b.g)*smoothstep(2.5,4.,y)*.55*(1.-kr));
   vec3 c=g.rgb;c=mix(c,d.rgb,kd);c=mix(c,sa.rgb,ks);c=mix(c,ro.rgb,kr);float hgt=mix(mix(mix(g.a,d.a,kd),sa.a,ks),ro.a,kr);
   float snow=smoothstep(168.,205.,y+mn*46.+(n.y-.7)*60.)*smoothstep(.52,.74,n.y+hgt*.12)*smoothstep(80.,128.,dv);float dn2=length(vWp.xz-vec2(-820.,-760.));snow=max(snow,smoothstep(300.,190.,dn2)*smoothstep(.45,.7,n.y+hgt*.1+mn*.2)*smoothstep(130.,190.,y+mn*50.)*smoothstep(26.,60.,dn2));
   c=mix(c,vec3(.82,.87,.95)*(.88+.2*hgt),snow);
   float wet=smoothstep(1.2,.1,y);c*=1.-.5*wet;tR=mix(.96,.42,wet*.8);tR=mix(tR,.55,snow);
   c*=mix(.62,1.,smoothstep(.1,.55,hgt+far*.3));tE=vec3(0.);
   float mi=smoothstep(70.,55.,distance(vWp.xz,vec2(${MIC.x}.,${MIC.z}.)));if(mi>0.){c=mix(c,ro.rgb*vec3(.55,.42,.75),mi);tE+=mi*vec3(.55,.1,1.)*smoothstep(.27,.1,ro.a)*(.6+.4*sin(uTime*1.3+vWp.x*.3));}
   float pud=uRain*smoothstep(.55,.68,mn2)*smoothstep(.96,.99,n.y)*(1.-kr);c*=1.-uRain*(.26+.3*pud)*(1.-snow);tR=mix(tR,.4,uRain*.6);tR=mix(tR,.1,pud);
   if(y<0.){float a1=texture2D(nWater,vWp.xz*.075+uTime*.012).a,a2=texture2D(nWater,vWp.zx*.09-uTime*.010).a;c*=1.+2.6*pow(max(0.,1.-abs(a1-a2)*4.2),7.)*exp(y*.13)*smoothstep(.0,-.5,y)*(1.-uNight);}
   #ifdef DETAIL
    vec3 dn=mix(mix(mix(texture2D(n_grass,u1).xyz,texture2D(n_dirt,u1).xyz,kd),texture2D(n_sand,u1).xyz,ks),vec3(.5,.5,1.),max(kr,snow*.7))*2.-1.;
    vec3 wn=n+vec3(dn.x,0.,dn.y)*(1.-far*.6)*1.1;
    if(kr>.02){vec3 a=texture2D(n_rock,vWp.zy*rs).xyz*2.-1.,bb=texture2D(n_rock,vWp.xz*rs).xyz*2.-1.,cc=texture2D(n_rock,vWp.xy*rs).xyz*2.-1.;
     wn+=kr*(1.-snow*.6)*1.35*(1.-rf*.8)*(vec3(0.,a.y,a.x)*w.x+vec3(bb.x,0.,bb.y)*w.y+vec3(cc.x,cc.y,0.)*w.z);}
    tN=normalize(wn);
   #else
    tN=n;{vec3 px=dFdx(vWp),py=dFdy(vWp);float hb=hgt*mix(.10,.55,kr)*(1.+far*5.*kr),h1=dFdx(hb),h2=dFdy(hb);vec3 r1=cross(py,n),r2=cross(n,px);float dt=dot(px,r1);if(abs(dt)>1e-9)tN=normalize(mix(normalize(abs(dt)*n-sign(dt)*(h1*r1+h2*r2)),n,smoothstep(500.,1100.,dist)));}
   #endif
   vec2 cp=(vWp.xz+uLightDir.xz/max(uLightDir.y,.2)*300.)*.00042+vec2(uTime*.00042,uTime*.00017)*2.;
   tE+=uHor*pud*.35;tCS=mtnSh(vWp)*(1.-.55*smoothstep(1.02-uCloud,1.2-uCloud,texture2D(uNoise,cp).r*.7+texture2D(uNoise,cp*3.1).r*.3));
   tCS=mix(tCS,1.,mi);
   if(pud>.01)tN=normalize(mix(tN,vec3(0.,1.,0.),pud));
   diffuseColor.rgb=c;}`);
  rep(s,'fragmentShader','#include <roughnessmap_fragment>','float roughnessFactor=tR;');
  rep(s,'fragmentShader','#include <normal_fragment_begin>','vec3 normal=normalize((viewMatrix*vec4(tN,0.)).xyz);vec3 nonPerturbedNormal=normal;');
  rep(s,'fragmentShader','#include <normal_fragment_maps>','');rep(s,'fragmentShader','#include <emissivemap_fragment>','totalEmissiveRadiance+=tE;');
  rep(s,'fragmentShader','#include <lights_fragment_end>','#include <lights_fragment_end>\nreflectedLight.directDiffuse*=tCS;');
 },'terr'+q);
 // trozos con 4 niveles de detalle y faldones para tapar grietas
 const NCH=26,S=64,cw=W/NCH;Terr.ch=[];const r=S+3,p=new Float32Array(r*r*3),nn=new Float32Array(r*r*3);for(let j=0;j<r;j++)for(let i=0;i<r;i++){const k=(j*r+i)*3,e=i==0||j==0||i==r-1||j==r-1;p[k]=clamp(i-1,0,S)/S*cw;p[k+1]=e?-9:0;p[k+2]=clamp(j-1,0,S)/S*cw;nn[k+1]=1}const pa=new THREE.BufferAttribute(p,3),na=new THREE.BufferAttribute(nn,3);
 const lods=[1,2,4,8,16].map(st=>{const a=[],v=(i,j)=>j*r+i,L=[0];for(let i=1;i<=S+1;i+=st)L.push(i);L.push(S+2);for(let j=0;j<L.length-1;j++)for(let i=0;i<L.length-1;i++){const p=v(L[i],L[j]),q=v(L[i+1],L[j]),u=v(L[i],L[j+1]),w=v(L[i+1],L[j+1]);(i+j)&1?a.push(p,u,q,q,u,w):a.push(p,u,w,p,w,q)}const g=new THREE.BufferGeometry();g.setIndex(a);g.setAttribute('position',pa);g.setAttribute('normal',na);return g});Terr.lods=lods;
 const dm=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking});dm.onBeforeCompile=s=>{s.uniforms.uH=U.uH;s.uniforms.uBio=U.uBio;s.vertexShader=GLSL_HT+'\n'+s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position;transformed.y+=hTex((modelMatrix*vec4(position,1.)).xz);')};
 for(let cz=0;cz<NCH;cz++)for(let cx=0;cx<NCH;cx++){let lo=1e9,hi=-1e9;for(let j=0;j<=8;j++)for(let i=0;i<=8;i++){const y=hAt(-W/2+(cx+i/8)*cw,-W/2+(cz+j/8)*cw);lo=Math.min(lo,y);hi=Math.max(hi,y)}if(hi<-21)continue;const o=new THREE.Mesh(lods[3],m);o.customDepthMaterial=dm;o.position.set(-W/2+cx*cw,0,-W/2+cz*cw);o.boundingSphere=new THREE.Sphere(new V3(cw/2,(lo+hi)/2,cw/2),Math.hypot(cw*.71,(hi-lo)/2+22));o.receiveShadow=true;o.matrixAutoUpdate=false;o.updateMatrix();o.c=new V3(-W/2+(cx+.5)*cw,(lo+hi)/2,-W/2+(cz+.5)*cw);scene.add(o);Terr.ch.push(o)}
 // fondo marino más allá del mapa
};
Terr.lod=function(cam,q){const k=[.55,.8,1.1,1.5][q];for(const o of Terr.ch){const d=Math.max(0,Math.hypot(cam.x-o.c.x,cam.z-o.c.z)-70)/k;const i=d<60?0:d<190?1:d<460?2:d<1000?3:4;if(o.geometry!==Terr.lods[i])o.geometry=Terr.lods[i];o.castShadow=d<30}};
// ---------- agua ----------
Terr.water=function(scene,q){
 Terr.rt=q>1?new THREE.WebGLRenderTarget(8,8,{type:THREE.HalfFloatType}):null;Terr.rm={value:new THREE.Matrix4()};
 const g=new THREE.PlaneGeometry(7200,7200,1,1).rotateX(-Math.PI/2);
 const m=Terr.wm=new THREE.ShaderMaterial({transparent:true,fog:true,side:THREE.DoubleSide,defines:{...(Terr.rt?{REFL:1}:{}),...(q>0?{HQ:1}:{})},uniforms:{...THREE.UniformsUtils.clone(THREE.UniformsLib.fog),...U,tR:{value:Terr.rt?Terr.rt.texture:null},uRM:Terr.rm,uRip:{value:[...Array(6)].map(()=>new THREE.Vector4(0,0,-9,0))}},
 vertexShader:`varying vec3 vW;uniform mat4 uRM;varying vec4 vR;
 #include <fog_pars_vertex>
 void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vR=uRM*w;vec4 mvPosition=viewMatrix*w;gl_Position=projectionMatrix*mvPosition;
 #include <fog_vertex>
 }`,
 fragmentShader:`varying vec3 vW;varying vec4 vR;
 #include <common>
 #include <fog_pars_fragment>
 `+GLSL_SKY+`uniform sampler2D nWater,uN,tR;uniform vec4 uRip[6];
 void main(){vec2 p=vW.xz;vec2 uv=(p+${W/2}.)/${W}.;float inside=step(max(abs(p.x),abs(p.y)),${W/2-2}.);
  float depth=mix(26.,-texture2D(uN,uv).a,inside);if(depth<-.6)discard;
  float dist=length(cameraPosition-vW);float t=uTime;
  vec2 n=(texture2D(nWater,p*.043+vec2(t*.011,t*.007)).xy+texture2D(nWater,p*.021-vec2(t*.006,-t*.009)).xy+texture2D(nWater,p.yx*.13+vec2(-t*.02,t*.016)).xy*.8)-1.4;
  float amp=mix(.42,1.05,smoothstep(1100.,1400.,length(p)))/(1.+dist*.0035);n*=amp;
  float foamR=0.;for(int i=0;i<6;i++){float a=t-uRip[i].z;if(a<2.6){vec2 q=p-uRip[i].xy;float r=length(q),w=r-a*2.3;float k=exp(-w*w*7.)*(1.-a/2.6)*uRip[i].w;n+=q/max(r,.1)*k*.8*sign(w);foamR+=k*.35;}}
  vec3 N=normalize(vec3(n.x,1.,n.y));vec3 V=(cameraPosition-vW)/dist;
  if(cameraPosition.y<0.){float fr=smoothstep(.55,.8,abs(V.y));vec3 c=mix(uZen*.25+uHor*vec3(.05,.22,.25),uHor*1.1,fr*(.7+n.x*.5));gl_FragColor=vec4(c,1.);}
  else{
  float F=.02+.98*pow(1.-max(dot(N,V),0.),5.);F=min(F,.93);
  vec3 r=reflect(-V,N);r.y=abs(r.y)+.01;r=normalize(r);vec3 sk=skyBase(r);
  #ifdef HQ
   vec4 cl=clouds(r);sk=mix(sk,cl.rgb,cl.a);
  #endif
  #ifdef REFL
   vec2 ru=vR.xy/vR.w+n*vec2(.035,.055);vec4 rf=texture2D(tR,clamp(ru,.002,.998));sk=mix(sk,rf.rgb,.92);
  #endif
  vec3 lum=uHor*.55+uZen*.5+uSunCol*.10*max(uLightDir.y,0.)*(1.-uNight*.8);
  float dd=max(depth,0.)/max(V.y,.22);
  vec3 body=mix(vec3(.10,.50,.46),vec3(.010,.085,.13),1.-exp(-dd*.17))*lum;
  body+=vec3(.05,.28,.22)*uSunCol*.16*pow(max(dot(-V,normalize(uSunDir+vec3(0,-.1,0))),0.),4.)*max(0.,n.x+n.y+.4);
  vec3 H=normalize(uLightDir+V);float sp=pow(max(dot(N,H),0.),420.)*7.+pow(max(dot(N,H),0.),60.)*.12;
  float a=1.-exp(-max(depth,0.)*1.25);a=max(a*.94,F);
  vec3 c=mix(body,sk,F)+uSunCol*sp*mix(1.,.16,uNight);
  float fn=texture2D(uNoise,p*.16+t*.012).g*.6+texture2D(uNoise,p*.5-t*.02).g*.4;float wv=.5+.5*sin(depth*5.5-t*1.5+fn*5.);
  float fo=smoothstep(.75,.0,depth)*smoothstep(.36,.66,fn+wv*.24)+smoothstep(.16,.0,depth)*.5+foamR;fo*=inside*(1.-.8*smoothstep(50.,220.,dist));
  c=mix(c,(uHor*.9+uSunCol*.24*(1.-uNight*.7))*.95,clamp(fo,0.,1.)*.8);a=max(a,clamp(fo,0.,1.)*.85);
  gl_FragColor=vec4(c,a*smoothstep(-.03,.06,depth));gl_FragColor.rgb=applyFog(gl_FragColor.rgb);}
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`});
 const w=Terr.w=new THREE.Mesh(g,m);w.frustumCulled=false;w.renderOrder=2;scene.add(w);Terr.ri=0;
 const sea=new THREE.Mesh(new THREE.RingGeometry(W*.5,3400,48,1).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0x0a2a35}));sea.position.y=-24;scene.add(sea);
 if(Terr.rt){Terr.rc=new THREE.PerspectiveCamera();Terr.rc.layers.set(0);Terr.rc.layers.enable(1)}};
Terr.ripple=(x,z,s=1)=>{const v=Terr.wm.uniforms.uRip.value[Terr.ri=(Terr.ri+1)%6];v.set(x,z,U.uTime.value,s)};
const _pl=new THREE.Plane(new V3(0,1,0),.15);
Terr.reflect=function(rend,scene,cam,w,h){if(!Terr.rt||cam.position.y<.1||cam.position.y>120)return;const W2=Math.max(2,w>>1),H2=Math.max(2,h>>1);if(Terr.rt.width!=W2||Terr.rt.height!=H2)Terr.rt.setSize(W2,H2);
 const c=Terr.rc,p=cam.position;c.fov=cam.fov;c.aspect=cam.aspect;c.near=cam.near;c.far=cam.far;c.updateProjectionMatrix();
 c.position.set(p.x,-p.y,p.z);const d=cam.getWorldDirection(new V3());d.y=-d.y;c.up.set(0,1,0);c.lookAt(c.position.clone().add(d));c.updateMatrixWorld(true);
 Terr.rm.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
 Terr.w.visible=false;const cl=rend.clippingPlanes,sh=rend.shadowMap.autoUpdate;rend.clippingPlanes=[_pl];rend.shadowMap.autoUpdate=false;Sky.g.position.copy(c.position);Sky.g.updateMatrixWorld(true);
 rend.setRenderTarget(Terr.rt);rend.clear();rend.render(scene,c);rend.setRenderTarget(null);
 Sky.g.position.copy(p);Sky.g.updateMatrixWorld(true);rend.clippingPlanes=cl;rend.shadowMap.autoUpdate=sh;Terr.w.visible=true};
