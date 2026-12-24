// ===== Cielo: atmósfera, nubes, Vía Láctea, estrellas reales, Luna y planetas =====
// Observador: lat 19.8° N, lon -98.95° (entre la Ciudad de México y Hidalgo)
const LAT=19.8*Math.PI/180, LON=-98.95, D2R=Math.PI/180;
const GLSL_SKY=`uniform vec3 uZen,uHor,uSunCol,uLightDir;uniform float uTime,uCloud,uNight,uFlash;uniform sampler2D uNoise;
#ifndef USE_FOG
uniform vec3 uSunDir,uFogSun;
#endif
vec3 skyBase(vec3 d){float y=max(d.y,0.);float s=max(dot(d,uSunDir),0.);
 vec3 c=mix(uHor,uZen,1.-exp(-y*4.2));c=mix(c,uZen*.62,smoothstep(.35,1.,y));
 float low=exp(-y*5.);
 c+=uFogSun*(pow(s,5.)*.55*low+pow(s,40.)*.6+pow(s,350.)*1.6);
 return c;}
vec2 cloudD(vec3 d,float lod){vec2 p=d.xz/(d.y+.13)*.055;p+=vec2(uTime*.00042,uTime*.00017);
 float a=textureLod(uNoise,p,lod).r*.62+textureLod(uNoise,p*3.1+.3,lod).r*.26+textureLod(uNoise,p*8.7-uTime*.0007,lod).g*.12;
 float th=1.-uCloud;return vec2(smoothstep(th-.02,th+.24,a),a);}
vec4 clouds(vec3 d){if(d.y<.005)return vec4(0);vec2 c=cloudD(d,0.);if(c.x<.003)return vec4(0);
 float l=cloudD(normalize(d+uLightDir*.09),1.).x;float thick=c.x;float sh=exp(-l*1.7)*(1.-.35*thick);
 float s=max(dot(d,uSunDir),0.);vec3 amb=mix(uHor,uZen,.45)*.95+.012;
 vec3 col=amb+uSunCol*(.34*sh+.5*pow(s,9.)*(1.-thick*.75));
 col+=uFlash*vec3(.8,.9,1.2)*thick;
 float a=thick*smoothstep(.005,.13,d.y)*.94;return vec4(col,a);}`;
const Sky={h:17.4,day0:0,dayN:0,gaze:false,rate:24/900};
{const n=new Date();Sky.day0=Date.UTC(n.getFullYear(),n.getMonth(),n.getDate(),6)/864e5+2440587.5} // medianoche en CDMX (UTC-6)
Sky.jd=()=>Sky.day0+Sky.dayN+Sky.h/24;
// --- astronomía de baja precisión (sobra para verse a simple vista) ---
const rev=x=>((x%360)+360)%360;
function sunLon(d){const g=rev(357.529+.98560028*d)*D2R;return rev(280.459+.98564736*d+1.915*Math.sin(g)+.02*Math.sin(2*g))}
function eclToEq(l,b){l*=D2R;b*=D2R;const e=23.439*D2R,x=Math.cos(b)*Math.cos(l),y=Math.cos(b)*Math.sin(l),z=Math.sin(b);return new V3(x,y*Math.cos(e)-z*Math.sin(e),y*Math.sin(e)+z*Math.cos(e))}
function moonEq(d){const L=218.316+13.176396*d,M=(134.963+13.064993*d)*D2R,F=(93.272+13.22935*d)*D2R,D=(297.85+12.190749*d)*D2R,Ms=(357.529+.98560028*d)*D2R;
 return eclToEq(L+6.289*Math.sin(M)+1.274*Math.sin(2*D-M)+.658*Math.sin(2*D)+.214*Math.sin(2*M)-.186*Math.sin(Ms),5.128*Math.sin(F)+.28*Math.sin(M+F))}
// elementos keplerianos J2000: a,e,i,L,ϖ,Ω y movimiento diario de L
const PL=[['Venus',.7233,.0068,3.395,181.98,131.56,76.68,1.60213,-4.2,[1,.97,.86]],['Marte',1.5237,.0934,1.85,-4.553,-23.94,49.56,.524033,.6,[1,.58,.34]],['Júpiter',5.2029,.0484,1.304,34.396,14.728,100.47,.0830912,-2.3,[1,.9,.75]],['Saturno',9.5367,.0539,2.486,49.954,92.599,113.66,.0334597,.6,[1,.88,.62]]];
function helio(p,d){const [,a,e,i,L,w,O,n]=p,M=rev(L+n*d-w)*D2R;let E=M;for(let k=0;k<6;k++)E=M+e*Math.sin(E);const x=a*(Math.cos(E)-e),y=a*Math.sqrt(1-e*e)*Math.sin(E),v=Math.atan2(y,x),r=Math.hypot(x,y),u=v+(w-O)*D2R,o=O*D2R,I=i*D2R;
 return new V3(r*(Math.cos(o)*Math.cos(u)-Math.sin(o)*Math.sin(u)*Math.cos(I)),r*(Math.sin(o)*Math.cos(u)+Math.cos(o)*Math.sin(u)*Math.cos(I)),r*Math.sin(u)*Math.sin(I))}
function planetEq(p,d){const g=(357.529+.98560028*d)*D2R,r=1.00014-.01671*Math.cos(g),s=sunLon(d)*D2R,h=helio(p,d);h.x+=r*Math.cos(s);h.y+=r*Math.sin(s);return eclToEq(Math.atan2(h.y,h.x)/D2R,Math.atan2(h.z,Math.hypot(h.x,h.y))/D2R)}
const eqVec=(ra,de)=>new V3(Math.cos(de*D2R)*Math.cos(ra*D2R),Math.cos(de*D2R)*Math.sin(ra*D2R),Math.sin(de*D2R));
// matriz ecuatorial -> mundo (x=este, y=arriba, z=sur)
function eqMatrix(jd,m){const d=jd-2451545,t=rev(280.46061837+360.98564736629*d+LON)*D2R,s=Math.sin(LAT),c=Math.cos(LAT),S=Math.sin(t),K=Math.cos(t);
 return m.set(-S,K,0,0, c*K,c*S,s,0, s*K,s*S,-c,0, 0,0,0,1)}
const bvCol=bv=>{const t=clamp(bv,-.3,1.8);return t<0?[.62,.75,1]:t<.4?[lerp(.72,.97,t/.4),lerp(.82,.96,t/.4),1]:t<.8?[1,lerp(.96,.88,(t-.4)/.4),lerp(1,.7,(t-.4)/.4)]:[1,lerp(.86,.58,(t-.8)),lerp(.66,.26,(t-.8))]};
Sky.init=function(scene,rend,far){
 const T=Sky,g=T.g=new THREE.Group();T.eq=new THREE.Matrix4();T.RAD=far*.94;scene.add(g);
 T.dome=new THREE.Mesh(new THREE.SphereGeometry(far*.97,40,24),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{...U,uEqI:{value:new THREE.Matrix3()},uMW:{value:1}},
 vertexShader:`varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:GLSL_SKY+`varying vec3 vD;uniform mat3 uEqI;uniform float uMW,uBow;
 vec3 bow(float a){a=clamp(a,0.,1.);return max(vec3(0),vec3(1.-abs(a-.85)*3.2,1.-abs(a-.52)*3.4,1.-abs(a-.2)*3.4));}
 vec3 milky(vec3 d){vec3 e=uEqI*d;
  vec3 g=vec3(dot(e,vec3(-.0548755,-.8734371,-.4838350)),dot(e,vec3(.4941095,-.4448296,.7469822)),dot(e,vec3(-.8676661,-.1980764,.4559838)));
  float b=asin(clamp(g.z,-1.,1.)),l=atan(g.y,g.x);vec3 q=g*.9;
  vec2 lb=vec2(l,b)*.1591549;float n1=textureLod(uNoise,lb*2.,0.).r,n2=textureLod(uNoise,lb*5.+vec2(.4,.1)+n1*.06,0.).r,n3=textureLod(uNoise,lb*14.+.2,0.).g;
  float c=cos(l)*.5+.5,bul=pow(c,3.);float w=.13+.10*bul+.06*(n1-.5);
  float band=exp(-pow(abs(b+.03*(n1-.5))/w,1.7));
  float dust=smoothstep(.42,.72,n2*.55+n1*.45+.05*n3)*exp(-pow((b-.012)/(.055+.05*bul),2.))*(.35+.65*c);
  float fine=.55+.75*n2*n3*1.7;
  vec3 col=mix(vec3(.42,.52,.80),vec3(1.,.80,.56),bul*.85+.1*n1);
  float mic=pow(textureLod(uNoise,lb*vec2(34.,34.),0.).a,9.)*2.6*(.4+n3);return (col*band*fine*fine*(.24+.85*bul)*1.15+col*mic*band*(.5+bul))*(1.-.9*dust)+vec3(.9,.22,.34)*band*pow(n2*n1,6.)*.7*n3;}
 void main(){vec3 d=normalize(vD);vec3 c=skyBase(d);
  if(d.y<0.)c=mix(c,uHor*.8,smoothstep(0.,-.2,d.y));
  if(uNight>.01&&d.y>-.05)c+=milky(d)*uNight*uMW*.155*smoothstep(-.02,.34,d.y);
  float s=dot(d,uSunDir);c+=uSunCol*smoothstep(.99972,.99985,s)*14.*step(-.02,d.y);
  vec4 cl=clouds(d);c=mix(c,cl.rgb,cl.a);
  if(uBow>.01&&d.y>-.02){float g=degrees(acos(clamp(-s,-1.,1.)));float A=(g-40.2)/2.2,B=(53.-g)/3.;if(A>0.&&A<1.)c+=bow(A)*sin(A*3.1416)*uBow*uSunCol*.085;if(B>0.&&B<1.)c+=bow(B)*sin(B*3.1416)*uBow*uSunCol*.028;c+=uBow*.018*uSunCol*step(g,40.2);}
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`}));T.dome.renderOrder=-10;T.dome.frustumCulled=false;g.add(T.dome);
 // --- estrellas del catálogo ---
 const n=STARS.length,p=new Float32Array(n*3),c=new Float32Array(n*3),m=new Float32Array(n);
 STARS.forEach((s,i)=>{const v=eqVec(s[0],s[1]);p.set([v.x,v.y,v.z],i*3);c.set(bvCol(s[3]),i*3);m[i]=s[2]});
 const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(p,3));sg.setAttribute('color',new THREE.BufferAttribute(c,3));sg.setAttribute('mag',new THREE.BufferAttribute(m,1));
 T.starU={...U,uPx:{value:1},uRad:{value:T.RAD},uLim:{value:6.2},uStar:{value:1}};
 const starMat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:T.starU,
 vertexShader:GLSL_SKY+`attribute vec3 color;attribute float mag;uniform float uPx,uRad,uLim,uStar;varying vec3 vC;varying float vB;
 void main(){vec3 d=normalize((modelMatrix*vec4(position,0.)).xyz);
  float ext=.18/max(d.y+.03,.04);float mm=mag+min(ext,5.)-.18;
  float fl=pow(10.,-.4*(mm-1.));float vis=smoothstep(uLim+.4,uLim-.9,mm);
  float tw=1.+(.16+.45*exp(-d.y*5.))*sin(uTime*(5.+fract(position.x*91.)*7.)+position.y*400.)*sin(uTime*3.1+position.z*300.);
  float cl=d.y>0.?1.-cloudD(d,2.).x*.96:0.;
  float I=pow(fl,.46)*2.3*tw*vis*cl*uNight*uStar;
  float sz=clamp(2.4+4.4*pow(fl,.36),2.6,22.)*uPx;vC=color*(I<.0?0.:1.);vB=clamp(I,0.,6.);
  gl_PointSize=sz;vec4 q=projectionMatrix*viewMatrix*vec4(cameraPosition+d*uRad,1.);gl_Position=vB<.004?vec4(2,2,2,1):q;}`,
 fragmentShader:`varying vec3 vC;varying float vB;void main(){vec2 u=gl_PointCoord*2.-1.;float r=length(u);if(r>1.)discard;
  float a=exp(-r*r*9.)*1.7+exp(-r*3.6)*.22*min(vB,2.)*(1.-r);
  float sp=max(0.,1.-abs(u.x)*14.)*max(0.,1.-abs(u.y))+max(0.,1.-abs(u.y)*14.)*max(0.,1.-abs(u.x));a+=sp*.16*smoothstep(1.2,3.,vB)*(1.-r);
  gl_FragColor=vec4(mix(vC,vec3(1),exp(-r*r*14.)*.45)*a*vB,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`});
 T.eqG=new THREE.Group();T.eqG.matrixAutoUpdate=false;g.add(T.eqG);
 T.stars=new THREE.Points(sg,starMat);T.stars.frustumCulled=false;T.stars.renderOrder=-8;T.eqG.add(T.stars);
 // planetas: mismos puntos, se recalculan con la fecha
 const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(12),3));pg.setAttribute('color',new THREE.BufferAttribute(new Float32Array(PL.flatMap(q=>q[9])),3));pg.setAttribute('mag',new THREE.BufferAttribute(new Float32Array(PL.map(q=>q[8])),1));
 T.planets=new THREE.Points(pg,starMat);T.planets.frustumCulled=false;T.planets.renderOrder=-8;T.eqG.add(T.planets);
 // constelaciones
 const lp=[];for(const f of CON_LINES)for(const l of f)for(let i=0;i<l.length-1;i++){const a=eqVec(...l[i]),b=eqVec(...l[i+1]),e=b.clone().sub(a),k=Math.min(.25,.018/e.length());a.addScaledVector(e,k);b.addScaledVector(e,-k);lp.push(...a.multiplyScalar(T.RAD).toArray(),...b.multiplyScalar(T.RAD).toArray())}
 const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.Float32BufferAttribute(lp,3));
 T.lines=new THREE.LineSegments(lg,new THREE.LineBasicMaterial({color:0x7fb4ff,transparent:true,opacity:0,depthWrite:false,fog:false,blending:THREE.AdditiveBlending}));T.lines.frustumCulled=false;T.lines.renderOrder=-9;T.eqG.add(T.lines);
 // Luna con su fase real y el conejo de la leyenda mexica
 T.moon=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{...U,uL:{value:new V3(0,0,1)},uDim:{value:1}},
 vertexShader:`varying vec2 vU;varying vec3 vD;void main(){vU=uv*2.-1.;vec4 w=modelMatrix*vec4(position,1.);vD=normalize(w.xyz-cameraPosition);gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:GLSL_SKY+`varying vec2 vU;varying vec3 vD;uniform vec3 uL;uniform float uDim;
 float el(vec2 p,vec2 c,vec2 r,float a){p-=c;p=vec2(p.x*cos(a)+p.y*sin(a),-p.x*sin(a)+p.y*cos(a))/r;return smoothstep(1.25,.75,length(p));}
 void main(){vec2 u=vU*1.9;float r=length(u);float cl=1.-clouds(normalize(vD)).a*.93;
  if(r>1.){float h=exp(-(r-1.)*5.)*.1*(1.-smoothstep(1.4,1.9,r));gl_FragColor=vec4(vec3(.7,.8,1.)*uDim*cl,h*cl);}
  else{vec3 n=vec3(u,sqrt(1.-r*r));float li=smoothstep(-.03,.25,dot(n,uL));
  float m=max(max(el(u,vec2(.18,-.1),vec2(.34,.25),.4),el(u,vec2(.36,.28),vec2(.2,.17),0.)),max(el(u,vec2(.6,.55),vec2(.09,.27),-.45),el(u,vec2(.36,.68),vec2(.08,.25),-.1)));
  m=max(m,max(el(u,vec2(-.3,-.18),vec2(.36,.26),-.3),el(u,vec2(-.55,.12),vec2(.15,.25),.2)));
  float nn=textureLod(uNoise,u*.32+.2,0.).r;m*=.75+.5*nn;
  vec3 c=mix(vec3(1.,.97,.9),vec3(.47,.48,.52),clamp(m,0.,1.)*.75)*(.72+.5*nn);
  c*=li*1.5+.022;float e=smoothstep(1.,.965,r);gl_FragColor=vec4(c*uDim,e*cl*max(li,.0+uNight*.55));}
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`}));T.moon.renderOrder=-7;T.moon.frustumCulled=false;g.add(T.moon);
 // meteoros
 T.met=new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute([0,0,0,0,0,0,0,0,0],3)).setAttribute('color',new THREE.Float32BufferAttribute([1.6,1.8,2.2,0,0,0,0,0,0],3)),new THREE.MeshBasicMaterial({vertexColors:true,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false,side:THREE.DoubleSide}));T.met.frustumCulled=false;T.met.visible=false;T.met.renderOrder=-7;g.add(T.met);T.metT=6;
 T.sunW=new V3();T.moonW=new V3();T.lastAstro=-1};
// paleta según altura del Sol (grados)
const KEY=[ // alt, cenit, horizonte, luz, resplandor, hemi cielo, hemi suelo, intensidad hemi, exposición
[-90,[.0022,.0042,.0125],[.0075,.0125,.026],[.30,.42,.78],[0,0,0],[.10,.16,.34],[.03,.04,.06],.62,1.5],
[-14,[.0025,.005,.016],[.010,.017,.036],[.30,.42,.78],[0,0,0],[.10,.16,.34],[.03,.04,.06],.62,1.5],
[-7,[.013,.028,.088],[.17,.10,.115],[.30,.38,.7],[.20,.07,.03],[.22,.24,.42],[.07,.06,.08],.75,1.35],
[-1,[.045,.095,.25],[.66,.33,.19],[1.3,.42,.12],[.95,.32,.07],[.46,.42,.58],[.16,.12,.11],.95,1.12],
[5,[.075,.18,.44],[.80,.52,.32],[2.9,1.35,.52],[1.05,.47,.13],[.60,.62,.80],[.24,.19,.14],1.1,1.02],
[16,[.075,.22,.60],[.62,.62,.62],[3.7,2.75,1.75],[.62,.42,.20],[.62,.76,1.],[.30,.26,.18],1.2,.95],
[45,[.055,.19,.62],[.44,.60,.80],[3.9,3.45,2.85],[.34,.29,.2],[.60,.78,1.06],[.32,.30,.20],1.25,.9],
[90,[.05,.18,.6],[.42,.59,.80],[4,3.6,3.05],[.3,.27,.2],[.60,.78,1.06],[.32,.30,.20],1.25,.9]];
Sky.pal=a=>{let i=0;while(i<KEY.length-2&&a>KEY[i+1][0])i++;const A=KEY[i],B=KEY[i+1],t=clamp((a-A[0])/(B[0]-A[0]),0,1);return A.map((x,k)=>k==0?a:Array.isArray(x)?x.map((q,j)=>lerp(q,B[k][j],t)):lerp(x,B[k],t))};
const _m3=new THREE.Matrix3(),_v1=new V3(),_v2=new V3(),_v3=new V3();
Sky.update=function(dt,cam,sun,hemi,fog){const T=Sky;T.h+=dt*T.rate*(T.fast||1);if(T.h>=24){T.h-=24;T.dayN++}
 const jd=T.jd(),d=jd-2451545;eqMatrix(jd,T.eq);T.eqG.matrix.copy(T.eq);T.eqG.matrixWorldNeedsUpdate=true;
 T.dome.material.uniforms.uEqI.value.setFromMatrix4(T.eq).transpose();
 T.sunEq=eclToEq(sunLon(d),0);T.sunW.copy(T.sunEq).transformDirection(T.eq);
 T.moonW.copy(moonEq(d)).transformDirection(T.eq);
 if(Math.abs(jd-T.lastAstro)>.02){T.lastAstro=jd;const a=T.planets.geometry.attributes.position;T.plEq=PL.map((p,i)=>{const v=planetEq(p,d);a.setXYZ(i,v.x,v.y,v.z);return v});a.needsUpdate=true}
 const alt=Math.asin(clamp(T.sunW.y,-1,1))/D2R,k=T.pal(alt);T.alt=alt;
 const night=smooth(-4,-13,alt),phase=(1-T.sunW.dot(T.moonW))/2;T.night=night;T.phase=phase;
 const city=0,moonUp=smooth(-.02,.2,T.moonW.y)*phase;
 U.uSunDir.value.copy(T.sunW);U.uZen.value.fromArray(k[1]);U.uHor.value.fromArray(k[2]);U.uSunCol.value.fromArray(k[3]);U.uFogSun.value.fromArray(k[4]);U.uNight.value=smooth(-3,-12,alt);
 {const r=U.uRain.value,gr=(a,m)=>{const v=a.value,l=(v.r*.3+v.g*.5+v.b*.2)*m;v.r=lerp(v.r,l,r*.85);v.g=lerp(v.g,l*1.03,r*.85);v.b=lerp(v.b,l*1.1,r*.85)};if(r>0){gr(U.uZen,1.15);gr(U.uHor,.72);U.uFogSun.value.multiplyScalar(1-r*.92);U.uSunCol.value.multiplyScalar(1-r*.75)}}
 if(night>0){const g=night*(city*.9+moonUp*.05);U.uHor.value.r+=.085*night*city+moonUp*night*.01;U.uHor.value.g+=.058*night*city+moonUp*night*.014;U.uHor.value.b+=.04*night*city+moonUp*night*.022;U.uZen.value.r+=.011*city*night;U.uZen.value.g+=.010*city*night;U.uZen.value.b+=.012*city*night+.006*moonUp*night}
 T.starU.uLim.value=damp(T.starU.uLim.value,6.45-moonUp*.35,3,dt);T.dome.material.uniforms.uMW.value=damp(T.dome.material.uniforms.uMW.value,(1-moonUp*.3)*(T.gaze?2.1:1.5),3,dt);
 T.starU.uStar.value=damp(T.starU.uStar.value,T.gaze?1.5:1.05,3,dt);
 // luz principal: Sol de día, Luna de noche
 const day=smooth(-2.5,3,alt);T.day=day;
 if(alt>-3){T.L=T.sunW;sun.color.fromArray(k[3]).multiplyScalar(day)}
 else{T.L=T.moonW.y>.12?T.moonW:_v3.set(.35,.8,-.45).normalize();const s=smooth(-4,-9,alt)*(T.moonW.y>.12?.35+.75*phase:.3);sun.color.setRGB(.34,.46,.78).multiplyScalar(s)}
 sun.color.multiplyScalar(1-U.uRain.value*.8);U.uLightDir.value.copy(T.L);if(U.uLightDir.value.y<.1){U.uLightDir.value.y=.1;U.uLightDir.value.normalize()}
 sun.intensity=3.1;hemi.color.fromArray(k[5]);hemi.groundColor.fromArray(k[6]);hemi.intensity=k[7]*2.7*(1+.35*moonUp*night);
 T.expo=k[8];fog.color.copy(U.uHor.value).lerp(U.uZen.value,.22).multiplyScalar(.92);
 T.g.position.copy(cam.position);
 T.moon.position.copy(T.moonW).multiplyScalar(T.RAD*.98);T.moon.visible=T.moonW.y>-.08;
 {const s=T.RAD*.066*(T.gaze?.6:1);T.moon.scale.set(s,s,s);_v1.set(T.eq.elements[8],T.eq.elements[9],T.eq.elements[10]);_v2.copy(T.moonW).negate();T.moon.up.copy(_v1);T.moon.lookAt(cam.position);
  T.moon.updateMatrixWorld(true);_m3.setFromMatrix4(T.moon.matrixWorld);const e=_m3.elements,l=T.moon.material.uniforms.uL.value,S=T.sunW;
  l.set(S.x*e[0]+S.y*e[1]+S.z*e[2],S.x*e[3]+S.y*e[4]+S.z*e[5],S.x*e[6]+S.y*e[7]+S.z*e[8]).normalize();T.moon.material.uniforms.uDim.value=lerp(.55,1.5,night)}
 T.lines.material.opacity=damp(T.lines.material.opacity,T.gaze&&!T.noL?.34*night:0,4,dt);T.lines.visible=T.lines.material.opacity>.01;
 // estrellas fugaces
 T.metT-=dt;if(T.metT<0&&night>.5){T.metT=T.gaze?4+R()*7:9+R()*22;const a=R()*TAU,h=.35+R()*.7;T.m0=new V3(Math.cos(a)*Math.cos(h),Math.sin(h),Math.sin(a)*Math.cos(h));T.m1=new V3(R()-.5,-.35-R()*.3,R()-.5).normalize();T.mt=0}
 if(T.m0&&T.mt<1){T.mt+=dt*1.5;const q=T.met.geometry.attributes.position,A=T.m0.clone().addScaledVector(T.m1,T.mt*.38),B=T.m0.clone().addScaledVector(T.m1,Math.max(0,T.mt*.38-.17)),s=T.m1.clone().cross(T.m0).normalize().multiplyScalar(.0022);
  A.multiplyScalar(T.RAD*.95);B.multiplyScalar(T.RAD*.95);s.multiplyScalar(T.RAD);q.setXYZ(0,A.x,A.y,A.z);q.setXYZ(1,B.x+s.x,B.y+s.y,B.z+s.z);q.setXYZ(2,B.x-s.x,B.y-s.y,B.z-s.z);q.needsUpdate=true;T.met.visible=true;T.met.material.opacity=Math.sin(Math.min(1,T.mt)*Math.PI)*night}else T.met.visible=false;

 const mic=G.mic?1:0;T.stars.visible=T.planets.visible=!mic;if(mic){const f=Mic.f/9,h=U.uHor.value,z=U.uZen.value;h.setRGB(lerp(.045,.2,f),lerp(.06,.025,f),lerp(.13,.07,f));z.setRGB(.012,.006,.03);U.uSunCol.value.setRGB(.5,.3,.8);U.uFogSun.value.setRGB(0,0,0);sun.color.setRGB(.62,.5,1.15);hemi.color.setRGB(.34,.26,.62);hemi.groundColor.setRGB(.2,.08,.16);hemi.intensity=1.9;fog.color.copy(h).multiplyScalar(.8);T.expo=1.35;T.moon.visible=false;T.met.visible=false;T.dome.material.uniforms.uMW.value=0;U.uSunDir.value.set(0,-1,0);U.uLightDir.value.set(.3,.85,-.42).normalize();if(G.mic==2){h.setRGB(.02,.03,.035);fog.color.setRGB(.012,.02,.024);sun.color.setRGB(.05,.07,.09);hemi.color.setRGB(.30,.42,.46);hemi.groundColor.setRGB(.20,.16,.12);hemi.intensity=1.15;T.expo=1.5}}
};
// reflejos del cielo para metal, jade y obsidiana
const Env={mats:new Set(),t:0,tex:null};
Env.up=function(rend,dt){Env.t-=dt;if(Env.t>0&&Env.tex)return;Env.t=5;if(!Env.pm){Env.pm=new THREE.PMREMGenerator(rend);Env.s=new THREE.Scene();const m=new THREE.Mesh(new THREE.SphereGeometry(20,24,16),Sky.dome.material);Env.s.add(m);const g=new THREE.Mesh(new THREE.CircleGeometry(19,20).rotateX(-Math.PI/2),Env.gm=new THREE.MeshBasicMaterial({color:0x222818,fog:false}));g.position.y=-1.5;Env.s.add(g)}const h=U.uHor.value,k=.12+.25*(Sky.day||0);Env.gm.color.setRGB(h.r*k,h.g*k*1.1,h.b*k*.7);const o=Env.rt;Env.rt=Env.pm.fromScene(Env.s,.02,.1,60);Env.tex=Env.rt.texture;for(const m of Env.mats)m.envMap=Env.tex;if(o)o.dispose()};
// texto para el modo observatorio
Sky.phaseName=()=>{const d=Sky.jd()-2451545,l=rev(218.316+13.176396*d-sunLon(d));return ['Luna nueva','Luna creciente','Cuarto creciente','Gibosa creciente','Luna llena','Gibosa menguante','Cuarto menguante','Luna menguante'][Math.round(l/45)%8]};
