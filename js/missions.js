/* ============================================================
   GENEVERSE - missions.js
   GAME DETEKTIF GENETIKA: 3 LEVEL + PENJELASAN ILMIAH LENGKAP
   Mission 1: Monohibrid | Mission 2: Dihibrid
   ============================================================ */

window.MISSION_DATA = {
  /* ================= MISSION 1: MONOHIBRID ================= */
  mission1: {
    title: 'Mission 1: The Mystery of One Trait',
    subtitle: 'Selidiki bagaimana satu sifat diwariskan dari Ayah dan Ibu kepada keturunannya.',
    type: 'mono',
    traits: { F: 'Furry (Berbulu)', f: 'Smooth (Halus)' },
    levels: {
      easy: {
        label: '🟢 Mudah',
        desc: 'Ayah Ff × Ibu Ff sudah ditentukan. Jalankan persilangan dan pelajari rasio 3:1.',
        fatherGenotype: 'Ff',
        fixedMother: 'Ff',
        allowedMother: ['Ff'],
        optimalMother: 'Ff',
        target: { Furry: 3, Smooth: 1 },
        hint: 'Kedua induk heterozigot (Ff) menghasilkan perbandingan fenotipe 3 Furry : 1 Smooth.',
        scientific: {
          law: 'Hukum Mendel I (Hukum Segregasi)',
          mechanism: 'Saat meiosis, pasangan alel F dan f berpisah ke gamet yang berbeda. Setiap gamet hanya membawa satu alel.',
          ratio: 'Genotipe 1 FF : 2 Ff : 1 ff → Fenotipe 3 Furry : 1 Smooth',
          conclusion: 'Sifat resesif (Smooth/ff) dapat muncul kembali pada F2 meskipun kedua induk berfenotipe dominan (Furry). Alel f tetap diwariskan meski tersembunyi pada fenotipe Ff.',
          refs: 'Clark et al. (2018); Singh (2023)'
        }
      },
      sedang: {
        label: '🟡 Sedang',
        desc: 'Ayah Ff diketahui. Tebak genotipe Ibu yang tepat agar muncul 1 Smooth dari 4 keturunan.',
        fatherGenotype: 'Ff',
        allowedMother: ['FF', 'Ff', 'ff'],
        optimalMother: 'Ff',
        target: { Furry: 3, Smooth: 1 },
        hint: 'Agar muncul 1/4 Smooth (ff), kedua induk harus membawa alel resesif f. Pilih Ibu Ff.',
        scientific: {
          law: 'Hukum Mendel I (Hukum Segregasi)',
          mechanism: 'Gamet Ayah Ff: F dan f. Gamet Ibu Ff: F dan f. Pertemuan acak membentuk 4 kombinasi: FF, Ff, Ff, ff.',
          ratio: 'Genotipe 1 FF : 2 Ff : 1 ff → Fenotipe 3 Furry : 1 Smooth',
          conclusion: 'Kedua induk heterozigot membawa alel resesif f. Peluang bertemunya dua alel f (ff) adalah 1/4 sehingga muncul anak Smooth.',
          refs: 'Clark et al. (2018); Mustami & Muthiadin (2021)'
        }
      },
      sulit: {
        label: '🔴 Sulit',
        desc: 'Ayah Ff diketahui. Pilih genotipe Ibu agar SEMUA keturunan berfenotipe Furry tanpa Smooth.',
        fatherGenotype: 'Ff',
        allowedMother: ['FF', 'Ff', 'ff'],
        optimalMother: 'FF',
        target: { Furry: 4, Smooth: 0 },
        hint: 'Ibu homozigot dominan FF memberikan alel F ke semua gamet, sehingga tidak ada kemungkinan ff.',
        scientific: {
          law: 'Hukum Mendel I (Hukum Segregasi)',
          mechanism: 'Gamet Ayah Ff: F dan f. Gamet Ibu FF: hanya F. Semua kombinasi (FF atau Ff) membawa alel dominan F.',
          ratio: 'Genotipe 1 FF : 1 Ff → Fenotipe 100% Furry',
          conclusion: 'Homozigot dominan (FF) menjamin semua keturunan membawa alel dominan F. Fenotipe resesif Smooth tidak mungkin muncul karena tidak ada pertemuan dua alel f.',
          refs: 'Singh (2023); Clark et al. (2018)'
        }
      }
    }
  },

  /* ================= MISSION 2: DIHIBRID ================= */
  mission2: {
    title: 'Mission 2: The Secret of Two Traits',
    subtitle: 'Selidiki pewarisan dua sifat sekaligus: bentuk rambut (F/f) dan tanduk (H/h).',
    type: 'di',
    traits: {
      F: 'Furry (Berbulu)', f: 'Smooth (Halus)',
      H: 'Horns (Bertanduk)', h: 'No Horns (Tanpa Tanduk)'
    },
    levels: {
      easy: {
        label: '🟢 Mudah',
        desc: 'Ayah FfHh × Ibu FfHh sudah ditentukan. Jalankan persilangan dan pelajari rasio 9:3:3:1.',
        fatherGenotype: 'FfHh',
        fixedMother: 'FfHh',
        allowedMother: ['FfHh'],
        optimalMother: 'FfHh',
        target: { 'Furry Horns': 9, 'Furry No Horns': 3, 'Smooth Horns': 3, 'Smooth No Horns': 1 },
        hint: 'Dihibrid heterozigot × heterozigot menghasilkan rasio fenotipe 9 : 3 : 3 : 1.',
        scientific: {
          law: 'Hukum Mendel II (Hukum Asortasi Bebas)',
          mechanism: 'Setiap individu FfHh menghasilkan 4 gamet: FH, Fh, fH, fh. Alel F/f dan H/h berasortasi bebas saat meiosis.',
          ratio: '16 kombinasi → 9 F_H_ : 3 F_hh : 3 ffH_ : 1 ffhh',
          conclusion: 'Kombinasi sifat baru (Furry No Horns & Smooth Horns) muncul karena alel dari dua gen berbeda dapat berpasangan secara bebas saat pembentukan gamet.',
          refs: 'Singh (2023); Clark et al. (2018)'
        }
      },
      sedang: {
        label: '🟡 Sedang',
        desc: 'Ayah FfHh diketahui. Tebak genotipe Ibu agar diperoleh 9 Furry Horns : 3 Furry No Horns : 3 Smooth Horns : 1 Smooth No Horns.',
        fatherGenotype: 'FfHh',
        allowedMother: ['FFHH', 'FfHh', 'ffhh', 'FFhh', 'ffHH'],
        optimalMother: 'FfHh',
        target: { 'Furry Horns': 9, 'Furry No Horns': 3, 'Smooth Horns': 3, 'Smooth No Horns': 1 },
        hint: 'Rasio 9:3:3:1 hanya muncul jika kedua induk heterozigot penuh (FfHh × FfHh).',
        scientific: {
          law: 'Hukum Mendel II (Hukum Asortasi Bebas)',
          mechanism: 'Gamet Ayah: FH, Fh, fH, fh. Gamet Ibu: FH, Fh, fH, fh. Pertemuan 4×4 = 16 kombinasi.',
          ratio: '9 F_H_ : 3 F_hh : 3 ffH_ : 1 ffhh',
          conclusion: 'Rasio 9:3:3:1 merupakan ciri khas persilangan dihibrid dengan dominansi penuh dan asortasi bebas (Hukum Mendel II).',
          refs: 'Clark et al. (2018); Suza & Lee (2021)'
        }
      },
      sulit: {
        label: '🔴 Sulit',
        desc: 'Ayah FFHH diketahui. Pilih genotipe Ibu agar SEMUA anak heterozigot penuh (FfHh).',
        fatherGenotype: 'FFHH',
        allowedMother: ['FFHH', 'FFhh', 'ffHH', 'ffhh', 'FfHh'],
        optimalMother: 'ffhh',
        target: { 'Furry Horns': 16 },
        hint: 'Untuk mendapatkan 100% FfHh, Ayah homozigot dominan harus disilangkan dengan Ibu homozigot resesif (ffhh).',
        scientific: {
          law: 'Hukum Mendel II (Hukum Asortasi Bebas)',
          mechanism: 'Ayah FFHH hanya menghasilkan gamet FH. Ibu ffhh hanya menghasilkan gamet fh. Semua 16 kotak berisi FfHh.',
          ratio: 'Genotipe 16 FfHh → Fenotipe 100% Furry Horns (heterozigot penuh)',
          conclusion: 'Persilangan homozigot dominan × homozigot resesif menghasilkan F1 seragam (heterozigot penuh) yang membawa alel resesif tersembunyi untuk generasi berikutnya.',
          refs: 'Singh (2023); Mustami & Muthiadin (2021)'
        }
      }
    }
  }
};

/* ================= LOGIKA PERSILANGAN ================= */
window.MissionGame = {
  gametesMono(gen) {
    return gen[0] === gen[1] ? [gen[0]] : [gen[0], gen[1]];
  },
  gametesDi(gen) {
    const a = gen[0] === gen[1] ? [gen[0]] : [gen[0], gen[1]];
    const b = gen[2] === gen[3] ? [gen[2]] : [gen[2], gen[3]];
    const out = [];
    a.forEach(x => b.forEach(y => out.push(x + y)));
    return out;
  },
  crossMono(father, mother) {
    const gf = this.gametesMono(father);
    const gm = this.gametesMono(mother);
    const out = [];
    gf.forEach(f => gm.forEach(m => {
      const pair = [f, m].sort().join('');
      const phen = pair.includes('F') ? 'Furry' : 'Smooth';
      out.push({ genotype: pair, phenotype: phen, g1: f, g2: m });
    }));
    return out;
  },
  crossDi(father, mother) {
    const gf = this.gametesDi(father);
    const gm = this.gametesDi(mother);
    const out = [];
    gf.forEach(f => gm.forEach(m => {
      const g1 = [f[0], m[0]].sort().join('');
      const g2 = [f[1], m[1]].sort().join('');
      const genotype = g1 + g2;
      const furry = g1.includes('F');
      const horns = g2.includes('H');
      const phenotype = `${furry ? 'Furry' : 'Smooth'} ${horns ? 'Horns' : 'No Horns'}`;
      out.push({ genotype, phenotype, g1: f, g2: m });
    }));
    return out;
  },
  countPhenotypes(offspring) {
    const map = {};
    offspring.forEach(o => { map[o.phenotype] = (map[o.phenotype] || 0) + 1; });
    return map;
  },
  countGenotypes(offspring) {
    const map = {};
    offspring.forEach(o => { map[o.genotype] = (map[o.genotype] || 0) + 1; });
    return map;
  }
};
