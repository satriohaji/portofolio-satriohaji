/* ==========================================================================
   SATRIOHAJI ISTYAWAN | PORTFOLIO INTERACTIVE ENGINE
   Zero scroll event listeners (IntersectionObserver + Pointer Physics)
   ========================================================================== */

let lang = 'id';
let currentEpisodeIdx = 0;
let currentCalcMode = 'reg';
let queueRunning = false;

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------- BILINGUAL DICTIONARY (ZERO EM-DASHES) ---------------- */
const copy = {
  id: {
    nav_crm: 'Web CRM',
    nav_reels: 'Video Reels',
    nav_exp: 'Pengalaman',
    nav_contact: 'Kontak',
    cta_contact: 'Hubungi',
    hero_headline: 'Otomasi CRM &amp; Video <em>Berbasis Data.</em>',
    hero_subtext: 'Satriohaji Istyawan membangun aplikasi pengingat servis ribuan pelanggan sekaligus serial animasi edukasi 2D untuk operasional dealer Honda.',
    cta_demo: 'Coba Demo CRM',
    cta_cv: 'Unduh CV',
    lens_crm_note: ' · CRM Automation & Data Ops',
    lens_reels_note: ' · Studio ARGON Motion Reels',
    lens_data_note: ' · Excel, SQL, Python & Audit NOS',
    ledger_1: 'Data pelanggan divalidasi dan diproses setiap bulan via Google Sheets & Apps Script.',
    ledger_2: 'Tingkat konversi pengingat servis berkala KPB & reguler pada segmen target.',
    ledger_3: 'Episode animasi 2D procedural Reels seri Nadia & Oli diproduksi dengan Remotion.',
    ledger_4: 'Kepatuhan audit operasional dan alur komunikasi sesuai standar Astra NOS.',
    crm_heading: 'Web App CRM Reminder AHASS',
    crm_lead: 'Dibangun untuk operasional PT Cahaya Sakti Chandra Motor (AHASS 07064). Menggantikan klik manual WhatsApp satu per satu dengan antarmuka modular SPA, antrean Fonnte API asinkron, dan dasbor konversi servis.',
    wb_sample_note: 'Interactive Replica (Data Dummy)',
    wb_tab_dash: 'Dashboard',
    wb_tab_kpb: 'Tugas KPB',
    wb_tab_reg: 'DB Reguler',
    wb_tab_tpl: 'Template WA',
    st_pending: 'Belum Dikerjakan',
    st_today: 'Hari Ini',
    st_late: 'Terlambat',
    st_done: 'Sudah Dilaporkan',
    wb_send_btn: 'Kirim Antrean WA',
    tpl_pick_cust: 'Uji dengan Pelanggan Dummy',
    tpl_tokens_label: 'Klik placeholder untuk menyisipkan:',
    tpl_editor_label: 'Isi Pesan (Edit Langsung)',
    tpl_preview_label: 'Pratinjau (Data Contoh)',
    tpl_copy_btn: 'Salin Pratinjau',
    arch_1_title: 'Modular SSI Frontend',
    arch_1_desc: 'Memecah file monolitik lebih dari 1.600 baris menjadi parsial terpisah (Sidebar, Tab KPB, Reguler, Dashboard, Modals) via HtmlService agar perawatan kode cepat.',
    arch_2_title: 'Background Queue Worker',
    arch_2_desc: 'Memproses pengiriman massal Fonnte API lewat Time-Driven Triggers dalam batch 20 sampai 30 pesan per siklus untuk menghindari timeout 6 menit Google Apps Script.',
    arch_3_title: 'Dual-Mode Data Layer',
    arch_3_desc: 'Abstraksi akses data untuk Google Sheets dan SQL (JDBC), menyimpan master KPB, snapshot nota servis, serta log follow-up append-only dengan proteksi sesi Auth.gs.',
    reels_heading: 'Studio ARGON: Serial Reels Nadia & Oli',
    reels_lead: 'Sistem produksi video vertikal 9:16 untuk edukasi otomotif Honda AHASS. Menggunakan Flat Vector 2D Procedural SVG di Remotion (React + TypeScript), lip-sync akustik otomatis, kamera 2.5D, dan validasi fakta teknis manual resmi AHM.',
    room_tab_list: 'Daftar Episode (6)',
    room_tab_pipe: 'Pipeline & Karakter',
    pipe_nadia: 'Karakter utama procedural SVG dengan 7 pose paten (idle, handlebar, shocked, facepalm, thumbsUp, point, explaining) serta kedipan mata dan squash-stretch otomatis.',
    pipe_oli: 'Mentor sains otomotif berbentuk tetesan pelumas dengan siklus gerak mengapung berbasis sinus, pointer stick kayu untuk diagram, serta ekspresi peringatan bahaya.',
    pipe_tech: 'Render kode React/TypeScript murni beresolusi tajam dengan kamera virtual 2.5D, speaker gating lip-sync dari amplitudo audio, dan subtitle karaoke kata-per-kata.',
    pipe_qa: 'Setiap penjelasan mekanikal (CVT, vapor lock, viscous filter, Bernoulli) diverifikasi terhadap manual servis resmi Honda (AHM) dan standar SAE sebelum render final.',
    exp_heading: 'Rekam Jejak & Keahlian',
    exp_lead: 'Pilih salah satu keahlian di sisi kiri untuk menyaring pengalaman dan proyek nyata yang membuktikannya.',
    skill_filter_title: 'Saring Berdasarkan Keahlian',
    skill_filter_sub: 'Klik untuk menyorot pengalaman terkait.',
    proof_all: 'Menampilkan seluruh pengalaman kerja, proyek data analytics, kepemimpinan organisasi, pendidikan S1 Komunikasi (IPK 3.70), dan sertifikasi resmi.',
    proof_crm: 'Terbukti di AHASS 07064: merancang Web App CRM modular berbasis Google Apps Script, Fonnte WhatsApp API, dan segmentasi lead scoring multi-variabel.',
    proof_data: 'Terbukti lewat validasi 3.900+ baris data bulanan, proyek data cleaning Bitlabs Academy (Excel, SQL, Python), dan pengelolaan arsip data stakeholder.',
    proof_video: 'Terbukti lewat pipeline Remotion Studio ARGON (10+ episode Reels Nadia & Oli), 30+ konten dealer bulanan, serta produksi video di DPRD Bantul & LINES.',
    proof_sop: 'Terbukti lewat audit kepatuhan Astra Network Operational Standard (NOS), sertifikasi Public Relations Officer BNSP, dan koordinasi 18 anggota tim.',
    exp_1: 'Merancang dashboard pengingat servis otomatis (Google Sheets, Apps Script, Fonnte API) untuk 3.900+ pelanggan/bulan, mengelompokkan segmen pelanggan (konversi 12-17%), menjalankan audit kepatuhan Astra NOS, dan memproduksi minimal 30 konten digital bulanan beserta serial Reels.',
    exp_2: 'Membersihkan dan menganalisis dataset menggunakan MS Excel, SQL dasar, dan Python dasar untuk mengenali tren perilaku serta menyusun visualisasi rekomendasi keputusan berbasis data.',
    exp_3: 'Merapikan database dokumentasi dan arsip kegiatan pemangku kepentingan di Google Sheets serta memproduksi 12 video dan 5 berita digital untuk diseminasi publik resmi.',
    exp_4: 'Mengoordinasikan 18 anggota tim dokumentasi dengan 95% output konten tepat waktu dan mengelola strategi konten digital untuk 3 kampanye utama (engagement naik hingga 15%).',
    edu_head: 'S1 Ilmu Komunikasi (Public Relations) & Sertifikasi',
    exp_5: 'Tersertifikasi Public Relations Officer (BNSP 2024), Business Data Analytics (Bitlabs Academy 2024), dan Business Development Bootcamp (Rocket Digital Academy 2025).',
    contact_heading: 'Mari bangun sistem & konten yang rapi.',
    contact_sub: 'Terbuka untuk posisi penuh waktu maupun kolaborasi proyek CRM Operations, Data Analysis, dan produksi konten video terotomatisasi.',
    copy_email: 'Salin Email',
    back_top: 'Kembali ke atas',
    play: 'Putar',
    pause: 'Jeda',
    now_playing: 'Sedang diputar',
    select_ep: 'Pilih'
  },
  en: {
    nav_crm: 'CRM App',
    nav_reels: 'Video Reels',
    nav_exp: 'Experience',
    nav_contact: 'Contact',
    cta_contact: 'Contact',
    hero_headline: 'CRM Automation &amp; <em>Data-Backed</em> Video.',
    hero_subtext: 'Satriohaji Istyawan builds high-volume service reminder web apps and procedural 2D motion graphic Reels for Honda dealer operations.',
    cta_demo: 'Try CRM Demo',
    cta_cv: 'Download CV',
    lens_crm_note: ' · CRM Automation & Data Ops',
    lens_reels_note: ' · Studio ARGON Motion Reels',
    lens_data_note: ' · Excel, SQL, Python & NOS Audit',
    ledger_1: 'Customer records validated and processed monthly via Google Sheets & Apps Script.',
    ledger_2: 'Periodic service reminder conversion rate across targeted KPB & regular segments.',
    ledger_3: 'Procedural 2D animated Reels episodes (Nadia & Oli) rendered with Remotion.',
    ledger_4: 'Operational audit and communication compliance under Astra NOS standards.',
    crm_heading: 'AHASS CRM Reminder Web App',
    crm_lead: 'Built for PT Cahaya Sakti Chandra Motor (AHASS 07064). Replaced manual one-by-one WhatsApp clicking with a modular SPA interface, async Fonnte API batching, and service conversion tracking.',
    wb_sample_note: 'Interactive Replica (Sample Data)',
    wb_tab_dash: 'Dashboard',
    wb_tab_kpb: 'KPB Tasks',
    wb_tab_reg: 'Regular DB',
    wb_tab_tpl: 'WA Templates',
    st_pending: 'Pending Tasks',
    st_today: 'Due Today',
    st_late: 'Overdue',
    st_done: 'Reported Done',
    wb_send_btn: 'Run WA Queue',
    tpl_pick_cust: 'Test With Sample Customer',
    tpl_tokens_label: 'Click placeholder to insert:',
    tpl_editor_label: 'Message Body (Live Editable)',
    tpl_preview_label: 'Preview (Sample Record)',
    tpl_copy_btn: 'Copy Preview',
    arch_1_title: 'Modular SSI Frontend',
    arch_1_desc: 'Refactored a 1,600+ line monolith into separate Server-Side Included partials (Sidebar, KPB, Regular, Dashboard, Modals) via HtmlService for clean maintenance.',
    arch_2_title: 'Background Queue Worker',
    arch_2_desc: 'Processes bulk Fonnte API deliveries using Time-Driven Triggers in batches of 20 to 30 messages per cycle to stay safely under Google Apps Script 6-minute limits.',
    arch_3_title: 'Dual-Mode Data Layer',
    arch_3_desc: 'Database abstraction bridging Google Sheets and SQL (JDBC), storing KPB masters, service invoice snapshots, and append-only follow-up logs with Auth.gs role control.',
    reels_heading: 'Studio ARGON: Nadia & Oli Reels',
    reels_lead: 'A 9:16 vertical video pipeline for Honda AHASS automotive education. Powered by pure Procedural 2D Vector SVG in Remotion (React + TypeScript), acoustic lip-sync, 2.5D virtual camera, and AHM technical fact-checking.',
    room_tab_list: 'Episode Index (6)',
    room_tab_pipe: 'Pipeline & Cast',
    pipe_nadia: 'Lead procedural SVG character with 7 patented poses (idle, handlebar, shocked, facepalm, thumbsUp, point, explaining) plus automated eye blinking and audio-reactive squash-stretch.',
    pipe_oli: 'Automotive science oil-droplet mascot featuring sinusoidal floating motion, animated wooden pointer stick for diagrams, and hazard alert expressions.',
    pipe_tech: 'Pure React/TypeScript vector rendering at crisp resolution with 2.5D virtual camera drift, amplitude-gated acoustic lip-sync, and word-by-word kinetic karaoke subtitles.',
    pipe_qa: 'Every mechanical claim (CVT, vapor lock, viscous filter, Bernoulli airflow) is verified against official Honda (AHM) service manuals and SAE engineering standards.',
    exp_heading: 'Experience & Capabilities',
    exp_lead: 'Select any capability on the left to highlight the real roles and projects behind it.',
    skill_filter_title: 'Filter by Capability',
    skill_filter_sub: 'Click to highlight matching experience.',
    proof_all: 'Showing all work experience, data analytics projects, leadership roles, Communication degree (GPA 3.70), and professional certifications.',
    proof_crm: 'Proven at AHASS 07064: built a modular Google Apps Script CRM web app integrated with Fonnte WhatsApp API and multi-variable lead scoring.',
    proof_data: 'Proven through 3,900+ monthly customer records, Bitlabs Academy data cleaning projects (Excel, SQL, Python), and stakeholder archive organization.',
    proof_video: 'Proven via Studio ARGON Remotion pipeline (10+ Nadia & Oli Reels episodes), 30+ monthly dealer posts, plus video production at DPRD Bantul & LINES.',
    proof_sop: 'Proven via Astra Network Operational Standard (NOS) compliance audits, BNSP Public Relations Officer certification, and leading an 18-member team.',
    exp_1: 'Built automated service reminder dashboards (Google Sheets, Apps Script, Fonnte API) for 3,900+ monthly customers, segmented databases (12-17% conversion), executed Astra NOS audits, and produced 30+ monthly posts plus animated Reels.',
    exp_2: 'Cleaned and analyzed datasets using MS Excel, basic SQL, and basic Python to spot behavioral trends and build clear data-backed visualizations.',
    exp_3: 'Organized stakeholder documentation archives in Google Sheets and produced 12 videos plus 5 digital news articles for official public information channels.',
    exp_4: 'Coordinated an 18-member documentation team maintaining 95% on-time content delivery and ran digital strategies across 3 main campaigns (up to 15% engagement lift).',
    edu_head: 'B.A. in Communication Science (PR) & Certifications',
    exp_5: 'Certified Public Relations Officer (BNSP 2024), Business Data Analytics (Bitlabs Academy 2024), and Business Development Bootcamp (Rocket Digital Academy 2025).',
    contact_heading: 'Let us build clear systems and content.',
    contact_sub: 'Open to full-time roles and project collaborations in CRM Operations, Data Analysis, and automated video content production.',
    copy_email: 'Copy Email',
    back_top: 'Back to top',
    play: 'Play',
    pause: 'Pause',
    now_playing: 'Playing',
    select_ep: 'Play'
  }
};

function setLang(nextLang) {
  lang = nextLang;
  document.documentElement.lang = lang;
  document.getElementById('lang-id').classList.toggle('active', lang === 'id');
  document.getElementById('lang-en').classList.toggle('active', lang === 'en');

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (copy[lang][key]) el.textContent = copy[lang][key];
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    if (copy[lang][key]) el.innerHTML = copy[lang][key];
  });

  const cvLink = document.getElementById('hero-cv-link');
  cvLink.href = lang === 'en'
    ? 'assets/docs/CV_Satriohaji_Istyawan_EN.pdf'
    : 'assets/docs/CV_Satriohaji_Istyawan_ID.pdf';

  const activeSkill = document.querySelector('.skill-pill.active')?.dataset.skill || 'all';
  filterSkill(activeSkill);
  renderEpisodes();
  updateActiveEpisodeMeta();
  syncPlayButtonUI();
}

/* ---------------- HERO PORTRAIT POINTER PHYSICS & LENS ---------------- */
(function initPortraitTilt() {
  const stage = document.getElementById('portrait-stage');
  if (!stage || prefersReducedMotion || window.matchMedia('(pointer: coarse)').matches) return;

  let rafId = null;
  let rx = 0;
  let ry = 0;

  stage.addEventListener('pointermove', (e) => {
    const rect = stage.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    ry = px * 7;
    rx = -py * 7;
    if (!rafId) {
      rafId = requestAnimationFrame(() => {
        stage.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
        rafId = null;
      });
    }
  });

  stage.addEventListener('pointerleave', () => {
    stage.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
  });
})();

function selectLens(mode) {
  document.querySelectorAll('.lens-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lens === mode);
  });

  const noteMap = {
    crm: 'lens_crm_note',
    reels: 'lens_reels_note',
    data: 'lens_data_note'
  };
  const captionEl = document.getElementById('lens-caption');
  captionEl.setAttribute('data-i18n', noteMap[mode]);
  captionEl.textContent = copy[lang][noteMap[mode]];

  if (mode === 'crm') {
    document.getElementById('crm-workbench').scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
  } else if (mode === 'reels') {
    document.getElementById('argon-reels').scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
  } else if (mode === 'data') {
    document.getElementById('experience').scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    filterSkill('data');
  }
}

/* ==========================================================================
   AUTHENTIC CRM CSM SUTOYO ENGINE (Ported from D:\Satt\123\Scripts.html)
   100% Anonymized Dummy Data | Real Chart.js Graphs | 4 Working Modules
   ========================================================================== */
const DASH_STATE = {
  modul: 'REGULER',
  periode: '2026-11',
  varian: 'P',
  trSt: 'Sudah Service',
  charts: { daily: null, donut: null }
};

const VARIAN_LABEL = {
  P: 'bulan periode',
  M1P: 'M-1 dan bulan periode',
  M1: 'M-1 saja',
  ALL: 'semua nota tersimpan'
};

const PERIODE_META = {
  '2026-11': { label: 'Nov 2026', beku: false, mul: 1.0, notaDari: '01 Nov', notaSampai: '20 Nov 2026', baris: 1428 },
  '2026-10': { label: 'Okt 2026', beku: true, dibekukan: '02 Nov 2026', mul: 1.09, notaDari: '01 Okt', notaSampai: '31 Okt 2026', baris: 1694 },
  '2026-09': { label: 'Sep 2026', beku: true, dibekukan: '02 Okt 2026', mul: 0.96, notaDari: '01 Sep', notaSampai: '30 Sep 2026', baris: 1512 }
};

const VARIAN_MUL = { P: 1.0, M1P: 1.18, M1: 0.86, ALL: 1.32 };

function fmtN(v) {
  return Math.round(v || 0).toLocaleString('id-ID');
}

function fmtRp(v) {
  return 'Rp ' + Math.round(v || 0).toLocaleString('id-ID');
}

function pr(a, b) {
  if (!b) return '0,0%';
  return ((a / b) * 100).toFixed(1).replace('.', ',') + '%';
}

function fPct(v) {
  return Number(v || 0).toFixed(1).replace('.', ',') + '%';
}

function buildDummyDashData(modul, periode, varian) {
  const pm = PERIODE_META[periode] || PERIODE_META['2026-11'];
  const s = pm.mul * (VARIAN_MUL[varian] || 1.0);
  const sc = (x) => Math.max(1, Math.round(x * s));

  const harian = [];
  const days = periode === '2026-11' ? 20 : 28;
  for (let i = 1; i <= days; i++) {
    const wave = Math.sin(i * 0.55) * 9 + (i % 6 === 0 ? 12 : 0);
    const totalUE = Math.max(22, Math.round((48 + wave) * pm.mul));
    const modulUE = modul === 'REGULER'
      ? Math.max(8, Math.round(totalUE * 0.44))
      : Math.max(4, Math.round(totalUE * 0.24));
    const remSent = modul === 'REGULER'
      ? Math.max(35, Math.round((95 + Math.cos(i * 0.7) * 24) * pm.mul))
      : Math.max(12, Math.round((32 + Math.cos(i * 0.6) * 9) * pm.mul));
    harian.push({ label: String(i).padStart(2, '0'), totalUE, modulUE, remSent });
  }

  if (modul === 'REGULER') {
    const cube = [
      ['HOT PROSPECT', 'M1-M3', sc(820), sc(186), sc(695), sc(126)],
      ['PROSPECT', 'M4-M6', sc(1040), sc(168), sc(790), sc(114)],
      ['REGULAR', 'M7-M10', sc(1180), sc(128), sc(510), sc(72)],
      ['PASIF CUSTOMER', 'M11-M16', sc(880), sc(60), sc(190), sc(26)]
    ];
    const jumlah = cube.reduce((a, c) => a + c[2], 0);
    const sudah = cube.reduce((a, c) => a + c[3], 0);
    const rem = cube.reduce((a, c) => a + c[4], 0);
    const sudahSudahRem = cube.reduce((a, c) => a + c[5], 0);
    const adaWa = Math.round(jumlah * 0.612);
    const tanpaWa = jumlah - adaWa;
    const omsetAktual = sudahSudahRem * 142000;
    return {
      modul, periode, varian, beku: pm.beku, dibekukan: pm.dibekukan,
      catatan: { baris: sc(pm.baris), notaDari: pm.notaDari, notaSampai: pm.notaSampai },
      ringkas: {
        jumlah, adaWa, tanpaWa, rem, sudah, sudahSudahRem,
        sudahBelumRem: sudah - sudahSudahRem,
        successRate: rem ? (sudahSudahRem / rem) * 100 : 0,
        omsetAktual, ue: sc(1120), kpbUe: sc(248)
      },
      harian,
      cube,
      toj: [
        ['PKB-LENGKAP (Servis Lengkap)', sc(246), 45.4],
        ['GANTI-OLI (Ganti Oli Plus)', sc(134), 24.7],
        ['CVT-CLEAN (Pembersihan CVT)', sc(78), 14.4],
        ['REM-KAMPAS (Ganti Kampas Rem)', sc(49), 9.0],
        ['GANTI-BAN & LAINNYA', sc(35), 6.5]
      ],
      template: [
        { nama: 'Reguler Ramah 2 Bulan', used: sc(890), terkirim: sc(854), balas: sc(248), booking: sc(168), sukses: sc(142) },
        { nama: 'Retouch Promo Oli & CVT', used: sc(745), terkirim: sc(718), balas: sc(195), booking: sc(131), sukses: sc(116) },
        { nama: 'Follow Up Konsumen Pasif', used: sc(550), terkirim: sc(512), balas: sc(114), booking: sc(86), sukses: sc(80) }
      ],
      tren: [
        { p: 'Sep 2026', jumlah: 3760, sudah: 498, rateDb: 13.2, rem: 2040, successRate: 14.6, ue: 1068, kpbUe: 232 },
        { p: 'Okt 2026', jumlah: 4210, sudah: 594, rateDb: 14.1, rem: 2380, successRate: 15.8, ue: 1218, kpbUe: 266 },
        { p: 'Nov 2026', jumlah: 3920, sudah: 542, rateDb: 13.8, rem: 2185, successRate: 15.5, ue: 1120, kpbUe: 248 }
      ]
    };
  }

  // KPB & KPBDB
  const perJenis = [
    ['ASS1', sc(220), sc(148), sc(196), sc(108)],
    ['ASS2', sc(175), sc(104), sc(152), sc(76)],
    ['ASS3', sc(145), sc(78), sc(126), sc(56)],
    ['ASS4', sc(110), sc(52), sc(94), sc(36)]
  ];
  const target = perJenis.reduce((a, x) => a + x[1], 0);
  const sudah = perJenis.reduce((a, x) => a + x[2], 0);
  const rem = perJenis.reduce((a, x) => a + x[3], 0);
  const sukses = perJenis.reduce((a, x) => a + x[4], 0);
  const noWa = Math.round(target * 0.08);
  const omsetAktual = sukses * 58000;

  return {
    modul, periode, varian, beku: pm.beku, dibekukan: pm.dibekukan,
    catatan: { baris: sc(pm.baris), notaDari: pm.notaDari, notaSampai: pm.notaSampai },
    ringkas: {
      target, jumlah: target, hangusAwal: sc(18), sudah,
      sesuai: Math.round(sudah * 0.91), tidakSesuai: sudah - Math.round(sudah * 0.91),
      rem, noWa, sukses,
      successRate: rem ? (sukses / rem) * 100 : 0,
      omsetAktual
    },
    harian,
    fu: {
      1: { due: sc(540), done: sc(498), waiting: sc(28), missed: sc(14), notYet: sc(110) },
      2: { due: sc(320), done: sc(274), waiting: sc(32), missed: sc(14), notYet: sc(145) }
    },
    distribusi: {
      1: { 'Terkirim': sc(210), 'Balas': sc(118), 'Booking': sc(82), 'Tidak ada No WA': sc(24), 'Sudah Service': sc(64) },
      2: { 'Terkirim': sc(112), 'Balas': sc(64), 'Booking': sc(46), 'Tidak ada No WA': sc(14), 'Sudah Service': sc(38) }
    },
    perJenis,
    perKategori: [
      ['HOT PROSPECT', sc(290), sc(196), sc(264), sc(144)],
      ['PROSPECT', sc(215), sc(118), sc(186), sc(84)],
      ['REGULAR', sc(145), sc(68), sc(118), sc(48)]
    ],
    cube: [
      ['HOT PROSPECT', 'KPB-DB', sc(290), sc(196), sc(264), sc(144)],
      ['PROSPECT', 'KPB-DB', sc(215), sc(118), sc(186), sc(84)],
      ['REGULAR', 'KPB-DB', sc(145), sc(68), sc(118), sc(48)]
    ],
    tidakTersentuh: { total: 14 },
    template: [
      { nama: 'KPB H-7 Gratis Servis', used: sc(340), terkirim: sc(328), balas: sc(112), booking: sc(86), sukses: sc(78) },
      { nama: 'KPB H-2 Pengingat Hangus', used: sc(228), terkirim: sc(216), balas: sc(70), booking: sc(52), sukses: sc(46) }
    ],
    tren: [
      { p: 'Sep 2026', target: 618, sudah: 356, rem: 540, successRate: 46.8, tidakTersentuh: 11 },
      { p: 'Okt 2026', target: 708, sudah: 418, rem: 619, successRate: 49.4, tidakTersentuh: 9 },
      { p: 'Nov 2026', target: 650, sudah: 382, rem: 568, successRate: 48.6, tidakTersentuh: 14 }
    ]
  };
}

function switchWbTab(tab) {
  ['dash', 'kpb', 'reg', 'tpl'].forEach((t) => {
    document.getElementById(`wb-view-${t}`).hidden = t !== tab;
    document.getElementById(`wb-tab-${t}`).classList.toggle('active', t === tab);
  });
  if (tab === 'dash') {
    setTimeout(renderRealDash, 20);
  }
}

function setDashModul(m) {
  DASH_STATE.modul = m;
  ['REGULER', 'KPB', 'KPBDB'].forEach((k) => {
    document.getElementById(`dsub-${k}`).classList.toggle('active', k === m);
  });
  renderRealDash();
}

function onDashFilterChange() {
  DASH_STATE.periode = document.getElementById('d-periode').value;
  DASH_STATE.varian = document.getElementById('d-varian').value;
  renderRealDash();
}

function setDashTrackStatus(val) {
  DASH_STATE.trSt = val;
  renderRealDash();
}

function destroyDashCharts() {
  if (DASH_STATE.charts.daily) { try { DASH_STATE.charts.daily.destroy(); } catch (e) {} DASH_STATE.charts.daily = null; }
  if (DASH_STATE.charts.donut) { try { DASH_STATE.charts.donut.destroy(); } catch (e) {} DASH_STATE.charts.donut = null; }
}

function buildTrackTableHtml(cube, statusFilter) {
  const rows = cube.map((c) => {
    const n = c[2], svc = c[3], rem = c[4], svcRem = c[5];
    const count = statusFilter === 'Sudah Service' ? svc : (statusFilter === 'Belum Service' ? n - svc : n);
    const delta = n ? (((count / n) - (rem / n)) * 100) : 0;
    const deltaStr = (delta > 0 ? '+' : '') + delta.toFixed(1).replace('.', ',');
    return `
      <tr>
        <td><strong>${c[0]}</strong></td>
        <td class="tabular">${fmtN(count)}</td>
        <td class="tabular">${pr(count, n)}</td>
        <td class="tabular">${fmtN(n)}</td>
        <td class="tabular">${fmtN(rem)}</td>
        <td class="tabular">${pr(rem, n)}</td>
        <td class="tabular">${deltaStr}</td>
        <td class="tabular" style="color:#34d399; font-weight:700;">${pr(svcRem, rem)}</td>
        <td class="tabular">${fmtN(svcRem)}</td>
      </tr>
    `;
  });

  const totN = cube.reduce((a, c) => a + c[2], 0);
  const totSvc = cube.reduce((a, c) => a + c[3], 0);
  const totRem = cube.reduce((a, c) => a + c[4], 0);
  const totSvcRem = cube.reduce((a, c) => a + c[5], 0);
  const totCount = statusFilter === 'Sudah Service' ? totSvc : (statusFilter === 'Belum Service' ? totN - totSvc : totN);
  const totDelta = totN ? (((totCount / totN) - (totRem / totN)) * 100) : 0;

  rows.push(`
    <tr class="total-row">
      <td>Total</td>
      <td class="tabular">${fmtN(totCount)}</td>
      <td class="tabular">${pr(totCount, totN)}</td>
      <td class="tabular">${fmtN(totN)}</td>
      <td class="tabular">${fmtN(totRem)}</td>
      <td class="tabular">${pr(totRem, totN)}</td>
      <td class="tabular">${(totDelta > 0 ? '+' : '') + totDelta.toFixed(1).replace('.', ',')}</td>
      <td class="tabular" style="color:#34d399;">${pr(totSvcRem, totRem)}</td>
      <td class="tabular">${fmtN(totSvcRem)}</td>
    </tr>
  `);

  return `
    <div class="wb-table-wrap">
      <table class="wb-table">
        <thead>
          <tr>
            <th>Kategori</th>
            <th>${statusFilter}</th>
            <th>%</th>
            <th>Total Data</th>
            <th>Progress Reminder</th>
            <th>%</th>
            <th>Delta (poin %)</th>
            <th>Conversion</th>
            <th>Sudah Service + Reminder</th>
          </tr>
        </thead>
        <tbody>${rows.join('')}</tbody>
      </table>
    </div>
  `;
}

function renderRealDash() {
  const d = buildDummyDashData(DASH_STATE.modul, DASH_STATE.periode, DASH_STATE.varian);
  DASH_STATE.lastData = d;
  const pm = PERIODE_META[d.periode] || PERIODE_META['2026-11'];

  const bannerPrefix = d.modul === 'KPBDB' ? `Bulan DB ${pm.label}` : `Periode ${pm.label}`;
  document.getElementById('d-banner').textContent =
    `${bannerPrefix} · ${d.beku ? 'beku sejak ' + d.dibekukan : 'berjalan (angka masih bergerak)'} · bulan nota: ${VARIAN_LABEL[d.varian]}. Nota dipakai: ${fmtN(d.catatan.baris)} baris (${d.catatan.notaDari} sampai ${d.catatan.notaSampai}).`;

  const r = d.ringkas;
  let kpiCards = [];
  let funnelSteps = [];
  let donutTitle = 'Distribusi Pelanggan per Kategori';
  let donutLabels = [];
  let donutValues = [];
  let donutColors = [];
  let tier4Html = '';

  if (d.modul === 'REGULER') {
    const avgTicket = r.sudahSudahRem ? Math.round(r.omsetAktual / r.sudahSudahRem) : 140000;
    kpiCards = [
      { cls: '', title: 'Total Target DB', val: `${fmtN(r.jumlah)} Motor`, sub: `Basis data aktif periode ${d.periode}` },
      { cls: 'emerald', title: 'Ada No WA (Exist)', val: `${fmtN(r.adaWa)} (${pr(r.adaWa, r.jumlah)})`, sub: `${fmtN(r.tanpaWa)} belum dicek / non-exist` },
      { cls: 'amber', title: 'Sudah Direminder', val: `${fmtN(r.rem)} (${pr(r.rem, r.adaWa)})`, sub: `${fmtN(r.rem)} dari ${fmtN(r.adaWa)} nomor valid` },
      { cls: 'indigo', title: 'Masuk Servis (UE)', val: `${fmtN(r.sudah)} (${pr(r.sudah, r.jumlah)})`, sub: `${fmtN(r.sudahSudahRem)} efek reminder · ${fmtN(r.sudahBelumRem)} mandiri` },
      { cls: 'emerald', title: 'Realisasi Omset', val: fmtRp(r.omsetAktual), sub: `${fmtN(r.sudahSudahRem)} UE · Nota asli (rata-rata ${fmtRp(avgTicket)})` }
    ];
    funnelSteps = [
      { label: '1. Target Reguler', count: fmtN(r.jumlah), pct: '100%', cls: 'c-slate' },
      { label: '2. Ada No WA (Exist)', count: fmtN(r.adaWa), pct: pr(r.adaWa, r.jumlah), cls: 'c-emerald' },
      { label: '3. Direminder', count: fmtN(r.rem), pct: pr(r.rem, r.adaWa), cls: 'c-amber' },
      { label: '4. Masuk Bengkel', count: fmtN(r.sudah), pct: pr(r.sudah, r.jumlah), cls: 'c-blue' },
      { label: '5. Sukses Reminder', count: fmtN(r.sudahSudahRem), pct: fPct(r.successRate), cls: 'c-indigo' },
      { label: '6. Realisasi Omset', count: fmtRp(r.omsetAktual), pct: 'Nota Asli', cls: 'c-emerald' }
    ];
    donutLabels = d.cube.map((c) => c[0]);
    donutValues = d.cube.map((c) => c[2]);
    donutColors = ['#EF4444', '#F59E0B', '#2563EB', '#64748B'];

    const tojRows = d.toj.map((t) => `<tr><td>${t[0]}</td><td class="tabular">${fmtN(t[1])}</td><td class="tabular">${fPct(t[2])}</td></tr>`).join('');
    const tplRows = d.template.map((t) => `
      <tr>
        <td><strong>${t.nama}</strong></td>
        <td class="tabular">${fmtN(t.used)}</td>
        <td class="tabular">${fmtN(t.terkirim)} (${pr(t.terkirim, t.used)})</td>
        <td class="tabular">${fmtN(t.balas)} (${pr(t.balas, t.used)})</td>
        <td class="tabular">${fmtN(t.booking)} (${pr(t.booking, t.used)})</td>
        <td class="tabular" style="color:#34d399;">${fmtN(t.sukses)} (${pr(t.sukses, t.used)})</td>
      </tr>
    `).join('');
    const trenRows = d.tren.map((t) => `
      <tr>
        <td><strong>${t.p}</strong></td>
        <td class="tabular">${fmtN(t.jumlah)}</td>
        <td class="tabular">${fmtN(t.sudah)}</td>
        <td class="tabular">${fPct(t.rateDb)}</td>
        <td class="tabular">${fmtN(t.rem)}</td>
        <td class="tabular" style="color:#34d399;">${fPct(t.successRate)}</td>
        <td class="tabular">${fmtN(t.ue)}</td>
        <td class="tabular">${fmtN(t.kpbUe)}</td>
      </tr>
    `).join('');

    tier4Html = `
      <div class="dash-sec">
        <div class="dash-sec-head">
          <div>
            <h4>Tracking Progres per Kategori</h4>
            <div class="dash-sec-sub">Filter status servis untuk melihat delta progres reminder dan tingkat konversi segmen.</div>
          </div>
          <select class="wb-select" aria-label="Filter status tracking" onchange="setDashTrackStatus(this.value)">
            <option value="Sudah Service" ${DASH_STATE.trSt === 'Sudah Service' ? 'selected' : ''}>Sudah Service</option>
            <option value="Belum Service" ${DASH_STATE.trSt === 'Belum Service' ? 'selected' : ''}>Belum Service</option>
            <option value="Semua" ${DASH_STATE.trSt === 'Semua' ? 'selected' : ''}>Semua</option>
          </select>
        </div>
        ${buildTrackTableHtml(d.cube, DASH_STATE.trSt)}
      </div>

      <div class="dash-sec">
        <div class="dash-sec-head">
          <div>
            <h4>Kontribusi Servis per Kode TOJ</h4>
            <div class="dash-sec-sub">Jumlah Unit Entry (UE) dan persentase kontribusi per kode pekerjaan nota bengkel.</div>
          </div>
        </div>
        <div class="wb-table-wrap">
          <table class="wb-table">
            <thead><tr><th>Kode TOJ</th><th>UE</th><th>Contribution</th></tr></thead>
            <tbody>${tojRows}</tbody>
          </table>
        </div>
      </div>

      <details class="dash-details">
        <summary>
          <span>Performa Template WhatsApp Reguler (Klik untuk buka)</span>
          <i class="ph ph-caret-down" aria-hidden="true"></i>
        </summary>
        <div class="dash-details-body">
          <div class="wb-table-wrap">
            <table class="wb-table">
              <thead><tr><th>Template</th><th>Dipakai</th><th>Terkirim</th><th>Balas</th><th>Booking</th><th>Sudah Service</th></tr></thead>
              <tbody>${tplRows}</tbody>
            </table>
          </div>
        </div>
      </details>

      <details class="dash-details">
        <summary>
          <span>Tren Antarbulan (Historis)</span>
          <i class="ph ph-caret-down" aria-hidden="true"></i>
        </summary>
        <div class="dash-details-body">
          <div class="wb-table-wrap">
            <table class="wb-table">
              <thead><tr><th>Periode</th><th>Jumlah Data</th><th>Sudah Service</th><th>Rate by DB</th><th>Direminder</th><th>Success Rate</th><th>Total UE</th><th>Total KPB</th></tr></thead>
              <tbody>${trenRows}</tbody>
            </table>
          </div>
        </div>
      </details>
    `;
  } else if (d.modul === 'KPB') {
    const avgTicket = r.sukses ? Math.round(r.omsetAktual / r.sukses) : 58000;
    kpiCards = [
      { cls: '', title: 'Target KPB Periode', val: `${fmtN(r.target)} Motor`, sub: `${fmtN(r.hangusAwal)} kupon hangus awal` },
      { cls: 'emerald', title: 'Sudah Servis (KPB)', val: `${fmtN(r.sudah)} (${pr(r.sudah, r.target)})`, sub: `${fmtN(r.sesuai)} sesuai · ${fmtN(r.tidakSesuai)} tidak sesuai` },
      { cls: 'amber', title: 'Sudah Direminder', val: `${fmtN(r.rem)} (${pr(r.rem, r.target)})`, sub: `${fmtN(r.noWa)} motor tanpa No WA valid` },
      { cls: 'indigo', title: 'Success Rate', val: fPct(r.successRate), sub: `${fmtN(r.sukses)} unit servis via reminder` },
      { cls: 'emerald', title: 'Realisasi Omset', val: fmtRp(r.omsetAktual), sub: `${fmtN(r.sukses)} servis KPB · Nota asli (${fmtRp(avgTicket)})` }
    ];
    funnelSteps = [
      { label: '1. Target KPB', count: fmtN(r.target), pct: '100%', cls: 'c-slate' },
      { label: '2. Ada No WA', count: fmtN(r.target - r.noWa), pct: pr(r.target - r.noWa, r.target), cls: 'c-blue' },
      { label: '3. Direminder', count: fmtN(r.rem), pct: pr(r.rem, r.target), cls: 'c-amber' },
      { label: '4. Masuk Servis', count: fmtN(r.sudah), pct: pr(r.sudah, r.target), cls: 'c-emerald' },
      { label: '5. Hasil Reminder', count: fmtN(r.sukses), pct: fPct(r.successRate), cls: 'c-indigo' },
      { label: '6. Realisasi Omset', count: fmtRp(r.omsetAktual), pct: 'Nota Asli', cls: 'c-emerald' }
    ];
    donutTitle = 'Distribusi Respon Follow Up (FU 1 & 2)';
    donutLabels = ['Terkirim', 'Balas', 'Booking', 'Tidak ada No WA', 'Sudah Service'];
    donutValues = donutLabels.map((k) => (d.distribusi[1][k] || 0) + (d.distribusi[2][k] || 0));
    donutColors = ['#2563EB', '#10B981', '#F59E0B', '#EF4444', '#6366F1'];

    const fuRows = [1, 2].map((n) => {
      const f = d.fu[n];
      return `<tr><td><strong>FU ${n}</strong></td><td class="tabular">${fmtN(f.due)}</td><td class="tabular">${fmtN(f.done)}</td><td class="tabular">${fmtN(f.waiting)}</td><td class="tabular">${fmtN(f.missed)}</td><td class="tabular">${fmtN(f.notYet)}</td><td class="tabular" style="color:#34d399;">${pr(f.done, f.due)}</td></tr>`;
    }).join('');

    const tot1 = donutLabels.reduce((a, k) => a + d.distribusi[1][k], 0);
    const tot2 = donutLabels.reduce((a, k) => a + d.distribusi[2][k], 0);
    const barCellHtml = (v, tot) => {
      const pct = tot ? Math.round((v / tot) * 100) : 0;
      return `<span class="mini-bar-wrap"><span class="mini-bar-track"><span class="mini-bar-fill" style="width:${pct}%"></span></span><span class="tabular">${fmtN(v)} (${pr(v, tot)})</span></span>`;
    };
    const distRows = donutLabels.map((k) => `<tr><td>${k}</td><td>${barCellHtml(d.distribusi[1][k], tot1)}</td><td>${barCellHtml(d.distribusi[2][k], tot2)}</td></tr>`).join('');
    const jenisRows = d.perJenis.map((x) => `<tr><td><strong>${x[0]}</strong></td><td class="tabular">${fmtN(x[1])}</td><td class="tabular">${fmtN(x[2])}</td><td class="tabular">${pr(x[2], x[1])}</td><td class="tabular">${fmtN(x[3])}</td><td class="tabular">${pr(x[3], x[1])}</td><td class="tabular">${fmtN(x[4])}</td><td class="tabular" style="color:#34d399;">${pr(x[4], x[3])}</td></tr>`).join('');

    tier4Html = `
      <div class="dash-alert-kpb">
        <div>
          <h4><i class="ph ph-lightning" aria-hidden="true"></i> ${d.tidakTersentuh.total} Motor KPB Belum Tersentuh</h4>
          <p>Belum ada follow up sama sekali dan waktu jatuh tempo servis mendekati batas akhir.</p>
        </div>
        <button type="button" class="crm-btn-blue" onclick="switchWbTab('kpb')">Buka di Tab Tugas KPB</button>
      </div>

      <div class="dash-sec">
        <div class="dash-sec-head"><h4>Progres Eksekusi Follow Up (FU 1 &amp; FU 2)</h4></div>
        <div class="wb-table-wrap">
          <table class="wb-table">
            <thead><tr><th>FU</th><th>Jatuh Waktu</th><th>Dikerjakan</th><th>Menunggu</th><th>Terlewat</th><th>Belum Waktunya</th><th>% Dikerjakan</th></tr></thead>
            <tbody>${fuRows}</tbody>
          </table>
        </div>
      </div>

      <div class="dash-sec">
        <div class="dash-sec-head"><h4>Rincian Distribusi Hasil Respon</h4></div>
        <div class="wb-table-wrap">
          <table class="wb-table">
            <thead><tr><th>Hasil</th><th>FU 1</th><th>FU 2</th></tr></thead>
            <tbody>${distRows}</tbody>
          </table>
        </div>
      </div>

      <div class="dash-sec">
        <div class="dash-sec-head"><h4>Performa per Jenis Kupon KPB</h4></div>
        <div class="wb-table-wrap">
          <table class="wb-table">
            <thead><tr><th>Jenis</th><th>Target</th><th>Sudah Service</th><th>%</th><th>Direminder</th><th>%</th><th>Sukses</th><th>% Sukses</th></tr></thead>
            <tbody>${jenisRows}</tbody>
          </table>
        </div>
      </div>
    `;
  } else {
    // KPBDB (KPB per Kategori)
    const avgTicket = r.sukses ? Math.round(r.omsetAktual / r.sukses) : 58000;
    kpiCards = [
      { cls: '', title: 'Target KPB Bulan DB', val: `${fmtN(r.jumlah)} Motor`, sub: `${fmtN(r.hangusAwal)} kupon hangus awal` },
      { cls: 'emerald', title: 'Sudah Servis', val: `${fmtN(r.sudah)} (${pr(r.sudah, r.jumlah)})`, sub: `${fmtN(r.sesuai)} sesuai · ${fmtN(r.tidakSesuai)} tidak sesuai` },
      { cls: 'amber', title: 'Sudah Direminder', val: `${fmtN(r.rem)} (${pr(r.rem, r.jumlah)})`, sub: `${fmtN(r.noWa)} motor tanpa No WA valid` },
      { cls: 'indigo', title: 'Success Rate', val: fPct(r.successRate), sub: `${fmtN(r.sukses)} unit servis via reminder` },
      { cls: 'emerald', title: 'Realisasi Omset', val: fmtRp(r.omsetAktual), sub: `${fmtN(r.sukses)} servis KPB · Nota asli (${fmtRp(avgTicket)})` }
    ];
    funnelSteps = [
      { label: '1. Target KPB DB', count: fmtN(r.jumlah), pct: '100%', cls: 'c-slate' },
      { label: '2. Ada No WA', count: fmtN(r.jumlah - r.noWa), pct: pr(r.jumlah - r.noWa, r.jumlah), cls: 'c-blue' },
      { label: '3. Direminder', count: fmtN(r.rem), pct: pr(r.rem, r.jumlah), cls: 'c-amber' },
      { label: '4. Masuk Bengkel', count: fmtN(r.sudah), pct: pr(r.sudah, r.jumlah), cls: 'c-emerald' },
      { label: '5. Hasil Reminder', count: fmtN(r.sukses), pct: fPct(r.successRate), cls: 'c-indigo' },
      { label: '6. Realisasi Omset', count: fmtRp(r.omsetAktual), pct: 'Nota Asli', cls: 'c-emerald' }
    ];
    donutTitle = 'Distribusi KPB per Kategori';
    donutLabels = d.cube.map((c) => c[0]);
    donutValues = d.cube.map((c) => c[2]);
    donutColors = ['#EF4444', '#F59E0B', '#2563EB'];

    const jenisRows = d.perJenis.map((x) => `<tr><td><strong>${x[0]}</strong></td><td class="tabular">${fmtN(x[1])}</td><td class="tabular">${fmtN(x[2])}</td><td class="tabular">${pr(x[2], x[1])}</td><td class="tabular">${fmtN(x[3])}</td><td class="tabular">${pr(x[3], x[1])}</td><td class="tabular">${fmtN(x[4])}</td><td class="tabular" style="color:#34d399;">${pr(x[4], x[3])}</td></tr>`).join('');

    tier4Html = `
      <div class="dash-sec">
        <div class="dash-sec-head">
          <h4>Tracking Progres per Kategori</h4>
          <select class="wb-select" aria-label="Filter status KPBDB" onchange="setDashTrackStatus(this.value)">
            <option value="Sudah Service" ${DASH_STATE.trSt === 'Sudah Service' ? 'selected' : ''}>Sudah Service</option>
            <option value="Belum Service" ${DASH_STATE.trSt === 'Belum Service' ? 'selected' : ''}>Belum Service</option>
            <option value="Semua" ${DASH_STATE.trSt === 'Semua' ? 'selected' : ''}>Semua</option>
          </select>
        </div>
        ${buildTrackTableHtml(d.cube, DASH_STATE.trSt)}
      </div>

      <div class="dash-sec">
        <div class="dash-sec-head"><h4>Performa per Jenis Kupon KPB</h4></div>
        <div class="wb-table-wrap">
          <table class="wb-table">
            <thead><tr><th>Jenis</th><th>Jumlah Data</th><th>Sudah Service</th><th>%</th><th>Direminder</th><th>%</th><th>Sukses</th><th>% Sukses</th></tr></thead>
            <tbody>${jenisRows}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  const body = document.getElementById('d-body');
  body.innerHTML = `
    <div class="dash-kpi-5">
      ${kpiCards.map((c) => `
        <div class="crm-kpi-card ${c.cls}">
          <div class="crm-kpi-title">${c.title}</div>
          <div class="crm-kpi-val">${c.val}</div>
          <div class="crm-kpi-sub">${c.sub}</div>
        </div>
      `).join('')}
    </div>

    <div class="dash-funnel-box">
      <div class="dash-box-title">
        <span>Corong Alur Pelanggan (Customer Journey Funnel)</span>
        <span class="tabular" style="color:#64748b; font-size:0.68rem;">${d.modul} · ${pm.label}</span>
      </div>
      <div class="dash-funnel-grid">
        ${funnelSteps.map((st) => `
          <div class="funnel-step">
            <div class="funnel-label">${st.label}</div>
            <div class="funnel-count">${st.count}</div>
            <div class="funnel-pct ${st.cls}">${st.pct}</div>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="dash-charts-grid">
      <div class="dash-chart-card">
        <div class="dash-box-title">
          <span>Tren Servis Harian (Bulan Berjalan)</span>
          <span class="tabular" style="color:#94a3b8; font-size:0.68rem;">Tanggal 1 - ${d.harian.length}</span>
        </div>
        <div class="chart-canvas-wrap"><canvas id="dash-chart-daily"></canvas></div>
      </div>
      <div class="dash-chart-card">
        <div class="dash-box-title"><span>${donutTitle}</span></div>
        <div class="chart-canvas-wrap"><canvas id="dash-chart-donut"></canvas></div>
      </div>
    </div>

    ${tier4Html}
  `;

  destroyDashCharts();
  if (window.Chart) {
    const dailyCtx = document.getElementById('dash-chart-daily');
    if (dailyCtx) {
      DASH_STATE.charts.daily = new Chart(dailyCtx, {
        type: 'line',
        data: {
          labels: d.harian.map((x) => x.label),
          datasets: [
            {
              label: 'Total UE Bengkel',
              data: d.harian.map((x) => x.totalUE),
              borderColor: '#2563EB',
              backgroundColor: 'rgba(37, 99, 235, 0.1)',
              fill: true,
              tension: 0.28,
              borderWidth: 2,
              pointRadius: 2
            },
            {
              label: d.modul === 'REGULER' ? 'Reguler Masuk Servis' : 'KPB Masuk Servis',
              data: d.harian.map((x) => x.modulUE),
              borderColor: '#10B981',
              backgroundColor: 'transparent',
              tension: 0.28,
              borderWidth: 2,
              pointRadius: 2
            },
            {
              label: 'Reminder Terkirim',
              data: d.harian.map((x) => x.remSent),
              borderColor: '#F59E0B',
              borderDash: [4, 4],
              backgroundColor: 'transparent',
              tension: 0.28,
              borderWidth: 1.5,
              pointRadius: 1.5
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          animation: prefersReducedMotion ? false : { duration: 420 },
          interaction: { mode: 'index', intersect: false },
          plugins: {
            legend: { position: 'top', labels: { color: '#94A3B8', font: { size: 10 }, boxWidth: 10 } }
          },
          scales: {
            x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#64748B', font: { size: 10 } } },
            y: { beginAtZero: true, grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#64748B', font: { size: 10 } } }
          }
        }
      });
    }

    const donutCtx = document.getElementById('dash-chart-donut');
    if (donutCtx) {
      DASH_STATE.charts.donut = new Chart(donutCtx, {
        type: 'doughnut',
        data: {
          labels: donutLabels,
          datasets: [{
            data: donutValues,
            backgroundColor: donutColors,
            borderWidth: 1,
            borderColor: '#0F172A'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          animation: prefersReducedMotion ? false : { duration: 420 },
          cutout: '66%',
          plugins: {
            legend: { position: 'right', labels: { color: '#CBD5E1', font: { size: 10 }, boxWidth: 10 } }
          }
        }
      });
    }
  }
}

function copyDashSummary() {
  const d = DASH_STATE.lastData;
  if (!d) return;
  const r = d.ringkas;
  const pm = PERIODE_META[d.periode];
  const total = r.target || r.jumlah || 0;
  const suksesCount = d.modul === 'REGULER' ? r.sudahSudahRem : r.sukses;
  const txt = [
    'RINGKASAN DASHBOARD CRM CSM SUTOYO (DEMO DUMMY)',
    `Modul: ${d.modul}`,
    `Periode: ${pm.label}`,
    '----------------------------------------',
    `- Total Target DB: ${fmtN(total)} motor`,
    `- Sudah Direminder: ${fmtN(r.rem)} (${pr(r.rem, total)})`,
    `- Masuk Bengkel: ${fmtN(r.sudah)} (${pr(r.sudah, total)})`,
    `- Efek Reminder: ${fmtN(suksesCount)} unit (${fPct(r.successRate)})`,
    `- Realisasi Omset Reminder: ${fmtRp(r.omsetAktual)}`,
    '----------------------------------------',
    'CRM CSM SUTOYO - AHASS 07064'
  ].join('\n');

  navigator.clipboard.writeText(txt).then(() => {
    const lbl = document.getElementById('copy-dash-label');
    lbl.textContent = 'Laporan WA Disalin';
    setTimeout(() => { lbl.textContent = 'Salin Laporan WA'; }, 1800);
  }).catch(() => {});
}

/* ---------------- TUGAS KPB & DB REGULER OPERATIONAL TABLES ---------------- */
const initialRecords = [
  { id: 1, nama: 'Budi Santoso', nopol: 'AB 4123 XY', motor: 'Vario 160 ABS', kpb: 'ASS1', seg: 'HOT PROSPECT', due: '25 Nov 2026', late: false, done: false, checked: true },
  { id: 2, nama: 'Rina Wulandari', nopol: 'AB 2981 KL', motor: 'Scoopy Stylish', kpb: 'ASS2', seg: 'HOT PROSPECT', due: '25 Nov 2026', late: false, done: false, checked: true },
  { id: 3, nama: 'Dimas Pratama', nopol: 'AB 6054 MN', motor: 'PCX 160 CBS', kpb: 'ASS3', seg: 'PROSPECT', due: '19 Nov 2026 (H+2)', late: true, done: false, checked: true },
  { id: 4, nama: 'Siti Aminah', nopol: 'AB 3310 QR', motor: 'BeAT Street', kpb: 'ASS1', seg: 'REGULAR', due: '26 Nov 2026', late: false, done: false, checked: false },
  { id: 5, nama: 'Hendra Wijaya', nopol: 'AB 5519 ST', motor: 'Stylo 160 ABS', kpb: 'ASS4', seg: 'PROSPECT', due: '20 Nov 2026', late: false, done: true, checked: false },
  { id: 6, nama: 'Nadia Kusuma', nopol: 'AB 7720 UV', motor: 'ADV 160 CBS', kpb: 'ASS2', seg: 'HOT PROSPECT', due: '20 Nov 2026', late: false, done: true, checked: false }
];

const initialRegRecords = [
  { id: 101, nama: 'Agus Setiawan', nopol: 'AB 5120 CD', motor: 'Vario 125 CBS', putaran: 'M2', seg: 'HOT PROSPECT', wa: 'EXISTING', hari: '68 hari', done: false, checked: true },
  { id: 102, nama: 'Dewi Lestari', nopol: 'AB 8821 EF', motor: 'Scoopy Prestige', putaran: 'M3', seg: 'PROSPECT', wa: 'EXISTING', hari: '74 hari', done: false, checked: true },
  { id: 103, nama: 'Fajar Nugroho', nopol: 'AB 3914 GH', motor: 'PCX 160 ABS', putaran: 'M5', seg: 'REGULAR', wa: 'EXISTING', hari: '92 hari', done: false, checked: false },
  { id: 104, nama: 'Lestari Putri', nopol: 'AB 1945 JK', motor: 'BeAT Deluxe', putaran: 'M8', seg: 'PASIF CUSTOMER', wa: 'BELUM DICEK', hari: '146 hari', done: false, checked: false },
  { id: 105, nama: 'Yusuf Maulana', nopol: 'AB 6732 LM', motor: 'Genio CBS', putaran: 'M12', seg: 'PASIF CUSTOMER', wa: 'NON EXIST', hari: '215 hari', done: false, checked: false }
];

let wbRecords = initialRecords.map((r) => ({ ...r }));
let regRecords = initialRegRecords.map((r) => ({ ...r }));

function segClass(seg) {
  if (seg === 'HOT PROSPECT') return 'seg-tag hot';
  if (seg === 'PROSPECT') return 'seg-tag prospect';
  if (seg === 'PASIF CUSTOMER') return 'seg-tag pasif';
  return 'seg-tag';
}

function updateWbStats() {
  const pending = wbRecords.filter((r) => !r.done).length;
  const today = wbRecords.filter((r) => !r.done && !r.late).length;
  const late = wbRecords.filter((r) => !r.done && r.late).length;
  const done = wbRecords.filter((r) => r.done).length;

  document.getElementById('st-pending').textContent = pending;
  document.getElementById('st-today').textContent = today;
  document.getElementById('st-late').textContent = late;
  document.getElementById('st-done').textContent = done;
  document.getElementById('nav-kpb-count').textContent = pending;
}

function renderWbTable() {
  const seg = document.getElementById('wb-filter-seg').value;
  const kpb = document.getElementById('wb-filter-kpb').value;
  const q = document.getElementById('wb-search').value.toLowerCase().trim();

  const filtered = wbRecords.filter((r) => {
    if (seg && r.seg !== seg) return false;
    if (kpb && r.kpb !== kpb) return false;
    if (q && !(r.nama.toLowerCase().includes(q) || r.nopol.toLowerCase().includes(q) || r.motor.toLowerCase().includes(q))) return false;
    return true;
  });

  const tbody = document.getElementById('wb-tbody');
  if (!filtered.length) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:20px; color:#94a3b8;">Tidak ada data KPB yang cocok dengan filter.</td></tr>';
    updateWbStats();
    return;
  }

  tbody.innerHTML = filtered.map((r) => `
    <tr>
      <td><input type="checkbox" ${r.checked ? 'checked' : ''} ${r.done ? 'disabled' : ''} aria-label="Pilih ${r.nama}" onchange="toggleRowCheck('kpb', ${r.id}, this.checked)" /></td>
      <td><strong>${r.nama}</strong><br><span class="tabular" style="font-size:0.7rem; color:#94a3b8;">${r.nopol} · ${r.motor}</span></td>
      <td><span class="seg-tag">${r.kpb}</span></td>
      <td><span class="${segClass(r.seg)}">${r.seg}</span></td>
      <td class="tabular" style="font-size:0.72rem; color:${r.late && !r.done ? '#f87171' : '#cbd5e1'};">${r.due}</td>
      <td>${r.done ? '<span class="status-tag sent"><i class="ph ph-check" aria-hidden="true"></i> Terkirim</span>' : '<span class="status-tag">Menunggu</span>'}</td>
      <td><button type="button" class="row-btn" onclick="openBookingText('kpb', ${r.id})">Teks Booking</button></td>
    </tr>
  `).join('');

  const pendingVis = filtered.filter((r) => !r.done);
  document.getElementById('wb-check-all').checked = pendingVis.length > 0 && pendingVis.every((r) => r.checked);
  updateWbStats();
}

function renderRegTable() {
  const kat = document.getElementById('reg-filter-kat').value;
  const wa = document.getElementById('reg-filter-wa').value;
  const q = document.getElementById('reg-search').value.toLowerCase().trim();

  const filtered = regRecords.filter((r) => {
    if (kat && r.seg !== kat) return false;
    if (wa && r.wa !== wa) return false;
    if (q && !(r.nama.toLowerCase().includes(q) || r.nopol.toLowerCase().includes(q) || r.putaran.toLowerCase().includes(q))) return false;
    return true;
  });

  const existPending = regRecords.filter((r) => !r.done && r.wa === 'EXISTING').length;
  const nonExistPending = regRecords.filter((r) => !r.done && r.wa !== 'EXISTING').length;
  const doneCount = regRecords.filter((r) => r.done).length;
  document.getElementById('reg-belum').textContent = existPending;
  document.getElementById('reg-lain').textContent = nonExistPending;
  document.getElementById('reg-jeda').textContent = 1 + doneCount;
  document.getElementById('nav-reg-count').textContent = existPending + nonExistPending;

  const tbody = document.getElementById('reg-tbody');
  if (!filtered.length) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:20px; color:#94a3b8;">Tidak ada data Reguler yang cocok dengan filter.</td></tr>';
    return;
  }

  tbody.innerHTML = filtered.map((r) => {
    const canSend = r.wa === 'EXISTING' && !r.done;
    return `
      <tr>
        <td><input type="checkbox" ${r.checked && canSend ? 'checked' : ''} ${!canSend ? 'disabled' : ''} aria-label="Pilih ${r.nama}" onchange="toggleRowCheck('reg', ${r.id}, this.checked)" /></td>
        <td><strong>${r.nama}</strong><br><span class="tabular" style="font-size:0.7rem; color:#94a3b8;">${r.nopol} · ${r.motor}</span></td>
        <td><span class="seg-tag">${r.putaran}</span></td>
        <td><span class="${segClass(r.seg)}">${r.seg}</span></td>
        <td><span class="status-tag ${r.wa === 'EXISTING' ? 'sent' : ''}">${r.done ? 'Masa Jeda (Terkirim)' : r.wa}</span></td>
        <td class="tabular" style="font-size:0.72rem;">${r.hari}</td>
        <td><button type="button" class="row-btn" onclick="openBookingText('reg', ${r.id})">Teks Booking</button></td>
      </tr>
    `;
  }).join('');
}

function toggleRowCheck(modul, id, val) {
  const list = modul === 'reg' ? regRecords : wbRecords;
  const row = list.find((r) => r.id === id);
  if (row) row.checked = val;
}

function toggleAllRows(modul, checked) {
  if (modul === 'reg') {
    regRecords.forEach((r) => { if (!r.done && r.wa === 'EXISTING') r.checked = checked; });
    renderRegTable();
  } else {
    wbRecords.forEach((r) => { if (!r.done) r.checked = checked; });
    renderWbTable();
  }
}

function openBookingText(modul, id) {
  const list = modul === 'reg' ? regRecords : wbRecords;
  const r = list.find((item) => item.id === id);
  if (!r) return;
  const drawer = document.getElementById(`wb-drawer-${modul}`);
  document.getElementById(`wb-drawer-${modul}-title`).textContent = `Format Teks Booking WA AHASS 07064 (${r.nopol})`;
  document.getElementById(`wb-drawer-${modul}-log`).textContent =
`BOOKING SERVIS AHASS 07064 SUTOYO
Nama      : ${r.nama}
No Polisi : ${r.nopol}
Unit      : ${r.motor}
Jenis     : ${modul === 'reg' ? 'Servis Berkala Reguler (' + r.putaran + ')' : 'Gratis Servis ' + r.kpb}
Status    : Siap input PKB Draft SA`;
  document.getElementById(`wb-drawer-${modul}-copy`).hidden = false;
  drawer.classList.add('open');
}

function runBulkQueue(modul) {
  if (queueRunning) return;
  const list = modul === 'reg' ? regRecords : wbRecords;
  const targets = list.filter((r) => !r.done && r.checked && (modul === 'kpb' || r.wa === 'EXISTING'));
  const drawer = document.getElementById(`wb-drawer-${modul}`);
  const title = document.getElementById(`wb-drawer-${modul}-title`);
  const log = document.getElementById(`wb-drawer-${modul}-log`);
  document.getElementById(`wb-drawer-${modul}-copy`).hidden = true;
  drawer.classList.add('open');

  if (!targets.length) {
    title.textContent = 'Fonnte Queue Worker';
    log.textContent = 'Tidak ada baris valid yang dicentang. Centang baris berstatus WA Existing / Menunggu atau klik Reset.';
    return;
  }

  queueRunning = true;
  title.textContent = `Queue.gs · Fonnte Batch Worker (${targets.length} item)`;
  log.textContent = `[00:00.0] Enqueue ${targets.length} penerima ke QUEUE_WA (Modul ${modul.toUpperCase()})...\n`;

  targets.forEach((item, index) => {
    setTimeout(() => {
      item.done = true;
      item.checked = false;
      if (modul === 'reg') renderRegTable(); else renderWbTable();
      log.textContent += `[00:00.${(index + 1) * 3}] POST api.fonnte.com/send -> ${item.nama} (${item.nopol}) [200 OK]\n`;
      if (index === targets.length - 1) {
        log.textContent += `[DONE] FU_STATE & LOG_REMINDER diperbarui otomatis. 0 timeout.`;
        queueRunning = false;
      }
    }, (index + 1) * 340);
  });
}

function resetWbDemo(modul) {
  if (queueRunning) return;
  if (modul === 'reg') {
    regRecords = initialRegRecords.map((r) => ({ ...r }));
    document.getElementById('reg-filter-kat').value = '';
    document.getElementById('reg-filter-wa').value = '';
    document.getElementById('reg-search').value = '';
    closeWbDrawer('reg');
    renderRegTable();
  } else {
    wbRecords = initialRecords.map((r) => ({ ...r }));
    document.getElementById('wb-filter-seg').value = '';
    document.getElementById('wb-filter-kpb').value = '';
    document.getElementById('wb-search').value = '';
    closeWbDrawer('kpb');
    renderWbTable();
  }
}

function closeWbDrawer(modul) {
  document.getElementById(`wb-drawer-${modul}`).classList.remove('open');
}

function copyDrawerText(modul) {
  const txt = document.getElementById(`wb-drawer-${modul}-log`).textContent;
  const btn = document.getElementById(`wb-drawer-${modul}-copy`);
  navigator.clipboard.writeText(txt).then(() => {
    btn.textContent = 'Tersalin';
    setTimeout(() => { btn.textContent = 'Salin Teks'; }, 1600);
  }).catch(() => {});
}

/* Template WA Manager */
const savedTemplates = [
  { modul: 'KPB', nama: 'Pengingat KPB H-7 (Ramah)', isi: 'Halo Kak {nama}, motor {tipe_motor} ({nopol}) sudah masuk jadwal Gratis Servis {jenis_kpb} sebelum {jatuh_tempo}.' },
  { modul: 'REGULER', nama: 'Reminder Servis Berkala 2 Bulan', isi: 'Halo Kak {nama}, sudah 2 bulan sejak servis terakhir {tipe_motor} ({nopol}). Yuk booking tanpa antre di AHASS 07064 Sutoyo.' }
];

function renderSavedTemplates() {
  document.getElementById('saved-tpl-list').innerHTML = savedTemplates.map((t, idx) => `
    <div class="saved-tpl-card">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:4px;">
        <span class="seg-tag">${t.modul}</span>
        <button type="button" class="row-btn" onclick="loadTemplateToEditor(${idx})">Muat</button>
      </div>
      <strong>${t.nama}</strong>
      <p>${t.isi}</p>
    </div>
  `).join('');
}

function loadTemplateToEditor(idx) {
  const t = savedTemplates[idx];
  if (!t) return;
  document.getElementById('tpl-modul').value = t.modul;
  document.getElementById('tpl-nama').value = t.nama;
  document.getElementById('tpl-editor').value = t.isi;
  renderComposerPreview();
}

function saveDemoTemplate() {
  const modul = document.getElementById('tpl-modul').value;
  const nama = document.getElementById('tpl-nama').value.trim() || 'Template Baru';
  const isi = document.getElementById('tpl-editor').value.trim();
  if (!isi) return;
  savedTemplates.unshift({ modul, nama, isi });
  renderSavedTemplates();
}

function initComposerCustomers() {
  const sel = document.getElementById('tpl-customer');
  sel.innerHTML = initialRecords.map((r) => `<option value="${r.id}">${r.nama} (${r.nopol} · ${r.motor})</option>`).join('');
  renderComposerPreview();
  renderSavedTemplates();
}

function insertToken(token) {
  const el = document.getElementById('tpl-editor');
  const start = el.selectionStart;
  const end = el.selectionEnd;
  const value = el.value;
  el.value = value.substring(0, start) + token + value.substring(end);
  el.focus();
  el.setSelectionRange(start + token.length, start + token.length);
  renderComposerPreview();
}

function renderComposerPreview() {
  const id = Number(document.getElementById('tpl-customer').value || 1);
  const cust = initialRecords.find((r) => r.id === id) || initialRecords[0];
  const raw = document.getElementById('tpl-editor').value;

  const rendered = raw
    .replaceAll('{nama}', cust.nama)
    .replaceAll('{nopol}', cust.nopol)
    .replaceAll('{tipe_motor}', cust.motor)
    .replaceAll('{jenis_kpb}', cust.kpb)
    .replaceAll('{jatuh_tempo}', cust.due);

  document.getElementById('tpl-preview').textContent = rendered;
  document.getElementById('tpl-char-count').textContent = `${rendered.length} chars`;
}

function copyComposerPreview() {
  const txt = document.getElementById('tpl-preview').textContent;
  const btn = document.getElementById('btn-copy-tpl');
  navigator.clipboard.writeText(txt).then(() => {
    const label = btn.querySelector('span');
    label.textContent = lang === 'en' ? 'Copied' : 'Tersalin';
    setTimeout(() => { label.textContent = copy[lang].tpl_copy_btn; }, 1600);
  }).catch(() => {});
}

/* ---------------- STUDIO ARGON INTERACTIVE SCREENING ROOM ---------------- */
const episodes = [
  {
    id: 'fisika-rem',
    title_id: 'Fisika Rem Saat Nikung (v3 3D Annotated)',
    title_en: 'Braking Physics While Cornering (v3 3D Annotated)',
    desc_id: 'Mengurai gaya sentrifugal, traction circle ban, dan mengapa menekan rem depan secara mendadak membuat motor berdiri tegak saat menikung.',
    desc_en: 'Breaking down centrifugal force, tire traction circles, and why grabbing the front brake mid-corner forces the scooter upright.',
    tags: ['Remotion 2.5D', '3D Annotated Vector', 'Acoustic Lip-Sync', 'Karaoke Subtitle']
  },
  {
    id: 'cvt-gredek',
    title_id: 'Kenapa Motor Matic Gredek di Tarikan Awal?',
    title_en: 'Why Scooters Shudder on Initial Acceleration',
    desc_id: 'Visualisasi penumpukan debu kampas ganda di dalam mangkok kopling CVT serta bagaimana servis berkala mengembalikan akselerasi halus.',
    desc_en: 'Visualizing clutch shoe dust accumulation inside the CVT bell housing and how routine service restores smooth takeoff.',
    tags: ['Procedural SVG Rig', 'CVT Cutaway', 'Voice Synthesis', 'AHM Fact-Check']
  },
  {
    id: 'vapor-lock',
    title_id: 'Matic Los di Turunan & Bahaya Vapor Lock',
    title_en: 'Downhill Brake Fade & Vapor Lock Physics',
    desc_id: 'Menjelaskan titik didih minyak rem DOT 4, terbentuknya gelembung uap saat rem ditahan terus, dan teknik pengereman aman di turunan panjang.',
    desc_en: 'Explaining DOT 4 brake fluid boiling limits, vapor bubble compression during constant braking, and safe downhill scooter techniques.',
    tags: ['Fluid Physics Visual', 'Alive Character Rig', 'Multi-Layer Foley', '9:16 Safe Zone']
  },
  {
    id: 'angin-truk',
    title_id: 'Fisika Angin Truk (Bernoulli) & Blind Spot',
    title_en: 'Truck Slipstream (Bernoulli) & Blind Spot Zones',
    desc_id: 'Edukasi efek hisapan udara bertekanan rendah di sisi kendaraan besar berdasarkan Hukum Bernoulli serta pemetaan zona blind spot.',
    desc_en: 'Educating riders on low-pressure airflow suction beside heavy trucks (Bernoulli principle) and mapping critical blind spots.',
    tags: ['Airflow Vectors', 'Whip-Pan Motion', 'Kinetic Subtitle', 'Safety Education']
  },
  {
    id: 'filter-viscous',
    title_id: 'Mitos Semprot Filter Udara Viscous Honda',
    title_en: 'Myth Busting: Blowing Honda Viscous Air Filters',
    desc_id: 'Alasan ilmiah mengapa filter udara viscous element tidak boleh disemprot angin kompresor karena merusak lapisan minyak penangkap debu mikro.',
    desc_en: 'Why viscous-element air filters must never be blasted with compressed air, which strips the oil coating designed to trap fine dust.',
    tags: ['Macro Vector Diagram', 'Zero Hallucination', 'Nadia & Oli Cast', 'AHM Standard']
  },
  {
    id: 'oli-berkurang',
    title_id: 'Kenapa Oli Matic Berkurang Tanpa Asap Putih?',
    title_en: 'Why Scooter Engine Oil Drops Without White Smoke',
    desc_id: 'Membedah penguapan termal normal (evaporation loss), panas mesin di kemacetan, dan pentingnya pemeriksaan dipstick secara berkala.',
    desc_en: 'Explaining normal thermal evaporation loss, urban stop-and-go heat load, and why routine dipstick inspections protect engine components.',
    tags: ['Thermal Graphics', 'Auto Eye Blink', 'Remotion Pipeline', 'Audio Gating']
  }
];

const stageVideo = document.getElementById('stage-video');
const stageScrubber = document.getElementById('stage-scrubber');
const stageTime = document.getElementById('stage-time');
const speeds = [1.0, 1.25, 1.5];
let speedIdx = 0;

function formatSec(s) {
  if (!Number.isFinite(s)) return '00:00';
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

function updateActiveEpisodeMeta() {
  const ep = episodes[currentEpisodeIdx];
  document.getElementById('active-ep-title').textContent = lang === 'en' ? ep.title_en : ep.title_id;
  document.getElementById('active-ep-desc').textContent = lang === 'en' ? ep.desc_en : ep.desc_id;
  document.getElementById('active-ep-tags').innerHTML = ep.tags.map((t) => `<span class="stack-chip">${t}</span>`).join('');
}

function renderEpisodes() {
  const list = document.getElementById('room-panel-list');
  list.innerHTML = episodes.map((ep, idx) => {
    const active = idx === currentEpisodeIdx;
    const title = lang === 'en' ? ep.title_en : ep.title_id;
    const desc = lang === 'en' ? ep.desc_en : ep.desc_id;
    return `
      <button type="button" class="episode-row ${active ? 'active' : ''}" onclick="loadEpisode(${idx}, true)">
        <span class="ep-thumb">
          <img src="assets/posters/${ep.id}.jpg" alt="${title}" loading="lazy" />
        </span>
        <span class="ep-info">
          <h4>${title}</h4>
          <p>${desc}</p>
        </span>
        <span class="ep-meta">
          <i class="ph ${active ? 'ph-speaker-high' : 'ph-play'}" aria-hidden="true"></i>
          <span>${active ? copy[lang].now_playing : copy[lang].select_ep}</span>
        </span>
      </button>
    `;
  }).join('');
}

function loadEpisode(idx, autoplay) {
  currentEpisodeIdx = (idx + episodes.length) % episodes.length;
  const ep = episodes[currentEpisodeIdx];
  stageVideo.pause();
  stageVideo.src = `assets/videos/${ep.id}.mp4`;
  stageVideo.poster = `assets/posters/${ep.id}.jpg`;
  stageVideo.playbackRate = speeds[speedIdx];
  stageVideo.load();
  stageScrubber.value = 0;
  stageTime.textContent = '00:00 / 00:00';
  updateActiveEpisodeMeta();
  renderEpisodes();
  if (autoplay) {
    stageVideo.play().catch(() => {});
  }
  syncPlayButtonUI();
}

function stepEpisode(delta) {
  loadEpisode(currentEpisodeIdx + delta, true);
}

function togglePlayStage() {
  if (stageVideo.paused) {
    stageVideo.play().catch(() => {});
  } else {
    stageVideo.pause();
  }
  syncPlayButtonUI();
}

function syncPlayButtonUI() {
  const isPaused = stageVideo.paused;
  const icon = document.getElementById('icon-stage-play');
  const label = document.getElementById('label-stage-play');
  icon.className = isPaused ? 'ph ph-play' : 'ph ph-pause';
  label.textContent = isPaused ? copy[lang].play : copy[lang].pause;
}

function toggleMuteStage() {
  stageVideo.muted = !stageVideo.muted;
  document.getElementById('icon-stage-mute').className = stageVideo.muted ? 'ph ph-speaker-slash' : 'ph ph-speaker-high';
}

function cycleSpeedStage() {
  speedIdx = (speedIdx + 1) % speeds.length;
  stageVideo.playbackRate = speeds[speedIdx];
  document.getElementById('btn-stage-speed').textContent = `${speeds[speedIdx].toFixed(2).replace(/0$/, '')}x`;
}

function scrubStage(val) {
  if (!stageVideo.duration) return;
  stageVideo.currentTime = (Number(val) / 100) * stageVideo.duration;
}

stageVideo.addEventListener('timeupdate', () => {
  if (!stageVideo.duration) return;
  stageScrubber.value = (stageVideo.currentTime / stageVideo.duration) * 100;
  stageTime.textContent = `${formatSec(stageVideo.currentTime)} / ${formatSec(stageVideo.duration)}`;
});

stageVideo.addEventListener('loadedmetadata', () => {
  stageTime.textContent = `00:00 / ${formatSec(stageVideo.duration)}`;
});

stageVideo.addEventListener('play', syncPlayButtonUI);
stageVideo.addEventListener('pause', syncPlayButtonUI);
stageVideo.addEventListener('ended', () => {
  stepEpisode(1);
});

function switchRoomTab(tab) {
  document.getElementById('room-panel-list').hidden = tab !== 'list';
  document.getElementById('room-panel-pipe').hidden = tab !== 'pipe';
  document.getElementById('room-tab-list').classList.toggle('active', tab === 'list');
  document.getElementById('room-tab-pipe').classList.toggle('active', tab === 'pipe');
}

/* ---------------- EXPERIENCE SKILL CROSS-HIGHLIGHT ---------------- */
function filterSkill(skill) {
  document.querySelectorAll('.skill-pill').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.skill === skill);
  });

  const entries = document.querySelectorAll('.exp-entry');
  entries.forEach((entry) => {
    const tags = entry.dataset.tags.split(' ');
    if (skill === 'all') {
      entry.classList.remove('dimmed', 'highlighted');
    } else if (tags.includes(skill)) {
      entry.classList.remove('dimmed');
      entry.classList.add('highlighted');
    } else {
      entry.classList.remove('highlighted');
      entry.classList.add('dimmed');
    }
  });

  const proofKey = `proof_${skill}`;
  const noteEl = document.getElementById('skill-proof-note');
  if (copy[lang][proofKey]) {
    noteEl.textContent = copy[lang][proofKey];
  }
}

/* ---------------- COPY EMAIL ---------------- */
function copyEmail() {
  const label = document.getElementById('copy-email-label');
  navigator.clipboard.writeText('satriohajiis@gmail.com').then(() => {
    label.textContent = lang === 'en' ? 'Email Copied' : 'Email Disalin';
    setTimeout(() => { label.textContent = copy[lang].copy_email; }, 1800);
  }).catch(() => {});
}

/* ---------------- INTERSECTION OBSERVER (REVEALS & ACTIVE NAV) ---------------- */
(function initObservers() {
  const reveals = Array.from(document.querySelectorAll('.reveal'));
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const revObs = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('pre-reveal');
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.04, rootMargin: '0px 0px -24px 0px' });

    reveals.forEach((el) => {
      const rect = el.getBoundingClientRect();
      // Only prep subtle entrance for sections strictly below fold when no hash target is open
      if (!window.location.hash && rect.top > window.innerHeight * 0.95) {
        el.classList.add('pre-reveal');
        revObs.observe(el);
      } else {
        el.classList.add('is-visible');
      }
    });

    // Guarantee visibility immediately on hash navigation
    window.addEventListener('hashchange', () => {
      reveals.forEach((el) => {
        el.classList.remove('pre-reveal');
        el.classList.add('is-visible');
      });
    });
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // Active nav link highlight without scroll event listeners
  const navLinks = Array.from(document.querySelectorAll('.nav-menu a'));
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    const navObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((a) => {
            a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`);
          });
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach((sec) => navObs.observe(sec));
  }
})();

/* ---------------- BOOTSTRAP ---------------- */
renderRealDash();
renderWbTable();
renderRegTable();
initComposerCustomers();
updateActiveEpisodeMeta();
renderEpisodes();
syncPlayButtonUI();
