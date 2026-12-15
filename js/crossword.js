/* ============================================================
   GENEVERSE - crossword.js
   3 Paket Teka-Teki Silang (masing-masing 10 soal)
   ============================================================ */

window.CROSSWORD_PACKS = [
  {
    id: 'pack1',
    title: 'Paket 1: Dasar Pewarisan Sifat',
    words: [
      { answer: 'MENDEL',      clue: 'Ilmuwan Bapak Genetika (6 huruf)',               row: 0, col: 0, dir: 'across' },
      { answer: 'GEN',         clue: 'Bagian materi genetik pembawa sifat',           row: 0, col: 0, dir: 'down'   },
      { answer: 'ALEL',        clue: 'Bentuk alternatif dari suatu gen',              row: 2, col: 0, dir: 'across' },
      { answer: 'RESESIF',     clue: 'Sifat yang tampak bila dua alel sama huruf kecil', row: 3, col: 1, dir: 'down' },
      { answer: 'DOMINAN',     clue: 'Sifat yang tampak bila ada alel kapital',       row: 5, col: 3, dir: 'across' },
      { answer: 'FENOTIPE',    clue: 'Ciri yang dapat diamati pada makhluk hidup',    row: 1, col: 1, dir: 'down'   },
      { answer: 'GENOTIPE',    clue: 'Susunan atau kombinasi alel individu',          row: 4, col: 3, dir: 'down'   },
      { answer: 'HOMOZIGOT',   clue: 'Individu dengan dua alel sama',                 row: 6, col: 0, dir: 'across' },
      { answer: 'HETEROZIGOT', clue: 'Individu dengan dua alel berbeda',              row: 8, col: 0, dir: 'across' },
      { answer: 'GAMET',       clue: 'Sel kelamin yang membawa satu alel',            row: 1, col: 6, dir: 'down'   }
    ]
  },
  {
    id: 'pack2',
    title: 'Paket 2: Hukum Mendel I (Monohibrid)',
    words: [
      { answer: 'SEGREGASI',   clue: 'Nama lain Hukum Mendel I',                      row: 0, col: 0, dir: 'across' },
      { answer: 'MONOHIBRID',  clue: 'Persilangan dengan satu sifat beda',            row: 2, col: 0, dir: 'across' },
      { answer: 'PUNNETT',     clue: 'Kotak untuk melihat kemungkinan genotipe',      row: 0, col: 0, dir: 'down'   },
      { answer: 'UNGU',        clue: 'Warna bunga dominan pada percobaan Mendel',     row: 1, col: 3, dir: 'down'   },
      { answer: 'PUTIH',       clue: 'Warna bunga resesif pada percobaan Mendel',     row: 4, col: 4, dir: 'down'   },
      { answer: 'MEIOSIS',     clue: 'Pembelahan sel yang membentuk gamet',           row: 6, col: 0, dir: 'across' },
      { answer: 'FILIAL',      clue: 'Generasi keturunan hasil persilangan',          row: 3, col: 2, dir: 'down'   },
      { answer: 'PARENTAL',    clue: 'Generasi induk yang disilangkan',               row: 8, col: 0, dir: 'across' },
      { answer: 'RASIO',       clue: 'Perbandingan hasil persilangan',                row: 5, col: 1, dir: 'down'   },
      { answer: 'KROMOSOM',    clue: 'Tempat gen berada di dalam inti sel',           row: 10, col: 0, dir: 'across' }
    ]
  },
  {
    id: 'pack3',
    title: 'Paket 3: Hukum Mendel II (Dihibrid)',
    words: [
      { answer: 'ASORTASI',    clue: 'Nama lain Hukum Mendel II',                     row: 0, col: 0, dir: 'across' },
      { answer: 'DIHIBRID',    clue: 'Persilangan dengan dua sifat beda',             row: 2, col: 0, dir: 'across' },
      { answer: 'KUNING',      clue: 'Warna biji dominan pada kacang ercis',          row: 0, col: 1, dir: 'down'   },
      { answer: 'HIJAU',       clue: 'Warna biji resesif pada kacang ercis',          row: 1, col: 4, dir: 'down'   },
      { answer: 'BULAT',       clue: 'Bentuk biji dominan pada kacang ercis',         row: 3, col: 2, dir: 'down'   },
      { answer: 'KERIPUT',     clue: 'Bentuk biji resesif pada kacang ercis',         row: 6, col: 0, dir: 'across' },
      { answer: 'BIJI',        clue: 'Bagian kacang ercis yang diamati Mendel',       row: 4, col: 0, dir: 'down'   },
      { answer: 'INDEPENDEN',  clue: 'Pengelompokan bebas alel = asortasi ...',       row: 8, col: 0, dir: 'across' },
      { answer: 'SIFAT',       clue: 'Karakter yang diwariskan dari induk',           row: 2, col: 4, dir: 'down'   },
      { answer: 'DUA',         clue: 'Jumlah sifat beda pada dihibrid',               row: 5, col: 0, dir: 'across' },
      { answer: 'ERAS',        clue: 'Nama belakang tokoh kacang ercis? Bukan...',    row: 7, col: 0, dir: 'across' },
      { answer: 'KAWAN',       clue: 'Persilangan sesama F1 disebut silang ...',      row: 9, col: 0, dir: 'across' }
    ]
  }
];
