/* ============================================================
   GENEVERSE - script.js (VERSI FINAL - SUDAH DIPERBAIKI)
   API_URL sudah terisi — siap dipakai!
   ============================================================ */

/* ================= KONFIGURASI ================= */
const CONFIG = {
  API_URL: 'https://script.google.com/macros/s/AKfycbyXzHWgE7i5Hs9Re9e_xSkRMmpTlWBrRWHWoT5T0OI_b-Pk6knZ4P-MTt6Me4tAPviFPA/exec',
  APP_VERSION: '1.0.0'
};

/* ================= STATE ================= */
const STATE = {
  student: null, activePage: 'home', progress: {}, badges: [], history: [],
  pretestAnswers: {}, pretestIndex: 0,
  finalAnswers: {}, finalIndex: 0,
  mission1Answers: {}, mission1Step: 0,
  mission2Answers: {}, mission2Step: 0,
  teacher: null
};

/* ================= NAVIGASI (VERSI PERBAIKAN) ================= */
function goToPage(page) {
  const mainPages = ['home','login','dashboard','teacher'];
  const subPages  = ['pretest','casefile','library','lab','mission1','mission2','report','final','reflection'];
  const isSubPage = subPages.indexOf(page) !== -1;
  const mainTarget = isSubPage ? 'dashboard' : page;

  // Sembunyikan semua page utama
  document.querySelectorAll('.page').forEach(function(p){ p.classList.remove('active'); });

  // Aktifkan page utama
  const target = document.getElementById('page-' + mainTarget);
  if (target) target.classList.add('active');

  // Sembunyikan semua content-section
  document.querySelectorAll('.content-section').forEach(function(el){ el.classList.add('hidden'); });

  // Aktifkan content-section untuk sub-page
  if (isSubPage) {
    const sec = document.getElementById('content-' + page);
    if (sec) sec.classList.remove('hidden');
  } else if (mainTarget === 'dashboard') {
    const dash = document.getElementById('content-dashboard');
    if (dash) dash.classList.remove('hidden');
  }

  STATE.activePage = page;
  window.scrollTo(0, 0);

  // Panggil render sesuai halaman
  try {
    if (page === 'login') loadRoster();
    if (page === 'dashboard') renderDashboard();
    if (page === 'pretest') renderPretest();
    if (page === 'casefile') renderCaseFile();
    if (page === 'library') renderLibrary();
    if (page === 'lab') renderLabMono();
    if (page === 'mission1') renderMission1();
    if (page === 'mission2') renderMission2();
    if (page === 'report') renderReport();
    if (page === 'final') renderFinal();
    if (page === 'reflection') renderReflection();
    if (page === 'teacher') initTeacherPage();
  } catch (err) {
    console.error('Render error:', err);
  }

  // Update judul header
  const titles = {
    dashboard:'Dashboard', pretest:'Pre-Test', casefile:'Case File',
    library:'Genetic Library', lab:'Genetic Lab', mission1:'Mission 1',
    mission2:'Mission 2', report:'Mission Report', final:'Final Evaluation',
    reflection:'Reflection & Achievement'
  };
  const titleEl = document.getElementById('pageTitle');
  if (titleEl && titles[page]) titleEl.textContent = titles[page];

  // Tutup sidebar di mobile
  const sb = document.querySelector('.sidebar');
  if (sb) sb.classList.remove('open');
}

function toggleSidebar() {
  const sb = document.querySelector('.sidebar');
  if (sb) sb.classList.toggle('open');
}

function logout() {
  if (!confirm('Yakin ingin keluar?')) return;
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
  const mt = document.getElementById('modalTitle');
  const mb = document.getElementById('modalBody');
  const md = document.getElementById('modal');
  if (mt) mt.textContent = title;
  if (mb) mb.innerHTML = bodyHtml;
  if (md) md.classList.add('show');
}

document.addEventListener('DOMContentLoaded', function() {
  const mc = document.getElementById('modalClose');
  if (mc) mc.addEventListener('click', function() {
    const md = document.getElementById('modal');
    if (md) md.classList.remove('show');
  });
});

function showHelp() {
  showModal('📖 Petunjuk Penggunaan',
    `<ol>
      <li>Pilih namamu dari daftar peserta didik.</li>
      <li>Selesaikan <b>Pre-Test</b> untuk mengetahui pengetahuan awalmu.</li>
      <li>Buka <b>Case File</b> untuk membaca kasus.</li>
      <li>Pelajari materi di <b>Genetic Library</b>.</li>
      <li>Latih pemahaman di <b>Genetic Lab</b>.</li>
      <li>Selesaikan <b>Mission 1</b> dan <b>Mission 2</b>.</li>
      <li>Tulis laporan di <b>Mission Report</b>.</li>
      <li>Kerjakan <b>Final Evaluation</b>.</li>
      <li>Isi <b>Reflection</b> dan raih badge!</li>
    </ol>`);
}

/* ================= API HELPERS ================= */
async function apiGet(params) {
  const url = new URL(CONFIG.API_URL);
  Object.keys(params).forEach(k => url.searchParams.set(k, params[k]));
  const res = await fetch(url.toString(), { method: 'GET', redirect: 'follow' });
  if (!res.ok) throw new Error('Network error: ' + res.status);
  return res.json();
}

async function apiPost(data) {
  const res = await fetch(CONFIG.API_URL, {
    method: 'POST',
    redirect: 'follow',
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
  loading.classList.remove('hidden');
  form.classList.add('hidden');
  err.classList.add('hidden');
  try {
    const res = await apiGet({ action: 'getRoster' });
    if (res.status !== 'ok') throw new Error(res.message || 'Gagal');
    const select = document.getElementById('studentSelect');
    select.innerHTML = '<option value="">-- Pilih Nama --</option>';
    res.data.forEach(s => {
      const opt = document.createElement('option');
      opt.value = s.id;
      opt.textContent = `${s.name} (Absen ${s.absen})`;
      opt.dataset.absen = s.absen;
      opt.dataset.kelas = s.kelas;
      opt.dataset.name = s.name;
      select.appendChild(opt);
    });
    select.onchange = () => {
      const opt = select.options[select.selectedIndex];
      document.getElementById('absenDisplay').value = opt.dataset.absen || '';
      document.getElementById('kelasDisplay').value = opt.dataset.kelas || '';
    };
    loading.classList.add('hidden');
    form.classList.remove('hidden');
  } catch (e) {
    console.error(e);
    loading.classList.add('hidden');
    err.classList.remove('hidden');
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
  } catch (e) {
    showToast('Gagal verifikasi: ' + e.message, 'error');
  }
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

/* ================= DASHBOARD (DESAIN LMS - TANPA EMOJI) ================= */
const ICONS = {
  clipboard: '<svg viewBox="0 0 24 24"><path d="M9 2h6a2 2 0 0 1 2 2v1h2a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2V4a2 2 0 0 1 2-2z"/><path d="M9 12h6M9 16h4"/></svg>',
  folder: '<svg viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
  book: '<svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
  flask: '<svg viewBox="0 0 24 24"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"/></svg>',
  target: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg>',
  flag: '<svg viewBox="0 0 24 24"><path d="M4 22V4a2 2 0 0 1 2-2h9l-1.5 4L15 10H6"/></svg>',
  star: '<svg viewBox="0 0 24 24"><polygon points="12 2 15.5 8.5 22.5 9.5 17.5 14.5 18.5 21.5 12 18 5.5 21.5 6.5 14.5 1.5 9.5 8.5 8.5 12 2"/></svg>',
  home: '<svg viewBox="0 0 24 24"><path d="M3 12l9-9 9 9"/><path d="M5 10v10a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V10"/></svg>',
  file: '<svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>',
  chart: '<svg viewBox="0 0 24 24"><path d="M3 3v18h18"/><rect x="7" y="12" width="3" height="6"/><rect x="12" y="8" width="3" height="10"/><rect x="17" y="5" width="3" height="13"/></svg>',
  award: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="6"/><path d="M8.5 13.5L7 22l5-3 5 3-1.5-8.5"/></svg>',
  play: '<svg viewBox="0 0 24 24"><polygon points="6 4 20 12 6 20 6 4"/></svg>'
};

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

  // ===== Kartu Statistik Atas (gaya LMS) =====
  const totalActivities = activities.length;
  const avgScore = activities
    .map(a => STATE.progress[a])
    .filter(v => typeof v === 'number');
  const avg = avgScore.length
    ? Math.round(avgScore.reduce((a,b)=>a+b,0)/avgScore.length)
    : 0;

  const statsHtml = `
    <div class="dash-stats-grid">
      <div class="dash-stat">
        <div class="dash-stat-top">
          <div class="icon-box orange">${ICONS.clipboard}</div>
          <span class="dash-stat-badge orange">${pct}%</span>
        </div>
        <div class="dash-stat-val">${done}/${totalActivities}</div>
        <div class="dash-stat-label">Aktivitas Dikerjakan</div>
        <div class="dash-stat-bar">
          <div class="dash-stat-bar-fill" style="width:${pct}%;background:#F59E0B"></div>
        </div>
      </div>

      <div class="dash-stat">
        <div class="dash-stat-top">
          <div class="icon-box green">${ICONS.chart}</div>
          <span class="dash-stat-badge green">${avg}</span>
        </div>
        <div class="dash-stat-val">${avg}</div>
        <div class="dash-stat-label">Rata-rata Nilai</div>
        <div class="dash-stat-bar">
          <div class="dash-stat-bar-fill" style="width:${avg}%;background:#10B981"></div>
        </div>
      </div>

      <div class="dash-stat">
        <div class="dash-stat-top">
          <div class="icon-box blue">${ICONS.award}</div>
          <span class="dash-stat-badge blue">${STATE.badges.length}</span>
        </div>
        <div class="dash-stat-val">${STATE.badges.length}</div>
        <div class="dash-stat-label">Badge Diperoleh</div>
      </div>

      <div class="dash-stat">
        <div class="dash-stat-top">
          <div class="icon-box purple">${ICONS.star}</div>
          <span class="dash-stat-badge purple">Detektif</span>
        </div>
        <div class="dash-stat-val">${STATE.student.kelas}</div>
        <div class="dash-stat-label">Kelas Aktif</div>
      </div>
    </div>`;

  // ===== Progress Map (tanpa emoji, ikon SVG) =====
  const mapDef = [
    { key:'pretest',      icon:ICONS.clipboard, color:'orange', label:'Pre-Test',      sub:'Tes diagnostik awal',  target:'pretest' },
    { key:'casefile',     icon:ICONS.folder,    color:'blue',   label:'Case File',     sub:'Berkas kasus',         target:'casefile' },
    { key:'library',      icon:ICONS.book,      color:'green',  label:'Library',       sub:'Materi Hukum Mendel',  target:'library' },
    { key:'lab',          icon:ICONS.flask,     color:'teal',   label:'Lab',           sub:'Simulasi Punnett',     target:'lab' },
    { key:'mission1',     icon:ICONS.target,    color:'purple', label:'Mission 1',     sub:'Monohibrid',           target:'mission1' },
    { key:'quiz_mendel1', icon:ICONS.check,     color:'green',  label:'Kuis M1',       sub:'Uji Mendel I',         target:'library' },
    { key:'mission2',     icon:ICONS.target,    color:'pink',   label:'Mission 2',     sub:'Dihibrid',             target:'mission2' },
    { key:'quiz_mendel2', icon:ICONS.check,     color:'green',  label:'Kuis M2',       sub:'Uji Mendel II',        target:'library' },
    { key:'final',        icon:ICONS.flag,      color:'red',    label:'Final Test',    sub:'20 soal evaluasi',     target:'final' },
    { key:'reflection',   icon:ICONS.star,      color:'yellow', label:'Reflection',    sub:'Refleksi & badge',     target:'reflection' }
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
        <div>
          <div class="node-label">${m.label}</div>
          <div class="node-sub">${m.sub}</div>
        </div>
        <div class="map-bar"><div class="map-bar-fill"></div></div>
      </div>`;
  }).join('');

  // ===== Badge Grid =====
  const badgeDef = [
    { key:'beginner',     icon:'award',  name:'Beginner Detective',      desc:'Menyelesaikan Pre-Test' },
    { key:'explorer',     icon:'flask',  name:'Gene Explorer',           desc:'Mission 1 ≥ 70' },
    { key:'investigator', icon:'target', name:'Genetic Investigator',    desc:'Mission 2 ≥ 70' },
    { key:'master',       icon:'star',   name:'Master Genetic Detective',desc:'Final ≥ 75' }
  ];
  document.getElementById('badgeGrid').innerHTML = badgeDef.map(b => {
    const earned = STATE.badges.includes(b.key);
    return `
      <div class="badge-card ${earned?'earned':''}">
        <div class="icon-box ${earned?'yellow':'purple'}" style="margin:0 auto 10px;">${ICONS[b.icon]}</div>
        <div class="badge-name">${b.name}</div>
        <div class="badge-desc">${b.desc}</div>
      </div>`;
  }).join('');

  // ===== Tabel Riwayat =====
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

  // Sisipkan kartu statistik di atas Peta Perjalanan
  const dashContent = document.getElementById('content-dashboard');
  const oldStats = dashContent.querySelector('.dash-stats-grid');
  if (oldStats) oldStats.remove();
  const mapTitle = dashContent.querySelector('.section-title');
  if (mapTitle) {
    mapTitle.insertAdjacentHTML('beforebegin', statsHtml);
  }
}

/* ================= PRETEST ================= */
function renderPretest() {
  const c = document.getElementById('pretestContainer');
  if (!c) return;
  if (STATE.progress.pretest !== undefined) {
    c.innerHTML = `<div class="quiz-result">
      <h2>✅ Pre-Test Selesai</h2>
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
      <button class="btn btn-outline" ${STATE.pretestIndex===0?'disabled':''} onclick="pretestPrev()">← Sebelumnya</button>
      ${STATE.pretestIndex === total-1
        ? `<button class="btn btn-primary" onclick="submitPretest()">Kirim Jawaban</button>`
        : `<button class="btn btn-primary" onclick="pretestNext()">Berikutnya →</button>`}
    </div>`;
}

function selectPretest(i) { STATE.pretestAnswers[PRETEST_QUESTIONS[STATE.pretestIndex].id] = i; renderPretestQuestion(); }
function pretestNext() { if (STATE.pretestIndex < PRETEST_QUESTIONS.length-1) { STATE.pretestIndex++; renderPretestQuestion(); } }
function pretestPrev() { if (STATE.pretestIndex > 0) { STATE.pretestIndex--; renderPretestQuestion(); } }

async function submitPretest() {
  if (Object.keys(STATE.pretestAnswers).length < PRETEST_QUESTIONS.length) {
    showToast('Masih ada soal yang belum dijawab', 'warning'); return;
  }
  try {
    const res = await apiPost({
      action: 'submitAnswers', studentId: STATE.student.id,
      activity: 'pretest', answers: STATE.pretestAnswers
    });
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
      <h3>🕵️ KASUS 1: The Mystery of Family Traits</h3>
      <p>Keluarga Pak Andi memiliki dua anak. Pak Andi berambut keriting dan istrinya berambut lurus. Keduanya memiliki genotipe heterozigot untuk sifat bentuk rambut. Rambut keriting (K) dominan terhadap rambut lurus (k).</p>
      <div class="data-genetik">
        K = rambut keriting (dominan)<br>
        k = rambut lurus (resesif)<br>
        Ayah = Kk | Ibu = Kk
      </div>
      <h4>🎯 Misi Penyelidikan</h4>
      <ul>
        <li>Tentukan kemungkinan gamet ayah dan ibu.</li>
        <li>Buat tabel persilangan (kotak Punnett).</li>
        <li>Tentukan kemungkinan genotipe anak.</li>
        <li>Tentukan perbandingan fenotipe anak.</li>
        <li>Mengapa anak dapat berambut lurus meskipun kedua orang tuanya keriting?</li>
      </ul>
      <button class="btn btn-primary" onclick="goToPage('mission1')">🔍 Mulai Penyelidikan</button>
    </div>
    <div class="case-card">
      <h3>🕵️ KASUS 2: The Secret of Two Inherited Traits</h3>
      <p>Keluarga Bu Rina meneliti dua sifat pada kacang ercis: bentuk biji dan warna biji. Tanaman berbiji bulat kuning disilangkan dengan tanaman berbiji keriput hijau. F1 heterozigot untuk kedua sifat, kemudian F1 disilangkan dengan sesamanya.</p>
      <div class="data-genetik">
        R = biji bulat (dominan) | r = keriput (resesif)<br>
        Y = biji kuning (dominan) | y = hijau (resesif)<br>
        Ayah (P) = RRYY | Ibu (P) = rryy | F1 = RrYy
      </div>
      <h4>🎯 Misi Penyelidikan</h4>
      <ul>
        <li>Tentukan jenis gamet F1.</li>
        <li>Buat tabel persilangan F1 × F1.</li>
        <li>Tentukan kombinasi genotipe keturunan F2.</li>
        <li>Tentukan empat kemungkinan fenotipe keturunan.</li>
        <li>Mengapa muncul kombinasi sifat berbeda dari induknya?</li>
      </ul>
      <button class="btn btn-primary" onclick="goToPage('mission2')">🔍 Mulai Penyelidikan</button>
    </div>`;
}

/* ================= LIBRARY ================= */
function renderLibrary() {
  const c = document.getElementById('libraryContainer');
  if (!c) return;
  c.innerHTML = `
    <div class="library-card">
      <h3>A. Percobaan Gregor Johann Mendel</h3>
      <p>Gregor Johann Mendel dikenal sebagai Bapak Genetika. Ia meneliti tanaman kacang ercis (Pisum sativum) karena mudah dibudidayakan, berumur pendek, menghasilkan banyak keturunan, dan memiliki sifat yang mudah diamati (Clark et al., 2018).</p>
      <p>Persilangan bunga ungu × putih menghasilkan F1 semuanya ungu. Ketika F1 disilangkan, sifat putih muncul kembali di F2.</p>
    </div>
    <div class="library-card">
      <h3>B. Istilah-Istilah dalam Pewarisan Sifat</h3>
      <ul>
        <li><b>Gen:</b> bagian materi genetik yang membawa informasi sifat.</li>
        <li><b>Alel:</b> bentuk alternatif gen pada lokus yang sama.</li>
        <li><b>Genotipe:</b> susunan alel (PP, Pp, pp).</li>
        <li><b>Fenotipe:</b> ciri yang tampak.</li>
        <li><b>Dominan:</b> sifat yang tampak bila ada alel dominan.</li>
        <li><b>Resesif:</b> sifat yang tampak bila dua alel resesif.</li>
        <li><b>Homozigot:</b> dua alel sama (PP/pp).</li>
        <li><b>Heterozigot:</b> dua alel berbeda (Pp).</li>
        <li><b>Parental (P):</b> induk. <b>Filial (F):</b> keturunan.</li>
        <li><b>Gamet:</b> sel kelamin yang membawa satu alel.</li>
      </ul>
    </div>
    <div class="library-card">
      <h3>C. Hukum Mendel I: Persilangan Monohibrid</h3>
      <p><b>Hukum Segregasi:</b> pasangan alel berpisah saat pembentukan gamet (Singh, 2023).</p>
      <div class="data-genetik">P: RR × rr → F1: Rr (bulat semua)<br>F1 × F1: Rr × Rr → F2: 1 RR : 2 Rr : 1 rr</div>
      <div class="punnett-wrap">
        <table class="punnett-table">
          <tr><th></th><th>R</th><th>r</th></tr>
          <tr><th>R</th><td class="gen-dominant">RR</td><td class="gen-hetero">Rr</td></tr>
          <tr><th>r</th><td class="gen-hetero">Rr</td><td class="gen-recessive">rr</td></tr>
        </table>
      </div>
      <p><b>Rasio genotipe:</b> 1 : 2 : 1 — <b>Rasio fenotipe:</b> 3 : 1</p>
      <button class="btn btn-primary" onclick="goToPage('lab')">🧪 Coba Simulasi</button>
      <button class="btn btn-outline" onclick="startQuizMendel1()">📝 Kuis Pemahaman</button>
    </div>
    <div class="library-card">
      <h3>D. Hukum Mendel II: Persilangan Dihibrid</h3>
      <p><b>Hukum Asortasi Bebas:</b> alel dari gen berbeda dapat berpasangan bebas saat gamet terbentuk (Singh, 2023).</p>
      <div class="data-genetik">P: RRYY × rryy → F1: RrYy<br>F1 × F1: RrYy × RrYy → F2: 9 : 3 : 3 : 1</div>
      <p><i>Catatan ilmiah:</i> rasio 9:3:3:1 berlaku pada dominansi penuh dan asortasi bebas.</p>
      <button class="btn btn-primary" onclick="goToPage('lab')">🧪 Coba Simulasi</button>
      <button class="btn btn-outline" onclick="startQuizMendel2()">📝 Kuis Pemahaman</button>
    </div>`;
}

function startQuizMendel1() { renderGenericQuiz('quiz_mendel1', QUIZ_MENDEL1); }
function startQuizMendel2() { renderGenericQuiz('quiz_mendel2', QUIZ_MENDEL2); }

function renderGenericQuiz(activityKey, questions) {
  const c = document.getElementById('libraryContainer');
  let answers = {};
  let idx = 0;
  function render() {
    const q = questions[idx];
    const sel = answers[q.id];
    c.innerHTML = `
      <div class="quiz-container">
        <div class="quiz-header"><span class="quiz-progress-text">Soal ${idx+1} / ${questions.length}</span></div>
        <div class="quiz-progress-bar"><div style="width:${(idx/questions.length)*100}%"></div></div>
        <div class="quiz-question">${q.question}</div>
        <div class="quiz-options">
          ${q.options.map((o,i)=>`<button class="quiz-option ${sel===i?'selected':''}" onclick="window.__sel(${i})"><span class="opt-letter">${String.fromCharCode(65+i)}.</span> ${o}</button>`).join('')}
        </div>
        <div class="quiz-nav">
          <button class="btn btn-outline" ${idx===0?'disabled':''} onclick="window.__prev()">← Sebelumnya</button>
          ${idx===questions.length-1
            ? `<button class="btn btn-primary" onclick="window.__submit()">Kirim</button>`
            : `<button class="btn btn-primary" onclick="window.__next()">Berikutnya →</button>`}
        </div>
      </div>`;
  }
  window.__sel = i => { answers[questions[idx].id] = i; render(); };
  window.__next = () => { if (idx < questions.length-1) { idx++; render(); } };
  window.__prev = () => { if (idx > 0) { idx--; render(); } };
  window.__submit = async () => {
    if (Object.keys(answers).length < questions.length) { showToast('Masih ada soal belum dijawab','warning'); return; }
    try {
      const res = await apiPost({ action:'submitAnswers', studentId: STATE.student.id, activity: activityKey, answers });
      if (res.status !== 'ok') throw new Error(res.message);
      STATE.progress[activityKey] = res.data.score;
      STATE.badges = res.data.badges || STATE.badges;
      showToast(`Selesai! Nilai: ${res.data.score}`, 'success');
      await loadStudentDashboard();
      c.innerHTML = `<div class="quiz-result">
        <h2>✅ Kuis Selesai</h2>
        <div class="score-big">${res.data.score}</div>
        <p>Jawaban benar: ${res.data.correct} / ${res.data.total}</p>
        <button class="btn btn-primary" onclick="goToPage('library')">← Kembali ke Library</button>
      </div>`;
    } catch (e) { showToast('Gagal: '+e.message,'error'); }
  };
  render();
}

/* ================= LAB ================= */
function switchLabTab(tab) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  document.getElementById('labMono').classList.toggle('hidden', tab !== 'mono');
  document.getElementById('labDi').classList.toggle('hidden', tab !== 'di');
  if (tab === 'mono') renderLabMono();
  if (tab === 'di') renderLabDi();
}

function renderLabMono() {
  const c = document.getElementById('labMono');
  if (!c) return;
  c.innerHTML = `
    <h3>🔬 Simulasi Monohibrid</h3>
    <p>Pilih genotipe kedua induk, lalu klik <b>Mulai Simulasi</b>.</p>
    <div class="lab-inputs">
      <div class="form-group"><label>Induk 1</label>
        <select id="monoP1" class="form-control"><option>RR</option><option selected>Rr</option><option>rr</option></select>
      </div>
      <div class="form-group"><label>Induk 2</label>
        <select id="monoP2" class="form-control"><option>RR</option><option selected>Rr</option><option>rr</option></select>
      </div>
    </div>
    <div class="lab-buttons">
      <button class="btn btn-primary" onclick="doMonoSim()">▶ Mulai Simulasi</button>
      <button class="btn btn-outline" onclick="renderLabMono()">🔄 Ulangi</button>
    </div>
    <div id="monoResult" class="lab-result"></div>`;
}

function doMonoSim() {
  const p1 = document.getElementById('monoP1').value;
  const p2 = document.getElementById('monoP2').value;
  const sim = GenverseSim.runMonoSimulation(p1, p2);
  const ratio = GenverseSim.countGenotypeRatio(sim.table);
  const ph = GenverseSim.countPhenotypeRatioMono(sim.table);
  const total = sim.table.length;
  document.getElementById('monoResult').innerHTML = `
    <h4>Hasil Persilangan ${p1} × ${p2}</h4>
    <p><b>Gamet Induk 1:</b> ${sim.gam1.join(', ')}</p>
    <p><b>Gamet Induk 2:</b> ${sim.gam2.join(', ')}</p>
    <h4>Kotak Punnett</h4>
    <div class="punnett-wrap">
      <table class="punnett-table">
        <tr><th></th>${sim.gam2.map(g=>`<th>${g}</th>`).join('')}</tr>
        ${sim.gam1.map(g1=>`<tr><th>${g1}</th>${sim.gam2.map(g2=>{
          const cell = sim.table.find(t=>t.gam1===g1&&t.gam2===g2);
          const cls = cell.phenotype==='Dominan'?'gen-dominant':(cell.genotype[0]===cell.genotype[1]?'gen-recessive':'gen-hetero');
          return `<td class="${cls}">${cell.genotype}</td>`;
        }).join('')}</tr>`).join('')}
      </table>
    </div>
    <h4>Rasio Genotipe</h4>
    <div class="ratio-display">
      ${Object.entries(ratio).map(([g,n])=>`<span class="ratio-chip" style="background:var(--primary)">${g}: ${n}/${total}</span>`).join('')}
    </div>
    <h4>Rasio Fenotipe</h4>
    <div class="ratio-display">
      <span class="ratio-chip" style="background:var(--success)">Dominan: ${ph.dom}/${total}</span>
      <span class="ratio-chip" style="background:var(--danger)">Resesif: ${ph.res}/${total}</span>
    </div>`;
}

function renderLabDi() {
  const c = document.getElementById('labDi');
  if (!c) return;
  c.innerHTML = `
    <h3>🧬 Simulasi Dihibrid</h3>
    <p>Pilih genotipe kedua induk (format RrYy), lalu klik <b>Mulai Simulasi</b>.</p>
    <div class="lab-inputs">
      <div class="form-group"><label>Induk 1</label>
        <select id="diP1" class="form-control"><option>RRYY</option><option>RrYy</option><option>rryy</option></select>
      </div>
      <div class="form-group"><label>Induk 2</label>
        <select id="diP2" class="form-control"><option>RRYY</option><option selected>RrYy</option><option>rryy</option></select>
      </div>
    </div>
    <div class="lab-buttons">
      <button class="btn btn-primary" onclick="doDiSim()">▶ Mulai Simulasi</button>
      <button class="btn btn-outline" onclick="renderLabDi()">🔄 Ulangi</button>
    </div>
    <div id="diResult" class="lab-result"></div>`;
}

function doDiSim() {
  const p1 = document.getElementById('diP1').value;
  const p2 = document.getElementById('diP2').value;
  const sim = GenverseSim.runDiSimulation(p1, p2);
  const phCount = {};
  sim.table.forEach(t=>{
    const shape = t.genotype[0] === t.genotype[0].toUpperCase() ? 'Bulat' : 'Keriput';
    const color = t.genotype[2] === t.genotype[2].toUpperCase() ? 'Kuning' : 'Hijau';
    const key = `${shape} ${color}`;
    phCount[key] = (phCount[key]||0)+1;
  });
  document.getElementById('diResult').innerHTML = `
    <h4>Hasil Persilangan ${p1} × ${p2}</h4>
    <p><b>Gamet Induk 1:</b> ${sim.gam1.join(', ')}</p>
    <p><b>Gamet Induk 2:</b> ${sim.gam2.join(', ')}</p>
    <h4>Kotak Punnett 4×4</h4>
    <div class="punnett-wrap">
      <table class="punnett-table">
        <tr><th></th>${sim.gam2.map(g=>`<th>${g}</th>`).join('')}</tr>
        ${sim.gam1.map(g1=>`<tr><th>${g1}</th>${sim.gam2.map(g2=>{
          const cell = sim.table.find(t=>t.gam1===g1&&t.gam2===g2);
          const shape = cell.genotype[0]===cell.genotype[0].toUpperCase();
          const color = cell.genotype[2]===cell.genotype[2].toUpperCase();
          const cls = (shape&&color)?'gen-dominant':(!shape&&!color)?'gen-recessive':'gen-hetero';
          return `<td class="${cls}">${cell.genotype}</td>`;
        }).join('')}</tr>`).join('')}
      </table>
    </div>
    <h4>Rasio Fenotipe F2</h4>
    <div class="ratio-display">
      ${Object.entries(phCount).map(([k,v])=>`<span class="ratio-chip" style="background:var(--primary)">${k}: ${v}</span>`).join('')}
    </div>
    <p><i>Catatan ilmiah:</i> Rasio 9:3:3:1 berlaku pada dominansi penuh dan asortasi bebas.</p>`;
}

/* ================= MISSIONS: GAME INTERAKTIF (3 LEVEL) ================= */

const GAME = {
  mission: 'mission1',
  level: 'easy',
  mother: '',
  trials: 0,
  offspring: [],
  solved: false,
  bestScore: 0
};

function renderMission1() { GAME.mission = 'mission1'; renderMissionGame(); }
function renderMission2() { GAME.mission = 'mission2'; renderMissionGame(); }

function renderMissionGame() {
  const cfg = window.MISSION_DATA[GAME.mission];
  const lvl = cfg.levels[GAME.level];
  const containerId = GAME.mission === 'mission1' ? 'mission1Container' : 'mission2Container';
  const c = document.getElementById(containerId);
  if (!c) return;

  if (STATE.progress[GAME.mission] !== undefined && !GAME.solved) {
    c.innerHTML = `
      <div class="mg-finish-card">
        <div class="mg-finish-icon">🏆</div>
        <h2>${cfg.title} — Selesai!</h2>
        <div class="score-big">${STATE.progress[GAME.mission]}</div>
        <p>Skor misi kamu sudah tersimpan di Google Sheets.</p>
        <div class="mg-finish-actions">
          <button class="btn btn-primary" onclick="resetMissionGame(true)">🔄 Main Lagi</button>
          <button class="btn btn-outline" onclick="goToPage('dashboard')">← Dashboard</button>
        </div>
      </div>`;
    return;
  }

  const isFixed = !!lvl.fixedMother;
  const motherOptions = lvl.allowedMother.map(g =>
    `<option value="${g}" ${GAME.mother === g ? 'selected' : ''}>${g}</option>`
  ).join('');

  c.innerHTML = `
    <div class="mg-wrap">
      <!-- Header -->
      <div class="mg-header">
        <div class="mg-title-row">
          <h3>${cfg.title}</h3>
          <span class="mg-trial-badge">🔬 Percobaan: ${GAME.trials}</span>
        </div>
        <p>${cfg.subtitle}</p>
      </div>

      <!-- Level Selector -->
      <div class="mg-levels">
        ${['easy','sedang','sulit'].map(k => `
          <button class="mg-lvl-btn ${GAME.level === k ? 'active' : ''}" onclick="setMissionLevel('${k}')">
            ${cfg.levels[k].label}
          </button>`).join('')}
      </div>
      <p class="mg-desc">${lvl.desc}</p>

      <!-- Target -->
      <div class="mg-target-bar">
        <div class="mg-target-label">🎯 Target Keturunan:</div>
        <div class="mg-target-chips">
          ${Object.entries(lvl.target).map(([k,v]) =>
            `<span class="mg-target-chip">${k}: <b>${v}</b></span>`).join('')}
        </div>
      </div>

      <!-- Layout Utama -->
      <div class="mg-layout">
        <!-- Panel Kiri: Genetika -->
        <div class="mg-left-panel">
          <div class="mg-allele-box">
            <div class="mg-box-title">🧬 Pilih Alel Ibu</div>
            ${isFixed ? `
              <div class="mg-fixed-note">Level Mudah: genotipe Ibu sudah ditentukan → <b>${lvl.fixedMother}</b></div>`
            : `
              <div class="form-group">
                <label>Genotipe Ibu</label>
                <select id="mgMotherSelect" class="form-control" onchange="GAME.mother=this.value; renderMissionGame();">
                  <option value="">-- Pilih Genotipe --</option>
                  ${motherOptions}
                </select>
              </div>`}
            ${cfg.type === 'mono' ? `
              <div class="mg-allele-hint">Alel:
                <span class="allele-chip dom">F = Furry (dominan)</span>
                <span class="allele-chip rec">f = Smooth (resesif)</span>
              </div>` : `
              <div class="mg-allele-hint">
                <span class="allele-chip dom">F = Furry</span>
                <span class="allele-chip rec">f = Smooth</span>
                <span class="allele-chip dom">H = Horns</span>
                <span class="allele-chip rec">h = No Horns</span>
              </div>`}
          </div>

          <div class="mg-char-grid">
            <div class="mg-char-card father">
              <div class="mg-char-label">👨 Ayah</div>
              <div class="mg-monster">${renderMonsterSvg(lvl.fatherGenotype)}</div>
              <div class="mg-geno">${lvl.fatherGenotype}</div>
              <div class="mg-trait-badge">${describeGenotype(lvl.fatherGenotype, cfg.type)}</div>
            </div>
            <div class="mg-char-card mother">
              <div class="mg-char-label">👩 Ibu</div>
              <div class="mg-monster">${(GAME.mother || lvl.fixedMother) ? renderMonsterSvg(GAME.mother || lvl.fixedMother) : '<div class="mg-monster-unknown">?</div>'}</div>
              <div class="mg-geno">${GAME.mother || (isFixed ? lvl.fixedMother : '?')}</div>
              <div class="mg-trait-badge">${(GAME.mother || lvl.fixedMother) ? describeGenotype(GAME.mother || lvl.fixedMother, cfg.type) : 'Belum dipilih'}</div>
            </div>
          </div>

          <button class="btn mg-run-btn" onclick="runMissionTrial()">▶ RUN TRIAL</button>
          <button class="btn btn-outline mg-reset-btn" onclick="resetMissionGame(false)">🔄 Reset Game</button>
        </div>

        <!-- Panel Kanan: Offspring -->
        <div class="mg-offspring-panel">
          <div class="mg-box-title">👶 Offspring (Keturunan)</div>
          <div id="mgOffspringGrid" class="mg-offspring-grid"></div>
          <div id="mgOffspringStats" class="mg-offspring-stats"></div>
        </div>
      </div>

      <!-- Punnett -->
      <div class="mg-punnett-panel">
        <div class="mg-box-title">📐 Punnett Square</div>
        <div id="mgPunnett" class="mg-punnett-wrap"></div>
      </div>

      <!-- Feedback & Penjelasan -->
      <div id="mgFeedback" class="mg-feedback"></div>

      <div class="mg-footer-buttons">
        <button class="btn btn-outline" onclick="showMissionHint()">💡 Petunjuk</button>
      </div>
    </div>`;

  // Auto-apply fixedMother pada level mudah
  if (isFixed) { GAME.mother = lvl.fixedMother; }

  renderOffspringPlaceholder(cfg);
  renderEmptyPunnett(cfg, lvl);
}

/* ================= LEVEL & RESET ================= */
function setMissionLevel(lvl) {
  GAME.level = lvl;
  GAME.mother = '';
  GAME.trials = 0;
  GAME.offspring = [];
  GAME.solved = false;
  renderMissionGame();
}

function resetMissionGame(isFinish) {
  if (!isFinish && GAME.trials > 0) {
    if (!confirm('Yakin ingin mereset game? Semua percobaan akan dihapus.')) return;
  }
  GAME.mother = '';
  GAME.trials = 0;
  GAME.offspring = [];
  GAME.solved = false;
  renderMissionGame();
  showToast('Game direset. Silakan coba lagi!', 'info');
}

/* ================= DESKRIPSI FENOTIPE ================= */
function describeGenotype(gen, type) {
  if (!gen) return '-';
  const furry = gen.includes('F');
  if (type === 'mono') return furry ? 'Furry' : 'Smooth';
  const horns = gen.includes('H');
  return `${furry ? 'Furry' : 'Smooth'} + ${horns ? 'Horns' : 'No Horns'}`;
}

/* ================= SVG MONSTER ================= */
function renderMonsterSvg(genotype) {
  const furry = genotype ? genotype.includes('F') : false;
  const horns = genotype ? genotype.includes('H') : false;
  const furColor = furry ? '#F97316' : '#60A5FA';
  const bodyColor = furry ? '#FB923C' : '#93C5FD';
  const spikeColor = horns ? '#FACC15' : 'transparent';
  const hornSvg = horns ? `
    <polygon points="35,25 42,5 49,25" fill="${spikeColor}" stroke="#78350F" stroke-width="2"/>
    <polygon points="71,25 78,5 85,25" fill="${spikeColor}" stroke="#78350F" stroke-width="2"/>
  ` : '';
  const furSpikes = furry ? `
    <polygon points="20,55 10,48 24,42" fill="${bodyColor}"/>
    <polygon points="100,55 110,48 96,42" fill="${bodyColor}"/>
    <polygon points="25,80 12,78 26,72" fill="${bodyColor}"/>
    <polygon points="95,80 108,78 94,72" fill="${bodyColor}"/>
  ` : '';
  return `
    <svg viewBox="0 0 120 110" class="monster-svg">
      ${furSpikes}${hornSvg}
      <ellipse cx="60" cy="70" rx="34" ry="28" fill="${bodyColor}" stroke="${furColor}" stroke-width="3"/>
      <circle cx="60" cy="42" r="24" fill="${bodyColor}" stroke="${furColor}" stroke-width="3"/>
      <circle cx="52" cy="40" r="4" fill="#1F2937"/>
      <circle cx="68" cy="40" r="4" fill="#1F2937"/>
      <circle cx="53" cy="39" r="1.5" fill="#fff"/>
      <circle cx="69" cy="39" r="1.5" fill="#fff"/>
      <path d="M54 52 Q60 58 66 52" stroke="#1F2937" stroke-width="2" fill="none" stroke-linecap="round"/>
      ${furry ? `<path d="M45 28 L50 18 L55 28 M65 28 L70 18 L75 28" stroke="${furColor}" stroke-width="2" fill="none"/>` : ''}
    </svg>`;
}

/* ================= PLACEHOLDER ================= */
function renderOffspringPlaceholder(cfg) {
  const grid = document.getElementById('mgOffspringGrid');
  const stats = document.getElementById('mgOffspringStats');
  if (!grid) return;
  const count = cfg.type === 'mono' ? 4 : 8;
  let html = '';
  for (let i = 0; i < count; i++) {
    html += `<div class="mg-offspring-card unknown"><div class="mg-monster-unknown">?</div></div>`;
  }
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
    wrap.innerHTML = `
      <div class="punnett-block blue">
        <div class="punnett-title">Punnett Square — Ayah × Ibu</div>
        <table class="punnett-table mg-table">
          <tr><th>👨\\👩</th>${gM.map(g=>`<th>${g}</th>`).join('')}</tr>
          ${gF.map(f=>`<tr><th>${f}</th>${gM.map(()=>'<td class="empty">?</td>').join('')}</tr>`).join('')}
        </table>
      </div>`;
  } else {
    const gF = MissionGame.gametesDi(lvl.fatherGenotype);
    const gM = motherGen ? MissionGame.gametesDi(motherGen) : ['?','?','?','?'];
    wrap.innerHTML = `
      <div class="punnett-block full">
        <div class="punnett-title">Punnett Square 4×4 — Ayah × Ibu</div>
        <div class="punnett-scroll">
          <table class="punnett-table mg-table">
            <tr><th>👨\\👩</th>${gM.map(g=>`<th>${g}</th>`).join('')}</tr>
            ${gF.map(f=>`<tr><th>${f}</th>${gM.map(()=>'<td class="empty">?</td>').join('')}</tr>`).join('')}
          </table>
        </div>
      </div>`;
  }
}

/* ================= RUN TRIAL ================= */
function runMissionTrial() {
  const cfg = window.MISSION_DATA[GAME.mission];
  const lvl = cfg.levels[GAME.level];
  if (!GAME.mother) {
    if (lvl.fixedMother) GAME.mother = lvl.fixedMother;
    else { showToast('Pilih genotipe Ibu terlebih dahulu!', 'warning'); return; }
  }
  GAME.trials++;

  const offspring = cfg.type === 'mono'
    ? MissionGame.crossMono(lvl.fatherGenotype, GAME.mother)
    : MissionGame.crossDi(lvl.fatherGenotype, GAME.mother);
  GAME.offspring = offspring;

  // Render offspring dengan animasi
  const grid = document.getElementById('mgOffspringGrid');
  grid.innerHTML = offspring.slice(0, 16).map((o, i) => `
    <div class="mg-offspring-card pop" style="animation-delay:${i * 40}ms" title="Genotipe: ${o.genotype}\nFenotipe: ${o.phenotype}">
      <div class="mg-offspring-monster">${renderMonsterSvg(o.genotype)}</div>
      <div class="mg-offspring-geno">${o.genotype}</div>
      <div class="mg-offspring-phen">${o.phenotype}</div>
    </div>`).join('');

  const phCount = MissionGame.countPhenotypes(offspring);
  const genoCount = MissionGame.countGenotypes(offspring);
  const total = offspring.length;
  document.getElementById('mgOffspringStats').innerHTML = Object.entries(phCount)
    .map(([k,v]) => `<span class="mg-stat-chip">${k}: <b>${v}/${total}</b></span>`).join('');

  renderFilledPunnett(cfg, lvl);

  const isCorrect = (GAME.mother === lvl.optimalMother);
  GAME.solved = isCorrect;

  const sci = lvl.scientific;
  const gametText = cfg.type === 'mono'
    ? `Gamet Ayah (${lvl.fatherGenotype}): <b>${MissionGame.gametesMono(lvl.fatherGenotype).join(', ')}</b> · Gamet Ibu (${GAME.mother}): <b>${MissionGame.gametesMono(GAME.mother).join(', ')}</b>`
    : `Gamet Ayah (${lvl.fatherGenotype}): <b>${MissionGame.gametesDi(lvl.fatherGenotype).join(', ')}</b> · Gamet Ibu (${GAME.mother}): <b>${MissionGame.gametesDi(GAME.mother).join(', ')}</b>`;

  const genoRatioText = Object.entries(genoCount).map(([g,n]) => `${g} = ${n}`).join(' | ');
  const phenRatioText = Object.entries(phCount).map(([p,n]) => `${p} = ${n}/${total}`).join(' | ');

  const fb = document.getElementById('mgFeedback');
  fb.innerHTML = `
    <div class="mg-feedback-box ${isCorrect ? 'success' : 'warn'}">
      <div class="mg-feedback-header">
        <span class="mg-fb-icon">${isCorrect ? '✅' : '💡'}</span>
        <h4>${isCorrect ? 'Benar! Ini Penjelasan Ilmiahnya:' : 'Belum Optimal — Pelajari Penjelasannya:'}</h4>
      </div>

      <div class="mg-explain-grid">
        <div class="mg-explain-section">
          <div class="mg-explain-title">1️⃣ Pembentukan Gamet</div>
          <div>${gametText}</div>
        </div>
        <div class="mg-explain-section">
          <div class="mg-explain-title">2️⃣ Hasil Persilangan</div>
          <div><b>Genotipe:</b> ${genoRatioText}</div>
          <div><b>Fenotipe:</b> ${phenRatioText}</div>
        </div>
        <div class="mg-explain-section">
          <div class="mg-explain-title">3️⃣ Dasar Hukum</div>
          <div><b>${sci.law}</b></div>
          <div>${sci.mechanism}</div>
        </div>
        <div class="mg-explain-section">
          <div class="mg-explain-title">4️⃣ Rasio Teoretis</div>
          <div>${sci.ratio}</div>
        </div>
        <div class="mg-explain-section conclusion">
          <div class="mg-explain-title">5️⃣ Kesimpulan Ilmiah</div>
          <div>${sci.conclusion}</div>
        </div>
        <div class="mg-explain-section refs">
          <div class="mg-explain-title">📚 Referensi</div>
          <div><i>${sci.refs}</i></div>
        </div>
      </div>

      ${isCorrect
        ? `<div class="mg-success-banner">🎉 Skor 100 tersimpan otomatis di Google Sheets!</div>`
        : `<div class="mg-hint-banner">💡 Petunjuk: ${lvl.hint}</div>`}
    </div>`;

  if (isCorrect) submitMissionScore();
}

/* ================= PUNNETT TERISI ================= */
function renderFilledPunnett(cfg, lvl) {
  const wrap = document.getElementById('mgPunnett');
  if (!wrap) return;

  if (cfg.type === 'mono') {
    const gF = MissionGame.gametesMono(lvl.fatherGenotype);
    const gM = MissionGame.gametesMono(GAME.mother);
    wrap.innerHTML = `
      <div class="punnett-block blue">
        <div class="punnett-title">Punnett Square — ${lvl.fatherGenotype} × ${GAME.mother}</div>
        <table class="punnett-table mg-table">
          <tr><th>👨\\👩</th>${gM.map(g=>`<th>${g}</th>`).join('')}</tr>
          ${gF.map(f=>`<tr><th>${f}</th>${gM.map(m=>{
            const pair = [f,m].sort().join('');
            const cls = pair.includes('F') ? 'cell-dom' : 'cell-rec';
            return `<td class="${cls}">${pair}</td>`;
          }).join('')}</tr>`).join('')}
        </table>
      </div>`;
  } else {
    const gF = MissionGame.gametesDi(lvl.fatherGenotype);
    const gM = MissionGame.gametesDi(GAME.mother);
    let rows = '';
    gF.forEach(f => {
      rows += `<tr><th>${f}</th>`;
      gM.forEach(m => {
        const g1 = [f[0], m[0]].sort().join('');
        const g2 = [f[1], m[1]].sort().join('');
        const genotype = g1 + g2;
        const furry = g1.includes('F');
        const horns = g2.includes('H');
        const cls = furry && horns ? 'cell-dom' : (!furry && !horns ? 'cell-rec' : 'cell-hetero');
        rows += `<td class="${cls}">${genotype}</td>`;
      });
      rows += '</tr>';
    });
    wrap.innerHTML = `
      <div class="punnett-block full">
        <div class="punnett-title">Punnett Square 4×4 — ${lvl.fatherGenotype} × ${GAME.mother}</div>
        <div class="punnett-scroll">
          <table class="punnett-table mg-table">
            <tr><th>👨\\👩</th>${gM.map(g=>`<th>${g}</th>`).join('')}</tr>
            ${rows}
          </table>
        </div>
      </div>`;
  }
}

/* ================= HINT & SUBMIT ================= */
function showMissionHint() {
  const cfg = window.MISSION_DATA[GAME.mission];
  const lvl = cfg.levels[GAME.level];
  showModal('💡 Petunjuk', `<p>${lvl.hint}</p><p><b>Aturan:</b> ${lvl.scientific.ratio}</p>`);
}

async function submitMissionScore() {
  try {
    const res = await apiPost({
      action: 'submitAnswers',
      studentId: STATE.student.id,
      activity: GAME.mission,
      answers: { correct: 1, total: 1 }
    });
    if (res.status === 'ok') {
      STATE.progress[GAME.mission] = 100;
      STATE.badges = res.data.badges || STATE.badges;
      showToast(`${GAME.mission === 'mission1' ? 'Mission 1' : 'Mission 2'} berhasil! Skor 100`, 'success');
      await loadStudentDashboard();
    }
  } catch (e) { console.warn('Gagal submit skor misi:', e.message); }
}

/* ================= REPORT ================= */
function renderReport() {
  const c = document.getElementById('reportContainer');
  if (!c) return;
  c.innerHTML = `
    <div class="case-card">
      <h3>📊 Laporan Penyelidikan</h3>
      <p>Isi laporan berikut berdasarkan hasil penyelidikanmu. Laporan ini tidak dikirim ke Google Sheets.</p>
      <div class="report-form">
        <div class="form-group"><label>Judul Kasus</label><input class="form-control" id="repJudul" placeholder="Contoh: The Mystery of Family Traits"/></div>
        <div class="form-group"><label>Identifikasi Masalah</label><textarea id="repMasalah"></textarea></div>
        <div class="form-group"><label>Hasil Analisis Persilangan</label><textarea id="repAnalisis"></textarea></div>
        <div class="form-group"><label>Hasil Simulasi</label><textarea id="repSimulasi"></textarea></div>
        <div class="form-group"><label>Kesimpulan</label><textarea id="repKesimpulan"></textarea></div>
        <button class="btn btn-primary" onclick="saveReport()">💾 Simpan Laporan</button>
      </div>
    </div>`;
  const saved = JSON.parse(localStorage.getItem('geneverse_report') || '{}');
  Object.keys(saved).forEach(k => {
    const el = document.getElementById('rep' + k);
    if (el) el.value = saved[k];
  });
}

function saveReport() {
  const data = {
    Judul: document.getElementById('repJudul').value,
    Masalah: document.getElementById('repMasalah').value,
    Analisis: document.getElementById('repAnalisis').value,
    Simulasi: document.getElementById('repSimulasi').value,
    Kesimpulan: document.getElementById('repKesimpulan').value
  };
  localStorage.setItem('geneverse_report', JSON.stringify(data));
  showToast('Laporan tersimpan lokal', 'success');
}

/* ================= FINAL ================= */
function renderFinal() {
  const c = document.getElementById('finalContainer');
  if (!c) return;
  if (STATE.progress.final !== undefined) {
    c.innerHTML = `<div class="quiz-result">
      <h2>✅ Final Evaluation Selesai</h2>
      <div class="score-big">${STATE.progress.final}</div>
      <button class="btn btn-primary" onclick="startFinal()">Ulangi Final</button>
      <button class="btn btn-outline" onclick="goToPage('dashboard')">← Dashboard</button>
    </div>`;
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
    <div class="quiz-header">
      <span class="quiz-progress-text">Soal ${STATE.finalIndex+1} / ${total}</span>
      <span style="font-size:.8rem;color:var(--text-light)">Level: ${q.level}</span>
    </div>
    <div class="quiz-progress-bar"><div style="width:${(STATE.finalIndex/total)*100}%"></div></div>
    <div class="quiz-question">${q.question}</div>
    <div class="quiz-options">
      ${q.options.map((o,i)=>`<button class="quiz-option ${sel===i?'selected':''}" onclick="selectFinal(${i})"><span class="opt-letter">${String.fromCharCode(65+i)}.</span> ${o}</button>`).join('')}
    </div>
    <div class="quiz-nav">
      <button class="btn btn-outline" ${STATE.finalIndex===0?'disabled':''} onclick="finalPrev()">← Sebelumnya</button>
      ${STATE.finalIndex===total-1
        ? `<button class="btn btn-primary" onclick="submitFinal()">Kirim Jawaban</button>`
        : `<button class="btn btn-primary" onclick="finalNext()">Berikutnya →</button>`}
    </div>`;
}

function selectFinal(i) { STATE.finalAnswers[FINAL_QUESTIONS[STATE.finalIndex].id] = i; renderFinalQuestion(); }
function finalNext() { if (STATE.finalIndex < FINAL_QUESTIONS.length-1) { STATE.finalIndex++; renderFinalQuestion(); } }
function finalPrev() { if (STATE.finalIndex > 0) { STATE.finalIndex--; renderFinalQuestion(); } }

async function submitFinal() {
  if (Object.keys(STATE.finalAnswers).length < FINAL_QUESTIONS.length) {
    showToast('Masih ada soal belum dijawab', 'warning'); return;
  }
  try {
    const res = await apiPost({
      action: 'submitAnswers', studentId: STATE.student.id,
      activity: 'final', answers: STATE.finalAnswers
    });
    if (res.status !== 'ok') throw new Error(res.message);
    STATE.progress.final = res.data.score;
    STATE.badges = res.data.badges || STATE.badges;
    showToast(`Final selesai! Nilai: ${res.data.score}`, 'success');
    await loadStudentDashboard();
    renderFinal();
  } catch (e) { showToast('Gagal: '+e.message, 'error'); }
}

/* ================= REFLECTION ================= */
function renderReflection() {
  const c = document.getElementById('reflectionContainer');
  if (!c) return;
  c.innerHTML = `
    <div class="case-card">
      <h3>⭐ Refleksi Pembelajaran</h3>
      <div class="report-form">
        <div class="form-group"><label>Apa pengetahuan baru yang kamu peroleh?</label><textarea id="ref1"></textarea></div>
        <div class="form-group"><label>Bagian materi apa yang paling mudah dipahami?</label><textarea id="ref2"></textarea></div>
        <div class="form-group"><label>Bagian materi apa yang masih sulit dipahami?</label><textarea id="ref3"></textarea></div>
        <div class="form-group"><label>Bagaimana simulasi GENEVERSE membantumu?</label><textarea id="ref4"></textarea></div>
        <button class="btn btn-primary" onclick="saveReflection()">💾 Simpan Refleksi</button>
      </div>
    </div>
    <div class="case-card">
      <h3>🏅 Badge yang Kamu Raih</h3>
      <div id="reflectionBadges" class="badge-grid"></div>
    </div>`;
  const saved = JSON.parse(localStorage.getItem('geneverse_reflection') || '{}');
  ['ref1','ref2','ref3','ref4'].forEach(k=>{ if(saved[k]) document.getElementById(k).value = saved[k]; });
  const badgeDef = [
    { key:'beginner', icon:'🕵️', name:'Beginner Detective' },
    { key:'explorer', icon:'🧬', name:'Gene Explorer' },
    { key:'investigator', icon:'🔬', name:'Genetic Investigator' },
    { key:'master', icon:'🏆', name:'Master Genetic Detective' }
  ];
  document.getElementById('reflectionBadges').innerHTML = badgeDef.map(b=>`
    <div class="badge-card ${STATE.badges.includes(b.key)?'earned':''}">
      <div class="badge-icon">${b.icon}</div>
      <div class="badge-name">${b.name}</div>
    </div>`).join('');
}

function saveReflection() {
  const data = {
    ref1: document.getElementById('ref1').value,
    ref2: document.getElementById('ref2').value,
    ref3: document.getElementById('ref3').value,
    ref4: document.getElementById('ref4').value
  };
  localStorage.setItem('geneverse_reflection', JSON.stringify(data));
  showToast('Refleksi tersimpan', 'success');
}

/* ================= TEACHER ================= */
function initTeacherPage() {
  const saved = sessionStorage.getItem('geneverse_teacher');
  if (saved) {
    STATE.teacher = JSON.parse(saved);
    showTeacherPanel();
  }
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
    const tb = document.getElementById('teacherTableBody');
    tb.innerHTML = scores.map((s,i)=>`
      <tr>
        <td>${i+1}</td><td>${s.name}</td><td>${s.absen}</td><td>${s.kelas}</td>
        <td>${s.pretest ?? '-'}</td><td>${s.mission1 ?? '-'}</td><td>${s.quiz_mendel1 ?? '-'}</td>
        <td>${s.mission2 ?? '-'}</td><td>${s.quiz_mendel2 ?? '-'}</td><td><b>${s.final ?? '-'}</b></td>
        <td>${calcAvg(s)}</td>
      </tr>`).join('');
    const ht = document.getElementById('historyBodyTeacher');
    ht.innerHTML = history.slice(0,100).map(h=>`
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
  document.querySelectorAll('#teacherTableBody tr').forEach(tr=>{
    tr.style.display = tr.textContent.toLowerCase().includes(q) ? '' : 'none';
  });
}

function exportToExcel() {
  const rows = [['No','Nama','Absen','Kelas','Pre-Test','Mission 1','Kuis M1','Mission 2','Kuis M2','Final','Rata-rata']];
  document.querySelectorAll('#teacherTableBody tr').forEach(tr=>{
    rows.push([...tr.children].map(td=>td.textContent));
  });
  const csv = rows.map(r=>r.map(c=>`"${c}"`).join(',')).join('\n');
  const blob = new Blob([`\ufeff${csv}`], { type:'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = `geneverse_scores_${Date.now()}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

/* ================= INIT ================= */
document.addEventListener('DOMContentLoaded', function() {
  setTimeout(function(){
    var lo = document.getElementById('loadingOverlay');
    if (lo) lo.classList.add('hide');
  }, 600);

  // Restore session siswa
  var saved = localStorage.getItem('geneverse_student');
  if (saved) {
    try {
      STATE.student = JSON.parse(saved);
      loadStudentDashboard().then(function(){ goToPage('dashboard'); });
    } catch(e) { goToPage('home'); }
  } else {
    goToPage('home');
  }

  // Navigasi sidebar
  document.querySelectorAll('.nav-item').forEach(function(item){
    item.addEventListener('click', function(){
      document.querySelectorAll('.nav-item').forEach(function(n){ n.classList.remove('active'); });
      item.classList.add('active');
      goToPage(item.dataset.page);
      var sb = document.querySelector('.sidebar');
      if (sb) sb.classList.remove('open');
    });
  });

  // Klik logo 5x → akses guru
  var clickCount = 0;
  var logo = document.querySelector('.logo-icon');
  if (logo) {
    logo.addEventListener('click', function(){
      clickCount++;
      if (clickCount >= 5) { goToPage('teacher'); clickCount = 0; }
    });
  }
});
