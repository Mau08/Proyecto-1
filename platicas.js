/* Pláticas guiadas. Formato (fácil de ampliar):
== id | título | subtítulo en español | estante | personaje | voz | escena
: la situación, en español
Cada pregunta empieza con ">":
> lo que dice el personaje
~ lo mismo, más fácil (si ella no entendió)
@ lo que contesta el personaje si ella le pregunta "and you?"
? palabras,clave : reacción (si termina en "?" se vuelve otra pregunta)
* reacción si nada coincide
+ formas de empezar | formas de empezar
% palabra=significado | palabra=significado
! ejemplo de respuesta natural
& frase de despedida del personaje */
window.PLATICAS_TXT = String.raw`
== te | Matcha for two | Para conocerse con calma | vida | Hana | us-f | te
: Entraste a una casa de té para escapar de la lluvia. Hana te prepara un matcha y quiere saber de ti.
> Hi, come in! You look like you need something warm. So, how has your day been so far?
~ How is your day today? Good, bad, normal?
@ Mine? Slow and quiet, which I love. I've made eleven cups of matcha and talked to two cats.
? tired,exhausted,sleepy,long day : Oh, one of those days. What made it so tiring?
? busy,work,working,meeting,office : Work, huh? Is it the good kind of busy or the stressful kind?
? good,great,nice,fine,well,amazing,happy : I love hearing that. What was the best part?
? bad,terrible,awful,sad,stress,stressed : I'm sorry. Do you want to tell me what happened?
* Mm, I hear you. Days are funny like that.
+ It's been pretty… | Honestly, I'm a little… | So far, so good, because…
% exhausting=agotador | hectic=ajetreado | so far=hasta ahora | to unwind=relajarse, desconectar
! It's been a bit hectic, to be honest. I had a lot to do this morning, but now I finally have time to unwind.
> Here's your matcha. Careful, it's hot. What does a perfect, lazy morning look like for you?
~ Imagine you have a free morning. What do you do?
@ For me it's simple. No alarm, rain outside, and a book I've already read.
? coffee,tea,breakfast,pancakes,eggs,cook,cooking : Breakfast people are my people. What do you usually make?
? sleep,bed,late,nap : Sleeping in is an art. How late is late for you?
? read,book,novel,series,watch,movie : Perfect. Are you reading or watching anything right now?
? walk,run,gym,exercise,yoga,outside : Moving in the morning? I admire that. Where do you usually go?
* That sounds lovely. I might copy it next Sunday.
+ My perfect morning starts with… | First I'd… and then I'd… | I wouldn't…
% to sleep in=levantarse tarde a propósito | cozy=acogedor | to take my time=tomarme mi tiempo | brunch=almuerzo de media mañana
! I'd sleep in until ten, make coffee, and stay in my pajamas. Then I'd watch something cozy and take my time.
> May I ask you something a bit deeper? What's something small that always makes you happy?
~ What little thing makes you smile?
@ For me, it's the first sip of tea when the cup is still too hot. I never learn.
? dog,cat,pet,puppy : Animals do that! What's the sweetest thing they do?
? music,song,sing,dance,dancing : Is there one song that always works?
? boyfriend,partner,friend,friends,family,mom,mother,sister,brother,love : People we love, of course. What do you enjoy doing together?
? food,chocolate,coffee,tacos,ice cream,cake,dessert : Food counts. Food definitely counts.
* That's a beautiful answer. Small things carry us, I think.
+ It might sound silly, but… | I love it when… | It always cheers me up to…
% to cheer up=animar, alegrar | silly=tonto, simple | the little things=las pequeñas cosas | a sip=un sorbo
! It might sound silly, but I love it when it starts raining and I'm already at home. It always cheers me up.
> I ask everyone this one. If you could get really good at something this year, what would it be?
~ What do you want to learn or do better this year?
@ I want to learn to dance without looking at my feet. It's going terribly.
? english,language,speak,speaking : You're doing it right now, you know. When do you feel most comfortable speaking?
? cook,cooking,bake,baking : Delicious plan. What would you learn to make first?
? write,writing,poem,poems,poetry,read : A writer! What would you write about?
? work,job,business,career,money : Ambitious. What would change in your life if it went well?
* I can really see you doing that. Start small and be stubborn.
+ I'd love to get better at… | I've always wanted to… | The hard part is…
% to get better at=mejorar en | stubborn=terco | a habit=un hábito | to keep going=seguir adelante
! I'd love to get better at speaking without translating in my head. The hard part is that I get nervous and forget simple words.
> Last question before you finish your cup. What are you looking forward to these days?
~ What good thing is coming soon for you?
@ My sister visits next month. We'll argue about tea and laugh for three days.
? trip,travel,vacation,beach,holiday : A trip! Where to, and who's going with you?
? weekend,friday,saturday,sunday : Weekends save lives. Any plans?
? birthday,party,wedding,christmas,concert : Ooh, a celebration. What will you wear?
? nothing,not sure,don't know : Then let's invent something. What would you put on the calendar?
* That's worth waiting for. I hope it goes even better than you imagine.
+ I'm really looking forward to… | I can't wait to… | I'm excited about… because…
% to look forward to=tener ganas de | I can't wait=no puedo esperar | upcoming=próximo, que viene | to plan=planear
! I'm really looking forward to the weekend. I can't wait to go out for dinner and just talk for hours.
& The rain stopped, and your cup is empty. Thank you for the conversation. Come back whenever you need a warm seat.

== cafe | The corner café | Friends y los amigos que son familia | series | Ruby | us-f | cafe
: Ruby es la barista de un café con un sofá enorme. Hoy está vacío y quiere hablar de Friends.
> Hey, you got the good sofa! That never happens. Okay, important question: have you watched Friends, and how many times?
~ Do you like the series Friends? Did you see it one time, or many times?
@ Me? Five times. Maybe six. My roommate has asked me to stop.
? many,times,again,always,favorite,love,hundred,all : So you're one of us! Why do you think people keep going back to it?
? once,one time,never,not really,a little,some : That's okay, no judgment. What have you heard about it?
* Good to know. It ran for ten seasons, so there's plenty to talk about.
+ I've watched it about… | I always go back to it when… | I've never…
% to rewatch=volver a ver | a season=una temporada | an episode=un capítulo | comforting=reconfortante
! I've rewatched it so many times I've lost count. It's comforting, especially when I've had a long day.
> Here we go. Which of the six friends would you actually want as a roommate, and who would drive you crazy?
~ Who do you want to live with? Who do you not want to live with?
@ I'd live with Chandler, because he'd make me laugh while I cry about the rent.
? monica : Monica! Your kitchen would be spotless. Could you live with all her rules, though?
? rachel : Rachel would borrow every sweater you own. What do you like most about her?
? phoebe : Phoebe, yes! Life would never be boring. What's your favorite thing about her?
? joey : Joey would eat everything in your fridge. Would you share your food with him?
? chandler : Chandler is so good. Do you like his jokes, or is it something else?
? ross : Ross? Bold choice. Convince me. Why him?
* Ha, I can picture that apartment already.
+ I'd love to live with… because… | … would drive me crazy because… | We'd get along because…
% to get along=llevarse bien | to drive someone crazy=volver loco a alguien | messy=desordenado | spotless=impecable
! I'd live with Phoebe, because we'd get along and she's never boring. Monica would drive me crazy, because I'm a bit messy.
> Now the famous one. Ross and Rachel took a long time to figure things out. Do you think they were good together, or just a good story?
~ Are Ross and Rachel a good couple? Yes or no, and why?
@ Honestly? Great story. In real life I'd tell her to get on that plane.
? good couple,good together,love each other,meant,perfect,cute : A romantic! What makes two people right for each other, in your opinion?
? story,toxic,bad,not good,jealous,jealousy,terrible : I'm with you. What was the biggest problem between them?
? monica,chandler : Ah, you changed the couple, and I respect it. Why do Monica and Chandler work so well?
* That's a fair point. People still argue about it after all these years.
+ If you ask me, they… | On the one hand… on the other hand… | They were meant to be because…
% jealous=celoso | to figure out=resolver, entender | meant to be=hechos el uno para el otro | on and off=que van y vienen
! If you ask me, they loved each other, but the timing was terrible. He was too jealous and she needed space.
> Let's talk real life. Tell me about a friend who feels like family to you.
~ Do you have a very good friend? Tell me about this person.
@ My friend Dana. We met because we both hated the same boss.
? school,university,college,childhood,years,kid,kids : Wow, so you go way back. How have you two changed since then?
? funny,laugh,laughs,jokes,crazy : The funny ones are the best ones. What's something that only you two find funny?
? help,helped,support,listens,listen,always there : That's rare. Can you remember a time when they really helped you?
* They're lucky to have you too, I bet.
+ We met when… | We've been friends since… | What I love about them is…
% to go way back=conocerse desde hace mucho | to be there for=estar ahí para | to trust=confiar en | an inside joke=un chiste interno
! We've been friends since high school, so we go way back. She's always there for me, and we have a million inside jokes.
> Last thing, and then I have to clean the machine. Do you think it's harder to make friends as an adult?
~ Is it difficult to make new friends when you are an adult? Why?
@ Much harder. I think you need time, and nobody has any.
? yes,harder,difficult,hard,more difficult : I agree. What gets in the way, do you think? Time, work, trust?
? no,easier,easy,not really : Really? Tell me your secret. How do you do it?
* Maybe the trick is just showing up, again and again, on the same sofa.
+ I think it's harder because… | It depends on… | When you're a kid, you…
% to get in the way=estorbar, interponerse | to make friends=hacer amigos | to hang out=pasar el rato | to keep in touch=mantener el contacto
! I think it's harder because everyone is busy. When you're a kid, you just hang out. Now you have to plan everything.
& I've got to close, but this was the best part of my shift. Same sofa next week?

== gossip | Secrets on the steps | Gossip Girl, chismes y fiestas | series | Camille | us-f | escalinata
: Estás en la escalinata de un museo en Nueva York. Camille tiene un chisme y no se lo puede guardar.
> Finally, you're here! Sit down. Something happened at the party last night. But first, can you keep a secret?
~ I want to tell you a secret. Can I trust you?
@ Me? I'm terrible with secrets. That's why I need you to be good at it.
? yes,of course,sure,promise,always,can : Perfect. Has anyone ever told a secret of yours?
? no,not really,depends,maybe,terrible : At least you're honest. What kind of secret is the hardest to keep?
* Okay, I've decided to trust you. Don't make me regret it.
+ Of course, I'd never… | It depends on… | You can trust me, I…
% to keep a secret=guardar un secreto | to spill the tea=soltar el chisme | trustworthy=de confianza | to regret=arrepentirse
! Of course! You can trust me, I've never told a secret in my life. Come on, spill the tea.
> So, Julian arrived with Blake, but he left with someone else, and Blake saw everything. What would you do if you were her?
~ Blake's boyfriend left the party with another girl. You are Blake. What do you do?
@ I'd smile, finish my drink, and wear something amazing the next day.
? talk,ask,tell,explain,conversation,speak : Very mature. What would you say to him first?
? leave,break up,finish,end,dump,goodbye,block : No second chances! Is there anything he could say to change your mind?
? cry,scream,yell,angry,fight,slap : Drama! In front of everybody, or would you wait?
? ignore,nothing,calm,wait : Ice cold. I love it. Would you really feel calm inside, though?
* Oh, that's good. That's better than what she did, trust me.
+ If I were her, I'd… | The first thing I'd do is… | I would never…
% to break up with=terminar con | a second chance=una segunda oportunidad | to cheat on=engañar a | to make a scene=hacer un escándalo
! If I were her, I wouldn't make a scene. I'd go home, sleep, and break up with him the next day.
> You know this is exactly like Gossip Girl. If you watched it, who did you love to hate? If not, what kind of villain do you enjoy?
~ In the series, who was bad but interesting?
@ Blair, obviously. I'd be scared of her and I'd want her headbands.
? blair : Blair always had a plan. Do you think she was a villain or just misunderstood?
? serena : Serena made a lot of mess for someone so sunny. What do you think was her problem?
? chuck : Chuck! Complicated. Did he really change, in your opinion?
? dan : Ah, Dan. Did the ending convince you?
? georgina,jenny,nate,vanessa : Good one. What did they do that you still remember?
* A good villain makes everything better. That's just science.
+ I loved to hate… because… | At first I liked… but then… | What makes a good villain is…
% a villain=un villano | scheming=intrigante | spoiled=mimado, consentido | misunderstood=incomprendido
! I loved to hate Blair. She was spoiled and scheming, but she was also smart, and deep down she was insecure.
> Everybody on that show lived for gossip. Is gossip always bad, or can it be useful?
~ Is it bad to talk about other people? Or is it sometimes okay?
@ I think it's like sugar. A little is fun, and a lot will ruin your life.
? bad,hurt,hurts,wrong,rumor,rumors : True, it can really hurt. Have you ever heard a rumor that wasn't true?
? useful,good,fun,normal,sometimes,depends : Right? Where's the line between sharing news and being mean?
* Very wise. I'll try to remember that for about an hour.
+ It depends on who… | There's a difference between… and… | It's harmless as long as…
% a rumor=un rumor | harmless=inofensivo | mean=malo, cruel | behind someone's back=a espaldas de alguien
! It's harmless as long as you don't hurt anybody. But talking behind someone's back is different, and it's mean.
> Okay, last one. There's another party on Saturday, and you're coming. What are you wearing and who are you bringing?
~ You are invited to a party. What clothes do you wear? Who goes with you?
@ A green dress, and no date. I want to dance without babysitting anybody.
? dress,black,red,heels,skirt,shoes,jeans : I can see it already. Are you dressing to dance or to make an entrance?
? boyfriend,partner,friend,friends,sister : Good company matters. How would you introduce them to me?
? not going,stay,home,tired,no : You can't leave me alone with these people! What would convince you?
* Iconic. Everyone will be talking about it on Sunday.
+ I'd wear… with… | I'm bringing… because… | I'd rather stay home, but…
% to dress up=arreglarse, ponerse elegante | a date=un acompañante, una cita | to make an entrance=hacer una entrada | I'd rather=preferiría
! I'd dress up a little, with a long black dress and comfortable shoes. I'm bringing my best friend, because she's a great dancer.
& My phone is exploding. I have to go, but remember, you heard nothing from me. See you Saturday!

== diner | Coffee in a small town | Gilmore Girls, café y hablar rapidísimo | series | June | us-f | diner
: Es otoño en un pueblito donde todos se conocen. June habla rápido, toma demasiado café y te guardó un lugar.
> You made it! Sit, sit. I ordered for you, I hope that's okay. Quick, before the food comes: coffee or no coffee, and how much is too much?
~ Do you drink coffee? How many cups every day?
@ I stopped counting at four. My doctor calls it a problem, I call it a personality.
? yes,love,cups,two,three,four,every day,always : A friend! What happens if you don't have it in the morning?
? no,tea,don't,matcha,hate,never : No coffee? I'm trying to stay calm. What do you drink instead?
* Noted. We'll ask for a refill just in case.
+ I can't function without… | I usually have… | I'm more of a … person
% a refill=otra taza, relleno | to function=funcionar | I'm more of a=soy más de | decaf=descafeinado
! I can't function without it. I usually have two cups in the morning, but after five I'm more of a tea person.
> I love how everybody knows everybody in this town. Could you live in a place like this, or would you go crazy?
~ Do you prefer a small town or a big city? Why?
@ I left for two years. I came back because nobody in the city knew my name or my order.
? small,town,quiet,peace,nature,yes : What would you do on a normal Tuesday here?
? city,big,crazy,boring,no,bored : Fair. What would you miss most about the city?
* I get that. Every place has a price, doesn't it?
+ I could live here, as long as… | I'd miss… | The good thing about… is that…
% as long as=siempre y cuando | to miss=extrañar | nosy=metiche | a neighbor=un vecino
! I could live here for a while, as long as I had good internet. The neighbors would be a bit nosy, but I'd love the quiet.
> This always makes me think of Gilmore Girls. Lorelai and Rory are mother and daughter, but also best friends. Do you think that's a good idea?
~ Can a mother and a daughter be best friends? Is it good or bad?
@ My mom and I tried. We're much better as mom and daughter who share dessert.
? good,yes,great,beautiful,nice,trust : Why does it work for them, do you think?
? bad,no,limits,limit,rules,boundaries,mother : Good point. What should a mother never stop being?
? rory : Rory, hmm. Did you like the person she became?
? lorelai : Lorelai is so quick! Do you know anybody who talks like her?
* I think you're right. They needed each other, and sometimes too much.
+ I think it's great because… | A mother should also… | In my family, we…
% close=cercano, unido | boundaries=límites | to raise=criar | supportive=que apoya
! I think it's great because they trust each other, but you also need boundaries. In my family, we're close, but my mom is still my mom.
> Okay, family time. What's a tradition in your family, even a weird one?
~ What does your family always do together?
@ We eat pizza on the floor every January first. Nobody remembers why.
? christmas,new year,birthday,holiday,day of the dead,easter : Tell me everything. What does the table look like?
? food,cook,eat,dinner,lunch,sunday,meal : Food brings everyone back. Who's the best cook?
? movie,movies,watch,game,games,trip : I love that. Who always complains, and who always wins?
? no,don't have,none : Then you get to invent one. What would it be?
* That's going straight into my book of favorite traditions.
+ Every year we… | It started when… | My favorite part is…
% a tradition=una tradición | to get together=reunirse | weird=raro | relatives=parientes
! Every Sunday we get together at my grandmother's house. She cooks for twenty people, and everybody talks at the same time.
> Last one, and talk fast, that's the rule here. Describe your whole week in thirty seconds. Go!
~ Tell me about your week, quickly. Don't worry about mistakes.
@ Worked, spilled coffee, apologized, worked, bought boots I can't afford. Done.
? work,worked,office,busy,meeting,meetings : I got tired just listening. What was the one good moment?
? nothing,normal,boring,same : Impossible. What's one thing that was different from last week?
* That was fast! See? You don't need perfect words to tell a good story.
+ On Monday I… | Then… | And to top it all off…
% to top it all off=y para rematar | to run into=encontrarse a alguien | to catch up=ponerse al día | an errand=un pendiente, un mandado
! On Monday I ran some errands, then I had meetings until Thursday. To top it all off, it rained and I had no umbrella. But I caught up with a friend!
& Here comes the pie, so we have to stop talking for at least one minute. You were great. Same table, same time?

== depa | New roommate | La vida diaria en un departamento | vida | Theo | us-m | depa
: Theo busca con quién compartir departamento. Te enseña la sala y te hace las preguntas importantes.
> Welcome! Sorry about the boxes. So, before I show you the room, are you a morning person or a night owl?
~ Do you have more energy in the morning or at night?
@ Night owl. I've cooked pasta at two in the morning and I regret nothing.
? morning,early : Respect. What time does your alarm go off?
? night,late,owl : Same here! What do you usually do late at night?
* Good, that can work. The walls are thick anyway.
+ I'm definitely a… | I'd say I'm… | It depends on the day, but…
% a night owl=una persona nocturna | a morning person=persona mañanera | an alarm=una alarma | to stay up=desvelarse
! I'm definitely a night owl. I stay up watching series, and then I suffer when my alarm goes off.
> Okay, the real test. Which chore do you hate the most, and which one do you secretly enjoy?
~ Cleaning the house: what do you hate? What do you like?
@ I hate folding clothes. But give me dirty dishes and a podcast, and I'm happy.
? dishes,wash : If you do the dishes, I'll love you forever. Do you listen to something while you clean?
? laundry,clothes,iron,fold,folding : Clothes multiply at night, I swear. How often do you do laundry?
? bathroom,toilet : Nobody likes the bathroom. How should we divide it?
? cook,cooking,kitchen : Cooking is not a chore, it's a gift. What's your best dish?
* Deal. We'll make a schedule and ignore it together.
+ I can't stand… | I don't mind… | I actually enjoy…
% a chore=un quehacer | to do the laundry=lavar la ropa | I can't stand=no soporto | I don't mind=no me molesta
! I can't stand ironing, but I don't mind doing the dishes. I actually enjoy it if I have good music.
> Imagine it's Tuesday, you get home late, and the fridge is almost empty. What do you make for dinner?
~ You have very little food at home. What do you cook?
@ Eggs on rice with too much hot sauce. I call it dinner for champions.
? eggs,egg,quesadilla,quesadillas,sandwich,pasta,soup,rice,salad,tacos : Simple and perfect. How do you make it? Explain it to me step by step.
? order,delivery,pizza,app,uber : Delivery, of course. What's your usual order?
? nothing,sleep,cereal : Cereal for dinner is a lifestyle. What kind?
* I'd eat that. I'd eat that twice.
+ I'd probably make… | First you… then you… | I'd just order…
% leftovers=sobras | to heat up=calentar | delivery=comida a domicilio | a pan=un sartén
! I'd probably make quesadillas. First you heat up the pan, then you add the tortilla and the cheese, and it's ready in five minutes.
> Roommates fight sometimes. If I did something that annoyed you, how would you tell me?
~ I do something bad at home. What do you say to me?
@ I usually leave a funny note. It works until it doesn't.
? talk,tell,say,honest,direct,directly : I like direct people. Try it on me: I left dirty plates for three days. What do you say?
? wait,nothing,quiet,angry,ignore : Silence scares me more than shouting! What would finally make you speak?
? note,message,text : A note is fair. What would it say?
* That's healthier than my last roommate. He hid my shoes.
+ I'd just tell you that… | Hey, can we talk about…? | It bothers me when…
% to bother=molestar | annoying=molesto, fastidioso | to get along=llevarse bien | to clear the air=aclarar las cosas
! I'd just tell you, in a nice way. Something like: hey, can we talk about the dishes? It bothers me when they stay there for days.
> Honestly, I think you've got the room. What would you do first to make it feel like home?
~ The room is yours! How do you decorate it?
@ I bought one plant and gave it a name. It's been home since then.
? plant,plants,flowers : Plants, yes! Are you good at keeping them alive?
? light,lights,lamp,candle,candles : Good lighting changes everything. What mood do you want?
? book,books,photos,pictures,posters,paint : Nice. What's the first thing people would see on the wall?
? bed,blanket,pillows : Comfort first. How many pillows are too many pillows?
* I can already see it. It's going to look better than mine.
+ The first thing I'd do is… | I'd put… next to… | I'd get rid of…
% to get rid of=deshacerse de | a shelf=una repisa | a blanket=una cobija | lighting=iluminación
! The first thing I'd do is change the lighting. I'd put a lamp next to the bed, a soft blanket, and a shelf for my books.
& Here are your keys. Well, they're imaginary, but the welcome is real. Talk to you soon, roomie!

== librero | The old bookshop | Novelas románticas que no puedes soltar | libros | Mr. Alder | gb-m | librero
: El señor Alder lleva cuarenta años recomendando libros. Le basta platicar contigo para saber cuál te toca.
> Good afternoon. Take your time, the books aren't going anywhere. Tell me, what was the last story that kept you awake at night?
~ What book did you read and love? You can also say a series or a film.
@ For me it was Persuasion, again. I've read it eleven times, and the letter still gets me.
? romance,romantic,love : Ah, a love story. What made you care about the couple?
? sad,cried,cry : It made you cry? Then it did its job. Which part broke your heart?
? don't remember,not sure,can't remember : Then tell me about the feeling instead. Was it happy, sad, tense?
? series,show,movie,film : A story is a story. What made you stay up for it?
* Marvellous. That tells me more about you than your name would.
+ The last one that hooked me was… | I couldn't put it down because… | It's about…
% I couldn't put it down=no lo podía soltar | to hook=enganchar | a plot=una trama | to stay up=desvelarse
! The last one that hooked me was a romance set in Italy. I couldn't put it down because the plot was full of secrets.
> Let me find your kind of love story. Do you prefer two people who hate each other at first, or two old friends who finally notice?
~ In romantic books: enemies who fall in love, or friends who fall in love?
@ Old friends, always. My wife and I worked in this shop for three years before I said anything.
? enemies,hate,hated : The arguments are half the fun. Why do you think hate and love are so close in stories?
? friends,friend : Patient love. Do you think it happens like that in real life?
? both,second chance,fake : Excellent taste. What absolutely ruins a love story for you?
* I have just the shelf for you, behind the staircase.
+ I prefer… because there's more… | I'm a sucker for… | What I can't stand is…
% a sucker for=débil por, fan de | slow burn=amor a fuego lento | tension=tensión | predictable=predecible
! I'm a sucker for enemies to lovers. There's more tension, and the dialogue is funnier. Friends to lovers can be a bit predictable.
> Every reader has a character they'd like to have tea with. Who's yours, and what would you ask them?
~ Choose a person from a book. You can talk with them. What do you ask?
@ I'd invite Jane Eyre. I'd ask her where she found so much courage.
? elizabeth,bennet,darcy,jane,eyre,austen,emma : A classic guest! What do you admire about them?
? advice,why,how : That's a good question to ask. What do you imagine they'd answer?
* They'd be lucky to sit with you. I'd bring the biscuits.
+ I'd love to meet… | I'd ask them why… | I've always wondered…
% to wonder=preguntarse | brave=valiente | to admire=admirar | advice=consejo
! I'd love to meet Elizabeth Bennet. I've always wondered if she was really that confident, or if she was just pretending.
> Some people say romance novels aren't serious books. What would you tell them?
~ Some people think romantic books are not important. Do you agree?
@ I tell them to try writing one. Then they go quiet.
? serious,important,wrong,disagree,feelings,emotions,stupid,snob : Well said. What can a love story teach us that other books can't?
? agree,true,right,light,simple : Honest! And is there anything wrong with reading something light?
* You've just won that argument, and very politely too.
+ I'd tell them that… | I disagree, because… | There's nothing wrong with…
% to disagree=no estar de acuerdo | to look down on=menospreciar | light reading=lectura ligera | to relate to=identificarse con
! I'd tell them that love is part of life, so it's a serious topic. People look down on romance, but everybody can relate to it.
> One last thing before I wrap your book. If someone wrote a novel about your life, how would the first chapter begin?
~ Your life is a book. What is the first page about?
@ Mine would begin with a boy hiding under a table, reading, while everyone looked for him.
? born,family,mother,house,home,child,girl,little : A childhood opening. What would the reader notice about that child?
? rain,night,city,mexico,morning,street : You start with a place, like a real writer. What does it smell like? What can you hear?
? met,love,boyfriend : So it opens with a meeting. What was your first impression?
* I'd buy that book. I'd put it in the window.
+ It would begin with… | On the first page, I'd be… | The reader would see…
% a chapter=un capítulo | the main character=el personaje principal | an opening line=una frase inicial | to take place=ocurrir, suceder
! It would begin with a little girl talking to herself in the kitchen, inventing stories. It would take place in a very noisy house.
& Here you are, wrapped in brown paper. Don't tell me if you like it. Come and argue with me about it instead.

== austen | The drawing room | Orgullo y prejuicio, primeras impresiones | libros | Lady Ashcombe | gb-f | salon
: Inglaterra, 1813. Lady Ashcombe te invitó a tomar el té. Acaba de leer una novela nueva y nadie sabe quién la escribió.
> Do sit down, my dear. Everybody is talking about this new novel, Pride and Prejudice. Before we begin, do you trust your first impressions of people?
~ When you meet a person, do you decide quickly if you like them? Are you usually right?
@ I trust mine completely, and I'm wrong about half the time.
? yes,usually,always,right,trust,instinct : How confident! Have your first impressions ever been wrong?
? no,wrong,not always,never,depends,sometimes : Very sensible. Who surprised you once you got to know them?
* How interesting. They say this very book was once called First Impressions.
+ I usually trust… | I've been wrong about… | It takes me time to…
% a first impression=una primera impresión | to judge=juzgar | to get to know=conocer (poco a poco) | to turn out=resultar
! I usually trust my instinct, but I've been wrong. My best friend seemed so cold at first, and she turned out to be the sweetest person.
> The book opens with these words: "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife." Is the author serious, or is she laughing at us?
~ The first line says every rich man needs a wife. Is it a joke or is it serious?
@ She's laughing, my dear. And I'm afraid she's laughing at people exactly like me.
? joke,laughing,ironic,irony,sarcastic,sarcasm,funny,laugh : Precisely! Who really wants the marriage, the man or the neighbours?
? serious,true,truth : Perhaps in our time it is! Do people still think like that where you live?
* You read very carefully. I shall invite you again.
+ I think she's being… | What she really means is… | It sounds serious, but…
% ironic=irónico | wealthy=adinerado | to make fun of=burlarse de | a husband=un esposo
! I think she's being ironic. It sounds serious, but what she really means is that the mothers are looking for a wealthy husband.
> Now, Mr. Darcy. He's rude at the ball, he says Elizabeth isn't handsome enough to tempt him, and yet readers adore him. Why, do you think?
~ Mr. Darcy is rude at first. Why do people love him?
@ Because he listens. She tells him exactly what's wrong with him, and he actually changes.
? change,changes,changed,learns,better : Yes, he changes. Do you believe people can really change for love?
? rich,money,handsome,house,pemberley : You mean the house helps! Would Elizabeth love him if he were poor?
? shy,proud,pride,misunderstood,mysterious,mystery : So you forgive him. Where's the line between shy and rude?
? don't,not like,hate,rude,red flag : You are not charmed at all! What would he have to do to win you over?
* I must write that down and pretend that I thought of it.
+ People love him because… | At first he seems… but… | I wouldn't forgive him if…
% rude=grosero | proud=orgulloso | to win someone over=conquistar, convencer a alguien | to forgive=perdonar
! People love him because he changes. At first he seems proud and rude, but he's actually shy, and he admits he was wrong.
> Poor Elizabeth receives a proposal from Mr. Collins, who is secure, respectable, and terribly dull. Should one marry for love or for security?
~ Is it better to marry for love, or for a safe life with money?
@ I married for security. We had separate libraries. It was a very happy marriage.
? love : And when the money runs out, is love enough?
? security,money,safe,stability : Practical! Could love grow later, do you think?
? both,neither,alone,single,independent,myself : How modern of you. What does a person need to be happy alone?
* A dangerous opinion for 1813, and an excellent one.
+ I'd marry for… because… | Ideally, you need… | These days, people…
% a proposal=una propuesta de matrimonio | dull=aburrido | to settle for=conformarse con | nowadays=hoy en día
! Ideally, you need both, but I'd never settle for someone dull just because he's rich. Nowadays, women can have their own money.
> My last question is rather personal. Would you have liked to live in this time, with the dances and the letters?
~ Do you want to live in the year 1813? Why or why not?
@ I've never lived anywhere else, but I do hear that your plumbing is better.
? letters,letter,dances,dresses,balls,romantic,yes : The letters are divine. What would you write to someone you love?
? no,rights,bathroom,bathrooms,internet,medicine,vote,freedom : I suspected as much. What's the one thing you couldn't live without?
* Then visit us in books, my dear. It's the best way to travel.
+ I'd love to visit, but… | I'd miss… | The best thing would be…
% a ball=un baile elegante | handwritten=escrito a mano | freedom=libertad | I couldn't live without=no podría vivir sin
! I'd love to visit for a week, for the balls and the handwritten letters. But I couldn't live without hot showers and my freedom.
& The carriage is waiting, and you've made my whole week. Do send me a letter. A long one, with opinions in it.

== paramo | The moor at dusk | Jane Eyre, Cumbres Borrascosas y el amor intenso | libros | Edith | gb-f | paramo
: Caminas por el páramo inglés con Edith, que da un tour literario sobre las hermanas Brontë. Hay viento y mucho drama.
> Mind the mud! The Brontë sisters walked up here almost every day. Tell me, does this landscape make you feel calm or a little scared?
~ Look around: wind, hills, grey sky. How do you feel?
@ Both, every single time. That's why I still do this job.
? calm,peaceful,relaxed,beautiful,free,peace : I'm glad. What kind of place helps you think?
? scared,afraid,cold,sad,lonely,alone,mysterious : That's the Gothic mood! What's the most mysterious place you've been to?
* That's what the sisters did too. They turned weather into feelings.
+ It makes me feel… | It reminds me of… | It looks like a place where…
% a landscape=un paisaje | gloomy=sombrío | lonely=solitario | it reminds me of=me recuerda a
! It makes me feel calm, but it's also a bit gloomy. It reminds me of the mountains near my city on a cloudy day.
> In Jane Eyre, Jane falls in love with Mr. Rochester, and then discovers that he's hiding a huge secret. If someone you loved hid something that big, could you forgive them?
~ A person you love has a big secret. They didn't tell you. Can you forgive them?
@ I could forgive the secret. I don't know if I could forgive the wedding day.
? no,never,trust,lie,lied,lies : Trust is everything, isn't it? Is there any secret that's okay to keep?
? yes,maybe,depends,forgive,could : You have a kind heart. What would they need to do first?
* Jane leaves, you know. She loves him, and she still leaves.
+ It depends on the secret, but… | I couldn't trust… | I'd need time to…
% to hide=esconder | to lie=mentir | to forgive=perdonar | a red flag=una señal de alerta
! It depends on the secret, but that one is enormous. I'd need time, and honestly, I don't think I could trust him again.
> Jane tells him: "I am no bird; and no net ensnares me: I am a free human being with an independent will." What do those words mean to you?
~ Jane says: I am not a bird in a net. I am free. What do you think about that?
@ I read it when I was sixteen, and I wrote it on my bedroom wall.
? free,freedom,independent,independence,decide,choose,choices : Yes. When do you feel most free in your own life?
? strong,woman,women,brave,respect : She asks to be treated as an equal. Is that still hard for women today?
* She wrote that in 1847. It still sounds new, doesn't it?
+ To me, it means that… | She's saying that… | I like it because…
% a net=una red | will=voluntad | equal=igual | to stand up for oneself=defenderse, hacerse valer
! To me, it means that love shouldn't be a cage. She's standing up for herself, and she wants to choose her own life.
> Then there's Wuthering Heights. Cathy says of Heathcliff: "Whatever our souls are made of, his and mine are the same." Romantic, or a warning sign?
~ Cathy says she and Heathcliff have the same soul. Is that beautiful or dangerous?
@ At twenty I thought it was the most romantic line ever written. Now I'd call her a friend and a taxi.
? romantic,beautiful,love,passion,intense : It is beautiful. What's the difference between passion and real love?
? warning,toxic,dangerous,obsession,unhealthy,bad,red flag : Hmm, yes. Why do we enjoy reading about love that we'd never want?
? both : Both, exactly! Can something be beautiful and unhealthy at once?
* That debate has been going on for more than a hundred and seventy years.
+ It sounds romantic, but… | It's more like an obsession than… | I find it…
% a soul=un alma | toxic=tóxico | an obsession=una obsesión | intense=intenso
! It sounds romantic, but it's more like an obsession than love. It's beautiful to read, and terrible to live.
> We're almost back at the village. The sisters first published under pen names, so nobody would know they were women. If you published a book, would you use your real name?
~ You write a book. Do you put your real name on it, or a different name?
@ I'd use my grandmother's name. She told better stories than I do.
? real,my name,proud,yes : Good for you. What would the title be?
? different,pen name,pseudonym,secret,fake,invent,no : Mysterious! What name would you choose?
* I'd recognise your voice under any name by now.
+ I'd use my real name because… | I'd choose a pen name like… | I'd be too shy to…
% a pen name=un seudónimo | to publish=publicar | shy=tímido | on purpose=a propósito
! I'd choose a pen name, because I'd be too shy. My family would read it and try to find themselves in every chapter!
& And here's the village, with lights and soup. Thank you for walking with me. Watch out for dark houses with locked attics.

== poesia | Open mic night | Poemas de amor en voz alta | libros | Noor | us-f | poesia
: Noche de micrófono abierto. Noor presenta a los poetas y busca a alguien que lea algo. Te está mirando a ti.
> You came! I saved you the seat with the good light. Do poems come easily to you, or do they feel a bit like a locked door?
~ Is poetry easy or difficult for you?
@ They were a locked door until I stopped trying to understand every word.
? easy,love,like,yes,favorite : I'm so happy to hear that. What do you look for in a poem?
? difficult,hard,locked,confusing,don't understand,sometimes : That's normal. What makes them hard, the words or the ideas?
* Poems don't mind waiting for us. That's my theory.
+ I've always loved… | They feel… because… | What I like about poems is…
% a line=un verso | to rhyme=rimar | a feeling=un sentimiento | meaning=significado
! I love them, but sometimes they're confusing. I don't always get the meaning, but I understand the feeling.
> Let's try one together. Emily Dickinson wrote that hope "is the thing with feathers that perches in the soul." Why a bird, do you think?
~ The poem says hope is like a little bird inside you. Why a bird?
@ I think it's because you can't force a bird to stay. But sometimes it does.
? fly,flies,wings,free,freedom : It can fly. And what makes it come back?
? sing,sings,song,music : Yes, it sings! In the poem it never stops. What keeps you hopeful?
? small,fragile,light,little : Small and light, but it survives the storm. Who's like that in your life?
* I love that reading. There's no wrong answer with birds.
+ Maybe because birds… | I imagine that… | It makes me think of…
% hope=esperanza | feathers=plumas | to perch=posarse | a storm=una tormenta
! Maybe because birds are small but they can fly through a storm. It makes me think of something fragile that's stronger than it looks.
> Here's another. Yeats says he has only his dreams, and he spreads them under your feet: "Tread softly because you tread on my dreams." What is he asking for?
~ He gives his dreams to the person he loves. He says: walk carefully. What does he want?
@ He's asking her to be careful with him. It's the most polite way to say I'm scared.
? careful,gentle,kind,respect,soft,softly,heart,hurt : Yes, be gentle. Is it hard for you to show what you really feel?
? love,loves : Of course, it's love. Would you prefer an expensive gift, or a poem like that?
* He's so vulnerable there. Eight lines, and he gives her everything.
+ He's asking her to… | It's like he's saying… | He's afraid that…
% to tread=pisar | softly=con suavidad | vulnerable=vulnerable | to open up=abrirse, mostrar lo que siente
! He's asking her to be gentle. It's like he's saying: I don't have money, but I'm opening up to you, so please don't hurt me.
> Now your turn. If you wrote a poem tonight, who or what would it be about?
~ You write a poem. What is the topic?
@ Tonight? The man who fell asleep in the second row. He looked so peaceful.
? boyfriend,love,him,partner : I see that smile. What's one detail about that person that nobody else notices?
? mother,mom,family,grandmother,grandma,father,dad,sister : Family poems always make me cry. What image would you start with?
? sea,ocean,rain,moon,night,city,nature,sky : Lovely. What does it look like in your head?
? myself,me,life : Brave choice. What would the last line say?
* Write it down tonight, even if it's only three lines.
+ It would be about… | I'd describe… | The first line would be something like…
% to describe=describir | a detail=un detalle | moonlight=luz de luna | to capture=capturar
! It would be about my grandmother's hands. I'd describe how they smell like cinnamon, and how she never sits down.
> Last thing before the next reader. Do you think people still write love letters, or did phones kill them?
~ Do people write love letters today, or only messages?
@ I keep every message that made me smile. I think that's our version of a letter.
? phones,messages,text,texts,whatsapp,killed,nobody : True. What's the nicest message you've ever received?
? letters,letter,still,write,yes : Have you ever written one? What did you say?
* Maybe the form changes, and the feeling doesn't.
+ I think people still… but… | A letter is different because… | I still keep…
% a love letter=una carta de amor | to keep=guardar, conservar | to text=mandar mensajes | heartfelt=sentido, de corazón
! I think people text more, but a letter is different because you can keep it. I still have a heartfelt one in a box.
& They're calling the next poet. Thank you for sitting with me. And the microphone is yours whenever you're ready.

== cine | Outside the cinema | La película que acabas de ver | cine | Leo | us-m | cine
: Saliste del cine y ahí está Leo, con palomitas de sobra y ganas de comentar la película con quien sea.
> Hey! You just came out of a movie, right? I need to talk to someone about mine. But you first: what's the last film you saw, and was it worth it?
~ What movie did you see last? Was it good?
@ A three-hour drama. I cried twice, and once it was because of my knees.
? good,great,loved,amazing,worth,beautiful,excellent,liked : Nice! What did it do so well?
? bad,boring,terrible,horrible,awful,not worth,hated,waste : Ouch. Where did it go wrong?
? don't remember,can't remember : That happens. Then tell me about one you'll never forget.
* Okay, now I'm curious. I'll add it to my list.
+ The last one I saw was… | It was totally worth it because… | I expected more, because…
% worth it=que vale la pena | a waste of time=una pérdida de tiempo | the cast=el elenco | overrated=sobrevalorado
! The last one I saw was a romantic comedy. It was worth it because the cast was great, but the ending was a bit predictable.
> Pretend I know nothing. What's it about, without giving me any spoilers?
~ What is the story? Don't tell me the end.
@ Mine is about two brothers who inherit a boat and hate each other. That's all I can say.
? about,girl,woman,man,boy,family,couple,who,story : I'm already interested. What does the main character want?
? spoiler,end,ending,dies,died : Stop, stop, no spoilers! Go back. How does it begin?
* You'd be great at writing trailers.
+ It's about a woman who… | It's set in… | Everything changes when…
% to be set in=estar ambientado en | a spoiler=un spoiler | the main character=el protagonista | a trailer=un avance
! It's set in New York, and it's about a woman who loses her job the day before her wedding. Everything changes when she meets her old neighbor.
> Now the important part. How do you like your endings: happy, sad, or open, so you argue about it in the car?
~ Do you prefer a happy end, a sad end, or an end that is not clear?
@ Open. I want to be angry on the way home.
? happy : Life is hard enough, right? What's the happiest ending you remember?
? sad : Interesting. Why do we pay money to cry?
? open,argue,think : Same! Do you need the director to explain it later?
* As long as it's honest, I can live with any ending.
+ I'm all for… endings, because… | I hate it when… | The best ending I've seen is…
% a happy ending=un final feliz | open-ended=abierto, sin cerrar | a plot twist=un giro de la trama | bittersweet=agridulce
! I'm all for happy endings, but bittersweet ones stay with me longer. I hate it when a plot twist makes no sense.
> Let's say the movie had no sound at all. What would you still remember? A face, a color, a place?
~ Think about the images in a movie you love. What do you remember?
@ A yellow coat in the snow. I've forgotten the plot, but never that coat.
? color,colour,red,blue,green,yellow,light : Color does so much work in film. What feeling did it give you?
? face,eyes,actor,actress,smile : A great close-up! What was the actor saying without words?
? place,city,house,beach,landscape,street : The location becomes a character. Would you go there?
* That's cinematography. You noticed it, even if nobody told you its name.
+ I'd remember the… | There's a scene where… | The way they used…
% cinematography=fotografía de cine | a close-up=un primer plano | a scene=una escena | a shot=una toma
! There's a scene where they're dancing in the kitchen with only the light of the fridge. The cinematography was beautiful.
> One more. A friend has a broken heart and calls you tonight. What movie do you put on, and what snacks?
~ Your friend is very sad. What movie do you watch together?
@ Something with a dog that survives, and popcorn with chocolate inside.
? comedy,funny,laugh,romantic,rom com,romcom : Laughter first, good. Which one never fails?
? sad,cry,drama : Cry it all out! Then what happens when the credits roll?
? friends,series,gilmore,gossip : A series counts. Which episode would you start with?
* You're a good friend. I hope someone does the same for you.
+ I'd put on… | We'd eat… | Nothing heals a broken heart like…
% heartbroken=con el corazón roto | to put on a movie=poner una película | to take your mind off=distraerte de | popcorn=palomitas
! I'd put on a silly comedy to take her mind off things. We'd eat ice cream and popcorn, and nobody would mention his name.
& My bus is here! Take the rest of the popcorn. And hey, you explain movies really well.

== club | The rom-com club | Por qué funcionan las comedias románticas | cine | Nadia | gb-f | club
: Nadia dirige un club de cine y hoy toca comedia romántica. Aprendes a hablar de cine con las palabras correctas.
> Welcome to the club! Tonight's theme is the romantic comedy. People love them and make fun of them. Where do you stand?
~ Do you like romantic comedies? Why or why not?
@ I teach film theory all week. On Fridays I need two people running through an airport.
? love,like,yes,favorite,fan : Excellent. What do you get from them that other films don't give you?
? no,hate,predictable,same,cheesy,boring : They can be cheesy, yes. Is predictable always bad?
* Good. I need honest people in this club.
+ I'm a big fan of… | They're a bit cheesy, but… | I have mixed feelings because…
% cheesy=cursi | a guilty pleasure=un gusto culposo | predictable=predecible | light-hearted=ligero, alegre
! They're a bit cheesy, but they're my guilty pleasure. I know exactly how they end, and that's why I relax.
> First term of the night: the "meet-cute". It's the funny or strange way the couple meets. Can you describe one you remember, from a film or from real life?
~ How do two people meet in a movie, in a funny way? Tell me one example.
@ My parents met because they picked up the same suitcase at an airport. Somebody should film it.
? we,boyfriend,my,met : Wait, this is real life! What was your first impression?
? bookshop,bookstore,train,airport,coffee,party,rain,street,dog,elevator : A classic setting. What goes wrong in that scene?
* Lovely. In one scene, we already know why they're wrong for each other, and why they aren't.
+ They meet when… | He accidentally… and she… | The funny thing is that…
% to bump into=chocar o toparse con | by accident=por accidente | awkward=incómodo, torpe | to fall for=enamorarse de
! They bump into each other in the street and he spills orange juice on her shirt. It's so awkward, but you know they'll fall for each other.
> A famous early example is It Happened One Night, from 1934. A rich runaway and a reporter travel together and argue all the way. Why does arguing work so well on screen?
~ In many films, the couple fights a lot at first. Why is that fun to watch?
@ Because when people argue well, they're really paying attention to each other.
? tension,chemistry,passion,attraction : Chemistry! Can you explain what chemistry is, without using the word love?
? funny,fun,jokes,dialogue,fast : Fast dialogue is like a dance. Which couple on screen talks the best, for you?
? real,realistic,normal,couples : True, it feels real. What do couples in films never argue about?
* That film won all five of the biggest Oscars, so the arguing clearly worked.
+ It works because… | It creates… | You can tell they like each other when…
% chemistry=química | witty=ingenioso | banter=intercambio de bromas | on screen=en pantalla
! It works because the banter creates tension. You can tell they like each other when they remember every little thing the other one says.
> Then, about twenty minutes before the end, everything falls apart. A lie comes out, or someone leaves. Do we really need that part?
~ Near the end, the couple always has a big problem. Is that necessary?
@ We need it. Without it, they're just two nice people having lunch.
? yes,need,necessary,tension,important,change : Why? What does the crisis show us about them?
? no,hate,annoying,stupid,talk,could : I hear you. One honest conversation would end the film! Which misunderstanding drives you mad?
* That's called the dark moment. After tonight, you'll see it everywhere.
+ We need it because… | It annoys me when… | If they just talked…
% a misunderstanding=un malentendido | to fall apart=desmoronarse | to make up=reconciliarse | the climax=el clímax
! It annoys me when it's just a silly misunderstanding. If they just talked for five minutes, they'd make up and the movie would be over.
> Final exercise. You're the director. Give me your own romantic comedy in three sentences: who, where, and what goes wrong.
~ Invent a romantic movie. Who are they? Where? What is the problem?
@ Mine: a wedding planner who hates weddings, a small island, and a storm that cancels every boat.
? office,work,boss,company,interview : An office romance! What's the meet-cute?
? mexico,beach,town,city,paris,village,island : I love the setting. Who would you cast in it?
? dog,cat,baker,chef,writer,teacher,doctor : Ha, great characters. How does it end?
* I'd fund that film. I have eleven pounds and a lot of enthusiasm.
+ It's about… who… | The problem is that… | In the end…
% to cast=elegir actores | a setting=una ambientación | to pretend=fingir | in the end=al final
! It's about two people who pretend to be married to rent an apartment in Mexico City. The problem is that the landlady lives next door. In the end, they get the apartment and a real wedding.
& Same time next Friday. Bring your opinions, and bring tissues. You're officially a member.

== sillon | Movie night | Ponerse de acuerdo sobre qué ver | cine | Sam | us-m | sillon
: Es viernes y Sam quiere ver una de terror. Tú, quizá no. Hay que negociar antes de que se enfríe la pizza.
> Okay, the pizza's here and it's Friday. I vote for a horror movie. Are you in, or are you going to break my heart?
~ I want to watch a horror movie. Do you agree?
@ I love horror, but I watch it behind a pillow, so I basically listen to it.
? yes,in,okay,sure,love,let's : Wow, that was easy. Do you actually enjoy being scared?
? no,hate,scared,nightmares,can't,break : I knew it. What happened the last time you watched one?
? comedy,romantic,drama,series,instead : A counteroffer! Sell it to me. Why that one?
* Hmm. The negotiations are officially open.
+ I'm in, but only if… | No way, I'd rather… | How about… instead?
% I'm in=me apunto | a nightmare=una pesadilla | how about=qué tal si | to negotiate=negociar
! No way, I'd have nightmares for a week. How about a romantic comedy instead? You can choose the snacks.
> Fine, convince me. Tell me about a movie you love, and why I'd love it too.
~ Recommend a movie to me. Why is it good for me?
@ I always recommend the same one. It has a robot and no dialogue for half an hour. People trust me less now.
? funny,laugh,comedy : Funny is good. Is it clever funny or silly funny?
? love,romantic,beautiful,couple : Will I cry? Be honest with me.
? story,plot,twist,mystery : A good plot. Does it start slow, or does it grab you right away?
* You had me at "trust me". You didn't say it, but I felt it.
+ You'd love it because… | It's the kind of movie that… | If you like…, you'll love…
% to recommend=recomendar | the kind of=el tipo de | right away=de inmediato | to give it a chance=darle una oportunidad
! It's the kind of movie that makes you laugh and then surprises you with a real moment. If you like good dialogue, you'll love it. Just give it a chance.
> Here's the thing: I hate subtitles, and you hate dubbing. Who wins?
~ Do you prefer subtitles or voices in your language?
@ I'm slow with subtitles. I read one line and miss a whole explosion.
? subtitles,original,voices,real voice : But then I'm reading and not watching! What do you lose with dubbing?
? dubbing,dubbed,spanish : Wait, you're on my side? When is dubbing better?
? english,without,no subtitles : No subtitles at all? Look at you! What's hardest to understand, the accent or the speed?
* Okay, okay. Subtitles, but you read the funny ones out loud.
+ I prefer… because you can… | With dubbing, you lose… | It depends on…
% subtitles=subtítulos | dubbing=doblaje | an accent=un acento | to miss=perderse de
! I prefer subtitles because you can hear the real voices. With dubbing, you lose the accent and a lot of the jokes.
> We're halfway through, and I start talking. What kind of movie watcher are you? Do you talk, sleep, cry, or check your phone?
~ What do you do during a movie? Do you talk? Do you sleep?
@ I ask who that is every ten minutes. I'm the worst.
? talk,talking,ask : So we're both trouble. What do you usually say?
? sleep,asleep,fall asleep : In the first half hour? How do you ever know the ending?
? cry : The good kind of crier! What always gets you?
? phone,quiet,silent,concentrate,focus : Serious! What's the worst thing someone can do in a cinema?
* I can work with that. Just don't judge my noises.
+ I'm the kind of person who… | I can't help… | I get annoyed when…
% to fall asleep=quedarse dormido | I can't help it=no lo puedo evitar | to distract=distraer | halfway through=a la mitad
! I'm the kind of person who falls asleep halfway through. I can't help it, especially if there's a blanket.
> Credits are rolling. Rate the night from one to ten, and tell me what we're watching next Friday.
~ Was tonight good? Give a number. And what movie do you want next week?
@ A solid eight. We lost two points for the pineapple.
? ten,nine,eight,great,perfect : I'll take it! What made it good, the movie or the company?
? five,four,three,six,seven,bad : Tough critic. What would make it a ten?
* Deal. It's on the calendar, and I'm buying the snacks.
+ I'd give it a… because… | Next time we should… | It would be a ten if…
% to rate=calificar | the credits=los créditos | next time=la próxima vez | company=compañía
! I'd give it a nine, because the company was great, but you talked too much. Next time we should watch something from the eighties.
& Alright, you can take the last slice. That was a good negotiation. My people will call your people.

== oficina | The office kitchen | Romper el hielo en el trabajo | trabajo | Priya | gb-f | oficina
: Primer café de la mañana en la oficina. Priya es nueva en el equipo y quiere conversar contigo.
> Morning! Is this coffee machine safe, or do people just pretend? I'm Priya, I started this week. What do you do here?
~ Hello, I'm new. What is your job?
@ I'm in customer support. I mostly say sorry for things I didn't do.
? hr,human resources,recruitment,recruiting,recruiter,hire,hiring,people : So you meet everyone first! What do you enjoy most about it?
? marketing,sales,design,finance,account,teach,teacher,assistant,manager,student,intern,trainee : Nice. What does a normal day look like for you?
? just started,new,too : You're new as well? How are you finding it so far?
* Sounds like people depend on you. That's a good sign.
+ I work in… | I'm in charge of… | Basically, I help…
% to be in charge of=estar a cargo de | a coworker=un compañero de trabajo | so far=hasta ahora | a team=un equipo
! I work in recruitment. Basically, I help the company find the right people. So far, I really like it.
> How did you end up doing this? Was it the plan, or did life just happen?
~ Why do you have this job? Did you plan it?
@ Life happened. I studied music, and now I answer emails with good rhythm.
? plan,planned,always wanted,studied,university,degree : So you knew early! What attracted you to it?
? life,accident,happened,friend,found,no plan : The best stories start like that. What surprised you about it?
* Funny how it all makes sense when you look back.
+ I ended up here because… | I studied…, but… | At first I wanted to…
% to end up=terminar (haciendo algo) | a degree=una carrera, un título | to look back=mirar atrás | along the way=en el camino
! I studied psychology, and I ended up in an office because I like listening to people. At first I wanted to do something completely different.
> Can I ask for some advice? What's the one thing I should know to survive here, or in any office, really?
~ Give me one piece of advice for a new job.
@ At my last job, the advice was never to touch the blue mug.
? ask,questions,help,listen : Good, I ask a lot of questions. What's the best way to ask for help?
? friends,friendly,people,kind,relationships : People first. How do you get to know a new team?
? coffee,lunch,snacks : Food diplomacy! Where do people eat around here?
? organized,notes,calendar,time,boss : Practical. How do you keep everything under control?
* I'm writing that on my hand. Thank you.
+ If I were you, I'd… | Make sure you… | Don't be afraid to…
% a piece of advice=un consejo | make sure=asegúrate de | to reach out=contactar, buscar a alguien | to be overwhelmed=estar abrumado
! Don't be afraid to ask questions. If I were you, I'd write everything down the first week, because it can be overwhelming.
> Awkward question: how do you switch off after work? My brain keeps sending emails at midnight.
~ After work, how do you relax?
@ I walk home the long way and pretend I'm in a music video.
? exercise,gym,run,yoga,walk,dance : I should move more. How do you find the energy after work?
? series,watch,read,book,netflix,movie : A good story helps. What are you into at the moment?
? can't,difficult,hard,don't,never : So it's not just me! What keeps you thinking about work?
? cook,dinner,family,boyfriend,friends : That sounds healthy. Do you talk about work at home, or is it forbidden?
* I'm going to try that tonight. My brain says thank you.
+ I try to… | As soon as I get home, I… | It's hard to switch off when…
% to switch off=desconectar | as soon as=en cuanto | work-life balance=equilibrio entre vida y trabajo | to recharge=recargar energía
! As soon as I get home, I change my clothes and put on music. It's hard to switch off when I have things pending, so I write a list.
> I have to run to a meeting. Would you like to have lunch this week? Pick a day, and tell me what kind of food you like.
~ Do you want to have lunch with me? What day? What food?
@ I eat anything except things that look at me.
? monday,tuesday,wednesday,thursday,friday,tomorrow,today : Perfect, it's in my calendar. What time works for you?
? sorry,can't,busy,another : No problem at all. Shall we try next week?
? italian,mexican,tacos,sushi,salad,pizza,japanese,thai,chinese : Oh, good choice. Do you know a nice place nearby?
* Brilliant. You're my first friend here, so no pressure.
+ How about…? | I'm free on… | I'm in the mood for…
% to be free=estar disponible | in the mood for=con antojo de | nearby=cerca | to work for you=quedarte bien (hora, día)
! How about Thursday? I'm free after one. I'm in the mood for tacos, and there's a nice place nearby.
& Lovely. I'm late, but for a good reason. See you at the coffee machine!

== entrevista | The interview | Contar quién eres sin quedarte en blanco | trabajo | Ms. Carter | us-f | entrevista
: Una entrevista de trabajo tranquila. La señora Carter no quiere respuestas perfectas: quiere conocerte.
> Thanks for coming in. Don't worry, this is just a conversation. So, tell me a little about yourself.
~ Who are you? What do you do? Tell me in three or four sentences.
@ Good instinct, asking me back. I've been interviewing people for fifteen years, and I still get nervous too.
? studied,study,degree,university,school : What did you enjoy most about your studies?
? work,working,experience,job,years : And what has that experience taught you?
? person,people,friendly,organized,creative,responsible : How would a coworker describe you?
* Thank you, that's a clear picture.
+ I'm… and I currently… | I have experience in… | What I enjoy most is…
% currently=actualmente | a background=formación, trayectoria | to be good at=ser bueno en | to enjoy=disfrutar
! I have a background in psychology, and I currently work with people every day. I'm organized and curious, and what I enjoy most is listening.
> Tell me about a problem you had at work or at school, and how you solved it.
~ Tell me about a difficult situation. What did you do?
@ Mine was a flooded office on my second day. I learned where the towels were.
? team,coworker,classmate,boss,client,customer,person : People are often the hard part. How did the conversation go?
? time,deadline,late,organize,organized : Pressure tells us a lot. What did you do first?
? learned,learn : That's what I like to hear. Would you do anything differently today?
* Good example. You stayed with it, and that matters.
+ There was a time when… | The problem was that… | In the end, we…
% a deadline=una fecha límite | to solve=resolver | to deal with=lidiar con | a challenge=un reto
! There was a time when two people on my team weren't talking to each other. I dealt with it by listening to both, and in the end we met the deadline.
> What would you say is your biggest strength, and what are you still working on?
~ What are you very good at? What do you want to improve?
@ I'm good at listening, and I'm still working on finishing my lunch.
? patient,listen,listening,people,empathy,communication : That's hard to teach. Can you give me an example?
? perfectionist,shy,nervous,english,speaking,time,delegate : Thank you for being honest. What are you doing to improve it?
* It takes confidence to answer both halves of that question.
+ I'd say I'm good at… | I'm still working on… | People often tell me that…
% a strength=una fortaleza | a weakness=una debilidad | to improve=mejorar | patient=paciente
! I'd say I'm good at reading people. I'm still working on speaking up in big meetings, so I prepare one idea before each one.
> Imagine we hired you. What would a good first month look like?
~ You have the job. What do you do in the first month?
@ My own first month was mostly learning names. I had a secret list.
? learn,learning,understand,know,meet,listen : Sensible. Who would you want to meet first?
? ideas,change,improve,new,project : Ambitious, I like it. What if people don't like the change?
* That's realistic, and I appreciate it.
+ In the first week, I'd… | I'd like to get to know… | By the end of the month…
% to hire=contratar | to settle in=adaptarse, instalarse | a goal=una meta | by the end of=para el final de
! In the first week, I'd listen and get to know the team. By the end of the month, I'd like to have one small goal finished.
> That's all from me. Now it's your turn. What would you like to ask us?
~ Do you have a question for me about the job?
@ Honestly? I stay because my team makes me laugh, even on Mondays.
? team,people,culture,environment : Great question. We're a small team, and we argue about music a lot. What kind of environment helps you do your best?
? hours,schedule,home,remote,flexible : We're flexible, two days from home. Which do you prefer, home or office?
? salary,money,pay,benefits : I respect that you asked directly. What are your expectations?
? grow,learn,training,future,opportunities : We pay for courses. What would you like to learn next?
* Good question. That tells me you're choosing us too.
+ What's it like to…? | Could you tell me more about…? | How would you describe…?
% salary=sueldo | flexible hours=horario flexible | growth=crecimiento | the environment=el ambiente
! Could you tell me more about the team? I'd like to know how you'd describe the environment, and what people do when things get hard.
& Thank you. That was one of the easiest conversations I've had all week. We'll be in touch very soon.

== llamada | The Monday call | Dar avances, pedir ayuda y decir que no | trabajo | Daniel | us-m | llamada
: Videollamada de lunes con Daniel, tu jefe. Hay que contar cómo va todo y poner un límite amable.
> Good morning! Can you hear me okay? Great. Before we start, how was your weekend?
~ Hello! What did you do on Saturday and Sunday?
@ Mine was three birthday parties for children. I have cake in my hair.
? rest,rested,slept,sleep,home,relaxed : You earned it. Did you manage to forget about work?
? went,saw,visited,trip,party,friends,family : Sounds fun! What was the highlight?
? work,worked,busy,tired : On the weekend? What took up your time?
* Nice. Okay, let's ease into Monday.
+ It was pretty… | I went to… and… | I didn't do much, I just…
% the highlight=lo mejor, el momento destacado | to manage to=lograr | to catch up on sleep=recuperar sueño | I didn't do much=no hice gran cosa
! It was pretty relaxed. I didn't do much, I just caught up on sleep and saw some friends on Sunday. That was the highlight.
> So, where are we with the project? Give me the short version: what's done and what's missing.
~ What did you finish? What is not finished?
@ On my side, the budget is done and my patience is at forty percent.
? done,finished,ready,completed,almost : Good progress. What's left to do?
? missing,waiting,late,behind,delay,delayed,problem : Okay, thanks for telling me early. What's causing the delay?
* Clear and short. That's exactly what I needed.
+ We've finished… | We're still waiting for… | We should be done by…
% so far=hasta ahora | to be behind schedule=ir atrasado | pending=pendiente | we should be done by=deberíamos terminar para
! We've finished the first part, and we're still waiting for two answers. We're a little behind schedule, but we should be done by Thursday.
> Hmm, the client wants it on Wednesday and not Friday. Can you make it? Be honest with me.
~ The client wants the work two days earlier. Is it possible?
@ I told them I'd ask you first. I've learned my lesson.
? no,impossible,can't,cannot,difficult,hard : I appreciate the honesty. What could we deliver by Wednesday?
? yes,can,possible,sure : Are you sure? What would you have to leave for later?
? help,need,if,only if,depends : That's fair. What exactly do you need from me?
* Good. I'd rather hear the truth now than on Tuesday night.
+ I could do it if… | I'm afraid that's not… | What I can do is…
% to make it=lograrlo, llegar a tiempo | I'm afraid=me temo que | to deliver=entregar | realistic=realista
! I'm afraid that's not realistic for the whole thing. What I can do is deliver the main part on Wednesday and the rest on Friday.
> There's also a presentation on Thursday, in English, to the whole team. I thought of you. How do you feel about that?
~ Do you want to give a presentation in English? How do you feel?
@ My first one was a disaster. I said "good night" at ten in the morning. I survived.
? nervous,scared,afraid,anxious,worried : Everybody is. What part makes you most nervous, the speaking or the questions?
? yes,love,happy,sure,okay,great,excited : That's the spirit! How will you open it?
? no,can't,rather not,someone else : I understand. What would make you feel ready?
* You'd do better than you think. I've heard you explain things.
+ I'm a bit nervous about… | I'd be happy to, as long as… | Could someone help me with…?
% to give a presentation=dar una presentación | to rehearse=ensayar | slides=diapositivas | to feel up to=sentirse con ganas o capaz de
! I'm a bit nervous about the questions, but I'd like to try, as long as I can rehearse with someone first.
> Last thing. You've been working a lot lately. Is there anything we should change so this doesn't burn you out?
~ You work too much. What can we change?
@ I stopped answering messages after seven. Nothing exploded.
? meetings,meeting : Fewer meetings? You have my vote. Which one would you cancel first?
? messages,emails,late,night,weekend,hours : You're right, that's on me. What's a fair rule for messages?
? fine,okay,nothing,no : Okay, but promise you'll tell me. What's the first sign that you're tired?
? help,people,priorities,time : That makes sense. What should we stop doing?
* Thank you for saying it. Let's try it this week and talk again.
+ It would help if… | I'd like to stop… | Could we have fewer…?
% burned out=quemado, agotado | workload=carga de trabajo | to set a limit=poner un límite | a priority=una prioridad
! It would help if we had fewer meetings. I'd also like to set a limit for messages, because my workload follows me home.
& Good talk. Go get a proper breakfast, and send me two lines about Wednesday. Have a good week!

== cocina | A friend who listens | Un mal día, una buena cena | vida | Nina | au-f | cocina
: Nina cocina mientras tú le cuentas cómo estás de verdad. Con ella no hace falta sonar perfecta.
> Grab a glass and sit there where I can see you. You sounded strange on the phone. What's going on?
~ Are you okay? Tell me what happened.
@ I'm alright. I burnt the first onions, but we don't talk about it.
? work,boss,office,job : Work again. What did they do this time?
? boyfriend,partner,fight,argued,argument : Oh. Do you want me to listen, or do you want my opinion?
? tired,stressed,anxious,overwhelmed,sad : That sounds heavy. How long have you been feeling like this?
? fine,nothing,okay,good : Hmm, that's your polite voice. What's really on your mind?
* Okay. I'm listening. Take all the time you need.
+ To be honest, I've been feeling… | It's just that… | It's not a big deal, but…
% what's on your mind=en qué piensas | overwhelmed=abrumado | it's just that=es solo que | to vent=desahogarse
! To be honest, I've been feeling a bit overwhelmed. It's not a big deal, but everything happened on the same day, and I need to vent.
> Chop these for me while you talk. When you feel like that, what actually helps you, and what makes it worse?
~ On a bad day, what is good for you? What is bad for you?
@ Cooking helps me. People telling me to calm down makes me want to throw the onions.
? alone,quiet,silence,sleep,bed : Time alone, sure. How do you tell people that you need space?
? talk,talking,friends,hug,hugs,listen : So you need people. Who do you call first?
? music,walk,exercise,series,food,chocolate,cry : Good medicine. Does it work quickly, or does it take a while?
? calm down,advice,phone,social media,think,overthinking : Oh, I know that one. How do you stop it?
* Good to know. I'll remember it for next time.
+ It helps when… | The worst thing is when… | What I need is…
% to overthink=darle demasiadas vueltas | a hug=un abrazo | to calm down=calmarse | space=espacio
! It helps when someone just listens and gives me a hug. The worst thing is when I'm alone with my phone and I start overthinking.
> Changing the subject, because this sauce needs ten minutes. What's the best thing you've eaten lately?
~ What delicious food did you eat this month?
@ A mango on the street, with chilli. I nearly proposed to the man who sold it to me.
? tacos,mole,pozole,enchiladas,chilaquiles,tamales,mexican : Now I'm hungry. How would you explain that dish to someone who's never tried it?
? pasta,pizza,sushi,burger,ramen,cake,dessert : Yum. Was it at home or at a restaurant?
? mom,mother,grandmother,grandma,cooked,homemade : Homemade always wins. What's the secret ingredient?
* I want that now, and I'm already cooking.
+ The other day I had… | It tasted like… | It's made with…
% it tastes like=sabe a | spicy=picante | homemade=hecho en casa | a dish=un platillo
! The other day I had chilaquiles at my mom's house. They're made with tortilla chips and a spicy green sauce, and they taste like Sunday.
> You know what I love about you? You always notice things. What's something you're proud of this year, even something tiny?
~ What did you do this year that makes you feel proud?
@ I learned to say no without writing a three-page explanation.
? work,job,project,promotion : You should say that louder! How did you celebrate?
? english,speak,learn,learned,learning,study : Listen to yourself, telling me that in English. What changed for you?
? no,nothing,don't know : I don't accept that answer. What would your best friend say?
? said no,limit,limits,brave,alone : That's not tiny at all. What gave you the courage?
* I'm proud of you too, for the record.
+ I'm proud that I… | It took me a long time to… | It may seem small, but…
% to be proud of=estar orgulloso de | courage=valentía | to dare=atreverse | for the record=que conste
! It may seem small, but I'm proud that I started saying no. It took me a long time to dare.
> Dinner's ready. One last thing: what do you need this week? From me, from the world, from yourself.
~ What do you need this week to feel better?
@ I need one evening with no plans, and somebody to taste this sauce.
? sleep,rest,time,break,vacation : Then put it in the calendar like a meeting. What will you cancel to make room?
? fun,laugh,dance,go out,party,friends : Done. Friday, you and me. Where are we going?
? help,listen,hug,company : You've got it. All you have to do is call. Will you, though?
* I can help with that. Starting with this plate.
+ I need to… | I could really use… | I promise I'll…
% I could really use=me caería muy bien | a break=un descanso | to take care of=cuidar de | to make room for=hacer espacio para
! I could really use a break. I promise I'll take care of myself and go to bed early at least twice.
& Eat while it's hot. And thanks for telling me the truth and not just saying "I'm fine". That's what friends are for.
`;
