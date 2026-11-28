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

const COLS = F.cols;
const ROWS = F.rows;
const CELL = 60;
const TICK_MS = 1000 / F.ticks_per_second;

const $ = (id) => document.getElementById(id);
const board = $('board');
const ctx = board.getContext('2d');
const panel = $('panel');
const overlay = $('overlay');

// ------------------------------------------------------------------ State

let mode = 'title'; // title | prepare | fight | result | notice | end
let run = null; // the season, as the rules see it
let next = null; // the season after this fight, already saved
let fight = null;
let before = new Map(); // where each unit stood one tick ago
let floaters = []; // "+2" and friends, drifting up the board
let sparks = []; // hit flashes
let selected = null; // soldier id picked up in Prepare
let drag = null; // { id, x, y } while a soldier is being dragged
let tickerLine = '';
let tickerAt = 0;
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
const escape = (text) =>
  String(text).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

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

function saveStats() {
  store.set(STATS_KEY, stats);
}

// ---------------------------------------------------------------- Screens

function showTitle() {
  mode = 'title';
  hush();
  const saved = loadRun();
  const world = stats.renamed
    ? `<s>${escape(T.worldName)}</s> is currently called <b>${escape(stats.renamed)}</b>. Win a season to take the name back.`
    : `${escape(T.worldName)} is yours. For now.`;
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
        <span><b>${stats.best}</b>best Dominance</span>
      </div>
      ${saved ? `<button class="btn" data-do="continue">Continue season (fixture ${saved.fixture} of ${S.fixtures})</button>` : ''}
      <button class="btn ${saved ? 'quiet' : ''}" data-do="new">New season</button>
    </div>`;
  overlay.hidden = false;
}

function showNotice() {
  mode = 'notice';
  const n = T.eraNotice;
  overlay.innerHTML = `
    <div class="sheet">
      <div class="big">⚡</div>
      <h2>${escape(n.heading)}</h2>
      ${n.body.map((line) => `<p>${escape(line)}</p>`).join('')}
      <button class="btn" data-do="noticed">${escape(n.button)}</button>
    </div>`;
  overlay.hidden = false;
  if (soundOn) speak(`${n.heading}. ${n.body[0]}`);
}

function showEnd() {
  mode = 'end';
  const won = stage() === 'won';
  overlay.innerHTML = `
    <div class="sheet">
      <div class="big">${won ? '🌍' : '🐔'}</div>
      <h2>${won ? 'The world is still yours' : 'The chickens own the world'}</h2>
      <p class="world">${
        won
          ? `Six fixtures played. You finished on <b>${run.dominance}</b> Dominance and beat ${run.beaten} of the six flocks outright.`
          : `You made it to fixture ${run.fixture} of ${S.fixtures}. They've renamed the place <b>${escape(stats.renamed)}</b>. It stays that way until you win a season.`
      }</p>
      <button class="btn" data-do="new">New season</button>
      <button class="btn quiet" data-do="title">Back to the title</button>
    </div>`;
  overlay.hidden = false;
}

function startPrepare() {
  mode = 'prepare';
  fight = null;
  selected = null;
  drag = null;
  floaters = [];
  sparks = [];
  overlay.hidden = true;
  saveRun();
  renderHud();
  renderPanel();
}

function startFight() {
  if (stage() !== 'ready') return;
  mode = 'fight';
  selected = null;
  drag = null;
  fight = S.start_fight(run);
  before = new Map();
  const f = fixtureTheme();
  say(T.commentary.kickoff(f), true);
  if (soundOn) speak(T.commentary.kickoff(f));
  renderHud();
  renderPanel();
}

function endFight() {
  mode = 'result';
  // The result is banked the moment the whistle goes, so a refresh can't
  // replay a fight that went badly.
  next = S.finish(run, fight);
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
    saveStats();
  } else {
    store.set(RUN_KEY, S.encode(next));
  }
  renderHud();
  renderPanel();
}

function afterResult() {
  const eraBefore = S.era(run.fixture);
  run = next;
  next = null;
  const name = stage();
  if (name === 'won' || name === 'lost') {
    fight = null;
    renderHud();
    showEnd();
  } else if (S.era(run.fixture) !== eraBefore) {
    startPrepare();
    showNotice();
  } else {
    startPrepare();
  }
}

// -------------------------------------------------------------------- HUD

function renderHud() {
  if (!run) return;
  const f = fixtureTheme();
  const shown = mode === 'result' && next ? next.dominance : run.dominance;
  $('fixture').textContent = `Fixture ${run.fixture} of ${S.fixtures} · Era ${S.era(run.fixture)}`;
  $('flock').innerHTML = `vs ${escape(f.flock)}<small>${escape(f.style)}</small>`;
  $('dominance').textContent = shown;
  const bar = $('dominance-bar');
  bar.style.width = `${(100 * shown) / S.starting_dominance}%`;
  bar.style.background = shown > 10 ? 'var(--green)' : shown > 5 ? 'var(--gold)' : 'var(--red)';
  renderDivinity();
}

function renderDivinity() {
  const pill = $('divinity-pill');
  if (fight) {
    const cost = F.cost(fight);
    $('divinity').textContent = fight.divinity;
    $('cost').textContent = ` · bless for ${cost}`;
    pill.classList.toggle('can', mode === 'fight' && fight.divinity >= cost);
  } else {
    $('divinity').textContent = F.opening_divinity;
    $('cost').textContent = ' · Divinity';
    pill.classList.remove('can');
  }
  const clock = $('clock');
  clock.hidden = !fight;
  if (fight) clock.textContent = `${Math.ceil((F.max_ticks - fight.tick) / F.ticks_per_second)}s`;
}

// ------------------------------------------------------------------ Panel

function cardHtml(card, index) {
  const [kind, what] = S.card_words(card);
  if (kind === 'recruit') {
    const b = T.builds[what];
    return `<button class="card" data-do="pick" data-index="${index}">
      <span class="card-kind">New stone man</span>
      <span class="card-face">${T.homeFace}</span>
      <span class="card-name" style="color:${b.colour}">${escape(b.name)}</span>
      <span class="card-blurb">${escape(b.blurb)}</span>
    </button>`;
  }
  const c = T.carvings[what];
  return `<button class="card" data-do="pick" data-index="${index}">
    <span class="card-kind">Chisel</span>
    <span class="card-face">${c.badge}</span>
    <span class="card-name">${escape(c.name)}</span>
    <span class="card-blurb">${escape(c.blurb)}</span>
  </button>`;
}

function renderPanel() {
  if (mode === 'prepare') {
    const name = stage();
    if (name === 'choosing') {
      panel.innerHTML = `
        <p><strong>Pick one card.</strong> The other two are gone for good.</p>
        <div class="hand">${run.hand.toArray().map(cardHtml).join('')}</div>`;
    } else if (name === 'carving') {
      const c = T.carvings[F.role_name(run.stage.role)];
      panel.innerHTML = `
        <p><strong>Tap a stone man to carve into a ${escape(c.name)} ${c.badge}.</strong> ${escape(c.blurb)}</p>
        <div class="row"><button class="btn quiet" data-do="putback">Put the chisel back</button></div>`;
    } else {
      panel.innerHTML = `
        <p><strong>Place your stone men.</strong> Drag one, or tap one and then tap a square. Bottom half only.</p>
        <div class="row"><button class="btn" data-do="fight">Fight</button></div>`;
    }
  } else if (mode === 'fight') {
    panel.innerHTML = `
      <div class="ticker"><small>Commentary</small><span id="ticker">${escape(tickerLine)}</span></div>
      <p><strong>Tap a square to bless it.</strong> Glowing ✨ means you can afford it.</p>`;
  } else if (mode === 'result') {
    const toll = F.toll(fight);
    const left = F.count(fight, new F.Away());
    const seasonOver = ['won', 'lost'].includes(S.stage_name(next));
    const line =
      left === 0
        ? `<strong>Flock beaten.</strong> No chickens left standing, so no Dominance lost.`
        : `<strong>${left} ${left === 1 ? 'chicken' : 'chickens'} still standing.</strong> They take ${toll} Dominance.`;
    panel.innerHTML = `
      <p class="result">${line}</p>
      <p>You earned ${fight.earned} Divinity and blessed the ground ${fight.empowers} ${fight.empowers === 1 ? 'time' : 'times'}. What you didn't spend drains away.</p>
      <div class="row"><button class="btn" data-do="next">${seasonOver ? 'Final whistle' : 'Next fixture'}</button></div>`;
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
  renderPanel();
}

board.addEventListener('pointerdown', (event) => {
  event.preventDefault();
  const at = cellAt(event);
  if (mode === 'fight') {
    bless(at.col, at.row);
    return;
  }
  if (mode !== 'prepare') return;
  const soldier = soldierAt(at.col, at.row);
  if (stage() === 'carving') {
    if (soldier) act(S.carve(run, soldier.id));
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

function drop(event) {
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
    selected = selected === id ? null : id;
  }
}

board.addEventListener('pointerup', drop);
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
  if (!button) return;
  switch (button.dataset.do) {
    case 'new':
      run = S.new_run(Math.floor(Math.random() * 2_000_000_000) + 1);
      startPrepare();
      break;
    case 'continue':
      run = loadRun() ?? S.new_run(Math.floor(Math.random() * 2_000_000_000) + 1);
      startPrepare();
      break;
    case 'title':
      showTitle();
      break;
    case 'noticed':
      overlay.hidden = true;
      mode = 'prepare';
      break;
    case 'pick':
      act(S.pick(run, Number(button.dataset.index)));
      break;
    case 'putback':
      act(S.put_back(run));
      break;
    case 'fight':
      startFight();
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

function step() {
  for (const f of floaters) f.life -= 0.07;
  floaters = floaters.filter((f) => f.life > 0);
  for (const s of sparks) s.life -= 0.34;
  sparks = sparks.filter((s) => s.life > 0);

  if (mode !== 'fight') return;
  before = new Map(fight.units.toArray().map((u) => [u.id, { x: u.x, y: u.y }]));
  fight = F.step(fight);

  for (const e of fight.events.toArray()) {
    if (e instanceof F.Struck) {
      sparks.push({ x: e.x, y: e.y, life: 1 });
    } else if (e instanceof F.Fell) {
      if (e.side instanceof F.Away) {
        floaters.push({ x: e.x, y: e.y, text: `+${e.paid} ✨`, life: 1, colour: '#ffd166' });
        say(pick(e.role instanceof F.Boss ? T.commentary.bossFell : T.commentary.awayFell), e.role instanceof F.Boss);
      } else {
        floaters.push({ x: e.x, y: e.y, text: '💥', life: 1, colour: '#ef6f6c' });
        say(pick(T.commentary.homeFell));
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
      const home = row >= S.home_row;
      const dark = (col + row) % 2 === 0;
      ctx.fillStyle = home ? (dark ? '#2f4858' : '#345266') : dark ? '#4a3f35' : '#55493d';
      ctx.fillRect(col * CELL, row * CELL, CELL, CELL);
    }
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.25)';
  ctx.setLineDash([6, 6]);
  ctx.beginPath();
  ctx.moveTo(0, S.home_row * CELL);
  ctx.lineTo(COLS * CELL, S.home_row * CELL);
  ctx.stroke();
  ctx.setLineDash([]);
}

function drawPatches() {
  if (!fight) return;
  for (const p of fight.patches.toArray()) {
    const left = p.until - fight.tick;
    if (left <= 0) continue;
    const fade = Math.min(1, left / 10);
    const pulse = 0.28 + 0.08 * Math.sin(performance.now() / 140);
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

function drawFace(face, x, y, size) {
  ctx.font = `${size}px system-ui, "Apple Color Emoji", "Segoe UI Emoji", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#fff';
  ctx.fillText(face, x, y + size * 0.06);
}

function drawHealth(x, y, width, share, colour) {
  ctx.fillStyle = 'rgba(0,0,0,0.55)';
  ctx.fillRect(x - width / 2, y, width, 5);
  ctx.fillStyle = colour;
  ctx.fillRect(x - width / 2, y, width * Math.max(0, Math.min(1, share)), 5);
}

function drawHome(x, y, build, role, share, glow, lifted) {
  const b = T.builds[build] ?? T.builds.heavy;
  const px = x * CELL;
  const py = y * CELL;
  ctx.beginPath();
  ctx.arc(px, py, CELL * 0.4, 0, Math.PI * 2);
  ctx.fillStyle = glow ? 'rgba(255, 209, 102, 0.45)' : 'rgba(0,0,0,0.3)';
  ctx.fill();
  ctx.lineWidth = lifted ? 4 : 3;
  ctx.strokeStyle = lifted ? '#fff' : b.colour;
  ctx.stroke();
  drawFace(T.homeFace, px, py, CELL * 0.5);
  const badge = T.carvings[role]?.badge;
  if (badge) drawFace(badge, px + CELL * 0.27, py - CELL * 0.25, CELL * 0.3);
  if (share !== null) drawHealth(px, py + CELL * 0.4, CELL * 0.7, share, '#6fe3a5');
}

function drawAway(x, y, role, share) {
  const a = T.away[role] ?? T.away.plain;
  const px = x * CELL;
  const py = y * CELL;
  drawFace(a.face, px, py, CELL * 0.62 * a.size);
  if (share !== null) drawHealth(px, py + CELL * 0.36 * a.size, CELL * 0.6 * a.size, share, '#ef6f6c');
}

function draw(alpha) {
  ctx.clearRect(0, 0, COLS * CELL, ROWS * CELL);
  drawGround();
  if (!run) return;
  const builds = new Map(run.army.toArray().map((s) => [s.id, S.build_name(s.build)]));

  if (fight) {
    drawPatches();
    for (const u of fight.units.toArray()) {
      const was = before.get(u.id) ?? u;
      const t = mode === 'fight' ? alpha : 1;
      const x = was.x + (u.x - was.x) * t;
      const y = was.y + (u.y - was.y) * t;
      const share = u.hp / u.max_hp;
      const role = F.role_name(u.role);
      if (F.is_home(u)) {
        const glow = F.blessed(fight, Math.floor(u.x), Math.floor(u.y));
        drawHome(x, y, builds.get(u.id), role, share, glow, false);
      } else {
        drawAway(x, y, role, share);
      }
    }
  } else {
    for (const u of S.away_units(run.fixture).toArray()) drawAway(u.x, u.y, F.role_name(u.role), null);
    const carving = stage() === 'carving';
    for (const s of run.army.toArray()) {
      if (drag && drag.moved && drag.id === s.id) continue;
      const pulse = carving && Math.sin(performance.now() / 180) > 0;
      drawHome(s.col + 0.5, s.row + 0.5, S.build_name(s.build), F.role_name(s.role), null, pulse, selected === s.id);
    }
    if (drag && drag.moved) {
      const s = drag.from;
      drawHome(drag.x, drag.y, S.build_name(s.build), F.role_name(s.role), null, false, true);
    }
  }

  for (const s of sparks) {
    ctx.beginPath();
    ctx.arc(s.x * CELL, s.y * CELL, CELL * 0.3 * (1.2 - s.life), 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(255,255,255,${s.life * 0.8})`;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  for (const f of floaters) {
    ctx.globalAlpha = Math.max(0, f.life);
    ctx.font = `700 ${CELL * 0.32}px system-ui, sans-serif`;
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
