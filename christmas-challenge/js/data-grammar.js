/* Grammar Gym — every activity starts with a short reminder ("reminder" is HTML). */
window.C1X = window.C1X || {};
C1X.grammar = [

/* ---------- G1 TENSES ---------- */
{
  id: "g-tenses", area: "grammar", units: [1],
  title: "Tenses That Tell the Story",
  kicker: "Present & past tenses in context",
  intro: "Choose the form that fits the meaning. Look for the clue that decides it: a time expression, a state verb, an annoying habit, a visible result…",
  reminder: "<div class='rem-grid'><div><b>Present perfect continuous</b><span>duration up to now, visible result, irritation: <i>Someone has been eating my chocolate!</i></span></div><div><b>Past perfect (continuous)</b><span>an earlier past, often with duration: <i>He had been looking for his glasses for twenty minutes when…</i></span></div><div><b>Stative verbs</b><span>know, belong, believe… no continuous: <i>I’ve known her for years.</i></span></div><div><b>been vs gone</b><span><i>has been</i> = went and came back · <i>has gone</i> = still there</span></div><div><b>used to / would</b><span>past habits: both · past states: only <i>used to</i></span></div><div><b>be / get used to + -ing</b><span>accustomed now / becoming accustomed</span></div></div>",
  items: [
    { t: "mcq", q: "By the time the guests arrived, Lola [[ ]] the turkey for six hours.",
      o: ["had been roasting", "has been roasting", "was roasting", "roasted"],
      why: "Duration (for six hours) up to a point in the past (by the time the guests arrived) → past perfect continuous.",
      no: [null, "Present perfect continuous connects to NOW, but the story is in the past.", "Past continuous shows an action in progress, but not its duration up to an earlier moment.", "Past simple loses both the duration and the sequence."] },
    { t: "mcq", q: "I [[ ]] my neighbour for twenty years, and he still calls me ‘the new one’.",
      o: ["have known", "have been knowing", "know", "knew"],
      why: "Know is a stative verb: present perfect simple for a state from the past until now.",
      no: [null, "Stative verbs don’t normally take continuous forms.", "Present simple doesn’t connect the past to the present with ‘for twenty years’.", "Past simple would mean the relationship is over — but he ‘still calls me’."] },
    { t: "mcq", q: "Pablo [[ ]] my good pens without asking! It drives me mad.",
      o: ["is always stealing", "always steals", "has always stolen", "always stole"],
      why: "Present continuous + always expresses irritation at a repeated action.",
      no: [null, "Present simple + always states a habit neutrally; it loses the irritation the context clearly signals.", "Present perfect suggests a lifelong fact rather than an annoying, ongoing habit.", "Past simple doesn’t match ‘It drives me mad’ (present)."] },
    { t: "mcq", q: "Ana’s train [[ ]] at 7:05 tomorrow morning, so she can’t stay late tonight.",
      o: ["leaves", "left", "has been leaving", "had left"],
      why: "Timetables and programmes use the present simple with future reference.",
      no: [null, "Past simple contradicts ‘tomorrow’.", "Present perfect continuous makes no sense for a scheduled departure.", "Past perfect refers to an earlier past."] },
    { t: "mcq", q: "Someone [[ ]] my chocolate — half the bar is missing and there are crumbs all over my desk!",
      o: ["has been eating", "is eating", "had eaten", "eats"],
      why: "Present perfect continuous: an activity with a visible present result, often expressing irritation.",
      no: [null, "Nobody is eating it right now.", "Past perfect needs another past reference point.", "Present simple describes habits, not this situation."] },
    { t: "mcq", q: "“Where’s Andrés?” — “He [[ ]] to the café. He’ll be back in five minutes.”",
      o: ["has gone", "has been", "had been", "had gone"],
      why: "Has gone = he went and is still there (not back yet).",
      no: [null, "Has been = he went and came back. But he isn’t back yet.", "Past perfect needs another past moment in the story.", "Past perfect needs another past moment."] },
    { t: "mcq", q: "When I was a child, we [[ ]] spend every Christmas Eve at my grandmother’s.",
      o: ["would", "were used to", "got used to", "are used to"],
      why: "Would + bare infinitive for repeated past actions that no longer happen. (Used to would also be correct, but it is not an option.)",
      no: [null, "Be used to is followed by -ing/noun and means ‘accustomed’.", "Get used to = become accustomed; it needs -ing.", "Present tense contradicts ‘when I was a child’."] },
    { t: "mcq", q: "My grandmother [[ ]] have long, red hair.",
      o: ["used to", "would", "was used to", "got used to"],
      why: "Past STATES (have long hair) take used to, never would.",
      no: [null, "Would is only for repeated actions, not states.", "Was used to = was accustomed to; wrong meaning and wrong form.", "Got used to = became accustomed; wrong meaning."] },
    { t: "mcq", q: "After two years in Dublin, I [[ ]] driving on the left.",
      o: ["’m used to", "used to", "would", "use to"],
      why: "Be used to + -ing = be accustomed to something now.",
      no: [null, "Used to + -ing is a typical error: used to (past habit) takes the bare infinitive.", "Would needs a bare infinitive and refers to the past.", "‘Use to’ only appears after did/didn’t."] },
    { t: "mcq", q: "Daniel [[ ]] speaking English without translating in his head — it’s taking time.",
      o: ["is slowly getting used to", "is slowly used to", "slowly used to", "would slowly get used"],
      why: "Get used to + -ing = the process of becoming accustomed (‘it’s taking time’).",
      no: [null, "Be used to describes the final state, not the process.", "Used to + -ing is incorrect and refers to the past.", "Would get used… is incomplete and wrong in this context."] },
    { t: "mcq", q: "I [[ ]] down the high street when I realised I was still wearing my slippers.",
      o: ["was walking", "walked", "had walked", "have walked"],
      why: "Past continuous for a longer action interrupted by a shorter one (realised).",
      no: [null, "Past simple would mean the walk was complete before you realised.", "Past perfect implies you had finished walking.", "Present perfect doesn’t fit a past narrative."] }
  ]
},

/* ---------- G2 COMPARISONS ---------- */
{
  id: "g-comparisons", area: "grammar", units: [1],
  title: "Comparisons: Key Word Transformations",
  kicker: "Advanced comparative structures",
  intro: "Complete the second sentence so that it means the same as the first, using the word given. Do not change the word given. Use 2–5 words.",
  reminder: "<div class='rem-grid'><div><b>Big difference</b><span>far / much / considerably + comparative · <i>nowhere near as… as</i> · <i>not nearly as… as</i></span></div><div><b>Small difference</b><span>slightly / a bit / a little + comparative</span></div><div><b>Parallel change</b><span><i>The older you get, the less you worry.</i></span></div><div><b>Equality</b><span><i>as… as</i> · <i>just as talkative as</i></span></div><div><b>Superlative + perfect</b><span><i>the most supportive boss I’ve ever had</i></span></div></div>",
  items: [
    { t: "transform", first: "My sister is much more patient than me.", key: "NOWHERE", start: "I am", end: "my sister.", acc: ["nowhere near as patient as", "nowhere near so patient as"], why: "Nowhere near as + adjective + as = much less. It reverses the comparison: I’m much less patient." },
    { t: "transform", first: "As you get older, you worry less about other people’s opinions.", key: "THE", start: "", end: "you get, the less you worry about other people’s opinions.", acc: ["the older"], why: "The + comparative…, the + comparative… shows two things changing together." },
    { t: "transform", first: "This flat is slightly cheaper than the other one.", key: "BIT", start: "This flat is", end: "than the other one.", acc: ["a bit cheaper", "a little bit cheaper"], why: "A bit / a little / slightly + comparative = a small difference." },
    { t: "transform", first: "I’ve never had such a supportive boss.", key: "MOST", start: "She is", end: "I’ve ever had.", acc: ["the most supportive boss"], why: "Superlative + present perfect with ever." },
    { t: "transform", first: "The exam wasn’t as hard as I had expected.", key: "EASIER", start: "The exam was", end: "I had expected.", acc: ["easier than"], why: "Not as hard as = easier than." },
    { t: "transform", first: "His second novel is far better than his first.", key: "NEARLY", start: "His first novel is", end: "his second.", acc: ["not nearly as good as", "not nearly so good as", "nowhere nearly as good as"], why: "Not nearly as… as = much less… than." },
    { t: "transform", first: "Both twins are equally talkative.", key: "AS", start: "One twin is", end: "the other.", acc: ["as talkative as", "just as talkative as", "every bit as talkative as", "as chatty as", "just as chatty as"], why: "As + adjective + as for equality. ‘Just as’ or ‘every bit as’ add emphasis." },
    { t: "transform", first: "Renting gets more and more expensive every year.", key: "INCREASINGLY", start: "Renting is becoming", end: "every year.", acc: ["increasingly expensive", "increasingly more expensive"], why: "Increasingly + adjective = more and more. (‘Increasingly more expensive’ is redundant but understandable; the best answer is ‘increasingly expensive’.)" }
  ]
},

/* ---------- G3 QUESTION TAGS & AUXILIARIES ---------- */
{
  id: "g-auxiliaries", area: "grammar", units: [2],
  title: "Tag Attack: Auxiliaries in Real Conversation",
  kicker: "Question tags, short questions, so/neither, emphatic do",
  intro: "Complete each gap with the auxiliary structure that a fluent speaker would use. Contractions are fine.",
  reminder: "<div class='rem-grid'><div><b>Tags</b><span>positive → negative · negative → positive · <i>never, nobody, hardly</i> count as negative</span></div><div><b>Same-polarity tags</b><span>show surprise or anger: <i>Oh, you’ve bought a car, have you?</i></span></div><div><b>Short questions</b><span>keep a conversation going: <i>Did you? Don’t you?</i></span></div><div><b>So / Neither / Nor</b><span>inversion: <i>So do I. Neither have we.</i></span></div><div><b>Emphatic do</b><span><i>Some men do speak over others.</i></span></div><div><b>Avoiding repetition</b><span><i>I’m not going, but my boss is.</i></span></div></div>",
  items: [
    { t: "gap", q: "Natalia has watched the whole series in one weekend, [[ ]]?", acc: ["hasn't she", "has she not"], why: "Positive statement with has → negative tag: hasn’t she?" },
    { t: "gap", q: "Hamida wouldn’t survive a week without her phone, [[ ]]?", acc: ["would she"], why: "Negative statement → positive tag with the same auxiliary." },
    { t: "gap", q: "Nobody remembered the homework, [[ ]]?", acc: ["did they"], why: "Nobody makes the sentence negative → positive tag. The pronoun is they." },
    { t: "gap", q: "Conchita has never stolen pens from work, [[ ]]?", acc: ["has she"], why: "Never is negative → positive tag." },
    { t: "gap", q: "Daniel will bring the snacks next class, [[ ]]?", acc: ["won't he", "will he not"], why: "Will → won’t he?" },
    { t: "gap", q: "Oh, so you’ve bought a sports car, [[ ]]? And you still owe me fifty euros!", acc: ["have you"], why: "Positive statement + positive tag expresses surprise or anger." },
    { t: "gap", q: "A: I spent a month in Mongolia. B: [[ ]]? What on earth were you doing there?", acc: ["did you"], why: "A short question with the auxiliary from the original verb (spent → did) shows interest." },
    { t: "gap", q: "A: We don’t recycle much at home. B: Neither [[ ]] we, to be honest.", acc: ["do"], why: "Neither + auxiliary + subject agrees with a negative statement. Don’t → do." },
    { t: "gap", q: "A: I’ve never been to a Christmas market. B: [[ ]] I! Let’s go together.", acc: ["neither have", "nor have"], why: "Agreeing with a negative statement: Neither/Nor have I." },
    { t: "gap", q: "Research confirms it: some managers [[ ]] talk over women in meetings.", acc: ["do"], why: "Emphatic do adds force when confirming or contradicting." },
    { t: "gap", q: "I’m not going to the office party, but my boss [[ ]].", acc: ["is"], why: "The auxiliary replaces the whole verb phrase to avoid repetition (is going)." },
    { t: "gap", q: "You couldn’t lend me your charger, [[ ]]?", acc: ["could you"], why: "Negative statement + positive tag = a polite request." }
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
  intro: "Both forms are grammatical — but only one gives the meaning the context needs.",
  reminder: "<div class='rem-grid'><div><b>remember / forget</b><span>+ to = a task · + -ing = a memory</span></div><div><b>stop</b><span>+ to = pause in order to · + -ing = finish an activity</span></div><div><b>try</b><span>+ to = make an effort · + -ing = experiment</span></div><div><b>regret</b><span>+ to = formal bad news · + -ing = remorse</span></div><div><b>mean</b><span>+ to = intend · + -ing = involve</span></div><div><b>go on</b><span>+ to = move to something new · + -ing = continue</span></div></div>",
  items: [
    { t: "mcq", q: "I’ll never forget [[ ]] the Northern Lights for the first time.", o: ["seeing", "to see"], why: "Forget + -ing = a memory of a past experience (‘never forget’ = vivid memory).", no: [null, "Forget + to = fail to do a task."] },
    { t: "mcq", q: "Did you remember [[ ]] the oven off before we left?", o: ["to turn", "turning"], why: "Remember + to = remember a task you need to do.", no: [null, "Remember + -ing = recall something you did — this question is about the task."] },
    { t: "mcq", q: "On the way to the airport we stopped [[ ]] petrol.", o: ["to get", "getting"], why: "Stop + to = pause one activity (driving) in order to do another.", no: [null, "Stop + -ing would mean we gave up getting petrol."] },
    { t: "mcq", q: "I’ve stopped [[ ]] my phone before bed, and I sleep much better.", o: ["checking", "to check"], why: "Stop + -ing = finish an activity / no longer do it.", no: [null, "Stop + to = pause in order to check — the opposite meaning."] },
    { t: "mcq", q: "Your laptop keeps freezing? Have you tried [[ ]] it off and on again?", o: ["turning", "to turn"], why: "Try + -ing = experiment with a method to see if it solves the problem.", no: [null, "Try + to suggests turning it off is difficult to achieve."] },
    { t: "mcq", q: "I tried [[ ]] awake during the lecture, but failed miserably.", o: ["to stay", "staying"], why: "Try + to = make an effort to do something difficult (and maybe fail).", no: [null, "Try + -ing = an experiment, e.g. ‘try drinking coffee’."] },
    { t: "mcq", q: "We regret [[ ]] you that this year’s Christmas party has been cancelled.", o: ["to inform", "informing"], why: "Regret + to = a formal way of introducing bad news.", no: [null, "Regret + -ing = feel sorry about something you did."] },
    { t: "mcq", q: "I deeply regret [[ ]] that tattoo in 2009.", o: ["getting", "to get"], why: "Regret + -ing = feel sorry about a past action.", no: [null, "Regret + to introduces news now."] },
    { t: "mcq", q: "Taking this job would mean [[ ]] to Madrid every week.", o: ["commuting", "to commute"], why: "Mean + -ing = involve / result in.", no: [null, "Mean + to = intend."] },
    { t: "mcq", q: "I meant [[ ]] you on your birthday, but it completely slipped my mind.", o: ["to call", "calling"], why: "Mean + to = intend to do something.", no: [null, "Mean + -ing = involve."] },
    { t: "mcq", q: "After her degree, she went on [[ ]] a hugely successful catering business.", o: ["to launch", "launching"], why: "Go on + to = finish one thing and move on to something different.", no: [null, "Go on + -ing = continue doing the same thing."] },
    { t: "mcq", q: "Despite the yawns, the speaker went on [[ ]] for another forty minutes.", o: ["talking", "to talk"], why: "Go on + -ing = continue the same activity.", no: [null, "Go on + to = move to a new activity."] }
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
  title: "Utterly, Bitterly, Absolutely: Intensifiers",
  kicker: "Gradable vs non-gradable · fixed collocations",
  intro: "Choose the intensifier that is natural with the adjective or noun.",
  reminder: "<div class='rem-grid'><div><b>very / extremely / really</b><span>with gradable adjectives (cold, tired)</span></div><div><b>utterly / completely / totally / absolutely</b><span>with non-gradable adjectives (impossible, exhausted, breathtaking)</span></div><div><b>Fixed collocations</b><span>bitterly cold/disappointed · gravely ill · deeply worried · highly unlikely</span></div><div><b>Adjectives as intensifiers</b><span>an absolute / utter / total / complete disaster · a real genius</span></div></div>",
  items: [
    { t: "mcq", q: "Up on the ridge it was [[ ]] cold — nobody could feel their fingers.", o: ["bitterly", "gravely", "utterly", "highly"], why: "Bitterly cold is a fixed collocation.", no: [null, "Gravely goes with ill / concerned.", "Utterly goes with non-gradable adjectives; cold is gradable.", "Highly goes with likely, unlikely, recommended…"] },
    { t: "mcq", q: "The view from the summit was [[ ]] breathtaking.", o: ["absolutely", "very", "fairly", "slightly"], why: "Breathtaking is non-gradable (extreme), so it takes absolutely.", no: [null, "Very is for gradable adjectives (‘very beautiful’).", "Fairly weakens and doesn’t combine with extreme adjectives.", "Slightly makes no sense with an extreme adjective."] },
    { t: "mcq", q: "Her grandfather is [[ ]] ill in hospital.", o: ["gravely", "bitterly", "utterly", "highly"], why: "Gravely ill is a fixed collocation (also seriously/critically ill).", no: [null, "Bitterly goes with cold/disappointed.", "Utterly doesn’t collocate with ill.", "Highly doesn’t collocate with ill."] },
    { t: "mcq", q: "I’m [[ ]] worried about my sister’s exam results.", o: ["deeply", "utterly", "absolutely", "completely"], why: "Worried is gradable; deeply worried is a strong collocation.", no: [null, "Utterly + gradable adjective sounds wrong.", "Absolutely is for non-gradable adjectives.", "Completely is for non-gradable adjectives."] },
    { t: "mcq", q: "The office party was a(n) [[ ]] disaster from start to finish.", o: ["complete", "very", "highly", "deeply"], why: "Adjectives such as complete, total, utter, absolute intensify nouns.", no: [null, "Very doesn’t modify a noun directly.", "Highly is an adverb.", "Deeply is an adverb."] },
    { t: "mcq", q: "With these trains, it’s [[ ]] unlikely that we’ll arrive on time.", o: ["highly", "bitterly", "deeply", "gravely"], why: "Highly unlikely / highly likely are fixed collocations.", no: [null, "Bitterly collocates with cold/disappointed.", "Deeply collocates with worried, moved, regret…", "Gravely collocates with ill, concerned."] },
    { t: "mcq", q: "Finishing the report by Friday is [[ ]] impossible.", o: ["totally", "very", "extremely", "fairly"], why: "Impossible is non-gradable: totally/completely/utterly impossible.", no: [null, "‘Very impossible’ is a classic error.", "‘Extremely impossible’ is not natural.", "Fairly can’t combine with impossible."] },
    { t: "mcq", q: "Have you tasted her cannelloni? She’s a [[ ]] genius in the kitchen.", o: ["real", "very", "highly", "utterly"], why: "Real is used as an adjective intensifier before a noun: a real genius.", no: [null, "Very doesn’t modify nouns.", "Highly is an adverb.", "Utterly is an adverb; the adjective form is utter (an utter genius is unusual)."] }
  ]
},

/* ---------- G8 NOUN PHRASES ---------- */
{
  id: "g-noun-phrases", area: "grammar", units: [4],
  title: "Noun Phrases: Three Ways to Say It",
  kicker: "Compound nouns · ’s · of",
  intro: "Choose the most natural noun phrase. Decide first: is it a type of thing, belonging, a part, a container, a measurement or a time?",
  reminder: "<div class='rem-grid'><div><b>Noun + noun</b><span>type/category: <i>a wedding cake, a Sunday newspaper, that shop window</i></span></div><div><b>’s</b><span>people and animals: <i>the tenant’s deposit</i> · time: <i>yesterday’s newspaper, two weeks’ holiday</i></span></div><div><b>of</b><span>parts of objects: <i>the top of the page</i> · containers with contents: <i>a jug of water</i> · long phrases</span></div><div><b>Measurements</b><span>singular + hyphen: <i>a three-day course, a five-bedroom house</i></span></div></div>",
  items: [
    { t: "mcq", q: "Could you bring [[ ]] for the guests? They must be thirsty.", o: ["a jug of water", "a water jug", "a water’s jug"], why: "Container + of + contents: the guests want the water, not the empty jug.", no: [null, "A water jug is a jug used for water — possibly empty.", "’s is not used for containers."] },
    { t: "mcq", q: "Please write your name at [[ ]].", o: ["the top of the page", "the page top", "the page’s top"], why: "With top, bottom, side of inanimate objects, we normally use of.", no: [null, "The page top is not idiomatic.", "’s is unusual with a part of an inanimate object."] },
    { t: "mcq", q: "In my new job I get [[ ]] at Christmas.", o: ["two weeks’ holiday", "two-weeks holiday", "two week’s holiday"], why: "Time expressions take ’s/s’: two weeks’ holiday.", no: [null, "Hyphenated measurements must be singular: a two-week holiday.", "Two weeks is plural, so the apostrophe goes after the s."] },
    { t: "mcq", q: "We still haven’t got [[ ]] back from the landlord.", o: ["the tenant’s deposit", "the deposit of the tenant", "the tenant deposit"], why: "People normally take ’s for belonging.", no: [null, "Grammatically possible but heavy and unnatural.", "Noun + noun suggests a type of deposit."] },
    { t: "mcq", q: "They’re selling a beautiful [[ ]] house near the estuary.", o: ["five-bedroom", "five-bedrooms", "five bedrooms’"], why: "Measurement before a noun: singular + hyphen.", no: [null, "No plural in compound adjectives.", "No possessive here."] },
    { t: "mcq", q: "Police want to speak to [[ ]] in his twenties.", o: ["a man of average height", "an average’s height man", "a height-average man"], why: "Of + noun for descriptive qualities like height. (‘An average-height man’ is also possible.)", no: [null, "’s makes no sense here.", "The word order is wrong."] },
    { t: "mcq", q: "Did you see the article in [[ ]]?", o: ["yesterday’s newspaper", "the newspaper of yesterday", "the yesterday newspaper"], why: "A specific day’s edition: yesterday’s newspaper.", no: [null, "Not idiomatic.", "Yesterday can’t be used as a noun modifier this way."] },
    { t: "mcq", q: "The shop will have [[ ]] in stock after the January sales.", o: ["new children’s clothes", "children’s new clothes", "new clothes of children"], why: "Children’s clothes is a product category (a compound): the adjective new goes before it.", no: [null, "‘Children’s new clothes’ means clothes belonging to particular children.", "Unnatural."] },
    { t: "mcq", q: "There’s a stunning dress in [[ ]].", o: ["that shop window", "that window of shop", "that shop’s window"], why: "Shop window is a standard compound noun.", no: [null, "Wrong structure — of needs a determiner and isn’t used for this type.", "Possible but unnatural; the compound is standard."] },
    { t: "mcq", q: "Management has announced [[ ]].", o: ["the dismissal of a member of staff from the catering department", "a member of staff from the catering department’s dismissal", "the catering department member of staff dismissal"], why: "With long noun phrases, of avoids a confusing possessive.", no: [null, "The ’s is too far from its noun: very hard to process.", "Stacking nouns this way is incomprehensible."] }
  ]
},

/* ---------- G9 REPORTED SPEECH ---------- */
{
  id: "g-reported-speech", area: "grammar", units: [5],
  title: "Campfire Reports: Reported Speech",
  kicker: "Statements, questions & commands",
  intro: "Report what each person said. Write the rest of the sentence. Check three things: tense backshift, pronouns, time and place words.",
  reminder: "<div class='rem-grid'><div><b>Backshift</b><span>am → was · have seen → had seen · will → would · can → could · must → had to</span></div><div><b>Time & place</b><span>tomorrow → the following day · yesterday → the day before · here → there · this → that</span></div><div><b>Questions</b><span>statement word order, no do/did: <i>He asked where I had seen him.</i> · yes/no → if/whether</span></div><div><b>Commands</b><span>tell/ask/warn + object + (not) to: <i>The guide told us not to leave the group.</i></span></div><div><b>No backshift</b><span>when it is still true: <i>She said the hut is still open.</i></span></div></div>",
  items: [
    { t: "transform", first: "Hamida: “I’m packing my own tent tomorrow.”", key: "", start: "Hamida said (that)", end: ".", acc: ["she was packing her own tent the following day", "she was packing her own tent the next day", "she was packing her own tent the day after"], optThat: true, why: "Present continuous → past continuous; my → her; tomorrow → the following/next day." },
    { t: "transform", first: "Pablo: “We’ve never seen a sky like this.”", key: "", start: "Pablo said (that)", end: ".", acc: ["they had never seen a sky like that", "they'd never seen a sky like that"], optThat: true, why: "Present perfect → past perfect; we → they; this → that." },
    { t: "transform", first: "The ranger to me: “Where did you last see him?”", key: "", start: "The ranger asked me", end: ".", acc: ["where i had last seen him", "where i'd last seen him"], why: "Wh- question: statement word order, no did; past simple → past perfect." },
    { t: "transform", first: "Natalia to us: “Switch off your torches.”", key: "", start: "Natalia told us", end: ".", acc: ["to switch off our torches", "to switch our torches off", "to turn off our torches", "to turn our torches off"], why: "Tell + object + to-infinitive; your → our." },
    { t: "transform", first: "The guide: “Don’t leave the group.”", key: "", start: "The guide warned us", end: ".", acc: ["not to leave the group"], why: "Warn + object + not + to-infinitive." },
    { t: "transform", first: "Lucía: “Is the bridge safe?”", key: "", start: "Lucía asked", end: ".", acc: ["if the bridge was safe", "whether the bridge was safe", "if the bridge is safe", "whether the bridge is safe", "whether or not the bridge was safe"], why: "Yes/no question → if/whether + statement word order. Backshift (was) is usual; is is accepted if the bridge is still there and still relevant." },
    { t: "transform", first: "Asier: “The ranger will meet us at the lake next week.”", key: "", start: "Asier said (that)", end: ".", acc: ["the ranger would meet them at the lake the following week", "the ranger would meet them at the lake the next week", "the ranger would meet them at the lake the week after"], optThat: true, why: "Will → would; us → them; next week → the following week." },
    { t: "transform", first: "Pablo (this morning): “The mountain hut is still open.” — and it still is.", key: "", start: "Pablo said (that)", end: ".", acc: ["the mountain hut is still open", "the mountain hut was still open", "the hut is still open", "the hut was still open"], optThat: true, why: "If the information is still true, backshift is optional: is still open (up-to-date reporting) or was still open." }
  ]
},

/* ---------- G10 REPORTING VERBS ---------- */
{
  id: "g-reporting-verbs", area: "grammar", units: [5],
  title: "Say and Tell Are Banned: Reporting Verbs",
  kicker: "Verb patterns after reporting verbs",
  intro: "Choose the correct pattern. Each verb belongs to one of four corners: + object + to · + to · + -ing / preposition + -ing · + that (should).",
  reminder: "<div class='rem-grid'><div><b>+ object + to</b><span>urge, persuade, remind, warn, order, ask, tell</span></div><div><b>+ to</b><span>refuse, threaten, promise, agree, offer</span></div><div><b>+ -ing / prep + -ing</b><span>deny, admit, suggest · apologise for · accuse sb of · insist on</span></div><div><b>+ that (should)</b><span>insist, demand, recommend, suggest</span></div><div><b>Common mistakes</b><span>✗ suggest us to · ✗ explained us · ✗ told that</span></div></div>",
  items: [
    { t: "mcq", q: "Natalia suggested [[ ]] the cable car.", o: ["taking", "us to take", "to take"], why: "Suggest + -ing (or suggest that we take).", no: [null, "Suggest never takes object + to-infinitive.", "Suggest doesn’t take a to-infinitive."] },
    { t: "mcq", q: "The guide explained [[ ]].", o: ["the route to us", "us the route", "for us the route"], why: "Explain something TO someone.", no: [null, "Explain doesn’t take an indirect object without to.", "For is wrong here."] },
    { t: "mcq", q: "Pablo apologised [[ ]] the tent pole.", o: ["for breaking", "to break", "of breaking"], why: "Apologise for + -ing.", no: [null, "No to-infinitive after apologise.", "Wrong preposition."] },
    { t: "mcq", q: "Sole accused Iván [[ ]] the gate open.", o: ["of leaving", "for leaving", "to leave"], why: "Accuse someone OF + -ing.", no: [null, "‘For’ is used with blame (blame someone for), not accuse.", "No to-infinitive."] },
    { t: "mcq", q: "Lucía reminded Daniel [[ ]] the first-aid kit.", o: ["to pack", "packing", "that pack"], why: "Remind + object + to-infinitive.", no: [null, "No -ing after remind + object.", "A that-clause needs a subject and full verb."] },
    { t: "mcq", q: "Daniel flatly refused [[ ]] the river.", o: ["to cross", "crossing", "us to cross"], why: "Refuse + to-infinitive.", no: [null, "No -ing after refuse.", "Refuse doesn’t take an object before to."] },
    { t: "mcq", q: "Iván denied [[ ]] the last sandwich.", o: ["eating", "to eat", "that eat"], why: "Deny + -ing (or deny that he had eaten).", no: [null, "No to-infinitive after deny.", "Not a valid structure."] },
    { t: "mcq", q: "The ranger insisted [[ ]] the marked trail.", o: ["that we (should) follow", "us to follow", "to us following"], why: "Insist + that (should) — or insist on + -ing.", no: [null, "Insist doesn’t take object + to.", "Not a valid structure."] },
    { t: "mcq", q: "Lucía urged [[ ]] the forecast before setting off.", o: ["us to check", "that us check", "checking us"], why: "Urge + object + to-infinitive.", no: [null, "That-clause needs a subject pronoun (we).", "Nonsense structure."] },
    { t: "mcq", q: "Pablo threatened [[ ]] my rucksack in the lake.", o: ["to throw", "throwing", "me to throw"], why: "Threaten + to-infinitive.", no: [null, "No -ing after threaten.", "Threaten doesn’t take an object before to."] }
  ]
}
];
