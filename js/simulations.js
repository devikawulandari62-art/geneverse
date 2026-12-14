/* ============================================================
   GENEVERSE - simulations.js (Simulasi Punnett)
   ============================================================ */

function parseGenotype(gen) { return { a: gen[0], b: gen[1] }; }
function gametesMono(gen) { const g = parseGenotype(gen); return g.a === g.b ? [g.a] : [g.a, g.b]; }
function gametesDi(gen) {
  const g1 = parseGenotype(gen.substring(0, 2));
  const g2 = parseGenotype(gen.substring(2, 4));
  const first = g1.a === g1.b ? [g1.a] : [g1.a, g1.b];
  const second = g2.a === g2.b ? [g2.a] : [g2.a, g2.b];
  const out = [];
  first.forEach(f => second.forEach(s => out.push(f + s)));
  return out;
}
function runMonoSimulation(parent1, parent2) {
  const gam1 = gametesMono(parent1);
  const gam2 = gametesMono(parent2);
  const table = [];
  gam1.forEach(g1 => {
    gam2.forEach(g2 => {
      const pair = [g1, g2].sort((a, b) => a.localeCompare(b));
      const genotype = pair.join('');
      const phenotype = pair[0] === pair[0].toUpperCase() ? 'Dominan' : 'Resesif';
      table.push({ gam1: g1, gam2: g2, genotype, phenotype });
    });
  });
  return { gam1, gam2, table };
}
function runDiSimulation(parent1, parent2) {
  const gam1 = gametesDi(parent1);
  const gam2 = gametesDi(parent2);
  const table = [];
  gam1.forEach(g1 => {
    gam2.forEach(g2 => {
      const a1 = [g1[0], g2[0]].sort((x, y) => x.localeCompare(y)).join('');
      const a2 = [g1[2], g2[2]].sort((x, y) => x.localeCompare(y)).join('');
      table.push({ gam1: g1, gam2: g2, genotype: a1 + a2 });
    });
  });
  return { gam1, gam2, table };
}
function countGenotypeRatio(table) {
  const counts = {};
  table.forEach(row => { counts[row.genotype] = (counts[row.genotype] || 0) + 1; });
  return counts;
}
function countPhenotypeRatioMono(table) {
  let dom = 0, res = 0;
  table.forEach(row => { if (row.phenotype === 'Dominan') dom++; else res++; });
  return { dom, res };
}

window.GenverseSim = {
  gametesMono, gametesDi, runMonoSimulation, runDiSimulation,
  countGenotypeRatio, countPhenotypeRatioMono
};
