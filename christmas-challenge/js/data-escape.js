/* THE CHRISTMAS C1 ESCAPE CHALLENGE — "The Mistletoe Memo"
   Rooms can be opened in any order; the story makes most sense in order. */
window.C1X = window.C1X || {};
C1X.escape = {
  title: "The Mistletoe Memo",
  premise: "<p><b>Friday, 19 December · Marisma &amp; Co. Estate Agents, Huelva.</b> The office Christmas party is in full swing when, at <b>21:47</b>, every phone in the building buzzes. An anonymous email titled <i>“Merry Christmas. I know what you did.”</i> has been sent to all staff. Three minutes later, the lights go out. When they come back on, the manager, <b>Mr Bernal</b>, has vanished — and so has the speech he was about to give.</p><p>Four colleagues are still in the building. You have until <b>midnight</b> to work out who sent the email, who cut the power, and where Mr Bernal is hiding. Every clue is hidden in the language.</p>",
  suspects: [
    { name: "Carmen Vidal", role: "Sales" },
    { name: "Íñigo Ros", role: "Accounts" },
    { name: "Lola Peña", role: "Human Resources" },
    { name: "Teo Marín", role: "Intern" }
  ],
  rooms: [
  {
    id: "e-email", n: 1, clock: "22:00", units: [2, 3, 4, 5],
    title: "The Email",
    story: "<div class='email'><div class='email-head'><span><b>From:</b> Accounts Team (shared inbox)</span><span><b>To:</b> ALL STAFF</span><span><b>Sent:</b> 21:47</span><span><b>Subject:</b> Merry Christmas. I know what you did.</span></div><p>Dear Mr Bernal,</p><p>In October you told us that the company was “doing brilliantly” and that nobody would be made redundant. You insisted that we should all go the extra mile this Christmas. You even promised to give everyone a pay rise in January.</p><p>I’ve seen the figures. The company has been in the red since the summer. And yet someone has arranged a very generous golden handshake for himself — signed, dated and hidden in a folder called <i>Recipes</i>.</p><p>Tonight you are planning to announce “an exciting new chapter” in your speech. Everyone deserves to know what that new chapter really means.</p><p>You won’t lead us up the garden path again.</p><p><i>— A colleague who can read between the lines</i></p></div>",
    task: "The email is full of expressions from our slides. Decode them to find out what happened.",
    hints: ["All the idioms come from Unit 3 (work and business) and Unit 4 (house idioms).", "Look at the reported speech: what did Mr Bernal say in October, word for word?"],
    items: [
      { t: "mcq", q: "“The company has been in the red since the summer.” What does the writer mean?", o: ["The company has been losing money", "The company has been very successful", "The company has changed its logo", "The company has hired new staff"], why: "Be in the red = be losing money or in debt (Unit 3, Work & Business 2).", no: [null, "That would be the opposite: ‘in the black’.", "Red here is about money, not colours.", "Nothing to do with staff."] },
      { t: "mcq", q: "Someone has arranged “a very generous golden handshake for himself”. What is that?", o: ["A large payment for leaving the company", "A promotion to director", "A bonus for every employee", "A Christmas present from the staff"], why: "A golden handshake = a large payment given to someone who leaves a company (Unit 3).", no: [null, "He is leaving, not being promoted.", "Only he gets it — that’s the scandal.", "It comes from the company, not the staff."] },
      { t: "mcq", q: "“You insisted that we should all go the extra mile.” What did Bernal want the staff to do?", o: ["Make more effort than expected", "Walk to work", "Travel to a new office", "Work fewer hours"], why: "Go the extra mile = make more effort than is expected (Unit 3, Idioms 1).", no: [null, "It’s an idiom, not a real mile.", "Nothing to do with moving offices.", "The opposite."] },
      { t: "mcq", q: "“You won’t lead us up the garden path again.” The writer is saying that Bernal…", o: ["has deceived the staff before", "has shown them round his garden", "has helped them find a solution", "has given them a day off"], why: "Lead someone up the garden path = deceive them (Unit 4, house idioms).", no: [null, "The garden is metaphorical.", "The opposite: he misled them.", "Not related."] },
      { t: "mcq", q: "The email is signed “a colleague who can read between the lines”. This person…", o: ["understands meanings that are hidden or not stated", "reads very slowly and carefully", "works in the library", "writes long emails"], why: "Read between the lines = find a meaning that is implied, not stated (Unit 2, education idioms).", no: [null, "That would be ‘pore over’.", "It’s an idiom, not a job.", "Not the meaning."] },
      { t: "mcq", q: "In October, Bernal’s exact words were: “Nobody will be made redundant.” Which report is correct?", o: ["He said that nobody would be made redundant.", "He said that nobody will made redundant.", "He told that nobody would be made redundant.", "He said us that nobody would be redundant made."], why: "Reported speech (Unit 5): will → would; say + that, without a person; passive ‘be made redundant’ (Unit 3).", no: [null, "‘Will made’ is ungrammatical.", "Tell needs a person: ‘He told us that…’.", "Say doesn’t take a person, and the word order is wrong."] }
    ],
    clue: "The writer has seen the company accounts and believes Mr Bernal was going to announce job cuts tonight. But the email came from a <b>shared</b> inbox. Time to check the personnel files."
  },
  {
    id: "e-files", n: 2, clock: "22:20", units: [1],
    title: "The Personnel Files",
    story: "<p>In the HR cabinet you find four files, each with a note written by a colleague. Match each suspect with the adjective that best describes them.</p><ul class='files'><li><b>Carmen Vidal · Sales</b> — “Carmen told the CEO to his face that his new logo looked like a damp sock.”</li><li><b>Íñigo Ros · Accounts</b> — “Íñigo checks every spreadsheet three times. He once found a two-cent error in a four-million-euro budget.”</li><li><b>Lola Peña · HR</b> — “When part of the ceiling fell in during the June meeting, Lola simply moved her chair and carried on taking notes.”</li><li><b>Teo Marín · Intern</b> — “Teo answered the CEO’s trick interview question with a joke so clever that he was hired on the spot.”</li></ul>",
    task: "Match each suspect to the right adjective, then decide who fits the profile from Room 1.",
    hints: ["One adjective means ‘extremely careful about detail’; another means ‘calm even under pressure’.", "Who works with the accounts every day?"],
    items: [
      { t: "match", q: "Carmen Vidal is…", o: ["outspoken", "meticulous", "unflappable", "quick-witted", "gullible"], why: "Telling the CEO his logo looks like a damp sock = outspoken (direct about opinions)." },
      { t: "match", q: "Íñigo Ros is…", o: ["meticulous", "outspoken", "unflappable", "quick-witted", "gullible"], why: "Checking everything three times = meticulous." },
      { t: "match", q: "Lola Peña is…", o: ["unflappable", "outspoken", "meticulous", "quick-witted", "gullible"], why: "Carrying on calmly when the ceiling falls = unflappable." },
      { t: "match", q: "Teo Marín is…", o: ["quick-witted", "outspoken", "meticulous", "unflappable", "gullible"], why: "A clever answer to a trick question = quick-witted." },
      { t: "mcq", q: "Which suspect best fits the profile of the email writer?", o: ["Íñigo — he works with the figures and notices every detail", "Carmen — she always says what she thinks", "Lola — she stays calm in a crisis", "Teo — he’s clever with words"], why: "The writer has ‘seen the figures’ and found a document hidden in a folder called Recipes: an accounts person with an eye for detail.", no: [null, "Outspoken people don’t usually send anonymous emails.", "Calm, yes — but HR doesn’t handle the accounts.", "Quick-witted, but an intern wouldn’t see the full accounts."] }
    ],
    clue: "Íñigo fits the profile. But Teo set up the shared Accounts inbox last week, so he knows the password too. Then, in Mr Bernal’s office, you notice something stuck in the shredder…"
  },
  {
    id: "e-shredder", n: 3, clock: "22:45", units: [1, 5],
    title: "The Shredded Note",
    story: "<p>Five strips of paper are stuck in Mr Bernal’s shredder. They’re in his handwriting, but one key word on each strip has been torn. Rebuild each word from the word in capitals. <b>Read the first letters of your five answers in order.</b></p>",
    task: "Word formation. The first letter of each answer, in order, spells something important.",
    hints: ["The five answers begin with A, T, T, I and C.", "Strip 4 needs a negative prefix: the opposite of sincere."],
    items: [
      { t: "gap", root: "ASTONISH", q: "Strip 1: “The view of the estuary from up there is [[ ]] — nobody would ever look for me…”", acc: ["astonishing"], why: "Astonish → astonishing. In Unit 5, ‘mind-blowing’ = astonishing." },
      { t: "gap", root: "TENACITY", q: "Strip 2: “…Íñigo is so [[ ]] that he will never stop checking the figures…”", acc: ["tenacious"], why: "Tenacity → tenacious: determined, unwilling to give up (Unit 1 personality vocabulary)." },
      { t: "gap", root: "TENSE", q: "Strip 3: “…there’s far too much [[ ]] between Sales and Accounts tonight…”", acc: ["tension"], why: "Tense → tension (noun). Unit 1: a tense relationship = a stressed one." },
      { t: "gap", root: "SINCERE", q: "Strip 4: “…they’ll say my speech was fake and [[ ]], and they’ll be right…”", acc: ["insincere"], why: "Sincere → insincere. Unit 1: fake / dishonest (insincere)." },
      { t: "gap", root: "CONSCIENCE", q: "Strip 5: “…a [[ ]] manager would tell them the truth, but I’ll stay up there until everyone has gone home.”", acc: ["conscientious"], why: "Conscience → conscientious: careful and responsible (Unit 1)." }
    ],
    clue: "The first letters spell <b>A-T-T-I-C</b>. Mr Bernal wasn’t kidnapped — he planned to hide somewhere with a view of the estuary until everyone had gone home. But who turned off the lights?"
  },
  {
    id: "e-cctv", n: 4, clock: "23:10", units: [2],
    title: "The CCTV Transcript",
    story: "<p>The security camera in the corridor recorded sound but no picture. Here is the transcript from 21:44 to 21:50. Some words are inaudible — fill them in.</p>",
    task: "Complete the auxiliaries and tags, then work out who has an alibi.",
    hints: ["Same-polarity tags (positive + positive) show surprise or anger.", "Neither + auxiliary + I — which auxiliary matches ‘didn’t send’?"],
    items: [
      { t: "gap", q: "21:44 · CARMEN: Teo, you’re on the karaoke after me, [[ ]]?", acc: ["aren't you", "are you not"], why: "Positive statement with are → negative tag. (‘I’ is not involved, so no ‘aren’t I’ complication.)" },
      { t: "gap", q: "21:45 · TEO: I am! Nobody’s chosen ‘Last Christmas’ yet, [[ ]]?", acc: ["have they"], why: "Nobody has chosen → negative meaning → positive tag: have they?" },
      { t: "gap", q: "21:47 · (Every phone buzzes.) CARMEN: Oh, so Bernal’s been hiding a golden handshake, [[ ]]?", acc: ["has he"], why: "Positive + positive tag to express surprise or anger." },
      { t: "gap", q: "21:48 · TEO: Don’t look at me — I didn’t send it! CARMEN: Neither [[ ]] I. We’ve been singing for the last ten minutes!", acc: ["did"], why: "Neither + auxiliary + subject, matching ‘didn’t send’." },
      { t: "gap", q: "21:49 · LOLA (from upstairs): Has anyone seen Íñigo? TEO: He went down to the utility room to get ice, [[ ]]?", acc: ["didn't he", "did he not"], why: "Past simple positive → didn’t he?" },
      { t: "mcq", q: "21:50 · The lights go out. Who has an alibi for the moment the email was sent?", o: ["Carmen and Teo", "Lola and Teo", "Íñigo and Carmen", "Only Lola"], why: "Carmen and Teo were at the karaoke together from 21:44 onwards: ‘We’ve been singing for the last ten minutes!’", no: [null, "Lola was upstairs, alone.", "Íñigo wasn’t with Carmen; he had gone to the utility room.", "Nobody confirms where Lola was."] }
    ],
    clue: "Carmen and Teo were singing when the email was sent. Íñigo had gone ‘to get ice’ in the utility room, and Lola was upstairs. Time to study the floor plan."
  },
  {
    id: "e-floorplan", n: 5, clock: "23:30", units: [4],
    title: "The Floor Plan",
    story: "<p>The building is an old townhouse converted into offices. The security guard describes it — but he doesn’t know the proper names of the rooms.</p>",
    task: "Identify each part of the building. Then decide who had the opportunity to cut the power.",
    hints: ["The washing machine and freezer are kept in a small room off the kitchen.", "Where is the flat area at the top of the stairs?"],
    items: [
      { t: "mcq", q: "“The fuse box is in that little room with the washing machine and the freezer.”", o: ["the utility room", "the pantry", "the cellar", "the porch"], why: "A utility room is for the washing machine, freezer, etc.", no: [null, "A pantry stores food.", "A cellar is underground storage with no windows.", "A porch is a covered entrance."] },
      { t: "mcq", q: "“Lola says she was standing on the flat bit at the top of the stairs.”", o: ["the landing", "the hall", "the terrace", "the loft"], why: "The landing is the flat area at the top of a staircase.", no: [null, "The hall is where you come in.", "A terrace is outside.", "The loft is in the roof space."] },
      { t: "mcq", q: "“Mr Bernal’s coat was found on the hook in the covered area just outside the back door.”", o: ["the porch", "the shed", "the pantry", "the landing"], why: "A porch is a covered area outside an entrance door.", no: [null, "A shed is a separate small building in the garden.", "A pantry is inside, for food.", "The landing is upstairs."] },
      { t: "mcq", q: "“The ladder to the room in the roof has been pulled up — from the inside.”", o: ["the attic", "the cellar", "the utility room", "the basement"], why: "The attic is the room in the roof space — which matches the shredded note.", no: [null, "The cellar is underground.", "The utility room is on the ground floor.", "A basement is below ground."] },
      { t: "mcq", q: "So who had the opportunity to cut the power at 21:50?", o: ["Íñigo — he was in the utility room, next to the fuse box", "Lola — she was on the landing", "Carmen — she was at the karaoke", "Teo — he set up the printer"], why: "The fuse box is in the utility room, where Íñigo had gone ‘to get ice’.", no: [null, "The landing is upstairs, nowhere near the fuse box.", "She has an alibi.", "He has an alibi, and the printer is irrelevant."] }
    ],
    clue: "Íñigo was right next to the fuse box when the lights went out. And someone has pulled the attic ladder up from the inside. It’s almost midnight…"
  },
  {
    id: "e-final", n: 6, clock: "23:55", units: [1, 3, 4, 5], final: true,
    title: "Midnight: The Confrontation",
    story: "<p>You gather everyone in the hall. It’s time to name the saboteur, find the manager and explain what really happened.</p>",
    task: "Make your accusation. Then complete the confession with the correct reporting verbs.",
    hints: ["Use every clue: the email (Room 1), the profile (Room 2), the shredder (Room 3), the alibis (Room 4) and the fuse box (Room 5).", "Check the verb patterns: admit + -ing · accuse someone of · insist that · apologise for · promise to · suggest that."],
    items: [
      { t: "mcq", q: "Who sent the email and cut the power?", o: ["Íñigo Ros", "Carmen Vidal", "Lola Peña", "Teo Marín"], why: "Íñigo saw the figures, fits the meticulous profile, had no alibi and was next to the fuse box.", no: [null, "She was singing with Teo.", "She was on the landing, far from the fuse box, and doesn’t handle the accounts.", "He was singing with Carmen."] },
      { t: "mcq", q: "Where is Mr Bernal?", o: ["In the attic", "In the cellar", "In the garden shed", "In the porch"], why: "A-T-T-I-C from the shredder, plus the ladder pulled up from the inside.", no: [null, "No clue points underground.", "His coat was in the porch, but he wasn’t.", "Only his coat was there."] },
      { t: "mcq", q: "Why did the saboteur cut the power?", o: ["To stop Mr Bernal announcing job cuts in his speech", "To steal the golden handshake document", "To ruin the karaoke", "To help Mr Bernal escape"], why: "The email shows Íñigo knew the ‘new chapter’ meant redundancies; cutting the power stopped the speech.", no: [null, "The email shows he already knew where it was.", "Nothing suggests that.", "Mr Bernal hid on his own initiative."] },
      { t: "mcq", q: "CONFESSION 1 · “Yes, it was me,” said Íñigo. → Íñigo [[ ]] sending the email.", o: ["admitted", "denied", "refused", "promised"], why: "Admit + -ing = confess.", no: [null, "Deny would mean the opposite of ‘Yes, it was me’.", "Refuse takes to + infinitive.", "Promise takes to + infinitive."] },
      { t: "mcq", q: "CONFESSION 2 · “You lied to all of us!” → He [[ ]] Mr Bernal of lying to the staff.", o: ["accused", "blamed", "told", "warned"], why: "Accuse someone OF + -ing.", no: [null, "Blame someone FOR something.", "Tell doesn’t take of + -ing.", "Warn someone about / not to…"] },
      { t: "mcq", q: "CONFESSION 3 · “I only cut the power to stop the speech!” → He [[ ]] that he had only cut the power to stop the speech.", o: ["insisted", "persuaded", "urged", "reminded"], why: "Insist + that-clause, no object needed.", no: [null, "Persuade needs an object: persuaded us that…", "Urge needs an object + to-infinitive.", "Remind needs an object: reminded us that…"] },
      { t: "mcq", q: "CONFESSION 4 · Mr Bernal climbed down from the attic, covered in tinsel. “I’m so sorry I misled you all.” → He [[ ]] for misleading everyone.", o: ["apologised", "admitted", "regretted", "denied"], why: "Apologise FOR + -ing.", no: [null, "Admit is followed directly by -ing, without ‘for’.", "Regret is followed directly by -ing, without ‘for’.", "Deny contradicts the apology."] },
      { t: "mcq", q: "CONFESSION 5 · “I’ll cancel the golden handshake.” → He [[ ]] to cancel his golden handshake.", o: ["promised", "suggested", "insisted", "accused"], why: "Promise + to-infinitive.", no: [null, "Suggest never takes a to-infinitive.", "Insist takes that or on + -ing.", "Accuse someone of…"] },
      { t: "mcq", q: "CONFESSION 6 · “Why don’t we use that money to save everyone’s jobs?” said Lola. → Lola [[ ]] that the money should go towards saving everyone’s jobs.", o: ["suggested", "told", "persuaded", "reminded"], why: "Suggest + that (should). Lola’s ‘Why don’t we…?’ is a classic suggestion.", no: [null, "Tell needs an object.", "Persuade needs an object.", "Remind needs an object."] }
    ],
    clue: "Case closed at <b>23:59</b>.",
    epilogue: "<p>At one minute to midnight, Mr Bernal climbed down the attic ladder, covered in tinsel and clutching his speech. Faced with the evidence, he agreed to cancel his golden handshake and use the money to keep every job — on a level playing field, as Lola put it.</p><p>Íñigo was not sacked. He was, however, given a new job title: <i>Head of Reading Between the Lines</i>. Carmen and Teo finally got to sing ‘Last Christmas’. Nobody has been up to the attic since.</p><p><b>Merry Christmas — and well done, detective.</b></p>"
  }
  ]
};
