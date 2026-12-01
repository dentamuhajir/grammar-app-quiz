import type { LocalizedText } from "../i18n";

export type PlaybookHighlightTone = "primary" | "secondary" | "tertiary";

export interface PlaybookExampleSegment {
  text: string;
  tone?: PlaybookHighlightTone;
  grammarLabel?: string;
}

export interface PlaybookSupportingGrammar {
  tense: string;
  formula: string;
  use: LocalizedText;
}

export interface PlaybookSituation {
  id: string;
  title: LocalizedText;
  mainTense: string;
  mainFormula: string;
  purpose: LocalizedText;
  supporting: PlaybookSupportingGrammar[];
  exampleSegments: PlaybookExampleSegment[];
  exampleTranslation: string;
  cheatLabel: LocalizedText;
  cheatSupport: LocalizedText;
}

export interface PlaybookQuizItem {
  id: string;
  prompt: string;
  promptTranslation: string;
  situationCue: LocalizedText;
  options: string[];
  answer: string;
  explanation: LocalizedText;
}

export interface Playbook {
  id: string;
  icon: string;
  badge: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  roleplayStarterId: string;
  situations: PlaybookSituation[];
  mentalModel: Array<{
    cue: LocalizedText;
    pattern: string;
  }>;
  tips: Array<{
    title: LocalizedText;
    detail: LocalizedText;
  }>;
  quiz: PlaybookQuizItem[];
}

export function playbookExampleText(segments: readonly PlaybookExampleSegment[]): string {
  return segments.map((segment) => segment.text).join("");
}

export const PLAYBOOKS: readonly Playbook[] = [
  {
    id: "job-interview",
    icon: "💼",
    badge: { en: "Career", id: "Karier" },
    title: {
      en: "Job Interview (General)",
      id: "Interview Kerja (General)",
    },
    subtitle: {
      en: "Quick tense mapping to answer current role, past achievements, daily skills, and career goals naturally.",
      id: "Pemetaan cepat menentukan tense yang paling pas saat menjawab pertanyaan interview kerja dalam bahasa Inggris.",
    },
    roleplayStarterId: "mock-interview-general",
    situations: [
      {
        id: "current-project",
        title: {
          en: "Current Role & Active Projects",
          id: "Pekerjaan & Project yang Sedang Dikerjakan",
        },
        mainTense: "Present Continuous",
        mainFormula: "am/is/are + V-ing",
        purpose: {
          en: "Explain activities, tasks, or projects that are actively in progress right now.",
          id: "Menjelaskan aktivitas atau project yang sedang aktif berjalan saat ini.",
        },
        supporting: [
          {
            tense: "Present Simple",
            formula: "V1 / V-s",
            use: {
              en: "Describe routine responsibilities or regular workflows in your role.",
              id: "Menjelaskan tugas rutin atau alur kerja tetap di pekerjaan tersebut.",
            },
          },
          {
            tense: "Present Perfect Continuous",
            formula: "have/has + been + V-ing",
            use: {
              en: "State how long you have been working on that project or role.",
              id: "Menyebut sudah berapa lama project atau tugas itu dikerjakan.",
            },
          },
        ],
        exampleSegments: [
          { text: "Right now, " },
          {
            text: "I'm leading a customer onboarding revamp",
            tone: "primary",
            grammarLabel: "Present Continuous",
          },
          { text: " for our operations team. Day to day, " },
          {
            text: "I coordinate with clients and track weekly milestones",
            tone: "secondary",
            grammarLabel: "Present Simple",
          },
          { text: ", and " },
          {
            text: "I've been managing this initiative for about three months",
            tone: "tertiary",
            grammarLabel: "Present Perfect Continuous",
          },
          { text: "." },
        ],
        exampleTranslation:
          "Saat ini, saya sedang memimpin pembaruan proses onboarding pelanggan untuk tim operasional kami. Sehari-hari, saya berkoordinasi dengan klien dan memantau target mingguan, dan saya sudah mengelola inisiatif ini selama sekitar tiga bulan.",
        cheatLabel: { en: "Current project", id: "Project saat ini" },
        cheatSupport: {
          en: "Present Simple, Present Perfect Continuous",
          id: "Present Simple, Present Perfect Continuous",
        },
      },
      {
        id: "past-experience",
        title: {
          en: "Work Experience & Past Achievements",
          id: "Pengalaman Kerja & Project Masa Lalu",
        },
        mainTense: "Present Perfect & Past Simple",
        mainFormula: "have/has + V3  /  V2",
        purpose: {
          en: "Use Present Perfect for general experience still relevant today, and Past Simple for one finished achievement at a specific past time.",
          id: "Present Perfect untuk pengalaman umum yang hasilnya masih relevan sampai sekarang; Past Simple untuk satu project/pencapaian spesifik yang sudah selesai di masa lalu.",
        },
        supporting: [
          {
            tense: "Past Continuous",
            formula: "was/were + V-ing",
            use: {
              en: "Set the background situation when a challenge happened.",
              id: "Memberi latar belakang cerita saat sebuah tantangan terjadi.",
            },
          },
        ],
        exampleSegments: [
          { text: "Over the past few years, " },
          {
            text: "I have managed several cross-functional campaigns",
            tone: "primary",
            grammarLabel: "Present Perfect",
          },
          { text: ". For example, at my previous company, " },
          {
            text: "I redesigned our reporting process and cut weekly prep time by 40%",
            tone: "secondary",
            grammarLabel: "Past Simple",
          },
          { text: "." },
        ],
        exampleTranslation:
          "Selama beberapa tahun terakhir, saya telah mengelola beberapa kampanye lintas tim. Misalnya, di perusahaan sebelumnya, saya merancang ulang proses pelaporan kami dan memangkas waktu persiapan mingguan hingga 40%.",
        cheatLabel: { en: "Past experience", id: "Pengalaman & hasil" },
        cheatSupport: {
          en: "Past Continuous (story background)",
          id: "Past Continuous (latar belakang cerita)",
        },
      },
      {
        id: "skills-habits",
        title: {
          en: "Skills, Tools & Work Habits",
          id: "Keahlian, Alat Kerja & Kebiasaan Kerja",
        },
        mainTense: "Present Simple",
        mainFormula: "V1 / V-s",
        purpose: {
          en: "Describe tools, methods, strengths, or work habits you regularly use today.",
          id: "Menjelaskan keahlian, alat kerja, metode, atau kebiasaan kerja yang dikuasai dan rutin dipakai saat ini.",
        },
        supporting: [
          {
            tense: "Past Simple",
            formula: "V2",
            use: {
              en: "Mention tools or workflows you used in an older job but no longer use.",
              id: "Menyebut alat atau cara kerja yang dulu dipakai di kantor lama tapi sekarang tidak lagi.",
            },
          },
        ],
        exampleSegments: [
          { text: "Currently, " },
          {
            text: "I use Notion, Excel, and Looker Studio every day",
            tone: "primary",
            grammarLabel: "Present Simple",
          },
          { text: ", and " },
          {
            text: "I always start my morning by reviewing team priorities",
            tone: "primary",
            grammarLabel: "Present Simple",
          },
          { text: ". In my previous role, " },
          {
            text: "we relied mostly on manual spreadsheets",
            tone: "secondary",
            grammarLabel: "Past Simple",
          },
          { text: "." },
        ],
        exampleTranslation:
          "Saat ini, saya memakai Notion, Excel, dan Looker Studio setiap hari, dan saya selalu memulai pagi dengan meninjau prioritas tim. Di peran sebelumnya, kami sebagian besar mengandalkan spreadsheet manual.",
        cheatLabel: { en: "Skills & tools", id: "Keahlian & alat kerja" },
        cheatSupport: {
          en: "Past Simple (previous role)",
          id: "Past Simple (alat di kantor lama)",
        },
      },
      {
        id: "career-goals",
        title: {
          en: "Career Goals & Next Steps",
          id: "Rencana & Tujuan Karier ke Depan",
        },
        mainTense: "be going to / would like to",
        mainFormula: "am going to + V1  /  would like to + V1",
        purpose: {
          en: "Express clear career intentions, growth plans, and how you want to contribute.",
          id: "Menyampaikan niat karier yang jelas, rencana berkembang, dan kontribusi yang ingin diberikan.",
        },
        supporting: [
          {
            tense: "Future Simple",
            formula: "will + V1",
            use: {
              en: "Share confident expectations or promises about your contribution.",
              id: "Menyampaikan keyakinan atau harapan tentang kontribusi ke depan.",
            },
          },
        ],
        exampleSegments: [
          { text: "In the next two years, " },
          {
            text: "I'd like to grow into a team lead role",
            tone: "primary",
            grammarLabel: "would like to",
          },
          { text: ". " },
          {
            text: "I'm going to focus on improving my leadership skills",
            tone: "secondary",
            grammarLabel: "be going to",
          },
          { text: ", and I believe " },
          {
            text: "this position will give me the right challenge",
            tone: "tertiary",
            grammarLabel: "Future Simple",
          },
          { text: "." },
        ],
        exampleTranslation:
          "Dalam dua tahun ke depan, saya ingin berkembang ke peran pemimpin tim. Saya berencana fokus meningkatkan kemampuan kepemimpinan saya, dan saya yakin posisi ini akan memberi tantangan yang tepat.",
        cheatLabel: { en: "Career goals", id: "Tujuan karier" },
        cheatSupport: {
          en: "Future Simple (will + V1)",
          id: "Future Simple (will + V1)",
        },
      },
    ],
    mentalModel: [
      { cue: { en: "Happening right now", id: "Sedang dikerjakan sekarang" }, pattern: "am/is/are + V-ing" },
      { cue: { en: "Facts, habits & current skills", id: "Fakta, kebiasaan & skill saat ini" }, pattern: "V1 / V-s" },
      { cue: { en: "General experience up to now", id: "Pengalaman umum / hasil hingga kini" }, pattern: "have/has + V3" },
      { cue: { en: "Specific finished past event", id: "Kejadian spesifik di masa lalu" }, pattern: "V2" },
    ],
    tips: [
      {
        title: {
          en: "Focus on time, not tense names",
          id: "Fokus pada waktu kejadian, bukan hafalan nama rumus",
        },
        detail: {
          en: "Ask yourself: is it happening now, a habit, a finished past story, or experience up to today?",
          id: "Tanyakan ke diri sendiri: sedang terjadi sekarang, rutinitas, cerita spesifik yang sudah lewat, atau pengalaman sampai hari ini?",
        },
      },
      {
        title: {
          en: "Story flow beats 100% perfection",
          id: "Alur cerita lebih penting dari 100% sempurna",
        },
        detail: {
          en: "Do not freeze over grammar. As long as your time context is clear, interviewers will follow your story easily.",
          id: "Jangan takut berbicara karena memikirkan tense. Selama konteks waktunya jelas, pesanmu akan tersampaikan dengan baik.",
        },
      },
    ],
    quiz: [
      {
        id: "ji-q1",
        prompt: "What project are you working on at the moment?",
        promptTranslation: "Project apa yang sedang Anda kerjakan saat ini?",
        situationCue: { en: "Active project right now", id: "Project yang sedang aktif berjalan" },
        options: ["Present Continuous", "Past Simple", "Past Perfect"],
        answer: "Present Continuous",
        explanation: {
          en: "Use Present Continuous (am/is/are + V-ing) for work actively happening right now.",
          id: "Pakai Present Continuous (am/is/are + V-ing) karena project sedang aktif berjalan saat ini.",
        },
      },
      {
        id: "ji-q2",
        prompt: "Tell me about a big challenge you solved at your last job.",
        promptTranslation: "Ceritakan tantangan besar yang Anda selesaikan di pekerjaan terakhir.",
        situationCue: { en: "Specific finished event in the past", id: "Kejadian spesifik yang sudah selesai di masa lalu" },
        options: ["Present Simple", "Past Simple", "Future Simple"],
        answer: "Past Simple",
        explanation: {
          en: "Your last job is a finished past period, so Past Simple (V2) is the main tense.",
          id: "Pekerjaan sebelumnya adalah periode lampau yang sudah selesai, jadi tense utamanya Past Simple (V2).",
        },
      },
      {
        id: "ji-q3",
        prompt: "What tools or habits help you stay organized every day?",
        promptTranslation: "Alat atau kebiasaan apa yang membantu Anda tetap rapi setiap hari?",
        situationCue: { en: "Daily routine and current skills", id: "Rutinitas harian dan keahlian saat ini" },
        options: ["Present Simple", "Past Continuous", "Present Perfect Continuous"],
        answer: "Present Simple",
        explanation: {
          en: "Daily habits, routines, and tools you regularly use take Present Simple (V1).",
          id: "Kebiasaan harian, rutinitas, dan alat yang rutin dipakai selalu memakai Present Simple (V1).",
        },
      },
      {
        id: "ji-q4",
        prompt: "How long have you been handling this responsibility?",
        promptTranslation: "Sudah berapa lama Anda memegang tanggung jawab ini?",
        situationCue: { en: "Duration from past until now", id: "Durasi dari dulu sampai sekarang masih jalan" },
        options: ["Past Simple", "Present Perfect Continuous", "Future Simple"],
        answer: "Present Perfect Continuous",
        explanation: {
          en: "Use Present Perfect Continuous (have been + V-ing) to emphasize how long an ongoing task has lasted.",
          id: "Gunakan Present Perfect Continuous (have been + V-ing) untuk menekankan durasi tugas yang dimulai dulu dan masih berjalan sekarang.",
        },
      },
    ],
  },
  {
    id: "holiday-stories",
    icon: "✈️",
    badge: { en: "Storytelling", id: "Cerita" },
    title: {
      en: "Holiday & Travel Stories",
      id: "Bercerita tentang Liburan",
    },
    subtitle: {
      en: "Tell engaging travel stories by mixing main events, vivid scenery, first-time moments, and lasting impressions.",
      id: "Cara bercerita tentang liburan agar hidup: gabungkan rangkaian kejadian, suasana sekitar, dan kesan yang masih terasa.",
    },
    roleplayStarterId: "holiday-story",
    situations: [
      {
        id: "holiday-main-events",
        title: {
          en: "Main Events & Itinerary",
          id: "Rangkaian Kejadian Utama",
        },
        mainTense: "Past Simple",
        mainFormula: "V2 / was / were",
        purpose: {
          en: "Move the story forward step by step: where you went, what you ate, and what you did.",
          id: "Menggerakkan alur cerita langkah demi langkah: pergi ke mana, makan apa, dan melakukan apa.",
        },
        supporting: [
          {
            tense: "Time Connectors",
            formula: "First, then, after that, finally",
            use: {
              en: "Connect events smoothly so the listener can follow your trip.",
              id: "Menghubungkan urutan kejadian agar cerita enak diikuti.",
            },
          },
        ],
        exampleSegments: [
          { text: "Last month, " },
          {
            text: "we flew to Yogyakarta and stayed near Malioboro",
            tone: "primary",
            grammarLabel: "Past Simple",
          },
          { text: ". On the first day, " },
          {
            text: "we visited Prambanan Temple and tried local street food",
            tone: "primary",
            grammarLabel: "Past Simple",
          },
          { text: "." },
        ],
        exampleTranslation:
          "Bulan lalu, kami terbang ke Yogyakarta dan menginap dekat Malioboro. Di hari pertama, kami mengunjungi Candi Prambanan dan mencoba jajanan lokal.",
        cheatLabel: { en: "Main trip events", id: "Urutan kejadian" },
        cheatSupport: {
          en: "Time connectors (first, then, finally)",
          id: "Kata hubung waktu (first, then, finally)",
        },
      },
      {
        id: "holiday-scene",
        title: {
          en: "Setting the Scene & Atmosphere",
          id: "Menggambarkan Suasana & Latar Cerita",
        },
        mainTense: "Past Continuous",
        mainFormula: "was/were + V-ing",
        purpose: {
          en: "Describe what was happening in the background (weather, crowd, scenery) when a memorable moment occurred.",
          id: "Menggambarkan suasana yang sedang berlangsung di latar belakang (cuaca, keramaian, pemandangan) saat momen tertentu terjadi.",
        },
        supporting: [
          {
            tense: "Past Simple",
            formula: "when + V2",
            use: {
              en: "Introduce the sudden or standout moment during that scene.",
              id: "Memasukkan momen utama atau kejadian mendadak di tengah suasana itu.",
            },
          },
        ],
        exampleSegments: [
          { text: "The sun " },
          {
            text: "was setting and local musicians were playing near the beach",
            tone: "primary",
            grammarLabel: "Past Continuous",
          },
          { text: " when " },
          {
            text: "we found a quiet café with an ocean view",
            tone: "secondary",
            grammarLabel: "Past Simple",
          },
          { text: "." },
        ],
        exampleTranslation:
          "Matahari sedang terbenam dan musisi lokal sedang bermain di dekat pantai ketika kami menemukan kafe tenang dengan pemandangan laut.",
        cheatLabel: { en: "Scenery / atmosphere", id: "Suasana / latar" },
        cheatSupport: {
          en: "Past Simple (when + sudden moment)",
          id: "Past Simple (when + kejadian utama)",
        },
      },
      {
        id: "holiday-before",
        title: {
          en: "First-Time Moments & Earlier Background",
          id: "Momen Pertama Kali & Kejadian Sebelumnya",
        },
        mainTense: "Past Perfect",
        mainFormula: "had + V3",
        purpose: {
          en: "Show something that happened (or had never happened) before a moment in your trip.",
          id: "Menjelaskan sesuatu yang sudah atau belum pernah terjadi sebelum momen liburan tersebut.",
        },
        supporting: [
          {
            tense: "Past Simple",
            formula: "V2",
            use: {
              en: "Anchor the main past moment you are comparing against.",
              id: "Menjadi titik waktu patokan di cerita liburanmu.",
            },
          },
        ],
        exampleSegments: [
          {
            text: "I was really amazed",
            tone: "secondary",
            grammarLabel: "Past Simple",
          },
          { text: " because " },
          {
            text: "I had never seen a sunrise above the clouds before",
            tone: "primary",
            grammarLabel: "Past Perfect",
          },
          { text: "." },
        ],
        exampleTranslation:
          "Saya benar-benar takjub karena sebelumnya saya belum pernah melihat matahari terbit di atas awan.",
        cheatLabel: { en: "Before that moment", id: "Sebelum kejadian itu" },
        cheatSupport: {
          en: "Past Simple (anchor moment)",
          id: "Past Simple (titik waktu patokan)",
        },
      },
      {
        id: "holiday-takeaway",
        title: {
          en: "Overall Impression & Recommendations",
          id: "Kesan & Pengalaman sampai Sekarang",
        },
        mainTense: "Present Perfect",
        mainFormula: "have/has + V3",
        purpose: {
          en: "Sum up how the trip ranks in your life experience up to today.",
          id: "Menyimpulkan kesan liburan itu sebagai bagian dari pengalaman hidup sampai sekarang.",
        },
        supporting: [
          {
            tense: "Present Simple",
            formula: "V1 / is",
            use: {
              en: "Give general facts or recommendations about the destination.",
              id: "Memberi fakta umum atau rekomendasi tentang tempat tersebut.",
            },
          },
        ],
        exampleSegments: [
          { text: "Honestly, it's the most relaxing trip " },
          {
            text: "I have ever taken",
            tone: "primary",
            grammarLabel: "Present Perfect",
          },
          { text: ". " },
          {
            text: "The food there is amazing and the locals are super friendly",
            tone: "secondary",
            grammarLabel: "Present Simple",
          },
          { text: "." },
        ],
        exampleTranslation:
          "Jujur, itu perjalanan paling menenangkan yang pernah saya lakukan. Makanan di sana luar biasa dan warga lokalnya sangat ramah.",
        cheatLabel: { en: "Impression up to now", id: "Kesan sampai kini" },
        cheatSupport: {
          en: "Present Simple (facts & tips)",
          id: "Present Simple (fakta & rekomendasi)",
        },
      },
    ],
    mentalModel: [
      { cue: { en: "What happened next (plot)", id: "Urutan kejadian (alur utama)" }, pattern: "V2" },
      { cue: { en: "What was going on around you", id: "Suasana yang sedang berlangsung" }, pattern: "was/were + V-ing" },
      { cue: { en: "Already / never before that trip", id: "Sudah / belum pernah sebelum itu" }, pattern: "had + V3" },
      { cue: { en: "Best experience in your life so far", id: "Kesan pengalaman hidup sampai kini" }, pattern: "have/has + V3" },
    ],
    tips: [
      {
        title: {
          en: "Start with Past Simple, spice it up with Past Continuous",
          id: "Mulai dari Past Simple, percantik dengan Past Continuous",
        },
        detail: {
          en: "Past Simple carries 80% of a travel story. Add one Past Continuous sentence to make the listener feel like they were there.",
          id: "Sekitar 80% cerita liburan cukup pakai Past Simple. Tambahkan satu kalimat Past Continuous agar pendengar bisa membayangkan suasananya.",
        },
      },
      {
        title: {
          en: "Watch out for common irregular verbs",
          id: "Siapkan beberapa kata kerja V2 yang sering dipakai saat liburan",
        },
        detail: {
          en: "Go → went, eat → ate, see → saw, take → took, fly → flew, buy → bought cover almost every travel story.",
          id: "Go → went, eat → ate, see → saw, take → took, fly → flew, buy → bought sudah mencakup hampir semua cerita jalan-jalan.",
        },
      },
    ],
    quiz: [
      {
        id: "hs-q1",
        prompt: "What was the weather and atmosphere like when you arrived at the beach?",
        promptTranslation: "Seperti apa cuaca dan suasananya saat kamu tiba di pantai?",
        situationCue: { en: "Background scene in progress", id: "Suasana latar yang sedang berlangsung" },
        options: ["Past Continuous", "Present Perfect", "Future Simple"],
        answer: "Past Continuous",
        explanation: {
          en: "Use Past Continuous (was/were + V-ing) to paint the ongoing scene around you.",
          id: "Pakai Past Continuous (was/were + V-ing) untuk melukiskan suasana yang sedang berlangsung di sekitar kamu.",
        },
      },
      {
        id: "hs-q2",
        prompt: "What did you do on the second day of your trip?",
        promptTranslation: "Apa saja yang kamu lakukan di hari kedua liburanmu?",
        situationCue: { en: "Sequence of finished past actions", id: "Urutan kegiatan yang sudah selesai" },
        options: ["Present Simple", "Past Simple", "Present Continuous"],
        answer: "Past Simple",
        explanation: {
          en: "Finished actions on a specific day of your trip always use Past Simple (V2).",
          id: "Kegiatan yang sudah selesai di hari tertentu saat liburan selalu memakai Past Simple (V2).",
        },
      },
      {
        id: "hs-q3",
        prompt: "Have you ever been to a place that surprised you like that?",
        promptTranslation: "Apakah kamu pernah ke tempat yang membuatmu sekagum itu?",
        situationCue: { en: "Life experience up to now", id: "Pengalaman hidup sampai sekarang" },
        options: ["Present Perfect", "Past Continuous", "be going to"],
        answer: "Present Perfect",
        explanation: {
          en: "Life experiences without a fixed past date use Present Perfect (have/has + V3).",
          id: "Pengalaman hidup tanpa menyebut waktu spesifik memakai Present Perfect (have/has + V3).",
        },
      },
    ],
  },
  {
    id: "daily-catchup",
    icon: "☕",
    badge: { en: "Everyday", id: "Keseharian" },
    title: {
      en: "Daily Life & Weekend Catch-Up",
      id: "Obrolan Sehari-hari & Akhir Pekan",
    },
    subtitle: {
      en: "Sound natural in casual chats about routines, what you've been up to lately, and how your weekend went.",
      id: "Ngobrol santai dengan teman atau rekan kerja soal rutinitas, kesibukan akhir-akhir ini, dan cerita akhir pekan.",
    },
    roleplayStarterId: "weekend-catchup",
    situations: [
      {
        id: "daily-routines",
        title: {
          en: "Routines, Work & Hobbies",
          id: "Rutinitas, Aktivitas Tetap & Hobi",
        },
        mainTense: "Present Simple",
        mainFormula: "V1 / V-s",
        purpose: {
          en: "Talk about habits, likes, schedules, and things that are generally true.",
          id: "Membicarakan kebiasaan, kesukaan, jadwal rutin, dan fakta umum tentang diri sendiri.",
        },
        supporting: [
          {
            tense: "Frequency Adverbs",
            formula: "usually, often, on weekends",
            use: {
              en: "Show how often you do a habit.",
              id: "Menunjukkan seberapa sering kebiasaan itu dilakukan.",
            },
          },
        ],
        exampleSegments: [
          { text: "Usually, " },
          {
            text: "I wake up around six and go for a quick jog",
            tone: "primary",
            grammarLabel: "Present Simple",
          },
          { text: ". On weekends, " },
          {
            text: "I love trying new coffee shops with friends",
            tone: "primary",
            grammarLabel: "Present Simple",
          },
          { text: "." },
        ],
        exampleTranslation:
          "Biasanya saya bangun sekitar jam enam lalu joging sebentar. Di akhir pekan, saya suka mencoba kedai kopi baru bersama teman.",
        cheatLabel: { en: "Routines & hobbies", id: "Rutinitas & hobi" },
        cheatSupport: {
          en: "Frequency adverbs (usually, often)",
          id: "Kata keterangan frekuensi (usually, often)",
        },
      },
      {
        id: "daily-busy-lately",
        title: {
          en: "What You're Busy With These Days",
          id: "Kesibukan Sementara Akhir-akhir Ini",
        },
        mainTense: "Present Continuous",
        mainFormula: "am/is/are + V-ing",
        purpose: {
          en: "Share temporary projects, new classes, or things keeping you busy this week or month.",
          id: "Menceritakan kegiatan sementara yang lagi menyibukkan minggu atau bulan ini.",
        },
        supporting: [
          {
            tense: "Present Perfect Continuous",
            formula: "have/has been + V-ing",
            use: {
              en: "Emphasize recent repeated activity up to now ('I've been learning...').",
              id: "Menekankan aktivitas yang belakangan ini terus dilakukan ('I've been learning...').",
            },
          },
        ],
        exampleSegments: [
          { text: "These days, " },
          {
            text: "I'm preparing for a half-marathon",
            tone: "primary",
            grammarLabel: "Present Continuous",
          },
          { text: ", so " },
          {
            text: "I've been training almost every evening",
            tone: "secondary",
            grammarLabel: "Present Perfect Continuous",
          },
          { text: "." },
        ],
        exampleTranslation:
          "Belakangan ini, saya sedang mempersiapkan half-marathon, jadi saya sudah berlatih hampir setiap sore.",
        cheatLabel: { en: "Busy lately", id: "Kesibukan belakangan" },
        cheatSupport: {
          en: "Present Perfect Continuous",
          id: "Present Perfect Continuous",
        },
      },
      {
        id: "daily-recent-news",
        title: {
          en: "Recent News & Life Updates",
          id: "Kabar Terbaru yang Masih Terasa",
        },
        mainTense: "Present Perfect",
        mainFormula: "have/has + V3",
        purpose: {
          en: "Announce fresh news or changes without focusing on the exact date.",
          id: "Mengabarkan hal baru atau perubahan terbaru tanpa fokus pada tanggal pastinya.",
        },
        supporting: [
          {
            tense: "Past Simple",
            formula: "V2",
            use: {
              en: "Add details once you mention when it happened.",
              id: "Menambahkan detail saat sudah menyebut kapan tepatnya terjadi.",
            },
          },
        ],
        exampleSegments: [
          {
            text: "I've just moved to a new apartment",
            tone: "primary",
            grammarLabel: "Present Perfect",
          },
          { text: "! " },
          {
            text: "We unpacked the last boxes on Sunday",
            tone: "secondary",
            grammarLabel: "Past Simple",
          },
          { text: "." },
        ],
        exampleTranslation:
          "Saya baru saja pindah ke apartemen baru! Kami baru selesai membongkar kardus terakhir hari Minggu kemarin.",
        cheatLabel: { en: "Fresh news", id: "Kabar terbaru" },
        cheatSupport: {
          en: "Past Simple (exact details)",
          id: "Past Simple (detail waktunya)",
        },
      },
      {
        id: "daily-weekend",
        title: {
          en: "How Your Weekend Went",
          id: "Cerita Akhir Pekan Lalu",
        },
        mainTense: "Past Simple",
        mainFormula: "V2 / was / were",
        purpose: {
          en: "Recap what you did on Saturday and Sunday.",
          id: "Menceritakan kembali kegiatan yang kamu lakukan hari Sabtu dan Minggu kemarin.",
        },
        supporting: [
          {
            tense: "Present Simple",
            formula: "is / feels",
            use: {
              en: "Share how you feel now or general opinions about a place/movie.",
              id: "Menyampaikan perasaan sekarang atau komentar umum soal tempat/filmnya.",
            },
          },
        ],
        exampleSegments: [
          {
            text: "My weekend was pretty chill",
            tone: "primary",
            grammarLabel: "Past Simple",
          },
          { text: ". " },
          {
            text: "I cooked pasta at home and watched a great documentary",
            tone: "primary",
            grammarLabel: "Past Simple",
          },
          { text: ". " },
          {
            text: "I really recommend it",
            tone: "secondary",
            grammarLabel: "Present Simple",
          },
          { text: "!" },
        ],
        exampleTranslation:
          "Akhir pekan saya cukup santai. Saya memasak pasta di rumah dan menonton film dokumenter yang bagus. Saya benar-benar merekomendasikannya!",
        cheatLabel: { en: "Last weekend", id: "Akhir pekan lalu" },
        cheatSupport: {
          en: "Present Simple (recommendation)",
          id: "Present Simple (rekomendasi)",
        },
      },
    ],
    mentalModel: [
      { cue: { en: "Always / usually / hobbies", id: "Kebiasaan / hobi tetap" }, pattern: "V1 / V-s" },
      { cue: { en: "Busy this week / temporary", id: "Lagi sibuk minggu/bulan ini" }, pattern: "am/is/are + V-ing" },
      { cue: { en: "Just happened / fresh update", id: "Baru saja terjadi / kabar baru" }, pattern: "have/has + V3" },
      { cue: { en: "Yesterday / last weekend", id: "Kemarin / akhir pekan lalu" }, pattern: "V2" },
    ],
    tips: [
      {
        title: {
          en: "Notice the switch from Present Perfect to Past Simple",
          id: "Perhatikan perpindahan dari Present Perfect ke Past Simple",
        },
        detail: {
          en: "Open with news ('I've just started a new class!'), then switch to Past Simple for details ('My first session was on Monday').",
          id: "Buka dengan kabar baru ('I've just started a new class!'), lalu pindah ke Past Simple saat masuk detail ('My first session was on Monday').",
        },
      },
    ],
    quiz: [
      {
        id: "dc-q1",
        prompt: "How was your weekend? Did you go anywhere?",
        promptTranslation: "Bagaimana akhir pekanmu? Pergi ke mana saja?",
        situationCue: { en: "Finished weekend events", id: "Kegiatan akhir pekan yang sudah lewat" },
        options: ["Past Simple", "Present Continuous", "Future Simple"],
        answer: "Past Simple",
        explanation: {
          en: "Last weekend is over, so answer with Past Simple (was/were, V2).",
          id: "Akhir pekan lalu sudah selesai, jadi jawab pakai Past Simple (was/were, V2).",
        },
      },
      {
        id: "dc-q2",
        prompt: "What have you been busy with lately?",
        promptTranslation: "Akhir-akhir ini lagi sibuk apa?",
        situationCue: { en: "Temporary ongoing focus", id: "Kesibukan sementara yang sedang berjalan" },
        options: ["Past Perfect", "Present Continuous", "Future Simple"],
        answer: "Present Continuous",
        explanation: {
          en: "Present Continuous (or Present Perfect Continuous) describes what is keeping you busy these days.",
          id: "Present Continuous (atau Present Perfect Continuous) cocok untuk kesibukan sementara belakangan ini.",
        },
      },
    ],
  },
  {
    id: "work-study-update",
    icon: "📋",
    badge: { en: "Productivity", id: "Kerja & Studi" },
    title: {
      en: "Work & Study Progress Update",
      id: "Update Progress Kerja & Kuliah",
    },
    subtitle: {
      en: "Give clear, structured status updates in meetings, standups, or group projects: done, in progress, and next.",
      id: "Menyampaikan laporan progress yang jelas di rapat, standup, atau tugas kelompok: sudah selesai, sedang jalan, dan langkah berikutnya.",
    },
    roleplayStarterId: "progress-update",
    situations: [
      {
        id: "update-done",
        title: {
          en: "Completed Tasks",
          id: "Tugas yang Sudah Selesai",
        },
        mainTense: "Past Simple & Present Perfect",
        mainFormula: "V2  /  have/has + V3",
        purpose: {
          en: "Use Past Simple when naming when you finished (yesterday), or Present Perfect to highlight the current ready state.",
          id: "Past Simple saat menyebut waktu selesainya (kemarin); Present Perfect untuk menekankan hasilnya sudah siap sekarang.",
        },
        supporting: [],
        exampleSegments: [
          { text: "Yesterday, " },
          {
            text: "I finished the first draft of the presentation",
            tone: "primary",
            grammarLabel: "Past Simple",
          },
          { text: ", and " },
          {
            text: "I've already shared it in the group folder",
            tone: "secondary",
            grammarLabel: "Present Perfect",
          },
          { text: "." },
        ],
        exampleTranslation:
          "Kemarin saya menyelesaikan draf pertama presentasi, dan saya sudah membagikannya di folder grup.",
        cheatLabel: { en: "Done / completed", id: "Sudah selesai" },
        cheatSupport: {
          en: "already / just (Present Perfect)",
          id: "already / just (Present Perfect)",
        },
      },
      {
        id: "update-ongoing",
        title: {
          en: "Ongoing Work & Duration",
          id: "Yang Sedang Dikerjakan & Durasinya",
        },
        mainTense: "Present Continuous",
        mainFormula: "am/is/are + V-ing",
        purpose: {
          en: "Show what you are actively working on today, plus how long if there's a delay or deep focus.",
          id: "Menjelaskan fokus kerja hari ini, ditambah durasinya jika sedang mendalami atau menghadapi kendala.",
        },
        supporting: [
          {
            tense: "Present Perfect Continuous",
            formula: "have/has been + V-ing",
            use: {
              en: "Mention how long you've been working on or waiting for something.",
              id: "Menyebut sudah berapa lama mengerjakan atau menunggu sesuatu.",
            },
          },
        ],
        exampleSegments: [
          { text: "Today, " },
          {
            text: "I'm reviewing the survey numbers",
            tone: "primary",
            grammarLabel: "Present Continuous",
          },
          { text: ". " },
          {
            text: "I've been waiting for the final data from Finance since Monday",
            tone: "secondary",
            grammarLabel: "Present Perfect Continuous",
          },
          { text: "." },
        ],
        exampleTranslation:
          "Hari ini saya sedang meninjau angka survei. Saya sudah menunggu data final dari tim Keuangan sejak hari Senin.",
        cheatLabel: { en: "In progress", id: "Sedang berjalan" },
        cheatSupport: {
          en: "Present Perfect Continuous (since/for)",
          id: "Present Perfect Continuous (since/for)",
        },
      },
      {
        id: "update-next",
        title: {
          en: "Next Steps & Blockers",
          id: "Rencana Berikutnya & Kendala",
        },
        mainTense: "be going to",
        mainFormula: "am/is/are going to + V1",
        purpose: {
          en: "State your planned next action clearly, and use Present Simple to describe any current blocker.",
          id: "Menyampaikan langkah berikutnya yang sudah direncanakan, lalu Present Simple untuk menjelaskan kendala saat ini.",
        },
        supporting: [
          {
            tense: "Present Simple",
            formula: "need / wait / block",
            use: {
              en: "State facts about what you need right now.",
              id: "Menyebut fakta kebutuhan atau kendala yang ada saat ini.",
            },
          },
        ],
        exampleSegments: [
          { text: "Next, " },
          {
            text: "I'm going to update the budget slides",
            tone: "primary",
            grammarLabel: "be going to",
          },
          { text: ", so " },
          {
            text: "I just need quick approval from the manager",
            tone: "secondary",
            grammarLabel: "Present Simple",
          },
          { text: "." },
        ],
        exampleTranslation:
          "Selanjutnya, saya akan memperbarui slide anggaran, jadi saya hanya butuh persetujuan singkat dari manajer.",
        cheatLabel: { en: "Next steps", id: "Langkah berikutnya" },
        cheatSupport: {
          en: "Present Simple (current blocker)",
          id: "Present Simple (kendala saat ini)",
        },
      },
    ],
    mentalModel: [
      { cue: { en: "Finished yesterday", id: "Selesai kemarin" }, pattern: "V2" },
      { cue: { en: "Ready / done already", id: "Sudah beres & siap sekarang" }, pattern: "have/has + V3" },
      { cue: { en: "Working on today", id: "Sedang dikerjakan hari ini" }, pattern: "am/is/are + V-ing" },
      { cue: { en: "Planned next step", id: "Rencana langkah berikutnya" }, pattern: "am going to + V1" },
    ],
    tips: [
      {
        title: {
          en: "Use the 3-beat rhythm: Yesterday → Today → Next",
          id: "Pakai ritme 3 langkah: Kemarin → Hari ini → Berikutnya",
        },
        detail: {
          en: "Past Simple → Present Continuous → be going to. Three clean sentences are enough for almost any status update.",
          id: "Past Simple → Present Continuous → be going to. Tiga kalimat rapi saja sudah cukup untuk hampir semua laporan progress.",
        },
      },
    ],
    quiz: [
      {
        id: "wu-q1",
        prompt: "What are you planning to tackle after lunch?",
        promptTranslation: "Apa yang rencananya akan kamu kerjakan setelah makan siang?",
        situationCue: { en: "Planned next action", id: "Rencana langkah berikutnya" },
        options: ["be going to", "Past Simple", "Past Perfect"],
        answer: "be going to",
        explanation: {
          en: "Use 'be going to + V1' for an intentional plan you already decided on.",
          id: "Pakai 'be going to + V1' untuk rencana yang sudah diputuskan sebelumnya.",
        },
      },
      {
        id: "wu-q2",
        prompt: "Have you sent the revised report to the client yet?",
        promptTranslation: "Apakah kamu sudah mengirim laporan revisi ke klien?",
        situationCue: { en: "Current completion status", id: "Status apakah sudah selesai sekarang" },
        options: ["Present Perfect", "Past Continuous", "Present Simple"],
        answer: "Present Perfect",
        explanation: {
          en: "Present Perfect (have/has + V3) checks or confirms whether something is done up to now.",
          id: "Present Perfect (have/has + V3) dipakai untuk mengecek atau memastikan apakah sesuatu sudah selesai hingga sekarang.",
        },
      },
    ],
  },
  {
    id: "plans-advice",
    icon: "🗓️",
    badge: { en: "Social", id: "Sosial" },
    title: {
      en: "Making Plans & Giving Advice",
      id: "Bikin Rencana & Kasih Saran",
    },
    subtitle: {
      en: "Arrange meetups, react spontaneously, offer polite suggestions, and discuss realistic options smoothly.",
      id: "Mengatur janji temu, merespons keputusan spontan, memberi saran yang sopan, dan membahas opsi kemungkinan dengan natural.",
    },
    roleplayStarterId: "weekend-plans-advice",
    situations: [
      {
        id: "fixed-plans",
        title: {
          en: "Fixed Arrangements & Plans",
          id: "Jadwal & Rencana yang Sudah Pasti",
        },
        mainTense: "Present Continuous / be going to",
        mainFormula: "am/is/are + V-ing  /  going to + V1",
        purpose: {
          en: "Talk about appointments, bookings, or plans you already arranged.",
          id: "Membicarakan janji temu, jadwal yang sudah dipesan, atau rencana yang sudah matang.",
        },
        supporting: [],
        exampleSegments: [
          {
            text: "We're meeting at the station at nine",
            tone: "primary",
            grammarLabel: "Present Continuous",
          },
          { text: ", and " },
          {
            text: "we're going to grab breakfast nearby",
            tone: "secondary",
            grammarLabel: "be going to",
          },
          { text: "." },
        ],
        exampleTranslation:
          "Kita ketemuan di stasiun jam sembilan, dan kita bakal sarapan di dekat situ.",
        cheatLabel: { en: "Fixed plans", id: "Janji / rencana fix" },
        cheatSupport: {
          en: "Time expression (at nine, tomorrow)",
          id: "Keterangan waktu (at nine, tomorrow)",
        },
      },
      {
        id: "spontaneous-will",
        title: {
          en: "Spontaneous Decisions & Offers",
          id: "Keputusan Spontan & Tawaran Langsung",
        },
        mainTense: "Future Simple (will)",
        mainFormula: "will / 'll + V1",
        purpose: {
          en: "Decide something on the spot, volunteer to help, or make a quick promise.",
          id: "Memutuskan sesuatu secara spontan saat mengobrol, menawarkan bantuan, atau berjanji cepat.",
        },
        supporting: [],
        exampleSegments: [
          { text: "Oh, you forgot your umbrella? Don't worry, " },
          {
            text: "I'll bring an extra one for you",
            tone: "primary",
            grammarLabel: "Future Simple (will)",
          },
          { text: "." },
        ],
        exampleTranslation:
          "Oh, kamu lupa bawa payung? Tenang saja, aku akan bawakan satu cadangan buatmu.",
        cheatLabel: { en: "On-the-spot offer", id: "Keputusan spontan" },
        cheatSupport: {
          en: "Short form ('ll + V1)",
          id: "Bentuk singkat ('ll + V1)",
        },
      },
      {
        id: "giving-advice",
        title: {
          en: "Suggestions & Polite Advice",
          id: "Memberi Saran & Pilihan Opsi",
        },
        mainTense: "Modals (should / could / might)",
        mainFormula: "should / could / might + V1",
        purpose: {
          en: "Use 'should' for clear advice, 'could' for friendly options, and 'might' for gentle possibilities.",
          id: "'Should' untuk saran jelas, 'could' untuk pilihan santai, dan 'might' untuk kemungkinan yang halus.",
        },
        supporting: [],
        exampleSegments: [
          {
            text: "You should book the tickets early",
            tone: "primary",
            grammarLabel: "should (advice)",
          },
          { text: ", or " },
          {
            text: "we could take the morning train instead",
            tone: "secondary",
            grammarLabel: "could (option)",
          },
          { text: "." },
        ],
        exampleTranslation:
          "Sebaiknya kamu pesan tiketnya lebih awal, atau kita bisa naik kereta pagi saja sebagai gantinya.",
        cheatLabel: { en: "Advice & options", id: "Saran & opsi" },
        cheatSupport: {
          en: "should (saran), could (opsi)",
          id: "should (saran), could (opsi)",
        },
      },
      {
        id: "real-conditions",
        title: {
          en: "Realistic Conditions & Backup Plans",
          id: "Rencana Cadangan & Syarat Nyata",
        },
        mainTense: "Conditional Type 1",
        mainFormula: "If + V1, ... will/can + V1",
        purpose: {
          en: "Discuss backup plans depending on weather, time, or availability.",
          id: "Membahas rencana cadangan yang bergantung pada cuaca, waktu, atau kondisi.",
        },
        supporting: [],
        exampleSegments: [
          { text: "If " },
          {
            text: "it rains in the afternoon",
            tone: "primary",
            grammarLabel: "If + Present Simple",
          },
          { text: ", " },
          {
            text: "we'll move our hangout to an indoor café",
            tone: "secondary",
            grammarLabel: "will + V1",
          },
          { text: "." },
        ],
        exampleTranslation:
          "Kalau sore nanti hujan, kita akan pindah nongkrong ke kafe indoor.",
        cheatLabel: { en: "Backup plan (If)", id: "Rencana cadangan (If)" },
        cheatSupport: {
          en: "Present Simple after 'if'",
          id: "Present Simple setelah 'if'",
        },
      },
    ],
    mentalModel: [
      { cue: { en: "Already scheduled / booked", id: "Sudah dijadwalkan / fix" }, pattern: "am/is/are + V-ing" },
      { cue: { en: "Decided right now / offer", id: "Diputuskan spontan saat ngobrol" }, pattern: "'ll + V1" },
      { cue: { en: "Friendly advice or option", id: "Saran atau pilihan opsi" }, pattern: "should / could + V1" },
      { cue: { en: "Real backup plan", id: "Kalau-kalau / rencana cadangan" }, pattern: "If + V1, will + V1" },
    ],
    tips: [
      {
        title: {
          en: "Never put 'will' right after 'if' in Type 1",
          id: "Jangan taruh 'will' tepat setelah 'if'",
        },
        detail: {
          en: "Say 'If it rains, we will stay inside' — not 'If it will rain'.",
          id: "Gunakan 'If it rains, we will stay inside' — bukan 'If it will rain'.",
        },
      },
    ],
    quiz: [
      {
        id: "pa-q1",
        prompt: "Oh no, I didn't bring enough cash for the parking fee.",
        promptTranslation: "Wah, aku tidak bawa uang tunai cukup buat bayar parkir.",
        situationCue: { en: "Spontaneous offer right now", id: "Tawaran spontan saat itu juga" },
        options: ["Future Simple (will)", "Past Simple", "Present Perfect"],
        answer: "Future Simple (will)",
        explanation: {
          en: "For an instant offer decided at the moment of speaking, use 'I'll + V1' ('I'll cover it for you').",
          id: "Untuk tawaran spontan yang diputuskan saat itu juga, gunakan 'I'll + V1' ('I'll cover it for you').",
        },
      },
      {
        id: "pa-q2",
        prompt: "What should we do if the outdoor restaurant is full?",
        promptTranslation: "Kita sebaiknya bagaimana kalau restoran outdoor-nya penuh?",
        situationCue: { en: "Realistic backup condition", id: "Rencana cadangan dengan syarat nyata" },
        options: ["Conditional Type 1", "Past Continuous", "Past Perfect"],
        answer: "Conditional Type 1",
        explanation: {
          en: "Use Conditional Type 1 (If + Present Simple, will/can + V1) for realistic backup plans.",
          id: "Gunakan Conditional Type 1 (If + Present Simple, will/can + V1) untuk rencana cadangan yang realistis.",
        },
      },
    ],
  },
];

export function getPlaybookById(id: string): Playbook | undefined {
  return PLAYBOOKS.find((item) => item.id === id);
}

export function getPlaybookByStarterId(starterId: string): Playbook | undefined {
  return PLAYBOOKS.find((item) => item.roleplayStarterId === starterId);
}
