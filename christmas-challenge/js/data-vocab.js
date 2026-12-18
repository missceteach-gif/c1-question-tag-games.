/* THE GREAT C1 CHRISTMAS CHALLENGE — Vocabulary Lab
   Item conventions: in "mcq" items the correct option is ALWAYS o[0];
   the page shuffles options for display. "no" gives the reason each
   distractor fails (aligned with o). "gap" items use [[ ]] for the gap. */
window.C1X = window.C1X || {};
C1X.vocab = [

/* ---------- V2 COLLOCATION DETECTIVE ---------- */
{
  id: "v-collocation-detective", area: "vocab", units: [1, 3],
  title: "Collocation Detective",
  kicker: "Job collocations and dependent prepositions",
  intro: "Questions 1–5: choose the only natural collocation; all four options are real ‘job’ and ‘work’ compounds. Questions 6–10: write the dependent preposition. Spanish speakers often get these wrong.",
  items: [
    { t: "mcq", q: "Nothing in my [[ ]] says I have to water the CEO’s plants.",
      o: ["job description", "job title", "job vacancy", "job prospects"],
      why: "Your job description lists the duties of your post.",
      no: [null, "A job title is just the name of the post (e.g. ‘Head of Sales’); it lists no duties.", "A vacancy is a post nobody holds yet.", "Prospects are your chances of future success or promotion."] },
    { t: "mcq", q: "With unemployment at a ten-year low, the [[ ]] has rarely been so competitive — for employers.",
      o: ["job market", "job prospects", "workplace", "workload"],
      why: "The job market is the overall supply of jobs and workers in an economy.",
      no: [null, "Job prospects belong to an individual (‘his job prospects are excellent’).", "A workplace is the physical place where you work.", "Workload is the amount of work you personally have."] },
    { t: "mcq", q: "Since Marta took over two colleagues’ accounts, her [[ ]] has doubled.",
      o: ["workload", "work station", "workforce", "job title"],
      why: "Workload = the amount of work a person has to do.",
      no: [null, "A work station is the desk/computer area where you work.", "The workforce is all the people who work for a company, not one person’s tasks.", "Her job title has not changed — only the amount of work."] },
    { t: "mcq", q: "The pay is mediocre, but the [[ ]] is enormous: I genuinely love what I do.",
      o: ["job satisfaction", "job security", "job market", "job prospects"],
      why: "Job satisfaction = the pleasure and fulfilment you get from your work.",
      no: [null, "Job security means not being at risk of losing your job — not the same as loving it.", "The job market is not personal.", "Prospects are about the future, not how you feel now."] },
    { t: "mcq", q: "Union members stood on the [[ ]] outside the factory gates from 6 a.m.",
      o: ["picket line", "front line", "production line", "bottom line"],
      why: "During a strike, workers stand on the picket line to protest and discourage others from entering.",
      no: [null, "The front line is where fighting happens in a war.", "A production line is where products are assembled — the strikers have left it.", "The bottom line is the final profit figure, or the essential point."] },
    { t: "gap", q: "She is highly critical [[ ]] colleagues who never take a holiday.", acc: ["of"],
      why: "Critical OF someone/something. ‘Critical with’ is a calque of Spanish ‘crítica con’." },
    { t: "gap", q: "You have to be genuinely committed [[ ]] a friendship to keep it alive across three continents.", acc: ["to"],
      why: "Committed TO. ‘Comprometido con’ tempts Spanish speakers into ‘committed with’." },
    { t: "gap", q: "Honestly, I have the utmost confidence [[ ]] my team.", acc: ["in"],
      why: "Confidence IN someone/something. ‘Confidence on’ is a typical learner error." },
    { t: "gap", q: "When I mess up, my sister is the only person I can confide [[ ]].", acc: ["in"],
      why: "Confide IN someone. You confide something TO someone only when you mention what: ‘She confided her fears to me.’" },
    { t: "gap", q: "Lola had always been suspicious [[ ]] the ‘exciting new chapter’ in Bernal’s speeches.", acc: ["of"],
      why: "Suspicious OF. Unit 1 prepositions: suspicious of, critical of, the spitting image of." }
  ]
},

/* ---------- V3 PERSONALITY NUANCE ---------- */
{
  id: "v-personality-nuance", area: "vocab", units: [1],
  title: "Choose the Best Expression: Personalities",
  kicker: "Precise personality adjectives",
  intro: "All four adjectives describe personality. Only one fits the exact behaviour described.",
  items: [
    { t: "mcq", q: "Even when the fire alarm went off mid-presentation, Pilar remained completely [[ ]], calmly guiding everyone outside.",
      o: ["unflappable", "complacent", "self-effacing", "headstrong"],
      why: "Unflappable = calm even under pressure.",
      no: [null, "Complacent people are too satisfied to notice problems — not ideal during a fire.", "Self-effacing means modest; it says nothing about staying calm.", "Headstrong people act despite advice; it does not describe calm."] },
    { t: "mcq", q: "He’s so [[ ]] that he believed the email saying he had inherited a castle in Scotland.",
      o: ["gullible", "perceptive", "wary", "obstinate"],
      why: "Gullible = too willing to believe things.",
      no: [null, "A perceptive person would spot the scam immediately.", "Wary people are cautious and distrustful — the opposite.", "Obstinate means unwilling to change your mind; it doesn’t explain believing a scam."] },
    { t: "mcq", q: "My grandfather is utterly [[ ]]: once he has decided the radio stays on, no argument will change his mind.",
      o: ["obstinate", "level-headed", "impulsive", "gregarious"],
      why: "Obstinate = very unwilling to change your opinion.",
      no: [null, "Level-headed people are calm and sensible, open to reason.", "Impulsive people act without thinking first; the issue here is refusing to change.", "Gregarious means very sociable."] },
    { t: "mcq", q: "Despite winning the award, she was characteristically [[ ]], insisting the credit belonged to her team.",
      o: ["self-effacing", "smug", "pretentious", "outspoken"],
      why: "Self-effacing = modest, avoiding drawing attention to yourself.",
      no: [null, "Smug people are annoyingly pleased with themselves.", "Pretentious people try to seem more important or sophisticated than they are.", "Outspoken means direct about opinions — not the same as modest."] },
    { t: "mcq", q: "After three wins in a row, the team became [[ ]], stopped training properly — and lost 5–0.",
      o: ["complacent", "conscientious", "tenacious", "perceptive"],
      why: "Complacent = too satisfied with yourself to notice or prevent problems.",
      no: [null, "Conscientious people work carefully and responsibly — they would keep training.", "Tenacious means determined and unwilling to give up.", "Perceptive people notice things quickly; they would sense the danger."] },
    { t: "mcq", q: "My editor is astonishingly [[ ]]: she spots a misplaced comma in a 300-page manuscript.",
      o: ["meticulous", "absent-minded", "impulsive", "down-to-earth"],
      why: "Meticulous = extremely careful about detail.",
      no: [null, "Absent-minded people forget things — they would miss the comma.", "Impulsive people act without thinking.", "Down-to-earth means practical and unpretentious, not detail-focused."] },
    { t: "mcq", q: "Toddlers are adorable — until they turn [[ ]] because you cut their toast into squares instead of triangles.",
      o: ["petulant", "cantankerous", "forthright", "smug"],
      why: "Petulant = childishly annoyed when you don’t get your way.",
      no: [null, "Cantankerous describes someone habitually bad-tempered and argumentative, typically an older adult.", "Forthright means direct and honest — not sulky.", "Smug means self-satisfied."] },
    { t: "mcq", q: "Despite being a celebrity chef, Ramón is refreshingly [[ ]]: he still eats at the tiny bar he went to as a student.",
      o: ["down-to-earth", "pretentious", "gregarious", "wary"],
      why: "Down-to-earth = practical, realistic and unpretentious.",
      no: [null, "Pretentious is the opposite of what the example shows.", "Gregarious (sociable) does not explain his loyalty to a simple bar.", "Wary means cautious, distrustful."] }
  ]
},

/* ---------- V4 EDUCATION PHRASAL VERBS ---------- */
{
  id: "v-education-phrasals", area: "vocab", units: [2],
  title: "Vocabulary in Action: Back to the Books",
  kicker: "Phrasal verbs in conversation",
  intro: "Two friends talk about going back to study. Write ONE word in each gap — the verb part of the phrasal verb, in the correct form. Word bank: brush · catch · catch · drop · fall · get · pore · put · sail · scrape",
  items: [
    { t: "gap", q: "LAURA: I missed three weeks of my course with flu, and now I’ve completely [[ ]] behind.", acc: ["fallen"], why: "Fall behind (in) = not progress as fast as others. Present perfect needs the past participle: fallen." },
    { t: "gap", q: "DAVID: Don’t panic. You’ll [[ ]] up in no time.", acc: ["catch"], why: "Catch up (with) = reach the same level as others." },
    { t: "gap", q: "LAURA: Easy for you to say — you’ve [[ ]] through every exam you’ve ever taken.", acc: ["sailed"], why: "Sail through = succeed very easily." },
    { t: "gap", q: "DAVID: Not true! I barely [[ ]] through Statistics last year.", acc: ["scraped"], why: "Scrape through = succeed, but only just. ‘Barely’ is the clue." },
    { t: "gap", q: "LAURA: I spent the whole weekend [[ ]] over my notes and I still don’t understand them.", acc: ["poring"], why: "Pore over = study something carefully for a long time. Note the spelling: poring (not ‘pouring’, which is for liquids!)." },
    { t: "gap", q: "DAVID: Maybe you should [[ ]] up on the basics before you tackle the new units.", acc: ["brush"], why: "Brush up (on) = quickly improve knowledge you have partly forgotten." },
    { t: "gap", q: "LAURA: My tutor says I don’t [[ ]] my ideas across clearly in essays.", acc: ["put"], why: "Put (something) across = communicate an idea clearly." },
    { t: "gap", q: "DAVID: At least you haven’t [[ ]] out like my cousin, who left after a month.", acc: ["dropped"], why: "Drop out (of) = leave a course before finishing it." },
    { t: "gap", q: "LAURA: True. And the new referencing system confused everyone at first, but I’m slowly [[ ]] on.", acc: ["catching"], why: "Catch on = understand something new (also: become popular)." },
    { t: "gap", q: "DAVID: By the way, how did your nephew manage to [[ ]] into Oxford?", acc: ["get"], why: "Get into = be accepted by a school or university." }
  ]
},

/* ---------- V5 HOUSE FEATURES ---------- */
{
  id: "v-house-features", area: "vocab", units: [4],
  title: "Vocabulary in Action: The House Viewing",
  kicker: "House features & everyday objects",
  intro: "An estate agent is showing a couple around a house. Complete each sentence with ONE word or compound.",
  items: [
    { t: "gap", q: "The washing machine and tumble-dryer are in the [[ ]] room, just off the kitchen.", acc: ["utility"], why: "A utility room is usually just for the washing machine, freezer, etc." },
    { t: "gap", q: "We keep the Christmas decorations up in the [[ ]]; it’s only used for storage.", acc: ["loft", "attic"], why: "Loft = roof space used only for storage. ‘Attic’ is also accepted, although an attic is often a room that can be lived in." },
    { t: "gap", q: "There are no windows down there, so strictly speaking it’s a [[ ]], not a basement.", acc: ["cellar"], why: "A cellar is below ground with no windows, for storage; a basement has windows and can be lived or worked in." },
    { t: "gap", q: "Please put a [[ ]] under your glass — that coffee table is an antique.", acc: ["coaster"], why: "A coaster protects a surface from drinks. A table-mat goes under plates." },
    { t: "gap", q: "The light switch is on the [[ ]], right at the top of the stairs.", acc: ["landing"], why: "The landing is the flat area at the top of a staircase." },
    { t: "gap", q: "Leave your muddy boots in the [[ ]] before you open the front door.", acc: ["porch"], why: "A porch is a covered area before an entrance door." },
    { t: "gap", q: "All the tins and jars go in the walk-in [[ ]] next to the kitchen.", acc: ["pantry", "larder"], why: "Pantry or larder = a large food cupboard, usually big enough to walk into." },
    { t: "gap", q: "After her knee operation, Gran moved to a [[ ]] so she wouldn’t have to deal with stairs.", acc: ["bungalow"], why: "A bungalow is a house with only one storey." },
    { t: "gap", q: "Could you grab some [[ ]] at the shop? The kitchen bin is overflowing.", acc: ["bin-liners", "bin liners", "binliners", "bin bags", "bin-bags"], why: "Bin-liners (also bin bags) are the plastic bags you put inside a bin." },
    { t: "gap", q: "We couldn’t afford a detached house, so we bought a [[ ]] one in the middle of a row of identical homes.", acc: ["terraced"], why: "A terraced house is joined to several others to form a row." }
  ]
},

/* ---------- V6 SPOT THE INTRUDER ---------- */
{
  id: "v-spot-intruder", area: "vocab", units: [1, 2, 3, 4, 5],
  title: "Spot the Intruder",
  kicker: "Collocation and pattern traps from all units",
  intro: "Three options share a pattern or a meaning; one does not. Every option is a real word or expression from our units, so you need to know exactly how each one behaves.",
  items: [
    { t: "mcq", q: "Which adverb does NOT collocate with disappointed?", o: ["gravely", "bitterly", "deeply", "sorely"],
      why: "Gravely collocates with ill, concerned, injured — not disappointed.", no: [null, "Bitterly disappointed is a strong collocation.", "Deeply disappointed is very common.", "Sorely disappointed is formal but natural."] },
    { t: "mcq", q: "Which verb is NOT followed by -ing?", o: ["refuse", "deny", "admit", "suggest"],
      why: "Refuse + to-infinitive: ‘He refused to cross the river.’", no: [null, "Deny + -ing: denied eating.", "Admit + -ing: admitted breaking.", "Suggest + -ing: suggested taking."] },
    { t: "mcq", q: "Which verb CANNOT be followed by object + to-infinitive?", o: ["suggest", "urge", "remind", "warn"],
      why: "‘Suggested us to take’ is a classic error. Suggest + -ing or suggest that…", no: [null, "Urged us to check.", "Reminded him to pack.", "Warned us not to swim."] },
    { t: "mcq", q: "Which one does NOT take the preposition IN?", o: ["be committed ___", "confide ___", "have confidence ___", "be interested ___"],
      why: "Committed TO.", no: [null, "Confide in someone.", "Confidence in someone.", "Interested in something."] },
    { t: "mcq", q: "Which adjective is NOT a criticism?", o: ["self-effacing", "complacent", "petulant", "smug"],
      why: "Self-effacing = modest, not wanting attention. It is usually a compliment.", no: [null, "Complacent = too satisfied to make an effort.", "Petulant = childishly bad-tempered.", "Smug = irritatingly pleased with yourself."] },
    { t: "mcq", q: "Which idiom does NOT describe making a big effort?", o: ["be home and dry", "go the extra mile", "pull out all the stops", "leave no stone unturned"],
      why: "Home and dry = the effort is over and success is certain.", no: [null, "More effort than expected.", "Every possible effort.", "Searching in every possible way."] },
    { t: "mcq", q: "Which phrasal verb does NOT describe getting through a course or exam?", o: ["fall behind", "sail through", "scrape through", "get through"],
      why: "Fall behind = fail to keep up. You haven’t got through anything yet.", no: [null, "Pass easily.", "Pass, but only just.", "Pass / complete."] },
    { t: "mcq", q: "Which verb does NOT describe heavy rain?", o: ["drift", "pound", "lash", "pour"],
      why: "Drift = move slowly, carried by water or air.", no: [null, "Rain pounded on the tent.", "Rain lashed the windows.", "It poured all night."] },
    { t: "mcq", q: "Which is a NATURAL feature rather than a man-made one?", o: ["ridge", "dam", "jetty", "reservoir"],
      why: "A ridge is a narrow crest of a mountain.", no: [null, "A dam is built to hold back water.", "A jetty is built for boats.", "A reservoir is an artificial lake, usually behind a dam."] },
    { t: "mcq", q: "Which word does NOT combine with ‘job’ to make a common compound?", o: ["workload", "satisfaction", "security", "vacancy"],
      why: "We say ‘workload’, never ‘job workload’.", no: [null, "Job satisfaction.", "Job security.", "Job vacancy."] }
  ]
},

/* ---------- V7 WORD FORMATION ---------- */
{
  id: "v-word-formation", area: "vocab", units: [1, 2, 3, 5],
  title: "Word Formation Workshop",
  kicker: "Prefixes, suffixes and double changes",
  intro: "Use the word in capitals to form a word that fits the gap. Most answers need TWO changes (a prefix and a suffix, or a suffix and a change of word class). Spelling counts.",
  items: [
    { t: "gap", root: "CONSCIENCE", q: "Her [[ ]] is legendary: in twelve years she has never missed a deadline.", acc: ["conscientiousness"], why: "Conscience → conscientious (adj.) → conscientiousness (noun)." },
    { t: "gap", root: "PERCEIVE", q: "The change in his tone was almost [[ ]], but Inés noticed it immediately.", acc: ["imperceptible"], why: "Perceive → perceptible → imperceptible: so small it can hardly be noticed." },
    { t: "gap", root: "RESOURCE", q: "His [[ ]] during the power cut saved the dinner party: candles, a camping stove and a guitar.", acc: ["resourcefulness"], why: "Resource → resourceful → resourcefulness." },
    { t: "gap", root: "COMPEL", q: "In her talk she made a [[ ]] case for vocational training: nobody in the room disagreed.", acc: ["compelling"], why: "Compelling = convincing. Compulsory (obligatory) and compulsive (uncontrollable) don’t fit." },
    { t: "gap", root: "QUALIFY", q: "Despite being officially [[ ]], he turned out to be the best teacher the school had ever had.", acc: ["unqualified"], why: "Despite → a contrast: un- + qualified." },
    { t: "gap", root: "SECURE", q: "Short-term contracts leave young workers with a constant sense of [[ ]].", acc: ["insecurity"], why: "Secure → security → insecurity." },
    { t: "gap", root: "COMMIT", q: "When I asked whether he’d stay, his answer was frustratingly [[ ]].", acc: ["noncommittal", "non-committal"], why: "Noncommittal = not expressing a clear opinion or decision." },
    { t: "gap", root: "SPONTANEOUS", q: "What I love about her is her [[ ]]: she once booked a flight to Rome during lunch.", acc: ["spontaneity"], why: "Spontaneous → spontaneity (note the change of stress and spelling)." },
    { t: "gap", root: "ACKNOWLEDGE", q: "Her contribution to the project went completely [[ ]]: the director thanked everyone except her.", acc: ["unacknowledged"], why: "Un- + acknowledge + -d: nobody recognised it." },
    { t: "gap", root: "ASTONISH", q: "The view from the ridge was [[ ]] beautiful.", acc: ["astonishingly"], why: "An adverb is needed before an adjective: astonishingly beautiful." },
    { t: "gap", root: "REDUNDANT", q: "The merger led to more than two hundred [[ ]].", acc: ["redundancies"], why: "‘More than two hundred’ needs a plural noun: redundancy → redundancies." },
    { t: "gap", root: "HOSTILE", q: "There was open [[ ]] between Sales and Accounts after the bonus scandal.", acc: ["hostility"], why: "Hostile → hostility." }
  ]
},

/* ---------- V8 WORK IDIOMS ---------- */
{
  id: "v-work-idioms", area: "vocab", units: [3],
  title: "Work Idioms: Key Word Transformations",
  kicker: "Rewrite with the idiom",
  intro: "Complete the second sentence so that it means the same as the first. Use the word given, which you must not change, and include the idiom it belongs to.",
  items: [
    { t: "transform", first: "The shop has been losing money every month since the new shopping centre opened.", key: "RED", start: "The shop has", end: "since the new shopping centre opened.", acc: ["been in the red"], why: "Be in the red = lose money / be in debt." },
    { t: "transform", first: "Before pitching to the investors, Inés made sure everything was perfectly organised.", key: "DUCKS", start: "Before pitching to the investors, Inés made sure she", end: ".", acc: ["had her ducks in a row", "had all her ducks in a row", "got her ducks in a row", "had got her ducks in a row"], why: "Have (all) your ducks in a row = have everything prepared." },
    { t: "transform", first: "To summarise briefly, the proposal is cheaper, faster and greener.", key: "NUTSHELL", start: "", end: ", the proposal is cheaper, faster and greener.", acc: ["in a nutshell", "to put it in a nutshell"], why: "In a nutshell = in a few words." },
    { t: "transform", first: "I have so much marking that I can’t come to the party.", key: "EYEBALLS", start: "I’m", end: "in marking, so I can’t come to the party.", acc: ["up to my eyeballs"], why: "Be up to your eyeballs (in something) = be extremely busy." },
    { t: "transform", first: "We’ve made our offer; now it’s your turn to decide.", key: "COURT", start: "We’ve made our offer; the", end: "now.", acc: ["ball is in your court", "ball's in your court"], why: "The ball is in your court = it’s your turn to act." },
    { t: "transform", first: "Nerea made every possible effort to make the launch a success.", key: "STOPS", start: "Nerea", end: "to make the launch a success.", acc: ["pulled out all the stops"], why: "Pull out all the stops = make every possible effort." },
    { t: "transform", first: "Asier searched absolutely everywhere for the missing keys.", key: "STONE", start: "Asier", end: "in his search for the missing keys.", acc: ["left no stone unturned"], why: "Leave no stone unturned = try every possible way." },
    { t: "transform", first: "Volunteering gave him his first opportunity to work for the company.", key: "DOOR", start: "Volunteering helped him", end: "at the company.", acc: ["get a foot in the door", "get his foot in the door"], why: "Get a foot in the door = get a first opportunity." },
    { t: "transform", first: "Every applicant has exactly the same chance of getting the job.", key: "FIELD", start: "The selection process is", end: ".", acc: ["a level playing field"], why: "A level playing field = a situation that is fair to everyone." },
    { t: "transform", first: "Despite the strike next door, our branch carried on working normally.", key: "USUAL", start: "Despite the strike next door, it was", end: "at our branch.", acc: ["business as usual"], why: "Business as usual = the normal routine continues despite problems." }
  ]
},

/* ---------- V9 LANDSCAPE DETECTIVE ---------- */
{
  id: "v-landscapes", area: "vocab", units: [5],
  title: "Landscape Detective",
  kicker: "Geographical features & ‘going extreme’ adjectives",
  intro: "Unit 5, Lesson 1. Choose the most precise word. Some pairs (dam / reservoir, jetty / reef) are deliberately close.",
  items: [
    { t: "mcq", q: "Where a river widens and meets the sea, mixing fresh and salt water with the tide:",
      o: ["an estuary", "a reservoir", "a swamp", "a peninsula"],
      why: "Estuary = the tidal mouth of a river where it meets the sea (think of the Odiel in Huelva).",
      no: [null, "A reservoir is a lake used to store water.", "A swamp is waterlogged land with vegetation, not necessarily near the sea.", "A peninsula is land almost surrounded by water."] },
    { t: "mcq", q: "A narrow raised crest of a mountain — not necessarily its highest point:",
      o: ["a ridge", "a peak", "a valley", "a reef"],
      why: "A ridge is a long narrow crest. The peak is the highest point.",
      no: [null, "The peak is specifically the highest point.", "A valley is low land between hills.", "A reef is in the sea."] },
    { t: "mcq", q: "The [[ ]] holds back the river; the lake behind it is the [[ ]].",
      o: ["dam … reservoir", "reservoir … dam", "jetty … estuary", "ridge … swamp"],
      why: "A dam is the barrier; the reservoir is the stored body of water.",
      no: [null, "The order is reversed: a reservoir cannot hold back a river.", "A jetty is for boats.", "Neither word fits."] },
    { t: "mcq", q: "Land surrounded by water on most sides but still joined to the mainland:",
      o: ["a peninsula", "an island", "a jetty", "an estuary"],
      why: "Peninsula = nearly an island, but connected to the mainland.",
      no: [null, "An island is completely surrounded by water.", "A jetty is a man-made structure.", "An estuary is a river mouth."] },
    { t: "mcq", q: "The boat was moored at the [[ ]], safely away from the [[ ]] that lay hidden just below the surface.",
      o: ["jetty … reef", "reef … jetty", "dune … dam", "ridge … peak"],
      why: "A jetty is a man-made platform for boats; a reef is a natural ridge of rock or coral under the water.",
      no: [null, "You can’t moor a boat at a reef — it’s what boats avoid.", "Dunes are sand hills; dams hold back rivers.", "Ridges and peaks are mountain features."] },
    { t: "mcq", q: "The trail was lined with [[ ]] rocks that could cut through your gloves.",
      o: ["jagged", "powdery", "slender", "striking"],
      why: "Jagged = with sharp, uneven points.",
      no: [null, "Powdery = soft and fine, like fresh snow.", "Slender = thin or narrow.", "Striking = impressive or noticeable — it doesn’t explain cutting gloves."] },
    { t: "mcq", q: "The volcanic sand was so [[ ]] that walking barefoot felt like walking on sandpaper.",
      o: ["coarse", "powdery", "crystal-clear", "alpine"],
      why: "Coarse = rough and grainy.",
      no: [null, "Powdery is soft and fine — the opposite.", "Crystal-clear describes water.", "Alpine = related to high mountains."] },
    { t: "mcq", q: "With a 300-metre drop on both sides, this hike is definitely not for the [[ ]].",
      o: ["fainthearted", "intrepid", "alpine", "massive"],
      why: "‘Not for the fainthearted’ = only for brave people.",
      no: [null, "Intrepid means fearless — the hike IS for them.", "Alpine is an adjective about mountains, not people.", "Massive means enormous."] },
    { t: "mcq", q: "She lost her footing on the wet rocks and [[ ]].",
      o: ["slipped", "slid", "scrambled", "drifted"],
      why: "Slip = lose your footing accidentally.",
      no: [null, "Slide = move smoothly along a surface; it doesn’t stress the accident.", "Scramble = climb awkwardly using hands and feet.", "Drift = be carried slowly by wind or current."] },
    { t: "mcq", q: "When the engine failed, the boat [[ ]] helplessly towards the rocks.",
      o: ["drifted", "paddled", "grabbed", "soared"],
      why: "Drift = move slowly, carried by the current.",
      no: [null, "Paddling is deliberate — the opposite of helpless.", "Grab means seize suddenly.", "Soar means rise high, e.g. in the air."] },
    { t: "mcq", q: "Rain [[ ]] on the tent all night; nobody slept.",
      o: ["pounded", "collided", "leaked", "slid"],
      why: "Pound = strike repeatedly and forcefully.",
      no: [null, "Collide = crash into something once.", "Leak = let liquid escape through a hole (the tent could leak, but rain doesn’t ‘leak on’ it).", "Slide = move smoothly."] },
    { t: "mcq", q: "After the video went viral, bookings for the kayak tours [[ ]].",
      o: ["soared", "scrambled", "pounded", "drifted"],
      why: "Soar = rise rapidly — also used for numbers and prices.",
      no: [null, "Scramble means move awkwardly.", "Pound means strike repeatedly.", "Drift suggests slow, aimless movement."] }
  ]
},

/* ---------- V10 SURVIVAL COLLOCATIONS ---------- */
{
  id: "v-survival-chunks", area: "vocab", units: [5],
  title: "Collocation Surgery: Survival Chunks",
  kicker: "Fixed expressions from Unit 5",
  intro: "Complete each survival chunk with ONE word. These are the exact collocations from the Back to Nature lesson.",
  items: [
    { t: "gap", q: "The icy wind hit me like a [[ ]] across the face.", acc: ["slap"], why: "A slap across the face — here used figuratively for a sudden shock." },
    { t: "gap", q: "Finding that empty mountain hut was a real stroke of [[ ]].", acc: ["luck"], why: "A stroke of luck = an unexpected fortunate event." },
    { t: "gap", q: "After eighteen hours without sleep, exhaustion began to [[ ]] her senses.", acc: ["cloud"], why: "Cloud your senses = make perception or thinking less clear." },
    { t: "gap", q: "In the end, the forecast [[ ]] the scales in favour of the hotel.", acc: ["tipped"], why: "Tip the scales = influence the outcome of a decision." },
    { t: "gap", q: "The freak storm [[ ]] a fight for survival on the mountain.", acc: ["triggered"], why: "Trigger a fight for survival = set off a struggle to stay alive." },
    { t: "gap", q: "By the time the rescue boat arrived, we were [[ ]] with cold.", acc: ["shivering"], why: "Shiver with cold = tremble because you are cold." },
    { t: "gap", q: "When the current changed, we had to swim for our [[ ]].", acc: ["lives"], why: "Swim for your life — with a plural subject: swim for our lives." },
    { t: "gap", q: "Kayaking at night really pushed me out of my comfort [[ ]].", acc: ["zone"], why: "Push someone out of their comfort zone = challenge them beyond familiar limits." }
  ]
},

/* ---------- V11 HOUSE IDIOMS ---------- */
{
  id: "v-house-idioms", area: "vocab", units: [4],
  title: "House Idioms: Key Word Transformations",
  kicker: "Rewrite with the idiom",
  intro: "Complete the second sentence so that it means the same as the first. Use the word given and the house idiom it belongs to.",
  items: [
    { t: "transform", first: "My teenage nephews eat so much that the fridge is empty after a day.", key: "HOME", start: "My teenage nephews", end: ".", acc: ["eat me out of house and home", "eat us out of house and home"], why: "Eat someone out of house and home = eat all their food." },
    { t: "transform", first: "The restaurant didn’t charge us for the desserts.", key: "HOUSE", start: "The desserts were", end: ".", acc: ["on the house"], why: "On the house = free, paid for by the restaurant or bar." },
    { t: "transform", first: "Spending €200 on that course was a complete waste.", key: "DRAIN", start: "Spending €200 on that course was", end: ".", acc: ["money down the drain", "throwing money down the drain", "just money down the drain", "like throwing money down the drain"], why: "Throw money down the drain = waste money." },
    { t: "transform", first: "We were three goals up with a minute left, so nothing could go wrong now.", key: "DRY", start: "We were three goals up with a minute left, so we were", end: ".", acc: ["home and dry"], why: "Home and dry = sure to succeed." },
    { t: "transform", first: "The estate agent deceived us about the sea view.", key: "PATH", start: "The estate agent", end: "about the sea view.", acc: ["led us up the garden path"], why: "Lead someone up the garden path = deceive them." },
    { t: "transform", first: "She earns the money that supports the whole family.", key: "BACON", start: "She’s the one who", end: ".", acc: ["brings home the bacon", "brings the bacon home"], why: "Bring home the bacon = earn the household income." },
    { t: "transform", first: "Every family has an embarrassing secret from the past.", key: "CUPBOARD", start: "Every family has", end: ".", acc: ["a skeleton in the cupboard", "a skeleton in its cupboard", "skeletons in the cupboard"], why: "A skeleton in the cupboard = a shameful secret." },
    { t: "transform", first: "For a weekend away, she took far more things than she needed.", key: "SINK", start: "For a weekend away, she packed", end: ".", acc: ["everything but the kitchen sink", "everything except the kitchen sink"], why: "Everything but the kitchen sink = almost everything you could possibly take." }
  ]
},

/* ---------- V12 EDUCATION IDIOMS ---------- */
{
  id: "v-education-idioms", area: "vocab", units: [2],
  title: "Learning Idioms: Key Word Transformations",
  kicker: "Rewrite with the idiom",
  intro: "Complete the second sentence so that it means the same as the first. Use the word given and the Unit 2 idiom it belongs to.",
  items: [
    { t: "transform", first: "I thought very hard, but I couldn’t remember her surname.", key: "BRAINS", start: "I", end: "but I couldn’t remember her surname.", acc: ["racked my brains,", "racked my brains", "racked my brain"], why: "Rack your brains = think very hard." },
    { t: "transform", first: "We dealt with an enormous number of topics in today’s session.", key: "GROUND", start: "We", end: "in today’s session.", acc: ["covered a lot of ground", "covered a great deal of ground", "covered lots of ground"], why: "Cover a lot of ground = deal with many topics." },
    { t: "transform", first: "His email sounds polite, but the hidden message is that he’s furious.", key: "LINES", start: "If you", end: ", his polite email is actually furious.", acc: ["read between the lines"], why: "Read between the lines = find an implied meaning." },
    { t: "transform", first: "On my first day, Paula explained to me how everything works.", key: "ROPES", start: "On my first day, Paula", end: ".", acc: ["showed me the ropes"], why: "Show someone the ropes = teach a newcomer how things work." },
    { t: "transform", first: "Driving on the left was hard at first, but I soon learnt how to do it.", key: "HANG", start: "Driving on the left was hard at first, but I soon", end: ".", acc: ["got the hang of it"], why: "Get the hang of something = learn how to do it." },
    { t: "transform", first: "I only realised that I should back up my work after losing a 3,000-word essay.", key: "HARD", start: "I learnt", end: "that you should always back up your work.", acc: ["the hard way"], why: "Learn the hard way = learn from a bad experience." },
    { t: "transform", first: "Her C1 exam results were outstanding.", key: "FLYING", start: "She passed her C1 exam", end: ".", acc: ["with flying colours", "with flying colors"], why: "Pass with flying colours = pass with excellent results." },
    { t: "transform", first: "Grandpa knows every street of the old town extremely well.", key: "BACK", start: "Grandpa knows the old town", end: ".", acc: ["like the back of his hand"], why: "Know something like the back of your hand = know it perfectly." },
    { t: "transform", first: "We need to approach the problem in a completely original way.", key: "BOX", start: "We need to", end: ".", acc: ["think outside the box"], why: "Think outside the box = think creatively." }
  ]
}
];
