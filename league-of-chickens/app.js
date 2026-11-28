// The shell: draws the board, takes taps, and calls the rules. All the
// rules live in src/*.gleam (compiled to ./js); all the names live in
// theme.js. Nothing in this file decides who wins.

import * as F from './js/league/fight.mjs';
import * as S from './js/league/season.mjs';
import { store, speak, hush, loop } from '../shared/kit.js';
import * as T from './theme.js';

const RUN_KEY = 'league-of-chickens.run';
const STATS_KEY = 'league-of-chickens.stats';
const SOUND_KEY = 'league-of-chickens.sound';
const SPEED_KEY = 'league-of-chickens.fast';

const COLS = F.cols;
const ROWS = F.rows;
const CELL = 50;
const TICK_MS = 1000 / F.ticks_per_second;

const $ = (id) => document.getElementById(id);
const board = $('board');
const ctx = board.getContext('2d');
const panel = $('panel');
const overlay = $('overlay');

// ------------------------------------------------------------------ State

let mode = 'title'; // title | prepare | fight | result | end
let run = null; // the season, as the rules see it
let next = null; // the season after this fight, already saved
let fight = null;
let rough = new Set(); // squares nobody can stand on this round
let actors = new Map(); // how each unit is drawn right now: slides, lunges
let shots = []; // stones in the air
let floaters = []; // "+2" and friends, drifting up the board
let selected = null; // soldier id picked up in Prepare
let drag = null; // { id, x, y } while a soldier is being dragged
let fast = store.get(SPEED_KEY, false) === true; // remembered between rounds and visits
let lastTap = { id: null, at: 0 }; // for spotting a double tap
let tickerLine = '';
let tickerAt = 0;
let lastFallen = []; // names of the stone men lost in the fight just finished
let soundOn = store.get(SOUND_KEY, true);
let stats = {
  won: 0,
  lost: 0,
  beaten: 0,
  best: 0,
  renamed: null,
  ...store.get(STATS_KEY, {}),
};

const stage = () => S.stage_name(run);
const pick = (list) => list[Math.floor(Math.random() * list.length)];
const fixtureTheme = () => T.fixtures[run.fixture - 1];
const nameOf = (id) => T.names[(id - 1) % T.names.length];
const freshSeed = () => Math.floor(Math.random() * 2_000_000_000) + 1;
const escape = (text) =>
  String(text).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

function describe(s) {
  const build = T.builds[S.build_name(s.build)];
  const carving = T.carvings[F.role_name(s.role)];
  const what = carving.badge ? `${carving.name} ${carving.badge}` : build.name;
  return `${nameOf(s.id)} the ${what}${s.level > 1 ? `, level ${s.level}` : ''}`;
}

// ----------------------------------------------------------------- Saving

function saveRun() {
  store.set(RUN_KEY, S.encode(run));
}

function loadRun() {
  const text = store.get(RUN_KEY);
  if (typeof text !== 'string') return null;
  const result = S.decode(text);
  if (!result.isOk()) return null;
  const saved = result[0];
  const name = S.stage_name(saved);
  return name === 'won' || name === 'lost' ? null : saved;
}

// ---------------------------------------------------------------- Screens

function showTitle() {
  mode = 'title';
  hush();
  const saved = loadRun();
  const world = stats.renamed
    ? `<s>${escape(T.worldName)}</s> is currently called <b>${escape(stats.renamed)}</b>. ${escape(T.copy.worldTaken)}`
    : `${escape(T.worldName)} ${escape(T.copy.worldYours)}`;
  overlay.innerHTML = `
    <div class="sheet">
      <div class="big">🗿 ⚔️ 🐔</div>
      <h1>${escape(T.title)}</h1>
      <p class="world">${world}</p>
      <ol>${T.how.map((line) => `<li>${escape(line)}</li>`).join('')}</ol>
      <div class="stats">
        <span><b>${stats.won}</b>seasons won</span>
        <span><b>${stats.lost}</b>seasons lost</span>
        <span><b>${stats.beaten}</b>flocks beaten</span>
        <span><b>${stats.best}</b>best ${escape(T.words.score)}</span>
      </div>
      ${saved ? `<button class="btn" data-do="continue">Continue season (fixture ${saved.fixture} of ${S.fixtures})</button>` : ''}
      <button class="btn ${saved ? 'quiet' : ''}" data-do="new">New season</button>
    </div>`;
  overlay.hidden = false;
}

function resultText() {
  const won = stage() === 'won';
  const alive = run.army.toArray().map(describe);
  const lines = [
    `${T.title}`,
    won
      ? `Held the world on ${run.dominance} ${T.words.score}. Beat ${run.beaten} of ${S.fixtures} flocks outright.`
      : `Lost the world at fixture ${run.fixture} of ${S.fixtures}. It is now called ${stats.renamed}.`,
    alive.length ? `Still standing: ${alive.join('; ')}.` : `Nobody was left standing.`,
  ];
  return lines.join('\n');
}

function showEnd() {
  mode = 'end';
  const won = stage() === 'won';
  overlay.innerHTML = `
    <div class="sheet">
      <div class="big">${won ? '🌍' : '🐔'}</div>
      <h2>${escape(won ? T.copy.wonTitle : T.copy.lostTitle)}</h2>
      <p class="roll">${escape(resultText())}</p>
      <button class="btn" data-do="new">New season</button>
      <button class="btn quiet" data-do="copy">Copy result</button>
      <button class="btn quiet" data-do="title">Back to the title</button>
    </div>`;
  overlay.hidden = false;
}

/// Pick up the season wherever it is.
function enter() {
  overlay.hidden = true;
  fight = null;
  selected = null;
  drag = null;
  floaters = [];
  shots = [];
  actors = new Map();
  rough = new Set(S.rough(run.ground).toArray());
  if (stage() === 'fighting') {
    startFight();
    return;
  }
  mode = 'prepare';
  // Nobody died, or everybody has been dealt with: straight to the cards.
  if (stage() === 'raising' && run.fallen.toArray().length === 0) run = S.done_raising(run);
  saveRun();
  renderHud();
  renderPanel();
}

function startFight() {
  mode = 'fight';
  selected = null;
  drag = null;
  fight = S.start_fight(run);
  actors = new Map();
  shots = [];
  const f = fixtureTheme();
  say(T.commentary.kickoff(f), true);
  if (soundOn) speak(T.commentary.kickoff(f));
  renderHud();
  renderPanel();
}

function endFight() {
  mode = 'result';
  const before = run.army.toArray();
  // The result is banked the moment the whistle goes.
  next = S.finish(run, fight);
  const standing = new Set(next.army.toArray().map((s) => s.id));
  lastFallen = before.filter((s) => !standing.has(s.id)).map((s) => nameOf(s.id));
  const name = S.stage_name(next);
  if (name === 'won' || name === 'lost') {
    store.remove(RUN_KEY);
    stats.beaten += next.beaten;
    if (name === 'won') {
      stats.won += 1;
      stats.best = Math.max(stats.best, next.dominance);
      stats.renamed = null;
    } else {
      stats.lost += 1;
      stats.renamed = pick(T.renamedWorlds);
    }
    store.set(STATS_KEY, stats);
  } else {
    store.set(RUN_KEY, S.encode(next));
  }
  renderHud();
  renderPanel();
}

function afterResult() {
  if (!next) return;
  run = next;
  next = null;
  const name = stage();
  if (name === 'won' || name === 'lost') {
    fight = null;
    panel.innerHTML = '';
    renderHud();
    showEnd();
  } else {
    enter();
  }
}

// -------------------------------------------------------------------- HUD

function renderHud() {
  if (!run) return;
  const f = fixtureTheme();
  const shown = mode === 'result' && next ? next.dominance : run.dominance;
  $('fixture').textContent = `Fixture ${run.fixture} of ${S.fixtures}`;
  $('flock').innerHTML = `vs ${escape(f.flock)}<small>${escape(f.style)}</small>`;
  $('dominance').textContent = shown;
  const bar = $('dominance-bar');
  bar.style.width = `${(100 * shown) / S.starting_dominance}%`;
  bar.style.background = shown > 10 ? 'var(--green)' : shown > 5 ? 'var(--gold)' : 'var(--red)';
  renderDivinity();
}

function renderDivinity() {
  const pill = $('divinity-pill');
  const clock = $('clock');
  if (fight && mode === 'fight') {
    const cost = F.cost(fight);
    $('divinity').textContent = fight.divinity;
    $('cost').textContent = ` · bless ${cost}`;
    pill.classList.toggle('can', fight.divinity >= cost);
    clock.hidden = false;
    clock.textContent = `${Math.ceil((F.max_ticks - fight.tick) / F.ticks_per_second)}s`;
  } else {
    $('divinity').textContent = mode === 'result' && next ? next.divinity : run.divinity;
    $('cost').textContent = ` ${T.words.currency}`;
    pill.classList.remove('can');
    clock.hidden = true;
  }
}

// ------------------------------------------------------------------ Panel

function cardParts(card) {
  const [kind, what] = S.card_words(card);
  if (kind === 'recruit') {
    const b = T.builds[what];
    return { kind: `New ${T.words.unit}`, face: T.homeFace, name: b.name, blurb: b.blurb, colour: b.colour };
  }
  if (kind === 'level') return { kind: 'Card', face: T.levelUp.badge, name: T.levelUp.name, blurb: T.levelUp.blurb };
  const c = T.carvings[what];
  return { kind: 'Chisel', face: c.badge, name: c.name, blurb: c.blurb };
}

function cardHtml(card, index, action, freshWords, able) {
  const c = cardParts(card);
  const fresh = freshWords && S.card_words(card).join() === freshWords;
  const cost = action === 'buy' ? `<span class="card-price">${S.price(card)} ✨</span>` : '';
  return `<button class="card ${fresh ? 'fresh' : ''}" data-do="${action}" data-index="${index}" ${able ? '' : 'disabled'}>
    <span class="card-kind">${escape(c.kind)}${fresh ? ' · new' : ''}</span>
    <span class="card-face">${c.face}</span>
    <span class="card-name" ${c.colour ? `style="color:${c.colour}"` : ''}>${escape(c.name)}</span>
    <span class="card-blurb">${escape(c.blurb)}</span>
    ${cost}
  </button>`;
}

function renderPanel() {
  if (mode === 'prepare') {
    const name = stage();
    const fresh = S.new_card(run.fixture);
    const freshWords = fresh.isOk() ? S.card_words(fresh[0]).join() : null;
    if (name === 'raising') {
      const dead = run.fallen.toArray();
      panel.innerHTML = `
        <p><strong>${escape(T.copy.raising)}</strong> ${escape(T.copy.raisingPrice)}</p>
        <div class="dead">${dead
          .map((s) => {
            const cost = S.raise_cost(run, s);
            return `<button class="card" data-do="raise" data-id="${s.id}" ${run.divinity < cost ? 'disabled' : ''}>
              <span>${escape(describe(s))}</span><b>${cost} ✨</b>
            </button>`;
          })
          .join('')}</div>
        <div class="row"><button class="btn quiet" data-do="buried">${escape(dead.length ? T.copy.leaveThem : T.copy.seeCards)}</button></div>`;
    } else if (name === 'choosing') {
      panel.innerHTML = `
        <p><strong>${escape(T.copy.draft(run.picks))}</strong></p>
        <div class="hand">${run.hand.toArray().map((c, i) => cardHtml(c, i, 'pick', null, true)).join('')}</div>`;
    } else if (name === 'applying') {
      const c = cardParts(run.stage.card);
      panel.innerHTML = `
        <p><strong>Tap a ${escape(T.words.unit)} to give the ${escape(c.name)} ${c.face} to.</strong> ${escape(c.blurb)}</p>
        <div class="row"><button class="btn quiet" data-do="putback">Put the card back</button></div>`;
    } else {
      const hand = run.hand.toArray();
      const note =
        freshWords && hand.some((c) => S.card_words(c).join() === freshWords)
          ? `<p class="note"><strong>${escape(cardParts(fresh[0]).name)}.</strong> ${escape(T.copy.newInDeck)}</p>`
          : '';
      panel.innerHTML = `
        ${note}
        <p><strong>${escape(T.copy.place)}</strong> ${escape(T.copy.hold)}</p>
        <div class="row"><button class="btn" data-do="fight">Fight</button></div>
        <p>${escape(hand.length ? T.copy.market : T.copy.marketEmpty)}</p>
        <div class="hand">${hand.map((c, i) => cardHtml(c, i, 'buy', freshWords, S.can_buy(run, i))).join('')}</div>`;
    }
  } else if (mode === 'fight') {
    panel.innerHTML = `
      <div class="ticker"><small>Commentary</small><span id="ticker">${escape(tickerLine)}</span></div>
      <div class="row">
        <p style="flex:1"><strong>${escape(T.copy.bless)}</strong> Glowing ✨ means you can afford it.</p>
        <button class="btn quiet small" data-do="speed">${fast ? '▶▶ ×2' : '▶ ×1'}</button>
      </div>`;
  } else if (mode === 'result') {
    const toll = F.toll(fight);
    const left = F.count(fight, new F.Away());
    const over = ['won', 'lost'].includes(S.stage_name(next));
    const line =
      left === 0
        ? `<strong>${escape(T.copy.flockBeaten)}</strong>`
        : `<strong>${left} ${left === 1 ? T.words.enemy : T.words.enemies} still standing.</strong> They take ${toll} ${T.words.score}.`;
    const lost = lastFallen.length
      ? `Lost: ${escape(lastFallen.join(', '))}.`
      : escape(T.copy.noneLost);
    const bonus = over ? '' : ` Plus ${S.round_bonus} for completing the round.`;
    panel.innerHTML = `
      <p class="result">${line}</p>
      <p>${lost} You earned ${fight.earned} ${T.words.currency} from the fight.${bonus}</p>
      <div class="row"><button class="btn" data-do="next">${over ? 'Final whistle' : lastFallen.length ? 'See to the dead' : 'On to the market'}</button></div>`;
  } else {
    panel.innerHTML = '';
  }
}

function say(line, force = false) {
  const now = performance.now();
  if (!force && now - tickerAt < 2200) return;
  tickerLine = line;
  tickerAt = now;
  const el = $('ticker');
  if (el) el.textContent = line;
}

// ------------------------------------------------------------------ Input

function cellAt(event) {
  const rect = board.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * COLS;
  const y = ((event.clientY - rect.top) / rect.height) * ROWS;
  return { x, y, col: Math.floor(x), row: Math.floor(y) };
}

function soldierAt(col, row) {
  return run.army.toArray().find((s) => s.col === col && s.row === row) ?? null;
}

function act(change) {
  run = change;
  saveRun();
  renderHud();
  renderPanel();
}

board.addEventListener('pointerdown', (event) => {
  event.preventDefault();
  const at = cellAt(event);
  if (mode === 'fight') {
    bless(at.col, at.row);
    return;
  }
  if (mode !== 'prepare' || stage() === 'raising') return;
  const soldier = soldierAt(at.col, at.row);
  if (stage() === 'applying') {
    if (soldier) act(S.apply(run, soldier.id));
    return;
  }
  if (soldier) {
    drag = { id: soldier.id, x: at.x, y: at.y, from: soldier, moved: false };
    board.setPointerCapture(event.pointerId);
  } else if (selected !== null) {
    act(S.move(run, selected, at.col, at.row));
    selected = null;
  }
});

board.addEventListener('pointermove', (event) => {
  if (!drag) return;
  const at = cellAt(event);
  drag.x = at.x;
  drag.y = at.y;
  if (at.col !== drag.from.col || at.row !== drag.from.row) drag.moved = true;
});

board.addEventListener('pointerup', (event) => {
  if (!drag) return;
  const at = cellAt(event);
  const { id, from, moved } = drag;
  drag = null;
  if (moved && (at.col !== from.col || at.row !== from.row)) {
    act(S.move(run, id, at.col, at.row));
    selected = null;
  } else if (selected !== null && selected !== id) {
    // Tap one, then tap another: they swap.
    act(S.move(run, selected, from.col, from.row));
    selected = null;
  } else {
    const now = performance.now();
    if (lastTap.id === id && now - lastTap.at < 380) {
      // Double tap: hold your ground, or stop holding it.
      act(S.toggle_hold(run, id));
      selected = null;
      lastTap = { id: null, at: 0 };
    } else {
      selected = selected === id ? null : id;
      lastTap = { id, at: now };
    }
  }
});

board.addEventListener('pointercancel', () => {
  drag = null;
});

function bless(col, row) {
  const pill = $('divinity-pill');
  if (F.can_empower(fight, col, row)) {
    fight = F.empower(fight, col, row);
    floaters.push({ x: col + 0.5, y: row + 0.5, text: '✨', life: 1, colour: '#ffd166' });
    say(pick(T.commentary.blessed), true);
    renderDivinity();
    return;
  }
  const broke = fight.divinity < F.cost(fight);
  say(pick(broke ? T.commentary.broke : T.commentary.taken), true);
  pill.classList.remove('no');
  void pill.offsetWidth;
  pill.classList.add('no');
}

document.addEventListener('click', (event) => {
  const button = event.target.closest('[data-do]');
  if (!button || button.disabled) return;
  switch (button.dataset.do) {
    case 'new':
      if (loadRun() && mode === 'title' && !confirm('Start a new season? The one in progress will be lost.')) break;
      run = S.new_run(freshSeed());
      enter();
      break;
    case 'continue':
      run = loadRun() ?? S.new_run(freshSeed());
      enter();
      break;
    case 'title':
      showTitle();
      break;
    case 'copy':
      navigator.clipboard?.writeText(resultText()).then(
        () => (button.textContent = 'Copied'),
        () => (button.textContent = "Couldn't copy"),
      );
      break;
    case 'pick':
      act(S.pick(run, Number(button.dataset.index)));
      break;
    case 'putback':
      act(S.put_back(run));
      break;
    case 'raise':
      act(S.raise(run, Number(button.dataset.id)));
      break;
    case 'buried':
      act(S.done_raising(run));
      break;
    case 'buy':
      act(S.buy(run, Number(button.dataset.index)));
      break;
    case 'fight':
      if (stage() !== 'ready') break;
      run = S.begin(run);
      // Saved as started, so reloading the page can't take the fight back.
      saveRun();
      startFight();
      break;
    case 'speed':
      fast = !fast;
      store.set(SPEED_KEY, fast);
      renderPanel();
      break;
    case 'next':
      afterResult();
      break;
  }
});

$('sound').addEventListener('click', () => {
  soundOn = !soundOn;
  store.set(SOUND_KEY, soundOn);
  if (!soundOn) hush();
  renderSound();
});

function renderSound() {
  $('sound').textContent = soundOn ? '🔊' : '🔇';
  $('sound').setAttribute('aria-pressed', String(soundOn));
  $('sound').setAttribute('aria-label', soundOn ? 'Sound on' : 'Sound off');
}

// ------------------------------------------------------------------- Tick

/// How a unit is drawn: where it is sliding from and to, and any lunge or
/// flinch in progress. The rules only know whole squares; this is the
/// movement in between.
function actorFor(u, now) {
  let a = actors.get(u.id);
  if (!a) {
    a = { col: u.col, row: u.row, fromX: u.col, fromY: u.row, movedAt: -1e9, moveMs: 1, lungeAt: -1e9, lx: 0, ly: 0, hitAt: -1e9 };
    actors.set(u.id, a);
  }
  if (a.col !== u.col || a.row !== u.row) {
    const at = placeOf(a, now);
    a.fromX = at.x;
    a.fromY = at.y;
    a.col = u.col;
    a.row = u.row;
    a.movedAt = now;
    a.moveMs = Math.max(120, Math.min(700, (u.stride * 1000) / (fast ? 2 : 1)));
  }
  return a;
}

function placeOf(a, now) {
  const t = Math.min(1, (now - a.movedAt) / a.moveMs);
  const ease = t * (2 - t);
  let x = a.fromX + (a.col - a.fromX) * ease;
  let y = a.fromY + (a.row - a.fromY) * ease;
  // A lunge: out towards the target and back.
  const l = (now - a.lungeAt) / 240;
  if (l >= 0 && l < 1) {
    const reach = Math.sin(l * Math.PI) * 0.38;
    x += a.lx * reach;
    y += a.ly * reach;
  }
  // A flinch: a short shake when hit.
  const h = (now - a.hitAt) / 200;
  if (h >= 0 && h < 1) x += Math.sin(h * Math.PI * 4) * 0.06 * (1 - h);
  return { x, y, flash: h >= 0 && h < 0.5 };
}

function tick() {
  const now = performance.now();
  for (const u of fight.units.toArray()) actorFor(u, now);
  fight = F.step(fight);
  for (const u of fight.units.toArray()) actorFor(u, now);

  for (const e of fight.events.toArray()) {
    if (e instanceof F.Struck) {
      const by = actors.get(e.by);
      const target = actors.get(e.target);
      const dx = e.col - e.from_col;
      const dy = e.row - e.from_row;
      const far = Math.hypot(dx, dy) || 1;
      if (e.thrown) {
        shots.push({ x0: e.from_col, y0: e.from_row, x1: e.col, y1: e.row, at: now, ms: 60 * far + 80, target: e.target });
        if (by) Object.assign(by, { lungeAt: now, lx: (-dx / far) * 0.4, ly: (-dy / far) * 0.4 });
      } else {
        if (by) Object.assign(by, { lungeAt: now, lx: dx / far, ly: dy / far });
        if (target) target.hitAt = now + 110;
      }
    } else if (e instanceof F.Fell) {
      actors.delete(e.id);
      if (e.side instanceof F.Away) {
        floaters.push({ x: e.col + 0.5, y: e.row + 0.5, text: `+${e.paid} ✨`, life: 1, colour: '#ffd166' });
        say(pick(e.role instanceof F.Boss ? T.commentary.bossFell : T.commentary.awayFell), e.role instanceof F.Boss);
      } else {
        floaters.push({ x: e.col + 0.5, y: e.row + 0.5, text: '💥', life: 1, colour: '#ef6f6c' });
        say(pick(T.commentary.homeFell(nameOf(e.id))));
        const turtle = $('turtle');
        turtle.classList.remove('flinch');
        void turtle.offsetWidth;
        turtle.classList.add('flinch');
      }
    }
  }
  renderDivinity();
  if (F.outcome_name(fight) !== 'running') endFight();
}

function step() {
  for (const f of floaters) f.life -= 0.07;
  floaters = floaters.filter((f) => f.life > 0);
  if (mode === 'fight') tick();
  if (mode === 'fight' && fast) tick();
}

// ------------------------------------------------------------------- Draw

function sizeBoard() {
  const scale = Math.min(3, window.devicePixelRatio || 1);
  board.width = COLS * CELL * scale;
  board.height = ROWS * CELL * scale;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
}

function drawGround() {
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const dark = (col + row) % 2 === 0;
      const x = col * CELL;
      const y = row * CELL;
      if (rough.has(F.cell(col, row))) {
        ctx.fillStyle = dark ? '#1a2029' : '#1d242e';
        ctx.fillRect(x, y, CELL, CELL);
        // Rubble: a few fixed specks so rough ground reads as rough.
        ctx.fillStyle = 'rgba(255,255,255,0.09)';
        for (let i = 0; i < 4; i++) {
          const k = (col * 31 + row * 17 + i * 13) % 23;
          ctx.fillRect(x + 6 + ((k * 7) % 36), y + 6 + ((k * 11) % 36), 5 + (k % 4), 3 + (k % 3));
        }
      } else if (col < S.home_cols) {
        ctx.fillStyle = dark ? '#2f4858' : '#345266';
        ctx.fillRect(x, y, CELL, CELL);
      } else if (col >= S.home_cols + S.gap_cols) {
        ctx.fillStyle = dark ? '#4a3f35' : '#55493d';
        ctx.fillRect(x, y, CELL, CELL);
      } else {
        // A path through no man's land.
        ctx.fillStyle = dark ? '#8a7a55' : '#96855e';
        ctx.fillRect(x, y, CELL, CELL);
      }
    }
  }
}

function drawPatches() {
  if (!fight) return;
  for (const p of fight.patches.toArray()) {
    const left = p.until - fight.tick;
    if (left <= 0) continue;
    const fade = Math.min(1, left / 10);
    const pulse = 0.26 + 0.08 * Math.sin(performance.now() / 140);
    ctx.fillStyle = `rgba(255, 209, 102, ${pulse * fade})`;
    ctx.strokeStyle = `rgba(255, 209, 102, ${0.9 * fade})`;
    ctx.lineWidth = 2;
    const x = Math.max(0, p.col - 1) * CELL;
    const y = Math.max(0, p.row - 1) * CELL;
    const w = (Math.min(COLS - 1, p.col + 1) + 1) * CELL - x;
    const h = (Math.min(ROWS - 1, p.row + 1) + 1) * CELL - y;
    ctx.fillRect(x, y, w, h);
    ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
  }
}

function drawFace(face, x, y, size, wide = 1, tall = 1, flip = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip ? -wide : wide, tall);
  ctx.font = `${size}px system-ui, "Apple Color Emoji", "Segoe UI Emoji", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#fff';
  ctx.fillText(face, 0, size * 0.06);
  ctx.restore();
}

function drawHealth(x, y, width, share, colour) {
  ctx.fillStyle = 'rgba(0,0,0,0.6)';
  ctx.fillRect(x - width / 2, y, width, 4);
  ctx.fillStyle = colour;
  ctx.fillRect(x - width / 2, y, width * Math.max(0, Math.min(1, share)), 4);
}

/// The small shield worn by a unit told to hold its ground.
function drawShield(x, y) {
  ctx.beginPath();
  ctx.moveTo(x - 6, y - 6);
  ctx.lineTo(x + 6, y - 6);
  ctx.lineTo(x + 6, y + 1);
  ctx.quadraticCurveTo(x + 5, y + 7, x, y + 9);
  ctx.quadraticCurveTo(x - 5, y + 7, x - 6, y + 1);
  ctx.closePath();
  ctx.fillStyle = '#4c9be8';
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = '#eaf4ff';
  ctx.stroke();
}

function drawPips(x, y, level) {
  ctx.fillStyle = '#ffd166';
  for (let i = 0; i < level - 1; i++) {
    ctx.beginPath();
    ctx.arc(x + (i - (level - 2) / 2) * 7, y, 2.6, 0, Math.PI * 2);
    ctx.fill();
  }
}

/// A stone man: no ring. The build is the shape, and a small tinted shadow
/// on the ground.
function drawHome(x, y, build, role, level, share, o = {}) {
  const b = T.builds[build] ?? T.builds.heavy;
  const px = (x + 0.5) * CELL;
  const py = (y + 0.5) * CELL;
  ctx.beginPath();
  ctx.ellipse(px, py + CELL * 0.33, CELL * 0.3 * b.wide, CELL * 0.1, 0, 0, Math.PI * 2);
  ctx.fillStyle = b.colour;
  ctx.globalAlpha = o.lifted ? 0.95 : 0.55;
  ctx.fill();
  ctx.globalAlpha = 1;
  if (o.glow || o.lifted) {
    ctx.shadowColor = o.lifted ? '#ffffff' : '#ffd166';
    ctx.shadowBlur = 14;
  }
  if (o.flash) ctx.filter = 'brightness(2.2)';
  drawFace(T.homeFace, px, py - (o.lifted ? 4 : 0), CELL * 0.68, b.wide, b.tall);
  ctx.filter = 'none';
  ctx.shadowBlur = 0;
  const badge = T.carvings[role]?.badge;
  if (badge) drawFace(badge, px + CELL * 0.3, py - CELL * 0.26, CELL * 0.32);
  if (o.hold) drawShield(px - CELL * 0.3, py + CELL * 0.18);
  drawPips(px, py - CELL * 0.42, level);
  if (share !== null) drawHealth(px, py + CELL * 0.4, CELL * 0.7, share, '#6fe3a5');
}

function drawAway(x, y, role, level, share, flash) {
  const a = T.away[role] ?? T.away.plain;
  const px = (x + 0.5) * CELL;
  const py = (y + 0.5) * CELL;
  const size = CELL * 0.66 * a.size * (1 + 0.08 * (level - 1));
  if (flash) ctx.filter = 'brightness(2.2)';
  // Chicken faces look left as drawn, which is the way they are going.
  drawFace(a.face, px, py, size);
  ctx.filter = 'none';
  drawPips(px, py - size * 0.62, level);
  if (share !== null) drawHealth(px, py + size * 0.56, CELL * 0.6 * a.size, share, '#ef6f6c');
}

function draw() {
  const now = performance.now();
  ctx.clearRect(0, 0, COLS * CELL, ROWS * CELL);
  drawGround();
  if (!run) return;
  const army = run.army.toArray();
  const builds = new Map(army.map((s) => [s.id, S.build_name(s.build)]));

  if (fight) {
    drawPatches();
    // Back rows first, so units lower down the screen overlap those above.
    const units = fight.units.toArray().slice().sort((a, b) => a.row - b.row);
    for (const u of units) {
      const at = placeOf(actorFor(u, now), now);
      const share = u.hp / u.max_hp;
      const role = F.role_name(u.role);
      if (F.is_home(u)) {
        drawHome(at.x, at.y, builds.get(u.id), role, u.level, share, { glow: F.blessed(fight, u.col, u.row), flash: at.flash, hold: u.hold });
      } else {
        drawAway(at.x, at.y, role, u.level, share, at.flash);
      }
    }
    shots = shots.filter((s) => {
      const t = (now - s.at) / s.ms;
      if (t >= 1) {
        const target = actors.get(s.target);
        if (target) target.hitAt = now;
        return false;
      }
      const x = (s.x0 + (s.x1 - s.x0) * t + 0.5) * CELL;
      const y = (s.y0 + (s.y1 - s.y0) * t + 0.5) * CELL - Math.sin(t * Math.PI) * CELL * 0.5;
      ctx.beginPath();
      ctx.arc(x, y, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = '#d9d2c2';
      ctx.fill();
      return true;
    });
  } else {
    for (const u of S.away_units(run.fixture).toArray()) drawAway(u.col, u.row, F.role_name(u.role), u.level, null, false);
    const applying = stage() === 'applying';
    const blink = Math.sin(now / 180) > 0;
    for (const s of army) {
      if (drag && drag.moved && drag.id === s.id) continue;
      drawHome(s.col, s.row, S.build_name(s.build), F.role_name(s.role), s.level, null, {
        glow: applying && blink && S.fits(run, s.id),
        lifted: selected === s.id,
        hold: s.hold,
      });
    }
    if (drag && drag.moved) {
      const s = drag.from;
      drawHome(drag.x - 0.5, drag.y - 0.5, S.build_name(s.build), F.role_name(s.role), s.level, null, { lifted: true, hold: s.hold });
    }
    const named = selected !== null ? army.find((s) => s.id === selected) : null;
    if (named) {
      ctx.font = `600 11px system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#fff';
      ctx.fillText(nameOf(named.id), (named.col + 0.5) * CELL, (named.row + 0.5) * CELL + CELL * 0.46);
    }
  }

  for (const f of floaters) {
    ctx.globalAlpha = Math.max(0, f.life);
    ctx.font = `700 ${CELL * 0.34}px system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = f.colour;
    ctx.fillText(f.text, f.x * CELL, (f.y - (1 - f.life) * 0.9) * CELL);
    ctx.globalAlpha = 1;
  }
}

// ------------------------------------------------------------------ Start

sizeBoard();
window.addEventListener('resize', sizeBoard);
renderSound();
showTitle();
loop({ tickMs: TICK_MS, step, draw });
