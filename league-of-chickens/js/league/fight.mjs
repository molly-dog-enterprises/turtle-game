import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $set from "../gleam_stdlib/gleam/set.mjs";
import {
  Ok,
  Error,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  remainderInt,
  divideInt,
  isEqual,
} from "./gleam.mjs";
import * as $rng from "./rng.mjs";

export class Home extends $CustomType {}
export const Side$Home$const = new Home();
export const Side$Home = () => Side$Home$const;
export const Side$isHome = (value) => value instanceof Home;

export class Away extends $CustomType {}
export const Side$Away$const = new Away();
export const Side$Away = () => Side$Away$const;
export const Side$isAway = (value) => value instanceof Away;

/**
 * No special behaviour. Walks at the nearest enemy and hits it.
 */
export class Plain extends $CustomType {}
export const Role$Plain$const = new Plain();
export const Role$Plain = () => Role$Plain$const;
export const Role$isPlain = (value) => value instanceof Plain;

/**
 * Draws attacks.
 */
export class Guard extends $CustomType {}
export const Role$Guard$const = new Guard();
export const Role$Guard = () => Role$Guard$const;
export const Role$isGuard = (value) => value instanceof Guard;

/**
 * Attacks from a distance, over rough ground.
 */
export class Ranged extends $CustomType {}
export const Role$Ranged$const = new Ranged();
export const Role$Ranged = () => Role$Ranged$const;
export const Role$isRanged = (value) => value instanceof Ranged;

/**
 * Goes for the enemy's back line.
 */
export class Flanker extends $CustomType {}
export const Role$Flanker$const = new Flanker();
export const Role$Flanker = () => Role$Flanker$const;
export const Role$isFlanker = (value) => value instanceof Flanker;

/**
 * Fast and weak.
 */
export class Runt extends $CustomType {}
export const Role$Runt$const = new Runt();
export const Role$Runt = () => Role$Runt$const;
export const Role$isRunt = (value) => value instanceof Runt;

/**
 * Speeds up its whole side while it lives.
 */
export class Herald extends $CustomType {}
export const Role$Herald$const = new Herald();
export const Role$Herald = () => Role$Herald$const;
export const Role$isHerald = (value) => value instanceof Herald;

export class Boss extends $CustomType {}
export const Role$Boss$const = new Boss();
export const Role$Boss = () => Role$Boss$const;
export const Role$isBoss = (value) => value instanceof Boss;

export class Unit extends $CustomType {
  constructor(id, side, role, level, col, row, hp, max_hp, attack, cooldown, stride, range, wait, step, hold, value, toll) {
    super();
    this.id = id;
    this.side = side;
    this.role = role;
    this.level = level;
    this.col = col;
    this.row = row;
    this.hp = hp;
    this.max_hp = max_hp;
    this.attack = attack;
    this.cooldown = cooldown;
    this.stride = stride;
    this.range = range;
    this.wait = wait;
    this.step = step;
    this.hold = hold;
    this.value = value;
    this.toll = toll;
  }
}
export const Unit$Unit = (id, side, role, level, col, row, hp, max_hp, attack, cooldown, stride, range, wait, step, hold, value, toll) =>
  new Unit(id,
  side,
  role,
  level,
  col,
  row,
  hp,
  max_hp,
  attack,
  cooldown,
  stride,
  range,
  wait,
  step,
  hold,
  value,
  toll);
export const Unit$isUnit = (value) => value instanceof Unit;
export const Unit$Unit$id = (value) => value.id;
export const Unit$Unit$0 = (value) => value.id;
export const Unit$Unit$side = (value) => value.side;
export const Unit$Unit$1 = (value) => value.side;
export const Unit$Unit$role = (value) => value.role;
export const Unit$Unit$2 = (value) => value.role;
export const Unit$Unit$level = (value) => value.level;
export const Unit$Unit$3 = (value) => value.level;
export const Unit$Unit$col = (value) => value.col;
export const Unit$Unit$4 = (value) => value.col;
export const Unit$Unit$row = (value) => value.row;
export const Unit$Unit$5 = (value) => value.row;
export const Unit$Unit$hp = (value) => value.hp;
export const Unit$Unit$6 = (value) => value.hp;
export const Unit$Unit$max_hp = (value) => value.max_hp;
export const Unit$Unit$7 = (value) => value.max_hp;
export const Unit$Unit$attack = (value) => value.attack;
export const Unit$Unit$8 = (value) => value.attack;
export const Unit$Unit$cooldown = (value) => value.cooldown;
export const Unit$Unit$9 = (value) => value.cooldown;
export const Unit$Unit$stride = (value) => value.stride;
export const Unit$Unit$10 = (value) => value.stride;
export const Unit$Unit$range = (value) => value.range;
export const Unit$Unit$11 = (value) => value.range;
export const Unit$Unit$wait = (value) => value.wait;
export const Unit$Unit$12 = (value) => value.wait;
export const Unit$Unit$step = (value) => value.step;
export const Unit$Unit$13 = (value) => value.step;
export const Unit$Unit$hold = (value) => value.hold;
export const Unit$Unit$14 = (value) => value.hold;
export const Unit$Unit$value = (value) => value.value;
export const Unit$Unit$15 = (value) => value.value;
export const Unit$Unit$toll = (value) => value.toll;
export const Unit$Unit$16 = (value) => value.toll;

export class Patch extends $CustomType {
  constructor(col, row, until) {
    super();
    this.col = col;
    this.row = row;
    this.until = until;
  }
}
export const Patch$Patch = (col, row, until) => new Patch(col, row, until);
export const Patch$isPatch = (value) => value instanceof Patch;
export const Patch$Patch$col = (value) => value.col;
export const Patch$Patch$0 = (value) => value.col;
export const Patch$Patch$row = (value) => value.row;
export const Patch$Patch$1 = (value) => value.row;
export const Patch$Patch$until = (value) => value.until;
export const Patch$Patch$2 = (value) => value.until;

export class Tap extends $CustomType {
  constructor(tick, col, row) {
    super();
    this.tick = tick;
    this.col = col;
    this.row = row;
  }
}
export const Tap$Tap = (tick, col, row) => new Tap(tick, col, row);
export const Tap$isTap = (value) => value instanceof Tap;
export const Tap$Tap$tick = (value) => value.tick;
export const Tap$Tap$0 = (value) => value.tick;
export const Tap$Tap$col = (value) => value.col;
export const Tap$Tap$1 = (value) => value.col;
export const Tap$Tap$row = (value) => value.row;
export const Tap$Tap$2 = (value) => value.row;

export class Running extends $CustomType {}
export const Outcome$Running$const = new Running();
export const Outcome$Running = () => Outcome$Running$const;
export const Outcome$isRunning = (value) => value instanceof Running;

export class HomeWon extends $CustomType {}
export const Outcome$HomeWon$const = new HomeWon();
export const Outcome$HomeWon = () => Outcome$HomeWon$const;
export const Outcome$isHomeWon = (value) => value instanceof HomeWon;

export class AwayWon extends $CustomType {}
export const Outcome$AwayWon$const = new AwayWon();
export const Outcome$AwayWon = () => Outcome$AwayWon$const;
export const Outcome$isAwayWon = (value) => value instanceof AwayWon;

export class TimeUp extends $CustomType {}
export const Outcome$TimeUp$const = new TimeUp();
export const Outcome$TimeUp = () => Outcome$TimeUp$const;
export const Outcome$isTimeUp = (value) => value instanceof TimeUp;

export class Struck extends $CustomType {
  constructor(by, target, from_col, from_row, col, row, thrown) {
    super();
    this.by = by;
    this.target = target;
    this.from_col = from_col;
    this.from_row = from_row;
    this.col = col;
    this.row = row;
    this.thrown = thrown;
  }
}
export const Event$Struck = (by, target, from_col, from_row, col, row, thrown) =>
  new Struck(by, target, from_col, from_row, col, row, thrown);
export const Event$isStruck = (value) => value instanceof Struck;
export const Event$Struck$by = (value) => value.by;
export const Event$Struck$0 = (value) => value.by;
export const Event$Struck$target = (value) => value.target;
export const Event$Struck$1 = (value) => value.target;
export const Event$Struck$from_col = (value) => value.from_col;
export const Event$Struck$2 = (value) => value.from_col;
export const Event$Struck$from_row = (value) => value.from_row;
export const Event$Struck$3 = (value) => value.from_row;
export const Event$Struck$col = (value) => value.col;
export const Event$Struck$4 = (value) => value.col;
export const Event$Struck$row = (value) => value.row;
export const Event$Struck$5 = (value) => value.row;
export const Event$Struck$thrown = (value) => value.thrown;
export const Event$Struck$6 = (value) => value.thrown;

export class Fell extends $CustomType {
  constructor(id, side, role, col, row, paid) {
    super();
    this.id = id;
    this.side = side;
    this.role = role;
    this.col = col;
    this.row = row;
    this.paid = paid;
  }
}
export const Event$Fell = (id, side, role, col, row, paid) =>
  new Fell(id, side, role, col, row, paid);
export const Event$isFell = (value) => value instanceof Fell;
export const Event$Fell$id = (value) => value.id;
export const Event$Fell$0 = (value) => value.id;
export const Event$Fell$side = (value) => value.side;
export const Event$Fell$1 = (value) => value.side;
export const Event$Fell$role = (value) => value.role;
export const Event$Fell$2 = (value) => value.role;
export const Event$Fell$col = (value) => value.col;
export const Event$Fell$3 = (value) => value.col;
export const Event$Fell$row = (value) => value.row;
export const Event$Fell$4 = (value) => value.row;
export const Event$Fell$paid = (value) => value.paid;
export const Event$Fell$5 = (value) => value.paid;

export class Fight extends $CustomType {
  constructor(units, rough, tick, seed, divinity, earned, empowers, patches, events, outcome) {
    super();
    this.units = units;
    this.rough = rough;
    this.tick = tick;
    this.seed = seed;
    this.divinity = divinity;
    this.earned = earned;
    this.empowers = empowers;
    this.patches = patches;
    this.events = events;
    this.outcome = outcome;
  }
}
export const Fight$Fight = (units, rough, tick, seed, divinity, earned, empowers, patches, events, outcome) =>
  new Fight(units,
  rough,
  tick,
  seed,
  divinity,
  earned,
  empowers,
  patches,
  events,
  outcome);
export const Fight$isFight = (value) => value instanceof Fight;
export const Fight$Fight$units = (value) => value.units;
export const Fight$Fight$0 = (value) => value.units;
export const Fight$Fight$rough = (value) => value.rough;
export const Fight$Fight$1 = (value) => value.rough;
export const Fight$Fight$tick = (value) => value.tick;
export const Fight$Fight$2 = (value) => value.tick;
export const Fight$Fight$seed = (value) => value.seed;
export const Fight$Fight$3 = (value) => value.seed;
export const Fight$Fight$divinity = (value) => value.divinity;
export const Fight$Fight$4 = (value) => value.divinity;
export const Fight$Fight$earned = (value) => value.earned;
export const Fight$Fight$5 = (value) => value.earned;
export const Fight$Fight$empowers = (value) => value.empowers;
export const Fight$Fight$6 = (value) => value.empowers;
export const Fight$Fight$patches = (value) => value.patches;
export const Fight$Fight$7 = (value) => value.patches;
export const Fight$Fight$events = (value) => value.events;
export const Fight$Fight$8 = (value) => value.events;
export const Fight$Fight$outcome = (value) => value.outcome;
export const Fight$Fight$9 = (value) => value.outcome;

class Hit extends $CustomType {
  constructor(by, target, amount) {
    super();
    this.by = by;
    this.target = target;
    this.amount = amount;
  }
}

export const cols = 14;

export const cost_step = 2;

export const first_cost = 4;

export const rows = 7;

/**
 * How long a blessed patch lasts: 6 seconds.
 */
export const patch_ticks = 60;

/**
 * The hard limit: 60 seconds.
 */
export const max_ticks = 600;

/**
 * Reach of a unit that fights hand to hand: the eight squares around it.
 */
export const melee = 1.5;

/**
 * The small shield a unit gets for holding its ground.
 * 
 * @ignore
 */
const held_defence = 0.85;

const blessed_defence = 0.5;

const blessed_attack = 2.0;

const dt = 0.1;

/**
 * How much faster the Away side moves and attacks while a Herald lives.
 * 
 * @ignore
 */
const herald_pace = 1.3;

export const ticks_per_second = 10;

/**
 * A square's number: columns count along, rows count down.
 */
export function cell(col, row) {
  return row * cols + col;
}

export function new$(units, rough, seed, divinity) {
  return new Fight(
    units,
    rough,
    0,
    $rng.next(seed),
    divinity,
    0,
    0,
    $List$Empty$const,
    $List$Empty$const,
    Outcome$Running$const,
  );
}

/**
 * What the next Empower costs: 4, then 6, then 8.
 */
export function cost(f) {
  return first_cost + cost_step * f.empowers;
}

function in_patch(p, col, row) {
  return ($int.absolute_value(p.col - col) <= 1) && ($int.absolute_value(
    p.row - row,
  ) <= 1);
}

/**
 * Is this square blessed ground right now?
 */
export function blessed(f, col, row) {
  return $list.any(
    f.patches,
    (p) => { return (p.until > f.tick) && in_patch(p, col, row); },
  );
}

export function can_empower(f, col, row) {
  return ((((((f.outcome instanceof Running) && (col >= 0)) && (col < cols)) && (row >= 0)) && (row < rows)) && (f.divinity >= cost(
    f,
  ))) && !blessed(f, col, row);
}

/**
 * Bless a square and its eight neighbours. Does nothing if you can't pay,
 * or if that square is already blessed.
 */
export function empower(f, col, row) {
  let $ = can_empower(f, col, row);
  if ($) {
    return new Fight(
      f.units,
      f.rough,
      f.tick,
      f.seed,
      f.divinity - cost(f),
      f.earned,
      f.empowers + 1,
      listPrepend(new Patch(col, row, f.tick + patch_ticks), f.patches),
      f.events,
      f.outcome,
    );
  } else {
    return f;
  }
}

/**
 * The squares next to this one, forwards first. Units with odd numbers try
 * up before down and the rest the other way, so a crowd spreads out.
 * 
 * @ignore
 */
function neighbours(at, u) {
  let col = remainderInt(at, cols);
  let row = divideInt(at, cols);
  let _block;
  let $ = u.side;
  if ($ instanceof Home) {
    _block = 1;
  } else {
    _block = -1;
  }
  let forward = _block;
  let _block$1;
  let $1 = u.id % 2;
  if ($1 === 0) {
    _block$1 = 1;
  } else {
    _block$1 = -1;
  }
  let turn = _block$1;
  let _pipe = listPrepend(
    [col + forward, row],
    listPrepend(
      [col, row + turn],
      listPrepend(
        [col, row - turn],
        listPrepend([col - forward, row], $List$Empty$const),
      ),
    ),
  );
  let _pipe$1 = $list.filter(
    _pipe,
    (sq) => {
      return (((sq[0] >= 0) && (sq[0] < cols)) && (sq[1] >= 0)) && (sq[1] < rows);
    },
  );
  return $list.map(_pipe$1, (sq) => { return cell(sq[0], sq[1]); });
}

function search(
  loop$u,
  loop$frontier,
  loop$later,
  loop$seen,
  loop$blocked,
  loop$goals
) {
  while (true) {
    let u = loop$u;
    let frontier = loop$frontier;
    let later = loop$later;
    let seen = loop$seen;
    let blocked = loop$blocked;
    let goals = loop$goals;
    if (frontier instanceof $Empty) {
      if (later instanceof $Empty) {
        return new Error(undefined);
      } else {
        loop$u = u;
        loop$frontier = $list.reverse(later);
        loop$later = $List$Empty$const;
        loop$seen = seen;
        loop$blocked = blocked;
        loop$goals = goals;
      }
    } else {
      let rest = frontier.tail;
      let at = frontier.head[0];
      let first = frontier.head[1];
      let $ = $set.contains(goals, at);
      if ($) {
        return new Ok(first);
      } else {
        let $1 = $list.fold(
          neighbours(at, u),
          [later, seen],
          (acc, n) => {
            let $2 = $set.contains(acc[1], n) || $set.contains(blocked, n);
            if ($2) {
              return acc;
            } else {
              return [listPrepend([n, first], acc[0]), $set.insert(acc[1], n)];
            }
          },
        );
        let later$1 = $1[0];
        let seen$1 = $1[1];
        loop$u = u;
        loop$frontier = rest;
        loop$later = later$1;
        loop$seen = seen$1;
        loop$blocked = blocked;
        loop$goals = goals;
      }
    }
  }
}

/**
 * The first step of the shortest way from `start` to any square in `goals`
 * without standing on anything in `blocked`.
 * 
 * @ignore
 */
function first_step(u, start, blocked, goals) {
  let open = $list.filter(
    neighbours(start, u),
    (n) => { return !$set.contains(blocked, n); },
  );
  let seen = $set.from_list(listPrepend(start, open));
  return search(
    u,
    $list.map(open, (n) => { return [n, n]; }),
    $List$Empty$const,
    seen,
    blocked,
    goals,
  );
}

function gap(col, row, t) {
  let dx = $int.to_float(col - t.col);
  let dy = $int.to_float(row - t.row);
  let _pipe = $float.square_root((dx * dx) + (dy * dy));
  return $result.unwrap(_pipe, 0.0);
}

function count_up(loop$from, loop$to, loop$acc) {
  while (true) {
    let from = loop$from;
    let to = loop$to;
    let acc = loop$acc;
    let $ = to <= from;
    if ($) {
      return acc;
    } else {
      loop$from = from;
      loop$to = to - 1;
      loop$acc = listPrepend(to - 1, acc);
    }
  }
}

function every_square() {
  return count_up(0, cols * rows, $List$Empty$const);
}

/**
 * Where this unit steps next: one square along the shortest way to
 * somewhere it can hit an enemy from. It goes round friends if it can. If
 * friends fill the only way through, it follows them and queues.
 * 
 * @ignore
 */
function next_square(u, units, rough, taken) {
  let enemies = $list.filter(units, (t) => { return !isEqual(t.side, u.side); });
  let favoured = $list.filter(
    enemies,
    (t) => {
      return (u.role instanceof Flanker) && (((t.role instanceof Runt) || (t.role instanceof Herald)) || (t.role instanceof Ranged));
    },
  );
  let _block;
  if (favoured instanceof $Empty) {
    _block = enemies;
  } else {
    _block = favoured;
  }
  let targets = _block;
  let start = cell(u.col, u.row);
  let standable = $list.filter(
    every_square(),
    (sq) => {
      return !$set.contains(rough, sq) && $list.any(
        targets,
        (t) => {
          return gap(remainderInt(sq, cols), divideInt(sq, cols), t) <= u.range;
        },
      );
    },
  );
  let free = $list.filter(
    standable,
    (sq) => { return !$set.contains(taken, sq); },
  );
  let $ = first_step(u, start, $set.union(rough, taken), $set.from_list(free));
  if ($ instanceof Ok) {
    return $;
  } else {
    let $1 = first_step(u, start, rough, $set.from_list(standable));
    if ($1 instanceof Ok) {
      let to = $1[0];
      let $2 = $set.contains(taken, to);
      if ($2) {
        return new Error(undefined);
      } else {
        return new Ok(to);
      }
    } else {
      return $1;
    }
  }
}

function on_blessed_ground(f, u) {
  return (u.side instanceof Home) && blessed(f, u.col, u.row);
}

function defence_bonus(f, t) {
  let _block;
  let $ = on_blessed_ground(f, t);
  if ($) {
    _block = blessed_defence;
  } else {
    _block = 1.0;
  }
  let ground = _block;
  let _block$1;
  let $1 = t.hold;
  if ($1) {
    _block$1 = held_defence;
  } else {
    _block$1 = 1.0;
  }
  let dug_in = _block$1;
  return ground * dug_in;
}

function attack_bonus(f, u) {
  let $ = on_blessed_ground(f, u);
  if ($) {
    return blessed_attack;
  } else {
    return 1.0;
  }
}

/**
 * How much closer a target looks than it really is.
 * 
 * @ignore
 */
function lure(u, t) {
  let $ = u.role;
  let $1 = t.role;
  if ($ instanceof Flanker) {
    if ($1 instanceof Guard) {
      return 0.0;
    } else if ($1 instanceof Ranged) {
      return 4.0;
    } else if ($1 instanceof Runt) {
      return 4.0;
    } else if ($1 instanceof Herald) {
      return 4.0;
    } else {
      return 0.0;
    }
  } else if ($1 instanceof Guard) {
    return 2.5;
  } else {
    return 0.0;
  }
}

/**
 * The enemy this unit would hit from where it stands, if any is in reach.
 * 
 * @ignore
 */
function in_reach(u, units) {
  let _pipe = $list.fold(
    units,
    new Error(undefined),
    (best, t) => {
      let d = gap(u.col, u.row, t);
      let $ = (!isEqual(t.side, u.side)) && (d <= u.range);
      if ($) {
        let score = d - lure(u, t);
        if (best instanceof Ok) {
          let best_score = best[0][1];
          if (best_score <= score) {
            return best;
          } else {
            return new Ok([t, score]);
          }
        } else {
          return new Ok([t, score]);
        }
      } else {
        return best;
      }
    },
  );
  return $result.map(_pipe, (pair) => { return pair[0]; });
}

function advance(f) {
  let patches = $list.filter(f.patches, (p) => { return p.until > f.tick; });
  let f$1 = new Fight(
    f.units,
    f.rough,
    f.tick,
    f.seed,
    f.divinity,
    f.earned,
    f.empowers,
    patches,
    f.events,
    f.outcome,
  );
  let herald = $list.any(
    f$1.units,
    (u) => { return (u.side instanceof Away) && (u.role instanceof Herald); },
  );
  let rough = $set.from_list(f$1.rough);
  let taken = $set.from_list(
    $list.map(f$1.units, (u) => { return cell(u.col, u.row); }),
  );
  let $ = $list.fold(
    f$1.units,
    [f$1.seed, taken, $List$Empty$const, $List$Empty$const],
    (acc, u) => {
      let seed = acc[0];
      let taken$1 = acc[1];
      let done = acc[2];
      let hits = acc[3];
      let _block;
      let $1 = u.side;
      if ($1 instanceof Away && herald) {
        _block = herald_pace;
      } else {
        _block = 1.0;
      }
      let pace = _block;
      let u$1 = new Unit(
        u.id,
        u.side,
        u.role,
        u.level,
        u.col,
        u.row,
        u.hp,
        u.max_hp,
        u.attack,
        u.cooldown,
        u.stride,
        u.range,
        $float.max(0.0, u.wait - (dt * pace)),
        $float.max(0.0, u.step - (dt * pace)),
        u.hold,
        u.value,
        u.toll,
      );
      let $2 = in_reach(u$1, f$1.units);
      let $3 = u$1.wait <= 0.0;
      let $4 = (u$1.step <= 0.0) && !u$1.hold;
      if ($2 instanceof Ok) {
        if ($3) {
          let t = $2[0];
          let seed$1 = $rng.next(seed);
          let roll = 0.85 + (0.3 * $rng.unit(seed$1));
          let amount = ((u$1.attack * roll) * attack_bonus(f$1, u$1)) * defence_bonus(
            f$1,
            t,
          );
          let u$2 = new Unit(
            u$1.id,
            u$1.side,
            u$1.role,
            u$1.level,
            u$1.col,
            u$1.row,
            u$1.hp,
            u$1.max_hp,
            u$1.attack,
            u$1.cooldown,
            u$1.stride,
            u$1.range,
            u$1.cooldown,
            u$1.step,
            u$1.hold,
            u$1.value,
            u$1.toll,
          );
          return [
            seed$1,
            taken$1,
            listPrepend(u$2, done),
            listPrepend(new Hit(u$2.id, t.id, amount), hits),
          ];
        } else {
          return [seed, taken$1, listPrepend(u$1, done), hits];
        }
      } else if ($4) {
        let $5 = next_square(u$1, f$1.units, rough, taken$1);
        if ($5 instanceof Ok) {
          let to = $5[0];
          let _block$1;
          let _pipe = taken$1;
          let _pipe$1 = $set.delete$(_pipe, cell(u$1.col, u$1.row));
          _block$1 = $set.insert(_pipe$1, to);
          let taken$2 = _block$1;
          let u$2 = new Unit(
            u$1.id,
            u$1.side,
            u$1.role,
            u$1.level,
            remainderInt(to, cols),
            divideInt(to, cols),
            u$1.hp,
            u$1.max_hp,
            u$1.attack,
            u$1.cooldown,
            u$1.stride,
            u$1.range,
            u$1.wait,
            u$1.stride,
            u$1.hold,
            u$1.value,
            u$1.toll,
          );
          return [seed, taken$2, listPrepend(u$2, done), hits];
        } else {
          return [seed, taken$1, listPrepend(u$1, done), hits];
        }
      } else {
        return [seed, taken$1, listPrepend(u$1, done), hits];
      }
    },
  );
  let seed = $[0];
  let acted = $[2];
  let hits = $[3];
  let acted$1 = $list.reverse(acted);
  let struck = $list.filter_map(
    hits,
    (h) => {
      return $result.try$(
        $list.find(f$1.units, (u) => { return u.id === h.by; }),
        (by) => {
          return $result.map(
            $list.find(f$1.units, (u) => { return u.id === h.target; }),
            (t) => {
              return new Struck(
                h.by,
                h.target,
                by.col,
                by.row,
                t.col,
                t.row,
                by.range > melee,
              );
            },
          );
        },
      );
    },
  );
  let hurt = $list.map(
    acted$1,
    (u) => {
      let damage = $list.fold(
        hits,
        0.0,
        (sum, h) => {
          let $1 = h.target === u.id;
          if ($1) {
            return sum + h.amount;
          } else {
            return sum;
          }
        },
      );
      return new Unit(
        u.id,
        u.side,
        u.role,
        u.level,
        u.col,
        u.row,
        u.hp - damage,
        u.max_hp,
        u.attack,
        u.cooldown,
        u.stride,
        u.range,
        u.wait,
        u.step,
        u.hold,
        u.value,
        u.toll,
      );
    },
  );
  let $1 = $list.partition(hurt, (u) => { return u.hp > 0.0; });
  let alive = $1[0];
  let dead = $1[1];
  let fallen = $list.map(
    dead,
    (u) => {
      let _block;
      let $2 = u.side;
      if ($2 instanceof Home) {
        _block = 0;
      } else {
        _block = u.value * u.level;
      }
      let paid = _block;
      return new Fell(u.id, u.side, u.role, u.col, u.row, paid);
    },
  );
  let paid = $list.fold(
    fallen,
    0,
    (sum, e) => {
      if (e instanceof Fell) {
        let p = e.paid;
        return sum + p;
      } else {
        return sum;
      }
    },
  );
  let tick = f$1.tick + 1;
  let home_left = $list.any(alive, (u) => { return u.side instanceof Home; });
  let away_left = $list.any(alive, (u) => { return u.side instanceof Away; });
  let _block;
  if (away_left) {
    if (home_left) {
      let $2 = tick >= max_ticks;
      if ($2) {
        _block = Outcome$TimeUp$const;
      } else {
        _block = Outcome$Running$const;
      }
    } else {
      _block = Outcome$AwayWon$const;
    }
  } else {
    _block = Outcome$HomeWon$const;
  }
  let outcome = _block;
  return new Fight(
    alive,
    f$1.rough,
    tick,
    seed,
    f$1.divinity + paid,
    f$1.earned + paid,
    f$1.empowers,
    f$1.patches,
    $list.append(struck, fallen),
    outcome,
  );
}

export function step(f) {
  let $ = f.outcome;
  if ($ instanceof Running) {
    return advance(f);
  } else {
    return f;
  }
}

/**
 * World Dominance the surviving Away units take.
 */
export function toll(f) {
  return $list.fold(
    f.units,
    0,
    (sum, u) => {
      let $ = u.side;
      if ($ instanceof Home) {
        return sum;
      } else {
        return sum + u.toll;
      }
    },
  );
}

export function count(f, side) {
  return $list.count(f.units, (u) => { return isEqual(u.side, side); });
}

function run(loop$f, loop$taps) {
  while (true) {
    let f = loop$f;
    let taps = loop$taps;
    let $ = f.outcome;
    if ($ instanceof Running) {
      let f$1 = $list.fold(
        taps,
        f,
        (f, t) => {
          let $1 = t.tick === f.tick;
          if ($1) {
            return empower(f, t.col, t.row);
          } else {
            return f;
          }
        },
      );
      loop$f = step(f$1);
      loop$taps = taps;
    } else {
      return f;
    }
  }
}

/**
 * Run a whole fight from its setup and a list of taps. This is the same
 * fight the shell plays live, with no screen attached.
 */
export function replay(units, rough, seed, divinity, taps) {
  return run(new$(units, rough, seed, divinity), taps);
}

export function role_name(role) {
  if (role instanceof Plain) {
    return "plain";
  } else if (role instanceof Guard) {
    return "guard";
  } else if (role instanceof Ranged) {
    return "ranged";
  } else if (role instanceof Flanker) {
    return "flanker";
  } else if (role instanceof Runt) {
    return "runt";
  } else if (role instanceof Herald) {
    return "herald";
  } else {
    return "boss";
  }
}

export function is_home(u) {
  return u.side instanceof Home;
}

export function outcome_name(f) {
  let $ = f.outcome;
  if ($ instanceof Running) {
    return "running";
  } else if ($ instanceof HomeWon) {
    return "home";
  } else if ($ instanceof AwayWon) {
    return "away";
  } else {
    return "time";
  }
}
