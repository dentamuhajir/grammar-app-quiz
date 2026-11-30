import type { BasicsQuestionEn } from "./questionsEnTypes";

export const BASICS_QUESTIONS_EN_BATCH_2: Record<string, BasicsQuestionEn> = {
  "conj-choice-or": {
    rule: "Choice · or",
    hint: "Look at the logical relationship between the two parts of the sentence (contrast: but/although, cause: because, result: so, condition: if/unless, time: while/until, choice: or).",
    explanation: "Use “or” to offer a choice between alternatives.",
  },
  "conj-condition-if": {
    rule: "Condition · if",
    hint: "Look at the logical relationship between the two parts of the sentence (contrast: but/although, cause: because, result: so, condition: if/unless, time: while/until, choice: or).",
    explanation: "Use “if” to state the condition for something to happen.",
  },
  "conj-condition-if-rain": {
    rule: "Condition · if",
    hint: "Look at the logical relationship between the two parts of the sentence (contrast: but/although, cause: because, result: so, condition: if/unless, time: while/until, choice: or).",
    explanation: "Use “if” to introduce a future condition.",
  },
  "conj-condition-unless": {
    rule: "Negative condition · unless",
    hint: "Look at the logical relationship between the two parts of the sentence (contrast: but/although, cause: because, result: so, condition: if/unless, time: while/until, choice: or).",
    explanation: "“Unless” means “except if / if not” (if you do not hurry up).",
  },
  "conj-condition-unless-ticket": {
    rule: "Negative condition · unless",
    hint: "Look at the logical relationship between the two parts of the sentence (contrast: but/although, cause: because, result: so, condition: if/unless, time: while/until, choice: or).",
    explanation: "Use “unless” to mean “except if” (if you do not have a ticket).",
  },
  "conj-contrast-although-front": {
    rule: "Subordinating contrast · although",
    hint: "Look at the logical relationship between the two parts of the sentence (contrast: but/although, cause: because, result: so, condition: if/unless, time: while/until, choice: or).",
    explanation: "At the beginning of a sentence before a contrasting subordinate clause, use “Although” / “Even though” (not “but”).",
  },
  "conj-contrast-although-mid": {
    rule: "Subordinating contrast · although",
    hint: "Look at the logical relationship between the two parts of the sentence (contrast: but/although, cause: because, result: so, condition: if/unless, time: while/until, choice: or).",
    explanation: "Use “although” / “even though” to connect a contrasting subordinate clause without a comma.",
  },
  "conj-contrast-although-tired": {
    rule: "Subordinating contrast · although",
    hint: "Look at the logical relationship between the two parts of the sentence (contrast: but/although, cause: because, result: so, condition: if/unless, time: while/until, choice: or).",
    explanation: "Use “Although” / “Even though” at the start of a contrasting subordinate clause.",
  },
  "conj-contrast-but": {
    rule: "Coordinating contrast · but",
    hint: "Look at the logical relationship between the two parts of the sentence (contrast: but/although, cause: because, result: so, condition: if/unless, time: while/until, choice: or).",
    explanation: "Use “but” after a comma to join two coordinate clauses with contrasting ideas.",
  },
  "conj-contrast-but-small": {
    rule: "Coordinating contrast · but",
    hint: "Look at the logical relationship between the two parts of the sentence (contrast: but/although, cause: because, result: so, condition: if/unless, time: while/until, choice: or).",
    explanation: "The two clauses express contrasting ideas separated by a comma, so use “but”.",
  },
  "conj-reason-because": {
    rule: "Cause / reason · because",
    hint: "Look at the logical relationship between the two parts of the sentence (contrast: but/although, cause: because, result: so, condition: if/unless, time: while/until, choice: or).",
    explanation: "The second clause gives the reason, so use “because”.",
  },
  "conj-reason-because-late": {
    rule: "Cause / reason · because",
    hint: "Look at the logical relationship between the two parts of the sentence (contrast: but/although, cause: because, result: so, condition: if/unless, time: while/until, choice: or).",
    explanation: "“He woke up late” is the reason he missed the bus, so use “because”.",
  },
  "conj-result-so": {
    rule: "Effect / result · so",
    hint: "Look at the logical relationship between the two parts of the sentence (contrast: but/although, cause: because, result: so, condition: if/unless, time: while/until, choice: or).",
    explanation: "The second clause is the result of the first clause, so use “so”.",
  },
  "conj-result-so-rain": {
    rule: "Effect / result · so",
    hint: "Look at the logical relationship between the two parts of the sentence (contrast: but/although, cause: because, result: so, condition: if/unless, time: while/until, choice: or).",
    explanation: "The clause after the comma states the action resulting from the rain, so use “so”.",
  },
  "conj-time-until": {
    rule: "Time limit · until",
    hint: "Look at the logical relationship between the two parts of the sentence (contrast: but/although, cause: because, result: so, condition: if/unless, time: while/until, choice: or).",
    explanation: "Use “until” to show the point in time up to which an action continues.",
  },
  "conj-time-until-stop": {
    rule: "Time limit · until",
    hint: "Look at the logical relationship between the two parts of the sentence (contrast: but/although, cause: because, result: so, condition: if/unless, time: while/until, choice: or).",
    explanation: "Use “until” to mark the endpoint when the rain stopped.",
  },
  "conj-time-while": {
    rule: "Simultaneous actions · while",
    hint: "Look at the logical relationship between the two parts of the sentence (contrast: but/although, cause: because, result: so, condition: if/unless, time: while/until, choice: or).",
    explanation: "Use “while” when two activities are happening at the same time.",
  },
  "conj-time-while-cook": {
    rule: "Simultaneous actions · while",
    hint: "Look at the logical relationship between the two parts of the sentence (contrast: but/although, cause: because, result: so, condition: if/unless, time: while/until, choice: or).",
    explanation: "Use “while” to connect two actions happening at the same time.",
  },
  "conjunction-after-time": {
    rule: "After",
    prompt: "Maya called her mother ___ she finished work. Calling happened once work was finished.",
    hint: "The phone call happened later, once the activity in the subordinate clause was finished.",
    explanation: "After places calling later than finishing work. The after-clause can also come first with a comma.",
  },
  "conjunction-before-time": {
    rule: "Before",
    prompt: "Maya washed her hands ___ she ate lunch. Washing her hands happened first.",
    hint: "The action in the main clause happened earlier than eating lunch.",
    explanation: "Before shows that washing her hands happened earlier than eating lunch. “Before she ate lunch, Maya washed her hands” expresses the same time order.",
  },
  "conjunction-when-time": {
    rule: "When",
    prompt: "___ the film started, we stopped talking. Use a conjunction meaning “at the time that”.",
    hint: "The first clause tells the time we stopped talking.",
    explanation: "When introduces a time clause. When a when-clause comes first, place a comma before the main clause.",
  },
  "ext-conj-correlative-not-only": {
    rule: "Correlative conjunction · not only ... but also",
    hint: "The fixed pair for “not only ...” that links two parallel qualities.",
    explanation: "The correlative conjunction “not only” is paired with “but also” (“not only faster but also much easier”).",
  },
  "ext-conj-despite-noun": {
    rule: "Despite / In spite of + noun/V-ing (vs Although + clause)",
    hint: "After the blank there is only a noun phrase (“the heavy traffic”), with no verb!",
    explanation: "Before a noun phrase or V-ing (“the heavy traffic”), use the contrasting preposition “Despite” or “In spite of”. “Although” requires a full clause (S + V).",
  },
  "ext-conj-due-to-noun": {
    rule: "Because of / Due to + noun (vs Because + clause)",
    hint: "After the blank is a noun phrase (“the thick fog”) with no verb.",
    explanation: "Use “because of” or “due to” before a noun phrase (“the thick fog”). “Because” requires a full clause (Subject + Verb).",
  },
  "ext-conj-so-that-purpose": {
    rule: "Purpose clause · so that + S + can/could/will/would",
    hint: "Followed by a full clause with a subject and modal (“all the international guests could understand”).",
    explanation: "When purpose is followed by a full clause (Subject + modal + V1), use “so that” (or “in order that”). “In order to” is followed directly by V1.",
  },
  "write-conjunctions-although": {
    rule: "Conjunctions",
    hint: "Look at the words around the blank and the meaning of the sentence. Open the topic guide if needed.",
    explanation: "Although introduces a situation that contrasts with the result. Do not also add “but” in the same sentence.",
  },
  "write-conjunctions-because": {
    rule: "Conjunctions",
    hint: "Look at the words around the blank and the meaning of the sentence. Open the topic guide if needed.",
    explanation: "Because connects an event with its reason. Stay and be take past forms stayed and was.",
  },
  "write-conjunctions-but": {
    rule: "Conjunctions",
    hint: "Look at the words around the blank and the meaning of the sentence. Open the topic guide if needed.",
    explanation: "But connects two ideas that contrast with each other.",
  },
  "write-conjunctions-so": {
    rule: "Conjunctions",
    hint: "Look at the words around the blank and the meaning of the sentence. Open the topic guide if needed.",
    explanation: "So introduces a result. “We stayed home” is the result of the rain.",
  },
  "write-conjunctions-unless": {
    rule: "Conjunctions",
    hint: "Look at the words around the blank and the meaning of the sentence. Open the topic guide if needed.",
    explanation: "Unless means “if not”. Use the present simple after unless, so “you hurry” is enough without “will” or an extra “not”.",
  },
  "ext-det-all-the": {
    rule: "All the vs The whole",
    hint: "Placed directly before “the lights” (a plural noun).",
    explanation: "Use “All” before “the + plural noun” (“All the lights”). “Whole” is not used directly before “the lights”.",
  },
  "ext-det-another-cup": {
    rule: "Another + singular noun",
    hint: "Asking for one additional cup (an + other + singular countable noun).",
    explanation: "Use “another” before a singular countable noun (“cup”) to mean “one more / a different one”.",
  },
  "ext-det-another-distance": {
    rule: "Another + distance/time/money as a single unit",
    hint: "“Ten minutes” is treated as one additional block of time (10 more minutes).",
    explanation: "“Another” can precede a number + plural noun (“another ten minutes / another five kilometers”) when viewed as a single extra duration or distance.",
  },
  "ext-det-both": {
    rule: "Both",
    hint: "Both of the two students passed.",
    explanation: "Both refers to two together and is followed by the plural noun students.",
  },
  "ext-det-each-hand": {
    rule: "Each vs Every · two items",
    hint: "A person only has two hands; this word can be used for two items taken individually.",
    explanation: "Use “each” for two or more items (people have two hands). “Every” is used only for three or more items.",
  },
  "ext-det-either-day": {
    rule: "Either + singular noun",
    hint: "Whichever of the two days (Saturday or Sunday) is fine.",
    explanation: "“Either + singular noun” means one or the other of two choices (either of the two days).",
  },
  "ext-det-every": {
    rule: "Every + singular noun",
    hint: "Every is followed by a singular noun.",
    explanation: "Every takes a singular countable noun, so use student.",
  },
  "ext-det-neither-road": {
    rule: "Neither + singular noun",
    hint: "Notice “but” and the singular noun “key”: not one of the two keys worked.",
    explanation: "Use “neither + singular noun” to mean not one and not the other of two choices.",
  },
  "ext-det-no-vs-none": {
    rule: "No + noun vs None",
    hint: "The noun “milk” comes immediately after the blank.",
    explanation: "Before a noun (“milk”), use the determiner “no” (= not any). “None” stands alone without a noun right after it.",
  },
  "ext-det-none-of": {
    rule: "None of + the/possessive",
    hint: "Followed by the preposition “of” + “these keys”.",
    explanation: "Before “of + the/these/my ...”, use “none” (“None of these keys”), never “no of”.",
  },
  "ext-det-other-people": {
    rule: "Other + plural noun",
    hint: "Followed by the plural noun “people” in general.",
    explanation: "Use “other” (without “an” and without -s) before a plural noun (“other people”).",
  },
  "ext-det-others-pronoun": {
    rule: "Others · standing alone",
    hint: "Stands alone as a subject with no noun after it (replacing “other guests”).",
    explanation: "Without a following noun, use the standalone plural pronoun “others” (= other guests).",
  },
  "ext-det-that": {
    rule: "That / those",
    hint: "Building is singular and located across the street.",
    explanation: "That is used for a singular noun that is far away.",
  },
  "ext-det-the-other-two": {
    rule: "The other · the remaining one of two",
    hint: "There are only two brothers: one has been mentioned, leaving one specific remaining brother.",
    explanation: "To refer to the single remaining specific item out of two (“One ..., and the other ...”), use “the other”.",
  },
  "ext-det-the-others-group": {
    rule: "The others · rest of a specific group",
    hint: "Refers to the remaining 7 specific applicants from the group of 10 (with no noun following).",
    explanation: "Use “the others” to refer to the specific remaining members of a clearly defined group.",
  },
  "ext-det-this": {
    rule: "This / these",
    hint: "Books is plural and close to the speaker.",
    explanation: "These is used for plural nouns that are near the speaker.",
  },
  "ext-det-those": {
    rule: "That / those",
    hint: "Clouds is plural and far away over the mountains.",
    explanation: "Those is used to point to plural nouns that are far from the speaker.",
  },
  "ext-det-whole-vs-all": {
    rule: "The whole vs All the",
    hint: "Notice that the article “the” comes BEFORE the blank (the ___ afternoon).",
    explanation: "Determiner order: use “the whole afternoon” (the + whole + singular noun), whereas “all” goes before “the” (“all the afternoon / all afternoon”).",
  },
  "topic-ellipsis-after-to": {
    rule: "Intermediate · ellipsis after to",
    hint: "The action “visit the museum” is already understood from Ana's question.",
    explanation: "“I wanted to” omits “visit the museum” after to. Keep “to” in this “wanted to” pattern.",
  },
  "topic-ellipsis-auxiliary": {
    rule: "Intermediate · ellipsis after an auxiliary",
    hint: "The reply refers back to the same Present Perfect action.",
    explanation: "“I have too” omits “finished the report”. “Have” keeps the Present Perfect pattern.",
  },
  "topic-ellipsis-because-subject": {
    rule: "Advanced · limits of ellipsis",
    hint: "Because introduces a full subordinate clause; omitting the subject after “and” does not automatically apply here.",
    explanation: "In the full clause “because she was tired”, the subject “she” is required. “Because was tired” is ungrammatical here.",
  },
  "topic-ellipsis-hope-not": {
    rule: "Basic · negative hope",
    context: "Ben hopes the picnic will not be interrupted by rain.",
    hint: "Ben hopes that rain does not happen.",
    explanation: "“I hope not” means I hope it does not happen. “Not” substitutes for the negative clause.",
  },
  "topic-ellipsis-modal": {
    rule: "Intermediate · ellipsis after a modal",
    hint: "The second part expresses Maya's ability to do the same action.",
    explanation: "“Maya can” omits “drive” because the action is already clear. Use the modal “can” for ability.",
  },
  "topic-ellipsis-neither-can": {
    rule: "Basic · negative agreement",
    context: "Ben cannot swim either. Use neither.",
    hint: "Neither already carries a negative meaning; the modal stays positive.",
    explanation: "“Neither can I” means Ben cannot swim either. Do not add “not” after “can”.",
  },
  "topic-ellipsis-neither-did": {
    rule: "Intermediate · negative past agreement",
    context: "Ben did not go either. Use neither.",
    hint: "Look at the past auxiliary in the negative statement before it.",
    explanation: "“Neither did I” means Ben did not go either. Because “neither” is already negative, do not add “not” to “did”.",
  },
  "topic-ellipsis-not-either": {
    rule: "Basic · negative agreement with either",
    hint: "Either can appear at the end of a negative response.",
    explanation: "“I do not either” expresses negative agreement. “Too” is normally used for positive responses in this pattern.",
  },
  "topic-ellipsis-one": {
    rule: "Basic · one for a singular noun",
    hint: "It replaces a single pen, which is a singular countable noun.",
    explanation: "“One” replaces “a pen”. “Ones” is used for plural nouns, usually with a modifier.",
  },
  "topic-ellipsis-ones": {
    rule: "Basic · ones for a plural noun",
    hint: "Shirts is plural, and “red” modifies the substitute noun.",
    explanation: "“The red ones” replaces “the red shirts”. Since “shirts” is plural, use “ones”.",
  },
  "topic-ellipsis-shared-subject": {
    rule: "Intermediate · shared subject",
    context: "Use ellipsis to avoid repeating the subject after and.",
    hint: "Both actions share the same subject. The question asks for the version without repetition.",
    explanation: "“Maya opened the door and walked inside” omits the repeated “she”. Type - for the omitted part.",
  },
  "topic-ellipsis-so-am": {
    rule: "Basic · agreement with be",
    context: "Ben is tired too. Use the pattern so + be + I.",
    hint: "The statement uses “be”; the reply verb agrees with “I”.",
    explanation: "“So am I” uses “am” to agree with “I”. Do not use “So do I” in reply to “I am tired”.",
  },
  "topic-ellipsis-so-confirmation": {
    rule: "Advanced · agreement vs confirmation",
    context: "Ben sees the person and confirms: oh yes, he really has arrived.",
    hint: "Ben has just noticed that the statement about the same person is true.",
    explanation: "“So he has” confirms that he really has arrived. “So has he” normally adds another person who has also done it.",
  },
  "topic-ellipsis-so-did": {
    rule: "Intermediate · past agreement",
    context: "Ben did the same thing last year. Use the pattern so + auxiliary + I.",
    hint: "“Visited” is Past Simple; the short reply uses the past auxiliary.",
    explanation: "“So did I” means Ben also visited Bandung last year. “Did” replaces repeating “visited Bandung”.",
  },
  "topic-ellipsis-so-do": {
    rule: "Basic · positive agreement",
    context: "Ben enjoys reading too. Use the pattern so + auxiliary + I.",
    hint: "The statement uses an affirmative Present Simple action verb. Ben says the same is true of himself.",
    explanation: "“So do I” states that Ben also enjoys reading. There is no need to repeat “enjoy”.",
  },
  "topic-ellipsis-so-have": {
    rule: "Intermediate · perfect agreement",
    context: "Ben has finished too. Use the pattern so + auxiliary + I.",
    hint: "The reply keeps the Present Perfect auxiliary from the previous statement.",
    explanation: "“So have I” means Ben has finished too. Use “have”, not “do”.",
  },
  "topic-ellipsis-some": {
    rule: "Intermediate · plural substitute without a modifier",
    hint: "There is no modifier such as “red” or “large” before the substitute noun.",
    explanation: "Use “some” as a standalone plural substitute here. “I have ones” does not work in this context.",
  },
  "topic-ellipsis-think-so": {
    rule: "Basic · so replacing a clause",
    hint: "It replaces the whole statement that the shop is open, not a single object.",
    explanation: "“I think so” replaces “I think the shop is open”. “So” refers to the entire clause.",
  },
  "topic-ellipsis-uncountable": {
    rule: "Intermediate · uncountable noun substitute",
    hint: "Water is uncountable in this sense, so it cannot be replaced with “one”.",
    explanation: "“Some” can replace “some water”. “One” normally replaces a singular countable noun.",
  },
  "ext-gerund-passive-being": {
    rule: "Passive Gerund · being + V3",
    hint: "The verb “dislike” (like enjoy/mind) takes V-ing, and the meaning is passive (interrupted by others: ___ + V3 “interrupted”).",
    explanation: "The passive form of a gerund is “being + V3” (“dislike being interrupted”).",
  },
  "ext-gerund-passive-infinitive": {
    rule: "Passive Infinitive · to be + V3",
    hint: "The verb “expect” takes a to-infinitive, followed by V3 “informed” (passive meaning).",
    explanation: "The passive form of a to-infinitive is “to be + V3” (“expect to be informed”).",
  },
  "ext-gerund-regret-past": {
    rule: "Regret + V-ing (regretting a past action)",
    hint: "Regretting words that were ALREADY said yesterday.",
    explanation: "“Regret + V-ing” means regretting something already done in the past. (“Regret to say/inform” is used when about to deliver bad news now).",
  },
  "gerund-interest-make": {
    rule: "Verb form after a preposition",
    hint: "The word after the preposition names an activity. How does the base verb change when used to name an activity?",
    explanation: "After “interested in”, an activity is expressed with the -ing form. Here “make” becomes “making”.",
  },
  "gerund-interest-swim": {
    rule: "Verb form after a preposition",
    hint: "The word after the preposition names an activity. How does the base verb change when used to name an activity?",
    explanation: "After “interested in”, an activity is expressed with the -ing form. Here “swim” becomes “swimming”.",
  },
  "gerund-prep-about-start": {
    rule: "After a preposition (about + V-ing)",
    hint: "The word after “about” names an activity. Use the -ing form of the given base verb.",
    explanation: "After the preposition “about”, a verb must take the gerund (-ing) form: starting.",
  },
  "gerund-prep-after-finish": {
    rule: "After a preposition (after + V-ing)",
    hint: "The word after “after” names an activity. Use the -ing form of the given base verb.",
    explanation: "After the preposition “after”, a verb must take the gerund (-ing) form: finishing.",
  },
  "gerund-prep-at-solve": {
    rule: "After a preposition (at + V-ing)",
    hint: "The word after “at” names an activity. Use the -ing form of the given base verb.",
    explanation: "After the preposition “at”, a verb must take the gerund (-ing) form: solving.",
  },
  "gerund-prep-before-eat": {
    rule: "After a preposition (before + V-ing)",
    hint: "The word after “before” names an activity. Use the -ing form of the given base verb.",
    explanation: "After the preposition “before”, a verb must take the gerund (-ing) form: eating.",
  },
  "gerund-prep-by-practice": {
    rule: "After a preposition (by + V-ing)",
    hint: "The word after “by” names an activity. Use the -ing form of the given base verb.",
    explanation: "After the preposition “by”, a verb must take the gerund (-ing) form: practicing.",
  },
  "gerund-prep-for-help": {
    rule: "After a preposition (for + V-ing)",
    hint: "The word after “for” names an activity. Use the -ing form of the given base verb.",
    explanation: "After the preposition “for”, a verb must take the gerund (-ing) form: helping.",
  },
  "gerund-prep-in-learn": {
    rule: "Verb form after a preposition",
    hint: "The word after the preposition names an activity. How does the base verb change when used to name an activity?",
    explanation: "After “interested in”, an activity is expressed with the -ing form. Here “learn” becomes “learning”.",
  },
  "gerund-prep-without-say": {
    rule: "After a preposition (without + V-ing)",
    hint: "The word after “without” names an activity. Use the -ing form of the given base verb.",
    explanation: "After the preposition “without”, a verb must take the gerund (-ing) form: saying.",
  },
  "gerund-subject-drink": {
    rule: "Gerund · sentence subject",
    hint: "This verb serves as the subject at the start of the sentence. Use the gerund form (V-ing).",
    explanation: "A verb acting as the subject of a sentence takes the gerund (-ing) form: drink → drinking.",
  },
  "gerund-subject-exercise": {
    rule: "Gerund · sentence subject",
    hint: "This verb serves as the subject at the start of the sentence. Use the gerund form (V-ing).",
    explanation: "A verb acting as the subject of a sentence takes the gerund (-ing) form: exercise → exercising.",
  },
  "gerund-subject-learn": {
    rule: "Gerund · sentence subject",
    hint: "This verb serves as the subject at the start of the sentence. Use the gerund form (V-ing).",
    explanation: "A verb acting as the subject of a sentence takes the gerund (-ing) form: learn → learning.",
  },
  "gerund-subject-read": {
    rule: "Gerund · sentence subject",
    hint: "This verb serves as the subject at the start of the sentence. Use the gerund form (V-ing).",
    explanation: "A verb acting as the subject of a sentence takes the gerund (-ing) form: read → reading.",
  },
  "gerund-subject-swim": {
    rule: "Gerund · sentence subject",
    hint: "This verb serves as the subject at the start of the sentence. Use the gerund form (V-ing).",
    explanation: "A verb acting as the subject of a sentence takes the gerund (-ing) form: swim → swimming.",
  },
  "gerund-subject-wake": {
    rule: "Gerund · sentence subject",
    hint: "This verb serves as the subject at the start of the sentence. Use the gerund form (V-ing).",
    explanation: "A verb acting as the subject of a sentence takes the gerund (-ing) form: wake → waking.",
  },
  "gerund-verb-avoid-drive": {
    rule: "Verb + Gerund (avoid + V-ing)",
    hint: "The main verb “avoid” belongs to the group of verbs that must be followed by a gerund (V-ing).",
    explanation: "The verb “avoid” is followed by a gerund (-ing), not to + V1: use “driving”.",
  },
  "gerund-verb-enjoy-read": {
    rule: "Verb + Gerund (enjoy + V-ing)",
    hint: "The main verb “enjoy” belongs to the group of verbs that must be followed by a gerund (V-ing).",
    explanation: "The verb “enjoy” is followed by a gerund (-ing), not to + V1: use “reading”.",
  },
  "gerund-verb-finish-write": {
    rule: "Verb + Gerund (finish + V-ing)",
    hint: "The main verb “finish” belongs to the group of verbs that must be followed by a gerund (V-ing).",
    explanation: "The verb “finish” is followed by a gerund (-ing), not to + V1: use “writing”.",
  },
  "gerund-verb-keep-try": {
    rule: "Verb + Gerund (keep + V-ing)",
    hint: "The main verb “keep” belongs to the group of verbs that must be followed by a gerund (V-ing).",
    explanation: "The verb “keep” is followed by a gerund (-ing), not to + V1: use “trying”.",
  },
  "gerund-verb-mind-open": {
    rule: "Verb + Gerund (mind + V-ing)",
    hint: "The main verb “mind” belongs to the group of verbs that must be followed by a gerund (V-ing).",
    explanation: "The verb “mind” is followed by a gerund (-ing), not to + V1: use “opening”.",
  },
  "gerund-verb-miss-play": {
    rule: "Verb + Gerund (miss + V-ing)",
    hint: "The main verb “miss” belongs to the group of verbs that must be followed by a gerund (V-ing).",
    explanation: "The verb “miss” is followed by a gerund (-ing), not to + V1: use “playing”.",
  },
  "gerund-verb-practice-speak": {
    rule: "Verb + Gerund (practice + V-ing)",
    hint: "The main verb “practice” belongs to the group of verbs that must be followed by a gerund (V-ing).",
    explanation: "The verb “practice” is followed by a gerund (-ing), not to + V1: use “speaking”.",
  },
  "gerund-verb-suggest-take": {
    rule: "Verb + Gerund (suggest + V-ing)",
    hint: "The main verb “suggest” belongs to the group of verbs that must be followed by a gerund (V-ing).",
    explanation: "The verb “suggest” is followed by a gerund (-ing), not to + V1: use “taking”.",
  },
  "infinitive-verb-agree-help": {
    rule: "Verb + To-Infinitive (agree + to V1)",
    hint: "The main verb “agree” is followed by a to-infinitive (to + V1).",
    explanation: "The verb “agree” takes a to-infinitive (to + V1): use “to help”.",
  },
  "infinitive-verb-decide-buy": {
    rule: "Verb + To-Infinitive (decide + to V1)",
    hint: "The main verb “decide” is followed by a to-infinitive (to + V1).",
    explanation: "The verb “decide” takes a to-infinitive (to + V1): use “to buy”.",
  },
  "infinitive-verb-hope-see": {
    rule: "Verb + To-Infinitive (hope + to V1)",
    hint: "The main verb “hope” is followed by a to-infinitive (to + V1).",
    explanation: "The verb “hope” takes a to-infinitive (to + V1): use “to see”.",
  },
  "infinitive-verb-need-check": {
    rule: "Verb + To-Infinitive (need + to V1)",
    hint: "The main verb “need” is followed by a to-infinitive (to + V1).",
    explanation: "The verb “need” takes a to-infinitive (to + V1): use “to check”.",
  },
  "infinitive-verb-plan-visit": {
    rule: "Verb + To-Infinitive (plan + to V1)",
    hint: "The main verb “plan” is followed by a to-infinitive (to + V1).",
    explanation: "The verb “plan” takes a to-infinitive (to + V1): use “to visit”.",
  },
  "infinitive-verb-promise-arrive": {
    rule: "Verb + To-Infinitive (promise + to V1)",
    hint: "The main verb “promise” is followed by a to-infinitive (to + V1).",
    explanation: "The verb “promise” takes a to-infinitive (to + V1): use “to arrive”.",
  },
  "infinitive-verb-refuse-sign": {
    rule: "Verb + To-Infinitive (refuse + to V1)",
    hint: "The main verb “refuse” is followed by a to-infinitive (to + V1).",
    explanation: "The verb “refuse” takes a to-infinitive (to + V1): use “to sign”.",
  },
  "infinitive-verb-want-learn": {
    rule: "Verb + To-Infinitive (want + to V1)",
    hint: "The main verb “want” is followed by a to-infinitive (to + V1).",
    explanation: "The verb “want” takes a to-infinitive (to + V1): use “to learn”.",
  },
  "write-gerunds-adjective": {
    rule: "Gerund & Infinitive",
    hint: "How does the action “follow” complete the meaning of “easy”?",
    explanation: "“Easy to follow” explains that following this map is easy.",
  },
  "write-gerunds-avoid": {
    rule: "Gerund & Infinitive",
    hint: "Look at the words around the blank and the meaning of the sentence. Open the topic guide if needed.",
    explanation: "Avoid is followed by V-ing. Use “avoid talking”, not “avoid to talk”.",
  },
  "write-gerunds-decide": {
    rule: "Gerund & Infinitive",
    hint: "Look at the words around the blank and the meaning of the sentence. Open the topic guide if needed.",
    explanation: "Decide is followed by to + base verb. For a past decision, use “decided to leave”.",
  },
  "write-gerunds-enjoy": {
    rule: "Gerund & Infinitive",
    hint: "Look at the words around the blank and the meaning of the sentence. Open the topic guide if needed.",
    explanation: "Enjoy is followed by V-ing, so “read” becomes “reading”. The subject “she” takes “enjoys”. Avoid “enjoys to read”.",
  },
  "write-gerunds-finish": {
    rule: "Gerund & Infinitive",
    hint: "Look at the words around the blank and the meaning of the sentence. Open the topic guide if needed.",
    explanation: "Finish is followed by V-ing. “Write” changes to “writing” by dropping the final -e. “Yesterday” takes “finished”.",
  },
  "write-gerunds-hope": {
    rule: "Gerund & Infinitive",
    hint: "Look at the words around the blank and the meaning of the sentence. Open the topic guide if needed.",
    explanation: "Hope is followed by to + base verb. Use “hope to see”, not “hope seeing”.",
  },
  "write-gerunds-remember-memory": {
    rule: "Gerund & Infinitive",
    context: "You still remember hearing the lock click yesterday.",
    hint: "Are you recalling a past event or reminding someone to do a task?",
    explanation: "“Remember locking” expresses a memory of an action that has already been done.",
  },
  "write-gerunds-remember-task": {
    rule: "Gerund & Infinitive",
    context: "Your friend is going out later. Remind them to make sure the door is locked.",
    hint: "When does the task happen — before or after this reminder?",
    explanation: "“Remember to lock” reminds someone to lock the door.",
  },
  "write-gerunds-responsibility": {
    rule: "Gerund & Infinitive",
    hint: "The part after “was” explains what the responsibility consisted of.",
    explanation: "In “my responsibility was to ensure”, the to + V1 form defines the task you were responsible for.",
  },
  "write-gerunds-responsible": {
    rule: "Gerund & Infinitive",
    hint: "What follows “for” here — a person or an activity?",
    explanation: "After “responsible for”, an activity uses the -ing form. “Ensuring the data was accurate” names the duty performed.",
  },
  "write-gerunds-stop-activity": {
    rule: "Gerund & Infinitive",
    context: "You were chatting earlier. Now you are quiet so you can listen to the film.",
    hint: "Which activity ended when the film started?",
    explanation: "“Stopped talking” means the activity of talking came to an end.",
  },
  "write-gerunds-stop-purpose": {
    rule: "Gerund & Infinitive",
    context: "You paused your trip in order to buy coffee.",
    hint: "What was the purpose of pausing your trip?",
    explanation: "“Stopped to buy” states the purpose of pausing on the way home.",
  },
  "write-gerunds-try-effort": {
    rule: "Gerund & Infinitive",
    context: "You made an effort to start the car. The key was jammed, so the engine did not turn on.",
    hint: "Think about an action you made an effort to accomplish despite an obstacle.",
    explanation: "“Tried to start” emphasizes the effort to start the engine.",
  },
  "write-gerunds-try-method": {
    rule: "Gerund & Infinitive",
    context: "You are suggesting one way to solve the problem. Restarting the app is easy to do.",
    hint: "Is restarting a solution to test out, or an action that is hard to attempt?",
    explanation: "“Try restarting it” suggests a method to test and see if it works.",
  },
  "write-gerunds-want": {
    rule: "Gerund & Infinitive",
    hint: "Look at the words around the blank and the meaning of the sentence. Open the topic guide if needed.",
    explanation: "Want is followed by to + base verb. Use “want to learn”, not “want learning”.",
  },
  "habit-be-used-to-ing": {
    rule: "Accustomed to · be used to + V-ing",
    hint: "Already accustomed to a current situation (notice the verb after it is V-ing). Distinguish between: used to + V1 (past habit), didn't use to + V1, would + V1 (repeated past action, not a state), and be/get used to + V-ing/noun (accustomed to).",
    explanation: "When followed by V-ing (“driving”) and meaning “already accustomed to”, use “be used to” (“am used to”).",
  },
  "habit-be-used-to-noun": {
    rule: "Accustomed to a noun · be used to + noun",
    hint: "Already accustomed to the cold weather (followed by the noun phrase “the cold weather”). Distinguish between: used to + V1 (past habit), didn't use to + V1, would + V1 (repeated past action, not a state), and be/get used to + V-ing/noun (accustomed to).",
    explanation: "When followed by a noun phrase (“the cold weather”) to express being accustomed to it, use “be used to” (“is used to”).",
  },
  "habit-be-used-to-verb-form": {
    rule: "Verb form after be used to · V-ing",
    hint: "Notice “are used to” before the blank; “to” here is a preposition. Distinguish between: used to + V1 (past habit), didn't use to + V1, would + V1 (repeated past action, not a state), and be/get used to + V-ing/noun (accustomed to).",
    explanation: "In “be used to”, the word “to” is a preposition, so the verb after it must be V-ing (“working”).",
  },
  "habit-cant-get-used-to": {
    rule: "Hard to get accustomed · cannot get used to + V-ing",
    hint: "Unable to get accustomed to an activity. Distinguish between: used to + V1 (past habit), didn't use to + V1, would + V1 (repeated past action, not a state), and be/get used to + V-ing/noun (accustomed to).",
    explanation: "After “get used to”, use the gerund V-ing (“eating”).",
  },
  "habit-did-you-use-to": {
    rule: "Past question · Did + S + use to + V1?",
    hint: "Asking about a childhood habit with the auxiliary Did at the start of the question. Distinguish between: used to + V1 (past habit), didn't use to + V1, would + V1 (repeated past action, not a state), and be/get used to + V-ing/noun (accustomed to).",
    explanation: "In a question with “Did”, use the base form “use to” (not “used to”).",
  },
  "habit-didnt-use-to": {
    rule: "Past negative · didn't use to + V1",
    hint: "Did not have a habit in the past, but does now (notice did not / didn't is already there). Distinguish between: used to + V1 (past habit), didn't use to + V1, would + V1 (repeated past action, not a state), and be/get used to + V-ing/noun (accustomed to).",
    explanation: "After “didn't” (did not), the verb returns to its base form without -d: “didn't use to + V1”.",
  },
  "habit-get-used-to-ing": {
    rule: "Adapting · get used to + V-ing",
    hint: "In the process of becoming accustomed to a new routine or environment. Distinguish between: used to + V1 (past habit), didn't use to + V1, would + V1 (repeated past action, not a state), and be/get used to + V-ing/noun (accustomed to).",
    explanation: "Just like “be used to”, the expression “get used to” (become accustomed to) must be followed by V-ing (“waking”).",
  },
  "habit-getting-used-to-noun": {
    rule: "Adapting · getting used to + noun",
    hint: "Currently adapting to the new software system. Distinguish between: used to + V1 (past habit), didn't use to + V1, would + V1 (repeated past action, not a state), and be/get used to + V-ing/noun (accustomed to).",
    explanation: "Because of “are still ___” followed by a noun phrase, use “getting used to” (in the process of adapting).",
  },
  "habit-passive-tool-used-to-inf": {
    rule: "Object used for a purpose · be used to + V1 (passive of use)",
    hint: "Be careful: the subject is a tool (“A thermometer”) used for the purpose of measuring temperature. Distinguish between: used to + V1 (past habit), didn't use to + V1, would + V1 (repeated past action, not a state), and be/get used to + V-ing/noun (accustomed to).",
    explanation: "When the subject is an object or tool and the meaning is “used for (a purpose)”, it is the passive of “use” + to-infinitive: “is used to measure” (V1).",
  },
  "habit-present-habit-usually": {
    rule: "Present habit vs past habit · usually vs used to",
    hint: "Notice the time expression “nowadays”. “Used to” is only for the past! Distinguish between: used to + V1 (past habit), didn't use to + V1, would + V1 (repeated past action, not a state), and be/get used to + V-ing/noun (accustomed to).",
    explanation: "For a present habit (“Nowadays”), use the Present Simple + an adverb of frequency (“usually go”), not “used to”.",
  },
  "habit-used-to-past": {
    rule: "Past habit · used to + V1",
    hint: "A past habit that is no longer done now (followed by V1). Distinguish between: used to + V1 (past habit), didn't use to + V1, would + V1 (repeated past action, not a state), and be/get used to + V-ing/noun (accustomed to).",
    explanation: "Use “used to + V1” for a past habit that has stopped.",
  },
  "habit-used-to-state-live": {
    rule: "Past state · used to + V1",
    hint: "States a past living situation that has since changed. Distinguish between: used to + V1 (past habit), didn't use to + V1, would + V1 (repeated past action, not a state), and be/get used to + V-ing/noun (accustomed to).",
    explanation: "The blank is followed by the bare base verb “live” describing a past state, so use “used to”.",
  },
  "habit-used-to-verb-form": {
    rule: "Verb form after used to · V1",
    hint: "The subject is directly followed by “used to” (with no be/get) to describe a past habit. Distinguish between: used to + V1 (past habit), didn't use to + V1, would + V1 (repeated past action, not a state), and be/get used to + V-ing/noun (accustomed to).",
    explanation: "“Used to” (for past habits) is always followed by the base verb V1 (“ride”).",
  },
  "habit-used-to-vs-would-be": {
    rule: "Past state · used to be (not would be)",
    hint: "Describes what the building was in the past before its purpose changed. Distinguish between: used to + V1 (past habit), didn't use to + V1, would + V1 (repeated past action, not a state), and be/get used to + V-ing/noun (accustomed to).",
    explanation: "“Be a cinema” is a long-lasting past state, so you must use “used to”, not “would”.",
  },
  "habit-used-to-vs-would-state": {
    rule: "Past state · used to (not would)",
    hint: "“Have/own” and “be” are stative verbs, not repeated actions. Distinguish between: used to + V1 (past habit), didn't use to + V1, would + V1 (repeated past action, not a state), and be/get used to + V-ing/noun (accustomed to).",
    explanation: "For a past state such as owning a tree (“have”), you must use “used to” — “would” cannot be used for past states.",
  },
  "habit-would-repeated-action": {
    rule: "Repeated past habit · would + V1",
    hint: "A nostalgic repeated action in the past (“every summer when we were kids”). Distinguish between: used to + V1 (past habit), didn't use to + V1, would + V1 (repeated past action, not a state), and be/get used to + V-ing/noun (accustomed to).",
    explanation: "For repeated past actions with a clearly established time frame, we can use “would + V1” (or “used to”).",
  },
  "ext-invert-cleft-it": {
    rule: "It-Cleft Sentence · emphasizing the doer",
    hint: "The cleft structure “It was [person] ___ ...” emphasizes that it was Maya (not someone else) who found the bug.",
    explanation: "In an It-cleft sentence (“It is/was X who/that...”) emphasizing a person, use “who” or “that”.",
  },
  "ext-invert-cleft-what": {
    rule: "What-Cleft Sentence (Pseudo-cleft)",
    hint: "Means “The thing I really appreciate about this team is...”.",
    explanation: "A What-cleft sentence begins with “What + clause + is/was + emphasized focus”: “What I really appreciate ... is their honesty”.",
  },
  "ext-invert-cond-had": {
    rule: "Conditional Inversion · Type 3 (Had + S + V3)",
    hint: "Notice there is no “had” after the subject “we” (___ we known). This is an inverted form of “If we had known”.",
    explanation: "In a formal Third Conditional, “If we had known” can be inverted by dropping “if” and fronting “Had”: “Had we known”.",
  },
  "ext-invert-cond-should": {
    rule: "Conditional Inversion · Type 1 (Should + S + V1)",
    hint: "A formal equivalent of “If you should need...” often used in business emails.",
    explanation: "“Should you need...” is a formal conditional inversion replacing “If you need...”.",
  },
  "ext-invert-cond-were": {
    rule: "Conditional Inversion · Type 2 (Were + S)",
    hint: "Formal inversion of “If I were in your position”.",
    explanation: "In a formal Second Conditional, “If I were...” can be inverted to “Were I in your position...”.",
  },
  "ext-invert-emphatic-do": {
    rule: "Emphatic Do / Does / Did",
    hint: "Use the past auxiliary before the base verb “lock” to add strong emphasis (“I REALLY did lock it!”).",
    explanation: "In an affirmative sentence, adding “do / does / did + V1” gives strong emphasis (emphatic auxiliary): “I did lock...”.",
  },
  "ext-invert-hardly": {
    rule: "Hardly ... when (Past Perfect inversion)",
    hint: "The pattern “Hardly ... when” at the start of a sentence requires Past Perfect inversion (had + S + V3).",
    explanation: "After “Hardly” or “Scarcely” at the beginning of a sentence, use Past Perfect inversion: “Hardly had I left ... when ...”.",
  },
  "ext-invert-little": {
    rule: "Negative adverbial · Little did + S + V1",
    hint: "“Little” at the start of a sentence means “Not at all did he know/realize”.",
    explanation: "Negative “Little” at the start of a sentence requires auxiliary inversion: “Little did he know”.",
  },
  "ext-invert-never": {
    rule: "Negative adverbial · Never",
    hint: "“Never” at the beginning of a sentence places the auxiliary before the subject.",
    explanation: "After “never” at the start of a sentence, use inversion: “have I”.",
  },
  "ext-invert-nosooner": {
    rule: "No sooner ... than",
    hint: "Notice “sooner” is a comparative (-er); its partner word is the same as in a regular comparative.",
    explanation: "The fixed partner for “No sooner had + S + V3” is “than” (unlike “Hardly/Scarcely ... when”).",
  },
  "ext-invert-not-until": {
    rule: "Not until ... → inversion in the main clause",
    hint: "The phrase “Not until midnight” is placed at the start of the sentence.",
    explanation: "A negative phrase like “Not until ...” at the beginning of a sentence triggers inversion in the main clause: “did they finish”.",
  },
  "ext-invert-notonly": {
    rule: "Negative adverbial · Not only",
    hint: "After “not only” at the start, place the auxiliary verb before the subject.",
    explanation: "“Not only” at the beginning of a clause triggers inversion: “did she call”.",
  },
  "ext-invert-only": {
    rule: "Only then",
    hint: "After “only then” at the beginning, place “did” before the subject.",
    explanation: "“Only then” at the start of a sentence is followed by inversion: “did he notice”.",
  },
  "ext-invert-only-after": {
    rule: "Only after + clause → inversion in the main clause",
    hint: "The clause “Only after the meeting ended” opens the sentence, so the main clause uses inversion.",
    explanation: "When “Only after / Only when / Only if” opens a sentence, inversion happens in the main clause: “did I realize”.",
  },
  "ext-invert-seldom": {
    rule: "Negative adverbial · Seldom / Rarely",
    hint: "“Seldom” is a negative-meaning adverb placed at the start of the sentence.",
    explanation: "Negative frequency adverbs like “Seldom” or “Rarely” at the beginning of a sentence trigger auxiliary inversion: “Seldom do we see”.",
  },
  "ext-invert-under-no": {
    rule: "Under no circumstances",
    hint: "The strong negative phrase “Under no circumstances” at the start triggers modal inversion.",
    explanation: "The negative prepositional phrase “Under no circumstances” at the start of a sentence must be followed by modal + subject inversion: “should you”.",
  },
  "ext-modal-cant-have": {
    rule: "Negative past deduction · can't / couldn't have + V3",
    hint: "Expresses a logical conclusion that something was IMPOSSIBLE in the past.",
    explanation: "For a negative past deduction (something could not have happened), use “can't have + V3” or “couldn't have + V3” (not “mustn't have”).",
  },
  "ext-modal-deduction-cant-be": {
    rule: "Negative present deduction · can't be (not mustn't be)",
    hint: "Expresses logical impossibility right now (“She couldn't possibly be hungry already”).",
    explanation: "The opposite of “must be” (logical certainty) is “can't be” (logical impossibility). “Mustn't” is only used for prohibition.",
  },
  "ext-modal-had-better": {
    rule: "Urgent advice / warning · had better + V1",
    hint: "What verb form follows “had better” ('d better)?",
    explanation: "“Had better” ('d better) works like a modal and is followed directly by the base verb V1 without “to”: “We'd better leave”.",
  },
  "ext-modal-was-able-to": {
    rule: "Specific past achievement · was/were able to (not could)",
    hint: "This is a single difficult past event that people succeeded in overcoming (managed to), not a general ability.",
    explanation: "For a single specific achievement in a difficult past situation (= managed to), use “was/were able to”, not affirmative “could”.",
  },
  "ext-past-might": {
    rule: "Might have + V3",
    hint: "The speaker is expressing a possibility about the past.",
    explanation: "“Might have left” expresses a possibility that the keys were left behind.",
  },
  "ext-past-must": {
    rule: "Must have + V3",
    hint: "The speaker is drawing a strong conclusion from evidence.",
    explanation: "“Must have left” expresses a strong deduction about a past event.",
  },
  "ext-past-should": {
    rule: "Should have + V3",
    hint: "Use the form that expresses regret or advice about the past.",
    explanation: "“Should have studied” means studying harder was the right thing to do in the past.",
  },
  "modal-ability-neg-now": {
    rule: "Present inability · cannot",
    hint: "Expresses inability to attend dinner tonight. Choose the modal auxiliary that fits the sentence meaning.",
    explanation: "Use “cannot” (can't) to express being unable to do something in the present.",
  },
  "modal-ability-now-drive": {
    rule: "Present ability · can",
    hint: "Expresses present ability. Choose the modal auxiliary that fits the sentence meaning.",
    explanation: "Use “can” + V1 to express ability in the present.",
  },
  "modal-ability-now-swim": {
    rule: "Present ability · can",
    hint: "Expresses present ability. Choose the modal auxiliary that fits the sentence meaning.",
    explanation: "Use “can” + V1 to express ability in the present.",
  },
  "modal-ability-past-read": {
    rule: "Past ability · could",
    hint: "Expresses ability in the past (“before she started school”). Choose the modal auxiliary that fits the sentence meaning.",
    explanation: "Because the following clause is in the past (“started”), use “could”.",
  },
  "modal-ability-past-run": {
    rule: "Past ability · could",
    hint: "Expresses general ability in the past (“when he was young”). Choose the modal auxiliary that fits the sentence meaning.",
    explanation: "Use “could” (the past form of “can”) for general ability in the past.",
  },
  "modal-advice-doctor": {
    rule: "Advice · should",
    hint: "Giving advice to someone who is sick. Choose the modal auxiliary that fits the sentence meaning.",
    explanation: "Use “should” to recommend an action that is a good idea.",
  },
  "modal-advice-neg-late": {
    rule: "Negative advice · should not",
    hint: "Advising someone not to stay up late before an exam. Choose the modal auxiliary that fits the sentence meaning.",
    explanation: "Use “should not” (shouldn't) to advise someone against doing something.",
  },
  "modal-advice-neg-skip": {
    rule: "Negative advice · should not",
    hint: "Health advice against skipping breakfast. Choose the modal auxiliary that fits the sentence meaning.",
    explanation: "Use “should not” (shouldn't) for negative advice or recommendations.",
  },
  "modal-advice-rest": {
    rule: "Advice · should",
    hint: "Giving helpful advice or a recommendation. Choose the modal auxiliary that fits the sentence meaning.",
    explanation: "Use “should” + V1 to give advice or recommendations.",
  },
  "modal-obligation-helmet": {
    rule: "Obligation · must",
    hint: "A mandatory traffic safety rule. Choose the modal auxiliary that fits the sentence meaning.",
    explanation: "Use “must” to express obligation under safety rules.",
  },
  "modal-obligation-passport": {
    rule: "Obligation · must",
    hint: "A mandatory requirement for international travel. Choose the modal auxiliary that fits the sentence meaning.",
    explanation: "Use “must” to express necessity or a mandatory rule.",
  },
  "modal-obligation-seatbelt": {
    rule: "Obligation · must",
    hint: "A mandatory safety rule. Choose the modal auxiliary that fits the sentence meaning.",
    explanation: "Use “must” for strong obligation or official rules.",
  },
  "modal-permission-borrow": {
    rule: "Asking permission · may / can / could",
    hint: "Politely asking permission to borrow a pen. Choose the modal auxiliary that fits the sentence meaning.",
    explanation: "Use “May I…”, “Could I…”, or “Can I…” to politely ask for permission.",
  },
  "modal-possibility-asleep": {
    rule: "Possibility · might / may",
    hint: "An uncertain guess because the lights are already off. Choose the modal auxiliary that fits the sentence meaning.",
    explanation: "Use “might” or “may” to express a guess or present possibility.",
  },
  "modal-possibility-late": {
    rule: "Possibility · might / may",
    hint: "A possibility due to heavy traffic (not certain yet). Choose the modal auxiliary that fits the sentence meaning.",
    explanation: "Use “might” or “may” when something is possible but not certain.",
  },
  "modal-possibility-rain": {
    rule: "Possibility · might / may",
    hint: "A possibility that is not certain to happen. Choose the modal auxiliary that fits the sentence meaning.",
    explanation: "Use “might” or “may” to express an uncertain possibility.",
  },
  "modal-prohibition-park": {
    rule: "Prohibition · must not / cannot",
    hint: "A prohibition against parking in front of the emergency exit. Choose the modal auxiliary that fits the sentence meaning.",
    explanation: "Use “must not” (mustn't) or “cannot” for an official prohibition.",
  },
  "modal-prohibition-smoke": {
    rule: "Prohibition · must not / cannot",
    hint: "A strict prohibition inside the hospital. Choose the modal auxiliary that fits the sentence meaning.",
    explanation: "Use “must not” (mustn't) or “cannot” to express prohibition.",
  },
  "modal-request-help": {
    rule: "Polite request · could / would",
    hint: "Politely asking for help. Choose the modal auxiliary that fits the sentence meaning.",
    explanation: "Use “Could” or “Would” (or “Can”) at the start of a question to politely ask for help.",
  },
  "modal-request-window": {
    rule: "Polite request · could / would",
    hint: "Politely asking someone to do something. Choose the modal auxiliary that fits the sentence meaning.",
    explanation: "Use “Could” or “Would” for polite requests.",
  },
  "write-modals-cannot": {
    rule: "Modals",
    hint: "Look at the words around the blank and the meaning of the sentence. Open the topic guide if needed.",
    explanation: "Cannot expresses inability. Follow “cannot” with the base verb “open”. “Must not” expresses prohibition.",
  },
  "write-modals-could": {
    rule: "Modals",
    hint: "Look at the words around the blank and the meaning of the sentence. Open the topic guide if needed.",
    explanation: "Could expresses general past ability and is followed by the base verb “swim”, without “to” or “-ed”.",
  },
  "write-modals-may": {
    rule: "Modals",
    hint: "Look at the words around the blank and the meaning of the sentence. Open the topic guide if needed.",
    explanation: "May expresses possibility and is followed by the base verb “come”. Do not use “comes” or “to come” after “may”.",
  },
  "write-modals-must-not": {
    rule: "Modals",
    prompt: "You must ___ touch this wire. (prohibition)",
    hint: "Look at the words around the blank and the meaning of the sentence. Open the topic guide if needed.",
    explanation: "Must not + base verb expresses prohibition. “Do not have to” means not necessary, which has a different meaning.",
  },
  "write-modals-rest": {
    rule: "Modals",
    hint: "Look at the words around the blank and the meaning of the sentence. Open the topic guide if needed.",
    explanation: "Should for advice is followed by a base verb, such as “rest” or “get”.",
  },
  "write-modals-seatbelt": {
    rule: "Modals",
    hint: "Look at the words around the blank and the meaning of the sentence. Open the topic guide if needed.",
    explanation: "Must expresses strong obligation and is followed by “wear” without “to”.",
  },
  "write-modals-swim": {
    rule: "Modals",
    hint: "Look at the words around the blank and the meaning of the sentence. Open the topic guide if needed.",
    explanation: "Can expresses ability and is followed by the base verb “swim”.",
  },
};
