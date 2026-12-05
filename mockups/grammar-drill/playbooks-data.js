// English content snapshot from the existing app. No runtime dependency on React.
window.PLAYBOOK_PREVIEW_DATA = {
  "categories": [
    {
      "id": "work",
      "label": "Work & Career"
    },
    {
      "id": "travel",
      "label": "Travel & Places"
    },
    {
      "id": "daily",
      "label": "Everyday Life"
    },
    {
      "id": "social",
      "label": "Social & Relationships"
    },
    {
      "id": "service",
      "label": "Services & Shopping"
    },
    {
      "id": "health",
      "label": "Health & Care"
    },
    {
      "id": "academic",
      "label": "Study & Academic"
    }
  ],
  "items": [
    {
      "id": "job-interview",
      "category": "work",
      "title": "Job Interview (General)",
      "subtitle": "Map useful language patterns for your current role, past achievements, daily skills, and career goals.",
      "badge": "Career",
      "situations": [
        {
          "id": "current-project",
          "title": "Current Role & Active Projects",
          "label": "Current project",
          "tense": "Present Continuous",
          "formula": "am/is/are + V-ing",
          "purpose": "Explain activities, tasks, or projects that are actively in progress right now.",
          "support": [
            {
              "tense": "Present Simple",
              "formula": "V1 / V-s",
              "use": "Describe routine responsibilities or regular workflows in your role."
            },
            {
              "tense": "Present Perfect Continuous",
              "formula": "have/has + been + V-ing",
              "use": "State how long you have been working on that project or role."
            }
          ],
          "example": [
            {
              "text": "Right now, "
            },
            {
              "text": "I'm leading a customer onboarding revamp",
              "tone": "primary",
              "label": "Present Continuous"
            },
            {
              "text": " for our operations team. Day to day, "
            },
            {
              "text": "I coordinate with clients and track weekly milestones",
              "tone": "secondary",
              "label": "Present Simple"
            },
            {
              "text": ", and "
            },
            {
              "text": "I've been managing this initiative for about three months",
              "tone": "tertiary",
              "label": "Present Perfect Continuous"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "I leading a new project.",
            "right": "I am leading a new project.",
            "note": "Use am/is/are before V-ing for an activity in progress."
          },
          "links": [
            {
              "kind": "tense",
              "id": "presentContinuous"
            },
            {
              "kind": "tense",
              "id": "presentPerfectContinuous"
            }
          ]
        },
        {
          "id": "past-experience",
          "title": "Work Experience & Past Achievements",
          "label": "Past experience",
          "tense": "Present Perfect & Past Simple",
          "formula": "have/has + V3  /  V2",
          "purpose": "Use Present Perfect for general experience still relevant today, and Past Simple for one finished achievement at a specific past time.",
          "support": [
            {
              "tense": "Past Continuous",
              "formula": "was/were + V-ing",
              "use": "Set the background situation when a challenge happened."
            }
          ],
          "example": [
            {
              "text": "Over the past few years, "
            },
            {
              "text": "I have managed several cross-functional campaigns",
              "tone": "primary",
              "label": "Present Perfect"
            },
            {
              "text": ". For example, at my previous company, "
            },
            {
              "text": "I redesigned our reporting process and cut weekly prep time by 40%",
              "tone": "secondary",
              "label": "Past Simple"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "I have led that project last year.",
            "right": "I led that project last year.",
            "note": "Use Past Simple with a finished past time such as last year."
          },
          "links": [
            {
              "kind": "tense",
              "id": "presentPerfect"
            },
            {
              "kind": "tense",
              "id": "pastSimple"
            }
          ]
        },
        {
          "id": "skills-habits",
          "title": "Skills, Tools & Work Habits",
          "label": "Skills & tools",
          "tense": "Present Simple",
          "formula": "V1 / V-s",
          "purpose": "Describe tools, methods, strengths, or work habits you regularly use today.",
          "support": [
            {
              "tense": "Past Simple",
              "formula": "V2",
              "use": "Mention tools or workflows you used in an older job but no longer use."
            }
          ],
          "example": [
            {
              "text": "Currently, "
            },
            {
              "text": "I use Notion, Excel, and Looker Studio every day",
              "tone": "primary",
              "label": "Present Simple"
            },
            {
              "text": ", and "
            },
            {
              "text": "I always start my morning by reviewing team priorities",
              "tone": "primary",
              "label": "Present Simple"
            },
            {
              "text": ". In my previous role, "
            },
            {
              "text": "we relied mostly on manual spreadsheets",
              "tone": "secondary",
              "label": "Past Simple"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "She use this tool every day.",
            "right": "She uses this tool every day.",
            "note": "Add -s to the verb with he/she/it in positive Present Simple sentences."
          },
          "links": [
            {
              "kind": "tense",
              "id": "presentSimple"
            },
            {
              "kind": "topic",
              "id": "agreement"
            }
          ]
        },
        {
          "id": "career-goals",
          "title": "Career Goals & Next Steps",
          "label": "Career goals",
          "tense": "be going to / would like to",
          "formula": "am going to + V1  /  would like to + V1",
          "purpose": "Express clear career intentions, growth plans, and how you want to contribute.",
          "support": [
            {
              "tense": "Future Simple",
              "formula": "will + V1",
              "use": "Share confident expectations or promises about your contribution."
            }
          ],
          "example": [
            {
              "text": "In the next two years, "
            },
            {
              "text": "I'd like to grow into a team lead role",
              "tone": "primary",
              "label": "would like to"
            },
            {
              "text": ". "
            },
            {
              "text": "I'm going to focus on improving my leadership skills",
              "tone": "secondary",
              "label": "be going to"
            },
            {
              "text": ", and I believe "
            },
            {
              "text": "this position will give me the right challenge",
              "tone": "tertiary",
              "label": "Future Simple"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "I would like grow into a team lead role.",
            "right": "I would like to grow into a team lead role.",
            "note": "Use would like to + base verb to express an ambition politely."
          },
          "links": [
            {
              "kind": "topic",
              "id": "modals"
            },
            {
              "kind": "topic",
              "id": "gerunds"
            }
          ]
        }
      ],
      "tips": [
        {
          "title": "Focus on time, not tense names",
          "detail": "Ask yourself: is it happening now, a habit, a finished past story, or experience up to today?"
        },
        {
          "title": "Story flow beats 100% perfection",
          "detail": "Do not freeze over grammar. As long as your time context is clear, interviewers will follow your story easily."
        }
      ],
      "quiz": [
        {
          "prompt": "What project are you working on at the moment?",
          "cue": "Active project right now",
          "options": [
            "Present Continuous",
            "Past Simple",
            "Past Perfect"
          ],
          "answer": "Present Continuous",
          "explanation": "Use Present Continuous (am/is/are + V-ing) for work actively happening right now."
        },
        {
          "prompt": "Tell me about a big challenge you solved at your last job.",
          "cue": "Specific finished event in the past",
          "options": [
            "Present Simple",
            "Past Simple",
            "Future Simple"
          ],
          "answer": "Past Simple",
          "explanation": "Your last job is a finished past period, so Past Simple (V2) is the main tense."
        },
        {
          "prompt": "What tools or habits help you stay organized every day?",
          "cue": "Daily routine and current skills",
          "options": [
            "Present Simple",
            "Past Continuous",
            "Present Perfect Continuous"
          ],
          "answer": "Present Simple",
          "explanation": "Daily habits, routines, and tools you regularly use take Present Simple (V1)."
        },
        {
          "prompt": "How long have you been handling this responsibility?",
          "cue": "Duration from past until now",
          "options": [
            "Past Simple",
            "Present Perfect Continuous",
            "Future Simple"
          ],
          "answer": "Present Perfect Continuous",
          "explanation": "Use Present Perfect Continuous (have been + V-ing) to emphasize how long an ongoing task has lasted."
        },
        {
          "prompt": "What would you like to achieve in this role?",
          "cue": "Express a professional ambition politely",
          "options": [
            "I'd like to help the team improve its workflow.",
            "I helped the team yesterday.",
            "You must give me a promotion."
          ],
          "answer": "I'd like to help the team improve its workflow.",
          "explanation": "Would like to expresses an ambition politely and directly answers the question."
        }
      ]
    },
    {
      "id": "holiday-stories",
      "category": "travel",
      "title": "Holiday & Travel Stories",
      "subtitle": "Tell engaging travel stories by mixing main events, vivid scenery, first-time moments, and lasting impressions.",
      "badge": "Storytelling",
      "situations": [
        {
          "id": "holiday-main-events",
          "title": "Main Events & Itinerary",
          "label": "Main trip events",
          "tense": "Past Simple",
          "formula": "V2 / was / were",
          "purpose": "Move the story forward step by step: where you went, what you ate, and what you did.",
          "support": [
            {
              "tense": "Time Connectors",
              "formula": "First, then, after that, finally",
              "use": "Connect events smoothly so the listener can follow your trip."
            }
          ],
          "example": [
            {
              "text": "Last month, "
            },
            {
              "text": "we flew to Yogyakarta and stayed near Malioboro",
              "tone": "primary",
              "label": "Past Simple"
            },
            {
              "text": ". On the first day, "
            },
            {
              "text": "we visited Prambanan Temple and tried local street food",
              "tone": "primary",
              "label": "Past Simple"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "We go to the beach yesterday.",
            "right": "We went to the beach yesterday.",
            "note": "A finished trip event takes the past form of the verb."
          },
          "links": [
            {
              "kind": "tense",
              "id": "pastSimple"
            },
            {
              "kind": "topic",
              "id": "conjunctions"
            }
          ]
        },
        {
          "id": "holiday-scene",
          "title": "Setting the Scene & Atmosphere",
          "label": "Scenery / atmosphere",
          "tense": "Past Continuous",
          "formula": "was/were + V-ing",
          "purpose": "Describe what was happening in the background (weather, crowd, scenery) when a memorable moment occurred.",
          "support": [
            {
              "tense": "Past Simple",
              "formula": "when + V2",
              "use": "Introduce the sudden or standout moment during that scene."
            }
          ],
          "example": [
            {
              "text": "The sun "
            },
            {
              "text": "was setting and local musicians were playing near the beach",
              "tone": "primary",
              "label": "Past Continuous"
            },
            {
              "text": " when "
            },
            {
              "text": "we found a quiet café with an ocean view",
              "tone": "secondary",
              "label": "Past Simple"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "People was swimming when we arrived.",
            "right": "People were swimming when we arrived.",
            "note": "Use were with a plural subject for an ongoing background action."
          },
          "links": [
            {
              "kind": "tense",
              "id": "pastContinuous"
            },
            {
              "kind": "tense",
              "id": "pastSimple"
            }
          ]
        },
        {
          "id": "holiday-before",
          "title": "First-Time Moments & Earlier Background",
          "label": "Before that moment",
          "tense": "Past Perfect",
          "formula": "had + V3",
          "purpose": "Show something that happened (or had never happened) before a moment in your trip.",
          "support": [
            {
              "tense": "Past Simple",
              "formula": "V2",
              "use": "Anchor the main past moment you are comparing against."
            }
          ],
          "example": [
            {
              "text": "I was really amazed",
              "tone": "secondary",
              "label": "Past Simple"
            },
            {
              "text": " because "
            },
            {
              "text": "I had never seen a sunrise above the clouds before",
              "tone": "primary",
              "label": "Past Perfect"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "I had never saw the ocean before that trip.",
            "right": "I had never seen the ocean before that trip.",
            "note": "Past Perfect uses had + past participle for a time before another past event."
          },
          "links": [
            {
              "kind": "tense",
              "id": "pastPerfect"
            },
            {
              "kind": "tense",
              "id": "pastSimple"
            }
          ]
        },
        {
          "id": "holiday-takeaway",
          "title": "Overall Impression & Recommendations",
          "label": "Impression up to now",
          "tense": "Present Perfect",
          "formula": "have/has + V3",
          "purpose": "Sum up how the trip ranks in your life experience up to today.",
          "support": [
            {
              "tense": "Present Simple",
              "formula": "V1 / is",
              "use": "Give general facts or recommendations about the destination."
            }
          ],
          "example": [
            {
              "text": "Honestly, it's the most relaxing trip "
            },
            {
              "text": "I have ever taken",
              "tone": "primary",
              "label": "Present Perfect"
            },
            {
              "text": ". "
            },
            {
              "text": "The food there is amazing and the locals are super friendly",
              "tone": "secondary",
              "label": "Present Simple"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "I have been to Bali last year.",
            "right": "I went to Bali last year.",
            "note": "Use Past Simple with last year; use Present Perfect for experience without a finished past date."
          },
          "links": [
            {
              "kind": "tense",
              "id": "presentPerfect"
            },
            {
              "kind": "tense",
              "id": "pastSimple"
            }
          ]
        }
      ],
      "tips": [
        {
          "title": "Start with Past Simple, spice it up with Past Continuous",
          "detail": "Past Simple carries 80% of a travel story. Add one Past Continuous sentence to make the listener feel like they were there."
        },
        {
          "title": "Watch out for common irregular verbs",
          "detail": "Go → went, eat → ate, see → saw, take → took, fly → flew, buy → bought cover almost every travel story."
        }
      ],
      "quiz": [
        {
          "prompt": "What were people doing on the beach when you arrived?",
          "cue": "Background scene in progress",
          "options": [
            "Past Continuous",
            "Present Perfect",
            "Future Simple"
          ],
          "answer": "Past Continuous",
          "explanation": "Use Past Continuous (was/were + V-ing) to paint the ongoing scene around you."
        },
        {
          "prompt": "What did you do on the second day of your trip?",
          "cue": "Sequence of finished past actions",
          "options": [
            "Present Simple",
            "Past Simple",
            "Present Continuous"
          ],
          "answer": "Past Simple",
          "explanation": "Use Past Simple (V2) to tell the main sequence of finished actions on a specific day of your trip."
        },
        {
          "prompt": "Have you ever been to a place that surprised you like that?",
          "cue": "Life experience up to now",
          "options": [
            "Present Perfect",
            "Past Continuous",
            "be going to"
          ],
          "answer": "Present Perfect",
          "explanation": "Life experiences without a fixed past date use Present Perfect (have/has + V3)."
        },
        {
          "prompt": "Had you ever flown before that trip?",
          "cue": "Experience before a past reference point",
          "options": [
            "Past Simple",
            "Past Perfect",
            "Future Simple"
          ],
          "answer": "Past Perfect",
          "explanation": "Had + past participle places the earlier experience before that trip."
        },
        {
          "prompt": "How was your trip? Tell me one thing you did yesterday.",
          "cue": "Share a finished trip event",
          "options": [
            "We visited the old town yesterday.",
            "We have visited the old town yesterday.",
            "We will visit the old town tomorrow."
          ],
          "answer": "We visited the old town yesterday.",
          "explanation": "Visited describes a finished event yesterday and answers the request."
        }
      ]
    },
    {
      "id": "daily-catchup",
      "category": "daily",
      "title": "Daily Life & Weekend Catch-Up",
      "subtitle": "Sound natural in casual chats about routines, what you've been up to lately, and how your weekend went.",
      "badge": "Everyday",
      "situations": [
        {
          "id": "daily-routines",
          "title": "Routines, Work & Hobbies",
          "label": "Routines & hobbies",
          "tense": "Present Simple",
          "formula": "V1 / V-s",
          "purpose": "Talk about habits, likes, schedules, and things that are generally true.",
          "support": [
            {
              "tense": "Frequency Adverbs",
              "formula": "usually, often, on weekends",
              "use": "Show how often you do a habit."
            }
          ],
          "example": [
            {
              "text": "Usually, "
            },
            {
              "text": "I wake up around six and go for a quick jog",
              "tone": "primary",
              "label": "Present Simple"
            },
            {
              "text": ". On weekends, "
            },
            {
              "text": "I love trying new coffee shops with friends",
              "tone": "primary",
              "label": "Present Simple"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "I am usually walk to work.",
            "right": "I usually walk to work.",
            "note": "A routine uses Present Simple; do not add am before a base verb."
          },
          "links": [
            {
              "kind": "tense",
              "id": "presentSimple"
            },
            {
              "kind": "sentence",
              "id": "frequencyAdverbs"
            }
          ]
        },
        {
          "id": "daily-busy-lately",
          "title": "What You're Busy With These Days",
          "label": "Busy lately",
          "tense": "Present Continuous",
          "formula": "am/is/are + V-ing",
          "purpose": "Share temporary projects, new classes, or things keeping you busy this week or month.",
          "support": [
            {
              "tense": "Present Perfect Continuous",
              "formula": "have/has been + V-ing",
              "use": "Emphasize recent repeated activity up to now ('I've been learning...')."
            }
          ],
          "example": [
            {
              "text": "These days, "
            },
            {
              "text": "I'm preparing for a half-marathon",
              "tone": "primary",
              "label": "Present Continuous"
            },
            {
              "text": ", so "
            },
            {
              "text": "I've been training almost every evening",
              "tone": "secondary",
              "label": "Present Perfect Continuous"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "I learning Spanish this month.",
            "right": "I am learning Spanish this month.",
            "note": "Use am/is/are + V-ing for a temporary activity around now."
          },
          "links": [
            {
              "kind": "tense",
              "id": "presentContinuous"
            },
            {
              "kind": "tense",
              "id": "presentPerfectContinuous"
            }
          ]
        },
        {
          "id": "daily-recent-news",
          "title": "Recent News & Life Updates",
          "label": "Fresh news",
          "tense": "Present Perfect",
          "formula": "have/has + V3",
          "purpose": "Announce fresh news or changes without focusing on the exact date.",
          "support": [
            {
              "tense": "Past Simple",
              "formula": "V2",
              "use": "Add details once you mention when it happened."
            }
          ],
          "example": [
            {
              "text": "I've just moved to a new apartment",
              "tone": "primary",
              "label": "Present Perfect"
            },
            {
              "text": "! "
            },
            {
              "text": "We unpacked the last boxes on Sunday",
              "tone": "secondary",
              "label": "Past Simple"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "She has just start a new job.",
            "right": "She has just started a new job.",
            "note": "Present Perfect uses have/has + past participle to announce fresh news."
          },
          "links": [
            {
              "kind": "tense",
              "id": "presentPerfect"
            },
            {
              "kind": "tense",
              "id": "pastSimple"
            }
          ]
        },
        {
          "id": "daily-weekend",
          "title": "How Your Weekend Went",
          "label": "Last weekend",
          "tense": "Past Simple",
          "formula": "V2 / was / were",
          "purpose": "Recap what you did on Saturday and Sunday.",
          "support": [
            {
              "tense": "Present Simple",
              "formula": "is / feels",
              "use": "Share how you feel now or general opinions about a place/movie."
            }
          ],
          "example": [
            {
              "text": "My weekend was pretty chill",
              "tone": "primary",
              "label": "Past Simple"
            },
            {
              "text": ". "
            },
            {
              "text": "I cooked pasta at home and watched a great documentary",
              "tone": "primary",
              "label": "Past Simple"
            },
            {
              "text": ". "
            },
            {
              "text": "I really recommend it",
              "tone": "secondary",
              "label": "Present Simple"
            },
            {
              "text": "!"
            }
          ],
          "mistake": {
            "wrong": "I did not went out last weekend.",
            "right": "I did not go out last weekend.",
            "note": "After did not, use the base verb rather than the past form."
          },
          "links": [
            {
              "kind": "tense",
              "id": "pastSimple"
            }
          ]
        }
      ],
      "tips": [
        {
          "title": "Notice the switch from Present Perfect to Past Simple",
          "detail": "Open with news ('I've just started a new class!'), then switch to Past Simple for details ('My first session was on Monday')."
        }
      ],
      "quiz": [
        {
          "prompt": "How was your weekend? Did you go anywhere?",
          "cue": "Finished weekend events",
          "options": [
            "Past Simple",
            "Present Continuous",
            "Future Simple"
          ],
          "answer": "Past Simple",
          "explanation": "Last weekend is over, so answer with Past Simple (was/were, V2)."
        },
        {
          "prompt": "What have you been busy with lately?",
          "cue": "Temporary ongoing focus",
          "options": [
            "Past Perfect",
            "Present Continuous",
            "Future Simple"
          ],
          "answer": "Present Continuous",
          "explanation": "Present Continuous (or Present Perfect Continuous) describes what is keeping you busy these days."
        },
        {
          "prompt": "What do you usually do after work?",
          "cue": "A regular after-work habit",
          "options": [
            "Present Perfect",
            "Present Simple",
            "Past Perfect"
          ],
          "answer": "Present Simple",
          "explanation": "Usually signals a regular habit, so use Present Simple."
        },
        {
          "prompt": "Any news? I've heard you have a new job!",
          "cue": "Confirm fresh news without a finished past date",
          "options": [
            "Yes, I've just started a new job!",
            "Yes, I will start it last week.",
            "Yes, I have start a new job."
          ],
          "answer": "Yes, I've just started a new job!",
          "explanation": "Have just started announces fresh news with the correct past participle."
        },
        {
          "prompt": "How was your weekend?",
          "cue": "Answer about the weekend that has ended",
          "options": [
            "I usually go hiking.",
            "I went hiking with my sister.",
            "I am going hiking next weekend."
          ],
          "answer": "I went hiking with my sister.",
          "explanation": "Went gives a relevant account of a finished weekend activity."
        }
      ]
    },
    {
      "id": "work-study-update",
      "category": "work",
      "title": "Work & Study Progress Update",
      "subtitle": "Give clear, structured status updates in meetings, standups, or group projects: done, in progress, and next.",
      "badge": "Productivity",
      "situations": [
        {
          "id": "update-done",
          "title": "Completed Tasks",
          "label": "Done / completed",
          "tense": "Past Simple & Present Perfect",
          "formula": "V2  /  have/has + V3",
          "purpose": "Use Past Simple when naming when you finished (yesterday), or Present Perfect to highlight the current ready state.",
          "support": [],
          "example": [
            {
              "text": "Yesterday, "
            },
            {
              "text": "I finished the first draft of the presentation",
              "tone": "primary",
              "label": "Past Simple"
            },
            {
              "text": ", and "
            },
            {
              "text": "I've already shared it in the group folder",
              "tone": "secondary",
              "label": "Present Perfect"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "I have finished the draft yesterday.",
            "right": "I finished the draft yesterday.",
            "note": "A specific finished time calls for Past Simple; omit it when highlighting a current result with Present Perfect."
          },
          "links": [
            {
              "kind": "tense",
              "id": "pastSimple"
            },
            {
              "kind": "tense",
              "id": "presentPerfect"
            }
          ]
        },
        {
          "id": "update-ongoing",
          "title": "Ongoing Work & Duration",
          "label": "In progress",
          "tense": "Present Continuous",
          "formula": "am/is/are + V-ing",
          "purpose": "Show what you are actively working on today, plus how long if there's a delay or deep focus.",
          "support": [
            {
              "tense": "Present Perfect Continuous",
              "formula": "have/has been + V-ing",
              "use": "Mention how long you've been working on or waiting for something."
            }
          ],
          "example": [
            {
              "text": "Today, "
            },
            {
              "text": "I'm reviewing the survey numbers",
              "tone": "primary",
              "label": "Present Continuous"
            },
            {
              "text": ". "
            },
            {
              "text": "I've been waiting for the final data from Finance since Monday",
              "tone": "secondary",
              "label": "Present Perfect Continuous"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "I have been wait since Monday.",
            "right": "I have been waiting since Monday.",
            "note": "Use have/has been + V-ing for an ongoing activity that started earlier."
          },
          "links": [
            {
              "kind": "tense",
              "id": "presentContinuous"
            },
            {
              "kind": "tense",
              "id": "presentPerfectContinuous"
            }
          ]
        },
        {
          "id": "update-next",
          "title": "Next Steps & Blockers",
          "label": "Next steps",
          "tense": "be going to",
          "formula": "am/is/are going to + V1",
          "purpose": "State your planned next action clearly, and use Present Simple to describe any current blocker.",
          "support": [
            {
              "tense": "Present Simple",
              "formula": "need / wait / block",
              "use": "State facts about what you need right now."
            }
          ],
          "example": [
            {
              "text": "Next, "
            },
            {
              "text": "I'm going to update the budget slides",
              "tone": "primary",
              "label": "be going to"
            },
            {
              "text": ", so "
            },
            {
              "text": "I just need quick approval from the manager",
              "tone": "secondary",
              "label": "Present Simple"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "I going to update the slides.",
            "right": "I am going to update the slides.",
            "note": "The plan pattern is am/is/are going to + base verb."
          },
          "links": [
            {
              "kind": "tense",
              "id": "futureSimple"
            },
            {
              "kind": "sentence",
              "id": "sentenceStructure"
            }
          ]
        }
      ],
      "tips": [
        {
          "title": "Use the 3-beat rhythm: Yesterday → Today → Next",
          "detail": "Past Simple → Present Continuous → be going to. Three clean sentences are enough for almost any status update."
        }
      ],
      "quiz": [
        {
          "prompt": "What are you planning to tackle after lunch?",
          "cue": "Planned next action",
          "options": [
            "be going to",
            "Past Simple",
            "Past Perfect"
          ],
          "answer": "be going to",
          "explanation": "Use 'be going to + V1' for an intentional plan you already decided on."
        },
        {
          "prompt": "Have you sent the revised report to the client yet?",
          "cue": "Current completion status",
          "options": [
            "Present Perfect",
            "Past Continuous",
            "Present Simple"
          ],
          "answer": "Present Perfect",
          "explanation": "Present Perfect (have/has + V3) checks or confirms whether something is done up to now."
        },
        {
          "prompt": "What are you working on right now?",
          "cue": "An activity in progress now",
          "options": [
            "Past Perfect",
            "Future Simple",
            "Present Continuous"
          ],
          "answer": "Present Continuous",
          "explanation": "Use am/is/are + V-ing for work in progress right now."
        },
        {
          "prompt": "When did you finish the draft?",
          "cue": "Give a specific finished time",
          "options": [
            "I finished it yesterday.",
            "I have finished it yesterday.",
            "I finish it tomorrow."
          ],
          "answer": "I finished it yesterday.",
          "explanation": "Past Simple fits a finished event with the specific time yesterday."
        },
        {
          "prompt": "Could you send the slides after the manager approves them?",
          "cue": "Agree to a request with a clear next step",
          "options": [
            "I sent them tomorrow.",
            "Yes, I'll send them as soon as I get approval.",
            "You should sent them."
          ],
          "answer": "Yes, I'll send them as soon as I get approval.",
          "explanation": "The reply politely agrees and states the next step. Use Present Simple after as soon as for this future time clause."
        }
      ]
    },
    {
      "id": "plans-advice",
      "category": "social",
      "title": "Making Plans & Giving Advice",
      "subtitle": "Arrange meetups, react spontaneously, offer polite suggestions, and discuss realistic options smoothly.",
      "badge": "Social",
      "situations": [
        {
          "id": "fixed-plans",
          "title": "Fixed Arrangements & Plans",
          "label": "Fixed plans",
          "tense": "Present Continuous / be going to",
          "formula": "am/is/are + V-ing  /  going to + V1",
          "purpose": "Talk about appointments, bookings, or plans you already arranged.",
          "support": [],
          "example": [
            {
              "text": "We're meeting at the station at nine",
              "tone": "primary",
              "label": "Present Continuous"
            },
            {
              "text": ", and "
            },
            {
              "text": "we're going to grab breakfast nearby",
              "tone": "secondary",
              "label": "be going to"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "We meeting at nine tomorrow.",
            "right": "We are meeting at nine tomorrow.",
            "note": "Present Continuous needs am/is/are, including for a future arrangement."
          },
          "links": [
            {
              "kind": "tense",
              "id": "presentContinuous"
            },
            {
              "kind": "sentence",
              "id": "timePrepositions"
            }
          ]
        },
        {
          "id": "spontaneous-will",
          "title": "Spontaneous Decisions & Offers",
          "label": "On-the-spot offer",
          "tense": "Future Simple (will)",
          "formula": "will / 'll + V1",
          "purpose": "Decide something on the spot, volunteer to help, or make a quick promise.",
          "support": [],
          "example": [
            {
              "text": "Oh, you forgot your umbrella? Don't worry, "
            },
            {
              "text": "I'll bring an extra one for you",
              "tone": "primary",
              "label": "Future Simple (will)"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "I will to bring an umbrella.",
            "right": "I will bring an umbrella.",
            "note": "Use will + base verb without to for a spontaneous offer."
          },
          "links": [
            {
              "kind": "tense",
              "id": "futureSimple"
            },
            {
              "kind": "topic",
              "id": "modals"
            }
          ]
        },
        {
          "id": "giving-advice",
          "title": "Suggestions & Polite Advice",
          "label": "Advice & options",
          "tense": "Modals (should / could / might)",
          "formula": "should / could / might + V1",
          "purpose": "Use 'should' for clear advice, 'could' for friendly options, and 'might' for gentle possibilities.",
          "support": [],
          "example": [
            {
              "text": "You should book the tickets early",
              "tone": "primary",
              "label": "should (advice)"
            },
            {
              "text": ", or "
            },
            {
              "text": "we could take the morning train instead",
              "tone": "secondary",
              "label": "could (option)"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "You should to book early.",
            "right": "You should book early.",
            "note": "Should, could, and might take a base verb without to."
          },
          "links": [
            {
              "kind": "topic",
              "id": "modals"
            },
            {
              "kind": "sentence",
              "id": "modals"
            }
          ]
        },
        {
          "id": "real-conditions",
          "title": "Realistic Conditions & Backup Plans",
          "label": "Backup plan (If)",
          "tense": "Conditional Type 1",
          "formula": "If + V1, ... will/can + V1",
          "purpose": "Discuss backup plans depending on weather, time, or availability.",
          "support": [],
          "example": [
            {
              "text": "If "
            },
            {
              "text": "it rains in the afternoon",
              "tone": "primary",
              "label": "If + Present Simple"
            },
            {
              "text": ", "
            },
            {
              "text": "we'll move our hangout to an indoor café",
              "tone": "secondary",
              "label": "will + V1"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "If it will rain, we will stay inside.",
            "right": "If it rains, we will stay inside.",
            "note": "For this real future condition, use Present Simple in the if-clause and will + base verb in the result."
          },
          "links": [
            {
              "kind": "topic",
              "id": "conditionals"
            },
            {
              "kind": "sentence",
              "id": "conditionals"
            }
          ]
        }
      ],
      "tips": [
        {
          "title": "Never put 'will' right after 'if' in Type 1",
          "detail": "Say 'If it rains, we will stay inside' — not 'If it will rain'."
        }
      ],
      "quiz": [
        {
          "prompt": "Oh no, I didn't bring enough cash for the parking fee.",
          "cue": "Spontaneous offer right now",
          "options": [
            "Future Simple (will)",
            "Past Simple",
            "Present Perfect"
          ],
          "answer": "Future Simple (will)",
          "explanation": "For an instant offer decided at the moment of speaking, use 'I'll + V1' ('I'll cover it for you')."
        },
        {
          "prompt": "What should we do if the outdoor restaurant is full?",
          "cue": "Realistic backup condition",
          "options": [
            "Conditional Type 1",
            "Past Continuous",
            "Past Perfect"
          ],
          "answer": "Conditional Type 1",
          "explanation": "Use Conditional Type 1 (If + Present Simple, will/can + V1) for realistic backup plans."
        },
        {
          "prompt": "I'm worried the tickets will sell out. What do you suggest?",
          "cue": "Give advice using should",
          "options": [
            "should + V1",
            "should + to + V1",
            "should + V-ing"
          ],
          "answer": "should + V1",
          "explanation": "Should takes a base verb: You should book early."
        },
        {
          "prompt": "I've forgotten my umbrella. Could you help?",
          "cue": "Make a spontaneous helpful offer",
          "options": [
            "I'll bring a spare one for you.",
            "I brought one last year.",
            "You should to buy one."
          ],
          "answer": "I'll bring a spare one for you.",
          "explanation": "I'll + base verb makes a natural offer at the moment of speaking."
        },
        {
          "prompt": "What will we do if it rains tomorrow?",
          "cue": "State a realistic backup plan",
          "options": [
            "If it will rain, we stay inside.",
            "If it rains, we'll meet at the indoor cafe.",
            "If it rained yesterday, we met outside."
          ],
          "answer": "If it rains, we'll meet at the indoor cafe.",
          "explanation": "Present Simple in the if-clause and will in the result describe a realistic future plan."
        }
      ]
    },
    {
      "id": "ordering-food",
      "category": "service",
      "title": "Ordering Food & Drinks",
      "subtitle": "Order politely, choose quantities, ask for recommendations, and request changes.",
      "badge": "Food & Drink",
      "situations": [
        {
          "id": "food-polite-order",
          "title": "Place a Polite Order",
          "label": "Order politely",
          "tense": "would like / can / could",
          "formula": "I'd like + noun / Could I get + noun?",
          "purpose": "Use would like to state your order, or can/could to make a polite request.",
          "support": [
            {
              "tense": "would like to + V1",
              "formula": "I'd like to order ...",
              "use": "Add to before a verb, but not before a noun."
            }
          ],
          "example": [
            {
              "text": "I'd like a latte, please.",
              "tone": "primary",
              "label": "would like + noun"
            },
            {
              "text": " "
            },
            {
              "text": "Could I get it to go?",
              "tone": "secondary",
              "label": "could + V1"
            }
          ],
          "mistake": {
            "wrong": "I'd like to a latte.",
            "right": "I'd like a latte.",
            "note": "A noun follows would like directly; use to only before a verb."
          },
          "links": [
            {
              "kind": "topic",
              "id": "modals"
            },
            {
              "kind": "sentence",
              "id": "modals"
            }
          ]
        },
        {
          "id": "food-quantities",
          "title": "Choose Portions & Quantities",
          "label": "Portions & amounts",
          "tense": "Countable / Uncountable & Quantifiers",
          "formula": "some + plural/uncountable noun / a little + uncountable noun",
          "purpose": "Use portions or containers to count food and drinks, and quantifiers for amounts.",
          "support": [
            {
              "tense": "Countable nouns",
              "formula": "two cups of ...",
              "use": "Count the cups, not the uncountable substance."
            }
          ],
          "example": [
            {
              "text": "Could we have "
            },
            {
              "text": "some rice",
              "tone": "primary",
              "label": "some + uncountable noun"
            },
            {
              "text": " and "
            },
            {
              "text": "two glasses of water",
              "tone": "secondary",
              "label": "container + of + noun"
            },
            {
              "text": ", please?"
            }
          ],
          "mistake": {
            "wrong": "Could we have a few rice?",
            "right": "Could we have a little rice?",
            "note": "Rice is uncountable in this use. A little describes its amount; a few goes with plural countable nouns."
          },
          "links": [
            {
              "kind": "topic",
              "id": "quantifiers"
            },
            {
              "kind": "topic",
              "id": "plurals"
            },
            {
              "kind": "sentence",
              "id": "quantifiers"
            }
          ]
        },
        {
          "id": "food-recommendations",
          "title": "Ask for a Recommendation",
          "label": "Recommendations & ingredients",
          "tense": "WH-questions (Present Simple)",
          "formula": "What + do + you + V1?",
          "purpose": "Ask what the server recommends or what a dish contains.",
          "support": [
            {
              "tense": "does + singular subject",
              "formula": "What does this contain?",
              "use": "Use does with a singular dish and keep the main verb in its base form."
            }
          ],
          "example": [
            {
              "text": "What do you recommend?",
              "tone": "primary",
              "label": "What + do + subject + V1"
            },
            {
              "text": " "
            },
            {
              "text": "Does this soup contain milk?",
              "tone": "secondary",
              "label": "Does + subject + V1"
            }
          ],
          "mistake": {
            "wrong": "What you recommend?",
            "right": "What do you recommend?",
            "note": "An object WH-question in Present Simple normally needs do or does before the subject."
          },
          "links": [
            {
              "kind": "topic",
              "id": "questions"
            },
            {
              "kind": "tense",
              "id": "presentSimple"
            }
          ]
        },
        {
          "id": "food-adjustments",
          "title": "Request a Change",
          "label": "Change an ingredient",
          "tense": "could + request / without + noun",
          "formula": "Could you + V1 ...? / without + noun",
          "purpose": "Ask for an ingredient to be left out or a sauce to be served separately.",
          "support": [
            {
              "tense": "Prepositions",
              "formula": "without + noun",
              "use": "Without introduces an ingredient you do not want."
            }
          ],
          "example": [
            {
              "text": "Could you serve the sauce on the side?",
              "tone": "primary",
              "label": "could + subject + V1"
            },
            {
              "text": " "
            },
            {
              "text": "I'd like the salad without onions.",
              "tone": "secondary",
              "label": "without + noun"
            }
          ],
          "mistake": {
            "wrong": "Could you to serve the sauce separately?",
            "right": "Could you serve the sauce separately?",
            "note": "After could, use the base verb without to."
          },
          "links": [
            {
              "kind": "topic",
              "id": "modals"
            },
            {
              "kind": "topic",
              "id": "prepositions"
            }
          ]
        }
      ],
      "tips": [
        {
          "title": "Keep the request clear",
          "detail": "Name the item, quantity, and any change. Please makes a short request sound courteous."
        },
        {
          "title": "Count servings when needed",
          "detail": "Use a bowl of rice or a glass of water when you need an exact number of portions."
        }
      ],
      "quiz": [
        {
          "prompt": "What can I get you? Order one tea politely.",
          "cue": "A polite order",
          "options": [
            "I'd like a tea, please.",
            "I'd like to a tea.",
            "You must to get me tea."
          ],
          "answer": "I'd like a tea, please.",
          "explanation": "Would like can be followed directly by a noun. A tea means one serving of tea in a cafe."
        },
        {
          "prompt": "Ask for a small amount of sugar: Could I have ___ sugar?",
          "cue": "A small uncountable amount",
          "options": [
            "a few",
            "a little",
            "many"
          ],
          "answer": "a little",
          "explanation": "A little goes with uncountable sugar; a few and many go with plural countable nouns."
        },
        {
          "prompt": "Ask the server for a recommendation: What ___ you recommend?",
          "cue": "A Present Simple WH-question",
          "options": [
            "does",
            "are",
            "do"
          ],
          "answer": "do",
          "explanation": "Use do before you in this Present Simple question; recommend stays in its base form."
        },
        {
          "prompt": "You want the salad with no onions. What do you say?",
          "cue": "Request an ingredient change",
          "options": [
            "I'd like extra onions.",
            "Could I have the salad without onions, please?",
            "Could I had the salad without onions?"
          ],
          "answer": "Could I have the salad without onions, please?",
          "explanation": "Could I have is a polite request, and without onions clearly states the change."
        },
        {
          "prompt": "Complete the request for two servings: Could we have two ___ of water?",
          "cue": "Count the containers",
          "options": [
            "glasses",
            "glass",
            "waters"
          ],
          "answer": "glasses",
          "explanation": "Two needs the plural glasses. Of water names what the glasses contain."
        }
      ]
    },
    {
      "id": "complaints-refunds",
      "category": "service",
      "title": "Complaints, Exchanges & Refunds",
      "subtitle": "Explain a purchase, describe a problem, compare replacements, and ask about a refund.",
      "badge": "Shopping & Service",
      "situations": [
        {
          "id": "refund-purchase",
          "title": "Explain When You Bought It",
          "label": "Purchase date",
          "tense": "Past Simple",
          "formula": "subject + V2 + finished past time",
          "purpose": "Give the purchase date or tell what happened when you bought the item.",
          "support": [],
          "example": [
            {
              "text": "I bought these shoes yesterday",
              "tone": "primary",
              "label": "Past Simple"
            },
            {
              "text": ", and I kept the receipt."
            }
          ],
          "mistake": {
            "wrong": "I have bought these shoes yesterday.",
            "right": "I bought these shoes yesterday.",
            "note": "Use Past Simple with yesterday, a finished past time."
          },
          "links": [
            {
              "kind": "tense",
              "id": "pastSimple"
            },
            {
              "kind": "tense",
              "id": "presentPerfect"
            }
          ]
        },
        {
          "id": "refund-current-problem",
          "title": "Describe the Problem Now",
          "label": "A problem with a current result",
          "tense": "Present Perfect",
          "formula": "have/has + V3",
          "purpose": "Describe a recent change that matters now without giving a finished past date.",
          "support": [
            {
              "tense": "Present Simple",
              "formula": "it doesn't + V1",
              "use": "Describe the item's current condition."
            }
          ],
          "example": [
            {
              "text": "The charger has stopped working",
              "tone": "primary",
              "label": "Present Perfect"
            },
            {
              "text": ", so "
            },
            {
              "text": "my phone doesn't charge",
              "tone": "secondary",
              "label": "Present Simple"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "The charger has stop working.",
            "right": "The charger has stopped working.",
            "note": "After has, use the past participle stopped, not the base verb stop."
          },
          "links": [
            {
              "kind": "tense",
              "id": "presentPerfect"
            },
            {
              "kind": "tense",
              "id": "presentSimple"
            }
          ]
        },
        {
          "id": "refund-damage",
          "title": "Report Damage",
          "label": "Damage on arrival",
          "tense": "Passive Voice (Past Simple)",
          "formula": "was/were + V3",
          "purpose": "Focus on the damaged item when the person responsible is unknown or unimportant.",
          "support": [
            {
              "tense": "Past Simple",
              "formula": "when + subject + V2",
              "use": "Add when you discovered the damage."
            }
          ],
          "example": [
            {
              "text": "The screen was damaged",
              "tone": "primary",
              "label": "was + V3"
            },
            {
              "text": " when "
            },
            {
              "text": "I opened the box",
              "tone": "secondary",
              "label": "Past Simple"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "The screen was damage.",
            "right": "The screen was damaged.",
            "note": "This passive pattern requires the past participle damaged after was."
          },
          "links": [
            {
              "kind": "topic",
              "id": "passiveVoice"
            },
            {
              "kind": "tense",
              "id": "pastSimple"
            }
          ]
        },
        {
          "id": "refund-exchange",
          "title": "Ask for a Different Size",
          "label": "Compare replacements",
          "tense": "Comparatives",
          "formula": "a + comparative adjective + noun",
          "purpose": "Compare the replacement with the item you already have.",
          "support": [
            {
              "tense": "Polite requests",
              "formula": "Could I + V1?",
              "use": "Ask about an exchange courteously."
            }
          ],
          "example": [
            {
              "text": "Could I exchange these for "
            },
            {
              "text": "a bigger size",
              "tone": "primary",
              "label": "comparative adjective"
            },
            {
              "text": "? This pair is "
            },
            {
              "text": "too tight",
              "tone": "secondary",
              "label": "too + adjective"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "Could I get a more bigger size?",
            "right": "Could I get a bigger size?",
            "note": "Bigger is already comparative. Do not add more before it."
          },
          "links": [
            {
              "kind": "topic",
              "id": "comparatives"
            },
            {
              "kind": "sentence",
              "id": "comparisons"
            }
          ]
        },
        {
          "id": "refund-timeline",
          "title": "Ask About the Refund Process",
          "label": "Refund timing & method",
          "tense": "How long + Present Simple",
          "formula": "How long + does + subject + V1?",
          "purpose": "Ask about the usual processing time instead of assuming a refund policy.",
          "support": [
            {
              "tense": "Modal question",
              "formula": "Can I + V1?",
              "use": "Ask which refund methods are available."
            }
          ],
          "example": [
            {
              "text": "How long does a refund take?",
              "tone": "primary",
              "label": "How long + does + subject + V1"
            },
            {
              "text": " "
            },
            {
              "text": "Can I get it on my original card?",
              "tone": "secondary",
              "label": "Can + subject + V1"
            }
          ],
          "mistake": {
            "wrong": "How long does a refund takes?",
            "right": "How long does a refund take?",
            "note": "Does carries the tense and agreement; the main verb stays take."
          },
          "links": [
            {
              "kind": "topic",
              "id": "questions"
            },
            {
              "kind": "tense",
              "id": "presentSimple"
            }
          ]
        }
      ],
      "tips": [
        {
          "title": "Start with facts, then a request",
          "detail": "Give the purchase time and the problem, then ask about an exchange or refund. Keep the request specific and polite."
        }
      ],
      "quiz": [
        {
          "prompt": "Name the tense for a purchase yesterday: I bought these shoes yesterday.",
          "cue": "A purchase at a finished past time",
          "options": [
            "Present Perfect",
            "Past Simple",
            "Future Continuous"
          ],
          "answer": "Past Simple",
          "explanation": "Bought is Past Simple, matching the finished time yesterday."
        },
        {
          "prompt": "The new charger no longer works. Explain the change without naming a past date.",
          "cue": "A recent problem with a result now",
          "options": [
            "The charger has stop working.",
            "The charger will stop yesterday.",
            "The charger has stopped working."
          ],
          "answer": "The charger has stopped working.",
          "explanation": "Has stopped uses the past participle and highlights a change that matters now."
        },
        {
          "prompt": "Complete the passive report: The screen was ___ when I opened the box.",
          "cue": "Past passive: was + past participle",
          "options": [
            "damaged",
            "damage",
            "damaging"
          ],
          "answer": "damaged",
          "explanation": "Was damaged focuses on the screen and what happened to it."
        },
        {
          "prompt": "These shoes are too tight. Ask politely to exchange them for a larger pair.",
          "cue": "An exchange with a comparative",
          "options": [
            "Could I exchange these for a bigger size?",
            "Could I exchange these for a more bigger size?",
            "Give me the most small size."
          ],
          "answer": "Could I exchange these for a bigger size?",
          "explanation": "Could I is polite, and bigger correctly compares the replacement with the current pair."
        },
        {
          "prompt": "Ask about processing time: How long ___ a refund take?",
          "cue": "A singular subject in a WH-question",
          "options": [
            "do",
            "is",
            "does"
          ],
          "answer": "does",
          "explanation": "A refund is singular. Use does and leave take in its base form."
        }
      ]
    },
    {
      "id": "airport-hotel",
      "category": "travel",
      "title": "Airports, Immigration & Hotel Check-in",
      "subtitle": "Explain travel arrangements, describe your stay, check what is included, and ask for information politely.",
      "badge": "Travel & Accommodation",
      "situations": [
        {
          "id": "travel-arrangements",
          "title": "Explain an Arranged Trip",
          "label": "Arrangements vs timetables",
          "tense": "Present Continuous (future arrangement)",
          "formula": "am/is/are + V-ing + future time",
          "purpose": "Describe a personal travel arrangement that has already been made, such as a booked flight.",
          "support": [
            {
              "tense": "Present Simple (timetable)",
              "formula": "The flight departs at ...",
              "use": "Use Present Simple for an official timetable rather than a personal arrangement."
            }
          ],
          "example": [
            {
              "text": "I'm flying to Singapore tomorrow",
              "tone": "primary",
              "label": "Present Continuous: arrangement"
            },
            {
              "text": ". "
            },
            {
              "text": "My flight departs at seven",
              "tone": "secondary",
              "label": "Present Simple: timetable"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "I flying tomorrow.",
            "right": "I am flying tomorrow.",
            "note": "Present Continuous needs am/is/are, including when it refers to an arranged future trip."
          },
          "links": [
            {
              "kind": "tense",
              "id": "presentContinuous"
            },
            {
              "kind": "tense",
              "id": "presentSimple"
            }
          ]
        },
        {
          "id": "travel-stay",
          "title": "Describe Your Planned Stay",
          "label": "Where and how long",
          "tense": "Future Continuous",
          "formula": "will be + V-ing",
          "purpose": "Describe where you expect to be staying during the upcoming visit.",
          "support": [
            {
              "tense": "Duration",
              "formula": "for + length of time",
              "use": "Add the length of your visit."
            }
          ],
          "example": [
            {
              "text": "I'll be staying at the Central Hotel",
              "tone": "primary",
              "label": "Future Continuous"
            },
            {
              "text": " "
            },
            {
              "text": "for three nights",
              "tone": "secondary",
              "label": "for + duration"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "I will staying at the hotel.",
            "right": "I will be staying at the hotel.",
            "note": "Future Continuous requires be between will and the -ing verb."
          },
          "links": [
            {
              "kind": "tense",
              "id": "futureContinuous"
            },
            {
              "kind": "topic",
              "id": "prepositions"
            }
          ]
        },
        {
          "id": "hotel-inclusions",
          "title": "Check What Is Included",
          "label": "Included services",
          "tense": "Passive Questions (Present Simple)",
          "formula": "Is/Are + subject + V3?",
          "purpose": "Ask whether breakfast or another service is included in your booking.",
          "support": [
            {
              "tense": "Yes/No questions",
              "formula": "be + subject ...?",
              "use": "Move is or are before the subject; do not add does."
            }
          ],
          "example": [
            {
              "text": "Is breakfast included in the room rate?",
              "tone": "primary",
              "label": "Is + subject + V3"
            },
            {
              "text": " "
            },
            {
              "text": "Are towels provided?",
              "tone": "secondary",
              "label": "Are + subject + V3"
            }
          ],
          "mistake": {
            "wrong": "Does breakfast included?",
            "right": "Is breakfast included?",
            "note": "This passive question uses is + subject + included, not does."
          },
          "links": [
            {
              "kind": "topic",
              "id": "passiveVoice"
            },
            {
              "kind": "topic",
              "id": "questions"
            }
          ]
        },
        {
          "id": "travel-indirect-questions",
          "title": "Ask for Information Politely",
          "label": "Indirect information request",
          "tense": "Indirect Questions",
          "formula": "Could you tell me + WH-word + subject + verb?",
          "purpose": "Use a polite opening and statement word order inside an indirect question.",
          "support": [
            {
              "tense": "Direct WH-question",
              "formula": "Where is the gate?",
              "use": "Compare direct inversion with the statement order after tell me."
            }
          ],
          "example": [
            {
              "text": "Could you tell me ",
              "tone": "primary",
              "label": "polite question opening"
            },
            {
              "text": "where the departure gate is?",
              "tone": "secondary",
              "label": "WH + subject + verb"
            }
          ],
          "mistake": {
            "wrong": "Could you tell me where is the gate?",
            "right": "Could you tell me where the gate is?",
            "note": "After Could you tell me, the embedded question uses subject + verb order."
          },
          "links": [
            {
              "kind": "topic",
              "id": "questions"
            },
            {
              "kind": "topic",
              "id": "nounClauses"
            }
          ]
        }
      ],
      "tips": [
        {
          "title": "Separate arrangements from timetables",
          "detail": "I'm flying tomorrow describes your arrangement. The flight departs at seven reports a timetable."
        },
        {
          "title": "Keep the embedded clause in statement order",
          "detail": "Where is the gate? becomes Could you tell me where the gate is? Keep the question mark for the whole request."
        }
      ],
      "quiz": [
        {
          "prompt": "Name the form used for this booked arrangement: I'm flying tomorrow.",
          "cue": "A personal future arrangement",
          "options": [
            "Past Continuous",
            "Present Continuous",
            "Present Perfect"
          ],
          "answer": "Present Continuous",
          "explanation": "Am flying is Present Continuous, used here for an arranged future trip."
        },
        {
          "prompt": "Complete the Future Continuous: I will ___ at the Central Hotel for three nights.",
          "cue": "Future Continuous form",
          "options": [
            "be staying",
            "staying",
            "been staying"
          ],
          "answer": "be staying",
          "explanation": "Future Continuous uses will be + V-ing: will be staying."
        },
        {
          "prompt": "You want to know whether breakfast is part of the room rate. What do you ask?",
          "cue": "A passive question about an inclusion",
          "options": [
            "Does breakfast included?",
            "Is breakfast include?",
            "Is breakfast included in the room rate?"
          ],
          "answer": "Is breakfast included in the room rate?",
          "explanation": "The passive question needs is before breakfast and the past participle included."
        },
        {
          "prompt": "Ask an airport employee politely where the departure gate is.",
          "cue": "Indirect question word order",
          "options": [
            "Could you tell me where is the departure gate?",
            "Could you tell me where the departure gate is?",
            "Could you tell me where does the departure gate is?"
          ],
          "answer": "Could you tell me where the departure gate is?",
          "explanation": "Use statement word order, the departure gate is, inside the indirect question."
        },
        {
          "prompt": "Report the official timetable: The flight ___ at seven every morning.",
          "cue": "A regular official timetable",
          "options": [
            "depart",
            "departing",
            "departs"
          ],
          "answer": "departs",
          "explanation": "Use Present Simple for this timetable, with -s because the flight is singular."
        }
      ]
    },
    {
      "id": "doctor-pharmacy",
      "category": "health",
      "title": "At the Doctor & Pharmacy",
      "subtitle": "Describe symptoms and their duration, say when they began, and ask a professional to clarify instructions.",
      "badge": "Health & Care",
      "situations": [
        {
          "id": "health-duration",
          "title": "Describe Ongoing Symptoms",
          "label": "Symptoms continuing now",
          "tense": "Present Perfect Continuous",
          "formula": "have/has been + V-ing + for/since",
          "purpose": "Describe an activity or recurring symptom that began earlier and continues around now.",
          "support": [
            {
              "tense": "for / since",
              "formula": "for three days / since Monday",
              "use": "For gives a duration; since gives a starting point."
            }
          ],
          "example": [
            {
              "text": "I've been coughing",
              "tone": "primary",
              "label": "Present Perfect Continuous"
            },
            {
              "text": " "
            },
            {
              "text": "for three days",
              "tone": "secondary",
              "label": "for + duration"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "I've been coughing since three days.",
            "right": "I've been coughing for three days.",
            "note": "Three days is a duration, so use for. Use since with a starting point such as Monday."
          },
          "links": [
            {
              "kind": "tense",
              "id": "presentPerfectContinuous"
            },
            {
              "kind": "topic",
              "id": "prepositions"
            }
          ]
        },
        {
          "id": "health-onset",
          "title": "Say When It Started",
          "label": "The starting time",
          "tense": "Past Simple",
          "formula": "subject + V2 + past time",
          "purpose": "Locate the start of a symptom at a specific past time.",
          "support": [
            {
              "tense": "Present Simple",
              "formula": "It hurts ...",
              "use": "Add how you feel now after giving the starting time."
            }
          ],
          "example": [
            {
              "text": "The pain started last night",
              "tone": "primary",
              "label": "Past Simple"
            },
            {
              "text": ". "
            },
            {
              "text": "It hurts when I swallow",
              "tone": "secondary",
              "label": "Present Simple"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "The pain has started last night.",
            "right": "The pain started last night.",
            "note": "Last night is a finished past time, so use Past Simple."
          },
          "links": [
            {
              "kind": "tense",
              "id": "pastSimple"
            },
            {
              "kind": "tense",
              "id": "presentPerfect"
            }
          ]
        },
        {
          "id": "health-clarification",
          "title": "Ask for Clear Instructions",
          "label": "Clarify the instructions",
          "tense": "WH-questions with should",
          "formula": "How often + should + subject + V1?",
          "purpose": "Ask the doctor or pharmacist to explain the instructions for your medicine.",
          "support": [
            {
              "tense": "Yes/No modal question",
              "formula": "Should I + V1 ...?",
              "use": "Check a specific instruction instead of guessing."
            }
          ],
          "example": [
            {
              "text": "How often should I take this medicine?",
              "tone": "primary",
              "label": "WH + should + subject + V1"
            },
            {
              "text": " "
            },
            {
              "text": "Should I take it with food?",
              "tone": "secondary",
              "label": "Should + subject + V1"
            }
          ],
          "mistake": {
            "wrong": "How often I should take this medicine?",
            "right": "How often should I take this medicine?",
            "note": "In this direct question, put should before the subject I."
          },
          "links": [
            {
              "kind": "topic",
              "id": "questions"
            },
            {
              "kind": "topic",
              "id": "modals"
            }
          ]
        },
        {
          "id": "health-requirements",
          "title": "Distinguish Advice, Requirements & Prohibitions",
          "label": "Advice vs obligation vs prohibition",
          "tense": "should / have to / must not",
          "formula": "should / must not + V1; have to + V1",
          "purpose": "Use different modal patterns when discussing advice, required steps, and label prohibitions with a professional.",
          "support": [
            {
              "tense": "No obligation",
              "formula": "don't have to + V1",
              "use": "Don't have to means something is optional; must not means it is prohibited."
            }
          ],
          "example": [
            {
              "text": "Do I have to bring my prescription?",
              "tone": "primary",
              "label": "have to: requirement"
            },
            {
              "text": " The label says "
            },
            {
              "text": "I must not exceed the stated dose",
              "tone": "secondary",
              "label": "must not: prohibition"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "You don't have to exceed the stated dose. (intended prohibition)",
            "right": "You must not exceed the stated dose.",
            "note": "Don't have to removes an obligation. Use must not when you mean a prohibition."
          },
          "links": [
            {
              "kind": "topic",
              "id": "modals"
            },
            {
              "kind": "sentence",
              "id": "modals"
            }
          ]
        }
      ],
      "tips": [
        {
          "title": "Give both duration and onset",
          "detail": "I've been coughing for three days describes the ongoing symptom. It started on Monday gives its starting point."
        },
        {
          "title": "Match the tense to the kind of symptom",
          "detail": "Use I've been coughing for an activity, but I've had a headache for a state. Present Perfect Simple is useful too."
        }
      ],
      "quiz": [
        {
          "prompt": "Name the tense: I've been coughing for three days, and I am still coughing.",
          "cue": "An activity continuing around now",
          "options": [
            "Past Simple",
            "Present Perfect Continuous",
            "Future Perfect"
          ],
          "answer": "Present Perfect Continuous",
          "explanation": "Have been + V-ing describes the ongoing activity and its duration."
        },
        {
          "prompt": "Complete the duration: I've been coughing ___ three days.",
          "cue": "A length of time",
          "options": [
            "for",
            "since",
            "at"
          ],
          "answer": "for",
          "explanation": "Use for with a duration such as three days, and since with a starting point."
        },
        {
          "prompt": "When did the pain start? Say that it began last night.",
          "cue": "A specific past starting time",
          "options": [
            "It has started last night.",
            "It starts tomorrow.",
            "It started last night."
          ],
          "answer": "It started last night.",
          "explanation": "Started is Past Simple and matches the finished time last night."
        },
        {
          "prompt": "You are unsure about the medicine instructions. Ask the pharmacist about frequency.",
          "cue": "Ask a professional to clarify",
          "options": [
            "How often I should take this medicine?",
            "How often should I take this medicine?",
            "How often should I to take this medicine?"
          ],
          "answer": "How often should I take this medicine?",
          "explanation": "Put should before I and use the base verb take without to."
        },
        {
          "prompt": "Which phrase expresses a prohibition in a medicine label instruction?",
          "cue": "Prohibited, rather than optional",
          "options": [
            "don't have to",
            "might",
            "must not"
          ],
          "answer": "must not",
          "explanation": "Must not expresses prohibition. Don't have to means there is no obligation; might expresses possibility."
        }
      ]
    },
    {
      "id": "apologies-mistakes",
      "category": "social",
      "title": "Apologizing & Explaining Mistakes",
      "subtitle": "Explain what happened, acknowledge a missed action, clarify your intention, and promise a specific repair.",
      "badge": "Apologies & Repair",
      "situations": [
        {
          "id": "apology-background",
          "title": "Explain the Background",
          "label": "Background & interrupting event",
          "tense": "Past Continuous + Past Simple",
          "formula": "was/were + V-ing + when + subject + V2",
          "purpose": "Describe an activity in progress when a shorter event happened.",
          "support": [
            {
              "tense": "Present Simple apology",
              "formula": "I'm sorry ...",
              "use": "Start by acknowledging the mistake before explaining the background."
            }
          ],
          "example": [
            {
              "text": "I'm sorry I missed your call. "
            },
            {
              "text": "I was driving",
              "tone": "primary",
              "label": "Past Continuous: background"
            },
            {
              "text": " when "
            },
            {
              "text": "you called",
              "tone": "secondary",
              "label": "Past Simple: event"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "I driving when you called.",
            "right": "I was driving when you called.",
            "note": "Past Continuous needs was or were before the -ing verb."
          },
          "links": [
            {
              "kind": "tense",
              "id": "pastContinuous"
            },
            {
              "kind": "tense",
              "id": "pastSimple"
            }
          ]
        },
        {
          "id": "apology-regret",
          "title": "Acknowledge What You Should Have Done",
          "label": "Regret a past action",
          "tense": "should have + V3",
          "formula": "should have + past participle",
          "purpose": "Acknowledge a better past action that you did not take.",
          "support": [
            {
              "tense": "Negative regret",
              "formula": "shouldn't have + V3",
              "use": "Use the negative to regret an action you did take."
            }
          ],
          "example": [
            {
              "text": "I should have checked the attachment",
              "tone": "primary",
              "label": "should have + V3"
            },
            {
              "text": " before sending the email. "
            },
            {
              "text": "I shouldn't have rushed",
              "tone": "secondary",
              "label": "shouldn't have + V3"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "I should have check the attachment.",
            "right": "I should have checked the attachment.",
            "note": "After should have, use the past participle checked."
          },
          "links": [
            {
              "kind": "topic",
              "id": "modals"
            },
            {
              "kind": "sentence",
              "id": "modals"
            }
          ]
        },
        {
          "id": "apology-intention",
          "title": "Clarify Your Intention",
          "label": "An unintended effect",
          "tense": "didn't mean to + V1",
          "formula": "didn't + mean + to + base verb",
          "purpose": "Explain that an effect was unintended while still recognizing what happened.",
          "support": [
            {
              "tense": "to-infinitive",
              "formula": "mean to + V1",
              "use": "Mean to describes an intention; don't confuse it with mean + V-ing, which describes what something involves."
            }
          ],
          "example": [
            {
              "text": "I'm sorry. "
            },
            {
              "text": "I didn't mean to interrupt you",
              "tone": "primary",
              "label": "didn't mean to + V1"
            },
            {
              "text": ". I'll wait until you've finished."
            }
          ],
          "mistake": {
            "wrong": "I didn't meant to interrupt you.",
            "right": "I didn't mean to interrupt you.",
            "note": "After didn't, use mean, not the past form meant."
          },
          "links": [
            {
              "kind": "topic",
              "id": "gerunds"
            },
            {
              "kind": "tense",
              "id": "pastSimple"
            }
          ]
        },
        {
          "id": "apology-repair",
          "title": "Promise a Specific Repair",
          "label": "A concrete repair",
          "tense": "Future Simple (will)",
          "formula": "will / 'll + V1",
          "purpose": "State a concrete next step to fix the mistake and, when possible, say when you will do it.",
          "support": [
            {
              "tense": "Time expressions",
              "formula": "by + deadline",
              "use": "Give a clear deadline for the repair."
            }
          ],
          "example": [
            {
              "text": "I'll send the corrected file",
              "tone": "primary",
              "label": "will + V1"
            },
            {
              "text": " "
            },
            {
              "text": "by five today",
              "tone": "secondary",
              "label": "by + deadline"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "I will sent the corrected file.",
            "right": "I will send the corrected file.",
            "note": "Will takes the base verb send, not sent."
          },
          "links": [
            {
              "kind": "tense",
              "id": "futureSimple"
            },
            {
              "kind": "topic",
              "id": "prepositions"
            }
          ]
        }
      ],
      "tips": [
        {
          "title": "Acknowledge, explain, repair",
          "detail": "Start with an apology, keep the background brief, and finish with a concrete repair rather than only an explanation."
        }
      ],
      "quiz": [
        {
          "prompt": "Name the two patterns: I was driving when you called.",
          "cue": "An ongoing past activity and a shorter event",
          "options": [
            "Present Continuous + Present Simple",
            "Past Continuous + Past Simple",
            "Past Perfect + Future Simple"
          ],
          "answer": "Past Continuous + Past Simple",
          "explanation": "Was driving gives the ongoing background; called is the shorter past event."
        },
        {
          "prompt": "Complete the regret about an unchecked file: I should have ___ it before sending it.",
          "cue": "Should have + past participle",
          "options": [
            "checked",
            "check",
            "checking"
          ],
          "answer": "checked",
          "explanation": "Should have checked acknowledges a better past action that you did not take."
        },
        {
          "prompt": "You interrupted someone by accident. Apologize and clarify your intention.",
          "cue": "An unintended interruption",
          "options": [
            "I'm sorry. I didn't meant to interrupt you.",
            "I'm sorry. I didn't mean interrupting you.",
            "I'm sorry. I didn't mean to interrupt you."
          ],
          "answer": "I'm sorry. I didn't mean to interrupt you.",
          "explanation": "Didn't takes the base form mean, followed by to + base verb for intention."
        },
        {
          "prompt": "You sent the wrong attachment. Apologize and promise to send the corrected file by five today.",
          "cue": "A specific promise to repair a mistake",
          "options": [
            "Sorry, I'll send the corrected file by five today.",
            "Sorry, I will sent the corrected file by five today.",
            "Sorry, I sent the corrected file next week."
          ],
          "answer": "Sorry, I'll send the corrected file by five today.",
          "explanation": "I'll send uses will + base verb and gives the specific repair and deadline requested."
        },
        {
          "prompt": "You sent an email too quickly and regret doing so. Complete: I ___ rushed.",
          "cue": "Regret about an action you did take",
          "options": [
            "shouldn't to have",
            "shouldn't have",
            "shouldn't has"
          ],
          "answer": "shouldn't have",
          "explanation": "Shouldn't have + V3 expresses regret about an action you took: I shouldn't have rushed."
        }
      ]
    },
    {
      "id": "formal-emails",
      "category": "academic",
      "title": "Formal Emails to Lecturers & Managers",
      "subtitle": "State your purpose, make a polite request, report progress, and describe formal procedures.",
      "badge": "Formal Communication",
      "situations": [
        {
          "id": "email-purpose",
          "title": "Open with a Clear Purpose",
          "label": "State the purpose",
          "tense": "I am writing to + V1",
          "formula": "I am writing to + base verb",
          "purpose": "Tell the reader why you are writing before adding background details.",
          "support": [
            {
              "tense": "Purpose infinitive",
              "formula": "to request / to ask / to confirm",
              "use": "Use a base verb after to to introduce the purpose."
            }
          ],
          "example": [
            {
              "text": "I am writing to request an extension",
              "tone": "primary",
              "label": "writing to + V1"
            },
            {
              "text": " for the project report."
            }
          ],
          "mistake": {
            "wrong": "I am writing to requesting an extension.",
            "right": "I am writing to request an extension.",
            "note": "In this purpose pattern, to takes the base verb request, not requesting."
          },
          "links": [
            {
              "kind": "topic",
              "id": "gerunds"
            },
            {
              "kind": "sentence",
              "id": "gerundInfinitive"
            }
          ]
        },
        {
          "id": "email-polite-request",
          "title": "Make an Indirect Request",
          "label": "Request help politely",
          "tense": "I was wondering if + clause",
          "formula": "I was wondering if + subject + could + V1",
          "purpose": "Soften a request with an indirect opening and keep statement word order inside the if-clause.",
          "support": [
            {
              "tense": "Polite could",
              "formula": "subject + could + V1",
              "use": "Could makes the request less direct; it does not have to refer to past ability here."
            }
          ],
          "example": [
            {
              "text": "I was wondering ",
              "tone": "primary",
              "label": "polite indirect opening"
            },
            {
              "text": "if you could review my draft",
              "tone": "secondary",
              "label": "if + subject + could + V1"
            },
            {
              "text": " before Friday."
            }
          ],
          "mistake": {
            "wrong": "I was wondering if could you review my draft.",
            "right": "I was wondering if you could review my draft.",
            "note": "After if in this indirect request, put the subject you before could."
          },
          "links": [
            {
              "kind": "topic",
              "id": "questions"
            },
            {
              "kind": "topic",
              "id": "nounClauses"
            },
            {
              "kind": "topic",
              "id": "modals"
            }
          ]
        },
        {
          "id": "email-progress",
          "title": "Report a Completed Step",
          "label": "A result ready now",
          "tense": "Present Perfect",
          "formula": "have/has + V3",
          "purpose": "Highlight a completed step whose result is available to the reader now.",
          "support": [
            {
              "tense": "Past Simple",
              "formula": "V2 + finished past time",
              "use": "Switch to Past Simple when giving a finished past date."
            }
          ],
          "example": [
            {
              "text": "I have attached the revised report",
              "tone": "primary",
              "label": "Present Perfect"
            },
            {
              "text": ". "
            },
            {
              "text": "I updated the figures yesterday",
              "tone": "secondary",
              "label": "Past Simple"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "I have attach the revised report.",
            "right": "I have attached the revised report.",
            "note": "Present Perfect needs the past participle attached after have."
          },
          "links": [
            {
              "kind": "tense",
              "id": "presentPerfect"
            },
            {
              "kind": "tense",
              "id": "pastSimple"
            }
          ]
        },
        {
          "id": "email-formal-passive",
          "title": "Describe a Formal Procedure",
          "label": "Formal procedures",
          "tense": "Passive Voice (Present Simple)",
          "formula": "am/is/are + V3",
          "purpose": "Focus on a document or procedure when the person carrying out the action is not the main point.",
          "support": [
            {
              "tense": "Subject agreement",
              "formula": "the request is / the requests are",
              "use": "Match is or are to the subject of the passive clause."
            }
          ],
          "example": [
            {
              "text": "Each request is reviewed by the coordinator",
              "tone": "primary",
              "label": "is + V3"
            },
            {
              "text": " before approval."
            }
          ],
          "mistake": {
            "wrong": "Each request is review by the coordinator.",
            "right": "Each request is reviewed by the coordinator.",
            "note": "The passive needs is + past participle: is reviewed."
          },
          "links": [
            {
              "kind": "topic",
              "id": "passiveVoice"
            },
            {
              "kind": "topic",
              "id": "agreement"
            }
          ]
        }
      ],
      "tips": [
        {
          "title": "Make the next action clear",
          "detail": "State your purpose first, give only the background the reader needs, then make one clear request with a useful deadline."
        }
      ],
      "quiz": [
        {
          "prompt": "Complete the purpose: I am writing to ___ an extension.",
          "cue": "A base verb after the purpose marker to",
          "options": [
            "requesting",
            "request",
            "requested"
          ],
          "answer": "request",
          "explanation": "To request expresses the purpose of writing and uses the base verb."
        },
        {
          "prompt": "Ask your lecturer politely to review your draft before Friday.",
          "cue": "A polite indirect request",
          "options": [
            "I was wondering if you could review my draft before Friday.",
            "I was wondering if could you review my draft before Friday.",
            "You must review it now."
          ],
          "answer": "I was wondering if you could review my draft before Friday.",
          "explanation": "The indirect opening softens the request, and you could uses statement word order after if."
        },
        {
          "prompt": "The report is attached now. Complete: I have ___ the revised report.",
          "cue": "Present Perfect form",
          "options": [
            "attach",
            "attaching",
            "attached"
          ],
          "answer": "attached",
          "explanation": "Have attached uses have + past participle to highlight the completed action and its current result."
        },
        {
          "prompt": "Complete the passive procedure: Each request is ___ by the coordinator.",
          "cue": "Present passive: is + past participle",
          "options": [
            "reviewed",
            "review",
            "reviewing"
          ],
          "answer": "reviewed",
          "explanation": "Is reviewed is the passive form; the request receives the action."
        },
        {
          "prompt": "Tell your manager that you updated the figures yesterday.",
          "cue": "A finished past time in a formal update",
          "options": [
            "I have updated the figures yesterday.",
            "I updated the figures yesterday.",
            "I'll update the figures tomorrow."
          ],
          "answer": "I updated the figures yesterday.",
          "explanation": "Use Past Simple with the finished past time yesterday, even in a formal email."
        }
      ]
    },
    {
      "id": "meetings-deadlines",
      "category": "work",
      "title": "Meetings, Negotiation & Deadlines",
      "subtitle": "Discuss realistic conditions, explore hypothetical options, negotiate politely, and express uncertainty.",
      "badge": "Meetings & Negotiation",
      "situations": [
        {
          "id": "meeting-real-condition",
          "title": "Set a Realistic Condition",
          "label": "A possible condition and result",
          "tense": "Conditional Type 1",
          "formula": "If + Present Simple, will/can + V1",
          "purpose": "Describe a possible future condition and the result that depends on it.",
          "support": [
            {
              "tense": "can for a possible result",
              "formula": "can + V1",
              "use": "Can describes what becomes possible if the condition is met."
            }
          ],
          "example": [
            {
              "text": "If we receive the data today",
              "tone": "primary",
              "label": "condition: Present Simple"
            },
            {
              "text": ", "
            },
            {
              "text": "we can finish the report tomorrow",
              "tone": "secondary",
              "label": "result: can + V1"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "If we will receive the data today, we can finish tomorrow.",
            "right": "If we receive the data today, we can finish tomorrow.",
            "note": "For this ordinary future condition, use Present Simple after if, not will receive."
          },
          "links": [
            {
              "kind": "topic",
              "id": "conditionals"
            },
            {
              "kind": "sentence",
              "id": "conditionals"
            }
          ]
        },
        {
          "id": "meeting-hypothetical-option",
          "title": "Explore an Imagined Alternative",
          "label": "An imagined alternative",
          "tense": "Conditional Type 2",
          "formula": "If + Past Simple, would/could + V1",
          "purpose": "Explore an imagined present or future situation, rather than reporting a past event.",
          "support": [
            {
              "tense": "could in a hypothetical result",
              "formula": "could + V1",
              "use": "Could describes what would become possible in the imagined situation."
            }
          ],
          "example": [
            {
              "text": "If we had more time",
              "tone": "primary",
              "label": "imagined condition: Past Simple"
            },
            {
              "text": ", "
            },
            {
              "text": "we could test another design",
              "tone": "secondary",
              "label": "hypothetical result: could + V1"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "If we would have more time, we could test another design.",
            "right": "If we had more time, we could test another design.",
            "note": "In this Type 2 pattern, put Past Simple in the if-clause and could in the result."
          },
          "links": [
            {
              "kind": "topic",
              "id": "conditionals"
            },
            {
              "kind": "sentence",
              "id": "conditionals"
            }
          ]
        },
        {
          "id": "meeting-negotiate",
          "title": "Propose a Deadline Change",
          "label": "A polite proposal",
          "tense": "could + polite proposal",
          "formula": "Could we + V1 ...?",
          "purpose": "Offer a change for discussion without presenting it as an order.",
          "support": [
            {
              "tense": "Reason clause",
              "formula": "because + subject + verb",
              "use": "Give a brief reason for the proposed change."
            }
          ],
          "example": [
            {
              "text": "Could we move the deadline to Friday?",
              "tone": "primary",
              "label": "Could + subject + V1"
            },
            {
              "text": " "
            },
            {
              "text": "We need more time because the data is incomplete",
              "tone": "secondary",
              "label": "because + clause"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "Could we to move the deadline?",
            "right": "Could we move the deadline?",
            "note": "Could takes a base verb without to."
          },
          "links": [
            {
              "kind": "topic",
              "id": "modals"
            },
            {
              "kind": "sentence",
              "id": "modals"
            },
            {
              "kind": "topic",
              "id": "conjunctions"
            }
          ]
        },
        {
          "id": "meeting-uncertainty",
          "title": "Communicate an Uncertain Outcome",
          "label": "Possibility vs commitment",
          "tense": "might / may + V1",
          "formula": "might/may + base verb",
          "purpose": "Describe a possible delay or outcome without claiming that it is certain.",
          "support": [
            {
              "tense": "Future Simple",
              "formula": "will + V1",
              "use": "Use will separately for a commitment you are making."
            }
          ],
          "example": [
            {
              "text": "The review might take another day",
              "tone": "primary",
              "label": "might: possibility"
            },
            {
              "text": ". "
            },
            {
              "text": "I'll update you tomorrow",
              "tone": "secondary",
              "label": "will: commitment"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "The review might takes another day.",
            "right": "The review might take another day.",
            "note": "After might, use take without -s, even with a singular subject."
          },
          "links": [
            {
              "kind": "topic",
              "id": "modals"
            },
            {
              "kind": "tense",
              "id": "futureSimple"
            }
          ]
        }
      ],
      "tips": [
        {
          "title": "Keep possibility and commitment separate",
          "detail": "The review might take another day states uncertainty. I'll update you tomorrow states a commitment. Use each form for the meaning you intend."
        }
      ],
      "quiz": [
        {
          "prompt": "Complete this realistic future condition: If we ___ the data today, we can finish tomorrow.",
          "cue": "Type 1: Present Simple in the if-clause",
          "options": [
            "will receive",
            "receive",
            "receiving"
          ],
          "answer": "receive",
          "explanation": "Use Present Simple after if for this ordinary future condition. Can introduces the possible result."
        },
        {
          "prompt": "Use Type 2 for an imagined situation now: If we ___ more time, we could test another design.",
          "cue": "A hypothetical present situation",
          "options": [
            "have",
            "will have",
            "had"
          ],
          "answer": "had",
          "explanation": "Had is Past Simple in the Type 2 if-clause; it marks an imagined situation here rather than a past event."
        },
        {
          "prompt": "Propose moving the deadline to Friday politely.",
          "cue": "Invite discussion with could",
          "options": [
            "Could we move the deadline to Friday?",
            "Could we to move the deadline to Friday?",
            "Move the deadline to Friday."
          ],
          "answer": "Could we move the deadline to Friday?",
          "explanation": "Could we + base verb presents a polite proposal for discussion."
        },
        {
          "prompt": "You are not certain how long the review will take. Report a possible extra day.",
          "cue": "Express a possibility",
          "options": [
            "The review might takes another day.",
            "The review might take another day.",
            "The review will definitely take another day."
          ],
          "answer": "The review might take another day.",
          "explanation": "Might expresses uncertainty and takes the base verb take."
        },
        {
          "prompt": "Complete the hypothetical result: If we had more time, we could ___ another design.",
          "cue": "Could + base verb in a Type 2 result",
          "options": [
            "tested",
            "testing",
            "test"
          ],
          "answer": "test",
          "explanation": "Could takes the base verb test, even when the if-clause uses a past form."
        }
      ]
    },
    {
      "id": "presentations-discussions",
      "category": "academic",
      "title": "Presentations & Class Discussions",
      "subtitle": "Present findings, explain how information was collected, compare results, and connect contrasting ideas.",
      "badge": "Presentations & Discussion",
      "situations": [
        {
          "id": "presentation-findings",
          "title": "State What a Chart Shows",
          "label": "Present a finding",
          "tense": "Present Simple",
          "formula": "subject + V1 / V-s",
          "purpose": "Describe what a chart or table shows during your presentation.",
          "support": [
            {
              "tense": "Subject agreement",
              "formula": "the chart shows / the charts show",
              "use": "Match the verb to the singular or plural subject."
            }
          ],
          "example": [
            {
              "text": "This chart shows the survey results",
              "tone": "primary",
              "label": "Present Simple"
            },
            {
              "text": ". "
            },
            {
              "text": "Most participants prefer the first option",
              "tone": "secondary",
              "label": "plural subject + base verb"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "This chart show the results.",
            "right": "This chart shows the results.",
            "note": "This chart is singular, so use shows in Present Simple."
          },
          "links": [
            {
              "kind": "tense",
              "id": "presentSimple"
            },
            {
              "kind": "topic",
              "id": "agreement"
            }
          ]
        },
        {
          "id": "presentation-method",
          "title": "Explain the Research Method",
          "label": "A completed method",
          "tense": "Passive Voice (Past Simple)",
          "formula": "was/were + V3",
          "purpose": "Focus on how responses or measurements were collected rather than who collected them.",
          "support": [
            {
              "tense": "Time expressions",
              "formula": "last week / in October",
              "use": "Add when the completed collection took place."
            }
          ],
          "example": [
            {
              "text": "The responses were collected through an online survey",
              "tone": "primary",
              "label": "were + V3"
            },
            {
              "text": " last week."
            }
          ],
          "mistake": {
            "wrong": "The responses were collect online.",
            "right": "The responses were collected online.",
            "note": "Past passive requires was/were + past participle, so use collected."
          },
          "links": [
            {
              "kind": "topic",
              "id": "passiveVoice"
            },
            {
              "kind": "tense",
              "id": "pastSimple"
            }
          ]
        },
        {
          "id": "presentation-comparisons",
          "title": "Compare Two Results",
          "label": "Compare options",
          "tense": "Comparatives",
          "formula": "comparative adjective + than",
          "purpose": "Compare two options or groups with a clear reference point.",
          "support": [
            {
              "tense": "Longer adjectives",
              "formula": "more + adjective + than",
              "use": "Use more with adjectives such as effective; avoid doubling the comparative."
            }
          ],
          "example": [
            {
              "text": "The second method is faster than the first",
              "tone": "primary",
              "label": "-er + than"
            },
            {
              "text": ", but "
            },
            {
              "text": "the first is more reliable",
              "tone": "secondary",
              "label": "more + adjective"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "The second method is more faster than the first.",
            "right": "The second method is faster than the first.",
            "note": "Faster already has a comparative ending. Do not add more."
          },
          "links": [
            {
              "kind": "topic",
              "id": "comparatives"
            },
            {
              "kind": "sentence",
              "id": "comparisons"
            }
          ]
        },
        {
          "id": "presentation-contrast",
          "title": "Connect Contrasting Ideas",
          "label": "A contrast or limitation",
          "tense": "although / however",
          "formula": "Although + clause, main clause. / Sentence. However, sentence.",
          "purpose": "Acknowledge a limitation while explaining a result or a useful feature.",
          "support": [
            {
              "tense": "Sentence connectors",
              "formula": "However, + clause",
              "use": "However links ideas across sentences; although introduces a dependent clause."
            }
          ],
          "example": [
            {
              "text": "Although the sample was small",
              "tone": "primary",
              "label": "although + dependent clause"
            },
            {
              "text": ", "
            },
            {
              "text": "the results were useful",
              "tone": "secondary",
              "label": "main clause"
            },
            {
              "text": ". However, we need more evidence."
            }
          ],
          "mistake": {
            "wrong": "Although the sample was small, but the results were useful.",
            "right": "Although the sample was small, the results were useful.",
            "note": "Do not pair although with but to join these same two clauses."
          },
          "links": [
            {
              "kind": "topic",
              "id": "conjunctions"
            },
            {
              "kind": "sentence",
              "id": "reasonClause"
            }
          ]
        }
      ],
      "tips": [
        {
          "title": "Give a finding and a limit",
          "detail": "Say what the evidence shows, explain one comparison, and acknowledge a limitation. A small survey does not automatically justify a broad claim."
        }
      ],
      "quiz": [
        {
          "prompt": "Complete the finding: This chart ___ the survey results.",
          "cue": "Present Simple with a singular subject",
          "options": [
            "show",
            "showing",
            "shows"
          ],
          "answer": "shows",
          "explanation": "This chart is singular, so the positive Present Simple verb takes -s."
        },
        {
          "prompt": "Complete the past passive: The responses were ___ through an online survey.",
          "cue": "Were + past participle",
          "options": [
            "collected",
            "collect",
            "collecting"
          ],
          "answer": "collected",
          "explanation": "Were collected focuses on the responses and uses the past participle after were."
        },
        {
          "prompt": "Say that the second method takes less time than the first.",
          "cue": "Compare the speed of two methods",
          "options": [
            "The second method is more faster than the first.",
            "The second method is faster than the first.",
            "The second method is fastest than the first."
          ],
          "answer": "The second method is faster than the first.",
          "explanation": "Faster than is the comparative form for comparing two methods."
        },
        {
          "prompt": "Acknowledge a small sample while saying the results were useful.",
          "cue": "Use although to introduce a limitation",
          "options": [
            "Although the sample was small, but the results were useful.",
            "Although the sample small, the results useful.",
            "Although the sample was small, the results were useful."
          ],
          "answer": "Although the sample was small, the results were useful.",
          "explanation": "Although introduces the limitation, followed by a complete main clause without but."
        },
        {
          "prompt": "Connect two sentences with however: The method is fast. ___, it is expensive.",
          "cue": "A contrast between sentences",
          "options": [
            "However",
            "Although",
            "Because"
          ],
          "answer": "However",
          "explanation": "However can introduce a contrasting independent sentence. Although and because introduce dependent clauses."
        }
      ]
    },
    {
      "id": "invitations-responses",
      "category": "social",
      "title": "Inviting, Accepting & Declining Politely",
      "subtitle": "Invite someone, accept warmly, decline courteously, and suggest an alternative time.",
      "badge": "Invitations & Arrangements",
      "situations": [
        {
          "id": "invitation-invite",
          "title": "Make an Invitation",
          "label": "Invite politely",
          "tense": "Would you like to + V1?",
          "formula": "Would + subject + like + to + base verb?",
          "purpose": "Invite someone politely to join an activity.",
          "support": [
            {
              "tense": "Time expressions",
              "formula": "on Saturday / at seven",
              "use": "Add the day or time so the invitation is easy to answer."
            }
          ],
          "example": [
            {
              "text": "Would you like to join us for dinner",
              "tone": "primary",
              "label": "Would you like to + V1"
            },
            {
              "text": " on Saturday?"
            }
          ],
          "mistake": {
            "wrong": "Would you like join us?",
            "right": "Would you like to join us?",
            "note": "When would like is followed by a verb, use to + base verb."
          },
          "links": [
            {
              "kind": "topic",
              "id": "questions"
            },
            {
              "kind": "topic",
              "id": "gerunds"
            }
          ]
        },
        {
          "id": "invitation-accept-decline",
          "title": "Accept or Decline Warmly",
          "label": "A warm acceptance or decline",
          "tense": "I'd love to / I'd love to, but ...",
          "formula": "I'd love to. / I'd love to, but + clause",
          "purpose": "Accept with enthusiasm, or acknowledge the invitation before giving a brief reason you cannot attend.",
          "support": [
            {
              "tense": "Present Continuous arrangement",
              "formula": "I'm + V-ing + future time",
              "use": "Explain an existing arrangement when declining."
            }
          ],
          "example": [
            {
              "text": "I'd love to, but ",
              "tone": "primary",
              "label": "polite decline opening"
            },
            {
              "text": "I'm visiting my parents that evening",
              "tone": "secondary",
              "label": "Present Continuous: arrangement"
            },
            {
              "text": ". Thanks for inviting me."
            }
          ],
          "mistake": {
            "wrong": "I'd love to, but I visiting my parents that evening.",
            "right": "I'd love to, but I'm visiting my parents that evening.",
            "note": "The arrangement clause needs am before visiting. In I'd love to, the activity can be understood from the invitation."
          },
          "links": [
            {
              "kind": "topic",
              "id": "ellipsis"
            },
            {
              "kind": "tense",
              "id": "presentContinuous"
            }
          ]
        },
        {
          "id": "invitation-unavailable",
          "title": "Explain a Future Time Conflict",
          "label": "Busy at the proposed time",
          "tense": "Future Continuous",
          "formula": "will be + V-ing + future time",
          "purpose": "Explain that another activity will be in progress at the proposed time.",
          "support": [
            {
              "tense": "Polite decline",
              "formula": "I'm sorry, I can't ...",
              "use": "State that you cannot attend before explaining the conflict."
            }
          ],
          "example": [
            {
              "text": "I'm sorry, I can't join you at seven. "
            },
            {
              "text": "I'll be working then",
              "tone": "primary",
              "label": "Future Continuous"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "I will working at seven.",
            "right": "I will be working at seven.",
            "note": "Future Continuous needs be between will and the -ing verb."
          },
          "links": [
            {
              "kind": "tense",
              "id": "futureContinuous"
            },
            {
              "kind": "topic",
              "id": "modals"
            }
          ]
        },
        {
          "id": "invitation-alternative",
          "title": "Suggest Another Time",
          "label": "Offer an alternative",
          "tense": "could / would + polite proposal",
          "formula": "Could we + V1 ...? / Would + subject + V1 ...?",
          "purpose": "Offer an alternative after declining so the conversation can continue.",
          "support": [
            {
              "tense": "Time prepositions",
              "formula": "on + day / at + time",
              "use": "Make the alternative specific with a day or time."
            }
          ],
          "example": [
            {
              "text": "Could we meet on Sunday instead?",
              "tone": "primary",
              "label": "Could + subject + V1"
            },
            {
              "text": " "
            },
            {
              "text": "Would that work for you?",
              "tone": "secondary",
              "label": "Would + subject + V1"
            }
          ],
          "mistake": {
            "wrong": "Would that works for you?",
            "right": "Would that work for you?",
            "note": "After would, use the base verb work without -s."
          },
          "links": [
            {
              "kind": "topic",
              "id": "modals"
            },
            {
              "kind": "sentence",
              "id": "timePrepositions"
            }
          ]
        }
      ],
      "tips": [
        {
          "title": "Acknowledge the invitation",
          "detail": "A short thank-you, a clear answer, and an optional alternative usually make your response easy to understand and considerate."
        }
      ],
      "quiz": [
        {
          "prompt": "Complete the invitation: Would you like ___ us for dinner?",
          "cue": "Would like followed by a verb",
          "options": [
            "join",
            "to join",
            "joined"
          ],
          "answer": "to join",
          "explanation": "Would like takes to + base verb when followed by an activity."
        },
        {
          "prompt": "A friend invites you to dinner. You want to accept warmly.",
          "cue": "Accept an invitation",
          "options": [
            "I'd love to! Thanks for inviting me.",
            "I'd love join!",
            "Thanks for asking, but I can't make it."
          ],
          "answer": "I'd love to! Thanks for inviting me.",
          "explanation": "I'd love to warmly accepts; the activity is understood from the invitation."
        },
        {
          "prompt": "You already have a visit to your parents arranged. Decline an invitation for that evening politely.",
          "cue": "Decline because of an existing arrangement",
          "options": [
            "I'd love to, but I visiting my parents that evening.",
            "I'd love to, but I'm visited my parents that evening.",
            "I'd love to, but I'm visiting my parents that evening. Thanks for asking."
          ],
          "answer": "I'd love to, but I'm visiting my parents that evening. Thanks for asking.",
          "explanation": "I'm visiting uses Present Continuous for an arranged visit, and the response acknowledges the invitation."
        },
        {
          "prompt": "Use Future Continuous for an activity in progress at seven: I'll ___ then.",
          "cue": "Future Continuous form",
          "options": [
            "working",
            "be working",
            "been working"
          ],
          "answer": "be working",
          "explanation": "I'll be working uses will be + V-ing for an activity in progress at a future time."
        },
        {
          "prompt": "Saturday does not work for you. Suggest Sunday politely.",
          "cue": "Propose an alternative time",
          "options": [
            "Could we meet on Sunday instead?",
            "Could we to meet on Sunday instead?",
            "We met on Sunday last week."
          ],
          "answer": "Could we meet on Sunday instead?",
          "explanation": "Could we + base verb makes a polite proposal, and on Sunday gives a clear alternative."
        }
      ]
    },
    {
      "id": "directions-transport",
      "category": "travel",
      "title": "Asking for Directions & Transport",
      "subtitle": "Ask for a route politely, follow short directions, describe locations, and clarify which service to take.",
      "badge": "Directions & Transport",
      "situations": [
        {
          "id": "directions-indirect",
          "title": "Ask How to Get Somewhere",
          "label": "Ask for a route",
          "tense": "Indirect Questions / WH + to-infinitive",
          "formula": "Could you tell me + how to + V1 ...?",
          "purpose": "Ask politely for a route to a named destination.",
          "support": [
            {
              "tense": "Indirect location question",
              "formula": "where + subject + verb",
              "use": "Alternatively, ask where the destination is, using statement word order."
            }
          ],
          "example": [
            {
              "text": "Could you tell me ",
              "tone": "primary",
              "label": "polite question opening"
            },
            {
              "text": "how to get to the museum?",
              "tone": "secondary",
              "label": "how to + V1"
            }
          ],
          "mistake": {
            "wrong": "Could you tell me how to getting to the museum?",
            "right": "Could you tell me how to get to the museum?",
            "note": "Use the base verb get after how to, not getting."
          },
          "links": [
            {
              "kind": "topic",
              "id": "questions"
            },
            {
              "kind": "topic",
              "id": "gerunds"
            },
            {
              "kind": "topic",
              "id": "nounClauses"
            }
          ]
        },
        {
          "id": "directions-imperatives",
          "title": "Give Short Route Instructions",
          "label": "Step-by-step directions",
          "tense": "Imperatives",
          "formula": "base verb + route detail",
          "purpose": "Give clear steps with a base verb and no stated subject.",
          "support": [
            {
              "tense": "Sequence markers",
              "formula": "first / then / after that",
              "use": "Put directions in the order they should be followed."
            }
          ],
          "example": [
            {
              "text": "Go straight along this street",
              "tone": "primary",
              "label": "imperative + movement"
            },
            {
              "text": ", then "
            },
            {
              "text": "turn left at the traffic lights",
              "tone": "secondary",
              "label": "imperative + landmark"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "Turns left at the traffic lights.",
            "right": "Turn left at the traffic lights.",
            "note": "An imperative starts with the base verb turn, not turns."
          },
          "links": [
            {
              "kind": "topic",
              "id": "sentenceStructure"
            },
            {
              "kind": "topic",
              "id": "prepositions"
            }
          ]
        },
        {
          "id": "directions-location-movement",
          "title": "Distinguish Location from Movement",
          "label": "A position or a route",
          "tense": "Prepositions of Place & Movement",
          "formula": "be + next to/opposite ... / go + across/along ...",
          "purpose": "Use location phrases for where something is, and movement phrases for a route.",
          "support": [
            {
              "tense": "Present Simple location",
              "formula": "The museum is ...",
              "use": "Use be when describing the destination's position."
            }
          ],
          "example": [
            {
              "text": "The museum is next to the library",
              "tone": "primary",
              "label": "next to: location"
            },
            {
              "text": ". "
            },
            {
              "text": "Walk across the bridge",
              "tone": "secondary",
              "label": "across: movement"
            },
            {
              "text": " to get there."
            }
          ],
          "mistake": {
            "wrong": "The museum is next the library.",
            "right": "The museum is next to the library.",
            "note": "The location phrase is next to, including to before the landmark."
          },
          "links": [
            {
              "kind": "topic",
              "id": "prepositions"
            },
            {
              "kind": "topic",
              "id": "thereIt"
            }
          ]
        },
        {
          "id": "directions-transport-question",
          "title": "Check Which Bus or Train to Take",
          "label": "Choose a service and stop",
          "tense": "WH-questions with should",
          "formula": "Which + noun + should + subject + V1?",
          "purpose": "Ask for the right service and where to leave it before starting your trip.",
          "support": [
            {
              "tense": "Phrasal verbs",
              "formula": "get on / get off",
              "use": "Use get on for boarding a bus or train and get off for leaving it."
            }
          ],
          "example": [
            {
              "text": "Which bus should I take to the station?",
              "tone": "primary",
              "label": "Which + noun + should + subject + V1"
            },
            {
              "text": " "
            },
            {
              "text": "Where should I get off?",
              "tone": "secondary",
              "label": "WH + should + subject + V1"
            }
          ],
          "mistake": {
            "wrong": "Which bus I should take?",
            "right": "Which bus should I take?",
            "note": "In this direct question, put should before the subject I. After Could you tell me, use statement order instead."
          },
          "links": [
            {
              "kind": "topic",
              "id": "questions"
            },
            {
              "kind": "topic",
              "id": "phrasalVerbs"
            },
            {
              "kind": "topic",
              "id": "modals"
            }
          ]
        }
      ],
      "tips": [
        {
          "title": "Confirm one step at a time",
          "detail": "Repeat the key landmark or stop to check understanding: So I turn left at the library? Ask for clarification when a route step is unclear."
        }
      ],
      "quiz": [
        {
          "prompt": "Ask a local resident politely how to get to the museum.",
          "cue": "An indirect route request",
          "options": [
            "Could you tell me how to getting to the museum?",
            "Could you tell me how to get to the museum?",
            "Could you tell me how getting the museum?"
          ],
          "answer": "Could you tell me how to get to the museum?",
          "explanation": "How to takes the base verb get, and get to introduces the destination."
        },
        {
          "prompt": "Give an instruction: ___ left at the traffic lights.",
          "cue": "An imperative uses the base verb",
          "options": [
            "Turn",
            "Turns",
            "Turning"
          ],
          "answer": "Turn",
          "explanation": "Use the base verb Turn at the start of an imperative."
        },
        {
          "prompt": "Complete the location phrase: The museum is next ___ the library.",
          "cue": "The fixed place phrase next to",
          "options": [
            "at",
            "on",
            "to"
          ],
          "answer": "to",
          "explanation": "Next to means beside and needs to before the landmark."
        },
        {
          "prompt": "Ask directly which bus you should take to the station.",
          "cue": "Direct modal question word order",
          "options": [
            "Which bus I should take to the station?",
            "Which bus should I take to the station?",
            "Which bus should I to take to the station?"
          ],
          "answer": "Which bus should I take to the station?",
          "explanation": "In a direct question, should comes before I and takes the base verb take."
        },
        {
          "prompt": "Ask where to leave the bus: Where should I get ___?",
          "cue": "Get off means leave a bus or train",
          "options": [
            "off",
            "on",
            "up"
          ],
          "answer": "off",
          "explanation": "Get off means leave a bus or train; get on means board it."
        }
      ]
    },
    {
      "id": "problems-handover",
      "category": "work",
      "title": "Reporting Problems & Handing Over Tasks",
      "subtitle": "Report an incident, summarize completed work, explain earlier events, and clarify the next task.",
      "badge": "Problems & Handover",
      "situations": [
        {
          "id": "handover-incident",
          "title": "Report What Happened to a File",
          "label": "An affected file or task",
          "tense": "Passive Voice (Past Simple)",
          "formula": "was/were + V3",
          "purpose": "Focus on the affected item when the person responsible is unknown or not the main point.",
          "support": [
            {
              "tense": "Past time",
              "formula": "during + event / at + time",
              "use": "Add when the incident happened."
            }
          ],
          "example": [
            {
              "text": "The file was deleted",
              "tone": "primary",
              "label": "was + V3"
            },
            {
              "text": " during the update. "
            },
            {
              "text": "Two folders were moved",
              "tone": "secondary",
              "label": "were + V3"
            },
            {
              "text": " as well."
            }
          ],
          "mistake": {
            "wrong": "The file was delete during the update.",
            "right": "The file was deleted during the update.",
            "note": "Past passive needs the past participle deleted after was."
          },
          "links": [
            {
              "kind": "topic",
              "id": "passiveVoice"
            },
            {
              "kind": "tense",
              "id": "pastSimple"
            }
          ]
        },
        {
          "id": "handover-completed",
          "title": "Summarize Work Ready Now",
          "label": "Completed work with a current result",
          "tense": "Present Perfect",
          "formula": "have/has + V3",
          "purpose": "Show what has been completed and is ready for the colleague taking over.",
          "support": [
            {
              "tense": "Past Simple",
              "formula": "V2 + finished past time",
              "use": "Use Past Simple if you add a specific finished past time."
            }
          ],
          "example": [
            {
              "text": "I've updated the task list",
              "tone": "primary",
              "label": "Present Perfect"
            },
            {
              "text": " and "
            },
            {
              "text": "I've shared the latest draft",
              "tone": "secondary",
              "label": "Present Perfect"
            },
            {
              "text": " with you."
            }
          ],
          "mistake": {
            "wrong": "I have send the latest draft.",
            "right": "I have sent the latest draft.",
            "note": "Use the past participle sent after have, not the base verb send."
          },
          "links": [
            {
              "kind": "tense",
              "id": "presentPerfect"
            },
            {
              "kind": "tense",
              "id": "pastSimple"
            }
          ]
        },
        {
          "id": "handover-earlier-event",
          "title": "Explain What Happened Earlier",
          "label": "An earlier completed step",
          "tense": "Past Perfect + Past Simple",
          "formula": "had + V3 + before + subject + V2",
          "purpose": "Make clear that one event was already complete before another past event.",
          "support": [
            {
              "tense": "Past Simple reference point",
              "formula": "the system crashed",
              "use": "Use the later past event as the reference point."
            }
          ],
          "example": [
            {
              "text": "I had saved a backup",
              "tone": "primary",
              "label": "earlier event: Past Perfect"
            },
            {
              "text": " before "
            },
            {
              "text": "the system crashed",
              "tone": "secondary",
              "label": "later event: Past Simple"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "I had save a backup before the crash.",
            "right": "I had saved a backup before the crash.",
            "note": "Past Perfect uses had + past participle: had saved."
          },
          "links": [
            {
              "kind": "tense",
              "id": "pastPerfect"
            },
            {
              "kind": "topic",
              "id": "conjunctions"
            }
          ]
        },
        {
          "id": "handover-next-task",
          "title": "Clarify the Remaining Task",
          "label": "Next task & owner",
          "tense": "WH-questions (Present Simple)",
          "formula": "What + do + subject + need to + V1?",
          "purpose": "Check what the colleague taking over needs to do next.",
          "support": [
            {
              "tense": "Subject question",
              "formula": "Who + V-s ...?",
              "use": "Who can be the subject of a question, without do or does."
            }
          ],
          "example": [
            {
              "text": "What do I need to finish today?",
              "tone": "primary",
              "label": "object WH-question"
            },
            {
              "text": " "
            },
            {
              "text": "Who approves the final draft?",
              "tone": "secondary",
              "label": "subject WH-question"
            }
          ],
          "mistake": {
            "wrong": "What I need to finish today?",
            "right": "What do I need to finish today?",
            "note": "This direct object question needs do before the subject I."
          },
          "links": [
            {
              "kind": "topic",
              "id": "questions"
            },
            {
              "kind": "tense",
              "id": "presentSimple"
            }
          ]
        }
      ],
      "tips": [
        {
          "title": "Separate status from next action",
          "detail": "State what is complete, describe any problem, then name the next task and the person responsible. Use a past reference point when explaining an earlier event."
        }
      ],
      "quiz": [
        {
          "prompt": "Complete the incident report: The file was ___ during the update.",
          "cue": "Past passive form",
          "options": [
            "delete",
            "deleted",
            "deleting"
          ],
          "answer": "deleted",
          "explanation": "Was deleted uses was + past participle to focus on the affected file."
        },
        {
          "prompt": "Your colleague asks what is ready now. Say that you have shared the latest draft.",
          "cue": "A completed action with a current result",
          "options": [
            "I've share the latest draft.",
            "I'll share the latest draft next week.",
            "I've shared the latest draft."
          ],
          "answer": "I've shared the latest draft.",
          "explanation": "Have shared highlights the completed action and the draft's current availability."
        },
        {
          "prompt": "Use Past Perfect for the earlier event: I ___ a backup before the system crashed.",
          "cue": "An action completed before a past reference point",
          "options": [
            "had saved",
            "have saved",
            "had save"
          ],
          "answer": "had saved",
          "explanation": "Had saved places the backup before the past crash and uses the past participle."
        },
        {
          "prompt": "You are taking over a task. Ask directly what you need to finish today.",
          "cue": "A direct object WH-question",
          "options": [
            "What I need to finish today?",
            "What do I need to finish today?",
            "What do I needs to finish today?"
          ],
          "answer": "What do I need to finish today?",
          "explanation": "Put do before I and keep need in its base form."
        },
        {
          "prompt": "Ask who is responsible: Who ___ the final draft?",
          "cue": "Who is the subject of this Present Simple question",
          "options": [
            "approve",
            "approving",
            "approves"
          ],
          "answer": "approves",
          "explanation": "Who is the subject here. The normal singular form is approves, without do or does."
        }
      ]
    },
    {
      "id": "wishes-regrets",
      "category": "social",
      "title": "Regrets, Wishes & Imagined Alternatives",
      "subtitle": "Express a wish about now, explore an imagined alternative, and reflect on a different past outcome.",
      "badge": "Wishes & Reflection",
      "situations": [
        {
          "id": "wish-present",
          "title": "Wish the Present Were Different",
          "label": "An unreal wish about now",
          "tense": "wish + Past Simple",
          "formula": "wish + subject + past form",
          "purpose": "Express an unreal wish about a current situation, not a past event.",
          "support": [
            {
              "tense": "wish + could",
              "formula": "I wish I could + V1",
              "use": "Use could for an ability or possibility you do not have now."
            }
          ],
          "example": [
            {
              "text": "I wish I had more free time",
              "tone": "primary",
              "label": "wish + past form: present wish"
            },
            {
              "text": ". "
            },
            {
              "text": "I wish I could travel more often",
              "tone": "secondary",
              "label": "wish + could + V1"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "I wish I have more free time.",
            "right": "I wish I had more free time.",
            "note": "For this unreal present wish, use the past form had after wish."
          },
          "links": [
            {
              "kind": "topic",
              "id": "wishes"
            },
            {
              "kind": "sentence",
              "id": "wishes"
            }
          ]
        },
        {
          "id": "wish-type-two",
          "title": "Imagine a Different Situation Now",
          "label": "An imagined present alternative",
          "tense": "Conditional Type 2",
          "formula": "If + Past Simple, would + V1",
          "purpose": "Connect an imagined present condition to its hypothetical result.",
          "support": [
            {
              "tense": "Hypothetical result",
              "formula": "would/could + V1",
              "use": "Use a base verb in the result even though the condition uses a past form."
            }
          ],
          "example": [
            {
              "text": "If I lived closer",
              "tone": "primary",
              "label": "imagined present condition"
            },
            {
              "text": ", "
            },
            {
              "text": "I would visit you more often",
              "tone": "secondary",
              "label": "would + V1"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "If I would live closer, I would visit more often.",
            "right": "If I lived closer, I would visit more often.",
            "note": "In this Type 2 pattern, use lived in the if-clause and would in the result."
          },
          "links": [
            {
              "kind": "topic",
              "id": "conditionals"
            },
            {
              "kind": "sentence",
              "id": "conditionals"
            }
          ]
        },
        {
          "id": "wish-type-three",
          "title": "Imagine a Different Past Outcome",
          "label": "An unreal past condition and result",
          "tense": "Conditional Type 3",
          "formula": "If + had + V3, would have + V3",
          "purpose": "Imagine changing a past event and its past result, both of which are already over.",
          "support": [
            {
              "tense": "Past Perfect",
              "formula": "had + V3",
              "use": "Put the unreal past condition in Past Perfect."
            }
          ],
          "example": [
            {
              "text": "If I had left earlier",
              "tone": "primary",
              "label": "unreal past condition: had + V3"
            },
            {
              "text": ", "
            },
            {
              "text": "I would have caught the train",
              "tone": "secondary",
              "label": "past result: would have + V3"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "If I had left earlier, I would have catch the train.",
            "right": "If I had left earlier, I would have caught the train.",
            "note": "After would have, use the past participle caught, not catch."
          },
          "links": [
            {
              "kind": "topic",
              "id": "conditionals"
            },
            {
              "kind": "sentence",
              "id": "conditionals"
            },
            {
              "kind": "tense",
              "id": "pastPerfect"
            }
          ]
        },
        {
          "id": "wish-past-regret",
          "title": "Regret a Missed Past Action",
          "label": "A past regret",
          "tense": "should have + V3 / wish + Past Perfect",
          "formula": "should have + V3 / wish + subject + had + V3",
          "purpose": "Acknowledge a better past choice or wish that a finished action had been different.",
          "support": [
            {
              "tense": "Past regret after wish",
              "formula": "I wish I had + V3",
              "use": "Use had + past participle for a regret about a completed past situation."
            }
          ],
          "example": [
            {
              "text": "I should have called you",
              "tone": "primary",
              "label": "should have + V3"
            },
            {
              "text": ". "
            },
            {
              "text": "I wish I had checked the time",
              "tone": "secondary",
              "label": "wish + Past Perfect"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "I should have call you.",
            "right": "I should have called you.",
            "note": "Should have requires the past participle called."
          },
          "links": [
            {
              "kind": "topic",
              "id": "modals"
            },
            {
              "kind": "topic",
              "id": "wishes"
            },
            {
              "kind": "sentence",
              "id": "wishes"
            }
          ]
        }
      ],
      "tips": [
        {
          "title": "Decide whether you mean now or the past",
          "detail": "A present wish uses a past form: I wish I had more time. A past regret uses Past Perfect: I wish I had left earlier. The time meaning comes from the whole pattern."
        }
      ],
      "quiz": [
        {
          "prompt": "You do not have much free time now. Complete the unreal present wish: I wish I ___ more free time.",
          "cue": "An unreal present wish",
          "options": [
            "have",
            "will have",
            "had"
          ],
          "answer": "had",
          "explanation": "Had is a past form used here for an unreal wish about the present."
        },
        {
          "prompt": "Use Type 2 for an imagined situation now: If I lived closer, I would ___ more often.",
          "cue": "Would + base verb",
          "options": [
            "visit",
            "visited",
            "visiting"
          ],
          "answer": "visit",
          "explanation": "The Type 2 result uses would + base verb, even though lived is a past form in the condition."
        },
        {
          "prompt": "You left late and missed the train. Imagine the opposite past condition and past result using Type 3.",
          "cue": "An unreal past condition and result",
          "options": [
            "If I leave earlier, I will catch the train.",
            "If I had left earlier, I would have caught the train.",
            "If I had left earlier, I would have catch the train."
          ],
          "answer": "If I had left earlier, I would have caught the train.",
          "explanation": "Type 3 uses had + V3 in the condition and would have + V3 in the past result."
        },
        {
          "prompt": "You did not call your friend and regret that choice. What do you say?",
          "cue": "A missed past action",
          "options": [
            "I should have call you.",
            "I should calling you.",
            "I should have called you."
          ],
          "answer": "I should have called you.",
          "explanation": "Should have called acknowledges a better action you did not take in the past."
        },
        {
          "prompt": "Use wish for a past regret: I wish I ___ the time before leaving yesterday.",
          "cue": "Wish + Past Perfect for a past regret",
          "options": [
            "had checked",
            "have checked",
            "had check"
          ],
          "answer": "had checked",
          "explanation": "Had checked uses Past Perfect after wish to express a regret about yesterday."
        }
      ]
    },
    {
      "id": "introductions-childhood",
      "category": "daily",
      "title": "Introducing Yourself & Childhood Stories",
      "subtitle": "Introduce your life now, tell a childhood event, and describe past habits or states.",
      "badge": "Identity & Memories",
      "situations": [
        {
          "id": "childhood-introduction",
          "title": "Introduce Your Life Now",
          "label": "Your identity and routine now",
          "tense": "Present Simple",
          "formula": "subject + be / subject + V1 or V-s",
          "purpose": "Give your current identity, home, interests, or regular activities.",
          "support": [
            {
              "tense": "Be vs ordinary verbs",
              "formula": "I am a student / I study ...",
              "use": "Use be for an identity, but not before an ordinary base verb."
            }
          ],
          "example": [
            {
              "text": "I'm a university student",
              "tone": "primary",
              "label": "be + identity"
            },
            {
              "text": ", and "
            },
            {
              "text": "I live near the campus",
              "tone": "secondary",
              "label": "Present Simple"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "I am live near the campus.",
            "right": "I live near the campus.",
            "note": "Live is an ordinary verb in Present Simple. Do not add am before its base form."
          },
          "links": [
            {
              "kind": "tense",
              "id": "presentSimple"
            },
            {
              "kind": "topic",
              "id": "sentenceStructure"
            }
          ]
        },
        {
          "id": "childhood-event",
          "title": "Tell One Childhood Event",
          "label": "A specific past event",
          "tense": "Past Simple",
          "formula": "subject + V2 / was or were",
          "purpose": "Tell a specific completed event from your childhood.",
          "support": [
            {
              "tense": "Past age",
              "formula": "when I was + age",
              "use": "Use was to describe your age at the time of the event."
            }
          ],
          "example": [
            {
              "text": "When I was eight",
              "tone": "primary",
              "label": "was + age"
            },
            {
              "text": ", "
            },
            {
              "text": "I moved to a new town",
              "tone": "secondary",
              "label": "Past Simple"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "When I was eight, I move to a new town.",
            "right": "When I was eight, I moved to a new town.",
            "note": "The completed childhood move takes the past form moved."
          },
          "links": [
            {
              "kind": "tense",
              "id": "pastSimple"
            },
            {
              "kind": "topic",
              "id": "conjunctions"
            }
          ]
        },
        {
          "id": "childhood-used-to",
          "title": "Describe an Old Habit or State",
          "label": "Past habits and states",
          "tense": "used to + V1",
          "formula": "used to + base verb / didn't use to + base verb",
          "purpose": "Describe a past habit or state that is no longer true or is contrasted with the present.",
          "support": [
            {
              "tense": "Present contrast",
              "formula": "but now + Present Simple",
              "use": "Show how your life is different now."
            }
          ],
          "example": [
            {
              "text": "I used to be shy",
              "tone": "primary",
              "label": "used to + state"
            },
            {
              "text": ", but now "
            },
            {
              "text": "I enjoy meeting new people",
              "tone": "secondary",
              "label": "Present Simple"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "I used to was shy.",
            "right": "I used to be shy.",
            "note": "Used to takes the base verb be, not the past form was."
          },
          "links": [
            {
              "kind": "topic",
              "id": "habits"
            },
            {
              "kind": "sentence",
              "id": "habits"
            }
          ]
        },
        {
          "id": "childhood-would",
          "title": "Recall Repeated Past Actions",
          "label": "Repeated childhood actions",
          "tense": "would + V1 (past habits)",
          "formula": "past context + would + base verb",
          "purpose": "Recall repeated actions after establishing a past time context.",
          "support": [
            {
              "tense": "Used to for a past state",
              "formula": "used to live / used to be",
              "use": "For a past state such as living somewhere, prefer used to over habitual would."
            }
          ],
          "example": [
            {
              "text": "When we were children, "
            },
            {
              "text": "we would play outside after school",
              "tone": "primary",
              "label": "would + repeated action"
            },
            {
              "text": ". "
            },
            {
              "text": "We used to live near a park",
              "tone": "secondary",
              "label": "used to + past state"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "When we were children, we would played outside.",
            "right": "When we were children, we would play outside.",
            "note": "Even for a past habit, would takes the base verb play."
          },
          "links": [
            {
              "kind": "topic",
              "id": "habits"
            },
            {
              "kind": "sentence",
              "id": "habits"
            },
            {
              "kind": "topic",
              "id": "modals"
            }
          ]
        }
      ],
      "tips": [
        {
          "title": "Use a clear time frame",
          "detail": "Start a childhood memory with when I was young or when we were children. Used to can describe habits and states; habitual would normally describes repeated actions in that past context."
        }
      ],
      "quiz": [
        {
          "prompt": "Introduce where you live now as a general fact.",
          "cue": "A current fact in Present Simple",
          "options": [
            "I am live near the campus.",
            "I live near the campus.",
            "I lived there when I was eight."
          ],
          "answer": "I live near the campus.",
          "explanation": "Live is the ordinary Present Simple verb for this current fact, without am."
        },
        {
          "prompt": "Complete a finished childhood event: When I was eight, I ___ to a new town.",
          "cue": "A completed past event",
          "options": [
            "move",
            "moving",
            "moved"
          ],
          "answer": "moved",
          "explanation": "Moved is Past Simple and matches the completed childhood event."
        },
        {
          "prompt": "Describe a past state that is no longer true: I used to ___ shy.",
          "cue": "Used to + base verb",
          "options": [
            "be",
            "was",
            "being"
          ],
          "answer": "be",
          "explanation": "Used to takes be in its base form to describe the past state."
        },
        {
          "prompt": "Recall a repeated action: When we were children, we regularly played outside after school.",
          "cue": "Would for a repeated action in a past context",
          "options": [
            "When we were children, we would played outside after school.",
            "When we were children, we would to play outside after school.",
            "When we were children, we would play outside after school."
          ],
          "answer": "When we were children, we would play outside after school.",
          "explanation": "Habitual would takes a base verb and works for this repeated action in an established past context."
        },
        {
          "prompt": "Complete the negative past-habit pattern: I didn't ___ to walk to school.",
          "cue": "Didn't + base form use",
          "options": [
            "used",
            "use",
            "using"
          ],
          "answer": "use",
          "explanation": "After didn't, use the base form: didn't use to."
        }
      ]
    },
    {
      "id": "reported-messages",
      "category": "social",
      "title": "Passing On What Someone Said",
      "subtitle": "Report statements, questions, and requests with clear pronouns and appropriate word order.",
      "badge": "Messages & Reporting",
      "situations": [
        {
          "id": "reported-statement",
          "title": "Report a Statement Later",
          "label": "Report a statement",
          "tense": "said/told + reported clause",
          "formula": "said (that) + clause / told + person + clause",
          "purpose": "Report a statement from a later viewpoint, adjusting pronouns and backshifting when appropriate.",
          "support": [
            {
              "tense": "Backshift",
              "formula": "am/is/are -> was/were",
              "use": "Backshift is common with past reporting verbs. It is not always required if the statement remains true or relevant."
            }
          ],
          "example": [
            {
              "text": "Maya said, \"I'm busy.\" "
            },
            {
              "text": "Maya said that she was busy",
              "tone": "primary",
              "label": "reported statement with backshift"
            },
            {
              "text": ". "
            },
            {
              "text": "She told me that she needed more time",
              "tone": "secondary",
              "label": "told + person + clause"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "She said me that she was busy.",
            "right": "She told me that she was busy.",
            "note": "Use told before a person, or say said to me. Do not use said me."
          },
          "links": [
            {
              "kind": "topic",
              "id": "reportedSpeech"
            },
            {
              "kind": "sentence",
              "id": "reportedSpeech"
            }
          ]
        },
        {
          "id": "reported-yes-no",
          "title": "Report a Yes/No Question",
          "label": "Report a Yes/No question",
          "tense": "asked if/whether + statement order",
          "formula": "asked + person + if/whether + subject + verb",
          "purpose": "Turn a Yes/No question into an if- or whether-clause with statement word order.",
          "support": [
            {
              "tense": "Backshift from can",
              "formula": "can -> could",
              "use": "When reporting later with backshift, can becomes could."
            }
          ],
          "example": [
            {
              "text": "He asked, \"Can you join us?\" "
            },
            {
              "text": "He asked me if I could join them",
              "tone": "primary",
              "label": "asked + if + statement order"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "He asked me if could I join them.",
            "right": "He asked me if I could join them.",
            "note": "A reported question uses statement order: I could, not could I."
          },
          "links": [
            {
              "kind": "topic",
              "id": "reportedSpeech"
            },
            {
              "kind": "topic",
              "id": "questions"
            }
          ]
        },
        {
          "id": "reported-wh-question",
          "title": "Report a WH-question",
          "label": "Report a WH-question",
          "tense": "asked + WH-word + statement order",
          "formula": "asked + WH-word + subject + verb",
          "purpose": "Keep the WH-word but remove direct-question inversion when reporting what was asked.",
          "support": [
            {
              "tense": "Present Simple to Past Simple",
              "formula": "do you live -> I lived",
              "use": "With backshift, remove do and put the main verb in its past form."
            }
          ],
          "example": [
            {
              "text": "She asked, \"Where do you live?\" "
            },
            {
              "text": "She asked where I lived",
              "tone": "primary",
              "label": "WH + subject + verb"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "She asked where did I live.",
            "right": "She asked where I lived.",
            "note": "With backshift, use lived after I. Do not keep direct-question did I live."
          },
          "links": [
            {
              "kind": "topic",
              "id": "reportedSpeech"
            },
            {
              "kind": "sentence",
              "id": "reportedSpeech"
            },
            {
              "kind": "topic",
              "id": "questions"
            }
          ]
        },
        {
          "id": "reported-request",
          "title": "Pass On a Request or Instruction",
          "label": "Report a request or instruction",
          "tense": "asked/told + person + to-infinitive",
          "formula": "asked/told + person + (not) to + V1",
          "purpose": "Report what someone asked or instructed a person to do, including negative instructions.",
          "support": [
            {
              "tense": "Negative infinitive",
              "formula": "not to + V1",
              "use": "Put not before to when reporting a negative instruction."
            }
          ],
          "example": [
            {
              "text": "He asked me to call him",
              "tone": "primary",
              "label": "asked + person + to + V1"
            },
            {
              "text": ". "
            },
            {
              "text": "She told us not to share the file",
              "tone": "secondary",
              "label": "told + person + not to + V1"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "He asked me call him.",
            "right": "He asked me to call him.",
            "note": "The reported request pattern needs to before the base verb call."
          },
          "links": [
            {
              "kind": "topic",
              "id": "reportedSpeech"
            },
            {
              "kind": "topic",
              "id": "gerunds"
            },
            {
              "kind": "sentence",
              "id": "reportedSpeech"
            }
          ]
        }
      ],
      "tips": [
        {
          "title": "Track the speaker and time",
          "detail": "Adjust I, you, here, and time expressions to the reporting viewpoint when needed. Backshift is common after a past reporting verb, but may be unnecessary when the information remains true."
        }
      ],
      "quiz": [
        {
          "prompt": "Complete the statement report: She ___ me that she was busy.",
          "cue": "The reporting verb before a person",
          "options": [
            "said",
            "told",
            "spoke"
          ],
          "answer": "told",
          "explanation": "Told is followed directly by a person: told me. Said would need to before me."
        },
        {
          "prompt": "Report later with backshift: He asked you, \"Can you join us?\"",
          "cue": "A reported Yes/No question",
          "options": [
            "He asked me if could I join them.",
            "He asked me that could I join them.",
            "He asked me if I could join them."
          ],
          "answer": "He asked me if I could join them.",
          "explanation": "Use if or whether and statement order, I could. Us becomes them from this reporting viewpoint."
        },
        {
          "prompt": "Report with backshift: She asked you, \"Where do you live?\"",
          "cue": "A reported WH-question",
          "options": [
            "She asked where I lived.",
            "She asked where did I live.",
            "She asked where I did lived."
          ],
          "answer": "She asked where I lived.",
          "explanation": "Keep where, use statement order, and backshift live to lived."
        },
        {
          "prompt": "Report the request: He asked me ___ him.",
          "cue": "Asked + person + to-infinitive",
          "options": [
            "call",
            "to call",
            "called"
          ],
          "answer": "to call",
          "explanation": "Asked me to call reports the action someone requested."
        },
        {
          "prompt": "Pass on this instruction: \"Don't share the file.\"",
          "cue": "A reported negative instruction",
          "options": [
            "She told us don't to share the file.",
            "She told us not share the file.",
            "She told us not to share the file."
          ],
          "answer": "She told us not to share the file.",
          "explanation": "Use told + person + not to + base verb for this negative instruction."
        }
      ]
    },
    {
      "id": "shared-living",
      "category": "daily",
      "title": "Shared Living & Household Chores",
      "subtitle": "Discuss required chores, distinguish optional tasks from prohibitions, and make considerate requests.",
      "badge": "Shared Living",
      "situations": [
        {
          "id": "living-required-chore",
          "title": "Agree on a Required Chore",
          "label": "Shared requirements",
          "tense": "have to / has to + V1",
          "formula": "subject + have/has to + base verb",
          "purpose": "Describe an agreed requirement or shared household rule.",
          "support": [
            {
              "tense": "Subject agreement",
              "formula": "I/we have to; he/she has to",
              "use": "Use has to with a singular third-person subject in the present."
            }
          ],
          "example": [
            {
              "text": "We have to clean the kitchen after cooking",
              "tone": "primary",
              "label": "have to + V1"
            },
            {
              "text": ". "
            },
            {
              "text": "Each person has to wash their own dishes",
              "tone": "secondary",
              "label": "has to + V1"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "She have to clean the kitchen today.",
            "right": "She has to clean the kitchen today.",
            "note": "Use has to with she in a positive present sentence."
          },
          "links": [
            {
              "kind": "topic",
              "id": "modals"
            },
            {
              "kind": "sentence",
              "id": "modals"
            },
            {
              "kind": "topic",
              "id": "agreement"
            }
          ]
        },
        {
          "id": "living-optional-chore",
          "title": "Say a Task Is Optional",
          "label": "No obligation",
          "tense": "don't/doesn't have to + V1",
          "formula": "don't/doesn't have to + base verb",
          "purpose": "Remove an obligation without saying an action is forbidden.",
          "support": [
            {
              "tense": "Prohibition",
              "formula": "must not + V1",
              "use": "Must not means forbidden; don't have to means not necessary."
            }
          ],
          "example": [
            {
              "text": "You don't have to wash the dishes tonight",
              "tone": "primary",
              "label": "don't have to: no obligation"
            },
            {
              "text": ". It's my turn."
            }
          ],
          "mistake": {
            "wrong": "She doesn't has to clean tonight.",
            "right": "She doesn't have to clean tonight.",
            "note": "After doesn't, use have rather than has."
          },
          "links": [
            {
              "kind": "topic",
              "id": "modals"
            },
            {
              "kind": "sentence",
              "id": "modals"
            }
          ]
        },
        {
          "id": "living-mind-request",
          "title": "Ask for Help Considerately",
          "label": "A considerate chore request",
          "tense": "Would you mind + V-ing?",
          "formula": "Would + subject + mind + gerund?",
          "purpose": "Ask whether someone would be willing to help with a chore.",
          "support": [
            {
              "tense": "Agreeing to a mind request",
              "formula": "No, not at all. I'll ...",
              "use": "No, not at all means the person does not object and can agree to help."
            }
          ],
          "example": [
            {
              "text": "Would you mind taking out the rubbish?",
              "tone": "primary",
              "label": "mind + V-ing"
            },
            {
              "text": " "
            },
            {
              "text": "No, not at all. I'll do it now.",
              "tone": "secondary",
              "label": "agreeing: no objection"
            }
          ],
          "mistake": {
            "wrong": "Would you mind to take out the rubbish?",
            "right": "Would you mind taking out the rubbish?",
            "note": "Mind takes a gerund, taking, rather than a to-infinitive in this request."
          },
          "links": [
            {
              "kind": "topic",
              "id": "gerunds"
            },
            {
              "kind": "sentence",
              "id": "gerundInfinitive"
            },
            {
              "kind": "topic",
              "id": "questions"
            }
          ]
        },
        {
          "id": "living-current-chore",
          "title": "Explain What You Are Doing Now",
          "label": "Chores in progress",
          "tense": "Present Continuous",
          "formula": "am/is/are + V-ing",
          "purpose": "Coordinate chores by describing what is already in progress.",
          "support": [
            {
              "tense": "Present Simple routine",
              "formula": "I usually + V1",
              "use": "Use Present Simple for a regular chore and Present Continuous for the task happening now."
            }
          ],
          "example": [
            {
              "text": "I'm cleaning the kitchen now",
              "tone": "primary",
              "label": "Present Continuous"
            },
            {
              "text": ", and "
            },
            {
              "text": "Leo is taking out the rubbish",
              "tone": "secondary",
              "label": "is + V-ing"
            },
            {
              "text": "."
            }
          ],
          "mistake": {
            "wrong": "Leo taking out the rubbish now.",
            "right": "Leo is taking out the rubbish now.",
            "note": "Present Continuous requires is before taking with the singular subject Leo."
          },
          "links": [
            {
              "kind": "tense",
              "id": "presentContinuous"
            },
            {
              "kind": "tense",
              "id": "presentSimple"
            }
          ]
        }
      ],
      "tips": [
        {
          "title": "Clarify turns and expectations",
          "detail": "Say whose turn it is, which task is required, and what is already in progress. When responding to Would you mind, add a clear action so your answer is easy to understand."
        }
      ],
      "quiz": [
        {
          "prompt": "Complete the agreed requirement: She ___ to clean the kitchen today.",
          "cue": "Has to with a singular third-person subject",
          "options": [
            "have",
            "having",
            "has"
          ],
          "answer": "has",
          "explanation": "She takes has to in a positive present sentence."
        },
        {
          "prompt": "It is your turn to wash the dishes. Tell your flatmate that doing them tonight is not necessary for them.",
          "cue": "Remove an obligation, rather than forbid an action",
          "options": [
            "You don't have to wash the dishes tonight. It's my turn.",
            "You must not wash the dishes tonight.",
            "You doesn't have to wash the dishes tonight."
          ],
          "answer": "You don't have to wash the dishes tonight. It's my turn.",
          "explanation": "Don't have to means the task is not required. Must not would express a prohibition."
        },
        {
          "prompt": "Complete the polite request: Would you mind ___ out the rubbish?",
          "cue": "Mind + gerund",
          "options": [
            "to take",
            "taking",
            "take"
          ],
          "answer": "taking",
          "explanation": "Mind takes the -ing form taking in this request."
        },
        {
          "prompt": "Your flatmate asks, \"Would you mind washing the dishes?\" You do not object and agree to do them now.",
          "cue": "Agree to help by expressing no objection",
          "options": [
            "Sorry, I can't do them now.",
            "Yes, I mind. I won't do them.",
            "No, not at all. I'll do them now."
          ],
          "answer": "No, not at all. I'll do them now.",
          "explanation": "No, not at all means no objection here. I'll do them now makes the agreement explicit."
        },
        {
          "prompt": "Complete the action in progress: Leo ___ taking out the rubbish now.",
          "cue": "Present Continuous with a singular subject",
          "options": [
            "is",
            "are",
            "does"
          ],
          "answer": "is",
          "explanation": "Use is + V-ing with the singular subject Leo."
        }
      ]
    }
  ]
};
