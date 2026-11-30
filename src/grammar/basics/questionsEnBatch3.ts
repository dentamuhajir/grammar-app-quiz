import type { BasicsQuestionEn } from "./questionsEnTypes";

export const BASICS_QUESTIONS_EN_BATCH_3: Record<string, BasicsQuestionEn> = {
  // ===== Noun Clauses (19) =====
  "ext-noun-how-much": {
    rule: "How + adjective/adverb in a Noun Clause",
    hint: "“Cost” refers to an amount of money (uncountable).",
    explanation: "Use “how much” to ask about or express an amount of money or cost (“how much the project cost”).",
  },
  "ext-noun-subject-that": {
    rule: "That-clause as sentence subject",
    hint: "The clause after the blank is already complete (she completed the marathon) and serves as a fact acting as the sentence subject.",
    explanation: "Use “That” at the beginning of a sentence to introduce a complete fact as the subject (“That she completed... amazed everyone”). “That” cannot be omitted when it starts a subject clause.",
  },
  "ext-noun-what": {
    rule: "What clause",
    hint: "This clause refers to the thing being meant.",
    explanation: "“What you mean” means “the thing that you mean” and serves as the object of “understand”.",
  },
  "ext-noun-what-subject": {
    rule: "What-clause as sentence subject",
    hint: "The verb “need” has no object yet; this part means “the thing that we need right now”.",
    explanation: "Use “What” (= the thing that) when the word also serves as the object of the verb inside the noun clause (“What we need...”). “That” cannot be used here because “need” requires an object.",
  },
  "ext-noun-whatever": {
    rule: "Whatever · anything that",
    hint: "Means “anything that you like”.",
    explanation: "“Whatever you like” (or “whichever” for a choice from a limited menu) functions as a noun clause object of the verb “order”.",
  },
  "ext-noun-when-train": {
    rule: "Word order in a Noun Clause",
    hint: "The main question is already in “Do you know...”, so the embedded clause uses statement word order (Subject + Verb).",
    explanation: "In an embedded question (noun clause), do not invert again: use “the train leaves”, not “does the train leave”.",
  },
  "ext-noun-where": {
    rule: "Indirect question",
    hint: "After where, use statement word order.",
    explanation: "A noun clause uses statement word order (“she lives”), without direct-question inversion.",
  },
  "ext-noun-whether": {
    rule: "Whether",
    hint: "This part introduces two possibilities.",
    explanation: "“Whether” introduces the choice between two possibilities: the shop being open or closed.",
  },
  "ext-noun-whether-infinitive": {
    rule: "Whether + to-infinitive",
    hint: "Followed directly by a to-infinitive (“to accept”).",
    explanation: "Before a to-infinitive (“to accept”), always use “whether” (“whether to accept”), never “if to accept”.",
  },
  "ext-noun-whether-preposition": {
    rule: "Whether after a preposition (not if)",
    hint: "Notice the preposition “on” right before the blank.",
    explanation: "After a preposition (“depends on”), only “whether” can introduce a noun clause (never “depends on if”).",
  },
  "ext-noun-whoever": {
    rule: "Whoever · anyone who (subject)",
    hint: "This word serves as the subject of the singular verb “finishes”.",
    explanation: "Use “Whoever” (= anyone who) because it functions as the subject of the verb “finishes” inside the noun clause.",
  },
  "topic-nounClauses-indicative-suggest": {
    rule: "Advanced · suggest showing evidence",
    context: "The evidence points to a state believed to be true; there is no request or suggestion.",
    hint: "Suggests means indicating evidence here, not recommending an action.",
    explanation: "When “suggest” means pointing to evidence, the that-clause reports a state: “he is innocent”. Subjunctive “be” is not needed.",
  },
  "topic-nounClauses-mandative-be": {
    rule: "Advanced · subjunctive be",
    cue: "be · necessity",
    hint: "In the subjunctive, be stays in its base form for all subjects.",
    explanation: "Use “be” for the subjunctive after “essential that”. “Should be” is also accepted to express necessity here.",
  },
  "topic-nounClauses-mandative-demand": {
    rule: "Advanced · demand + that-clause",
    hint: "This clause states the action demanded by the passengers.",
    explanation: "“Demanded that” takes the base verb (V1) “provide” in the subjunctive. “Should provide” is also accepted for this demand.",
  },
  "topic-nounClauses-mandative-go": {
    rule: "Advanced · mandative subjunctive",
    context: "The speaker is suggesting that he leave earlier.",
    cue: "go · suggestion",
    hint: "This that-clause expresses a suggested action, not a habitual fact about “he”.",
    explanation: "The subjunctive uses the base verb (V1) “go” even with the subject “he”. “Should go” conveys the same suggestion and is also accepted.",
  },
  "topic-nounClauses-mandative-negative": {
    rule: "Advanced · negative subjunctive",
    context: "They suggested that he not be late.",
    cue: "be · negative",
    hint: "Negation in the subjunctive comes right before V1, without do/does.",
    explanation: "Use “not be” or “should not be” for a negative recommendation. “Does not be” is incorrect.",
  },
  "topic-nounClauses-mandative-passive": {
    rule: "Advanced · passive subjunctive",
    hint: "The report receives the action. The subjunctive uses base “be” followed by V3.",
    explanation: "“Be checked” combines the subjunctive and passive voice. “Should be checked” is also accepted for this request.",
  },
  "topic-nounClauses-mandative-past": {
    rule: "Advanced · past reporting verb",
    context: "The manager demanded that Maya leave immediately; this is not a claim that she already left.",
    cue: "leave · demand",
    hint: "Insisted expresses a demand. The past tense of the main verb does not change the subjunctive V1.",
    explanation: "For a demand, use “leave” or “should leave”. Past-tense “insisted” does not require “left” in a subjunctive clause.",
  },
  "topic-nounClauses-mandative-third": {
    rule: "Advanced · base V1 without -s",
    hint: "Every student is singular, but the required pattern is the subjunctive for a recommendation.",
    explanation: "The subjunctive stays “have”, not “has”. “Should have” is also accepted; “have” here means possessing a copy.",
  },

  // ===== Participles (15) =====
  "ext-part-active": {
    rule: "Reduced active clause",
    hint: "The woman is performing the action of standing.",
    explanation: "“Standing near the door” modifies “woman” and can be expanded to “who is standing near the door”.",
  },
  "ext-part-active-product": {
    rule: "Reduced relative clause · active (V-ing)",
    hint: "The passengers are doing the traveling (= Passengers who are traveling to Bali).",
    explanation: "Use the V-ing form “traveling” to reduce the active relative clause “who are traveling”.",
  },
  "ext-part-adv-negative": {
    rule: "Negative participle clause · Not + V-ing",
    hint: "For a negative participle clause (= Because he did not know), place “Not” right at the front before V-ing.",
    explanation: "A negative participle clause is formed with “Not + V-ing” at the start of the phrase: “Not knowing what to do next”.",
  },
  "ext-part-adv-passive-front": {
    rule: "Fronted passive participle clause (V3)",
    hint: "The main-clause subject is “the historic library”, which was built (passive: Although/Because it was built in 1920).",
    explanation: "Because the subject “the historic library” receives the action (was built in 1920), use the past participle (V3) “Built”.",
  },
  "ext-part-adv-reason": {
    rule: "Participle clause · reason (fronted V-ing)",
    hint: "Maya was feeling tired (active: because she felt tired).",
    explanation: "“Feeling tired” is a participle clause reducing the reason clause “Because she felt tired”.",
  },
  "ext-part-adv-time": {
    rule: "Participle clause · simultaneous actions",
    hint: "The subject “I” was walking down the street when meeting the friend (= While I was walking).",
    explanation: "Use the present participle “Walking” at the start of the sentence for an active action happening at the same time as the main clause.",
  },
  "ext-part-meaning": {
    rule: "Passive meaning",
    hint: "The documents receive the action from the manager.",
    explanation: "“Signed by the manager” expresses that the documents were signed by the manager.",
  },
  "ext-part-passive": {
    rule: "Reduced passive clause",
    hint: "The package received the action of being sent.",
    explanation: "“Sent yesterday” modifies “package” and can be expanded to “that was sent yesterday”.",
  },
  "ext-part-passive-product": {
    rule: "Reduced relative clause · passive (V3)",
    hint: "The products are bought online (= Products that are purchased online).",
    explanation: "Because “Products” receives the action of purchasing (passive), use the past participle (V3) “purchased”.",
  },
  "ext-part-perfect-having": {
    rule: "Perfect participle · Having + V3 (completed earlier)",
    hint: "Emphasizes that all assignments were completed BEFORE she turned off her laptop (= After she had finished).",
    explanation: "Use the perfect participle “Having + V3” (“Having finished”) to emphasize that one action was completed before the main action began.",
  },
  "ext-part-perfect-passive": {
    rule: "Perfect passive participle · Having been + V3",
    hint: "The fishermen were warned by someone else (passive + happened earlier: After they had been warned).",
    explanation: "For a passive action completed before the main clause, use “Having been + V3” (“Having been warned”).",
  },
  "ext-part-reduced-after": {
    rule: "Reduced time clause · After + V-ing",
    hint: "After the conjunction/preposition “After” without a subject, use the active V-ing form.",
    explanation: "When both clauses share the same subject (“she”), “After she graduated” can be reduced to “After graduating”.",
  },
  "ext-part-reduced-while": {
    rule: "Reduced adverbial clause · While + V-ing",
    hint: "Followed by a V-ing participle (“crossing”), not a plain noun phrase.",
    explanation: "The time clause “While you are crossing” can be reduced to “while crossing”. (“During” is only followed by a noun phrase, such as “during the flight”.)",
  },
  "ext-part-stored-cool": {
    rule: "Conditional/Passive participle · If/When + V3",
    hint: "The subject is “these coffee beans” (the beans are kept = passive: If they are kept...).",
    explanation: "“Kept in a cool, dry place” reduces the passive clause “If they are kept...”. Since the coffee beans are kept (not keeping), use V3 “Kept”.",
  },
  "ext-part-with-companion": {
    rule: "With + noun + participle",
    hint: "Her eyes were in a closed state (passive/state: her eyes were closed).",
    explanation: "In the structure “with + object + participle”, use V3 “closed” to describe the state of her eyes (“with her eyes closed”).",
  },

  // ===== Passive Voice (19) =====
  "topic-passiveVoice-agent": {
    rule: "Basic · by + agent",
    hint: "Maya is the person who performed the action of writing.",
    explanation: "Use “by” to introduce the agent who performs the action in the passive voice: “written by Maya”.",
  },
  "topic-passiveVoice-continuous": {
    rule: "Intermediate · continuous passive",
    hint: "The action is happening right now and the road receives it.",
    explanation: "The Present Continuous passive uses is/are being + V3. Singular “road” takes “is being repaired”.",
  },
  "topic-passiveVoice-future": {
    rule: "Intermediate · future passive",
    hint: "After will, use be before V3.",
    explanation: "The Future Simple passive uses will be + V3. “Tomorrow” gives a future time context: “will be announced”.",
  },
  "topic-passiveVoice-get": {
    rule: "Intermediate · get-passive",
    hint: "Use the past form of get for an event experienced by the subject.",
    explanation: "“Got injured” is a get-passive common in everyday speech. “Got” shows a change of state in the past.",
  },
  "topic-passiveVoice-instrument": {
    rule: "Basic · instrument of an action",
    hint: "Scissors are a tool, not an agent deciding to perform the action.",
    explanation: "“With” introduces the instrument or tool used. “By” normally introduces the agent performing the action.",
  },
  "topic-passiveVoice-modal": {
    rule: "Intermediate · modal passive",
    hint: "A modal is followed by base be, then V3 of the action verb.",
    explanation: "The modal passive uses “must be signed”. “Must” is already in the sentence, so fill the blank with “be signed”.",
  },
  "topic-passiveVoice-negative": {
    rule: "Basic · passive negation",
    cue: "send · Past Simple passive · negative",
    hint: "Put not after past be, then use the V3 form of send.",
    explanation: "Use “was not sent” or “wasn't sent”. Do not use “did not sent” in this passive pattern.",
  },
  "topic-passiveVoice-no-agent": {
    rule: "Basic · omitting the agent",
    hint: "The agent is unknown. Do not add by without an agent.",
    explanation: "“My wallet was stolen last night” is already complete. When the agent is omitted, omit the “by + agent” phrase as well; type -.",
  },
  "topic-passiveVoice-past": {
    rule: "Basic · Past Simple passive",
    hint: "The bridge received the action of building in the past.",
    explanation: "The Past Simple passive uses was/were + V3. “Bridge” is singular and the V3 of “build” is “built”.",
  },
  "topic-passiveVoice-perfect": {
    rule: "Intermediate · perfect passive",
    hint: "The perfect passive requires been before V3 of the action verb.",
    explanation: "The Present Perfect passive uses has/have been + V3. Singular “report” takes “has been checked”.",
  },
  "topic-passiveVoice-plural": {
    rule: "Basic · agreement in passive voice",
    hint: "Match be to rooms, which receives the action, not to the people cleaning.",
    explanation: "Plural “rooms” takes “are”. The action verb stays in V3 “cleaned”: “are cleaned”.",
  },
  "topic-passiveVoice-present": {
    rule: "Basic · be + V3",
    hint: "English receives the action of teaching. Choose the matching be and V3.",
    explanation: "The Present Simple passive uses is/are + V3. Singular “English” and V3 of “teach” (“taught”) give “is taught”.",
  },
  "topic-passiveVoice-question": {
    rule: "Basic · passive questions",
    hint: "The auxiliary verb in the question agrees with plural documents.",
    explanation: "A Past Simple passive question places “were” before a plural subject: “Were the documents signed yesterday?”",
  },
  "topic-passiveVoice-report-earlier": {
    rule: "Advanced · event before the report",
    context: "People now believe that he left the country yesterday.",
    hint: "His departure happened before the belief being reported now.",
    explanation: "The perfect infinitive “to have + V3” marks an earlier event: “is believed to have left”.",
  },
  "topic-passiveVoice-report-it": {
    rule: "Advanced · reporting passive with it",
    hint: "It is an introductory dummy subject. The reported statement appears in the that-clause.",
    explanation: "Use “It is said that …” to report what people say without naming who says it.",
  },
  "topic-passiveVoice-report-ongoing": {
    rule: "Advanced · ongoing action in reporting passive",
    hint: "The activity is thought to be in progress right now.",
    explanation: "“Is thought to be working” uses the continuous infinitive for an activity happening at the time of the belief.",
  },
  "topic-passiveVoice-report-person": {
    rule: "Advanced · personal reporting passive",
    context: "People believe that Maya currently lives abroad.",
    hint: "Maya's living abroad is considered true at the same time as the present belief.",
    explanation: "Use “is believed to live” for a state simultaneous with the belief. Do not write “is believed that Maya live”.",
  },
  "topic-passiveVoice-report-received": {
    rule: "Advanced · perfect passive infinitive",
    context: "The inspection has already taken place. People now believe the documents were destroyed before that inspection.",
    hint: "The documents received the action, and that action happened before the reference time.",
    explanation: "“To have been destroyed” combines perfect and passive: the documents are believed to have been destroyed earlier.",
  },
  "topic-passiveVoice-transitive": {
    rule: "Basic · verbs that can be passivized",
    hint: "Arrive does not take a direct object that can become a passive subject.",
    explanation: "“Arrive” is intransitive in this pattern. Use “The parcel arrived”, not “was arrived”.",
  },

  // ===== Phrasal Verbs (21) =====
  "ext-phrasal-break-down": {
    rule: "Intransitive phrasal verb · break down (stop working)",
    hint: "A vehicle engine or machine stops working on the road.",
    explanation: "For a machine or vehicle that stops working, use “break down” (past: “broke down”).",
  },
  "ext-phrasal-bring-up": {
    rule: "Phrasal verb · bring up (mention a topic / raise a child)",
    hint: "Start talking about or introduce a topic in a discussion.",
    explanation: "“Bring up” means to mention or introduce a topic in conversation (or to raise a child).",
  },
  "ext-phrasal-call-off": {
    rule: "Phrasal verb · call off (cancel)",
    hint: "The match was canceled completely.",
    explanation: "“Call off” means to cancel something that was already scheduled.",
  },
  "ext-phrasal-come-up-with": {
    rule: "Three-word phrasal verb · come up with (think of an idea/solution)",
    hint: "Think of or produce an idea or solution.",
    explanation: "“Come up with” (past: “came up with”) means to think of and produce an idea, plan, or solution.",
  },
  "ext-phrasal-cut-down-on": {
    rule: "Three-word phrasal verb · cut down on (reduce)",
    hint: "Reduce the amount of something consumed for health reasons.",
    explanation: "“Cut down on” means to reduce the consumption or use of something.",
  },
  "ext-phrasal-get-along": {
    rule: "Three-word phrasal verb · get along with (have a good relationship)",
    hint: "Have a friendly, harmonious relationship with coworkers.",
    explanation: "“Get along with” (or “get on with”) means to have a good, friendly relationship with someone.",
  },
  "ext-phrasal-give-up": {
    rule: "Phrasal verb · give up + V-ing (quit / stop)",
    hint: "Stop doing a bad habit for better health (= quit).",
    explanation: "“Give up” (past: “gave up”) means to quit a habit or stop trying, and is followed by V-ing.",
  },
  "ext-phrasal-look-after": {
    rule: "Inseparable phrasal verb · look after",
    hint: "“Look after” (take care of) is an inseparable phrasal verb and cannot be split by its object.",
    explanation: "“Look after” cannot be separated, so the object always comes after “after”: “look after our cat”.",
  },
  "ext-phrasal-look-forward": {
    rule: "Three-word phrasal verb · look forward to + V-ing",
    hint: "In “look forward to”, the word “to” is a preposition!",
    explanation: "In “look forward to” (eagerly anticipate), “to” is a preposition, so it must be followed by V-ing (“hearing”).",
  },
  "ext-phrasal-look-up": {
    rule: "Phrasal verb · look up (search for information)",
    hint: "“Look up” (search for a word/fact) is a separable phrasal verb; watch the position of the pronoun “it”.",
    explanation: "Use “look it up” (with the pronoun “it” in the middle) to look up information or a word's meaning in a dictionary.",
  },
  "ext-phrasal-put-off": {
    rule: "Phrasal verb · put off (postpone)",
    hint: "The concert was moved to next Saturday (= postpone).",
    explanation: "“Put off” means to postpone an event to a later time.",
  },
  "ext-phrasal-put-up-with": {
    rule: "Three-word phrasal verb · put up with (tolerate)",
    hint: "Means to endure or tolerate an annoyance patiently.",
    explanation: "“Put up with” means to tolerate or endure something unpleasant.",
  },
  "ext-phrasal-set-up": {
    rule: "Phrasal verb · set up (establish / arrange)",
    hint: "Start a company or arrange a system.",
    explanation: "“Set up” means to establish a business or organization, or to arrange equipment or a system.",
  },
  "ext-phrasal-turn-off-pronoun": {
    rule: "Separable phrasal verb · pronoun in the middle",
    hint: "When the object of a separable phrasal verb is a pronoun (it/them), place it between the verb and the particle.",
    explanation: "With the separable phrasal verb “turn down” (lower the volume), the pronoun “it” must go in the middle: “turn it down”.",
  },
  "write-phrasalVerbs-about": {
    rule: "Phrasal Verbs & Everyday Expressions",
    hint: "The departure is going to happen very soon.",
    explanation: "“Be about to” is followed by V1 for an action that is about to happen immediately.",
  },
  "write-phrasalVerbs-ahead": {
    rule: "Phrasal Verbs & Everyday Expressions",
    hint: "The speaker is granting permission to the person asking.",
    explanation: "“Go ahead” means “please proceed” when answering a request for permission.",
  },
  "write-phrasalVerbs-figure": {
    rule: "Phrasal Verbs & Everyday Expressions",
    hint: "Where does the pronoun “it” go when using “figure out”?",
    explanation: "“Figure out” means to find the answer by thinking. The pronoun “it” goes between “figured” and “out”.",
  },
  "write-phrasalVerbs-find": {
    rule: "Phrasal Verbs & Everyday Expressions",
    hint: "Choose the particle meaning to discover information.",
    explanation: "“Find out when the train leaves” means to discover or learn the departure schedule.",
  },
  "write-phrasalVerbs-into": {
    rule: "Phrasal Verbs & Everyday Expressions",
    context: "Maya really loves listening to jazz.",
    hint: "Choose the expression that shows strong interest.",
    explanation: "“Be into” expresses enthusiasm or strong interest in something.",
  },
  "write-phrasalVerbs-run": {
    rule: "Phrasal Verbs & Everyday Expressions",
    hint: "The item whose supply is gone appears right after the blank.",
    explanation: "“Run out of milk” means having no milk left. “Ran” is the past form of “run”.",
  },
  "write-phrasalVerbs-up": {
    rule: "Phrasal Verbs & Everyday Expressions",
    context: "You are asking a friend about their general plans or activities.",
    hint: "Which expression asks what someone is doing or planning to do?",
    explanation: "“What are you up to?” asks what someone is doing or plans to do. “Up for” asks whether someone is willing to do something.",
  },

  // ===== Plurals (34) =====
  "ext-plur-athletics-math": {
    rule: "Academic subjects ending in -ics · singular",
    hint: "Even though it ends in -s, the name of an academic field (Mathematics, Physics, Economics) is one singular subject.",
    explanation: "Academic fields ending in -ics (“Mathematics, Physics, Economics, Linguistics”) are treated as singular nouns (“was” / “is”).",
  },
  "ext-plur-hyphen-modifier": {
    rule: "Numbered compound adjective · always singular",
    hint: "This hyphenated number phrase comes before the noun “break”, so it acts as an adjective!",
    explanation: "When a number + noun is hyphenated to modify another noun (“a fifteen-minute break / a five-star hotel”), the noun must stay SINGULAR without -s.",
  },
  "ext-plur-police": {
    rule: "Always-plural noun · police",
    hint: "In English, “the police” is always treated as a plural noun.",
    explanation: "The noun “police” (like “cattle” and “people”) is always plural and takes a plural verb (“are”). For one individual, use “a police officer”.",
  },
  "ext-plur-scissors-pair": {
    rule: "Paired items (-s) · scissors / trousers / glasses",
    hint: "Objects made of two joined parts (scissors, glasses, trousers, jeans) are always plural unless preceded by “a pair of”.",
    explanation: "“Scissors” is a plural-only noun, so it takes “are”. (With “A pair of scissors”, use singular “is”.)",
  },
  "ext-plur-uncount-furniture": {
    rule: "Uncountable noun · furniture / luggage / equipment",
    hint: "This noun for household items is uncountable in English and takes the singular verb “is”.",
    explanation: "“Furniture” (like luggage, baggage, equipment, information, and advice) is uncountable and never takes -s (there is no word “furnitures”).",
  },
  "ext-plur-uncount-luggage": {
    rule: "Uncountable noun · luggage / baggage",
    hint: "The plural counting unit is already expressed in “pieces of ___”.",
    explanation: "“Luggage” is an uncountable noun. To count it, use “pieces of luggage / bags”, never “luggages”.",
  },
  "foundation-agreement-basket": {
    rule: "Subject–verb agreement",
    hint: "Find the main head noun being discussed, not the noun after of.",
    explanation: "The head noun of the subject is singular “basket”, so it takes “is”.",
  },
  "foundation-agreement-everyone": {
    rule: "Subject–verb agreement",
    hint: "Everyone is a singular subject. Choose the matching form of be.",
    explanation: "“Everyone” is treated as a singular subject, so it takes “is”.",
  },
  "foundation-agreement-students": {
    rule: "Subject–verb agreement",
    hint: "Find the head noun of the subject before choosing the form of be.",
    explanation: "The head noun of the subject is plural “students”, so it takes “are”.",
  },
  "foundation-agreement-works": {
    rule: "Subject–verb agreement",
    hint: "A third-person singular subject needs the matching Present Simple verb form.",
    explanation: "“My sister” is a third-person singular subject, so “work” becomes “works”.",
  },
  "plural-baby-one": {
    rule: "Singular",
    hint: "Look at the number “one” before the blank. Should the noun “baby” stay singular or change to plural?",
    explanation: "“One” means a single item, so use the singular form “baby”.",
  },
  "plural-baby-three": {
    rule: "Plural",
    hint: "Look at the number “three” before the blank. Should the noun “baby” stay singular or change to plural?",
    explanation: "“Three” means more than one. Consonant + y changes to -ies: “babies”.",
  },
  "plural-book-one": {
    rule: "Singular",
    hint: "Look at the number “one” before the blank. Should the noun “book” stay singular or change to plural?",
    explanation: "“One” means a single item, so use the singular form “book”.",
  },
  "plural-book-two": {
    rule: "Plural",
    hint: "Look at the number “two” before the blank. Should the noun “book” stay singular or change to plural?",
    explanation: "“Two” means more than one. Add -s to “book” to form “books”.",
  },
  "plural-box-one": {
    rule: "Singular",
    hint: "Look at the number “one” before the blank. Should the noun “box” stay singular or change to plural?",
    explanation: "“One” means a single item, so use the singular form “box”.",
  },
  "plural-box-two": {
    rule: "Plural",
    hint: "Look at the number “two” before the blank. Should the noun “box” stay singular or change to plural?",
    explanation: "“Two” means more than one. Nouns ending in -x take -es: “boxes”.",
  },
  "plural-bus-one": {
    rule: "Singular",
    hint: "Look at the number “one” before the blank. Should the noun “bus” stay singular or change to plural?",
    explanation: "“One” means a single item, so use the singular form “bus”.",
  },
  "plural-bus-three": {
    rule: "Plural",
    hint: "Look at the number “three” before the blank. Should the noun “bus” stay singular or change to plural?",
    explanation: "“Three” means more than one. This noun ending in -s takes -es: “buses”.",
  },
  "plural-child-one": {
    rule: "Singular",
    hint: "Look at the number “one” before the blank. Should the noun “child” stay singular or change to plural?",
    explanation: "“One” means a single item, so use the singular form “child”.",
  },
  "plural-child-two": {
    rule: "Plural",
    hint: "Look at the number “two” before the blank. Should the noun “child” stay singular or change to plural?",
    explanation: "“Two” means more than one. “Child” has an irregular plural form: “children”.",
  },
  "plural-desk-one": {
    rule: "Singular",
    hint: "Look at the number “one” before the blank. Should the noun “desk” stay singular or change to plural?",
    explanation: "“One” means a single item, so use the singular form “desk”.",
  },
  "plural-desk-three": {
    rule: "Plural",
    hint: "Look at the number “three” before the blank. Should the noun “desk” stay singular or change to plural?",
    explanation: "“Three” means more than one. Add -s to “desk” to form “desks”.",
  },
  "plural-mouse-one": {
    rule: "Singular",
    hint: "Look at the number “one” before the blank. Should the noun “mouse” stay singular or change to plural?",
    explanation: "“One” means a single item, so use the singular form “mouse”.",
  },
  "plural-mouse-three": {
    rule: "Plural",
    hint: "Look at the number “three” before the blank. Should the noun “mouse” stay singular or change to plural?",
    explanation: "“Three” means more than one. “Mouse” has an irregular plural form: “mice”.",
  },
  "plural-person-five": {
    rule: "Plural",
    hint: "Look at the number “five” before the blank. Should the noun “person” stay singular or change to plural?",
    explanation: "“Five” means more than one. For counting people in everyday contexts, use “people”.",
  },
  "plural-person-one": {
    rule: "Singular",
    hint: "Look at the number “one” before the blank. Should the noun “person” stay singular or change to plural?",
    explanation: "“One” means a single item, so use the singular form “person”.",
  },
  "plural-sheep-five": {
    rule: "Plural",
    hint: "Look at the number “five” before the blank. Should the noun “sheep” stay singular or change to plural?",
    explanation: "“Five” means more than one. The singular and plural forms of “sheep” are identical.",
  },
  "plural-sheep-one": {
    rule: "Singular",
    hint: "Look at the number “one” before the blank. Should the noun “sheep” stay singular or change to plural?",
    explanation: "“One” means a single item, so use the singular form “sheep”.",
  },
  "plural-toy-one": {
    rule: "Singular",
    hint: "Look at the number “one” before the blank. Should the noun “toy” stay singular or change to plural?",
    explanation: "“One” means a single item, so use the singular form “toy”.",
  },
  "plural-toy-two": {
    rule: "Plural",
    hint: "Look at the number “two” before the blank. Should the noun “toy” stay singular or change to plural?",
    explanation: "“Two” means more than one. Vowel + y simply adds -s: “toys”.",
  },
  "write-plurals-books": {
    rule: "Singular & Plural",
    hint: "Look at the words around the blank and the meaning of the sentence. Open the topic guide if needed.",
    explanation: "“Two” indicates more than one. “Book” takes -s to become “books”.",
  },
  "write-plurals-boxes": {
    rule: "Singular & Plural",
    hint: "Look at the words around the blank and the meaning of the sentence. Open the topic guide if needed.",
    explanation: "“Box” ends in -x, so its plural takes -es to become “boxes”.",
  },
  "write-plurals-children": {
    rule: "Singular & Plural",
    hint: "Look at the words around the blank and the meaning of the sentence. Open the topic guide if needed.",
    explanation: "The plural of “child” is “children”. A plural subject takes “are playing”.",
  },
  "write-plurals-uncountable": {
    rule: "Singular & Plural",
    hint: "Look at the words around the blank and the meaning of the sentence. Open the topic guide if needed.",
    explanation: "“Information” is uncountable here. It stays “information” without -s and takes singular “is”.",
  },

  // ===== Prepositions (49) =====
  "ext-prep-by-deadline": {
    rule: "Deadline (by) vs ongoing duration (until)",
    hint: "Applications must be turned in no later than Friday at 5 p.m. (a single completion deadline).",
    explanation: "Use “by” for a deadline (no later than that time). Use “until” for an activity that continues up to that point.",
  },
  "ext-prep-during-noun": {
    rule: "During + noun vs While + clause vs For + duration",
    hint: "What follows the blank is a noun phrase (“the long flight”), not a Subject + Verb clause or a numbered duration.",
    explanation: "Use the preposition “during” before a noun (“during the long flight”) to answer “when”. “While” takes a clause or V-ing, whereas “for” takes a length of time.",
  },
  "ext-prep-in-time-for": {
    rule: "In time (for / to V1) · early enough",
    hint: "Notice “just ___ time to catch...”, meaning early enough not to miss the flight.",
    explanation: "Use “in time (for something / to do something)” to mean arriving early enough with time to spare.",
  },
  "ext-prep-noun-solution-to": {
    rule: "Noun + Preposition · solution to / reason for / increase in",
    hint: "The noun “solution” (like answer, key, reply, and damage) pairs with a preposition showing direction or link.",
    explanation: "The standard preposition after “solution” is “to”: “solution to a problem” (whereas “reason for”, “cause of”, “increase in”).",
  },
  "ext-prep-on-time-vs-in-time": {
    rule: "On time (punctual) vs In time (early enough)",
    hint: "The train left right on schedule at 8:00 a.m. (punctual).",
    explanation: "“On time” means punctual and right on schedule. “In time” means early enough to do something before it is too late.",
  },
  "prep-adj-afraid-of": {
    rule: "Adjective + Preposition · afraid of",
    hint: "Watch preposition pairs: for (duration) vs since (starting point), to (direction) vs for (benefit), interested in, good at, or responsible for.",
    explanation: "The fixed preposition pair for this adjective is “afraid of”.",
  },
  "prep-adj-good-at": {
    rule: "Adjective + Preposition · good at",
    hint: "Watch preposition pairs: for (duration) vs since (starting point), to (direction) vs for (benefit), interested in, good at, or responsible for.",
    explanation: "To express skill or ability in an activity or subject, use “good at”.",
  },
  "prep-adj-interested-in": {
    rule: "Preposition after interested",
    hint: "The missing word connects someone's feeling to an activity that interests them. Which preposition normally pairs with interested?",
    explanation: "Use “in” to connect “interested” with the activity that interests the subject.",
  },
  "prep-adj-responsible-for": {
    rule: "Adjective + Preposition · responsible for",
    hint: "Watch preposition pairs: for (duration) vs since (starting point), to (direction) vs for (benefit), interested in, good at, or responsible for.",
    explanation: "Use “responsible for” to express responsibility for a task or duty.",
  },
  "prep-dur-for-five-years": {
    rule: "Duration and starting point",
    hint: "Look at “five years”. Does it answer “how long?” or “since when?”",
    explanation: "“Five years” answers “how long?”, so use “for”. In “since Monday”, “Monday” shows when the activity started.",
  },
  "prep-dur-for-hours": {
    rule: "Duration and starting point",
    hint: "Look at “three hours”. Does it answer “how long?” or “since when?”",
    explanation: "“Three hours” answers “how long?”, so use “for”. In “since Monday”, “Monday” shows when the activity started.",
  },
  "prep-dur-for-weeks": {
    rule: "Duration and starting point",
    hint: "Look at “two weeks”. Does it answer “how long?” or “since when?”",
    explanation: "“Two weeks” answers “how long?”, so use “for”. In “since Monday”, “Monday” shows when the activity started.",
  },
  "prep-dur-since-2022": {
    rule: "Duration and starting point",
    hint: "Look at “2022”. Does it answer “how long?” or “since when?”",
    explanation: "“2022” answers “since when?”, so use “since”. In “for two days”, “two days” shows how long the activity lasted.",
  },
  "prep-dur-since-friday": {
    rule: "Duration and starting point",
    hint: "Look at “Friday”. Does it answer “how long?” or “since when?”",
    explanation: "“Friday” answers “since when?”, so use “since”. In “for two days”, “two days” shows how long the activity lasted.",
  },
  "prep-dur-since-monday": {
    rule: "Duration and starting point",
    hint: "Look at “Monday morning”. Does it answer “how long?” or “since when?”",
    explanation: "“Monday morning” answers “since when?”, so use “since”. In “for two days”, “two days” shows how long the activity lasted.",
  },
  "prep-inside-bag": {
    rule: "Place · inside",
    hint: "The keys are inside the bag, not on its surface. Type in, on, at, or - if no preposition is needed. Remember: on = days/surfaces, in = months/years/enclosed spaces, at = clock times/specific points.",
    explanation: "Use “in” for a position inside an enclosed space or container.",
  },
  "prep-inside-box": {
    rule: "Place · inside",
    hint: "The keys are inside the box, not on its surface. Type in, on, at, or - if no preposition is needed. Remember: on = days/surfaces, in = months/years/enclosed spaces, at = clock times/specific points.",
    explanation: "Use “in” for a position inside an enclosed space or container.",
  },
  "prep-inside-drawer": {
    rule: "Place · inside",
    hint: "The keys are inside the drawer, not on its surface. Type in, on, at, or - if no preposition is needed. Remember: on = days/surfaces, in = months/years/enclosed spaces, at = clock times/specific points.",
    explanation: "Use “in” for a position inside an enclosed space or container.",
  },
  "prep-interest-grow": {
    rule: "Preposition after interested",
    hint: "The missing word connects someone's feeling to an activity that interests them. Which preposition normally pairs with interested?",
    explanation: "Use “in” to connect “interested” with the activity that interests the subject.",
  },
  "prep-interest-volunteer": {
    rule: "Preposition after interested",
    hint: "The missing word connects someone's feeling to an activity that interests them. Which preposition normally pairs with interested?",
    explanation: "Use “in” to connect “interested” with the activity that interests the subject.",
  },
  "prep-point-bus-stop": {
    rule: "Place · specific point (at)",
    hint: "Refers to the bus stop (a specific location point). Type in, on, at, or - if no preposition is needed. Remember: on = days/surfaces, in = months/years/enclosed spaces, at = clock times/specific points.",
    explanation: "Use “at” for specific location points or fixed location expressions such as the bus stop.",
  },
  "prep-point-door": {
    rule: "Place · specific point (at)",
    hint: "Refers to the front door (a specific location point). Type in, on, at, or - if no preposition is needed. Remember: on = days/surfaces, in = months/years/enclosed spaces, at = clock times/specific points.",
    explanation: "Use “at” for specific location points or fixed location expressions such as the front door.",
  },
  "prep-point-home": {
    rule: "Place · specific point (at)",
    hint: "Refers to the fixed location expression with “home”. Type in, on, at, or - if no preposition is needed. Remember: on = days/surfaces, in = months/years/enclosed spaces, at = clock times/specific points.",
    explanation: "Use “at” for specific location points or fixed location expressions such as “at home”.",
  },
  "prep-point-station": {
    rule: "Place · specific point (at)",
    hint: "Refers to the train station (a meeting point). Type in, on, at, or - if no preposition is needed. Remember: on = days/surfaces, in = months/years/enclosed spaces, at = clock times/specific points.",
    explanation: "Use “at” for specific location points or fixed location expressions such as the train station (a meeting point).",
  },
  "prep-surface-desk": {
    rule: "Place · surface",
    hint: "The book is resting on the top surface of the desk. Type in, on, at, or - if no preposition is needed. Remember: on = days/surfaces, in = months/years/enclosed spaces, at = clock times/specific points.",
    explanation: "Use “on” for something resting on and touching a surface.",
  },
  "prep-surface-shelf": {
    rule: "Place · surface",
    hint: "The book is resting on the top surface of the shelf. Type in, on, at, or - if no preposition is needed. Remember: on = days/surfaces, in = months/years/enclosed spaces, at = clock times/specific points.",
    explanation: "Use “on” for something resting on and touching a surface.",
  },
  "prep-surface-table": {
    rule: "Place · surface",
    hint: "The book is resting on the top surface of the table. Type in, on, at, or - if no preposition is needed. Remember: on = days/surfaces, in = months/years/enclosed spaces, at = clock times/specific points.",
    explanation: "Use “on” for something resting on and touching a surface.",
  },
  "prep-time-2020": {
    rule: "Time · Year",
    hint: "Type in, on, at, or - if no preposition is needed. Remember: on = days/surfaces, in = months/years/enclosed spaces, at = clock times/specific points.",
    explanation: "Use “in” before a year.",
  },
  "prep-time-2022": {
    rule: "Time · Year",
    hint: "Type in, on, at, or - if no preposition is needed. Remember: on = days/surfaces, in = months/years/enclosed spaces, at = clock times/specific points.",
    explanation: "Use “in” before a year.",
  },
  "prep-time-2024": {
    rule: "Time · Year",
    hint: "Type in, on, at, or - if no preposition is needed. Remember: on = days/surfaces, in = months/years/enclosed spaces, at = clock times/specific points.",
    explanation: "Use “in” before a year.",
  },
  "prep-time-7 a.m.": {
    rule: "Time · Clock time / exact point",
    hint: "Type in, on, at, or - if no preposition is needed. Remember: on = days/surfaces, in = months/years/enclosed spaces, at = clock times/specific points.",
    explanation: "Use “at” for clock times or exact points in time such as noon and midnight.",
  },
  "prep-time-April": {
    rule: "Time · Month",
    hint: "Type in, on, at, or - if no preposition is needed. Remember: on = days/surfaces, in = months/years/enclosed spaces, at = clock times/specific points.",
    explanation: "Use “in” before a month name without a specific date.",
  },
  "prep-time-December": {
    rule: "Time · Month",
    hint: "Type in, on, at, or - if no preposition is needed. Remember: on = days/surfaces, in = months/years/enclosed spaces, at = clock times/specific points.",
    explanation: "Use “in” before a month name without a specific date.",
  },
  "prep-time-Friday": {
    rule: "Time · Day",
    hint: "Type in, on, at, or - if no preposition is needed. Remember: on = days/surfaces, in = months/years/enclosed spaces, at = clock times/specific points.",
    explanation: "Use “on” before the name of a day.",
  },
  "prep-time-January": {
    rule: "Time · Month",
    hint: "Type in, on, at, or - if no preposition is needed. Remember: on = days/surfaces, in = months/years/enclosed spaces, at = clock times/specific points.",
    explanation: "Use “in” before a month name without a specific date.",
  },
  "prep-time-July": {
    rule: "Time · Month",
    hint: "Type in, on, at, or - if no preposition is needed. Remember: on = days/surfaces, in = months/years/enclosed spaces, at = clock times/specific points.",
    explanation: "Use “in” before a month name without a specific date.",
  },
  "prep-time-midnight": {
    rule: "Time · Clock time / exact point",
    hint: "Type in, on, at, or - if no preposition is needed. Remember: on = days/surfaces, in = months/years/enclosed spaces, at = clock times/specific points.",
    explanation: "Use “at” for clock times or exact points in time such as noon and midnight.",
  },
  "prep-time-Monday": {
    rule: "Time · Day",
    hint: "Type in, on, at, or - if no preposition is needed. Remember: on = days/surfaces, in = months/years/enclosed spaces, at = clock times/specific points.",
    explanation: "Use “on” before the name of a day.",
  },
  "prep-time-next Monday": {
    rule: "Time · No preposition",
    hint: "Type in, on, at, or - if no preposition is needed. Remember: on = days/surfaces, in = months/years/enclosed spaces, at = clock times/specific points.",
    explanation: "“Tomorrow” and time expressions with “next” do not take in/on/at (type -).",
  },
  "prep-time-next month": {
    rule: "Time · No preposition",
    hint: "Type in, on, at, or - if no preposition is needed. Remember: on = days/surfaces, in = months/years/enclosed spaces, at = clock times/specific points.",
    explanation: "“Tomorrow” and time expressions with “next” do not take in/on/at (type -).",
  },
  "prep-time-next week": {
    rule: "Time · No preposition",
    hint: "Type in, on, at, or - if no preposition is needed. Remember: on = days/surfaces, in = months/years/enclosed spaces, at = clock times/specific points.",
    explanation: "“Tomorrow” and time expressions with “next” do not take in/on/at (type -).",
  },
  "prep-time-nine o'clock": {
    rule: "Time · Clock time / exact point",
    hint: "Type in, on, at, or - if no preposition is needed. Remember: on = days/surfaces, in = months/years/enclosed spaces, at = clock times/specific points.",
    explanation: "Use “at” for clock times or exact points in time such as noon and midnight.",
  },
  "prep-time-noon": {
    rule: "Time · Clock time / exact point",
    hint: "Type in, on, at, or - if no preposition is needed. Remember: on = days/surfaces, in = months/years/enclosed spaces, at = clock times/specific points.",
    explanation: "Use “at” for clock times or exact points in time such as noon and midnight.",
  },
  "prep-time-Sunday": {
    rule: "Time · Day",
    hint: "Type in, on, at, or - if no preposition is needed. Remember: on = days/surfaces, in = months/years/enclosed spaces, at = clock times/specific points.",
    explanation: "Use “on” before the name of a day.",
  },
  "prep-time-tomorrow": {
    rule: "Time · No preposition",
    hint: "Type in, on, at, or - if no preposition is needed. Remember: on = days/surfaces, in = months/years/enclosed spaces, at = clock times/specific points.",
    explanation: "“Tomorrow” and time expressions with “next” do not take in/on/at (type -).",
  },
  "prep-time-Tuesday": {
    rule: "Time · Day",
    hint: "Type in, on, at, or - if no preposition is needed. Remember: on = days/surfaces, in = months/years/enclosed spaces, at = clock times/specific points.",
    explanation: "Use “on” before the name of a day.",
  },
  "prep-time-Wednesday": {
    rule: "Time · Day",
    hint: "Type in, on, at, or - if no preposition is needed. Remember: on = days/surfaces, in = months/years/enclosed spaces, at = clock times/specific points.",
    explanation: "Use “on” before the name of a day.",
  },
  "prep-to-for-benefit": {
    rule: "Purpose/benefit · to vs for",
    hint: "Watch preposition pairs: for (duration) vs since (starting point), to (direction) vs for (benefit), interested in, good at, or responsible for.",
    explanation: "Use “for” when doing something for someone's benefit or buying something as a gift (buy for).",
  },
  "prep-to-for-send": {
    rule: "Direction/recipient · to vs for",
    hint: "Watch preposition pairs: for (duration) vs since (starting point), to (direction) vs for (benefit), interested in, good at, or responsible for.",
    explanation: "Use “to” to show direction of movement or a direct recipient (send to).",
  },

  // ===== Pronouns (34) =====
  "ext-pro-each-other": {
    rule: "Reciprocal pronoun · each other vs themselves",
    hint: "Maya knows Rina, and Rina knows Maya (a mutual, two-way relationship).",
    explanation: "Use the reciprocal pronoun “each other” (or “one another”) for mutual actions. “Themselves” would mean knowing their own selves.",
  },
  "ext-pro-friend-of-mine": {
    rule: "Double possessive · a friend of mine",
    hint: "The pattern “a friend / colleague of ___” requires a standalone possessive pronoun.",
    explanation: "In the pattern “a friend of + possessive pronoun”, use “mine / yours / his / hers / ours / theirs” (“a colleague of mine”), not the object pronoun “me”.",
  },
  "ext-pro-nothing-positive-verb": {
    rule: "No one / Nothing + positive verb",
    hint: "Notice the verb is positive (“could see”, not “couldn't see”).",
    explanation: "Because the verb is positive (“could see”), use the negative pronoun “nothing” (avoid a double negative like “couldn't see nothing”).",
  },
  "ext-pro-something-adj": {
    rule: "Indefinite pronoun + adjective (word order)",
    hint: "With indefinite pronouns (something, anything, nothing, someone), where does the modifying adjective go?",
    explanation: "The adjective must come AFTER an indefinite pronoun: “anything new / something important / someone special”.",
  },
  "foundation-possessive-irregular": {
    rule: "Possessive nouns",
    hint: "Children is already plural and does not end in s.",
    explanation: "“Children” is an irregular plural, so its possessive form is “children's”.",
  },
  "foundation-possessive-plural": {
    rule: "Possessive nouns",
    context: "This room belongs to several students.",
    hint: "This room belongs to several students. Place the apostrophe after the plural s.",
    explanation: "For a plural owner ending in s, add an apostrophe after the s: “students'”.",
  },
  "foundation-possessive-singular": {
    rule: "Possessive nouns",
    hint: "Add an apostrophe and s to the singular owner's name.",
    explanation: "Add “'s” to “Rina” to show that the book belongs to her.",
  },
  "pronoun-obj-her": {
    rule: "Object pronoun · after a verb",
    hint: "Change the base pronoun into the right form: object (me/him/her/us/them), possessive + noun (my/your/his/her/our/their), standalone possessive (mine/yours/his/hers/ours/theirs), or reflexive (-self/-selves).",
    explanation: "As the object after the verb “help”, the pronoun “she” changes to “her”.",
  },
  "pronoun-obj-him": {
    rule: "Object pronoun · after a verb",
    hint: "Change the base pronoun into the right form: object (me/him/her/us/them), possessive + noun (my/your/his/her/our/their), standalone possessive (mine/yours/his/hers/ours/theirs), or reflexive (-self/-selves).",
    explanation: "As the object of the verb “know”, the pronoun “he” changes to “him”.",
  },
  "pronoun-obj-me": {
    rule: "Object pronoun · after a verb",
    hint: "Change the base pronoun into the right form: object (me/him/her/us/them), possessive + noun (my/your/his/her/our/their), standalone possessive (mine/yours/his/hers/ours/theirs), or reflexive (-self/-selves).",
    explanation: "After the verb “called”, use the object pronoun “me” (not subject “I”).",
  },
  "pronoun-obj-them": {
    rule: "Object pronoun · after a verb",
    hint: "Change the base pronoun into the right form: object (me/him/her/us/them), possessive + noun (my/your/his/her/our/their), standalone possessive (mine/yours/his/hers/ours/theirs), or reflexive (-self/-selves).",
    explanation: "As the object of the verb “find”, the pronoun “they” changes to “them”.",
  },
  "pronoun-obj-us": {
    rule: "Object pronoun · after a preposition",
    hint: "Change the base pronoun into the right form: object (me/him/her/us/them), possessive + noun (my/your/his/her/our/their), standalone possessive (mine/yours/his/hers/ours/theirs), or reflexive (-self/-selves).",
    explanation: "After the preposition “to”, use the object pronoun “us” (not “we”).",
  },
  "pronoun-posadj-her": {
    rule: "Possessive adjective · before a noun",
    hint: "Change the base pronoun into the right form: object (me/him/her/us/them), possessive + noun (my/your/his/her/our/their), standalone possessive (mine/yours/his/hers/ours/theirs), or reflexive (-self/-selves).",
    explanation: "Before the noun “bicycle”, use the possessive adjective “her” (not “hers”).",
  },
  "pronoun-posadj-his": {
    rule: "Possessive adjective · before a noun",
    hint: "Change the base pronoun into the right form: object (me/him/her/us/them), possessive + noun (my/your/his/her/our/their), standalone possessive (mine/yours/his/hers/ours/theirs), or reflexive (-self/-selves).",
    explanation: "Before the noun “hands”, use the possessive form “his”.",
  },
  "pronoun-posadj-my": {
    rule: "Possessive adjective · before a noun",
    hint: "Change the base pronoun into the right form: object (me/him/her/us/them), possessive + noun (my/your/his/her/our/their), standalone possessive (mine/yours/his/hers/ours/theirs), or reflexive (-self/-selves).",
    explanation: "Before the noun “umbrella”, use the possessive adjective “my” (not “me” or “mine”).",
  },
  "pronoun-posadj-our": {
    rule: "Possessive adjective · before a noun",
    hint: "Change the base pronoun into the right form: object (me/him/her/us/them), possessive + noun (my/your/his/her/our/their), standalone possessive (mine/yours/his/hers/ours/theirs), or reflexive (-self/-selves).",
    explanation: "Before the noun “report”, use the possessive adjective “our” (not “ours”).",
  },
  "pronoun-posadj-their": {
    rule: "Possessive adjective · before a noun",
    hint: "Change the base pronoun into the right form: object (me/him/her/us/them), possessive + noun (my/your/his/her/our/their), standalone possessive (mine/yours/his/hers/ours/theirs), or reflexive (-self/-selves).",
    explanation: "Before the noun “bags”, use the possessive adjective “their” (not “theirs”).",
  },
  "pronoun-pospro-hers": {
    rule: "Possessive pronoun · standalone",
    hint: "Change the base pronoun into the right form: object (me/him/her/us/them), possessive + noun (my/your/his/her/our/their), standalone possessive (mine/yours/his/hers/ours/theirs), or reflexive (-self/-selves).",
    explanation: "Without a noun after it, possession for “she” uses the possessive pronoun “hers”.",
  },
  "pronoun-pospro-mine": {
    rule: "Possessive pronoun · standalone",
    hint: "Change the base pronoun into the right form: object (me/him/her/us/them), possessive + noun (my/your/his/her/our/their), standalone possessive (mine/yours/his/hers/ours/theirs), or reflexive (-self/-selves).",
    explanation: "Because no noun follows it, use the possessive pronoun “mine” (not “my”).",
  },
  "pronoun-pospro-ours": {
    rule: "Possessive pronoun · standalone",
    hint: "Change the base pronoun into the right form: object (me/him/her/us/them), possessive + noun (my/your/his/her/our/their), standalone possessive (mine/yours/his/hers/ours/theirs), or reflexive (-self/-selves).",
    explanation: "This pronoun stands alone to replace “our house”, so use “ours”.",
  },
  "pronoun-pospro-theirs": {
    rule: "Possessive pronoun · standalone",
    hint: "Change the base pronoun into the right form: object (me/him/her/us/them), possessive + noun (my/your/his/her/our/their), standalone possessive (mine/yours/his/hers/ours/theirs), or reflexive (-self/-selves).",
    explanation: "Without a noun after it (“their rackets”), use the possessive pronoun “theirs”.",
  },
  "pronoun-pospro-yours": {
    rule: "Possessive pronoun · standalone",
    hint: "Change the base pronoun into the right form: object (me/him/her/us/them), possessive + noun (my/your/his/her/our/their), standalone possessive (mine/yours/his/hers/ours/theirs), or reflexive (-self/-selves).",
    explanation: "To replace “your ticket” without repeating the noun, use “yours”.",
  },
  "pronoun-refl-herself": {
    rule: "Reflexive pronoun · oneself",
    hint: "Change the base pronoun into the right form: object (me/him/her/us/them), possessive + noun (my/your/his/her/our/their), standalone possessive (mine/yours/his/hers/ours/theirs), or reflexive (-self/-selves).",
    explanation: "The subject “She” made tea for herself: use “herself”.",
  },
  "pronoun-refl-himself": {
    rule: "Reflexive pronoun · oneself",
    hint: "Change the base pronoun into the right form: object (me/him/her/us/them), possessive + noun (my/your/his/her/our/their), standalone possessive (mine/yours/his/hers/ours/theirs), or reflexive (-self/-selves).",
    explanation: "Because the subject “He” hurt himself, use the reflexive pronoun “himself”.",
  },
  "pronoun-refl-myself": {
    rule: "Reflexive pronoun · oneself",
    hint: "Change the base pronoun into the right form: object (me/him/her/us/them), possessive + noun (my/your/his/her/our/their), standalone possessive (mine/yours/his/hers/ours/theirs), or reflexive (-self/-selves).",
    explanation: "The subject and object are the same person (“I”), so use the reflexive pronoun “myself”.",
  },
  "pronoun-refl-themselves": {
    rule: "Reflexive pronoun · oneself",
    hint: "Change the base pronoun into the right form: object (me/him/her/us/them), possessive + noun (my/your/his/her/our/their), standalone possessive (mine/yours/his/hers/ours/theirs), or reflexive (-self/-selves).",
    explanation: "The phrase “by + reflexive pronoun” means alone or independently; for “they”, use “themselves”.",
  },
  "pronoun-refl-yourself": {
    rule: "Reflexive pronoun · oneself",
    hint: "Change the base pronoun into the right form: object (me/him/her/us/them), possessive + noun (my/your/his/her/our/their), standalone possessive (mine/yours/his/hers/ours/theirs), or reflexive (-self/-selves).",
    explanation: "Singular subject “you” refers back to itself: use “yourself”.",
  },
  "write-pronouns-her": {
    rule: "Pronouns & Possessives",
    hint: "Look at the words around the blank and the meaning of the sentence. Open the topic guide if needed.",
    explanation: "“Her” comes before the noun “bag” to show who owns it.",
  },
  "write-pronouns-hers": {
    rule: "Pronouns & Possessives",
    hint: "Look at the words around the blank and the meaning of the sentence. Open the topic guide if needed.",
    explanation: "“Hers” replaces “her jacket” and stands alone. Do not add a noun after “hers”.",
  },
  "write-pronouns-him": {
    rule: "Pronouns & Possessives",
    hint: "Look at the words around the blank and the meaning of the sentence. Open the topic guide if needed.",
    explanation: "After the verb “help”, use the object pronoun “him”. “He” is used as a subject.",
  },
  "write-pronouns-his": {
    rule: "Pronouns & Possessives",
    hint: "Look at the words around the blank and the meaning of the sentence. Open the topic guide if needed.",
    explanation: "“His” can come before a noun to show possession for a male owner. “Him” is an object pronoun, so it is not used before “jacket”.",
  },
  "write-pronouns-mine": {
    rule: "Pronouns & Possessives",
    hint: "Look at the words around the blank and the meaning of the sentence. Open the topic guide if needed.",
    explanation: "“Mine” replaces “my book”, so no noun follows it.",
  },
  "write-pronouns-ours": {
    rule: "Pronouns & Possessives",
    hint: "Look at the words around the blank and the meaning of the sentence. Open the topic guide if needed.",
    explanation: "“Ours” stands alone to replace “our house”. “Our” must be followed by a noun.",
  },
  "write-pronouns-them": {
    rule: "Pronouns & Possessives",
    hint: "Look at the words around the blank and the meaning of the sentence. Open the topic guide if needed.",
    explanation: "After “to”, use the object form “them” instead of “they”.",
  },
};
