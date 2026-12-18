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
    task: "Rewrite what the email says, using the word given and the expression from our slides that goes with it.",
    hints: ["Unit 3 work idioms: red, handshake, mile. Unit 4 house idiom: path. Unit 2: lines.", "Assure someone that… backshifts like said: will → would."],
    items: [
      { t: "transform", first: "The company has been losing money since the summer.", key: "RED", start: "The company has", end: "since the summer.", acc: ["been in the red"], why: "Be in the red = be losing money or in debt (Unit 3)." },
      { t: "transform", first: "Someone has arranged an enormous payment for himself for when he leaves the company.", key: "HANDSHAKE", start: "Someone has arranged", end: "for himself.", acc: ["a very generous golden handshake", "a generous golden handshake", "a golden handshake", "a huge golden handshake", "an enormous golden handshake"], why: "A golden handshake = a large payment given to someone who leaves a company (Unit 3)." },
      { t: "transform", first: "You insisted that we should all make far more effort than was expected of us.", key: "MILE", start: "You insisted that we should all", end: ".", acc: ["go the extra mile"], why: "Go the extra mile = make more effort than expected (Unit 3)." },
      { t: "transform", first: "You won’t deceive us again.", key: "PATH", start: "You won’t", end: "again.", acc: ["lead us up the garden path"], why: "Lead someone up the garden path = deceive them (Unit 4)." },
      { t: "transform", first: "“Nobody will be made redundant,” Mr Bernal told us confidently in October.", key: "ASSURED", start: "In October Mr Bernal", end: "be made redundant.", acc: ["assured us that nobody would", "assured us nobody would", "assured us that no one would", "assured us no one would", "assured us that no-one would", "assured us no-one would"], why: "Assure + object + that; will → would (Unit 5 reporting verbs)." },
      { t: "transform", first: "Unlike everyone else, the writer understood the hidden meaning of Bernal’s speeches.", key: "LINES", start: "Unlike everyone else, the writer could", end: "of Bernal’s speeches.", acc: ["read between the lines"], why: "Read between the lines = understand what is implied (Unit 2)." }
    ],
    clue: "The writer has seen the company accounts and believes Mr Bernal was going to announce job cuts tonight. But the email came from a <b>shared</b> inbox. Time to check the personnel files."
  },
  {
    id: "e-files", n: 2, clock: "22:20", units: [1],
    title: "The Personnel Files",
    story: "<p>In the HR cabinet you find four files, each with a note written by a colleague. Which adjective from our Unit 1 slides describes each of them?</p><ul class='files'><li><b>Carmen Vidal · Sales</b> — “Carmen told the CEO to his face that his new logo looked like a damp sock.”</li><li><b>Íñigo Ros · Accounts</b> — “Íñigo checks every spreadsheet three times. He once found a two-cent error in a four-million-euro budget.”</li><li><b>Lola Peña · HR</b> — “When part of the ceiling fell in during the June meeting, Lola simply moved her chair and carried on taking notes.”</li><li><b>Teo Marín · Intern</b> — “Teo answered the CEO’s trick interview question with a joke so clever that he was hired on the spot.”</li></ul>",
    task: "Write the adjective that describes each suspect (first letter and length given). Then decide who fits the profile from Room 1.",
    hints: ["All four adjectives are in the Unit 1 personality slides.", "The writer has seen the company accounts and noticed a document hidden in a folder called ‘Recipes’."],
    items: [
      { t: "gap", cue: "o…, 9 letters", q: "Carmen Vidal, who told the CEO his logo looked like a damp sock, is [[ ]].", acc: ["outspoken"], why: "Outspoken = expressing opinions directly, even when they may offend. (Forthright is close, but it starts with f.)" },
      { t: "gap", cue: "m…, 10 letters", q: "Íñigo Ros, who checks every spreadsheet three times, is [[ ]].", acc: ["meticulous"], why: "Meticulous = extremely careful about detail." },
      { t: "gap", cue: "u…, 11 letters", q: "Lola Peña, who carried on taking notes while the ceiling fell in, is [[ ]].", acc: ["unflappable"], why: "Unflappable = calm even under pressure." },
      { t: "gap", cue: "q…-w…, 12 letters", q: "Teo Marín, who answered a trick question with a brilliant joke, is [[ ]].", acc: ["quick-witted", "quick witted"], why: "Quick-witted = able to think and respond fast and cleverly." },
      { t: "mcq", q: "Which suspect best fits the profile of the email writer?", o: ["Íñigo: he has access to the accounts and notices details nobody else sees", "Carmen: she says what she thinks, even to the CEO", "Teo: he has the password to the shared inbox", "Lola: as head of HR she would know about any redundancies"], why: "The writer has ‘seen the figures’ and spotted a document hidden in a folder called Recipes: an accounts person with an eye for detail.", no: [null, "Being outspoken explains the tone, but not how the writer saw the accounts.", "Knowing the password gives Teo the opportunity, but nothing suggests he has seen the figures.", "HR would know about redundancies, but the email is about the accounts and a hidden document."] }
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
    task: "Complete the tags and auxiliaries, then work out who has an alibi.",
    hints: ["Let’s → shall we? · I am → aren’t I? · hardly → positive tag.", "Nor + auxiliary + subject: which auxiliary matches ‘didn’t send’?"],
    items: [
      { t: "gap", q: "21:44 · CARMEN: Teo, let’s do ‘Fairytale of New York’ next, [[ ]]?", acc: ["shall we"], why: "Let’s… → shall we?" },
      { t: "gap", q: "21:45 · TEO: Fine, but I’m singing the man’s part, [[ ]]?", acc: ["aren't i", "am i not"], why: "I am → aren’t I?" },
      { t: "gap", q: "21:47 · (Every phone buzzes.) CARMEN: Oh, so Bernal’s been hiding a golden handshake, [[ ]]?", acc: ["has he"], why: "Positive statement + positive tag = surprise or anger." },
      { t: "gap", q: "21:48 · TEO: Don’t look at me, I didn’t send it! CARMEN: Nor [[ ]] I. We’ve been singing for the last ten minutes!", acc: ["did"], why: "Nor + did + I, matching ‘didn’t send’." },
      { t: "gap", q: "21:49 · LOLA (from the landing): Hardly anyone has seen Íñigo all evening, [[ ]]?", acc: ["have they"], why: "Hardly makes the sentence negative → positive tag; anyone → they." },
      { t: "gap", q: "21:49 · TEO: He went down to the utility room to get ice, [[ ]]?", acc: ["didn't he", "did he not"], why: "Past simple positive → didn’t he?" },
      { t: "mcq", q: "21:50 · The lights go out. Who has an alibi for the moment the email was sent?", o: ["Carmen and Teo", "Carmen, Teo and Lola", "Teo only", "Lola only"], why: "Carmen and Teo were singing together from 21:44: ‘We’ve been singing for the last ten minutes!’", no: [null, "Lola was on the landing on her own: nobody can confirm where she was at 21:47.", "Carmen was with Teo the whole time, so she has an alibi too.", "Lola was alone, so she has no alibi."] }
    ],
    clue: "Carmen and Teo were singing when the email was sent. Íñigo had gone ‘to get ice’ in the utility room, and Lola was upstairs. Time to study the floor plan."
  },
  {
    id: "e-floorplan", n: 5, clock: "23:30", units: [4],
    title: "The Floor Plan",
    story: "<p>The building is an old townhouse converted into offices. The security guard describes it — but he doesn’t know the proper names of the rooms.</p>",
    task: "Name each part of the building (first letter given). Then decide who had the opportunity to cut the power.",
    hints: ["All the words are in the Unit 4 house vocabulary.", "Where is the fuse box, and who said they were going there?"],
    items: [
      { t: "gap", cue: "u…", q: "“The fuse box is in the [[ ]] room, the little one with the washing machine and the freezer.”", acc: ["utility"], why: "A utility room houses the washing machine, freezer, boiler…" },
      { t: "gap", cue: "l…", q: "“Lola says she was standing on the [[ ]], the flat bit at the top of the stairs.”", acc: ["landing"], why: "The landing is the flat area at the top of a staircase." },
      { t: "gap", cue: "p…", q: "“Mr Bernal’s coat was on a hook in the [[ ]], the covered entrance outside the back door.”", acc: ["porch"], why: "A porch is a covered area outside an entrance." },
      { t: "gap", cue: "p…", q: "“The ice and the party food were kept in the walk-in [[ ]] off the kitchen.”", acc: ["pantry", "larder"], why: "A pantry (or larder) is a small room for storing food." },
      { t: "gap", cue: "a…", q: "“And the ladder up to the [[ ]] has been pulled up from the inside.”", acc: ["attic"], why: "The attic is the room in the roof space, which matches the shredded note." },
      { t: "mcq", q: "So who had the opportunity to cut the power at 21:50?", o: ["Íñigo: he was in the utility room, next to the fuse box", "Lola: she was alone upstairs, with no alibi", "Teo: as the intern, he set up the building’s systems", "Mr Bernal: he wanted to stop his own speech"], why: "The fuse box is in the utility room, exactly where Íñigo had gone ‘to get ice’.", no: [null, "Lola has no alibi, but the landing is upstairs, nowhere near the fuse box.", "Teo was singing with Carmen until the lights went out.", "Bernal was hiding in the attic, and the ladder had been pulled up from the inside."] }
    ],
    clue: "Íñigo was right next to the fuse box when the lights went out. And someone has pulled the attic ladder up from the inside. It’s almost midnight…"
  },
  {
    id: "e-final", n: 6, clock: "23:55", units: [1, 3, 4, 5], final: true,
    title: "Midnight: The Confrontation",
    story: "<p>You gather everyone in the hall. It’s time to name the saboteur, find the manager and explain what really happened.</p>",
    task: "Make your accusation. Then report the confessions using the word given.",
    hints: ["Use every clue: the email (Room 1), the profile (Room 2), the shredder (Room 3), the alibis (Room 4) and the fuse box (Room 5).", "Patterns: admit + -ing · accuse someone of + -ing · insist that · apologise for + -ing · promise to · suggest + -ing / that."],
    items: [
      { t: "mcq", q: "Who sent the email and cut the power?", o: ["Íñigo Ros", "Teo Marín", "Lola Peña", "Carmen Vidal"], why: "Íñigo saw the figures, fits the meticulous profile, had no alibi and was next to the fuse box.", no: [null, "Teo knew the inbox password, but he was singing when the email was sent.", "Lola had no alibi, but she was upstairs, far from the fuse box.", "Carmen was singing with Teo."] },
      { t: "mcq", q: "Where is Mr Bernal?", o: ["In the attic", "In the cellar", "In the porch", "In the pantry"], why: "A-T-T-I-C from the shredder, plus the ladder pulled up from the inside.", no: [null, "No clue points underground.", "Only his coat was in the porch.", "The pantry is where Íñigo claimed to be getting ice."] },
      { t: "mcq", q: "Why did the saboteur cut the power?", o: ["To stop Mr Bernal announcing job cuts in his speech", "To give Mr Bernal time to escape with the money", "To destroy the evidence in the shredder", "To make sure nobody could reply to the email"], why: "Íñigo knew the ‘exciting new chapter’ meant redundancies; cutting the power stopped the speech.", no: [null, "He was exposing Bernal, not helping him.", "The shredder needs power too, but nothing suggests Íñigo knew about the note.", "The email had already been sent to everyone."] },
      { t: "transform", first: "“Yes, it was me who sent the email,” said Íñigo.", key: "ADMITTED", start: "Íñigo", end: "the email.", acc: ["admitted sending", "admitted having sent", "admitted that he had sent", "admitted that he sent", "admitted he had sent", "admitted he sent", "admitted to sending", "admitted to having sent"], why: "Admit (to) + -ing, or admit that…" },
      { t: "transform", first: "“You lied to every one of us!” Íñigo shouted at Mr Bernal.", key: "ACCUSED", start: "Íñigo", end: "to the staff.", acc: ["accused mr bernal of lying", "accused bernal of lying", "accused him of lying", "accused mr bernal of having lied", "accused bernal of having lied", "accused him of having lied"], why: "Accuse someone OF + -ing." },
      { t: "transform", first: "“I only cut the power to stop the speech, I swear!” said Íñigo.", key: "INSISTED", start: "Íñigo", end: "the power to stop the speech.", acc: ["insisted that he had only cut", "insisted he had only cut", "insisted that he'd only cut", "insisted he'd only cut", "insisted that he only cut", "insisted he only cut"], why: "Insist that + backshifted clause." },
      { t: "transform", first: "Mr Bernal climbed down from the attic, covered in tinsel. “I’m so sorry I misled you all.”", key: "APOLOGISED", start: "Mr Bernal", end: "everyone.", acc: ["apologised for misleading", "apologized for misleading", "apologised for having misled", "apologized for having misled"], why: "Apologise FOR + -ing." },
      { t: "transform", first: "“I’ll cancel the golden handshake,” said Mr Bernal.", key: "PROMISED", start: "Mr Bernal", end: "the golden handshake.", acc: ["promised to cancel", "promised that he would cancel", "promised he would cancel", "promised he'd cancel", "promised that he'd cancel"], why: "Promise + to-infinitive or that + would." },
      { t: "transform", first: "“Why don’t we use that money to save everyone’s jobs?” said Lola.", key: "SUGGESTED", start: "Lola", end: "that money to save everyone’s jobs.", acc: ["suggested using", "suggested that they use", "suggested that they should use", "suggested they use", "suggested they should use", "suggested that we use", "suggested that we should use", "suggested we use", "suggested we should use", "suggested that they used", "suggested that we used"], why: "Suggest + -ing, or suggest that we/they (should). Never ‘suggested to use’." }
    ],
    clue: "Case closed at <b>23:59</b>.",
    epilogue: "<p>At one minute to midnight, Mr Bernal climbed down the attic ladder, covered in tinsel and clutching his speech. Faced with the evidence, he agreed to cancel his golden handshake and use the money to keep every job — on a level playing field, as Lola put it.</p><p>Íñigo was not sacked. He was, however, given a new job title: <i>Head of Reading Between the Lines</i>. Carmen and Teo finally got to sing ‘Last Christmas’. Nobody has been up to the attic since.</p><p><b>Merry Christmas — and well done, detective.</b></p>"
  }
  ]
};
