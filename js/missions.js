/* ============================================================
   GENEVERSE - missions.js (GAME INTERAKTIF MONSTER GENETIKA)
   Mission 1: Monohibrid | Mission 2: Dihibrid
   Level: Mudah & Sulit
   ============================================================ */

window.MISSION_DATA = {
  /* ================= MISSION 1: MONOHIBRID ================= */
  mission1: {
    title: '🧬 Mission 1: The Mystery of One Trait (Monohibrid)',
    subtitle: 'Tentukan alel Ibu, jalankan persilangan, dan pecahkan rahasia keturunan!',
    type: 'mono',
    traits: {
      F: 'Furry (Berbulu)', f: 'Smooth (Halus)'
    },
    levels: {
      easy: {
        label: '🟢 Mudah',
        desc: 'Alel Ayah diketahui, alel Ibu bebas dipilih. Uji coba 1 kali.',
        fatherGenotype: 'Ff',
        allowedMother: ['FF', 'Ff', 'ff'],
        optimalMother: 'Ff',
        targetOffspring: { Furry: 3, Smooth: 1 },
        hint: 'Agar muncul keturunan Smooth (ff), kedua induk harus membawa alel f. Pilih Ibu Ff!',
        rule: 'Persilangan Ff × Ff menghasilkan 3 Furry : 1 Smooth.'
      },
      hard: {
        label: '🔴 Sulit',
        desc: 'Ayah hanya diketahui Furry. Tebak genotipe Ibu agar semua anak Smooth / proporsi khusus.',
        fatherGenotype: 'FF',
        allowedMother: ['FF', 'Ff', 'ff'],
        optimalMother: 'ff',
        targetOffspring: { Furry: 0, Smooth: 4 },
        hint: 'Ayah FF tidak punya alel f. Satu-satunya cara mendapat anak Smooth (ff) adalah Ibu ff, sehingga semua anak Ff (Furry) — atau jika Ayah Ff × Ibu ff menghasilkan 2 Furry : 2 Smooth. Di sini Ayah FF × Ibu ff → 4 Furry.',
        rule: 'FF × ff = 100% Ff (Furry), tidak ada Smooth.'
      }
    }
  },

  /* ================= MISSION 2: DIHIBRID ================= */
  mission2: {
    title: '🎯 Mission 2: The Secret of Two Traits (Dihibrid)',
    subtitle: 'Atur dua pasang alel (F/f dan H/h), lalu amati 16 kombinasi keturunan!',
    type: 'di',
    traits: {
      F: 'Furry (Berbulu)', f: 'Smooth (Halus)',
      H: 'Horns (Bertanduk)', h: 'No Horns (Tanpa Tanduk)'
    },
    levels: {
      easy: {
        label: '🟢 Mudah',
        desc: 'Ayah FfHh diketahui. Pilih Ibu FfHh untuk melihat rasio 9:3:3:1.',
        fatherGenotype: 'FfHh',
        allowedMother: ['FFHH', 'FfHh', 'ffhh', 'FFhh', 'ffHH'],
        optimalMother: 'FfHh',
        targetOffspring: { 'Furry Horns': 9, 'Furry No Horns': 3, 'Smooth Horns': 3, 'Smooth No Horns': 1 },
        hint: 'Persilangan dihibrid heterozigot FfHh × FfHh menghasilkan rasio fenotipe 9 : 3 : 3 : 1.',
        rule: 'FfHh × FfHh → 9 Furry Horns : 3 Furry No Horns : 3 Smooth Horns : 1 Smooth No Horns.'
      },
      hard: {
        label: '🔴 Sulit',
        desc: 'Ayah FFHH (Furry Horns murni). Pilih Ibu ffhh agar muncul variasi FfHh (heterozigot penuh).',
        fatherGenotype: 'FFHH',
        allowedMother: ['FFHH', 'FFhh', 'ffHH', 'ffhh', 'FfHh'],
        optimalMother: 'ffhh',
        targetOffspring: { 'Furry Horns': 16 },
        hint: 'FFHH × ffhh menghasilkan 16/16 FfHh yang semuanya berfenotipe Furry Horns (dominan penuh).',
        rule: 'FFHH × ffhh = 100% FfHh (Furry Horns).'
      }
    }
  }
};

/* ================= LOGIKA GAME (Dipakai script.js) ================= */
window.MissionGame = {
  /* Dapatkan gamet dari genotipe monohibrid, misal "Ff" -> ["F","f"] */
  gametesMono(gen) {
    return gen[0] === gen[1] ? [gen[0]] : [gen[0], gen[1]];
  },

  /* Dapatkan gamet dari genotipe dihibrid, misal "FfHh" -> ["FH","Fh","fH","fh"] */
  gametesDi(gen) {
    const a = gen[0] === gen[1] ? [gen[0]] : [gen[0], gen[1]];
    const b = gen[2] === gen[3] ? [gen[2]] : [gen[2], gen[3]];
    const out = [];
    a.forEach(x => b.forEach(y => out.push(x + y)));
    return out;
  },

  /* Silang monohibrid -> array keturunan {genotype, phenotype} */
  crossMono(father, mother) {
    const gf = this.gametesMono(father);
    const gm = this.gametesMono(mother);
    const out = [];
    gf.forEach(f => gm.forEach(m => {
      const pair = [f, m].sort().join('');
      const phen = pair.includes('F') ? 'Furry' : 'Smooth';
      out.push({ genotype: pair, phenotype: phen });
    }));
    return out;
  },

  /* Silang dihibrid -> array 16 keturunan */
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
      out.push({ genotype, phenotype });
    }));
    return out;
  },

  /* Hitung frekuensi fenotipe */
  countPhenotypes(offspring) {
    const map = {};
    offspring.forEach(o => { map[o.phenotype] = (map[o.phenotype] || 0) + 1; });
    return map;
  }
};
