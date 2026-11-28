// Play whole seasons with no screen attached, to set the numbers.
//
//   gleam build && node sim.mjs [seasons] [players, e.g. hoarder,spender]
//
// Four players are compared. All pick cards at random and leave their units
// where the game puts them.
//   idle      never blesses, never raises the dead, never buys a pick
//   hoarder   never blesses; spends it all on the dead and on picks
//   spender   blesses where the fighting is, twice a fight at most; raises
//             the dead; buys picks
//   blesser   blesses where the fighting is; never raises, never buys

import * as F from './build/dev/javascript/league/fight.mjs';
import * as S from './build/dev/javascript/league/season.mjs';

const seasons = Number(process.argv[2]) || 200;

function chooser(seed) {
  let s = seed >>> 0 || 1;
  return (n) => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return Math.floor((s / 4294967296) * n);
  };
}

function busiest(f) {
  const units = f.units.toArray();
  const away = units.filter((u) => !F.is_home(u));
  let best = null;
  let bestScore = 0;
  for (const u of units) {
    if (!F.is_home(u)) continue;
    const near = away.filter((a) => Math.hypot(a.col - u.col, a.row - u.row) < 2.1).length;
    if (near > bestScore) {
      bestScore = near;
      best = u;
    }
  }
  return best ? [best.col, best.row] : null;
}

const players = {
  idle: { bless: false, raise: false, buy: false },
  hoarder: { bless: false, raise: true, buy: true },
  spender: { bless: true, raise: true, buy: true },
  blesser: { bless: true, raise: false, buy: false },
};

function takePicks(run, pick) {
  let guard = 0;
  while (['choosing', 'applying'].includes(S.stage_name(run)) && guard++ < 50) {
    if (S.stage_name(run) === 'choosing') {
      run = S.pick(run, pick(3));
    } else {
      const able = run.army.toArray().filter((s) => S.fits(run, s.id));
      run = able.length ? S.apply(run, able[pick(able.length)].id) : S.put_back(run);
    }
  }
  return run;
}

function playSeason(seed, player) {
  const pick = chooser(seed * 7919);
  let run = S.new_run(seed);
  const log = { tolls: [], lengths: [], army: [], lost: [], raised: [], bought: [], purse: [], timeouts: 0, empowers: 0 };
  for (;;) {
    const stage = S.stage_name(run);
    if (stage === 'won' || stage === 'lost') break;
    if (stage === 'raising') {
      let raisedNow = 0;
      if (player.raise) {
        const dead = run.fallen.toArray().sort((a, b) => S.raise_cost(a) - S.raise_cost(b));
        for (const s of dead) {
          const before = run.divinity;
          run = S.raise(run, s.id);
          if (run.divinity < before) raisedNow++;
        }
      }
      log.raised.push(raisedNow);
      run = S.done_raising(run);
      continue;
    }
    if (stage === 'choosing' || stage === 'applying') {
      run = takePicks(run, pick);
      continue;
    }
    // Ready.
    let boughtNow = 0;
    while (player.buy && S.can_buy_pick(run)) {
      run = takePicks(S.buy_pick(run), pick);
      boughtNow++;
    }
    log.bought.push(boughtNow);
    log.purse.push(run.divinity);
    log.army.push(run.army.toArray().length);
    run = S.begin(run);
    let f = S.start_fight(run);
    while (F.outcome_name(f) === 'running') {
      if (player.bless && f.empowers < 2 && f.divinity >= F.cost(f)) {
        const sq = busiest(f);
        if (sq) f = F.empower(f, sq[0], sq[1]);
      }
      f = F.step(f);
    }
    if (F.outcome_name(f) === 'time') log.timeouts++;
    log.tolls.push(F.toll(f));
    log.lengths.push(f.tick / F.ticks_per_second);
    log.lost.push(run.army.toArray().length - F.count(f, new F.Home()));
    log.empowers += f.empowers;
    run = S.finish(run, f);
  }
  return { won: S.stage_name(run) === 'won', run, ...log };
}

const mean = (xs) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);

const only = process.argv[3] ? process.argv[3].split(',') : Object.keys(players);
for (const [name, player] of Object.entries(players)) {
  if (!only.includes(name)) continue;
  const results = [];
  for (let seed = 1; seed <= seasons; seed++) results.push(playSeason(seed, player));
  const wins = results.filter((r) => r.won);
  const per = (key) =>
    [0, 1, 2, 3, 4, 5]
      .map((i) => mean(results.filter((r) => r[key].length > i).map((r) => r[key][i])).toFixed(1).padStart(5))
      .join(' ');
  const reached = [0, 1, 2, 3, 4, 5].map((i) => String(results.filter((r) => r.tolls.length > i).length).padStart(5)).join(' ');
  const fights = results.reduce((n, r) => n + r.tolls.length, 0);
  const timeouts = results.reduce((n, r) => n + r.timeouts, 0);
  console.log(`\n${name}: won ${wins.length}/${seasons} (${((100 * wins.length) / seasons).toFixed(0)}%), Dominance left when won ${mean(wins.map((r) => r.run.dominance)).toFixed(1)}, fights timed out ${((100 * timeouts) / fights).toFixed(0)}%, blessings a season ${mean(results.map((r) => r.empowers)).toFixed(1)}`);
  console.log(`  reached fixture   ${reached}`);
  console.log(`  army at kick-off  ${per('army')}`);
  console.log(`  units lost        ${per('lost')}`);
  console.log(`  toll              ${per('tolls')}`);
  console.log(`  seconds           ${per('lengths')}`);
  console.log(`  Divinity at start ${per('purse')}`);
  console.log(`  picks bought      ${per('bought')}`);
  console.log(`  raised (after)    ${per('raised')}`);
}
