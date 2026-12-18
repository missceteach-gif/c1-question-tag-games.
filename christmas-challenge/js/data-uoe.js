/* Use of English Challenge — exam-style tasks mixing the five units.
   "cloze" activities: passage with {{n}} markers, items[n-1] give the answer. */
window.C1X = window.C1X || {};
C1X.uoe = [

{
  id: "u-mc-cloze", area: "uoe", units: [1, 3], mode: "cloze",
  title: "Multiple-Choice Cloze: The Office Christmas Party",
  kicker: "Multiple-choice cloze · 8 gaps",
  intro: "Read the article and choose the word or phrase that best fits each gap. Vocabulary from Units 1 and 3 — collocations, idioms and phrasal verbs.",
  passage: "<h4>The Secret Life of the Office Christmas Party</h4><p>Every December, offices across the country brace themselves for the annual Christmas party. For some, it is the highlight of the year; for others, an ordeal not for the {{1}}. Managers who have spent eleven months {{2}} under paperwork suddenly reappear in reindeer jumpers, and the {{3}} colleague who never says a word in meetings turns out to be a karaoke legend.</p><p>Meanwhile, the office gossip has {{4}} up an impressive collection of compromising photographs. HR, of course, has gone the extra {{5}} to keep everyone safe: there is a strict two-drink limit, a ban on mistletoe and enough {{6}} tape to wrap the entire building twice.</p><p>Yet most employees admit that the evening does help them {{7}} down after a stressful year. And for the newest members of staff, it can be the perfect opportunity to {{8}} a few useful connections — provided, of course, that they stay away from the karaoke machine.</p>",
  items: [
    { t: "mcq", o: ["fainthearted", "intrepid", "unflappable", "complacent"], why: "Not for the fainthearted = only for brave people (Unit 5 phrase, also general).", no: [null, "Intrepid people are fearless; the party would be FOR them.", "Unflappable people stay calm — they wouldn’t find it an ordeal.", "Complacent doesn’t collocate with ‘not for the…’."] },
    { t: "mcq", o: ["snowed", "packed", "rolled", "showered"], why: "Be snowed under (with work/paperwork) = overwhelmed.", no: [null, "‘Packed under’ is not an expression.", "‘Rolled under’ doesn’t mean busy.", "We can be showered with gifts, but not ‘showered under’."] },
    { t: "mcq", o: ["self-effacing", "outspoken", "forthright", "gregarious"], why: "Self-effacing (modest, avoids attention) fits ‘never says a word in meetings’.", no: [null, "Outspoken people express opinions openly — the opposite.", "Forthright = direct and honest; contradicts the silence.", "Gregarious = very sociable; contradicts ‘never says a word’."] },
    { t: "mcq", o: ["racked", "put", "added", "paid"], why: "Rack up = accumulate a large number.", no: [null, "Put up a collection = display it, not accumulate it.", "Add up = make sense or calculate a total.", "Pay up = pay money you owe."] },
    { t: "mcq", o: ["mile", "step", "yard", "length"], why: "Go the extra mile = make more effort than expected.", no: [null, "‘Go the extra step’ is not the idiom.", "‘Go the extra yard’ is not the idiom.", "‘Go to great lengths’ exists, but not ‘the extra length’."] },
    { t: "mcq", o: ["red", "white", "blue", "black"], why: "Red tape = bureaucracy, excessive rules.", no: [null, "White-collar is a type of job.", "Blue-collar is a type of job.", "‘Black tape’ is just tape."] },
    { t: "mcq", o: ["wind", "break", "let", "pour"], why: "Wind down = relax after something stressful.", no: [null, "Break down = stop working / lose emotional control.", "Let down = disappoint.", "Pour down = rain heavily."] },
    { t: "mcq", o: ["forge", "launch", "channel", "restrict"], why: "Forge a connection/relationship = create something strong and lasting.", no: [null, "You launch a product or campaign, not connections.", "Channel = direct energy or resources towards a goal.", "Restrict = limit — the opposite of the meaning needed."] }
  ]
},

{
  id: "u-open-cloze", area: "uoe", units: [1, 2], mode: "cloze",
  title: "Open Cloze: Back to School at Forty-Five",
  kicker: "Open cloze · one word per gap",
  intro: "Write ONE word in each gap. Contractions count as one word. Several gaps test auxiliaries, comparisons and phrasal verbs.",
  passage: "<h4>Back to School at Forty-Five</h4><p>When I went back to studying at forty-five, my friends thought I had lost my mind. “You don’t really need another qualification, {{1}} you?” they asked. The truth is that I {{2}} need it — not for my CV, but for my sanity.</p><p>{{3}} I missed most about my old life as a student was the feeling of wrestling with something difficult. At first I fell {{4}} the younger students, who seemed to absorb everything effortlessly. It was only {{5}} my tutor showed me how to plan an essay that things finally clicked.</p><p>These days, I’m used {{6}} getting up at six to study before work, and I’ve discovered that I am nowhere {{7}} as hopeless as I had feared. Next year I’m hoping to get {{8}} a master’s programme. My friends have stopped asking questions.</p>",
  items: [
    { t: "gap", acc: ["do"], why: "Negative statement (don’t) → positive tag: do you?" },
    { t: "gap", acc: ["did"], why: "Emphatic did contradicts the friends’ assumption: I DID need it." },
    { t: "gap", acc: ["what"], why: "What-cleft: What I missed most… was…" },
    { t: "gap", acc: ["behind"], why: "Fall behind = progress more slowly than others." },
    { t: "gap", acc: ["when", "after"], why: "It was only when/after… that… (cleft for emphasis)." },
    { t: "gap", acc: ["to"], why: "Be used TO + -ing (to is a preposition)." },
    { t: "gap", acc: ["near"], why: "Nowhere near as… as = much less… than." },
    { t: "gap", acc: ["into", "onto", "on"], why: "Get into = be accepted by a school or programme. (Get onto/on a programme is also used in British English.)" }
  ]
},

{
  id: "u-word-formation", area: "uoe", units: [1, 3, 4, 5], mode: "cloze",
  title: "Word Formation: A Ruin by the Estuary",
  kicker: "Word formation in a text · 8 gaps",
  intro: "Use the word in capitals to form a word that fits each gap.",
  passage: "<h4>A Ruin by the Estuary</h4><p>Few people would describe Marta as {{1}} (IMPULSE), yet buying a crumbling cottage overlooking the Odiel estuary was the most {{2}} (SPONTANEITY) decision she has ever made. “My friends thought I was being completely {{3}} (RESPONSIBLE),” she laughs.</p><p>Two years and an {{4}} (EXTEND) renovation later, the cottage is {{5}} (RECOGNISE). Her {{6}} (PERSIST) has clearly paid off: the old shed is now a studio, and the view from the terrace across the sand dunes is simply {{7}} (BREATH).</p><p>“The {{8}} (FINANCE) side was terrifying,” she admits. “But I’ve never regretted it for a second.”</p>",
  items: [
    { t: "gap", acc: ["impulsive"], why: "Impulse → impulsive (acting without thinking first)." },
    { t: "gap", acc: ["spontaneous"], why: "Spontaneity → spontaneous (adjective)." },
    { t: "gap", acc: ["irresponsible"], why: "Responsible → irresponsible. The context (her friends’ doubts) needs the negative." },
    { t: "gap", acc: ["extensive"], why: "Extend → extensive (large in amount or scale)." },
    { t: "gap", acc: ["unrecognisable", "unrecognizable"], why: "Recognise → unrecognisable: it has changed so much you can’t recognise it." },
    { t: "gap", acc: ["persistence"], why: "Persist → persistence (spelt -ence)." },
    { t: "gap", acc: ["breathtaking", "breath-taking"], why: "Breath → breathtaking (extremely impressive)." },
    { t: "gap", acc: ["financial"], why: "Finance → financial (adjective)." }
  ]
},

{
  id: "u-key-word", area: "uoe", units: [1, 2, 3, 5],
  title: "Key Word Transformations: Mixed Units",
  kicker: "Key word transformations · 9 items",
  intro: "Complete the second sentence so that it has a similar meaning to the first. Use the word given and between two and five words.",
  items: [
    { t: "transform", first: "It’s ages since I last spoke to my cousin.", key: "FOR", start: "I haven’t spoken", end: "ages.", acc: ["to my cousin for", "with my cousin for"], why: "It’s ages since I last… = I haven’t… for ages (present perfect, Unit 1)." },
    { t: "transform", first: "I found it hard to adjust to working nights.", key: "USED", start: "It took me a long time to", end: "nights.", acc: ["get used to working", "become used to working"], why: "Get used to + -ing = become accustomed (Unit 1). ✗ get used to work is a common error: TO is a preposition here." },
    { t: "transform", first: "I’m sorry, but I have to tell you that your application has been unsuccessful.", key: "REGRET", start: "I", end: "that your application has been unsuccessful.", acc: ["regret to tell you", "regret to inform you", "regret to say"], why: "Regret + to-infinitive = formally announcing bad news (Unit 3)." },
    { t: "transform", first: "My new flat is much smaller than my old one.", key: "NOWHERE", start: "My new flat is", end: "my old one.", acc: ["nowhere near as big as", "nowhere near as large as", "nowhere near as spacious as", "nowhere near so big as"], why: "Nowhere near as + adjective + as = much less (Unit 1)." },
    { t: "transform", first: "“I didn’t take the last mince pie,” said Tom.", key: "DENIED", start: "Tom", end: "last mince pie.", acc: ["denied taking the", "denied having taken the", "denied that he had taken the", "denied he had taken the"], why: "Deny + -ing / deny having + past participle (Unit 5)." },
    { t: "transform", first: "“Why don’t we take the coastal path?” said Hamida.", key: "SUGGESTED", start: "Hamida", end: "the coastal path.", acc: ["suggested taking", "suggested that we take", "suggested we take", "suggested that we should take", "suggested we should take", "suggested that they take", "suggested they take", "suggested that they should take", "suggested they should take"], why: "Suggest + -ing or suggest (that) + subject + (should) + bare infinitive. Never ✗ suggested us to take." },
    { t: "transform", first: "I really need a long holiday.", key: "WHAT", start: "", end: "a long holiday.", acc: ["what i really need is", "what i need is"], why: "What-cleft for emphasis (Unit 2)." },
    { t: "transform", first: "The new manager made us work overtime.", key: "MADE", start: "We", end: "work overtime by the new manager.", acc: ["were made to"], why: "Passive make takes TO: were made to work (Unit 3)." },
    { t: "transform", first: "She’s the most conscientious person I’ve ever worked with.", key: "MORE", start: "I’ve never worked with", end: "than her.", acc: ["anyone more conscientious", "anybody more conscientious", "a more conscientious person", "someone more conscientious", "a more conscientious colleague"], why: "Superlative ↔ never + comparative: I’ve never worked with anyone more conscientious than her (Units 1 & 3)." }
  ]
},

{
  id: "u-error-correction", area: "uoe", units: [1, 2, 3, 5],
  title: "Error Hunt: An Email to Lucía",
  kicker: "Lexical & grammatical error correction",
  intro: "Some lines of this informal email contain ONE error (grammar or vocabulary). Some are correct. If a line is correct, tick ‘This line is correct’. If not, type the corrected word or phrase.",
  items: [
    { t: "errline", text: "Hi Lucía! It’s been ages since we’ve last spoken, hasn’t it?", acc: ["we last spoke", "we last talked", "since we last spoke", "last spoke"], why: "It’s been ages since + past simple: since we last spoke." },
    { t: "errline", text: "I’m writing because I’ve been thinking about our Christmas plans.", ok: true, why: "Correct: present perfect continuous for an activity continuing up to now." },
    { t: "errline", text: "You know how my brother and I fight like cat and mouse…", acc: ["cat and dog", "like cat and dog"], why: "The idiom is fight like cat and dog (Unit 1)." },
    { t: "errline", text: "…well, this year we’ve decided to get on like a house in fire.", acc: ["on fire", "house on fire", "a house on fire"], why: "Get on like a house ON fire." },
    { t: "errline", text: "Mum suggested us to spend Christmas Eve at the cottage.", acc: ["suggested spending", "suggested that we spend", "suggested we spend", "suggested that we should spend", "suggested we should spend", "spending"], why: "Suggest never takes object + to-infinitive: suggested spending / suggested that we (should) spend." },
    { t: "errline", text: "She’s used to organise everything herself, but this year she’s exhausted.", acc: ["used to organising", "organising", "organizing", "used to organizing"], why: "Be used to + -ing: she’s used to organising." },
    { t: "errline", text: "So I promised helping with the cooking.", acc: ["promised to help", "to help"], why: "Promise + to-infinitive." },
    { t: "errline", text: "The cottage has a stunning view of the estuary from the top of the hill.", ok: true, why: "Correct: estuary (Unit 5) and the top of the hill (of with parts of things, Unit 4)." },
    { t: "errline", text: "By the way, do you remember to send me that recipe last year?", acc: ["remember sending", "sending", "do you remember sending"], why: "Remember + -ing = memory of a past action (last year)." },
    { t: "errline", text: "Write back soon and tell me your side of the history!", acc: ["story", "side of the story", "the story"], why: "The idiom is tell your side of the story (Unit 1)." },
    { t: "errline", text: "Lots of love, and don’t let me down this time, will you?", ok: true, why: "Correct: let someone down = disappoint; imperative + will you? is a natural tag." }
  ]
}
];
