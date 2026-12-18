/* Extra practice so that every unit is about 30 minutes of work.
   New activities are pushed into C1X.vocab; extra items are appended to existing activities. */
(function () {
  var C = window.C1X;
  function add(list, id, items) { list.filter(function (a) { return a.id === id; })[0].items.push.apply(list.filter(function (a) { return a.id === id; })[0].items, items); }

  /* ================= UNIT 1 ================= */
  C.pics[0].title = "Relationship idioms: photos and rewriting";
  C.pics[0].intro = "Questions 1–5: look at the photo from our slides and write the missing part of the idiom in the correct form. Questions 6–12: rewrite each sentence with the word given and the idiom it belongs to.";
  C.pics[0].items.push(
    { t: "transform", first: "My brothers argue all the time.", key: "DOG", start: "My brothers", end: ".", acc: ["fight like cat and dog", "argue like cat and dog", "fight like cats and dogs"], why: "Fight like cat and dog = argue constantly." },
    { t: "transform", first: "Within minutes of meeting, they had become great friends.", key: "FIRE", start: "Within minutes of meeting, they were", end: ".", acc: ["getting on like a house on fire", "getting along like a house on fire"], why: "Get on like a house on fire = become friends very quickly." },
    { t: "transform", first: "My nephew loves it when everyone is looking at him.", key: "CENTRE", start: "My nephew loves being", end: ".", acc: ["the centre of attention", "the center of attention"], why: "Be the centre of attention." },
    { t: "transform", first: "Let him explain his version of what happened.", key: "SIDE", start: "Let him", end: ".", acc: ["tell his side of the story", "give his side of the story", "explain his side of the story"], why: "Tell your side of the story." },
    { t: "transform", first: "My grandfather refuses to change any of his habits.", key: "WAYS", start: "My grandfather is very", end: ".", acc: ["set in his ways"], why: "Be set in your ways = resist change." },
    { t: "transform", first: "We agree about almost everything.", key: "EYE", start: "We", end: "about almost everything.", acc: ["see eye to eye"], why: "See eye to eye = agree." },
    { t: "transform", first: "She looks exactly like her grandmother.", key: "SPITTING", start: "She is", end: "her grandmother.", acc: ["the spitting image of"], why: "The spitting image of = identical in appearance to." }
  );
  C.vocab.push({
    id: "v-personality-write", area: "vocab", units: [1],
    title: "Personality: Write the Adjective",
    kicker: "Twelve character adjectives from Unit 1",
    intro: "Write the personality adjective that fits the behaviour described. The first letter is given. Spelling counts.",
    items: [
      { t: "gap", cue: "t…", q: "Don’t joke about his accent: he’s incredibly [[ ]] about it and takes offence immediately.", acc: ["touchy"], why: "Touchy = easily offended or upset." },
      { t: "gap", cue: "m…", q: "She never mentions her awards; she’s genuinely [[ ]] about everything she has achieved.", acc: ["modest"], why: "Modest = not talking proudly about your achievements." },
      { t: "gap", cue: "m…", q: "Our boss is so [[ ]]: one minute she’s laughing, the next she’s slamming doors.", acc: ["moody"], why: "Moody = changing mood suddenly and unpredictably." },
      { t: "gap", cue: "g…", q: "Lucía will happily talk to absolutely anyone at a party; she’s extremely [[ ]].", acc: ["gregarious"], why: "Gregarious = sociable, enjoying the company of others." },
      { t: "gap", cue: "e…", q: "Nothing ever seems to bother him; he’s remarkably [[ ]].", acc: ["easy-going", "easygoing", "easy going"], why: "Easy-going = relaxed, not easily worried or annoyed." },
      { t: "gap", cue: "i…", q: "At ninety, my grandmother is still fiercely [[ ]]: she refuses any help with the shopping.", acc: ["independent"], why: "Fiercely independent is a strong collocation." },
      { t: "gap", cue: "i…", q: "Never tell him a secret: he’s hopelessly [[ ]] and repeats everything.", acc: ["indiscreet"], why: "Indiscreet = careless about what you say, revealing secrets." },
      { t: "gap", cue: "t…", q: "She remembered my mother’s operation and sent flowers; she’s so [[ ]].", acc: ["thoughtful", "considerate"], why: "Thoughtful = showing care for other people’s feelings." },
      { t: "gap", cue: "p…", q: "He checks his girlfriend’s phone every evening. He’s far too [[ ]].", acc: ["possessive"], why: "Possessive = wanting someone’s attention and love only for yourself." },
      { t: "gap", cue: "d…", q: "The new manager is utterly [[ ]]: he insists on controlling every single decision.", acc: ["domineering"], why: "Domineering = trying to control other people." },
      { t: "gap", cue: "b…", q: "She’s [[ ]] to the point of rudeness: she’ll tell you exactly what she thinks of your haircut.", acc: ["blunt"], why: "Blunt = saying what you think without trying to be polite." },
      { t: "gap", cue: "o…", q: "Despite his three failed restaurants, Alberto remains incurably [[ ]] about his next one.", acc: ["optimistic"], why: "Incurably optimistic = always expecting things to go well." }
    ]
  });
  C.vocab.push({
    id: "v-relationships", area: "vocab", units: [1],
    title: "Relationships: Phrasal Verbs, Prepositions and Idioms",
    kicker: "Fourteen gaps, one word each",
    intro: "Write ONE word in each gap. Most gaps are the particle of a phrasal verb or a dependent preposition.",
    items: [
      { t: "gap", q: "My sister and I fell [[ ]] over our grandmother’s will and didn’t speak for a year.", acc: ["out"], why: "Fall out (with someone) = have an argument and stop being friends." },
      { t: "gap", q: "I’ve always looked up [[ ]] my aunt; she’s the bravest person I know.", acc: ["to"], why: "Look up to = admire and respect." },
      { t: "gap", q: "I honestly don’t know how you put up [[ ]] his snoring.", acc: ["with"], why: "Put up with = tolerate." },
      { t: "gap", q: "Everyone says I take [[ ]] my father: same nose, same terrible jokes.", acc: ["after"], why: "Take after = resemble an older relative." },
      { t: "gap", q: "We were inseparable at school, but we gradually drifted [[ ]] after university.", acc: ["apart"], why: "Drift apart = slowly become less close." },
      { t: "gap", q: "They had a huge row on Friday, but they made [[ ]] on Saturday.", acc: ["up"], why: "Make up = become friends again after an argument." },
      { t: "gap", q: "Ana and her mother-in-law don’t see eye to [[ ]] on anything.", acc: ["eye"], why: "See eye to eye = agree." },
      { t: "gap", q: "We’re always on the same [[ ]]: we even finish each other’s sentences.", acc: ["wavelength"], why: "Be on the same wavelength = think in the same way." },
      { t: "gap", q: "I’m a little suspicious [[ ]] people who are always smiling.", acc: ["of"], why: "Suspicious OF." },
      { t: "gap", q: "My brother and I don’t [[ ]] on very well; we’re just too different.", acc: ["get"], why: "Get on (well) with someone = have a good relationship." },
      { t: "gap", q: "She broke [[ ]] with her boyfriend by text message, which I think is cruel.", acc: ["up"], why: "Break up with someone = end a romantic relationship." },
      { t: "gap", q: "He let me [[ ]] again: he promised to come to my concert and never turned up.", acc: ["down"], why: "Let someone down = disappoint them." },
      { t: "gap", q: "I know I can count [[ ]] Pablo in a crisis.", acc: ["on"], why: "Count on someone = rely on them." },
      { t: "gap", q: "She’s the spitting [[ ]] of her mother at that age.", acc: ["image"], why: "The spitting image of = looks exactly like." }
    ]
  });
  add(C.grammar, "g-comparisons", [
    { t: "transform", first: "Rents in Huelva are rising faster and faster.", key: "MORE", start: "Rents in Huelva are rising", end: ".", acc: ["more and more quickly", "more and more rapidly", "more and more steeply"], why: "More and more + adverb = a continuing increase." },
    { t: "transform", first: "Your essay is slightly less detailed than hers.", key: "QUITE", start: "Your essay isn’t", end: "hers.", acc: ["quite as detailed as", "quite so detailed as"], why: "Not quite as… as = slightly less… than." },
    { t: "transform", first: "I’ve never met anyone as stubborn as my grandfather.", key: "MOST", start: "My grandfather is", end: "I’ve ever met.", acc: ["the most stubborn person", "the most stubborn man", "the most stubborn"], why: "Superlative + present perfect with ever." },
    { t: "transform", first: "The film was much less entertaining than the book.", key: "NOTHING", start: "The film was", end: "the book.", acc: ["nothing like as entertaining as", "nothing like so entertaining as"], why: "Nothing like as… as = far less… than." }
  ]);

  /* ================= UNIT 2 ================= */
  C.vocab.push({
    id: "v-education-vocab", area: "vocab", units: [2],
    title: "Education Vocabulary: Collocations",
    kicker: "Fourteen education words and collocations",
    intro: "Write ONE word in each gap. If a verb is needed, use the correct form.",
    items: [
      { t: "gap", q: "She failed Statistics, so she’ll have to [[ ]] the exam in September.", acc: ["resit", "retake", "re-sit", "re-take"], why: "Resit / retake an exam = take it again after failing." },
      { t: "gap", q: "Copying someone else’s work without acknowledging it is [[ ]], and it can get you expelled.", acc: ["plagiarism"], why: "Plagiarism = presenting someone else’s work as your own." },
      { t: "gap", q: "[[ ]] fees at some British universities now exceed £9,000 a year.", acc: ["tuition"], why: "Tuition fees = what you pay for teaching." },
      { t: "gap", q: "Before the real exam, we’ll do a [[ ]] exam in exactly the same conditions.", acc: ["mock"], why: "A mock exam = a practice exam." },
      { t: "gap", q: "He [[ ]] truant so often that the school called his parents.", acc: ["played"], why: "Play truant = stay away from school without permission." },
      { t: "gap", q: "I [[ ]] for my exams the night before and forgot everything a week later.", acc: ["crammed"], why: "Cram = study intensively just before an exam." },
      { t: "gap", q: "Could I possibly have an [[ ]] on the deadline? My laptop died.", acc: ["extension"], why: "An extension on a deadline = more time." },
      { t: "gap", q: "She won a [[ ]] to Cambridge, so she doesn’t pay any fees at all.", acc: ["scholarship"], why: "A scholarship pays for someone’s studies." },
      { t: "gap", q: "He [[ ]] his driving test four times before he finally passed.", acc: ["took", "sat", "failed"], why: "Take / sit a test or exam. (Failed also fits the meaning.)" },
      { t: "gap", q: "Many working adults now study through [[ ]] learning, with online classes in the evening.", acc: ["distance", "online"], why: "Distance learning = studying from home, often online." },
      { t: "gap", q: "A [[ ]] course trains you for a specific job, such as plumbing or nursing.", acc: ["vocational"], why: "Vocational = related to the skills needed for a particular job." },
      { t: "gap", q: "Teachers complain that the national [[ ]] leaves no time for creativity.", acc: ["curriculum", "syllabus"], why: "Curriculum = all the subjects and content taught in a school system." },
      { t: "gap", q: "He took a [[ ]] year to travel round South America before starting university.", acc: ["gap"], why: "A gap year = a year off between school and university." },
      { t: "gap", q: "She’s [[ ]] to get a first-class degree: her marks have been outstanding all year.", acc: ["bound", "likely", "certain", "sure", "expected", "set"], why: "Be bound / likely / set to = almost certainly will." }
    ]
  });
  add(C.vocab, "v-education-idioms", [
    { t: "transform", first: "She’s been working from dawn until midnight to finish her thesis.", key: "CANDLE", start: "She’s been", end: "to finish her thesis.", acc: ["burning the candle at both ends"], why: "Burn the candle at both ends = exhaust yourself by working too much." },
    { t: "transform", first: "It took me a while to learn how to use the new software.", key: "HANG", start: "It took me a while to", end: "the new software.", acc: ["get the hang of"], why: "Get the hang of something = learn how to do it." },
    { t: "transform", first: "My first boss taught me how everything in the company worked.", key: "ROPES", start: "My first boss", end: ".", acc: ["showed me the ropes", "taught me the ropes"], why: "Show someone the ropes = teach a newcomer how things work." }
  ]);
  add(C.grammar, "g-emphasis", [
    { t: "transform", first: "I only understood the problem when I saw the figures.", key: "UNTIL", start: "It", end: "I saw the figures that I understood the problem.", acc: ["wasn't until", "was not until"], why: "It wasn’t until… that… emphasises the moment something happened." },
    { t: "transform", first: "I can’t stand his arrogance.", key: "THING", start: "The", end: "his arrogance.", acc: ["thing i can't stand is", "thing i cannot stand is", "thing that i can't stand is", "thing that i cannot stand is"], why: "The thing (that)… is… works like a what-cleft." },
    { t: "transform", first: "We need more time, not more money.", key: "WHAT", start: "", end: "more time, not more money.", acc: ["what we need is"], why: "What-cleft: What we need is…" },
    { t: "transform", first: "I’m sure you think I didn’t read it, but I read the whole book!", key: "DID", start: "I’m sure you think I didn’t read it, but I", end: "the whole book!", acc: ["did read"], why: "Emphatic did contradicts what someone believes." },
    { t: "transform", first: "Lola noticed the hidden folder, not Íñigo.", key: "WHO", start: "It was", end: "the hidden folder, not Íñigo.", acc: ["lola who noticed"], why: "It-cleft: It was + focus + who/that…" }
  ]);

  /* ================= UNIT 4 ================= */
  C.vocab.push({
    id: "v-home-adjectives", area: "vocab", units: [4],
    title: "Describing Homes",
    kicker: "Fourteen words estate agents and tenants use",
    intro: "Write the word that fits. The first letter is given; compound adjectives need a hyphen.",
    items: [
      { t: "gap", cue: "p…", q: "The flat is tiny, dark and depressing: a real [[ ]] little place.", acc: ["poky", "pokey"], why: "Poky = uncomfortably small." },
      { t: "gap", cue: "c…", q: "With five of us sharing one bedroom, it was incredibly [[ ]].", acc: ["cramped"], why: "Cramped = not enough space for the people in it." },
      { t: "gap", cue: "o…", q: "The kitchen and the living room are one big [[ ]] space.", acc: ["open-plan", "open plan"], why: "Open-plan = without walls between areas." },
      { t: "gap", cue: "d…", q: "The windows don’t close properly, so the house is terribly [[ ]] in winter.", acc: ["draughty", "drafty"], why: "Draughty = cold air comes in." },
      { t: "gap", cue: "d…", q: "There’s black mould on the bathroom ceiling; the whole place is [[ ]].", acc: ["damp"], why: "Damp = slightly wet, often causing mould." },
      { t: "gap", cue: "r…", q: "The building was completely [[ ]] when we bought it: broken windows, no heating.", acc: ["run-down", "run down", "rundown"], why: "Run-down = in bad condition because nobody has looked after it." },
      { t: "gap", cue: "e…", q: "The main bedroom has its own [[ ]] bathroom.", acc: ["en-suite", "en suite", "ensuite"], why: "En-suite = a bathroom attached to a bedroom." },
      { t: "gap", cue: "s…", q: "The terrace is [[ ]], so it gets the sun all day long.", acc: ["south-facing", "south facing"], why: "South-facing (in the northern hemisphere) = sunny all day." },
      { t: "gap", cue: "a…", q: "With its high ceilings and enormous windows, the flat feels light and [[ ]].", acc: ["airy"], why: "Light and airy is a fixed pair." },
      { t: "gap", cue: "s…", q: "We live in a [[ ]] house: we share one wall with the neighbours.", acc: ["semi-detached", "semi detached", "semi"], why: "Semi-detached = joined to one other house." },
      { t: "gap", cue: "s…", q: "Flats in the old town are very [[ ]]: they sell within days.", acc: ["sought-after", "sought after"], why: "Sought-after = wanted by many people." },
      { t: "gap", cue: "i…", q: "The cottage is in the middle of nowhere: lovely, but rather [[ ]] in winter.", acc: ["isolated"], why: "Isolated = far from other places and people." },
      { t: "gap", cue: "r…", q: "They’ve completely [[ ]] the kitchen: new units, new floor, new everything.", acc: ["renovated", "refurbished", "redone", "remodelled", "remodeled"], why: "Renovate / refurbish = repair and improve." },
      { t: "gap", cue: "l…", q: "Our [[ ]] has put the rent up again, by fifteen per cent this time.", acc: ["landlord", "landlady"], why: "The landlord / landlady owns the property you rent." }
    ]
  });
  add(C.vocab, "v-house-idioms", [
    { t: "transform", first: "Please relax and behave as if this were your own house.", key: "HOME", start: "Please", end: ".", acc: ["make yourself at home"], why: "Make yourself at home = relax as if in your own house." },
    { t: "transform", first: "The politician is hiding an embarrassing secret from his past.", key: "SKELETON", start: "The politician has", end: ".", acc: ["a skeleton in the cupboard", "a skeleton in his cupboard", "a skeleton in the closet", "a skeleton in his closet"], why: "A skeleton in the cupboard = a shameful secret." },
    { t: "transform", first: "With a huge lead and one lap to go, the driver was certain to win.", key: "DRY", start: "With a huge lead and one lap to go, the driver was", end: ".", acc: ["home and dry"], why: "Home and dry = sure to succeed." },
    { t: "transform", first: "Our guests ate all the food in the house in two days.", key: "HOUSE", start: "Our guests", end: "in two days.", acc: ["ate us out of house and home", "ate me out of house and home"], why: "Eat someone out of house and home." }
  ]);
  add(C.grammar, "g-noun-phrases", [
    { t: "transform", first: "It takes ten minutes to walk from the flat to the beach.", start: "The beach is a", end: "walk from the flat.", acc: ["ten-minute", "ten minute", "10-minute"], why: "Measurement adjective: singular and hyphenated (a ten-minute walk)." },
    { t: "transform", first: "The decision that the government took surprised everyone.", start: "", end: "surprised everyone.", acc: ["the government's decision"], why: "An organisation made up of people → ’s." },
    { t: "transform", first: "Could you buy a bottle that is full of milk on your way home?", start: "Could you buy", end: "on your way home?", acc: ["a bottle of milk"], why: "Container with contents → of." }
  ]);

  /* ================= UNIT 5 ================= */
  C.vocab.push({
    id: "v-landscape-adjectives", area: "vocab", units: [5],
    title: "Describing Landscapes",
    kicker: "Twelve precise adjectives",
    intro: "Write the adjective that fits. The first letter is given.",
    items: [
      { t: "gap", cue: "s…", q: "The path ran along the edge of a [[ ]] cliff: a vertical drop of two hundred metres.", acc: ["sheer"], why: "Sheer = extremely steep, almost vertical." },
      { t: "gap", cue: "r…", q: "The coastline is wild and [[ ]], with rocky inlets and hardly any roads.", acc: ["rugged"], why: "Rugged = rough, rocky and uneven." },
      { t: "gap", cue: "l…", q: "After the spring rains, the valley was [[ ]] and green.", acc: ["lush"], why: "Lush = with a lot of healthy plants." },
      { t: "gap", cue: "b…", q: "Nothing grows on that [[ ]] plateau; it’s just rock and dust.", acc: ["barren"], why: "Barren = unable to produce plants." },
      { t: "gap", cue: "c…", q: "The water was so [[ ]] that we could see fish five metres below us.", acc: ["crystal-clear", "crystal clear", "clear"], why: "Crystal-clear = completely transparent." },
      { t: "gap", cue: "p…", q: "The snow was light and [[ ]], perfect for skiing.", acc: ["powdery"], why: "Powdery = soft and fine like powder." },
      { t: "gap", cue: "j…", q: "Wear gloves: the rocks near the summit are [[ ]] and razor-sharp.", acc: ["jagged"], why: "Jagged = with rough, sharp points." },
      { t: "gap", cue: "r…", q: "We camped in a [[ ]] valley, three days’ walk from the nearest road.", acc: ["remote"], why: "Remote = far from places where people live." },
      { t: "gap", cue: "s…", q: "After the storm, the path down the ridge was muddy and treacherously [[ ]].", acc: ["slippery"], why: "Treacherously slippery is a strong collocation." },
      { t: "gap", cue: "b…", q: "From the ridge we had a [[ ]] view of the whole estuary.", acc: ["breathtaking", "breath-taking"], why: "Breathtaking = extremely beautiful." },
      { t: "gap", cue: "s…", q: "The mountain hut is perched at the top of a very [[ ]] slope.", acc: ["steep"], why: "Steep = rising sharply." },
      { t: "gap", cue: "c…", q: "The volcanic sand was black and [[ ]], like sandpaper under our feet.", acc: ["coarse"], why: "Coarse = rough, with large grains (opposite of fine)." }
    ]
  });
  C.vocab.push({
    id: "v-movement-verbs", area: "vocab", units: [5],
    title: "Movement and Sound Verbs in Nature",
    kicker: "Twelve vivid verbs from the Back to Nature lesson",
    intro: "Write the verb in the correct form. The first letter is given.",
    items: [
      { t: "gap", cue: "s…", q: "The last part of the climb was so steep that we had to [[ ]] up on our hands and knees.", acc: ["scramble", "scrabble"], why: "Scramble = climb quickly and awkwardly using your hands." },
      { t: "gap", cue: "w…", q: "The river was shallow, so we [[ ]] across with our boots in our hands.", acc: ["waded"], why: "Wade = walk through water." },
      { t: "gap", cue: "s…", q: "He [[ ]] on the icy step and broke his wrist.", acc: ["slipped"], why: "Slip = lose your footing on a smooth surface." },
      { t: "gap", cue: "s…", q: "The car [[ ]] across the frozen road and ended up in a ditch.", acc: ["skidded", "slid", "spun"], why: "Skid / slide = move without control on a slippery surface." },
      { t: "gap", cue: "s…", q: "Exhausted, she [[ ]] the last few metres to the hut, barely able to stand.", acc: ["staggered", "stumbled"], why: "Stagger = walk unsteadily." },
      { t: "gap", cue: "d…", q: "With the engine dead, the boat [[ ]] slowly towards the rocks.", acc: ["drifted"], why: "Drift = be carried by water or air." },
      { t: "gap", cue: "s…", q: "An eagle [[ ]] high above the ridge without moving its wings.", acc: ["soared"], why: "Soar = fly high in the air." },
      { t: "gap", cue: "p…", q: "Overnight the temperature [[ ]] to minus fifteen.", acc: ["plunged", "plummeted"], why: "Plunge / plummet = fall suddenly and a lot." },
      { t: "gap", cue: "p…", q: "Huge waves [[ ]] against the jetty all night.", acc: ["pounded"], why: "Pound = hit repeatedly with force." },
      { t: "gap", cue: "h…", q: "The wind [[ ]] around the tent like a wild animal.", acc: ["howled"], why: "Howl = make a long, loud crying sound." },
      { t: "gap", cue: "c…", q: "The children [[ ]] over the rocks to get a better look at the seals.", acc: ["clambered", "climbed"], why: "Clamber = climb with difficulty, using hands and feet." },
      { t: "gap", cue: "l…", q: "Rain [[ ]] the windows of the mountain hut all night.", acc: ["lashed"], why: "Lash = hit with great force (rain, wind, waves)." }
    ]
  });
  add(C.grammar, "g-reported-speech", [
    { t: "transform", first: "The guide: “You’d better leave before dark.”", start: "The guide said (that) we", end: "before dark.", optThat: true, acc: ["had better leave", "'d better leave"], why: "Had better doesn’t change in reported speech." },
    { t: "transform", first: "Lucía: “Where’s the nearest village?”", start: "Lucía asked where", end: ".", acc: ["the nearest village was", "the nearest village is"], why: "Reported question: statement word order (subject before verb), no question mark." },
    { t: "transform", first: "The ranger: “You might see wolves here tonight.”", start: "The ranger told us (that) we", end: "there that night.", optThat: true, acc: ["might see wolves", "could see wolves"], why: "Might doesn’t change; here → there; tonight → that night." }
  ]);
})();
