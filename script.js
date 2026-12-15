/* ============================================================
   GENEVERSE - script.js (VERSI FINAL REVISI 4 POIN)
   ============================================================ */
const CONFIG = {
  API_URL: 'https://script.google.com/macros/s/AKfycbyXzHWgE7i5Hs9Re9e_xSkRMmpTlWBrRWHWoT5T0OI_b-Pk6knZ4P-MTt6Me4tAPviFPA/exec',
  APP_VERSION: '3.0.0'
};

const STATE = {
  student: null, activePage: 'home', progress: {}, badges: [], history: [],
  pretestAnswers: {}, pretestIndex: 0,
  finalAnswers: {}, finalIndex: 0,
  teacher: null,
  ttsPlayingId: null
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

/* ================= TTS ENGINE (FIX) ================= */
let TTS_VOICES = [];
function loadTTSVoices() {
  if (!('speechSynthesis' in window)) return;
  TTS_VOICES = window.speechSynthesis.getVoices();
  if (TTS_VOICES.length === 0) {
    window.speechSynthesis.onvoiceschanged = () => {
      TTS_VOICES = window.speechSynthesis.getVoices();
    };
  }
}
loadTTSVoices();

function stopTTS() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  STATE.ttsPlayingId = null;
  updateTTSButtons();
}

function speakText(text, btnId, lang = 'id-ID') {
  if (!('speechSynthesis' in window)) {
    showToast('Browser kamu tidak mendukung fitur TTS', 'warning');
    return;
  }
  if (STATE.ttsPlayingId === btnId) {
    stopTTS();
    return;
  }
  stopTTS();
  setTimeout(() => {
    try {
      const utt = new SpeechSynthesisUtterance(text);
      utt.lang = lang;
      utt.rate = 0.95;
      utt.pitch = 1.0;
      utt.volume = 1.0;
      const voices = window.speechSynthesis.getVoices();
      const idVoice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith('id'));
      if (idVoice) utt.voice = idVoice;
      STATE.ttsPlayingId = btnId;
      updateTTSButtons();
      utt.onend = () => { STATE.ttsPlayingId = null; updateTTSButtons(); };
      utt.onerror = (ev) => { console.warn('TTS error:', ev); STATE.ttsPlayingId = null; updateTTSButtons(); };
      window.speechSynthesis.speak(utt);
      showToast('Membacakan materi... klik Berhenti untuk berhenti', 'info', 2000);
    } catch (err) {
      console.error('TTS error:', err);
      showToast('Gagal membacakan: ' + err.message, 'error');
    }
  }, 120);
}

function updateTTSButtons() {
  document.querySelectorAll('.btn-tts').forEach(btn => {
    const id = btn.dataset.ttsId;
    const label = btn.querySelector('.tts-label');
    if (id === STATE.ttsPlayingId) {
      btn.classList.add('playing');
      if (label) label.textContent = 'Berhenti';
    } else {
      btn.classList.remove('playing');
      if (label) label.textContent = 'Dengarkan';
    }
  });
}

/* ================= NAVIGASI ================= */
function goToPage(page) {
  stopTTS();
  const subPages = ['pretest','casefile','library','lab','mission1','mission2','puzzle','report','final','reflection','references'];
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
    if (page === 'lab') renderLabPuzzle();
    if (page === 'mission1') renderMission1();
    if (page === 'mission2') renderMission2();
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
    mission2:'Mission 2', puzzle:'Teka-Teki Silang', report:'Mission Report',
    final:'Final Evaluation', reflection:'Reflection & Achievement',
    references:'Daftar Pustaka'
  };
  const titleEl = document.getElementById('pageTitle');
  if (titleEl && titles[page]) titleEl.textContent = titles[page];

  const sb = document.querySelector('.sidebar');
  if (sb) sb.classList.remove('open');
}

function toggleSidebar() { const sb = document.querySelector('.sidebar'); if (sb) sb.classList.toggle('open'); }
function logout() {
  if (!confirm('Yakin ingin keluar?')) return;
  stopTTS();
  STATE.student = null; STATE.progress = {}; STATE.badges = [];
  localStorage.removeItem('geneverse_student');
  goToPage('home');
  showToast('Berhasil keluar', 'info');
}

/* ================= TOAST & MODAL ================= */
function showToast(msg, type = 'info', duration = 3000) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.className = 'toast ' + type;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), duration);
}
function showModal(title, bodyHtml) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = bodyHtml;
  document.getElementById('modal').classList.add('show');
}

/* ================= PETUNJUK PENGGUNAAN LENGKAP (TERMASUK FITUR BARU) ================= */
function showHelp() {
  const helpTabs = [
    { id:'umum', label:'Umum', html:`
      <h4>Cara Masuk</h4>
      <ol>
        <li>Di halaman utama, klik <b>MULAI PETUALANGAN</b>.</li>
        <li>Pilih namamu dari daftar yang muncul (data dari guru).</li>
        <li>Klik <b>Masuk ke GENEVERSE</b>.</li>
      </ol>
      <h4>Navigasi</h4>
      <ul>
        <li>Di laptop: menu ada di <b>sidebar kiri</b>.</li>
        <li>Di HP/tablet: klik tombol <b>☰</b> di kiri atas untuk membuka menu.</li>
        <li>Klik <b>Keluar</b> di bawah sidebar untuk logout.</li>
      </ul>
      <h4>Tombol Bantuan</h4>
      <p>Klik ikon <b>?</b> di pojok kanan atas untuk membuka panduan ini kapan saja.</p>
    `},
    { id:'pretest', label:'Pre-Test', html:`
      <h4>Pre-Test (Tes Diagnostik)</h4>
      <p>5 soal untuk mengukur pengetahuan awalmu sebelum belajar.</p>
      <ol>
        <li>Klik menu <b>Pre-Test</b>.</li>
        <li>Pilih satu jawaban (A/B/C/D) di tiap soal.</li>
        <li>Gunakan tombol <b>Berikutnya</b> dan <b>Sebelumnya</b> untuk berpindah soal.</li>
        <li>Di soal terakhir, klik <b>Kirim Jawaban</b>.</li>
        <li>Nilaimu langsung tersimpan di Google Sheets dan tampil di layar.</li>
      </ol>
      <p><b>Catatan:</b> kamu boleh mengulang Pre-Test. Nilai terbaru yang dipakai.</p>
    `},
    { id:'casefile', label:'Case File', html:`
      <h4>Case File (Berkas Kasus)</h4>
      <p>Berisi 2 kasus utama yang harus kamu selidiki:</p>
      <ol>
        <li><b>Kasus 1:</b> The Mystery of Family Traits (Monohibrid — bentuk rambut).</li>
        <li><b>Kasus 2:</b> The Secret of Two Inherited Traits (Dihibrid — biji kacang ercis).</li>
      </ol>
      <p>Baca latar belakang, data genetik, dan misi penyelidikan. Klik <b>Mulai Penyelidikan</b> untuk masuk ke Mission yang sesuai.</p>
    `},
    { id:'library', label:'Library', html:`
      <h4>Genetic Library (Perpustakaan Genetika)</h4>
      <p>Materi lengkap Hukum Mendel I & II terbagi menjadi 4 subbab:</p>
      <ol>
        <li>Percobaan Gregor Mendel</li>
        <li>Istilah-istilah Pewarisan Sifat</li>
        <li>Hukum Mendel I: Monohibrid</li>
        <li>Hukum Mendel II: Dihibrid</li>
      </ol>
      <p><b>Semua subbab bisa dibuka bebas</b> — kamu tidak perlu menyelesaikan kuis untuk membuka materi berikutnya.</p>
      <p>Di setiap subbab ada:</p>
      <ul>
        <li><b>Dengarkan</b> — membacakan materi dengan suara (Text-to-Speech). Klik <b>Berhenti</b> untuk menghentikan.</li>
        <li><b>Coba Simulasi</b> — membuka Lab puzzle.</li>
        <li><b>Kuis Pemahaman</b> — kuis singkat 4 soal untuk menguji pemahaman subbab (berbeda dengan Kuis Mendel 1 & 2 di dashboard).</li>
      </ul>
      <p><b>Video Pembelajaran:</b> jika guru menambahkan video, video akan muncul di subbab terkait (YouTube, MP4, atau Google Drive).</p>
    `},
    { id:'lab', label:'Lab Puzzle', html:`
      <h4>Genetic Lab: Puzzle Pasangkan Warna</h4>
      <p>Simulasi persilangan berbentuk puzzle. Kamu memasangkan kotak warna ke Punnett Square.</p>
      <h4>Cara Bermain</h4>
      <ol>
        <li>Pilih <b>mode</b>: Monohibrid (satu sifat) atau Dihibrid (dua sifat).</li>
        <li>Pilih <b>genotipe Ayah</b> dan <b>genotipe Ibu</b>.</li>
        <li>Klik <b>Mulai Puzzle</b> — Punnett Square akan muncul dengan kotak-kotak kosong.</li>
        <li>Di <b>Bank Alel</b> (kotak warna), klik satu kotak (ungu atau putih).</li>
        <li>Klik kotak kosong di Punnett Square untuk menempelkan warna tadi.</li>
        <li>Ulangi sampai semua kotak terisi.</li>
        <li>Klik <b>Periksa Jawaban</b>:
          <ul>
            <li>Jika benar → tanda <b>✓</b> hijau + penjelasan ilmiah.</li>
            <li>Jika salah → tanda <b>✗</b> merah + kunci jawaban yang benar + penjelasan ilmiah.</li>
          </ul>
        </li>
        <li>Klik <b>Ulangi</b> untuk mereset dan coba lagi.</li>
      </ol>
      <p><b>Legenda warna:</b> Kotak <b>ungu</b> = alel dominan (huruf kapital, misal P atau R). Kotak <b>putih</b> = alel resesif (huruf kecil, misal p atau r).</p>
    `},
    { id:'mission', label:'Mission', html:`
      <h4>Mission Challenge (Game Interaktif)</h4>
      <p>2 misi: Mission 1 (Monohibrid) dan Mission 2 (Dihibrid). Masing-masing punya 3 level:</p>
      <ul>
        <li><b>Mudah</b> — genotipe Ibu sudah ditentukan, pelajari rasio.</li>
        <li><b>Sedang</b> — tebak genotipe Ibu agar target tercapai.</li>
        <li><b>Sulit</b> — tantangan khusus (misal 100% heterozigot).</li>
      </ul>
      <h4>Cara Main</h4>
      <ol>
        <li>Pilih level (Mudah/Sedang/Sulit).</li>
        <li>Pilih genotipe Ibu (atau sudah otomatis di level Mudah).</li>
        <li>Klik <b>RUN TRIAL</b> untuk menjalankan persilangan.</li>
        <li>Lihat <b>Offspring</b> (keturunan) & <b>Punnett Square</b> berwarna.</li>
        <li>Baca <b>Penjelasan Ilmiah</b> yang muncul otomatis di bawah.</li>
        <li>Jika benar → skor 100 & badge masuk.</li>
        <li>Klik <b>Reset Game</b> untuk mencoba ulang, atau <b>Main Lagi</b> di layar selesai.</li>
      </ol>
    `},
    { id:'puzzle', label:'Teka-Teki', html:`
      <h4>Teka-Teki Silang (TTS)</h4>
      <p>Game santai setelah belajar materi. Ada <b>3 paket</b> teka-teki silang, masing-masing 10 soal.</p>
      <h4>Cara Bermain</h4>
      <ol>
        <li>Klik menu <b>Teka-Teki Silang</b>.</li>
        <li>Pilih <b>paket</b> di dropdown (Paket 1, 2, atau 3).</li>
        <li>Baca petunjuk <b>Mendatar</b> (across) dan <b>Menurun</b> (down).</li>
        <li>Klik kotak jawaban di grid, ketik hurufnya.</li>
        <li>Klik <b>Periksa Jawaban</b> untuk melihat benar/salah (kotak hijau = benar, merah = salah).</li>
        <li>Klik <b>Ganti Paket</b> untuk bermain dengan soal berbeda.</li>
        <li>Klik <b>Hapus Data</b> untuk mereset semua jawaban & main lagi dari awal.</li>
      </ol>
      <p><b>Catatan:</b> jawaban otomatis disimpan di browser. Jika kamu menutup halaman lalu kembali, jawaban masih ada.</p>
    `},
    { id:'report', label:'Report', html:`
      <h4>Mission Report (Laporan Penyelidikan)</h4>
      <p>Tulis laporan penyelidikanmu di sini:</p>
      <ul>
        <li>Judul kasus</li>
        <li>Identifikasi masalah</li>
        <li>Hasil analisis persilangan</li>
        <li>Hasil simulasi</li>
        <li>Kesimpulan</li>
      </ul>
      <p>Klik <b>Simpan Laporan</b> untuk menyimpan di browser (localStorage). Laporan tidak dikirim ke Google Sheets — dipakai untuk diskusi kelas.</p>
    `},
    { id:'final', label:'Final', html:`
      <h4>Final Evaluation</h4>
      <p>20 soal pilihan ganda (C1–C4) mencakup seluruh materi.</p>
      <ol>
        <li>Klik menu <b>Final Evaluation</b>.</li>
        <li>Kerjakan soal satu per satu.</li>
        <li>Gunakan <b>Berikutnya</b>/<b>Sebelumnya</b> untuk navigasi.</li>
        <li>Klik <b>Kirim Jawaban</b> di soal terakhir.</li>
        <li>Nilai langsung dihitung server & disimpan ke Google Sheets.</li>
        <li>Jika nilai ≥ 75 → badge <b>Master Genetic Detective</b>.</li>
      </ol>
    `},
    { id:'reflection', label:'Reflection', html:`
      <h4>Reflection & Achievement</h4>
      <p>Isi 4 pertanyaan refleksi:</p>
      <ul>
        <li>Pengetahuan baru yang diperoleh</li>
        <li>Bagian materi paling mudah</li>
        <li>Bagian materi paling sulit</li>
        <li>Peran simulasi GENEVERSE</li>
      </ul>
      <p>Klik <b>Simpan Refleksi</b>. Di bawahnya ada daftar badge yang sudah kamu raih.</p>
    `},
    { id:'tts', label:'TTS & Video', html:`
      <h4>Text-to-Speech (Dengarkan Materi)</h4>
      <p>Tombol <b>Dengarkan</b> membacakan teks materi dengan suara otomatis (bahasa Indonesia).</p>
      <ul>
        <li>Klik <b>Dengarkan</b> di kartu materi Library atau Case File → mulai dibacakan.</li>
        <li>Klik <b>Berhenti</b> (tombol yang sama berubah label) → berhenti.</li>
        <li>Berpindah halaman akan otomatis menghentikan TTS.</li>
      </ul>
      <p><b>Catatan:</b> fitur ini butuh browser modern (Chrome/Edge/Firefox). Jika suara tidak muncul, pastikan volume perangkat menyala dan suara bahasa Indonesia terpasang.</p>
      <h4>Video Pembelajaran</h4>
      <p>Jika guru menambahkan video di Library, video akan muncul di subbab terkait. Kamu bisa memutar video (YouTube, MP4, atau Google Drive) langsung di halaman Library.</p>
    `},
    { id:'badge', label:'Badge', html:`
      <h4>Sistem Badge</h4>
      <ul>
        <li><b>Beginner Detective</b> — selesai Pre-Test</li>
        <li><b>Gene Explorer</b> — Mission 1 ≥ 70</li>
        <li><b>Genetic Investigator</b> — Mission 2 ≥ 70</li>
        <li><b>Master Genetic Detective</b> — Final ≥ 75</li>
      </ul>
      <p>Badge hanya penghargaan motivasional, bukan nilai akademik. Klik kartu badge untuk melihat detail.</p>
    `}
  ];

  let html = `<div class="help-tabs">`;
  helpTabs.forEach((t, i) => {
    html += `<button class="help-tab ${i===0?'active':''}" onclick="switchHelpTab('${t.id}', this)">${t.label}</button>`;
  });
  html += `</div><div id="helpContent" class="help-content">${helpTabs[0].html}</div>`;
  window.__helpTabs = helpTabs;
  showModal('Petunjuk Penggunaan GENEVERSE', html);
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
  const res = await fetch(CONFIG.API_URL, {
    method: 'POST', redirect: 'follow',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error('Network error: ' + res.status);
  return res.json();
}

/* ================= LOGIN & ROSTER ================= */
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
      opt.value = s.id;
      opt.textContent = `${s.name} (Absen ${s.absen})`;
      opt.dataset.absen = s.absen; opt.dataset.kelas = s.kelas; opt.dataset.name = s.name;
      select.appendChild(opt);
    });
    select.onchange = () => {
      const opt = select.options[select.selectedIndex];
      document.getElementById('absenDisplay').value = opt.dataset.absen || '';
      document.getElementById('kelasDisplay').value = opt.dataset.kelas || '';
    };
    loading.classList.add('hidden'); form.classList.remove('hidden');
  } catch (e) {
    console.error(e);
    loading.classList.add('hidden'); err.classList.remove('hidden');
  }
}

async function verifyLogin() {
  const select = document.getElementById('studentSelect');
  const id = select.value;
  if (!id) { showToast('Silakan pilih namamu terlebih dahulu', 'warning'); return; }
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
      <div class="dash-stat">
        <div class="dash-stat-top"><div class="icon-box orange">${ICONS.clipboard}</div><span class="dash-stat-badge orange">${pct}%</span></div>
        <div class="dash-stat-val">${done}/${activities.length}</div>
        <div class="dash-stat-label">Aktivitas Dikerjakan</div>
        <div class="dash-stat-bar"><div class="dash-stat-bar-fill" style="width:${pct}%;background:#F59E0B"></div></div>
      </div>
      <div class="dash-stat">
        <div class="dash-stat-top"><div class="icon-box green">${ICONS.chart}</div><span class="dash-stat-badge green">${avg}</span></div>
        <div class="dash-stat-val">${avg}</div>
        <div class="dash-stat-label">Rata-rata Nilai</div>
        <div class="dash-stat-bar"><div class="dash-stat-bar-fill" style="width:${avg}%;background:#10B981"></div></div>
      </div>
      <div class="dash-stat">
        <div class="dash-stat-top"><div class="icon-box blue">${ICONS.award}</div><span class="dash-stat-badge blue">${STATE.badges.length}</span></div>
        <div class="dash-stat-val">${STATE.badges.length}</div>
        <div class="dash-stat-label">Badge Diperoleh</div>
      </div>
      <div class="dash-stat">
        <div class="dash-stat-top"><div class="icon-box purple">${ICONS.star}</div><span class="dash-stat-badge purple">Detektif</span></div>
        <div class="dash-stat-val">${STATE.student.kelas}</div>
        <div class="dash-stat-label">Kelas Aktif</div>
      </div>
    </div>`;

  const mapDef = [
    { key:'pretest', icon:ICONS.clipboard, color:'orange', label:'Pre-Test', sub:'Tes diagnostik awal', target:'pretest' },
    { key:'casefile', icon:ICONS.folder, color:'blue', label:'Case File', sub:'Berkas kasus', target:'casefile' },
    { key:'library', icon:ICONS.book, color:'green', label:'Library', sub:'Materi Hukum Mendel', target:'library' },
    { key:'lab', icon:ICONS.flask, color:'teal', label:'Lab Puzzle', sub:'Pasangkan warna', target:'lab' },
    { key:'mission1', icon:ICONS.target, color:'purple', label:'Mission 1', sub:'Monohibrid', target:'mission1' },
    { key:'quiz_mendel1', icon:ICONS.check, color:'green', label:'Kuis M1', sub:'Uji Mendel I', target:'mission1' },
    { key:'mission2', icon:ICONS.target, color:'pink', label:'Mission 2', sub:'Dihibrid', target:'mission2' },
    { key:'quiz_mendel2', icon:ICONS.check, color:'green', label:'Kuis M2', sub:'Uji Mendel II', target:'mission2' },
    { key:'puzzle', icon:ICONS.puzzle, color:'yellow', label:'Teka-Teki', sub:'Game santai', target:'puzzle' },
    { key:'final', icon:ICONS.flag, color:'red', label:'Final Test', sub:'20 soal evaluasi', target:'final' },
    { key:'reflection', icon:ICONS.star, color:'yellow', label:'Reflection', sub:'Refleksi & badge', target:'reflection' }
  ];

  document.getElementById('progressMap').innerHTML = mapDef.map(m => {
    const isDone = STATE.progress[m.key] !== undefined;
    const score = STATE.progress[m.key];
    return `
      <div class="map-node ${isDone?'done':''}" onclick="goToPage('${m.target}')">
        <div class="map-top">
          <div class="icon-box ${m.color}">${m.icon}</div>
          <span class="map-badge ${isDone?'done':'todo'}">${isDone ? (score + '%') : 'Belum'}</span>
        </div>
        <div><div class="node-label">${m.label}</div><div class="node-sub">${m.sub}</div></div>
        <div class="map-bar"><div class="map-bar-fill"></div></div>
      </div>`;
  }).join('');

  const badgeDef = [
    { key:'beginner', icon:'award', name:'Beginner Detective', desc:'Menyelesaikan Pre-Test' },
    { key:'explorer', icon:'flask', name:'Gene Explorer', desc:'Mission 1 ≥ 70' },
    { key:'investigator', icon:'target', name:'Genetic Investigator', desc:'Mission 2 ≥ 70' },
    { key:'master', icon:'star', name:'Master Genetic Detective', desc:'Final ≥ 75' }
  ];
  document.getElementById('badgeGrid').innerHTML = badgeDef.map(b => {
    const earned = STATE.badges.includes(b.key);
    return `
      <div class="badge-card ${earned?'earned':''}" onclick="showBadgeDetail('${b.key}','${b.name}','${b.desc}',${earned})">
        <div class="icon-box ${earned?'yellow':'purple'}" style="margin:0 auto 10px;">${ICONS[b.icon]}</div>
        <div class="badge-name">${b.name}</div>
        <div class="badge-desc">${b.desc}</div>
      </div>`;
  }).join('');

  const tbody = document.getElementById('historyBody');
  if (!STATE.history.length) {
    tbody.innerHTML = '<tr><td colspan="4" class="text-center">Belum ada aktivitas</td></tr>';
  } else {
    tbody.innerHTML = STATE.history.map(h => `
      <tr>
        <td>${h.activityLabel || h.activity}</td>
        <td><b>${h.score ?? '-'}</b></td>
        <td>${h.status || 'Selesai'}</td>
        <td>${h.timestamp ? new Date(h.timestamp).toLocaleString('id-ID') : '-'}</td>
      </tr>`).join('');
  }

  const dashContent = document.getElementById('content-dashboard');
  const oldStats = dashContent.querySelector('.dash-stats-grid');
  if (oldStats) oldStats.remove();
  const mapTitle = dashContent.querySelector('.section-title');
  if (mapTitle) mapTitle.insertAdjacentHTML('beforebegin', statsHtml);
}

function showBadgeDetail(key, name, desc, earned) {
  showModal(earned ? 'Badge Diperoleh' : 'Badge Belum Diperoleh',
    `<p><b>${name}</b></p><p>${desc}</p>
     <p style="margin-top:12px;font-size:.85rem;color:${earned?'#059669':'#9CA3AF'}">
       Status: <b>${earned ? 'Sudah diraih' : 'Belum diraih'}</b></p>`);
}

/* ================= PRETEST ================= */
function renderPretest() {
  const c = document.getElementById('pretestContainer');
  if (!c) return;
  if (STATE.progress.pretest !== undefined) {
    c.innerHTML = `<div class="quiz-result">
      <h2>Pre-Test Selesai</h2>
      <p>Nilaimu: <b>${STATE.progress.pretest}</b></p>
      <button class="btn btn-primary" onclick="startPretest()">Ulangi Pre-Test</button>
    </div>`;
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
    <div class="quiz-header">
      <span class="quiz-progress-text">Soal ${STATE.pretestIndex+1} / ${total}</span>
      <span style="font-size:.8rem;color:var(--text-light)">Level: ${q.level}</span>
    </div>
    <div class="quiz-progress-bar"><div style="width:${((STATE.pretestIndex)/total)*100}%"></div></div>
    <div class="quiz-question">${q.question}</div>
    <div class="quiz-options">
      ${q.options.map((o,i) => `
        <button class="quiz-option ${selected===i?'selected':''}" onclick="selectPretest(${i})">
          <span class="opt-letter">${String.fromCharCode(65+i)}.</span> ${o}
        </button>`).join('')}
    </div>
    <div class="quiz-nav">
      <button class="btn btn-outline" ${STATE.pretestIndex===0?'disabled':''} onclick="pretestPrev()">Sebelumnya</button>
      ${STATE.pretestIndex === total-1
        ? `<button class="btn btn-primary" onclick="submitPretest()">Kirim Jawaban</button>`
        : `<button class="btn btn-primary" onclick="pretestNext()">Berikutnya</button>`}
    </div>`;
}
function selectPretest(i) { STATE.pretestAnswers[PRETEST_QUESTIONS[STATE.pretestIndex].id] = i; renderPretestQuestion(); }
function pretestNext() { if (STATE.pretestIndex < PRETEST_QUESTIONS.length-1) { STATE.pretestIndex++; renderPretestQuestion(); } }
function pretestPrev() { if (STATE.pretestIndex > 0) { STATE.pretestIndex--; renderPretestQuestion(); } }
async function submitPretest() {
  if (Object.keys(STATE.pretestAnswers).length < PRETEST_QUESTIONS.length) { showToast('Masih ada soal yang belum dijawab', 'warning'); return; }
  try {
    const res = await apiPost({ action: 'submitAnswers', studentId: STATE.student.id, activity: 'pretest', answers: STATE.pretestAnswers });
    if (res.status !== 'ok') throw new Error(res.message);
    STATE.progress.pretest = res.data.score;
    STATE.badges = res.data.badges || STATE.badges;
    showToast(`Pre-Test selesai! Nilai: ${res.data.score}`, 'success');
    await loadStudentDashboard();
    renderPretest();
  } catch (e) { showToast('Gagal mengirim: ' + e.message, 'error'); }
}

/* ================= CASE FILE ================= */
function renderCaseFile() {
  const c = document.getElementById('casefileContainer');
  if (!c) return;
  c.innerHTML = `
    <div class="case-card">
      <div class="tts-controls">
        <button class="btn-tts" data-tts-id="cf1" onclick="speakText('Keluarga Pak Andi memiliki dua anak. Pak Andi berambut keriting dan istrinya berambut lurus. Keduanya memiliki genotipe heterozigot untuk sifat bentuk rambut. Rambut keriting K dominan terhadap rambut lurus k.', 'cf1')">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
          <span class="tts-label">Dengarkan</span>
        </button>
        <button class="btn-tts" onclick="stopTTS()">Berhenti</button>
      </div>
      <h3>KASUS 1: The Mystery of Family Traits</h3>
      <p>Keluarga Pak Andi memiliki dua anak. Pak Andi berambut keriting dan istrinya berambut lurus. Keduanya memiliki genotipe heterozigot untuk sifat bentuk rambut. Rambut keriting (K) dominan terhadap rambut lurus (k).</p>
      <div class="data-genetik">K = rambut keriting (dominan)<br>k = rambut lurus (resesif)<br>Ayah = Kk | Ibu = Kk</div>
      <h4>Misi Penyelidikan</h4>
      <ul>
        <li>Tentukan kemungkinan gamet ayah dan ibu.</li>
        <li>Buat tabel persilangan (kotak Punnett).</li>
        <li>Tentukan kemungkinan genotipe anak.</li>
        <li>Tentukan perbandingan fenotipe anak.</li>
        <li>Mengapa anak dapat berambut lurus meskipun kedua orang tuanya keriting?</li>
      </ul>
      <button class="btn btn-primary" onclick="goToPage('mission1')">Mulai Penyelidikan</button>
    </div>
    <div class="case-card">
      <div class="tts-controls">
        <button class="btn-tts" data-tts-id="cf2" onclick="speakText('Keluarga Bu Rina meneliti dua sifat pada kacang ercis: bentuk biji dan warna biji. Tanaman berbiji bulat kuning disilangkan dengan tanaman berbiji keriput hijau. F1 heterozigot untuk kedua sifat, kemudian F1 disilangkan dengan sesamanya.', 'cf2')">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
          <span class="tts-label">Dengarkan</span>
        </button>
      </div>
      <h3>KASUS 2: The Secret of Two Inherited Traits</h3>
      <p>Keluarga Bu Rina meneliti dua sifat pada kacang ercis: bentuk biji dan warna biji. Tanaman berbiji bulat kuning disilangkan dengan tanaman berbiji keriput hijau. F1 heterozigot untuk kedua sifat, kemudian F1 disilangkan dengan sesamanya.</p>
      <div class="data-genetik">R = biji bulat (dominan) | r = keriput (resesif)<br>Y = biji kuning (dominan) | y = hijau (resesif)<br>Ayah (P) = RRYY | Ibu (P) = rryy | F1 = RrYy</div>
      <h4>Misi Penyelidikan</h4>
      <ul>
        <li>Tentukan jenis gamet F1.</li>
        <li>Buat tabel persilangan F1 × F1.</li>
        <li>Tentukan kombinasi genotipe keturunan F2.</li>
        <li>Tentukan empat kemungkinan fenotipe keturunan.</li>
        <li>Mengapa muncul kombinasi sifat berbeda dari induknya?</li>
      </ul>
      <button class="btn btn-primary" onclick="goToPage('mission2')">Mulai Penyelidikan</button>
    </div>`;
  updateTTSButtons();
}

/* ================= LIBRARY LENGKAP + TTS FIX + VIDEO SLOT + QUIZ LIB ================= */
function renderLibrary() {
  const c = document.getElementById('libraryContainer');
  if (!c) return;

  const sections = [
    {
      id: 'A', title: 'A. Percobaan Gregor Johann Mendel',
      video: { type:'youtube', id:'', caption:'' }, // ← isi ID video YouTube Anda di sini
      content: `
        <p>Gregor Johann Mendel merupakan ilmuwan yang dikenal sebagai Bapak Genetika karena penelitiannya menjadi dasar pemahaman mengenai pewarisan sifat. Mendel melakukan penelitian menggunakan tanaman kacang ercis (<i>Pisum sativum</i>) karena tanaman tersebut mudah dibudidayakan, memiliki masa generasi relatif singkat, menghasilkan banyak keturunan, dan mempunyai karakteristik yang mudah diamati. Karakteristik yang diamati antara lain warna bunga, bentuk biji, warna biji, dan tinggi batang (Clark et al., 2018).</p>
        <p>Mendel melakukan persilangan antara tanaman kacang ercis yang memiliki sifat berbeda. Salah satu contohnya adalah persilangan tanaman berbunga ungu dengan tanaman berbunga putih. Hasil persilangan menunjukkan bahwa keturunan pertama (F1) memiliki bunga ungu, sedangkan sifat bunga putih tidak tampak. Ketika keturunan F1 disilangkan kembali, sifat bunga putih muncul pada keturunan kedua (F2). Hasil tersebut menunjukkan bahwa sifat yang tidak tampak pada generasi pertama tidak hilang, tetapi dapat diwariskan dan muncul kembali pada generasi berikutnya (Clark et al., 2018).</p>
        <p>Hasil percobaan tersebut membantu Mendel merumuskan prinsip dasar pewarisan sifat. Prinsip tersebut menjelaskan bahwa setiap individu memiliki pasangan alel untuk suatu gen dan alel-alel tersebut dapat berpisah ketika pembentukan gamet. Selain itu, alel dari pasangan gen yang berbeda dapat dikelompokkan secara bebas ketika gamet terbentuk, selama gen-gen tersebut mengalami asortasi bebas (Singh, 2023).</p>
      `,
      ttsText: 'Bagian A. Percobaan Gregor Johann Mendel. Gregor Johann Mendel merupakan ilmuwan yang dikenal sebagai Bapak Genetika. Mendel meneliti tanaman kacang ercis karena mudah dibudidayakan dan cepat menghasilkan keturunan. Persilangan bunga ungu dan putih menghasilkan F1 bunga ungu semua. Ketika F1 disilangkan kembali, muncul F2 bunga putih. Ini menjadi dasar Hukum Mendel I dan II.'
    },
    {
      id: 'B', title: 'B. Istilah-Istilah dalam Pewarisan Sifat',
      video: { type:'youtube', id:'', caption:'' },
      content: `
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
        <p>Istilah-istilah tersebut saling berkaitan dalam proses pewarisan sifat. Genotipe induk menentukan kombinasi alel yang dapat dibawa oleh gamet, sedangkan pertemuan gamet dari kedua induk menghasilkan kemungkinan genotipe dan fenotipe keturunannya (Singh, 2023).</p>
      `,
      ttsText: 'Bagian B. Istilah-istilah dalam pewarisan sifat. Gen adalah bagian materi genetik yang membawa informasi sifat. Alel adalah bentuk alternatif dari gen. Genotipe adalah susunan alel, misalnya PP, Pp, atau pp. Fenotipe adalah ciri yang dapat diamati. Sifat dominan tampak bila ada alel dominan, sifat resesif tampak bila dua alel resesif. Homozigot berarti dua alel sama, heterozigot berarti dua alel berbeda. Parental adalah induk, Filial adalah keturunan. Gamet adalah sel kelamin yang membawa satu alel.'
    },
    {
      id: 'C', title: 'C. Hukum Mendel I: Persilangan Monohibrid',
      video: { type:'youtube', id:'', caption:'' },
      content: `
        <h4>1. Pengertian Hukum Mendel I</h4>
        <p>Hukum Mendel I disebut juga Hukum Segregasi atau Hukum Pemisahan Alel. Hukum ini menyatakan bahwa setiap individu memiliki sepasang alel untuk suatu gen. Ketika gamet terbentuk, pasangan alel tersebut akan berpisah sehingga setiap gamet hanya membawa satu alel. Prinsip ini menyebabkan keturunan memperoleh satu alel dari masing-masing induknya (Singh, 2023).</p>
        <p>Pemisahan alel terjadi berkaitan dengan proses pembelahan meiosis, khususnya ketika pasangan kromosom homolog berpisah pada meiosis I. Alel suatu gen yang terletak pada kromosom homolog akan ikut terpisah menuju sel yang berbeda. Setiap gamet yang dihasilkan membawa satu anggota dari setiap pasangan alel (Clark et al., 2018). Menurut Mustami dan Muthiadin (2021), proses meiosis berperan dalam pembentukan sel kelamin yang membawa setengah jumlah kromosom dari sel tubuh.</p>
        <h4>2. Pengertian Persilangan Monohibrid</h4>
        <p>Persilangan monohibrid merupakan persilangan antara dua individu yang memperhatikan satu sifat beda. Sifat yang diamati dapat berupa warna bunga, bentuk biji, atau tinggi tanaman. Persilangan ini digunakan untuk mempelajari pewarisan satu pasangan alel dari induk kepada keturunannya (Clark et al., 2018).</p>
        <p>Persilangan monohibrid melibatkan satu lokus gen dengan dua alel yang diamati, misalnya P dan p untuk warna bunga. Alel P dapat menunjukkan sifat bunga ungu yang dominan, sedangkan alel p menunjukkan sifat bunga putih yang resesif. Individu dengan genotipe PP dan Pp akan memiliki bunga ungu, sedangkan individu dengan genotipe pp akan memiliki bunga putih (Mustami & Muthiadin, 2021).</p>
        <h4>3. Proses Persilangan Monohibrid</h4>
        <p><b>a. Persilangan induk (P) untuk menghasilkan F1</b><br>Tanaman berbunga ungu homozigot dominan disilangkan dengan tanaman berbunga putih homozigot resesif. Genotipe induknya adalah PP × pp. Tanaman pertama menghasilkan gamet P, sedangkan tanaman kedua menghasilkan gamet p. Pertemuan kedua gamet tersebut menghasilkan keturunan F1 dengan genotipe Pp (Clark et al., 2018). Seluruh keturunan F1 memiliki genotipe Pp atau heterozigot. Fenotipe yang muncul adalah bunga ungu karena alel P bersifat dominan terhadap alel p.</p>
        <p><b>b. Persilangan sesama F1 untuk menghasilkan F2</b><br>Tanaman F1 yang memiliki genotipe Pp kemudian disilangkan dengan tanaman F1 lainnya yang juga memiliki genotipe Pp. Masing-masing induk menghasilkan dua jenis gamet, yaitu P dan p. Pertemuan gamet tersebut memungkinkan terbentuknya keturunan dengan genotipe PP, Pp, dan pp (Singh, 2023).</p>
        <h4>4. Diagram Persilangan Monohibrid</h4>
        <div class="punnett-wrap">
          <table class="punnett-table">
            <tr><th>Gamet</th><th>P</th><th>p</th></tr>
            <tr><th>P</th><td class="gen-dominant">PP</td><td class="gen-hetero">Pp</td></tr>
            <tr><th>p</th><td class="gen-hetero">Pp</td><td class="gen-recessive">pp</td></tr>
          </table>
        </div>
        <h4>5. Perbandingan Genotipe dan Fenotipe Keturunan</h4>
        <p>Hasil persilangan Pp × Pp menghasilkan tiga kemungkinan genotipe, yaitu PP, Pp, dan pp. Perbandingan genotipe keturunannya adalah <b>1 PP : 2 Pp : 1 pp</b> (Clark et al., 2018).</p>
        <p>Perbandingan fenotipe keturunannya adalah <b>3 bunga ungu : 1 bunga putih</b> (Singh, 2023).</p>
        <h4>Contoh Soal: Biji Bulat vs Keriput</h4>
        <div class="data-genetik">R = biji bulat (dominan)<br>r = biji keriput (resesif)<br>P: RR × rr → F1: Rr (biji bulat)<br>F1 × F1: Rr × Rr → F2: RR, Rr, Rr, rr<br>Rasio genotipe: 1 : 2 : 1 | Rasio fenotipe: 3 : 1</div>
      `,
      ttsText: 'Bagian C. Hukum Mendel Satu, persilangan monohibrid. Hukum Segregasi menyatakan bahwa pasangan alel berpisah saat pembentukan gamet. Persilangan monohibrid memperhatikan satu sifat beda. Contohnya warna bunga ungu P dominan dan putih p resesif. Induk PP disilang pp menghasilkan F1 semua Pp bunga ungu. F1 disilang sesamanya menghasilkan F2 dengan rasio genotipe satu PP banding dua Pp banding satu pp, dan rasio fenotipe tiga ungu banding satu putih.'
    },
    {
      id: 'D', title: 'D. Hukum Mendel II: Persilangan Dihibrid',
      video: { type:'youtube', id:'', caption:'' },
      content: `
        <h4>1. Pengertian Hukum Mendel II</h4>
        <p>Hukum Mendel II disebut juga Hukum Asortasi Bebas atau Hukum Pengelompokan Alel Secara Bebas. Hukum ini menyatakan bahwa alel dari suatu pasangan gen dapat bergabung dengan alel dari pasangan gen lainnya secara bebas ketika gamet terbentuk (Singh, 2023).</p>
        <p>Asortasi bebas berkaitan dengan proses meiosis I, ketika pasangan kromosom homolog tersusun secara acak sebelum berpisah menuju sel yang berbeda (Clark et al., 2018).</p>
        <h4>2. Pengertian Persilangan Dihibrid</h4>
        <p>Persilangan dihibrid merupakan persilangan antara dua individu dengan memperhatikan dua sifat beda sekaligus. Contohnya adalah persilangan tanaman kacang ercis yang diamati berdasarkan warna biji dan bentuk biji (Clark et al., 2018).</p>
        <p>Simbol Y menunjukkan alel biji berwarna kuning yang dominan, sedangkan y menunjukkan alel biji berwarna hijau yang resesif. Simbol R menunjukkan alel biji berbentuk bulat yang dominan, sedangkan r menunjukkan alel biji berbentuk keriput yang resesif (Singh, 2023).</p>
        <h4>3. Proses Persilangan Dihibrid</h4>
        <p><b>a. Persilangan induk (P)</b><br>Tanaman kacang ercis berbiji kuning dan bulat homozigot dominan YYRR disilangkan dengan tanaman berbiji hijau dan keriput homozigot resesif yyrr. Keturunan F1 bergenotipe YyRr dengan fenotipe biji kuning serta bulat (Singh, 2023).</p>
        <p><b>b. Persilangan sesama F1</b><br>Tanaman F1 YyRr disilangkan dengan YyRr. Ketika gamet terbentuk, alel dari setiap pasangan gen berpisah dan bergabung dalam empat kombinasi: YR, Yr, yR, dan yr (Singh, 2023).</p>
        <h4>4. Diagram Persilangan Dihibrid</h4>
        <div class="punnett-wrap">
          <table class="punnett-table">
            <tr><th>Gamet</th><th>YR</th><th>Yr</th><th>yR</th><th>yr</th></tr>
            <tr><th>YR</th><td>YYRR</td><td>YYRr</td><td>YyRR</td><td>YyRr</td></tr>
            <tr><th>Yr</th><td>YYRr</td><td>YYrr</td><td>YyRr</td><td>Yyrr</td></tr>
            <tr><th>yR</th><td>YyRR</td><td>YyRr</td><td>yyRR</td><td>yyRr</td></tr>
            <tr><th>yr</th><td>YyRr</td><td>Yyrr</td><td>yyRr</td><td>yyrr</td></tr>
          </table>
        </div>
        <h4>5. Perbandingan Fenotipe Keturunan</h4>
        <p>Perbandingan fenotipe keturunan F2 adalah <b>9 : 3 : 3 : 1</b>. Rasio ini berlaku pada persilangan dihibrid dengan dominansi penuh dan kedua pasangan gen mengalami asortasi bebas (Singh, 2023).</p>
      `,
      ttsText: 'Bagian D. Hukum Mendel Dua, persilangan dihibrid. Hukum Asortasi Bebas menyatakan bahwa alel dari gen berbeda dapat berpasangan bebas saat gamet terbentuk. Contohnya warna biji kuning Y dominan dan hijau y resesif, bentuk biji bulat R dominan dan keriput r resesif. Persilangan YYRR dengan yyrr menghasilkan F1 YyRr. F1 disilang sesamanya menghasilkan 16 kombinasi dengan rasio fenotipe sembilan banding tiga banding tiga banding satu.'
    }
  ];

  let currentTab = window.__libTab || 'A';
  function renderTab() {
    const active = sections.find(s => s.id === currentTab) || sections[0];
    const cleanTts = (active.ttsText || '').replace(/'/g, '').replace(/"/g, '');

    // Video slot
    let videoHtml = '';
    if (active.video && active.video.id) {
      if (active.video.type === 'youtube') {
        videoHtml = `<div class="video-wrap"><iframe src="https://www.youtube.com/embed/${active.video.id}" allowfullscreen></iframe></div>
          ${active.video.caption ? `<p class="video-caption">${active.video.caption}</p>` : ''}`;
      } else if (active.video.type === 'drive') {
        videoHtml = `<div class="video-wrap"><iframe src="https://drive.google.com/file/d/${active.video.id}/preview" allowfullscreen></iframe></div>
          ${active.video.caption ? `<p class="video-caption">${active.video.caption}</p>` : ''}`;
      } else if (active.video.type === 'mp4') {
        videoHtml = `<div class="video-wrap"><video controls preload="metadata"><source src="${active.video.id}" type="video/mp4"></video></div>
          ${active.video.caption ? `<p class="video-caption">${active.video.caption}</p>` : ''}`;
      }
    }

    c.innerHTML = `
      <div class="lib-tabs">
        ${sections.map(s => `<button class="lib-tab ${s.id===currentTab?'active':''}" onclick="switchLibTab('${s.id}')">${s.title.split('.')[0]}. ${s.title.split('. ')[1].split(':')[0]}</button>`).join('')}
      </div>
      <div class="library-card">
        <div class="tts-controls">
          <button class="btn-tts" data-tts-id="lib_${active.id}" onclick="librarySpeak('${cleanTts}', 'lib_${active.id}')">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
            <span class="tts-label">Dengarkan</span>
          </button>
          <button class="btn-tts" onclick="stopTTS()">Berhenti</button>
        </div>
        <h3>${active.title}</h3>
        ${videoHtml}
        ${active.content}
        <div style="margin-top:20px;display:flex;gap:10px;flex-wrap:wrap;">
          <button class="btn btn-primary" onclick="goToPage('lab')">Coba Simulasi</button>
          ${active.id === 'C' ? `<button class="btn btn-outline" onclick="startQuizLibMendel1()">Kuis Pemahaman</button>` : ''}
          ${active.id === 'D' ? `<button class="btn btn-outline" onclick="startQuizLibMendel2()">Kuis Pemahaman</button>` : ''}
        </div>
      </div>`;
    updateTTSButtons();
  }
  window.switchLibTab = (id) => { window.__libTab = id; renderTab(); };
  renderTab();
}

function librarySpeak(text, btnId) {
  if (!('speechSynthesis' in window)) { showToast('Browser kamu tidak mendukung fitur TTS', 'warning'); return; }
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
    utt.onerror = (ev) => { console.warn('TTS error:', ev); STATE.ttsPlayingId = null; updateTTSButtons(); showToast('TTS gagal: ' + (ev.error || 'unknown'), 'error'); };
    window.speechSynthesis.speak(utt);
    showToast('Membacakan materi... klik Berhenti untuk berhenti', 'info', 2000);
  }, 120);
}

/* Kuis Pemahaman Library (DIBEDAKAN dari Kuis Mendel 1 & 2) */
function startQuizLibMendel1() { renderLibQuiz('lib_mendel1', QUIZ_LIB_MENDEL1, 'Kuis Pemahaman: Hukum Mendel I'); }
function startQuizLibMendel2() { renderLibQuiz('lib_mendel2', QUIZ_LIB_MENDEL2, 'Kuis Pemahaman: Hukum Mendel II'); }

function renderLibQuiz(key, questions, title) {
  const c = document.getElementById('libraryContainer');
  let answers = {}, idx = 0;
  function render() {
    const q = questions[idx];
    const sel = answers[q.id];
    c.innerHTML = `
      <div class="quiz-container">
        <span class="quiz-lib-badge">${title} • Tidak disimpan ke Google Sheets</span>
        <div class="quiz-header"><span class="quiz-progress-text">Soal ${idx+1} / ${questions.length}</span></div>
        <div class="quiz-progress-bar"><div style="width:${(idx/questions.length)*100}%"></div></div>
        <div class="quiz-question">${q.question}</div>
        <div class="quiz-options">
          ${q.options.map((o,i)=>`<button class="quiz-option ${sel===i?'selected':''}" onclick="window.__lqSel(${i})"><span class="opt-letter">${String.fromCharCode(65+i)}.</span> ${o}</button>`).join('')}
        </div>
        <div class="quiz-nav">
          <button class="btn btn-outline" ${idx===0?'disabled':''} onclick="window.__lqPrev()">Sebelumnya</button>
          ${idx===questions.length-1
            ? `<button class="btn btn-primary" onclick="window.__lqSubmit()">Selesai & Lihat Pembahasan</button>`
            : `<button class="btn btn-primary" onclick="window.__lqNext()">Berikutnya</button>`}
        </div>
      </div>`;
  }
  window.__lqSel = i => { answers[questions[idx].id] = i; render(); };
  window.__lqNext = () => { if (idx < questions.length-1) { idx++; render(); } };
  window.__lqPrev = () => { if (idx > 0) { idx--; render(); } };
  window.__lqSubmit = () => {
    if (Object.keys(answers).length < questions.length) { showToast('Masih ada soal belum dijawab','warning'); return; }
    let correct = 0;
    questions.forEach(q => { if (answers[q.id] === q.answer) correct++; });
    const score = Math.round((correct/questions.length)*100);
    c.innerHTML = `
      <div class="quiz-container">
        <div class="quiz-result">
          <span class="quiz-lib-badge">${title}</span>
          <h2>Selesai!</h2>
          <div class="score-big">${score}</div>
          <p>Benar ${correct} dari ${questions.length} soal</p>
        </div>
        <h4 style="margin-top:20px;color:var(--primary)">Pembahasan:</h4>
        ${questions.map((q,i)=>`
          <div class="pembahasan-box" style="margin-bottom:10px;">
            <b>${i+1}. ${q.question}</b><br>
            Jawabanmu: <b style="color:${answers[q.id]===q.answer?'#10B981':'#EF4444'}">${answers[q.id]!==undefined?String.fromCharCode(65+answers[q.id]):'-'}</b> ·
            Kunci: <b style="color:#10B981">${String.fromCharCode(65+q.answer)}</b><br>
            ${q.pembahasan}
          </div>`).join('')}
        <div style="text-align:center;margin-top:20px;">
          <button class="btn btn-primary" onclick="goToPage('library')">Kembali ke Library</button>
        </div>
      </div>`;
  };
  render();
}

/* ================= LAB PUZZLE PASANGKAN WARNA ================= */
const LAB_PUZZLE = {
  mode: 'mono',
  father: 'Pp',
  mother: 'Pp',
  started: false,
  bank: [],         // tile yang tersedia di bank
  selectedTile: null,
  cells: [],        // array {row, col, value, correct, wrong}
  rows: 2,
  cols: 2
};

function renderLabPuzzle() {
  const c = document.getElementById('labContainer');
  if (!c) return;

  const modeOpts = `
    <div class="lab-control-group">
      <label>Mode Persilangan</label>
      <select id="labMode" onchange="LAB_PUZZLE.mode=this.value; resetLabPuzzle(); renderLabPuzzle();">
        <option value="mono" ${LAB_PUZZLE.mode==='mono'?'selected':''}>Monohibrid (Warna Bunga: P/p)</option>
        <option value="di" ${LAB_PUZZLE.mode==='di'?'selected':''}>Dihibrid (Warna & Bentuk: P/p, R/r)</option>
      </select>
    </div>`;

  const fatherOpts = LAB_PUZZLE.mode === 'mono'
    ? ['PP','Pp','pp'].map(g => `<option ${LAB_PUZZLE.father===g?'selected':''}>${g}</option>`).join('')
    : ['PPRR','PPRr','PpRR','PpRr','pprr'].map(g => `<option ${LAB_PUZZLE.father===g?'selected':''}>${g}</option>`).join('');
  const motherOpts = LAB_PUZZLE.mode === 'mono'
    ? ['PP','Pp','pp'].map(g => `<option ${LAB_PUZZLE.mother===g?'selected':''}>${g}</option>`).join('')
    : ['PPRR','PPRr','PpRR','PpRr','pprr'].map(g => `<option ${LAB_PUZZLE.mother===g?'selected':''}>${g}</option>`).join('');

  c.innerHTML = `
    <div class="lab-puzzle-wrap">
      <div class="lab-puzzle-header">
        <div>
          <h3>Genetic Lab: Puzzle Pasangkan Warna</h3>
          <p>Pasangkan kotak warna ungu/putih ke kotak Punnett Square sesuai alel yang benar.</p>
        </div>
        <div class="traits-bank" style="background:#fff;border-radius:14px;padding:14px 18px;border:2px solid #94A3B8;">
          <div class="traits-bank-title" style="font-weight:800;font-size:.9rem;color:#334155;margin-bottom:10px;text-align:center;">Traits Bank</div>
          <div class="traits-bank-items" style="display:flex;gap:16px;">
            <div class="trait-bank-item" style="text-align:center;font-size:.75rem;font-weight:600;color:#475569;">
              <div class="trait-swatch purple" style="width:38px;height:38px;border-radius:6px;border:2px solid #334155;margin:0 auto 4px;background:#7C3AED;"></div>Ungu (dominan)
            </div>
            <div class="trait-bank-item" style="text-align:center;font-size:.75rem;font-weight:600;color:#475569;">
              <div class="trait-swatch white" style="width:38px;height:38px;border-radius:6px;border:2px solid #334155;margin:0 auto 4px;background:#fff;"></div>Putih (resesif)
            </div>
          </div>
        </div>
      </div>

      <div class="lab-controls-panel" style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:20px;background:#fff;padding:14px 18px;border-radius:14px;border:1px solid #CBD5E1;">
        ${modeOpts}
        <div class="lab-control-group" style="flex:1;min-width:140px;">
          <label>Ayah (Parental)</label>
          <select id="labFather" onchange="LAB_PUZZLE.father=this.value; resetLabPuzzle(); renderLabPuzzle();">${fatherOpts}</select>
        </div>
        <div class="lab-control-group" style="flex:1;min-width:140px;">
          <label>Ibu (Parental)</label>
          <select id="labMother" onchange="LAB_PUZZLE.mother=this.value; resetLabPuzzle(); renderLabPuzzle();">${motherOpts}</select>
        </div>
        <div class="lab-control-group" style="display:flex;align-items:flex-end;">
          <button class="btn btn-primary" style="width:100%;" onclick="startLabPuzzle()">Mulai Puzzle</button>
        </div>
      </div>

      <div id="labPuzzleBoard"></div>
    </div>`;

  renderLabPuzzleBoard();
}

function resetLabPuzzle() {
  LAB_PUZZLE.started = false;
  LAB_PUZZLE.bank = [];
  LAB_PUZZLE.selectedTile = null;
  LAB_PUZZLE.cells = [];
}

function startLabPuzzle() {
  LAB_PUZZLE.started = true;
  const father = LAB_PUZZLE.father;
  const mother = LAB_PUZZLE.mother;
  const mode = LAB_PUZZLE.mode;

  const gF = mode === 'mono' ? MissionGame.gametesMono(father) : MissionGame.gametesDi(father);
  const gM = mode === 'mono' ? MissionGame.gametesMono(mother) : MissionGame.gametesDi(mother);

  LAB_PUZZLE.rows = gF.length;
  LAB_PUZZLE.cols = gM.length;
  LAB_PUZZLE.cells = [];
  LAB_PUZZLE.selectedTile = null;

  // Buat cell kosong
  for (let r = 0; r < LAB_PUZZLE.rows; r++) {
    for (let c = 0; c < LAB_PUZZLE.cols; c++) {
      LAB_PUZZLE.cells.push({ row: r, col: c, value: null, correct: null, wrong: null });
    }
  }

  // Buat bank tile: 2 kotak ungu & 2 kotak putih (bisa ditambah)
  LAB_PUZZLE.bank = [
    { id: 't1', value: 'purple' },
    { id: 't2', value: 'purple' },
    { id: 't3', value: 'purple' },
    { id: 't4', value: 'white' },
    { id: 't5', value: 'white' },
    { id: 't6', value: 'white' }
  ];
  renderLabPuzzleBoard();
}

function renderLabPuzzleBoard() {
  const board = document.getElementById('labPuzzleBoard');
  if (!board) return;
  if (!LAB_PUZZLE.started) {
    board.innerHTML = `<p style="text-align:center;color:#78350F;font-weight:600;padding:20px;">Klik "Mulai Puzzle" untuk memulai.</p>`;
    return;
  }

  const father = LAB_PUZZLE.father;
  const mother = LAB_PUZZLE.mother;
  const mode = LAB_PUZZLE.mode;
  const gF = mode === 'mono' ? MissionGame.gametesMono(father) : MissionGame.gametesDi(father);
  const gM = mode === 'mono' ? MissionGame.gametesMono(mother) : MissionGame.gametesDi(mother);

  // Bank tiles
  const bankHtml = LAB_PUZZLE.bank.map(t => `
    <div class="lab-tile ${t.value} ${LAB_PUZZLE.selectedTile===t.id?'selected':''}"
         onclick="selectLabTile('${t.id}')"
         title="${t.value==='purple'?'Alel dominan':'Alel resesif'}">
      ${t.value === 'purple' ? 'U' : 'P'}
    </div>`).join('');

  // Grid Punnett
  let gridHtml = '';
  for (let r = 0; r < LAB_PUZZLE.rows; r++) {
    let rowHtml = '';
    for (let c = 0; c < LAB_PUZZLE.cols; c++) {
      const cell = LAB_PUZZLE.cells.find(x => x.row === r && x.col === c);
      const cls = cell.value ? `filled ${cell.value}` : '';
      const mark = cell.correct === true ? '<div class="mark ok">✓</div>' : cell.correct === false ? '<div class="mark no">✗</div>' : '';
      rowHtml += `<div class="puzzle-cell ${cls} ${cell.correct===true?'correct':''} ${cell.correct===false?'wrong':''}"
        onclick="placeLabTile(${r}, ${c})">
        ${cell.value === 'purple' ? 'U' : cell.value === 'white' ? 'P' : ''}
        ${mark}
      </div>`;
    }
    gridHtml += `<div class="puzzle-drop-row">
      <div class="puzzle-gamete-label">${gF[r]}</div>
      ${rowHtml}
    </div>`;
  }
  // Baris atas gamet Ibu
  const headerRow = `<div class="puzzle-drop-row">
    <div class="puzzle-gamete-label"></div>
    ${gM.map(m => `<div class="puzzle-gamete-label">${m}</div>`).join('')}
  </div>`;

  board.innerHTML = `
    <div class="lab-puzzle-target">
      <b>Genotipe Ayah:</b> ${father} · <b>Genotipe Ibu:</b> ${mother}<br>
      <b>Aturan warna:</b> Ungu (U) = alel dominan (huruf kapital), Putih (P) = alel resesif (huruf kecil).
    </div>
    <h4 style="margin-bottom:8px;color:#0369A1;">Bank Kotak Warna:</h4>
    <div class="lab-bank">${bankHtml}</div>
    <h4 style="margin-bottom:8px;color:#0369A1;">Punnett Square:</h4>
    <div class="puzzle-board">${headerRow}${gridHtml}</div>
    <div class="puzzle-actions">
      <button class="btn btn-primary" onclick="checkLabPuzzle()">Periksa Jawaban</button>
      <button class="btn btn-outline" onclick="startLabPuzzle()">Ulangi</button>
    </div>
    <div id="labPuzzleFeedback"></div>`;
}

function selectLabTile(id) {
  LAB_PUZZLE.selectedTile = id;
  renderLabPuzzleBoard();
}

function placeLabTile(row, col) {
  if (!LAB_PUZZLE.selectedTile) { showToast('Pilih kotak warna di Bank terlebih dahulu!', 'warning'); return; }
  const tile = LAB_PUZZLE.bank.find(t => t.id === LAB_PUZZLE.selectedTile);
  if (!tile) return;
  const cell = LAB_PUZZLE.cells.find(x => x.row === row && x.col === col);
  if (!cell) return;
  // Jika cell sudah berisi tile, kembalikan ke bank
  cell.value = tile.value;
  cell.correct = null; cell.wrong = null;
  // Hapus tile dari bank
  LAB_PUZZLE.bank = LAB_PUZZLE.bank.filter(t => t.id !== LAB_PUZZLE.selectedTile);
  LAB_PUZZLE.selectedTile = null;
  renderLabPuzzleBoard();
}

function checkLabPuzzle() {
  const father = LAB_PUZZLE.father;
  const mother = LAB_PUZZLE.mother;
  const mode = LAB_PUZZLE.mode;
  const gF = mode === 'mono' ? MissionGame.gametesMono(father) : MissionGame.gametesDi(father);
  const gM = mode === 'mono' ? MissionGame.gametesMono(mother) : MissionGame.gametesDi(mother);

  // Hitung kunci: setiap cell adalah pertemuan gamet gF[row] dan gM[col]
  let allCorrect = true;
  LAB_PUZZLE.cells.forEach(cell => {
    if (!cell.value) { allCorrect = false; cell.correct = null; return; }
    const f = gF[cell.row], m = gM[cell.col];
    // Ambil alel pertama dari masing-masing gamet
    const a1 = f[0], a2 = m[0];
    // Apakah sel dominan? Jika salah satu huruf kapital = dominan (ungu)
    const isDom = (a1 === a1.toUpperCase()) || (a2 === a2.toUpperCase());
    const expected = isDom ? 'purple' : 'white';
    const ok = cell.value === expected;
    cell.correct = ok;
    if (!ok) allCorrect = false;
  });

  renderLabPuzzleBoard();

  const fb = document.getElementById('labPuzzleFeedback');
  if (allCorrect) {
    fb.innerHTML = `<div class="puzzle-feedback success">
      <b>✓ Benar! Semua kotak warna tepat.</b><br>
      Penjelasan ilmiah: Setiap kotak Punnett Square adalah pertemuan satu gamet Ayah dan satu gamet Ibu. Jika salah satu alel dominan (huruf kapital) hadir, fenotipe yang muncul adalah dominan (ungu). Jika kedua alel resesif, fenotipe resesif (putih). Ini sesuai Hukum Mendel I (Segregasi) dan Hukum Mendel II (Asortasi Bebas).
    </div>`;
  } else {
    fb.innerHTML = `<div class="puzzle-feedback error">
      <b>✗ Belum tepat.</b> Kotak yang salah ditandai merah. Berikut kunci jawaban yang benar:<br>
      ${LAB_PUZZLE.cells.map(cell => {
        const f = gF[cell.row], m = gM[cell.col];
        const a1 = f[0], a2 = m[0];
        const isDom = (a1 === a1.toUpperCase()) || (a2 === a2.toUpperCase());
        const expected = isDom ? 'Ungu (U)' : 'Putih (P)';
        return `Baris ${cell.row+1} Kolom ${cell.col+1}: <b>${expected}</b> (dari gamet ${f} × ${m})`;
      }).join('<br>')}
      <br><br><b>Penjelasan ilmiah:</b> Kotak ungu berarti keturunan memiliki setidaknya satu alel dominan (kapital) sehingga sifat dominan yang tampak. Kotak putih berarti kedua alel resesif (kecil) sehingga sifat resesif yang tampak. Ini sesuai Hukum Mendel I (pemisahan alel saat meiosis) dan Hukum Mendel II (asortasi bebas).
    </div>`;
  }
}

/* ================= MISSIONS (SAMA SEPERTI SEBELUMNYA) ================= */
const GAME = { mission: 'mission1', level: 'easy', mother: '', trials: 0, offspring: [], solved: false };

function renderMission1() { GAME.mission = 'mission1'; renderMissionGame(); }
function renderMission2() { GAME.mission = 'mission2'; renderMissionGame(); }

function renderMissionGame() {
  const cfg = window.MISSION_DATA[GAME.mission];
  const lvl = cfg.levels[GAME.level];
  const containerId = GAME.mission === 'mission1' ? 'mission1Container' : 'mission2Container';
  const c = document.getElementById(containerId);
  if (!c) return;

  if (GAME.solved) {
    c.innerHTML = `
      <div class="mg-finish-card">
        <div class="mg-finish-icon">
          <svg viewBox="0 0 24 24" width="64" height="64" fill="none" stroke="#6C4AB6" stroke-width="1.8"><circle cx="12" cy="8" r="6"/><path d="M8.5 13.5L7 22l5-3 5 3-1.5-8.5"/></svg>
        </div>
        <h2>${cfg.title} — Selesai!</h2>
        <div class="score-big">${STATE.progress[GAME.mission] ?? 100}</div>
        <p>Skor misi kamu sudah tersimpan di Google Sheets.</p>
        <div class="mg-finish-actions">
          <button class="btn btn-primary mg-btn-icon" onclick="playAgainMission()">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg> Main Lagi
          </button>
          <button class="btn btn-outline mg-btn-icon" onclick="goToPage('dashboard')">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg> Dashboard
          </button>
        </div>
      </div>`;
    return;
  }

  const isFixed = !!lvl.fixedMother;
  if (isFixed && !GAME.mother) GAME.mother = lvl.fixedMother;
  const motherOptions = lvl.allowedMother.map(g => `<option value="${g}" ${GAME.mother === g ? 'selected' : ''}>${g}</option>`).join('');

  c.innerHTML = `
    <div class="mg-wrap">
      <div class="mg-header">
        <div class="mg-title-row">
          <h3>${cfg.title}</h3>
          <span class="mg-trial-badge">Percobaan: ${GAME.trials}</span>
        </div>
        <p>${cfg.subtitle}</p>
      </div>
      <div class="mg-levels">
        ${['easy','sedang','sulit'].map(k => `<button class="mg-lvl-btn ${GAME.level === k ? 'active' : ''}" onclick="setMissionLevel('${k}')">${cfg.levels[k].label}</button>`).join('')}
      </div>
      <p class="mg-desc">${lvl.desc}</p>
      <div class="mg-target-bar">
        <div class="mg-target-label">Target Keturunan:</div>
        <div class="mg-target-chips">
          ${Object.entries(lvl.target).map(([k,v]) => `<span class="mg-target-chip">${k}: <b>${v}</b></span>`).join('')}
        </div>
      </div>
      <div class="mg-layout">
        <div class="mg-left-panel">
          <div class="mg-allele-box">
            <div class="mg-box-title">Pilih Alel Ibu</div>
            ${isFixed ? `<div class="mg-fixed-note">Level Mudah: genotipe Ibu sudah ditentukan → <b>${lvl.fixedMother}</b></div>` : `
              <div class="form-group">
                <label>Genotipe Ibu</label>
                <select id="mgMotherSelect" class="form-control" onchange="GAME.mother=this.value; renderMissionGame();">
                  <option value="">-- Pilih Genotipe --</option>${motherOptions}
                </select>
              </div>`}
            ${cfg.type === 'mono' ? `
              <div class="mg-allele-hint">Alel: <span class="allele-chip dom">F = Furry (dominan)</span> <span class="allele-chip rec">f = Smooth (resesif)</span></div>` : `
              <div class="mg-allele-hint"><span class="allele-chip dom">F = Furry</span> <span class="allele-chip rec">f = Smooth</span> <span class="allele-chip dom">H = Horns</span> <span class="allele-chip rec">h = No Horns</span></div>`}
          </div>
          <div class="mg-char-grid">
            <div class="mg-char-card father"><div class="mg-char-label">Ayah</div><div class="mg-monster">${renderMonsterSvg(lvl.fatherGenotype)}</div><div class="mg-geno">${lvl.fatherGenotype}</div></div>
            <div class="mg-char-card mother"><div class="mg-char-label">Ibu</div><div class="mg-monster">${(GAME.mother || lvl.fixedMother) ? renderMonsterSvg(GAME.mother || lvl.fixedMother) : '<div class="mg-monster-unknown">?</div>'}</div><div class="mg-geno">${GAME.mother || (isFixed ? lvl.fixedMother : '?')}</div></div>
          </div>
          <button class="btn mg-run-btn" onclick="runMissionTrial()">▶ RUN TRIAL</button>
          <button class="btn btn-outline mg-reset-btn" onclick="resetMissionGame(false)">Reset Game</button>
        </div>
        <div class="mg-offspring-panel">
          <div class="mg-box-title">Offspring (Keturunan)</div>
          <div id="mgOffspringGrid" class="mg-offspring-grid"></div>
          <div id="mgOffspringStats" class="mg-offspring-stats"></div>
        </div>
      </div>
      <div class="mg-punnett-panel">
        <div class="mg-box-title">Punnett Square</div>
        <div id="mgPunnett" class="mg-punnett-wrap"></div>
      </div>
      <div id="mgFeedback" class="mg-feedback"></div>
      <div class="mg-footer-buttons"><button class="btn btn-outline" onclick="showMissionHint()">Petunjuk</button></div>
    </div>`;

  renderOffspringPlaceholder(cfg);
  renderEmptyPunnett(cfg, lvl);
}

function setMissionLevel(lvl) { GAME.level = lvl; GAME.mother = ''; GAME.trials = 0; GAME.offspring = []; GAME.solved = false; renderMissionGame(); }
function resetMissionGame(isFinish) {
  if (!isFinish && GAME.trials > 0) { if (!confirm('Yakin ingin mereset game? Semua percobaan akan dihapus.')) return; }
  GAME.mother = ''; GAME.trials = 0; GAME.offspring = []; GAME.solved = false;
  renderMissionGame(); showToast('Game direset. Silakan coba lagi!', 'info');
}
function playAgainMission() { resetMissionGame(true); }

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
    <path d="M54 52 Q60 58 66 52" stroke="#1F2937" stroke-width="2" fill="none"/></svg>`;
}

function renderOffspringPlaceholder(cfg) {
  const grid = document.getElementById('mgOffspringGrid');
  const stats = document.getElementById('mgOffspringStats');
  if (!grid) return;
  const count = cfg.type === 'mono' ? 4 : 8;
  let html = '';
  for (let i = 0; i < count; i++) html += `<div class="mg-offspring-card unknown"><div class="mg-monster-unknown">?</div></div>`;
  grid.innerHTML = html;
  if (stats) stats.innerHTML = '<span class="mg-stat-placeholder">Klik RUN TRIAL untuk melihat keturunan</span>';
}

function renderEmptyPunnett(cfg, lvl) {
  const wrap = document.getElementById('mgPunnett');
  if (!wrap) return;
  const motherGen = GAME.mother || lvl.fixedMother;
  if (cfg.type === 'mono') {
    const gF = MissionGame.gametesMono(lvl.fatherGenotype);
    const gM = motherGen ? MissionGame.gametesMono(motherGen) : ['?', '?'];
    wrap.innerHTML = `<div class="punnett-block"><div class="punnett-title">Punnett Square — Ayah × Ibu</div>
      <table class="punnett-table mg-table"><tr><th>👨\\👩</th>${gM.map(g=>`<th>${g}</th>`).join('')}</tr>
      ${gF.map(f=>`<tr><th>${f}</th>${gM.map(()=>'<td class="empty">?</td>').join('')}</tr>`).join('')}</table></div>`;
  } else {
    const gF = MissionGame.gametesDi(lvl.fatherGenotype);
    const gM = motherGen ? MissionGame.gametesDi(motherGen) : ['?','?','?','?'];
    wrap.innerHTML = `<div class="punnett-block"><div class="punnett-title">Punnett Square 4×4 — Ayah × Ibu</div>
      <table class="punnett-table mg-table"><tr><th>👨\\👩</th>${gM.map(g=>`<th>${g}</th>`).join('')}</tr>
      ${gF.map(f=>`<tr><th>${f}</th>${gM.map(()=>'<td class="empty">?</td>').join('')}</tr>`).join('')}</table></div>`;
  }
}

function runMissionTrial() {
  const cfg = window.MISSION_DATA[GAME.mission];
  const lvl = cfg.levels[GAME.level];
  if (!GAME.mother) { if (lvl.fixedMother) GAME.mother = lvl.fixedMother; else { showToast('Pilih genotipe Ibu terlebih dahulu!', 'warning'); return; } }
  GAME.trials++;
  const offspring = cfg.type === 'mono' ? MissionGame.crossMono(lvl.fatherGenotype, GAME.mother) : MissionGame.crossDi(lvl.fatherGenotype, GAME.mother);
  GAME.offspring = offspring;

  const grid = document.getElementById('mgOffspringGrid');
  grid.innerHTML = offspring.slice(0, 16).map((o, i) => `
    <div class="mg-offspring-card" style="animation-delay:${i * 40}ms" title="${o.genotype}">
      <div class="mg-offspring-monster">${renderMonsterSvg(o.genotype)}</div>
      <div class="mg-offspring-geno">${o.genotype}</div>
    </div>`).join('');

  const phCount = MissionGame.countPhenotypes(offspring);
  const total = offspring.length;
  document.getElementById('mgOffspringStats').innerHTML = Object.entries(phCount).map(([k,v]) => `<span class="mg-stat-chip">${k}: <b>${v}/${total}</b></span>`).join('');
  renderFilledPunnett(cfg, lvl);

  const isCorrect = (GAME.mother === lvl.optimalMother);
  GAME.solved = isCorrect;
  const sci = lvl.scientific;

  document.getElementById('mgFeedback').innerHTML = `
    <div class="mg-feedback-box ${isCorrect ? 'success' : 'warn'}">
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
    wrap.innerHTML = `<div class="punnett-block"><div class="punnett-title">Punnett Square — ${lvl.fatherGenotype} × ${GAME.mother}</div>
      <table class="punnett-table mg-table"><tr><th>👨\\👩</th>${gM.map(g=>`<th>${g}</th>`).join('')}</tr>
      ${gF.map(f=>`<tr><th>${f}</th>${gM.map(m=>{ const pair = [f,m].sort().join(''); const cls = pair.includes('F') ? 'cell-dom' : 'cell-rec'; return `<td class="${cls}">${pair}</td>`; }).join('')}</tr>`).join('')}</table></div>`;
  } else {
    const gF = MissionGame.gametesDi(lvl.fatherGenotype);
    const gM = MissionGame.gametesDi(GAME.mother);
    let rows = '';
    gF.forEach(f => {
      rows += `<tr><th>${f}</th>`;
      gM.forEach(m => {
        const g1 = [f[0], m[0]].sort().join(''); const g2 = [f[1], m[1]].sort().join('');
        const genotype = g1 + g2;
        const furry = g1.includes('F'), horns = g2.includes('H');
        const cls = furry && horns ? 'cell-dom' : (!furry && !horns ? 'cell-rec' : 'cell-hetero');
        rows += `<td class="${cls}">${genotype}</td>`;
      });
      rows += '</tr>';
    });
    wrap.innerHTML = `<div class="punnett-block"><div class="punnett-title">Punnett Square 4×4 — ${lvl.fatherGenotype} × ${GAME.mother}</div>
      <table class="punnett-table mg-table"><tr><th>👨\\👩</th>${gM.map(g=>`<th>${g}</th>`).join('')}</tr>${rows}</table></div>`;
  }
}

function showMissionHint() {
  const cfg = window.MISSION_DATA[GAME.mission]; const lvl = cfg.levels[GAME.level];
  showModal('Petunjuk', `<p>${lvl.hint}</p><p><b>Aturan:</b> ${lvl.scientific.ratio}</p>`);
}
async function submitMissionScore() {
  try {
    const res = await apiPost({ action: 'submitAnswers', studentId: STATE.student.id, activity: GAME.mission, answers: { correct: 1, total: 1 } });
    if (res.status === 'ok') {
      STATE.progress[GAME.mission] = 100; STATE.badges = res.data.badges || STATE.badges;
      showToast(`${GAME.mission === 'mission1' ? 'Mission 1' : 'Mission 2'} berhasil! Skor 100`, 'success');
      await loadStudentDashboard();
    }
  } catch (e) { console.warn('Gagal submit skor misi:', e.message); }
}

/* ================= TEKA-TEKI SILANG ================= */
const CW = { packIdx: 0, cells: {}, solved: false };
function renderCrossword() {
  const c = document.getElementById('puzzleContainer');
  if (!c) return;
  const packs = window.CROSSWORD_PACKS || [];
  if (!packs.length) { c.innerHTML = '<p>Data TTS belum tersedia.</p>'; return; }

  // Load saved progress
  const saved = JSON.parse(localStorage.getItem('geneverse_cw') || '{}');
  if (saved.packIdx !== undefined) CW.packIdx = saved.packIdx;
  CW.cells = saved.cells || {};

  const pack = packs[CW.packIdx] || packs[0];
  const maxRow = Math.max(...pack.words.map(w => w.row + (w.dir === 'down' ? w.answer.length - 1 : 0)));
  const maxCol = Math.max(...pack.words.map(w => w.col + (w.dir === 'across' ? w.answer.length - 1 : 0)));

  // Buat grid & posisi sel
  const grid = Array.from({ length: maxRow + 1 }, () => Array(maxCol + 1).fill(null));
  const numbers = {};
  let num = 1;

  pack.words.forEach(w => {
    if (!numbers[w.row + ',' + w.col]) numbers[w.row + ',' + w.col] = num++;
    for (let i = 0; i < w.answer.length; i++) {
      const r = w.row + (w.dir === 'down' ? i : 0);
      const col = w.col + (w.dir === 'across' ? i : 0);
      const key = r + ',' + col;
      if (!grid[r][col]) grid[r][col] = { answer: w.answer[i], words: [] };
      grid[r][col].words.push(w.id || w.answer);
    }
  });

  // Render grid
  let gridHtml = '';
  for (let r = 0; r <= maxRow; r++) {
    for (let col = 0; col <= maxCol; col++) {
      const cell = grid[r][col];
      const key = r + ',' + col;
      if (!cell) {
        gridHtml += `<div class="cw-cell block"></div>`;
      } else {
        const savedVal = CW.cells[key] || '';
        const numLabel = numbers[key] ? `<span class="cw-num">${numbers[key]}</span>` : '';
        gridHtml += `<div class="cw-cell" data-key="${key}">${numLabel}<input maxlength="1" value="${savedVal}" oninput="onCWInput('${key}', this.value)" data-answer="${cell.answer}"></div>`;
      }
    }
  }

  const across = pack.words.filter(w => w.dir === 'across');
  const down = pack.words.filter(w => w.dir === 'down');

  c.innerHTML = `
    <div class="cw-wrap">
      <div class="cw-header">
        <h3>Teka-Teki Silang: ${pack.title}</h3>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <select class="cw-pack-select" onchange="CW.packIdx=+this.value; CW.cells={}; saveCW(); renderCrossword();">
            ${packs.map((p,i) => `<option value="${i}" ${i===CW.packIdx?'selected':''}>${p.title}</option>`).join('')}
          </select>
          <button class="btn btn-primary btn-sm" onclick="checkCrossword()">Periksa Jawaban</button>
          <button class="btn btn-outline btn-sm" onclick="clearCrossword()">Hapus Data</button>
          <button class="btn btn-outline btn-sm" onclick="playCrosswordAgain()">Main Lagi</button>
        </div>
      </div>
      <div class="cw-layout">
        <div class="cw-grid" style="grid-template-columns:repeat(${maxCol + 1},40px);">${gridHtml}</div>
        <div class="cw-clues">
          <div class="cw-clue-col">
            <h4>Mendatar (Across)</h4>
            ${across.map(w => `<div class="cw-clue"><b>${numbers[w.row + ',' + w.col] || ''}.</b> ${w.clue}</div>`).join('')}
          </div>
          <div class="cw-clue-col">
            <h4>Menurun (Down)</h4>
            ${down.map(w => `<div class="cw-clue"><b>${numbers[w.row + ',' + w.col] || ''}.</b> ${w.clue}</div>`).join('')}
          </div>
        </div>
      </div>
      <div id="cwScore"></div>
    </div>`;
  updateCWScore();
}

function onCWInput(key, val) {
  CW.cells[key] = val.toUpperCase();
  saveCW();
}
function saveCW() {
  localStorage.setItem('geneverse_cw', JSON.stringify({ packIdx: CW.packIdx, cells: CW.cells }));
}
function clearCrossword() {
  if (!confirm('Hapus semua jawaban TTS?')) return;
  CW.cells = {}; saveCW(); renderCrossword(); showToast('Data TTS dihapus. Silakan main lagi!', 'info');
}
function playCrosswordAgain() {
  CW.cells = {}; saveCW(); renderCrossword(); showToast('TTS direset. Silakan main lagi!', 'info');
}
function checkCrossword() {
  const packs = window.CROSSWORD_PACKS || [];
  const pack = packs[CW.packIdx];
  let correct = 0, total = 0;
  document.querySelectorAll('.cw-cell input').forEach(inp => {
    const answer = inp.dataset.answer;
    const val = (inp.value || '').toUpperCase();
    const cell = inp.closest('.cw-cell');
    if (answer) {
      total++;
      if (val === answer) { cell.classList.add('correct'); cell.classList.remove('wrong'); correct++; }
      else if (val) { cell.classList.add('wrong'); cell.classList.remove('correct'); }
    }
  });
  const score = total ? Math.round((correct/total)*100) : 0;
  const s = document.getElementById('cwScore');
  if (score === 100) {
    s.innerHTML = `<div class="cw-score perfect">Sempurna! Semua jawaban benar (${correct}/${total}). Klik "Main Lagi" atau ganti paket!</div>`;
  } else {
    s.innerHTML = `<div class="cw-score partial">Benar ${correct} dari ${total} sel (skor ${score}). Perbaiki kotak merah lalu periksa lagi.</div>`;
  }
}
function updateCWScore() {
  const s = document.getElementById('cwScore');
  if (s && !s.innerHTML) s.innerHTML = '';
}

/* ================= REPORT ================= */
function renderReport() {
  const c = document.getElementById('reportContainer');
  if (!c) return;
  c.innerHTML = `
    <div class="case-card">
      <h3>Laporan Penyelidikan</h3>
      <p>Isi laporan berikut berdasarkan hasil penyelidikanmu. Laporan ini tidak dikirim ke Google Sheets.</p>
      <div class="report-form">
        <div class="form-group"><label>Judul Kasus</label><input class="form-control" id="repJudul" placeholder="Contoh: The Mystery of Family Traits"/></div>
        <div class="form-group"><label>Identifikasi Masalah</label><textarea id="repMasalah"></textarea></div>
        <div class="form-group"><label>Hasil Analisis Persilangan</label><textarea id="repAnalisis"></textarea></div>
        <div class="form-group"><label>Hasil Simulasi</label><textarea id="repSimulasi"></textarea></div>
        <div class="form-group"><label>Kesimpulan</label><textarea id="repKesimpulan"></textarea></div>
        <button class="btn btn-primary" onclick="saveReport()">Simpan Laporan</button>
      </div>
    </div>`;
  const saved = JSON.parse(localStorage.getItem('geneverse_report') || '{}');
  Object.keys(saved).forEach(k => { const el = document.getElementById('rep' + k); if (el) el.value = saved[k]; });
}
function saveReport() {
  const data = { Judul: document.getElementById('repJudul').value, Masalah: document.getElementById('repMasalah').value, Analisis: document.getElementById('repAnalisis').value, Simulasi: document.getElementById('repSimulasi').value, Kesimpulan: document.getElementById('repKesimpulan').value };
  localStorage.setItem('geneverse_report', JSON.stringify(data));
  showToast('Laporan tersimpan lokal', 'success');
}

/* ================= FINAL ================= */
function renderFinal() {
  const c = document.getElementById('finalContainer');
  if (!c) return;
  if (STATE.progress.final !== undefined) {
    c.innerHTML = `<div class="quiz-result"><h2>Final Evaluation Selesai</h2><div class="score-big">${STATE.progress.final}</div>
      <button class="btn btn-primary" onclick="startFinal()">Ulangi Final</button>
      <button class="btn btn-outline" onclick="goToPage('dashboard')">Dashboard</button></div>`;
    return;
  }
  startFinal();
}
function startFinal() { STATE.finalAnswers = {}; STATE.finalIndex = 0; renderFinalQuestion(); }
function renderFinalQuestion() {
  const c = document.getElementById('finalContainer');
  const q = FINAL_QUESTIONS[STATE.finalIndex];
  const sel = STATE.finalAnswers[q.id];
  const total = FINAL_QUESTIONS.length;
  c.innerHTML = `
    <div class="quiz-header"><span class="quiz-progress-text">Soal ${STATE.finalIndex+1} / ${total}</span><span style="font-size:.8rem;color:var(--text-light)">Level: ${q.level}</span></div>
    <div class="quiz-progress-bar"><div style="width:${(STATE.finalIndex/total)*100}%"></div></div>
    <div class="quiz-question">${q.question}</div>
    <div class="quiz-options">
      ${q.options.map((o,i)=>`<button class="quiz-option ${sel===i?'selected':''}" onclick="selectFinal(${i})"><span class="opt-letter">${String.fromCharCode(65+i)}.</span> ${o}</button>`).join('')}
    </div>
    <div class="quiz-nav">
      <button class="btn btn-outline" ${STATE.finalIndex===0?'disabled':''} onclick="finalPrev()">Sebelumnya</button>
      ${STATE.finalIndex===total-1 ? `<button class="btn btn-primary" onclick="submitFinal()">Kirim Jawaban</button>` : `<button class="btn btn-primary" onclick="finalNext()">Berikutnya</button>`}
    </div>`;
}
function selectFinal(i) { STATE.finalAnswers[FINAL_QUESTIONS[STATE.finalIndex].id] = i; renderFinalQuestion(); }
function finalNext() { if (STATE.finalIndex < FINAL_QUESTIONS.length-1) { STATE.finalIndex++; renderFinalQuestion(); } }
function finalPrev() { if (STATE.finalIndex > 0) { STATE.finalIndex--; renderFinalQuestion(); } }
async function submitFinal() {
  if (Object.keys(STATE.finalAnswers).length < FINAL_QUESTIONS.length) { showToast('Masih ada soal belum dijawab', 'warning'); return; }
  try {
    const res = await apiPost({ action: 'submitAnswers', studentId: STATE.student.id, activity: 'final', answers: STATE.finalAnswers });
    if (res.status !== 'ok') throw new Error(res.message);
    STATE.progress.final = res.data.score; STATE.badges = res.data.badges || STATE.badges;
    showToast(`Final selesai! Nilai: ${res.data.score}`, 'success');
    await loadStudentDashboard(); renderFinal();
  } catch (e) { showToast('Gagal: '+e.message, 'error'); }
}

/* ================= REFLECTION ================= */
function renderReflection() {
  const c = document.getElementById('reflectionContainer');
  if (!c) return;
  c.innerHTML = `
    <div class="case-card">
      <h3>Refleksi Pembelajaran</h3>
      <div class="report-form">
        <div class="form-group"><label>Apa pengetahuan baru yang kamu peroleh?</label><textarea id="ref1"></textarea></div>
        <div class="form-group"><label>Bagian materi apa yang paling mudah dipahami?</label><textarea id="ref2"></textarea></div>
        <div class="form-group"><label>Bagian materi apa yang masih sulit dipahami?</label><textarea id="ref3"></textarea></div>
        <div class="form-group"><label>Bagaimana simulasi GENEVERSE membantumu?</label><textarea id="ref4"></textarea></div>
        <button class="btn btn-primary" onclick="saveReflection()">Simpan Refleksi</button>
      </div>
    </div>
    <div class="case-card"><h3>Badge yang Kamu Raih</h3><div id="reflectionBadges" class="badge-grid"></div></div>`;
  const saved = JSON.parse(localStorage.getItem('geneverse_reflection') || '{}');
  ['ref1','ref2','ref3','ref4'].forEach(k=>{ if(saved[k]) document.getElementById(k).value = saved[k]; });
  const badgeDef = [
    { key:'beginner', icon:'award', name:'Beginner Detective' },
    { key:'explorer', icon:'flask', name:'Gene Explorer' },
    { key:'investigator', icon:'target', name:'Genetic Investigator' },
    { key:'master', icon:'star', name:'Master Genetic Detective' }
  ];
  document.getElementById('reflectionBadges').innerHTML = badgeDef.map(b=>`
    <div class="badge-card ${STATE.badges.includes(b.key)?'earned':''}">
      <div class="icon-box ${STATE.badges.includes(b.key)?'yellow':'purple'}" style="margin:0 auto 10px;">${ICONS[b.icon]}</div>
      <div class="badge-name">${b.name}</div>
    </div>`).join('');
}
function saveReflection() {
  const data = { ref1: document.getElementById('ref1').value, ref2: document.getElementById('ref2').value, ref3: document.getElementById('ref3').value, ref4: document.getElementById('ref4').value };
  localStorage.setItem('geneverse_reflection', JSON.stringify(data));
  showToast('Refleksi tersimpan', 'success');
}

/* ================= REFERENCES ================= */
function renderReferences() {
  const c = document.getElementById('referencesContainer');
  if (!c) return;
  const refs = [
    { author: 'Clark, M. A., Douglas, M., & Choi, J.', year: '2018', title: 'Biology 2e.', source: 'OpenStax, Rice University.' },
    { author: 'Mustami, M. K., & Muthiadin, C.', year: '2021', title: 'Konsep dasar pewarisan gen pada manusia disertai hasil riset dan analisis resiko Mendel.', source: 'Alauddin University Press.' },
    { author: 'Singh, N. R.', year: '2023', title: 'Introduction to genetics.', source: 'Thompson Rivers University.' },
    { author: 'Sutia, C., Inabuy, V., Tri Maryana, O. F., Hardanie, B. D., & Lestari, S. H.', year: '2025', title: 'Ilmu pengetahuan alam untuk SMP/MTs kelas IX (Edisi revisi).', source: 'Pusat Perbukuan, Kementerian Pendidikan Dasar dan Menengah.' },
    { author: 'Suza, W. P., & Lee, D.', year: '2021', title: 'Genetics, agriculture, and biotechnology.', source: 'Iowa State University Digital Press.' }
  ];
  c.innerHTML = `
    <div class="case-card">
      <h3>Daftar Pustaka</h3>
      <p>Referensi ilmiah yang digunakan dalam materi Hukum Mendel dan pewarisan sifat di GENEVERSE:</p>
      ${refs.map(r => `<div class="ref-item"><div class="ref-author">${r.author} (${r.year}).</div><div class="ref-title">${r.title}</div><div class="ref-source">${r.source}</div></div>`).join('')}
    </div>`;
}

/* ================= TEACHER ================= */
function initTeacherPage() {
  const saved = sessionStorage.getItem('geneverse_teacher');
  if (saved) { STATE.teacher = JSON.parse(saved); showTeacherPanel(); }
}
async function teacherLogin() {
  const u = document.getElementById('teacherUser').value.trim();
  const p = document.getElementById('teacherPass').value;
  if (!u || !p) { document.getElementById('teacherLoginMsg').textContent = 'Isi username dan password'; return; }
  try {
    const res = await apiPost({ action: 'teacherLogin', username: u, password: p });
    if (res.status !== 'ok') throw new Error(res.message || 'Login gagal');
    STATE.teacher = { username: u, name: res.data.name };
    sessionStorage.setItem('geneverse_teacher', JSON.stringify(STATE.teacher));
    showTeacherPanel();
  } catch (e) { document.getElementById('teacherLoginMsg').textContent = e.message; }
}
async function showTeacherPanel() {
  document.getElementById('teacherLogin').classList.add('hidden');
  document.getElementById('teacherPanel').classList.remove('hidden');
  await refreshTeacherData();
}
async function refreshTeacherData() {
  try {
    const res = await apiGet({ action: 'getAllScores' });
    if (res.status !== 'ok') throw new Error(res.message);
    const { scores, history, roster } = res.data;
    const total = roster.length;
    const done = scores.filter(s => s.final !== null && s.final !== undefined).length;
    const avg = scores.length ? Math.round(scores.reduce((a,s)=>a+(s.final||0),0)/scores.length) : 0;
    document.getElementById('teacherStats').innerHTML = `
      <div class="stat-card"><div class="stat-label">Total Siswa</div><div class="stat-value">${total}</div></div>
      <div class="stat-card" style="border-left-color:var(--success)"><div class="stat-label">Sudah Final</div><div class="stat-value">${done}</div></div>
      <div class="stat-card" style="border-left-color:var(--warning)"><div class="stat-label">Belum Final</div><div class="stat-value">${total-done}</div></div>
      <div class="stat-card" style="border-left-color:var(--accent)"><div class="stat-label">Rata-rata Final</div><div class="stat-value">${avg}</div></div>`;
    document.getElementById('teacherTableBody').innerHTML = scores.map((s,i)=>`
      <tr><td>${i+1}</td><td>${s.name}</td><td>${s.absen}</td><td>${s.kelas}</td>
      <td>${s.pretest ?? '-'}</td><td>${s.mission1 ?? '-'}</td><td>${s.quiz_mendel1 ?? '-'}</td>
      <td>${s.mission2 ?? '-'}</td><td>${s.quiz_mendel2 ?? '-'}</td><td><b>${s.final ?? '-'}</b></td><td>${calcAvg(s)}</td></tr>`).join('');
    document.getElementById('historyBodyTeacher').innerHTML = history.slice(0,100).map(h=>`
      <tr><td>${new Date(h.timestamp).toLocaleString('id-ID')}</td><td>${h.name}</td><td>${h.activity}</td><td>${h.score}</td><td>${h.correct??'-'}</td><td>${h.total??'-'}</td></tr>`).join('');
  } catch (e) { showToast('Gagal memuat data: ' + e.message, 'error'); }
}
function calcAvg(s) {
  const keys = ['pretest','mission1','quiz_mendel1','mission2','quiz_mendel2','final'];
  const vals = keys.map(k=>s[k]).filter(v=>typeof v === 'number');
  if (!vals.length) return '-';
  return Math.round(vals.reduce((a,b)=>a+b,0)/vals.length);
}
function filterTeacherTable() {
  const q = document.getElementById('teacherSearch').value.toLowerCase();
  document.querySelectorAll('#teacherTableBody tr').forEach(tr=>{ tr.style.display = tr.textContent.toLowerCase().includes(q) ? '' : 'none'; });
}
function exportToExcel() {
  const rows = [['No','Nama','Absen','Kelas','Pre-Test','Mission 1','Kuis M1','Mission 2','Kuis M2','Final','Rata-rata']];
  document.querySelectorAll('#teacherTableBody tr').forEach(tr=>{ rows.push([...tr.children].map(td=>td.textContent)); });
  const csv = rows.map(r=>r.map(c=>`"${c}"`).join(',')).join('\n');
  const blob = new Blob([`\ufeff${csv}`], { type:'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = `geneverse_scores_${Date.now()}.csv`; a.click();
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
