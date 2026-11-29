import type { BasicsQuestion } from './engine';

// Recognition exercises retained from the retired guided-writing packs.
// Keep IDs, contexts and accepted answers stable.
export const CURATED_QUESTIONS: BasicsQuestion[] = [
  {
    "id": "prep-dur-for-hours",
    "topic": "prepositions",
    "rule": "Durasi dan titik awal",
    "cue": "for / since",
    "prompt": "She has been studying English ___ three hours.",
    "answer": "for",
    "hint": "Perhatikan “three hours”. Apakah ini menjawab “berapa lama” atau “mulai kapan”?",
    "explanation": "“three hours” menjawab pertanyaan “berapa lama?”, jadi gunakan “for”. Pada “since Monday”, Monday menunjukkan kapan kegiatan dimulai."
  },
  {
    "id": "prep-dur-since-2022",
    "topic": "prepositions",
    "rule": "Durasi dan titik awal",
    "cue": "for / since",
    "prompt": "They have lived in Jakarta ___ 2022.",
    "answer": "since",
    "hint": "Perhatikan “2022”. Apakah ini menjawab “berapa lama” atau “mulai kapan”?",
    "explanation": "“2022” menjawab pertanyaan “mulai kapan?”, jadi gunakan “since”. Pada “for two days”, two days menunjukkan lamanya kegiatan."
  },
  {
    "id": "prep-dur-for-five-years",
    "topic": "prepositions",
    "rule": "Durasi dan titik awal",
    "cue": "for / since",
    "prompt": "He has worked at this company ___ five years.",
    "answer": "for",
    "hint": "Perhatikan “five years”. Apakah ini menjawab “berapa lama” atau “mulai kapan”?",
    "explanation": "“five years” menjawab pertanyaan “berapa lama?”, jadi gunakan “for”. Pada “since Monday”, Monday menunjukkan kapan kegiatan dimulai."
  },
  {
    "id": "prep-dur-since-monday",
    "topic": "prepositions",
    "rule": "Durasi dan titik awal",
    "cue": "for / since",
    "prompt": "It has been raining ___ Monday morning.",
    "answer": "since",
    "hint": "Perhatikan “Monday morning”. Apakah ini menjawab “berapa lama” atau “mulai kapan”?",
    "explanation": "“Monday morning” menjawab pertanyaan “mulai kapan?”, jadi gunakan “since”. Pada “for two days”, two days menunjukkan lamanya kegiatan."
  },
  {
    "id": "prep-dur-for-weeks",
    "topic": "prepositions",
    "rule": "Durasi dan titik awal",
    "cue": "for / since",
    "prompt": "We have been away from home ___ two weeks.",
    "answer": "for",
    "hint": "Perhatikan “two weeks”. Apakah ini menjawab “berapa lama” atau “mulai kapan”?",
    "explanation": "“two weeks” menjawab pertanyaan “berapa lama?”, jadi gunakan “for”. Pada “since Monday”, Monday menunjukkan kapan kegiatan dimulai."
  },
  {
    "id": "prep-dur-since-friday",
    "topic": "prepositions",
    "rule": "Durasi dan titik awal",
    "cue": "for / since",
    "prompt": "The library has been closed ___ Friday.",
    "answer": "since",
    "hint": "Perhatikan “Friday”. Apakah ini menjawab “berapa lama” atau “mulai kapan”?",
    "explanation": "“Friday” menjawab pertanyaan “mulai kapan?”, jadi gunakan “since”. Pada “for two days”, two days menunjukkan lamanya kegiatan."
  },
  {
    "id": "prep-adj-interested-in",
    "topic": "prepositions",
    "prompt": "She is very interested ___ learning digital design.",
    "rule": "Kata depan setelah interested",
    "answer": "in",
    "cue": "in / on / at",
    "hint": "Kata yang hilang menghubungkan perasaan seseorang dengan kegiatan yang menarik baginya. Kata depan mana yang biasa berpasangan dengan interested?",
    "explanation": "Gunakan in untuk menghubungkan interested dengan kegiatan yang menarik bagi subjek."
  },
  {
    "id": "gerund-prep-in-learn",
    "topic": "gerunds",
    "prompt": "He is interested in ___ Japanese.",
    "rule": "Bentuk kata kerja setelah preposisi",
    "answer": "learning",
    "cue": "learn",
    "hint": "Kata setelah preposisi menyebut sebuah kegiatan. Bagaimana kata kerja dasarnya berubah saat dipakai sebagai nama kegiatan?",
    "explanation": "Setelah interested in, kegiatan dinyatakan dengan kata kerja berbentuk -ing. Di sini “learn” menjadi “learning”."
  },
  {
    "id": "prep-interest-volunteer",
    "topic": "prepositions",
    "prompt": "We are interested ___ volunteering at the library.",
    "rule": "Kata depan setelah interested",
    "answer": "in",
    "cue": "at / in / for",
    "hint": "Kata yang hilang menghubungkan perasaan seseorang dengan kegiatan yang menarik baginya. Kata depan mana yang biasa berpasangan dengan interested?",
    "explanation": "Gunakan in untuk menghubungkan interested dengan kegiatan yang menarik bagi subjek."
  },
  {
    "id": "gerund-interest-make",
    "topic": "gerunds",
    "prompt": "My sister is interested in ___ short films.",
    "rule": "Bentuk kata kerja setelah preposisi",
    "answer": "making",
    "cue": "make",
    "hint": "Kata setelah preposisi menyebut sebuah kegiatan. Bagaimana kata kerja dasarnya berubah saat dipakai sebagai nama kegiatan?",
    "explanation": "Setelah interested in, kegiatan dinyatakan dengan kata kerja berbentuk -ing. Di sini “make” menjadi “making”."
  },
  {
    "id": "prep-interest-grow",
    "topic": "prepositions",
    "prompt": "My parents are interested ___ growing vegetables.",
    "rule": "Kata depan setelah interested",
    "answer": "in",
    "cue": "on / at / in",
    "hint": "Kata yang hilang menghubungkan perasaan seseorang dengan kegiatan yang menarik baginya. Kata depan mana yang biasa berpasangan dengan interested?",
    "explanation": "Gunakan in untuk menghubungkan interested dengan kegiatan yang menarik bagi subjek."
  },
  {
    "id": "gerund-interest-swim",
    "topic": "gerunds",
    "prompt": "I am interested in ___ in the ocean.",
    "rule": "Bentuk kata kerja setelah preposisi",
    "answer": "swimming",
    "cue": "swim",
    "hint": "Kata setelah preposisi menyebut sebuah kegiatan. Bagaimana kata kerja dasarnya berubah saat dipakai sebagai nama kegiatan?",
    "explanation": "Setelah interested in, kegiatan dinyatakan dengan kata kerja berbentuk -ing. Di sini “swim” menjadi “swimming”."
  },
  {
    "id": "write-plurals-books",
    "topic": "plurals",
    "rule": "Singular & Plural",
    "prompt": "I have two ___.",
    "answer": "books",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Two menunjukkan lebih dari satu. Book mendapat akhiran -s menjadi books."
  },
  {
    "id": "write-plurals-children",
    "topic": "plurals",
    "rule": "Singular & Plural",
    "prompt": "Three ___ are playing.",
    "answer": "children",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Bentuk jamak child adalah children. Subjek jamak memakai are playing."
  },
  {
    "id": "write-plurals-boxes",
    "topic": "plurals",
    "rule": "Singular & Plural",
    "prompt": "There are five ___ here.",
    "answer": "boxes",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Box berakhiran -x, sehingga bentuk jamaknya memakai -es menjadi boxes."
  },
  {
    "id": "write-pronouns-her",
    "topic": "pronouns",
    "rule": "Pronouns & Possessives",
    "prompt": "This is ___ bag. It belongs to Maya.",
    "answer": "her",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Her diletakkan sebelum kata benda bag untuk menunjukkan pemiliknya."
  },
  {
    "id": "write-pronouns-mine",
    "topic": "pronouns",
    "rule": "Pronouns & Possessives",
    "prompt": "This book belongs to me. It is ___.",
    "answer": "mine",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Mine menggantikan my book, sehingga tidak diikuti kata benda lagi."
  },
  {
    "id": "write-pronouns-them",
    "topic": "pronouns",
    "rule": "Pronouns & Possessives",
    "prompt": "I see my friends. I wave to ___.",
    "answer": "them",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Setelah to gunakan bentuk objek them untuk menggantikan they."
  },
  {
    "id": "write-quantifiers-much",
    "topic": "quantifiers",
    "rule": "Quantifiers",
    "prompt": "I do not have ___ time.",
    "answer": "much",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Time tidak dapat dihitung dalam makna ini. Gunakan much dalam kalimat negatif."
  },
  {
    "id": "write-quantifiers-many",
    "topic": "quantifiers",
    "rule": "Quantifiers",
    "prompt": "How ___ apples do you need?",
    "answer": "many",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Apel dapat dihitung. Gunakan how many dengan bentuk jamak apples dan do you need."
  },
  {
    "id": "write-quantifiers-some",
    "topic": "quantifiers",
    "rule": "Quantifiers",
    "prompt": "There is ___ water in the bottle.",
    "answer": "some",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Water memakai there is. Some menyatakan jumlah yang tidak ditentukan."
  },
  {
    "id": "write-comparatives-taller",
    "topic": "comparatives",
    "rule": "Comparatives & Superlatives",
    "prompt": "Maya is ___ than Rina. (tall)",
    "answer": "taller",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Tall menjadi taller untuk membandingkan dua orang, diikuti than."
  },
  {
    "id": "write-comparatives-interesting",
    "topic": "comparatives",
    "rule": "Comparatives & Superlatives",
    "prompt": "This book is ___ interesting than that one.",
    "answer": "more",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Interesting memakai more untuk bentuk perbandingan."
  },
  {
    "id": "write-comparatives-best",
    "topic": "comparatives",
    "rule": "Comparatives & Superlatives",
    "prompt": "This is the ___ cafe in town. (good)",
    "answer": "best",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Bentuk superlatif good adalah the best."
  },
  {
    "id": "write-adjectives-carefully",
    "topic": "adjectives",
    "rule": "Adjectives & Adverbs",
    "prompt": "She drives ___. (careful)",
    "answer": "carefully",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Carefully menjelaskan cara melakukan drive. She memakai drives dalam present simple."
  },
  {
    "id": "write-adjectives-tired",
    "topic": "adjectives",
    "rule": "Adjectives & Adverbs",
    "prompt": "I feel ___. (tired · tiring)",
    "answer": "tired",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Tired menggambarkan perasaan orang. Setelah feel gunakan kata sifat."
  },
  {
    "id": "write-adjectives-delicious",
    "topic": "adjectives",
    "rule": "Adjectives & Adverbs",
    "prompt": "The soup tastes ___. (delicious · deliciously)",
    "answer": "delicious",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Taste sebagai linking verb diikuti kata sifat delicious untuk menjelaskan sup."
  },
  {
    "id": "write-relatives-who",
    "topic": "relatives",
    "rule": "Relative Clauses",
    "prompt": "The woman ___ lives next door is a doctor.",
    "answer": "who",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Who menjelaskan orang. The woman tunggal memakai lives dan is."
  },
  {
    "id": "write-relatives-that",
    "topic": "relatives",
    "rule": "Relative Clauses",
    "prompt": "This is the book ___ I bought yesterday.",
    "answer": "that",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "That menghubungkan book dengan I bought yesterday. Kemarin memakai bentuk lampau bought."
  },
  {
    "id": "write-relatives-where",
    "topic": "relatives",
    "rule": "Relative Clauses",
    "prompt": "This is the cafe ___ we met.",
    "answer": "where",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Where menghubungkan tempat dengan kejadian di tempat itu."
  },
  {
    "id": "write-modals-rest",
    "topic": "modals",
    "rule": "Modals",
    "prompt": "You ___ get some rest. (advice)",
    "answer": "should",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Should untuk saran diikuti kata kerja dasar, seperti rest atau get."
  },
  {
    "id": "write-modals-swim",
    "topic": "modals",
    "rule": "Modals",
    "prompt": "I ___ swim. (ability)",
    "answer": "can",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Can menunjukkan kemampuan dan diikuti kata kerja dasar swim."
  },
  {
    "id": "write-modals-seatbelt",
    "topic": "modals",
    "rule": "Modals",
    "prompt": "You ___ wear a seat belt. (strong obligation)",
    "answer": "must",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Must menyatakan kewajiban kuat dan diikuti wear tanpa to."
  },
  {
    "id": "write-conjunctions-because",
    "topic": "conjunctions",
    "rule": "Conjunctions",
    "prompt": "I stayed home ___ I was sick.",
    "answer": "because",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Because menghubungkan kejadian dengan alasannya. Stay dan be berubah menjadi stayed dan was."
  },
  {
    "id": "write-conjunctions-but",
    "topic": "conjunctions",
    "rule": "Conjunctions",
    "prompt": "I was tired, ___ I finished my homework.",
    "answer": "but",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "But menghubungkan dua hal yang berlawanan harapan."
  },
  {
    "id": "write-conjunctions-so",
    "topic": "conjunctions",
    "rule": "Conjunctions",
    "prompt": "It was raining, ___ we stayed home.",
    "answer": "so",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "So memperkenalkan akibat. We stayed home adalah akibat dari hujan."
  },
  {
    "id": "write-conditionals-rain",
    "topic": "conditionals",
    "rule": "Conditionals (If)",
    "prompt": "If it rains, I ___ stay home.",
    "answer": "will",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "First conditional memakai if + present simple, lalu will + kata kerja dasar."
  },
  {
    "id": "write-conditionals-rich",
    "topic": "conditionals",
    "rule": "Conditionals (If)",
    "prompt": "If I were rich, I ___ travel the world.",
    "answer": "would",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Second conditional memakai if + bentuk lampau dan would + kata kerja dasar untuk pengandaian."
  },
  {
    "id": "write-conditionals-ice",
    "topic": "conditionals",
    "rule": "Conditionals (If)",
    "prompt": "If you heat ice, it ___. (melt)",
    "answer": "melts",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Zero conditional memakai present simple di kedua bagian. It memakai melts."
  },
  {
    "id": "write-collocations-decision",
    "topic": "collocations",
    "rule": "Collocations & Chunks",
    "prompt": "We need to ___ a decision.",
    "answer": "make",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Pasangan kata yang digunakan adalah make a decision."
  },
  {
    "id": "write-collocations-homework",
    "topic": "collocations",
    "rule": "Collocations & Chunks",
    "prompt": "I ___ my homework every evening.",
    "answer": "do",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Gunakan do my homework untuk mengerjakan PR."
  },
  {
    "id": "write-collocations-break",
    "topic": "collocations",
    "rule": "Collocations & Chunks",
    "prompt": "Let us ___ a break.",
    "answer": "take",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Take a break berarti beristirahat sebentar. Setelah let's gunakan kata kerja dasar."
  },
  {
    "id": "write-gerunds-enjoy",
    "topic": "gerunds",
    "rule": "Gerund & Infinitive",
    "prompt": "She enjoys ___ books. (read)",
    "answer": "reading",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Enjoy diikuti V-ing, sehingga read menjadi reading. Subjek she memakai enjoys. Hindari enjoys to read."
  },
  {
    "id": "write-gerunds-want",
    "topic": "gerunds",
    "rule": "Gerund & Infinitive",
    "prompt": "I want ___ English. (learn)",
    "answer": "to learn",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Want diikuti to + kata kerja dasar. Gunakan want to learn, bukan want learning."
  },
  {
    "id": "write-gerunds-avoid",
    "topic": "gerunds",
    "rule": "Gerund & Infinitive",
    "prompt": "We avoid ___ during meetings. (talk)",
    "answer": "talking",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Avoid diikuti V-ing. Gunakan avoid talking, bukan avoid to talk."
  },
  {
    "id": "write-gerunds-decide",
    "topic": "gerunds",
    "rule": "Gerund & Infinitive",
    "prompt": "They decided ___ early. (leave)",
    "answer": "to leave",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Decide diikuti to + kata kerja dasar. Untuk keputusan lampau gunakan decided to leave."
  },
  {
    "id": "write-gerunds-finish",
    "topic": "gerunds",
    "rule": "Gerund & Infinitive",
    "prompt": "I finished ___ the report yesterday. (write)",
    "answer": "writing",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Finish diikuti V-ing. Write berubah menjadi writing dengan menghapus -e. Yesterday memakai finished."
  },
  {
    "id": "write-gerunds-hope",
    "topic": "gerunds",
    "rule": "Gerund & Infinitive",
    "prompt": "We hope ___ you soon. (see)",
    "answer": "to see",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Hope diikuti to + kata kerja dasar. Gunakan hope to see, bukan hope seeing."
  },
  {
    "id": "write-quantifiers-a-few",
    "topic": "quantifiers",
    "rule": "Quantifiers",
    "prompt": "I have ___ friends here, so I have someone to talk to. (a few · few)",
    "answer": "a few",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "A few dipakai dengan kata benda jamak yang dapat dihitung. Maknanya ada beberapa. Few menekankan hampir tidak ada."
  },
  {
    "id": "write-quantifiers-few",
    "topic": "quantifiers",
    "rule": "Quantifiers",
    "prompt": "I have ___ friends here, so I often feel lonely. (a few · few)",
    "answer": "few",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Few tanpa a menekankan jumlah yang sangat sedikit pada kata benda jamak. A few memberi makna masih ada beberapa."
  },
  {
    "id": "write-quantifiers-a-little",
    "topic": "quantifiers",
    "rule": "Quantifiers",
    "prompt": "We have ___ time left, enough for a quick chat. (a little · little)",
    "answer": "a little",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Time tidak dapat dihitung dalam makna ini. A little menyatakan masih ada sedikit, sedangkan little menekankan hampir tidak ada."
  },
  {
    "id": "write-quantifiers-little",
    "topic": "quantifiers",
    "rule": "Quantifiers",
    "prompt": "We have ___ time left, so we must hurry. (a little · little)",
    "answer": "little",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Little tanpa a menekankan bahwa waktu hampir tidak ada. Gunakan little dengan time yang tidak dapat dihitung."
  },
  {
    "id": "write-pronouns-his",
    "topic": "pronouns",
    "rule": "Pronouns & Possessives",
    "prompt": "This is ___ jacket. It belongs to Budi. (his · him)",
    "answer": "his",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "His dapat mendahului kata benda untuk menunjukkan milik laki-laki. Him adalah kata ganti objek, sehingga tidak dipakai sebelum jacket."
  },
  {
    "id": "write-pronouns-hers",
    "topic": "pronouns",
    "rule": "Pronouns & Possessives",
    "prompt": "This jacket belongs to Maya. It is ___. (her · hers)",
    "answer": "hers",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Hers menggantikan her jacket dan berdiri sendiri. Jangan menambahkan kata benda setelah hers."
  },
  {
    "id": "write-pronouns-ours",
    "topic": "pronouns",
    "rule": "Pronouns & Possessives",
    "prompt": "This house belongs to us. It is ___. (our · ours)",
    "answer": "ours",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Ours dapat berdiri sendiri untuk menggantikan our house. Our perlu diikuti kata benda."
  },
  {
    "id": "write-pronouns-him",
    "topic": "pronouns",
    "rule": "Pronouns & Possessives",
    "prompt": "Budi needs help. I will help ___. (he · him)",
    "answer": "him",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Setelah kata kerja help gunakan objek him. He digunakan sebagai subjek."
  },
  {
    "id": "write-modals-could",
    "topic": "modals",
    "rule": "Modals",
    "prompt": "She could ___ when she was five. (swim)",
    "answer": "swim",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Could menyatakan kemampuan umum di masa lampau dan diikuti kata kerja dasar swim, tanpa to atau -ed."
  },
  {
    "id": "write-modals-may",
    "topic": "modals",
    "rule": "Modals",
    "prompt": "He may ___ tomorrow. (come)",
    "answer": "come",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "May menyatakan kemungkinan dan diikuti kata kerja dasar come. Jangan gunakan comes atau to come setelah may."
  },
  {
    "id": "write-modals-must-not",
    "topic": "modals",
    "rule": "Modals",
    "prompt": "You must ___ touch this wire. (larangan)",
    "answer": "not",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Must not + kata kerja dasar menyatakan larangan. Do not have to berarti tidak wajib, sehingga maknanya berbeda."
  },
  {
    "id": "write-modals-cannot",
    "topic": "modals",
    "rule": "Modals",
    "prompt": "I ___ open this jar. It is too tight. (cannot · must not)",
    "answer": "cannot",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Cannot menyatakan ketidakmampuan. Setelah cannot gunakan kata kerja dasar open. Must not menyatakan larangan."
  },
  {
    "id": "write-conditionals-third",
    "topic": "conditionals",
    "rule": "Conditionals (If)",
    "prompt": "If I ___ studied harder, I would have passed the exam. (had · have)",
    "answer": "had",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Third conditional membayangkan masa lalu yang berbeda. Gunakan if + had + V3, lalu would have + V3. Study menjadi studied dan pass menjadi passed."
  },
  {
    "id": "write-conditionals-third-negative",
    "topic": "conditionals",
    "rule": "Conditionals (If)",
    "prompt": "If we had left earlier, we would not have ___ the train. (miss)",
    "answer": "missed",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Kondisi masa lalu memakai had left. Hasil negatifnya memakai would not have missed. Setelah have gunakan V3, bukan miss."
  },
  {
    "id": "write-conditionals-first-negative",
    "topic": "conditionals",
    "rule": "Conditionals (If)",
    "prompt": "If it does not rain, we ___ go outside. (will · would)",
    "answer": "will",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "First conditional memakai present simple setelah if. Negatifnya does not rain, lalu hasil masa depan memakai will go."
  },
  {
    "id": "write-conditionals-second-negative",
    "topic": "conditionals",
    "rule": "Conditionals (If)",
    "prompt": "If I were you, I ___ not buy that car. (would · will)",
    "answer": "would",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "If I were you adalah pengandaian untuk memberi saran. Hasil negatifnya memakai would not + kata kerja dasar buy."
  },
  {
    "id": "write-comparatives-as",
    "topic": "comparatives",
    "rule": "Comparatives & Superlatives",
    "prompt": "Rina is as tall ___ Maya. (as · than)",
    "answer": "as",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Perbandingan setara memakai as + kata sifat dasar + as. Gunakan as tall as, tanpa taller atau than."
  },
  {
    "id": "write-comparatives-less",
    "topic": "comparatives",
    "rule": "Comparatives & Superlatives",
    "prompt": "This bag is ___ expensive than that one. (lebih murah, gunakan less · least)",
    "answer": "less",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Less + kata sifat + than menyatakan tingkat yang lebih rendah. Least digunakan untuk bentuk superlatif."
  },
  {
    "id": "write-relatives-whose",
    "topic": "relatives",
    "rule": "Relative Clauses",
    "prompt": "The boy ___ bike is red is my brother. (whose · who)",
    "answer": "whose",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Whose menunjukkan kepemilikan dan diikuti kata benda bike. Who menggantikan orang sebagai subjek atau objek."
  },
  {
    "id": "write-relatives-which",
    "topic": "relatives",
    "rule": "Relative Clauses",
    "prompt": "The bus ___ stops here goes to the station. (which · who)",
    "answer": "which",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Which menjelaskan benda seperti bus. Bus tunggal memakai stops dan goes."
  },
  {
    "id": "write-conjunctions-although",
    "topic": "conjunctions",
    "rule": "Conjunctions",
    "prompt": "___ it was raining, we went outside. (although · because)",
    "answer": "although",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Although memperkenalkan keadaan yang berlawanan dengan hasilnya. Tidak perlu menambahkan but dalam kalimat yang sama."
  },
  {
    "id": "write-conjunctions-unless",
    "topic": "conjunctions",
    "rule": "Conjunctions",
    "prompt": "You will miss the bus ___ you hurry. (unless · because)",
    "answer": "unless",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Unless berarti if not. Gunakan present simple setelah unless, sehingga cukup you hurry tanpa will atau tambahan not."
  },
  {
    "id": "write-plurals-uncountable",
    "topic": "plurals",
    "rule": "Singular & Plural",
    "prompt": "This information ___ useful. (is · are)",
    "answer": "is",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Information tidak dapat dihitung dalam penggunaan ini. Bentuknya tetap information dan memakai is, tanpa akhiran -s."
  },
  {
    "id": "write-collocations-attention",
    "topic": "collocations",
    "rule": "Collocations & Chunks",
    "prompt": "Please ___ attention to the instructions. (pay · make)",
    "answer": "pay",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Pasangan kata yang alami adalah pay attention to. Jangan gunakan make attention atau menghilangkan to sebelum objek."
  },
  {
    "id": "write-gerunds-responsible",
    "topic": "gerunds",
    "rule": "Gerund & Infinitive",
    "prompt": "I was responsible for ___ the data was accurate.",
    "cue": "ensure",
    "answer": "ensuring",
    "hint": "Apa yang mengikuti for di sini, orang atau kegiatan?",
    "explanation": "Sesudah responsible for, kegiatan memakai bentuk -ing. Ensuring the data was accurate menyebut tugas yang dilakukan."
  },
  {
    "id": "write-gerunds-responsibility",
    "topic": "gerunds",
    "rule": "Gerund & Infinitive",
    "prompt": "My responsibility was ___ the data was accurate.",
    "cue": "ensure",
    "answer": "to ensure",
    "hint": "Bagian setelah was menjelaskan isi tanggung jawab.",
    "explanation": "Dalam my responsibility was to ensure, bentuk to + V1 menjelaskan tugas yang diemban."
  },
  {
    "id": "write-gerunds-adjective",
    "topic": "gerunds",
    "rule": "Gerund & Infinitive",
    "prompt": "This map is easy ___.",
    "cue": "follow",
    "answer": "to follow",
    "hint": "Bagaimana kegiatan follow melengkapi makna easy?",
    "explanation": "Easy to follow menjelaskan bahwa mengikuti peta ini mudah."
  },
  {
    "id": "write-gerunds-stop-activity",
    "topic": "gerunds",
    "rule": "Gerund & Infinitive",
    "prompt": "When the film started, we stopped ___.",
    "context": "Tadi kalian mengobrol. Sekarang kalian diam agar bisa mendengarkan film.",
    "cue": "talk",
    "answer": "talking",
    "hint": "Kegiatan mana yang berakhir saat film dimulai?",
    "explanation": "Stopped talking berarti kegiatan berbicara berakhir."
  },
  {
    "id": "write-gerunds-stop-purpose",
    "topic": "gerunds",
    "rule": "Gerund & Infinitive",
    "prompt": "On our way home, we stopped ___ coffee.",
    "context": "Kalian menjeda perjalanan untuk membeli kopi.",
    "cue": "buy",
    "answer": "to buy",
    "hint": "Apa tujuan kalian menghentikan perjalanan?",
    "explanation": "Stopped to buy menyebut tujuan jeda dalam perjalanan."
  },
  {
    "id": "write-gerunds-remember-memory",
    "topic": "gerunds",
    "rule": "Gerund & Infinitive",
    "prompt": "I remember ___ the door.",
    "context": "Anda masih ingat bunyi klik kuncinya kemarin.",
    "cue": "lock",
    "answer": "locking",
    "hint": "Apakah Anda sedang mengenang kejadian atau mengingatkan seseorang?",
    "explanation": "Remember locking menyatakan ingatan tentang tindakan yang sudah dilakukan."
  },
  {
    "id": "write-gerunds-remember-task",
    "topic": "gerunds",
    "rule": "Gerund & Infinitive",
    "prompt": "Please remember ___ the door.",
    "context": "Teman Anda akan keluar nanti. Ingatkan dia agar pintunya terkunci.",
    "cue": "lock",
    "answer": "to lock",
    "hint": "Kapan tugas itu dilakukan, sebelum atau setelah pengingat ini?",
    "explanation": "Remember to lock mengingatkan seseorang untuk mengunci pintu."
  },
  {
    "id": "write-gerunds-try-method",
    "topic": "gerunds",
    "rule": "Gerund & Infinitive",
    "prompt": "If the app freezes, try ___ it.",
    "context": "Anda menyarankan satu cara mengatasi masalah. Memulai ulang aplikasi mudah dilakukan.",
    "cue": "restart",
    "answer": "restarting",
    "hint": "Apakah restart adalah solusi yang ingin diuji atau tindakan yang sulit dilakukan?",
    "explanation": "Try restarting it mengusulkan cara yang bisa dicoba untuk melihat hasilnya."
  },
  {
    "id": "write-gerunds-try-effort",
    "topic": "gerunds",
    "rule": "Gerund & Infinitive",
    "prompt": "I tried ___ the car, but the key would not turn.",
    "context": "Anda berusaha menyalakan mobil. Kuncinya macet sehingga mesin belum menyala.",
    "cue": "start",
    "answer": "to start",
    "hint": "Pikirkan tindakan yang Anda usahakan meskipun ada hambatan.",
    "explanation": "Tried to start menekankan upaya menyalakan mesin."
  },
  {
    "id": "write-phrasalVerbs-figure",
    "topic": "phrasalVerbs",
    "rule": "Phrasal Verbs & Everyday Expressions",
    "prompt": "The puzzle was hard, but I finally ___.",
    "cue": "figured it out / figured out it",
    "answer": "figured it out",
    "hint": "Di mana posisi kata ganti it saat memakai figure out?",
    "explanation": "Figure out berarti menemukan jawaban lewat pemikiran. Kata ganti it berada di antara figured dan out."
  },
  {
    "id": "write-phrasalVerbs-find",
    "topic": "phrasalVerbs",
    "rule": "Phrasal Verbs & Everyday Expressions",
    "prompt": "Please find ___ when the train leaves.",
    "cue": "out / up",
    "answer": "out",
    "hint": "Pilih partikel untuk mencari tahu informasi.",
    "explanation": "Find out when the train leaves berarti mencari tahu jadwal keberangkatan."
  },
  {
    "id": "write-phrasalVerbs-run",
    "topic": "phrasalVerbs",
    "rule": "Phrasal Verbs & Everyday Expressions",
    "prompt": "We ran ___ milk this morning.",
    "cue": "out of / out / off",
    "answer": "out of",
    "hint": "Benda yang habis persediaannya muncul setelah bagian kosong.",
    "explanation": "Run out of milk berarti kehabisan susu. Ran adalah bentuk lampau run."
  },
  {
    "id": "write-phrasalVerbs-ahead",
    "topic": "phrasalVerbs",
    "rule": "Phrasal Verbs & Everyday Expressions",
    "prompt": "May I start? — Sure, go ___.",
    "cue": "ahead / away",
    "answer": "ahead",
    "hint": "Pembicara memberikan izin kepada orang yang bertanya.",
    "explanation": "Go ahead berarti silakan saat menjawab permintaan izin."
  },
  {
    "id": "write-phrasalVerbs-into",
    "topic": "phrasalVerbs",
    "rule": "Phrasal Verbs & Everyday Expressions",
    "prompt": "Maya is really ___ jazz.",
    "context": "Maya sangat suka mendengarkan jazz.",
    "cue": "into / onto",
    "answer": "into",
    "hint": "Pilih ungkapan yang menyatakan minat.",
    "explanation": "Be into menyatakan ketertarikan pada sesuatu."
  },
  {
    "id": "write-phrasalVerbs-up",
    "topic": "phrasalVerbs",
    "rule": "Phrasal Verbs & Everyday Expressions",
    "prompt": "What are you ___ this weekend?",
    "context": "Anda menanyakan rencana kegiatan teman secara umum.",
    "cue": "up to / up for",
    "answer": "up to",
    "hint": "Ungkapan mana yang menanyakan kesibukan atau kegiatan?",
    "explanation": "What are you up to? menanyakan apa yang sedang atau akan dilakukan seseorang. Up for menanyakan kesediaan."
  },
  {
    "id": "write-phrasalVerbs-about",
    "topic": "phrasalVerbs",
    "rule": "Phrasal Verbs & Everyday Expressions",
    "prompt": "Hurry! The bus is about ___ leave.",
    "cue": "to / for",
    "answer": "to",
    "hint": "Keberangkatan akan terjadi sebentar lagi.",
    "explanation": "Be about to diikuti V1 untuk tindakan yang akan segera terjadi."
  },
  {
    "id": "write-causatives-have-person",
    "topic": "causatives",
    "rule": "Causative Verbs",
    "prompt": "I'll have IT ___ the laptop.",
    "cue": "check",
    "answer": "check",
    "hint": "Apa bentuk kata kerja setelah have dan orang yang diminta?",
    "explanation": "Have + pelaku + V1 menyatakan kita mengatur agar orang tersebut melakukan pekerjaan."
  },
  {
    "id": "write-causatives-get-person",
    "topic": "causatives",
    "rule": "Causative Verbs",
    "prompt": "I'll get IT ___ the laptop.",
    "cue": "check",
    "answer": "to check",
    "hint": "Perhatikan pola get ketika yang disebut adalah pelaku.",
    "explanation": "Get + pelaku + to V1 menyatakan kita mengusahakan agar orang itu melakukan pekerjaan."
  },
  {
    "id": "write-causatives-have-thing",
    "topic": "causatives",
    "rule": "Causative Verbs",
    "prompt": "I'll have the laptop ___ by IT.",
    "cue": "check",
    "answer": "checked",
    "hint": "Apakah laptop memeriksa sesuatu atau menerima tindakan?",
    "explanation": "Have + benda + V3 berarti pekerjaan dilakukan pada benda tersebut."
  },
  {
    "id": "write-causatives-get-thing",
    "topic": "causatives",
    "rule": "Causative Verbs",
    "prompt": "I got my bike ___ at the shop.",
    "cue": "repair",
    "answer": "repaired",
    "hint": "Yang disebut setelah got adalah benda yang menerima perbaikan.",
    "explanation": "Get + benda + V3 menyatakan bahwa kita mengatur agar pekerjaan pada benda itu terlaksana."
  },
  {
    "id": "write-causatives-make",
    "topic": "causatives",
    "rule": "Causative Verbs",
    "prompt": "The coach made us ___ another lap.",
    "cue": "run",
    "answer": "run",
    "hint": "Pelatih mewajibkan kami melakukan tindakan itu.",
    "explanation": "Dalam kalimat aktif, make + orang diikuti kata kerja dasar. Made us run berarti menyuruh kami berlari."
  },
  {
    "id": "write-causatives-let",
    "topic": "causatives",
    "rule": "Causative Verbs",
    "prompt": "They let me ___ early yesterday.",
    "cue": "leave",
    "answer": "leave",
    "hint": "Bagaimana menyebut tindakan yang diizinkan setelah let me?",
    "explanation": "Let + orang + V1 menyatakan izin. Let me leave berarti mengizinkan saya pergi."
  },
  {
    "id": "write-causatives-help",
    "topic": "causatives",
    "rule": "Causative Verbs",
    "prompt": "Can you help me ___ this box?",
    "cue": "carry",
    "answer": "carry",
    "acceptedAnswers": [
      "carry",
      "to carry"
    ],
    "hint": "Setelah help me, kata kerja dasar bisa memakai to atau berdiri sendiri.",
    "explanation": "Help me carry dan help me to carry sama-sama benar. Keduanya meminta bantuan untuk membawa sesuatu."
  },
  {
    "id": "write-collocations-depends",
    "topic": "collocations",
    "rule": "Collocations & Chunks",
    "prompt": "Can we eat outside? — It depends ___ the weather.",
    "cue": "on / of",
    "answer": "on",
    "hint": "Kata depan mana yang menyambungkan depends dengan faktor penentu?",
    "explanation": "It depends on menyebut hal yang menentukan jawaban atau keputusan."
  },
  {
    "id": "write-collocations-mind",
    "topic": "collocations",
    "rule": "Collocations & Chunks",
    "prompt": "Would you mind ___ the window?",
    "cue": "open",
    "answer": "opening",
    "hint": "Pertanyaan sopan ini menyebut tindakan yang diminta setelah mind.",
    "explanation": "Would you mind + V-ing adalah cara sopan meminta orang melakukan sesuatu."
  },
  {
    "id": "write-collocations-get-change",
    "topic": "collocations",
    "rule": "Collocations & Chunks",
    "prompt": "I always ___ tired after a long run.",
    "cue": "get / take / go",
    "answer": "get",
    "hint": "Tired menggambarkan keadaan yang muncul sehabis berlari.",
    "explanation": "Get + adjective dapat menandai perubahan keadaan. Get tired berarti menjadi lelah."
  },
  {
    "id": "write-collocations-get-arrive",
    "topic": "collocations",
    "rule": "Collocations & Chunks",
    "prompt": "We usually ___ home at six.",
    "context": "Rumah adalah tujuan. Anda menjelaskan jam tiba.",
    "cue": "get / have / take",
    "answer": "get",
    "hint": "Apa arti get ketika diikuti tujuan seperti home?",
    "explanation": "Get home berarti tiba di rumah. Home langsung mengikuti get."
  },
  {
    "id": "write-collocations-get-understand",
    "topic": "collocations",
    "rule": "Collocations & Chunks",
    "prompt": "Thanks for explaining. I ___ it now.",
    "cue": "get / take / go",
    "answer": "get",
    "hint": "Penjelasannya membuat pembicara paham.",
    "explanation": "I get it berarti saya paham. It merujuk pada hal yang baru dijelaskan."
  },
  {
    "id": "write-collocations-get-buy",
    "topic": "collocations",
    "rule": "Collocations & Chunks",
    "prompt": "I need to ___ a ticket at the station.",
    "context": "Loket baru buka. Anda ingin membeli tiket di sana.",
    "cue": "get / go / have",
    "answer": "get",
    "hint": "Pilih kata yang berarti memperoleh tiket dalam konteks pembelian.",
    "explanation": "Get a ticket bisa berarti membeli tiket ketika pembicara berada di loket."
  },
  {
    "id": "write-collocations-have-chat",
    "topic": "collocations",
    "rule": "Collocations & Chunks",
    "prompt": "Let's ___ a chat after lunch.",
    "cue": "have / do",
    "answer": "have",
    "hint": "Kata benda chat sudah menyebut jenis kegiatannya.",
    "explanation": "Have a chat berarti mengobrol santai. Have membentuk ungkapan kegiatan bersama a chat."
  },
  {
    "id": "write-collocations-take-look",
    "topic": "collocations",
    "rule": "Collocations & Chunks",
    "prompt": "Can you ___ a look at my notes?",
    "cue": "take / make",
    "answer": "take",
    "acceptedAnswers": [
      "take",
      "have"
    ],
    "hint": "Look menjadi kata benda di dalam ungkapan ini.",
    "explanation": "Take a look at berarti melihat atau memeriksa sesuatu sebentar. Have a look at juga lazim."
  },
  {
    "id": "write-collocations-go-walk",
    "topic": "collocations",
    "rule": "Collocations & Chunks",
    "prompt": "We usually ___ for a walk after dinner.",
    "cue": "go / do / have",
    "answer": "go",
    "hint": "Pilih kata kerja dalam ungkapan untuk pergi berjalan kaki.",
    "explanation": "Go for a walk berarti pergi berjalan kaki. Dalam bentuk lampau, go menjadi went."
  },
  {
    "id": "question-formation-0",
    "topic": "questions",
    "rule": "Question Formation",
    "prompt": "Where ___ she work?",
    "answer": "does",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Does digunakan dengan she, lalu kata kerja berbentuk dasar."
  },
  {
    "id": "question-formation-1",
    "topic": "questions",
    "rule": "Question Formation",
    "prompt": "Where did they ___ yesterday?",
    "answer": "go",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Setelah did, gunakan bentuk dasar go."
  },
  {
    "id": "question-formation-2",
    "topic": "questions",
    "rule": "Question Formation",
    "prompt": "___ you ready?",
    "answer": "are",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Pada pertanyaan dengan be, are berada sebelum you."
  },
  {
    "id": "question-formation-3",
    "topic": "questions",
    "rule": "Question Formation",
    "prompt": "What ___ he doing?",
    "answer": "is",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Present continuous memakai is sebelum subjek he dan doing setelahnya."
  },
  {
    "id": "question-formation-4",
    "topic": "questions",
    "rule": "Question Formation",
    "prompt": "Who ___ you call yesterday?",
    "answer": "did",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Who adalah objek. Gunakan did sebelum you dan call."
  },
  {
    "id": "question-formation-5",
    "topic": "questions",
    "rule": "Question Formation",
    "prompt": "Who ___ you yesterday? (call)",
    "answer": "called",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Who adalah subjek, sehingga gunakan called tanpa did."
  },
  {
    "id": "question-formation-6",
    "topic": "questions",
    "rule": "Question Formation",
    "prompt": "Who are you waiting ___?",
    "answer": "for",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Wait for berarti menunggu. For dapat berada di akhir pertanyaan."
  },
  {
    "id": "question-formation-7",
    "topic": "questions",
    "rule": "Question Formation",
    "prompt": "What are you listening ___?",
    "answer": "to",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Listen to berarti mendengarkan. To dapat berada di akhir pertanyaan."
  },
  {
    "id": "question-formation-8",
    "topic": "questions",
    "rule": "Question Formation",
    "prompt": "What did they talk ___?",
    "answer": "about",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Talk about digunakan untuk membicarakan suatu topik."
  },
  {
    "id": "question-formation-9",
    "topic": "questions",
    "rule": "Question Formation",
    "prompt": "How ___ books do you need?",
    "answer": "many",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Gunakan how many untuk benda yang dapat dihitung dalam bentuk jamak."
  },
  {
    "id": "question-formation-10",
    "topic": "questions",
    "rule": "Question Formation",
    "prompt": "How ___ water do you need?",
    "answer": "much",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Gunakan how much untuk kata benda yang tidak dapat dihitung seperti water."
  },
  {
    "id": "question-formation-11",
    "topic": "questions",
    "rule": "Question Formation",
    "prompt": "Could you tell me where she ___? (work)",
    "answer": "works",
    "hint": "Perhatikan kata di sekitar bagian kosong dan makna kalimatnya. Buka panduan topik jika perlu.",
    "explanation": "Dalam indirect question, gunakan urutan subjek lalu kata kerja: where she works."
  }
];

export const ARTICLE_OVERRIDES: Record<string, Pick<BasicsQuestion, 'cue' | 'context' | 'hint'>> = {
  "article-role-Maya-university student": {
    "cue": "a / an / the",
    "context": "Seorang teman baru bertanya apa kesibukan Maya. Anda menjelaskan bahwa ia kuliah.",
    "hint": "Ucapkan kata tepat setelah bagian kosong. Apakah bunyi pertamanya vokal atau konsonan?"
  },
  "article-role-Maya-honest person": {
    "cue": "a / an / the",
    "context": "Teman Anda belum mengenal Maya. Anda ingin menggambarkan sifatnya.",
    "hint": "Ucapkan kata tepat setelah bagian kosong. Apakah bunyi pertamanya vokal atau konsonan?"
  },
  "article-role-Rina-teacher": {
    "cue": "a / an / the",
    "context": "Seorang teman ingin tahu pekerjaan Rina. Anda menyebutkan profesinya.",
    "hint": "Ucapkan kata tepat setelah bagian kosong. Apakah bunyi pertamanya vokal atau konsonan?"
  },
  "article-role-Rina-engineer": {
    "cue": "a / an / the",
    "context": "Anda memperkenalkan Rina kepada tetangga yang baru bertemu dengannya. Sebutkan profesinya.",
    "hint": "Ucapkan kata tepat setelah bagian kosong. Apakah bunyi pertamanya vokal atau konsonan?"
  },
  "article-known-book": {
    "cue": "a / an / the",
    "context": "I bought a book yesterday.",
    "hint": "Apakah pendengar sudah bisa mengenali benda atau orang yang dimaksud dari kalimat sebelumnya?"
  },
  "article-known-bag": {
    "cue": "a / an / the",
    "context": "I bought a bag yesterday.",
    "hint": "Apakah pendengar sudah bisa mengenali benda atau orang yang dimaksud dari kalimat sebelumnya?"
  }
};
