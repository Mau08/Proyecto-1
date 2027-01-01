/* Motor de conversación sin internet: lee las pláticas, entiende lo que ella dice y decide cómo sigue. No toca la pantalla. */
{
const norm=s=>s.toLowerCase().replace(/[’`]/g,"'").normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9' ]+/g,' ').replace(/\s+/g,' ').trim();
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const glos=s=>s.split('|').map(x=>{const [en,...es]=x.split('=');return{en:en.trim(),es:es.join('=').trim()}}).filter(w=>w.es);
function leer(txt,porTipo){
  const out=[];let c=null,n=null;
  for(let ln of txt.split('\n')){ ln=ln.trim(); if(!ln) continue;
    const k=ln.slice(0,2), v=ln.slice(2).trim();
    if(ln.startsWith('== ')||ln.startsWith('## ')){const a=ln.slice(3).split('|').map(x=>x.trim());c={id:a[0],charla:ln[0]==='#',tit:a[1],sub:a[2],resto:a.slice(3),nodos:[],versos:[],parrafos:[],ideas:[],glos:[]};n=null;out.push(c);continue}
    if(k[0]==='>'){n={say:v,re:'',me:'',br:[],def:[],ini:[],pal:[],mod:''};c.nodos.push(n);continue}
    if(k[0]===':'&&!n){c.intro=v;continue}
    if(k[0]==='&'){c.fin=v;continue}
    if(k[0]==='/'){if(ln==='//'||ln==='/')c.versos.push('');else c.versos.push(v);continue}
    if(k[0]==='.'){c.parrafos.push(v);continue}
    if(k[0]==='='){c.idea=v;continue}
    if(k[0]==='%'){if(n)n.pal=glos(v);else c.glos=glos(v);continue}
    if(k[0]==='*'&&!n){const i=v.lastIndexOf('=');c.ideas.push({k:v.slice(0,i).split(',').map(norm),es:v.slice(i+1).trim()});continue}
    if(!n) continue;
    if(k[0]==='~')n.re=v; else if(k[0]==='@')n.me=v; else if(k[0]==='!')n.mod=v;
    else if(k[0]==='+')n.ini=v.split('|').map(x=>x.trim());
    else if(k[0]==='*')n.def=v.split(' / ');
    else if(k[0]==='?'){const i=v.indexOf(' : ');n.br.push({k:v.slice(0,i).split(',').map(norm).filter(Boolean),r:v.slice(i+3).trim()})}
  }
  return out;
}
const has=(t,k)=>new RegExp('(^| )'+esc(k)+'( |$)').test(t);
/* si dice "I don't like…" las claves positivas como like/love no cuentan */
const neg=(t,k)=>new RegExp("(don't|didn't|not|never|no|doesn't|isn't|wasn't)( \\w+){0,2} "+esc(k)+'( |$)').test(t);
const ACK=["I like that.","That makes sense.","Fair enough.","Ha, I can picture it.","Okay, I see what you mean.","I hadn't thought of it that way.","Right, I get it.","That says a lot about you, in a good way."];
const NUDGE=["Tell me a bit more. Why?","Go on, I'm curious.","Can you give me an example?","What makes you say that?","And how did that feel?"];
const NOSE=["No rush. Start with \"I guess\" and see where it goes.","That's okay. Just say the first thing that comes to mind.","Take your time. Describe it with easy words, and I'll help you find the right one."];
/* refleja el adjetivo que ella usó: lo que hace que la plática se sienta escuchada */
const REF={funny:"Funny how? What's the part that makes you laugh?",tired:"Tired in a good way, or do you really need a break?",sad:"Sad in a beautiful way, or just sad?",boring:"What would make it less boring?",bored:"What do you usually do when you're bored?",romantic:"What makes something romantic for you, really?",beautiful:"Beautiful, okay. What detail do you remember most?",difficult:"What's the hardest part, exactly?",hard:"What's the hardest part, exactly?",scary:"Do you enjoy being scared, a little?",scared:"What helps you when you feel scared?",nervous:"What goes through your mind when you get nervous?",happy:"What does that kind of happy feel like?",interesting:"Interesting is a big word. What caught your attention?",weird:"Good weird or bad weird?",strange:"Good strange or bad strange?",crazy:"Crazy good, or just crazy?",stressful:"How do you deal with that stress?",stressed:"What's stressing you out the most?",jealous:"Do you think a little jealousy is normal?",kind:"Who taught you to value kindness?",smart:"How can you tell when someone is smart?",quiet:"Do you need a lot of quiet time?",lonely:"What's the difference between being alone and being lonely, for you?",proud:"Did you tell anyone about it?",angry:"How do other people know when you're angry?",expensive:"Was it worth the money, though?",delicious:"Could you make it at home, do you think?",perfect:"Nothing's perfect! What tiny thing would you change?",annoying:"Do you say something, or do you suffer in silence?",different:"Different how? Compare them for me.",exciting:"How do you feel right before something like that?",cute:"Cute! What did you say?",honest:"Is it always good to be honest?",confused:"What would make it clearer?",free:"When was the last time you felt that free?"};
const INT=[
 ['repite',/^(sorry|pardon|what|excuse me)$|(repeat|say) (that|it|again)|say that again|one more time|come again|(can|could) you repeat|(don't|didn't|cannot|can't) hear/],
 ['noent',/(don't|do not|didn't|did not|can't) (really )?(understand|get it|follow)|what do you mean|no entiendo|i'm lost|what does that mean/],
 ['sig',/what does (.+?) mean|what is the meaning of (.+)|what's the meaning of (.+)/],
 ['nose',/^(i )?(don't|do not) know( what to say)?$|^(no idea|i have no idea|i'm not sure|not sure|hmm+|um+|uh+|i forgot|i don't remember)$|(can't|don't|cannot) (find|remember|know) the word|no se|how do (i|you) say/],
 ['saltar',/(let's|can we|could we) (change|skip|talk about something)|next question|change the subject|another question/],
 ['adios',/^(bye|goodbye|i have to go|i need to go|see you)( .{0,20})?$/]];
const BACK=/(what|how) about you|and you$|and yourself|how about yourself|what do you think|what would you (do|say|choose|pick)|do you (like|have|prefer|agree)|(tell me )?your turn|who do you prefer|what's yours/;
class Platica{
  constructor(c,o={}){this.c=c;this.o=o;let n=c.nodos;if(o.azar){const a=n.slice(0,1),b=n.slice(1).sort(()=>Math.random()-.5).slice(0,o.azar-1);n=a.concat(b)}this.n=n;this.i=0;this.sub=0;this.empuje=0;this.usadas=new Set();this.ref=new Set();this.ackI=Math.floor(Math.random()*ACK.length);this.fin=false}
  get nodo(){return this.n[this.i]}
  abrir(){return[this.nodo.say]}
  ack(){return ACK[(this.ackI++)%ACK.length]}
  pick(a){return a[Math.floor(Math.random()*a.length)]}
  reflejo(t){for(const w of t.split(' ')){if(REF[w]&&!this.ref.has(w)&&!neg(t,w)){this.ref.add(w);return REF[w]}}return null}
  avanzar(pre){this.sub=0;this.empuje=0;this.i++;if(this.i>=this.n.length){this.fin=true;this.i=this.n.length-1;return[...pre,this.c.fin||"Thank you. I really enjoyed this."]}return[...pre,this.nodo.say]}
  /* devuelve {lineas, tipo, palabras} */
  responder(txt){
    const t=norm(txt), n=this.nodo, ws=t.split(' ').filter(Boolean), R=(lineas,tipo)=>({lineas:lineas.filter(Boolean),tipo,fin:this.fin,palabras:this.palabras(t)});
    if(!ws.length) return R([this.sub?this.ultima:n.say],'repite');
    if(ws.length<=14) for(const [id,re] of INT){const m=t.match(re);if(!m)continue;
      if(id==='repite')return R([this.sub?this.ultima:n.say],'repite');
      if(id==='sig'){const q=(m[1]||m[2]||m[3]||'').replace(/^(the word|a|an|to) /,'');const d=window.buscaEn&&window.buscaEn(q);return R([d?`Good question. It means "${d}" in Spanish.`:"Good question. Tap the word on the screen and I'll show you.",'So, '+(this.sub?this.ultima:n.re||n.say)],'ayuda')}
      if(id==='noent')return R([this.sub?'Of course. '+(n.re||n.say):'Sure, let me say it another way. '+(n.re||n.say)],'facil');
      if(id==='nose'){if(ws.length<=9){if(this.empuje>1)return R(this.avanzar(["Let's try another one."]),'sigue');this.empuje++;return R([NOSE[(this.empuje+this.i)%NOSE.length]],'pista')}}
      if(id==='saltar')return R(this.avanzar(['Sure, no problem.']),'sigue');
      if(id==='adios'){this.fin=true;return R([this.c.fin],'fin')}
    }
    const pre=[]; if(BACK.test(t)&&n.me&&!this.usadas.has('me'+this.i)){this.usadas.add('me'+this.i);pre.push(n.me);
      const sin=t.replace(BACK,' ').split(' ').filter(w=>w&&!/^(and|so|but|what|how|tell|me)$/.test(w));if(!sin.length&&!this.sub)return R([n.me,'Your turn. What would you say?'],'yo')}
    if(this.sub===0){
      /* rama que mejor coincide */
      let best=null,sc=0;for(const b of n.br){let s=0;for(const k of b.k)if(has(t,k)&&!(neg(t,k)&&!/not|no|never|don't|can't/.test(k)))s+=1+k.length/40+(k.includes(' ')?.5:0);if(s>sc){sc=s;best=b}}
      const corta=ws.length<4;
      if(corta&&!best&&this.empuje<1){this.empuje++;return R([...pre,NUDGE[(this.i+this.ackI++)%NUDGE.length]],'mas')}
      if(best){if(/\?$/.test(best.r)){this.sub=1;this.ultima=best.r.match(/[^.!?]*\?$/)[0].trim();return R([...pre,best.r],'sigue')}return R(this.avanzar([...pre,best.r]),'sigue')}
      const f=!corta&&this.reflejo(t); if(f){this.sub=1;this.ultima=f;return R([...pre,f],'sigue')}
      if(!n.def.length&&!corta&&this.empuje<1&&this.i%2===0){this.sub=1;this.ultima=NUDGE[(this.i+this.ackI)%NUDGE.length];return R([...pre,this.ack()+' '+this.ultima],'sigue')}
      return R(this.avanzar([...pre,n.def.length?this.pick(n.def):this.ack()]),'sigue');
    }
    if(ws.length<3&&this.empuje<1){this.empuje++;return R([...pre,NUDGE[(this.i+this.ackI++)%NUDGE.length]],'mas')}
    if(this.sub===1&&ws.length>6){const f=this.reflejo(t);if(f&&Math.random()<.5){this.sub=2;this.ultima=f;return R([...pre,f],'sigue')}}
    return R(this.avanzar([...pre,this.ack()]),'sigue');
  }
  palabras(t){return usa(t,this.nodo.pal)}
}
/* ¿usó alguna de estas palabras? acepta conjugaciones sencillas */
const stem=w=>w.replace(/(ies|ied)$/,'y').replace(/(ing|ed|es|s|e)$/,'');
function usa(t,lista){const tt=norm(t).split(' '),st=tt.map(stem),j=' '+st.join(' ')+' ';
  return lista.filter(w=>{const k=norm(w.en.replace(/\(.*?\)/g,'')).replace(/^(to|a|an|the) /,'').replace(/\b(someone|something|myself|oneself)\b/g,'').trim();if(!k)return false;const ks=k.split(' ').map(stem).filter(Boolean);return ks.length&&j.includes(' '+ks.join(' ')+' ')})}
/* parecido entre lo que leyó y el texto: marca palabra por palabra (subsecuencia común) */
function compara(meta,dicho){const A=meta.split(/\s+/).filter(Boolean),a=A.map(x=>norm(x).replace(/'/g,'')),b=norm(dicho).replace(/'/g,'').split(' ').filter(Boolean);
  const eq=(x,y)=>x===y||(x.length>3&&y.length>3&&(stem(x)===stem(y)||dist(x,y)<=1));
  const m=a.length,n=b.length,L=Array.from({length:m+1},()=>new Uint16Array(n+1));
  for(let i=m-1;i>=0;i--)for(let j=n-1;j>=0;j--)L[i][j]=eq(a[i],b[j])?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
  const ok=Array(m).fill(false);let i=0,j=0;while(i<m&&j<n){if(eq(a[i],b[j])){ok[i]=true;i++;j++}else if(L[i+1][j]>=L[i][j+1])i++;else j++}
  a.forEach((w,k)=>{if(!w)ok[k]=true});const tot=a.filter(Boolean).length;return{palabras:A.map((w,k)=>({w,ok:ok[k]})),pct:tot?Math.round(100*ok.filter((x,k)=>x&&a[k]).length/tot):0}}
function dist(x,y){if(Math.abs(x.length-y.length)>1)return 9;let p=[...Array(y.length+1).keys()];for(let i=1;i<=x.length;i++){const q=[i];for(let j=1;j<=y.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(x[i-1]===y[j-1]?0:1));p=q}return p[y.length]}
window.MOTOR={leer,Platica,norm,usa,compara,has,stem};
}
