import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import {
  Ok,
  Error,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  divideFloat,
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
 * Attacks from a distance.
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
  constructor(id, side, role, x, y, hp, max_hp, attack, cooldown, speed, range, wait, value, toll) {
    super();
    this.id = id;
    this.side = side;
    this.role = role;
    this.x = x;
    this.y = y;
    this.hp = hp;
    this.max_hp = max_hp;
    this.attack = attack;
    this.cooldown = cooldown;
    this.speed = speed;
    this.range = range;
    this.wait = wait;
    this.value = value;
    this.toll = toll;
  }
}
export const Unit$Unit = (id, side, role, x, y, hp, max_hp, attack, cooldown, speed, range, wait, value, toll) =>
  new Unit(id,
  side,
  role,
  x,
  y,
  hp,
  max_hp,
  attack,
  cooldown,
  speed,
  range,
  wait,
  value,
  toll);
export const Unit$isUnit = (value) => value instanceof Unit;
export const Unit$Unit$id = (value) => value.id;
export const Unit$Unit$0 = (value) => value.id;
export const Unit$Unit$side = (value) => value.side;
export const Unit$Unit$1 = (value) => value.side;
export const Unit$Unit$role = (value) => value.role;
export const Unit$Unit$2 = (value) => value.role;
export const Unit$Unit$x = (value) => value.x;
export const Unit$Unit$3 = (value) => value.x;
export const Unit$Unit$y = (value) => value.y;
export const Unit$Unit$4 = (value) => value.y;
export const Unit$Unit$hp = (value) => value.hp;
export const Unit$Unit$5 = (value) => value.hp;
export const Unit$Unit$max_hp = (value) => value.max_hp;
export const Unit$Unit$6 = (value) => value.max_hp;
export const Unit$Unit$attack = (value) => value.attack;
export const Unit$Unit$7 = (value) => value.attack;
export const Unit$Unit$cooldown = (value) => value.cooldown;
export const Unit$Unit$8 = (value) => value.cooldown;
export const Unit$Unit$speed = (value) => value.speed;
export const Unit$Unit$9 = (value) => value.speed;
export const Unit$Unit$range = (value) => value.range;
export const Unit$Unit$10 = (value) => value.range;
export const Unit$Unit$wait = (value) => value.wait;
export const Unit$Unit$11 = (value) => value.wait;
export const Unit$Unit$value = (value) => value.value;
export const Unit$Unit$12 = (value) => value.value;
export const Unit$Unit$toll = (value) => value.toll;
export const Unit$Unit$13 = (value) => value.toll;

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
  constructor(by, target, x, y) {
    super();
    this.by = by;
    this.target = target;
    this.x = x;
    this.y = y;
  }
}
export const Event$Struck = (by, target, x, y) => new Struck(by, target, x, y);
export const Event$isStruck = (value) => value instanceof Struck;
export const Event$Struck$by = (value) => value.by;
export const Event$Struck$0 = (value) => value.by;
export const Event$Struck$target = (value) => value.target;
export const Event$Struck$1 = (value) => value.target;
export const Event$Struck$x = (value) => value.x;
export const Event$Struck$2 = (value) => value.x;
export const Event$Struck$y = (value) => value.y;
export const Event$Struck$3 = (value) => value.y;

export class Fell extends $CustomType {
  constructor(id, side, role, x, y, paid) {
    super();
    this.id = id;
    this.side = side;
    this.role = role;
    this.x = x;
    this.y = y;
    this.paid = paid;
  }
}
export const Event$Fell = (id, side, role, x, y, paid) =>
  new Fell(id, side, role, x, y, paid);
export const Event$isFell = (value) => value instanceof Fell;
export const Event$Fell$id = (value) => value.id;
export const Event$Fell$0 = (value) => value.id;
export const Event$Fell$side = (value) => value.side;
export const Event$Fell$1 = (value) => value.side;
export const Event$Fell$role = (value) => value.role;
export const Event$Fell$2 = (value) => value.role;
export const Event$Fell$x = (value) => value.x;
export const Event$Fell$3 = (value) => value.x;
export const Event$Fell$y = (value) => value.y;
export const Event$Fell$4 = (value) => value.y;
export const Event$Fell$paid = (value) => value.paid;
export const Event$Fell$5 = (value) => value.paid;

export class Fight extends $CustomType {
  constructor(units, tick, seed, level, divinity, earned, empowers, patches, events, outcome) {
    super();
    this.units = units;
    this.tick = tick;
    this.seed = seed;
    this.level = level;
    this.divinity = divinity;
    this.earned = earned;
    this.empowers = empowers;
    this.patches = patches;
    this.events = events;
    this.outcome = outcome;
  }
}
export const Fight$Fight = (units, tick, seed, level, divinity, earned, empowers, patches, events, outcome) =>
  new Fight(units,
  tick,
  seed,
  level,
  divinity,
  earned,
  empowers,
  patches,
  events,
  outcome);
export const Fight$isFight = (value) => value instanceof Fight;
export const Fight$Fight$units = (value) => value.units;
export const Fight$Fight$0 = (value) => value.units;
export const Fight$Fight$tick = (value) => value.tick;
export const Fight$Fight$1 = (value) => value.tick;
export const Fight$Fight$seed = (value) => value.seed;
export const Fight$Fight$2 = (value) => value.seed;
export const Fight$Fight$level = (value) => value.level;
export const Fight$Fight$3 = (value) => value.level;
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

/**
 * Enough for one Empower, so a bad start still leaves a way back.
 */
export const opening_divinity = 5;

export const cost_step = 3;

export const first_cost = 5;

export const rows = 8;

export const cols = 6;

/**
 * How long a blessed patch lasts: 4 seconds.
 */
export const patch_ticks = 40;

/**
 * The hard limit: 30 seconds.
 */
export const max_ticks = 300;

const dt = 0.1;

const blessed_defence = 0.5;

const blessed_attack = 1.5;

/**
 * How much faster the Away side moves and attacks while a Herald lives.
 * 
 * @ignore
 */
const herald_pace = 1.3;

export const ticks_per_second = 10;

export function new$(units, seed, level) {
  return new Fight(
    units,
    0,
    $rng.next(seed),
    level,
    opening_divinity,
    0,
    0,
    $List$Empty$const,
    $List$Empty$const,
    Outcome$Running$const,
  );
}

/**
 * What the next Empower costs: 5, then 8, then 11.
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
      f.tick,
      f.seed,
      f.level,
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

function clamp(v, low, high) {
  return $float.min(high, $float.max(low, v));
}

function distance(a, b) {
  let dx = a.x - b.x;
  let dy = a.y - b.y;
  let _pipe = $float.square_root((dx * dx) + (dy * dy));
  return $result.unwrap(_pipe, 0.0);
}

function walk(u, t, d, pace, units) {
  let stride = $float.min((u.speed * pace) * dt, d - (u.range * 0.9));
  let _block;
  let $1 = d > 0.0;
  if ($1) {
    _block = [divideFloat((t.x - u.x), d), divideFloat((t.y - u.y), d)];
  } else {
    _block = [0.0, 0.0];
  }
  let $ = _block;
  let dx = $[0];
  let dy = $[1];
  let $2 = $list.fold(
    units,
    [0.0, 0.0],
    (push, o) => {
      let $3 = o.id === u.id;
      if ($3) {
        return push;
      } else {
        let gap = distance(u, o);
        let $4 = gap < 0.7;
        let $5 = gap > 0.0;
        if ($4) {
          if ($5) {
            let force = divideFloat((0.7 - gap), gap);
            return [
              push[0] + ((u.x - o.x) * force),
              push[1] + ((u.y - o.y) * force),
            ];
          } else {
            let $6 = u.id > o.id;
            if ($6) {
              return [push[0] + 0.2, push[1]];
            } else {
              return [push[0] - 0.2, push[1]];
            }
          }
        } else {
          return push;
        }
      }
    },
  );
  let px = $2[0];
  let py = $2[1];
  return new Unit(
    u.id,
    u.side,
    u.role,
    clamp((u.x + (dx * stride)) + (px * 0.4), 0.3, $int.to_float(cols) - 0.3),
    clamp((u.y + (dy * stride)) + (py * 0.4), 0.3, $int.to_float(rows) - 0.3),
    u.hp,
    u.max_hp,
    u.attack,
    u.cooldown,
    u.speed,
    u.range,
    u.wait,
    u.value,
    u.toll,
  );
}

function on_blessed_ground(f, u) {
  return (u.side instanceof Home) && blessed(
    f,
    $float.truncate(u.x),
    $float.truncate(u.y),
  );
}

function defence_bonus(f, t) {
  let $ = on_blessed_ground(f, t);
  if ($) {
    return blessed_defence;
  } else {
    return 1.0;
  }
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

function pick_target(u, units) {
  let _pipe = $list.fold(
    units,
    new Error(undefined),
    (best, t) => {
      let $ = isEqual(t.side, u.side);
      if ($) {
        return best;
      } else {
        let score = distance(u, t) - lure(u, t);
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
      }
    },
  );
  return $result.map(_pipe, (pair) => { return pair[0]; });
}

function act(f, u, herald, seed) {
  let _block;
  let $ = u.side;
  if ($ instanceof Away && herald) {
    _block = herald_pace;
  } else {
    _block = 1.0;
  }
  let pace = _block;
  let rested = $float.max(0.0, u.wait - (dt * pace));
  let $1 = pick_target(u, f.units);
  if ($1 instanceof Ok) {
    let t = $1[0];
    let d = distance(u, t);
    let $2 = d <= u.range;
    let $3 = rested <= 0.0;
    if ($2) {
      if ($3) {
        let seed$1 = $rng.next(seed);
        let roll = 0.85 + (0.3 * $rng.unit(seed$1));
        let amount = ((u.attack * roll) * attack_bonus(f, u)) * defence_bonus(
          f,
          t,
        );
        return [
          seed$1,
          new Unit(
            u.id,
            u.side,
            u.role,
            u.x,
            u.y,
            u.hp,
            u.max_hp,
            u.attack,
            u.cooldown,
            u.speed,
            u.range,
            u.cooldown,
            u.value,
            u.toll,
          ),
          new Ok(new Hit(u.id, t.id, amount)),
        ];
      } else {
        return [
          seed,
          new Unit(
            u.id,
            u.side,
            u.role,
            u.x,
            u.y,
            u.hp,
            u.max_hp,
            u.attack,
            u.cooldown,
            u.speed,
            u.range,
            rested,
            u.value,
            u.toll,
          ),
          new Error(undefined),
        ];
      }
    } else {
      return [
        seed,
        walk(
          new Unit(
            u.id,
            u.side,
            u.role,
            u.x,
            u.y,
            u.hp,
            u.max_hp,
            u.attack,
            u.cooldown,
            u.speed,
            u.range,
            rested,
            u.value,
            u.toll,
          ),
          t,
          d,
          pace,
          f.units,
        ),
        new Error(undefined),
      ];
    }
  } else {
    return [
      seed,
      new Unit(
        u.id,
        u.side,
        u.role,
        u.x,
        u.y,
        u.hp,
        u.max_hp,
        u.attack,
        u.cooldown,
        u.speed,
        u.range,
        rested,
        u.value,
        u.toll,
      ),
      new Error(undefined),
    ];
  }
}

function advance(f) {
  let patches = $list.filter(f.patches, (p) => { return p.until > f.tick; });
  let f$1 = new Fight(
    f.units,
    f.tick,
    f.seed,
    f.level,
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
  let $ = $list.fold(
    f$1.units,
    [f$1.seed, $List$Empty$const, $List$Empty$const],
    (acc, u) => {
      let seed = acc[0];
      let done = acc[1];
      let hits = acc[2];
      let $1 = act(f$1, u, herald, seed);
      let seed$1 = $1[0];
      let u$1 = $1[1];
      let hit = $1[2];
      let _block;
      if (hit instanceof Ok) {
        let h = hit[0];
        _block = listPrepend(h, hits);
      } else {
        _block = hits;
      }
      let hits$1 = _block;
      return [seed$1, listPrepend(u$1, done), hits$1];
    },
  );
  let seed = $[0];
  let acted = $[1];
  let hits = $[2];
  let acted$1 = $list.reverse(acted);
  let struck = $list.filter_map(
    hits,
    (h) => {
      let _pipe = $list.find(acted$1, (u) => { return u.id === h.target; });
      return $result.map(
        _pipe,
        (t) => { return new Struck(h.by, h.target, t.x, t.y); },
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
        u.x,
        u.y,
        u.hp - damage,
        u.max_hp,
        u.attack,
        u.cooldown,
        u.speed,
        u.range,
        u.wait,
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
        _block = u.value * f$1.level;
      }
      let paid = _block;
      return new Fell(u.id, u.side, u.role, u.x, u.y, paid);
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
    tick,
    seed,
    f$1.level,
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
export function replay(units, seed, level, taps) {
  return run(new$(units, seed, level), taps);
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
