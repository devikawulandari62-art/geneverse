/* ============================================================
   GENEVERSE - missions.js (Mission 1 & 2)
   ============================================================ */

const MISSION_1_STEPS = [
  { step:1, question:'Sifat rambut keriting (K) bersifat dominan terhadap rambut lurus (k). Sifat dominan adalah...', type:'text', correct:['keriting','K','rambut keriting'], hint:'Perhatikan huruf kapital yang menandakan sifat dominan.', pembahasan:'Sifat dominan adalah rambut keriting (K), resesif adalah rambut lurus (k).' },
  { step:2, question:'Ayah dan Ibu sama-sama heterozigot. Genotipe mereka adalah...', type:'text', correct:['Kk','Kk x Kk','heterozigot'], hint:'Heterozigot = dua alel berbeda.', pembahasan:'Kedua orang tua bergenotipe Kk (heterozigot).' },
  { step:3, question:'Gamet yang dihasilkan oleh individu Kk adalah...', type:'text', correct:['K dan k','K, k','Kk'], hint:'Setiap gamet hanya membawa satu alel.', pembahasan:'Kk menghasilkan dua gamet: K dan k.' },
  { step:4, question:'Pada kotak Punnett Kk × Kk, berapa banyak keturunan bergenotipe kk?', type:'text', correct:['1','satu'], hint:'Isi Punnett 2×2: KK, Kk, Kk, kk.', pembahasan:'Dari 4 kotak, hanya 1 kotak berisi kk.' },
  { step:5, question:'Perbandingan fenotipe keturunan Kk × Kk adalah...', type:'text', correct:['3:1','3 : 1','3 keriting : 1 lurus'], hint:'3 rambut keriting : 1 rambut lurus.', pembahasan:'Rasio fenotipe = 3 keriting : 1 lurus.' },
  { step:6, question:'Mengapa anak dapat berambut lurus meskipun kedua orang tuanya berambut keriting?', type:'text', correct:['karena kedua orang tua membawa alel resesif','karena mewarisi alel resesif dari kedua orang tua','karena genotipe kk','karena alel resesif bertemu'], hint:'Kedua orang tua heterozigot membawa alel k.', pembahasan:'Orang tua Kk membawa alel resesif k. Anak kk mewarisi k dari kedua orang tua.' }
];

const MISSION_2_STEPS = [
  { step:1, question:'Sebutkan dua sifat yang diamati pada persilangan dihibrid kacang ercis dalam kasus ini!', type:'text', correct:['bentuk biji dan warna biji','bentuk dan warna biji','warna dan bentuk biji'], hint:'Perhatikan dua karakteristik: bulat/keriput dan kuning/hijau.', pembahasan:'Dua sifat: bentuk biji dan warna biji.' },
  { step:2, question:'Genotipe keturunan F1 hasil persilangan RRYY × rryy adalah...', type:'text', correct:['RrYy'], hint:'F1 menerima satu alel dari masing-masing induk.', pembahasan:'F1 menerima R,Y dari RRYY dan r,y dari rryy → RrYy.' },
  { step:3, question:'Sebutkan empat jenis gamet yang dihasilkan individu RrYy!', type:'text', correct:['RY, Ry, rY, ry','RY Ry rY ry','RY, Ry, rY, dan ry'], hint:'Kombinasi bebas antara R/r dan Y/y.', pembahasan:'Gamet RrYy: RY, Ry, rY, ry.' },
  { step:4, question:'Berapa jumlah kotak pada Punnett 4×4 untuk persilangan RrYy × RrYy?', type:'text', correct:['16','enam belas'], hint:'4 baris × 4 kolom.', pembahasan:'Punnett 4×4 = 16 kombinasi.' },
  { step:5, question:'Rasio fenotipe F2 yang diharapkan adalah...', type:'text', correct:['9:3:3:1','9 : 3 : 3 : 1'], hint:'Bulat kuning : bulat hijau : keriput kuning : keriput hijau.', pembahasan:'Rasio 9:3:3:1.' },
  { step:6, question:'Mengapa muncul kombinasi sifat baru (misalnya biji bulat hijau) yang tidak dimiliki induknya?', type:'text', correct:['karena asortasi bebas','karena pengelompokan bebas alel','karena kombinasi bebas gen','karena hukum mendel ii'], hint:'Alel dari gen berbeda dapat berpasangan bebas saat pembentukan gamet.', pembahasan:'Kombinasi baru muncul karena asortasi bebas (Hukum Mendel II).' }
];

window.MISSION_1_STEPS = MISSION_1_STEPS;
window.MISSION_2_STEPS = MISSION_2_STEPS;
