/* ============================================================
   GENEVERSE - questions.js (REVISI: + Prinsip Dasar & Penyimpangan Semu)
   ============================================================ */

/* ==================== PRE-TEST (5 soal, C1–C4) ==================== */
const PRETEST_QUESTIONS = [
  {
    id: 'pre1', level: 'C1',
    question: 'Bagian materi genetik yang membawa informasi untuk menentukan karakteristik makhluk hidup disebut...',
    options: ['Gen', 'Nukleus', 'Sitoplasma', 'Ribosom'],
    answer: 0,
    pembahasan: 'Gen adalah bagian materi genetik yang membawa informasi untuk menentukan karakteristik makhluk hidup (Sutia et al., 2025).'
  },
  {
    id: 'pre2', level: 'C2',
    question: 'Bentuk alternatif dari suatu gen yang menempati posisi atau lokus yang sama pada kromosom homolog disebut...',
    options: ['Genotipe', 'Fenotipe', 'Alel', 'Kromosom'],
    answer: 2,
    pembahasan: 'Alel adalah bentuk alternatif dari suatu gen yang menempati lokus yang sama pada kromosom homolog (Sutia et al., 2025).'
  },
  {
    id: 'pre3', level: 'C2',
    question: 'Individu yang memiliki dua alel berbeda untuk suatu gen (misalnya Bb) disebut...',
    options: ['Homozigot dominan', 'Homozigot resesif', 'Heterozigot', 'Haploid'],
    answer: 2,
    pembahasan: 'Heterozigot adalah individu yang memiliki dua alel berbeda, misalnya Bb (Sutia et al., 2025).'
  },
  {
    id: 'pre4', level: 'C3',
    question: 'Pada persilangan monohibrid antara tanaman berbunga ungu homozigot dominan (PP) dengan tanaman berbunga putih homozigot resesif (pp), keturunan F1 seluruhnya berbunga ungu. Genotipe F1 tersebut adalah...',
    options: ['PP', 'Pp', 'pp', 'P'],
    answer: 1,
    pembahasan: 'Gamet P dari induk PP bertemu gamet p dari induk pp sehingga F1 bergenotipe Pp (heterozigot) dan berfenotipe ungu (Clark et al., 2018).'
  },
  {
    id: 'pre5', level: 'C4',
    question: 'Persilangan dihibrid antara tanaman bergenotipe YyRr dengan YyRr menghasilkan keturunan F2 dengan perbandingan fenotipe 9 : 3 : 3 : 1. Rasio tersebut berlaku apabila...',
    options: [
      'Kedua gen terletak berdekatan pada kromosom yang sama',
      'Salah satu gen bersifat letal',
      'Dominansi penuh dan kedua pasangan gen mengalami asortasi bebas',
      'Terjadi mutasi pada salah satu gen'
    ],
    answer: 2,
    pembahasan: 'Rasio 9 : 3 : 3 : 1 berlaku pada persilangan dihibrid dengan dominansi penuh dan kedua pasangan gen mengalami asortasi bebas (Clark et al., 2018).'
  }
];

/* ==================== KUIS HUKUM MENDEL I (5 soal) ==================== */
const QUIZ_MENDEL1 = [
  {
    id: 'm1q1', level: 'C2',
    question: 'Hukum Mendel I disebut juga Hukum Segregasi karena menjelaskan tentang...',
    options: [
      'Pengelompokan alel secara bebas',
      'Pemisahan pasangan alel saat pembentukan gamet',
      'Persilangan dua sifat beda',
      'Pewarisan sifat sitoplasma'
    ],
    answer: 1,
    pembahasan: 'Hukum Mendel I (Hukum Segregasi) menyatakan bahwa pasangan alel berpisah saat pembentukan gamet sehingga setiap gamet hanya membawa satu alel (Singh, 2023).'
  },
  {
    id: 'm1q2', level: 'C3',
    question: 'Persilangan Pp × pp menghasilkan perbandingan fenotipe...',
    options: ['3 ungu : 1 putih', '1 ungu : 1 putih', '1 ungu : 3 putih', 'Semua ungu'],
    answer: 1,
    pembahasan: 'Pp × pp → gamet P,p × p → Pp, Pp, pp, pp → 2 Pp : 2 pp = 1 : 1.'
  },
  {
    id: 'm1q3', level: 'C3',
    question: 'Persilangan Rr × Rr menghasilkan perbandingan genotipe...',
    options: ['1 RR : 2 Rr : 1 rr', '3 Rr : 1 rr', '1 RR : 1 rr', '2 RR : 2 rr'],
    answer: 0,
    pembahasan: 'Rr × Rr menghasilkan RR, Rr, Rr, rr → 1 RR : 2 Rr : 1 rr (Clark et al., 2018).'
  },
  {
    id: 'm1q4', level: 'C4',
    question: 'Dua ekor tikus berbulu hitam (Hh) disilangkan. Jika H dominan terhadap h, kemungkinan anak tikus berbulu putih adalah...',
    options: ['0%', '25%', '50%', '75%'],
    answer: 1,
    pembahasan: 'Hh × Hh → 1 HH : 2 Hh : 1 hh. Fenotipe putih (hh) = 1/4 = 25%.'
  },
  {
    id: 'm1q5', level: 'C2',
    question: 'Gamet yang dihasilkan oleh individu dengan genotipe Aa adalah...',
    options: ['AA dan aa', 'A dan a', 'Aa saja', 'A, a, Aa'],
    answer: 1,
    pembahasan: 'Individu Aa menghasilkan dua jenis gamet, yaitu A dan a, karena alel berpisah saat meiosis (Singh, 2023).'
  }
];

/* ==================== KUIS HUKUM MENDEL II (5 soal) ==================== */
const QUIZ_MENDEL2 = [
  {
    id: 'm2q1', level: 'C2',
    question: 'Hukum Mendel II disebut juga Hukum Asortasi Bebas karena menjelaskan tentang...',
    options: [
      'Pemisahan alel saat meiosis',
      'Pengelompokan bebas alel dari gen berbeda saat pembentukan gamet',
      'Pewarisan sifat terpaut seks',
      'Mutasi gen'
    ],
    answer: 1,
    pembahasan: 'Hukum Mendel II menyatakan bahwa alel dari pasangan gen berbeda dapat bergabung secara bebas saat gamet terbentuk (Singh, 2023).'
  },
  {
    id: 'm2q2', level: 'C3',
    question: 'Individu dengan genotipe RrYy menghasilkan berapa jenis gamet?',
    options: ['2', '3', '4', '8'],
    answer: 2,
    pembahasan: 'RrYy menghasilkan 4 jenis gamet: RY, Ry, rY, ry (2² = 4).'
  },
  {
    id: 'm2q3', level: 'C3',
    question: 'Persilangan dihibrid RrYy × RrYy menghasilkan perbandingan fenotipe F2 sebesar...',
    options: ['1 : 1 : 1 : 1', '3 : 1', '9 : 3 : 3 : 1', '1 : 2 : 1'],
    answer: 2,
    pembahasan: 'Persilangan dihibrid dengan dominansi penuh menghasilkan rasio fenotipe 9 : 3 : 3 : 1 (Clark et al., 2018).'
  },
  {
    id: 'm2q4', level: 'C4',
    question: 'Dari persilangan RrYy × RrYy, kemungkinan keturunan bergenotipe rrYy adalah...',
    options: ['1/16', '2/16', '3/16', '4/16'],
    answer: 1,
    pembahasan: 'P(rr) = 1/4, P(Yy) = 1/2 → 1/4 × 1/2 = 1/8 = 2/16.'
  },
  {
    id: 'm2q5', level: 'C3',
    question: 'Rasio fenotipe 9 : 3 : 3 : 1 pada persilangan dihibrid berlaku apabila...',
    options: [
      'Kedua gen terpaut pada kromosom yang sama',
      'Dominansi penuh dan kedua gen berasortasi bebas',
      'Salah satu gen bersifat letal',
      'Terdapat mutasi pada salah satu gen'
    ],
    answer: 1,
    pembahasan: 'Rasio 9:3:3:1 berlaku pada dominansi penuh dan kedua gen berada pada kromosom berbeda (asortasi bebas).'
  }
];

/* ==================== KUIS PEMAHAMAN LIBRARY — MENDEL I ==================== */
const QUIZ_LIB_MENDEL1 = [
  {
    id: 'l1q1', level: 'C1',
    question: 'Tokoh yang dikenal sebagai Bapak Genetika adalah...',
    options: ['Charles Darwin', 'Gregor Johann Mendel', 'Louis Pasteur', 'Alexander Fleming'],
    answer: 1,
    pembahasan: 'Gregor Johann Mendel dikenal sebagai Bapak Genetika.'
  },
  {
    id: 'l1q2', level: 'C1',
    question: 'Tanaman yang digunakan Mendel dalam penelitiannya adalah...',
    options: ['Padi', 'Kacang ercis (Pisum sativum)', 'Jagung', 'Bunga mawar'],
    answer: 1,
    pembahasan: 'Mendel meneliti kacang ercis karena mudah dibudidayakan dan cepat berketurunan.'
  },
  {
    id: 'l1q3', level: 'C2',
    question: 'Pasangan alel berpisah saat pembentukan gamet merupakan bunyi...',
    options: ['Hukum Mendel I (Segregasi)', 'Hukum Mendel II (Asortasi Bebas)', 'Teori Lamarck', 'Hukum Hardy-Weinberg'],
    answer: 0,
    pembahasan: 'Hukum Mendel I = Hukum Segregasi.'
  },
  {
    id: 'l1q4', level: 'C3',
    question: 'Persilangan Rr × Rr menghasilkan rasio fenotipe...',
    options: ['1:1', '3:1', '9:3:3:1', '1:2:1'],
    answer: 1,
    pembahasan: 'Rr × Rr → 3 dominan : 1 resesif.'
  }
];

/* ==================== KUIS PEMAHAMAN LIBRARY — MENDEL II ==================== */
const QUIZ_LIB_MENDEL2 = [
  {
    id: 'l2q1', level: 'C2',
    question: 'Hukum Mendel II dikenal sebagai...',
    options: ['Hukum Segregasi', 'Hukum Asortasi Bebas', 'Hukum Dominansi', 'Hukum Pewarisan Sitoplasma'],
    answer: 1,
    pembahasan: 'Hukum Mendel II = Hukum Asortasi Bebas.'
  },
  {
    id: 'l2q2', level: 'C2',
    question: 'Persilangan dihibrid memperhatikan berapa sifat beda?',
    options: ['1', '2', '3', '4'],
    answer: 1,
    pembahasan: 'Dihibrid = 2 sifat beda.'
  },
  {
    id: 'l2q3', level: 'C3',
    question: 'Rasio fenotipe F2 pada dihibrid heterozigot penuh adalah...',
    options: ['1:1', '3:1', '9:3:3:1', '1:2:1'],
    answer: 2,
    pembahasan: 'Dihibrid F2 = 9:3:3:1.'
  },
  {
    id: 'l2q4', level: 'C3',
    question: 'Individu RrYy menghasilkan... jenis gamet.',
    options: ['2', '3', '4', '8'],
    answer: 2,
    pembahasan: 'RrYy → RY, Ry, rY, ry = 4 gamet.'
  }
];

/* ==================== FINAL EVALUATION (20 soal, C1–C5) ==================== */
const FINAL_QUESTIONS = [
  /* --- KONSEP DASAR PEWARISAN SIFAT (4 soal) --- */
  { id:'f1', level:'C1', question:'Gen terletak pada...', options:['Membran sel','Kromosom','Ribosom','Lisosom'], answer:1, pembahasan:'Gen terletak pada kromosom di dalam inti sel.' },
  { id:'f2', level:'C1', question:'Alel adalah...', options:['Bagian dari kromosom','Bentuk alternatif dari suatu gen','Sel kelamin','Hormon pertumbuhan'], answer:1, pembahasan:'Alel = bentuk alternatif gen pada lokus sama pada kromosom homolog.' },
  { id:'f3', level:'C2', question:'Individu dengan genotipe Pp disebut...', options:['Homozigot dominan','Homozigot resesif','Heterozigot','Haploid'], answer:2, pembahasan:'Pp memiliki dua alel berbeda → heterozigot.' },
  { id:'f4', level:'C2', question:'Fenotipe adalah...', options:['Susunan gen','Ciri yang dapat diamati','Jumlah kromosom','Proses pembelahan sel'], answer:1, pembahasan:'Fenotipe = ciri yang dapat diamati, hasil ekspresi genotipe dan lingkungan.' },

  /* --- HUKUM MENDEL I (3 soal) --- */
  { id:'f5', level:'C2', question:'Hukum Mendel I dikenal sebagai...', options:['Hukum Asortasi','Hukum Segregasi','Hukum Dominansi','Hukum Epistasis'], answer:1, pembahasan:'Hukum Mendel I = Hukum Segregasi.' },
  { id:'f6', level:'C3', question:'Individu AaBb menghasilkan gamet...', options:['AB, ab','AB, Ab, aB, ab','Aa, Bb','AABB, aabb'], answer:1, pembahasan:'AaBb → AB, Ab, aB, ab.' },
  { id:'f7', level:'C3', question:'Pp × pp menghasilkan perbandingan fenotipe...', options:['3:1','1:1','1:2:1','9:3:3:1'], answer:1, pembahasan:'Pp × pp → 1:1.' },

  /* --- MONOHIBRID (4 soal) --- */
  { id:'f8', level:'C3', question:'Rr × Rr menghasilkan genotipe...', options:['RR, Rr, rr','RR, rr','Rr saja','RR saja'], answer:0, pembahasan:'Rr × Rr → RR, Rr, Rr, rr.' },
  { id:'f9', level:'C3', question:'Dari Rr × Rr, kemungkinan fenotipe resesif adalah...', options:['25%','50%','75%','100%'], answer:0, pembahasan:'rr = 25%.' },
  { id:'f10', level:'C4', question:'Bunga merah (MM) × bunga putih (mm) → F1 → F1 × F1. Berapa persen F2 merah?', options:['25%','50%','75%','100%'], answer:2, pembahasan:'F1 = Mm. Mm × Mm → 3 merah : 1 putih → 75%.' },
  { id:'f11', level:'C4', question:'Pria keriting heterozigot (Kk) menikah dengan wanita lurus (kk). Kemungkinan anak lurus...', options:['0%','25%','50%','75%'], answer:2, pembahasan:'Kk × kk → 2 Kk : 2 kk → 50% lurus.' },

  /* --- HUKUM MENDEL II (3 soal) --- */
  { id:'f12', level:'C2', question:'Hukum Mendel II menjelaskan tentang...', options:['Segregasi alel','Asortasi bebas','Dominansi penuh','Pindah silang'], answer:1, pembahasan:'Hukum Mendel II = Asortasi Bebas.' },
  { id:'f13', level:'C3', question:'Persilangan dihibrid memperhatikan ... sifat beda.', options:['1','2','3','4'], answer:1, pembahasan:'Dihibrid = 2 sifat beda.' },
  { id:'f14', level:'C3', question:'RrYy × RrYy menghasilkan berapa kemungkinan kombinasi genotipe?', options:['4','8','16','32'], answer:2, pembahasan:'Punnett 4×4 = 16 kombinasi.' },

  /* --- DIHIBRID (4 soal) --- */
  { id:'f15', level:'C3', question:'Gamet yang dihasilkan individu RrYy...', options:['RY, ry','RY, Ry, rY, ry','RR, YY','Rr, Yy'], answer:1, pembahasan:'RrYy → RY, Ry, rY, ry.' },
  { id:'f16', level:'C3', question:'Rasio fenotipe F2 persilangan dihibrid...', options:['1:1:1:1','3:1','9:3:3:1','1:2:1'], answer:2, pembahasan:'Dihibrid F2 → 9:3:3:1.' },
  { id:'f17', level:'C4', question:'Dari RrYy × RrYy, kemungkinan biji bulat kuning (R_Y_)...', options:['1/16','3/16','9/16','16/16'], answer:2, pembahasan:'R_Y_ = 3/4 × 3/4 = 9/16.' },
  { id:'f18', level:'C4', question:'Dari 160 keturunan RrYy × RrYy, perkiraan biji bulat hijau (R_yy)...', options:['10','30','90','160'], answer:1, pembahasan:'R_yy = 3/16 × 160 = 30.' },

  /* --- PENYIMPANGAN SEMU HUKUM MENDEL (2 soal, C4–C5) --- */
  { id:'f19', level:'C4', question:'Epistasis resesif (misalnya warna bulu anjing Labrador) menghasilkan rasio fenotipe F2 sebesar...', options:['9 : 3 : 3 : 1','9 : 3 : 4','12 : 3 : 1','9 : 7'], answer:1, pembahasan:'Epistasis resesif menghasilkan rasio fenotipe 9 : 3 : 4 (Singh, 2023).' },
  { id:'f20', level:'C5', question:'Interaksi gen komplementer (epistasis resesif rangkap) terjadi ketika dua gen dominan harus hadir bersama agar sifat muncul. Rasio fenotipe F2 yang dihasilkan adalah...', options:['9 : 7','15 : 1','12 : 3 : 1','9 : 3 : 4'], answer:0, pembahasan:'Interaksi gen komplementer menghasilkan rasio 9 : 7 karena kedua gen dominan harus hadir bersama-sama agar pigmen terbentuk (Singh, 2023).' }
];

window.PRETEST_QUESTIONS = PRETEST_QUESTIONS;
window.QUIZ_MENDEL1 = QUIZ_MENDEL1;
window.QUIZ_MENDEL2 = QUIZ_MENDEL2;
window.QUIZ_LIB_MENDEL1 = QUIZ_LIB_MENDEL1;
window.QUIZ_LIB_MENDEL2 = QUIZ_LIB_MENDEL2;
window.FINAL_QUESTIONS = FINAL_QUESTIONS;
