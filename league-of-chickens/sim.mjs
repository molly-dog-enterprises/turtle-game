// Play whole seasons with no screen attached, to set the numbers.
//
//   gleam build && node sim.mjs [seasons] [players, e.g. hoarder,spender]
//
// Three players are compared. All draft and buy at random and leave their
// units where the game puts them.
//   idle      never blesses, never raises the dead, never buys a card
//   hoarder   never blesses; spends it all on the dead and on cards
//   spender   blesses where the fighting is, twice a fight at most; raises
//             the dead; buys cards but keeps 4 back for the first blessing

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
  idle: { bless: false, raise: false, buy: false, keep: 0 },
  hoarder: { bless: false, raise: true, buy: true, keep: 0 },
  spender: { bless: true, raise: true, buy: true, keep: 4 },
};

// Buy from the market at random while there's more than `keep` left over.
function shop(run, pick, keep) {
  let bought = 0;
  for (let guard = 0; guard < 30; guard++) {
    const hand = run.hand.toArray();
    const can = hand.map((c, i) => i).filter((i) => S.can_buy(run, i) && run.divinity - S.price(hand[i]) >= keep);
    if (!can.length) break;
    run = S.buy(run, can[pick(can.length)]);
    if (S.stage_name(run) === 'applying') {
      const able = run.army.toArray().filter((s) => S.fits(run, s.id));
      run = able.length ? S.apply(run, able[pick(able.length)].id) : S.put_back(run);
    }
    bought++;
  }
  return [run, bought];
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
        const dead = run.fallen.toArray().sort((a, b) => S.base_raise_cost(a) - S.base_raise_cost(b));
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
    if (stage === 'choosing') {
      run = S.pick(run, pick(3));
      continue;
    }
    // Ready: the market is open.
    let boughtNow = 0;
    if (player.buy) [run, boughtNow] = shop(run, pick, player.keep);
    if (run.army.toArray().length === 0) {
      // Nobody to field. Hire the first unit on offer if it can be afforded.
      const before = run.divinity;
      run = S.buy(run, 0);
      if (run.divinity === before) run = S.buy(run, 1);
      if (run.army.toArray().length === 0) {
        log.stranded = true;
        break;
      }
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
  console.log(`  cards bought      ${per('bought')}`);
  console.log(`  raised (after)    ${per('raised')}`);
}
