/* ============================================================
   GENEVERSE - questions.js (FINAL: Pre-Test = Final Evaluation)
   ============================================================ */

/* ==================== 20 SOAL UTAMA (Pre-Test & Final identik) ==================== */
const FINAL_QUESTIONS = [
  { id:'f1', level:'C1', question:'Gen terletak pada...', options:['Membran sel','Kromosom','Ribosom','Lisosom'], answer:1, pembahasan:'Gen terletak pada kromosom di dalam inti sel.' },
  { id:'f2', level:'C1', question:'Alel adalah...', options:['Bagian dari kromosom','Bentuk alternatif dari suatu gen','Sel kelamin','Hormon pertumbuhan'], answer:1, pembahasan:'Alel = bentuk alternatif gen pada lokus sama pada kromosom homolog.' },
  { id:'f3', level:'C2', question:'Individu dengan genotipe Pp disebut...', options:['Homozigot dominan','Homozigot resesif','Heterozigot','Haploid'], answer:2, pembahasan:'Pp memiliki dua alel berbeda → heterozigot.' },
  { id:'f4', level:'C2', question:'Fenotipe adalah...', options:['Susunan gen','Ciri yang dapat diamati','Jumlah kromosom','Proses pembelahan sel'], answer:1, pembahasan:'Fenotipe = ciri yang dapat diamati.' },
  { id:'f5', level:'C2', question:'Hukum Mendel I dikenal sebagai...', options:['Hukum Asortasi','Hukum Segregasi','Hukum Dominansi','Hukum Epistasis'], answer:1, pembahasan:'Hukum Mendel I = Hukum Segregasi.' },
  { id:'f6', level:'C3', question:'Pp × pp menghasilkan perbandingan fenotipe...', options:['3:1','1:1','1:2:1','9:3:3:1'], answer:1, pembahasan:'Pp × pp → 1:1.' },
  { id:'f7', level:'C3', question:'Rr × Rr menghasilkan genotipe...', options:['RR, Rr, rr','RR, rr','Rr saja','RR saja'], answer:0, pembahasan:'Rr × Rr → RR, Rr, Rr, rr.' },
  { id:'f8', level:'C3', question:'Dari Rr × Rr, kemungkinan fenotipe resesif adalah...', options:['25%','50%','75%','100%'], answer:0, pembahasan:'rr = 25%.' },
  { id:'f9', level:'C4', question:'Bunga merah (MM) × bunga putih (mm) → F1 → F1 × F1. Berapa persen F2 merah?', options:['25%','50%','75%','100%'], answer:2, pembahasan:'F1 = Mm. Mm × Mm → 75% merah.' },
  { id:'f10', level:'C4', question:'Pria keriting heterozigot (Kk) menikah dengan wanita lurus (kk). Kemungkinan anak lurus...', options:['0%','25%','50%','75%'], answer:2, pembahasan:'Kk × kk → 50% lurus.' },
  { id:'f11', level:'C2', question:'Hukum Mendel II menjelaskan tentang...', options:['Segregasi alel','Asortasi bebas','Dominansi penuh','Pindah silang'], answer:1, pembahasan:'Hukum Mendel II = Asortasi Bebas.' },
  { id:'f12', level:'C3', question:'Persilangan dihibrid memperhatikan ... sifat beda.', options:['1','2','3','4'], answer:1, pembahasan:'Dihibrid = 2 sifat beda.' },
  { id:'f13', level:'C3', question:'Individu AaBb menghasilkan gamet...', options:['AB, ab','AB, Ab, aB, ab','Aa, Bb','AABB, aabb'], answer:1, pembahasan:'AaBb → AB, Ab, aB, ab (4 gamet).' },
  { id:'f14', level:'C3', question:'RrYy × RrYy menghasilkan berapa kotak kombinasi pada tabel Punnett 4 × 4?', options:['4','8','16','32'], answer:2, pembahasan:'Tabel Punnett 4 × 4 memiliki 16 kotak kombinasi.' },
  { id:'f15', level:'C3', question:'Gamet yang dihasilkan individu RrYy...', options:['RY, ry','RY, Ry, rY, ry','RR, YY','Rr, Yy'], answer:1, pembahasan:'RrYy → RY, Ry, rY, ry.' },
  { id:'f16', level:'C3', question:'Rasio fenotipe F2 persilangan dihibrid...', options:['1:1:1:1','3:1','9:3:3:1','1:2:1'], answer:2, pembahasan:'Dihibrid F2 → 9:3:3:1.' },
  { id:'f17', level:'C4', question:'Dari RrYy × RrYy, kemungkinan biji bulat kuning (R_Y_)...', options:['1/16','3/16','9/16','16/16'], answer:2, pembahasan:'R_Y_ = 9/16.' },
  { id:'f18', level:'C4', question:'Dari 160 keturunan RrYy × RrYy, perkiraan biji bulat hijau (R_yy)...', options:['10','30','90','160'], answer:1, pembahasan:'R_yy = 3/16 × 160 = 30.' },
  { id:'f19', level:'C4', question:'Epistasis resesif menghasilkan rasio fenotipe F2 sebesar...', options:['9:3:3:1','9:3:4','12:3:1','9:7'], answer:1, pembahasan:'Epistasis resesif → 9:3:4.' },
  { id:'f20', level:'C5', question:'Interaksi gen komplementer (dua gen dominan harus hadir bersama) menghasilkan rasio fenotipe F2...', options:['9:7','15:1','12:3:1','9:3:4'], answer:0, pembahasan:'Gen komplementer → 9:7.' }
];

const PRETEST_QUESTIONS = FINAL_QUESTIONS.map(q => ({ ...q }));

const QUIZ_MENDEL1 = [
  { id:'m1q1', level:'C2', question:'Hukum Mendel I disebut juga Hukum Segregasi karena...', options:['Pengelompokan alel bebas','Pemisahan pasangan alel saat pembentukan gamet','Persilangan dua sifat beda','Pewarisan sitoplasma'], answer:1, pembahasan:'Hukum Mendel I = Segregasi.' },
  { id:'m1q2', level:'C3', question:'Pp × pp menghasilkan perbandingan fenotipe...', options:['3:1','1:1','1:3','Semua ungu'], answer:1, pembahasan:'Pp × pp → 1:1.' },
  { id:'m1q3', level:'C3', question:'Rr × Rr menghasilkan perbandingan genotipe...', options:['1 RR : 2 Rr : 1 rr','3 Rr : 1 rr','1 RR : 1 rr','2 RR : 2 rr'], answer:0, pembahasan:'Rr × Rr → 1:2:1.' },
  { id:'m1q4', level:'C4', question:'Dua tikus hitam (Hh) disilangkan. Kemungkinan anak putih...', options:['0%','25%','50%','75%'], answer:1, pembahasan:'Hh × Hh → 25% hh putih.' },
  { id:'m1q5', level:'C2', question:'Gamet individu Aa...', options:['AA, aa','A, a','Aa saja','A, a, Aa'], answer:1, pembahasan:'Aa → gamet A dan a.' }
];

const QUIZ_MENDEL2 = [
  { id:'m2q1', level:'C2', question:'Hukum Mendel II disebut Hukum Asortasi Bebas karena...', options:['Pemisahan alel','Pengelompokan bebas alel dari gen berbeda saat gamet terbentuk','Pewarisan terpaut seks','Mutasi gen'], answer:1, pembahasan:'Alel gen berbeda bergabung bebas saat gamet.' },
  { id:'m2q2', level:'C3', question:'Individu RrYy menghasilkan berapa jenis gamet?', options:['2','3','4','8'], answer:2, pembahasan:'RrYy → 4 gamet.' },
  { id:'m2q3', level:'C3', question:'RrYy × RrYy menghasilkan perbandingan fenotipe F2...', options:['1:1:1:1','3:1','9:3:3:1','1:2:1'], answer:2, pembahasan:'Dihibrid dominansi penuh → 9:3:3:1.' },
  { id:'m2q4', level:'C4', question:'Dari RrYy × RrYy, kemungkinan keturunan rrYy...', options:['1/16','2/16','3/16','4/16'], answer:1, pembahasan:'P(rr)=1/4, P(Yy)=1/2 → 2/16.' },
  { id:'m2q5', level:'C3', question:'Rasio 9:3:3:1 berlaku apabila...', options:['Gen terpaut','Dominansi penuh dan asortasi bebas','Gen letal','Ada mutasi'], answer:1, pembahasan:'Berlaku pada dominansi penuh & asortasi bebas.' }
];

const QUIZ_LIB_MENDEL1 = [
  { id:'l1q1', level:'C1', question:'Tokoh Bapak Genetika adalah...', options:['Charles Darwin','Gregor Johann Mendel','Louis Pasteur','Alexander Fleming'], answer:1, pembahasan:'Mendel = Bapak Genetika.' },
  { id:'l1q2', level:'C1', question:'Tanaman yang digunakan Mendel adalah...', options:['Padi','Kacang ercis (Pisum sativum)','Jagung','Bunga mawar'], answer:1, pembahasan:'Mendel meneliti kacang ercis.' },
  { id:'l1q3', level:'C2', question:'Pasangan alel berpisah saat pembentukan gamet merupakan bunyi...', options:['Hukum Mendel I (Segregasi)','Hukum Mendel II (Asortasi Bebas)','Teori Lamarck','Hukum Hardy-Weinberg'], answer:0, pembahasan:'Hukum Mendel I = Segregasi.' },
  { id:'l1q4', level:'C3', question:'Rr × Rr menghasilkan rasio fenotipe...', options:['1:1','3:1','9:3:3:1','1:2:1'], answer:1, pembahasan:'3 dominan : 1 resesif.' }
];

const QUIZ_LIB_MENDEL2 = [
  { id:'l2q1', level:'C2', question:'Hukum Mendel II dikenal sebagai...', options:['Segregasi','Asortasi Bebas','Dominansi','Pewarisan Sitoplasma'], answer:1, pembahasan:'Hukum Mendel II = Asortasi Bebas.' },
  { id:'l2q2', level:'C2', question:'Dihibrid memperhatikan berapa sifat beda?', options:['1','2','3','4'], answer:1, pembahasan:'Dihibrid = 2 sifat beda.' },
  { id:'l2q3', level:'C3', question:'Rasio fenotipe F2 dihibrid heterozigot penuh...', options:['1:1','3:1','9:3:3:1','1:2:1'], answer:2, pembahasan:'Dihibrid F2 = 9:3:3:1.' },
  { id:'l2q4', level:'C3', question:'Individu RrYy menghasilkan ... jenis gamet.', options:['2','3','4','8'], answer:2, pembahasan:'RrYy → 4 gamet.' }
];

window.PRETEST_QUESTIONS = PRETEST_QUESTIONS;
window.QUIZ_MENDEL1 = QUIZ_MENDEL1;
window.QUIZ_MENDEL2 = QUIZ_MENDEL2;
window.QUIZ_LIB_MENDEL1 = QUIZ_LIB_MENDEL1;
window.QUIZ_LIB_MENDEL2 = QUIZ_LIB_MENDEL2;
window.FINAL_QUESTIONS = FINAL_QUESTIONS;
