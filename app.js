/* ==========================================================================
   SATRIOHAJI ISTYAWAN | PORTFOLIO INTERACTIVE ENGINE
   Zero scroll event listeners (IntersectionObserver + Pointer Physics)
   ========================================================================== */

let lang = 'id';
let currentEpisodeIdx = 0;
let currentChannelFilter = 'all';
let currentCalcMode = 'reg';
let queueRunning = false;

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------- BILINGUAL DICTIONARY (ZERO EM-DASHES) ---------------- */
const copy = {
  id: {
    nav_work: 'Karya',
    nav_bp: 'Alur Kerja',
    nav_crm: 'Web CRM',
    nav_reels: 'Reels',
    nav_exp: 'Pengalaman',
    nav_contact: 'Kontak',
    cta_contact: 'Hubungi',
    hero_status: 'Yogyakarta / Sukoharjo · Open to Remote',
    hero_kicker: 'CRM Ops · 7-Agent AI · Motion Systems',
    hero_headline: 'Otomasi CRM &amp; <em>Workflow AI</em> Yang Jalan Rapi.',
    hero_subtext: 'Dari ide mentah sampai sistem siap pakai: aplikasi pengingat servis ribuan pelanggan, orkestrasi 7 bot SOCMAGCY (Rust + SQLite), dan produksi Reels lintas brand.',
    cta_reels: 'Tonton Reels',
    cta_demo: 'Lihat Alur Sistem',
    cta_cv: 'Unduh CV',
    hm_1: 'Data CRM/bulan',
    hm_2: 'SOCMAGCY AI',
    hm_3: 'Cum Laude',
    gpa_badge: 'Cum Laude · 3.70',
    lens_crm_note: '12-17% konversi · 48-65% WA aktif',
    lens_workflow_note: 'Atlas · Scout · Scribe · Veto · Forge',
    lens_reels_note: 'Cahaya Sutoyo · Midnight Protocol',
    lens_data_note: 'Excel, SQL, Python & QA',
    sw_kicker: 'Selected Work · 2025-2026',
    sw_heading: 'Sistem & Konten Pilihan',
    sw_lead: 'Cuplikan langsung aset produksi dari VPS SOCMAGCY (Cahaya Sakti Motor Sutoyo & The Midnight Protocol) serta antarmuka Web CRM operasional AHASS 07064.',
    sw_1_title: 'Web App CRM Reminder AHASS',
    sw_1_desc: 'Mengganti follow-up WhatsApp manual satu per satu dengan antrean batch asinkron, scoring segmen, dan dasbor monitoring bulanan.',
    sw_2_title: 'The Midnight Protocol: Lead Masks 1966',
    sw_2_desc: 'Produksi investigasi arsip 16:9 plus 3 Shorts vertikal 9:16 lengkap dengan riset fakta, rekonstruksi visual, dan audit QA Veto.',
    sw_3_title: 'Kampanye Produk H1 Honda BeAT Street',
    sw_3_desc: 'Visual feed multi-varian (Matte Black, Glossy Grey, Matte Brown) untuk dealer resmi Honda Yogyakarta dengan komposisi studio dan copy siap tayang.',
    sw_4_title: 'Pipeline Carousel Edukasi Harian',
    sw_4_desc: 'Alur desain slide otomatis yang di-audit Veto (tonal range, safe-zone, dan konsistensi copy) sebelum masuk antrean tayang.',
    sw_open_demo: 'Coba replika interaktif',
    sw_watch_midnight: 'Putar 3 Shorts',
    sw_watch_csm: 'Putar Reels Cahaya Sutoyo',
    sw_open_flow: 'Lihat alur 7-agent',
    bp_kicker: 'Workflow Architecture',
    bp_heading: 'Dari Ide ke Alur Semi-Otomatis',
    bp_lead: 'Scroll ke bawah atau klik tahapnya untuk melihat bagaimana kerjaan manual diubah menjadi pipeline 7 bot yang terukur, tetap melewati approval manusia sebelum tayang.',
    bp_tab_socmagcy: 'SOCMAGCY · 7-Agent AI QA',
    bp_tab_crm: 'AHASS CRM · Outreach & SQL',
    bp_note: 'Ilustrasi alur & log anonim (bukan live feed VPS).',
    crm_kicker: 'Interactive App Replica',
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
    arch_3_desc: 'Abstraksi akses data dari Google Sheets yang sedang dimigrasikan ke Supabase SQL, menyimpan master KPB, snapshot nota servis, dan log follow-up append-only dengan Auth.gs.',
    reels_kicker: 'SOCMAGCY · Multi-Brand Reels Output',
    reels_heading: 'SOCMAGCY: 7-Agent Reels & Motion Showcase',
    reels_lead: 'Seluruh Reels vertikal 9:16 ini diproduksi lewat sistem 7 bot SOCMAGCY (Rust + SQLite di Linux VPS): mulai riset tren Scout, naskah Scribe, render AlphaCut, QA anti-slop Veto, hingga persetujuan manusia di #approval-gate.',
    room_tab_list: 'Daftar Reels',
    room_tab_pipe: '7-Bot Agent SOCMAGCY',
    ag_atlas: 'Kapten Utama & orchestrator lintas divisi. Menjaga scope-lock tiap brand, preflight check, dan delegasi tugas 1 mention per pesan.',
    ag_scout: 'Riset tren berbasis data & visual intelligence. Wajib kirim 3 angle kontras (Ride the Wave, Twist, Rule-Breaker) tanpa mengarang metrik.',
    ag_scribe: 'Penulis naskah & copywriter direct-response. Patuh sop_voice.md per klien (gaya santai AHASS vs dokumenter investigasi Midnight Protocol).',
    ag_alphacut: 'Director video 9:16 & 16:9 berbasis Remotion Kit v2, 6-Pass Aesthetic Compositor, dan target Motion Quality Score minimal 7,5.',
    ag_canvas: 'Desainer feed & carousel 1080×1350. Patuh brand_kit.json, safe-zone, dan circuit breaker anti-halusinasi produk otomotif.',
    ag_veto: 'Auditor QA anti-slop 4 pilar (100 poin: Teknis, Visual/Motion, Brand/Caption, Retensi). Lulus minimal 85 sebelum masuk #approval-gate.',
    ag_forge: 'Menjaga reliabilitas pipeline & infra: auto-heal berbasis bukti transcript, SQLite Loop-Guard anti-putar antar-bot, Silent Taste Learning per klien (taste_ledger.md), dan Strict Client Scope-Lock agar gaya Cahaya Sutoyo dan The Midnight Protocol tidak pernah tercampur.',
    exp_kicker: 'Track Record',
    exp_heading: 'Rekam Jejak & Keahlian',
    exp_lead: 'Pilih salah satu keahlian di sisi kiri untuk menyaring pengalaman dan proyek nyata yang membuktikannya.',
    skill_filter_title: 'Saring Berdasarkan Keahlian',
    skill_filter_sub: 'Klik untuk menyorot pengalaman terkait.',
    proof_all: 'Menampilkan seluruh pengalaman kerja, workflow 7-bot SOCMAGCY, proyek data analytics, kepemimpinan organisasi, pendidikan S1 Komunikasi (Cum Laude, IPK 3.70, FIBAA), dan sertifikasi resmi.',
    proof_crm: 'Terbukti di AHASS 07064: Web App CRM modular berbasis Google Apps Script, Fonnte WhatsApp API, migrasi Supabase SQL, validitas WA 48-65%, dan segmentasi lead scoring.',
    proof_ai: 'Terbukti lewat SOCMAGCY (7 bot Rust/SQLite/Linux VPS dengan Loop-Guard, Auto-Heal, human approval gate, & taste_ledger.md) serta pipeline video/carousel berbasis JSON dan SKILL.md.',
    proof_data: 'Terbukti lewat validasi 3.900+ baris data bulanan, rekap CSV Meta Business Suite, proyek Bitlabs Academy (Excel, SQL, Python), dan pengelolaan arsip stakeholder.',
    proof_video: 'Terbukti lewat pipeline 7-bot SOCMAGCY (Reels Cahaya Sutoyo & Shorts The Midnight Protocol), 30+ konten dealer bulanan, Meta Ads CTWA, serta produksi video di DPRD Bantul & LINES.',
    proof_sop: 'Terbukti lewat audit kepatuhan Astra Network Operational Standard (NOS), sertifikasi Public Relations Officer BNSP, QA anti-slop Veto, dan koordinasi 18 anggota tim.',
    exp_1: 'Merancang dashboard pengingat servis otomatis (Google Sheets, Apps Script, Fonnte API; sedang migrasi ke Supabase SQL) untuk 3.900+ pelanggan/bulan. Menjaga validitas nomor WA aktif 48-65% dan konversi servis 12-17% di segmen target, menjalankan audit SOP Astra NOS, mengelola copy Meta Ads CTWA, rekap CSV Meta Business Suite, serta minimal 30 konten digital bulanan.',
    exp_socmagcy: 'Merancang sistem orkestrasi 7 bot (Atlas, Scout, Scribe, AlphaCut, Canvas, Veto, Forge) untuk produksi Reels, Shorts, dan carousel lintas brand lengkap dengan Loop-Guard SQLite, Auto-Heal, taste_ledger.md terpisah per klien, dan human approval gate di #approval-gate.',
    exp_2: 'Membersihkan dan menganalisis dataset menggunakan MS Excel, SQL dasar, dan Python dasar untuk mengenali tren perilaku serta menyusun visualisasi rekomendasi keputusan berbasis data.',
    exp_3: 'Merapikan database dokumentasi dan arsip kegiatan pemangku kepentingan di Google Sheets serta memproduksi 12 video dan 5 berita digital untuk diseminasi publik resmi.',
    exp_4: 'Mengoordinasikan 18 anggota tim dokumentasi dengan 95% output konten tepat waktu dan mengelola strategi konten digital untuk 3 kampanye utama (engagement naik hingga 15%).',
    edu_head: 'S1 Ilmu Komunikasi (Public Relations) & Sertifikasi',
    exp_5: 'Lulus Dengan Pujian (152 SKS, terakreditasi internasional FIBAA). Tersertifikasi Public Relations Officer (BNSP 2024), Business Data Analytics (Bitlabs Academy 2024), dan Business Development Bootcamp (Rocket Digital Academy 2025).',
    contact_kicker: 'Get In Touch',
    contact_heading: 'Mari bangun sistem & konten yang rapi.',
    contact_sub: 'Berdomisili di Yogyakarta / Sukoharjo dan terbuka untuk kerja remote (Indonesia / global). Fokus pada peran CRM Operations, Marketing Automation, Data Analysis, AI Content Workflow, dan PR/Comms.',
    copy_email: 'Salin Email',
    back_top: 'Kembali ke atas',
    play: 'Putar',
    pause: 'Jeda',
    now_playing: 'Sedang diputar',
    select_ep: 'Pilih'
  },
  en: {
    nav_work: 'Work',
    nav_bp: 'Workflows',
    nav_crm: 'CRM App',
    nav_reels: 'Reels',
    nav_exp: 'Experience',
    nav_contact: 'Contact',
    cta_contact: 'Contact',
    hero_status: 'Yogyakarta / Sukoharjo · Open to Remote',
    hero_kicker: 'CRM Ops · 7-Agent AI · Motion Systems',
    hero_headline: 'CRM Automation &amp; <em>AI Workflows</em> Built To Ship.',
    hero_subtext: 'From raw idea to working system: high-volume service reminder apps, a 7-bot SOCMAGCY orchestrator (Rust + SQLite), and multi-brand vertical Reels.',
    cta_reels: 'Watch Reels',
    cta_demo: 'Explore Workflows',
    cta_cv: 'Download CV',
    hm_1: 'CRM Records/mo',
    hm_2: 'SOCMAGCY AI',
    hm_3: 'Cum Laude',
    gpa_badge: 'Cum Laude · 3.70',
    lens_crm_note: '12-17% conversion · 48-65% active WA',
    lens_workflow_note: 'Atlas · Scout · Scribe · Veto · Forge',
    lens_reels_note: 'Cahaya Sutoyo · Midnight Protocol',
    lens_data_note: 'Excel, SQL, Python & QA',
    sw_kicker: 'Selected Work · 2025-2026',
    sw_heading: 'Selected Systems & Reels',
    sw_lead: 'Real production assets pulled directly from the SOCMAGCY VPS (Cahaya Sakti Motor Sutoyo & The Midnight Protocol) alongside the AHASS 07064 CRM app replica.',
    sw_1_title: 'AHASS CRM Reminder Web App',
    sw_1_desc: 'Replaced one-by-one manual WhatsApp follow-ups with async batch queues, segment scoring, and monthly monitoring dashboards.',
    sw_2_title: 'The Midnight Protocol: Lead Masks 1966',
    sw_2_desc: 'Archival documentary 16:9 plus 3 vertical 9:16 Shorts backed by factual research, visual reconstruction, and Veto QA audits.',
    sw_3_title: 'Honda BeAT Street H1 Product Campaign',
    sw_3_desc: 'Multi-variant feed design (Matte Black, Glossy Grey, Matte Brown) for an official Honda dealer in Yogyakarta with studio lighting and publish-ready copy.',
    sw_4_title: 'Daily Educational Carousel Pipeline',
    sw_4_desc: 'Structured slide production audited by Veto (tonal range, safe-zones, and copy checks) before entering the publish queue.',
    sw_open_demo: 'Open interactive replica',
    sw_watch_midnight: 'Play 3 Shorts',
    sw_watch_csm: 'Play Cahaya Sutoyo Reels',
    sw_open_flow: 'View 7-agent flow',
    bp_kicker: 'Workflow Architecture',
    bp_heading: 'From Idea to Semi-Automated Workflow',
    bp_lead: 'Scroll down or click any stage to see how repetitive manual work becomes a measurable 7-bot pipeline with human approval before publish.',
    bp_tab_socmagcy: 'SOCMAGCY · 7-Agent AI QA',
    bp_tab_crm: 'AHASS CRM · Outreach & SQL',
    bp_note: 'Illustrative diagram & anonymized log (not a live VPS feed).',
    crm_kicker: 'Interactive App Replica',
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
    arch_3_desc: 'Data layer currently migrating from Google Sheets to Supabase SQL, storing KPB masters, service invoice snapshots, and append-only follow-up logs with Auth.gs role control.',
    reels_kicker: 'SOCMAGCY · Multi-Brand Reels Output',
    reels_heading: 'SOCMAGCY: 7-Agent Reels & Motion Showcase',
    reels_lead: 'Every 9:16 vertical Reel here ran through the 7-bot SOCMAGCY system (Rust + SQLite on Linux VPS): Scout trend research, Scribe scripting, AlphaCut rendering, Veto anti-slop QA, and human sign-off in #approval-gate.',
    room_tab_list: 'Reels List',
    room_tab_pipe: '7-Bot SOCMAGCY Roster',
    ag_atlas: 'Lead planner & cross-division orchestrator. Enforces brand scope-lock, preflight checks, and single-mention task routing.',
    ag_scout: 'Data-driven trend & visual intelligence researcher. Delivers 3 contrasting angles (Ride the Wave, Twist, Rule-Breaker) with zero invented metrics.',
    ag_scribe: 'Scriptwriter & direct-response copywriter following per-client sop_voice.md (casual AHASS tone vs investigative Midnight Protocol).',
    ag_alphacut: '9:16 & 16:9 video director running Remotion Kit v2, 6-Pass Aesthetic Compositing, and a 7.5+ Motion Quality Score bar.',
    ag_canvas: 'Feed & 1080×1350 carousel designer enforcing brand_kit.json, safe-zones, and product-accuracy circuit breakers.',
    ag_veto: '4-pillar anti-slop QA auditor (100 pts: Tech, Visual/Motion, Brand/Caption, Retention). Must score 85+ before #approval-gate.',
    ag_forge: 'Pipeline reliability & infra owner: transcript-backed auto-heal, SQLite Loop-Guard against bot loops, per-client taste_ledger.md learning, and strict scope isolation between Cahaya Sutoyo and The Midnight Protocol.',
    exp_kicker: 'Track Record',
    exp_heading: 'Experience & Capabilities',
    exp_lead: 'Select any capability on the left to highlight the real roles and projects behind it.',
    skill_filter_title: 'Filter by Capability',
    skill_filter_sub: 'Click to highlight matching experience.',
    proof_all: 'Showing all work experience, 7-bot SOCMAGCY workflow, data analytics projects, leadership roles, Communication degree (Cum Laude, GPA 3.70, FIBAA), and certifications.',
    proof_crm: 'Proven at AHASS 07064: modular Google Apps Script CRM web app, Fonnte WhatsApp API, ongoing Supabase SQL migration, 48-65% WA validity, and multi-variable lead scoring.',
    proof_ai: 'Proven via SOCMAGCY (7 bots on Rust/SQLite/Linux VPS with Loop-Guard, Auto-Heal, human approval gates, and taste_ledger.md) plus JSON/SKILL.md content pipelines.',
    proof_data: 'Proven through 3,900+ monthly customer records, Meta Business Suite CSV recaps, Bitlabs Academy projects (Excel, SQL, Python), and stakeholder archive organization.',
    proof_video: 'Proven via the 7-bot SOCMAGCY pipeline (Cahaya Sutoyo Reels & The Midnight Protocol Shorts), 30+ monthly dealer posts, Meta Ads CTWA, plus video production at DPRD Bantul & LINES.',
    proof_sop: 'Proven via Astra Network Operational Standard (NOS) compliance audits, BNSP Public Relations Officer certification, Veto anti-slop QA, and leading an 18-member team.',
    exp_1: 'Built automated service reminder dashboards (Google Sheets, Apps Script, Fonnte API; migrating to Supabase SQL) for 3,900+ monthly customers. Sustained 48-65% active WA validity and 12-17% service conversion, audited Astra NOS SOPs, and managed Meta Ads CTWA copy, Meta Business Suite CSV recaps, plus 30+ monthly posts.',
    exp_socmagcy: 'Engineered a 7-bot orchestration system (Atlas, Scout, Scribe, AlphaCut, Canvas, Veto, Forge) producing multi-brand Reels, Shorts, and carousels with SQLite Loop-Guard, Auto-Heal, isolated taste_ledger.md memory, and human approval gates.',
    exp_2: 'Cleaned and analyzed datasets using MS Excel, basic SQL, and basic Python to spot behavioral trends and build clear data-backed visualizations.',
    exp_3: 'Organized stakeholder documentation archives in Google Sheets and produced 12 videos plus 5 digital news articles for official public information channels.',
    exp_4: 'Coordinated an 18-member documentation team maintaining 95% on-time content delivery and ran digital strategies across 3 main campaigns (up to 15% engagement lift).',
    edu_head: 'B.A. in Communication Science (PR) & Certifications',
    exp_5: 'Graduated Cum Laude (152 credits, FIBAA internationally accredited). Certified Public Relations Officer (BNSP 2024), Business Data Analytics (Bitlabs Academy 2024), and Business Development Bootcamp (Rocket Digital Academy 2025).',
    contact_kicker: 'Get In Touch',
    contact_heading: 'Let us build clear systems and content.',
    contact_sub: 'Based in Yogyakarta / Sukoharjo and open to remote roles (Indonesia / global). Focused on CRM Operations, Marketing Automation, Data Analysis, AI Content Workflows, and PR/Comms.',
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
  renderBpBlueprint();
  renderEpisodes();
  updateActiveEpisodeMeta();
  syncPlayButtonUI();
  const mqBand = document.getElementById('marquee-band');
  const mqLabel = document.getElementById('marquee-label');
  if (mqBand && mqLabel) {
    mqLabel.textContent = mqBand.classList.contains('is-paused') ? copy[lang].play : copy[lang].pause;
  }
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
    workflow: 'lens_workflow_note',
    reels: 'lens_reels_note',
    data: 'lens_data_note'
  };
  const captionEl = document.getElementById('lens-caption');
  captionEl.setAttribute('data-i18n', noteMap[mode] || 'lens_crm_note');
  captionEl.textContent = copy[lang][noteMap[mode] || 'lens_crm_note'];

  if (mode === 'crm') {
    document.getElementById('crm-workbench').scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
  } else if (mode === 'workflow') {
    document.getElementById('workflow-blueprint').scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
  } else if (mode === 'reels') {
    document.getElementById('socmagcy-reels').scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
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
  { id: 6, nama: 'Nila Kusuma', nopol: 'AB 7720 UV', motor: 'ADV 160 CBS', kpb: 'ASS2', seg: 'HOT PROSPECT', due: '20 Nov 2026', late: false, done: true, checked: false }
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

/* ---------------- SOCMAGCY 7-AGENT MULTI-BRAND REELS ROOM ---------------- */
const episodes = [
  {
    id: 'csm-ban-tubeless',
    channel: 'csm',
    channelLabel: 'Cahaya Sutoyo',
    title_id: '3 Biang Kerok Ban Tubeless Kempes Pelan',
    title_en: '3 Hidden Causes of Slow Tubeless Tire Leaks',
    desc_id: 'Bedah praktis karet pentil getas, oksidasi bibir velg, dan rembes halus tambalan lama lengkap dengan trik cek air sabun sebelum asal ganti ban.',
    desc_en: 'Practical breakdown of cracked valve stems, rim bead oxidation, and pinhole patch leaks with the quick soapy-water check before replacing tires.',
    tags: ['Cahaya Sutoyo', 'SOCMAGCY 7-Bot', 'AlphaCut Remotion', 'Veto QA Passed']
  },
  {
    id: 'csm-pulang-liburan',
    channel: 'csm',
    channelLabel: 'Cahaya Sutoyo',
    title_id: 'POV Pulang Liburan Motor Penuh Lumpur',
    title_en: 'Post-Trip Muddy Scooter: 3 Owner Reactions',
    desc_id: 'Format POV ringan membandingkan reaksi didiemin dulu, semprot air kencang ke seal/kelistrikan, vs bilas wajar lalu cek motor di AHASS Sutoyo.',
    desc_en: 'Relatable POV comparing leaving dried mud on brake gaps, blasting seals with high-pressure water, vs safe rinsing and routine AHASS inspection.',
    tags: ['Cahaya Sutoyo', 'POV Retention', 'Scribe Copy', 'AHASS 07064']
  },
  {
    id: 'csm-top3-nataru',
    channel: 'csm',
    channelLabel: 'Cahaya Sutoyo',
    title_id: 'Top 3 Skutik 160cc Buat Rute Nataru',
    title_en: 'Top 3 Honda 160cc Scooters for Holiday Routes',
    desc_id: 'Perbandingan spek resmi Stylo 160 (kota), PCX 160 RoadSync (touring santai), dan ADV 160 RoadSync (jalur bukit) sesuai bobot, jok, tangki, dan bagasi.',
    desc_en: 'Official spec comparison across Stylo 160 (city), PCX 160 RoadSync (relaxed touring), and ADV 160 RoadSync (hill routes) by weight, seat height, tank, and storage.',
    tags: ['Cahaya Sutoyo', 'H1 Product Reel', 'Official AHM Spec', 'brand_kit.json']
  },
  {
    id: 'midnight-short1-nota',
    channel: 'midnight',
    channelLabel: 'The Midnight Protocol',
    title_id: 'Lead Masks 1966 · Short 1: Nota Terakhir',
    title_en: 'Lead Masks 1966 · Short 1: The Final Note',
    desc_id: '20 Agustus 1966, Brasil: dua teknisi ditemukan tanpa luka dengan secarik catatan "18:30 menelan kapsul" dan topeng timah di puncak bukit Morro do Vintém.',
    desc_en: 'August 20, 1966, Brazil: two technicians found without injuries alongside handmade lead masks and a note reading "18:30 swallow capsules."',
    tags: ['The Midnight Protocol', 'Remotion V6', 'Investigative Short', '-14.5 LUFS']
  },
  {
    id: 'midnight-short2-topeng',
    channel: 'midnight',
    channelLabel: 'The Midnight Protocol',
    title_id: 'Lead Masks 1966 · Short 2: Topeng Timah',
    title_en: 'Lead Masks 1966 · Short 2: Why Lead Masks?',
    desc_id: 'Mengapa dua teknisi elektronik berpengalaman memotong pelat logam menjadi topeng mata sebelum mendaki di tengah gerimis? Rekonstruksi berdasarkan arsip kasus.',
    desc_en: 'Why did two experienced electronics technicians cut metal sheets into eye masks before hiking into the rain? Archive-backed visual reconstruction.',
    tags: ['The Midnight Protocol', 'Archival Reconstruction', 'Scope-Locked Tone', '9:16 Vertical']
  },
  {
    id: 'midnight-short3-bar',
    channel: 'midnight',
    channelLabel: 'The Midnight Protocol',
    title_id: 'Lead Masks 1966 · Short 3: Saksi di Bar',
    title_en: 'Lead Masks 1966 · Short 3: The Bar Witness',
    desc_id: 'Kesaksian pelayan bar dua jam sebelum kejadian: membeli air mineral, dua jas hujan, dan sikap gelisah terus melihat jam tangan seolah mengejar jadwal.',
    desc_en: 'Two hours before discovery, a bartender saw them buy mineral water and raincoats while anxiously checking the watch as if racing a schedule.',
    tags: ['The Midnight Protocol', 'Documentary Pacing', 'Human Approval Gate', 'Veto QA']
  }
];

function getVisibleEpisodes() {
  if (currentChannelFilter === 'all') return episodes.map((ep, idx) => ({ ep, idx }));
  return episodes.map((ep, idx) => ({ ep, idx })).filter(({ ep }) => ep.channel === currentChannelFilter);
}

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
  const chEl = document.getElementById('active-ep-channel');
  if (chEl) {
    chEl.textContent = ep.channelLabel;
    chEl.classList.toggle('midnight', ep.channel === 'midnight');
  }
  document.getElementById('active-ep-title').textContent = lang === 'en' ? ep.title_en : ep.title_id;
  document.getElementById('active-ep-desc').textContent = lang === 'en' ? ep.desc_en : ep.desc_id;
  document.getElementById('active-ep-tags').innerHTML = ep.tags.map((t) => `<span class="stack-chip">${t}</span>`).join('');
}

function renderEpisodes() {
  const list = document.getElementById('room-panel-list');
  const visible = getVisibleEpisodes();
  const listLabel = document.getElementById('room-list-label');
  if (listLabel) listLabel.textContent = `${copy[lang].room_tab_list} (${visible.length})`;

  list.innerHTML = visible.map(({ ep, idx }) => {
    const active = idx === currentEpisodeIdx;
    const title = lang === 'en' ? ep.title_en : ep.title_id;
    const desc = lang === 'en' ? ep.desc_en : ep.desc_id;
    return `
      <button type="button" class="episode-row ${active ? 'active' : ''}" onclick="loadEpisode(${idx}, true)">
        <span class="ep-thumb">
          <img src="assets/posters/${ep.id}.jpg" alt="${title}" loading="lazy" width="60" height="106" />
        </span>
        <span class="ep-info">
          <span class="ep-channel-chip ${ep.channel === 'midnight' ? 'midnight' : ''}">${ep.channelLabel}</span>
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

function filterReelChannel(channel) {
  currentChannelFilter = channel;
  ['all', 'csm', 'midnight'].forEach((ch) => {
    const btn = document.getElementById(`ch-btn-${ch}`);
    if (btn) btn.classList.toggle('active', ch === channel);
  });
  const visible = getVisibleEpisodes();
  if (visible.length && !visible.some((v) => v.idx === currentEpisodeIdx)) {
    loadEpisode(visible[0].idx, false);
  } else {
    renderEpisodes();
  }
  switchRoomTab('list');
}

function loadEpisode(idx, autoplay) {
  currentEpisodeIdx = (idx + episodes.length) % episodes.length;
  const ep = episodes[currentEpisodeIdx];
  stageVideo.pause();
  stageVideo.src = `assets/videos/${ep.id}.mp4`;
  stageVideo.poster = `assets/posters/${ep.id}.jpg`;
  delete stageVideo.dataset.poster;
  delete stageVideo.dataset.src;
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
  const visible = getVisibleEpisodes();
  if (!visible.length) return;
  const pos = visible.findIndex((v) => v.idx === currentEpisodeIdx);
  const nextPos = (pos + delta + visible.length) % visible.length;
  loadEpisode(visible[nextPos].idx, true);
}

/* Marquee Pause/Play Toggle (WCAG 2.2.2 — no aria-pressed since label toggles) */
function toggleMarquee() {
  const band = document.getElementById('marquee-band');
  const icon = document.getElementById('marquee-icon');
  const label = document.getElementById('marquee-label');
  if (!band) return;
  const paused = band.classList.toggle('is-paused');
  if (icon) icon.className = paused ? 'ph ph-play' : 'ph ph-pause';
  if (label) label.textContent = paused ? copy[lang].play : copy[lang].pause;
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

/* ---------------- INTERSECTION OBSERVER (MWG FALLBACKS + ACTIVE NAV) ---------------- */
(function initObservers() {
  const supportsViewTimeline = CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
  const reveals = Array.from(document.querySelectorAll('.reveal'));

  if (!supportsViewTimeline && !prefersReducedMotion && 'IntersectionObserver' in window) {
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
      if (!window.location.hash && rect.top > window.innerHeight * 0.95) {
        el.classList.add('pre-reveal');
        revObs.observe(el);
      } else {
        el.classList.add('is-visible');
      }
    });

    window.addEventListener('hashchange', () => {
      reveals.forEach((el) => {
        el.classList.remove('pre-reveal');
        el.classList.add('is-visible');
      });
    });
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // MWG Lazy-load media fallback when HTMLMediaElement.prototype.loading is absent
  if (!Object.hasOwn(HTMLMediaElement.prototype, 'loading') && 'IntersectionObserver' in window) {
    const lazyMedia = document.querySelectorAll('video[loading="lazy"], audio[loading="lazy"][controls]');
    const mediaObs = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const m = entry.target;
        if (m.dataset.poster) { m.poster = m.dataset.poster; delete m.dataset.poster; }
        if (m.dataset.src) { m.src = m.dataset.src; delete m.dataset.src; }
        if (m.dataset.preload) { m.preload = m.dataset.preload; delete m.dataset.preload; }
        m.load();
        obs.unobserve(m);
      });
    }, { rootMargin: '240px 0px' });

    lazyMedia.forEach((m) => {
      if (m.hasAttribute('poster')) { m.dataset.poster = m.getAttribute('poster'); m.removeAttribute('poster'); }
      if (m.hasAttribute('src')) { m.dataset.src = m.getAttribute('src'); m.removeAttribute('src'); }
      if (m.hasAttribute('preload') && m.getAttribute('preload') !== 'none') {
        m.dataset.preload = m.getAttribute('preload');
      }
      m.preload = 'none';
      mediaObs.observe(m);
    });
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

/* ---------------- SCROLL-DRIVEN BUSINESS PROCESS BLUEPRINT ---------------- */
let bpActivePipeline = 'socmagcy';
let bpActiveStep = 0;
let bpObserver = null;

const BP_PIPELINES = {
  socmagcy: {
    badge: {
      id: 'SOCMAGCY · 7 Bots · Rust + SQLite',
      en: 'SOCMAGCY · 7 Bots · Rust + SQLite'
    },
    nodeLabels: {
      id: ['Riset', 'Konteks', 'Produksi', 'Gate QA', 'Arsip'],
      en: ['Scout', 'Scope', 'Build', 'Veto QA', 'Archive']
    },
    steps: {
      id: [
        {
          num: '01', tag: 'Scout + Atlas', tagType: '',
          title: 'Riset Tren & Brief Terstruktur',
          desc: '<code>Scout</code> menarik data tren nyata & visual DNA lalu mengirim 3 angle kontras (Ride the Wave, Twist, Rule-Breaker). <code>Atlas</code> merangkumnya ke Content Plan.',
          summary: 'Tidak ada ide brosur generik atau metrik karangan: jika data belum tersedia, sistem berhenti dengan status WAIT_OWNER dan meminta data riil.',
          io: ['Sinyal tren & referensi', 'Scout + Atlas Content Plan', 'Brief masuk antrean'],
          chips: ['Atlas', 'Scout', '3 Contrast Angles'],
          log: 'bot=scout -> channel=#riset-trend\nangles=["ride_wave", "out_of_box", "rule_breaker"]\nhand_off=@Atlas  no_hallucination=ENFORCED'
        },
        {
          num: '02', tag: 'Scope-Lock', tagType: '',
          title: 'Konteks Klien & Naskah Scribe',
          desc: 'Aturan brand dikunci ketat via <code>brand_kit.json</code>, <code>sop_voice.md</code>, dan <code>taste_ledger.md</code> per klien sebelum <code>Scribe</code> menulis naskah & caption.',
          summary: 'Strict Client Scope-Lock memastikan gaya santai AHASS Cahaya Sutoyo tidak pernah bocor ke nada investigasi dokumenter The Midnight Protocol.',
          io: ['brand_kit + taste_ledger', 'Scribe script & caption', 'Preflight pass'],
          chips: ['Scribe', 'Scope-Lock', 'taste_ledger.md'],
          log: 'scope_lock=CLIENT_ISOLATED\nloaded=["sop_voice.md", "brand_kit.json"]\nscribe_output=["hook", "script", "caption.txt"]'
        },
        {
          num: '03', tag: 'Production', tagType: 'live',
          title: 'Produksi AlphaCut & Canvas + Forge',
          desc: '<code>AlphaCut</code> merender Reels 9:16 & Shorts (Remotion Kit v2, 6-Pass Compositor). <code>Canvas</code> mendesain carousel 1080×1350. <code>Forge</code> menjaga auto-heal & Loop-Guard.',
          summary: 'State tiap giliran bot direkam di SQLite socmagcy.db sehingga proses aman dari infinite loop antar-bot dan mudah dipulihkan jika render berat perlu dilanjut.',
          io: ['Naskah & aset tervalidasi', 'AlphaCut / Canvas / Forge', 'Draft MP4 & PNG'],
          chips: ['AlphaCut', 'Canvas', 'Forge', 'SQLite Loop-Guard'],
          log: 'runtime="linux-vps"  db="socmagcy.db"\nrender="6-pass_compositor"  autoheal="forge_doctor.py"\nloop_guard=ACTIVE  motion_target=">=7.5"'
        },
        {
          num: '04', tag: 'Veto + Owner', tagType: 'gate',
          title: 'Audit QA Veto & #approval-gate',
          desc: '<code>Veto</code> menilai 4 pilar (100 poin: Teknis, Visual/Motion, Brand/Caption, Retensi). Lulus minimal 85 baru boleh masuk antrean ACC manusia di <code>#approval-gate</code>.',
          summary: 'Setiap koreksi dari manusia langsung tersimpan lewat Silent Taste Learning agar revisi yang sama tidak terulang di episode berikutnya.',
          io: ['Draft + audit/report.json', 'Skor Veto + review Owner', 'PASS / REVISE'],
          chips: ['Veto QA 85+', '#approval-gate', 'Silent Learning'],
          log: 'bot=veto  channel=#qa-review\nrubric="T:25 | V:30 | B:25 | R:20"  pass_bar=">=85"\ngate="#approval-gate"  decision=PASS'
        },
        {
          num: '05', tag: 'Output / Archive', tagType: 'live',
          title: 'Ready_To_Post & Arsip SOCMAGCY',
          desc: 'Paket final (MP4, cover 9:16, thumbnail, caption) dirapikan otomatis ke <code>Ready_To_Post</code> dan diunggah ke Google Drive arsip beserta riwayat lengkapnya.',
          summary: 'Konten siap tayang untuk Cahaya Sutoyo dan The Midnight Protocol dengan kualitas terukur serta jejak produksi yang bisa diaudit ulang.',
          io: ['Paket APPROVED', 'Export & archive Drive', 'Media + caption final'],
          chips: ['Ready_To_Post', 'Cahaya Sutoyo', 'Midnight Protocol'],
          log: 'status=READY_TO_PUBLISH  archive="SOCMAGCY_ARCHIVE"\nclients=["cahaya-sakti-motor-sutoyo", "the-midnight-protocol"]\naudit_trail=SAVED'
        }
      ],
      en: [
        {
          num: '01', tag: 'Scout + Atlas', tagType: '',
          title: 'Trend Research & Structured Brief',
          desc: '<code>Scout</code> gathers real trend signals & visual DNA with 3 contrasting angles (Ride the Wave, Twist, Rule-Breaker). <code>Atlas</code> structures the Content Plan.',
          summary: 'Zero generic brochure ideas or fabricated metrics: if live data is missing, the bot halts with WAIT_OWNER and asks for verified input.',
          io: ['Trend signals & refs', 'Scout + Atlas plan', 'Queued brief'],
          chips: ['Atlas', 'Scout', '3 Contrast Angles'],
          log: 'bot=scout -> channel=#riset-trend\nangles=["ride_wave", "out_of_box", "rule_breaker"]\nhand_off=@Atlas  no_hallucination=ENFORCED'
        },
        {
          num: '02', tag: 'Scope-Lock', tagType: '',
          title: 'Client Scope & Scribe Script',
          desc: 'Rules lock tightly inside <code>brand_kit.json</code>, <code>sop_voice.md</code>, and per-client <code>taste_ledger.md</code> before <code>Scribe</code> writes the script & caption.',
          summary: 'Strict Client Scope-Lock stops casual AHASS tone from ever leaking into The Midnight Protocol documentary voice.',
          io: ['brand_kit + taste_ledger', 'Scribe script & caption', 'Preflight pass'],
          chips: ['Scribe', 'Scope-Lock', 'taste_ledger.md'],
          log: 'scope_lock=CLIENT_ISOLATED\nloaded=["sop_voice.md", "brand_kit.json"]\nscribe_output=["hook", "script", "caption.txt"]'
        },
        {
          num: '03', tag: 'Production', tagType: 'live',
          title: 'AlphaCut, Canvas & Forge Engine',
          desc: '<code>AlphaCut</code> renders 9:16 Reels & Shorts (Remotion Kit v2, 6-Pass Compositor). <code>Canvas</code> builds 1080×1350 carousels. <code>Forge</code> owns auto-heal & Loop-Guard.',
          summary: 'Bot turns persist inside SQLite socmagcy.db so pipelines never spiral into bot-to-bot loops and stay resumable across long renders.',
          io: ['Validated script & specs', 'AlphaCut / Canvas / Forge', 'Draft MP4 & PNG'],
          chips: ['AlphaCut', 'Canvas', 'Forge', 'SQLite Loop-Guard'],
          log: 'runtime="linux-vps"  db="socmagcy.db"\nrender="6-pass_compositor"  autoheal="forge_doctor.py"\nloop_guard=ACTIVE  motion_target=">=7.5"'
        },
        {
          num: '04', tag: 'Veto + Owner', tagType: 'gate',
          title: 'Veto QA Audit & #approval-gate',
          desc: '<code>Veto</code> grades 4 pillars (100 pts: Tech, Visual/Motion, Brand/Caption, Retention). Only 85+ passes advance to human sign-off at <code>#approval-gate</code>.',
          summary: 'Owner corrections record silently into taste_ledger.md so repeated mistakes disappear across subsequent runs.',
          io: ['Draft + audit/report.json', 'Veto score + Owner ACC', 'PASS / REVISE'],
          chips: ['Veto QA 85+', '#approval-gate', 'Silent Learning'],
          log: 'bot=veto  channel=#qa-review\nrubric="T:25 | V:30 | B:25 | R:20"  pass_bar=">=85"\ngate="#approval-gate"  decision=PASS'
        },
        {
          num: '05', tag: 'Output / Archive', tagType: 'live',
          title: 'Ready_To_Post & SOCMAGCY Archive',
          desc: 'Approved packs (MP4, 9:16 covers, thumbnails, captions) move cleanly into <code>Ready_To_Post</code> and sync to Google Drive archives with full traceability.',
          summary: 'Multi-brand output ships consistently for Cahaya Sutoyo and The Midnight Protocol with measurable QA trails.',
          io: ['APPROVED pack', 'Archive sync', 'Media + caption'],
          chips: ['Ready_To_Post', 'Cahaya Sutoyo', 'Midnight Protocol'],
          log: 'status=READY_TO_PUBLISH  archive="SOCMAGCY_ARCHIVE"\nclients=["cahaya-sakti-motor-sutoyo", "the-midnight-protocol"]\naudit_trail=SAVED'
        }
      ]
    }
  },
  crm: {
    badge: {
      id: 'AHASS CRM · 3.900+ Data/Bln · Sheets → Supabase SQL',
      en: 'AHASS CRM · 3,900+ Records/Mo · Sheets → Supabase SQL'
    },
    nodeLabels: {
      id: ['Manual', 'Skoring', 'Queue', 'Audit', 'SQL Loop'],
      en: ['Manual', 'Scoring', 'Queue', 'Audit', 'SQL Loop']
    },
    steps: {
      id: [
        {
          num: '01', tag: 'Bottleneck Awal', tagType: '',
          title: 'Follow-Up Manual & Data Tersebar',
          desc: 'Awalnya pengiriman pengingat servis untuk ribuan pelanggan dilakukan satu per satu lewat WhatsApp, rawan terlewat dan sulit dievaluasi.',
          summary: 'Memetakan alur kerja cabang: kapan pelanggan jatuh tempo KPB/servis reguler, siapa yang pasif, dan data apa saja yang wajib dibersihkan.',
          io: ['Export 3.900+ baris/bln', 'Mapping alur & celah', 'Struktur master bersih'],
          chips: ['Data Hygiene', 'Process Mapping', 'KPB / Reguler'],
          log: 'stage=01_audit  monthly_records="3900+"\nissue=["manual_wa_click", "untracked_dormant_leads"]\ngoal="batch_outreach + traceable_conversion"'
        },
        {
          num: '02', tag: 'Segmentasi', tagType: '',
          title: 'Segmentasi & Multi-Variable Lead Scoring',
          desc: 'Database dikelompokkan jadi Hot Prospect, Prospect, Regular, dan Passive berdasarkan usia, pekerjaan, penghasilan, jalur migrasi, dan siklus beli.',
          summary: 'Pelanggan pasif lebih mudah dideteksi dan lead otomatis diprioritaskan agar tim sales/bengkel fokus ke segmen paling siap.',
          io: ['Master pelanggan & nota', 'Aturan scoring Excel/Sheets', 'Antrean prioritas wilayah'],
          chips: ['Lead Scoring', 'Segmentation', 'Google Sheets'],
          log: 'stage=02_segment\nsegments=["HOT_PROSPECT","PROSPECT","REGULAR","PASSIVE"]\nrouting="by_territory"  active_wa_validity="48-65%"'
        },
        {
          num: '03', tag: 'Automation Engine', tagType: 'live',
          title: 'Apps Script + Fonnte API Queue Worker',
          desc: 'Time-Driven Triggers memproses pengiriman pesan terpersonalisasi ({nama}, {nopol}, {tipe_motor}) dalam batch kecil agar aman dari timeout.',
          summary: 'Menghilangkan klik manual berulang sekaligus menyimpan status pengiriman secara real-time untuk tindak lanjut berikutnya.',
          io: ['Antrean segmen + template', 'Apps Script + Fonnte API', 'Log status pengiriman'],
          chips: ['Apps Script', 'Fonnte REST API', 'Batch Queue'],
          log: 'stage=03_queue  worker="time_driven_trigger"\nbatch_size="20-30/cycle"  placeholders=["{nama}","{nopol}"]\ntimeout_guard=ENABLED'
        },
        {
          num: '04', tag: 'SOP & Review', tagType: 'gate',
          title: 'Cek SOP Astra NOS & Pelacakan Balasan',
          desc: 'Setiap komunikasi harian dan administrasi tindak lanjut tetap diaudit sesuai panduan SOP Astra NOS bersama tim sales dan operasional.',
          summary: 'Nomor tidak valid dicatat untuk perapihan berkala sehingga validitas WA aktif bertahan di 48-65%.',
          io: ['Log balasan & status WA', 'Audit SOP Astra NOS', 'Daftar perbaikan nomor'],
          chips: ['Astra NOS SOP', 'Delivery Check', 'WA Hygiene'],
          log: 'stage=04_check  sop="astra_nos_review"\nactive_wa_validity="48-65%"\nfeedback="flag_invalid_numbers_for_cleanup"'
        },
        {
          num: '05', tag: 'Migrasi SQL & Hasil', tagType: 'live',
          title: 'Migrasi Supabase SQL & Evaluasi 12-17%',
          desc: 'Evaluasi bulanan melacak unit entry, konversi servis (12-17% di segmen target), dan rekap CSV Meta Business Suite sambil migrasi ke Supabase SQL.',
          summary: 'Perpindahan bertahap dari spreadsheet ke database relasional membuat query histori dan pelaporan bulanan lebih cepat serta rapi.',
          io: ['Log follow-up + nota', 'Supabase SQL (migrasi)', 'Matriks konversi bulanan'],
          chips: ['Supabase SQL', 'Meta Ads CTWA', '12-17% Conv.'],
          log: 'stage=05_loop  migration="sheets_to_supabase_sql"\ntarget_conversion="12-17%"\nmonthly_matrix=["UE","channel_perf","ctwa_csv"]'
        }
      ],
      en: [
        {
          num: '01', tag: 'Initial Bottleneck', tagType: '',
          title: 'Manual Follow-Ups & Scattered Data',
          desc: 'Sending service reminders to thousands of customers one by one on WhatsApp was slow, easy to miss, and hard to evaluate.',
          summary: 'Mapped branch workflows: when KPB or regular services come due, which leads turned dormant, and which fields needed cleanup.',
          io: ['3,900+ rows/mo export', 'Workflow gap mapping', 'Clean master schema'],
          chips: ['Data Hygiene', 'Process Mapping', 'KPB / Regular'],
          log: 'stage=01_audit  monthly_records="3900+"\nissue=["manual_wa_click", "untracked_dormant_leads"]\ngoal="batch_outreach + traceable_conversion"'
        },
        {
          num: '02', tag: 'Segmentation', tagType: '',
          title: 'Segmentation & Multi-Variable Lead Scoring',
          desc: 'Grouped customers into Hot Prospect, Prospect, Regular, and Passive using age, occupation, income, migration path, and buying cycle.',
          summary: 'Dormant accounts surface quickly and leads route by territory so sales and service teams focus where impact is highest.',
          io: ['Customer & invoice data', 'Sheets scoring formulas', 'Territory lead queue'],
          chips: ['Lead Scoring', 'Segmentation', 'Google Sheets'],
          log: 'stage=02_segment\nsegments=["HOT_PROSPECT","PROSPECT","REGULAR","PASSIVE"]\nrouting="by_territory"  active_wa_validity="48-65%"'
        },
        {
          num: '03', tag: 'Automation Engine', tagType: 'live',
          title: 'Apps Script + Fonnte API Queue Worker',
          desc: 'Time-Driven Triggers process personalized reminders ({nama}, {nopol}, {tipe_motor}) in small batches safely under execution limits.',
          summary: 'Replaces repetitive manual clicks while writing delivery states back to the log for follow-up tracking.',
          io: ['Segmented queue + template', 'Apps Script + Fonnte API', 'Delivery status log'],
          chips: ['Apps Script', 'Fonnte REST API', 'Batch Queue'],
          log: 'stage=03_queue  worker="time_driven_trigger"\nbatch_size="20-30/cycle"  placeholders=["{nama}","{nopol}"]\ntimeout_guard=ENABLED'
        },
        {
          num: '04', tag: 'SOP & Review', tagType: 'gate',
          title: 'Astra NOS Check & Validity Tracking',
          desc: 'Daily follow-up communication and admin logs are reviewed against Astra NOS guidelines alongside sales and operations teams.',
          summary: 'Inactive numbers are flagged for ongoing cleansing so active WhatsApp validity stays within 48-65%.',
          io: ['Reply & delivery logs', 'Astra NOS SOP review', 'Cleanup action list'],
          chips: ['Astra NOS SOP', 'Delivery Check', 'WA Hygiene'],
          log: 'stage=04_check  sop="astra_nos_review"\nactive_wa_validity="48-65%"\nfeedback="flag_invalid_numbers_for_cleanup"'
        },
        {
          num: '05', tag: 'SQL Migration & Loop', tagType: 'live',
          title: 'Supabase SQL Migration & 12-17% Loop',
          desc: 'Monthly matrices track unit entry, targeted conversion (12-17%), and Meta Business Suite CSV recaps while migrating to Supabase SQL.',
          summary: 'Moving gradually from spreadsheets to relational SQL keeps history queries faster, cleaner, and easier to audit.',
          io: ['Follow-up + invoice logs', 'Supabase SQL (migrating)', 'Monthly KPI matrix'],
          chips: ['Supabase SQL', 'Meta Ads CTWA', '12-17% Conv.'],
          log: 'stage=05_loop  migration="sheets_to_supabase_sql"\ntarget_conversion="12-17%"\nmonthly_matrix=["UE","channel_perf","ctwa_csv"]'
        }
      ]
    }
  }
};

function buildBpStepsDom() {
  const list = document.getElementById('bp-steps-list');
  if (!list) return;
  const pipe = BP_PIPELINES[bpActivePipeline];
  const steps = pipe.steps[lang];
  list.innerHTML = `<div class="bp-rail" aria-hidden="true"><div class="bp-rail-fill" id="bp-rail-fill"></div></div>` +
    steps.map((s, idx) => `
      <button type="button" class="bp-step${idx === bpActiveStep ? ' active' : (idx < bpActiveStep ? ' done' : '')}" data-step="${idx}" onclick="setBpStep(${idx})">
        <div class="bp-step-head">
          <span class="bp-step-num">STAGE ${s.num}</span>
          <span class="bp-step-tag${s.tagType ? ' ' + s.tagType : ''}">${s.tag}</span>
        </div>
        <div class="bp-step-title">${s.title}</div>
        <div class="bp-step-desc">${s.desc}</div>
      </button>
    `).join('');

  if (bpObserver) bpObserver.disconnect();
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    bpObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const idx = Number(entry.target.dataset.step);
          if (!Number.isNaN(idx) && idx !== bpActiveStep) {
            bpActiveStep = idx;
            updateBpStageVisuals();
          }
        }
      });
    }, { rootMargin: '-32% 0px -42% 0px', threshold: 0.1 });
    list.querySelectorAll('.bp-step').forEach((el) => bpObserver.observe(el));
  }
}

function updateBpStageVisuals() {
  const pipe = BP_PIPELINES[bpActivePipeline];
  if (!pipe) return;
  const steps = pipe.steps[lang];
  const s = steps[bpActiveStep];
  if (!s) return;

  const badge = document.getElementById('bp-pipeline-badge');
  const counter = document.getElementById('bp-stage-counter');
  const fill = document.getElementById('bp-rail-fill');
  const titleEl = document.getElementById('bp-stage-title');
  const sumEl = document.getElementById('bp-stage-summary');
  const ioEl = document.getElementById('bp-stage-io');
  const chipsEl = document.getElementById('bp-stage-chips');
  const logEl = document.getElementById('bp-stage-log');
  const noteEl = document.getElementById('bp-stage-note');
  const prevBtn = document.getElementById('bp-prev-btn');
  const nextBtn = document.getElementById('bp-next-btn');
  if (!titleEl) return;

  badge.textContent = pipe.badge[lang];
  counter.textContent = `${s.num} / 0${steps.length}`;
  if (fill) fill.style.height = `${((bpActiveStep + 1) / steps.length) * 100}%`;
  titleEl.textContent = s.title;
  sumEl.textContent = s.summary;
  const ioLabels = lang === 'en' ? ['Input', 'Process', 'Output'] : ['Input', 'Proses', 'Output'];
  ioEl.innerHTML = s.io.map((val, i) => `<div class="bp-io-cell"><span>${ioLabels[i]}</span><strong>${val}</strong></div>`).join('');
  chipsEl.innerHTML = s.chips.map((c) => `<span class="bp-chip">${c}</span>`).join('');
  logEl.textContent = s.log;
  if (noteEl) noteEl.textContent = copy[lang].bp_note;
  if (prevBtn) prevBtn.disabled = bpActiveStep === 0;
  if (nextBtn) nextBtn.disabled = bpActiveStep === steps.length - 1;

  document.querySelectorAll('#bp-steps-list .bp-step').forEach((btn, idx) => {
    btn.classList.toggle('active', idx === bpActiveStep);
    btn.classList.toggle('done', idx < bpActiveStep);
  });

  pipe.nodeLabels[lang].forEach((lbl, i) => {
    const lblEl = document.getElementById(`bp-node-lbl-${i}`);
    const nodeEl = document.getElementById(`bp-node-${i}`);
    if (lblEl) lblEl.textContent = lbl;
    if (nodeEl) {
      nodeEl.classList.toggle('active', i === bpActiveStep);
      nodeEl.classList.toggle('done', i < bpActiveStep);
    }
    if (i < 4) {
      const edgeEl = document.getElementById(`bp-edge-${i}`);
      if (edgeEl) edgeEl.classList.toggle('lit', i < bpActiveStep);
    }
  });
}

function renderBpBlueprint() {
  const tabSoc = document.getElementById('bp-tab-socmagcy');
  const tabCrm = document.getElementById('bp-tab-crm');
  if (tabSoc) tabSoc.classList.toggle('active', bpActivePipeline === 'socmagcy');
  if (tabCrm) tabCrm.classList.toggle('active', bpActivePipeline === 'crm');
  buildBpStepsDom();
  updateBpStageVisuals();
}

function switchBpPipeline(key) {
  if (!BP_PIPELINES[key]) return;
  bpActivePipeline = key;
  bpActiveStep = 0;
  renderBpBlueprint();
}

function setBpStep(idx) {
  bpActiveStep = Math.max(0, Math.min(4, idx));
  updateBpStageVisuals();
}

function stepBp(delta) {
  setBpStep(bpActiveStep + delta);
}

/* ---------------- SCROLL PROGRESS BAR (MWG: JS fallback only if unsupported) ---------------- */
(function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar || prefersReducedMotion || CSS.supports('animation-timeline', 'scroll()')) return;
  let ticking = false;
  function updateBar() {
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateBar);
    }
  }, { passive: true });
  updateBar();
})();

/* ---------------- BOOTSTRAP ---------------- */
renderBpBlueprint();
renderRealDash();
renderWbTable();
renderRegTable();
initComposerCustomers();
updateActiveEpisodeMeta();
renderEpisodes();
syncPlayButtonUI();
