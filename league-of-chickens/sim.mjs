// Play whole seasons with no screen attached, to set the numbers.
//
//   gleam build && node sim.mjs [seasons]
//
// Three players are compared. All pick cards at random.
//   idle     never Empowers
//   random   Empowers a random square as soon as it can pay
//   careful  Empowers the square where most of the fighting is

import * as F from './build/dev/javascript/league/fight.mjs';
import * as S from './build/dev/javascript/league/season.mjs';

const seasons = Number(process.argv[2]) || 300;

// A small seeded generator for the player's own choices, so runs repeat.
function chooser(seed) {
  let s = seed >>> 0 || 1;
  return (n) => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return Math.floor((s / 4294967296) * n);
  };
}

const tappers = {
  idle: () => null,
  random: (f, pick) => [pick(F.cols), 2 + pick(4)],
  careful: (f) => {
    const units = f.units.toArray();
    const away = units.filter((u) => !F.is_home(u));
    let best = null;
    let bestScore = 0;
    for (const u of units) {
      if (!F.is_home(u)) continue;
      const near = away.filter((a) => Math.hypot(a.x - u.x, a.y - u.y) < 1.6).length;
      if (near > bestScore) {
        bestScore = near;
        best = u;
      }
    }
    return best ? [Math.floor(best.x), Math.floor(best.y)] : null;
  },
};

function playSeason(seed, tapper) {
  const pick = chooser(seed * 7919);
  let run = S.new_run(seed);
  const tolls = [];
  const lengths = [];
  let empowers = 0;
  while (S.stage_name(run) !== 'won' && S.stage_name(run) !== 'lost') {
    run = S.pick(run, pick(3));
    if (S.stage_name(run) === 'carving') {
      const army = run.army.toArray();
      const plain = army.filter((s) => F.role_name(s.role) === 'plain');
      const from = plain.length ? plain : army;
      run = S.carve(run, from[pick(from.length)].id);
    }
    let f = S.start_fight(run);
    while (F.outcome_name(f) === 'running') {
      if (f.divinity >= F.cost(f)) {
        const sq = tapper(f, pick);
        if (sq) f = F.empower(f, sq[0], sq[1]);
      }
      f = F.step(f);
    }
    tolls.push(F.toll(f));
    lengths.push(f.tick / F.ticks_per_second);
    empowers += f.empowers;
    run = S.finish(run, f);
  }
  return { won: S.stage_name(run) === 'won', run, tolls, lengths, empowers };
}

const mean = (xs) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);

for (const [name, tapper] of Object.entries(tappers)) {
  const results = [];
  for (let seed = 1; seed <= seasons; seed++) results.push(playSeason(seed, tapper));
  const wins = results.filter((r) => r.won);
  const perFixture = (key) =>
    [0, 1, 2, 3, 4, 5]
      .map((i) => mean(results.filter((r) => r[key].length > i).map((r) => r[key][i])).toFixed(1))
      .join('  ');
  const reached = [0, 1, 2, 3, 4, 5]
    .map((i) => results.filter((r) => r.tolls.length > i).length)
    .join('  ');
  console.log(`\n${name}: won ${wins.length}/${seasons} (${((100 * wins.length) / seasons).toFixed(0)}%)`);
  console.log(`  Dominance left when won: ${mean(wins.map((r) => r.run.dominance)).toFixed(1)}`);
  console.log(`  seasons reaching fixture: ${reached}`);
  console.log(`  mean toll by fixture:     ${perFixture('tolls')}`);
  console.log(`  mean seconds by fixture:  ${perFixture('lengths')}`);
  console.log(`  Empowers per season:      ${mean(results.map((r) => r.empowers)).toFixed(1)}`);
}
