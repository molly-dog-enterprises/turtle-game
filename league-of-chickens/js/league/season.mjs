import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import * as $fight from "./fight.mjs";
import {
  Boss,
  Flanker,
  Guard,
  Herald,
  Plain,
  Ranged,
  Runt,
  Unit,
  Role$Boss$const,
  Role$Flanker$const,
  Role$Guard$const,
  Role$Herald$const,
  Role$Plain$const,
  Role$Ranged$const,
  Role$Runt$const,
  Side$Away$const,
  Side$Home$const,
} from "./fight.mjs";
import {
  Ok,
  Error,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
} from "./gleam.mjs";
import * as $rng from "./rng.mjs";

/**
 * More health.
 */
export class Heavy extends $CustomType {}
export const Build$Heavy$const = new Heavy();
export const Build$Heavy = () => Build$Heavy$const;
export const Build$isHeavy = (value) => value instanceof Heavy;

/**
 * More attack.
 */
export class Sharp extends $CustomType {}
export const Build$Sharp$const = new Sharp();
export const Build$Sharp = () => Build$Sharp$const;
export const Build$isSharp = (value) => value instanceof Sharp;

/**
 * More speed.
 */
export class Swift extends $CustomType {}
export const Build$Swift$const = new Swift();
export const Build$Swift = () => Build$Swift$const;
export const Build$isSwift = (value) => value instanceof Swift;

export class Soldier extends $CustomType {
  constructor(id, build, role, col, row) {
    super();
    this.id = id;
    this.build = build;
    this.role = role;
    this.col = col;
    this.row = row;
  }
}
export const Soldier$Soldier = (id, build, role, col, row) =>
  new Soldier(id, build, role, col, row);
export const Soldier$isSoldier = (value) => value instanceof Soldier;
export const Soldier$Soldier$id = (value) => value.id;
export const Soldier$Soldier$0 = (value) => value.id;
export const Soldier$Soldier$build = (value) => value.build;
export const Soldier$Soldier$1 = (value) => value.build;
export const Soldier$Soldier$role = (value) => value.role;
export const Soldier$Soldier$2 = (value) => value.role;
export const Soldier$Soldier$col = (value) => value.col;
export const Soldier$Soldier$3 = (value) => value.col;
export const Soldier$Soldier$row = (value) => value.row;
export const Soldier$Soldier$4 = (value) => value.row;

export class Recruit extends $CustomType {
  constructor(build) {
    super();
    this.build = build;
  }
}
export const Card$Recruit = (build) => new Recruit(build);
export const Card$isRecruit = (value) => value instanceof Recruit;
export const Card$Recruit$build = (value) => value.build;
export const Card$Recruit$0 = (value) => value.build;

export class Chisel extends $CustomType {
  constructor(role) {
    super();
    this.role = role;
  }
}
export const Card$Chisel = (role) => new Chisel(role);
export const Card$isChisel = (value) => value instanceof Chisel;
export const Card$Chisel$role = (value) => value.role;
export const Card$Chisel$0 = (value) => value.role;

/**
 * Pick one of the three cards.
 */
export class Choosing extends $CustomType {}
export const Stage$Choosing$const = new Choosing();
export const Stage$Choosing = () => Stage$Choosing$const;
export const Stage$isChoosing = (value) => value instanceof Choosing;

/**
 * You took a chisel. Pick who gets carved.
 */
export class Carving extends $CustomType {
  constructor(role) {
    super();
    this.role = role;
  }
}
export const Stage$Carving = (role) => new Carving(role);
export const Stage$isCarving = (value) => value instanceof Carving;
export const Stage$Carving$role = (value) => value.role;
export const Stage$Carving$0 = (value) => value.role;

/**
 * Place your side and start the fight.
 */
export class Ready extends $CustomType {}
export const Stage$Ready$const = new Ready();
export const Stage$Ready = () => Stage$Ready$const;
export const Stage$isReady = (value) => value instanceof Ready;

export class Won extends $CustomType {}
export const Stage$Won$const = new Won();
export const Stage$Won = () => Stage$Won$const;
export const Stage$isWon = (value) => value instanceof Won;

export class Lost extends $CustomType {}
export const Stage$Lost$const = new Lost();
export const Stage$Lost = () => Stage$Lost$const;
export const Stage$isLost = (value) => value instanceof Lost;

export class Run extends $CustomType {
  constructor(fixture, dominance, seed, next_id, beaten, stage, hand, army) {
    super();
    this.fixture = fixture;
    this.dominance = dominance;
    this.seed = seed;
    this.next_id = next_id;
    this.beaten = beaten;
    this.stage = stage;
    this.hand = hand;
    this.army = army;
  }
}
export const Run$Run = (fixture, dominance, seed, next_id, beaten, stage, hand, army) =>
  new Run(fixture, dominance, seed, next_id, beaten, stage, hand, army);
export const Run$isRun = (value) => value instanceof Run;
export const Run$Run$fixture = (value) => value.fixture;
export const Run$Run$0 = (value) => value.fixture;
export const Run$Run$dominance = (value) => value.dominance;
export const Run$Run$1 = (value) => value.dominance;
export const Run$Run$seed = (value) => value.seed;
export const Run$Run$2 = (value) => value.seed;
export const Run$Run$next_id = (value) => value.next_id;
export const Run$Run$3 = (value) => value.next_id;
export const Run$Run$beaten = (value) => value.beaten;
export const Run$Run$4 = (value) => value.beaten;
export const Run$Run$stage = (value) => value.stage;
export const Run$Run$5 = (value) => value.stage;
export const Run$Run$hand = (value) => value.hand;
export const Run$Run$6 = (value) => value.hand;
export const Run$Run$army = (value) => value.army;
export const Run$Run$7 = (value) => value.army;

export const starting_dominance = 20;

/**
 * The first row of the player's half of the grid.
 */
export const home_row = 4;

export const fixtures = 6;

/**
 * Fixtures 1 to 3 are Era 1. Fixtures 4 to 6 are Era 2.
 */
export function era(fixture) {
  let $ = fixture <= 3;
  if ($) {
    return 1;
  } else {
    return 2;
  }
}

/**
 * A flock's level is how far into the season it is: 1, 1, 2, 2, 3, 3.
 */
export function level(fixture) {
  return globalThis.Math.trunc((fixture + 1) / 2);
}

export function is_boss(fixture) {
  return (fixture === 3) || (fixture === 6);
}

function chisel_at(n) {
  if (n === 0) {
    return new Chisel(Role$Guard$const);
  } else if (n === 1) {
    return new Chisel(Role$Ranged$const);
  } else {
    return new Chisel(Role$Flanker$const);
  }
}

function recruit_at(n) {
  if (n === 0) {
    return new Recruit(Build$Heavy$const);
  } else if (n === 1) {
    return new Recruit(Build$Sharp$const);
  } else {
    return new Recruit(Build$Swift$const);
  }
}

/**
 * Deal three cards. Era 1 deals recruits only, never three the same. Era 2
 * adds chisels, and always deals at least one chisel and one recruit.
 */
export function deal(seed, fixture) {
  let s1 = $rng.next(seed);
  let s2 = $rng.next(s1);
  let s3 = $rng.next(s2);
  let a = $rng.below(s1, 3);
  let b = $rng.below(s2, 3);
  let c = $rng.below(s3, 3);
  let _block;
  let $ = era(fixture);
  if ($ === 1) {
    let _block$1;
    let $1 = (a === b) && (b === c);
    if ($1) {
      _block$1 = (c + 1) % 3;
    } else {
      _block$1 = c;
    }
    let c$1 = _block$1;
    _block = listPrepend(
      recruit_at(a),
      listPrepend(
        recruit_at(b),
        listPrepend(recruit_at(c$1), $List$Empty$const),
      ),
    );
  } else {
    let _block$1;
    let $1 = $rng.below(globalThis.Math.trunc(s3 / 3), 2);
    if ($1 === 0) {
      _block$1 = recruit_at(((a + 1) + $rng.below(s3, 2)) % 3);
    } else {
      _block$1 = chisel_at(((b + 1) + $rng.below(s3, 2)) % 3);
    }
    let third = _block$1;
    _block = listPrepend(
      recruit_at(a),
      listPrepend(chisel_at(b), listPrepend(third, $List$Empty$const)),
    );
  }
  let hand = _block;
  return [hand, s3];
}

export function new_run(seed) {
  let seed$1 = $rng.next(seed);
  let $ = deal(seed$1, 1);
  let hand = $[0];
  let seed$2 = $[1];
  return new Run(
    1,
    starting_dominance,
    seed$2,
    4,
    0,
    Stage$Choosing$const,
    hand,
    listPrepend(
      new Soldier(1, Build$Heavy$const, Role$Plain$const, 2, 4),
      listPrepend(
        new Soldier(2, Build$Sharp$const, Role$Plain$const, 3, 4),
        listPrepend(
          new Soldier(3, Build$Swift$const, Role$Plain$const, 1, 5),
          $List$Empty$const,
        ),
      ),
    ),
  );
}

function occupied(army, col, row) {
  return $list.any(army, (s) => { return (s.col === col) && (s.row === row); });
}

/**
 * The first empty square on the player's half, front row first, centre out.
 * 
 * @ignore
 */
function free_square(army) {
  let squares = $list.flat_map(
    listPrepend(
      4,
      listPrepend(5, listPrepend(6, listPrepend(7, $List$Empty$const))),
    ),
    (row) => {
      return $list.map(
        listPrepend(
          2,
          listPrepend(
            3,
            listPrepend(
              1,
              listPrepend(4, listPrepend(0, listPrepend(5, $List$Empty$const))),
            ),
          ),
        ),
        (col) => { return [col, row]; },
      );
    },
  );
  return $list.find(squares, (sq) => { return !occupied(army, sq[0], sq[1]); });
}

/**
 * Take a card from the hand. A recruit joins straight away. A chisel waits
 * for you to choose who it carves.
 */
export function pick(run, index) {
  let $ = run.stage;
  let $1 = $list.drop(run.hand, index);
  if ($1 instanceof $Empty) {
    return run;
  } else {
    let $2 = $1.head;
    if ($2 instanceof Recruit) {
      if ($ instanceof Choosing && index >= 0) {
        let build = $2.build;
        let $3 = free_square(run.army);
        if ($3 instanceof Ok) {
          let col = $3[0][0];
          let row = $3[0][1];
          return new Run(
            run.fixture,
            run.dominance,
            run.seed,
            run.next_id + 1,
            run.beaten,
            Stage$Ready$const,
            run.hand,
            $list.append(
              run.army,
              listPrepend(
                new Soldier(run.next_id, build, Role$Plain$const, col, row),
                $List$Empty$const,
              ),
            ),
          );
        } else {
          return run;
        }
      } else {
        return run;
      }
    } else if ($ instanceof Choosing && index >= 0) {
      let role = $2.role;
      return new Run(
        run.fixture,
        run.dominance,
        run.seed,
        run.next_id,
        run.beaten,
        new Carving(role),
        run.hand,
        run.army,
      );
    } else {
      return run;
    }
  }
}

/**
 * Carve a soldier into the role on the chisel you picked.
 */
export function carve(run, id) {
  let $ = run.stage;
  let $1 = $list.any(run.army, (s) => { return s.id === id; });
  if ($1 && $ instanceof Carving) {
    let role = $.role;
    return new Run(
      run.fixture,
      run.dominance,
      run.seed,
      run.next_id,
      run.beaten,
      Stage$Ready$const,
      run.hand,
      $list.map(
        run.army,
        (s) => {
          let $2 = s.id === id;
          if ($2) {
            return new Soldier(s.id, s.build, role, s.col, s.row);
          } else {
            return s;
          }
        },
      ),
    );
  } else {
    return run;
  }
}

/**
 * Changed your mind about the chisel: put it back and choose again.
 */
export function put_back(run) {
  let $ = run.stage;
  if ($ instanceof Carving) {
    return new Run(
      run.fixture,
      run.dominance,
      run.seed,
      run.next_id,
      run.beaten,
      Stage$Choosing$const,
      run.hand,
      run.army,
    );
  } else {
    return run;
  }
}

/**
 * Move a soldier to a square on the player's half. If someone is already
 * there, the two swap.
 */
export function move(run, id, col, row) {
  let on_home_half = (((col >= 0) && (col < $fight.cols)) && (row >= home_row)) && (row < $fight.rows);
  let over = (run.stage instanceof Won) || (run.stage instanceof Lost);
  let $ = $list.find(run.army, (s) => { return s.id === id; });
  if ($ instanceof Ok && on_home_half && !over) {
    let mover = $[0];
    return new Run(
      run.fixture,
      run.dominance,
      run.seed,
      run.next_id,
      run.beaten,
      run.stage,
      run.hand,
      $list.map(
        run.army,
        (s) => {
          let $1 = s.id === id;
          let $2 = (s.col === col) && (s.row === row);
          if ($1) {
            return new Soldier(s.id, s.build, s.role, col, row);
          } else if ($2) {
            return new Soldier(s.id, s.build, s.role, mover.col, mover.row);
          } else {
            return s;
          }
        },
      ),
    );
  } else {
    return run;
  }
}

function centre(n) {
  return $int.to_float(n) + 0.5;
}

/**
 * A soldier as it walks onto the grid. All the home side's numbers are here.
 */
export function soldier_unit(s) {
  let _block;
  let $1 = s.build;
  if ($1 instanceof Heavy) {
    _block = [120.0, 5.0, 1.2, 1.0];
  } else if ($1 instanceof Sharp) {
    _block = [85.0, 7.0, 1.2, 1.0];
  } else {
    _block = [85.0, 5.0, 1.8, 0.8];
  }
  let $ = _block;
  let hp = $[0];
  let attack = $[1];
  let speed = $[2];
  let cooldown = $[3];
  let _block$1;
  let $3 = s.role;
  if ($3 instanceof Guard) {
    _block$1 = [hp * 1.5, attack * 0.7, speed, 0.9];
  } else if ($3 instanceof Ranged) {
    _block$1 = [hp * 0.7, attack * 0.9, speed, 3.2];
  } else if ($3 instanceof Flanker) {
    _block$1 = [hp * 0.8, attack * 1.3, speed * 1.6, 0.9];
  } else {
    _block$1 = [hp, attack, speed, 0.9];
  }
  let $2 = _block$1;
  let hp$1 = $2[0];
  let attack$1 = $2[1];
  let speed$1 = $2[2];
  let range = $2[3];
  return new Unit(
    s.id,
    Side$Home$const,
    s.role,
    centre(s.col),
    centre(s.row),
    hp$1,
    hp$1,
    attack$1,
    cooldown,
    speed$1,
    range,
    0.4,
    0,
    0,
  );
}

/**
 * Who turns up for each fixture: a role and how many of them.
 */
export function flock(fixture) {
  if (fixture === 1) {
    return listPrepend([Role$Plain$const, 5], $List$Empty$const);
  } else if (fixture === 2) {
    return listPrepend([Role$Plain$const, 9], $List$Empty$const);
  } else if (fixture === 3) {
    return listPrepend(
      [Role$Boss$const, 1],
      listPrepend([Role$Plain$const, 5], $List$Empty$const),
    );
  } else if (fixture === 4) {
    return listPrepend(
      [Role$Plain$const, 3],
      listPrepend([Role$Runt$const, 10], $List$Empty$const),
    );
  } else if (fixture === 5) {
    return listPrepend(
      [Role$Plain$const, 5],
      listPrepend(
        [Role$Runt$const, 5],
        listPrepend([Role$Herald$const, 1], $List$Empty$const),
      ),
    );
  } else {
    return listPrepend(
      [Role$Boss$const, 1],
      listPrepend(
        [Role$Plain$const, 3],
        listPrepend(
          [Role$Runt$const, 4],
          listPrepend([Role$Herald$const, 1], $List$Empty$const),
        ),
      ),
    );
  }
}

/**
 * All the away side's numbers are here. Health and attack grow by 12% a
 * fixture.
 * 
 * @ignore
 */
function away_unit(id, role, fixture, col, row) {
  let grow = 1.0 + (0.12 * $int.to_float(fixture - 1));
  let _block;
  if (role instanceof Runt) {
    _block = [16.0, 2.5, 0.6, 2.2, 1, 1];
  } else if (role instanceof Herald) {
    _block = [70.0, 5.5, 1.0, 0.9, 5, 3];
  } else if (role instanceof Boss) {
    _block = [300.0, 13.0, 1.3, 0.8, 15, 6];
  } else {
    _block = [45.0, 4.5, 1.0, 1.1, 2, 2];
  }
  let $ = _block;
  let hp = $[0];
  let attack = $[1];
  let cooldown = $[2];
  let speed = $[3];
  let value = $[4];
  let toll = $[5];
  return new Unit(
    id,
    Side$Away$const,
    role,
    centre(col),
    centre(row),
    hp * grow,
    hp * grow,
    attack * grow,
    cooldown,
    speed,
    0.9,
    0.4,
    value,
    toll,
  );
}

/**
 * The away side lines up front row first, centre out: the big ones in
 * front, then the runts, with the heralds at the back.
 */
export function away_units(fixture) {
  let roles = $list.flat_map(
    flock(fixture),
    (entry) => { return $list.repeat(entry[0], entry[1]); },
  );
  let squares = $list.flat_map(
    listPrepend(2, listPrepend(1, listPrepend(0, $List$Empty$const))),
    (row) => {
      return $list.map(
        listPrepend(
          2,
          listPrepend(
            3,
            listPrepend(
              1,
              listPrepend(4, listPrepend(0, listPrepend(5, $List$Empty$const))),
            ),
          ),
        ),
        (col) => { return [col, row]; },
      );
    },
  );
  let _pipe = $list.zip(roles, squares);
  return $list.index_map(
    _pipe,
    (pair, i) => {
      let role;
      let col;
      let row;
      role = pair[0];
      col = pair[1][0];
      row = pair[1][1];
      return away_unit(1000 + i, role, fixture, col, row);
    },
  );
}

export function fight_units(run) {
  return $list.append(
    $list.map(run.army, soldier_unit),
    away_units(run.fixture),
  );
}

export function start_fight(run) {
  return $fight.new$(fight_units(run), run.seed, level(run.fixture));
}

/**
 * The final whistle. Every away unit left alive takes its toll, unspent
 * Divinity drains away, and the next fixture's cards are dealt.
 */
export function finish(run, f) {
  let $ = run.stage;
  let $1 = f.outcome;
  if ($1 instanceof $fight.Running) {
    if ($ instanceof Ready) {
      return run;
    } else {
      return run;
    }
  } else if ($ instanceof Ready) {
    let outcome = $1;
    let dominance = $int.max(0, run.dominance - $fight.toll(f));
    let _block;
    if (outcome instanceof $fight.HomeWon) {
      _block = run.beaten + 1;
    } else {
      _block = run.beaten;
    }
    let beaten = _block;
    let run$1 = new Run(
      run.fixture,
      dominance,
      run.seed,
      run.next_id,
      beaten,
      run.stage,
      run.hand,
      run.army,
    );
    let $2 = dominance <= 0;
    let $3 = run$1.fixture >= fixtures;
    if ($2) {
      return new Run(
        run$1.fixture,
        run$1.dominance,
        run$1.seed,
        run$1.next_id,
        run$1.beaten,
        Stage$Lost$const,
        run$1.hand,
        run$1.army,
      );
    } else if ($3) {
      return new Run(
        run$1.fixture,
        run$1.dominance,
        run$1.seed,
        run$1.next_id,
        run$1.beaten,
        Stage$Won$const,
        run$1.hand,
        run$1.army,
      );
    } else {
      let $4 = deal($rng.next(f.seed), run$1.fixture + 1);
      let hand = $4[0];
      let seed = $4[1];
      return new Run(
        run$1.fixture + 1,
        run$1.dominance,
        seed,
        run$1.next_id,
        run$1.beaten,
        Stage$Choosing$const,
        hand,
        run$1.army,
      );
    }
  } else {
    return run;
  }
}

function build_code(b) {
  if (b instanceof Heavy) {
    return "h";
  } else if (b instanceof Sharp) {
    return "s";
  } else {
    return "w";
  }
}

function build_from(code) {
  if (code === "h") {
    return new Ok(Build$Heavy$const);
  } else if (code === "s") {
    return new Ok(Build$Sharp$const);
  } else if (code === "w") {
    return new Ok(Build$Swift$const);
  } else {
    return new Error(undefined);
  }
}

function role_code(r) {
  if (r instanceof Plain) {
    return "p";
  } else if (r instanceof Guard) {
    return "g";
  } else if (r instanceof Ranged) {
    return "r";
  } else if (r instanceof Flanker) {
    return "f";
  } else if (r instanceof Runt) {
    return "u";
  } else if (r instanceof Herald) {
    return "e";
  } else {
    return "b";
  }
}

function role_from(code) {
  if (code === "p") {
    return new Ok(Role$Plain$const);
  } else if (code === "g") {
    return new Ok(Role$Guard$const);
  } else if (code === "r") {
    return new Ok(Role$Ranged$const);
  } else if (code === "f") {
    return new Ok(Role$Flanker$const);
  } else {
    return new Error(undefined);
  }
}

function stage_code(s) {
  if (s instanceof Choosing) {
    return "c";
  } else if (s instanceof Carving) {
    let role = s.role;
    return "k" + role_code(role);
  } else if (s instanceof Ready) {
    return "r";
  } else if (s instanceof Won) {
    return "w";
  } else {
    return "l";
  }
}

function stage_from(code) {
  if (code === "c") {
    return new Ok(Stage$Choosing$const);
  } else if (code === "r") {
    return new Ok(Stage$Ready$const);
  } else if (code === "w") {
    return new Ok(Stage$Won$const);
  } else if (code === "l") {
    return new Ok(Stage$Lost$const);
  } else if (code.charCodeAt(0) === 107) {
    let role = code.slice(1);
    return $result.map(role_from(role), (var0) => { return new Carving(var0); });
  } else {
    return new Error(undefined);
  }
}

function card_code(c) {
  if (c instanceof Recruit) {
    let b = c.build;
    return "R" + build_code(b);
  } else {
    let r = c.role;
    return "C" + role_code(r);
  }
}

function card_from(code) {
  let $ = code.charCodeAt(0);
  if ($ === 82) {
    let b = code.slice(1);
    return $result.map(build_from(b), (var0) => { return new Recruit(var0); });
  } else if ($ === 67) {
    let r = code.slice(1);
    return $result.map(role_from(r), (var0) => { return new Chisel(var0); });
  } else {
    return new Error(undefined);
  }
}

function soldier_code(s) {
  return $string.join(
    listPrepend(
      $int.to_string(s.id),
      listPrepend(
        build_code(s.build),
        listPrepend(
          role_code(s.role),
          listPrepend(
            $int.to_string(s.col),
            listPrepend($int.to_string(s.row), $List$Empty$const),
          ),
        ),
      ),
    ),
    ".",
  );
}

function soldier_from(code) {
  let $ = $string.split(code, ".");
  if ($ instanceof $Empty) {
    return new Error(undefined);
  } else {
    let $1 = $.tail;
    if ($1 instanceof $Empty) {
      return new Error(undefined);
    } else {
      let $2 = $1.tail;
      if ($2 instanceof $Empty) {
        return new Error(undefined);
      } else {
        let $3 = $2.tail;
        if ($3 instanceof $Empty) {
          return new Error(undefined);
        } else {
          let $4 = $3.tail;
          if ($4 instanceof $Empty) {
            return new Error(undefined);
          } else if ($4.tail instanceof $Empty) {
            let id = $.head;
            let build = $1.head;
            let role = $2.head;
            let col = $3.head;
            let row = $4.head;
            return $result.try$(
              $int.parse(id),
              (id) => {
                return $result.try$(
                  build_from(build),
                  (build) => {
                    return $result.try$(
                      role_from(role),
                      (role) => {
                        return $result.try$(
                          $int.parse(col),
                          (col) => {
                            return $result.try$(
                              $int.parse(row),
                              (row) => {
                                let fits = (((col >= 0) && (col < $fight.cols)) && (row >= home_row)) && (row < $fight.rows);
                                if (fits) {
                                  return new Ok(
                                    new Soldier(id, build, role, col, row),
                                  );
                                } else {
                                  return new Error(undefined);
                                }
                              },
                            );
                          },
                        );
                      },
                    );
                  },
                );
              },
            );
          } else {
            return new Error(undefined);
          }
        }
      }
    }
  }
}

/**
 * The whole run as one line of text, for the browser to keep.
 */
export function encode(run) {
  return $string.join(
    listPrepend(
      "1",
      listPrepend(
        $int.to_string(run.fixture),
        listPrepend(
          $int.to_string(run.dominance),
          listPrepend(
            $int.to_string(run.seed),
            listPrepend(
              $int.to_string(run.next_id),
              listPrepend(
                $int.to_string(run.beaten),
                listPrepend(
                  stage_code(run.stage),
                  listPrepend(
                    $string.join($list.map(run.hand, card_code), ","),
                    listPrepend(
                      $string.join($list.map(run.army, soldier_code), ","),
                      $List$Empty$const,
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    ),
    ";",
  );
}

/**
 * Read a saved run back. Anything that doesn't look right is refused, so a
 * damaged save starts a new season and never a broken one.
 */
export function decode(text) {
  let $ = $string.split(text, ";");
  if ($ instanceof $Empty) {
    return new Error(undefined);
  } else {
    let $1 = $.tail;
    if ($1 instanceof $Empty) {
      return new Error(undefined);
    } else {
      let $2 = $1.tail;
      if ($2 instanceof $Empty) {
        return new Error(undefined);
      } else {
        let $3 = $2.tail;
        if ($3 instanceof $Empty) {
          return new Error(undefined);
        } else {
          let $4 = $3.tail;
          if ($4 instanceof $Empty) {
            return new Error(undefined);
          } else {
            let $5 = $4.tail;
            if ($5 instanceof $Empty) {
              return new Error(undefined);
            } else {
              let $6 = $5.tail;
              if ($6 instanceof $Empty) {
                return new Error(undefined);
              } else {
                let $7 = $6.tail;
                if ($7 instanceof $Empty) {
                  return new Error(undefined);
                } else {
                  let $8 = $7.tail;
                  if ($8 instanceof $Empty) {
                    return new Error(undefined);
                  } else if ($8.tail instanceof $Empty && $.head === "1") {
                    let fixture = $1.head;
                    let dominance = $2.head;
                    let seed = $3.head;
                    let next_id = $4.head;
                    let beaten = $5.head;
                    let stage = $6.head;
                    let hand = $7.head;
                    let army = $8.head;
                    return $result.try$(
                      $int.parse(fixture),
                      (fixture) => {
                        return $result.try$(
                          $int.parse(dominance),
                          (dominance) => {
                            return $result.try$(
                              $int.parse(seed),
                              (seed) => {
                                return $result.try$(
                                  $int.parse(next_id),
                                  (next_id) => {
                                    return $result.try$(
                                      $int.parse(beaten),
                                      (beaten) => {
                                        return $result.try$(
                                          stage_from(stage),
                                          (stage) => {
                                            return $result.try$(
                                              $list.try_map(
                                                $string.split(hand, ","),
                                                card_from,
                                              ),
                                              (hand) => {
                                                return $result.try$(
                                                  $list.try_map(
                                                    $string.split(army, ","),
                                                    soldier_from,
                                                  ),
                                                  (army) => {
                                                    let sane = ((((fixture >= 1) && (fixture <= fixtures)) && (dominance >= 0)) && (dominance <= starting_dominance)) && ($list.length(
                                                      hand,
                                                    ) === 3);
                                                    if (sane) {
                                                      return new Ok(
                                                        new Run(
                                                          fixture,
                                                          dominance,
                                                          seed,
                                                          next_id,
                                                          beaten,
                                                          stage,
                                                          hand,
                                                          army,
                                                        ),
                                                      );
                                                    } else {
                                                      return new Error(
                                                        undefined,
                                                      );
                                                    }
                                                  },
                                                );
                                              },
                                            );
                                          },
                                        );
                                      },
                                    );
                                  },
                                );
                              },
                            );
                          },
                        );
                      },
                    );
                  } else {
                    return new Error(undefined);
                  }
                }
              }
            }
          }
        }
      }
    }
  }
}

export function build_name(b) {
  if (b instanceof Heavy) {
    return "heavy";
  } else if (b instanceof Sharp) {
    return "sharp";
  } else {
    return "swift";
  }
}

export function stage_name(run) {
  let $ = run.stage;
  if ($ instanceof Choosing) {
    return "choosing";
  } else if ($ instanceof Carving) {
    return "carving";
  } else if ($ instanceof Ready) {
    return "ready";
  } else if ($ instanceof Won) {
    return "won";
  } else {
    return "lost";
  }
}

/**
 * A card as two plain words, e.g. #("recruit", "heavy") or
 * #("chisel", "guard").
 */
export function card_words(c) {
  if (c instanceof Recruit) {
    let b = c.build;
    return ["recruit", build_name(b)];
  } else {
    let r = c.role;
    return ["chisel", $fight.role_name(r)];
  }
}
