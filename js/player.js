// ===== Héroe: movimiento, animación, capa, combate =====
const Pl={x:0,y:0,z:60,vx:0,vy:0,vz:0,yaw:.6,on:true,mode:'walk',hp:100,max:100,st:100,stMax:100,lvl:1,xp:0,w:0,ph:0,inv:0,atk:null,roll:0,cd:0,pitch:0};
const In={mx:0,my:0,run:0,atk:0,jump:0,jumpP:0,rollP:0,atkP:0,useP:0,lockP:0,mountP:0,rollH:0};
const Av={};
// objetos que acompañan a cada personaje (armas, capa, alas, estela)
Av.kit=function(Pl,scene){Pl.ws=WP.map(w=>{const m=WP.mesh(w.id);m.visible=false;m.position.set(w.id=='arco'?-.0:-.004,-.045,.03);return m});
 // capa con greca
 const t=capeTex();
 const cw=9,ch=13,g=new THREE.BufferGeometry(),n=cw*ch,uv=[],ix=[];Pl.cp={cw,ch,p:[],o:[],pos:new Float32Array(n*3)};for(let j=0;j<ch;j++)for(let i=0;i<cw;i++){uv.push(i/(cw-1),1-j/(ch-1));Pl.cp.p.push(new V3(0,5000,0));Pl.cp.o.push(new V3());if(j<ch-1&&i<cw-1){const q=j*cw+i;ix.push(q,q+cw,q+1,q+1,q+cw,q+cw+1)}}
 g.setAttribute('position',new THREE.BufferAttribute(Pl.cp.pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);Pl.cp.g=g;Pl.cp.m=new THREE.Mesh(g,patch(new THREE.MeshStandardMaterial({map:t,side:THREE.DoubleSide,roughness:.85}),null,'cape'));Pl.cp.m.castShadow=true;Pl.cp.m.receiveShadow=true;Pl.cp.m.frustumCulled=false;scene.add(Pl.cp.m);Pl.cp.reset=1;
 // ala-delta de plumas
 {const cv=document.createElement('canvas');cv.width=512;cv.height=256;const q=cv.getContext('2d');for(let l=0;l<3;l++)for(let i=0;i<=26;i++){const X=i/26*512,s=(i-13)/13;q.save();q.translate(X,20+l*34);q.rotate(-s*.55);const L=[215,150,95][l]*(1-.25*Math.abs(s));const G2=q.createLinearGradient(0,0,0,L);const pc=[['#0b6a55','#13a07a'],['#a01c2a','#d8482e'],['#d0a23a','#f0d070']][l];G2.addColorStop(0,pc[0]);G2.addColorStop(1,pc[1]);q.fillStyle=G2;q.beginPath();q.ellipse(0,L/2,13,L/2,0,0,7);q.fill();q.strokeStyle='rgba(0,0,0,.35)';q.stroke();q.beginPath();q.moveTo(0,0);q.lineTo(0,L);q.stroke();q.restore()}
  const T=new THREE.CanvasTexture(cv);T.colorSpace=THREE.SRGBColorSpace;const G3=new THREE.PlaneGeometry(3.6,1.7,14,5),p=G3.attributes.position;for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i);p.setXYZ(i,X,.06-X*X*.11+Math.sin((Y+.85)/1.7*3.1)*.12,-Y-Math.abs(X)*.22)}G3.computeVertexNormals();const W3=Pl.wing=new THREE.Mesh(G3,patch(new THREE.MeshStandardMaterial({map:T,side:THREE.DoubleSide,alphaTest:.4,roughness:.7}),null,'cape'));W3.castShadow=true;W3.position.set(0,1.93,.12);W3.visible=false;const bar=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,1.1,6).rotateZ(Math.PI/2),new THREE.MeshStandardMaterial({color:0x6a4122}));bar.position.y=-.02;W3.add(bar)}
 Pl.trail=new Trail(scene)};
// viste a un personaje: cuerpo, traje y tocado
Av.hat={jag:1,agu:1,est:1,mic:1};
Av.dress=function(p,l,out){const o=OUTS.find(q=>q.id==out)||OUTS[0];if(p.rig){for(const m of p.ws)m.removeFromParent();p.wing.removeFromParent();if(p.hatM)p.hatM.removeFromParent();scene.remove(p.rig.g);Gt.free(p.rig)}p.look=l;p.out=o.id;const novia=o.id=='boda'&&l.sx=='f';
 const r=p.rig=Gt.make(l,{col:o.col&&(l.sx=='f'&&o.colf||o.col),fab:o.fab?{...o.fab}:{},falda:novia,mangas:o.id=='boda'||o.id=='niev',sinad:!!o.hat});r.g.scale.setScalar(l.al);scene.add(r.g);for(const m of p.ws){r.b[m===p.ws[1]?'handL':'handR'].add(m)}r.mesh.add(p.wing);
 p.hatM=null;if(o.hat&&Ex.hel[o.hat]){const m=p.hatM=new THREE.Mesh(Ex.hel[o.hat],Av.hm||(Av.hm=bodyMat(CR.hq)));m.scale.setScalar(1.1);m.position.set(0,-1.55*1.1+.0,-.004);m.castShadow=true;r.b.head.add(m);if((o.hat=='jag'||o.hat=='agu')&&r.parts.hair)r.parts.hair.visible=false}
 const cm=p.cp.m.material;if(cm.map)cm.map.dispose();const t=TELA[l.tc];cm.map=capeTex(o.cape||[l.tc==0?'#0d5a63':t,l.tc==0?'#0a4650':t,'#7c1b27','#e2ae45'],o.star);cm.needsUpdate=true;p.cp.m.visible=!novia;p.cp.reset=1};
Pl.init=function(scene){Av.kit(Pl,scene)};
const wpos=(o,v)=>o.localToWorld(v);
Pl.hurt=function(d,fx,fz,k=5){if(Pl.dead||G.state!='play')return false;if(Pl.roll>0){if(!Pl.perf&&Pl.roll>.18){Pl.perf=1;G.slow=1.1;UI.toast('¡Esquive perfecto!');Snd.tone(900,.6,.12,'sine',300,1)}return false}if(Pl.inv>0||Pl.safe&&!G.fight&&!G.mic)return false;
 if(Ex.out=='mic')d*=.75;if(Pl.co)Par.stop();Pl.hp-=d;Pl.inv=.75;G.hurt=1;G.shake=Math.max(G.shake,.25);Snd.play('hurt');const l=Math.hypot(Pl.x-fx,Pl.z-fz)||1;if(!Pl.ride){Pl.vx+=(Pl.x-fx)/l*k;Pl.vz+=(Pl.z-fz)/l*k}FX.burst(Pl.x,Pl.y+1.2,Pl.z,10,[1.2,.2,.1],3,.1,.4);if(Pl.hp<=0)G.die();return true};
Pl.dmg=()=>(1+(Pl.lvl-1)*.1)*(Ex.out=='jag'?1.15:Ex.out=='nahu'?1.1:1)*(1+(Par.near?Par.lv*.02:0))*(1+G.bf('dmg'));
Pl.attack=function(){const w=WP[Pl.w];if(Pl.atk||Pl.cd>0||Pl.mode=='swim'||Pl.mode=='climb'||Pl.mode=='glide'||Pl.roll>0)return;const heavy=w.id=='mazo';if(Pl.st<(heavy?14:5))return;Pl.st-=heavy?16:w.shot?3:5;Pl.stD=.5;
 const T=w.t*(1-.04*(G.up[w.id]||0));Pl.combo=(G.t-(Pl.lastA||0)<.75)?((Pl.combo||0)+1)%3:0;Pl.atk={w,t:0,T,s:Pl.combo,hit:new Set,done:0};
 const tg=G.lock||G.nearest(w.shot?26:w.rng+2.2,w.shot?.5:-.2);if(tg)Pl.yaw=Math.atan2(tg.x-Pl.x,tg.z-Pl.z);else if(w.shot)Pl.yaw=G.cy;if(!w.shot){Snd.play(heavy?'heavy':'swing');if(Pl.on&&!Pl.ride){Pl.vx+=Math.sin(Pl.yaw)*(heavy?1.5:3.2);Pl.vz+=Math.cos(Pl.yaw)*(heavy?1.5:3.2)}}Pl.atk.tg=tg};
const PV=k=>k=='arco'?46:k=='cerb'?52:k=='fuego'?26:24;
Pl.strike=function(a){const w=a.w,up=1+.22*(G.up[w.id]||0),base=w.dmg*up*Pl.dmg();
 if(w.shot){const o=wpos(Pl.rig.b.handR,new V3(0,0,.1));o.set(Pl.x+Math.sin(Pl.yaw)*.6,Pl.y+1.35,Pl.z+Math.cos(Pl.yaw)*.6);let d;if(a.tg&&!a.tg.dead){const h=a.tg.y+(a.tg.hy||1)*a.tg.sc;const v=PV(w.id),q=Math.hypot(a.tg.x-o.x,h-o.y,a.tg.z-o.z)/v;d=new V3(a.tg.x+(a.tg.vx||0)*q-o.x,h-o.y+(w.id=='arco'?q*q*4.5:0),a.tg.z+(a.tg.vz||0)*q-o.z).normalize()}else d=new V3(Math.sin(G.cy)*Math.cos(G.cp),-Math.sin(G.cp)+.07,Math.cos(G.cy)*Math.cos(G.cp)).normalize();
  G.shoot({k:w.id,x:o.x,y:o.y,z:o.z,d,v:PV(w.id),dmg:base,me:1,l:w.id=='chak'?1.9:3});Snd.play(w.id=='fuego'?'fire':w.id=='arco'?'bow':'swing');return}
 const fx=Math.sin(Pl.yaw),fz=Math.cos(Pl.yaw),rng=w.rng*(Pl.ride?1.6:1);for(const e of G.en){if(e.dead||a.hit.has(e))continue;for(const q of e.pts?e.pts():[e]){const dx=q.x-Pl.x,dz=q.z-Pl.z,d=Math.hypot(dx,dz)-e.rad;if(d>rng||Math.abs((q.y+(e.pts?0:e.sc*.8))-(Pl.y+1))>1.6+e.sc*1.1+(Pl.ride?1.2:0))continue;const dot=(dx*fx+dz*fz)/(Math.hypot(dx,dz)||1);if(d>.35&&dot<Math.cos(Math.min(w.arc,TAU)/2)-.12)continue;a.hit.add(e);if(w.id=='guada')Pl.hp=Math.min(Pl.max,Pl.hp+3);if(w.id=='itz')Pl.st=Math.min(Pl.stMax,Pl.st+7);if(w.id=='sol'&&a.s==2&&!a.fg){a.fg=1;G.boom(q.x,q.y+.8,q.z,3,base*.5)}G.hit(e,base*(a.s==2?1.55:1)*(.9+R()*.2),fx,fz,w.id=='mazo'?9:a.s==2?6:3,q);break}}
 // talar y minar
 if(!a.har){for(const s of near(Pl.x+fx*1.2,Pl.z+fz*1.2)){if(s.ore&&!s.off&&Math.hypot(s.x-Pl.x,s.z-Pl.z)-s.r<1.6&&((s.x-Pl.x)*fx+(s.z-Pl.z)*fz)>0){a.har=1;Cu.hit(s.ore,w.id=='pico'?2.5:w.id=='mazo'?2:1);break}const v=s.veg;if(!v||v.dead)continue;const d=Math.hypot(s.x-Pl.x,s.z-Pl.z)-s.r;if(d<1.5&&((s.x-Pl.x)*fx+(s.z-Pl.z)*fz)>0){a.har=1;{const rk=Veg.G[v.k].rock;G.harvest(v,w.id=='mazo'?2:rk?(w.id=='pico'?3:1):w.id=='hacha'?3:1)}break}}}
 if(w.id=='mazo'){const x=Pl.x+fx*1.6,z=Pl.z+fz*1.6,y=groundAt(x,z,Pl.y);G.shake=.5;Snd.play('boom');FX.dust(x,y,z,22,[.6,.5,.38],5,1.2,.5);FX.burst(x,y+.2,z,20,[1.6,.6,.15],6,.13,.6);G.ring(x,y,z,4.2,[1,.6,.3])}};
Pl.jump=function(){if(Pl.mode=='swim')return;if(Pl.on||Pl.coy>0){Pl.vy=8.4;Pl.on=false;Pl.coy=0;Pl.y+=.05;Snd.play('jump');FX.dust(Pl.x,Pl.y,Pl.z,4)}else if(Pl.mode=='climb'){Pl.vy=6.5;Pl.mode='walk';Pl.clT=.35;Pl.st-=10}else if(Pl.mode=='glide')Pl.mode='walk';else if(Pl.st>8&&Pl.y-hAt(Pl.x,Pl.z)>1.6){Pl.mode='glide';Snd.noise(500,.4,.16,'bandpass',.8,900)}};
Pl.move=function(dt){const p=Pl;let ix=In.mx,iy=In.my,il=Math.min(1,Math.hypot(ix,iy));const fx=Math.sin(G.cy),fz=Math.cos(G.cy);let dx=0,dz=0;if(il>.08){const l=Math.hypot(ix,iy);dx=(fx*iy-fz*ix)/l;dz=(fz*iy+fx*ix)/l}else il=0;
 p.inv-=dt;p.cd-=dt;p.coy=(p.on?.12:(p.coy||0)-dt);p.clT=(p.clT||0)-dt;p.stD=(p.stD||0)-dt;p.il=il;
 if(p.ride)return G.rideMove(dt,dx,dz,il);if(p.spin>0){dx*=.6;dz*=.6}
 const gy=groundAt(p.x,p.z,p.y),wd=-hAt(p.x,p.z);
 // nado
 if(wd>1.25&&p.y<-.9&&p.mode!='swim'){if(p.vy<-4)FX.splash(p.x,p.z,26,1.3);Snd.play('splash');p.mode='swim';p.atk=null}
 if(p.mode=='swim'){const sp=(In.run&&p.st>1?5.4:3.3)*il*(Ex.out=='kuk'?1.6:1);p.vx=damp(p.vx,dx*sp,4,dt);p.vz=damp(p.vz,dz*sp,4,dt);const dive=In.rollH,up=In.jump;const tv=dive?-3.2:up?3:p.y<-1.35?(In.dv?0:1.6):0;p.vy=damp(p.vy,tv,4,dt);p.y+=p.vy*dt;if(p.y>-1.2){p.y=damp(p.y,-1.2+Math.sin(G.t*1.8)*.05,5,dt);if(p.vy>0)p.vy=0}const fl=hAt(p.x,p.z)+.25;if(p.y<fl)p.y=fl;p.x+=p.vx*dt;p.z+=p.vz*dt;pushOut(p,.35);if(il)p.yaw+=angDiff(p.yaw,Math.atan2(dx,dz))*(1-Math.exp(-6*dt));p.ph+=dt*(3+4*il);
  if(In.run&&il){p.st-=9*dt;p.stD=.4}p.rT=(p.rT||0)-dt;if(p.y>-1.5&&p.rT<0&&il){p.rT=.45;Terr.ripple(p.x,p.z,.55)}
  if(-hAt(p.x,p.z)<1.1||(In.jumpP&&p.y>-1.5&&-hAt(p.x+p.vx*.6,p.z+p.vz*.6)<1.2)){p.mode='walk';p.y=Math.max(p.y,hAt(p.x,p.z));p.on=true;p.vy=0}regen(dt,.5);return}
 if(In.jumpP)p.jump();
 if(In.rollP&&p.on&&p.st>12&&p.roll<=0){p.roll=.5;p.perf=0;p.st-=14;p.stD=.6;p.atk=null;if(il)p.yaw=Math.atan2(dx,dz);Snd.play('roll');FX.dust(p.x,p.y,p.z,7)}
 if(p.roll>0){p.roll-=dt;const s=8.6*Math.min(1,p.roll/.5+.45);p.vx=Math.sin(p.yaw)*s;p.vz=Math.cos(p.yaw)*s}
 const n=nAt(p.x,p.z),terr=gy-hAt(p.x,p.z)<.02,steep=terr&&n.y<.68&&hAt(p.x,p.z)>-.5;
 // escalar
 if(p.mode=='walk'&&steep&&p.on&&il&&(dx*n.x+dz*n.z)<-.05&&p.st>4&&p.roll<=0&&p.clT<=0){p.mode='climb';p.atk=null}
 if(p.mode=='climb'){const m=il*(In.run?1.55:1)*2.7,k=Math.max(.2,n.y);p.vx=dx*m*k;p.vz=dz*m*k;p.x+=p.vx*dt;p.z+=p.vz*dt;pushOut(p,.35);p.y=hAt(p.x,p.z);p.st-=(il?6.5*(In.run?1.7:1):.6)*dt;p.stD=.4;p.yaw+=angDiff(p.yaw,Math.atan2(-n.x,-n.z))*(1-Math.exp(-9*dt));p.ph+=dt*il*6;p.on=true;p.vy=0;if(n.y>.74||p.st<=0){p.mode='walk';if(p.st<=0){p.clT=1.2;p.st=0}}regen(dt,0);return}
 const spr=In.run&&il>.3&&(p.st>0&&!p.ex||G.calm),sp=p.atk?1.4:(spr?8.4:5.1)*il*(Ex.out=='agu'?1.13:Ex.out=='nahu'?1.08:1)*(1+G.bf('spd'));
 if(p.mode=='glide'){const s=9.5;p.vx=damp(p.vx,dx*s*il+fx*2,1.6,dt);p.vz=damp(p.vz,dz*s*il+fz*2,1.6,dt);const th=(Math.hypot(p.x-VOLC.x,p.z-VOLC.z)<75?5:0);p.vy=damp(p.vy,-1.7+th,5,dt);p.st-=(Ex.out=='agu'?.5:3.4)*dt;p.stD=.3;if(il)p.yaw+=angDiff(p.yaw,Math.atan2(p.vx,p.vz))*(1-Math.exp(-4*dt));if(p.st<=0)p.mode='walk'}
 else if(p.roll<=0){const a=p.on?11:2.6;p.vx=damp(p.vx,dx*sp,a,dt);p.vz=damp(p.vz,dz*sp,a,dt);if(il&&!p.atk){const ty=G.lock&&!spr?Math.atan2(G.lock.x-p.x,G.lock.z-p.z):Math.atan2(dx,dz);p.yaw+=angDiff(p.yaw,ty)*(1-Math.exp(-13*dt))}p.vy-=(p.vy<0?24:19)*dt}
 if(spr&&p.on&&!G.calm){p.st-=7*dt;p.stD=.4;if(p.st<=0)p.ex=1}if(p.st>25)p.ex=0;
 // deslizar en pendientes
 if(p.on&&steep&&p.mode=='walk'){const k=(.68-n.y)*60;p.vx+=n.x*k*dt*3;p.vz+=n.z*k*dt*3}
 const ox=p.x,oz=p.z,oy=p.y;p.x+=p.vx*dt;p.z+=p.vz*dt;p.y+=p.vy*dt;if(p.vy>0){const c=(G.mic==2?Math.min(1e9,Cu.cl(p.x,p.z)):Ca.ceil(p.x,p.z,oy))-1.8;if(p.y>c&&c>=oy-.4){p.y=Math.max(oy,c);p.vy=0}}const B=G.mic?1e5:1520;const rr=Math.hypot(p.x,p.z);if(rr>B){p.x*=B/rr;p.z*=B/rr}pushOut(p,.36);if(G.mic==2)Cu.push(p,.36);
 const wade=clamp(-hAt(p.x,p.z)/1.2,0,1);if(wade>.15){p.x=lerp(p.x,ox,wade*.4);p.z=lerp(p.z,oz,wade*.4)}
 const g=groundAt(p.x,p.z,Math.max(oy,p.y));if(p.y<=g||(p.on&&p.vy<=0&&p.y-g<.55)){if(!p.on){const v=-p.vy;if(v>5){FX.dust(p.x,g,p.z,6);Snd.play('step');p.land=.18}if(v>21&&hAt(p.x,p.z)>-.5)p.hurt((v-20)*5,p.x,p.z,0)}p.y=g;p.vy=0;p.on=true;if(p.mode=='glide')p.mode='walk'}else p.on=false;
 if(p.mode=='walk'&&Math.hypot(p.x-VOLC.x,p.z-VOLC.z)<60&&p.y<Wd.lavaY+.25){p.hurt(14,p.x+Math.sin(p.yaw),p.z+Math.cos(p.yaw),7);p.vy=7;p.on=false;FX.burst(p.x,p.y,p.z,14,[2,.6,.1],4)}
 const v=Math.hypot(p.vx,p.vz);p.spd=v;const op=p.ph;p.ph+=dt*(v<.2?0:lerp(5.2,10.6,clamp(v/8,0,1)));if(p.on&&v>1&&Math.floor(op/Math.PI)!=Math.floor(p.ph/Math.PI)){Snd.play('step');if(wade>.1){FX.splash(p.x,p.z,4,.5)}else if(v>6)FX.dust(p.x,p.y,p.z,1,[.5,.42,.3],.5,.5,.25)}
 regen(dt,1)};
function regen(dt,k){if(G.bf('st'))Pl.st=Pl.stMax;if(Pl.stD<=0)Pl.st=Math.min(Pl.stMax,Pl.st+(Ex.out=='niev'?46:30)*k*dt);Pl.st=clamp(Pl.st,0,Pl.stMax)}
Pl.attackUp=function(dt){const a=Pl.atk;if(In.atkP||In.atk)Pl.attack();if(!a)return;a.t+=dt;const k=a.t/a.T,h=a.w.shot?.55:a.w.id=='mazo'?.55:.34;if(k>=h&&!a.done){a.done=1;Pl.strike(a)}else if(a.done&&!a.w.shot&&k<.62&&a.w.id!='mazo')Pl.strike({...a,har:1});if(k>=1){Pl.atk=null;Pl.lastA=G.t;Pl.cd=a.s==2?.16:.02}};
Pl.pose=dt=>{Pl.mt=G.mount;Pl.gd=G.lock||G.fight;Pl.ck=G.pr.some(q=>q.k=='chak'&&!q.vis);avPose(Pl,dt)};
function avPose(Pl,dt){const p=Pl,r=p.rig,t=G.t,S=Math.sin,c=Math.cos;r.zero();const v=p.spd||0,run=clamp((v-3)/5,0,1),mv=clamp(v/2,0,1),ph=p.ph;let py=0,pit=0,k=15,yo=0,rol=0;const w=WP[p.w];
 const hangR=()=>{r.s('armR',.08,0,.2);r.s('foreR',-.35);r.s('handR',.45);r.s('armL',.05,0,-.2);r.s('foreL',-.25)};
 const fp=p.co&&PO[p.co.a];if(fp&&!fp.ov&&!p.ride&&p.mode=='walk'&&!p.dead&&p.on){[yo,pit,k]=fp(r,p,p.co.t,p.co.s)}
 else if(p.ride&&p.mt&&p.mt.k!='boat'){r.s('legR',-1.05,0,-.75);r.s('legL',-1.05,0,.75);r.s('shinR',1.25);r.s('shinL',1.25);r.s('spine',.12);r.s('armL',-.75,0,-.1);r.s('foreL',-.6);r.s('armR',-.4,0,.12);r.s('foreR',-.7);r.s('handR',.3);const q=p.mt;r.s('chest',.05+.06*S(q.ph*2)*Math.min(1,q.sp/6));r.s('head',-.1)}
 else if(p.mode=='swim'){const d=Math.max(p.il,.0);pit=lerp(.35,1.32,d);if(p.vy<-1)pit=1.9;yo=lerp(-.1,.55,d);r.s('head',-.55*d);if(d>.1){r.s('armR',-1.6-1.5*S(ph),0,-.1);r.s('armL',-1.6+1.5*S(ph),0,.1);r.s('foreR',-.3-.4*Math.max(0,c(ph)));r.s('foreL',-.3+.4*Math.min(0,c(ph)));r.s('legR',S(ph*2)*.35);r.s('legL',-S(ph*2)*.35);r.s('shinR',.25);r.s('shinL',.25);rol=S(ph)*.25}else{r.s('armR',-.5,.4*S(t*2.2),-.7);r.s('armL',-.5,-.4*S(t*2.2),.7);r.s('legR',.3*S(t*3)-.2);r.s('legL',-.3*S(t*3)-.2);r.s('shinR',.5);r.s('shinL',.5)}}
 else if(p.mode=='climb'){const s=S(ph);pit=-.05;r.s('armR',-2.5-.45*s,0,-.12);r.s('armL',-2.5+.45*s,0,.12);r.s('foreR',-.45+.45*s);r.s('foreL',-.45-.45*s);r.s('legR',-.85+.55*s,0,-.3);r.s('legL',-.85-.55*s,0,.3);r.s('shinR',1.35-.4*s);r.s('shinL',1.35+.4*s);r.s('head',-.3);r.s('chest',0,s*.12)}
 else if(p.mode=='glide'){r.s('armR',-2.85,0,-.12);r.s('armL',-2.85,0,.12);r.s('foreR',-.12);r.s('foreL',-.12);const s=S(t*2.2)*.1;r.s('legR',.35+s,0,-.05);r.s('legL',.22-s,0,.05);r.s('shinR',.35);r.s('shinL',.5);r.s('spine',.1);r.s('head',-.2);pit=.12+clamp(v/9,0,1)*.25;k=9}
 else if(p.roll>0){const q=1-p.roll/.5;pit=q*TAU;yo=-.35*S(q*Math.PI);r.s('hips',0);r.s('spine',.6);r.s('chest',.5);r.s('head',.6);for(const s of['R','L']){r.s('leg'+s,-1.7);r.s('shin'+s,2);r.s('arm'+s,-1.1);r.s('fore'+s,-1.5)}k=26}
 else if(!p.on){hangR();const up=p.vy>0;r.s('legR',up?-1.0:-.35,0,-.08);r.s('shinR',up?1.2:.5);r.s('legL',up?.35:-.1,0,.08);r.s('shinL',up?.5:.6);r.s('armR',up?-.7:-.4,0,up?-.3:-1);r.s('armL',up?-.7:-.4,0,up?.3:1);r.s('foreR',-.7);r.s('foreL',-.7);r.s('spine',.12);k=11}
 else if(mv>.05){const A=lerp(.52,.95,run)*mv,q=(L,o)=>{const s=S(ph+o),f=Math.max(0,c(ph+o));r.s('leg'+L,-s*A-.1*run,0,0);r.s('shin'+L,(.12+f*lerp(.75,1.65,run))*mv+Math.max(0,-s)*.35*run);r.s('foot'+L,-.1-s*.25+Math.max(0,-s)*.5*mv)};q('R',0);q('L',Math.PI);
  r.s('armR',S(ph)*A*.75-.1,0,.16);r.s('armL',-S(ph)*A*.85-.05,0,-.16);r.s('foreR',-lerp(.35,1.25,run)-.15*S(ph));r.s('foreL',-lerp(.35,1.35,run)+.15*S(ph));r.s('handR',.35);r.s('hips',.03+.06*run,-S(ph)*.13*mv,0);r.s('spine',.05+.15*run,S(ph)*.1);r.s('chest',.04+.05*run,S(ph)*.2*mv);r.s('head',-.1-.14*run,-S(ph)*.13);yo=-.035*mv+Math.abs(c(ph))*lerp(.03,.085,run)*mv;
  const turn=clamp(angDiff(p.lyaw??p.yaw,p.yaw)/Math.max(dt,.001)*.05,-.28,.28);p.lean=damp(p.lean||0,turn*run,6,dt);rol=-p.lean}
 else{const b=S(t*1.7);r.s('armR',.04+b*.02,0,.17);r.s('foreR',-.28-b*.03);r.s('handR',.5);r.s('armL',.02+b*.02,0,-.17);r.s('foreL',-.2);r.s('chest',b*.02,.05);r.s('spine',.01);r.s('hips',0,.0,.025);r.s('legR',-.05,-.12,-.05);r.s('legL',.05,.18,.06);r.s('shinR',.06);r.s('shinL',.08);r.s('head',b*.01-.02,S(t*.43)*.22);if(p.land>0){p.land-=dt;yo=-.13;r.s('legR',-.6);r.s('legL',-.6);r.s('shinR',1.1);r.s('shinL',1.1)}
  if(p.gd){r.s('legR',.25,-.2,-.12);r.s('legL',-.45,.1,.1);r.s('shinR',.35);r.s('shinL',.5);yo=-.07;r.s('spine',.14);r.s('armR',-.4,0,-.05);r.s('foreR',-1.0);r.s('handR',.2);r.s('armL',-.55,0,-.05);r.s('foreL',-1.1)}}
 if(fp&&fp.ov&&!p.atk&&p.mode=='walk'&&!p.ride)fp(r,p,p.co.t,p.co.s);
 // ataque: sobrescribe torso y brazos
 if(p.spin>0){r.s('armR',0,0,-1.25);r.s('armL',0,0,1.25);r.s('foreR',-.1);r.s('handR',1.2);r.s('legR',.2,0,-.25);r.s('legL',-.3,0,.25);r.s('shinR',.4);r.s('shinL',.5);yo=-.12;k=30}
 const a=p.atk;if(a&&!(p.mode=='swim')){const q=a.t/a.T,id=a.w.id,e=(x)=>smooth(0,1,x);k=34;if(!p.ride&&mv<.3){r.s('legR',.4,0,-.1);r.s('legL',-.6,0,.08);r.s('shinR',.35);r.s('shinL',.6);yo=-.08}
  if(id=='maca'||id=='mazo'||id=='guada'||id=='hacha'||id=='pico'||id=='itz'||id=='sol'){const s=id=='mazo'?3:id=='pico'||id=='hacha'?2:a.s,wd=e(q/.28),sw=e((q-.26)/.24),rc=e((q-.7)/.3);
   if(s==0){r.s('chest',.1,lerp(-.55*wd,.75,sw)*(1-rc*.6));r.s('spine',.12,lerp(-.25*wd,.35,sw));r.s('armR',-.35,lerp(-.7*wd,2.25,sw),lerp(-1.25,-1.0,sw));r.s('foreR',lerp(-.7,-.1,sw));r.s('handR',1.25)}
   else if(s==1){r.s('chest',.1,lerp(.75*wd,-.6,sw)*(1-rc*.6));r.s('spine',.12,lerp(.3*wd,-.3,sw));r.s('armR',-.35,lerp(2.2*wd,-.35,sw),-1.05);r.s('foreR',lerp(-1.0,-.1,sw));r.s('handR',1.25)}
   else{r.s('chest',lerp(-.28*wd,.4,sw),lerp(-.3,.2,sw));r.s('spine',lerp(-.12*wd,.3,sw));r.s('armR',lerp(-2.95*wd,-.45,sw),0,.12);r.s('foreR',lerp(-.9*wd,-.1,sw));r.s('handR',lerp(.2,1.1,sw));if(s==3){r.s('armL',lerp(-2.8*wd,-.6,sw),0,.25);r.s('foreL',lerp(-.9*wd,-.35,sw))}if(!p.ride)yo=lerp(.02,-.16,sw)}}
  else if(id=='lanza'){const o=e(q/.3),s=e((q-.28)/.12)*(1-e((q-.62)/.38));r.s('chest',.08,lerp(-.5*o,.45,s));r.s('armR',lerp(.75*o,-1.45,s),0,.2);r.s('foreR',lerp(-1.75*o,-.12,s));r.s('handR',lerp(1.0*o,1.5,s));r.s('armL',-.9,0,.1);r.s('foreL',-.6)}
  else if(id=='arco'){const o=e(q/.25),d=e((q-.2)/.32),rl=q>.55?1:0;r.s('chest',0,-.95*o);r.s('head',0,.85*o);r.s('armL',-1.55*o,.95*o,-.3*o);r.s('foreL',-.05);r.s('handL',1.55*o);r.s('armR',-1.45*o,-.5*o,.25);r.s('foreR',lerp(-.9,-2.25,d)*(rl?.8:1))}
  else if(id=='cerb'){const o=e(q/.2)*(1-e((q-.75)/.25));r.s('armR',-1.55*o,-.45*o,.2);r.s('foreR',-1.5*o);r.s('handR',1.45*o);r.s('armL',-1.35*o,.5*o,-.15);r.s('foreL',-.9*o);r.s('head',-.05)}
  else if(id=='chak'){const o=e(q/.45),s=e((q-.45)/.18);r.s('chest',.1,lerp(-.8*o,.7,s));r.s('armR',-.3,lerp(-.8*o,2,s),-1.15);r.s('foreR',lerp(-1.1,-.05,s));r.s('handR',1)}
  else{const o=e(q/.45),s=e((q-.45)/.15);r.s('chest',lerp(-.15*o,.22,s),lerp(-.35*o,.3,s));r.s('armR',lerp(-2.5*o,-1.35,s),0,.12);r.s('foreR',lerp(-.9*o,-.1,s));r.s('handR',lerp(.9,1.1,s));r.s('armL',-.9,0,.1);r.s('foreL',-.5)}}
 if(p.dead){r.zero();pit=-1.45;yo=-.75;r.s('armR',-.3,0,-.7);r.s('armL',-.3,0,.7);r.s('shinR',.5);k=5}
 const sway=clamp(v*.05,0,.45);r.s('h1',-.25-sway*.9+S(t*2.1)*.04-pit*.0,S(ph)*.1*mv);r.s('h2',.12-sway*.6+S(t*2.1-.7)*.06,S(ph-.6)*.14*mv);r.s('h3',.1-sway*.4+S(t*2.1-1.4)*.08,S(ph-1.2)*.18*mv);
 r.apply(dt,k);if(p.mode=='glide'){r.b.armR.rotation.x=r.b.armL.rotation.x=-2.95}p.pit=p.roll>0?pit:damp((p.pit||0)%TAU,pit,10,dt);p.yo=damp(p.yo||0,yo,18,dt);p.lyaw=p.yaw;
 const g=r.g;g.rotation.order='YXZ';g.rotation.set(0,p.yaw,0);r.mesh.rotation.order='YXZ';r.mesh.rotation.set(p.pit,0,rol);const py0=.95;r.mesh.position.set(0,p.yo+py0-py0*Math.cos(p.pit)+(p.roll>0?-.32*Math.sin((1-p.roll/.5)*Math.PI):0),-py0*Math.sin(p.pit));g.position.set(p.x,p.y,p.z);
 r.mesh.material.u.uHit.value=damp(r.mesh.material.u.uHit.value,0,9,dt);if(p.inv>.6)r.mesh.material.u.uHit.value=.5;
 p.wing.visible=p.mode=='glide';p.ws.forEach((m,i)=>m.visible=i==p.w&&p.mode!='swim'&&p.mode!='climb'&&p.mode!='glide'&&!(WP[i].id=='chak'&&p.ck));p.ws[p.w].rotation.x=w.id=='arco'?0:w.id=='lanza'&&!a?-.6:.1;
 g.updateMatrixWorld(true);const m=p.ws[p.w],on=p.spin>0||a&&!a.w.shot&&a.t/a.T>.24&&a.t/a.T<.66;p.trail.u.c.value.setHex(w.col).multiplyScalar(.9);p.trail.up(m.localToWorld(m.bas.clone()),m.localToWorld(m.tip.clone()),on);if(fp)p.ws.forEach(m=>m.visible=false);if(p.cp.m.visible)avCape(p,dt)}
const _a=new V3(),_b=new V3(),_c=new V3();
function avCape(Pl,dt){const C=Pl.cp,{cw,ch,p,o}=C,b=Pl.rig.b,rest=.92/(ch-1);const ax=[];for(let i=0;i<cw;i++){const u=i/(cw-1)*2-1;ax.push(b.chest.localToWorld(new V3(u*.175,.205-.03*u*u,-.075+.055*u*u)))}
 const hip=b.hips.getWorldPosition(_a).clone(),che=b.chest.getWorldPosition(_b).clone(),nk=b.neck.getWorldPosition(new V3());const bk=new V3(0,0,-1).transformDirection(b.chest.matrixWorld);
 if(C.reset||!(p[0].distanceTo(ax[0])<=3)||!(p[cw*ch-1].distanceTo(ax[0])<4)){C.reset=0;for(let j=0;j<ch;j++)for(let i=0;i<cw;i++){const q=p[j*cw+i];q.copy(ax[i]).addScaledVector(bk,.05*j*.4);q.y-=rest*j;o[j*cw+i].copy(q)}}
 const st=2,h=Math.min(dt,.033)/st,t=G.t,W2=U.uWind.value,sw=Pl.mode=='swim';const legs=['legR','shinR','legL','shinL'].map(k=>b[k].getWorldPosition(new V3())),ft=['footR','footL'].map(k=>b[k].getWorldPosition(new V3()));const caps=[[hip,nk,.175],[legs[0],legs[1],.125],[legs[1],ft[0],.1],[legs[2],legs[3],.125],[legs[3],ft[1],.1]];const gr=groundAt(Pl.x,Pl.z,Pl.y);
 for(let s=0;s<st;s++){for(let i=cw;i<cw*ch;i++){const q=p[i],l=o[i],j=i/cw|0;const vx=(q.x-l.x)*(sw?.9:.975),vy=(q.y-l.y)*(sw?.9:.975),vz=(q.z-l.z)*(sw?.9:.975);l.copy(q);const g=Math.sin(t*3.1+q.x*2+j*.5)+Math.sin(t*5.3+q.z*3+j*.35)*.6;q.x+=vx+(1.5*W2*(1+g*.6)+bk.x*1.3)*h*h;q.y+=vy-(sw?1:8.5)*h*h+g*.5*h*h;q.z+=vz+(.8*W2*(1+g*.6)+bk.z*1.3)*h*h}
  for(let it=0;it<5;it++){for(let i=0;i<cw;i++)p[i].copy(ax[i]);for(let j=1;j<ch;j++)for(let i=0;i<cw;i++){const q=p[j*cw+i],u=p[(j-1)*cw+i];_c.subVectors(q,u);let l=_c.length()||1e-4,d=(l-rest)/l;if(j==1)q.addScaledVector(_c,-d);else{q.addScaledVector(_c,-d*.6);u.addScaledVector(_c,d*.4)}if(i){const w=p[j*cw+i-1],r=.35/(cw-1)*(1+j/ch*.95);_c.subVectors(q,w);l=_c.length()||1e-4;d=(l-r)/l*.5;q.addScaledVector(_c,-d);w.addScaledVector(_c,d)}}
   if(it%2==0)for(let i=cw;i<cw*ch;i++){const q=p[i];for(const[A,B,r]of caps){const X=B.x-A.x,Y=B.y-A.y,Z=B.z-A.z,k=clamp(((q.x-A.x)*X+(q.y-A.y)*Y+(q.z-A.z)*Z)/(X*X+Y*Y+Z*Z||1),0,1),dx=q.x-A.x-X*k,dy=q.y-A.y-Y*k,dz=q.z-A.z-Z*k,d=Math.hypot(dx,dy,dz);if(d<r){const f=(r-d)/(d||1e-3);q.x+=dx*f;q.y+=dy*f;q.z+=dz*f;const e=(q.x-A.x-X*k)*bk.x+(q.z-A.z-Z*k)*bk.z;if(e<0){q.x+=bk.x*.01;q.z+=bk.z*.01}}}if(q.y<gr+.03)q.y=gr+.03}}}
 for(let i=0;i<cw*ch;i++){C.pos[i*3]=p[i].x;C.pos[i*3+1]=p[i].y;C.pos[i*3+2]=p[i].z}C.g.attributes.position.needsUpdate=true;C.g.computeVertexNormals()}
// ---------- posturas de pareja ----------
const PO={
 abrazo(r,p,t,s){const b=Math.sin(t*1.3)*.03,u=p.look.sx=='f'?.35:0;r.s('armR',-1.15-u,0,.32);r.s('armL',-1.05-u,0,-.32);r.s('foreR',-.25,0,.95);r.s('foreL',-.25,0,-.95);r.s('spine',.05);r.s('chest',.05,b);r.s('head',.16,s?.3:-.3,s?.22:-.22);r.s('legR',-.03);r.s('legL',.05);return[0,0,6]},
 beso(r,p,t,s){const e=smooth(0,.8,t);PO.abrazo(r,p,t,s);r.s('spine',.05+.04*e);r.s('head',.10*e,0,(s?.24:-.24)*e);return[0,0,6]},
 baile(r,p,t,s){const w=Math.sin(t*3.4),q=Math.cos(t*3.4);r.s('armR',-1.0,0,s?-.75:.25);r.s('foreR',-.45,0,s?0:.55);r.s('armL',-1.0,0,s?-.25:.75);r.s('foreL',-.45,0,s?-.55:0);r.s('hips',0,0,w*.07);r.s('chest',0,0,-w*.07);r.s('head',.02,0,w*.08);r.s('legR',-.28*Math.max(0,w));r.s('shinR',.55*Math.max(0,w));r.s('legL',-.28*Math.max(0,-w));r.s('shinL',.55*Math.max(0,-w));return[-.02+.03*Math.abs(q),0,12]},
 sentar(r,p,t,s){r.s('legR',-1.5,0,-.1);r.s('legL',-1.62,0,.12);r.s('shinR',.75);r.s('shinL',1.15);r.s('footR',.2);r.s('footL',.2);r.s('spine',.16);r.s('chest',.05+Math.sin(t*1.2)*.015);r.s('armR',.42,0,-.25);r.s('foreR',-.12);r.s('armL',-.72,0,.1);r.s('foreL',-.5);r.s('head',-.32,0,s==null?0:s?.2:-.2);return[-.83,0,7]},
 saluda(r,p,t){r.s('armR',-.3,0,-2.3);r.s('foreR',0,0,-.35+Math.sin(t*9)*.4);r.s('armL',.04,0,-.17);r.s('foreL',-.25);r.s('head',0,0,Math.sin(t*3)*.07);return[0,0,12]},
 ramo(r,p,t){r.s('legR',-1.5);r.s('shinR',1.5);r.s('legL',.22);r.s('shinL',1.45);r.s('armR',-1.35,0,.1);r.s('foreR',-.35);r.s('armL',-.3,0,-.1);r.s('foreL',-1.0,0,-.4);r.s('head',-.25);return[-.44,0,8]},
 mano(r,p,t,s){const b=s?'R':'L',k=s?-1:1;r.s('arm'+b,-.12+Math.sin(p.ph)*.12,0,.30*k);r.s('fore'+b,-.18)},
 cargar(r,p){r.s('armR',-.75,0,.12);r.s('foreR',-1.75);r.s('armL',-.75,0,-.12);r.s('foreL',-1.75)}};
PO.mano.ov=PO.cargar.ov=1;
