window.TOPICS = (window.TOPICS || []).concat([
{id:'g9-relnd', g:9, t:'Notwendige und nicht notwendige Relativsätze', d:'defining und non-defining relative clauses – mit oder ohne Komma.',
tip:'<b>Notwendig</b> (defining): ohne Kommas, who/which/that, Objekt-Pronomen darf wegfallen. <b>Nicht notwendig</b> (non-defining): mit Kommas, nur <b>who/which/whose</b> – <b>nie that</b> – und das Pronomen darf nicht wegfallen.',
info:`<p><b>Notwendige Relativsätze</b> (defining relative clauses) sagen, <b>wen oder was</b> genau man meint. Ohne sie wäre der Satz unklar. Sie stehen <b>ohne Kommas</b>:</p>
<p><em>The girl who sits next to me is from Poland.</em> (Welches Mädchen? – Das, das neben mir sitzt.)</p>
<p><b>Nicht notwendige Relativsätze</b> (non-defining relative clauses) geben nur <b>Zusatzinformationen</b>. Man weiß schon, wer gemeint ist. Sie stehen <b>zwischen Kommas</b>:</p>
<p><em>My brother, who lives in Berlin, is a doctor.</em> (Ich habe nur einen Bruder – die Info zu Berlin ist extra.)</p>
<table><tr><th></th><th>notwendig (defining)</th><th>nicht notwendig (non-defining)</th></tr>
<tr><td>Kommas</td><td>nein</td><td>ja</td></tr>
<tr><td>Pronomen</td><td>who, which, that, whose</td><td>who, which, whose – <b>kein that</b></td></tr>
<tr><td>Pronomen weglassen?</td><td>ja, wenn es Objekt ist</td><td>nie</td></tr></table>
<p><b>which</b> kann sich in einem nicht notwendigen Relativsatz auch auf den <b>ganzen Satz</b> davor beziehen: <em>He forgot my birthday, which made me sad.</em></p>`,
items:[
'My brother, {who|that|which} lives in Berlin, is a doctor.',
'Hanover, {which|that|who} is the capital of Lower Saxony, has a lot of parks.',
'The boy {who/that|which|whose} sits next to me is from Poland.',
'My grandma, {whose|who|that} garden is huge, grows her own vegetables.',
'He forgot my birthday, {which|that|what} made me sad.',
'Mr Smith, {who|that|which} teaches us English, is from Scotland.',
'The Thames, {which|that|who} flows through London, is a famous river.',
'The book {that/which|who|whose} I am reading is really exciting.',
'Our neighbours, {whose|who|that} dog barks all night, are very nice people.',
'Tom passed all his exams, {which|that|what} surprised everybody.',
'w:My sister, who is sixteen, wants to be a vet.',
'e:My best friend, [that>who] lives next door, is very funny.',
'e:London, [who>which] is the capital of the UK, is very big.',
't:Verbinde mit einem nicht notwendigen Relativsatz: My uncle is a pilot. He lives in Canada. – My uncle, …=>My uncle, who lives in Canada, is a pilot.',
't:Verbinde mit which (nicht notwendig): We visited Hamburg. Hamburg is Germany\'s second-largest city. – We visited Hamburg, …=>We visited Hamburg, which is Germany\'s second-largest city./We visited Hamburg, which is Germany\'s second largest city.']},

{id:'g9-part', g:9, t:'Partizipien statt Relativ- und Nebensätzen', d:'The girl sitting next to me … / Walking home, I …',
tip:'<b>-ing-Form</b> (present participle) = aktive Bedeutung (der Mann, <i>der wartet</i>). <b>3. Form</b> (past participle) = passive Bedeutung (das Auto, <i>das gestohlen wurde</i>). Bei Adverbialsätzen muss das Subjekt in beiden Satzteilen gleich sein.',
info:`<p>Mit <b>Partizipien</b> kannst du Sätze kürzer und eleganter machen.</p>
<p><b>1. Statt eines Relativsatzes:</b></p>
<table><tr><th>Relativsatz</th><th>mit Partizip</th></tr>
<tr><td><em>The woman who is waiting outside is my aunt.</em> (aktiv)</td><td><em>The woman <b>waiting</b> outside is my aunt.</em></td></tr>
<tr><td><em>The cakes which were sold at the fair were delicious.</em> (passiv)</td><td><em>The cakes <b>sold</b> at the fair were delicious.</em></td></tr></table>
<p><b>2. Statt eines Adverbialsatzes</b> (mit when, while, because, after):</p>
<table><tr><th>Nebensatz</th><th>mit Partizip</th></tr>
<tr><td><em>While I was walking through the park, I saw a squirrel.</em></td><td><em><b>Walking</b> through the park, I saw a squirrel.</em></td></tr>
<tr><td><em>After she had finished her homework, Lisa went out.</em></td><td><em><b>Having finished</b> her homework, Lisa went out.</em></td></tr></table>
<p><b>Achtung:</b> Das funktioniert nur, wenn <b>beide Satzteile dasselbe Subjekt</b> haben. Falsch: <s>Walking home, it started to rain.</s> (Der Regen ist nicht nach Hause gegangen.)</p>`,
items:[
'The boy {sitting|sit|sitted} next to me is my cousin.',
'The man {standing|stand|standed} at the door is our new neighbour.',
'The pictures {painted|painting|paints} by Picasso are very famous.',
'The window {broken|breaking|broke} by the storm has been repaired.',
'Most of the cars {made|making|make} in this factory are sold abroad.',
'Students {wanting|wanted|want} to join the club should talk to Mrs Brown.',
'{Walking|Walked|Walk} through the park, I saw a squirrel.',
'm:{Having finished|Having finish|Finished having} her homework, Lisa went out.',
'I saw a dog {running|runs|ran} across the street.',
'The language {spoken|speaking|spoke} in Brazil is Portuguese.',
'w:The girl talking to Tom is my sister.',
'e:The bridge [building>built] in 1890 is still in use.',
'e:The man [drove>driving] the bus was very friendly.',
't:Verkürze mit einem Partizip: The woman who is waiting outside is my aunt.=>The woman waiting outside is my aunt.',
't:Verkürze mit einem Partizip: The cakes which were sold at the fair were delicious.=>The cakes sold at the fair were delicious.']},

{id:'g9-gerinf', g:9, t:'Gerundium oder Infinitiv?', d:'enjoy doing, decide to do – und Verben, bei denen sich die Bedeutung ändert.',
tip:'+ <b>-ing</b>: enjoy, finish, avoid, mind, suggest, keep, give up, can\'t stand. + <b>to</b>: want, decide, hope, plan, promise, refuse, agree, manage, afford. Bedeutungswechsel: <b>remember/forget doing</b> (Erinnerung an Vergangenes) – <b>remember/forget to do</b> (an eine Aufgabe denken); <b>stop doing</b> (aufhören) – <b>stop to do</b> (anhalten, um zu …).',
info:`<p>Nach manchen Verben steht das <b>Gerundium</b> (-ing), nach anderen der <b>to-Infinitiv</b>. Diese Listen lernst du am besten auswendig:</p>
<table><tr><th>Verb + -ing</th><th>Verb + to-Infinitiv</th></tr>
<tr><td>enjoy, finish, avoid, mind, suggest, keep, practise, imagine, give up, can't stand</td><td>want, decide, hope, plan, promise, refuse, agree, manage, learn, offer, afford, would like</td></tr>
<tr><td><em>I enjoy cooking.</em></td><td><em>We decided to stay.</em></td></tr></table>
<p>Nach <b>like, love, hate, start, begin, continue</b> ist beides möglich, ohne großen Unterschied: <em>It started raining / to rain.</em> (Aber: <b>would like</b> immer mit to.)</p>
<p><b>Bedeutung ändert sich:</b></p>
<table><tr><th>Verb</th><th>mit -ing</th><th>mit to</th></tr>
<tr><td>remember</td><td><em>I remember meeting her.</em> = Ich erinnere mich daran, sie getroffen zu haben.</td><td><em>Remember to call her.</em> = Denk daran, sie anzurufen.</td></tr>
<tr><td>forget</td><td><em>I'll never forget seeing the sea.</em> = Ich werde das Erlebnis nie vergessen.</td><td><em>Don't forget to lock the door.</em> = Vergiss nicht abzuschließen.</td></tr>
<tr><td>stop</td><td><em>He stopped smoking.</em> = Er hörte auf zu rauchen.</td><td><em>He stopped to smoke.</em> = Er hielt an, um zu rauchen.</td></tr>
<tr><td>try</td><td><em>Try adding some salt.</em> = Probier es mal mit Salz (Ausprobieren).</td><td><em>I tried to open the door.</em> = Ich versuchte (bemühte mich), die Tür zu öffnen.</td></tr></table>`,
items:[
'I really enjoy {cooking|to cook|cook} for my friends.',
'We decided {to stay|staying|stay} at home.',
'She keeps {asking|to ask|ask} the same question.',
'He refused {to help|helping|help} us.',
'I can\'t afford {to buy|buying|buy} a new phone.',
'Would you mind {waiting|to wait|wait} a moment?',
'Did you manage {to finish|finishing|finish} the project?',
'I remember {meeting|to meet|meet} her at a party years ago. (Erinnerung an damals)',
'Please remember {to lock|locking|lock} the door when you leave. (Denk daran!)',
'He stopped {smoking|to smoke|smoke} last year. (Er hat aufgehört.)',
'On the way home we stopped {to buy|buying|buy} some bread. (um … zu)',
'I\'ll never forget {seeing|to see|see} the ocean for the first time.',
'They promised {to call|calling|call} us.',
'She gave up {eating|to eat|eat} meat.',
'e:I suggest [to take>taking] the bus.',
'e:We hope [seeing>to see] you soon.',
'w:I can\'t imagine living without music.']},

{id:'g9-modperf', g:9, t:'Modalverben mit Perfekt', d:'should have done, must have done, can\'t have done …',
tip:'Modalverb + <b>have + 3. Form</b>: <b>should have</b> (hätte sollen), <b>could have</b> (hätte können), <b>must have</b> (muss … haben – sicher), <b>can\'t / couldn\'t have</b> (kann nicht … haben), <b>might / may have</b> (könnte … haben), <b>needn\'t have</b> (hätte nicht müssen).',
info:`<p>Mit <b>Modalverb + have + 3. Form</b> sprichst du über die <b>Vergangenheit</b>: Kritik, Bedauern oder Vermutungen.</p>
<table><tr><th>Form</th><th>Bedeutung</th><th>Beispiel</th></tr>
<tr><td>should have done</td><td>hätte … sollen (Kritik, Bedauern)</td><td><em>You should have told me.</em></td></tr>
<tr><td>shouldn't have done</td><td>hätte … nicht sollen</td><td><em>I shouldn't have eaten so much.</em></td></tr>
<tr><td>could have done</td><td>hätte … können (war möglich, ist aber nicht passiert)</td><td><em>We could have won.</em></td></tr>
<tr><td>must have done</td><td>muss … haben (sichere Vermutung)</td><td><em>It must have rained.</em></td></tr>
<tr><td>can't / couldn't have done</td><td>kann nicht … haben (unmöglich)</td><td><em>He can't have seen me.</em></td></tr>
<tr><td>might / may have done</td><td>könnte … haben (vielleicht)</td><td><em>She might have gone to bed.</em></td></tr>
<tr><td>needn't have done</td><td>hätte nicht … müssen (hat es aber getan)</td><td><em>You needn't have bought milk.</em></td></tr></table>
<p>Achtung: Für „kann nicht … haben“ nimmt man <b>can't have</b>, nicht <s>mustn't have</s>.</p>`,
items:[
'You {should have told|should told|should have tell} me earlier! (Du hättest es mir sagen sollen.)',
'The streets are wet. It {must have rained/must have been raining|must rained|must have rain} last night.',
'Tom {can\'t have seen/couldn\'t have seen|can\'t seen|mustn\'t have seen} me – he was in London at that time.',
'I {shouldn\'t have eaten/should not have eaten|shouldn\'t eaten|shouldn\'t have eat} so much. Now I feel sick.',
'We {could have won|could won|could have win} the game, but we made too many mistakes.',
'm:She isn\'t answering. She {might have gone|might gone|might have go} to bed already.',
'You {needn\'t have bought/need not have bought|needn\'t bought|needn\'t have buy} milk – we had enough. (Du hättest nicht … müssen.)',
'Where is my wallet? I {must have left|must left|must have leave} it at home.',
'e:You [should have came>should have come] to the party. It was great!',
'e:He [must have forget>must have forgotten] his keys.',
'w:She must have missed the bus.',
't:Drücke Kritik aus (should have): You didn\'t study. – You …=>You should have studied.']},

{id:'g9-causative', g:9, t:'have something done', d:'Etwas machen lassen.',
tip:'<b>have + Objekt + 3. Form</b>: Jemand anderes erledigt etwas für dich. <em>I had my hair cut.</em> Umgangssprachlich auch mit <b>get</b>: <em>I got my hair cut.</em>',
info:`<p>Mit <b>have something done</b> sagst du, dass du etwas <b>machen lässt</b> – jemand anderes erledigt es für dich.</p>
<p><b>Bildung:</b> have (in der passenden Zeit) + <b>Objekt</b> + <b>3. Form</b>.</p>
<table><tr><th>Zeit</th><th>Beispiel</th></tr>
<tr><td>simple present</td><td><em>I have my hair cut every month.</em></td></tr>
<tr><td>simple past</td><td><em>We had our car repaired last week.</em></td></tr>
<tr><td>present progressive</td><td><em>We are having our house painted next week.</em></td></tr>
<tr><td>going to</td><td><em>I'm going to have my bike checked.</em></td></tr></table>
<p>Umgangssprachlich geht auch <b>get</b>: <em>You should get your eyes tested.</em></p>
<p>Dieselbe Form beschreibt auch etwas <b>Unangenehmes</b>, das jemandem passiert ist: <em>She had her bag stolen.</em> (Ihr wurde die Tasche gestohlen.)</p>
<p>Achte auf die Wortstellung: <b>Objekt vor der 3. Form</b>. <em>I had my hair cut</em> (ich ließ sie schneiden) – <em>I had cut my hair</em> wäre past perfect (ich hatte sie selbst geschnitten).</p>`,
items:[
'm:I {had my hair cut|had cut my hair|cut my hair had} yesterday. (beim Friseur)',
'We are {having our house painted|having painted our house|painting our house having} next week.',
'My dad {had his car repaired|had his car repair|had repaired car his} last week.',
'Where do you {have your hair cut/get your hair cut|cut your hair have|have cutting your hair}?',
'm:She {had her bag stolen|had stolen her bag|has her bag steal} on the train. (Jemand hat ihr die Tasche gestohlen.)',
'You should {get your eyes tested/have your eyes tested|test your eyes get|get tested your eyes}.',
'I\'m going to {have my bike checked/get my bike checked|have my bike check|have checking my bike} before the trip.',
'e:We had our windows [clean>cleaned] last week.',
'e:I need to have my phone [repairing>repaired].',
'w:I am having my room painted next week.',
't:Schreibe mit have something done: A mechanic repaired our car. – We …=>We had our car repaired.']},

{id:'g9-repverbs', g:9, t:'Einleitungsverben der indirekten Rede', d:'admit, deny, offer, refuse, advise, suggest …',
tip:'+ <b>to</b>: agree, offer, promise, refuse. + Person + <b>to</b>: advise, ask, tell, warn, remind, invite. + <b>-ing</b>: admit, deny, suggest. + Präposition + -ing: apologise <b>for</b>. Nicht: <s>suggest someone to do</s>.',
info:`<p>Statt immer nur <i>said</i> oder <i>told</i> zu verwenden, kannst du mit <b>Einleitungsverben</b> genauer wiedergeben, was jemand gemeint hat. Jedes Verb hat sein eigenes Satzmuster:</p>
<table><tr><th>Muster</th><th>Verben</th><th>Beispiel</th></tr>
<tr><td>Verb + to-Infinitiv</td><td>agree, offer, promise, refuse, threaten</td><td><em>He offered to help me.</em></td></tr>
<tr><td>Verb + Person + to-Infinitiv</td><td>advise, ask, tell, warn, remind, invite, encourage</td><td><em>She advised me to see a doctor.</em></td></tr>
<tr><td>Verb + -ing</td><td>admit, deny, suggest, recommend</td><td><em>Tom admitted breaking the window.</em></td></tr>
<tr><td>Verb + Präposition + -ing</td><td>apologise for, insist on, thank sb for</td><td><em>She apologised for being late.</em></td></tr></table>
<p>Verneinung beim to-Infinitiv: <b>not to</b>: <em>He warned me not to touch the dog.</em></p>
<p><b>suggest</b> steht mit -ing oder mit einem that-Satz: <em>He suggested going home. / He suggested that we (should) go home.</em> – aber nie <s>suggested us to go</s>.</p>`,
items:[
'"I\'ll help you." – He offered {to help|helping|help} me.',
'"I didn\'t take the money." – She denied {taking/having taken|to take|take} the money.',
'"Yes, I broke the window." – Tom admitted {breaking/having broken|to break|break} the window.',
'"You should see a doctor." – She advised me {to see|seeing|see} a doctor.',
'"Let\'s go to the beach." – He suggested {going|to go|us to go} to the beach.',
'"I\'m sorry I\'m late." – She apologised for {being|be|to be} late.',
'"I won\'t do it!" – He refused {to do|doing|do} it.',
'"Don\'t forget to bring your books." – The teacher reminded us {to bring|bringing|bring} our books.',
'"Don\'t touch the dog!" – He warned me {not to touch|to not touching|don\'t touch} the dog.',
'"I\'ll pay you back tomorrow." – She promised {to pay|paying|pay} me back.',
'e:He suggested [us to go>going/that we go/that we should go] home.',
'e:She admitted [to lie>lying/to lying/having lied] to her parents.',
't:Gib mit "invited … to" wieder: "Would you like to come to my party, Ben?" Lisa asked. – Lisa invited …=>Lisa invited Ben to come to her party.']},

{id:'g9-past', g:9, t:'Die Zeiten der Vergangenheit im Überblick', d:'simple past, past progressive, present perfect, past perfect.',
tip:'Abgeschlossen mit Zeitpunkt → <b>simple past</b>. Gerade im Gange → <b>past progressive</b>. Bis jetzt / Erfahrung / ohne Zeitpunkt → <b>present perfect</b>. Noch früher als eine andere Vergangenheit → <b>past perfect</b>.',
info:`<p>Hier wiederholst du alle Zeiten, mit denen man über Vergangenes spricht:</p>
<table><tr><th>Zeit</th><th>Bildung</th><th>Verwendung</th><th>Beispiel</th></tr>
<tr><td>simple past</td><td>2. Form / did</td><td>abgeschlossen, Zeitpunkt bekannt</td><td><em>I met Tom yesterday.</em></td></tr>
<tr><td>past progressive</td><td>was/were + -ing</td><td>Handlung war gerade im Gange</td><td><em>I was cooking when the phone rang.</em></td></tr>
<tr><td>present perfect</td><td>have/has + 3. Form</td><td>Ergebnis jetzt, Erfahrung, dauert bis jetzt (since/for)</td><td><em>I have never been to Spain.</em></td></tr>
<tr><td>past perfect</td><td>had + 3. Form</td><td>noch früher als eine andere vergangene Handlung</td><td><em>The train had already left when we arrived.</em></td></tr></table>
<p>Tipp: Suche zuerst nach <b>Signalwörtern</b> (yesterday, ago, since, for, ever, already, when, while, before, after).</p>`,
items:[
'm:Yesterday I {met|have met|had met} an old friend in town.',
'm:When the teacher came in, the students {were talking|have talked|talk} loudly.',
'm:I {have never been|have never be|had never be} to Spain, but I\'d love to go.',
'm:When we arrived at the station, the train {had already left|has already left|already leaves}.',
'm:She {has lived|lived|is living} in Hamburg since 2020.',
'm:While I {was cooking|have cooked|had cook}, the phone rang.',
'm:In 1969 people {walked|have walked|had walk} on the moon for the first time.',
'm:Have you {ever eaten|ever ate|eaten ever} sushi?',
'm:After he {had saved|has saved|saves} enough money, he bought a car.',
'm:I {lost|have lost|had losing} my key last week, but I found it again yesterday.',
'e:I [have seen>saw] that film last Friday.',
'e:When I got home, my parents [have already eaten>had already eaten].',
'w:We had never seen such a beautiful beach before.',
't:Verbinde mit "when" (lange Handlung im past progressive): I was reading. The light went out.=>I was reading when the light went out./When the light went out, I was reading.']}
]);
