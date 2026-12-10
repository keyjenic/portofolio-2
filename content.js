/* =====================================================================
   ISI PORTOFOLIO: edit file ini saja untuk mengganti teks, link & gambar.
   ---------------------------------------------------------------------
   • Teks yang diawali "TODO:" tampil sebagai kotak kuning "Lengkapi".
     Ganti dengan data asli kamu (hapus juga kata TODO:).
   • Gambar: simpan di assets/projects/ atau assets/articles/, lalu
     tulis path-nya. Gambar boleh ditulis sebagai teks biasa
     ("./a.jpg") atau dengan keterangan:
     { src: "./a.jpg", caption: "Keterangan foto" }
   • Jangan tulis angka/hasil yang tidak bisa kamu buktikan.
   ===================================================================== */

window.PORTFOLIO = {
  name: "Kezia Anatasya Caroline Manalu",
  shortName: "Kezia",
  role: "Social Media Specialist & Content Creator",
  location: "Surabaya, Indonesia",
  photo: "./foto-profil.jpg", // foto utama (hero)
  photoAbout: "./foto-about.jpg", // foto di bagian About
  photoNiche: "./foto-niche.png", // foto tanpa latar di bagian My Niche
  photoContact: "./foto-contact.jpg", // foto di bagian Kontak
  // Bidang utama (tampil sebagai tombol cokelat)
  expertise: ["Social media management", "Content planning", "Copywriting", "Konsep reels & TikTok", "Live hosting", "MC & moderator", "Podcast", "Audience & UX research"],
  nicheLead: "Konten bagus itu bukan cuma estetik, tapi juga nyambung ke audiens. Aku pegang prosesnya dari ide, copy, eksekusi, sampai tampil di depan kamera.",
  // Tempat aku berkarya (tampil sebagai lingkaran)
  places: ["Pansus Studio", "PT Simetrie Digital Agency", "NABASA", "SHASA Podcast", "Universitas Negeri Surabaya", "Perumda Air Minum Surya Sembada", "Jurnal Sisfo"],
  status: "Open to work",
  intro:
    "Halo, aku Kezia! Social media specialist yang hidup di antara content plan, caption, dan kamera. Fresh graduate Bisnis Digital UNESA dengan dua pengalaman magang di agency: Pansus Studio dan PT Simetrie Digital Agency.",
  about: [
    "Lulusan S1 Bisnis Digital Universitas Negeri Surabaya yang jatuh cinta sama dunia social media. Dua kali magang di agency bikin aku paham ritme kerja konten: brainstorming, nulis copy, produksi, posting, lalu evaluasi.",
    "Aku nyaman di balik layar, dan sama nyamannya di depan kamera. Pernah jadi host live untuk brand klien, MC dan moderator berbagai acara, sampai podcaster di Spotify. Bekal riset UI/UX dari skripsi yang terbit di jurnal bikin aku terbiasa mikir dari sisi audiens.",
    "Sekarang aku lagi cari tim berikutnya sebagai Social Media Specialist, Content Creator, atau Content Creative, di agency maupun in-house brand. Siap gas dari hari pertama."
  ],
  // Fakta singkat (semua dari CV)
  facts: [
    { big: "151K", small: "views di reels FYP @simetrie.id" },
    { big: "Rp4,96 jt", small: "GMV dari satu sesi TikTok LIVE" },
    { big: "3,72", small: "IPK S1 Bisnis Digital UNESA" },
    { big: "2", small: "artikel jurnal SINTA 3, satu sebagai penulis pertama" }
  ],
  ticker: ["151K views", "Content planning", "Copywriting", "TikTok LIVE", "Rp4,96 jt GMV", "LinkedIn", "Instagram", "Podcast", "MC & moderator", "UX research"],
  skills: [
    "Social media management",
    "Content planning",
    "Copywriting",
    "Audience engagement",
    "Branding",
    "Market research",
    "Live hosting",
    "Public speaking",
    "User research",
    "Evaluasi usability (SUS)"
  ],
  tools: "Canva, CapCut, Figma (menengah), Microsoft Office, Google Workspace · Platform: Instagram, TikTok, LinkedIn · Bahasa: Indonesia, Inggris",

  contact: {
    email: "keziaanatasya51@gmail.com",
    linkedin: "https://www.linkedin.com/in/kezia-anatasya",
    instagram: "", // opsional
    cv: "./CV-Kezia-Manalu.pdf",
    oldPortfolio: "" // link folder Drive portofolio lama (opsional), harus dibagikan publik
  },

  experience: [
    {
      id: "pansus",
      org: "Pansus Studio",
      role: "Social Media Specialist Intern",
      period: "Jun 2026 – Agu 2026",
      tags: ["LinkedIn", "Agency"],
      points: [
        "Pegang LinkedIn Pansus Studio dari hulu ke hilir: siapkan materi, bikin konten, sampai klik publish.",
        "Menerjemahkan tujuan konten jadi postingan yang relevan untuk audiens profesional.",
        "Meracik konten yang memancing interaksi, bukan sekadar mengisi feed."
      ]
    },
    {
      id: "simetrie",
      org: "PT Simetrie Digital Agency",
      role: "Content Creative Intern",
      period: "Feb 2026 – Jun 2026",
      tags: ["Instagram", "TikTok", "Live host", "Agency"],
      points: [
        "Reels yang aku kerjakan masuk FYP: 151K views dan 3.202 likes, lalu disematkan di profil @simetrie.id.",
        "Host TikTok LIVE untuk brand skincare D'Savior: Rp4.964.740 GMV dan 51 produk terjual dalam 3 jam.",
        "Pegang konten TikTok Simetrie dari hulu ke hilir: pitching ide ke mentor, masuk content plan setelah di-ACC, lalu aku sendiri yang eksekusi dan take videonya. Salah satunya meraih engagement rate 4,15% dari 892 views organik.",
        "Ikut menulis content plan bulanan Instagram, TikTok, dan LinkedIn, lengkap dengan pilar konten dan KPI.",
        "Menutup magang dengan nilai akhir 88,5 dan Certificate of Internship dari Direktur Simetrie.",
        "Brainstorming ide, menulis copy, dan menggarap konten promosi bareng tim kreatif untuk klien."
      ]
    },
    {
      id: "nabasa",
      org: "NABASA (Naposo Batak Unesa)",
      role: "Staf Internal · Podcast Production",
      period: "Feb 2024 – Feb 2025",
      tags: ["Podcast", "Spotify"],
      points: [
        "Dari ide episode sampai tayang di Spotify: merancang konsep, ikut rekaman, lalu publish."
      ]
    },
    {
      id: "event",
      org: "NABASA dan kegiatan mahasiswa lainnya",
      role: "MC, Moderator & Sponsorship Coordinator",
      period: "Agu 2024 – Des 2024",
      tags: ["Public speaking", "Event"],
      points: [
        "Rangkap dua di Makrab dan Welcome Party NABASA: koordinator acara sekaligus MC.",
        "Pegang mic di acara akademik, organisasi, seminar, sampai talkshow DBL 2024.",
        "Turun langsung cari sponsor sebagai sponsorship coordinator acara Natal."
      ]
    }
  ],

  /* kind menentukan gaya kartu: post | reels | audio | stage | research */
  projects: [
    {
      id: "simetrie",
      kind: "reels",
      title: "PT Simetrie Digital Agency",
      subtitle: "Content Creative Intern · Feb – Jun 2026",
      category: "Content Creation",
      sticker: "FYP · Pinned reels",
      tone: "b",
      summary: "Masuk dapur kreatif agency: brainstorming ide, nulis copy Instagram & TikTok, sampai jadi host live brand klien. Salah satu reels yang aku kerjakan tembus FYP dan sekarang disematkan di profil @simetrie.id.",
      // Angka performa reels FYP: ganti TODO dengan angka asli dari Instagram
      metrics: [
        { label: "views", value: "151K" },
        { label: "likes", value: "3.202" }
      ],
      context: "Magang di digital agency yang menangani branding dan digital marketing klien, termasuk klien skincare, di Instagram dan TikTok.",
      did: [
        "Mengembangkan ide konten kreatif dan strategi media sosial bersama tim.",
        "Membantu content planning dan menulis copywriting untuk Instagram dan TikTok klien.",
        "Mengembangkan konten promosi dan kampanye bersama tim kreatif.",
        "Menjadi host live untuk brand klien.",
        "Eksekusi konten TikTok Simetrie: pitching ide ke mentor, masuk content plan setelah di-ACC, lalu take video sendiri."
      ],
      result: "Reels FYP: 151.000 views, 3.202 likes, 8 komentar, 7 share, dan 3 save (insight Instagram). Engagement rate 2,13%, dihitung dari total interaksi dibagi views.",
      images: [
        { src: "./simetrie-tim.jpg", caption: "Bersama tim saat magang di Simetrie" }
      ], // tambahkan screenshot insight reels di sini
      links: [
        { label: "Tonton reels FYP", url: "https://www.instagram.com/reel/DYKDSklJ3hd/" },
        { label: "Profil @simetrie.id", url: "https://www.instagram.com/simetrie.id/reels/" }
      ]
    },
    {
      id: "simetrie-reels",
      kind: "reels",
      title: "Reels Magang",
      subtitle: "PT Simetrie Digital Agency · 2026",
      category: "Content Creation",
      sticker: "Instagram reels",
      tone: "b",
      summary: "Satu lagi reels dari masa magangku di Simetrie. Tonton langsung di Instagram, karena reels paling enak dinikmati dalam gerakan.",
      context: "",
      did: [
        "Konten reels yang dibuat bersama tim kreatif selama magang di Simetrie."
      ],
      result: "",
      images: [
        { src: "./reels-kerja.jpg", caption: "Saat bekerja selama magang di Simetrie" }
      ],
      links: [{ label: "Tonton reels", url: "https://www.instagram.com/reel/DYzOL98J1g1/" }]
    },
    {
      id: "simetrie-tiktok",
      kind: "reels",
      word: "TikTok",
      title: "TikTok Simetrie",
      subtitle: "Ide sampai take video · PT Simetrie Digital Agency",
      category: "TikTok · Ide & Eksekusi",
      sticker: "TikTok · organik",
      tone: "c",
      metrics: [{ value: "892", label: "views" }, { value: "4,15%", label: "ER" }],
      summary: "Dari ide di kepala sampai video yang tayang. Aku pitching konsepnya ke mentor, masuk content plan setelah di-ACC, lalu aku sendiri yang pegang kamera dan take videonya.",
      context: "Konten TikTok organik (tanpa iklan) untuk akun Simetrie selama magang.",
      did: [
        "Pitching ide konten TikTok ke mentor.",
        "Setelah di-ACC, ide masuk ke content plan bulanan.",
        "Eksekusi konten: take video sendiri sesuai konsep yang sudah disetujui."
      ],
      result: "892 views, 30 likes, 6 komentar, dan 1 share. Engagement rate 4,15% (total interaksi dibagi views), hampir dua kali lipat ER reels FYP (2,13%). Konten TikTok lain yang aku pegang umumnya ditonton 800–1.000-an kali.",
      images: [
        { src: "./tiktok-simetrie.jpg", caption: "Cuplikan video: POV Gen Z abis liburan, besok paginya di kantor" }
      ],
      links: [{ label: "Tonton di TikTok", url: "https://vt.tiktok.com/ZSG1WVBAk/" }]
    },
    {
      id: "live",
      kind: "live",
      cover: "./live-host.jpg",
      coverPos: "50% 40%",
      title: "TikTok LIVE · D'Savior",
      subtitle: "Host live klien skincare · PT Simetrie Digital Agency",
      category: "Live Selling",
      sticker: "TikTok LIVE · 3 jam",
      tone: "b",
      summary: "Tiga jam on cam untuk brand skincare D'Savior di TikTok Shop. Hasilnya Rp4.964.740 GMV, 51 produk terjual, dan tim langsung bilang \"rekor\" di grup.",
      context: "Sesi TikTok LIVE 21 Maret, pukul 18.00 sampai 21.00 WIB, saat magang di Simetrie.",
      metrics: [
        { label: "GMV", value: "Rp4,96 jt" },
        { label: "produk terjual", value: "51" }
      ],
      did: [
        "Menjadi host selama 3 jam: membawakan produk, menjawab komentar, dan menjaga penonton tetap bertahan.",
        "GMV Rp4.964.740 dengan 51 produk terjual dan 5,68K penonton.",
        "372,1K impresi, LIVE CTR 14,94%, like rate 24,53%, dan comment rate 3,02%."
      ],
      result: "Angka dari dashboard TikTok Shop LIVE sesi tersebut (screenshot di galeri).",
      images: [
        { src: "./live-host.jpg", caption: "Kezia, host TikTok LIVE D'Savior" },
        { src: "./live-dsavior-data.jpg", caption: "Dashboard TikTok Shop LIVE: GMV Rp4.964.740, 51 item terjual" }
      ],
      links: []
    },
    {
      id: "pansus",
      kind: "post",
      title: "Pansus Studio",
      subtitle: "Social Media Specialist Intern · Jun – Agu 2026",
      category: "Social Media · LinkedIn",
      sticker: "Agency internship",
      tone: "a",
      summary: "Pegang LinkedIn Pansus Studio dari nol sampai tayang: siapkan materi, bikin konten, publish, dan jaga postingan tetap engaging.",
      context: "Konten LinkedIn yang disusun sesuai tujuan konten yang sudah ditentukan, dengan fokus mendorong interaksi audiens.",
      did: [
        "Menyiapkan materi dan membuat konten LinkedIn.",
        "Mengunggah dan mempublikasikan konten.",
        "Menyusun konten berorientasi engagement."
      ],
      result: "", // isi nanti jika ada bukti hasil
      images: [
        { src: "./pansus-hut-ri-81.png", caption: "Postingan LinkedIn Pansus Studio: HUT ke-81 RI" }
      ],
      links: [{ label: "Lihat contoh postingan", url: "https://lnkd.in/p/dApDQHGX" }]
    },
    {
      id: "event",
      kind: "stage",
      cover: "./mc-dbl-2024.jpg", // foto di kartu ponsel: MC di DBL 2024
      title: "MC & Moderator",
      subtitle: "Plus koordinator acara & sponsorship",
      category: "Event & Public Speaking",
      sticker: "On stage",
      tone: "d",
      summary: "Kasih aku mic, dan acara akan tetap hidup. Dari talkshow Digital Business Leadership x Bazaar 2024, kompetisi seni dan olahraga, rapat kerja, sampai acara rohani, aku terbiasa jaga energi audiens dan bikin rundown tetap mengalir. Bonus: pernah jadi sponsorship coordinator acara Natal.",
      context: "Aktif sebagai MC dan moderator di NABASA dan kegiatan mahasiswa lainnya (Agu – Des 2024).",
      did: [
        "Koordinator acara sekaligus MC di Makrab dan Welcome Party NABASA.",
        "MC di Digital Business Leadership x Bazaar 2024 (27–28 September 2024, Gedung Pramuka Kwarcab Surabaya).",
        "MC di Rapat Kerja dan DB Art and Sport Competition.",
        "Memoderatori acara akademik dan seminar serta menjaga keterlibatan audiens.",
        "MC di Retret UK3P, acara rohani.",
        "Sponsorship coordinator: mencari sponsor untuk acara Natal."
      ],
      result: "",
      images: [
        { src: "./mc-acara.webp", pos: "100% center", caption: "MC di Retret UK3P (acara rohani)" },
        { src: "./mc-rapat-kerja.webp", caption: "MC di Rapat Kerja" },
        { src: "./mc-db-art-sport.webp", pos: "72% center", caption: "MC di DB Art and Sport Competition, 5–6 Oktober" }
      ],
      links: []
    },
    {
      id: "nabasa",
      kind: "audio",
      title: "SHASA Podcast · NABASA",
      subtitle: "Staf Internal · Feb 2024 – Feb 2025",
      category: "Podcast",
      sticker: "Now on Spotify",
      tone: "c",
      summary: "Suara di balik SHASA Podcast. Aku ikut merancang konsep episode, rekaman, sampai publish di Spotify, dan jadi podcaster di Eps. 3 \"Gemilang di Tanah Rantau\".",
      context: "Podcast organisasi NABASA (Naposo Batak Unesa).",
      did: [
        "Menjadi podcaster (host) di Eps. 3: Gemilang di Tanah Rantau.",
        "Merencanakan konten dan konsep episode podcast.",
        "Ikut proses rekaman.",
        "Mempublikasikan episode di Spotify."
      ],
      result: "",
      images: [
        { src: "./nabasa-cover.jpg", caption: "Cover Eps. 3: Gemilang di Tanah Rantau" }
      ],
      links: [{ label: "Dengarkan Eps. 3 di Spotify", url: "https://open.spotify.com/episode/5QxFWJTfezM3GOrUUG6QjZ" }]
    },
    {
      id: "cis",
      cover: "./riset-almet.jpg",
      coverPos: "50% 50%",
      kind: "research",
      title: "Riset UI/UX Aplikasi CIS",
      subtitle: "Perumda Air Minum Surya Sembada Surabaya · Skripsi tim, Jun – Des 2025",
      category: "UI/UX Research · Publikasi",
      sticker: "Terbit di jurnal",
      tone: "e",
      summary: "Skripsi yang naik level jadi publikasi jurnal: evaluasi UI aplikasi CIS dengan metode SUS, lengkap dengan prototipe Figma. Bukti kalau aku suka ngulik data dan kebutuhan pengguna.",
      context: "Skripsi tim: Evaluasi Kegunaan Desain Antarmuka Aplikasi Sistem Informasi Pelanggan Menggunakan Metode SUS.",
      did: [
        "Menganalisis ulasan Google Play dan mewawancarai pengguna CIS untuk mengidentifikasi masalah dan kebutuhan pengguna.",
        "Membuat prototipe high-fidelity di Figma dengan metode Design Thinking.",
        "Mengevaluasi prototipe dengan kuesioner SUS dan menyusun rekomendasi perbaikan antarmuka.",
        "Penulis pertama di publikasi jurnalnya.",
        "Ikut menulis artikel kedua tentang rendahnya adopsi aplikasi CIS, dianalisis dengan BMC, SWOT, dan TOWS (penulis ketiga)."
      ],
      result: "Terbit sebagai: Manalu, K. A. C., Rahman, M. F. W., Syahputra, M. F. D., & Dhenabayu, R. (2026). Sisfo: Jurnal Ilmiah Sistem Informasi, 10(2), 544–554.",
      images: [
        { src: "./jurnal-sisfo.png", caption: "Halaman artikel di Sisfo: Jurnal Ilmiah Sistem Informasi, Vol. 10 No. 2, Oktober 2026" }
      ], // tambahkan screenshot prototipe Figma jika ada
      links: [
        { label: "Baca di jurnal Sisfo", url: "https://ojs.unimal.ac.id/sisfo/article/view/28340" },
        { label: "DOI", url: "https://doi.org/10.29103/sisfo.v10i2.28340" },
        { label: "Artikel BMC, SWOT & TOWS", url: "https://ojs.unimal.ac.id/sisfo/article/view/29708" }
      ]
    }
  ],

  /* Case study: hanya fakta yang bisa dibuktikan (dari CV & karya asli) */
  caseStudies: [
    {
      id: "simetrie",
      image: "./simetrie-tim.jpg",
      position: "center 78%",
      text: "Di Simetrie aku belajar ritme agency yang serba cepat. Ikut brainstorming ide konten dan strategi untuk klien, termasuk brand skincare, nulis copy Instagram dan TikTok, garap konten promosi bareng tim kreatif, sampai jadi host live untuk brand klien. Highlight-nya: salah satu reels yang aku kerjakan masuk FYP dan disematkan di profil @simetrie.id.",
      stats: [
        { big: "151K", small: "views reels FYP" },
        { big: "3.202", small: "likes" },
        { big: "2,13%", small: "engagement rate" }
      ]
    },
    {
      id: "pansus",
      image: "./pansus-hut-ri-81.png",
      text: "Di Pansus Studio aku pegang LinkedIn dari hulu ke hilir. Mulai dari menyiapkan materi sesuai tujuan konten, bikin postingan, sampai publish, dengan satu misi: konten yang bikin audiens berhenti scroll dan mau ikut berinteraksi.",
      stats: [
        { big: "3 bln", small: "magang, Jun–Agu 2026" },
        { big: "LinkedIn", small: "kanal yang dikelola" },
        { big: "End-to-end", small: "dari materi sampai publish" }
      ]
    },
    {
      id: "nabasa",
      image: "./nabasa-cover.jpg",
      text: "Setahun di NABASA aku belajar bikin konten audio. Aku ikut merancang konsep episode, rekaman, sampai publish di Spotify. Di Eps. 3 \"Gemilang di Tanah Rantau\" aku duduk di kursi podcaster.",
      stats: [
        { big: "Eps. 3", small: "sebagai podcaster" },
        { big: "1 thn", small: "staf internal NABASA" },
        { big: "Spotify", small: "tayang & dipublikasikan" }
      ]
    }
  ],

  /* Angka performa asli (insight Instagram & dashboard TikTok Shop LIVE) */
  results: {
    reel: {
      title: "Reels FYP @simetrie.id",
      note: "Insight Instagram",
      url: "https://www.instagram.com/reel/DYKDSklJ3hd/",
      hero: { value: "151K", label: "views" },
      tiles: [
        { value: "3.202", label: "likes" },
        { value: "8", label: "komentar" },
        { value: "7", label: "share" },
        { value: "3", label: "save" }
      ],
      bars: [{ label: "Engagement rate", value: 2.13, text: "2,13%" }],
      scale: 10,
      foot: "Engagement rate = (likes + komentar + share + save) ÷ views. Skala batang 0–10%."
    },
    live: {
      title: "TikTok LIVE · D'Savior",
      note: "Dashboard TikTok Shop LIVE · 3 jam",
      hero: { value: "Rp4.964.740", label: "GMV dalam 3 jam" },
      tiles: [
        { value: "51", label: "produk terjual" },
        { value: "5,68K", label: "penonton" },
        { value: "372,1K", label: "impresi" },
        { value: "6,33K", label: "views" }
      ],
      bars: [
        { label: "Like rate", value: 24.53, text: "24,53%" },
        { label: "LIVE CTR", value: 14.94, text: "14,94%" },
        { label: "Comment rate", value: 3.02, text: "3,02%" }
      ],
      scale: 30,
      quote: "\"Best banget\" · \"rekor\"",
      quoteBy: "Reaksi tim Simetrie di grup setelah live",
      foot: "Skala batang 0–30%."
    }
  },

  /* Content plan dari masa magang (Google Sheets) */
  plan: {
    title: "Content Plan · Mei 2026",
    lead: "Satu bulan, tiga platform, 40 slot konten yang aku tulis bareng tim. Semua dipetakan ke pilar dan KPI, jadi tiap posting punya alasan untuk ada. Ini ringkasannya; kalender lengkapnya tetap data internal kantor.",
    mix: [
      { label: "TikTok", value: 15 },
      { label: "Reels IG", value: 10 },
      { label: "LinkedIn", value: 10 },
      { label: "Carousel IG", value: 5 }
    ],
    pillars: [
      { label: "Promotion", value: 6 },
      { label: "Entertain", value: 5 },
      { label: "Educative", value: 4 },
      { label: "Proof", value: 2 }
    ],
    kpi: [
      { title: "Engagement quality", text: "Save, share, comment, profile visit" },
      { title: "Watch time & retention", text: "Average watch time, completion rate" },
      { title: "Profile & website intent", text: "Klik link bio, DM masuk, story reply, landing page visit" }
    ]
  },

  /* Pengakuan asli: sertifikat magang */
  recognition: {
    image: "./sertifikat-simetrie.jpg",
    score: "88,5",
    scoreLabel: "nilai akhir magang di Simetrie",
    quote: "Sebagai apresiasi atas jejak kreativitas dan profesionalisme yang telah diberikan kepada tim kreatif PT Simetri Digital Kreasi selama masa magang 4 bulan.",
    by: "Certificate of Internship · ditandatangani Direktur Simetrie, Vivie Anggra Kusuma, S.I.Kom., M.M."
  },

  /* Yang bisa aku bawa ke tim (pengganti "rate card") */
  offer: [
    { title: "Content & Copy", lead: "Dari ide mentah sampai caption yang bikin orang berhenti scroll.", items: ["Content planning & kalender konten", "Copywriting Instagram, TikTok, LinkedIn", "Konsep reels & konten promosi", "Riset audiens dan tren"] },
    { title: "Social Media Ops", lead: "Feed rapi, jadwal jalan, konten tetap konsisten.", items: ["Penyiapan materi & publikasi", "Konten berorientasi engagement", "Kolaborasi dengan tim kreatif", "Desain cepat di Canva, edit di CapCut"] },
    { title: "On Camera & Live", lead: "Kamera nyala, mic di tangan, aku siap.", items: ["Host live untuk brand", "MC & moderator acara", "Podcaster", "Public speaking"] }
  ],

  /* Artikel/publikasi yang sudah terbit. Screenshot simpan di assets/articles/ */
  articles: [
    {
      title: "Usability Evaluation of Customer Information System Application Interface Design Using System Usability Scale (SUS) Method",
      outlet: "Sisfo: Jurnal Ilmiah Sistem Informasi · 10(2), 544–554",
      date: "Oktober 2026 · Penulis pertama · Jurnal terakreditasi SINTA 3",
      url: "https://ojs.unimal.ac.id/sisfo/article/view/28340",
      image: "./jurnal-sisfo.png",
      stats: ["Penulis pertama", "SINTA 3", "Riset UI/UX"],
      detail: "cis"
    },
    {
      title: "Evaluation of Factors Related to Low Digital Adoption of the CIS Application, Taking into Account Internal Company Factors Using the BMC, SWOT and TOWS Approaches: A Case Study of Perumda Air Minum Surya Sembada in Surabaya",
      outlet: "Sisfo: Jurnal Ilmiah Sistem Informasi · 10(2), 657–670",
      date: "Oktober 2026 · Penulis ketiga · Jurnal terakreditasi SINTA 3",
      blurb: "Kenapa aplikasi yang sudah tersedia tetap jarang dipakai? Lewat wawancara mendalam dengan 6 informan (3 dari internal perusahaan, 3 pengguna), riset ini memetakan masalahnya dengan BMC, SWOT, dan TOWS. Hasilnya, adopsi digital tidak cuma soal aplikasi, tapi juga kesiapan organisasi, strategi komunikasi layanan, dan kepercayaan pengguna.",
      url: "https://ojs.unimal.ac.id/sisfo/article/view/29708",
      image: "./jurnal-sisfo-bmc.jpg",
      stats: ["Penulis ketiga", "SINTA 3", "Strategi & bisnis"]
    }
  ]
};
