/* ============================================================
   GENEVERSE - script.js (VERSI FINAL UTUH - SEMUA REVISI)
   ============================================================ */
const CONFIG = {
  API_URL: 'https://script.google.com/macros/s/AKfycbyXzHWgE7i5Hs9Re9e_xSkRMmpTlWBrRWHWoT5T0OI_b-Pk6knZ4P-MTt6Me4tAPviFPA/exec',
  APP_VERSION: '10.0.0'
};

const STATE = {
  student: null, activePage: 'home', progress: {}, badges: [], history: [],
  pretestAnswers: {}, pretestIndex: 0,
  finalAnswers: {}, finalIndex: 0,
  quiz1Answers: {}, quiz1Index: 0,
  quiz2Answers: {}, quiz2Index: 0,
  teacher: null, ttsPlayingId: null
};

window.ICONS = {
  clipboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 2h6a2 2 0 0 1 2 2v1h2a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2V4a2 2 0 0 1 2-2z"/><path d="M9 12h6M9 16h4"/></svg>',
  folder: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
  flask: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"/></svg>',
  target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>',
  flag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22V4a2 2 0 0 1 2-2h9l-1.5 4L15 10H6"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.5 8.5 22.5 9.5 17.5 14.5 18.5 21.5 12 18 5.5 21.5 6.5 14.5 1.5 9.5 8.5 8.5 12 2"/></svg>',
  award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M8.5 13.5L7 22l5-3 5 3-1.5-8.5"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><rect x="7" y="12" width="3" height="6"/><rect x="12" y="8" width="3" height="10"/><rect x="17" y="5" width="3" height="13"/></svg>',
  puzzle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>'
};

/* ================= TTS ================= */
function stopTTS() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  STATE.ttsPlayingId = null;
  updateTTSButtons();
}
function speakText(text, btnId, lang = 'id-ID') {
  if (!('speechSynthesis' in window)) { showToast('Browser tidak mendukung TTS', 'warning'); return; }
  if (STATE.ttsPlayingId === btnId) { stopTTS(); return; }
  stopTTS();
  setTimeout(() => {
    const utt = new SpeechSynthesisUtterance(text);
    utt.lang = lang; utt.rate = 0.95; utt.pitch = 1.0; utt.volume = 1.0;
    const voices = window.speechSynthesis.getVoices();
    const idVoice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith('id'));
    if (idVoice) utt.voice = idVoice;
    STATE.ttsPlayingId = btnId;
    updateTTSButtons();
    utt.onend = () => { STATE.ttsPlayingId = null; updateTTSButtons(); };
    utt.onerror = () => { STATE.ttsPlayingId = null; updateTTSButtons(); };
    window.speechSynthesis.speak(utt);
    showToast('Membacakan materi...', 'info', 2000);
  }, 120);
}
function updateTTSButtons() {
  document.querySelectorAll('.btn-tts').forEach(btn => {
    const id = btn.dataset.ttsId;
    const label = btn.querySelector('.tts-label');
    if (id === STATE.ttsPlayingId) { btn.classList.add('playing'); if (label) label.textContent = 'Berhenti'; }
    else { btn.classList.remove('playing'); if (label) label.textContent = 'Dengarkan'; }
  });
}

/* ================= VIDEO MODAL ================= */
function openVideoModal(videoId, title, caption, type) {
  let iframeHtml = '';
  if (type === 'youtube') iframeHtml = `<div class="video-wrap"><iframe src="https://www.youtube.com/embed/${videoId}" allowfullscreen></iframe></div>`;
  else if (type === 'drive') iframeHtml = `<div class="video-wrap"><iframe src="https://drive.google.com/file/d/${videoId}/preview" allow="autoplay; fullscreen" allowfullscreen></iframe></div>`;
  else iframeHtml = `<div class="video-wrap"><video controls preload="metadata"><source src="${videoId}" type="video/mp4"></video></div>`;
  showModal(`🎥 ${title}`, `
    <div class="video-modal-wrap">${iframeHtml}
      ${caption ? `<p class="video-caption">${caption}</p>` : ''}
      <p style="font-size:.82rem;color:var(--text-light);margin-top:8px;">Jika video tidak muncul, pastikan berbagi Drive sudah "Siapa saja yang memiliki link".</p>
    </div>`);
}

/* ================= NAVIGASI ================= */
function goToPage(page) {
  stopTTS();
  const subPages = ['pretest','casefile','library','lab','mission1','mission2','quiz1','quiz2','puzzle','report','final','reflection','references'];
  const isSubPage = subPages.indexOf(page) !== -1;
  const mainTarget = isSubPage ? 'dashboard' : page;
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + mainTarget);
  if (target) target.classList.add('active');
  document.querySelectorAll('.content-section').forEach(el => el.classList.add('hidden'));
  if (isSubPage) {
    const sec = document.getElementById('content-' + page);
    if (sec) sec.classList.remove('hidden');
  } else if (mainTarget === 'dashboard') {
    const dash = document.getElementById('content-dashboard');
    if (dash) dash.classList.remove('hidden');
  }
  STATE.activePage = page;
  window.scrollTo(0, 0);
  try {
    if (page === 'login') loadRoster();
    if (page === 'dashboard') renderDashboard();
    if (page === 'pretest') renderPretest();
    if (page === 'casefile') renderCaseFile();
    if (page === 'library') renderLibrary();
    if (page === 'lab') renderLabGreenhouse();
    if (page === 'mission1') renderMission1();
    if (page === 'mission2') renderMission2();
    if (page === 'quiz1') renderQuiz('quiz_mendel1', QUIZ_MENDEL1, 'quiz1Container');
    if (page === 'quiz2') renderQuiz('quiz_mendel2', QUIZ_MENDEL2, 'quiz2Container');
    if (page === 'puzzle') renderCrossword();
    if (page === 'report') renderReport();
    if (page === 'final') renderFinal();
    if (page === 'reflection') renderReflection();
    if (page === 'references') renderReferences();
    if (page === 'teacher') initTeacherPage();
  } catch (err) { console.error('Render error:', err); }
  const titles = {
    dashboard:'Dashboard', pretest:'Pre-Test', casefile:'Case File',
    library:'Genetic Library', lab:'Genetic Lab', mission1:'Mission 1',
    mission2:'Mission 2', quiz1:'Kuis M1', quiz2:'Kuis M2', puzzle:'Teka-Teki Silang',
    report:'Mission Report', final:'Final Evaluation', reflection:'Reflection',
    references:'Daftar Pustaka'
  };
  const titleEl = document.getElementById('pageTitle');
  if (titleEl && titles[page]) titleEl.textContent = titles[page];
  const sb = document.querySelector('.sidebar');
  if (sb) { sb.classList.remove('open'); sb.style.transform = ''; }
}

function toggleSidebar() {
  const sb = document.querySelector('.sidebar');
  if (!sb) return;
  const isOpen = sb.classList.contains('open');
  if (isOpen) {
    sb.classList.remove('open');
    sb.style.transform = '';
  } else {
    sb.classList.add('open');
    sb.style.transform = 'translateX(0)';
  }
  if (!isOpen) {
    setTimeout(() => {
      document.addEventListener('click', function closeOnClickOutside(ev) {
        if (!sb.contains(ev.target) && !ev.target.closest('.menu-toggle')) {
          sb.classList.remove('open');
          sb.style.transform = '';
          document.removeEventListener('click', closeOnClickOutside);
        }
      });
    }, 100);
  }
}

function logout() {
  if (!confirm('Yakin ingin keluar?')) return;
  stopTTS();
  STATE.student = null; STATE.progress = {}; STATE.badges = [];
  localStorage.removeItem('geneverse_student');
  goToPage('home');
  showToast('Berhasil keluar', 'info');
}

/* ================= RESET AKTIVITAS ================= */
function resetAllActivities() {
  if (!confirm('⚠️ HATI-HATI!\n\nReset ini akan menghapus:\n• Semua jawaban Pre-Test, Kuis, Final\n• Semua jawaban Case File\n• Semua jawaban Teka-Teki Silang\n• Semua laporan & refleksi\n• Semua badge\n\nNilai di Google Sheets TIDAK dihapus — hanya data di browser ini.\n\nYakin ingin reset?')) return;
  localStorage.removeItem('geneverse_cf_mission1');
  localStorage.removeItem('geneverse_cf_mission2');
  localStorage.removeItem('geneverse_cw');
  localStorage.removeItem('geneverse_report');
  localStorage.removeItem('geneverse_reflection');
  STATE.progress = {}; STATE.badges = []; STATE.history = [];
  showToast('✅ Semua aktivitas berhasil direset. Silakan mulai dari awal!', 'success');
  goToPage('dashboard');
}

/* ================= TOAST & MODAL ================= */
function showToast(msg, type = 'info', duration = 3000) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg; toast.className = 'toast ' + type; toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), duration);
}
function showModal(title, bodyHtml) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = bodyHtml;
  document.getElementById('modal').classList.add('show');
}

/* ================= PETUNJUK PENGGUNAAN ================= */
function showHelp() {
  const helpTabs = [
    { id:'umum', label:'Mulai', html:`
      <h4>Selamat datang di GENEVERSE! 🕵️</h4>
      <p>Kamu berperan sebagai <b>Detektif Genetika</b>. Tugasmu menyelidiki rahasia pewarisan sifat.</p>
      <h4>Cara Masuk</h4>
      <ol>
        <li>Di halaman depan, klik <b>MULAI PETUALANGAN</b>.</li>
        <li>Pilih namamu dari daftar (kalau namamu belum ada, tanya gurumu).</li>
        <li>Klik <b>Masuk ke GENEVERSE</b>.</li>
      </ol>
      <h4>Melihat Menu</h4>
      <ul>
        <li>Kalau pakai laptop: menu ada di <b>sebelah kiri</b>.</li>
        <li>Kalau pakai HP: ketuk tombol <b>☰</b> di kiri atas untuk melihat menu. Klik ☰ lagi atau klik di luar menu untuk menutupnya.</li>
        <li>Untuk keluar: klik <b>Keluar</b> di bawah menu.</li>
      </ul>
      <h4>Kalau Bingung</h4>
      <p>Klik tombol <b>?</b> di kanan atas untuk membuka panduan ini kapan saja.</p>
    `},
    { id:'casefile', label:'Case File', html:`
      <h4>Case File (Berkas Kasus)</h4>
      <p>Di sini ada <b>2 kasus</b> yang harus kamu pecahkan <b>bersama kelompok</b>:</p>
      <ul>
        <li><b>Kasus 1</b> — Misteri sifat keluarga (Furry/Smooth)</li>
        <li><b>Kasus 2</b> — Rahasia dua sifat keturunan (Furry + Horns)</li>
      </ul>
      <h4>Alur Kerja Kelompok</h4>
      <ol>
        <li><b>Bentuk kelompok</b> (3–4 siswa).</li>
        <li>Baca kedua kasus dengan teliti.</li>
        <li>Gunakan <b>Mission 1</b> &amp; <b>Mission 2</b> untuk mencoba simulasi dan mengumpulkan data.</li>
        <li>Buka <b>Mission Report</b> → isi <b>laporan penyelidikan</b> + <b>jawab 5 pertanyaan Case File</b> (tombol <b>📝 Jawab Pertanyaan Case File</b> ada di Mission setelah selesai).</li>
        <li><b>Presentasikan</b> hasil laporan di depan kelas bersama kelompokmu.</li>
      </ol>
      <p><b>Catatan:</b> Jawaban Case File hanya tersimpan di browser — tidak dikirim ke Google Sheets.</p>
    `},
    { id:'library', label:'Library', html:`
      <h4>Genetic Library</h4>
      <p>6 subbab: A (Prinsip Dasar), B (Percobaan Mendel), C (Istilah), D (Hukum Mendel I), E (Hukum Mendel II), F (Penyimpangan Semu).</p>
      <p><b>Semua tab bisa diklik bebas</b> — tidak perlu menyelesaikan kuis untuk pindah subbab.</p>
      <ul>
        <li><b>Dengarkan</b> — TTS membacakan materi.</li>
        <li><b>Berhenti</b> — menghentikan TTS.</li>
        <li><b>Tonton Video</b> — memutar video pembelajaran dari Google Drive.</li>
        <li><b>Coba Simulasi</b> — membuka Lab.</li>
        <li><b>Kuis Pemahaman</b> — kuis singkat 4 soal (tidak disimpan ke Google Sheets).</li>
      </ul>
    `},
    { id:'lab', label:'Lab', html:`
      <h4>Genetic Lab (Rumah Kaca Persilangan)</h4>
      <p>Ada <b>2 permainan</b> di sini:</p>
      <h4>1. Rak Bunga Puzzle 🌱</h4>
      <ol>
        <li>Pilih mode (Monohibrid/Dihibrid), Ayah, dan Ibu.</li>
        <li>Klik <b>Jalankan Simulasi</b> → muncul rak bunga.</li>
        <li>Pot <b>Parental (P)</b> sudah tampil. Pot <b>F1 & F2</b> masih tanda <b>?</b>.</li>
        <li>Klik pot F1/F2 → warnanya berganti: ? → Ungu → Putih → ?</li>
        <li>Tebak warna yang benar!</li>
      </ol>
      <h4>2. Puzzle Punnett Square 🧩</h4>
      <ol>
        <li>Klik kotak warna di <b>Bank Alel</b> (U = ungu, P = putih).</li>
        <li>Klik kotak kosong di Punnett Square untuk menempelkan.</li>
        <li>Ulangi sampai semua terisi.</li>
      </ol>
      <p>Klik <b>Periksa Jawaban</b> → muncul ✓ (benar) atau ✗ (salah) + kunci + penjelasan.</p>
    `},
    { id:'mission', label:'Mission', html:`
      <h4>Mission Challenge (Tantangan)</h4>
      <p>Ada <b>2 misi</b>:</p>
      <ul>
        <li>🎯 <b>Mission 1</b> — Monohibrid (Furry/Smooth)</li>
        <li>🎯 <b>Mission 2</b> — Dihibrid (Furry+Horns)</li>
      </ul>
      <h4>3 Level Kesulitan</h4>
      <ul>
        <li><b>Mudah</b> — genotipe Ibu sudah ditentukan.</li>
        <li><b>Sedang</b> — kamu harus menebak genotipe Ibu yang benar.</li>
        <li><b>Sulit</b> — tantangan khusus dengan target tertentu.</li>
      </ul>
      <h4>Cara Main</h4>
      <ol>
        <li>Pilih level (Mudah/Sedang/Sulit).</li>
        <li>Klik salah satu tombol <b>alel Ibu</b> (FF/Ff/ff atau FfHh/dll).</li>
        <li>Klik <b>▶ RUN TRIAL</b>.</li>
        <li>Lihat monster <b>Offspring</b> + Punnett Square.</li>
        <li>Baca <b>Penjelasan Ilmiah</b> yang muncul di bawah.</li>
      </ol>
      <h4>Setelah Selesai</h4>
      <p>Kalau benar, muncul tombol <b>📝 Jawab Pertanyaan Case File</b>. Klik untuk mengisi jawaban dan menyimpannya di <b>Mission Report</b>.</p>
    `},
    { id:'kuis', label:'Kuis M1/M2', html:`
      <h4>Kuis M1 & Kuis M2</h4>
      <ul>
        <li><b>Kuis M1</b> — 5 soal tentang Hukum Mendel I (Monohibrid).</li>
        <li><b>Kuis M2</b> — 5 soal tentang Hukum Mendel II (Dihibrid).</li>
      </ul>
      <h4>Cara Kerjakan</h4>
      <ol>
        <li>Klik menu <b>Kuis M1</b> atau <b>Kuis M2</b>.</li>
        <li>Pilih jawaban A/B/C/D.</li>
        <li>Klik <b>Berikutnya</b> untuk soal selanjutnya.</li>
        <li>Di soal terakhir klik <b>Kirim Jawaban</b>.</li>
        <li>Nilaimu langsung tersimpan di Google Sheets.</li>
      </ol>
    `},
    { id:'puzzle', label:'Teka-Teki', html:`
      <h4>Teka-Teki Silang</h4>
      <p>Game santai untuk mengisi waktu luang.</p>
      <ol>
        <li>Pilih paket (ada 3 paket berbeda).</li>
        <li>Baca petunjuk <b>Mendatar</b> dan <b>Menurun</b>.</li>
        <li>Klik kotak jawaban di grid, ketik hurufnya.</li>
        <li>Klik <b>Periksa Jawaban</b> → kotak hijau = benar, merah = salah.</li>
        <li>Klik <b>Ganti Paket</b> untuk main soal lain.</li>
        <li>Klik <b>Hapus Data</b> atau <b>Main Lagi</b> untuk mulai ulang.</li>
      </ol>
    `},
    { id:'report', label:'Report', html:`
      <h4>Mission Report</h4>
      <p>Di sini kamu menulis laporan penyelidikan <b>bersama kelompok</b>.</p>
      <h4>Bagian Laporan</h4>
      <ul>
        <li>Judul kasus</li>
        <li>Identifikasi masalah</li>
        <li>Hasil analisis persilangan</li>
        <li>Hasil simulasi</li>
        <li>Kesimpulan</li>
      </ul>
      <p><b>Jawaban Case File</b> (yang kamu isi di Mission) otomatis muncul di bawah laporan. Siap dipresentasikan!</p>
      <p>Klik <b>Simpan Laporan</b> agar tidak hilang.</p>
    `},
    { id:'final', label:'Final', html:`
      <h4>Final Evaluation</h4>
      <p>20 soal pilihan ganda untuk menguji seluruh pemahamanmu.</p>
      <ol>
        <li>Klik menu <b>Final Evaluation</b>.</li>
        <li>Kerjakan soal satu per satu.</li>
        <li>Gunakan <b>Berikutnya</b>/<b>Sebelumnya</b> untuk pindah soal.</li>
        <li>Klik <b>Kirim Jawaban</b> di soal terakhir.</li>
        <li>Nilaimu langsung dihitung & disimpan di Google Sheets.</li>
      </ol>
      <p>Kalau nilaimu ≥ 75, kamu dapat badge <b>Master Genetic Detective</b>! 🏆</p>
    `},
    { id:'reflection', label:'Reflection', html:`
      <h4>Reflection & Achievement</h4>
      <p>Di sini kamu menulis refleksi belajar.</p>
      <h4>4 Pertanyaan Refleksi</h4>
      <ul>
        <li>Apa pengetahuan baru yang kamu peroleh?</li>
        <li>Bagian mana yang paling mudah?</li>
        <li>Bagian mana yang masih sulit?</li>
        <li>Bagaimana simulasi GENEVERSE membantumu?</li>
      </ul>
      <p>Klik <b>Simpan Refleksi</b> agar tersimpan.</p>
    `},
    { id:'reset', label:'Reset', html:`
      <h4>Reset Aktivitas</h4>
      <p>Kalau kamu ingin mengulang semua aktivitas dari awal:</p>
      <ol>
        <li>Buka <b>Dashboard</b>.</li>
        <li>Scroll ke bawah.</li>
        <li>Klik tombol <b>🔄 Reset Aktivitas</b>.</li>
        <li>Konfirmasi.</li>
      </ol>
      <p><b>Yang dihapus:</b> jawaban Pre-Test, Kuis, Final, Case File, Teka-Teki, laporan, refleksi, dan badge di browser.</p>
      <p><b>Yang TIDAK dihapus:</b> nilai di Google Sheets.</p>
    `}
  ];
  let html = `<div class="help-tabs">`;
  helpTabs.forEach((t, i) => { html += `<button class="help-tab ${i===0?'active':''}" onclick="switchHelpTab('${t.id}', this)">${t.label}</button>`; });
  html += `</div><div id="helpContent" class="help-content">${helpTabs[0].html}</div>`;
  window.__helpTabs = helpTabs;
  showModal('📖 Petunjuk Penggunaan GENEVERSE', html);
}
function switchHelpTab(id, btn) {
  document.querySelectorAll('.help-tab').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  const tab = window.__helpTabs.find(t => t.id === id);
  const c = document.getElementById('helpContent');
  if (tab && c) c.innerHTML = tab.html;
}

/* ================= API ================= */
async function apiGet(params) {
  const url = new URL(CONFIG.API_URL);
  Object.keys(params).forEach(k => url.searchParams.set(k, params[k]));
  const res = await fetch(url.toString(), { method: 'GET', redirect: 'follow' });
  if (!res.ok) throw new Error('Network error: ' + res.status);
  return res.json();
}
async function apiPost(data) {
  const res = await fetch(CONFIG.API_URL, { method: 'POST', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(data) });
  if (!res.ok) throw new Error('Network error: ' + res.status);
  return res.json();
}

/* ================= LOGIN ================= */
async function loadRoster() {
  const loading = document.getElementById('rosterLoading');
  const form = document.getElementById('rosterForm');
  const err = document.getElementById('rosterError');
  if (!loading || !form || !err) return;
  loading.classList.remove('hidden'); form.classList.add('hidden'); err.classList.add('hidden');
  try {
    const res = await apiGet({ action: 'getRoster' });
    if (res.status !== 'ok') throw new Error(res.message || 'Gagal');
    const select = document.getElementById('studentSelect');
    select.innerHTML = '<option value="">-- Pilih Nama --</option>';
    res.data.forEach(s => {
      const opt = document.createElement('option');
      opt.value = s.id; opt.textContent = `${s.name} (Absen ${s.absen})`;
      opt.dataset.absen = s.absen; opt.dataset.kelas = s.kelas; opt.dataset.name = s.name;
      select.appendChild(opt);
    });
    select.onchange = () => {
      const opt = select.options[select.selectedIndex];
      document.getElementById('absenDisplay').value = opt.dataset.absen || '';
      document.getElementById('kelasDisplay').value = opt.dataset.kelas || '';
    };
    loading.classList.add('hidden'); form.classList.remove('hidden');
  } catch (e) { loading.classList.add('hidden'); err.classList.remove('hidden'); }
}
async function verifyLogin() {
  const id = document.getElementById('studentSelect').value;
  if (!id) { showToast('Pilih namamu dulu', 'warning'); return; }
  try {
    const res = await apiPost({ action: 'verifyStudent', id });
    if (res.status !== 'ok') throw new Error(res.message);
    STATE.student = res.data;
    localStorage.setItem('geneverse_student', JSON.stringify(res.data));
    showToast(`Selamat datang, ${res.data.name}!`, 'success');
    await loadStudentDashboard();
    goToPage('dashboard');
  } catch (e) { showToast('Gagal verifikasi: ' + e.message, 'error'); }
}

/* ================= DASHBOARD ================= */
async function loadStudentDashboard() {
  if (!STATE.student) return;
  try {
    const res = await apiGet({ action: 'getStudentData', id: STATE.student.id });
    if (res.status === 'ok') {
      STATE.progress = res.data.progress || {};
      STATE.history = res.data.history || [];
      STATE.badges = res.data.badges || [];
    }
  } catch (e) { console.warn('Tidak dapat memuat dashboard:', e.message); }
}

function renderDashboard() {
  if (!STATE.student) { goToPage('login'); return; }
  document.getElementById('dashName').textContent = STATE.student.name;
  document.getElementById('dashAbsen').textContent = STATE.student.absen;
  document.getElementById('dashKelas').textContent = STATE.student.kelas;
  document.getElementById('headerName').textContent = STATE.student.name;
  document.getElementById('headerAvatar').textContent = STATE.student.name.charAt(0).toUpperCase();

  const activities = ['pretest','mission1','quiz_mendel1','mission2','quiz_mendel2','final'];
  const done = activities.filter(a => STATE.progress[a] !== undefined).length;
  const pct = Math.round((done / activities.length) * 100);
  document.getElementById('dashProgress').textContent = pct + '%';
  document.getElementById('overallProgressBar').style.width = pct + '%';

  const avgScore = activities.map(a => STATE.progress[a]).filter(v => typeof v === 'number');
  const avg = avgScore.length ? Math.round(avgScore.reduce((a,b)=>a+b,0)/avgScore.length) : 0;

  const statsHtml = `
    <div class="dash-stats-grid">
      <div class="dash-stat" onclick="showStatDetail('activities')">
        <div class="dash-stat-top"><div class="icon-box orange">${ICONS.clipboard}</div><span class="dash-stat-badge orange">${pct}%</span></div>
        <div class="dash-stat-val">${done}/${activities.length}</div><div class="dash-stat-label">Aktivitas Dikerjakan</div>
        <div class="dash-stat-bar"><div class="dash-stat-bar-fill" style="width:${pct}%;background:#F59E0B"></div></div></div>
      <div class="dash-stat" onclick="showStatDetail('avg')">
        <div class="dash-stat-top"><div class="icon-box green">${ICONS.chart}</div><span class="dash-stat-badge green">${avg}</span></div>
        <div class="dash-stat-val">${avg}</div><div class="dash-stat-label">Rata-rata Nilai</div>
        <div class="dash-stat-bar"><div class="dash-stat-bar-fill" style="width:${avg}%;background:#10B981"></div></div></div>
      <div class="dash-stat" onclick="showStatDetail('badges')">
        <div class="dash-stat-top"><div class="icon-box blue">${ICONS.award}</div><span class="dash-stat-badge blue">${STATE.badges.length}</span></div>
        <div class="dash-stat-val">${STATE.badges.length}</div><div class="dash-stat-label">Badge Diperoleh</div></div>
      <div class="dash-stat" onclick="showStatDetail('kelas')">
        <div class="dash-stat-top"><div class="icon-box purple">${ICONS.star}</div><span class="dash-stat-badge purple">Detektif</span></div>
        <div class="dash-stat-val">${STATE.student.kelas}</div><div class="dash-stat-label">Kelas Aktif</div></div>
    </div>`;

  const mapDef = [
    { key:'pretest', icon:ICONS.clipboard, color:'orange', label:'Pre-Test', sub:'Tes diagnostik awal', target:'pretest' },
    { key:'casefile', icon:ICONS.folder, color:'blue', label:'Case File', sub:'Berkas kasus', target:'casefile' },
    { key:'library', icon:ICONS.book, color:'green', label:'Library', sub:'Materi Hukum Mendel', target:'library' },
    { key:'lab', icon:ICONS.flask, color:'teal', label:'Lab', sub:'Rak bunga & puzzle', target:'lab' },
    { key:'mission1', icon:ICONS.target, color:'purple', label:'Mission 1', sub:'Monohibrid', target:'mission1' },
    { key:'quiz_mendel1', icon:ICONS.check, color:'green', label:'Kuis M1', sub:'Uji Mendel I', target:'quiz1' },
    { key:'mission2', icon:ICONS.target, color:'pink', label:'Mission 2', sub:'Dihibrid', target:'mission2' },
    { key:'quiz_mendel2', icon:ICONS.check, color:'green', label:'Kuis M2', sub:'Uji Mendel II', target:'quiz2' },
    { key:'puzzle', icon:ICONS.puzzle, color:'yellow', label:'Teka-Teki', sub:'Game santai', target:'puzzle' },
    { key:'final', icon:ICONS.flag, color:'red', label:'Final Test', sub:'20 soal evaluasi', target:'final' },
    { key:'reflection', icon:ICONS.star, color:'yellow', label:'Reflection', sub:'Refleksi & badge', target:'reflection' }
  ];

  document.getElementById('progressMap').innerHTML = mapDef.map(m => {
    const isDone = STATE.progress[m.key] !== undefined;
    const score = STATE.progress[m.key];
    return `<div class="map-node ${isDone?'done':''}" onclick="goToPage('${m.target}')">
      <div class="map-top"><div class="icon-box ${m.color}">${m.icon}</div>
      <span class="map-badge ${isDone?'done':'todo'}">${isDone ? (score + '%') : 'Belum'}</span></div>
      <div><div class="node-label">${m.label}</div><div class="node-sub">${m.sub}</div></div>
      <div class="map-bar"><div class="map-bar-fill"></div></div></div>`;
  }).join('');

  const badgeDef = [
    { key:'beginner', icon:'award', name:'Beginner Detective', desc:'Menyelesaikan Pre-Test' },
    { key:'explorer', icon:'flask', name:'Gene Explorer', desc:'Mission 1 ≥ 70' },
    { key:'investigator', icon:'target', name:'Genetic Investigator', desc:'Mission 2 ≥ 70' },
    { key:'master', icon:'star', name:'Master Genetic Detective', desc:'Final ≥ 75' }
  ];
  document.getElementById('badgeGrid').innerHTML = badgeDef.map(b => {
    const earned = STATE.badges.includes(b.key);
    return `<div class="badge-card ${earned?'earned':''}" onclick="showBadgeDetail('${b.key}','${b.name}','${b.desc}',${earned})">
      <div class="icon-box ${earned?'yellow':'purple'}" style="margin:0 auto 10px;">${ICONS[b.icon]}</div>
      <div class="badge-name">${b.name}</div><div class="badge-desc">${b.desc}</div></div>`;
  }).join('');

  const tbody = document.getElementById('historyBody');
  if (!STATE.history.length) tbody.innerHTML = '<tr><td colspan="4" class="text-center">Belum ada aktivitas</td></tr>';
  else tbody.innerHTML = STATE.history.map(h => `<tr><td>${h.activityLabel || h.activity}</td><td><b>${h.score ?? '-'}</b></td><td>${h.status || 'Selesai'}</td><td>${h.timestamp ? new Date(h.timestamp).toLocaleString('id-ID') : '-'}</td></tr>`).join('');

  const dashContent = document.getElementById('content-dashboard');
  const oldStats = dashContent.querySelector('.dash-stats-grid');
  if (oldStats) oldStats.remove();
  const mapTitle = dashContent.querySelector('.section-title');
  if (mapTitle) mapTitle.insertAdjacentHTML('beforebegin', statsHtml);
}

function showStatDetail(type) {
  if (type === 'activities') {
    const activities = ['pretest','mission1','quiz_mendel1','mission2','quiz_mendel2','final'];
    const labels = { pretest:'Pre-Test', mission1:'Mission 1', quiz_mendel1:'Kuis M1', mission2:'Mission 2', quiz_mendel2:'Kuis M2', final:'Final Evaluation' };
    const rows = activities.map(a => {
      const score = STATE.progress[a];
      const done = score !== undefined;
      return `<tr><td>${labels[a]}</td><td><b>${done ? score : '-'}</b></td><td>${done ? '✅ Selesai' : '⏳ Belum'}</td></tr>`;
    }).join('');
    showModal('📊 Detail Aktivitas Dikerjakan', `<p>Berikut daftar aktivitas dan nilaimu:</p>
      <table class="data-table"><thead><tr><th>Aktivitas</th><th>Nilai</th><th>Status</th></tr></thead><tbody>${rows}</tbody></table>`);
  }
  else if (type === 'avg') {
    const activities = ['pretest','mission1','quiz_mendel1','mission2','quiz_mendel2','final'];
    const labels = { pretest:'Pre-Test', mission1:'Mission 1', quiz_mendel1:'Kuis M1', mission2:'Mission 2', quiz_mendel2:'Kuis M2', final:'Final Evaluation' };
    const scores = activities.map(a => STATE.progress[a]).filter(v => typeof v === 'number');
    const avg = scores.length ? Math.round(scores.reduce((a,b)=>a+b,0)/scores.length) : 0;
    const rows = activities.filter(a => STATE.progress[a] !== undefined).map(a => `<tr><td>${labels[a]}</td><td><b>${STATE.progress[a]}</b></td></tr>`).join('');
    showModal('📈 Rata-rata Nilai', `<div style="text-align:center;margin-bottom:16px;"><div style="font-size:3rem;font-weight:800;color:#10B981;">${avg}</div><p style="color:#6B7280;">Rata-rata dari ${scores.length} aktivitas</p></div>
      ${rows ? `<table class="data-table"><thead><tr><th>Aktivitas</th><th>Nilai</th></tr></thead><tbody>${rows}</tbody></table>` : '<p style="text-align:center;color:#9CA3AF;">Belum ada nilai.</p>'}`);
  }
  else if (type === 'badges') {
    const badgeDef = [
      { key:'beginner', icon:'🏅', name:'Beginner Detective', desc:'Menyelesaikan Pre-Test' },
      { key:'explorer', icon:'🧬', name:'Gene Explorer', desc:'Mission 1 ≥ 70' },
      { key:'investigator', icon:'🔬', name:'Genetic Investigator', desc:'Mission 2 ≥ 70' },
      { key:'master', icon:'🏆', name:'Master Genetic Detective', desc:'Final ≥ 75' }
    ];
    const rows = badgeDef.map(b => {
      const earned = STATE.badges.includes(b.key);
      return `<tr><td>${b.icon} <b>${b.name}</b></td><td>${b.desc}</td><td>${earned ? '✅ Diperoleh' : '❌ Belum'}</td></tr>`;
    }).join('');
    showModal('🏆 Badge yang Diperoleh', `<p>Total badge diraih: <b>${STATE.badges.length}</b> dari 4</p>
      <table class="data-table"><thead><tr><th>Badge</th><th>Syarat</th><th>Status</th></tr></thead><tbody>${rows}</tbody></table>`);
  }
  else if (type === 'kelas') {
    showModal('🏫 Info Kelas', `<table class="data-table"><tbody>
      <tr><td><b>Nama</b></td><td>${STATE.student.name}</td></tr>
      <tr><td><b>Nomor Absen</b></td><td>${STATE.student.absen}</td></tr>
      <tr><td><b>Kelas</b></td><td>${STATE.student.kelas}</td></tr>
      <tr><td><b>Status</b></td><td>🕵️ Detektif Genetika Aktif</td></tr>
    </tbody></table>`);
  }
}

function showBadgeDetail(key, name, desc, earned) {
  showModal(earned ? '✅ Badge Diperoleh' : '🔒 Badge Belum Diperoleh',
    `<p><b>${name}</b></p><p>${desc}</p>
     <p style="margin-top:12px;font-size:.85rem;color:${earned?'#059669':'#9CA3AF'}">Status: <b>${earned ? 'Sudah diraih!' : 'Belum diraih'}</b></p>`);
}

/* ================= PRETEST (20 soal, = Final) ================= */
function renderPretest() {
  const c = document.getElementById('pretestContainer'); if (!c) return;
  if (STATE.progress.pretest !== undefined) {
    c.innerHTML = `<div class="quiz-result"><h2>Pre-Test Selesai</h2><p>Nilaimu: <b>${STATE.progress.pretest}</b></p>
      <button class="btn btn-primary" onclick="startPretest()">Ulangi Pre-Test</button></div>`;
    return;
  }
  startPretest();
}
function startPretest() { STATE.pretestAnswers = {}; STATE.pretestIndex = 0; renderPretestQuestion(); }
function renderPretestQuestion() {
  const c = document.getElementById('pretestContainer');
  const q = PRETEST_QUESTIONS[STATE.pretestIndex];
  const selected = STATE.pretestAnswers[q.id];
  const total = PRETEST_QUESTIONS.length;
  c.innerHTML = `
    <div class="quiz-header"><span class="quiz-progress-text">Soal ${STATE.pretestIndex+1} / ${total}</span><span style="font-size:.8rem;color:var(--text-light)">Level: ${q.level}</span></div>
    <div class="quiz-progress-bar"><div style="width:${((STATE.pretestIndex)/total)*100}%"></div></div>
    <div class="quiz-question">${q.question}</div>
    <div class="quiz-options">${q.options.map((o,i) => `<button class="quiz-option ${selected===i?'selected':''}" onclick="selectPretest(${i})"><span class="opt-letter">${String.fromCharCode(65+i)}.</span> ${o}</button>`).join('')}</div>
    <div class="quiz-nav">
      <button class="btn btn-outline" ${STATE.pretestIndex===0?'disabled':''} onclick="pretestPrev()">Sebelumnya</button>
      ${STATE.pretestIndex === total-1 ? `<button class="btn btn-primary" onclick="submitPretest()">Kirim Jawaban</button>` : `<button class="btn btn-primary" onclick="pretestNext()">Berikutnya</button>`}
    </div>`;
}
function selectPretest(i) { STATE.pretestAnswers[PRETEST_QUESTIONS[STATE.pretestIndex].id] = i; renderPretestQuestion(); }
function pretestNext() { if (STATE.pretestIndex < PRETEST_QUESTIONS.length-1) { STATE.pretestIndex++; renderPretestQuestion(); } }
function pretestPrev() { if (STATE.pretestIndex > 0) { STATE.pretestIndex--; renderPretestQuestion(); } }
async function submitPretest() {
  if (Object.keys(STATE.pretestAnswers).length < PRETEST_QUESTIONS.length) { showToast('Masih ada soal belum dijawab', 'warning'); return; }
  try {
    const res = await apiPost({ action: 'submitAnswers', studentId: STATE.student.id, activity: 'pretest', answers: STATE.pretestAnswers });
    if (res.status !== 'ok') throw new Error(res.message);
    STATE.progress.pretest = res.data.score; STATE.badges = res.data.badges || STATE.badges;
    showToast(`Pre-Test selesai! Nilai: ${res.data.score}`, 'success');
    await loadStudentDashboard(); renderPretest();
  } catch (e) { showToast('Gagal mengirim: ' + e.message, 'error'); }
}

/* ================= KUIS M1/M2 ================= */
function renderQuiz(activityKey, questions, containerId) {
  const c = document.getElementById(containerId); if (!c) return;
  const stateKey = activityKey === 'quiz_mendel1' ? 'quiz1' : 'quiz2';
  const answersKey = stateKey + 'Answers';
  const indexKey = stateKey + 'Index';
  if (STATE.progress[activityKey] !== undefined) {
    c.innerHTML = `<div class="quiz-result"><h2>✅ Kuis Selesai</h2><p>Nilaimu: <b>${STATE.progress[activityKey]}</b></p>
      <button class="btn btn-primary" onclick="startQuiz('${activityKey}','${containerId}')">Ulangi Kuis</button>
      <button class="btn btn-outline" onclick="goToPage('dashboard')">← Dashboard</button></div>`;
    return;
  }
  STATE[answersKey] = {}; STATE[indexKey] = 0;
  renderQuizQuestion(activityKey, questions, containerId, answersKey, indexKey);
}
function startQuiz(activityKey, containerId) {
  const questions = activityKey === 'quiz_mendel1' ? QUIZ_MENDEL1 : QUIZ_MENDEL2;
  const stateKey = activityKey === 'quiz_mendel1' ? 'quiz1' : 'quiz2';
  const answersKey = stateKey + 'Answers';
  const indexKey = stateKey + 'Index';
  STATE[answersKey] = {}; STATE[indexKey] = 0;
  renderQuizQuestion(activityKey, questions, containerId, answersKey, indexKey);
}
function renderQuizQuestion(activityKey, questions, containerId, answersKey, indexKey) {
  const c = document.getElementById(containerId);
  const idx = STATE[indexKey];
  const q = questions[idx];
  const selected = STATE[answersKey][q.id];
  const total = questions.length;
  c.innerHTML = `
    <div class="quiz-header"><span class="quiz-progress-text">Soal ${idx+1} / ${total}</span><span style="font-size:.8rem;color:var(--text-light)">Level: ${q.level}</span></div>
    <div class="quiz-progress-bar"><div style="width:${(idx/total)*100}%"></div></div>
    <div class="quiz-question">${q.question}</div>
    <div class="quiz-options">
      ${q.options.map((o,i) => `<button class="quiz-option ${selected===i?'selected':''}" onclick="selectQuizAnswer('${activityKey}','${containerId}','${q.id}',${i})"><span class="opt-letter">${String.fromCharCode(65+i)}.</span> ${o}</button>`).join('')}
    </div>
    <div class="quiz-nav">
      <button class="btn btn-outline" ${idx===0?'disabled':''} onclick="quizPrev('${activityKey}','${containerId}')">← Sebelumnya</button>
      ${idx === total-1 ? `<button class="btn btn-primary" onclick="submitQuiz('${activityKey}','${containerId}')">Kirim Jawaban</button>` : `<button class="btn btn-primary" onclick="quizNext('${activityKey}','${containerId}')">Berikutnya →</button>`}
    </div>`;
}
function selectQuizAnswer(activityKey, containerId, qId, choice) {
  const stateKey = activityKey === 'quiz_mendel1' ? 'quiz1' : 'quiz2';
  const answersKey = stateKey + 'Answers';
  const indexKey = stateKey + 'Index';
  const questions = activityKey === 'quiz_mendel1' ? QUIZ_MENDEL1 : QUIZ_MENDEL2;
  STATE[answersKey][qId] = choice;
  renderQuizQuestion(activityKey, questions, containerId, answersKey, indexKey);
}
function quizNext(activityKey, containerId) {
  const stateKey = activityKey === 'quiz_mendel1' ? 'quiz1' : 'quiz2';
  const indexKey = stateKey + 'Index';
  const answersKey = stateKey + 'Answers';
  const questions = activityKey === 'quiz_mendel1' ? QUIZ_MENDEL1 : QUIZ_MENDEL2;
  if (STATE[indexKey] < questions.length-1) { STATE[indexKey]++; renderQuizQuestion(activityKey, questions, containerId, answersKey, indexKey); }
}
function quizPrev(activityKey, containerId) {
  const stateKey = activityKey === 'quiz_mendel1' ? 'quiz1' : 'quiz2';
  const indexKey = stateKey + 'Index';
  const answersKey = stateKey + 'Answers';
  const questions = activityKey === 'quiz_mendel1' ? QUIZ_MENDEL1 : QUIZ_MENDEL2;
  if (STATE[indexKey] > 0) { STATE[indexKey]--; renderQuizQuestion(activityKey, questions, containerId, answersKey, indexKey); }
}
async function submitQuiz(activityKey, containerId) {
  const stateKey = activityKey === 'quiz_mendel1' ? 'quiz1' : 'quiz2';
  const answersKey = stateKey + 'Answers';
  const questions = activityKey === 'quiz_mendel1' ? QUIZ_MENDEL1 : QUIZ_MENDEL2;
  const answers = STATE[answersKey];
  if (Object.keys(answers).length < questions.length) { showToast('Masih ada soal belum dijawab', 'warning'); return; }
  try {
    const res = await apiPost({ action: 'submitAnswers', studentId: STATE.student.id, activity: activityKey, answers });
    if (res.status !== 'ok') throw new Error(res.message);
    STATE.progress[activityKey] = res.data.score; STATE.badges = res.data.badges || STATE.badges;
    showToast(`Kuis selesai! Nilai: ${res.data.score}`, 'success');
    await loadStudentDashboard();
    renderQuiz(activityKey, questions, containerId);
  } catch (e) { showToast('Gagal mengirim: ' + e.message, 'error'); }
}

/* ================= CASE FILE (KELOMPOK) ================= */
function renderCaseFile() {
  const c = document.getElementById('casefileContainer');
  if (!c) return;
  c.innerHTML = `
    <div class="case-card" style="background:#FFFBEB;border-top-color:#F59E0B;">
      <h3 style="color:#B45309;">🕵️ Cara Bekerja di Case File (Kelompok)</h3>
      <ol style="font-size:.9rem;line-height:1.8;">
        <li><b>Bentuk kelompok</b> (3–4 siswa) bersama gurumu.</li>
        <li>Baca <b>2 kasus</b> di bawah dengan saksama. Diskusikan bersama kelompok.</li>
        <li>Buka <b>Mission 1</b> &amp; <b>Mission 2</b> untuk mencoba simulasi persilangan (bukan untuk menyontek — hanya untuk mengumpulkan data &amp; melihat penjelasan ilmiah).</li>
        <li>Buka menu <b>Mission Report</b> → isi <b>laporan penyelidikan</b> + <b>jawab 5 pertanyaan Case File</b> (tersedia tombol <b>📝 Jawab Pertanyaan Case File</b> di Mission setelah selesai).</li>
        <li>Presentasikan hasil laporan &amp; jawaban kelompok di <b>depan kelas</b>.</li>
      </ol>
      <p style="font-size:.82rem;color:#78350F;margin-top:10px;"><b>Catatan:</b> Jawaban Case File hanya tersimpan di browser masing-masing siswa — <b>tidak dikirim ke Google Sheets</b>.</p>
    </div>

    <div class="case-card">
      <div class="tts-controls">
        <button class="btn-tts" data-tts-id="cf1" onclick="speakText('Keluarga Pak Andi memiliki dua anak. Pak Andi dan istrinya sama-sama berambut Furry, tetapi keduanya membawa alel resesif Smooth. Mereka penasaran mengapa ada anak yang berambut Smooth. Bentuk rambut Furry F dominan terhadap Smooth f.', 'cf1')">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
          <span class="tts-label">Dengarkan</span>
        </button>
        <button class="btn-tts" onclick="stopTTS()">Berhenti</button>
      </div>
      <h3>KASUS 1: The Mystery of Family Traits</h3>
      <p>Keluarga Pak Andi memiliki dua anak. Pak Andi dan istrinya sama-sama berambut <b>Furry</b>, tetapi keduanya memiliki genotipe heterozigot. Rambut <b>Furry</b> (F) dominan terhadap rambut <b>Smooth</b> (f). Salah satu anak mereka berambut Smooth.</p>
      <div class="data-genetik">F = Furry (dominan)<br>f = Smooth (resesif)<br>Ayah = Ff | Ibu = Ff</div>
      <h4>🎯 Misi Penyelidikan (Kelompok)</h4>
      <ul>
        <li>Tentukan kemungkinan gamet ayah dan ibu.</li>
        <li>Buat tabel persilangan (kotak Punnett).</li>
        <li>Tentukan kemungkinan genotipe anak.</li>
        <li>Tentukan perbandingan fenotipe anak.</li>
        <li>Mengapa anak dapat berambut Smooth meskipun kedua orang tuanya Furry?</li>
      </ul>
      <button class="btn btn-primary" onclick="goToPage('mission1')">🔍 Mulai Penyelidikan (Mission 1)</button>
    </div>

    <div class="case-card">
      <div class="tts-controls">
        <button class="btn-tts" data-tts-id="cf2" onclick="speakText('Keluarga Bu Rina meneliti dua sifat: bentuk rambut Furry atau Smooth, dan ada tidaknya tanduk Horns atau No Horns. Ayah berambut Furry bertanduk homozigot dominan FFHH disilangkan dengan Ibu berambut Smooth tanpa tanduk homozigot resesif ffhh. F1 heterozigot FfHh kemudian disilangkan sesamanya.', 'cf2')">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
          <span class="tts-label">Dengarkan</span>
        </button>
      </div>
      <h3>KASUS 2: The Secret of Two Inherited Traits</h3>
      <p>Keluarga Bu Rina meneliti <b>dua sifat</b>: bentuk rambut (<b>Furry/Smooth</b>) dan ada tidaknya tanduk (<b>Horns/No Horns</b>). Ayah bergenotipe <b>FFHH</b> disilangkan dengan Ibu <b>ffhh</b>. F1 semuanya heterozigot <b>FfHh</b>, lalu F1 disilangkan dengan sesamanya.</p>
      <div class="data-genetik">F = Furry (dominan) | f = Smooth (resesif)<br>H = Horns (dominan) | h = No Horns (resesif)<br>Ayah (P) = FFHH | Ibu (P) = ffhh | F1 = FfHh</div>
      <h4>🎯 Misi Penyelidikan (Kelompok)</h4>
      <ul>
        <li>Tentukan jenis gamet F1.</li>
        <li>Buat tabel persilangan F1 × F1.</li>
        <li>Tentukan kombinasi genotipe keturunan F2.</li>
        <li>Tentukan empat kemungkinan fenotipe keturunan.</li>
        <li>Mengapa muncul kombinasi sifat berbeda dari induknya?</li>
      </ul>
      <button class="btn btn-primary" onclick="goToPage('mission2')">🔍 Mulai Penyelidikan (Mission 2)</button>
    </div>

    <div class="case-card" style="background:#F0FDF4;border-top-color:#10B981;">
      <h3 style="color:#065F46;">📊 Setelah Selesai Menyelidiki</h3>
      <p style="font-size:.9rem;">1. Buka menu <b>Mission Report</b>.<br>
      2. Isi <b>Laporan Penyelidikan</b> (Judul, Masalah, Analisis, Simulasi, Kesimpulan).<br>
      3. Jawaban 5 pertanyaan Case File otomatis muncul di bawah laporan.<br>
      4. <b>Presentasikan di depan kelas</b> bersama kelompok.</p>
      <button class="btn btn-primary" onclick="goToPage('report')">📊 Buka Mission Report</button>
    </div>`;
  updateTTSButtons();
}

/* ================= LIBRARY (6 subbab A–F + video Drive baru) ================= */
window.__libTab = 'A';
function renderLibrary() {
  const c = document.getElementById('libraryContainer');
  if (!c) return;

  const sections = [
    { id:'A', title:'A. Prinsip Dasar Pewarisan Sifat',
      video:{ type:'drive', id:'1OFWbcAxbCXaDfkB-PYLNQ0kTMitc4Uv2', caption:'Video Pembelajaran: Prinsip Dasar Pewarisan Sifat' },
      content:`
        <p>Pewarisan sifat merupakan proses penurunan karakteristik atau ciri-ciri dari induk kepada keturunannya melalui informasi genetik. Proses ini menyebabkan seorang anak memiliki beberapa karakteristik yang mirip dengan orang tuanya, meskipun tidak seluruh ciri yang dimiliki sama. Informasi genetik yang diwariskan tersimpan dalam DNA yang menyusun kromosom di dalam inti sel. Pada DNA terdapat gen yang berperan sebagai pembawa informasi untuk menentukan karakteristik suatu organisme (Sutia et al., 2025).</p>
        <h4>1. Gen, DNA, dan Kromosom</h4>
        <p>DNA (<i>Deoxyribonucleic Acid</i>) merupakan molekul yang menyimpan informasi genetik suatu organisme. DNA tersusun dalam struktur yang disebut kromosom. Di dalam kromosom terdapat banyak gen yang membawa informasi untuk mengatur perkembangan dan karakteristik makhluk hidup. Gen dapat memengaruhi berbagai sifat, seperti warna bunga, bentuk biji, warna rambut, dan karakteristik lainnya (Sutia et al., 2025).</p>
        <h4>2. Alel</h4>
        <p>Alel merupakan bentuk alternatif dari suatu gen yang menempati posisi atau lokus yang sama pada kromosom homolog. Setiap individu umumnya memiliki dua alel untuk satu gen, yaitu satu alel yang diwariskan dari induk jantan dan satu alel dari induk betina. Alel dapat memiliki bentuk yang sama maupun berbeda, sehingga menghasilkan variasi susunan genetik pada keturunannya (Sutia et al., 2025).</p>
        <h4>3. Genotipe dan Fenotipe</h4>
        <p>Genotipe merupakan susunan gen atau kombinasi alel yang dimiliki oleh suatu individu. Sementara itu, fenotipe merupakan karakteristik yang dapat diamati atau dikenali pada suatu organisme sebagai hasil ekspresi genotipe dan pengaruh lingkungan. Sebagai contoh, tanaman kacang ercis yang memiliki genotipe BB atau Bb dapat menunjukkan fenotipe biji bulat apabila alel B bersifat dominan terhadap alel b (Sutia et al., 2025).</p>
        <p>Berdasarkan kombinasi alelnya, genotipe dapat dibedakan menjadi tiga jenis berikut:</p>
        <ul>
          <li><b>Homozigot dominan</b>, yaitu individu yang memiliki dua alel dominan yang sama, misalnya BB.</li>
          <li><b>Heterozigot</b>, yaitu individu yang memiliki dua alel berbeda, misalnya Bb.</li>
          <li><b>Homozigot resesif</b>, yaitu individu yang memiliki dua alel resesif yang sama, misalnya bb.</li>
        </ul>
        <h4>4. Sifat Dominan dan Resesif</h4>
        <p>Sifat dominan merupakan sifat yang dapat muncul pada individu meskipun hanya memiliki satu alel dominan. Sebaliknya, sifat resesif merupakan sifat yang umumnya baru muncul apabila individu memiliki dua alel resesif dalam keadaan homozigot. Dalam penulisan simbol genetika, alel dominan biasanya dilambangkan dengan huruf kapital, sedangkan alel resesif menggunakan huruf kecil (Sutia et al., 2025).</p>`,
      ttsText:'Bagian A. Prinsip Dasar Pewarisan Sifat. Pewarisan sifat adalah proses penurunan karakteristik dari induk kepada keturunannya melalui informasi genetik. Informasi genetik tersimpan dalam DNA yang menyusun kromosom di dalam inti sel. Pada DNA terdapat gen pembawa informasi sifat. Alel adalah bentuk alternatif gen pada lokus yang sama. Genotipe adalah susunan alel, fenotipe adalah ciri yang dapat diamati. Genotipe dapat homozigot dominan seperti BB, heterozigot seperti Bb, atau homozigot resesif seperti bb. Sifat dominan muncul bila ada satu alel dominan, sifat resesif muncul bila dua alel resesif homozigot.' },

    { id:'B', title:'B. Percobaan Gregor Johann Mendel',
      video:{ type:'drive', id:'', caption:'' },
      content:`
        <p>Gregor Johann Mendel merupakan ilmuwan yang dikenal sebagai Bapak Genetika karena penelitiannya menjadi dasar pemahaman mengenai pewarisan sifat. Mendel melakukan penelitian menggunakan tanaman kacang ercis (<i>Pisum sativum</i>) karena tanaman tersebut mudah dibudidayakan, memiliki masa generasi relatif singkat, menghasilkan banyak keturunan, dan mempunyai karakteristik yang mudah diamati. Karakteristik yang diamati antara lain warna bunga, bentuk biji, warna biji, dan tinggi batang (Clark et al., 2018).</p>
        <p>Mendel melakukan persilangan antara tanaman kacang ercis yang memiliki sifat berbeda. Salah satu contohnya adalah persilangan tanaman berbunga ungu dengan tanaman berbunga putih. Hasil persilangan menunjukkan bahwa keturunan pertama (F1) memiliki bunga ungu, sedangkan sifat bunga putih tidak tampak. Ketika keturunan F1 disilangkan kembali, sifat bunga putih muncul pada keturunan kedua (F2). Hasil tersebut menunjukkan bahwa sifat yang tidak tampak pada generasi pertama tidak hilang, tetapi dapat diwariskan dan muncul kembali pada generasi berikutnya (Clark et al., 2018).</p>
        <p>Hasil percobaan tersebut membantu Mendel merumuskan prinsip dasar pewarisan sifat. Prinsip tersebut menjelaskan bahwa setiap individu memiliki pasangan alel untuk suatu gen dan alel-alel tersebut dapat berpisah ketika pembentukan gamet. Selain itu, alel dari pasangan gen yang berbeda dapat dikelompokkan secara bebas ketika gamet terbentuk, selama gen-gen tersebut mengalami asortasi bebas (Singh, 2023).</p>`,
      ttsText:'Bagian B. Percobaan Gregor Johann Mendel. Gregor Johann Mendel adalah Bapak Genetika. Mendel meneliti tanaman kacang ercis karena mudah dibudidayakan dan cepat berketurunan. Persilangan bunga ungu dan putih menghasilkan F1 bunga ungu semua. Ketika F1 disilangkan kembali muncul F2 bunga putih. Ini dasar Hukum Mendel I dan II.' },

    { id:'C', title:'C. Istilah-Istilah dalam Pewarisan Sifat',
      video:{ type:'drive', id:'', caption:'' },
      content:`
        <p>Sebelum mempelajari persilangan monohibrid dan dihibrid, terdapat beberapa istilah penting dalam pewarisan sifat. Istilah-istilah tersebut digunakan untuk menjelaskan hubungan antara informasi genetik yang dimiliki individu dengan karakteristik yang dapat diamati pada keturunannya (Clark et al., 2018).</p>
        <ol>
          <li><b>Gen</b> merupakan bagian dari materi genetik yang membawa informasi untuk menentukan suatu karakteristik makhluk hidup. Gen diwariskan dari induk kepada keturunannya (Singh, 2023).</li>
          <li><b>Alel</b> merupakan bentuk alternatif dari suatu gen yang menempati lokasi yang sama pada kromosom homolog. Sebagai contoh, gen yang mengatur warna bunga dapat memiliki alel untuk warna ungu dan alel untuk warna putih (Singh, 2023).</li>
          <li><b>Genotipe</b> merupakan susunan atau kombinasi alel yang dimiliki individu. Genotipe dituliskan menggunakan huruf, misalnya PP, Pp, atau pp (Clark et al., 2018).</li>
          <li><b>Fenotipe</b> merupakan karakteristik yang dapat diamati pada makhluk hidup, seperti warna bunga, bentuk biji, atau tinggi batang. Fenotipe terbentuk melalui ekspresi gen dan dapat dipengaruhi oleh lingkungan (Clark et al., 2018).</li>
          <li><b>Sifat dominan</b> merupakan sifat yang dapat tampak apabila individu memiliki setidaknya satu alel dominan. Alel dominan biasanya ditulis menggunakan huruf kapital, misalnya P (Singh, 2023).</li>
          <li><b>Sifat resesif</b> merupakan sifat yang umumnya tampak apabila individu memiliki dua alel resesif. Alel resesif biasanya ditulis menggunakan huruf kecil, misalnya p (Singh, 2023).</li>
          <li><b>Homozigot</b> merupakan kondisi ketika individu memiliki dua alel yang sama untuk suatu gen. Homozigot dominan ditulis PP, sedangkan homozigot resesif ditulis pp (Clark et al., 2018).</li>
          <li><b>Heterozigot</b> merupakan kondisi ketika individu memiliki dua alel berbeda untuk suatu gen, misalnya Pp (Clark et al., 2018).</li>
          <li><b>Parental (P)</b> merupakan generasi induk yang disilangkan dalam suatu percobaan persilangan (Singh, 2023).</li>
          <li><b>Filial (F)</b> merupakan generasi keturunan yang dihasilkan dari persilangan. F1 menunjukkan keturunan pertama, sedangkan F2 menunjukkan keturunan kedua (Singh, 2023).</li>
          <li><b>Gamet (G)</b> merupakan sel kelamin yang membawa satu alel dari setiap pasangan gen. Gamet terbentuk melalui proses pembelahan meiosis (Clark et al., 2018).</li>
        </ol>
        <p>Istilah-istilah tersebut saling berkaitan dalam proses pewarisan sifat. Genotipe induk menentukan kombinasi alel yang dapat dibawa oleh gamet, sedangkan pertemuan gamet dari kedua induk menghasilkan kemungkinan genotipe dan fenotipe keturunannya (Singh, 2023).</p>`,
      ttsText:'Bagian C. Istilah-istilah dalam pewarisan sifat. Gen adalah materi genetik pembawa sifat. Alel adalah bentuk alternatif gen. Genotipe adalah susunan alel. Fenotipe adalah ciri yang dapat diamati. Sifat dominan tampak bila ada alel kapital. Sifat resesif tampak bila dua alel kecil. Homozigot berarti dua alel sama, heterozigot dua alel berbeda. Parental adalah induk, Filial keturunan, Gamet sel kelamin pembawa satu alel.' },

    { id:'D', title:'D. Hukum Mendel I: Persilangan Monohibrid',
      video:{ type:'drive', id:'', caption:'' },
      content:`
        <h4>1. Pengertian Hukum Mendel I</h4>
        <p>Hukum Mendel I disebut juga Hukum Segregasi atau Hukum Pemisahan Alel. Hukum ini menyatakan bahwa setiap individu memiliki sepasang alel untuk suatu gen. Ketika gamet terbentuk, pasangan alel tersebut akan berpisah sehingga setiap gamet hanya membawa satu alel. Prinsip ini menyebabkan keturunan memperoleh satu alel dari masing-masing induknya (Singh, 2023).</p>
        <p>Pemisahan alel terjadi berkaitan dengan proses pembelahan meiosis, khususnya ketika pasangan kromosom homolog berpisah pada meiosis I. Alel suatu gen yang terletak pada kromosom homolog akan ikut terpisah menuju sel yang berbeda. Setiap gamet yang dihasilkan membawa satu anggota dari setiap pasangan alel (Clark et al., 2018). Menurut Mustami dan Muthiadin (2021), proses meiosis berperan dalam pembentukan sel kelamin yang membawa setengah jumlah kromosom dari sel tubuh.</p>
        <h4>2. Pengertian Persilangan Monohibrid</h4>
        <p>Persilangan monohibrid merupakan persilangan antara dua individu yang memperhatikan satu sifat beda. Sifat yang diamati dapat berupa warna bunga, bentuk biji, atau tinggi tanaman (Clark et al., 2018).</p>
        <p>Persilangan monohibrid melibatkan satu lokus gen dengan dua alel yang diamati, misalnya P dan p untuk warna bunga. Alel P dapat menunjukkan sifat bunga ungu yang dominan, sedangkan alel p menunjukkan sifat bunga putih yang resesif. Individu dengan genotipe PP dan Pp akan memiliki bunga ungu, sedangkan individu dengan genotipe pp akan memiliki bunga putih (Mustami & Muthiadin, 2021).</p>
        <h4>3. Proses Persilangan Monohibrid</h4>
        <p><b>a. Persilangan induk (P) untuk menghasilkan F1</b><br>Tanaman berbunga ungu homozigot dominan disilangkan dengan tanaman berbunga putih homozigot resesif. Genotipe induknya adalah PP × pp. Tanaman pertama menghasilkan gamet P, sedangkan tanaman kedua menghasilkan gamet p. Pertemuan kedua gamet tersebut menghasilkan keturunan F1 dengan genotipe Pp (Clark et al., 2018). Seluruh keturunan F1 memiliki genotipe Pp atau heterozigot. Fenotipe yang muncul adalah bunga ungu karena alel P bersifat dominan terhadap alel p.</p>
        <p><b>b. Persilangan sesama F1 untuk menghasilkan F2</b><br>Tanaman F1 yang memiliki genotipe Pp kemudian disilangkan dengan tanaman F1 lainnya yang juga memiliki genotipe Pp. Masing-masing induk menghasilkan dua jenis gamet, yaitu P dan p. Pertemuan gamet tersebut memungkinkan terbentuknya keturunan dengan genotipe PP, Pp, dan pp (Singh, 2023).</p>
        <h4>4. Diagram Persilangan Monohibrid</h4>
        <div class="punnett-wrap"><table class="punnett-table">
          <tr><th>Gamet</th><th>P</th><th>p</th></tr>
          <tr><th>P</th><td class="gen-dominant">PP</td><td class="gen-hetero">Pp</td></tr>
          <tr><th>p</th><td class="gen-hetero">Pp</td><td class="gen-recessive">pp</td></tr>
        </table></div>
        <h4>5. Perbandingan Genotipe dan Fenotipe Keturunan</h4>
        <p>Perbandingan genotipe: <b>1 PP : 2 Pp : 1 pp</b> (Clark et al., 2018).</p>
        <p>Perbandingan fenotipe: <b>3 bunga ungu : 1 bunga putih</b> (Singh, 2023).</p>
        <p>Perbandingan 3:1 berarti dari empat kemungkinan keturunan, tiga bagian berbunga ungu dan satu bagian berbunga putih (75% ungu, 25% putih) (Clark et al., 2018).</p>`,
      ttsText:'Bagian D. Hukum Mendel Satu, persilangan monohibrid. Hukum Segregasi menyatakan pasangan alel berpisah saat pembentukan gamet. Monohibrid memperhatikan satu sifat beda. Induk PP disilang pp menghasilkan F1 semua Pp bunga ungu. F1 disilang sesamanya menghasilkan F2 rasio genotipe satu PP banding dua Pp banding satu pp, fenotipe tiga ungu banding satu putih.' },

    { id:'E', title:'E. Hukum Mendel II: Persilangan Dihibrid',
      video:{ type:'drive', id:'', caption:'' },
      content:`
        <h4>1. Pengertian Hukum Mendel II</h4>
        <p>Hukum Mendel II disebut juga Hukum Asortasi Bebas atau Hukum Pengelompokan Alel Secara Bebas. Hukum ini menyatakan bahwa alel dari suatu pasangan gen dapat bergabung dengan alel dari pasangan gen lainnya secara bebas ketika gamet terbentuk (Singh, 2023).</p>
        <p>Asortasi bebas berkaitan dengan proses meiosis I, ketika pasangan kromosom homolog tersusun secara acak sebelum berpisah menuju sel yang berbeda (Clark et al., 2018).</p>
        <h4>2. Pengertian Persilangan Dihibrid</h4>
        <p>Persilangan dihibrid merupakan persilangan antara dua individu dengan memperhatikan dua sifat beda sekaligus. Contohnya adalah persilangan tanaman kacang ercis yang diamati berdasarkan warna biji dan bentuk biji (Clark et al., 2018).</p>
        <p>Simbol Y menunjukkan alel biji kuning (dominan), y biji hijau (resesif); R biji bulat (dominan), r biji keriput (resesif) (Singh, 2023).</p>
        <h4>3. Proses Persilangan Dihibrid</h4>
        <p><b>a. Persilangan induk (P)</b>: YYRR × yyrr → gamet YR dan yr → F1 semua YyRr (biji kuning bulat) (Singh, 2023).</p>
        <p><b>b. Persilangan sesama F1</b>: YyRr × YyRr → masing-masing induk menghasilkan 4 gamet: YR, Yr, yR, yr (Singh, 2023).</p>
        <h4>4. Diagram Persilangan Dihibrid</h4>
        <div class="punnett-wrap"><table class="punnett-table">
          <tr><th>Gamet</th><th>YR</th><th>Yr</th><th>yR</th><th>yr</th></tr>
          <tr><th>YR</th><td>YYRR</td><td>YYRr</td><td>YyRR</td><td>YyRr</td></tr>
          <tr><th>Yr</th><td>YYRr</td><td>YYrr</td><td>YyRr</td><td>Yyrr</td></tr>
          <tr><th>yR</th><td>YyRR</td><td>YyRr</td><td>yyRR</td><td>yyRr</td></tr>
          <tr><th>yr</th><td>YyRr</td><td>Yyrr</td><td>yyRr</td><td>yyrr</td></tr>
        </table></div>
        <h4>5. Perbandingan Fenotipe Keturunan</h4>
        <p>Perbandingan fenotipe F2: <b>9 : 3 : 3 : 1</b> (9 biji kuning bulat : 3 biji kuning keriput : 3 biji hijau bulat : 1 biji hijau keriput) (Clark et al., 2018).</p>
        <p>Rasio ini berlaku pada dominansi penuh dan kedua gen berasortasi bebas. Gen yang terletak berdekatan pada kromosom yang sama dapat diwariskan bersama sehingga hasil persilangan tidak selalu mengikuti rasio tersebut (Clark et al., 2018).</p>`,
      ttsText:'Bagian E. Hukum Mendel Dua, persilangan dihibrid. Hukum Asortasi Bebas menyatakan alel dari gen berbeda berpasangan bebas saat gamet terbentuk. Persilangan YYRR dengan yyrr menghasilkan F1 YyRr. F1 disilang sesamanya menghasilkan 16 kombinasi dengan rasio fenotipe sembilan banding tiga banding tiga banding satu.' },

    { id:'F', title:'F. Penyimpangan Semu Hukum Mendel',
      video:{ type:'drive', id:'', caption:'' },
      content:`
        <p>Penyimpangan semu Hukum Mendel merupakan peristiwa pewarisan sifat yang menghasilkan perbandingan fenotipe keturunan berbeda dari rasio yang umumnya ditemukan dalam persilangan Mendel. Peristiwa ini disebut penyimpangan semu karena tidak berarti bahwa Hukum Mendel benar-benar dilanggar. Prinsip pemisahan alel saat pembentukan gamet tetap berlangsung, tetapi interaksi antara dua gen atau lebih dapat memengaruhi ekspresi fenotipe keturunan sehingga menghasilkan rasio yang berbeda dari perbandingan dihibrid 9 : 3 : 3 : 1 (Mustami & Muthiadin, 2021).</p>
        <h4>1. Interaksi Gen</h4>
        <p>Interaksi gen merupakan peristiwa ketika dua pasang gen atau lebih yang bukan merupakan alel satu sama lain bekerja sama dalam menentukan suatu karakteristik. Interaksi tersebut dapat menyebabkan suatu gen menutupi, memengaruhi, atau bekerja bersama gen lainnya dalam menghasilkan fenotipe tertentu. Salah satu bentuk interaksi gen yang menyebabkan perubahan rasio fenotipe adalah epistasis (Mustami & Muthiadin, 2021).</p>
        <h4>2. Epistasis dan Hipostasis</h4>
        <p>Epistasis merupakan peristiwa ketika suatu gen menutupi atau menghambat ekspresi gen lain yang bukan alelnya. Gen yang menutupi ekspresi gen lain disebut gen epistatik, sedangkan gen yang ekspresinya tertutupi disebut gen hipostatik. Interaksi tersebut menyebabkan beberapa kombinasi genotipe menghasilkan fenotipe yang sama sehingga jumlah kelompok fenotipe keturunan menjadi berbeda dari rasio dihibrid normal (Clark et al., 2018).</p>
        <p>Berdasarkan pola interaksinya, epistasis dapat dibedakan menjadi beberapa bentuk berikut:</p>
        <h4>a. Epistasis Resesif</h4>
        <p>Epistasis resesif terjadi ketika sepasang alel resesif dalam keadaan homozigot menutupi ekspresi gen lain. Peristiwa ini menghasilkan rasio fenotipe F2 sebesar <b>9 : 3 : 4</b>.</p>
        <p>Contohnya pada pewarisan warna bulu anjing Labrador. Gen B menentukan warna pigmen hitam atau cokelat, sedangkan gen E berperan dalam penyebaran pigmen pada rambut. Individu dengan genotipe ee tidak dapat menyebarkan pigmen sehingga bulunya kuning, terlepas dari kombinasi alel pada gen B (Singh, 2023).</p>
        <h4>b. Epistasis Dominan</h4>
        <p>Epistasis dominan terjadi ketika satu alel dominan dari suatu gen mampu menutupi ekspresi gen lain yang bukan alelnya. Peristiwa ini menghasilkan rasio fenotipe F2 sebesar <b>12 : 3 : 1</b>.</p>
        <p>Contohnya pada warna buah tanaman labu. Gen A dengan alel dominan menghambat pembentukan pigmen sehingga buah berwarna putih. Jika tidak ada alel dominan A, warna buah ditentukan gen B: kuning jika ada alel B dominan, hijau jika homozigot resesif bb (Singh, 2023).</p>
        <h4>c. Epistasis Resesif Rangkap atau Gen Komplementer</h4>
        <p>Epistasis resesif rangkap atau interaksi gen komplementer terjadi ketika dua gen dominan yang berbeda harus hadir bersama-sama agar suatu sifat muncul. Pola ini menghasilkan rasio fenotipe F2 sebesar <b>9 : 7</b>.</p>
        <p>Sebagai contoh, pembentukan pigmen pada suatu tanaman memerlukan kerja sama dua gen, yaitu gen A dan gen B. Jika kedua gen memiliki alel dominan (A_B_), pigmen terbentuk. Jika salah satu gen tidak memiliki alel dominan (A_bb, aaB_, atau aabb), pigmen tidak terbentuk (Singh, 2023).</p>
        <h4>d. Gen Dominan Rangkap</h4>
        <p>Gen dominan rangkap merupakan interaksi ketika keberadaan alel dominan pada salah satu dari dua gen sudah cukup untuk menghasilkan fenotipe yang sama. Individu dengan genotipe A_B_, A_bb, atau aaB_ menunjukkan fenotipe yang sama, sedangkan aabb menunjukkan fenotipe berbeda. Pola ini menghasilkan rasio fenotipe F2 sebesar <b>15 : 1</b>.</p>
        <p>Contohnya pada pewarisan warna biji gandum. Selama salah satu gen masih memiliki alel dominan yang berfungsi, warna biji tetap dapat terbentuk. Perbedaan fenotipe baru terlihat apabila kedua gen berada dalam keadaan homozigot resesif (Singh, 2023).</p>`,
      ttsText:'Bagian F. Penyimpangan semu Hukum Mendel. Penyimpangan semu adalah pewarisan sifat yang menghasilkan perbandingan fenotipe berbeda dari rasio Mendel, karena interaksi gen. Epistasis adalah gen yang menutupi ekspresi gen lain. Epistasis resesif menghasilkan rasio sembilan banding tiga banding empat, contohnya warna bulu anjing Labrador. Epistasis dominan menghasilkan rasio dua belas banding tiga banding satu, contohnya warna buah labu. Gen komplementer menghasilkan rasio sembilan banding tujuh. Gen dominan rangkap menghasilkan rasio lima belas banding satu, contohnya warna biji gandum.' }
  ];

  function renderTab() {
    const active = sections.find(s => s.id === window.__libTab) || sections[0];
    const cleanTts = (active.ttsText || '').replace(/'/g, '').replace(/"/g, '');
    const hasVideo = !!(active.video && active.video.id);
    const videoBtnHtml = hasVideo
      ? `<button class="btn-video" onclick="openVideoModal('${active.video.id}', '${active.title.replace(/'/g,'')}', '${(active.video.caption||'').replace(/'/g,'')}', '${active.video.type||'drive'}')">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          Tonton Video
        </button>` : '';
    c.innerHTML = `
      <div class="lib-tabs">
        ${sections.map(s => `<button class="lib-tab ${s.id===window.__libTab?'active':''}" data-libtab="${s.id}">${s.title.split('.')[0]}. ${s.title.split('. ')[1].split(':')[0]}</button>`).join('')}
      </div>
      <div class="library-card">
        <div class="tts-controls">
          <button class="btn-tts" data-tts-id="lib_${active.id}" onclick="librarySpeak('${cleanTts}', 'lib_${active.id}')">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
            <span class="tts-label">Dengarkan</span>
          </button>
          <button class="btn-tts" onclick="stopTTS()">Berhenti</button>
          ${videoBtnHtml}
        </div>
        <h3>${active.title}</h3>
        ${active.content}
        <div style="margin-top:20px;display:flex;gap:10px;flex-wrap:wrap;">
          <button class="btn btn-primary" onclick="goToPage('lab')">Coba Simulasi</button>
          ${active.id === 'D' ? `<button class="btn btn-outline" onclick="startQuizLibMendel1()">Kuis Pemahaman</button>` : ''}
          ${active.id === 'E' ? `<button class="btn btn-outline" onclick="startQuizLibMendel2()">Kuis Pemahaman</button>` : ''}
        </div>
      </div>`;
    updateTTSButtons();
    c.querySelectorAll('.lib-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        window.__libTab = btn.dataset.libtab;
        stopTTS();
        renderTab();
      });
    });
  }
  renderTab();
}

function librarySpeak(text, btnId) {
  if (!('speechSynthesis' in window)) { showToast('Browser tidak mendukung TTS', 'warning'); return; }
  if (STATE.ttsPlayingId === btnId) { stopTTS(); return; }
  stopTTS();
  setTimeout(() => {
    const utt = new SpeechSynthesisUtterance(text);
    utt.lang = 'id-ID'; utt.rate = 0.95; utt.pitch = 1.0; utt.volume = 1.0;
    const voices = window.speechSynthesis.getVoices();
    const idVoice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith('id'));
    if (idVoice) utt.voice = idVoice;
    STATE.ttsPlayingId = btnId;
    updateTTSButtons();
    utt.onend = () => { STATE.ttsPlayingId = null; updateTTSButtons(); };
    utt.onerror = () => { STATE.ttsPlayingId = null; updateTTSButtons(); };
    window.speechSynthesis.speak(utt);
    showToast('Membacakan materi... klik Berhenti untuk berhenti', 'info', 2000);
  }, 120);
}

function startQuizLibMendel1() { renderLibQuiz('lib_mendel1', QUIZ_LIB_MENDEL1, 'Kuis Pemahaman: Hukum Mendel I'); }
function startQuizLibMendel2() { renderLibQuiz('lib_mendel2', QUIZ_LIB_MENDEL2, 'Kuis Pemahaman: Hukum Mendel II'); }
function renderLibQuiz(key, questions, title) {
  const c = document.getElementById('libraryContainer');
  let answers = {}, idx = 0;
  function render() {
    const q = questions[idx]; const sel = answers[q.id];
    c.innerHTML = `<div class="quiz-container">
      <span class="quiz-lib-badge">${title} • Tidak disimpan ke Google Sheets</span>
      <div class="quiz-header"><span class="quiz-progress-text">Soal ${idx+1} / ${questions.length}</span></div>
      <div class="quiz-progress-bar"><div style="width:${(idx/questions.length)*100}%"></div></div>
      <div class="quiz-question">${q.question}</div>
      <div class="quiz-options">${q.options.map((o,i)=>`<button class="quiz-option ${sel===i?'selected':''}" onclick="window.__lqSel(${i})"><span class="opt-letter">${String.fromCharCode(65+i)}.</span> ${o}</button>`).join('')}</div>
      <div class="quiz-nav">
        <button class="btn btn-outline" ${idx===0?'disabled':''} onclick="window.__lqPrev()">Sebelumnya</button>
        ${idx===questions.length-1 ? `<button class="btn btn-primary" onclick="window.__lqSubmit()">Selesai & Lihat Pembahasan</button>` : `<button class="btn btn-primary" onclick="window.__lqNext()">Berikutnya</button>`}
      </div></div>`;
  }
  window.__lqSel = i => { answers[questions[idx].id] = i; render(); };
  window.__lqNext = () => { if (idx < questions.length-1) { idx++; render(); } };
  window.__lqPrev = () => { if (idx > 0) { idx--; render(); } };
  window.__lqSubmit = () => {
    if (Object.keys(answers).length < questions.length) { showToast('Masih ada soal belum dijawab','warning'); return; }
    let correct = 0; questions.forEach(q => { if (answers[q.id] === q.answer) correct++; });
    const score = Math.round((correct/questions.length)*100);
    c.innerHTML = `<div class="quiz-container"><div class="quiz-result"><span class="quiz-lib-badge">${title}</span><h2>Selesai!</h2><div class="score-big">${score}</div><p>Benar ${correct} dari ${questions.length}</p></div>
      <h4 style="margin-top:20px;color:var(--primary)">Pembahasan:</h4>
      ${questions.map((q,i)=>`<div class="pembahasan-box" style="margin-bottom:10px;"><b>${i+1}. ${q.question}</b><br>Jawabanmu: <b style="color:${answers[q.id]===q.answer?'#10B981':'#EF4444'}">${answers[q.id]!==undefined?String.fromCharCode(65+answers[q.id]):'-'}</b> · Kunci: <b style="color:#10B981">${String.fromCharCode(65+q.answer)}</b><br>${q.pembahasan}</div>`).join('')}
      <div style="text-align:center;margin-top:20px;"><button class="btn btn-primary" onclick="goToPage('library')">Kembali ke Library</button></div></div>`;
  };
  render();
}

/* ================= LAB: RAK BUNGA + PUNNETT PUZZLE ================= */
const LAB = { mode: 'mono', father: 'Pp', mother: 'Pp', generated: false, f1Answer: [], f2Answer: [], f1Filled: [null,null,null,null], f2Filled: [null,null,null,null], puzzleCells: [], puzzleBank: [], puzzleSelected: null, puzzleStarted: false };

function renderLabGreenhouse() {
  const c = document.getElementById('labContainer'); if (!c) return;
  const modeOpts = `<div class="form-group" style="margin-bottom:10px;"><label style="font-size:.78rem;font-weight:700;color:#475569;">Mode</label>
    <select onchange="LAB.mode=this.value; LAB.generated=false; resetLabPuzzle(); renderLabGreenhouse();">
      <option value="mono" ${LAB.mode==='mono'?'selected':''}>Monohibrid (Warna Bunga: P/p)</option>
      <option value="di" ${LAB.mode==='di'?'selected':''}>Dihibrid (Warna & Bentuk: P/p, R/r)</option>
    </select></div>`;
  const fatherOpts = (LAB.mode==='mono'?['PP','Pp','pp']:['PPRR','PpRR','PpRr','pprr']).map(g=>`<option ${LAB.father===g?'selected':''}>${g}</option>`).join('');
  const motherOpts = (LAB.mode==='mono'?['PP','Pp','pp']:['PPRR','PpRR','PpRr','pprr']).map(g=>`<option ${LAB.mother===g?'selected':''}>${g}</option>`).join('');
  c.innerHTML = `<div class="lab-greenhouse">
    <div class="lab-gh-header">
      <div><h3>Genetic Lab: Rumah Kaca Persilangan</h3>
        <p>Pilih genotipe induk lalu klik <b>Jalankan Simulasi</b>. Tebak warna bunga di rak F1 &amp; F2, lalu selesaikan <b>Puzzle Punnett Square</b> di bawah!</p></div>
      <div class="gh-traits-bank"><div class="gh-traits-title">Traits Bank</div>
        <div class="gh-trait-row">
          <div class="gh-trait-item"><div class="gh-trait-swatch purple"></div>Ungu (dominan)</div>
          <div class="gh-trait-item"><div class="gh-trait-swatch white"></div>Putih (resesif)</div>
        </div></div>
    </div>
    <div class="lab-gh-grid">
      <div class="lab-gh-shelf-area">${LAB.generated ? renderGreenhouseShelf() : '<p style="text-align:center;color:#0C4A6E;font-weight:600;padding:30px;">Klik Jalankan Simulasi untuk melihat bunga-bunga hasil persilangan.</p>'}</div>
      <div class="lab-gh-controls"><h4>Kontrol Persilangan</h4>${modeOpts}
        <label style="font-size:.78rem;font-weight:700;color:#475569;">Genotipe Ayah</label>
        <select onchange="LAB.father=this.value; LAB.generated=false; resetLabPuzzle(); renderLabGreenhouse();">${fatherOpts}</select>
        <label style="font-size:.78rem;font-weight:700;color:#475569;">Genotipe Ibu</label>
        <select onchange="LAB.mother=this.value; LAB.generated=false; resetLabPuzzle(); renderLabGreenhouse();">${motherOpts}</select>
        <button class="btn btn-primary btn-block" onclick="LAB.generated=true; initLabPuzzle(); renderLabGreenhouse();">Jalankan Simulasi</button>
      </div>
    </div>
    <div class="lab-puzzle-section">
      <h3>Puzzle Punnett Square</h3>
      <p>Klik kotak warna di <b>Bank Alel</b>, lalu klik kotak kosong di Punnett Square. Klik <b>Periksa Jawaban</b> untuk mengecek semuanya.</p>
      <div id="labPuzzleBody"></div>
    </div>
  </div>`;
  renderLabPuzzleBody();
}

function renderFlowerSvg(isPurple) {
  const petal = isPurple ? '#7C3AED' : '#FFFFFF';
  const stroke = isPurple ? '#5B21B6' : '#94A3B8';
  return `<svg class="gh-flower" viewBox="0 0 60 66">
    <line x1="30" y1="34" x2="30" y2="64" stroke="#16A34A" stroke-width="3"/>
    <ellipse cx="20" cy="48" rx="9" ry="4" fill="#16A34A" transform="rotate(-30 20 48)"/>
    <ellipse cx="40" cy="48" rx="9" ry="4" fill="#16A34A" transform="rotate(30 40 48)"/>
    <circle cx="30" cy="26" r="7" fill="${stroke}"/>
    <circle cx="19" cy="32" r="7" fill="${petal}" stroke="${stroke}" stroke-width="1.5"/>
    <circle cx="41" cy="32" r="7" fill="${petal}" stroke="${stroke}" stroke-width="1.5"/>
    <circle cx="21" cy="21" r="7" fill="${petal}" stroke="${stroke}" stroke-width="1.5"/>
    <circle cx="39" cy="21" r="7" fill="${petal}" stroke="${stroke}" stroke-width="1.5"/>
    <circle cx="30" cy="16" r="7" fill="${petal}" stroke="${stroke}" stroke-width="1.5"/>
  </svg>`;
}
function renderPotParental(genotype, mode) {
  const g1 = genotype[0], g2 = genotype[1];
  const b1 = g1 === g1.toUpperCase() ? 'purple' : 'white';
  const b2 = g2 === g2.toUpperCase() ? 'purple' : 'white';
  const isPurple = genotype.includes('P') || (mode==='di' && genotype.includes('R'));
  return `<div class="gh-pot">${renderFlowerSvg(isPurple)}
    <div class="gh-pot-body"><div class="gh-alel-box ${b1}"></div><div class="gh-alel-box ${b2}"></div></div>
    <div class="gh-pot-geno">${genotype}</div></div>`;
}
function renderPotPuzzle(level, idx) {
  const filled = level === 'f1' ? LAB.f1Filled[idx] : LAB.f2Filled[idx];
  const flowerSvg = filled ? renderFlowerSvg(filled === 'purple') : `<svg class="gh-flower" viewBox="0 0 60 66"><circle cx="30" cy="34" r="24" fill="#E5E7EB" stroke="#9CA3AF" stroke-width="2"/><text x="30" y="42" text-anchor="middle" font-size="22" font-weight="800" fill="#6B7280">?</text></svg>`;
  const boxes = `<div class="gh-pot-body"><div class="gh-alel-box ${filled||''}"></div><div class="gh-alel-box ${filled||''}"></div></div>`;
  return `<div class="gh-pot" style="cursor:pointer;" onclick="togglePotColor('${level}', ${idx})" title="Klik untuk pilih warna">
    ${flowerSvg}${boxes}
    <div class="gh-pot-geno">${filled ? (filled === 'purple' ? 'Ungu' : 'Putih') : 'Klik'}</div>
  </div>`;
}
function togglePotColor(level, idx) {
  const arr = level === 'f1' ? LAB.f1Filled : LAB.f2Filled;
  const cur = arr[idx];
  arr[idx] = cur === null || cur === undefined ? 'purple' : cur === 'purple' ? 'white' : null;
  renderLabGreenhouse();
}
function renderGreenhouseShelf() {
  const mode = LAB.mode, father = LAB.father, mother = LAB.mother;
  const offspring = mode === 'mono' ? MissionGame.crossMono(father, mother) : MissionGame.crossDi(father, mother);
  const f1List = offspring.slice(0, 4);
  const f2List = mode === 'mono' ? MissionGame.crossMono(f1List[0].genotype, f1List[0].genotype).slice(0, 4) : MissionGame.crossDi(f1List[0].genotype, f1List[0].genotype).slice(0, 4);
  LAB.f1Answer = f1List.map(o => (o.genotype.includes('P') || (mode==='di' && o.genotype.includes('R'))) ? 'purple' : 'white');
  LAB.f2Answer = f2List.map(o => (o.genotype.includes('P') || (mode==='di' && o.genotype.includes('R'))) ? 'purple' : 'white');
  return `
    <div class="gh-shelf-row"><div class="gh-shelf-title">Parental Generation (P) — sudah ditentukan</div>
      <div class="gh-pots">${renderPotParental(father, mode)}${renderPotParental(mother, mode)}</div></div>
    <div class="gh-shelf-row"><div class="gh-shelf-title">First Generation Offspring (F1) — klik tiap pot untuk tebak warna</div>
      <div class="gh-pots">${f1List.map((o, i) => renderPotPuzzle('f1', i)).join('')}</div></div>
    <div class="gh-shelf-row"><div class="gh-shelf-title">Second Generation Offspring (F2) — klik tiap pot untuk tebak warna</div>
      <div class="gh-pots">${f2List.map((o, i) => renderPotPuzzle('f2', i)).join('')}</div></div>`;
}
function resetLabPuzzle() { LAB.f1Answer = []; LAB.f2Answer = []; LAB.f1Filled = [null,null,null,null]; LAB.f2Filled = [null,null,null,null]; LAB.puzzleCells = []; LAB.puzzleBank = []; LAB.puzzleSelected = null; LAB.puzzleStarted = false; }
function initLabPuzzle() {
  const mode = LAB.mode;
  const gF = mode === 'mono' ? MissionGame.gametesMono(LAB.father) : MissionGame.gametesDi(LAB.father);
  const gM = mode === 'mono' ? MissionGame.gametesMono(LAB.mother) : MissionGame.gametesDi(LAB.mother);
  LAB.puzzleCells = []; LAB.puzzleSelected = null;
  for (let r = 0; r < gF.length; r++) for (let c = 0; c < gM.length; c++)
    LAB.puzzleCells.push({ row: r, col: c, value: null, correct: null });
  LAB.puzzleBank = [
    { id:'t1', value:'purple' }, { id:'t2', value:'purple' }, { id:'t3', value:'purple' }, { id:'t4', value:'purple' },
    { id:'t5', value:'white' }, { id:'t6', value:'white' }, { id:'t7', value:'white' }, { id:'t8', value:'white' }
  ];
  LAB.f1Filled = [null,null,null,null]; LAB.f2Filled = [null,null,null,null];
  LAB.puzzleStarted = true;
}
function renderLabPuzzleBody() {
  const board = document.getElementById('labPuzzleBody'); if (!board) return;
  if (!LAB.puzzleStarted) { board.innerHTML = `<p style="text-align:center;color:#6D28D9;font-weight:600;padding:12px;">Klik <b>Jalankan Simulasi</b> terlebih dahulu untuk memulai puzzle.</p>`; return; }
  const mode = LAB.mode;
  const gF = mode === 'mono' ? MissionGame.gametesMono(LAB.father) : MissionGame.gametesDi(LAB.father);
  const gM = mode === 'mono' ? MissionGame.gametesMono(LAB.mother) : MissionGame.gametesDi(LAB.mother);
  const bankHtml = LAB.puzzleBank.map(t => `<div class="puzzle-tile ${t.value} ${LAB.puzzleSelected===t.id?'selected':''}" onclick="selectPuzzleTile('${t.id}')">${t.value==='purple'?'U':'P'}</div>`).join('');
  let tableHtml = `<table class="puzzle-punnett-table"><tr><th>👨\\👩</th>${gM.map(m=>`<th>${m}</th>`).join('')}</tr>`;
  for (let r = 0; r < gF.length; r++) {
    tableHtml += `<tr><th>${gF[r]}</th>`;
    for (let c = 0; c < gM.length; c++) {
      const cell = LAB.puzzleCells.find(x => x.row===r && x.col===c);
      const cls = cell.value ? `filled ${cell.value}` : '';
      const markHtml = cell.correct===true?'<div class="mark ok">✓</div>':cell.correct===false?'<div class="mark no">✗</div>':'';
      tableHtml += `<td class="${cls} ${cell.correct===true?'correct':''} ${cell.correct===false?'wrong':''}" onclick="placePuzzleTile(${r},${c})">${cell.value==='purple'?'U':cell.value==='white'?'P':''}${markHtml}</td>`;
    }
    tableHtml += '</tr>';
  }
  tableHtml += '</table>';
  board.innerHTML = `<div class="puzzle-bank-row"><span class="puzzle-bank-label">Bank Alel:</span>${bankHtml || '<span style="color:#94A3B8;font-size:.82rem;">Semua kotak sudah dipakai.</span>'}</div>
    <div class="puzzle-punnett-wrap">${tableHtml}</div>
    <div class="puzzle-actions">
      <button class="btn btn-primary" onclick="checkLabPuzzle()">Periksa Jawaban</button>
      <button class="btn btn-outline" onclick="initLabPuzzle(); renderLabGreenhouse();">Ulangi Puzzle</button>
    </div>
    <div id="labPuzzleFeedback"></div>`;
}
function selectPuzzleTile(id) { LAB.puzzleSelected = id; renderLabPuzzleBody(); }
function placePuzzleTile(row, col) {
  if (!LAB.puzzleSelected) { showToast('Pilih kotak warna di Bank Alel dulu!', 'warning'); return; }
  const tile = LAB.puzzleBank.find(t => t.id === LAB.puzzleSelected);
  if (!tile) return;
  const cell = LAB.puzzleCells.find(x => x.row===row && x.col===col);
  if (!cell) return;
  cell.value = tile.value; cell.correct = null;
  LAB.puzzleBank = LAB.puzzleBank.filter(t => t.id !== LAB.puzzleSelected);
  LAB.puzzleSelected = null;
  renderLabPuzzleBody();
}
function checkLabPuzzle() {
  const mode = LAB.mode;
  const gF = mode === 'mono' ? MissionGame.gametesMono(LAB.father) : MissionGame.gametesDi(LAB.father);
  const gM = mode === 'mono' ? MissionGame.gametesMono(LAB.mother) : MissionGame.gametesDi(LAB.mother);
  let f1Correct = 0, f2Correct = 0, f1Total = LAB.f1Answer.length, f2Total = LAB.f2Answer.length;
  let potMarks = { f1: [], f2: [] };
  LAB.f1Answer.forEach((ans, i) => { const ok = LAB.f1Filled[i] === ans; potMarks.f1.push(ok); if (ok) f1Correct++; });
  LAB.f2Answer.forEach((ans, i) => { const ok = LAB.f2Filled[i] === ans; potMarks.f2.push(ok); if (ok) f2Correct++; });
  let allPunnettCorrect = true;
  LAB.puzzleCells.forEach(cell => {
    if (!cell.value) { allPunnettCorrect = false; cell.correct = null; return; }
    let isDom;
    if (mode === 'mono') {
      const a1 = gF[cell.row][0], a2 = gM[cell.col][0];
      isDom = (a1 === a1.toUpperCase()) || (a2 === a2.toUpperCase());
    } else {
      const g1a = gF[cell.row][0], g2a = gM[cell.col][0];
      const g1b = gF[cell.row][1], g2b = gM[cell.col][1];
      isDom = (g1a === g1a.toUpperCase() || g2a === g2a.toUpperCase()) && (g1b === g1b.toUpperCase() || g2b === g2b.toUpperCase());
    }
    const expected = isDom ? 'purple' : 'white';
    const ok = cell.value === expected;
    cell.correct = ok;
    if (!ok) allPunnettCorrect = false;
  });
  document.querySelectorAll('.lab-gh-shelf-area .gh-pots').forEach((pots, levelIdx) => {
    if (levelIdx === 0) return;
    const marks = levelIdx === 1 ? potMarks.f1 : potMarks.f2;
    [...pots.children].forEach((pot, i) => {
      const existing = pot.querySelector('.pot-mark');
      if (existing) existing.remove();
      const m = document.createElement('div');
      m.className = 'pot-mark ' + (marks[i] ? 'ok' : 'no');
      m.textContent = marks[i] ? '✓' : '✗';
      m.style.cssText = 'position:absolute;top:-8px;right:-8px;width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:.85rem;color:#fff;background:' + (marks[i] ? '#10B981' : '#EF4444');
      pot.style.position = 'relative';
      pot.appendChild(m);
    });
  });
  renderLabPuzzleBody();
  const fb = document.getElementById('labPuzzleFeedback');
  const allPotCorrect = f1Correct === f1Total && f2Correct === f2Total;
  const allCorrect = allPotCorrect && allPunnettCorrect;
  const potReport = `F1: ${f1Correct}/${f1Total} benar · F2: ${f2Correct}/${f2Total} benar`;
  const punnettReport = allPunnettCorrect ? 'Punnett Square: ✓ benar semua' : 'Punnett Square: masih ada yang salah';
  if (allCorrect) {
    fb.innerHTML = `<div class="puzzle-feedback success"><b>✓ Benar semua!</b> Rak bunga & Punnett Square tepat.<br><i>${potReport} · ${punnettReport}</i><br><br>
      <b>Penjelasan ilmiah:</b> Warna ungu muncul jika keturunan memiliki setidaknya satu alel dominan (huruf kapital). Warna putih muncul jika kedua alel resesif. Rak bunga mengikuti Hukum Mendel I (Segregasi). Rasio F2 monohibrid Pp × Pp = 3 ungu : 1 putih. Untuk dihibrid PPRR × pprr → 9 : 3 : 3 : 1 pada F2 (Hukum Mendel II).</div>`;
  } else {
    const kunciF1 = LAB.f1Answer.map((a,i) => `F1-${i+1}: <b>${a==='purple'?'Ungu':'Putih'}</b>`).join(' · ');
    const kunciF2 = LAB.f2Answer.map((a,i) => `F2-${i+1}: <b>${a==='purple'?'Ungu':'Putih'}</b>`).join(' · ');
    const kunciPunnett = LAB.puzzleCells.map(cell => {
      let expected;
      if (mode === 'mono') {
        const a1 = gF[cell.row][0], a2 = gM[cell.col][0];
        expected = ((a1 === a1.toUpperCase()) || (a2 === a2.toUpperCase())) ? 'Ungu (U)' : 'Putih (P)';
      } else {
        const g1a = gF[cell.row][0], g2a = gM[cell.col][0];
        const g1b = gF[cell.row][1], g2b = gM[cell.col][1];
        const dom = (g1a === g1a.toUpperCase() || g2a === g2a.toUpperCase()) && (g1b === g1b.toUpperCase() || g2b === g2b.toUpperCase());
        expected = dom ? 'Ungu (U)' : 'Putih (P)';
      }
      return `R${cell.row+1}K${cell.col+1}: <b>${expected}</b>`;
    }).join(' · ');
    fb.innerHTML = `<div class="puzzle-feedback error"><b>✗ Belum tepat semua.</b><br>${potReport}<br>${punnettReport}<br><br>
      <b>Kunci rak bunga:</b><br>${kunciF1}<br>${kunciF2}<br><br>
      <b>Kunci Punnett Square:</b><br>${kunciPunnett}<br><br>
      <b>Penjelasan ilmiah:</b> Warna ungu = ada alel dominan (kapital). Warna putih = kedua alel resesif (kecil). Rak bunga mengikuti Hukum Mendel I. Rasio F2 monohibrid Pp × Pp = 3 ungu : 1 putih. Dihibrid F1 × F1 = 9 : 3 : 3 : 1 (Hukum Mendel II).</div>`;
  }
}

/* ================= MISSIONS BERGAMBAR (dengan Punnett 4x4 FIX) ================= */
const GAME = { mission:'mission1', level:'easy', mother:'', trials:0, offspring:[], solved:false };
function renderMission1() { GAME.mission = 'mission1'; renderMissionGame(); }
function renderMission2() { GAME.mission = 'mission2'; renderMissionGame(); }

function renderMonsterSvg(genotype) {
  const furry = genotype ? genotype.includes('F') : false;
  const horns = genotype ? genotype.includes('H') : false;
  const furColor = furry ? '#F97316' : '#60A5FA';
  const bodyColor = furry ? '#FB923C' : '#93C5FD';
  const spikeColor = horns ? '#FACC15' : 'transparent';
  const hornSvg = horns ? `<polygon points="35,25 42,5 49,25" fill="${spikeColor}" stroke="#78350F" stroke-width="2"/><polygon points="71,25 78,5 85,25" fill="${spikeColor}" stroke="#78350F" stroke-width="2"/>` : '';
  const furSpikes = furry ? `<polygon points="20,55 10,48 24,42" fill="${bodyColor}"/><polygon points="100,55 110,48 96,42" fill="${bodyColor}"/><polygon points="25,80 12,78 26,72" fill="${bodyColor}"/><polygon points="95,80 108,78 94,72" fill="${bodyColor}"/>` : '';
  return `<svg viewBox="0 0 120 110" class="monster-svg">${furSpikes}${hornSvg}
    <ellipse cx="60" cy="70" rx="34" ry="28" fill="${bodyColor}" stroke="${furColor}" stroke-width="3"/>
    <circle cx="60" cy="42" r="24" fill="${bodyColor}" stroke="${furColor}" stroke-width="3"/>
    <circle cx="52" cy="40" r="4" fill="#1F2937"/><circle cx="68" cy="40" r="4" fill="#1F2937"/>
    <circle cx="53" cy="39" r="1.5" fill="#fff"/><circle cx="69" cy="39" r="1.5" fill="#fff"/>
    <path d="M54 52 Q60 58 66 52" stroke="#1F2937" stroke-width="2" fill="none"/>
    ${furry ? `<path d="M45 28 L50 18 L55 28 M65 28 L70 18 L75 28" stroke="${furColor}" stroke-width="2" fill="none"/>` : ''}</svg>`;
}

function renderMissionGame() {
  const cfg = window.MISSION_DATA[GAME.mission];
  const lvl = cfg.levels[GAME.level];
  const c = document.getElementById(GAME.mission === 'mission1' ? 'mission1Container' : 'mission2Container');
  if (!c) return;
  if (GAME.solved) {
    c.innerHTML = `<div class="mg-finish-card">
      <div class="mg-finish-icon"><svg viewBox="0 0 24 24" width="64" height="64" fill="none" stroke="#6C4AB6" stroke-width="1.8"><circle cx="12" cy="8" r="6"/><path d="M8.5 13.5L7 22l5-3 5 3-1.5-8.5"/></svg></div>
      <h2>${cfg.title} — Selesai!</h2>
      <div class="score-big">${STATE.progress[GAME.mission] ?? 100}</div>
      <p>Skor misi tersimpan di Google Sheets.</p>
      <div class="mg-finish-actions">
        <button class="btn btn-primary" onclick="playAgainMission()">Main Lagi</button>
        <button class="btn btn-outline" onclick="goToPage('dashboard')">Dashboard</button>
      </div>
      <button class="mg-casefile-answer-btn" onclick="openCaseFileAnswer()">📝 Jawab Pertanyaan Case File</button>
      <p style="font-size:.78rem;color:var(--text-light);margin-top:8px;">Jawabanmu akan otomatis muncul di <b>Mission Report</b>.</p>
    </div>`;
    return;
  }
  const isFixed = !!lvl.fixedMother;
  if (isFixed && !GAME.mother) GAME.mother = lvl.fixedMother;
  const alleles = lvl.allowedMother;
  const alleleBtns = alleles.map(g => `<button class="mg-allele-btn ${GAME.mother===g?'selected':''}" onclick="GAME.mother='${g}'; renderMissionGame();">${g}</button>`).join('');
  c.innerHTML = `<div class="mg-game">
    <div class="mg-game-header"><h3>${cfg.title}</h3><span class="mg-game-trial">Percobaan: ${GAME.trials}</span></div>
    <div class="mg-levels">
      ${['easy','sedang','sulit'].map(k => `<button class="mg-lvl-btn ${GAME.level===k?'active':''}" onclick="setMissionLevel('${k}')">${cfg.levels[k].label}</button>`).join('')}
    </div>
    <p class="mg-desc">${lvl.desc}</p>
    <div class="mg-game-grid">
      <div class="mg-panel-box">
        <div class="mg-panel-title">Alel Ibu</div>
        <div class="mg-allele-row">${alleleBtns}</div>
        <button class="mg-run-trial-btn" onclick="runMissionTrial()">▶ RUN TRIAL</button>
        <button class="btn btn-outline mg-reset-small" onclick="resetMissionGame(false)">Reset Game</button>
      </div>
      <div>
        <div class="mg-parent-cards">
          <div class="mg-parent-card father"><div class="mg-parent-title">Ayah</div>
            <div class="mg-parent-monster">${renderMonsterSvg(lvl.fatherGenotype)}</div>
            <div class="mg-parent-geno">${lvl.fatherGenotype}</div></div>
          <div class="mg-parent-card mother"><div class="mg-parent-title">Ibu</div>
            <div class="mg-parent-monster">${GAME.mother ? renderMonsterSvg(GAME.mother) : '<div class="mg-monster-unknown">?</div>'}</div>
            <div class="mg-parent-geno">${GAME.mother || '?'}</div></div>
        </div>
        <div class="mg-offspring-box"><div class="mg-panel-title">Offspring</div>
          <div id="mgOffspringGrid" class="mg-offspring-row"></div>
          <div id="mgOffspringStats" class="mg-stat-row"></div></div>
      </div>
    </div>
    <div class="mg-punnett-box"><div class="mg-panel-title">Punnett Square</div><div id="mgPunnett"></div></div>
    <div id="mgFeedback" class="mg-feedback"></div>
  </div>`;
  renderOffspringPlaceholder(cfg);
  renderEmptyPunnett(cfg, lvl);
}

function setMissionLevel(lvl) { GAME.level = lvl; GAME.mother=''; GAME.trials=0; GAME.offspring=[]; GAME.solved=false; renderMissionGame(); }
function resetMissionGame(isFinish) {
  if (!isFinish && GAME.trials > 0) { if (!confirm('Yakin ingin mereset game?')) return; }
  GAME.mother=''; GAME.trials=0; GAME.offspring=[]; GAME.solved=false;
  renderMissionGame(); showToast('Game direset. Silakan coba lagi!', 'info');
}
function playAgainMission() { resetMissionGame(true); }
function renderOffspringPlaceholder(cfg) {
  const grid = document.getElementById('mgOffspringGrid');
  const stats = document.getElementById('mgOffspringStats');
  if (!grid) return;
  const count = cfg.type === 'mono' ? 4 : 8;
  let html = '';
  for (let i = 0; i < count; i++) html += `<div class="mg-offspring-item"><div class="mg-offspring-monster" style="background:#E5E7EB;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;color:#9CA3AF;">?</div></div>`;
  grid.innerHTML = html;
  if (stats) stats.innerHTML = '<span style="font-size:.78rem;color:#64748B;font-style:italic;">Klik RUN TRIAL untuk melihat keturunan</span>';
}

/* ✅ FIX: renderEmptyPunnett dihibrid = Punnett 4x4 */
function renderEmptyPunnett(cfg, lvl) {
  const wrap = document.getElementById('mgPunnett');
  if (!wrap) return;
  const motherGen = GAME.mother || lvl.fixedMother;
  if (cfg.type === 'mono') {
    const gF = MissionGame.gametesMono(lvl.fatherGenotype);
    const gM = motherGen ? MissionGame.gametesMono(motherGen) : ['?', '?'];
    wrap.innerHTML = `<div class="mg-punnett-3"><div><div class="mg-punnett-label">Genotipe</div>
      <table class="mg-punnett-mini"><tr><th></th>${gM.map(g=>`<th>${g}</th>`).join('')}</tr>
      ${gF.map(f=>`<tr><th>${f}</th>${gM.map(()=>'<td class="blue">?</td>').join('')}</tr>`).join('')}</table></div></div>`;
  } else {
    const gF = MissionGame.gametesDi(lvl.fatherGenotype);
    const gM = motherGen ? MissionGame.gametesDi(motherGen) : ['?','?','?','?'];
    let rows = '';
    for (let r = 0; r < gF.length; r++) {
      rows += `<tr><th>${gF[r]}</th>`;
      for (let c = 0; c < gM.length; c++) {
        rows += `<td class="blue">?</td>`;
      }
      rows += '</tr>';
    }
    wrap.innerHTML = `<div class="mg-punnett-3"><div>
      <div class="mg-punnett-label">Punnett Square 4×4 (Dihibrid)</div>
      <table class="mg-punnett-mini">
        <tr><th>👨\\👩</th>${gM.map(g=>`<th>${g}</th>`).join('')}</tr>
        ${rows}
      </table>
    </div></div>`;
  }
}

function runMissionTrial() {
  const cfg = window.MISSION_DATA[GAME.mission];
  const lvl = cfg.levels[GAME.level];
  if (!GAME.mother) { showToast('Pilih genotipe Ibu terlebih dahulu!', 'warning'); return; }
  GAME.trials++;
  const offspring = cfg.type === 'mono' ? MissionGame.crossMono(lvl.fatherGenotype, GAME.mother) : MissionGame.crossDi(lvl.fatherGenotype, GAME.mother);
  GAME.offspring = offspring;
  document.getElementById('mgOffspringGrid').innerHTML = offspring.slice(0,8).map((o,i) => `
    <div class="mg-offspring-item" style="animation-delay:${i*40}ms">
      <div class="mg-offspring-monster">${renderMonsterSvg(o.genotype)}</div>
      <div class="mg-offspring-geno">${o.genotype}</div>
    </div>`).join('');
  const phCount = MissionGame.countPhenotypes(offspring);
  const total = offspring.length;
  document.getElementById('mgOffspringStats').innerHTML = Object.entries(phCount).map(([k,v]) => `<span class="mg-stat-pill">${k}: ${v}/${total}</span>`).join('');
  renderFilledPunnett(cfg, lvl);
  const isCorrect = (GAME.mother === lvl.optimalMother);
  GAME.solved = isCorrect;
  const sci = lvl.scientific;
  document.getElementById('mgFeedback').innerHTML = `
    <div class="mg-feedback-box ${isCorrect?'success':'warn'}">
      <h4>${isCorrect ? 'Benar! Ini Penjelasan Ilmiahnya:' : 'Belum Optimal — Pelajari Penjelasannya:'}</h4>
      <div class="mg-explain-grid">
        <div class="mg-explain-section"><div class="mg-explain-title">1. Pembentukan Gamet</div>${sci.mechanism}</div>
        <div class="mg-explain-section"><div class="mg-explain-title">2. Dasar Hukum</div><b>${sci.law}</b></div>
        <div class="mg-explain-section"><div class="mg-explain-title">3. Rasio Teoretis</div>${sci.ratio}</div>
        <div class="mg-explain-section conclusion"><div class="mg-explain-title">4. Kesimpulan</div>${sci.conclusion}</div>
        <div class="mg-explain-section refs"><div class="mg-explain-title">Referensi</div><i>${sci.refs}</i></div>
      </div>
      ${isCorrect ? `<div class="mg-success-banner">Skor 100 tersimpan otomatis!</div>` : `<div class="mg-hint-banner">Petunjuk: ${lvl.hint}</div>`}
    </div>`;
  if (isCorrect) submitMissionScore();
}

function renderFilledPunnett(cfg, lvl) {
  const wrap = document.getElementById('mgPunnett');
  if (!wrap) return;
  if (cfg.type === 'mono') {
    const gF = MissionGame.gametesMono(lvl.fatherGenotype);
    const gM = MissionGame.gametesMono(GAME.mother);
    const tabel1 = `<table class="mg-punnett-mini"><tr><th></th>${gM.map(g=>`<th>${g}</th>`).join('')}</tr>
      ${gF.map(f=>`<tr><th>${f}</th>${gM.map(m=>{ const pair=[f,m].sort().join(''); const cls=pair.includes('F')?'blue':'pink'; return `<td class="${cls}">${pair}</td>`; }).join('')}</tr>`).join('')}</table>`;
    wrap.innerHTML = `<div class="mg-punnett-3">
      <div><div class="mg-punnett-label">Genotipe F2</div>${tabel1}</div>
      <div><div class="mg-punnett-label">Fenotipe</div><table class="mg-punnett-mini"><tr><th></th>${gM.map(g=>`<th>${g}</th>`).join('')}</tr>
        ${gF.map(f=>`<tr><th>${f}</th>${gM.map(m=>{ const pair=[f,m].sort().join(''); return `<td class="${pair.includes('F')?'green':'pink'}">${pair.includes('F')?'Furry':'Smooth'}</td>`; }).join('')}</tr>`).join('')}</table></div>
      <div><div class="mg-punnett-label">Rasio</div><div style="font-size:.78rem;font-weight:700;color:#334155;text-align:left;">Genotipe:<br>${Object.entries(MissionGame.countGenotypes(GAME.offspring)).map(([g,n])=>`${g} = ${n}`).join('<br>')}<br><br>Fenotipe:<br>${Object.entries(MissionGame.countPhenotypes(GAME.offspring)).map(([p,n])=>`${p} = ${n}`).join('<br>')}</div></div>
    </div>`;
  } else {
    const gF = MissionGame.gametesDi(lvl.fatherGenotype);
    const gM = MissionGame.gametesDi(GAME.mother);
    const t1 = `<table class="mg-punnett-mini"><tr><th></th>${gM.map(g=>`<th>${g[0]}</th>`).join('')}</tr>${gF.map(f=>`<tr><th>${f[0]}</th>${gM.map(m=>{ const a=[f[0],m[0]].sort().join(''); return `<td class="${a.includes('F')?'blue':'pink'}">${a}</td>`; }).join('')}</tr>`).join('')}</table>`;
    const t2 = `<table class="mg-punnett-mini"><tr><th></th>${gM.map(g=>`<th>${g[1]}</th>`).join('')}</tr>${gF.map(f=>`<tr><th>${f[1]}</th>${gM.map(m=>{ const b=[f[1],m[1]].sort().join(''); return `<td class="${b.includes('H')?'green':'pink'}">${b}</td>`; }).join('')}</tr>`).join('')}</table>`;
    let full = '<table class="mg-punnett-mini"><tr><th></th>' + gM.map(g=>`<th>${g}</th>`).join('') + '</tr>';
    gF.forEach(f=>{ full += `<tr><th>${f}</th>`; gM.forEach(m=>{ const g1=[f[0],m[0]].sort().join(''); const g2=[f[1],m[1]].sort().join(''); const furry=g1.includes('F'), horns=g2.includes('H'); const cls = furry&&horns?'blue':(!furry&&!horns?'pink':'green'); full += `<td class="${cls}">${g1+g2}</td>`; }); full += '</tr>'; });
    full += '</table>';
    wrap.innerHTML = `<div class="mg-punnett-3">
      <div><div class="mg-punnett-label">Sifat 1 (F/f)</div>${t1}</div>
      <div><div class="mg-punnett-label">Sifat 2 (H/h)</div>${t2}</div>
      <div><div class="mg-punnett-label">Punnett 4×4</div>${full}</div>
    </div>`;
  }
}

async function submitMissionScore() {
  try {
    const res = await apiPost({ action:'submitAnswers', studentId:STATE.student.id, activity:GAME.mission, answers:{correct:1,total:1} });
    if (res.status === 'ok') {
      STATE.progress[GAME.mission] = 100; STATE.badges = res.data.badges || STATE.badges;
      showToast(`${GAME.mission==='mission1'?'Mission 1':'Mission 2'} berhasil! Skor 100`, 'success');
      await loadStudentDashboard();
    }
  } catch (e) { console.warn('Gagal submit misi:', e.message); }
}

/* ================= JAWAB PERTANYAAN CASE FILE ================= */
const CASE_FILE_QUESTIONS = {
  mission1: [
    { id:'cf1_q1', q:'Tentukan kemungkinan gamet yang dihasilkan Ayah (Ff) dan Ibu (Ff).', hint:'Tulis gamet Ayah dan Ibu, misal: Ayah F dan f, Ibu F dan f.', type:'text' },
    { id:'cf1_q2', q:'Buatlah tabel persilangan (kotak Punnett) dari Ff × Ff. Isi kotak di bawah ini.', hint:'Isi 4 kotak Punnett (FF, Ff, Ff, ff).', type:'punnett_mono' },
    { id:'cf1_q3', q:'Tentukan kemungkinan genotipe anak dan perbandingannya.', hint:'Contoh: 1 FF : 2 Ff : 1 ff.', type:'text' },
    { id:'cf1_q4', q:'Tentukan perbandingan fenotipe anak (Furry : Smooth).', hint:'Contoh: 3 Furry : 1 Smooth.', type:'text' },
    { id:'cf1_q5', q:'Mengapa anak dapat berambut Smooth meskipun kedua orang tuanya Furry? Jelaskan.', hint:'Kaitkan dengan alel resesif f yang dibawa kedua orang tua heterozigot.', type:'text' }
  ],
  mission2: [
    { id:'cf2_q1', q:'Tentukan jenis gamet yang dihasilkan keturunan F1 (FfHh).', hint:'F1 FfHh menghasilkan 4 gamet: FH, Fh, fH, fh.', type:'text' },
    { id:'cf2_q2', q:'Buatlah tabel persilangan F1 × F1 (FfHh × FfHh). Berapa kotak yang dihasilkan?', hint:'Punnett 4×4 = 16 kotak.', type:'text' },
    { id:'cf2_q3', q:'Tentukan kombinasi genotipe keturunan F2 yang mungkin (minimal 4 contoh).', hint:'Contoh: FFHH, FfHh, ffhh, FFhh, ffHH.', type:'text' },
    { id:'cf2_q4', q:'Tentukan empat kemungkinan fenotipe keturunan F2.', hint:'Sebutkan 4 fenotipe: Furry Horns, Furry No Horns, Smooth Horns, Smooth No Horns.', type:'text' },
    { id:'cf2_q5', q:'Mengapa dapat muncul keturunan dengan kombinasi sifat yang berbeda dari induknya?', hint:'Kaitkan dengan Hukum Mendel II (asortasi bebas).', type:'text' }
  ]
};

function openCaseFileAnswer() {
  const mission = GAME.mission;
  const questions = CASE_FILE_QUESTIONS[mission];
  const title = mission === 'mission1' ? 'Kasus 1 (Monohibrid F/f)' : 'Kasus 2 (Dihibrid F/f + H/h)';
  const saved = JSON.parse(localStorage.getItem('geneverse_cf_' + mission) || '{}');
  const questionsHtml = questions.map((q, i) => {
    if (q.type === 'punnett_mono') {
      const g = saved[q.id] || {};
      const v = (key) => g[key] || '';
      return `<div class="cf-question-block">
        <label>${i + 1}. ${q.q}</label>
        <div style="margin-top:10px;">
          <p style="font-size:.82rem;color:#78350F;margin-bottom:6px;">Kotak Punnett Square (Ff × Ff):</p>
          <div class="cf-punnett-table mono">
            <div class="cf-punnett-head">Ff\\Ff</div><div class="cf-punnett-head">F</div><div class="cf-punnett-head">f</div>
            <div class="cf-punnett-head">F</div>
            <input class="cf-punnett-cell" id="cfA_${q.id}_FF" placeholder="FF" value="${v('FF')}" />
            <input class="cf-punnett-cell" id="cfA_${q.id}_Ff1" placeholder="Ff" value="${v('Ff1')}" />
            <div class="cf-punnett-head">f</div>
            <input class="cf-punnett-cell" id="cfA_${q.id}_Ff2" placeholder="Ff" value="${v('Ff2')}" />
            <input class="cf-punnett-cell" id="cfA_${q.id}_ff" placeholder="ff" value="${v('ff')}" />
          </div>
        </div>
        <div class="cf-hint-text">Petunjuk: ${q.hint}</div>
      </div>`;
    }
    return `<div class="cf-question-block">
      <label>${i + 1}. ${q.q}</label>
      <textarea id="cfA_${q.id}" placeholder="Tulis jawabanmu di sini...">${saved[q.id] || ''}</textarea>
      <div class="cf-hint-text">Petunjuk: ${q.hint}</div>
    </div>`;
  }).join('');
  showModal(`📝 Jawab Pertanyaan Case File — ${title}`, `
    <div class="cf-answer-wrap">
      <div class="cf-answer-header"><h3>Laporan Jawaban Case File</h3><span class="cf-badge">Disimpan di browser</span></div>
      <p class="cf-answer-desc">Jawab 5 pertanyaan berikut berdasarkan hasil penyelidikanmu di Mission. Jawaban ini <b>tidak dikirim ke Google Sheets</b> — hanya tersimpan di browser dan otomatis muncul di <b>Mission Report</b>.</p>
      ${questionsHtml}
      <div class="cf-answer-actions">
        <button class="btn btn-primary" onclick="saveCaseFileAnswer()">Simpan Jawaban</button>
        <button class="btn btn-outline" onclick="document.getElementById('modal').classList.remove('show')">Tutup</button>
      </div>
      <div id="cfAnswerResult"></div>
    </div>`);
}

function saveCaseFileAnswer() {
  const mission = GAME.mission;
  const questions = CASE_FILE_QUESTIONS[mission];
  const answers = {};
  let allFilled = true;
  questions.forEach(q => {
    if (q.type === 'punnett_mono') {
      const obj = {};
      ['FF','Ff1','Ff2','ff'].forEach(k => {
        const el = document.getElementById('cfA_' + q.id + '_' + k);
        obj[k] = el ? el.value.trim() : '';
        if (!obj[k]) allFilled = false;
      });
      answers[q.id] = obj;
    } else {
      const el = document.getElementById('cfA_' + q.id);
      const val = el ? el.value.trim() : '';
      if (!val) allFilled = false;
      answers[q.id] = val;
    }
  });
  if (!allFilled) { showToast('Semua pertanyaan wajib dijawab.', 'warning'); return; }
  localStorage.setItem('geneverse_cf_' + mission, JSON.stringify(answers));
  const resultEl = document.getElementById('cfAnswerResult');
  if (resultEl) {
    resultEl.className = 'cf-answer-result success';
    resultEl.innerHTML = `✓ Jawaban tersimpan di browser.<br>Buka menu <b>Mission Report</b> untuk melihat &amp; mempresentasikannya.`;
  }
  showToast('Jawaban Case File tersimpan di browser.', 'success');
}

function getCaseFileAnswersForReport() {
  return {
    mission1: JSON.parse(localStorage.getItem('geneverse_cf_mission1') || '{}'),
    mission2: JSON.parse(localStorage.getItem('geneverse_cf_mission2') || '{}')
  };
}

/* ================= TEKA-TEKI SILANG ================= */
const CW = { packIdx: 0, cells: {} };
function renderCrossword() {
  const c = document.getElementById('puzzleContainer'); if (!c) return;
  const packs = window.CROSSWORD_PACKS || [];
  if (!packs.length) { c.innerHTML = '<p>Data TTS belum tersedia.</p>'; return; }
  const saved = JSON.parse(localStorage.getItem('geneverse_cw') || '{}');
  if (saved.packIdx !== undefined) CW.packIdx = saved.packIdx;
  CW.cells = saved.cells || {};
  const pack = packs[CW.packIdx] || packs[0];
  const maxRow = Math.max(...pack.words.map(w => w.row + (w.dir==='down'?w.answer.length-1:0)));
  const maxCol = Math.max(...pack.words.map(w => w.col + (w.dir==='across'?w.answer.length-1:0)));
  const grid = Array.from({length:maxRow+1},()=>Array(maxCol+1).fill(null));
  const numbers = {}; let num=1;
  pack.words.forEach(w=>{
    if (!numbers[w.row+','+w.col]) numbers[w.row+','+w.col]=num++;
    for (let i=0;i<w.answer.length;i++){
      const r=w.row+(w.dir==='down'?i:0), col=w.col+(w.dir==='across'?i:0);
      if (!grid[r][col]) grid[r][col]={answer:w.answer[i]};
    }
  });
  let gridHtml='';
  for (let r=0;r<=maxRow;r++) for (let col=0;col<=maxCol;col++){
    const cell=grid[r][col]; const key=r+','+col;
    if (!cell) gridHtml += `<div class="cw-cell block"></div>`;
    else {
      const val = CW.cells[key] || '';
      const numL = numbers[key] ? `<span class="cw-num">${numbers[key]}</span>` : '';
      gridHtml += `<div class="cw-cell" data-key="${key}">${numL}<input maxlength="1" value="${val}" oninput="onCWInput('${key}',this.value)" data-answer="${cell.answer}"></div>`;
    }
  }
  const across = pack.words.filter(w=>w.dir==='across'), down = pack.words.filter(w=>w.dir==='down');
  c.innerHTML = `<div class="cw-wrap">
    <div class="cw-header"><h3>Teka-Teki Silang: ${pack.title}</h3>
    <div style="display:flex;gap:8px;flex-wrap:wrap;">
      <select class="cw-pack-select" onchange="CW.packIdx=+this.value; CW.cells={}; saveCW(); renderCrossword();">
        ${packs.map((p,i)=>`<option value="${i}" ${i===CW.packIdx?'selected':''}>${p.title}</option>`).join('')}
      </select>
      <button class="btn btn-primary btn-sm" onclick="checkCrossword()">Periksa Jawaban</button>
      <button class="btn btn-outline btn-sm" onclick="clearCrossword()">Hapus Data</button>
      <button class="btn btn-outline btn-sm" onclick="playCrosswordAgain()">Main Lagi</button>
    </div></div>
    <div class="cw-layout">
      <div class="cw-grid" style="grid-template-columns:repeat(${maxCol+1},40px);">${gridHtml}</div>
      <div class="cw-clues">
        <div class="cw-clue-col"><h4>Mendatar (Across)</h4>${across.map(w=>`<div class="cw-clue"><b>${numbers[w.row+','+w.col]||''}.</b> ${w.clue}</div>`).join('')}</div>
        <div class="cw-clue-col"><h4>Menurun (Down)</h4>${down.map(w=>`<div class="cw-clue"><b>${numbers[w.row+','+w.col]||''}.</b> ${w.clue}</div>`).join('')}</div>
      </div>
    </div><div id="cwScore"></div></div>`;
}
function onCWInput(key,val){ CW.cells[key]=val.toUpperCase(); saveCW(); }
function saveCW(){ localStorage.setItem('geneverse_cw', JSON.stringify({packIdx:CW.packIdx,cells:CW.cells})); }
function clearCrossword(){ if(!confirm('Hapus semua jawaban TTS?')) return; CW.cells={}; saveCW(); renderCrossword(); showToast('Data TTS dihapus.','info'); }
function playCrosswordAgain(){ CW.cells={}; saveCW(); renderCrossword(); showToast('TTS direset.','info'); }
function checkCrossword(){
  let correct=0,total=0;
  document.querySelectorAll('.cw-cell input').forEach(inp=>{
    const answer=inp.dataset.answer, val=(inp.value||'').toUpperCase();
    const cell=inp.closest('.cw-cell');
    if(answer){ total++; if(val===answer){cell.classList.add('correct');cell.classList.remove('wrong');correct++;} else if(val){cell.classList.add('wrong');cell.classList.remove('correct');} }
  });
  const score=total?Math.round((correct/total)*100):0;
  const s=document.getElementById('cwScore');
  if (score===100) s.innerHTML=`<div class="cw-score perfect">Sempurna! Semua jawaban benar (${correct}/${total}). Klik Main Lagi atau ganti paket!</div>`;
  else s.innerHTML=`<div class="cw-score partial">Benar ${correct} dari ${total} sel (skor ${score}). Perbaiki kotak merah lalu periksa lagi.</div>`;
}

/* ================= REPORT ================= */
function renderReport() {
  const c = document.getElementById('reportContainer'); if (!c) return;
  const cf = getCaseFileAnswersForReport();
  function renderAnswer(q, ans) {
    if (q.type === 'punnett_mono') {
      if (!ans) return 'Belum diisi — buka Mission 1 → Jawab Pertanyaan Case File.';
      const v = (key) => ans[key] || '?';
      return `<table class="punnett-table" style="margin:6px 0;font-size:.85rem;">
        <tr><th>Ff\\Ff</th><th>F</th><th>f</th></tr>
        <tr><th>F</th><td class="gen-dominant">${v('FF')}</td><td class="gen-hetero">${v('Ff1')}</td></tr>
        <tr><th>f</th><td class="gen-hetero">${v('Ff2')}</td><td class="gen-recessive">${v('ff')}</td></tr>
      </table>`;
    }
    return ans || 'Belum diisi — buka Mission → Jawab Pertanyaan Case File.';
  }
  const cf1 = CASE_FILE_QUESTIONS.mission1.map((q, i) => {
    const ans = cf.mission1[q.id];
    const isEmpty = q.type === 'punnett_mono' ? !ans : !ans;
    return `<div class="report-cf-block"><div class="cf-q">${i + 1}. ${q.q}</div>
      <div class="cf-a ${isEmpty ? 'empty' : ''}">${renderAnswer(q, ans)}</div></div>`;
  }).join('');
  const cf2 = CASE_FILE_QUESTIONS.mission2.map((q, i) => {
    const ans = cf.mission2[q.id];
    const isEmpty = q.type === 'punnett_mono' ? !ans : !ans;
    return `<div class="report-cf-block"><div class="cf-q">${i + 1}. ${q.q}</div>
      <div class="cf-a ${isEmpty ? 'empty' : ''}">${renderAnswer(q, ans)}</div></div>`;
  }).join('');
  c.innerHTML = `
    <div class="case-card" style="background:#FFFBEB;border-top-color:#F59E0B;">
      <h3 style="color:#B45309;">👥 Laporan Penyelidikan Kelompok</h3>
      <p style="font-size:.88rem;color:#78350F;">Laporan ini diisi <b>bersama kelompok</b>, lalu <b>dipresentasikan di depan kelas</b>.</p>
    </div>
    <div class="case-card"><h3>Laporan Penyelidikan</h3>
      <p>Isi laporan berikut berdasarkan hasil penyelidikan kelompokmu. Laporan ini tidak dikirim ke Google Sheets.</p>
      <div class="report-form">
        <div class="form-group"><label>Judul Kasus</label><input class="form-control" id="repJudul" placeholder="Contoh: The Mystery of Family Traits"/></div>
        <div class="form-group"><label>Identifikasi Masalah</label><textarea id="repMasalah"></textarea></div>
        <div class="form-group"><label>Hasil Analisis Persilangan</label><textarea id="repAnalisis"></textarea></div>
        <div class="form-group"><label>Hasil Simulasi</label><textarea id="repSimulasi"></textarea></div>
        <div class="form-group"><label>Kesimpulan</label><textarea id="repKesimpulan"></textarea></div>
        <button class="btn btn-primary" onclick="saveReport()">Simpan Laporan</button>
      </div></div>
    <div class="case-card"><h3>Jawaban Pertanyaan Case File 1 — Monohibrid (F/f)</h3>
      <p style="font-size:.85rem;color:var(--text-light);margin-bottom:12px;">Jawaban ini tersimpan otomatis dari menu <b>Mission 1 → Jawab Pertanyaan Case File</b>.</p>
      ${cf1}</div>
    <div class="case-card"><h3>Jawaban Pertanyaan Case File 2 — Dihibrid (F/f + H/h)</h3>
      <p style="font-size:.85rem;color:var(--text-light);margin-bottom:12px;">Jawaban ini tersimpan otomatis dari menu <b>Mission 2 → Jawab Pertanyaan Case File</b>.</p>
      ${cf2}</div>`;
  const saved = JSON.parse(localStorage.getItem('geneverse_report') || '{}');
  Object.keys(saved).forEach(k => { const el = document.getElementById('rep' + k); if (el) el.value = saved[k]; });
}
function saveReport(){
  const data = { Judul:document.getElementById('repJudul').value, Masalah:document.getElementById('repMasalah').value, Analisis:document.getElementById('repAnalisis').value, Simulasi:document.getElementById('repSimulasi').value, Kesimpulan:document.getElementById('repKesimpulan').value };
  localStorage.setItem('geneverse_report', JSON.stringify(data));
  showToast('Laporan tersimpan','success');
}

/* ================= FINAL ================= */
function renderFinal() {
  const c = document.getElementById('finalContainer'); if (!c) return;
  if (STATE.progress.final !== undefined) {
    c.innerHTML = `<div class="quiz-result"><h2>Final Evaluation Selesai</h2><div class="score-big">${STATE.progress.final}</div>
      <button class="btn btn-primary" onclick="startFinal()">Ulangi Final</button>
      <button class="btn btn-outline" onclick="goToPage('dashboard')">Dashboard</button></div>`;
    return;
  }
  startFinal();
}
function startFinal(){ STATE.finalAnswers={}; STATE.finalIndex=0; renderFinalQuestion(); }
function renderFinalQuestion(){
  const c = document.getElementById('finalContainer');
  const q = FINAL_QUESTIONS[STATE.finalIndex];
  const sel = STATE.finalAnswers[q.id], total = FINAL_QUESTIONS.length;
  c.innerHTML = `<div class="quiz-header"><span class="quiz-progress-text">Soal ${STATE.finalIndex+1}/${total}</span><span style="font-size:.8rem;color:var(--text-light)">Level: ${q.level}</span></div>
    <div class="quiz-progress-bar"><div style="width:${(STATE.finalIndex/total)*100}%"></div></div>
    <div class="quiz-question">${q.question}</div>
    <div class="quiz-options">${q.options.map((o,i)=>`<button class="quiz-option ${sel===i?'selected':''}" onclick="selectFinal(${i})"><span class="opt-letter">${String.fromCharCode(65+i)}.</span> ${o}</button>`).join('')}</div>
    <div class="quiz-nav">
      <button class="btn btn-outline" ${STATE.finalIndex===0?'disabled':''} onclick="finalPrev()">Sebelumnya</button>
      ${STATE.finalIndex===total-1 ? `<button class="btn btn-primary" onclick="submitFinal()">Kirim Jawaban</button>` : `<button class="btn btn-primary" onclick="finalNext()">Berikutnya</button>`}
    </div>`;
}
function selectFinal(i){ STATE.finalAnswers[FINAL_QUESTIONS[STATE.finalIndex].id]=i; renderFinalQuestion(); }
function finalNext(){ if (STATE.finalIndex<FINAL_QUESTIONS.length-1){STATE.finalIndex++;renderFinalQuestion();} }
function finalPrev(){ if (STATE.finalIndex>0){STATE.finalIndex--;renderFinalQuestion();} }
async function submitFinal(){
  if (Object.keys(STATE.finalAnswers).length<FINAL_QUESTIONS.length){ showToast('Masih ada soal belum dijawab','warning'); return; }
  try {
    const res = await apiPost({action:'submitAnswers', studentId:STATE.student.id, activity:'final', answers:STATE.finalAnswers});
    if (res.status!=='ok') throw new Error(res.message);
    STATE.progress.final=res.data.score; STATE.badges=res.data.badges||STATE.badges;
    showToast(`Final selesai! Nilai: ${res.data.score}`,'success');
    await loadStudentDashboard(); renderFinal();
  } catch(e){ showToast('Gagal: '+e.message,'error'); }
}

/* ================= REFLECTION ================= */
function renderReflection(){
  const c = document.getElementById('reflectionContainer'); if (!c) return;
  c.innerHTML = `<div class="case-card"><h3>Refleksi Pembelajaran</h3>
    <div class="report-form">
      <div class="form-group"><label>Apa pengetahuan baru yang kamu peroleh?</label><textarea id="ref1"></textarea></div>
      <div class="form-group"><label>Bagian materi apa yang paling mudah dipahami?</label><textarea id="ref2"></textarea></div>
      <div class="form-group"><label>Bagian materi apa yang masih sulit dipahami?</label><textarea id="ref3"></textarea></div>
      <div class="form-group"><label>Bagaimana simulasi GENEVERSE membantumu?</label><textarea id="ref4"></textarea></div>
      <button class="btn btn-primary" onclick="saveReflection()">Simpan Refleksi</button>
    </div></div>
    <div class="case-card"><h3>Badge yang Kamu Raih</h3><div id="reflectionBadges" class="badge-grid"></div></div>`;
  const saved = JSON.parse(localStorage.getItem('geneverse_reflection') || '{}');
  ['ref1','ref2','ref3','ref4'].forEach(k=>{ if(saved[k]) document.getElementById(k).value=saved[k]; });
  const badgeDef = [
    {key:'beginner',icon:'award',name:'Beginner Detective'},
    {key:'explorer',icon:'flask',name:'Gene Explorer'},
    {key:'investigator',icon:'target',name:'Genetic Investigator'},
    {key:'master',icon:'star',name:'Master Genetic Detective'}
  ];
  document.getElementById('reflectionBadges').innerHTML = badgeDef.map(b=>`
    <div class="badge-card ${STATE.badges.includes(b.key)?'earned':''}">
      <div class="icon-box ${STATE.badges.includes(b.key)?'yellow':'purple'}" style="margin:0 auto 10px;">${ICONS[b.icon]}</div>
      <div class="badge-name">${b.name}</div></div>`).join('');
}
function saveReflection(){
  const data = { ref1:document.getElementById('ref1').value, ref2:document.getElementById('ref2').value, ref3:document.getElementById('ref3').value, ref4:document.getElementById('ref4').value };
  localStorage.setItem('geneverse_reflection', JSON.stringify(data));
  showToast('Refleksi tersimpan','success');
}

/* ================= REFERENCES ================= */
function renderReferences(){
  const c = document.getElementById('referencesContainer'); if (!c) return;
  const refs = [
    {author:'Clark, M. A., Douglas, M., & Choi, J.', year:'2018', title:'Biology 2e.', source:'OpenStax, Rice University.'},
    {author:'Mustami, M. K., & Muthiadin, C.', year:'2021', title:'Konsep dasar pewarisan gen pada manusia disertai hasil riset dan analisis resiko Mendel.', source:'Alauddin University Press.'},
    {author:'Singh, N. R.', year:'2023', title:'Introduction to genetics.', source:'Thompson Rivers University.'},
    {author:'Sutia, C., Inabuy, V., Tri Maryana, O. F., Hardanie, B. D., & Lestari, S. H.', year:'2025', title:'Ilmu pengetahuan alam untuk SMP/MTs kelas IX (Edisi revisi).', source:'Pusat Perbukuan, Kementerian Pendidikan Dasar dan Menengah.'},
    {author:'Suza, W. P., & Lee, D.', year:'2021', title:'Genetics, agriculture, and biotechnology.', source:'Iowa State University Digital Press.'}
  ];
  c.innerHTML = `<div class="case-card"><h3>Daftar Pustaka</h3>
    <p>Referensi ilmiah yang digunakan dalam materi Hukum Mendel dan pewarisan sifat di GENEVERSE:</p>
    ${refs.map(r=>`<div class="ref-item"><div class="ref-author">${r.author} (${r.year}).</div><div class="ref-title">${r.title}</div><div class="ref-source">${r.source}</div></div>`).join('')}
  </div>`;
}

/* ================= TEACHER DASHBOARD ================= */
function initTeacherPage(){
  const saved = sessionStorage.getItem('geneverse_teacher');
  if (saved) { STATE.teacher = JSON.parse(saved); showTeacherPanel(); }
}
async function teacherLogin(){
  const u = document.getElementById('teacherUser').value.trim();
  const p = document.getElementById('teacherPass').value;
  if (!u || !p) { document.getElementById('teacherLoginMsg').textContent='Isi username dan password'; return; }
  try {
    const res = await apiPost({action:'teacherLogin',username:u,password:p});
    if (res.status!=='ok') throw new Error(res.message||'Login gagal');
    STATE.teacher = {username:u,name:res.data.name};
    sessionStorage.setItem('geneverse_teacher',JSON.stringify(STATE.teacher));
    showTeacherPanel();
  } catch(e){ document.getElementById('teacherLoginMsg').textContent = e.message; }
}
async function showTeacherPanel(){
  document.getElementById('teacherLogin').classList.add('hidden');
  document.getElementById('teacherPanel').classList.remove('hidden');
  await refreshTeacherData();
}
async function refreshTeacherData(){
  try {
    const res = await apiGet({action:'getAllScores'});
    if (res.status!=='ok') throw new Error(res.message);
    const {scores,history,roster} = res.data;
    const total = roster.length;
    const done = scores.filter(s=>s.final!==null&&s.final!==undefined).length;
    const avg = scores.length ? Math.round(scores.reduce((a,s)=>a+(s.final||0),0)/scores.length) : 0;
    document.getElementById('teacherStats').innerHTML = `
      <div class="stat-card"><div class="stat-label">Total Siswa</div><div class="stat-value">${total}</div></div>
      <div class="stat-card" style="border-left-color:var(--success)"><div class="stat-label">Sudah Final</div><div class="stat-value">${done}</div></div>
      <div class="stat-card" style="border-left-color:var(--warning)"><div class="stat-label">Belum Final</div><div class="stat-value">${total-done}</div></div>
      <div class="stat-card" style="border-left-color:var(--accent)"><div class="stat-label">Rata-rata Final</div><div class="stat-value">${avg}</div></div>`;

    const oldBar = document.getElementById('teacherGlobalActions');
    if (oldBar) oldBar.remove();
    const toolbar = document.querySelector('.teacher-toolbar');
    if (toolbar) {
      const bar = document.createElement('div');
      bar.id = 'teacherGlobalActions';
      bar.className = 'teacher-global-actions';
      bar.innerHTML = `
        <button class="btn btn-outline btn-sm" onclick="teacherResetAllConfirm()" style="color:#DC2626;border-color:#DC2626;">🔄 Reset SEMUA Siswa</button>
        <button class="btn btn-outline btn-sm" onclick="teacherRefreshFromServer()">🔄 Muat Ulang Data</button>
      `;
      toolbar.parentNode.insertBefore(bar, toolbar);
    }

    document.getElementById('teacherTableBody').innerHTML = scores.map((s,i)=>`
      <tr>
        <td>${i+1}</td>
        <td><b>${s.name}</b></td>
        <td>${s.absen}</td>
        <td>${s.kelas}</td>
        <td>${s.pretest ?? '-'}</td>
        <td>${s.mission1 ?? '-'}</td>
        <td>${s.quiz_mendel1 ?? '-'}</td>
        <td>${s.mission2 ?? '-'}</td>
        <td>${s.quiz_mendel2 ?? '-'}</td>
        <td><b>${s.final ?? '-'}</b></td>
        <td>${calcAvg(s)}</td>
        <td>
          <button class="btn-reset-inline" onclick="openResetStudentModal('${s.studentId}','${s.name.replace(/'/g,'')}')" title="Reset nilai siswa ini">🔄</button>
        </td>
      </tr>`).join('');

    document.getElementById('historyBodyTeacher').innerHTML = history.slice(0,100).map(h=>`
      <tr><td>${new Date(h.timestamp).toLocaleString('id-ID')}</td><td>${h.name}</td><td>${h.activity}</td><td>${h.score}</td><td>${h.correct??'-'}</td><td>${h.total??'-'}</td></tr>`).join('');
  } catch(e){ showToast('Gagal memuat data: '+e.message,'error'); }
}
function teacherRefreshFromServer() { refreshTeacherData(); showToast('Data dimuat ulang', 'info'); }

function openResetStudentModal(studentId, name) {
  showModal(`🔄 Reset Nilai: ${name}`, `
    <div style="font-size:.9rem;line-height:1.6;">
      <p>Pilih aksi untuk <b>${name}</b>:</p>
      <div style="background:#F0FDF4;border:2px solid #10B981;border-radius:10px;padding:14px;margin-bottom:10px;">
        <h4 style="color:#065F46;margin-bottom:6px;font-size:.95rem;">🔄 Reset SEMUA Aktivitas</h4>
        <p style="font-size:.82rem;color:#065F46;margin-bottom:8px;">Menghapus semua nilai siswa ini + seluruh riwayat. Siswa mulai dari nol.</p>
        <button class="btn btn-primary btn-sm" onclick="teacherDoResetStudent('${studentId}','${name.replace(/'/g,'')}')">🔄 Reset Semua Aktivitas</button>
      </div>
      <div style="background:#FEF3C7;border:2px solid #F59E0B;border-radius:10px;padding:14px;margin-bottom:10px;">
        <h4 style="color:#92400E;margin-bottom:6px;font-size:.95rem;">🗑️ Hapus Nilai Aktivitas Tertentu</h4>
        <p style="font-size:.82rem;color:#92400E;margin-bottom:8px;">Hapus hanya nilai tertentu. Nilai lain tetap.</p>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button class="btn btn-sm" onclick="teacherDeleteActivity('${studentId}','${name.replace(/'/g,'')}','pretest')" style="background:#F59E0B;color:#fff;">Pre-Test</button>
          <button class="btn btn-sm" onclick="teacherDeleteActivity('${studentId}','${name.replace(/'/g,'')}','mission1')" style="background:#F59E0B;color:#fff;">Mission 1</button>
          <button class="btn btn-sm" onclick="teacherDeleteActivity('${studentId}','${name.replace(/'/g,'')}','quiz_mendel1')" style="background:#F59E0B;color:#fff;">Kuis M1</button>
          <button class="btn btn-sm" onclick="teacherDeleteActivity('${studentId}','${name.replace(/'/g,'')}','mission2')" style="background:#F59E0B;color:#fff;">Mission 2</button>
          <button class="btn btn-sm" onclick="teacherDeleteActivity('${studentId}','${name.replace(/'/g,'')}','quiz_mendel2')" style="background:#F59E0B;color:#fff;">Kuis M2</button>
          <button class="btn btn-sm" onclick="teacherDeleteActivity('${studentId}','${name.replace(/'/g,'')}','final')" style="background:#F59E0B;color:#fff;">Final</button>
        </div>
      </div>
      <p style="font-size:.8rem;color:#6B7280;">⚠️ Tindakan ini tidak dapat dibatalkan.</p>
    </div>`);
}
async function teacherDoResetStudent(studentId, name) {
  if (!confirm(`⚠️ Yakin reset SEMUA aktivitas & nilai milik ${name}?`)) return;
  if (!confirm(`⚠️ KONFIRMASI KEDUA: Klik OK untuk melanjutkan reset ${name}.`)) return;
  try {
    const res = await apiPost({ action: 'teacherResetStudent', studentId });
    if (res.status !== 'ok') throw new Error(res.message);
    document.getElementById('modal').classList.remove('show');
    showToast(`✅ ${name} berhasil direset (${res.data.scoreRowsDeleted} nilai, ${res.data.historyRowsDeleted} riwayat dihapus)`, 'success');
    await refreshTeacherData();
  } catch (e) { showToast('Gagal reset: ' + e.message, 'error'); }
}
async function teacherDeleteActivity(studentId, name, activity) {
  const labelMap = { pretest:'Pre-Test', mission1:'Mission 1', quiz_mendel1:'Kuis M1', mission2:'Mission 2', quiz_mendel2:'Kuis M2', final:'Final' };
  if (!confirm(`⚠️ Yakin hapus nilai ${labelMap[activity] || activity} milik ${name}?`)) return;
  try {
    const res = await apiPost({ action: 'teacherDeleteActivity', studentId, activity });
    if (res.status !== 'ok') throw new Error(res.message);
    document.getElementById('modal').classList.remove('show');
    showToast(`✅ Nilai ${labelMap[activity] || activity} milik ${name} berhasil dihapus`, 'success');
    await refreshTeacherData();
  } catch (e) { showToast('Gagal hapus: ' + e.message, 'error'); }
}
async function teacherResetAllConfirm() {
  if (!confirm('⚠️ PERINGATAN! Ini akan MENGHAPUS SEMUA NILAI & RIWAYAT seluruh siswa di Google Sheets!')) return;
  if (!confirm('⚠️ KONFIRMASI KEDUA: Yakin ingin menghapus SEMUA data siswa?')) return;
  try {
    const res = await apiPost({ action: 'teacherResetAll' });
    if (res.status !== 'ok') throw new Error(res.message);
    showToast('✅ Semua nilai siswa berhasil direset', 'success');
    await refreshTeacherData();
  } catch (e) { showToast('Gagal reset: ' + e.message, 'error'); }
}
function calcAvg(s){
  const keys=['pretest','mission1','quiz_mendel1','mission2','quiz_mendel2','final'];
  const vals=keys.map(k=>s[k]).filter(v=>typeof v==='number');
  if(!vals.length) return '-';
  return Math.round(vals.reduce((a,b)=>a+b,0)/vals.length);
}
function filterTeacherTable(){
  const q = document.getElementById('teacherSearch').value.toLowerCase();
  document.querySelectorAll('#teacherTableBody tr').forEach(tr=>{ tr.style.display=tr.textContent.toLowerCase().includes(q)?'':'none'; });
}
function exportToExcel(){
  const rows=[['No','Nama','Absen','Kelas','Pre-Test','Mission 1','Kuis M1','Mission 2','Kuis M2','Final','Rata-rata']];
  document.querySelectorAll('#teacherTableBody tr').forEach(tr=>{ rows.push([...tr.children].slice(0,11).map(td=>td.textContent)); });
  const csv = rows.map(r=>r.map(c=>`"${c}"`).join(',')).join('\n');
  const blob = new Blob([`\ufeff${csv}`], {type:'text/csv;charset=utf-8;'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href=url; a.download=`geneverse_scores_${Date.now()}.csv`; a.click();
  URL.revokeObjectURL(url);
}

/* ================= INIT ================= */
document.addEventListener('DOMContentLoaded', function() {
  setTimeout(function(){ const lo = document.getElementById('loadingOverlay'); if (lo) lo.classList.add('hide'); }, 600);
  const saved = localStorage.getItem('geneverse_student');
  if (saved) {
    try { STATE.student = JSON.parse(saved); loadStudentDashboard().then(function(){ goToPage('dashboard'); }); } catch(e) { goToPage('home'); }
  } else { goToPage('home'); }
  document.querySelectorAll('.nav-item').forEach(function(item){
    item.addEventListener('click', function(){
      document.querySelectorAll('.nav-item').forEach(function(n){ n.classList.remove('active'); });
      item.classList.add('active');
      goToPage(item.dataset.page);
    });
  });
  let clickCount = 0;
  const logo = document.querySelector('.logo-icon');
  if (logo) logo.addEventListener('click', function(){ clickCount++; if (clickCount >= 5) { goToPage('teacher'); clickCount = 0; } });
  const mc = document.getElementById('modalClose');
  if (mc) mc.addEventListener('click', function(){ document.getElementById('modal').classList.remove('show'); });
});
