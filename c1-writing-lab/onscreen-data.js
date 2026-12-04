/* Original C1 writing practice aligned with the On Screen textbook; no pages reproduced. */
window.ONSCREEN_MODULES=[
  {
    "id": "informal",
    "code": "1F",
    "name": "Informal email",
    "subtitle": "Give advice that actually helps.",
    "type": "Personal correspondence",
    "pages": "14–17",
    "accent": "#6586C8",
    "pale": "#ECF3FF",
    "symbol": "✉",
    "intro": "A friend is organising a teacher’s retirement party and wants you to share what went well, what went wrong and what you recommend.",
    "reader": "A friend",
    "purpose": "Give practical advice",
    "register": "Informal, warm and natural",
    "coach": "Answer every part of your friend’s message. Use contractions, refer to real experiences and justify advice; informal does not mean careless.",
    "outline": [
      "Warm greeting and purpose",
      "What worked at your party",
      "What went wrong and why",
      "Specific advice + friendly goodbye"
    ],
    "tasks": [
      {
        "type": "choice",
        "tag": "UNDERSTAND THE TASK",
        "prompt": "Which response fully addresses your friend's request?",
        "options": [
          "Describe only the games and music at your party.",
          "Explain one success, one difficulty and offer practical suggestions.",
          "Offer general advice about organising parties without referring to your experience."
        ],
        "answer": 1,
        "why": "The book’s task has three content requirements: successes, problems and further suggestions.",
        "context": "Your friend remembers that you organised a similar celebration last year."
      },
      {
        "type": "choice",
        "tag": "AUDIENCE & REGISTER",
        "prompt": "Which sentence fits a message to a close friend?",
        "options": [
          "I wish to draw your attention to the adverse consequences of the venue.",
          "The main disadvantage was that the room turned out to be far too small!",
          "It is hereby recommended that a larger room be made available."
        ],
        "answer": 1,
        "why": "A natural contraction and a personal observation suit an informal email while retaining specificity.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "MODEL ANALYSIS",
        "prompt": "A model email describes everything that went well but does not mention any problems. What is the most serious issue?",
        "options": [
          "Its communicative task is only partly fulfilled.",
          "The introduction is too conversational.",
          "The paragraphs contain too many examples."
        ],
        "answer": 0,
        "why": "Task fulfilment matters more than elegant vocabulary: an omitted point is still an omitted point.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "PARAGRAPH DEVELOPMENT",
        "prompt": "Which example genuinely explains a drawback?",
        "options": [
          "The music wasn't great.",
          "The music was far too loud, so several guests couldn't hear the speeches.",
          "The evening was fun despite certain considerations."
        ],
        "answer": 1,
        "why": "Specific cause and effect produces a convincing C1 paragraph.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "ADVICE IN CONTEXT",
        "prompt": "Which recommendation is the most useful and appropriately phrased?",
        "options": [
          "I would respectfully urge you to ensure a high-quality programme.",
          "You should make everything absolutely perfect.",
          "You might want to run through the speeches beforehand so nobody exceeds their time."
        ],
        "answer": 2,
        "why": "Concrete and tactful advice is more helpful than empty recommendations.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "LANGUAGE UPGRADE",
        "prompt": "Choose the most natural phrase for offering an additional suggestion.",
        "options": [
          "On another note, you could always ...",
          "It is hereby proposed that ...",
          "Pursuant to the aforementioned ..."
        ],
        "answer": 0,
        "why": "You could always… is a flexible conversational suggestion suitable for informal correspondence.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "COHESION",
        "prompt": "Which sentence best acknowledges a setback before moving on positively?",
        "options": [
          "Notwithstanding the aforementioned circumstances, the initiative proceeded.",
          "Even though the caterer arrived late, we managed to keep everyone entertained.",
          "Given the precarious variables, the consequences were observed."
        ],
        "answer": 1,
        "why": "Even though creates a clear concession without sounding artificially formal.",
        "context": ""
      },
      {
        "type": "fill",
        "tag": "PRACTISE THE EXPRESSION",
        "prompt": "Complete the natural suggestion.",
        "prefix": "Have you thought",
        "suffix": "asking a few former students to record short messages?",
        "expected": "about",
        "hint": "One preposition, beginning with a.",
        "why": "Have you thought about + -ing is an idiomatic way to offer an idea.",
        "accept": []
      }
    ],
    "order": [
      "Hi Jenna! Great to hear from you — your retirement party sounds exciting.",
      "At ours, a short video of former students was a real highlight because it felt so personal.",
      "The only snag was that we ran out of time for the speeches, which disappointed a few guests.",
      "I'd suggest planning a realistic timetable and asking someone to coordinate the event. Let me know how it goes!"
    ],
    "orderWhy": "An email moves from a friendly opening to relevant past experience, then a candid problem and actionable advice.",
    "taskTitle": "A retirement party to remember",
    "task": "Your English-speaking friend is organising a retirement party for a favourite teacher. Reply to their email, using your own experience to guide them.",
    "requirements": [
      "Describe something that worked particularly well at a similar event.",
      "Explain what did not work and what you learnt from it.",
      "Offer at least two practical suggestions and close warmly."
    ],
    "words": "220–260",
    "bank": [
      "Great to hear from you!",
      "You’ll never guess what happened!",
      "The only snag was that …",
      "Have you thought about …?",
      "You could always …",
      "Let me know how it goes!"
    ],
    "checks": [
      "I have covered success, difficulty and advice.",
      "I address a friend rather than an institution.",
      "I develop examples instead of listing ideas.",
      "My contractions and idioms are natural.",
      "My final paragraph invites a reply."
    ]
  },
  {
    "id": "proposal",
    "code": "2F",
    "name": "Proposal",
    "subtitle": "Suggest, justify and convince.",
    "type": "Professional recommendations",
    "pages": "32–35",
    "accent": "#BB7D99",
    "pale": "#FBEFF5",
    "symbol": "◇",
    "intro": "The book begins with improvements to school technology and moves to planning a Science and Technology Week for the head teacher.",
    "reader": "School director / head teacher",
    "purpose": "Recommend a future course of action",
    "register": "Formal, constructive",
    "coach": "A proposal looks forward. Use clear headings, realistic activities, benefits for learners and a persuasive conclusion.",
    "outline": [
      "To / From / Subject + aim",
      "Activity 1 + benefit",
      "Activity 2 + benefit",
      "Recommendation and conclusion"
    ],
    "tasks": [
      {
        "type": "choice",
        "tag": "UNDERSTAND THE TASK",
        "prompt": "What is the essential difference between a proposal and a report?",
        "options": [
          "A proposal argues for practical future action; a report mainly evaluates a situation.",
          "A proposal must include a personal anecdote; a report must not.",
          "A proposal is informal because it suggests possible ideas."
        ],
        "answer": 0,
        "why": "The central purpose of a proposal is to recommend a course of action and convince the decision-maker.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "AUDIENCE & REGISTER",
        "prompt": "Which opening would suit a proposal addressed to a head teacher?",
        "options": [
          "I thought I'd drop you a line about some really cool activities.",
          "As requested, this proposal outlines activities that could enhance students' engagement with science.",
          "The following account provides an autobiographical perspective on our experiences."
        ],
        "answer": 1,
        "why": "A formal proposal clearly establishes the remit and expected outcome.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "MODEL STRUCTURE",
        "prompt": "Where should a proposed visit to a science museum appear?",
        "options": [
          "Under a relevant subheading in the recommendations or activities section.",
          "Exclusively in the final sentence.",
          "In a list of unrelated problems before the purpose is stated."
        ],
        "answer": 0,
        "why": "Separate subheadings help a decision-maker scan recommendations and their benefits.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "JUSTIFY YOUR IDEAS",
        "prompt": "Which sentence explains why a science competition could be worthwhile?",
        "options": [
          "Competitions are very good for students.",
          "Competitions are likely to be successful because everyone likes winning.",
          "Small-group competitions would encourage collaborative problem-solving and active participation."
        ],
        "answer": 2,
        "why": "An appropriate justification links the activity to a specific educational benefit.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "FUTURE ORIENTATION",
        "prompt": "Which sentence most convincingly addresses feasibility?",
        "options": [
          "The activity was enjoyable last year.",
          "The proposed sessions could be run in existing classrooms, minimising additional costs.",
          "We absolutely have to build a new facility regardless of resources."
        ],
        "answer": 1,
        "why": "Feasibility matters: identify what is needed and how the idea can be implemented.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "FORMAL STYLE",
        "prompt": "Choose the strongest replacement for 'This will make students more interested'.",
        "options": [
          "This will totally get students excited.",
          "It could play a significant role in fostering students' interest.",
          "People may, perhaps, be happier as a result of certain events."
        ],
        "answer": 1,
        "why": "Fostering students' interest is accurate, concise and appropriately formal.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "COHESION",
        "prompt": "Choose the connector that introduces a further recommendation.",
        "options": [
          "Nevertheless",
          "In addition",
          "Consequently"
        ],
        "answer": 1,
        "why": "In addition adds another proposal; consequently indicates a result and nevertheless signals contrast.",
        "context": ""
      },
      {
        "type": "fill",
        "tag": "PRACTISE THE EXPRESSION",
        "prompt": "Complete the standard recommendation.",
        "prefix": "I would strongly",
        "suffix": "that the college introduce short talks by local scientists.",
        "expected": "recommend",
        "hint": "One verb beginning with r.",
        "why": "I would strongly recommend that + clause introduces a firm but polite proposal.",
        "accept": []
      }
    ],
    "order": [
      "The purpose of this proposal is to outline suggestions for a Science and Technology Week.",
      "First, a guided museum visit could introduce learners to interactive exhibits.",
      "A student-led competition would also encourage teamwork and curiosity.",
      "In view of these benefits and the modest costs, I recommend piloting both activities."
    ],
    "orderWhy": "Purpose, concrete activities with benefits and an explicit final recommendation are the backbone of a proposal.",
    "taskTitle": "Science and Technology Week",
    "task": "Your head teacher is planning a Science and Technology Week and has asked for a formal proposal.",
    "requirements": [
      "Suggest at least two engaging activities.",
      "Explain how each would benefit students.",
      "Recommend a realistic way to organise the programme."
    ],
    "words": "220–260",
    "bank": [
      "As requested, I am submitting this proposal …",
      "To begin with, …",
      "It would be beneficial to …",
      "In addition, …",
      "Consequently, …",
      "In summary, I would recommend …"
    ],
    "checks": [
      "My purpose is clear in the introduction.",
      "Each recommendation has a suitable heading.",
      "I justify benefits, rather than only naming activities.",
      "I discuss practical arrangements or feasibility.",
      "My conclusion makes a clear recommendation."
    ]
  },
  {
    "id": "formal",
    "code": "3F",
    "name": "Letters & emails",
    "subtitle": "Choose the right degree of formality.",
    "type": "Formal & semi-formal correspondence",
    "pages": "50–53",
    "accent": "#B78162",
    "pale": "#FAF0E7",
    "symbol": "@",
    "intro": "Compare formal, semi-formal and informal correspondence. The final book task responds to a newspaper claim that recruitment agencies are obsolete.",
    "reader": "Editor or professional colleague",
    "purpose": "Respond to a claim / give information",
    "register": "Formal or semi-formal as required",
    "coach": "First identify the recipient. A letter to the editor needs formal objections and evidence; a work-exchange email to a colleague can be semi-formal.",
    "outline": [
      "Suitable greeting + reason for writing",
      "State the position or situation",
      "Develop two supported points",
      "Close with a clear purpose"
    ],
    "tasks": [
      {
        "type": "choice",
        "tag": "UNDERSTAND THE RUBRIC",
        "prompt": "You are responding to a newspaper editorial. Which register is required?",
        "options": [
          "Friendly: contractions and personal updates dominate.",
          "Formal: a respectful challenge supported by reasons.",
          "Semi-formal: chatty remarks about work arrangements."
        ],
        "answer": 1,
        "why": "The target reader is a newspaper editor, and the task asks you to address a public argument.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "COMPARE AUDIENCES",
        "prompt": "You are emailing a colleague with whom you are exchanging jobs. Which register makes sense?",
        "options": [
          "Semi-formal, with clear practical details and a courteous tone.",
          "Very formal, with legalistic formulae.",
          "Casual, using slang throughout."
        ],
        "answer": 0,
        "why": "On Screen 3F distinguishes correspondence with a colleague from a letter to a newspaper editor.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "OPENING & ENDING",
        "prompt": "Which pairing is conventional when the addressee is not known by name?",
        "options": [
          "Dear Editor — Yours sincerely",
          "Dear Sir/Madam — Yours faithfully",
          "Dear Sir/Madam — Lots of love"
        ],
        "answer": 1,
        "why": "Yours faithfully is conventionally used after Dear Sir/Madam in British formal correspondence.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "MODEL ANALYSIS",
        "prompt": "Why is a claim that recruitment agencies are 'a waste of time' not sufficient evidence?",
        "options": [
          "A forceful claim still needs specific reasoning and counterevidence.",
          "The phrase is too short to be a complete opinion.",
          "An article cannot express an opinion."
        ],
        "answer": 0,
        "why": "A strong letter identifies a debatable assertion and rebuts it with tangible advantages.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "DEVELOP THE ARGUMENT",
        "prompt": "Which point is the most relevant counterargument?",
        "options": [
          "Employment agencies can match applicants with employers and offer interview guidance.",
          "Recruitment websites have appealing interface designs.",
          "People tend to dislike filling in forms."
        ],
        "answer": 0,
        "why": "The final task challenges the claim that agencies offer nothing that online platforms cannot.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "STYLE CHOICE",
        "prompt": "Which sentence is most appropriate for a formal reply?",
        "options": [
          "Your article completely misses the point!",
          "I take issue with the suggestion that recruitment agencies have become redundant.",
          "I'm not really keen on your take."
        ],
        "answer": 1,
        "why": "I take issue with… challenges an argument firmly without attacking its author.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "COHESION",
        "prompt": "Choose the most precise linker to introduce a second independent reason.",
        "options": [
          "Furthermore",
          "On the contrary",
          "Nevertheless"
        ],
        "answer": 0,
        "why": "Furthermore adds a second supporting argument; the others imply opposition.",
        "context": ""
      },
      {
        "type": "fill",
        "tag": "PRACTISE THE EXPRESSION",
        "prompt": "Complete the formal request.",
        "prefix": "I would appreciate it",
        "suffix": "you could consider publishing a more balanced account.",
        "expected": "if",
        "hint": "A two-letter conjunction.",
        "why": "I would appreciate it if you could… is courteous and purposeful.",
        "accept": []
      }
    ],
    "order": [
      "Dear Sir/Madam, I am writing in response to your recent article on recruitment agencies.",
      "I disagree with the suggestion that these organisations no longer serve jobseekers.",
      "For example, they can help applicants prepare for interviews and access opportunities not openly advertised.",
      "I hope you will take these points into consideration. Yours faithfully,"
    ],
    "orderWhy": "Formal correspondence introduces the source, articulates a position, supports it and closes politely.",
    "taskTitle": "Letter to the editor: recruitment agencies",
    "task": "A newspaper has argued that digital job boards have made recruitment agencies unnecessary. Write a formal letter to the editor.",
    "requirements": [
      "Refer clearly to the claim you are challenging.",
      "Present at least two justified benefits of recruitment agencies.",
      "Use a suitable opening, a respectful request and an appropriate closing."
    ],
    "words": "220–260",
    "bank": [
      "I am writing in response to …",
      "I take issue with the claim that …",
      "Your article fails to take into account …",
      "Furthermore, …",
      "I would appreciate it if …",
      "Yours faithfully,"
    ],
    "checks": [
      "I have identified the publication's main claim.",
      "I have not confused formal and semi-formal register.",
      "My points provide evidence or examples.",
      "The tone is firm but respectful.",
      "The greeting and sign-off match."
    ]
  },
  {
    "id": "opinion",
    "code": "4F",
    "name": "Opinion essay",
    "subtitle": "Compare ideas and make a judgement.",
    "type": "Discursive essay with a position",
    "pages": "68–71",
    "accent": "#698C74",
    "pale": "#E9F4EC",
    "symbol": "≋",
    "intro": "Analyse a model about reducing young people’s junk-food consumption, then write about what drives people to alter their appearance.",
    "reader": "Tutor",
    "purpose": "Discuss two factors and judge which matters more",
    "register": "Formal / semi-formal academic",
    "coach": "An opinion essay must evaluate two selected factors and explain which is more important. Paraphrase discussion notes; do not copy them verbatim.",
    "outline": [
      "Introduce the issue and the factors",
      "Discuss the first factor",
      "Evaluate the second factor",
      "State which is more influential"
    ],
    "tasks": [
      {
        "type": "choice",
        "tag": "UNDERSTAND THE TASK",
        "prompt": "Your notes contain three possible factors. What should you do?",
        "options": [
          "Discuss all three in equal detail.",
          "Select and discuss two, then justify which is more important.",
          "Discuss one factor only and ignore the comparative judgement."
        ],
        "answer": 1,
        "why": "The 4F rubric requires two factors and a reasoned judgement about their relative significance.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "PLAN THE TEXT",
        "prompt": "Which structure best matches the book’s discursive essay?",
        "options": [
          "A problem, three short anecdotes and an email-style closing.",
          "A balanced two-factor discussion with a clearly justified personal judgement.",
          "A list of practical suggestions to be approved by a director."
        ],
        "answer": 1,
        "why": "The model uses introduction, two main-body paragraphs and a conclusion.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "ANALYSE THE MODEL",
        "prompt": "In this model essay, which idea explains how advertising can influence people's appearance choices?",
        "options": [
          "Advertising appears only in magazines, so its influence is limited.",
          "Idealised images appear repeatedly and may make unrealistic beauty standards seem normal.",
          "People only change their appearance because they want more friends."
        ],
        "answer": 1,
        "why": "Repeated exposure to idealised images helps explain how advertising can shape perceptions of normal appearance.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "PARAPHRASE",
        "prompt": "Which paraphrase best preserves 'Advertisements can influence teenagers' ideas of a normal appearance'?",
        "options": [
          "Teenagers are unable to distinguish advertisements from reality.",
          "The images promoted in advertising may shape adolescents' expectations of how they should look.",
          "Appearance is irrelevant to teenagers who watch advertisements."
        ],
        "answer": 1,
        "why": "The paraphrase preserves both the influence of advertising and the idea of expectations while changing vocabulary and structure.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "ARGUMENT DEVELOPMENT",
        "prompt": "Which sentence is a valid reason, rather than an unsupported assertion?",
        "options": [
          "Advertising is clearly the worst influence.",
          "Because idealised images are repeated across media, they can gradually shape perceptions of normal appearance.",
          "Everyone knows appearance is more important than anything else."
        ],
        "answer": 1,
        "why": "A reason explains the mechanism behind a claim.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "LINKING DEVICES",
        "prompt": "Which connector would introduce an opposing view?",
        "options": [
          "What is more",
          "Nonetheless",
          "Consequently"
        ],
        "answer": 1,
        "why": "Nonetheless adds a concession or contrary argument.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "YOUR JUDGEMENT",
        "prompt": "Which sentence makes the essay’s required comparison explicit?",
        "options": [
          "Both advertising and social status affect how people look.",
          "Although social pressure is influential, I believe repeated advertising has a more pervasive impact.",
          "There are certainly two sides to this matter."
        ],
        "answer": 1,
        "why": "The conclusion must establish which factor matters more and why.",
        "context": ""
      },
      {
        "type": "fill",
        "tag": "PRACTISE THE EXPRESSION",
        "prompt": "Complete the concluding linker.",
        "prefix": "Taking everything into",
        "suffix": "I believe advertising plays the larger role.",
        "expected": "consideration,",
        "hint": "A noun meaning careful thought, followed by a comma.",
        "why": "Taking everything into consideration, introduces a reasoned conclusion.",
        "accept": []
      }
    ],
    "order": [
      "The pressure to modify one's appearance is shaped by several social influences.",
      "Advertising frequently promotes idealised images that are difficult to achieve.",
      "Social standing may also play a role, although close relationships often depend on other qualities.",
      "Ultimately, the constant visibility of advertising seems to exert the broader influence."
    ],
    "orderWhy": "Present the topic, develop two factors and end with an explicit comparative judgement.",
    "taskTitle": "Why do people go to extremes with their looks?",
    "task": "After a class lecture about factors behind extreme changes to appearance, your tutor asks for an opinion essay.",
    "requirements": [
      "Discuss two factors, such as advertising, social status or professional pressure.",
      "Develop each factor with reasons or examples.",
      "Explain clearly which factor you consider most influential."
    ],
    "words": "220–260",
    "bank": [
      "One significant factor is …",
      "It could be argued that …",
      "For instance, …",
      "Nonetheless, …",
      "In my view, …",
      "Taking everything into consideration, …"
    ],
    "checks": [
      "I discuss exactly two selected factors.",
      "The ideas from the discussion are paraphrased.",
      "Each paragraph contains an explanation or example.",
      "I explicitly state which factor matters more.",
      "My conclusion follows logically from the discussion."
    ]
  },
  {
    "id": "report",
    "code": "5F",
    "name": "Report",
    "subtitle": "Evaluate evidence, recommend action.",
    "type": "Fact-based professional writing",
    "pages": "86–89",
    "accent": "#2E9F95",
    "pale": "#E7F7F2",
    "symbol": "▤",
    "intro": "The model evaluates neighbourhood improvements. The book’s final task asks for a report on homelessness, its causes and possible solutions.",
    "reader": "Council member / committee chair",
    "purpose": "Describe findings and suggest practical action",
    "register": "Formal, factual",
    "coach": "Make clear which claims are observed facts and which are recommendations. Headings, passive structures and concise assessment help the reader.",
    "outline": [
      "To / From / Subject + purpose",
      "Describe the situation or findings",
      "Explain impact and shortcomings",
      "Recommend realistic measures"
    ],
    "tasks": [
      {
        "type": "choice",
        "tag": "UNDERSTAND THE RUBRIC",
        "prompt": "What does the council representative want from the report?",
        "options": [
          "A personal narrative of someone who lost their home.",
          "An evidence-based overview of the issue, its causes and possible solutions.",
          "A balanced essay arguing whether homelessness is acceptable."
        ],
        "answer": 1,
        "why": "The final 5F task asks you to examine causes, consequences and responses.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "STRUCTURE & REGISTER",
        "prompt": "Which feature would most help a busy committee member?",
        "options": [
          "Descriptive fictional dialogue.",
          "Clear subheadings that separate findings and recommendations.",
          "A long introduction expressing personal feelings."
        ],
        "answer": 1,
        "why": "Reports are designed to communicate findings clearly and quickly.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "MODEL ANALYSIS",
        "prompt": "The model report explains the problems faced by people experiencing homelessness and then suggests solutions. Why is this effective?",
        "options": [
          "The recommendations respond to the findings described earlier.",
          "It allows the writer to avoid discussing any causes.",
          "A report should always begin with a personal anecdote."
        ],
        "answer": 0,
        "why": "A well-organised report connects its recommendations to the problems and evidence it has presented.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "FORMAL STYLE",
        "prompt": "Which expression is the most precise replacement for 'The situation got bad very fast'?",
        "options": [
          "The situation went downhill really quickly.",
          "There was a rapid deterioration in conditions.",
          "Things turned out rather unfortunate."
        ],
        "answer": 1,
        "why": "Rapid deterioration is concise and suitably formal.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "CAUSAL LOGIC",
        "prompt": "Which is the strongest link between a cause and a consequence of homelessness?",
        "options": [
          "Unemployment causes different issues.",
          "A prolonged loss of income may lead to missed housing payments and a greater risk of eviction.",
          "Housing can sometimes be expensive and difficult."
        ],
        "answer": 1,
        "why": "A report explains mechanisms rather than merely juxtaposing ideas.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "SUGGESTIONS",
        "prompt": "Which recommendation is both specific and actionable?",
        "options": [
          "The government should completely end poverty.",
          "More ought to be done at some point.",
          "The council could expand temporary accommodation and offer targeted employment support."
        ],
        "answer": 2,
        "why": "A feasible recommendation identifies what should change and who could act.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "TEXT ORGANISATION",
        "prompt": "Which heading belongs to a section discussing interventions rather than causes?",
        "options": [
          "Possible solutions",
          "Current trends",
          "Background information"
        ],
        "answer": 0,
        "why": "Possible solutions signals that the paragraph focuses on proposed action.",
        "context": ""
      },
      {
        "type": "fill",
        "tag": "PRACTISE THE EXPRESSION",
        "prompt": "Complete the report recommendation.",
        "prefix": "It would be",
        "suffix": "to expand access to temporary accommodation.",
        "expected": "advisable",
        "hint": "An adjective meaning sensible or recommended.",
        "why": "It would be advisable to … is an appropriately cautious formal recommendation.",
        "accept": []
      }
    ],
    "order": [
      "The purpose of this report is to examine homelessness in the community and suggest responses.",
      "A shortage of affordable housing and insecure employment are key contributing factors.",
      "These pressures can lead to eviction and make it harder to return to stable housing.",
      "The council should therefore consider expanding support services and access to temporary accommodation."
    ],
    "orderWhy": "A report is coherent when its recommendations follow directly from the findings.",
    "taskTitle": "Homelessness in the community",
    "task": "You volunteer with an organisation supporting people experiencing homelessness. A member of the town council has requested a report.",
    "requirements": [
      "Discuss plausible causes and their consequences.",
      "Explain which existing gaps in support need attention.",
      "Recommend realistic measures and justify them."
    ],
    "words": "220–260",
    "bank": [
      "The purpose of this report is to assess …",
      "Several measures have been introduced …",
      "Despite these efforts, …",
      "A major concern relates to …",
      "It would be advisable to …",
      "On the whole, …"
    ],
    "checks": [
      "My report uses informative section headings.",
      "I identify causes and consequences without inventing statistics.",
      "My recommendations are linked to findings.",
      "I use formal, factual language.",
      "The conclusion offers a concise overall assessment."
    ]
  },
  {
    "id": "essay",
    "code": "6F",
    "name": "For & against essay",
    "subtitle": "Argue both sides before concluding.",
    "type": "Advantages and disadvantages essay",
    "pages": "104–107",
    "accent": "#8062BA",
    "pale": "#F0EBFC",
    "symbol": "⇄",
    "intro": "The 6F model considers the benefits and drawbacks of online banking; the final textbook task transfers those skills to online shopping.",
    "reader": "Teacher",
    "purpose": "Discuss pros and cons objectively",
    "register": "Formal and balanced",
    "coach": "Important: place arguments FOR and AGAINST in separate paragraphs. Each claim needs a justification or example. Reserve a measured final position for the conclusion.",
    "outline": [
      "Neutral opening on the issue",
      "Advantages + supporting evidence",
      "Disadvantages + supporting evidence",
      "Summary + measured conclusion"
    ],
    "tasks": [
      {
        "type": "choice",
        "tag": "UNDERSTAND THE TASK",
        "prompt": "How should arguments for and against online shopping be organised?",
        "options": [
          "Alternate one advantage and one drawback in every sentence.",
          "Group advantages and disadvantages in separate main-body paragraphs.",
          "Devote the first paragraph to personal experience and the second to recommendations."
        ],
        "answer": 1,
        "why": "For-and-against essays keep the two sides in separate body paragraphs, even when the final writing topic is online shopping.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "REGISTER",
        "prompt": "Which sentence is most suitable for the introduction to an essay about online shopping?",
        "options": [
          "Online shopping is obviously perfect and anyone who disagrees is wrong.",
          "The growth of online shopping has raised questions about convenience and possible drawbacks.",
          "I'm going to tell you why buying things online is a terrible idea."
        ],
        "answer": 1,
        "why": "A for-and-against essay begins with a balanced introduction that presents the issue without prejudging the conclusion.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "MODEL ANALYSIS",
        "prompt": "Which example best supports the argument that online banking saves time?",
        "options": [
          "Users can carry out transactions from home rather than queue at a branch.",
          "Some users worry that their data could be stolen.",
          "Customers sometimes prefer discussing complex matters face to face."
        ],
        "answer": 0,
        "why": "Time saved is directly supported by the possibility of remote transactions.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "MODEL ANALYSIS",
        "prompt": "Which explanation supports the disadvantage of security risks?",
        "options": [
          "Accounts can be accessed at any time.",
          "Bank staff are usually friendly.",
          "A compromised password may enable unauthorised access and financial fraud."
        ],
        "answer": 2,
        "why": "This justification explains the mechanism behind a security concern.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "MODEL ANALYSIS",
        "prompt": "What is the function of a topic sentence such as 'Nevertheless, digital banking has its limitations'?",
        "options": [
          "It closes the essay with a final recommendation.",
          "It introduces the paragraph presenting drawbacks.",
          "It develops a supporting example for convenience."
        ],
        "answer": 1,
        "why": "The topic sentence signals the focus of a new paragraph.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "LINKING ARGUMENTS",
        "prompt": "Which transition best begins the paragraph on disadvantages?",
        "options": [
          "On the other hand,",
          "For instance,",
          "As a consequence,"
        ],
        "answer": 0,
        "why": "On the other hand marks a shift to the opposing side; the others introduce examples or results.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "JUSTIFICATION",
        "prompt": "Complete the reasoning: online banking is accessible around the clock. Which continuation is strongest?",
        "options": [
          "This means that customers can manage accounts outside normal branch hours.",
          "Therefore, most bank branches will certainly close.",
          "Consequently, banking services are always free."
        ],
        "answer": 0,
        "why": "The consequence follows directly from 24-hour access and avoids unsupported predictions.",
        "context": ""
      },
      {
        "type": "fill",
        "tag": "PRACTISE THE LINKER",
        "prompt": "Complete the conclusion.",
        "prefix": "All things",
        "suffix": "the convenience may outweigh the risks for careful users.",
        "expected": "considered,",
        "hint": "One participle meaning taken into account, followed by a comma.",
        "why": "All things considered, summarises a balanced evaluation without exaggeration.",
        "accept": []
      }
    ],
    "order": [
      "Digital shopping has altered how people purchase everyday goods.",
      "One major advantage is the possibility of comparing prices across many sellers within minutes.",
      "On the other hand, buyers cannot always inspect items before paying, and delivery costs may be substantial.",
      "To conclude, while online shopping offers flexibility, consumers should weigh convenience against these limitations."
    ],
    "orderWhy": "6F uses a neutral introduction, a distinct advantages paragraph, a distinct disadvantages paragraph and a restrained conclusion.",
    "taskTitle": "Online shopping: pros and cons",
    "task": "Following a class discussion, your teacher asks for a for-and-against essay evaluating online shopping.",
    "requirements": [
      "Present at least two advantages with supporting examples.",
      "Present at least two disadvantages in a separate paragraph.",
      "Conclude by weighing both sides without introducing new arguments."
    ],
    "words": "220–260",
    "bank": [
      "One of the main advantages of …",
      "For instance, …",
      "Moreover, …",
      "On the other hand, …",
      "A further common criticism of …",
      "All things considered, …"
    ],
    "checks": [
      "I introduce the issue without stating a strong opinion.",
      "Advantages and disadvantages are kept in separate paragraphs.",
      "Each claim includes a relevant justification.",
      "My linking words accurately signal the logical relationship.",
      "My conclusion weighs both sides fairly."
    ]
  },
  {
    "id": "narrative",
    "code": "7F",
    "name": "Narrative",
    "subtitle": "Make a story vivid and coherent.",
    "type": "Descriptive storytelling",
    "pages": "122–125",
    "accent": "#6294A3",
    "pale": "#E8F4F7",
    "symbol": "✳",
    "intro": "The model describes a frightening experience inside a cave. The final writing challenge begins with a sudden thunderstorm.",
    "reader": "School magazine readers",
    "purpose": "Narrate a frightening personal experience",
    "register": "Engaging, descriptive",
    "coach": "Create atmosphere using specific senses, vary past tenses, introduce tension and resolve it. Advanced structures such as inversion should be used sparingly and accurately.",
    "outline": [
      "Set the scene",
      "Introduce danger and tension",
      "Describe a turning point",
      "Resolve events and reflect"
    ],
    "tasks": [
      {
        "type": "choice",
        "tag": "UNDERSTAND THE TASK",
        "prompt": "Which narrative viewpoint is expected for a personal frightening experience?",
        "options": [
          "First person, as the person who experienced it.",
          "Second person, giving readers instructions.",
          "An impersonal report of factual findings."
        ],
        "answer": 0,
        "why": "The original 7F rubric places the narrator at the centre of the frightening experience.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "TENSE CHOICE",
        "prompt": "Which tense sequence provides a clear background followed by a sudden event?",
        "options": [
          "I walk through the cave when the lights disappeared.",
          "I had been exploring for half an hour when the lights suddenly went out.",
          "I will have explored the cave when it went dark."
        ],
        "answer": 1,
        "why": "Past perfect continuous establishes an ongoing earlier action; past simple introduces a new event.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "MODEL ANALYSIS",
        "prompt": "Why are details such as dark clouds, distant voices and heavy rain effective in a narrative?",
        "options": [
          "They list irrelevant facts that distract from the plot.",
          "They engage the senses and help readers imagine the danger.",
          "They prove that the narrator already knew what would happen."
        ],
        "answer": 1,
        "why": "Visual, auditory and tactile details bring the scene to life and build tension.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "DESCRIPTIVE STYLE",
        "prompt": "Which expression conveys anxiety most vividly?",
        "options": [
          "I experienced a less-than-optimal emotional state.",
          "I felt quite uncomfortable about the situation.",
          "My heart was pounding as the narrow passage disappeared into darkness."
        ],
        "answer": 2,
        "why": "A specific physical reaction and setting create convincing tension.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "SUSPENSE",
        "prompt": "Which sentence creates the strongest turning point?",
        "options": [
          "Everything continued as expected.",
          "Just as I turned back, I heard someone whisper my name.",
          "The cave had been visited by many tourists."
        ],
        "answer": 1,
        "why": "An unexpected event changes the scene and builds suspense.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "INVERSION",
        "prompt": "Which sentence uses inversion correctly?",
        "options": [
          "Not until the guide returned did I realise how far we had wandered.",
          "Not until the guide returned I realised how far we had wandered.",
          "Not until did the guide return I realised how far we had wandered."
        ],
        "answer": 0,
        "why": "Negative-fronted Not until requires auxiliary–subject inversion in the main clause.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "ENDING",
        "prompt": "Which ending offers a satisfying resolution?",
        "options": [
          "That was the end of the experience, and everything happened.",
          "I finally recognised the search team's voices and stepped into the cold night air, shaking with relief.",
          "Therefore, it is recommended that future visitors arrive earlier."
        ],
        "answer": 1,
        "why": "The ending resolves the problem and conveys the narrator’s feelings.",
        "context": ""
      },
      {
        "type": "fill",
        "tag": "PRACTISE A LITERARY LINKER",
        "prompt": "Complete the inverted structure.",
        "prefix": "No sooner had we reached shelter",
        "suffix": "the rain began to fall in torrents.",
        "expected": "than",
        "hint": "One subordinating word introducing the second event.",
        "why": "No sooner had … than … is a C1 structure for two closely connected past events.",
        "accept": []
      }
    ],
    "order": [
      "By late afternoon, dark clouds had gathered above the mountains, but I kept walking.",
      "Without warning, a thunderclap shook the valley and I realised I had lost the path.",
      "I followed the faint sound of voices until a group of hikers appeared through the rain.",
      "Exhausted but relieved, I finally reached safety and knew I would never ignore a weather warning again."
    ],
    "orderWhy": "Effective narratives progress through scene setting, danger, a turning point and a clear emotional resolution.",
    "taskTitle": "Caught in a thunderstorm",
    "task": "Write a first-person narrative for a school magazine about becoming stranded outdoors as a thunderstorm approaches.",
    "requirements": [
      "Set the scene and explain why you were there.",
      "Include a frightening development using past tenses and sensory description.",
      "Resolve the situation and describe how you felt afterwards."
    ],
    "words": "220–260",
    "bank": [
      "Little did I know that …",
      "All of a sudden, …",
      "No sooner had … than …",
      "I could barely make out …",
      "To my immense relief, …",
      "Never before had I …"
    ],
    "checks": [
      "My story has a clear opening, turning point and ending.",
      "The past simple, continuous and perfect are used appropriately.",
      "I evoke at least two senses.",
      "My descriptions create tension without excessive adjectives.",
      "My ending resolves the events and reflects on the experience."
    ]
  },
  {
    "id": "review",
    "code": "8F",
    "name": "Review",
    "subtitle": "Make an opinion worth reading.",
    "type": "Cultural evaluation",
    "pages": "140–143",
    "accent": "#C39A4D",
    "pale": "#FFF5DC",
    "symbol": "★",
    "intro": "The book analyses vocabulary for film, book and music reviews and asks students to review a compelling book or a film that made a lasting impression.",
    "reader": "Readers of a cultural website",
    "purpose": "Evaluate and recommend",
    "register": "Semi-formal, engaging",
    "coach": "Do not retell the entire plot. Select concrete evidence for your opinion, include a balanced reservation and say who would appreciate the work.",
    "outline": [
      "Title + concise introduction",
      "Specific strengths with examples",
      "One justified limitation",
      "Overall judgement + target audience"
    ],
    "tasks": [
      {
        "type": "choice",
        "tag": "UNDERSTAND THE TASK",
        "prompt": "What should a review of a memorable film do beyond summarising the plot?",
        "options": [
          "Describe why it was memorable, who might enjoy it and what viewers could take from it.",
          "Give a detailed scene-by-scene retelling and reveal the ending.",
          "Discuss only the production budget."
        ],
        "answer": 0,
        "why": "The 8F task requests evaluation and recommendation, not plot summary alone.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "REGISTER",
        "prompt": "Which register works best for a culture website review?",
        "options": [
          "Semi-formal and vivid, with clear evaluative language.",
          "Highly bureaucratic and impersonal.",
          "Private text-message slang with little explanation."
        ],
        "answer": 0,
        "why": "Reviews invite and engage readers while still supporting judgements.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "MODEL ANALYSIS",
        "prompt": "Which term most accurately describes a narrative that holds the reader's attention intensely?",
        "options": [
          "Gripping",
          "Insignificant",
          "Conventional"
        ],
        "answer": 0,
        "why": "Gripping means compelling and difficult to stop reading or watching.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "EVALUATE A STRENGTH",
        "prompt": "Which sentence best supports the claim that a film is thought-provoking?",
        "options": [
          "The film is widely regarded as a fantastic success.",
          "Every scene is good and the film has an excellent cast.",
          "By showing the impact of ambition on relationships, it encourages viewers to reconsider their own priorities."
        ],
        "answer": 2,
        "why": "A precise reference to the film's themes and their impact offers evidence for the evaluation.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "BALANCE YOUR ASSESSMENT",
        "prompt": "Which criticism sounds perceptive rather than dismissive?",
        "options": [
          "The film was rubbish.",
          "Although the performances are convincing, several scenes slow the pace unnecessarily.",
          "I personally dislike everything about this genre."
        ],
        "answer": 1,
        "why": "A nuanced review identifies a weakness without rejecting the entire work.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "PRECISE VOCABULARY",
        "prompt": "Choose the stronger C1 alternative to 'very moving'.",
        "options": [
          "Poignant",
          "Endurable",
          "Uneventful"
        ],
        "answer": 0,
        "why": "Poignant conveys powerful emotional resonance concisely.",
        "context": ""
      },
      {
        "type": "choice",
        "tag": "RECOMMENDATION",
        "prompt": "Which closing sentence best identifies the intended audience?",
        "options": [
          "Everyone in the world should see this.",
          "You really have to watch it because it is good.",
          "It is particularly rewarding for viewers who appreciate character-driven drama and understated performances."
        ],
        "answer": 2,
        "why": "A credible recommendation identifies the type of audience likely to respond positively.",
        "context": ""
      },
      {
        "type": "fill",
        "tag": "PRACTISE THE EXPRESSION",
        "prompt": "Complete the balanced evaluation.",
        "prefix": "It is not without",
        "suffix": "but the strengths outweigh its occasional pacing problems.",
        "expected": "its flaws,",
        "hint": "Two words, starting with its.",
        "why": "It is not without its flaws is a useful concession in a balanced review.",
        "accept": []
      }
    ],
    "order": [
      "The film follows an aspiring musician whose ambitions test her closest relationships.",
      "One of its most impressive features is the understated lead performance.",
      "Admittedly, the second act loses momentum and the final twist feels slightly contrived.",
      "Nevertheless, this is a rewarding film for viewers who enjoy intimate, character-led drama."
    ],
    "orderWhy": "A review gives context, supports a positive assessment, acknowledges limitations and ends with an audience-specific recommendation.",
    "taskTitle": "A film that stayed with you",
    "task": "A film website invites reviews of films that made a lasting impression on viewers. Write an engaging review.",
    "requirements": [
      "Introduce the film and give only essential plot context.",
      "Explain what impressed you and discuss at least one limitation.",
      "Recommend it to a particular audience and say what they might learn or appreciate."
    ],
    "words": "220–260",
    "bank": [
      "The plot centres around …",
      "One of the strongest aspects is …",
      "The performance is genuinely gripping.",
      "However, it is not without its flaws.",
      "What makes it particularly memorable is …",
      "It will appeal to viewers who …"
    ],
    "checks": [
      "My introduction gives basic context without spoilers.",
      "I evaluate specific features, not only the plot.",
      "My adjectives and adverbs are precise and natural.",
      "I acknowledge a limitation with justification.",
      "My final recommendation identifies an audience."
    ]
  }
];
