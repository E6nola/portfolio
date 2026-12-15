(() => {
  "use strict";

  const I18N = {
    en: {
      "nav.editions": "Both editions",
      "skip": "Skip to content",
      "nav.chapters": "CHAPTERS",
      "chap.hero": "01 / Hero",
      "chap.about": "02 / About",
      "chap.numbers": "03 / Numbers",
      "chap.competencies": "04 / Competencies",
      "chap.timeline": "05 / Timeline",
      "chap.projects": "07 / Projects",
      "chap.credentials": "06 / Credentials",
      "chap.tunnel": "08 / 3D Gallery",
      "chap.contacts": "09 / Contacts & CV",
      "chap.hero_plain": "Home",
      "chap.about_plain": "About Sultan",
      "chap.numbers_plain": "Academic & Data Numbers",
      "chap.competencies_plain": "Core Competencies",
      "chap.timeline_plain": "Timeline",
      "chap.projects_plain": "Selected Projects",
      "chap.credentials_plain": "Certifications (64)",
      "chap.tunnel_plain": "3D Gallery Archive",
      "chap.contacts_plain": "Contacts & CV Downloads",
      "tunnel.eyebrow": "08 / ARCHITECTURE & DATA",
      "tunnel.title": "Visual Showcase",
      "drawer.kicker": "NAVIGATION",
      "drawer.bio": "Information Systems undergraduate at Universitas Dian Nuswantoro (UDINUS) Semarang focused on data analytics, systems analysis, software QA, and Python process automation.",
      "cta.download_cv": "Download CV",
      "motion.on": "Motion: ON",
      "motion.off": "Motion: Static",
      "hero.eyebrow": "PORTFOLIO · UDINUS SEMARANG",
      "hero.role": "Information Systems student",
      "hero.explore_projects": "Explore Projects →",
      "hero.scroll": "SCROLL TO EXPLORE",
      "about.eyebrow": "01 / ABOUT",
      "about.title": "Systems Thinker.<br>Practical Builder.",
      "about.lead": "Muhammad Sultan Hafidz Herawan is an Information Systems undergraduate at Universitas Dian Nuswantoro (UDINUS), Faculty of Smart Technology (FTC), Semarang.",
      "about.body": "His work sits at the intersection of Information Systems: translating business workflows into structured system designs, auditing complex datasets, executing methodical QA testing, and building Python automation pipelines—with AI tools applied flexibly where they accelerate delivery.",
      "about.label_name": "FULL NAME",
      "about.label_campus": "UNIVERSITY & PROGRAM",
      "about.val_campus": "S1 Information Systems · Faculty of Smart Technology (FTC) · UDINUS",
      "about.label_base": "LOCATION",
      "about.val_base": "Semarang, Central Java, Indonesia",
      "about.label_focus": "CORE FOCUS AREAS",
      "about.val_focus": "Data / BI Analysis, Systems Analysis, Software QA, Workflow Automation",
      "quote.one": "Systems First. Tools Second.",
      "quote.one_sub": "Understand the business flow and verify the data before writing a single line of automation.",
      "numbers.eyebrow": "02 / MEASURED NUMBERS",
      "numbers.title": "Academic &<br>Work Stats",
      "numbers.note": "Every figure below comes directly from academic transcripts, completed datasets, verified certificates, and live GitHub repositories.",
      "stat.gpa_label": "CUMULATIVE GPA",
      "stat.gpa_det": "Out of 4.00 · Sem 3: 3.68 · Sem 4: 3.75",
      "stat.sks_label": "CREDITS COMPLETED",
      "stat.sks_det": "Completed across Systems Analysis, Databases, Web & Governance",
      "stat.certs_label": "COURSERA CREDENTIALS",
      "stat.certs_det": "8 Specializations · 56 Course Certificates (Oct 2026)",
      "stat.rows_label": "RETAIL ROWS AUDITED",
      "stat.rows_det": "397,884 clean rows · 4,275 RFM customer profiles",
      "stat.repos_label": "PUBLIC GITHUB REPOS",
      "stat.repos_det": "github.com/E6nola · 22 Live Demos · PHP, Python, Web",
      "comp.eyebrow": "03 / CORE COMPETENCIES",
      "comp.title": "Four Pillars of Execution",
      "comp.c1_title": "Systems Analysis & Design",
      "comp.c1_desc": "As-is vs to-be workflows, BPMN/UML/DFD modeling, Fishbone root-cause analysis, and Software QA test matrices.",
      "comp.c2_title": "Web & Databases",
      "comp.c2_desc": "Structured PHP 8 MVC routing, MySQL/SQLite schemas, AJAX live search, REST API integration, and responsive interfaces.",
      "comp.c3_title": "IS Governance, Security & Data",
      "comp.c3_desc": "ISO/IEC 27001/27002 audit, PDCA/ITSM controls, Python data cleaning, K-Means & Apriori/FP-Growth analytics.",
      "comp.c4_title": "Process Automation & Tooling",
      "comp.c4_desc": "Scheduled Python services, REST API integrations, desktop utilities, and AI-assisted workflows when rapid execution matters.",
      "quote.two": "Clean Data. Clear Logic.",
      "quote.two_sub": "Sound engineering and clean data come first; modern AI tools simply amplify speed when needed.",
      "time.eyebrow": "04 / ACADEMIC & PROJECT TRACK",
      "time.title": "Milestone Track",
      "time.note": "Key academic, engineering, and certification milestones completed to date.",
      "time.t1_title": "UDINUS — S1 Information Systems",
      "time.t1_desc": "Pursuing S1 Information Systems with 85 completed credits (GPA 3.52) across Systems Analysis, Accounting IS, Database Engineering, Web Programming, and IS Governance.",
      "time.t2_title": "Web MVC & Enterprise Systems Modeling",
      "time.t2_desc": "Built structured PHP 8 MVC applications with MySQL/AJAX and authored end-to-end BPMN, UML, DFD, Fishbone, and Legacy-to-ERP case studies.",
      "time.t3_title": "Data Mining, QA & Python Automation",
      "time.t3_desc": "Audited 541,909 UCI Online Retail records (RFM, K-Means, Apriori/FP-Growth), authored Black-Box/White-Box QA matrices, built Python automation pipelines, and completed the Wadhwani Entrepreneurship program (97%).",
      "time.t4_title": "8 Coursera Specializations (64 Credentials)",
      "time.t4_desc": "Completed 8 professional specializations and 56 verified courses across IBM BI Analyst, Google Data Analytics, Applied Data Science, Data Mining (UIUC), CISA, CISSP, Governance, and Digital Marketing.",
      "proj.eyebrow": "05 / SELECTED WORK",
      "proj.title": "Projects & Repositories",
      "proj.f_all": "All",
      "proj.f_data": "Data & Automation",
      "proj.f_sys": "Systems & Business",
      "proj.f_web": "Web & Live Demos",
      "proj.show_all": "Show All Projects",
      "proj.show_less": "Show Compact View",
      "cred.eyebrow": "06 / ISSUERS & CREDENTIALS",
      "cred.title": "Verified Certificates",
      "cred.note": "8 Professional Specializations and 56 verified course credentials completed via Coursera (October 2026).",
      "cred.expand": "Browse All 64 Verified Certificates",
      "cred.collapse": "Hide Certificate Repository",
      "cert.all": "All (64)",
      "cert.data": "Data & BI (35)",
      "cert.sec": "Security & Audit (16)",
      "cert.mkt": "Digital Marketing (8)",
      "cert.ent": "Enterprise Data (5)",
      "cont.eyebrow": "07 / CONTACTS & RESUME",
      "cont.title": "Contact &<br>Resume",
      "cont.lead": "Open to professional opportunities and collaborations in Data/BI Analysis, Systems Analysis, Software QA, and Digital Operations.",
      "cont.personal_email": "EMAIL",
      "cont.academic_email": "ACADEMIC EMAIL",
      "cont.cv_box_title": "ATS-READY RESUME PDFS (UPDATED DEC 2026)",
      "footer.tag": "Information Systems Undergraduate · Faculty of Smart Technology · UDINUS Semarang",
      "footer.sections": "SECTIONS",
      "footer.work": "WORK & DOCS",
      "footer.links": "LINKS",
      "footer.copy": "© 2026 Muhammad Sultan Hafidz Herawan — Static Portfolio on GitHub Pages",
      "btn.details": "Details",
      "btn.repo": "GitHub →",
      "btn.demo": "Live Demo ↗",
      "btn.verify": "Verify ↗",
      "search.placeholder": "Search certificate title or issuer..."
    },
    id: {
      "nav.editions": "Kedua versi",
      "skip": "Langsung ke isi",
      "nav.chapters": "BAB",
      "chap.hero": "01 / Beranda",
      "chap.about": "02 / Profil",
      "chap.numbers": "03 / Statistik",
      "chap.competencies": "04 / Kompetensi",
      "chap.timeline": "05 / Linimasa",
      "chap.projects": "07 / Proyek",
      "chap.credentials": "06 / Sertifikasi",
      "chap.tunnel": "08 / Arsip 3D",
      "chap.contacts": "09 / Kontak & CV",
      "chap.hero_plain": "Beranda",
      "chap.about_plain": "Tentang Sultan",
      "chap.numbers_plain": "Statistik Akademik & Data",
      "chap.competencies_plain": "Kompetensi Inti",
      "chap.timeline_plain": "Linimasa Studi & Magang",
      "chap.projects_plain": "Proyek & Repositori",
      "chap.credentials_plain": "Sertifikasi Coursera (64)",
      "chap.tunnel_plain": "Arsip Visual 3D",
      "chap.contacts_plain": "Kontak & Unduh CV",
      "tunnel.eyebrow": "08 / ARSITEKTUR & DATA",
      "tunnel.title": "Galeri Visual",
      "drawer.kicker": "NAVIGASI",
      "drawer.bio": "Mahasiswa S1 Sistem Informasi Universitas Dian Nuswantoro (UDINUS) Semarang dengan fokus analitika data, analisis sistem, software QA, dan otomasi proses Python.",
      "cta.download_cv": "Unduh CV",
      "motion.on": "Animasi: AKTIF",
      "motion.off": "Animasi: Statis",
      "hero.eyebrow": "PORTOFOLIO · UDINUS SEMARANG",
      "hero.role": "Mahasiswa S1 Sistem Informasi",
      "hero.explore_projects": "Lihat Proyek →",
      "hero.scroll": "GULIR UNTUK MENJELAJAH",
      "about.eyebrow": "01 / TENTANG SAYA",
      "about.title": "Pemikir Sistem.<br>Eksekutor Praktis.",
      "about.lead": "Muhammad Sultan Hafidz Herawan adalah mahasiswa Program Studi S1 Sistem Informasi, Fakultas Teknologi Cerdas (FTC), Universitas Dian Nuswantoro (UDINUS) Semarang.",
      "about.body": "Fokus keahliannya berada di inti disiplin Sistem Informasi: menerjemahkan proses bisnis menjadi rancangan sistem terstruktur, mengaudit dataset kompleks, menjalankan pengujian QA secara metodis, serta membangun pipeline otomasi Python—dengan pemanfaatan AI secara fleksibel untuk mempercepat eksekusi.",
      "about.label_name": "NAMA LENGKAP",
      "about.label_campus": "UNIVERSITAS & PRODI",
      "about.val_campus": "S1 Sistem Informasi · Fakultas Teknologi Cerdas (FTC) · UDINUS",
      "about.label_base": "LOKASI",
      "about.val_base": "Semarang, Jawa Tengah, Indonesia",
      "about.label_focus": "BIDANG FOKUS",
      "about.val_focus": "Analitika Data / BI, Analisis Sistem, Software QA, Otomasi Workflow",
      "quote.one": "Sistem Dulu. Alat Kemudian.",
      "quote.one_sub": "Pahami alur bisnis dan validasi datanya sebelum menulis satu baris otomasi pun.",
      "numbers.eyebrow": "02 / ANGKA TERUKUR",
      "numbers.title": "Statistik Akademik<br>& Proyek",
      "numbers.note": "Seluruh angka di bawah ini diambil langsung dari transkrip akademik, dataset yang telah diolah, sertifikat terverifikasi, dan repositori GitHub aktif.",
      "stat.gpa_label": "IPK KUMULATIF",
      "stat.gpa_det": "Skala 4,00 · IPS Sem 3: 3,68 · IPS Sem 4: 3,75",
      "stat.sks_label": "SKS LULUS",
      "stat.sks_det": "Mencakup Analisis Sistem, Basis Data, Web & Tata Kelola SI",
      "stat.certs_label": "SERTIFIKAT COURSERA",
      "stat.certs_det": "8 Spesialisasi · 56 Sertifikat Kursus (Okt 2026)",
      "stat.rows_label": "BARIS DATA DIAUDIT",
      "stat.rows_det": "397.884 baris bersih · 4.275 profil pelanggan RFM",
      "stat.repos_label": "REPO GITHUB PUBLIK",
      "stat.repos_det": "github.com/E6nola · 22 Demo Live · PHP, Python, Web",
      "comp.eyebrow": "03 / KOMPETENSI INTI",
      "comp.title": "Empat Pilar Eksekusi",
      "comp.c1_title": "Analisis & Perancangan Sistem",
      "comp.c1_desc": "Alur as-is vs to-be, pemodelan BPMN/UML/DFD, diagram Fishbone, dan matriks pengujian QA.",
      "comp.c2_title": "Rekayasa Web & Basis Data",
      "comp.c2_desc": "Arsitektur PHP 8 MVC, skema MySQL/SQLite, live search AJAX, integrasi REST API, dan UI responsif.",
      "comp.c3_title": "Tata Kelola SI, Keamanan & Data",
      "comp.c3_desc": "Audit ISO/IEC 27001/27002, kontrol PDCA/ITSM, pembersihan data Python, K-Means & Apriori/FP-Growth.",
      "comp.c4_title": "Otomasi Proses & Integrasi Sistem",
      "comp.c4_desc": "Layanan penjadwal Python, integrasi REST API, utilitas desktop, serta pemanfaatan AI secara fleksibel untuk mempercepat eksekusi kerja.",
      "quote.two": "Data Bersih. Logika Jelas.",
      "quote.two_sub": "Rekayasa sistem dan kebersihan data adalah fondasi utama; alat AI modern melengkapi kecepatan kerja secara terukur.",
      "time.eyebrow": "04 / REKAM JEJAK AKADEMIK & PROYEK",
      "time.title": "Linimasa Pencapaian",
      "time.note": "Tonggak utama akademik, proyek rekayasa sistem, dan sertifikasi profesional yang telah diselesaikan.",
      "time.t1_title": "UDINUS — S1 Sistem Informasi",
      "time.t1_desc": "Menempuh studi S1 Sistem Informasi dengan 85 SKS lulus (IPK 3,52) mencakup Analisis Sistem, SI Akuntansi, Basis Data, Pemrograman Web, dan Tata Kelola SI.",
      "time.t2_title": "Web MVC & Pemodelan Sistem Enterprise",
      "time.t2_desc": "Membangun aplikasi PHP 8 MVC berbasis MySQL/AJAX serta menyusun pemodelan proses bisnis BPMN, UML, DFD, Fishbone, dan transformasi Legacy ke ERP.",
      "time.t3_title": "Data Mining, QA & Otomasi Python",
      "time.t3_desc": "Mengaudit 541.909 baris UCI Online Retail (RFM, K-Means, Apriori/FP-Growth), menyusun matriks uji QA Black-Box/White-Box, membangun pipeline Python, dan menuntaskan program Wadhwani Entrepreneurship (97%).",
      "time.t4_title": "8 Spesialisasi Coursera (64 Kredensial)",
      "time.t4_desc": "Menyelesaikan 8 spesialisasi profesional dan 56 kursus terverifikasi di IBM BI Analyst, Google Data Analytics, Applied Data Science, Data Mining (UIUC), CISA, CISSP, Governance, dan Digital Marketing.",
      "proj.eyebrow": "05 / KARYA PILIHAN",
      "proj.title": "Proyek & Repositori",
      "proj.f_all": "Semua",
      "proj.f_data": "Data & Otomasi",
      "proj.f_sys": "Sistem & Bisnis",
      "proj.f_web": "Web & Live Demo",
      "proj.show_all": "Tampilkan Semua Proyek",
      "proj.show_less": "Tampilkan Ringkas",
      "cred.eyebrow": "06 / PENERBIT & KREDENSIAL",
      "cred.title": "Sertifikat Terverifikasi",
      "cred.note": "8 Spesialisasi Profesional dan 56 sertifikat kursus terverifikasi melalui Coursera (Oktober 2026).",
      "cred.expand": "Buka Seluruh 64 Sertifikat Terverifikasi",
      "cred.collapse": "Tutup Daftar Sertifikat",
      "cert.all": "Semua (64)",
      "cert.data": "Data & BI (35)",
      "cert.sec": "Keamanan & Audit (16)",
      "cert.mkt": "Pemasaran Digital (8)",
      "cert.ent": "Enterprise Data (5)",
      "cont.eyebrow": "07 / KONTAK & RESUME",
      "cont.title": "Kontak &<br>Unduh CV",
      "cont.lead": "Terbuka untuk peluang profesional dan kolaborasi di bidang Analitika Data/BI, Analisis Sistem, Software QA, serta Operasional Digital.",
      "cont.personal_email": "EMAIL",
      "cont.academic_email": "EMAIL AKADEMIK",
      "cont.cv_box_title": "CV PDF SIAP ATS (DIPERBARUI DES 2026)",
      "footer.tag": "Mahasiswa S1 Sistem Informasi · Fakultas Teknologi Cerdas · UDINUS Semarang",
      "footer.sections": "BAGIAN",
      "footer.work": "KARYA & BERKAS",
      "footer.links": "TAUTAN",
      "footer.copy": "© 2026 Muhammad Sultan Hafidz Herawan — Portofolio Statis di GitHub Pages",
      "btn.details": "Detail",
      "btn.repo": "GitHub →",
      "btn.demo": "Live Demo ↗",
      "btn.verify": "Verifikasi ↗",
      "search.placeholder": "Cari judul sertifikat atau penerbit..."
    }
  };

  const COMPETENCIES = {
    systems: {
      eyebrow: { en: "COMPETENCY 01", id: "KOMPETENSI 01" },
      title: { en: "Systems Analysis & Software QA", id: "Analisis Sistem & Pengujian Perangkat Lunak" },
      summary: {
        en: "Translating messy real-world operations into unambiguous diagrams, normalized data models, and repeatable test matrices.",
        id: "Menerjemahkan proses operasional lapangan menjadi diagram yang jelas, skema data ternormalisasi, dan matriks pengujian terukur."
      },
      points: {
        en: [
          "As-is vs to-be business process modeling and Fishbone (Ishikawa) root-cause analysis (Mahar Indah Kudus case study).",
          "Multi-actor Use Case, Activity Diagrams, Context Diagrams, and DFD Level 0–1 documentation.",
          "Black-Box (Equivalence Partitioning & Boundary Value Analysis) and White-Box (Flow Graph & Cyclomatic Complexity) testing.",
          "Design Thinking UI/UX prototyping and heuristic interface evaluation (HealthConnect concept)."
        ],
        id: [
          "Pemodelan proses bisnis as-is vs to-be dan analisis akar masalah Fishbone (studi kasus Mahar Indah Kudus).",
          "Dokumentasi Use Case multi-aktor, Activity Diagram, Diagram Konteks, serta DFD Level 0–1.",
          "Pengujian Black-Box (Equivalence Partitioning & Boundary Value Analysis) serta White-Box (Flow Graph & Cyclomatic Complexity).",
          "Prototyping Design Thinking dan evaluasi heuristik antarmuka (konsep HealthConnect)."
        ]
      },
      tags: ["BPMN / UML", "DFD Level 0-1", "Fishbone", "Black-Box (EP/BVA)", "White-Box", "Design Thinking"],
      images: [
        { visual: "comp-01-systems", caption: { en: "Systems Analysis & QA Test Matrix", id: "Analisis Sistem & Matriks Uji QA" } },
        { visual: "arch-01-uml", caption: { en: "Use Case Architecture — Custom Order IS", id: "Arsitektur Use Case — SI Pemesanan Kustom" } },
        { visual: "arch-03-dfd", caption: { en: "DFD Level 0 — Process Architecture", id: "DFD Level 0 — Arsitektur Proses Inti" } },
        { visual: "thumb-comp-01-systems", caption: { en: "Thumbnail — Systems Analysis & QA", id: "Thumbnail — Analisis Sistem & QA" } }
      ]
    },
    web: {
      eyebrow: { en: "COMPETENCY 02", id: "KOMPETENSI 02" },
      title: { en: "Web Engineering & Relational Databases", id: "Rekayasa Web & Basis Data Relasional" },
      summary: {
        en: "Building structured PHP MVC backends, secure PDO queries, asynchronous AJAX workflows, and clean static frontends.",
        id: "Membangun backend PHP MVC terstruktur, query PDO aman, alur AJAX asinkron, dan frontend statis yang responsif."
      },
      points: {
        en: [
          "Custom PHP 8 MVC routing, session authentication, CRUD lifecycles, and PDF/XLSX export (Dompdf & PhpSpreadsheet).",
          "MySQL/MariaDB relational modeling with PDO Prepared Statements against SQL injection.",
          "Published static web showcases and interactive tools hosted on GitHub Pages."
        ],
        id: [
          "Custom routing PHP 8 MVC, autentikasi sesi, operasi CRUD, serta ekspor laporan PDF/XLSX (Dompdf & PhpSpreadsheet).",
          "Pemodelan relasi MySQL/MariaDB dengan PDO Prepared Statements untuk mencegah SQL Injection.",
          "Berbagai web statis dan aplikasi frontend yang dipublikasikan langsung di GitHub Pages."
        ]
      },
      tags: ["PHP 8 MVC", "MySQL / SQLite", "AJAX", "REST API", "HTML5 / CSS3", "GitHub Pages"],
      images: [
        { visual: "comp-02-web", caption: { en: "Web MVC Architecture & Relational SQL", id: "Arsitektur Web MVC & Basis Data Relasional" } },
        { visual: "arch-05-web-mvc", caption: { en: "MVC Web Catalog & Live Search UI", id: "Katalog Web MVC & Antarmuka Live Search" } },
        { visual: "thumb-comp-02-web", caption: { en: "Thumbnail — Web & SQL Engineering", id: "Thumbnail — Rekayasa Web & SQL" } }
      ]
    },
    governance: {
      eyebrow: { en: "COMPETENCY 03", id: "KOMPETENSI 03" },
      title: { en: "IS Governance, Security & Data Analytics", id: "Tata Kelola SI, Keamanan & Analitika Data" },
      summary: {
        en: "Connecting enterprise controls (ERP, REA accounting, ISO 27001/27002) with hands-on Python data cleaning and segmentation.",
        id: "Menghubungkan tata kelola sistem informasi (ERP, akuntansi REA, ISO 27001/27002) dengan pembersihan data & pemodelan Python."
      },
      points: {
        en: [
          "Audited 541,909 retail transaction rows across 38 markets; filtered 24.93% missing CustomerIDs and return invoices to 397,884 clean rows and 4,275 customer profiles.",
          "Built RFM clustering (log1p, Z-Score, K-Means) and Market Basket Analysis (Apriori & FP-Growth) in Python.",
          "Mapped legacy-to-ERP transformation (SD, PP, MM, FI/CO modules and multi-level BOM/MRP) and REA accounting data models."
        ],
        id: [
          "Mengaudit 541.909 baris transaksi ritel (38 pasar); menyaring 24,93% CustomerID kosong & faktur retur menjadi 397.884 baris bersih dan 4.275 profil.",
          "Menerapkan klastering RFM (log1p, Z-Score, K-Means) serta Market Basket Analysis (Apriori & FP-Growth) di Python.",
          "Memetakan transformasi sistem legacy ke ERP (modul SD, PP, MM, FI/CO & MRP/BOM) serta model data semantik akuntansi REA."
        ]
      },
      tags: ["Python (Pandas/Scikit-learn)", "RFM & K-Means", "ISO/IEC 27001", "ERP / MRP", "REA Accounting", "Excel P&L"],
      images: [
        { visual: "comp-03-governance", caption: { en: "IS Governance, Security & Data Analytics", id: "Tata Kelola SI, Keamanan & Analitika Data" } },
        { visual: "arch-02-rfm-data", caption: { en: "Transaction Audit & RFM Clustering", id: "Audit Transaksi & Segmentasi RFM" } },
        { visual: "arch-07-erp-flow", caption: { en: "Enterprise ERP To-Be Architecture", id: "Transformasi Arsitektur ERP (To-Be)" } },
        { visual: "thumb-comp-03-governance", caption: { en: "Thumbnail — IS Audit, ERP & Data", id: "Thumbnail — Audit SI, ERP & Data" } }
      ]
    },
    ai: {
      eyebrow: { en: "COMPETENCY 04", id: "KOMPETENSI 04" },
      title: { en: "Process Automation & System Tooling", id: "Otomasi Proses & Rekayasa Utilitas" },
      summary: {
        en: "Designing reliable local automation pipelines, indexed knowledge hubs, and desktop utilities—applying AI selectively for speed while verifying every result.",
        id: "Merancang pipeline otomasi lokal yang andal, hub pengetahuan terindeks, dan utilitas desktop—memanfaatkan AI secara terukur sambil memvalidasi setiap hasil."
      },
      points: {
        en: [
          "Automated Multi-Platform Operations & Notification Pipeline: scheduled Python services syncing external portals and REST APIs to Markdown knowledge bases, webhooks, and Google Calendar.",
          "Unified Knowledge Indexing Hub & API Routing Service: local HTTP/MCP hub with SQLite FTS5 indexing across structured Markdown repositories.",
          "Cross-Device Hardware Configuration Suite: lightweight Windows Rust Win32 tray daemon + PyQt6 UI managing USB-HID profiles across 4 hardware peripherals."
        ],
        id: [
          "Pipeline Otomasi Sinkronisasi Data & Notifikasi Multi-Platform: penjadwal Python yang menyinkronkan portal eksternal dan REST API ke basis pengetahuan Markdown, webhook, dan Google Calendar.",
          "Hub Indeks Pengetahuan Terpadu & Layanan Routing API: hub HTTP/MCP lokal dengan indeks pencarian SQLite FTS5 pada repositori Markdown.",
          "Sistem Konfigurasi Perangkat Keras Terpadu: tray daemon Rust Win32 ringan + antarmuka PyQt6 untuk manajemen profil USB-HID 4 perangkat."
        ]
      },
      tags: ["Python Automation", "HTTP / MCP", "SQLite FTS5", "Rust Win32 + PyQt6", "Playwright", "AI-Assisted Workflows"],
      images: [
        { visual: "comp-04-automation", caption: { en: "Process Automation & System Tooling", id: "Otomasi Proses & Integrasi Sistem" } },
        { visual: "arch-04-sync-pipeline", caption: { en: "Multi-Platform Python Sync Pipeline", id: "Pipeline Sinkronisasi & Notifikasi Python" } },
        { visual: "arch-06-knowledge-hub", caption: { en: "Unified Knowledge Hub & FTS5 Index", id: "Hub Indeks Pengetahuan SQLite FTS5" } },
        { visual: "thumb-comp-04-automation", caption: { en: "Thumbnail — Process Automation", id: "Thumbnail — Otomasi & Integrasi" } }
      ]
    }
  };

  const PROJECTS_DATA = [
    {
      cat: "data",
      badge: { en: "DATA ANALYTICS · PYTHON", id: "ANALITIKA DATA · PYTHON" },
      title: {
        en: "Large-Scale E-Commerce Transaction Audit & Customer Segmentation",
        id: "Audit Data Transaksi E-Commerce & Segmentasi Pelanggan Skala Besar"
      },
      summary: {
        en: "Audited and normalized 541,909 cross-border retail rows across 38 markets, cleaning return invoices and missing IDs into 397,884 verified records across 4,275 RFM customer profiles.",
        id: "Mengaudit dan menormalisasi 541.909 baris transaksi ritel lintas negara (38 pasar), menyaring faktur retur dan ID kosong menjadi 397.884 baris bersih mencakup 4.275 profil RFM."
      },
      tags: ["Python", "Pandas", "K-Means", "Apriori / FP-Growth"],
      points: {
        en: [
          "Identified 24.93% missing CustomerIDs, negative return quantities ('C' invoices), and price anomalies before modeling.",
          "Applied log1p transformation, P99 outlier filtering, and Z-Score standardization prior to clustering."
        ],
        id: [
          "Mengidentifikasi 24,93% CustomerID kosong, faktur retur ('C'), dan anomali harga sebelum pemodelan.",
          "Menerapkan transformasi log1p, filter outlier P99, dan standardisasi Z-Score sebelum klastering."
        ]
      },
      images: [
        { visual: "arch-02-rfm-data", caption: { en: "Data Cleaning Waterfall & RFM K-Means Clusters", id: "Audit Data Ritel & Klasterisasi RFM K-Means" } }
      ]
    },
    {
      cat: "data",
      badge: { en: "AUTOMATION · PYTHON", id: "OTOMASI · PYTHON" },
      title: {
        en: "Automated Multi-Platform Operations & Notification Pipeline",
        id: "Pipeline Otomasi Sinkronisasi Data & Notifikasi Multi-Platform"
      },
      summary: {
        en: "Scheduled Python services integrating external web portals and REST APIs with Markdown knowledge bases, webhook alerts, and Google Calendar.",
        id: "Layanan penjadwal Python yang mengintegrasikan portal web dan REST API ke basis pengetahuan Markdown, notifikasi webhook, dan Google Calendar."
      },
      tags: ["Python", "Playwright", "REST API", "Google Calendar"],
      points: {
        en: [
          "Eliminated repetitive manual portal checks through recurring synchronization across active schedules and deadlines.",
          "Stores encrypted local session credentials using Windows DPAPI."
        ],
        id: [
          "Mengeliminasi pengecekan manual berulang melalui sinkronisasi portal dan tenggat berkala.",
          "Menyimpan token sesi lokal dengan enkripsi Windows DPAPI."
        ]
      },
      images: [
        { visual: "arch-04-sync-pipeline", caption: { en: "Multi-Platform Sync & DPAPI Pipeline", id: "Pipeline Sinkronisasi & Keamanan DPAPI" } }
      ]
    },
    {
      cat: "data",
      badge: { en: "SYSTEMS INTEGRATION", id: "INTEGRASI SISTEM" },
      title: {
        en: "Unified Knowledge Indexing Hub & API Routing Service",
        id: "Hub Indeks Pengetahuan Terpadu & Layanan Routing API"
      },
      summary: {
        en: "Local HTTP/MCP integration service with SQLite FTS5 full-text search indexing across structured Markdown repositories and automated multi-endpoint routing.",
        id: "Layanan integrasi HTTP/MCP lokal dengan pencarian teks penuh SQLite FTS5 untuk repositori Markdown terstruktur serta routing permintaan lintas endpoint."
      },
      tags: ["HTTP / MCP", "SQLite FTS5", "Python", "Markdown"],
      points: {
        en: [
          "Cross-session lookup and centralized note indexing without cloud lock-in."
        ],
        id: [
          "Pencarian lintas sesi dan pengindeksan catatan terpusat secara lokal."
        ]
      },
      images: [
        { visual: "arch-06-knowledge-hub", caption: { en: "Local HTTP/MCP Hub & SQLite FTS5 Topology", id: "Hub HTTP/MCP Lokal & Indeks SQLite FTS5" } }
      ]
    },
    {
      cat: "data",
      badge: { en: "DESKTOP · RUST + PYTHON", id: "DESKTOP · RUST + PYTHON" },
      title: {
        en: "Cross-Device Hardware Configuration Suite (Windows Desktop)",
        id: "Sistem Konfigurasi Perangkat Keras Terpadu (Aplikasi Desktop Windows)"
      },
      summary: {
        en: "Lightweight Rust Win32 tray daemon paired with a PyQt6 configuration UI managing USB-HID button maps, sensor profiles, and lighting across 4 peripherals.",
        id: "Tray daemon ringan berbasis Rust Win32 bersama antarmuka PyQt6 untuk mengelola pemetaan tombol USB-HID, profil sensor, dan pencahayaan 4 perangkat."
      },
      tags: ["Rust Win32", "PyQt6", "USB-HID"],
      points: {
        en: [
          "Separates low-footprint background tray service (~4.2 MB) from the desktop settings UI."
        ],
        id: [
          "Memisahkan daemon latar belakang berbeban ringan (~4,2 MB) dari antarmuka pengaturan desktop."
        ]
      },
      images: [
        { visual: "arch-08-hardware-hub", caption: { en: "Cross-Device Hardware Suite (Rust + PyQt6)", id: "Suite Konfigurasi Perangkat Keras (Rust + PyQt6)" } }
      ]
    },
    {
      cat: "systems",
      badge: { en: "VENTURE & FINANCIALS", id: "BISNIS & KEUANGAN" },
      title: {
        en: "Commercial Venture Blueprint & P&L Financial Model (Wadhwani 97%)",
        id: "Perencanaan Model Bisnis & Proyeksi Keuangan P&L (Wadhwani 97%)"
      },
      summary: {
        en: "End-to-end service venture blueprint developed under the Wadhwani Entrepreneurship program (97% progress), featuring a structured multi-period Excel P&L model and 10-minute pitch deck.",
        id: "Rencana bisnis layanan komersial pada program Wadhwani Entrepreneurship (progres 97%), lengkap dengan proyeksi P&L Excel multi-periode dan dek presentasi 10 menit."
      },
      tags: ["Business Model", "Excel P&L", "Pitch Deck"],
      points: {
        en: [
          "Structured revenue assumptions, cost breakdown, and break-even analysis."
        ],
        id: [
          "Penyusunan asumsi pendapatan, rincian biaya operasional, dan analisis titik impas."
        ]
      },
      images: [
        { visual: "arch-09-venture-pl", caption: { en: "12-Month Revenue vs OpEx & Break-Even Model", id: "Model P&L 12 Bulan & Titik Impas PawCare" } }
      ]
    },
    {
      cat: "systems",
      badge: { en: "SYSTEMS ANALYSIS", id: "ANALISIS SISTEM" },
      title: {
        en: "Mahar Indah Kudus — Custom Order IS Architecture",
        id: "Mahar Indah Kudus — Arsitektur SI Pemesanan Kustom"
      },
      summary: {
        en: "Dual structured and object-oriented analysis (As-Is/To-Be, Fishbone, Use Case, DFD Level 0–1, and e-commerce UI prototype) for a Kudus UMKM.",
        id: "Analisis terstruktur dan berorientasi objek (As-Is/To-Be, Fishbone, Use Case, DFD Level 0–1, serta prototipe antarmuka e-commerce) untuk UMKM di Kudus."
      },
      tags: ["Use Case", "DFD Level 0-1", "Fishbone", "UI Prototype"],
      images: [
        { visual: "arch-01-uml", caption: { en: "Use Case Architecture Diagram", id: "Diagram Use Case — SI Pemesanan Kustom" } },
        { visual: "arch-03-dfd", caption: { en: "DFD Level 0 Process Architecture", id: "DFD Level 0 — Alur Proses Inti" } },
        { visual: "arch-05-web-mvc", caption: { en: "MVC Web Catalog & Live Search UI", id: "Katalog Web MVC & Live Search" } }
      ]
    },
    {
      cat: "data",
      badge: { en: "ANALYTICS · LIVE DEMO", id: "ANALITIKA · LIVE DEMO" },
      title: { en: "RFM Customer Segmentation & K-Means Studio", id: "Studio Segmentasi Pelanggan RFM & K-Means" },
      summary: {
        en: "Interactive cohort explorer for 4,275 buyers with R/F/M weight sliders, dynamic SVG quadrant charts, campaign playbooks, custom CSV paste, and export.",
        id: "Eksplorasi kohort 4.275 pembeli dengan slider bobot R/F/M, grafik kuadran SVG dinamis, strategi kampanye, impor CSV kustom, dan ekspor data."
      },
      tags: ["RFM", "K-Means", "SVG Charts", "CSV Export"],
      repo: "https://github.com/E6nola/rfm-customer-segmentation-studio",
      demo: "https://e6nola.github.io/rfm-customer-segmentation-studio/"
    },
    {
      cat: "data",
      badge: { en: "DATABASE · LIVE DEMO", id: "BASIS DATA · LIVE DEMO" },
      title: { en: "SQL Query Sandbox & 1NF–3NF Workbench", id: "Sandbox Kueri SQL & Normalisasi 1NF–3NF" },
      summary: {
        en: "Client-side relational SQL playground supporting JOIN, WHERE, GROUP BY, aggregates, and interactive step-by-step Unnormalized to 3NF decomposition.",
        id: "Sandbox SQL relasional di browser dengan dukungan JOIN, WHERE, GROUP BY, agregasi, serta simulasi dekomposisi Unnormalized hingga 3NF."
      },
      tags: ["SQL Engine", "ERD", "1NF–3NF", "CSV Export"],
      repo: "https://github.com/E6nola/sql-query-sandbox-si",
      demo: "https://e6nola.github.io/sql-query-sandbox-si/"
    },
    {
      cat: "data",
      badge: { en: "FINANCE · LIVE DEMO", id: "KEUANGAN · LIVE DEMO" },
      title: { en: "Venture BEP, Unit Economics & P&L Planner", id: "Perencana BEP, Unit Economics & P&L Bisnis" },
      summary: {
        en: "Interactive financial cockpit calculating Break-Even Point, LTV/CAC, runway months, 12-month SVG BEP intersection chart, and scenario modeling.",
        id: "Kokpit keuangan interaktif menghitung Break-Even Point, rasio LTV/CAC, runway kas, grafik titik impas SVG 12 bulan, dan skenario sensitivitas."
      },
      tags: ["BEP Analysis", "LTV / CAC", "12M P&L", "SVG Chart"],
      repo: "https://github.com/E6nola/venture-bep-pl-planner",
      demo: "https://e6nola.github.io/venture-bep-pl-planner/"
    },
    {
      cat: "systems",
      badge: { en: "ERP & MRP · LIVE DEMO", id: "ERP & MRP · LIVE DEMO" },
      title: { en: "Custom Order ERP & MRP-to-Ledger Simulator", id: "Simulator ERP Pemesanan & MRP ke Buku Besar" },
      summary: {
        en: "Multi-level Bill of Materials explosion, stock shortfall check, Order-to-GL workflow pipeline, and automated double-entry accounting journal preview.",
        id: "Simulasi eksplosi Bill of Materials, analisis kekurangan stok, alur Order hingga posting Buku Besar, dan pratinjau jurnal akuntansi otomatis."
      },
      tags: ["ERP", "MRP / BOM", "General Ledger", "LocalStorage"],
      repo: "https://github.com/E6nola/erp-mrp-order-simulator",
      demo: "https://e6nola.github.io/erp-mrp-order-simulator/"
    },
    {
      cat: "systems",
      badge: { en: "GOVERNANCE · LIVE DEMO", id: "TATA KELOLA · LIVE DEMO" },
      title: { en: "ISO/IEC 27001:2022 Annex A Audit Hub", id: "Hub Audit ISO/IEC 27001:2022 & Register Risiko" },
      summary: {
        en: "Annex A security control compliance tracker paired with a live 5x5 Likelihood-by-Impact SVG risk heatmap, evidence logging, and printable audit brief.",
        id: "Pelacak kepatuhan kontrol Annex A ISO 27001 dengan peta risiko 5x5 SVG dinamis, catatan bukti audit, serta ekspor laporan siap cetak."
      },
      tags: ["ISO 27001", "Risk Heatmap", "Audit Report"],
      repo: "https://github.com/E6nola/iso27001-audit-checklist-hub",
      demo: "https://e6nola.github.io/iso27001-audit-checklist-hub/"
    },
    {
      cat: "systems",
      badge: { en: "QA & TESTING · LIVE DEMO", id: "QA & PENGUJIAN · LIVE DEMO" },
      title: { en: "Black-Box EP/BVA & McCabe Complexity Workbench", id: "Workbench QA Black-Box EP/BVA & Kompleksitas McCabe" },
      summary: {
        en: "Generates Boundary Value & Equivalence Partition test suites, computes Cyclomatic Complexity V(G) with SVG flow graphs, and tracks QA execution.",
        id: "Menghasilkan test case Equivalence Partitioning & BVA, menghitung V(G) McCabe dengan flow graph SVG, serta mencatat status eksekusi QA."
      },
      tags: ["EP / BVA", "Cyclomatic V(G)", "QA Matrix"],
      repo: "https://github.com/E6nola/qa-test-matrix-workbench",
      demo: "https://e6nola.github.io/qa-test-matrix-workbench/"
    },
    {
      cat: "systems",
      badge: { en: "ACCOUNTING IS · LIVE DEMO", id: "SIA AKUNTANSI · LIVE DEMO" },
      title: { en: "Double-Entry General Ledger, Trial Balance & Neraca", id: "Sistem Informasi Akuntansi: Jurnal, Buku Besar & Neraca" },
      summary: {
        en: "Accounting IS simulator enforcing Debit = Credit entry validation with live General Ledger T-accounts, Trial Balance, Income Statement, and Balance Sheet.",
        id: "Simulator SIA pencatatan berpasangan (Debit = Kredit) dengan Buku Besar, Neraca Saldo seimbang, Laporan Laba Rugi, dan Neraca otomatis."
      },
      tags: ["Double-Entry", "General Ledger", "Financial Reports"],
      repo: "https://github.com/E6nola/accounting-ledger-neraca-si",
      demo: "https://e6nola.github.io/accounting-ledger-neraca-si/"
    },
    {
      cat: "systems",
      badge: { en: "ITSM · LIVE DEMO", id: "ITSM · LIVE DEMO" },
      title: { en: "ITIL v4 Service Desk, SLA & Change Portal", id: "Portal IT Service Desk ITIL v4, SLA & Manajemen Perubahan" },
      summary: {
        en: "Manages P1–P4 incidents with live SLA countdown trackers, Change Advisory Board risk scoring, ticket lifecycle actions, and SVG SLA charts.",
        id: "Pengelolaan insiden P1–P4 dengan pemantau target SLA, kalkulator risiko Change Advisory Board, pembaruan status tiket, dan grafik SLA SVG."
      },
      tags: ["ITIL v4", "SLA Tracking", "Change Risk"],
      repo: "https://github.com/E6nola/it-service-desk-itsm-board",
      demo: "https://e6nola.github.io/it-service-desk-itsm-board/"
    },
    {
      cat: "systems",
      badge: { en: "BPM · LIVE DEMO", id: "BPM · LIVE DEMO" },
      title: { en: "As-Is vs To-Be & Ishikawa Fishbone Studio", id: "Studio Efisiensi Proses As-Is/To-Be & Diagram Fishbone" },
      summary: {
        en: "Compares manual vs automated cycle times to quantify annual hours saved alongside an interactive 6M Ishikawa Fishbone SVG diagram builder.",
        id: "Membandingkan waktu siklus proses manual vs terotomasi untuk menghitung penghematan jam tahunan serta membangun diagram Fishbone 6M SVG."
      },
      tags: ["As-Is / To-Be", "Ishikawa 6M", "KPI Scorecard"],
      repo: "https://github.com/E6nola/process-kpi-fishbone-mapper",
      demo: "https://e6nola.github.io/process-kpi-fishbone-mapper/"
    },
    {
      cat: "web",
      badge: { en: "RETAIL POS · LIVE DEMO", id: "POS RETAIL · LIVE DEMO" },
      title: { en: "UMKM Point-of-Sale & FIFO Inventory Hub", id: "Sistem Kasir POS UMKM & Valuasi Stok FIFO" },
      summary: {
        en: "Interactive cashier checkout with SKU search, Cash/QRIS settlement, printable receipts, automatic stock deduction, and FIFO inventory movement ledger.",
        id: "Antarmuka kasir interaktif dengan pencarian SKU, pembayaran Tunai/QRIS, struk siap cetak, pemotongan stok otomatis, dan buku mutasi FIFO."
      },
      tags: ["Point of Sale", "FIFO Ledger", "Receipt Print"],
      repo: "https://github.com/E6nola/umkm-pos-inventory-hub",
      demo: "https://e6nola.github.io/umkm-pos-inventory-hub/"
    },
    {
      cat: "web",
      badge: { en: "TREASURY · LIVE DEMO", id: "TREASURY · LIVE DEMO" },
      title: { en: "Executive IDR FX & Treasury Monitor", id: "Monitor Kurs Rupiah & Kalkulator Spread Treasury" },
      summary: {
        en: "Live IDR currency dashboard featuring multi-currency conversion, 30-day SVG trend chart, bank spread/fee estimator, and persistent pinned watchlist.",
        id: "Dashboard nilai tukar Rupiah dengan konversi multi-mata uang, grafik tren 30 hari SVG, kalkulator spread bank, dan watchlist tersimpan."
      },
      tags: ["REST API", "SVG Charts", "LocalStorage"],
      repo: "https://github.com/E6nola/kursrupiah-live",
      demo: "https://e6nola.github.io/kursrupiah-live/"
    },
    {
      cat: "web",
      badge: { en: "CIVIC TECH · LIVE DEMO", id: "CIVIC TECH · LIVE DEMO" },
      title: { en: "Social Aid Distribution & Transparency Portal", id: "Portal Transparansi & Pelacakan Bansos Sembako" },
      summary: {
        en: "Citizen-facing aid portal featuring NIK/district lookup, regional allocation SVG chart, warehouse batch status tracker, and verified receipt reporting.",
        id: "Portal distribusi bantuan publik dengan pencarian NIK/wilayah, grafik alokasi SVG, pelacak batch gudang, dan formulir verifikasi penerimaan."
      },
      tags: ["Civic Portal", "SVG Charts", "Lookup & Audit"],
      repo: "https://github.com/E6nola/portal-bansos-sembako",
      demo: "https://e6nola.github.io/portal-bansos-sembako/"
    },
    {
      cat: "web",
      badge: { en: "HARDWARE UI · LIVE DEMO", id: "HARDWARE UI · LIVE DEMO" },
      title: { en: "Pulsar X2H Interactive Showcase & Grip Fit Tool", id: "Showcase Produk Mouse & Kalkulator Ergonomi Genggaman" },
      summary: {
        en: "Monochrome flagship hardware storefront featuring a hand-size & grip-style fit calculator, 3-mouse spec comparator, and saved configurator drawer.",
        id: "Etalase perangkat keras monokrom dengan kalkulator kecocokan ukuran tangan, komparator spesifikasi 3 mouse kompetitor, dan laci konfigurasi."
      },
      tags: ["Product UI", "Fit Calculator", "Spec Comparator"],
      repo: "https://github.com/E6nola/landing-page-produk-mouse",
      demo: "https://e6nola.github.io/landing-page-produk-mouse/"
    },
    {
      cat: "web",
      badge: { en: "CATALOG · LIVE DEMO", id: "KATALOG · LIVE DEMO" },
      title: { en: "Studio Audio Hardware Catalog & Comparator", id: "Katalog Audio Studio & Komparator Spesifikasi" },
      summary: {
        en: "Faceted audio hardware explorer with price/impedance filters, 3-slot side-by-side comparison modal, and inline SVG frequency-response profiles.",
        id: "Katalog perangkat audio studio dengan filter harga/impedansi, modal perbandingan 3 produk sejajar, serta grafik respons frekuensi SVG."
      },
      tags: ["Faceted Search", "SVG Response", "Comparator"],
      repo: "https://github.com/E6nola/katalog-audio-hardware",
      demo: "https://e6nola.github.io/katalog-audio-hardware/"
    },
    {
      cat: "web",
      badge: { en: "NEWSROOM · LIVE DEMO", id: "PORTAL BERITA · LIVE DEMO" },
      title: { en: "Campus & Tech Multimedia Newsroom", id: "Portal Berita Multimedia Kampus & Teknologi" },
      summary: {
        en: "Swiss broadsheet newsroom with category filters, live search, article reader modal, persisted bookmarks, embedded video playback speed controls, and desk intake.",
        id: "Portal berita editorial dengan filter kategori, pencarian langsung, modal pembaca artikel, bookmark tersimpan, kontrol video, dan form konsultasi."
      },
      tags: ["Editorial Grid", "Reader Modal", "Bookmarks"],
      repo: "https://github.com/E6nola/portal-berita-multimedia",
      demo: "https://e6nola.github.io/portal-berita-multimedia/"
    },
    {
      cat: "web",
      badge: { en: "STOREFRONT · LIVE DEMO", id: "UMKM ORDER · LIVE DEMO" },
      title: { en: "Artisan Kebab Catalog & WhatsApp Checkout", id: "Katalog Kuliner Kebab & Generator Pesanan WhatsApp" },
      summary: {
        en: "Interactive culinary storefront with category/spice filters, item customization modal, persisted shopping cart drawer, and one-click WhatsApp order formatter.",
        id: "Katalog kuliner interaktif dengan filter kategori/pedas, kustomisasi porsi, keranjang belanja persisten, dan pembuat pesan order WhatsApp otomatis."
      },
      tags: ["Custom Order", "Cart Drawer", "WhatsApp API"],
      repo: "https://github.com/E6nola/katalog-kuliner-kebab",
      demo: "https://e6nola.github.io/katalog-kuliner-kebab/"
    },
    {
      cat: "web",
      badge: { en: "PHP 8 MVC · LIVE DEMO", id: "PHP 8 MVC · LIVE DEMO" },
      title: { en: "Library Circulation System (PHP MVC)", id: "Sistem Manajemen Sirkulasi Perpustakaan (MVC)" },
      summary: {
        en: "Native PHP 8 MVC engine paired with an interactive client-side Live Demo featuring ISBN search, borrow/return workflows, overdue fine calc, and SVG loan stats.",
        id: "Aplikasi PHP 8 MVC dilengkapi Live Demo interaktif: pencarian ISBN, alur pinjam/kembali, kalkulator denda keterlambatan, dan grafik sirkulasi SVG."
      },
      tags: ["PHP 8", "MySQL", "MVC Pattern", "Live Demo"],
      repo: "https://github.com/E6nola/perpustakaan-mvc-php",
      demo: "https://e6nola.github.io/perpustakaan-mvc-php/"
    },
    {
      cat: "web",
      badge: { en: "PHP + AJAX · LIVE DEMO", id: "PHP + AJAX · LIVE DEMO" },
      title: { en: "Student Directory Live Search & Export", id: "Portal Data Mahasiswa Live Search & Ekspor" },
      summary: {
        en: "PHP MVC student directory + Dompdf/PhpSpreadsheet backend alongside a live interactive web demo with instant NIM search, GPA filters, and CSV/Print exports.",
        id: "Direktori mahasiswa PHP MVC dengan live search AJAX, filter fakultas/IPK, CRUD tersimpan, serta ekspor CSV/cetak laporan di browser."
      },
      tags: ["PHP", "AJAX", "CSV / Print", "Live Demo"],
      repo: "https://github.com/E6nola/mahasiswa-crud-livesearch",
      demo: "https://e6nola.github.io/mahasiswa-crud-livesearch/"
    },
    {
      cat: "web",
      badge: { en: "PHP PDO · LIVE DEMO", id: "PHP PDO · LIVE DEMO" },
      title: { en: "Office Asset Inventory & Valuation Dashboard", id: "Dashboard Inventaris & Valuasi Aset ATK" },
      summary: {
        en: "PDO inventory tracker with an interactive static demo offering category valuation SVG bars, quick stock adjustments with audit trail, and low-stock alerts.",
        id: "Sistem inventaris PDO dilengkapi demo langsung berisi grafik valuasi per kategori SVG, penyesuaian stok cepat dengan log audit, dan peringatan stok menipis."
      },
      tags: ["PHP", "MySQL PDO", "Valuation SVG", "Live Demo"],
      repo: "https://github.com/E6nola/inventaris-atk-php",
      demo: "https://e6nola.github.io/inventaris-atk-php/"
    },
    {
      cat: "web",
      badge: { en: "PHP CRUD · LIVE DEMO", id: "PHP CRUD · LIVE DEMO" },
      title: { en: "Warehouse Stock & SKU Assets CRUD", id: "Manajemen Stok Gudang & Aset SKU (CRUD)" },
      summary: {
        en: "PHP/MySQL warehouse asset manager with a live browser demo seeded with 20 SKUs, stock-health filters, inline quantity controls, and CSV export.",
        id: "Aplikasi inventaris gudang PHP/MySQL dengan demo interaktif berisi 20 SKU awal, filter kesehatan stok, kontrol kuantitas langsung, dan ekspor CSV."
      },
      tags: ["PHP", "MySQL", "Stock Ledger", "Live Demo"],
      repo: "https://github.com/E6nola/crud-inventaris-dasar",
      demo: "https://e6nola.github.io/crud-inventaris-dasar/"
    },
    {
      cat: "web",
      badge: { en: "KANBAN · LIVE DEMO", id: "KANBAN · LIVE DEMO" },
      title: { en: "Academic Task & Deadline Kanban Tracker", id: "Manajemen Tugas Kuliah (Kanban & Beban SKS)" },
      summary: {
        en: "Student assignment workspace with Kanban + Table view toggle, deadline urgency badges, SVG course workload distribution chart, and CRUD persistence.",
        id: "Aplikasi pelacakan tugas kuliah dengan tampilan Kanban & Tabel, indikator tenggat waktu, grafik beban mata kuliah SVG, dan penyimpanan lokal."
      },
      tags: ["PHP", "Kanban UI", "SVG Chart", "Live Demo"],
      repo: "https://github.com/E6nola/manajemen-tugas-kuliah",
      demo: "https://e6nola.github.io/manajemen-tugas-kuliah/"
    },
    {
      cat: "web",
      badge: { en: "LOGISTICS · LIVE DEMO", id: "LOGISTIK · LIVE DEMO" },
      title: { en: "Multi-Courier Volumetric Shipping Estimator", id: "Kalkulator Tarif & Volumetrik Multi-Kurir" },
      summary: {
        en: "RajaOngkir PHP integration paired with a live tariff comparison studio across JNE, POS, TIKI, SiCepat, and J&T with dimensional weight calculation.",
        id: "Integrasi RajaOngkir PHP disertai demo langsung komparasi ongkir JNE, POS, TIKI, SiCepat, dan J&T lengkap dengan kalkulator berat volumetrik."
      },
      tags: ["PHP", "REST API", "Volumetric Calc", "Live Demo"],
      repo: "https://github.com/E6nola/cek-ongkir-rajaongkir",
      demo: "https://e6nola.github.io/cek-ongkir-rajaongkir/"
    },
    {
      cat: "systems",
      badge: { en: "ENTERPRISE ERP", id: "ERP ENTERPRISE" },
      title: { en: "Legacy-to-ERP Architecture Transformation", id: "Transformasi Arsitektur Legacy ke ERP" },
      summary: {
        en: "Case study integrating fragmented sales, production (MRP/BOM), procurement, and accounting into unified ERP modules.",
        id: "Studi kasus integrasi silo penjualan, produksi (MRP/BOM), pengadaan, dan akuntansi ke dalam modul ERP terpadu."
      },
      tags: ["ERP", "MRP / BOM", "As-Is / To-Be"],
      images: [{ visual: "arch-07-erp-flow", caption: { en: "To-Be Enterprise ERP Process Flow", id: "Alur Proses ERP Terintegrasi (To-Be)" } }]
    },
    {
      cat: "systems",
      badge: { en: "QA & TESTING", id: "QA & PENGUJIAN" },
      title: { en: "E-Commerce Black-Box & White-Box Test Matrix", id: "Matriks Uji Black-Box & White-Box E-Commerce" },
      summary: {
        en: "Structured functional test cases (EP/BVA) paired with Flow Graph and Cyclomatic Complexity basis path coverage.",
        id: "Penyusunan test case Black-Box (EP/BVA) serta analisis Flow Graph & Cyclomatic Complexity White-Box."
      },
      tags: ["Test Matrix", "EP / BVA", "Cyclomatic Complexity"]
    },
    {
      cat: "systems",
      badge: { en: "ANDROID · KOTLIN", id: "ANDROID · KOTLIN" },
      title: { en: "DinusRealm (Android Companion)", id: "DinusRealm (Aplikasi Android)" },
      summary: {
        en: "Kotlin Android utility repository exploring campus workflow helpers and notification actions.",
        id: "Repositori aplikasi Android Kotlin untuk utilitas pengingat jadwal dan alur aktivitas kampus."
      },
      tags: ["Kotlin", "Android"],
      repo: "https://github.com/E6nola/DinusRealm"
    }
  ];

  const TUNNEL_DETAILS = [
    {
      eyebrow: { en: "UML ARCHITECTURE · 01", id: "ARSITEKTUR UML · 01" },
      title: { en: "Use Case Modeling — Custom Order IS", id: "Pemodelan Use Case — SI Pemesanan Kustom" },
      summary: {
        en: "Function: Standardizes manual bespoke ordering into an accountable system specification for Mahar Indah Kudus (SME) so every role boundary, approval rule, and security constraint is clear before database or UI implementation.",
        id: "Fungsi: Menstandarkan alur pemesanan kustom yang sebelumnya manual menjadi spesifikasi sistem terstruktur bagi UMKM Mahar Indah Kudus, agar batas hak akses, validasi order, dan tanggung jawab tiap aktor jelas sebelum tahap coding."
      },
      points: {
        en: [
          "Mapped 5 distinct actors (Customer, Admin, Courier, Production, Owner) and 9 core use cases end-to-end.",
          "Enforced explicit include/extend paths for Digital Invoicing, Payment Verification, Material Audit, and Role-Based Access Control (RBAC).",
          "Eliminated order-status ambiguity between front-office intake, production queues, and courier handover."
        ],
        id: [
          "Memetakan 5 aktor (Customer, Admin, Courier, Production, Owner) dan 9 use case inti secara menyeluruh.",
          "Merancang relasi include/extend untuk penerbitan faktur digital, verifikasi pembayaran, audit stok bahan, serta kontrol akses RBAC.",
          "Menghilangkan kebingungan status pengerjaan antara penerima pesanan, tim produksi, kurir, dan pemilik."
        ]
      },
      tags: ["UML Use Case", "RBAC", "5 Actors · 9 Cases", "Systems Analysis"]
    },
    {
      eyebrow: { en: "DATA AUDIT & RFM · 02", id: "AUDIT DATA & RFM · 02" },
      title: { en: "541,909 → 397,884 Rows · K-Means & Apriori", id: "Audit 541.909 → 397.884 Baris · K-Means & Apriori" },
      summary: {
        en: "Function: Prevents noisy transaction logs from corrupting customer segmentation metrics by auditing and normalizing raw cross-border e-commerce records before running clustering and association-rule models.",
        id: "Fungsi: Mencegah data kotor merusak analisis segmentasi pelanggan dengan mengaudit serta menormalisasi data transaksi e-commerce mentah lintas negara sebelum pemodelan clustering dan market basket dijalankan."
      },
      points: {
        en: [
          "Audited 541,909 UCI Online Retail transactions across 38 markets, removing 24.93% null CustomerIDs and cancelled/return ('C') invoices to yield 397,884 clean rows.",
          "Aggregated clean transactions into 4,275 customer RFM profiles (Recency, Frequency, Monetary) with P99 outlier filtering.",
          "Applied log1p + Z-Score scaling to train K-Means clusters (Champions, Loyal, Regular, At-Risk) and Apriori/FP-Growth bundling rules in Python."
        ],
        id: [
          "Mengaudit 541.909 baris transaksi ritel UCI dari 38 negara, menyaring 24,93% baris tanpa CustomerID dan faktur retur ('C') menjadi 397.884 baris bersih.",
          "Mengagregasi data bersih menjadi 4.275 profil pelanggan RFM dengan penyaringan outlier persentil P99.",
          "Menerapkan transformasi log1p + Z-Score untuk klasterisasi K-Means (Champions, Loyal, Regular, At-Risk) serta aturan bundling Apriori/FP-Growth di Python."
        ]
      },
      tags: ["Python", "Pandas", "RFM", "K-Means", "Apriori / FP-Growth"]
    },
    {
      eyebrow: { en: "PROCESS ARCHITECTURE · 03", id: "ARSITEKTUR PROSES · 03" },
      title: { en: "DFD Level 0 — End-to-End Data Flow", id: "DFD Level 0 — Alur Data & Proses" },
      summary: {
        en: "Function: Traces every data payload moving between external parties, validation processes, and persistent storage so schema design and audit trails stay balanced and complete without orphaned inputs or untracked state updates.",
        id: "Fungsi: Melacak pergerakan setiap data antara entitas eksternal, proses inti, dan penyimpanan data agar desain basis data seimbang serta setiap mutasi stok dan keuangan memiliki jejak audit."
      },
      points: {
        en: [
          "Connected Customer and Owner external entities across 5 balanced core processes (Order, Payment Verify, Production, Inventory, Ledger).",
          "Defined strict read/write boundaries across 3 persistent data stores: D1 Orders, D2 Inventory/Material, and D3 Financial Ledger.",
          "Paired alongside As-Is/To-Be analysis and Fishbone root-cause modeling to expose legacy bottlenecks."
        ],
        id: [
          "Menghubungkan entitas Customer dan Owner melalui 5 proses utama seimbang (Order, Verifikasi Bayar, Produksi, Inventori, Laporan Keuangan).",
          "Menetapkan batasan baca/tulis pada 3 data store utama: D1 Orders, D2 Inventory, dan D3 Ledger.",
          "Dipadukan dengan pemodelan As-Is/To-Be dan diagram Fishbone untuk membedah akar hambatan proses."
        ]
      },
      tags: ["DFD Level 0", "Process Modeling", "3 Data Stores", "ERP Blueprint"]
    },
    {
      eyebrow: { en: "PYTHON SYNC PIPELINE · 04", id: "PIPELINE OTOMASI PYTHON · 04" },
      title: { en: "Multi-Platform Sync & Notification Service", id: "Layanan Sinkronisasi & Notifikasi Multi-Platform" },
      summary: {
        en: "Function: Eliminates repetitive manual checking across academic portals, schedules, and task dashboards by automatically collecting verified updates into personal productivity tools while keeping credentials encrypted locally.",
        id: "Fungsi: Menghilangkan pengecekan manual berulang pada portal kampus, jadwal, dan daftar tugas dengan menyinkronkan pembaruan otomatis ke ruang kerja pribadi serta mengamankan kredensial secara lokal."
      },
      points: {
        en: [
          "Built scheduled Python ingestion workers combining Playwright browser automation and authenticated REST API polling.",
          "Dispatched normalized deliverables and alerts directly to Obsidian Markdown notes, webhook notifications, and Google Calendar.",
          "Secured stored session secrets using native Windows DPAPI encryption with deterministic retry/timeout handling."
        ],
        id: [
          "Membangun worker terjadwal Python yang memadukan otomasi Playwright dan integrasi REST API terautentikasi.",
          "Mengirimkan ringkasan jadwal, tugas, dan notifikasi otomatis ke catatan Obsidian Markdown, webhook, serta Google Calendar.",
          "Melindungi token/kredensial lokal menggunakan enkripsi bawaan Windows DPAPI beserta penanganan timeout yang aman."
        ]
      },
      tags: ["Python", "Playwright", "REST API", "Google Calendar", "DPAPI"]
    },
    {
      eyebrow: { en: "WEB & SQL INTERFACE · 05", id: "ANTARMUKA WEB & SQL · 05" },
      title: { en: "MVC Web Catalog & Live Search UI", id: "Katalog Web MVC & Pencarian Real-Time AJAX" },
      summary: {
        en: "Function: Delivers a clean, maintainable storefront and inventory management app backed by parameterized SQL queries, instant client-side filtering, and one-click operational reporting.",
        id: "Fungsi: Menyediakan aplikasi katalog produk dan manajemen inventori yang rapi serta aman dengan kueri SQL terparameter, filter instan tanpa muat ulang, dan ekspor laporan siap pakai."
      },
      points: {
        en: [
          "Structured request handling with PHP 8 MVC separation (Controllers, Models, Views) and PDO prepared statements.",
          "Implemented asynchronous AJAX faceted search filtering and CSRF token protection across administrative forms.",
          "Added structured XLSX and PDF export pipelines alongside responsive MySQL/SQLite persistence."
        ],
        id: [
          "Memisahkan alur aplikasi menggunakan arsitektur PHP 8 MVC dengan kueri aman PDO prepared statements.",
          "Mengimplementasikan filter kategori & pencarian cepat berbasis AJAX beserta proteksi CSRF pada form administrasi.",
          "Menyediakan ekspor laporan langsung ke format XLSX dan PDF di atas skema MySQL/SQLite terstruktur."
        ]
      },
      tags: ["PHP 8 MVC", "MySQL / SQLite", "AJAX", "CSRF", "XLSX / PDF"]
    },
    {
      eyebrow: { en: "KNOWLEDGE HUB · 06", id: "HUB PENGETAHUAN LOKAL · 06" },
      title: { en: "Unified Knowledge Indexing Hub & API Router", id: "Hub Indeks Pengetahuan SQLite FTS5 & Router API" },
      summary: {
        en: "Function: Enables sub-50ms deterministic retrieval over structured Markdown vaults and unified endpoint routing across multiple local developer tools without external cloud lock-in.",
        id: "Fungsi: Memungkinkan pencarian dokumen Markdown terstruktur di bawah 50ms serta routing antarmuka ke berbagai alat developer secara lokal tanpa ketergantungan cloud eksternal."
      },
      points: {
        en: [
          "Built a local HTTP and MCP gateway indexing Markdown notes into SQLite FTS5 virtual tables.",
          "Combined Porter BM25 relevance scoring with Trigram RRF ranking for accurate sub-50ms local lookup.",
          "Exposed unified REST + MCP endpoints consumed cleanly by Obsidian workflows and local CLI tools."
        ],
        id: [
          "Membangun gateway lokal HTTP & MCP yang mengindeks repositori Markdown ke dalam tabel virtual SQLite FTS5.",
          "Menggabungkan peringkat Porter BM25 dan Trigram RRF untuk pencarian cepat <50ms secara deterministik.",
          "Menyediakan endpoint REST & MCP terpadu untuk menghubungkan arsip Obsidian dan alat CLI lokal."
        ]
      },
      tags: ["Python", "SQLite FTS5", "BM25 + RRF", "HTTP / MCP"]
    },
    {
      eyebrow: { en: "ERP ARCHITECTURE · 07", id: "ARSITEKTUR ERP · 07" },
      title: { en: "Enterprise ERP To-Be Transformation", id: "Transformasi Arsitektur ERP Terintegrasi (To-Be)" },
      summary: {
        en: "Function: Replaces fragmented departmental spreadsheets with an integrated Sales, Production, Procurement, and Accounting pipeline so stock commitments and financial postings stay synchronized in real time.",
        id: "Fungsi: Menggantikan pencatatan spreadsheet antar-divisi yang terpisah dengan alur terintegrasi dari pesanan masuk hingga buku besar akuntansi agar stok dan jurnal selalu sinkron seketika."
      },
      points: {
        en: [
          "Mapped the To-Be flow linking SD (sales intake & stock/capacity check) directly to PP (production orders & MRP/BOM calculation).",
          "Automated MM procurement requisitions when raw materials fall below threshold with live inventory updates.",
          "Connected real-time production progress straight into FI/CO general ledger postings without manual re-entry."
        ],
        id: [
          "Merancang alur To-Be yang menghubungkan modul SD (pesanan & cek kapasitas) ke modul PP (production order & MRP/BOM).",
          "Mengotomatiskan pengajuan pembelian pada modul MM saat stok bahan kurang disertai pembaruan gudang real-time.",
          "Menghubungkan status produksi langsung ke pencatatan jurnal akuntansi FI/CO tanpa input ulang manual."
        ]
      },
      tags: ["Enterprise ERP", "SD · PP · MM · FI/CO", "MRP / BOM", "As-Is / To-Be"]
    },
    {
      eyebrow: { en: "DESKTOP UTILITY · 08", id: "UTILITAS DESKTOP · 08" },
      title: { en: "Cross-Device Hardware Suite (Rust + PyQt6)", id: "Suite Konfigurasi Perangkat Keras (Rust + PyQt6)" },
      summary: {
        en: "Function: Unifies peripheral configuration across multiple USB-HID mice and controllers into one lightweight Windows utility, avoiding heavy vendor suites that drain RAM and startup time.",
        id: "Fungsi: Menyatukan pengaturan berbagai perangkat periferal USB-HID dalam satu aplikasi Windows ringan untuk menggantikan software bawaan vendor yang boros RAM dan lambat saat startup."
      },
      points: {
        en: [
          "Engineered a decoupled Rust Win32 background tray daemon (~4.2 MB footprint) handling low-latency HID communication.",
          "Paired the daemon with a PyQt6 configuration interface managing button remapping, DPI profiles, and lighting.",
          "Verified deterministic hardware synchronization seamlessly across 4 connected desktop peripherals."
        ],
        id: [
          "Membangun daemon latar belakang berbasis Rust Win32 (~4,2 MB memori) untuk komunikasi HID berlatensi rendah.",
          "Memasangkan daemon dengan antarmuka konfigurasi PyQt6 untuk pemetaan tombol, profil sensor DPI, dan pencahayaan.",
          "Diuji berjalan konsisten dan sinkron pada 4 perangkat periferal USB-HID sekaligus."
        ]
      },
      tags: ["Rust Win32", "PyQt6", "USB-HID", "Desktop App"]
    },
    {
      eyebrow: { en: "VENTURE PLAN · 09", id: "RENCANA BISNIS · 09" },
      title: { en: "PawCare — Venture Blueprint & P&L Model (97%)", id: "PawCare — Model Bisnis & Proyeksi Keuangan P&L (97%)" },
      summary: {
        en: "Function: Evaluates commercial feasibility, pricing unit economics, and break-even timelines for a pet-care venture through structured business modeling and multi-period Excel P&L forecasting.",
        id: "Fungsi: Menguji kelayakan komersial, unit ekonomi penetapan harga, dan titik impas (break-even) layanan perawatan hewan melalui model bisnis terstruktur dan proyeksi P&L Excel multi-periode."
      },
      points: {
        en: [
          "Completed the structured Wadhwani Entrepreneurship curriculum at 97% progress with full customer & value-proposition validation.",
          "Built a 12-month Revenue vs OpEx Excel P&L model tracing fixed costs, variable margins, and break-even inflection.",
          "Authored a concise 10-minute investor pitch deck linking service capacity metrics to financial runway."
        ],
        id: [
          "Menyelesaikan program Wadhwani Entrepreneurship (progres 97%) lengkap dengan validasi pasar dan proposisi nilai layanan.",
          "Menyusun model keuangan Excel P&L 12 bulan untuk memetakan rasio pendapatan vs beban operasional dan titik impas.",
          "Menyusun dek presentasi investor berdurasi 10 menit yang menghubungkan kapasitas operasional dengan target finansial."
        ]
      },
      tags: ["Wadhwani 97%", "Excel P&L", "Break-Even Model", "Pitch Deck"]
    },
    {
      eyebrow: { en: "VERIFIED CREDENTIALS · 10", id: "SERTIFIKASI TERVERIFIKASI · 10" },
      title: { en: "8 Specializations · 64 Verified Credentials", id: "8 Spesialisasi · 64 Sertifikat Terverifikasi" },
      summary: {
        en: "Function: Provides verifiable third-party proof of technical depth across Data/BI Analytics, Information Security Auditing, Enterprise Data Systems, and Digital Marketing completed alongside university coursework.",
        id: "Fungsi: Menyediakan bukti terverifikasi lintas disiplin ilmu mulai dari analitika data/BI, audit keamanan sistem informasi, data enterprise, hingga pemasaran digital yang diselesaikan beriringan dengan studi S1."
      },
      points: {
        en: [
          "Completed 8 Specializations + 56 course certificates (64 verified credentials total as of October 2026).",
          "Coverage: Data & BI (35 credentials — IBM BI Analyst, Google Data Analytics, Applied Data Science, UIUC Data Mining) & Security/Audit (16 — CISA, CISSP, ISO Governance).",
          "Completed additional tracks in Digital Marketing (8) and Enterprise Data Systems (5) via IBM, Google, UIUC, Infosec, Packt, and SkillUp."
        ],
        id: [
          "Menyelesaikan total 64 kredensial terverifikasi (8 Spesialisasi + 56 sertifikat kursus per Oktober 2026).",
          "Distribusi kompetensi: Data & BI (35 sertifikat — IBM, Google, UIUC) serta Audit & Keamanan SI (16 sertifikat — CISA, CISSP, Governance).",
          "Dilengkapi jalur Pemasaran Digital (8 sertifikat) dan Enterprise Data (5 sertifikat) dari IBM, Google, UIUC, Infosec, Packt, dan SkillUp."
        ]
      },
      tags: ["64 Credentials", "8 Specializations", "IBM · Google · UIUC", "CISA · CISSP"]
    }
  ];

  let currentLang = "en";
  try {
    const saved = localStorage.getItem("lang");
    if (saved === "en" || saved === "id") currentLang = saved;
  } catch (e) {}

  let userReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  try {
    const savedMotion = localStorage.getItem("motion");
    if (savedMotion) userReducedMotion = savedMotion === "reduced";
  } catch (e) {}
  if (userReducedMotion) {
    document.documentElement.dataset.motion = "reduced";
  }
  const isMotionReduced = () => document.documentElement.dataset.motion === "reduced";

  let currentProjectFilter = "all";
  let showAllProjects = false;
  let currentCertCategory = "all";
  let certQuery = "";

  const COMPACT_LIMIT = 6;
  const certs = Array.isArray(window.PORTFOLIO_CERTIFICATES) ? window.PORTFOLIO_CERTIFICATES : [];

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
  }

  function visualSrc(name, lang) {
    const code = (lang || currentLang) === "id" ? "id" : "en";
    return `assets/visuals/${code}/${name}.webp?v=8`;
  }

  function resolveImageSpec(im, lang) {
    const l = lang || currentLang;
    const cap = typeof im.caption === "object" && im.caption !== null
      ? (im.caption[l] || im.caption.en || "")
      : (im.caption || "");
    const src = im.visual ? visualSrc(im.visual, l) : im.src;
    return { visual: im.visual || "", src, caption: cap };
  }

  function splitElementChars(el) {
    if (!el) return;
    if (!el.dataset.rawHtml) {
      el.dataset.rawHtml = el.innerHTML;
    }
    const rawHtml = el.dataset.rawHtml;
    const plain = el.textContent.replace(/\s+/g, " ").trim();
    el.setAttribute("aria-label", plain);

    const parts = rawHtml.split(/<br\s*\/?>/i);
    el.innerHTML = "";
    parts.forEach((line, li) => {
      if (li > 0) el.appendChild(document.createElement("br"));
      const txt = line.replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
      const words = txt ? txt.split(" ") : [];
      words.forEach((word, wi) => {
        if (wi > 0) el.appendChild(document.createTextNode(" "));
        const wordWrap = document.createElement("span");
        wordWrap.className = "word-wrap";
        wordWrap.style.display = "inline-block";
        wordWrap.style.whiteSpace = "nowrap";
        for (const ch of word) {
          const wrap = document.createElement("span");
          wrap.className = "ch-wrap";
          wrap.setAttribute("aria-hidden", "true");
          const inner = document.createElement("span");
          inner.className = "ch";
          inner.textContent = ch;
          wrap.appendChild(inner);
          wordWrap.appendChild(wrap);
        }
        el.appendChild(wordWrap);
      });
    });
  }

  function splitAllChars() {
    document.querySelectorAll('[data-split="chars"]').forEach((el) => splitElementChars(el));
  }

  function setButtonLabel(btn, text) {
    if (!btn) return;
    const a = btn.querySelector(".lbl-a");
    const b = btn.querySelector(".lbl-b");
    if (a && b) {
      a.textContent = text;
      b.textContent = text;
    } else {
      const span = btn.querySelector("span");
      if (span) span.textContent = text;
      else btn.textContent = text;
    }
  }

  function applyLanguage(lang) {
    currentLang = lang === "id" ? "id" : "en";
    document.documentElement.lang = currentLang;
    try {
      localStorage.setItem("lang", currentLang);
    } catch (e) {}

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (val.includes("<br>")) {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
      if (el.dataset.split === "chars") {
        el.dataset.rawHtml = val;
        splitElementChars(el);
      }
    });

    const searchInput = document.getElementById("cert-search");
    if (searchInput) searchInput.placeholder = t("search.placeholder");

    setButtonLabel(
      document.getElementById("toggle-all-projects"),
      showAllProjects ? t("proj.show_less") : t("proj.show_all")
    );

    const certDrawer = document.getElementById("cert-drawer");
    if (certDrawer) {
      setButtonLabel(
        document.getElementById("toggle-all-certs"),
        certDrawer.hidden ? t("cred.expand") : t("cred.collapse")
      );
    }

    syncMotionToggleButtons();
    renderProjects();
    renderSpecializations();
    renderCertList();
    syncVisualLanguage();
    document.dispatchEvent(new CustomEvent("tunnel:langchange"));
    if (window.Stage && window.Stage.isActive()) {
      window.Stage.refresh();
    } else if (window.ScrollTrigger) {
      window.ScrollTrigger.refresh();
    }
  }

  function syncVisualLanguage() {
    document.querySelectorAll("img[data-visual]").forEach((img) => {
      const vis = img.getAttribute("data-visual");
      if (vis) img.src = visualSrc(vis, currentLang);
    });
    if (activeModalSource && !modal.hidden) {
      if (activeModalSource.kind === "comp") {
        const item = COMPETENCIES[activeModalSource.key];
        if (item) {
          openModal({
            eyebrow: item.eyebrow[currentLang],
            title: item.title[currentLang],
            summary: item.summary[currentLang],
            points: item.points[currentLang],
            tags: item.tags,
            images: item.images,
            links: [],
            source: activeModalSource,
            preserveScroll: true
          });
        }
      } else if (activeModalSource.kind === "proj") {
        openProjectModal(activeModalSource.proj, true);
      } else if (activeModalSource.kind === "tunnel") {
        const card = document.querySelector(`#tunnel .tunnel-card[data-index="${activeModalSource.idx}"]`);
        if (card) document.dispatchEvent(new CustomEvent("tunnel:refreshmodal", { detail: { card } }));
      }
    }
    const lb = document.getElementById("image-lightbox");
    if (lb && !lb.hidden) {
      renderLightbox();
    }
  }

  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    const footerBtn = document.getElementById("toggle-all-projects");
    if (!grid) return;

    const filtered = currentProjectFilter === "all"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.cat === currentProjectFilter);

    const visible = showAllProjects ? filtered : filtered.slice(0, COMPACT_LIMIT);
    grid.innerHTML = "";

    visible.forEach((proj) => {
      const card = document.createElement("article");
      card.className = "proj-card";

      const top = document.createElement("div");
      const badge = document.createElement("span");
      badge.className = "proj-cat";
      badge.textContent = proj.badge[currentLang] || proj.badge.en;

      const h3 = document.createElement("h3");
      h3.textContent = proj.title[currentLang] || proj.title.en;

      const p = document.createElement("p");
      p.textContent = proj.summary[currentLang] || proj.summary.en;

      top.append(badge, h3, p);

      const bottom = document.createElement("div");
      const tags = document.createElement("div");
      tags.className = "proj-tags";
      proj.tags.forEach((tg) => {
        const s = document.createElement("span");
        s.className = "proj-tag";
        s.textContent = tg;
        tags.appendChild(s);
      });

      const links = document.createElement("div");
      links.className = "proj-links";

      if (proj.points || proj.images) {
        const detBtn = document.createElement("button");
        detBtn.type = "button";
        detBtn.className = "proj-link";
        detBtn.textContent = t("btn.details");
        detBtn.addEventListener("click", () => openProjectModal(proj));
        links.appendChild(detBtn);
      }
      if (proj.repo) {
        const aRepo = document.createElement("a");
        aRepo.className = "proj-link";
        aRepo.href = proj.repo;
        aRepo.target = "_blank";
        aRepo.rel = "noopener";
        aRepo.textContent = t("btn.repo");
        links.appendChild(aRepo);
      }
      if (proj.demo) {
        const aDemo = document.createElement("a");
        aDemo.className = "proj-link";
        aDemo.href = proj.demo;
        aDemo.target = "_blank";
        aDemo.rel = "noopener";
        aDemo.textContent = t("btn.demo");
        links.appendChild(aDemo);
      }

      bottom.append(tags);
      if (links.childElementCount > 0) bottom.append(links);
      card.append(top, bottom);
      grid.appendChild(card);
    });

    if (footerBtn) {
      footerBtn.hidden = filtered.length <= COMPACT_LIMIT;
      setButtonLabel(footerBtn, showAllProjects ? t("proj.show_less") : t("proj.show_all"));
    }
  }

  function renderSpecializations() {
    const wrap = document.getElementById("spec-grid");
    if (!wrap) return;
    const specs = certs.filter((c) => c.type === "Spesialisasi");
    wrap.innerHTML = "";
    specs.forEach((sp) => {
      const el = document.createElement("article");
      el.className = "spec-card";
      const h3 = document.createElement("h3");
      h3.textContent = sp.title;
      const meta = document.createElement("div");
      meta.className = "spec-meta";
      const iss = document.createElement("span");
      iss.textContent = sp.issuer;
      const a = document.createElement("a");
      a.href = sp.url;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = t("btn.verify");
      meta.append(iss, a);
      el.append(h3, meta);
      wrap.appendChild(el);
    });
  }

  function renderCertList() {
    const list = document.getElementById("cert-list");
    if (!list) return;
    const q = certQuery.trim().toLowerCase();
    const filtered = certs.filter((c) => {
      const catOk = currentCertCategory === "all" || c.category === currentCertCategory;
      const qOk = !q || c.title.toLowerCase().includes(q) || c.issuer.toLowerCase().includes(q);
      return catOk && qOk;
    });

    list.innerHTML = "";
    filtered.forEach((c) => {
      const row = document.createElement("div");
      row.className = "cert-row";
      const info = document.createElement("div");
      const strong = document.createElement("strong");
      strong.textContent = c.title;
      const small = document.createElement("small");
      small.textContent = `${c.issuer} · ${c.date}`;
      info.append(strong, small);

      const a = document.createElement("a");
      a.href = c.url;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = t("btn.verify");

      row.append(info, a);
      list.appendChild(row);
    });
  }

  const modal = document.getElementById("detail-modal");
  let activeModalSource = null;

  function openModal({ eyebrow, title, summary, points, tags, images, links, mediaFirst, peekIndex, source, preserveScroll }) {
    activeModalSource = source || null;
    const modalBox = modal.querySelector(".detail-modal-box");
    if (modalBox) {
      modalBox.classList.toggle("is-media-first", Boolean(mediaFirst));
      if (!preserveScroll) modalBox.scrollTop = 0;
    }
    document.getElementById("modal-eyebrow").textContent = eyebrow;
    document.getElementById("modal-title").textContent = title;
    document.getElementById("modal-summary").textContent = summary;

    const ul = document.getElementById("modal-points");
    ul.innerHTML = "";
    (points || []).forEach((pt) => {
      const li = document.createElement("li");
      li.textContent = pt;
      ul.appendChild(li);
    });
    ul.hidden = !points || points.length === 0;

    const tagBox = document.getElementById("modal-tags");
    tagBox.innerHTML = "";
    (tags || []).forEach((tg) => {
      const s = document.createElement("span");
      s.className = "proj-tag";
      s.textContent = tg;
      tagBox.appendChild(s);
    });

    const gal = document.getElementById("modal-gallery");
    gal.innerHTML = "";
    gal.classList.remove("is-peek");
    const galleryItems = images || [];
    const isPeek = typeof peekIndex === "number" && galleryItems.length > 1;
    let cur = isPeek ? Math.max(0, Math.min(galleryItems.length - 1, peekIndex)) : 0;
    const slides = [];
    const buildFig = (im, imgIdx) => {
      const resolved = resolveImageSpec(im, currentLang);
      const fig = document.createElement("figure");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "modal-gal-trigger";
      btn.setAttribute("aria-label", "Enlarge " + (resolved.caption || title || "image"));
      const img = document.createElement("img");
      img.src = resolved.src;
      if (resolved.visual) img.setAttribute("data-visual", resolved.visual);
      img.alt = resolved.caption || title || "";
      btn.appendChild(img);
      btn.addEventListener("click", () => {
        if (isPeek && cur !== imgIdx) {
          cur = imgIdx;
          syncPeek();
          return;
        }
        openLightbox(galleryItems, imgIdx);
      });
      const cap = document.createElement("figcaption");
      cap.textContent = resolved.caption || "";
      fig.append(btn, cap);
      return fig;
    };
    let peekWrap, prevBtn, nextBtn;
    const syncPeek = () => {
      if (!peekWrap) return;
      peekWrap.setAttribute("data-peek-pos", String(cur));
      slides.forEach((s, i) => s.classList.toggle("is-active", i === cur));
      prevBtn.hidden = cur === 0;
      nextBtn.hidden = cur === galleryItems.length - 1;
    };
    if (isPeek) {
      gal.classList.add("is-peek");
      peekWrap = document.createElement("div");
      peekWrap.className = "modal-peek";
      const track = document.createElement("div");
      track.className = "modal-peek-track";
      galleryItems.forEach((im, imgIdx) => {
        const fig = buildFig(im, imgIdx);
        fig.className = "modal-peek-slide";
        slides.push(fig);
        track.appendChild(fig);
      });
      prevBtn = document.createElement("button");
      prevBtn.type = "button";
      prevBtn.className = "modal-peek-btn is-prev";
      prevBtn.setAttribute("aria-label", "Previous visual");
      prevBtn.textContent = "\u2190";
      prevBtn.addEventListener("click", () => { cur = Math.max(0, cur - 1); syncPeek(); });
      nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.className = "modal-peek-btn is-next";
      nextBtn.setAttribute("aria-label", "Next visual");
      nextBtn.textContent = "\u2192";
      nextBtn.addEventListener("click", () => { cur = Math.min(galleryItems.length - 1, cur + 1); syncPeek(); });
      peekWrap.append(track, prevBtn, nextBtn);
      gal.appendChild(peekWrap);
      syncPeek();
    } else {
      galleryItems.forEach((im, imgIdx) => gal.appendChild(buildFig(im, imgIdx)));
    }
    gal.hidden = galleryItems.length === 0;

    const lnk = document.getElementById("modal-links");
    lnk.innerHTML = "";
    (links || []).forEach((l) => {
      const a = document.createElement("a");
      a.className = "pill-btn pill-btn--outline-dark";
      a.href = l.href;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = l.label;
      lnk.appendChild(a);
    });

    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
  }

  let lightboxImages = [];
  let lightboxIdx = 0;

  function renderLightbox() {
    const imgEl = document.getElementById("lightbox-img");
    const capEl = document.getElementById("lightbox-caption");
    const counterEl = document.getElementById("lightbox-counter");
    const prevEl = document.getElementById("lightbox-prev");
    const nextEl = document.getElementById("lightbox-next");
    const item = lightboxImages[lightboxIdx];
    if (!item || !imgEl) return;
    const resolved = resolveImageSpec(item, currentLang);
    imgEl.src = resolved.src;
    if (resolved.visual) imgEl.setAttribute("data-visual", resolved.visual);
    imgEl.alt = resolved.caption || "";
    if (capEl) capEl.textContent = resolved.caption || "";
    const multi = lightboxImages.length > 1;
    if (counterEl) {
      counterEl.textContent = multi ? String(lightboxIdx + 1) + " / " + String(lightboxImages.length) : "";
    }
    if (prevEl) prevEl.hidden = !multi;
    if (nextEl) nextEl.hidden = !multi;
  }

  function openLightbox(images, startIdx) {
    const lb = document.getElementById("image-lightbox");
    if (!lb || !images || !images.length) return;
    lightboxImages = images;
    lightboxIdx = Math.max(0, Math.min(images.length - 1, startIdx || 0));
    renderLightbox();
    lb.hidden = false;
    lb.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    const lb = document.getElementById("image-lightbox");
    if (!lb) return;
    lb.hidden = true;
    lb.setAttribute("aria-hidden", "true");
  }

  function closeModal() {
    closeLightbox();
    activeModalSource = null;
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
  }

  function openProjectModal(proj, preserveScroll) {
    const links = [];
    if (proj.repo) links.push({ href: proj.repo, label: t("btn.repo") });
    if (proj.demo) links.push({ href: proj.demo, label: t("btn.demo") });
    openModal({
      eyebrow: proj.badge[currentLang] || proj.badge.en,
      title: proj.title[currentLang] || proj.title.en,
      summary: proj.summary[currentLang] || proj.summary.en,
      points: proj.points ? (proj.points[currentLang] || proj.points.en) : [],
      tags: proj.tags,
      images: proj.images || [],
      links,
      source: { kind: "proj", proj },
      preserveScroll
    });
  }

  let lenisInstance = null;
  let mobileTickerFn = null;
  let mobileTriggers = [];

  function updateMobileFloatingCta() {
    if (window.Stage && window.Stage.isActive()) return;
    const cta = document.getElementById("floating-cta");
    if (!cta) return;
    const sy = window.scrollY || window.pageYOffset || 0;
    cta.classList.toggle("is-collapsed", sy > 200);
    const footer = document.getElementById("site-footer");
    if (footer) {
      cta.classList.toggle("is-hidden", footer.getBoundingClientRect().top < window.innerHeight * 0.85);
    }
  }

  function destroyMobileScroll() {
    window.removeEventListener("scroll", updateMobileFloatingCta);
    if (mobileTickerFn && window.gsap) {
      window.gsap.ticker.remove(mobileTickerFn);
      mobileTickerFn = null;
    }
    if (lenisInstance) {
      lenisInstance.destroy();
      lenisInstance = null;
    }
    mobileTriggers.forEach((st) => st.kill && st.kill());
    mobileTriggers = [];
    if (window.gsap) {
      window.gsap.set("[data-reveal]", { clearProps: "all" });
    }
  }

  function syncMotionToggleButtons() {
    const reduced = isMotionReduced();
    const text = reduced ? t("motion.off") : t("motion.on");
    document.querySelectorAll(".motion-toggle-btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(reduced));
      btn.classList.toggle("is-static", reduced);
      setButtonLabel(btn, text);
    });
  }

  function initMobileScroll() {
    if (isMotionReduced() || (window.Stage && window.Stage.isActive())) return;
    destroyMobileScroll();

    if (typeof window.Lenis !== "undefined" && typeof window.gsap !== "undefined") {
      lenisInstance = new window.Lenis({
        duration: 1.2,
        easing: (x) => Math.min(1, 1.001 - Math.pow(2, -10 * x)),
        smoothWheel: true
      });
      if (window.ScrollTrigger) {
        lenisInstance.on("scroll", window.ScrollTrigger.update);
      }
      lenisInstance.on("scroll", updateMobileFloatingCta);
      mobileTickerFn = (time) => lenisInstance.raf(time * 1000);
      window.gsap.ticker.add(mobileTickerFn);
      window.gsap.ticker.lagSmoothing(0);
    } else {
      window.addEventListener("scroll", updateMobileFloatingCta, { passive: true });
    }

    if (typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined") {
      window.gsap.registerPlugin(window.ScrollTrigger);
      const revealEls = Array.from(document.querySelectorAll("[data-reveal]"));
      const revealNow = () => {
        const thresh = window.innerHeight * 0.96;
        const hit = revealEls.filter((el) => el.dataset.revealed !== "1" && el.getBoundingClientRect().top <= thresh);
        if (hit.length) {
          hit.forEach((el) => { el.dataset.revealed = "1"; });
          window.gsap.to(hit, { opacity: 1, y: 0, duration: 0.55, stagger: 0.06, ease: "power2.out", clearProps: "transform" });
        }
      };

      revealEls.forEach((el) => {
        el.dataset.revealed = "0";
        window.gsap.set(el, { opacity: 0.25, y: 24 });
      });

      const batchReveal = (batch) => {
        const pending = batch.filter((el) => el.dataset.revealed !== "1");
        if (!pending.length) return;
        pending.forEach((el) => { el.dataset.revealed = "1"; });
        window.gsap.to(pending, { opacity: 1, y: 0, duration: 0.38, stagger: 0.05, ease: "power2.out", clearProps: "transform" });
      };

      const created = window.ScrollTrigger.batch("[data-reveal]", {
        start: "top 98%",
        end: "bottom 2%",
        onEnter: batchReveal,
        onEnterBack: batchReveal
      });
      if (Array.isArray(created)) mobileTriggers = created;
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          const hit = entries.filter((e) => e.isIntersecting).map((e) => e.target);
          if (hit.length) batchReveal(hit);
        }, { rootMargin: "180px 0px" });
        revealEls.forEach((el) => io.observe(el));
      }
      window.addEventListener("scroll", revealNow, { passive: true });
      if (lenisInstance) lenisInstance.on("scroll", revealNow);
      window.ScrollTrigger.refresh();
      revealNow();
    }
    updateMobileFloatingCta();
  }

  function revealHeroChars() {
    if (typeof window.gsap === "undefined") return;
    const chars = document.querySelectorAll(".hero-title .ch");
    if (!chars.length) return;
    window.gsap.to(chars, {
      yPercent: 0,
      duration: 0.4,
      stagger: 0.018,
      ease: "power3.out",
      clearProps: "transform"
    });
  }

  function runPreloader(onDone) {
    const preloader = document.getElementById("preloader");
    const reduced = isMotionReduced();
    let seen = false;
    try {
      seen = sessionStorage.getItem("sh_intro") === "1";
    } catch (e) {}

    if (!preloader || reduced || seen || typeof window.gsap === "undefined") {
      if (preloader) preloader.remove();
      document.body.classList.remove("is-preloading");
      if (onDone) onDone(false);
      return;
    }

    document.body.classList.add("is-preloading");
    const grid = document.getElementById("pl-grid");
    if (grid && !grid.children.length) {
      for (let i = 0; i < 28; i++) {
        const tile = document.createElement("span");
        tile.className = "pl-tile";
        grid.appendChild(tile);
      }
    }

    window.gsap.set(".hero-title .ch", { yPercent: 100 });
    const tiles = Array.from(document.querySelectorAll("#preloader .pl-tile, #preloader .pl-monogram"));
    const tl = window.gsap.timeline({
      onComplete: () => {
        try {
          sessionStorage.setItem("sh_intro", "1");
        } catch (e) {}
        preloader.remove();
        document.body.classList.remove("is-preloading");
        revealHeroChars();
        if (onDone) onDone(true);
      }
    });

    tl.to("#preloader .pl-monogram", {
      clipPath: "inset(0% 0 0 0)",
      duration: 0.42,
      ease: "power2.out"
    }, 0);

    tl.to(tiles, {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
      duration: 0.35,
      stagger: { amount: 0.4, from: "random" },
      ease: "power2.inOut"
    }, 0.5);
  }

  function initScrollArchitecture() {
    document.addEventListener("stage:modechange", (e) => {
      if (e.detail && e.detail.active) {
        destroyMobileScroll();
      } else if (!isMotionReduced()) {
        initMobileScroll();
      } else {
        destroyMobileScroll();
      }
    });

    if (isMotionReduced()) {
      if (window.Stage) window.Stage.destroy();
      destroyMobileScroll();
      return;
    }

    if (window.Stage && window.matchMedia("(min-width: 1024px)").matches) {
      window.Stage.init();
    } else {
      initMobileScroll();
    }
  }

  function navigateToSection(id) {
    const chaptersMenu = document.getElementById("chapters-menu");
    const chaptersBtn = document.getElementById("chapters-toggle");
    if (chaptersMenu) chaptersMenu.hidden = true;
    if (chaptersBtn) chaptersBtn.setAttribute("aria-expanded", "false");

    const drawer = document.getElementById("menu-drawer");
    const menuBtn = document.getElementById("menu-toggle");
    if (drawer) {
      drawer.hidden = true;
      drawer.setAttribute("aria-hidden", "true");
    }
    if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");

    if (window.Stage && window.Stage.isActive()) {
      window.Stage.goTo(id);
      return;
    }

    const target = document.getElementById(id);
    if (!target) return;
    if (lenisInstance) {
      lenisInstance.scrollTo(target);
    } else {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function bindUI() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
    });

    document.querySelectorAll(".motion-toggle-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextReduced = !isMotionReduced();
        if (window.Stage && typeof window.Stage.setReducedMotion === "function") {
          window.Stage.setReducedMotion(nextReduced);
        } else {
          if (nextReduced) document.documentElement.dataset.motion = "reduced";
          else delete document.documentElement.dataset.motion;
          try {
            localStorage.setItem("motion", nextReduced ? "reduced" : "full");
          } catch (e) {}
        }
        syncMotionToggleButtons();
        if (nextReduced) {
          destroyMobileScroll();
        } else if (!window.Stage || !window.Stage.isActive()) {
          initMobileScroll();
        }
      });
    });

    const chaptersToggle = document.getElementById("chapters-toggle");
    const chaptersMenu = document.getElementById("chapters-menu");
    if (chaptersToggle && chaptersMenu) {
      chaptersToggle.addEventListener("click", () => {
        const next = chaptersMenu.hidden;
        chaptersMenu.hidden = !next;
        chaptersToggle.setAttribute("aria-expanded", String(next));
      });
    }

    const menuToggle = document.getElementById("menu-toggle");
    const menuDrawer = document.getElementById("menu-drawer");
    const drawerClose = document.getElementById("drawer-close");
    if (menuToggle && menuDrawer) {
      menuToggle.addEventListener("click", () => {
        menuDrawer.hidden = false;
        menuDrawer.setAttribute("aria-hidden", "false");
        menuToggle.setAttribute("aria-expanded", "true");
      });
    }
    if (drawerClose && menuDrawer && menuToggle) {
      drawerClose.addEventListener("click", () => {
        menuDrawer.hidden = true;
        menuDrawer.setAttribute("aria-hidden", "true");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    }

    document.querySelectorAll("[data-chapter]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        navigateToSection(el.getAttribute("data-chapter"));
      });
    });

    document.querySelectorAll("#comp-cards .comp-card").forEach((card) => {
      card.addEventListener("click", () => {
        const item = COMPETENCIES[card.dataset.comp];
        if (!item) return;
        openModal({
          eyebrow: item.eyebrow[currentLang],
          title: item.title[currentLang],
          summary: item.summary[currentLang],
          points: item.points[currentLang],
          tags: item.tags,
          images: item.images,
          links: [],
          source: { kind: "comp", key: card.dataset.comp }
        });
      });
    });

    document.querySelectorAll("#project-filters .filter-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentProjectFilter = btn.dataset.filter;
        document.querySelectorAll("#project-filters .filter-chip").forEach((b) => b.classList.toggle("is-active", b === btn));
        renderProjects();
        if (window.Stage && window.Stage.isActive()) window.Stage.refresh();
        else if (window.ScrollTrigger) window.ScrollTrigger.refresh();
      });
    });

    const toggleAllProjBtn = document.getElementById("toggle-all-projects");
    if (toggleAllProjBtn) {
      toggleAllProjBtn.addEventListener("click", () => {
        showAllProjects = !showAllProjects;
        renderProjects();
        setButtonLabel(toggleAllProjBtn, showAllProjects ? t("proj.show_less") : t("proj.show_all"));
        if (window.Stage && window.Stage.isActive()) window.Stage.refresh();
        else if (window.ScrollTrigger) window.ScrollTrigger.refresh();
      });
    }

    const toggleAllCertsBtn = document.getElementById("toggle-all-certs");
    const certDrawer = document.getElementById("cert-drawer");
    if (toggleAllCertsBtn && certDrawer) {
      toggleAllCertsBtn.addEventListener("click", () => {
        const opening = certDrawer.hidden;
        certDrawer.hidden = !opening;
        toggleAllCertsBtn.setAttribute("aria-expanded", String(opening));
        setButtonLabel(toggleAllCertsBtn, opening ? t("cred.collapse") : t("cred.expand"));
        if (window.Stage && window.Stage.isActive()) window.Stage.refresh();
        else if (window.ScrollTrigger) window.ScrollTrigger.refresh();
      });
    }

    document.querySelectorAll("#cert-filters .filter-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentCertCategory = btn.dataset.cat;
        document.querySelectorAll("#cert-filters .filter-chip").forEach((b) => b.classList.toggle("is-active", b === btn));
        renderCertList();
      });
    });

    const certSearch = document.getElementById("cert-search");
    if (certSearch) {
      certSearch.addEventListener("input", () => {
        certQuery = certSearch.value;
        renderCertList();
      });
    }

    document.getElementById("modal-close")?.addEventListener("click", closeModal);
    document.getElementById("modal-backdrop")?.addEventListener("click", closeModal);
    document.getElementById("lightbox-close")?.addEventListener("click", closeLightbox);
    document.getElementById("lightbox-backdrop")?.addEventListener("click", closeLightbox);
    document.getElementById("lightbox-prev")?.addEventListener("click", () => {
      if (lightboxImages.length <= 1) return;
      lightboxIdx = (lightboxIdx - 1 + lightboxImages.length) % lightboxImages.length;
      renderLightbox();
    });
    document.getElementById("lightbox-next")?.addEventListener("click", () => {
      if (lightboxImages.length <= 1) return;
      lightboxIdx = (lightboxIdx + 1) % lightboxImages.length;
      renderLightbox();
    });
    document.addEventListener("keydown", (e) => {
      const lb = document.getElementById("image-lightbox");
      if (lb && !lb.hidden) {
        if (e.key === "Escape") {
          e.preventDefault();
          closeLightbox();
          return;
        }
        if ((e.key === "ArrowLeft" || e.key === "ArrowRight") && lightboxImages.length > 1) {
          e.preventDefault();
          const dir = e.key === "ArrowLeft" ? -1 : 1;
          lightboxIdx = (lightboxIdx + dir + lightboxImages.length) % lightboxImages.length;
          renderLightbox();
          return;
        }
      }
      if (e.key === "Escape") {
        if (!modal.hidden) closeModal();
        if (menuDrawer && !menuDrawer.hidden) {
          menuDrawer.hidden = true;
          menuDrawer.setAttribute("aria-hidden", "true");
        }
        if (chaptersMenu && !chaptersMenu.hidden) chaptersMenu.hidden = true;
      }
    });
  }

  function initTunnelGallery() {
    const tunnelInner = document.getElementById("tunnel-inner");
    const cards = Array.from(document.querySelectorAll("#tunnel .tunnel-card"));
    if (!tunnelInner || !cards.length) return;

    const capEyebrow = document.getElementById("tunnel-caption-eyebrow");
    const capTitle = document.getElementById("tunnel-caption-title");
    const dotsWrap = document.getElementById("tunnel-dots");

    const n = cards.length;
    let targetPos = 0;
    let currentPos = 0;
    let activeIdx = 0;
    let wheelAccum = 0;
    let lastWheelAt = 0;
    let wheelCooldownUntil = 0;
    let isDragging = false;
    let dragPointerId = null;
    let dragStartX = 0;
    let dragStartPos = 0;
    let dragMoved = false;
    let tickerAttached = false;

    const wrapIndex = (idx) => ((Math.round(idx) % n) + n) % n;

    function shortestDelta(from, to) {
      let d = ((to - wrapIndex(from)) % n + n + n / 2) % n - n / 2;
      if (d === -n / 2) d = n / 2;
      return d;
    }

    function isUiOverlayOpen() {
      if (document.body.classList.contains("is-preloading")) return true;
      const dModal = document.getElementById("detail-modal") || document.getElementById("modal");
      if (dModal && !dModal.hidden) return true;
      const drawer = document.getElementById("menu-drawer");
      if (drawer && !drawer.hidden) return true;
      return false;
    }

    function openCardModal(card, preserveScroll) {
      const idx = Number(card.dataset.index);
      const detail = TUNNEL_DETAILS[idx];
      const imgEl = card.querySelector("img");
      const thumbName = imgEl ? imgEl.getAttribute("data-visual") : "";
      const detailName = imgEl ? imgEl.getAttribute("data-detail-visual") : "";
      const visualName = detailName || thumbName;
      const title = detail
        ? (detail.title[currentLang] || detail.title.en)
        : (card.dataset.title || card.querySelector("strong")?.textContent || "");
      const desc = detail
        ? (detail.summary[currentLang] || detail.summary.en)
        : (card.dataset.desc || card.querySelector("p")?.textContent || "");
      const eyebrow = detail
        ? (detail.eyebrow[currentLang] || detail.eyebrow.en)
        : (card.dataset.eyebrow || "VISUAL ARCHIVE");
      const points = detail ? (detail.points[currentLang] || detail.points.en || []) : [];
      const tags = detail ? (detail.tags || []) : [];
      const capObj = detail ? detail.title : { en: title, id: title };
      const imgList = (thumbName && detailName && thumbName !== detailName)
        ? [
            { visual: thumbName, caption: { en: "Thumbnail — " + capObj.en, id: "Thumbnail — " + capObj.id } },
            { visual: detailName, caption: capObj }
          ]
        : visualName
          ? [{ visual: visualName, caption: capObj }]
          : (imgEl ? [{ src: imgEl.getAttribute("src"), caption: title }] : []);
      openModal({
        eyebrow,
        title,
        summary: desc,
        points,
        tags,
        images: imgList,
        links: [],
        mediaFirst: true,
        peekIndex: imgList.length > 1 ? 1 : undefined,
        source: { kind: "tunnel", idx },
        preserveScroll
      });
    }

    function syncCardsLocale() {
      cards.forEach((card) => {
        const idx = Number(card.dataset.index);
        const detail = TUNNEL_DETAILS[idx];
        if (!detail) return;
        const metaSpan = card.querySelector(".tunnel-card-meta span");
        const metaStrong = card.querySelector(".tunnel-card-meta strong");
        const metaP = card.querySelector(".tunnel-card-meta p");
        const eyebrow = detail.eyebrow[currentLang] || detail.eyebrow.en;
        const title = detail.title[currentLang] || detail.title.en;
        const summary = detail.summary[currentLang] || detail.summary.en;
        card.dataset.eyebrow = eyebrow;
        card.dataset.title = title;
        card.dataset.desc = summary;
        if (metaSpan) metaSpan.textContent = eyebrow;
        if (metaStrong) metaStrong.textContent = title;
        if (metaP) metaP.textContent = summary.replace(/^(Function|Fungsi):\s*/i, "");
      });
    }

    function syncHud() {
      const idx = wrapIndex(targetPos);
      activeIdx = idx;
      const cur = cards[idx];
      const detail = TUNNEL_DETAILS[idx];
      if (capEyebrow) {
        capEyebrow.textContent = detail
          ? (detail.eyebrow[currentLang] || detail.eyebrow.en)
          : (cur ? (cur.dataset.eyebrow || "") : "");
      }
      if (capTitle) {
        capTitle.textContent = detail
          ? (detail.title[currentLang] || detail.title.en)
          : (cur ? (cur.dataset.title || "") : "");
      }
      if (dotsWrap) {
        dotsWrap.querySelectorAll(".tunnel-dot").forEach((d, i) => {
          d.classList.toggle("is-active", i === idx);
        });
      }
    }

    function renderTunnelFrame(pos) {
      const isStageMode = Boolean(window.Stage && window.Stage.isActive());
      const centerIdx = wrapIndex(pos);
      cards.forEach((card, i) => {
        card.classList.toggle("is-center", i === centerIdx);
        if (!isStageMode) {
          card.style.transform = "";
          card.style.opacity = "";
          card.style.zIndex = "";
          card.style.pointerEvents = "";
          delete card.dataset.dist;
          return;
        }

        const d = ((i - pos) % n + n + n / 2) % n - n / 2;
        const absD = Math.abs(d);
        const sign = d < 0 ? -1 : 1;
        card.dataset.dist = absD.toFixed(2);

        if (absD <= 2.65) {
          const xPct = d * 68 - sign * Math.max(0, absD - 1) * 14;
          const yPx = Math.pow(absD, 1.35) * 7;
          const zPx = -175 * absD;
          const scale = Math.max(0.52, 1 - absD * 0.18);
          const rotY = Math.max(-32, Math.min(32, -18 * d));
          const opacity = absD <= 1 ? 1 - absD * 0.30 : Math.max(0, 0.70 - (absD - 1) * 0.44);
          card.style.transform =
            "translate(-50%, -50%) translate3d(" +
            xPct.toFixed(2) +
            "%, " +
            yPx.toFixed(2) +
            "px, " +
            zPx.toFixed(2) +
            "px) scale(" +
            scale.toFixed(4) +
            ") rotateY(" +
            rotY.toFixed(2) +
            "deg)";
          card.style.opacity = opacity.toFixed(3);
          card.style.zIndex = String(Math.round(30 - absD * 10));
          card.style.pointerEvents = absD < 2.2 ? "auto" : "none";
        } else {
          card.style.transform = "translate(-50%, -50%) translate3d(0px, 0px, -540px) scale(0.5)";
          card.style.opacity = "0";
          card.style.zIndex = "1";
          card.style.pointerEvents = "none";
        }
      });
    }

    function stepBy(deltaSteps) {
      targetPos = Math.round(targetPos) + deltaSteps;
      syncHud();
      if (!window.gsap) {
        currentPos = targetPos;
        renderTunnelFrame(currentPos);
      }
    }

    function goToNearest(idx) {
      targetPos = Math.round(targetPos) + shortestDelta(targetPos, idx);
      syncHud();
      if (!window.gsap) {
        currentPos = targetPos;
        renderTunnelFrame(currentPos);
      }
    }

    if (dotsWrap) {
      dotsWrap.innerHTML = "";
      cards.forEach((_card, i) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "tunnel-dot" + (i === 0 ? " is-active" : "");
        dot.setAttribute("aria-label", "Visual " + String(i + 1));
        dot.addEventListener("click", () => goToNearest(i));
        dotsWrap.appendChild(dot);
      });
    }

    if (window.gsap && !tickerAttached) {
      tickerAttached = true;
      window.gsap.ticker.add((_time, deltaMs) => {
        const isStageMode = Boolean(window.Stage && window.Stage.isActive());
        if (!isStageMode) {
          if (currentPos !== targetPos) {
            currentPos = targetPos;
            renderTunnelFrame(currentPos);
          }
          return;
        }
        const diff = targetPos - currentPos;
        if (Math.abs(diff) < 0.0008) {
          if (currentPos !== targetPos) {
            currentPos = targetPos;
            renderTunnelFrame(currentPos);
          }
          return;
        }
        const dt = Math.min(0.05, Math.max(0.001, (deltaMs || 16.67) / 1000));
        currentPos += diff * (1 - Math.pow(1 - 0.14, dt * 60));
        renderTunnelFrame(currentPos);
      });
    }

    tunnelInner.addEventListener(
      "wheel",
      (e) => {
        const isStageMode = Boolean(window.Stage && window.Stage.isActive());
        if (!isStageMode || isUiOverlayOpen()) return;
        e.preventDefault();
        e.stopPropagation();

        let delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        if (e.deltaMode === 1) delta *= 24;
        else if (e.deltaMode === 2) delta *= 300;
        if (!delta) return;

        const now = performance.now();
        if (now - lastWheelAt > 180) wheelAccum = 0;
        lastWheelAt = now;
        wheelAccum += delta;

        if (Math.abs(wheelAccum) >= 32 && now >= wheelCooldownUntil) {
          const dir = wheelAccum > 0 ? 1 : -1;
          wheelAccum = 0;
          wheelCooldownUntil = now + 115;
          stepBy(dir);
        }
      },
      { passive: false }
    );

    tunnelInner.addEventListener("pointerdown", (e) => {
      const isStageMode = Boolean(window.Stage && window.Stage.isActive());
      if (!isStageMode || isUiOverlayOpen()) return;
      if (e.button && e.button !== 0) return;
      if (e.target.closest("button, a")) return;
      isDragging = true;
      dragPointerId = e.pointerId;
      dragStartX = e.clientX;
      dragStartPos = targetPos;
      dragMoved = false;
    });

    tunnelInner.addEventListener("pointermove", (e) => {
      if (!isDragging || e.pointerId !== dragPointerId) return;
      const dx = e.clientX - dragStartX;
      if (!dragMoved && Math.abs(dx) >= 8) {
        dragMoved = true;
        tunnelInner.classList.add("is-dragging");
        try {
          tunnelInner.setPointerCapture(e.pointerId);
        } catch (err) {}
      }
      if (!dragMoved) return;
      targetPos = dragStartPos - dx / 220;
      syncHud();
      if (!window.gsap) {
        currentPos = targetPos;
        renderTunnelFrame(currentPos);
      }
    });

    function endTunnelDrag(e) {
      if (!isDragging || e.pointerId !== dragPointerId) return;
      isDragging = false;
      tunnelInner.classList.remove("is-dragging");
      if (dragMoved) {
        try {
          tunnelInner.releasePointerCapture(e.pointerId);
        } catch (err) {}
        targetPos = Math.round(targetPos);
        syncHud();
        if (!window.gsap) {
          currentPos = targetPos;
          renderTunnelFrame(currentPos);
        }
      }
      setTimeout(() => {
        dragMoved = false;
      }, 40);
    }

    tunnelInner.addEventListener("pointerup", endTunnelDrag);
    tunnelInner.addEventListener("pointercancel", endTunnelDrag);

    cards.forEach((card, i) => {
      card.addEventListener("click", () => {
        if (dragMoved) return;
        const isStageMode = Boolean(window.Stage && window.Stage.isActive());
        if (isStageMode && i !== activeIdx) {
          goToNearest(i);
        } else {
          openCardModal(card);
        }
      });
    });

    document.addEventListener("tunnel:step", (e) => {
      if (e.detail && e.detail.dir) stepBy(e.detail.dir);
    });

    document.addEventListener("tunnel:langchange", () => {
      syncCardsLocale();
      syncHud();
    });

    document.addEventListener("tunnel:refreshmodal", (e) => {
      if (e.detail && e.detail.card) openCardModal(e.detail.card, true);
    });

    document.addEventListener("stage:modechange", () => {
      setTimeout(() => {
        syncHud();
        renderTunnelFrame(currentPos);
      }, 30);
    });

    syncCardsLocale();
    syncHud();
    renderTunnelFrame(currentPos);
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindUI();
    splitAllChars();
    applyLanguage(currentLang);
    initScrollArchitecture();
    initTunnelGallery();
    runPreloader();
  });
})();
