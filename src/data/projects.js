// Satu-satunya sumber data project. Dipakai oleh halaman utama (kartu portfolio)
// dan halaman detail /projects/[id].
//   ringkasan  -> deskripsi singkat di kartu halaman utama
//   deskripsi  -> overview lengkap di halaman detail
//   link, video -> opsional; hapus field-nya kalau tidak ada
//   gambar -> opsional; tanpa gambar & video, halaman detail menampilkan "Media Coming Soon"
//   (link source code / GitHub sengaja tidak ditampilkan di portfolio)
export const daftarKarya = [
  {
    id: "gruv",
    judul: "GRUV - Stage-Ready Chart Sequencer",
    kategori: "Personal Project",
    tech: "Next.js, TypeScript, Tailwind CSS, Prisma, MySQL, NextAuth, Zustand, PWA, Web Audio API",
    ringkasan: "A zero-latency metronome and chart sequencer for drummers: build your own song charts, practice with a click that follows a recording or holds a steady BPM, and run whole setlists live, even offline.",
    deskripsi: "GRUV started from my own needs as a drummer playing live. Most metronome apps only give you a click, while on stage I need to run a whole setlist: the right tempo for every song, a clear count-in, and a reminder of which section comes next. GRUV brings all of this together in one installable web app. It works like a chart sequencer: I can build my own chart for each song, section by section and bar by bar, and GRUV calls each section out loud just before it arrives, like \"Verse 1, all in\", then carries on to the next song in the setlist with its own tempo.\n\nFor practice, a built-in BPM analyzer listens to a song's recording and finds its tempo and every beat, so I can play along with it in two ways. With Follow the Recording, the click tracks the band's real tempo, even when they speed up or drag. With Steady, the click holds one fixed BPM all the way through, so I can hear exactly where the recording drifts. I can also jump to any part of the song or loop it. On stage, a full-screen Stage mode keeps the screen awake and guards against stray touches, and setlists can be reordered by drag and drop.",
    tantangan: "Because GRUV is built around my own playing, I had to define 100% of what I needed. That meant looking back at every frustration I have had as a drummer, on stage and in practice, and designing a solution for each one. Losing track of a song's structure became charts with spoken section cues. Scrambling between songs became setlists that move on by themselves with the right tempo and count-in. Struggling to practice along a recording became the BPM analyzer, with a click that either follows the recording or stays steady. A screen going dark or a stray touch in the middle of a song became Stage mode. Getting every detail right meant using GRUV myself, noticing what still felt off, and refining it again and again.\n\nOn the technical side, the hardest part was timing. A metronome that drifts even slightly is useless to a band, so I built the click on the Web Audio API with sample-based sound kits, scheduling every beat, spoken cue, and accent ahead of time on the audio clock rather than firing sounds straight from JavaScript timers. Making the spoken count-in fit every time signature, subdivision, and chart section took many rounds of fixes. The stage brought its own challenge: venues often have unreliable internet, so I turned GRUV into a Progressive Web App that caches every page and works offline, never reloads mid-song when the connection comes back, keeps the screen awake while playing, and makes the click loud enough to cut through a full band mix.",
    gambar: ["/gruv_1.png", "/gruv_2.png", "/gruv_3.png"],
    video: "/gruv_vid.mp4",
    link: "https://gruv-live.netlify.app/",
  },
  {
    id: "cv-krama-samudra-berkat",
    judul: "Company Profile - CV Krama Samudra Berkat",
    kategori: "Freelance Project",
    tech: "HTML, CSS, JavaScript, Bootstrap, Netlify, DomainNesia",
    ringkasan: "A responsive company profile website designed to establish a strong digital presence for a professional client, encompassing full UI development, domain integration, and end-to-end deployment.",
    deskripsi: "Commissioned by a skipjack tuna export business, this project required a robust digital footprint to reach international B2B clients. Operating as an independent web developer, I took complete ownership of the project lifecycle—from initial concept and UI/UX design to final deployment. The primary objective was to deliver a highly responsive, professional, and fast-loading platform that accurately reflects the client's global business scale.",
    tantangan: "As the sole developer managing the entire end-to-end process, my primary challenge was delivering a production-ready website under a tight deadline while navigating every technical decision independently. To ensure rapid development without sacrificing responsiveness, I strategically utilized Bootstrap alongside HTML, CSS, and JavaScript. I efficiently set up the deployment infrastructure via Netlify and configured custom domain routing through DomainNesia. Furthermore, I implemented foundational SEO best practices, which successfully elevated the client's global digital footprint and actively attracted B2B prospects from multiple countries.",
    gambar: ["/globalfish_1.png", "/globalfish_2.png", "/globalfish_3.png"],
    link: "https://globalfishid.com",
  },
  {
    id: "jakarta-virtual-tour",
    judul: "Jakarta Virtual Tour",
    kategori: "Work Project",
    tech: "HTML, CSS, JavaScript, 3DVista",
    ringkasan: "An immersive 360-degree interactive virtual tour platform exploring Jakarta. This project was awarded the 'Most Innovative Booth' at Jakarta Innovation Days 2025.",
    deskripsi: "Originally commissioned by the regional government to digitally promote the capital's infrastructure and tourism to the public and potential investors. Taking charge of nearly 70% of the core development, I engineered a high-fidelity, interactive 360-degree digital environment. The resulting platform exceeded initial expectations, leading it to be prominently showcased at the Jakarta Innovation Days 2025.",
    tantangan: "Entrusted as the primary developer for this massive, high-stakes government project on my third day at the company, I faced the daunting challenge of immediately mastering a completely unfamiliar VR engine, 3DVista, while hitting aggressive development deadlines. I tackled this through a rapid, hands-on learning approach—directly applying newly learned mechanics into production builds daily. This allowed me to overcome the steep learning curve under intense pressure and deliver a platform of such high quality that it was unexpectedly selected to be showcased at Jakarta Innovation Days 2025, securing the 'Most Innovative Booth' award.",
    gambar: ["/jakarta_1.png", "/jakarta_2.png", "/jakarta_3.png"],
    video: "/jakarta_vid.mp4",
    link: "https://jakarta.govirtual.id/urban-tourism/",
  },
  {
    id: "semarang-virtual-tour",
    judul: "Semarang Virtual Tour",
    kategori: "Work Project",
    tech: "HTML, CSS, JavaScript, Pano2VR",
    ringkasan: "An interactive web-based virtual tour experience designed to promote tourism and showcase the iconic landmarks of Semarang city.",
    deskripsi: "Following the success of the Jakarta initiative, this web-based interactive experience was developed to digitally promote the tourism sector and highlight the iconic landmarks of Semarang. The platform demanded a highly engaging user interface and complex environmental routing to accurately represent the city's rich cultural heritage.",
    tantangan: "Mid-development, the company transitioned its primary VR infrastructure to a more complex engine called Pano2VR, challenging me to learn this advanced software from scratch while concurrently managing the final phases of the Jakarta 3DVista project. I successfully navigated this intense context-switching between two entirely different VR ecosystems by rapidly adapting to Pano2VR's mechanics, maintaining a steady development momentum that ensured the Semarang virtual tour was delivered with high-quality interactivity without ever sacrificing the ongoing Jakarta deployment.",
    gambar: ["/semarang_1.png", "/semarang_2.png", "/semarang_3.png"],
    video: "/semarang_vid.mp4",
    link: "https://semarang.govirtual.id/lawangsewu/index.html#",
  }
];

export const daftarKategori = ["All", ...new Set(daftarKarya.map((karya) => karya.kategori))];
