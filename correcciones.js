/* Corrector sin internet: errores típicos de quien piensa en español.
Cada regla: [patrón, arreglo, por qué (en español)]. Solo reglas muy seguras: mejor callar que corregir mal. */
{
const V={go:'went',have:'had',do:'did',see:'saw',eat:'ate',come:'came',take:'took',get:'got',make:'made',buy:'bought',think:'thought',say:'said',tell:'told',feel:'felt',meet:'met',know:'knew',give:'gave',find:'found',leave:'left',begin:'began',write:'wrote',read:'read',sleep:'slept',spend:'spent',pay:'paid',lose:'lost',break:'broke',drive:'drove',speak:'spoke',wake:'woke',wear:'wore',bring:'brought',teach:'taught',forget:'forgot',choose:'chose',understand:'understood',run:'ran',sing:'sang',drink:'drank',fall:'fell',keep:'kept',win:'won',want:'wanted',like:'liked',work:'worked',watch:'watched',talk:'talked',call:'called',study:'studied',cook:'cooked',play:'played',visit:'visited',stay:'stayed',need:'needed',try:'tried',start:'started',finish:'finished',enjoy:'enjoyed',live:'lived',walk:'walked',cry:'cried'};
const PAST=Object.fromEntries(Object.entries(V).filter(([k,v])=>k!==v).map(([k,v])=>[v,k]));
const irr=Object.keys(PAST).join('|'), base=Object.keys(V).join('|');
const third=v=>({have:'has',do:'does',go:'goes'}[v]||(/(s|sh|ch|x|z|o)$/.test(v)?v+'es':/[^aeiou]y$/.test(v)?v.slice(0,-1)+'ies':v+'s'));
const unthird=v=>({has:'have',does:'do',goes:'go'}[v]||(/ies$/.test(v)?v.slice(0,-3)+'y':/(ss|sh|ch|x|z)es$/.test(v)?v.slice(0,-2):v.replace(/s$/,'')));
const thirds=Object.keys(V).map(third).join('|');
const BE={i:'am',he:'is',she:'is',it:'is',you:'are',we:'are',they:'are'}, was=s=>/^(i|he|she|it)$/i.test(s)?'was':'were';
const num='\\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|fifteen|twenty|thirty|forty|fifty|many|a few|several|some';
const adj='happy|sad|tired|funny|interesting|boring|beautiful|difficult|easy|hard|important|good|bad|great|nice|amazing|romantic|perfect|strange|weird|expensive|cheap|cold|hot|possible|impossible|better|worse|true|fun|scary|different|normal|special|cute|smart|kind|crazy';
const ing=v=>v==='get'?'getting':/[^aeiou]e$/.test(v)?v.slice(0,-1)+'ing':v+'ing';
const R=[
// edad, estados
[`\\b(i|you|we|they) (?:have|has) (\\d+|eighteen|nineteen|twenty(?:[- ]\\w+)?|thirty(?:[- ]\\w+)?) years(?: old)?(?! (?:of|working|in|with|living|studying|together|here|doing))\\b`,(m,a,n)=>`${a} ${BE[a.toLowerCase()]} ${n} years old`,'La edad va con "to be", no con "have".'],
[`\\b(he|she) (?:has|have) (\\d+|eighteen|nineteen|twenty(?:[- ]\\w+)?|thirty(?:[- ]\\w+)?) years(?: old)?(?! (?:of|working|in|with|living|studying|together|here|doing))\\b`,'$1 is $2 years old','La edad va con "to be", no con "have".'],
[`\\b(i|you|we|they) have (?:a lot of |much |so much |very )?(hungry|thirsty|cold|sleepy|afraid|scared|fear|hunger|thirst)\\b(?! (?:of|food|water|drinks?|weather|days|coffee|feet|hands))`,(m,a,x)=>`${a} ${BE[a.toLowerCase()]} ${({fear:'scared',hunger:'hungry',thirst:'thirsty'})[x]||x}`,'Hambre, sed, frío o miedo: en inglés "eres", no "tienes".'],
[`\\bi(?: am|'m) agree\\b`,'I agree','"Agree" ya es el verbo: no lleva "am".'],
[`\\b(you|we|they) are agree\\b`,'$1 agree','"Agree" ya es el verbo: no lleva "are".'],
[`\\bi(?:'m| am) not agree\\b`,"I don't agree",'"Agree" es verbo: se niega con "don\'t".'],
[`\\bi(?: am|'m) (?:have|like|think|want|need|know)\\b`,m=>'I '+m.split(' ').pop(),'Con verbos en presente no va "am".'],
[`\\bi have reason\\b`,"I'm right",'"Tener razón" es "to be right".'],
[`\\b(he|she) has reason\\b`,'$1 is right','"Tener razón" es "to be right".'],
[`\\bi(?: am|'m) boring\\b`,"I'm bored",'"Boring" es aburrido de aburrir a otros; tú estás "bored".'],
[`\\bi(?: am|'m) interesting in\\b`,"I'm interested in",'Cuando te interesa algo, estás "interested".'],
[`\\bi(?: am|'m| was| feel| felt) (?:very |so |really )?exciting\\b`,m=>m.replace('exciting','excited'),'Tú estás "excited"; lo que pasa es "exciting".'],
[`\\bi(?: am|'m| was| feel| felt) (?:very |so |really )?(?:relaxing|confusing|surprising|frustrating)\\b`,m=>m.replace(/ing$/,'ed').replace('confuseed','confused'),'Para lo que tú sientes se usa la forma "-ed".'],
// concordancia
[`(?<!(?:one|none|each|some) of )\\b(people|children|my parents|my friends|they|we) (?:is)\\b`,(m,a)=>`${a} are`,'Es plural: va con "are".'],
[`\\b(people|children|my parents|my friends|they|we|you) was\\b`,(m,a)=>`${a} were`,'En plural y con "you" va "were".'],
[`\\bpeople (has|does|goes|says|thinks|likes|wants|needs|loves|knows|makes)\\b`,(m,v)=>`people ${unthird(v)}`,'"People" es plural: el verbo va sin "s".'],
[`\\beverybody (are|have)\\b|\\beveryone (are|have)\\b`,m=>m.replace('are','is').replace('have','has'),'"Everybody" se trata como singular.'],
[`\\b(he|she) (don't|do not)\\b`,"$1 doesn't",'Con he y she: "doesn\'t".'],
[`\\bit (don't|do not)\\b`,"it doesn't",'Con it: "doesn\'t".'],
[`(?<!(?:did|does|would|could|should|will|can|must|might|may) )\\b(he|she) (have)\\b(?! (?:been|a go))`,'$1 has','Con he y she: "has".'],
[`(?<!(?:did|does|can|could|will|would|should|must|might|may|let|make|made|see|saw|hear|help|watch|if|that|and|when|to|like|before|than) )\\b(he|she) (want|like|love|need|work|live|think|say|know|talk|feel|look|make|take|go|play|speak|help|eat|read|cook|cry|call)\\b(?! (?:to be)\\b)`,(m,a,v)=>`${a} ${third(v)}`,'Con he y she, el verbo en presente lleva "s".'],
[`\\bmy (boyfriend|girlfriend|mom|mother|dad|father|sister|brother|boss|best friend|friend|partner|cat|dog|husband|wife|grandmother) (want|like|love|need|work|live|think|say|know|talk|feel|have|make|speak|help|eat|cook|call)\\b`,(m,a,v)=>`my ${a} ${third(v)}`,'Es una sola persona: el verbo en presente lleva "s".'],
[`\\b(doesn't|does not|don't|do not|didn't|did not|can't|cannot|couldn't|won't|wouldn't|shouldn't) (${thirds})\\b`,(m,a,v)=>`${a} ${unthird(v)}`,'Después del auxiliar, el verbo va en su forma simple.'],
[`\\b(didn't|did not|don't|doesn't|couldn't|can't|wouldn't) (${irr})\\b`,(m,a,v)=>v==='felt'||v==='found'||v==='left'||PAST[v]?`${a} ${PAST[v]}`:m,'El auxiliar ya marca el tiempo: el verbo va en su forma simple.'],
[`\\bdid you (${irr})\\b`,(m,v)=>`did you ${PAST[v]}`,'"Did" ya es pasado: el verbo va en su forma simple.'],
[`\\bi (?:was|were) (?:go|went)\\b`,'I went','En pasado simple basta con "went".'],
// pasado
[`\\b(yesterday|last (?:night|week|weekend|month|year|summer|friday|saturday|sunday|monday|tuesday|wednesday|thursday)),? (i|we|they|he|she) (${base})\\b(?! (?:a go))`,(m,t,s,v)=>V[v]===v?m:`${t} ${s} ${V[v]}`,'Ya pasó: el verbo va en pasado.'],
[`\\b(i|we|they) (go|eat|see|buy|come|have|feel|meet|sleep|make|take|watch|cook|play|visit|talk|work|study|call|finish|stay) ((?:\\S+ ){0,8}?)(yesterday|last (?:night|week|weekend|month|year|summer))\\b`,(m,s,v,x,t)=>`${s} ${V[v]} ${x}${t}`,'Ya pasó: el verbo va en pasado.'],
// preposiciones y verbos
[`\\bdepends? (?:of|from)\\b`,m=>m.replace(/of|from/,'on'),'Se dice "depend on".'],
[`\\b(married|marry) with\\b`,(m,a)=>a==='marry'?'marry':'married to','"Casado con" es "married to".'],
[`\\bin love of\\b`,'in love with','Es "in love with".'],
[`\\bfell in love of\\b`,'fell in love with','Es "fall in love with".'],
[`\\bdream(?:ed|t|ing|s)? with\\b`,m=>m.replace('with','about'),'Se sueña "about" algo.'],
[`\\bthink(?:ing|s)? in (?=(?:my|the|you|him|her|it|them|what|how|everything|something|a)\\b)`,m=>m.replace(' in ',' about '),'"Pensar en" es "think about".'],
[`\\bi (?:really )?(like|love|hate|enjoy) (listen|watch|read|eat|go|see|have|make|write|speak|travel|sing|learn|spend|meet|be)\\b`,(m,a,v)=>m.slice(0,m.length-v.length)+({have:'having',make:'making',write:'writing'}[v]||v+'ing'),'Después de like, love o hate, el verbo lleva "-ing".'],
[`\\blisten(?:ing|ed|s)? (music|podcasts|the music|a podcast|songs|him|her|me|you|them)\\b`,(m,x)=>m.replace(x,'to '+x),'"Listen" siempre lleva "to".'],
[`\\b(explain|explained|describe|described|recommend|recommended|suggest|suggested|introduce|introduced) me\\b(?! to)`,(m,a)=>`${a} to me`,'Con este verbo va "to me".'],
[`\\bsaid me\\b`,'told me','"Me dijo" es "told me".'],
[`\\bsay me\\b`,'tell me','"Dime" es "tell me".'],
[`\\b(arrive|arrived|arriving) to\\b`,'$1 at','Se llega "at" un lugar, o "in" una ciudad.'],
[`\\bgood in (english|cooking|sports|math|music|dancing|singing|drawing|this|that|it)\\b`,'good at $1','"Bueno en algo" es "good at".'],
[`\\b(wait|waiting|waited) (him|her|me|you|them|my|the)\\b`,'$1 for $2','Se espera "for" alguien.'],
[`\\bask(?:ed|ing)? for (?:a )?questions?\\b|\\b(?:make|made|do|did) (?:a|me a) question\\b`,m=>/made|did|asked/i.test(m)?'asked a question':'ask a question','Las preguntas se hacen con "ask".'],
[`\\b(take|took|taking) a decision\\b`,(m,a)=>({take:'make',took:'made',taking:'making'})[a]+' a decision','Las decisiones se toman con "make".'],
[`\\bmake (?:a )?party\\b`,'have a party','Las fiestas se hacen con "have".'],
[`\\b(make|do|made|did) exercises?\\b`,m=>/made|did/.test(m)?'exercised':'exercise','"Hacer ejercicio" es solo "exercise".'],
[`\\btake a coffee\\b`,'have a coffee','El café se toma con "have".'],
[`\\btake (breakfast|lunch|dinner)\\b`,'have $1','Las comidas van con "have".'],
[`\\bpass (?:a )?(good|great|nice|bad) time\\b`,'have a $1 time','"Pasarla bien" es "have a good time".'],
[`\\bpass(?:ed)? time with\\b`,m=>/ed/.test(m)?'spent time with':'spend time with','El tiempo se pasa con "spend".'],
[`\\b(knew|know) (?:my|a) (boyfriend|girlfriend|partner|best friend) (in|at|when)\\b`,'met my $2 $3','Conocer a alguien por primera vez es "meet".'],
[`\\bassist(?:ed)? to\\b`,m=>/ed/.test(m)?'went to':'go to','"Asistir" es "attend" o "go to".'],
[`\\bi(?:'m| am) (?:here|working|living|studying|learning)(?: \\w+){0,3} since (${num}) (years|months|weeks|days)\\b`,(m,n,u)=>m.replace(/i(?:'m| am) (here|\w+ing)/i,(q,x)=>x==='here'?"I've been here":`I've been ${x}`).replace('since','for'),'Con duración: "I\'ve been…" y "for".'],
[`\\bi (live|work|study)((?: \\w+){0,3}) since (${num}) (years|months|weeks|days)\\b`,(m,v,x,n,u)=>`I've been ${v}${v==='live'?'':''}ing${x} for ${n} ${u}`.replace('liveing','living'),'Con duración: "I\'ve been…" y "for".'],
[`\\bsince (${num}) (years|months|weeks|days|hours)\\b(?! ago)`,'for $1 $2','Para cuánto tiempo llevas va "for"; "since" es para cuándo empezó.'],
[`\\bi know (him|her|them|my \\w+) (?:since|for)\\b`,m=>m.replace(/i know/i,"I've known"),'Algo que sigue desde antes: "I\'ve known".'],
// estructura
[`\\b(because|but|and|so|think|if) is (${adj}|very|so|really|like|too)\\b`,'$1 it\'s $2','En inglés el sujeto no se omite: "it\'s".'],
[`^is (?:very |so |really )?(${adj})\\b(?![^?]*\\?)`,m=>"It's"+m.slice(2),'En inglés el sujeto no se omite: "it\'s".'],
[`\\bi think that is (${adj})\\b`,"I think it's $1",'En inglés el sujeto no se omite: "it\'s".'],
[`\\bi like (?:very much|a lot) (?=the|my|to|this|that|when)`,'I really like ','"Me gusta mucho" suena natural como "I really like…".'],
[`\\bi no (like|want|have|know|think|remember|understand|need)\\b`,"I don't $1",'Para negar va "don\'t" antes del verbo.'],
[`\\b(don't|didn't|doesn't|can't) (\\w+) (nothing|nobody|never|no one)\\b`,(m,a,v,n)=>`${a} ${v} ${({nothing:'anything',nobody:'anybody',never:'ever','no one':'anyone'})[n]}`,'Una sola negación basta en inglés.'],
[`\\bi want that (you|he|she|they) (\\w+)\\b`,(m,a,v)=>`I want ${({he:'him',she:'her',they:'them'})[a]||a} to ${unthird(v)}`,'"Quiero que…" es "I want someone to…".'],
[`\\b(can|must|should|could|will|would|might) to (?=\\w)`,'$1 ','Después de este auxiliar no va "to".'],
[`\\b(want|need|like|love|hope|decided|going|have|has|had) (?:for )to (${irr})\\b`,(m,a,v)=>`${a} to ${PAST[v]}`,'Después de "to", el verbo va en su forma simple.'],
[`\\bto (${irr})\\b(?= (?:a|the|my|to|with|it|him|her|there|home))`,(m,v)=>/left|found|felt|read/.test(v)?m:`to ${PAST[v]}`,'Después de "to", el verbo va en su forma simple.'],
[`\\bfor to\\b`,'to','Para decir "para…" basta con "to".'],
[`\\bfor (?!(?:help|practice|talk)\\s*(?:[.,?!]|$))(learn|practice|see|know|have|make|help|speak|relax|improve|buy|talk|eat|cook|watch|study)\\b(?! about)`,'to $1','"Para" + verbo es "to" + verbo.'],
[`\\b(enjoy|enjoyed|avoid|finish|finished|stop|stopped|keep|don't mind|can't stand) to (\\w+)\\b`,(m,a,v)=>/^stop/.test(a)?m:`${a} ${/[^aeiou]e$/.test(v)?v.slice(0,-1):v}${/^(run|get|sit|swim|shop|stop|plan)$/.test(v)?v.slice(-1):''}ing`,'Después de este verbo va "-ing".'],
[`\\b(look(?:ing)? forward) to (see|meet|go|work|visit|travel|hear|spend|be)\\b`,(m,a,v)=>`${a} to ${v==='be'?'be':v}ing`,'"Look forward to" va con "-ing".'],
[`\\bmore (better|worse|easier|harder|bigger|smaller|happier|funnier|older|younger|cheaper|nicer|faster|prettier)\\b`,(m,a)=>/better|worse/.test(a)?`much ${a}`:a,'Ya es comparativo: no lleva "more".'],
[`\\bmore (big|small|easy|happy|funny|old|young|cheap|nice|fast|pretty|tall|cold|hot|hard|strong|calm)\\b`,(m,a)=>({big:'bigger',easy:'easier',happy:'happier',funny:'funnier',nice:'nicer',pretty:'prettier',hot:'hotter'})[a]||a+'er','Las palabras cortas llevan "-er".'],
[`\\bmore good\\b`,'better','"Más bueno" es "better".'],
[`\\bmore bad\\b`,'worse','"Más malo" es "worse".'],
[`\\b(better|worse|more \\w+|\\w+er) that (me|you|him|her|us|them|the|my|a)\\b`,(m,a,b)=>/^(other|never|ever|whether|remember|together|another|mother|father|brother|sister|number|answer|character|matter|letter|after|over|consider)$/i.test(a)?m:`${a} than ${b}`,'Para comparar va "than".'],
[`\\bthe life is\\b`,'life is','Las ideas generales van sin "the".'],
[`\\bin the life\\b`,'in life','Las ideas generales van sin "the".'],
[`\\b(informations|advices|homeworks|furnitures|luggages|knowledges)\\b`,(m,a)=>a.slice(0,-1),'Esta palabra no tiene plural en inglés.'],
[`\\ban advice\\b`,'some advice','"Advice" no se cuenta: "some advice" o "a piece of advice".'],
[`\\b(peoples)\\b`,'people','"People" ya es plural.'],
[`\\b(childs|childrens)\\b(?!')`,'children','El plural de child es "children".'],
[`(?<!(?:makes?|made|find|found|think|keeps?) )\\b(a|an|my|the) (\\w+) (beautiful|blue|red|green|black|white|funny|romantic|interesting|boring|old|new|big|small|sad|happy)\\b(?= (?:and|because|with|that|in|but)|[.,]|$)`,(m,a,n,j)=>/^(movie|film|book|dress|house|dog|cat|story|song|series|day|person|place|party|girl|boy|man|woman|city|job|friend|ending|car|character|dinner|poem)$/.test(n)?`${a==='an'||a==='a'?(/^[aeiou]/.test(j)?'an':'a'):a} ${j} ${n}`:m,'El adjetivo va antes del sustantivo.'],
[`\\bactually i (?:live|work|study)\\b`,m=>m.replace('actually','currently'),'"Actualmente" es "currently"; "actually" es "en realidad".'],
[`\\bi have (\\w+) (years|months) (working|living|studying|learning|dating)( here| there| in \\w+| with \\w+| together)?\\b`,(m,n,u,v,x)=>`I've been ${v}${x||''} for ${n} ${u}`,'"Llevo … años" es "I\'ve been … for … years".'],
[`\\bhow (?:do|can) (?:you|i) call (?:it|this|that)\\b`,m=>/you/.test(m)?'what do you call it':'what is it called','Para nombres se pregunta con "what".'],
[`\\bwhat means (\\w+)\\b`,'what does $1 mean','La pregunta lleva "does": "what does … mean?".'],
[`\\bhow is called\\b`,'what is it called','Para nombres: "what is it called?".'],
[`\\bi (?:was )?born in\\b(?<!was born in)`,'I was born in','Nacer va con "was": "I was born".'],
// vida diaria y trabajo
[`\\bi(?:'m| am) used to (wake|work|speak|live|eat|sleep|drive|cook|get|talk|study|walk|wait)\\b`,(m,v)=>m.slice(0,m.length-v.length)+ing(v),'"Estoy acostumbrada a…" lleva "-ing" después de "used to".'],
[`\\bin the weekends?\\b`,m=>/s$/.test(m)?'on weekends':'on the weekend','El fin de semana va con "on".'],
[`\\bon the (morning|afternoon|evening)\\b(?! (?:of|news|show|before|after|shift|train|flight|bus))`,'in the $1','Las partes del día van con "in the".'],
[`\\bin (monday|tuesday|wednesday|thursday|friday|saturday|sunday)s?\\b(?!')`,(m,d)=>'on '+d[0].toUpperCase()+d.slice(1)+(/s$/.test(m)?'s':''),'Los días de la semana van con "on".'],
[`\\b(discuss|discussed|discussing) about\\b`,'$1','"Discuss" va directo, sin "about".'],
[`\\b(didn't|doesn't|don't|never|will|won't|to|can't) (answer|call) to (me|him|her|you|them|us)\\b`,'$1 $2 $3','Con "call" y "answer", la persona va directo, sin "to".'],
[`\\bi (called|call) to (my|him|her|them)\\b`,'I $1 $2','"Llamar a alguien" es "call someone", sin "to".'],
[`\\b(have|had|has) (headache|stomachache|toothache|fever|sore throat)\\b(?! (?:medicine|pills?|dreams?))`,'$1 a $2','En inglés lleva "a": "a headache".'],
[`\\b(?:it )?hurts? me (?:the|my) (head|throat|back|stomach|neck|leg|foot|arm|knee)\\b`,'my $1 hurts','"Me duele la cabeza" es "my head hurts".'],
[`\\b(go|going|went|goes) to (shopping|dancing|swimming|running|camping|hiking)\\b`,'$1 $2','Con estas actividades no va "to": "go shopping".'],
[`\\b(go|going|went|get|got|getting|come|came|coming|arrive|arrived) to home\\b`,'$1 home','"Home" va sin "to": "go home".'],
[`\\b(make|made|making) (a photo|photos|a picture|pictures|a selfie)\\b(?! (?:album|frame|book))`,(m,a,b)=>({make:'take',made:'took',making:'taking'})[a]+' '+b,'Las fotos se toman con "take".'],
[`\\b(?:the )?same (?:that|of|than) (me|you|him|her|my|always)\\b`,(m,a)=>`the same as ${a}`,'"Igual que" es "the same as".'],
[`\\bprefer (?!to )((?:\\w+ ){1,3})than\\b`,'prefer $1to','"Preferir esto a aquello" es "prefer this to that".'],
[`\\b(search|searching|searched) (a job|an apartment|a dress|my keys|my phone|a present|a gift)\\b(?! for)`,(m,a,b)=>({search:'look',searching:'looking',searched:'looked'})[a]+' for '+b,'"Buscar algo" es "look for".'],
[`\\bi lost (the|my) (bus|train|flight|plane|class)\\b`,'I missed $1 $2','El camión o el vuelo se pierden con "miss".'],
[`\\bthe (house|car|birthday|name|job|family|dog|cat|phone|room|party|wedding|apartment) of my (mother|mom|father|dad|sister|brother|friend|best friend|boyfriend|girlfriend|boss|grandmother|cousin|aunt|uncle|partner)\\b`,"my $2's $1",'En inglés, lo que es de alguien va con "\'s".'],
[`\\bit costs? me (?:a lot of )?work to\\b`,"it's hard for me to",'"Me cuesta trabajo" es "it\'s hard for me".'],
[`\\bgave (?:me )?(?:account|count) (?:of |that )`,'realized ','"Darse cuenta" es "realize".'],
].map(([p,f,w])=>[new RegExp(p,'gi'),f,w]);
window.corrige=function(txt){
  let s=' '+txt.replace(/[’`]/g,"'").replace(/\s+/g,' ').trim(); s=s.slice(1); const out=[];
  for(const [re,f,why] of R){ re.lastIndex=0; const m=re.exec(s); if(!m) continue;
    let to=typeof f==='function'?f(...[...m].map(x=>x===undefined?x:x.toLowerCase())):m[0].replace(new RegExp(re.source,'i'),f);
    if(typeof f!=='function'){ to=f.replace(/\$(\d)/g,(_,i)=>m[i]||''); }
    if(!to||to.toLowerCase()===m[0].toLowerCase()) continue;
    to=to.replace(/\bi\b/g,'I').replace(/\bi'/g,"I'").trim();
    if(/^[A-Z]/.test(m[0])) to=to[0].toUpperCase()+to.slice(1);
    const tail=m[0].endsWith(' ')&&!to.endsWith(' ')?' ':'';
    s=s.slice(0,m.index)+to+tail+s.slice(m.index+m[0].length);
    out.push({de:m[0].trim(),a:to.trim(),why}); if(out.length>=3) break; }
  const o=txt.toLowerCase();out.sort((a,b)=>o.indexOf(a.de.toLowerCase())-o.indexOf(b.de.toLowerCase()));return {ok:!out.length,frase:s.trim(),items:out};
};
}
