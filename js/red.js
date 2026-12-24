// ===== Dos jugadores por enlace: conexión, estado compartido y el personaje de tu pareja =====
const SEDE='zelxica.maucasares8.workers.dev';
const Net={on:0,ws:null,code:'',role:0,t:0,te:0,tt:0,want:'',inv:0,tries:0,full:0};
const LOC=/^(localhost|127\.)/.test(location.hostname);
Net.host=()=>LOC?(window.__sala||'ws://localhost:8124'):location.hostname.endsWith('.workers.dev')?'wss://'+location.host:'wss://'+SEDE;
Net.can=()=>LOC||!/claude/.test(location.hostname)&&location.protocol!='blob:'&&location.origin!='null';
Net.link=c=>(Net.can()?location.origin+location.pathname:'https://'+SEDE+'/')+'?sala='+c;
Net.newCode=()=>{let c='';try{c=localStorage.zelxica_sala||''}catch(e){}if(!/^[a-z0-9]{8}$/.test(c)){const a=new Uint8Array(8);crypto.getRandomValues(a);c=[...a].map(v=>'abcdefghjkmnpqrstuvwxyz23456789'[v%31]).join('')}try{localStorage.zelxica_sala=c}catch(e){}return c};
{const m=/[?&]sala=([a-z0-9]{8})\b/.exec(location.search);if(m){Net.want=m[1];Net.inv=1}}
Net.cid=(()=>{let c='';try{c=sessionStorage.zelxica_cid||'';if(!c){c=Math.random().toString(36).slice(2,12);sessionStorage.zelxica_cid=c}}catch(e){c=Math.random().toString(36).slice(2,12)}return c})();
Net.join=function(code){Net.code=code;Net.want=code;if(!Net.can()){UI.toast('Aquí no se permite la conexión. Abran juntos el enlace de la pestaña Pareja');return}Net.close();let w;if(Net.sinWS>1||window.__nows)w=Net.poll(code);else try{w=new WebSocket(`${Net.host()}/sala/${code}?c=${Net.cid}`)}catch(e){return Net.retry()}Net.ws=w;
 w.onopen=()=>{if(Net.ws!==w)return;w.ab=1;Net.on=1;Net.tries=0;Net.full=0};
 w.onmessage=e=>{if(Net.ws!==w)return;let m;try{m=JSON.parse(e.data)}catch(x){return}if(!Array.isArray(m))return;try{Net.got(m)}catch(x){console.error('red',m[0],x)}};
 w.onclose=e=>{if(Net.ws!==w)return;if(!w.ab&&!w.po)Net.sinWS=(Net.sinWS||0)+1;Net.on=0;Net.ws=null;Re.off();if(e.code==4001){Net.full=1;UI.toast('Esa partida ya tiene a dos personas');return}if(e.code==4002)return;Net.retry()}};
// respaldo para redes que bloquean la conexión continua: intercambia mensajes por peticiones cortas
Net.poll=code=>{const w={po:1,readyState:0,bufferedAmount:0,q:[],send(m){const k=m.slice(0,4);if(k=='["s"'||k=='["e"'||k=='["."')w.q=w.q.filter(o=>o.slice(0,4)!=k);w.q.push(m)},close(){w.readyState=3;w.fin=1}},url=Net.host().replace(/^ws/,'http')+`/sala/${code}/p?c=${Net.cid}`;let mal=0;const go=async()=>{while(!w.fin){const t=performance.now(),q=w.q;w.q=[];try{const r=await fetch(url,{method:'POST',body:JSON.stringify(q)});if(!r.ok)throw 0;const j=await r.json();mal=0;if(w.fin)break;if(!w.readyState){w.readyState=1;w.onopen&&w.onopen()}if(j.c){w.fin=1;w.readyState=3;w.onclose&&w.onclose({code:j.c});break}for(const m of j.m)w.onmessage&&w.onmessage({data:m})}catch(e){if(++mal>5){w.fin=1;w.readyState=3;w.onclose&&w.onclose({code:1006});break}}await new Promise(r=>setTimeout(r,Math.max(20,(Re.here?120:700)-(performance.now()-t))))}};setTimeout(go,0);return w};
Net.retry=()=>{if(!Net.want)return;clearTimeout(Net.rt);Net.rt=setTimeout(()=>{if(Net.want&&!Net.on)Net.join(Net.want)},Math.min(15e3,800*1.7**Net.tries++))};
Net.close=()=>{const w=Net.ws;Net.ws=null;Net.on=0;if(w)try{w.close()}catch(e){}};
Net.leave=()=>{Net.want='';clearTimeout(Net.rt);Net.close();Re.off()};
Net.raw=m=>{if(Net.on&&Net.ws&&Net.ws.readyState==1&&Net.ws.bufferedAmount<2e5)Net.ws.send(JSON.stringify(m))};
Net.ev=(k,...a)=>{if(Re.here)Net.raw([k,...a])};
Net.hello=r=>Net.raw(['hola',r,{nm:Pl.look.nm,look:Pl.look,out:Ex.out,lvl:Pl.lvl,clear:G.clear.map(v=>v?1:0),fam:Fam.data(),h:Sky.h,dn:Sky.dayN}]);
Net.time=()=>Net.ev('hora',+Sky.h.toFixed(3),Sky.dayN,Sky.fast||1,+Ex.rain.toFixed(2),Ex.wx=='rain'||Ex.wr?1:0);
Net.shot=o=>Net.ev('tiro',o.k,+o.x.toFixed(2),+o.y.toFixed(2),+o.z.toFixed(2),+o.d.x.toFixed(3),+o.d.y.toFixed(3),+o.d.z.toFixed(3),o.v,o.me?0:Math.round(o.dmg),o.me?1:0,o.l,o.g||0);
const r2=v=>Math.round(v*100)/100;
Net.state=()=>{const p=Pl,m=p.ride?G.mount:0,k=m?m.k:0,pt=G.pet&&G.pl.find(q=>q.id==G.pet);return[r2(p.x),r2(p.y),r2(p.z),r2(p.yaw),p.mode,r2(p.ph%1e4),r2(p.spd||0),r2(p.vy||0),p.on?1:0,r2(p.roll),p.atk?r2(p.atk.t):-1,p.atk?p.atk.s:0,p.w,Math.ceil(p.hp),p.max,k,k=='serp'?[...m.P[0].toArray().map(r2),...m.dir.toArray().map(r2)]:0,p.co?[p.co.a,p.co.s?1:0]:0,p.dead?1:0,G.mic?1:0,Mic.f,G.fight&&!G.fight.rem?G.fight.i:-1,G.fight?G.fight.w:0,pt?[pt.id,r2(pt.x),r2(pt.y),r2(pt.z),r2(pt.yaw)]:0,G.pets.rhino?[r2(G.rh.x),r2(G.rh.y),r2(G.rh.z),r2(G.rh.yaw),r2(G.rh.sp)]:0,p.spin>0?r2(p.spin):0,r2(p.il||0),p.lvl,Ex.boatOwn&&k=='boat'?[r2(m.x),r2(m.z),r2(m.yaw),r2(m.sp)]:0,Math.round(Ex.fury),p.ck?1:0]};
const ES=['idle','chase','wind','swing','dive','stag','spec','rise','orbit','aim','low'];
Net.up=function(dt){if(!Net.on)return;Net.t-=dt;Net.te-=dt;Net.tt-=dt;if(Net.t<0){Net.t=1/15;Net.raw(Re.here?['s',Net.state()]:['.'])}
 if(!Re.here)return;if(Net.te<0){Net.te=.09;const L=[];for(const e of G.en){if(e.net||e.gone||e.dead)continue;if(!e.sent){e.sent=1;Net.raw(['sp',e.id,e.k,r2(e.sc),e.name,e.boss?1:0,Math.round(e.max),e.mat||0,e.pts?e.s.n:0])}const s=e.pts?e.s.P[0]:e;L.push([e.id,r2(s.x),r2(s.y),r2(s.z),r2(e.yaw||0),ES.indexOf(e.st),r2(e.t),r2(e.T||1),e.mv||0,Math.ceil(e.hp),e.pts?e.dir.toArray().map(r2):0])}if(L.length||Net.le){Net.raw(['e',L]);Net.le=L.length}}
 if(Net.tt<0){Net.tt=4;if(Net.role==0)Net.time()}Re.up(dt)};
// ---------- mensajes ----------
Net.got=function(m){const[k,...a]=m;Re.seen=performance.now();const h=Net.H[k];if(k=='sala'){Net.role=a[0]?1:0;if(a[1]>1)Net.hello(1);return}if(k=='adios'){Re.off(1);return}if(k!='hola'&&!Re.here){if(k=='s')Net.hello(1);return}if(h)h(...a)};
const num=(v,a=-1e5,b=1e5)=>clamp(+v||0,a,b);
Net.H={
 hola(r,d){if(!d||typeof d!='object')return;const nuevo=!Re.here;Re.here=1;Re.setLook(fixLook(d.look),String(d.out||'base'));Re.nm=Re.look.nm||'Tu pareja';Re.lvl=num(d.lvl,1,999);if(Net.role==1&&nuevo){Sky.h=num(d.h,0,24);Sky.dayN=num(d.dn,0,1e6)}
  if(Array.isArray(d.clear))d.clear.forEach((v,i)=>{if(v&&i<8&&!G.clear[i])Net.share(i)});Fam.merge(d.fam);G.stats();for(const e of G.en)if(!e.net)e.sent=0;if(r)Net.hello(0);if(nuevo){UI.toast(Re.nm+' está contigo');Snd.play('tame');if(UI.open=='amor')UI.render()}Net.tt=0},
 s(v){Re.take(v)},
 out(o){Re.setLook(Re.look,String(o))},look(l){Re.setLook(fixLook(l),Re.out);Re.nm=Re.look.nm||'Tu pareja'},
 sp(id,k,sc,name,b,max,mat,n){if(G.en.some(e=>e.net&&e.id==id))return;let e;if(k=='serp'){const s=new Serp('fire',22,1.55);s.put(SHRINES[4].x,250,SHRINES[4].z);e={k,n:'',name:String(name),s,x:0,y:0,z:0,sc:1,rad:1.35,hy:0,xp:400,boss:['x'],dir:new V3(0,1,0),nd:new V3(0,1,0),a:0};e.pts=()=>s.P;G.en.push(e)}else{if(!EK[k])return;e=G.spawn(k,Re.x,Re.z,{mat:mat||undefined,net:1});e.sc=num(sc,.2,8);e.rig.g.scale.setScalar(e.sc);e.rad=EK[k].rad*e.sc/EK[k].sc;e.boss=b?['x']:0;e.name=String(name)}e.net=1;e.id=id;e.max=e.hp=num(max,1,1e6);e.nx=e.x;e.ny=e.y;e.nz=e.z;e.nw=0;e.fresh=1;e.amb=0},
 e(L){const S=new Set;for(const q of L){S.add(q[0]);const e=G.en.find(e=>e.net&&e.id==q[0]);if(!e||e.dead)continue;[e.nx,e.ny,e.nz,e.nw]=[num(q[1]),num(q[2]),num(q[3]),num(q[4])];if(e.fresh||Math.hypot(e.nx-e.x,e.nz-e.z)>14){e.fresh=0;if(e.pts)e.s.put(e.nx,e.ny,e.nz);else{e.x=e.nx;e.y=e.ny;e.z=e.nz}}const st=ES[q[5]]||'idle';if(st=='swing'&&e.st!='swing'&&!e.pts)Snd.play('swing');e.st=st;e.t=num(q[6]);e.T=num(q[7],.01,99);e.mv=q[8];e.hp=num(q[9],0,1e6);if(q[10]&&e.nd)e.nd.set(...q[10].map(v=>num(v,-1,1)))}for(const e of G.en)if(e.net&&!e.dead&&!S.has(e.id))e.gone=1},
 hit(id,d,fx,fz,kb){const e=G.en.find(e=>!e.net&&e.id==id);if(e)G.hit(e,num(d,0,5e4),num(fx,-1,1),num(fz,-1,1),num(kb,0,20),0,1)},
 kl(id){const e=G.en.find(e=>e.net&&e.id==id);if(e&&!e.dead)G.kill(e)},
 hurt(d,x,z,k){Pl.hurt(num(d,0,900),num(x),num(z),num(k,0,20))},
 tiro(k,x,y,z,dx,dy,dz,v,dmg,mio,l,g){if(G.pr.length<60)G.shoot({rem:1,vis:mio?1:0,me:mio?1:0,k:String(k),x:num(x),y:num(y),z:num(z),d:new V3(num(dx),num(dy),num(dz)),v:num(v,1,90),dmg:num(dmg,0,900),l:num(l,0,6),g:num(g,0,20)})},
 wv(x,y,z,d){G.wave(num(x),num(y),num(z),num(d,0,900),1)},
 vk(x,z){for(const s of near(num(x),num(z)))if(s.veg&&!s.veg.dead&&Math.hypot(s.veg.x-x,s.veg.z-z)<.4){Veg.kill(s.veg);FX.dust(x,s.veg.y+.5,z,12,[.4,.42,.3],3,1.3,.5);break}},
 ch(i){const c=Wd.chests.find(c=>c.i==i);if(c&&!c.open){c.open=true;const e=Net.ev;Net.ev=()=>{};c.open=false;G.openChest(c);Net.ev=e}},
 win(i){i=num(i,0,7)|0;if(G.fight&&G.fight.rem)G.fight=null;SHRINES[i].fire=0;if(!G.clear[i]){if(Par.near)G.win(i);else{Net.share(i);UI.toast(Re.nm+' recuperó: '+SHRINES[i].name)}}else UI.banner('Lo lograron juntos',SHRINES[i].name);Fam.love(12)},
 mf(f){if(G.mic&&Mic.rem){Mic.f=num(f,0,9)|0;Mic.done();Fam.love(5)}},
 q(id){if(QS[id]&&Ex.q[id]!=2){Ex.q[id]=2;const e=Net.ev;Net.ev=()=>{};const r=QS[id].r();Net.ev=e;G.xp(45);Snd.play('win');UI.toast(`${Re.nm} completó "${QS[id].t}". ${r}`);G.save()}},
 hora(h,d,f,r,w){h=num(h,0,24);if(Math.abs(angDiff(h/24*TAU,Sky.h/24*TAU))>.02)Sky.h=h;Sky.dayN=num(d,0,1e7)|0;Sky.fast=num(f,1,60);if(Net.role==1&&Ex.wx=='auto'){Ex.wr=!!w;Ex.wt=30}},
 say(t){Par.say(Re,String(t).slice(0,80))},say2(t){if(!Par.near)UI.toast(`${Re.nm} ${String(t).slice(0,60)}`)},
 down(){UI.toast(`${Re.nm} cayó. ¡Levántalo!`.replace('Levántalo',Re.look.sx=='f'?'Levántala':'Levántalo'));Snd.play('hurt')},
 rev(){if(Pl.dead){Pl.dead=0;Pl.down=0;Pl.hp=Pl.max*.5;Pl.inv=2.5;Snd.play('win');Par.hearts(Pl,14);UI.toast(Re.nm+' te levantó');Fam.love(6)}},
 ask(a,x){Par.asked(String(a),x)},ok(a,x){Par.accepted(String(a),x)},no(a){UI.toast(Re.nm+' prefiere que sea en otro momento');Par.wait=null},
 fin(){Par.stop(1)},gift(k,n){n=num(n,1,50)|0;if(k in G.inv){G.inv[k]+=n;Par.hearts(Pl,10);Snd.play('tame');UI.toast(`${Re.nm} te regaló ${n} ${MATN[k].toLowerCase()}`);Fam.love(3)}},
 ramo(){Par.hearts(Pl,26);Snd.play('tame');UI.toast(Re.nm+' te regaló un ramo de cempasúchil');Fam.love(6)},
 duo(x,z){Par.boom(num(x),num(z))},fam(d){Fam.merge(d)},kc(i,w){const q=Fam.L[i];if(q)q.on=w==1?Re:w==2?Pl:null}};
Net.share=i=>{G.clear[i]=1;const rw=['arco','mazo','chak','fuego'][i];if(rw)G.own[rw]=1;else if(i==4)G.pets.serp=1;else Ex.outs[['niev','kuk','nahu'][i-5]]=1;G.stats();UI.hot()};
// ---------- el otro personaje ----------
const Re={here:0,act:0,x:0,y:0,z:0,yaw:0,nm:'Tu pareja',hp:100,max:100,fi:-1,d:1e9,co:null,atk:null,roll:0,spd:0,ph:0,mode:'walk',w:0,on:true};
Re.init=()=>{};
Re.setLook=function(l,out){if(!Re.kit){Re.kit=1;Av.kit(Re,scene)}Av.dress(Re,l,OUTS.some(o=>o.id==out)?out:'base');Re.rig.g.visible=!!Re.act;Re.cp.m.visible=!!Re.act};
Re.take=function(v){if(!Array.isArray(v)||v.length<28)return;const f=!Re.act;Re.tx=num(v[0]);Re.ty=num(v[1]);Re.tz=num(v[2]);Re.tw=num(v[3]);const dm=v[4];Re.mode=['walk','swim','climb','glide'].includes(dm)?dm:'walk';Re.tp=num(v[5]);Re.spd=num(v[6],0,40);Re.vy=num(v[7]);Re.on=!!v[8];Re.roll=num(v[9],0,1);Re.w=num(v[12],0,6)|0;if(v[10]>=0){if(!Re.atk||v[10]<Re.atk.t-.12||Re.atk.w!==WP[Re.w]){Re.atk={w:WP[Re.w],t:num(v[10],0,3),T:WP[Re.w].t,s:v[11]|0};if(!Re.atk.w.shot&&Par.near)Snd.play('swing')}}else Re.atk=null;Re.hp=num(v[13]);Re.max=num(v[14],1);Re.rk=v[15];Re.rd=v[16];Re.co=v[17]&&PO[v[17][0]]?(Re.co&&Re.co.a==v[17][0]?Re.co:{a:v[17][0],t:0,s:v[17][1]}):null;Re.dead=!!v[18];Re.mic=v[19]?1:0;Re.mf=v[20]|0;Re.fi=v[21]|0;Re.fw=v[22]|0;Re.pt=v[23];Re.rs=v[24];Re.spin=num(v[25],0,2);Re.il=num(v[26],0,1);Re.lvl=v[27]|0;Re.bt=v[28];Re.fury=v[29]|0;Re.ck=!!v[30];Re.gd=Re.fi>=0;if(f||Math.hypot(Re.tx-Re.x,Re.tz-Re.z)>25){Re.x=Re.tx;Re.y=Re.ty;Re.z=Re.tz;Re.yaw=Re.tw;Re.cp.reset=1}if(f){Re.act=1;Re.rig.g.visible=true;Re.cp.m.visible=!(Re.out=='boda'&&Re.look.sx=='f')}};
Re.off=function(msg){if(Re.here&&msg)UI.toast(Re.nm+' salió de la partida');Re.here=0;Re.act=0;Re.fi=-1;Re.mic=0;Re.d=1e9;Par.near=0;if(Par.wait)Par.wait=null;if(Pl.co)Par.stop(1);if(Pl.ride&&G.mount&&G.mount.k=='pax'){Pl.ride=null;Pl.on=false}for(const e of G.en)if(e.net)e.gone=1;for(const k of['r2','pr'])if(Re[k])Re[k].r.g.visible=false;if(Re.sq)Re.sq.g.visible=false;if(Re.rig){Re.rig.g.visible=false;Re.cp.m.visible=false;Re.ws.forEach(m=>m.visible=false)}if(UI.open=='amor')UI.render()};
Re.hurt=(d,x,z,k=5)=>{Net.ev('hurt',Math.round(d),r2(x),r2(z),k);return true};
Re.up=function(dt){if(!Re.act)return;if(performance.now()-Re.seen>9e3){Re.act=0;Re.off();Re.here=0;UI.toast('Se perdió la señal de '+Re.nm);return}const q=1-Math.exp(-13*dt),p=Re;p.x+=(p.tx-p.x)*q;p.y+=(p.ty-p.y)*q;p.z+=(p.tz-p.z)*q;p.yaw+=angDiff(p.yaw,p.tw)*q;const v=p.spd;p.ph+=dt*(p.mode=='swim'?3+4*p.il:v<.2?0:lerp(5.2,10.6,clamp(v/8,0,1)));const er=p.tp-p.ph;p.ph+=Math.abs(er)>6?er:er*(1-Math.exp(-5*dt));if(p.atk){p.atk.t+=dt;if(p.atk.t>=p.atk.T)p.atk.t=p.atk.T}if(p.roll>0)p.roll=Math.max(.01,p.roll-dt);if(p.co)p.co.t+=dt;p.inv=0;p.d=Math.hypot(p.x-Pl.x,p.z-Pl.z);
 // monturas y mascota del otro jugador
 const rid=p.rk;p.ride=rid?1:null;if(p.rs||rid=='rhino'){const m=p.r2||(p.r2={r:CR.make('rhino'),k:'rhino',ph:0,on:1,x:0,z:0,y:0,yaw:0,sp:0});if(!m.in){m.in=1;scene.add(m.r.g)}const s=p.rs||[0,0,0,0,0],k=Math.hypot(s[0]-m.x,s[2]-m.z)>20?1:q;m.x+=(num(s[0])-m.x)*k;m.y+=(num(s[1])-m.y)*k;m.z+=(num(s[2])-m.z)*k;m.yaw+=angDiff(m.yaw,num(s[3]))*k;m.sp=num(s[4],0,30);rhPose(m,dt,rid=='rhino',Pl);if(rid=='rhino'){p.y=m.sy;p.x=m.x;p.z=m.z}}
 if(rid=='serp'&&p.rd){let s=p.sq;if(!s){s=p.sq=new Serp('quet',18,1);s.dir=new V3(0,0,1);s.k='serp'}if(!s.g.visible||!s.P.length||s.P[0].distanceTo(_a.set(num(p.rd[0]),num(p.rd[1]),num(p.rd[2])))>60)s.put(num(p.rd[0]),num(p.rd[1]),num(p.rd[2]));s.g.visible=true;const h=s.P[0];h.x+=(p.rd[0]-h.x)*q;h.y+=(p.rd[1]-h.y)*q;h.z+=(p.rd[2]-h.z)*q;s.dir.lerp(_a.set(num(p.rd[3],-1,1),num(p.rd[4],-1,1),num(p.rd[5],-1,1)),q).normalize();s.up(s.dir);const o=s.P[1];p.x=o.x;p.y=o.y-.28;p.z=o.z}else if(p.sq)p.sq.g.visible=false;
 if(rid=='boat'&&p.bt){const b=Ex.boat;if(!(Pl.ride&&G.mount==b)){b.x+=(num(p.bt[0])-b.x)*q;b.z+=(num(p.bt[1])-b.z)*q;b.yaw+=angDiff(b.yaw,num(p.bt[2]))*q;b.sp=num(p.bt[3],0,20);p.x=b.x-Math.sin(b.yaw)*1.6;p.z=b.z-Math.cos(b.yaw)*1.6;p.y=Ex.bt.position.y+.42}}
 p.mt=rid=='rhino'?p.r2:rid=='serp'?p.sq:rid=='boat'?Ex.boat:rid=='pax'?(Pl.ride&&G.mount.k!='boat'?G.mount:{k:'boat'}):null;
 {const t=p.pt;for(const id in p.pets||{})p.pets[id].r.g.visible=!!t&&t[0]==id;if(t){const D=PETS.find(q=>q.id==t[0]);if(D){p.pets=p.pets||{};let e=p.pets[D.id];if(!e){e=p.pets[D.id]={...D,r:CR.make(D.k),rem:1,x:t[1],y:t[2],z:t[3],yaw:0,vx:0,vz:0,ph:0};e.r.g.scale.setScalar(D.sc);scene.add(e.r.g)}const x=e.x,z=e.z;e.x+=(num(t[1])-e.x)*q;e.y+=(num(t[2])-e.y)*q;e.z+=(num(t[3])-e.z)*q;e.yaw+=angDiff(e.yaw,num(t[4]))*q;const i=1/Math.max(dt,.004);e.vx=damp(e.vx,(e.x-x)*i,8,dt);e.vz=damp(e.vz,(e.z-z)*i,8,dt);petPose(e,dt)}}}
 p.rig.g.visible=p.d<260;if(p.rig.g.visible)avPose(p,dt);
 if(p.fi>=0&&!G.fight&&!G.mic&&!p.mic){const s=SHRINES[p.fi];if(s&&Math.hypot(Pl.x-s.x,Pl.z-s.z)<88){G.fight={i:p.fi,s,w:p.fw,rem:1,t:0};s.fire=1;UI.banner(s.name,'Peleen juntos')}}};
