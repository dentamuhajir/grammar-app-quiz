import { example, token, type GuideVisual } from "./guideVisuals";

export const GERUND_GUIDE_VISUALS_EN: Record<string, GuideVisual> = {
  subject: {
    formula: [token("V-ing", "gerund"), token(" + verb + complement")],
    examples: [
      example("correct", "The activity of swimming acts as the subject.", token("Swimming", "gerund"), token(" is healthy.")),
      example("incorrect", "A bare base verb (V1) cannot name an activity as subject here.", token("Swim", "error"), token(" is healthy.")),
    ],
  },
  continuous: {
    formula: [token("Gerund: "), token("V-ing", "gerund"), token(" as an activity · Continuous: "), token("be + V-ing", "continuous")],
    examples: [
      example("compare", "Gerund: the activity of swimming is the subject.", token("Swimming", "gerund"), token(" is healthy.")),
      example("compare", "Continuous: an action happening right now.", token("She "), token("is swimming", "continuous"), token(" now.")),
    ],
  },
  preposition: {
    formula: [token("Preposition", "preposition"), token(" + "), token("V-ing", "gerund")],
    examples: [
      example("correct", "Improving names the activity after the preposition for.", token("This tool is useful "), token("for", "preposition"), token(" "), token("improving", "gerund"), token(" customer engagement.")),
      example("incorrect", "After the preposition for, use V-ing (improving).", token("This tool is useful "), token("for", "preposition"), token(" "), token("improve", "error"), token(" customer engagement.")),
    ],
  },
  twoTo: {
    formula: [token("Infinitive: "), token("to + V1", "infinitive"), token(" · Preposition: "), token("to", "preposition"), token(" + "), token("V-ing", "gerund")],
    examples: [
      example("correct", "To marks the infinitive after want.", token("I want "), token("to learn", "infinitive"), token(" English.")),
      example("correct", "To is a preposition in look forward to.", token("I look forward "), token("to", "preposition"), token(" "), token("meeting", "gerund"), token(" you.")),
      example("incorrect", "Use meeting (V-ing) after look forward to.", token("I look forward "), token("to", "preposition"), token(" "), token("meet", "error"), token(" you.")),
    ],
  },
  verbGerund: {
    formula: [token("enjoy / finish / avoid / mind / keep / suggest + "), token("V-ing", "gerund")],
    examples: [
      example("correct", "Enjoy is followed by a gerund.", token("I enjoy "), token("reading", "gerund"), token(" books.")),
      example("incorrect", "Enjoy + to-infinitive is incorrect.", token("I enjoy "), token("to read", "error"), token(" books.")),
    ],
  },
  verbInfinitive: {
    formula: [token("want / decide / plan / hope / promise / agree / need + "), token("to + V1", "infinitive")],
    examples: [
      example("correct", "Decide takes to + V1.", token("They decided "), token("to move", "infinitive"), token(" next month.")),
      example("incorrect", "Use to move after decided.", token("They decided "), token("moving", "error"), token(" next month.")),
    ],
  },
  person: {
    formula: [token("Verb + person (me/him/her/us/them) + "), token("to + V1", "infinitive")],
    examples: [
      example("correct", "Me is the person asked to wait.", token("She asked me "), token("to wait", "infinitive"), token(".")),
      example("incorrect", "Use the object pronoun me after asked.", token("She asked "), token("I", "error"), token(" to wait.")),
    ],
  },
  purpose: {
    formula: [token("Action + "), token("to + V1", "infinitive"), token(" (purpose)")],
    examples: [
      example("correct", "The purpose of calling is to confirm the meeting.", token("I called her "), token("to confirm", "infinitive"), token(" the meeting.")),
      example("incorrect", "Use to confirm (not for confirm) to state a purpose.", token("I called her "), token("for confirm", "error"), token(" the meeting.")),
    ],
  },
  responsibility: {
    formula: [token("Duty / goal + be + "), token("to + V1", "infinitive")],
    examples: [
      example("correct", "To ensure explains what the responsibility is.", token("My responsibility was "), token("to ensure", "infinitive"), token(" the data was accurate.")),
    ],
  },
  adjective: {
    formula: [token("Adjective + "), token("to + V1", "infinitive")],
    examples: [
      example("correct", "To check completes the adjective important.", token("It is important "), token("to check", "infinitive"), token(" the data.")),
      example("correct", "Interested takes the preposition in, followed by V-ing.", token("I am interested "), token("in", "preposition"), token(" "), token("learning", "gerund"), token(" English.")),
    ],
  },
  both: {
    formula: [token("like / love / hate / prefer + "), token("V-ing", "gerund"), token(" or "), token("to + V1", "infinitive")],
    examples: [
      example("correct", "Highlights the activity or experience of reading.", token("I like "), token("reading", "gerund"), token(".")),
      example("correct", "Also correct; can highlight a habit or choice.", token("I like "), token("to read", "infinitive"), token(".")),
    ],
  },
  stop: {
    collapsible: true,
    formula: [token("stop + "), token("V-ing", "gerund"), token(" ≠ stop + "), token("to + V1", "infinitive")],
    examples: [
      example("compare", "The activity of talking ends.", token("We stopped "), token("talking", "gerund"), token(".")),
      example("compare", "Paused another activity in order to talk.", token("We stopped "), token("to talk", "infinitive"), token(".")),
    ],
  },
  remember: {
    collapsible: true,
    formula: [token("remember + "), token("V-ing", "gerund"), token(" ≠ remember + "), token("to + V1", "infinitive")],
    examples: [
      example("compare", "Recalls a past memory of locking the door.", token("I remember "), token("locking", "gerund"), token(" the door.")),
      example("compare", "A reminder not to forget to do the task.", token("Remember "), token("to lock", "infinitive"), token(" the door.")),
    ],
  },
  try: {
    collapsible: true,
    formula: [token("try + "), token("V-ing", "gerund"), token(" ≠ try + "), token("to + V1", "infinitive")],
    examples: [
      example("compare", "Testing restarting as a solution.", token("Try "), token("restarting", "gerund"), token(" the app.")),
      example("compare", "Making an effort to restart (may not succeed).", token("Try "), token("to restart", "infinitive"), token(" the app.")),
    ],
  },
};
