/* Grammar Gym — every activity starts with a short reminder ("reminder" is HTML). */
window.C1X = window.C1X || {};
C1X.grammar = [

/* ---------- G1 TENSES ---------- */
{
  id: "g-tenses", area: "grammar", units: [1],
  title: "Tense Nuance",
  kicker: "Aspect, stative verbs used dynamically, tentative past",
  intro: "Put the verb in brackets into the correct form. Several forms are grammatical, but only one gives the meaning the context needs. Contractions are fine.",
  reminder: "<div class='rem-grid'><div><b>Stative verbs used dynamically</b><span><i>She’s being difficult today</i> (behaviour, temporary) · <i>We’re thinking of moving</i> (considering) · <i>Why are you tasting it?</i> (action)</span></div><div><b>Present perfect after ‘the first / third time’</b><span><i>This is the third time you’ve told me.</i></span></div><div><b>Perfect continuous</b><span>duration before a point: <i>I had been looking for twenty minutes when…</i></span></div><div><b>Tentative past</b><span>distance = politeness: <i>I was wondering whether…</i></span></div><div><b>always + continuous</b><span>annoying habit: <i>You’re always stealing my pens!</i></span></div><div><b>Past states</b><span><i>used to</i> or past simple, never <i>would</i>: <i>She used to have long hair.</i></span></div></div>",
  items: [
    { t: "gap", cue: "be", q: "Ana [[ ]] really difficult today. She’s usually so easy-going.", acc: ["is being", "'s being"], why: "Be is stative, but in the continuous it describes temporary behaviour: she is acting difficult." },
    { t: "gap", cue: "think", q: "We [[ ]] of selling the house, but we haven’t made up our minds yet.", acc: ["are thinking", "have been thinking", "'re thinking"], why: "Think of/about = consider → dynamic, so continuous is possible (and needed here: it’s an ongoing process)." },
    { t: "gap", cue: "taste", q: "This soup [[ ]] delicious. What have you put in it?", acc: ["tastes"], why: "Taste = have a flavour → stative, simple form." },
    { t: "gap", cue: "you / taste", q: "Why [[ ]] the sauce again? Is there too much salt?", acc: ["are you tasting"], why: "Taste = the action of trying food → dynamic, continuous possible." },
    { t: "gap", cue: "tell", q: "This is the third time you [[ ]] me that story this week!", acc: ["have told", "'ve told"], why: "‘It’s / This is the first/second/third time…’ takes the present perfect." },
    { t: "gap", cue: "always / steal", q: "You [[ ]] my good pens without asking. It drives me mad!", acc: ["are always stealing", "'re always stealing"], why: "Always + present continuous = an irritating habit." },
    { t: "gap", cue: "look", q: "I [[ ]] for my glasses for twenty minutes when I realised they were on my head.", acc: ["had been looking"], why: "Past perfect continuous: duration up to a moment in the past." },
    { t: "gap", cue: "roast", q: "By the time the guests arrived, Lola [[ ]] the turkey for six hours and the kitchen was like a sauna.", acc: ["had been roasting"], why: "Duration (for six hours) up to a past moment, with a visible result." },
    { t: "gap", cue: "know", q: "I [[ ]] my neighbour for twenty years, and he still calls me ‘the new one’.", acc: ["have known", "'ve known"], why: "Know is stative: present perfect simple, never ‘have been knowing’." },
    { t: "gap", cue: "wonder", q: "I [[ ]] whether you could lend me your car this weekend.", acc: ["was wondering", "was just wondering", "am wondering", "wondered", "'m wondering"], why: "Past continuous (or present continuous) makes a request sound more tentative and polite." },
    { t: "gap", cue: "have", q: "When she was young, my grandmother [[ ]] long red hair.", acc: ["had", "used to have"], why: "A past state: used to or past simple. ‘Would have’ is impossible for states." },
    { t: "gap", cue: "get", q: "After three winters in Dublin I [[ ]] used to the rain, but I still don’t like it.", acc: ["have got", "'ve got", "have gotten", "got"], why: "Get used to = become accustomed. Here the process is complete: I have got used to it." }
  ]
},

/* ---------- G2 COMPARISONS ---------- */
{
  id: "g-comparisons", area: "grammar", units: [1],
  title: "Comparisons: Key Word Transformations",
  kicker: "Advanced comparative structures",
  intro: "Complete the second sentence so that it means the same as the first, using the word given. Do not change the word given. Use 2–6 words.",
  reminder: "<div class='rem-grid'><div><b>Big difference</b><span>far / much / considerably + comparative · <i>nowhere near as… as</i> · <i>not nearly as… as</i> · <i>by far the best</i></span></div><div><b>Parallel change</b><span><i>The older you get, the less you worry.</i></span></div><div><b>Equality</b><span><i>every bit as talkative as</i></span></div><div><b>Gradual change</b><span><i>increasingly expensive · more and more confused</i></span></div><div><b>Superlative + perfect</b><span><i>the most supportive boss I’ve ever had</i></span></div></div>",
  items: [
    { t: "transform", first: "My sister is much more patient than me.", key: "NOWHERE", start: "I am", end: "my sister.", acc: ["nowhere near as patient as", "nowhere near so patient as"], why: "Nowhere near as + adjective + as reverses the comparison: I’m much less patient." },
    { t: "transform", first: "As you get older, you worry less about other people’s opinions.", key: "THE", start: "", end: "you get, the less you worry about other people’s opinions.", acc: ["the older"], why: "The + comparative…, the + comparative… shows two things changing together." },
    { t: "transform", first: "No other candidate was anywhere near as well prepared as her.", key: "FAR", start: "She was", end: "candidate.", acc: ["by far the best-prepared", "by far the best prepared", "by far the most prepared", "by far the best"], why: "By far + superlative = much more than any other." },
    { t: "transform", first: "I’ve never had such a supportive boss.", key: "MOST", start: "She is", end: "I’ve ever had.", acc: ["the most supportive boss"], why: "Superlative + present perfect with ever." },
    { t: "transform", first: "I had expected the exam to be much harder.", key: "NEAR", start: "The exam was", end: "I had expected.", acc: ["nowhere near as hard as", "nowhere near as difficult as", "not anywhere near as hard as", "not anywhere near as difficult as"], why: "Nowhere near as… as = much less… than." },
    { t: "transform", first: "His second novel is far better than his first.", key: "NEARLY", start: "His first novel is", end: "his second.", acc: ["not nearly as good as", "not nearly so good as"], why: "Not nearly as… as = much less… than." },
    { t: "transform", first: "Both twins are equally talkative.", key: "BIT", start: "One twin is", end: "the other.", acc: ["every bit as talkative as", "every bit as chatty as"], why: "Every bit as… as = just as… as, emphatically." },
    { t: "transform", first: "The more I read about the case, the more confused I got.", key: "INCREASINGLY", start: "As I read more about the case, I", end: ".", acc: ["became increasingly confused", "got increasingly confused", "grew increasingly confused"], why: "Increasingly + adjective = more and more." }
  ]
},

/* ---------- G3 QUESTION TAGS & AUXILIARIES ---------- */
{
  id: "g-auxiliaries", area: "grammar", units: [2],
  title: "Tags, Ellipsis and Emphatic Auxiliaries",
  kicker: "Auxiliaries the way fluent speakers use them",
  intro: "Write the missing auxiliary structure. Watch out for the tricky cases: Let’s, I am, hardly, nobody, there is, imperatives and ellipsis after modal verbs. Contractions are fine.",
  reminder: "<div class='rem-grid'><div><b>Tricky tags</b><span><i>I’m late, aren’t I?</i> · <i>Let’s go, shall we?</i> · <i>Pass the salt, will you?</i> · <i>There’s no milk, is there?</i></span></div><div><b>Negative words</b><span><i>hardly, nobody, never, no</i> → positive tag: <i>Hardly anyone came, did they?</i></span></div><div><b>Same-polarity tags</b><span>surprise or anger: <i>Oh, you’ve decided to leave, have you?</i></span></div><div><b>Ellipsis</b><span>repeat the auxiliary, drop the rest: <i>I would have helped if I could have.</i></span></div><div><b>Emphatic do</b><span><i>I do listen — I just don’t always agree.</i></span></div><div><b>Nor / Neither</b><span><i>Nor did I. Neither have we.</i></span></div></div>",
  items: [
    { t: "gap", q: "Let’s not tell Mr Bernal until after the party, [[ ]]?", acc: ["shall we"], why: "Let’s… → shall we? (also after a negative Let’s not)." },
    { t: "gap", q: "I’m singing after you, [[ ]]?", acc: ["aren't i", "am i not"], why: "I am → aren’t I? (‘amn’t I’ does not exist in standard English)." },
    { t: "gap", q: "Hardly anyone came to the meeting, [[ ]]?", acc: ["did they"], why: "Hardly makes the sentence negative → positive tag. Anyone → they." },
    { t: "gap", q: "Everybody was told about the cuts, [[ ]]?", acc: ["weren't they", "were they not"], why: "Everybody → they; positive sentence → negative tag." },
    { t: "gap", q: "There’s no milk left, [[ ]]?", acc: ["is there"], why: "There is no… is negative → positive tag with there." },
    { t: "gap", q: "Oh, so you’ve decided to leave without telling us, [[ ]]?", acc: ["have you"], why: "A positive tag after a positive statement expresses surprise or anger." },
    { t: "gap", q: "A: I didn’t realise the course would be so intensive. B: Nor [[ ]]. I’m exhausted.", acc: ["did i"], why: "Nor + auxiliary + subject, matching didn’t." },
    { t: "gap", q: "A: You never listen to me! B: I [[ ]] listen — I just don’t always agree.", acc: ["do"], why: "Emphatic do contradicts what the other person said." },
    { t: "gap", q: "I would have phoned you if I [[ ]], but my battery was dead.", acc: ["could have", "could've", "had been able to"], why: "Ellipsis: repeat the modal + have and drop ‘phoned you’." },
    { t: "gap", q: "She said she’d help me move, and she [[ ]], but her car broke down.", acc: ["would have", "would've"], why: "Ellipsis of ‘would have helped me move’." },
    { t: "gap", q: "A: Are you coming to the Christmas dinner? B: I’m not sure. I [[ ]] — it depends on work.", acc: ["might", "may", "might be", "may be", "could be"], why: "Short answer with a modal, dropping ‘come to the dinner’." },
    { t: "gap", q: "I’m not going to the office party, but my boss [[ ]], apparently.", acc: ["is"], why: "Avoid repetition: is (going)." }
  ]
},

/* ---------- G4 EMPHASIS ---------- */
{
  id: "g-emphasis", area: "grammar", units: [2, 3],
  title: "Make It Count: Emphasis & Cleft Sentences",
  kicker: "Cleft sentences and emphatic structures",
  intro: "Rewrite each sentence for emphasis using the word given. Do not change the word given.",
  reminder: "<div class='rem-grid'><div><b>What-clefts</b><span><i>What I really need is a pause button.</i></span></div><div><b>It-clefts</b><span><i>It was the quietest student who gave the best answer.</i> · <i>It was only when… that…</i></span></div><div><b>Emphatic auxiliary</b><span><i>I did touch it, but I didn’t break it.</i> · <i>I’d love to, I really would.</i></span></div></div>",
  items: [
    { t: "transform", first: "I really need a holiday.", key: "WHAT", start: "", end: "a holiday.", acc: ["what i really need is", "what i need is"], why: "What + subject + verb + is… puts the focus on the final element." },
    { t: "transform", first: "Marta’s attitude annoys me.", key: "IT", start: "", end: "annoys me.", acc: ["it is marta's attitude that", "it's marta's attitude that", "it is marta's attitude which", "it's marta's attitude which"], why: "It + be + focused element + that/which…" },
    { t: "transform", first: "I touched the vase, but I didn’t break it.", key: "DID", start: "I", end: "the vase, but I didn’t break it.", acc: ["did touch"], why: "Emphatic did + bare infinitive contrasts what you did with what you didn’t do." },
    { t: "transform", first: "The noise surprised me most.", key: "WHAT", start: "", end: "the noise.", acc: ["what surprised me most was", "what surprised me the most was", "what most surprised me was"], why: "What-cleft: What + verb… + was + focus." },
    { t: "transform", first: "We only realised how lost we were when the GPS died.", key: "IT", start: "", end: "the GPS died that we realised how lost we were.", acc: ["it was only when", "it wasn't until", "it was not until"], why: "It was only when… that… / It wasn’t until… that… emphasises the moment of realisation." },
    { t: "transform", first: "I’d love to go to Iceland.", key: "REALLY", start: "I’d love to go to Iceland, I", end: ".", acc: ["really would"], why: "Repeating the auxiliary with really adds emotional emphasis." },
    { t: "transform", first: "The quietest student gave the best answer of the day.", key: "IT", start: "", end: "gave the best answer of the day.", acc: ["it was the quietest student who", "it was the quietest student that"], why: "It-cleft focusing on the subject: who/that." }
  ]
},

/* ---------- G5 INFINITIVE OR -ING: MEANING CHANGES ---------- */
{
  id: "g-ing-inf-meaning", area: "grammar", units: [3],
  title: "Meaning Twist: To or -ing?",
  kicker: "Verbs that change meaning",
  intro: "Write the verb in brackets as a to-infinitive or an -ing form. Both are grammatical after these verbs, so decide which meaning the context needs.",
  reminder: "<div class='rem-grid'><div><b>remember / forget</b><span>+ to = a task · + -ing = a memory</span></div><div><b>stop</b><span>+ to = pause in order to · + -ing = finish an activity</span></div><div><b>try</b><span>+ to = make an effort · + -ing = experiment</span></div><div><b>regret</b><span>+ to = formal bad news · + -ing = remorse</span></div><div><b>mean</b><span>+ to = intend · + -ing = involve</span></div><div><b>go on</b><span>+ to = move to something new · + -ing = continue</span></div></div>",
  items: [
    { t: "gap", cue: "see", q: "I’ll never forget [[ ]] the Northern Lights for the first time.", acc: ["seeing"], why: "Forget + -ing = a memory of something that happened." },
    { t: "gap", cue: "turn", q: "Did you remember [[ ]] the oven off before we left?", acc: ["to turn"], why: "Remember + to = a task you have to do." },
    { t: "gap", cue: "get", q: "On the way to the airport we stopped [[ ]] petrol.", acc: ["to get", "to buy"], why: "Stop + to = stop one activity in order to do another." },
    { t: "gap", cue: "check", q: "I’ve stopped [[ ]] my phone in bed, and I sleep much better.", acc: ["checking"], why: "Stop + -ing = no longer do it." },
    { t: "gap", cue: "turn", q: "Your laptop keeps freezing? Have you tried [[ ]] it off and on again?", acc: ["turning"], why: "Try + -ing = do it as an experiment to see if it works." },
    { t: "gap", cue: "stay", q: "I tried [[ ]] awake during the lecture, but failed miserably.", acc: ["to stay", "to keep"], why: "Try + to = make an effort (often unsuccessfully)." },
    { t: "gap", cue: "inform", q: "We regret [[ ]] you that this year’s Christmas party has been cancelled.", acc: ["to inform"], why: "Regret + to = formal announcement of bad news." },
    { t: "gap", cue: "get", q: "I deeply regret [[ ]] that tattoo in 2009.", acc: ["getting", "having got", "having gotten"], why: "Regret + -ing = be sorry about something you did." },
    { t: "gap", cue: "commute", q: "Taking the job in Madrid would mean [[ ]] four hours a day.", acc: ["commuting"], why: "Mean + -ing = involve." },
    { t: "gap", cue: "call", q: "I meant [[ ]] you on your birthday, but it completely slipped my mind.", acc: ["to call", "to phone", "to ring"], why: "Mean + to = intend." },
    { t: "gap", cue: "launch", q: "After her degree in Classics, she went on [[ ]] a hugely successful catering business.", acc: ["to launch"], why: "Go on + to = move on to something new." },
    { t: "gap", cue: "talk", q: "Despite the yawns, the speaker went on [[ ]] for another forty minutes.", acc: ["talking"], why: "Go on + -ing = continue the same activity." }
  ]
},

/* ---------- G6 ADVANCED INFINITIVE & GERUND FORMS ---------- */
{
  id: "g-advanced-forms", area: "grammar", units: [3],
  title: "Grammar Gone Wild: Advanced Forms",
  kicker: "Perfect, passive & continuous infinitives and gerunds",
  intro: "Put the verb in brackets into the correct form. Think about time (before or at the same time?) and voice (active or passive?).",
  reminder: "<div class='rem-grid'><div><b>Perfect infinitive</b><span>earlier action: <i>He claims to have finished.</i></span></div><div><b>Passive infinitive</b><span><i>The file seems to have been deleted.</i></span></div><div><b>Continuous infinitive</b><span><i>She seems to have been waiting for ages.</i></span></div><div><b>Gerunds</b><span><i>denied having seen</i> · <i>dislikes being interrupted</i></span></div><div><b>Bare infinitive</b><span>make / let + person + verb · <i>had better · would rather</i> · passive <i>was made TO</i></span></div><div><b>TO as a preposition</b><span><i>look forward to / be used to + -ing</i></span></div></div>",
  items: [
    { t: "gap", cue: "finish", q: "Víctor claims [[ ]] the report, but nobody has seen it.", acc: ["to have finished"], why: "Perfect infinitive: the finishing happened before the claiming." },
    { t: "gap", cue: "delete", q: "The files seem [[ ]] during last night’s update.", acc: ["to have been deleted"], why: "Perfect passive infinitive: earlier action + the files received the action." },
    { t: "gap", cue: "tell", q: "She denied [[ ]] the answers before the exam.", acc: ["having been told", "being told"], why: "Passive gerund: someone told HER. ‘Having been told’ stresses the earlier time; ‘being told’ is also accepted." },
    { t: "gap", cue: "interrupt", q: "I hate [[ ]] when I’m in the middle of a sentence.", acc: ["being interrupted"], why: "Passive gerund: being + past participle." },
    { t: "gap", cue: "see", q: "We’re really looking forward to [[ ]] you in January.", acc: ["seeing"], why: "In look forward to, TO is a preposition → -ing." },
    { t: "gap", cue: "rewrite", q: "The teacher made Asier [[ ]] the whole paragraph.", acc: ["rewrite"], why: "Active make + person + bare infinitive." },
    { t: "gap", cue: "rewrite", q: "Asier was made [[ ]] the whole paragraph.", acc: ["to rewrite"], why: "Passive make takes TO." },
    { t: "gap", cue: "ask", q: "You had better [[ ]] your manager before booking the trip.", acc: ["ask"], why: "Had better + bare infinitive." },
    { t: "gap", cue: "wait", q: "Natalia seems [[ ]] for ages — she’s on her third coffee.", acc: ["to have been waiting"], why: "Perfect continuous infinitive: an activity in progress over a period up to now." },
    { t: "gap", cue: "practise", q: "As I walked down the corridor, I heard someone [[ ]] the piano.", acc: ["practising", "practicing", "practise", "practice"], why: "Sense verb + -ing = you caught part of an action in progress (best here). The bare infinitive (whole action) is also grammatical." },
    { t: "gap", cue: "get", q: "After ten years on the night shift, she’s used to [[ ]] up at 5 a.m.", acc: ["getting"], why: "Be used to + -ing (TO is a preposition)." },
    { t: "gap", cue: "see", q: "Iván denied [[ ]] the email, but his read receipt said otherwise.", acc: ["having seen", "seeing"], why: "Deny + -ing. The perfect gerund (having seen) stresses the earlier action; seeing is also correct." }
  ]
},

/* ---------- G7 INTENSIFIERS ---------- */
{
  id: "g-intensifiers", area: "grammar", units: [3],
  title: "Utterly, Bitterly, Gravely: Intensifiers",
  kicker: "Strong adverb + adjective collocations",
  intro: "Write the intensifier that collocates naturally. The first letter is given in brackets. ‘Very’ and ‘really’ are never the answer.",
  reminder: "<div class='rem-grid'><div><b>Non-gradable adjectives</b><span>utterly / absolutely / completely: <i>utterly impossible</i></span></div><div><b>Fixed collocations</b><span>bitterly cold · gravely ill · highly unlikely · deeply offended · fully aware · painfully shy · flatly refuse · sorely needed</span></div><div><b>Adjectives as intensifiers</b><span>an utter / complete / unmitigated disaster</span></div></div>",
  items: [
    { t: "gap", cue: "b…", q: "It was [[ ]] cold on the ridge: nobody could feel their fingers.", acc: ["bitterly"], why: "Bitterly cold (and bitterly disappointed)." },
    { t: "gap", cue: "g…", q: "Her grandfather is [[ ]] ill in hospital.", acc: ["gravely"], why: "Gravely ill (also seriously ill)." },
    { t: "gap", cue: "h…", q: "With these trains, it’s [[ ]] unlikely that we’ll arrive on time.", acc: ["highly"], why: "Highly unlikely / highly likely." },
    { t: "gap", cue: "d…", q: "I was [[ ]] offended by his comment about my accent.", acc: ["deeply"], why: "Deeply offended / hurt / moved." },
    { t: "gap", cue: "f…", q: "She’s [[ ]] aware of the risks, so there’s no need to remind her.", acc: ["fully"], why: "Fully aware." },
    { t: "gap", cue: "u…", q: "Finishing the whole report by Friday is [[ ]] impossible.", acc: ["utterly"], why: "Non-gradable adjective → utterly / absolutely." },
    { t: "gap", cue: "s…", q: "The volunteers’ help is [[ ]] needed this winter.", acc: ["sorely"], why: "Sorely needed / missed / tempted." },
    { t: "gap", cue: "f…", q: "When we asked him to work on Christmas Day, he [[ ]] refused.", acc: ["flatly"], why: "Flatly refuse / deny = refuse completely and directly." },
    { t: "gap", cue: "p…", q: "He’s [[ ]] shy: he blushes if you say good morning.", acc: ["painfully"], why: "Painfully shy / slow / obvious." },
    { t: "gap", cue: "m…", q: "The speech was [[ ]] boring. Three people fell asleep.", acc: ["mind-numbingly", "mind numbingly"], why: "Mind-numbingly boring = so boring you can’t think." },
    { t: "gap", cue: "u…", q: "The office party was an [[ ]] disaster from start to finish.", acc: ["utter", "unmitigated"], why: "An utter / unmitigated disaster (adjectives as intensifiers)." },
    { t: "gap", cue: "e…", q: "I’m [[ ]] grateful for everything you’ve done for us this year.", acc: ["eternally", "extremely", "enormously", "exceedingly"], why: "Eternally grateful is the fixed collocation; extremely / enormously grateful are also natural." }
  ]
},

/* ---------- G8 NOUN PHRASES ---------- */
{
  id: "g-noun-phrases", area: "grammar", units: [4],
  title: "Noun Phrases: Say It Compactly",
  kicker: "Noun + noun, ’s, of and compound adjectives",
  intro: "Rewrite the words in the first sentence as one natural, compact noun phrase. Think: is it a type, belonging, a time, a container or a measurement?",
  reminder: "<div class='rem-grid'><div><b>Noun + noun</b><span>type/category: <i>the car key, that shop window</i></span></div><div><b>’s</b><span>people: <i>the tenant’s deposit</i> · time: <i>yesterday’s newspaper, two weeks’ holiday</i></span></div><div><b>of</b><span>containers with contents: <i>a jug of water</i></span></div><div><b>Measurement adjectives</b><span>singular + hyphens: <i>a five-bedroom house, a two-hundred-year-old cottage</i></span></div><div><b>Order</b><span>opinion/age before the classifier: <i>new children’s clothes</i></span></div></div>",
  items: [
    { t: "transform", first: "The house has five bedrooms and overlooks the estuary.", start: "It’s a", end: "house overlooking the estuary.", acc: ["five-bedroom", "five bedroom"], why: "Measurement + noun used as an adjective: singular, usually hyphenated." },
    { t: "transform", first: "In my new job I get a holiday that lasts two weeks at Christmas.", start: "In my new job I get", end: "at Christmas.", acc: ["two weeks' holiday", "a two-week holiday", "a two week holiday"], why: "Time + ’s (two weeks’ holiday) or a hyphenated adjective (a two-week holiday)." },
    { t: "transform", first: "Did you read the article in the newspaper that came out yesterday?", start: "Did you read the article in", end: "?", acc: ["yesterday's newspaper", "yesterday's paper"], why: "Time expressions take ’s: yesterday’s newspaper." },
    { t: "transform", first: "Could you bring a jug that is full of water for the guests?", start: "Could you bring", end: "for the guests?", acc: ["a jug of water"], why: "Container with contents → of. (A water jug is the empty container.)" },
    { t: "transform", first: "I can’t find the key that opens the car.", start: "I can’t find", end: ".", acc: ["the car key", "my car key", "the car keys", "my car keys"], why: "Type of key → noun + noun: the car key." },
    { t: "transform", first: "The landlord still hasn’t returned the deposit that belongs to the tenant.", start: "The landlord still hasn’t returned", end: ".", acc: ["the tenant's deposit"], why: "Belonging to a person → ’s." },
    { t: "transform", first: "I didn’t sleep at all on the flight, which lasted eleven hours.", start: "I didn’t sleep at all on", end: "flight.", acc: ["the eleven-hour", "the eleven hour", "an eleven-hour", "an eleven hour"], why: "Measurement adjective: an eleven-hour flight (hour, not hours)." },
    { t: "transform", first: "We stayed in a cottage that is two hundred years old.", start: "We stayed in a", end: "cottage.", acc: ["two-hundred-year-old", "two hundred-year-old", "200-year-old", "two-hundred-year old", "two hundred year old"], why: "Age as a compound adjective: a two-hundred-year-old cottage." },
    { t: "transform", first: "In the sales I bought clothes for children, and they were new.", start: "In the sales I bought", end: ".", acc: ["new children's clothes"], why: "Children’s is the classifier, so it goes next to the noun; ‘new’ goes before it." }
  ]
},

/* ---------- G9 REPORTED SPEECH ---------- */
{
  id: "g-reported-speech", area: "grammar", units: [5],
  title: "Campfire Reports: Reported Speech",
  kicker: "Backshift, modals and the exceptions",
  intro: "Report what each person said. Write the rest of the sentence. Check tense, modal verbs, pronouns, time and place words, and whether the situation is still true.",
  reminder: "<div class='rem-grid'><div><b>Backshift</b><span>will have done → would have done · was going to → had been going to · can’t → couldn’t</span></div><div><b>No change</b><span>would, could, should, might, had better · past perfect · wish + past perfect</span></div><div><b>must</b><span>obligation → had to / must · prohibition → mustn’t / weren’t allowed to</span></div><div><b>Advice and suggestions</b><span><i>If I were you…</i> → advised me to · <i>Let’s…</i> → suggested + -ing / that we…</span></div><div><b>Time logic</b><span>reported on a different day: tomorrow → the following day; reported the next day: tomorrow → today</span></div></div>",
  items: [
    { t: "transform", first: "Hamida: “I’ll have finished packing by tonight.”", start: "Hamida said (that)", end: ".", optThat: true, acc: ["she would have finished packing by that night", "she'd have finished packing by that night", "she would have finished packing by that evening", "she'd have finished packing by that evening"], why: "Will have done → would have done; tonight → that night." },
    { t: "transform", first: "The ranger to us: “You mustn’t light fires here.”", start: "The ranger told us", end: ".", optThat: true, acc: ["we mustn't light fires there", "we must not light fires there", "we couldn't light fires there", "we weren't allowed to light fires there", "we were not allowed to light fires there", "not to light fires there"], why: "Prohibition: mustn’t / weren’t allowed to; here → there. ‘Told us not to light…’ also works." },
    { t: "transform", first: "Pablo to me: “If I were you, I’d take a warmer sleeping bag.”", start: "Pablo advised me", end: ".", acc: ["to take a warmer sleeping bag"], why: "If I were you, I’d… is advice → advise + object + to-infinitive." },
    { t: "transform", first: "Lucía: “Let’s camp by the lake.”", start: "Lucía suggested", end: ".", acc: ["camping by the lake", "that we camp by the lake", "that we should camp by the lake", "we camp by the lake", "we should camp by the lake", "that we camped by the lake"], why: "Let’s… → suggest + -ing, or suggest that we (should) + verb. Never ‘suggested us to’." },
    { t: "transform", first: "The guide: “Have you ever slept in a mountain hut?”", start: "The guide asked us", end: ".", acc: ["if we had ever slept in a mountain hut", "whether we had ever slept in a mountain hut", "if we'd ever slept in a mountain hut", "whether we'd ever slept in a mountain hut"], why: "Yes/no question → if/whether + statement word order; present perfect → past perfect." },
    { t: "transform", first: "Asier (yesterday): “I can’t come tomorrow.” (You are reporting it today.)", start: "Yesterday Asier said (that) he", end: "today.", optThat: true, acc: ["couldn't come", "could not come", "wouldn't be able to come", "would not be able to come"], why: "Can’t → couldn’t. ‘Tomorrow’ from yesterday’s point of view is today." },
    { t: "transform", first: "Natalia: “I wish I hadn’t forgotten the map.”", start: "Natalia said (that) she", end: ".", optThat: true, acc: ["wished she hadn't forgotten the map", "wished she had not forgotten the map"], why: "Wish backshifts to wished, but the past perfect after it doesn’t change." },
    { t: "transform", first: "Daniel: “I was going to call you, but my phone died.”", start: "Daniel said (that) he", end: ".", optThat: true, acc: ["had been going to call me, but his phone had died", "had been going to call me but his phone had died", "was going to call me, but his phone had died", "was going to call me but his phone had died", "had been going to call me, but his phone died", "was going to call me, but his phone died", "was going to call me but his phone died", "had been going to call me but his phone died"], why: "Was going to → had been going to (optional); died → had died; you → me; my → his." },
    { t: "transform", first: "The guide: “Don’t leave the group under any circumstances!”", start: "The guide warned us", end: ".", acc: ["not to leave the group under any circumstances"], why: "Negative command → warn + object + not to." }
  ]
},

/* ---------- G10 REPORTING VERBS ---------- */
{
  id: "g-reporting-verbs", area: "grammar", units: [5],
  title: "Say and Tell Are Banned: Reporting Verbs",
  kicker: "Key word transformations with verb patterns",
  intro: "Report each sentence using the word given. You must use the correct pattern: + to-infinitive, + object + to-infinitive, + -ing, preposition + -ing, or + that.",
  reminder: "<div class='rem-grid'><div><b>+ to-infinitive</b><span>refuse, threaten, promise, offer, agree</span></div><div><b>+ object + to</b><span>urge, remind, warn, advise, persuade</span></div><div><b>+ -ing</b><span>admit, deny, suggest, recommend</span></div><div><b>+ preposition + -ing</b><span>accuse sb of · apologise for · insist on · warn sb against</span></div><div><b>+ that (should)</b><span>insist, suggest, recommend</span></div></div>",
  items: [
    { t: "transform", first: "“Why don’t we take the cable car?” said Natalia.", key: "SUGGESTED", start: "Natalia", end: "the cable car.", acc: ["suggested taking", "suggested that we take", "suggested that we should take", "suggested we take", "suggested we should take", "suggested that we took"], why: "Suggest + -ing / suggest that we (should). Never ‘suggested us to take’." },
    { t: "transform", first: "“It was me who broke the tent pole,” said Pablo.", key: "ADMITTED", start: "Pablo", end: "the tent pole.", acc: ["admitted breaking", "admitted having broken", "admitted that he had broken", "admitted that he broke", "admitted he had broken", "admitted he broke", "admitted to breaking", "admitted to having broken"], why: "Admit (to) + -ing, or admit that…" },
    { t: "transform", first: "“You left the gate open, Iván!” said Sole.", key: "ACCUSED", start: "Sole", end: "the gate open.", acc: ["accused iván of leaving", "accused ivan of leaving", "accused iván of having left", "accused ivan of having left", "accused him of leaving", "accused him of having left"], why: "Accuse someone OF + -ing." },
    { t: "transform", first: "“Don’t forget to pack the first-aid kit, Daniel,” said Lucía.", key: "REMINDED", start: "Lucía", end: "the first-aid kit.", acc: ["reminded daniel to pack", "reminded him to pack", "reminded daniel to take", "reminded him to take", "reminded daniel to bring", "reminded him to bring"], why: "Remind + object + to-infinitive." },
    { t: "transform", first: "“I won’t cross that river. No way!” said Daniel.", key: "REFUSED", start: "Daniel", end: "the river.", acc: ["refused to cross", "flatly refused to cross", "point-blank refused to cross"], why: "Refuse + to-infinitive." },
    { t: "transform", first: "“You really must check the forecast before setting off,” the ranger told us.", key: "URGED", start: "The ranger", end: "the forecast before setting off.", acc: ["urged us to check"], why: "Urge + object + to-infinitive." },
    { t: "transform", first: "“I’m so sorry I’m late,” said Asier.", key: "APOLOGISED", start: "Asier", end: "late.", acc: ["apologised for being", "apologized for being", "apologised for arriving", "apologized for arriving", "apologised for coming", "apologized for coming"], why: "Apologise FOR + -ing." },
    { t: "transform", first: "“I’ll throw your rucksack in the lake!” Pablo said to me.", key: "THREATENED", start: "Pablo", end: "my rucksack in the lake.", acc: ["threatened to throw"], why: "Threaten + to-infinitive (no object)." },
    { t: "transform", first: "“You absolutely must follow the marked trail,” said the ranger.", key: "INSISTED", start: "The ranger", end: "the marked trail.", acc: ["insisted that we follow", "insisted that we should follow", "insisted we follow", "insisted we should follow", "insisted on us following", "insisted on our following", "insisted on following", "insisted that we followed"], why: "Insist that (should) or insist on + -ing." },
    { t: "transform", first: "“Don’t swim in the estuary; the current is dangerous,” the coastguard said.", key: "WARNED", start: "The coastguard", end: "in the estuary because of the current.", acc: ["warned us not to swim", "warned people not to swim", "warned everyone not to swim", "warned us against swimming", "warned people against swimming", "warned everyone against swimming"], why: "Warn + object + not to, or warn + object + against + -ing." },
    { t: "transform", first: "“I didn’t eat the last sandwich!” said Iván.", key: "DENIED", start: "Iván", end: "the last sandwich.", acc: ["denied eating", "denied having eaten", "denied that he had eaten", "denied that he ate", "denied he had eaten", "denied he ate"], why: "Deny + -ing (no negative needed: deny already means ‘say you didn’t’)." }
  ]
}
];
