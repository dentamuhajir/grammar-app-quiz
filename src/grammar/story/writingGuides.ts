import type { PersonalPrompt } from "./personal";

export interface WritingTool {
  purpose: string;
  pattern: string;
  explanation: string;
  example: string;
  caution: string;
}

const tools = {
  past: { purpose: "Menceritakan kejadian utama", pattern: "Past Simple · subject + V2", explanation: "Untuk kejadian yang selesai. Dengan be, gunakan was/were; untuk negatif kata kerja lain, gunakan didn't + V1.", example: "We missed the bus, but we didn't cancel our trip.", caution: "Setelah didn't, gunakan go, bukan went." },
  background: { purpose: "Memberi latar kegiatan", pattern: "Past Continuous · was/were + V-ing", explanation: "Untuk kegiatan yang sedang berlangsung pada suatu waktu lampau, termasuk ketika kejadian lain terjadi.", example: "We were waiting outside when it started to rain.", caution: "Tidak perlu memakai Continuous untuk setiap kejadian dalam cerita." },
  earlier: { purpose: "Menjelaskan kejadian yang lebih dahulu", pattern: "Past Perfect · had + V3", explanation: "Jika perlu memperjelas bahwa sesuatu sudah terjadi sebelum titik waktu lampau lain.", example: "The bus had already left when we arrived.", caution: "Opsional. Past Simple sering cukup jika urutannya sudah jelas." },
  ability: { purpose: "Menceritakan kemampuan atau kendala", pattern: "could / couldn't + V1", explanation: "Untuk kemampuan umum pada masa lalu atau ketidakmampuan pada suatu kesempatan.", example: "I couldn't read the map, so I asked for help.", caution: "Untuk satu keberhasilan tertentu, managed to atau was/were able to sering lebih tepat: I managed to find the station." },
  necessity: { purpose: "Menjelaskan keharusan saat itu", pattern: "had to + V1", explanation: "Untuk tindakan yang perlu dilakukan karena keadaan pada masa lalu.", example: "We had to find another way home.", caution: "Didn't have to berarti tidak perlu; couldn't berarti tidak bisa." },
  sequence: { purpose: "Mengurutkan cerita", pattern: "At first / then / eventually / in the end", explanation: "Bantu pembaca mengikuti perubahan dari awal sampai hasil akhir.", example: "At first, we were disappointed. In the end, we enjoyed the afternoon.", caution: "Pilih penghubung seperlunya; setiap kalimat tidak harus diawali then." },
  cause: { purpose: "Menghubungkan alasan dan hasil", pattern: "because + clause / so + clause", explanation: "Because memperkenalkan alasan; so memperkenalkan hasil.", example: "We stayed inside because it was raining. We were hungry, so we cooked lunch.", caution: "Hindari menggandakan because dan so untuk hubungan sebab-akibat yang sama." },
  feeling: { purpose: "Menutup dengan perasaan atau pelajaran", pattern: "felt + adjective / learned that + clause", explanation: "Jelaskan reaksi atau hal yang kamu pelajari dari kejadian itu.", example: "I felt relieved. I learned that asking for help could make things easier.", caution: "Gunakan adjective setelah felt: felt happy, bukan felt happily." },
  present: { purpose: "Menjelaskan kebiasaan atau keadaan", pattern: "Present Simple · V1 / V-s / am-is-are", explanation: "Untuk rutinitas dan keadaan umum. Usually/often biasanya sebelum verb utama, tetapi setelah be.", example: "I usually walk to the market. It is often busy.", caution: "He/she/it memakai V-s pada kalimat positif: she walks." },
  change: { purpose: "Membandingkan dahulu dan sekarang", pattern: "used to + V1 / now + Present Simple", explanation: "Used to menjelaskan kebiasaan atau keadaan lampau yang sudah berubah.", example: "This street used to be quiet. Now it is much busier.", caution: "Used to live berbeda dari be used to living, yang berarti sudah terbiasa." },
  perfect: { purpose: "Menghubungkan pengalaman dengan sekarang", pattern: "Present Perfect · have/has + V3", explanation: "Untuk pengalaman, hasil sekarang, atau periode yang masih berlangsung.", example: "I have learned two new recipes this month.", caution: "Untuk waktu lampau yang selesai seperti yesterday, gunakan Past Simple." },
  plan: { purpose: "Menyampaikan rencana", pattern: "am/is/are + going to + V1", explanation: "Untuk niat atau rencana yang sudah dipikirkan. Present Continuous juga bisa untuk pengaturan yang sudah dibuat.", example: "I'm going to try pottery next month. I'm meeting the instructor on Saturday.", caution: "Gunakan be: I am going to try, bukan I going to try." },
  possibility: { purpose: "Menyampaikan kemungkinan", pattern: "might / could + V1", explanation: "Untuk hasil atau kendala yang mungkin terjadi, tetapi belum pasti.", example: "The new bus route might make travel easier.", caution: "Tidak memakai to atau akhiran -s: it might help, bukan might to helps." },
  advice: { purpose: "Memberi saran dan pilihan solusi", pattern: "should / could + V1", explanation: "Should untuk rekomendasi; could untuk menawarkan salah satu pilihan.", example: "The town should improve crossings. It could add clearer signs.", caution: "Berikan alasan agar saranmu mudah dipahami; modal tidak perlu muncul di setiap kalimat." },
  hypothetical: { purpose: "Membayangkan pilihan berbeda", pattern: "If + Past Simple, would + V1", explanation: "Untuk keadaan yang dibayangkan saat ini atau masa depan, bukan cerita masa lalu biasa.", example: "If I had a bigger budget, I would improve the library.", caution: "Pola dasar ini memakai would di klausa hasil: if I had, bukan if I would have." },
  opinion: { purpose: "Memisahkan pendapat dan informasi", pattern: "I think / in my view / according to + source", explanation: "Tandai pendapatmu dan sebutkan sumber jika sedang merangkum informasi yang kamu baca.", example: "According to the report, the town opened a new park. I think it will be useful.", caution: "According to diikuti sumber, bukan klausa langsung. Tandai dugaan dengan might/could." },
  contrast: { purpose: "Mengembangkan alasan dan sisi lain", pattern: "For example / but / although", explanation: "Tambahkan contoh konkret atau jelaskan keadaan yang berlawanan.", example: "Although the park is small, it gives children a place to play.", caution: "Hindari although ... but dalam hubungan yang sama. In conclusion biasanya tidak perlu untuk cerita pendek." },
  detail: { purpose: "Menambahkan detail orang atau tempat", pattern: "who / that / where", explanation: "Who menjelaskan orang, that dapat menjelaskan benda dalam klausa pembatas, dan where menjelaskan tempat.", example: "We visited a village where my friend grew up.", caution: "Pilih detail yang membantu cerita; nama asli dan lokasi tepat tidak diperlukan." },
} satisfies Record<string, WritingTool>;

type ToolId = keyof typeof tools;
type Style = NonNullable<PersonalPrompt["writingStyle"]>;
// Keep the reusable grammar explanation, but anchor examples in the selected topic.
const topicExamples: Record<string, Partial<Record<ToolId, string>>> = {
  "school-memory": { past: "Our teacher changed the activity, so we worked in pairs.", cause: "I asked a classmate for help because I didn't understand the task.", background: "We were reading when the lights went out." },
  "holiday-last-year": { past: "We stayed at home and tried a new recipe.", sequence: "At first, we planned to go out. In the end, we played games at home." },
  "small-surprise": { past: "Yesterday, I found my missing pen inside my shoe.", feeling: "I felt surprised, and then I started laughing." },
  "first-try": { past: "I tried making bread for the first time.", ability: "I couldn't shape the dough, so I watched a short video." },
  "everyday-fix": { past: "My bicycle broke, so I walked to the repair shop.", necessity: "I had to borrow a pump from my neighbor." },
  "changed-place": { change: "The square used to be a parking area. Now it is a garden.", perfect: "Several small shops have opened in the area." },
  "news-choice": { past: "I read a report about a new community library.", opinion: "According to the article, volunteers helped build the library. I think it could bring people together." },
  "public-policy": { past: "I read an article about a proposed bus route.", opinion: "According to the article, the council discussed the proposal. In my view, residents need more information.", cause: "I am interested because the proposal could affect daily travel." },
  "community-budget": { opinion: "I think the community should repair the playground.", cause: "I would choose the playground because many children use it.", contrast: "Although new benches would be useful, safer equipment is my priority." },
  "character-choice": { past: "The character decided to tell her friend the truth.", opinion: "I think the character made a difficult but fair decision.", hypothetical: "If I were in her position, I would ask for advice first." },
  "changed-plan-fiction": { past: "We arrived at the museum, but it was closed.", background: "We were looking for another activity when we heard music nearby." },
  "another-perspective": { past: "The shopkeeper noticed a forgotten bag by the door.", background: "She was arranging the shelves when a passenger came in." },
  "next-month-activity": { plan: "I'm going to join a drawing class next month.", cause: "I want to try drawing because I enjoy making things.", possibility: "The class might be full, so I could try an online lesson." },
  "observed-kindness": { past: "A passenger offered her seat to someone carrying a baby.", cause: "The bag was heavy, so another passenger offered to carry it." },
};
const profiles: Record<Style, { label: string; steps: string[]; starters: string[]; tools: ToolId[] }> = {
  narrative: { label: "Cerita pengalaman", steps: ["Mulai: kapan, di mana, dan apa situasinya?", "Kembangkan: apa yang terjadi dan apa tindakan tokohnya?", "Tutup: bagaimana hasilnya, perasaan, atau pelajarannya?"], starters: ["One day, …", "While we were …", "In the end, …"], tools: ["past", "sequence", "cause", "background", "ability", "necessity", "feeling", "earlier", "detail"] },
  imagination: { label: "Cerita rekaan", steps: ["Pilih tokoh dan situasi awal; boleh memakai I atau he/she/they.", "Tambahkan satu perubahan atau masalah dan tindakan tokoh.", "Tentukan akhir cerita dan reaksi tokoh."], starters: ["That morning, …", "Suddenly, …", "Eventually, …"], tools: ["past", "background", "sequence", "ability", "necessity", "cause", "feeling", "earlier"] },
  routine: { label: "Kebiasaan dan deskripsi", steps: ["Kenalkan kegiatan, orang, atau tempat yang ingin dibahas.", "Berikan satu contoh konkret atau urutan kegiatan.", "Jelaskan alasan, manfaat, atau hal yang kamu sukai."], starters: ["I usually …", "For example, …", "I enjoy it because …"], tools: ["present", "cause", "detail", "sequence", "contrast"] },
  opinion: { label: "Pendapat dan solusi", steps: ["Nyatakan pendapat atau pilihanmu.", "Dukung dengan satu alasan dan contoh konkret.", "Tambahkan solusi, kemungkinan dampak, atau sisi lain jika perlu."], starters: ["I think …", "One reason is that …", "One possible solution is …"], tools: ["opinion", "cause", "contrast", "advice", "possibility", "hypothetical"] },
  plans: { label: "Rencana dan keinginan", steps: ["Sebutkan kegiatan yang ingin kamu lakukan dan alasannya.", "Jelaskan langkah awal atau persiapanmu.", "Tambahkan kemungkinan kendala dan pilihan untuk mengatasinya."], starters: ["I'd like to …", "First, I'm going to …", "One difficulty might be …"], tools: ["plan", "cause", "sequence", "possibility", "advice", "hypothetical"] },
  reflection: { label: "Pengalaman dan perubahan", steps: ["Kenalkan pengalaman atau keadaan sebelumnya.", "Berikan contoh perubahan atau hal yang dipelajari.", "Hubungkan dengan keadaan atau pandanganmu sekarang."], starters: ["I used to …", "Recently, I have …", "Now, I think …"], tools: ["perfect", "past", "change", "present", "cause", "contrast", "feeling"] },
  review: { label: "Berita, karya, dan tanggapan", steps: ["Kenalkan berita, karya, atau keputusan yang kamu pilih.", "Ringkas satu kejadian atau detail penting dengan kata-katamu sendiri.", "Pisahkan tanggapanmu dari ringkasan; jelaskan alasan atau kemungkinan dampaknya."], starters: ["I recently read about …", "One detail that interested me was …", "In my view, …"], tools: ["past", "opinion", "cause", "possibility", "contrast", "hypothetical"] },
};

export function writingGuideFor(prompt: PersonalPrompt) {
  const style: Style = prompt.writingStyle
    ?? (["book"].includes(prompt.id) ? "review"
      : ["month", "learned", "advice", "life-success", "influential-person"].includes(prompt.id) ? "reflection"
      : ["today-plan", "weekend-plan", "hobby", "future-trip", "change", "improve", "project"].includes(prompt.id) ? "plans"
      : ["breakfast", "place", "morning", "weeknight", "learning-routine", "music", "family-tradition"].includes(prompt.id) ? "routine"
      : prompt.grammar === "Past Simple" ? "narrative" : "opinion");
  const profile = profiles[style];
  return { ...profile, tools: profile.tools.map(id => ({ ...tools[id], example: topicExamples[prompt.id]?.[id] ?? tools[id].example })) };
}
