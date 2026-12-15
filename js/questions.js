const PRETEST_QUESTIONS = [
  { id:'pre1', level:'C1', question:'Sifat yang diturunkan dari orang tua kepada anaknya melalui gen disebut...', options:['Sifat lingkungan','Sifat keturunan','Sifat adaptasi','Sifat mutasi'], answer:1, pembahasan:'Sifat keturunan (hereditas) diwariskan melalui gen pada kromosom.' },
  { id:'pre2', level:'C2', question:'Anak dalam satu keluarga dapat memiliki bentuk rambut berbeda meskipun orang tuanya sama. Penyebab utama adalah...', options:['Anak meniru lingkungan','Kombinasi gen dari kedua orang tua berbeda pada setiap anak','Anak mengalami perubahan gen setelah lahir','Orang tua tidak mewariskan gen'], answer:1, pembahasan:'Kombinasi gen berbeda dari ayah dan ibu memungkinkan variasi ciri fisik antar saudara.' },
  { id:'pre3', level:'C1', question:'Bagian materi genetik yang membawa informasi suatu sifat dan terletak pada kromosom disebut...', options:['Gen','Nukleus','Sitoplasma','Ribosom'], answer:0, pembahasan:'Gen adalah unit materi genetik yang membawa informasi sifat.' },
  { id:'pre4', level:'C3', question:'Seorang anak memiliki golongan darah sama dengan ayahnya tetapi berbeda dengan ibunya. Kesimpulan yang tepat...', options:['Anak hanya mewarisi sifat dari ayah','Anak mewarisi gen dari ayah dan ibu, namun ekspresinya dapat menyerupai salah satu orang tua','Anak tidak mewarisi sifat dari ibu','Golongan darah tidak diturunkan secara genetik'], answer:1, pembahasan:'Anak mewarisi gen dari kedua orang tua, tetapi kombinasi alel tertentu dapat menghasilkan fenotipe yang menyerupai salah satu orang tua.' },
  { id:'pre5', level:'C4', question:'Kedua orang tua berambut lurus, namun salah satu anaknya berambut keriting. Analisis yang tepat...', options:['Anak tersebut bukan anak kandung','Kedua orang tua mungkin membawa alel keriting (heterozigot) sehingga anak dapat mewarisi dua alel keriting','Sifat keriting berasal dari lingkungan','Peristiwa tersebut tidak mungkin terjadi'], answer:1, pembahasan:'Jika lurus dominan (LL/Ll) dan keriting resesif (ll), orang tua Ll bisa menghasilkan anak ll (keriting).' }
];

/* KUIS MENDEL 1 (dari menu Kuis M1 di dashboard) */
const QUIZ_MENDEL1 = [
  { id:'m1q1', level:'C2', question:'Hukum Mendel I disebut juga Hukum Segregasi karena menjelaskan tentang...', options:['Pengelompokan alel secara bebas','Pemisahan pasangan alel saat pembentukan gamet','Persilangan dua sifat beda','Pewarisan sifat sitoplasma'], answer:1, pembahasan:'Hukum Mendel I (Segregasi): pasangan alel berpisah saat pembentukan gamet.' },
  { id:'m1q2', level:'C3', question:'Persilangan Pp × pp menghasilkan perbandingan fenotipe...', options:['3 ungu : 1 putih','1 ungu : 1 putih','1 ungu : 3 putih','Semua ungu'], answer:1, pembahasan:'Pp × pp → 2 Pp : 2 pp = 1 : 1.' },
  { id:'m1q3', level:'C3', question:'Persilangan Rr × Rr menghasilkan perbandingan genotipe...', options:['1 RR : 2 Rr : 1 rr','3 Rr : 1 rr','1 RR : 1 rr','2 RR : 2 rr'], answer:0, pembahasan:'Rr × Rr → RR, Rr, Rr, rr → 1:2:1.' },
  { id:'m1q4', level:'C4', question:'Dua tikus berbulu hitam (Hh) disilangkan. Jika H dominan, kemungkinan anak berbulu putih...', options:['0%','25%','50%','75%'], answer:1, pembahasan:'Hh × Hh → 1 HH : 2 Hh : 1 hh. Putih (hh) = 25%.' },
  { id:'m1q5', level:'C2', question:'Gamet yang dihasilkan individu Aa adalah...', options:['AA dan aa','A dan a','Aa saja','A, a, Aa'], answer:1, pembahasan:'Individu Aa menghasilkan gamet A dan a.' }
];

/* KUIS MENDEL 2 (dari menu Kuis M2 di dashboard) */
const QUIZ_MENDEL2 = [
  { id:'m2q1', level:'C2', question:'Hukum Mendel II disebut juga Hukum Asortasi Bebas karena...', options:['Pemisahan alel saat meiosis','Pengelompokan bebas alel dari gen berbeda saat pembentukan gamet','Pewarisan sifat terpaut seks','Mutasi gen'], answer:1, pembahasan:'Hukum Mendel II: alel dari gen berbeda berpasangan bebas saat gamet terbentuk.' },
  { id:'m2q2', level:'C3', question:'Individu RrYy menghasilkan berapa jenis gamet?', options:['2','3','4','8'], answer:2, pembahasan:'RrYy menghasilkan 4 gamet: RY, Ry, rY, ry.' },
  { id:'m2q3', level:'C3', question:'Persilangan RrYy × RrYy menghasilkan perbandingan fenotipe F2...', options:['1:1:1:1','3:1','9:3:3:1','1:2:1'], answer:2, pembahasan:'Dihibrid dengan dominansi penuh → 9:3:3:1.' },
  { id:'m2q4', level:'C4', question:'Dari RrYy × RrYy, kemungkinan keturunan rrYy adalah...', options:['1/16','2/16','3/16','4/16'], answer:1, pembahasan:'P(rr)=1/4, P(Yy)=1/2 → 1/8 = 2/16.' },
  { id:'m2q5', level:'C3', question:'Rasio 9:3:3:1 berlaku apabila...', options:['Kedua gen terpaut','Dominansi penuh dan kedua gen berasortasi bebas','Salah satu gen letal','Ada mutasi'], answer:1, pembahasan:'Berlaku pada dominansi penuh dan asortasi bebas.' }
];

/* KUIS PEMAHAMAN LIBRARY - MENDEL I (berbeda, singkat, langsung saat membaca) */
const QUIZ_LIB_MENDEL1 = [
  { id:'l1q1', level:'C1', question:'Tokoh yang dikenal sebagai Bapak Genetika adalah...', options:['Charles Darwin','Gregor Johann Mendel','Louis Pasteur','Alexander Fleming'], answer:1, pembahasan:'Gregor Johann Mendel adalah Bapak Genetika.' },
  { id:'l1q2', level:'C1', question:'Tanaman yang digunakan Mendel dalam penelitiannya adalah...', options:['Padi','Kacang ercis (Pisum sativum)','Jagung','Bunga mawar'], answer:1, pembahasan:'Mendel meneliti kacang ercis karena mudah dibudidayakan dan cepat berketurunan.' },
  { id:'l1q3', level:'C2', question:'Pasangan alel berpisah saat pembentukan gamet merupakan bunyi...', options:['Hukum Mendel I (Segregasi)','Hukum Mendel II (Asortasi Bebas)','Teori Lamarck','Hukum Hardy-Weinberg'], answer:0, pembahasan:'Hukum Mendel I = Hukum Segregasi.' },
  { id:'l1q4', level:'C3', question:'Persilangan Rr × Rr menghasilkan rasio fenotipe...', options:['1:1','3:1','9:3:3:1','1:2:1'], answer:1, pembahasan:'Rr × Rr → 3 dominan : 1 resesif.' }
];

/* KUIS PEMAHAMAN LIBRARY - MENDEL II */
const QUIZ_LIB_MENDEL2 = [
  { id:'l2q1', level:'C2', question:'Hukum Mendel II dikenal sebagai...', options:['Hukum Segregasi','Hukum Asortasi Bebas','Hukum Dominansi','Hukum Pewarisan Sitoplasma'], answer:1, pembahasan:'Hukum Mendel II = Hukum Asortasi Bebas.' },
  { id:'l2q2', level:'C2', question:'Persilangan dihibrid memperhatikan berapa sifat beda?', options:['1','2','3','4'], answer:1, pembahasan:'Dihibrid = 2 sifat beda.' },
  { id:'l2q3', level:'C3', question:'Rasio fenotipe F2 pada dihibrid heterozigot penuh adalah...', options:['1:1','3:1','9:3:3:1','1:2:1'], answer:2, pembahasan:'Dihibrid F2 = 9:3:3:1.' },
  { id:'l2q4', level:'C3', question:'Individu RrYy menghasilkan... jenis gamet.', options:['2','3','4','8'], answer:2, pembahasan:'RrYy → RY, Ry, rY, ry = 4 gamet.' }
];

const FINAL_QUESTIONS = [
  { id:'f1', level:'C1', question:'Gen terletak pada...', options:['Membran sel','Kromosom','Ribosom','Lisosom'], answer:1, pembahasan:'Gen terletak pada kromosom di inti sel.' },
  { id:'f2', level:'C1', question:'Alel adalah...', options:['Bagian dari kromosom','Bentuk alternatif dari suatu gen','Sel kelamin','Hormon pertumbuhan'], answer:1, pembahasan:'Alel = bentuk alternatif gen pada lokus sama.' },
  { id:'f3', level:'C2', question:'Individu dengan genotipe Pp disebut...', options:['Homozigot dominan','Homozigot resesif','Heterozigot','Haploid'], answer:2, pembahasan:'Pp memiliki dua alel berbeda → heterozigot.' },
  { id:'f4', level:'C2', question:'Fenotipe adalah...', options:['Susunan gen','Ciri yang dapat diamati','Jumlah kromosom','Proses pembelahan sel'], answer:1, pembahasan:'Fenotipe = ciri yang dapat diamati.' },
  { id:'f5', level:'C2', question:'Hukum Mendel I dikenal sebagai...', options:['Hukum Asortasi','Hukum Segregasi','Hukum Dominansi','Hukum Epistasis'], answer:1, pembahasan:'Hukum Mendel I = Hukum Segregasi.' },
  { id:'f6', level:'C3', question:'Individu AaBb menghasilkan gamet...', options:['AB, ab','AB, Ab, aB, ab','Aa, Bb','AABB, aabb'], answer:1, pembahasan:'AaBb → AB, Ab, aB, ab.' },
  { id:'f7', level:'C3', question:'Pp × pp menghasilkan perbandingan fenotipe...', options:['3:1','1:1','1:2:1','9:3:3:1'], answer:1, pembahasan:'Pp × pp → 1:1.' },
  { id:'f8', level:'C3', question:'Rr × Rr menghasilkan genotipe...', options:['RR, Rr, rr','RR, rr','Rr saja','RR saja'], answer:0, pembahasan:'Rr × Rr → RR, Rr, Rr, rr.' },
  { id:'f9', level:'C3', question:'Dari Rr × Rr, kemungkinan fenotipe resesif adalah...', options:['25%','50%','75%','100%'], answer:0, pembahasan:'rr = 25%.' },
  { id:'f10', level:'C4', question:'Bunga merah (MM) × bunga putih (mm) → F1 → F1 × F1. Berapa persen F2 merah?', options:['25%','50%','75%','100%'], answer:2, pembahasan:'F1 = Mm. Mm × Mm → 3 merah : 1 putih → 75%.' },
  { id:'f11', level:'C4', question:'Pria keriting heterozigot (Kk) menikah dengan wanita lurus (kk). Kemungkinan anak lurus...', options:['0%','25%','50%','75%'], answer:2, pembahasan:'Kk × kk → 2 Kk : 2 kk → 50% lurus.' },
  { id:'f12', level:'C2', question:'Hukum Mendel II menjelaskan tentang...', options:['Segregasi alel','Asortasi bebas','Dominansi penuh','Pindah silang'], answer:1, pembahasan:'Hukum Mendel II = Asortasi Bebas.' },
  { id:'f13', level:'C3', question:'Persilangan dihibrid memperhatikan ... sifat beda.', options:['1','2','3','4'], answer:1, pembahasan:'Dihibrid = 2 sifat beda.' },
  { id:'f14', level:'C3', question:'RrYy × RrYy menghasilkan berapa kemungkinan kombinasi genotipe?', options:['4','8','16','32'], answer:2, pembahasan:'Punnett 4×4 = 16 kombinasi.' },
  { id:'f15', level:'C3', question:'Gamet yang dihasilkan individu RrYy...', options:['RY, ry','RY, Ry, rY, ry','RR, YY','Rr, Yy'], answer:1, pembahasan:'RrYy → RY, Ry, rY, ry.' },
  { id:'f16', level:'C3', question:'Rasio fenotipe F2 persilangan dihibrid...', options:['1:1:1:1','3:1','9:3:3:1','1:2:1'], answer:2, pembahasan:'Dihibrid F2 → 9:3:3:1.' },
  { id:'f17', level:'C4', question:'Dari RrYy × RrYy, kemungkinan biji bulat kuning (R_Y_)...', options:['1/16','3/16','9/16','16/16'], answer:2, pembahasan:'R_Y_ = 3/4 × 3/4 = 9/16.' },
  { id:'f18', level:'C4', question:'Dari RrYy × RrYy, kemungkinan biji keriput hijau (rryy)...', options:['1/16','2/16','3/16','9/16'], answer:0, pembahasan:'rryy = 1/4 × 1/4 = 1/16.' },
  { id:'f19', level:'C4', question:'Dari 160 keturunan RrYy × RrYy, perkiraan biji bulat hijau (R_yy)...', options:['10','30','90','160'], answer:1, pembahasan:'R_yy = 3/16 × 160 = 30.' },
  { id:'f20', level:'C4', question:'Persilangan dihibrid tidak mengikuti rasio 9:3:3:1 dapat terjadi jika...', options:['Gen mengalami tautan','Alel bersifat letal','Dominansi tidak penuh','Semua benar'], answer:3, pembahasan:'Tautan gen, alel letal, dan dominansi tidak penuh dapat mengubah rasio dihibrid.' }
];

window.PRETEST_QUESTIONS = PRETEST_QUESTIONS;
window.QUIZ_MENDEL1 = QUIZ_MENDEL1;
window.QUIZ_MENDEL2 = QUIZ_MENDEL2;
window.QUIZ_LIB_MENDEL1 = QUIZ_LIB_MENDEL1;
window.QUIZ_LIB_MENDEL2 = QUIZ_LIB_MENDEL2;
window.FINAL_QUESTIONS = FINAL_QUESTIONS;
