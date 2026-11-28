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
  Home,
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
  toList,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  isEqual,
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
  constructor(id, build, role, level, hold, col, row) {
    super();
    this.id = id;
    this.build = build;
    this.role = role;
    this.level = level;
    this.hold = hold;
    this.col = col;
    this.row = row;
  }
}
export const Soldier$Soldier = (id, build, role, level, hold, col, row) =>
  new Soldier(id, build, role, level, hold, col, row);
export const Soldier$isSoldier = (value) => value instanceof Soldier;
export const Soldier$Soldier$id = (value) => value.id;
export const Soldier$Soldier$0 = (value) => value.id;
export const Soldier$Soldier$build = (value) => value.build;
export const Soldier$Soldier$1 = (value) => value.build;
export const Soldier$Soldier$role = (value) => value.role;
export const Soldier$Soldier$2 = (value) => value.role;
export const Soldier$Soldier$level = (value) => value.level;
export const Soldier$Soldier$3 = (value) => value.level;
export const Soldier$Soldier$hold = (value) => value.hold;
export const Soldier$Soldier$4 = (value) => value.hold;
export const Soldier$Soldier$col = (value) => value.col;
export const Soldier$Soldier$5 = (value) => value.col;
export const Soldier$Soldier$row = (value) => value.row;
export const Soldier$Soldier$6 = (value) => value.row;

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

export class LevelUp extends $CustomType {}
export const Card$LevelUp$const = new LevelUp();
export const Card$LevelUp = () => Card$LevelUp$const;
export const Card$isLevelUp = (value) => value instanceof LevelUp;

/**
 * The fight is over. Bring back the dead, or don't.
 */
export class Raising extends $CustomType {}
export const Stage$Raising$const = new Raising();
export const Stage$Raising = () => Stage$Raising$const;
export const Stage$isRaising = (value) => value instanceof Raising;

/**
 * The draft: pick one of the three cards, for nothing.
 */
export class Choosing extends $CustomType {}
export const Stage$Choosing$const = new Choosing();
export const Stage$Choosing = () => Stage$Choosing$const;
export const Stage$isChoosing = (value) => value instanceof Choosing;

/**
 * You're buying a card that needs someone to use it on.
 */
export class Applying extends $CustomType {
  constructor(card) {
    super();
    this.card = card;
  }
}
export const Stage$Applying = (card) => new Applying(card);
export const Stage$isApplying = (value) => value instanceof Applying;
export const Stage$Applying$card = (value) => value.card;
export const Stage$Applying$0 = (value) => value.card;

/**
 * Place your side, buy from the market, start the fight.
 */
export class Ready extends $CustomType {}
export const Stage$Ready$const = new Ready();
export const Stage$Ready = () => Stage$Ready$const;
export const Stage$isReady = (value) => value instanceof Ready;

/**
 * The fight has started. There is no going back to Ready.
 */
export class Fighting extends $CustomType {}
export const Stage$Fighting$const = new Fighting();
export const Stage$Fighting = () => Stage$Fighting$const;
export const Stage$isFighting = (value) => value instanceof Fighting;

export class Won extends $CustomType {}
export const Stage$Won$const = new Won();
export const Stage$Won = () => Stage$Won$const;
export const Stage$isWon = (value) => value instanceof Won;

export class Lost extends $CustomType {}
export const Stage$Lost$const = new Lost();
export const Stage$Lost = () => Stage$Lost$const;
export const Stage$isLost = (value) => value instanceof Lost;

export class Run extends $CustomType {
  constructor(fixture, dominance, divinity, seed, ground, next_id, beaten, picks, raised, stage, hand, army, fallen) {
    super();
    this.fixture = fixture;
    this.dominance = dominance;
    this.divinity = divinity;
    this.seed = seed;
    this.ground = ground;
    this.next_id = next_id;
    this.beaten = beaten;
    this.picks = picks;
    this.raised = raised;
    this.stage = stage;
    this.hand = hand;
    this.army = army;
    this.fallen = fallen;
  }
}
export const Run$Run = (fixture, dominance, divinity, seed, ground, next_id, beaten, picks, raised, stage, hand, army, fallen) =>
  new Run(fixture,
  dominance,
  divinity,
  seed,
  ground,
  next_id,
  beaten,
  picks,
  raised,
  stage,
  hand,
  army,
  fallen);
export const Run$isRun = (value) => value instanceof Run;
export const Run$Run$fixture = (value) => value.fixture;
export const Run$Run$0 = (value) => value.fixture;
export const Run$Run$dominance = (value) => value.dominance;
export const Run$Run$1 = (value) => value.dominance;
export const Run$Run$divinity = (value) => value.divinity;
export const Run$Run$2 = (value) => value.divinity;
export const Run$Run$seed = (value) => value.seed;
export const Run$Run$3 = (value) => value.seed;
export const Run$Run$ground = (value) => value.ground;
export const Run$Run$4 = (value) => value.ground;
export const Run$Run$next_id = (value) => value.next_id;
export const Run$Run$5 = (value) => value.next_id;
export const Run$Run$beaten = (value) => value.beaten;
export const Run$Run$6 = (value) => value.beaten;
export const Run$Run$picks = (value) => value.picks;
export const Run$Run$7 = (value) => value.picks;
export const Run$Run$raised = (value) => value.raised;
export const Run$Run$8 = (value) => value.raised;
export const Run$Run$stage = (value) => value.stage;
export const Run$Run$9 = (value) => value.stage;
export const Run$Run$hand = (value) => value.hand;
export const Run$Run$10 = (value) => value.hand;
export const Run$Run$army = (value) => value.army;
export const Run$Run$11 = (value) => value.army;
export const Run$Run$fallen = (value) => value.fallen;
export const Run$Run$12 = (value) => value.fallen;

/**
 * Free picks before the first fixture: the draft.
 */
export const draft_picks = 3;

export const starting_divinity = 5;

export const starting_dominance = 20;

/**
 * Cards on sale each round.
 */
export const market_size = 5;

export const max_level = 3;

/**
 * The player's side is columns 0 to 2.
 */
export const home_cols = 3;

const last_gap = 10;

const first_gap = 3;

/**
 * Paid for completing a round, as long as the world is still yours. It
 * always covers the cheapest new unit in the market.
 */
export const round_bonus = 8;

export const fixtures = 6;

/**
 * No man's land is columns 3 to 10. The other side is 11 to 13.
 */
export const gap_cols = 8;

/**
 * The kinds of card in the deck before each fixture. One new kind joins
 * before fixtures 2, 3, 4 and 5.
 */
export function pool(fixture) {
  let base = listPrepend(
    new Recruit(Build$Heavy$const),
    listPrepend(
      new Recruit(Build$Sharp$const),
      listPrepend(new Recruit(Build$Swift$const), $List$Empty$const),
    ),
  );
  let added = listPrepend(
    [2, new Chisel(Role$Guard$const)],
    listPrepend(
      [3, new Chisel(Role$Ranged$const)],
      listPrepend(
        [4, Card$LevelUp$const],
        listPrepend([5, new Chisel(Role$Flanker$const)], $List$Empty$const),
      ),
    ),
  );
  return $list.append(
    base,
    $list.filter_map(
      added,
      (entry) => {
        let $ = fixture >= entry[0];
        if ($) {
          return new Ok(entry[1]);
        } else {
          return new Error(undefined);
        }
      },
    ),
  );
}

/**
 * A new season: nobody on your side, and three free picks to change that.
 */
export function new_run(seed) {
  let seed$1 = $rng.next(seed);
  let ground = $rng.next(seed$1 + 77);
  return new Run(
    1,
    starting_dominance,
    starting_divinity,
    seed$1,
    ground,
    1,
    0,
    draft_picks,
    0,
    Stage$Choosing$const,
    pool(1),
    $List$Empty$const,
    $List$Empty$const,
  );
}

/**
 * The card that joined the deck before this fixture, if one did.
 */
export function new_card(fixture) {
  let grew = $list.length(pool(fixture)) > $list.length(pool(fixture - 1));
  let $ = (fixture > 1) && grew;
  if ($) {
    return $list.last(pool(fixture));
  } else {
    return new Error(undefined);
  }
}

/**
 * What a card costs in the market. Every card has its own price.
 */
export function price(card) {
  if (card instanceof Recruit) {
    let $ = card.build;
    if ($ instanceof Heavy) {
      return 8;
    } else if ($ instanceof Sharp) {
      return 8;
    } else {
      return 7;
    }
  } else if (card instanceof Chisel) {
    let $ = card.role;
    if ($ instanceof Guard) {
      return 6;
    } else if ($ instanceof Ranged) {
      return 8;
    } else if ($ instanceof Flanker) {
      return 9;
    } else {
      return 8;
    }
  } else {
    return 10;
  }
}

function nth(cards, n) {
  let $ = n >= 0;
  let $1 = $list.drop(cards, n);
  if ($) {
    if ($1 instanceof $Empty) {
      return new Error(undefined);
    } else {
      let card = $1.head;
      return new Ok(card);
    }
  } else {
    return new Error(undefined);
  }
}

function without(cards, card) {
  if (cards instanceof $Empty) {
    return cards;
  } else {
    let first = cards.head;
    if (isEqual(first, card)) {
      let rest = cards.tail;
      return rest;
    } else {
      let first$1 = cards.head;
      let rest$1 = cards.tail;
      return listPrepend(first$1, without(rest$1, card));
    }
  }
}

function draws(seed, from, n) {
  let $ = n <= 0;
  if ($) {
    return [$List$Empty$const, seed];
  } else {
    let seed$1 = $rng.next(seed);
    let _block;
    let _pipe = nth(from, $rng.below(seed$1, $list.length(from)));
    _block = $result.unwrap(_pipe, new Recruit(Build$Swift$const));
    let card = _block;
    let $1 = draws(seed$1, from, n - 1);
    let rest = $1[0];
    let seed$2 = $1[1];
    return [listPrepend(card, rest), seed$2];
  }
}

/**
 * Stock the market: five cards. The first two are always different new
 * units, so there is always somebody to hire. A card that is new this round
 * is always there. The rest are drawn from the whole deck and can repeat. With nobody on your side, every card is a new
 * unit, because nothing else would be any use.
 */
export function stock(seed, fixture, alone) {
  let recruits = pool(1);
  let _block;
  if (alone) {
    _block = recruits;
  } else {
    _block = pool(fixture);
  }
  let all = _block;
  let s1 = $rng.next(seed);
  let start = $rng.below(s1, 3);
  let _block$1;
  let _pipe = nth(recruits, start);
  _block$1 = $result.unwrap(_pipe, new Recruit(Build$Swift$const));
  let first = _block$1;
  let _block$2;
  let _pipe$1 = nth(
    recruits,
    ((start + 1) + $rng.below(globalThis.Math.trunc(s1 / 3), 2)) % 3,
  );
  _block$2 = $result.unwrap(_pipe$1, new Recruit(Build$Sharp$const));
  let second = _block$2;
  let _block$3;
  let $ = new_card(fixture);
  if (!alone && $ instanceof Ok) {
    let card = $[0];
    _block$3 = listPrepend(card, $List$Empty$const);
  } else {
    _block$3 = $List$Empty$const;
  }
  let fresh = _block$3;
  let $1 = draws(s1, all, (market_size - 2) - $list.length(fresh));
  let rest = $1[0];
  let seed$1 = $1[1];
  return [
    listPrepend(first, listPrepend(second, $list.append(fresh, rest))),
    seed$1,
  ];
}

function occupied(army, col, row) {
  return $list.any(army, (s) => { return (s.col === col) && (s.row === row); });
}

/**
 * The first empty square on the player's side, front column first, centre
 * rows first.
 * 
 * @ignore
 */
function free_square(army) {
  let squares = $list.flat_map(
    listPrepend(2, listPrepend(1, listPrepend(0, $List$Empty$const))),
    (col) => {
      return $list.map(
        listPrepend(
          3,
          listPrepend(
            2,
            listPrepend(
              4,
              listPrepend(
                1,
                listPrepend(
                  5,
                  listPrepend(0, listPrepend(6, $List$Empty$const)),
                ),
              ),
            ),
          ),
        ),
        (row) => { return [col, row]; },
      );
    },
  );
  return $list.find(squares, (sq) => { return !occupied(army, sq[0], sq[1]); });
}

function enlist(run, build) {
  return $result.map(
    free_square(run.army),
    (_use0) => {
      let col = _use0[0];
      let row = _use0[1];
      return new Run(
        run.fixture,
        run.dominance,
        run.divinity,
        run.seed,
        run.ground,
        run.next_id + 1,
        run.beaten,
        run.picks,
        run.raised,
        run.stage,
        run.hand,
        $list.append(
          run.army,
          listPrepend(
            new Soldier(
              run.next_id,
              build,
              Role$Plain$const,
              1,
              false,
              col,
              row,
            ),
            $List$Empty$const,
          ),
        ),
        run.fallen,
      );
    },
  );
}

function open_market(run) {
  let $ = stock(run.seed, run.fixture, run.army instanceof $Empty);
  let hand = $[0];
  let seed = $[1];
  return new Run(
    run.fixture,
    run.dominance,
    run.divinity,
    seed,
    run.ground,
    run.next_id,
    run.beaten,
    run.picks,
    0,
    Stage$Ready$const,
    hand,
    run.army,
    run.fallen,
  );
}

/**
 * The draft: take one of the three for nothing. After the last pick the
 * market opens.
 */
export function pick(run, index) {
  let $ = run.stage;
  let $1 = nth(run.hand, index);
  if ($1 instanceof Ok) {
    let $2 = $1[0];
    if ($2 instanceof Recruit && $ instanceof Choosing) {
      let build = $2.build;
      let $3 = enlist(run, build);
      if ($3 instanceof Ok) {
        let run$1 = $3[0];
        let $4 = run$1.picks > 1;
        if ($4) {
          return new Run(
            run$1.fixture,
            run$1.dominance,
            run$1.divinity,
            run$1.seed,
            run$1.ground,
            run$1.next_id,
            run$1.beaten,
            run$1.picks - 1,
            run$1.raised,
            run$1.stage,
            run$1.hand,
            run$1.army,
            run$1.fallen,
          );
        } else {
          return open_market(
            new Run(
              run$1.fixture,
              run$1.dominance,
              run$1.divinity,
              run$1.seed,
              run$1.ground,
              run$1.next_id,
              run$1.beaten,
              0,
              run$1.raised,
              run$1.stage,
              run$1.hand,
              run$1.army,
              run$1.fallen,
            ),
          );
        }
      } else {
        return run;
      }
    } else {
      return run;
    }
  } else {
    return run;
  }
}

function can_take(s, card) {
  if (card instanceof Recruit) {
    return false;
  } else if (card instanceof Chisel) {
    let role = card.role;
    return !isEqual(s.role, role);
  } else {
    return s.level < max_level;
  }
}

/**
 * Can you buy the card in this slot of the market right now?
 */
export function can_buy(run, index) {
  let $ = run.stage;
  let $1 = nth(run.hand, index);
  if ($1 instanceof Ok && $ instanceof Ready) {
    let card = $1[0];
    return (run.divinity >= price(card)) && (() => {
      if (card instanceof Recruit) {
        return $result.is_ok(free_square(run.army));
      } else {
        return $list.any(
          run.army,
          (_capture) => { return can_take(_capture, card); },
        );
      }
    })();
  } else {
    return false;
  }
}

/**
 * Buy a card from the market. A new unit joins straight away. Any other
 * card waits for you to choose who gets it, and you pay when you do.
 */
export function buy(run, index) {
  let $ = can_buy(run, index);
  let $1 = nth(run.hand, index);
  if ($ && $1 instanceof Ok) {
    let $2 = $1[0];
    if ($2 instanceof Recruit) {
      let card = $2;
      let build = $2.build;
      let $3 = enlist(run, build);
      if ($3 instanceof Ok) {
        let run$1 = $3[0];
        return new Run(
          run$1.fixture,
          run$1.dominance,
          run$1.divinity - price(card),
          run$1.seed,
          run$1.ground,
          run$1.next_id,
          run$1.beaten,
          run$1.picks,
          run$1.raised,
          run$1.stage,
          without(run$1.hand, card),
          run$1.army,
          run$1.fallen,
        );
      } else {
        return run;
      }
    } else {
      let card = $2;
      return new Run(
        run.fixture,
        run.dominance,
        run.divinity,
        run.seed,
        run.ground,
        run.next_id,
        run.beaten,
        run.picks,
        run.raised,
        new Applying(card),
        run.hand,
        run.army,
        run.fallen,
      );
    }
  } else {
    return run;
  }
}

/**
 * Use the card you're buying on one of your units. This is when you pay.
 */
export function apply(run, id) {
  let $ = run.stage;
  if ($ instanceof Applying) {
    let card = $.card;
    let $1 = $list.find(
      run.army,
      (s) => { return (s.id === id) && can_take(s, card); },
    );
    if ($1 instanceof Ok) {
      return new Run(
        run.fixture,
        run.dominance,
        run.divinity - price(card),
        run.seed,
        run.ground,
        run.next_id,
        run.beaten,
        run.picks,
        run.raised,
        Stage$Ready$const,
        without(run.hand, card),
        $list.map(
          run.army,
          (s) => {
            let $2 = s.id === id;
            if ($2) {
              if (card instanceof Chisel) {
                let role = card.role;
                return new Soldier(
                  s.id,
                  s.build,
                  role,
                  s.level,
                  s.hold,
                  s.col,
                  s.row,
                );
              } else if (card instanceof LevelUp) {
                return new Soldier(
                  s.id,
                  s.build,
                  s.role,
                  s.level + 1,
                  s.hold,
                  s.col,
                  s.row,
                );
              } else {
                return s;
              }
            } else {
              return s;
            }
          },
        ),
        run.fallen,
      );
    } else {
      return run;
    }
  } else {
    return run;
  }
}

/**
 * Changed your mind: the card goes back on the shelf, unpaid for.
 */
export function put_back(run) {
  let $ = run.stage;
  if ($ instanceof Applying) {
    return new Run(
      run.fixture,
      run.dominance,
      run.divinity,
      run.seed,
      run.ground,
      run.next_id,
      run.beaten,
      run.picks,
      run.raised,
      Stage$Ready$const,
      run.hand,
      run.army,
      run.fallen,
    );
  } else {
    return run;
  }
}

function placing(run) {
  let $ = run.stage;
  if ($ instanceof Choosing) {
    return true;
  } else if ($ instanceof Applying) {
    return true;
  } else if ($ instanceof Ready) {
    return true;
  } else {
    return false;
  }
}

/**
 * Move a unit to a square on the player's side. If someone is already
 * there, the two swap.
 */
export function move(run, id, col, row) {
  let on_home_side = (((col >= 0) && (col < home_cols)) && (row >= 0)) && (row < $fight.rows);
  let $ = $list.find(run.army, (s) => { return s.id === id; });
  if ($ instanceof Ok && on_home_side) {
    let mover = $[0];
    let $1 = placing(run);
    if ($1) {
      return new Run(
        run.fixture,
        run.dominance,
        run.divinity,
        run.seed,
        run.ground,
        run.next_id,
        run.beaten,
        run.picks,
        run.raised,
        run.stage,
        run.hand,
        $list.map(
          run.army,
          (s) => {
            let $2 = s.id === id;
            let $3 = (s.col === col) && (s.row === row);
            if ($2) {
              return new Soldier(
                s.id,
                s.build,
                s.role,
                s.level,
                s.hold,
                col,
                row,
              );
            } else if ($3) {
              return new Soldier(
                s.id,
                s.build,
                s.role,
                s.level,
                s.hold,
                mover.col,
                mover.row,
              );
            } else {
              return s;
            }
          },
        ),
        run.fallen,
      );
    } else {
      return run;
    }
  } else {
    return run;
  }
}

/**
 * Tell a unit to hold its ground, or to stop holding it. A unit that holds
 * never advances. It fights whatever comes into reach, and takes a little
 * less damage for being dug in.
 */
export function toggle_hold(run, id) {
  let $ = placing(run);
  if ($) {
    return new Run(
      run.fixture,
      run.dominance,
      run.divinity,
      run.seed,
      run.ground,
      run.next_id,
      run.beaten,
      run.picks,
      run.raised,
      run.stage,
      run.hand,
      $list.map(
        run.army,
        (s) => {
          let $1 = s.id === id;
          if ($1) {
            return new Soldier(
              s.id,
              s.build,
              s.role,
              s.level,
              !s.hold,
              s.col,
              s.row,
            );
          } else {
            return s;
          }
        },
      ),
      run.fallen,
    );
  } else {
    return run;
  }
}

/**
 * What this unit costs to bring back before any are raised: more if it has
 * been carved, and more for each level.
 */
export function base_raise_cost(s) {
  let _block;
  let $ = s.role;
  if ($ instanceof Plain) {
    _block = 0;
  } else {
    _block = 2;
  }
  let carved = _block;
  return (4 + carved) + 2 * (s.level - 1);
}

/**
 * What it costs to bring this unit back right now. The first one this round
 * is at the base price, the second at one and a half times, the third at
 * double, and so on. Halves round up.
 */
export function raise_cost(run, s) {
  return globalThis.Math.trunc((base_raise_cost(s) * (2 + run.raised) + 1) / 2);
}

function raised(run, was, now) {
  return new Run(
    run.fixture,
    run.dominance,
    run.divinity - raise_cost(run, was),
    run.seed,
    run.ground,
    run.next_id,
    run.beaten,
    run.picks,
    run.raised + 1,
    run.stage,
    run.hand,
    $list.append(run.army, listPrepend(now, $List$Empty$const)),
    $list.filter(run.fallen, (f) => { return f.id !== was.id; }),
  );
}

/**
 * Bring back one of the units who died in the fight just finished.
 */
export function raise(run, id) {
  let $ = run.stage;
  let $1 = $list.find(run.fallen, (s) => { return s.id === id; });
  if ($1 instanceof Ok && $ instanceof Raising) {
    let s = $1[0];
    let $2 = run.divinity >= raise_cost(run, s);
    let $3 = occupied(run.army, s.col, s.row);
    if ($2) {
      if ($3) {
        let $4 = free_square(run.army);
        if ($4 instanceof Ok) {
          let col = $4[0][0];
          let row = $4[0][1];
          return raised(
            run,
            s,
            new Soldier(s.id, s.build, s.role, s.level, s.hold, col, row),
          );
        } else {
          return run;
        }
      } else {
        return raised(run, s, s);
      }
    } else {
      return run;
    }
  } else {
    return run;
  }
}

/**
 * Done with the dead. Anyone not brought back is gone for good, and the
 * market opens.
 */
export function done_raising(run) {
  let $ = run.stage;
  if ($ instanceof Raising) {
    return open_market(
      new Run(
        run.fixture,
        run.dominance,
        run.divinity,
        run.seed,
        run.ground,
        run.next_id,
        run.beaten,
        run.picks,
        run.raised,
        run.stage,
        run.hand,
        run.army,
        $List$Empty$const,
      ),
    );
  } else {
    return run;
  }
}

/**
 * One path from left to right, kept inside its own band of rows. `bendy`
 * out of 10 is how likely it is to step up or down at each column.
 * 
 * @ignore
 */
function lane(
  loop$seed,
  loop$low,
  loop$high,
  loop$bendy,
  loop$col,
  loop$row,
  loop$open
) {
  while (true) {
    let seed = loop$seed;
    let low = loop$low;
    let high = loop$high;
    let bendy = loop$bendy;
    let col = loop$col;
    let row = loop$row;
    let open = loop$open;
    let open$1 = listPrepend($fight.cell(col, row), open);
    let $ = col >= last_gap;
    if ($) {
      return [open$1, seed];
    } else {
      let seed$1 = $rng.next(seed);
      let $1 = ($rng.below(seed$1, 10) < bendy) && (high > low);
      if ($1) {
        let _block;
        let $2 = row >= high;
        let $3 = row <= low;
        if ($2) {
          _block = row - 1;
        } else if ($3) {
          _block = row + 1;
        } else {
          let $4 = $rng.below(globalThis.Math.trunc(seed$1 / 10), 2);
          if ($4 === 0) {
            _block = row - 1;
          } else {
            _block = row + 1;
          }
        }
        let to = _block;
        loop$seed = seed$1;
        loop$low = low;
        loop$high = high;
        loop$bendy = bendy;
        loop$col = col + 1;
        loop$row = to;
        loop$open = listPrepend($fight.cell(col, to), open$1);
      } else {
        loop$seed = seed$1;
        loop$low = low;
        loop$high = high;
        loop$bendy = bendy;
        loop$col = col + 1;
        loop$row = row;
        loop$open = open$1;
      }
    }
  }
}

function lanes(seed, bands) {
  return $list.fold(
    bands,
    [$List$Empty$const, seed],
    (acc, band) => {
      let seed$1 = $rng.next(acc[1]);
      let start = band[0] + $rng.below(seed$1, (band[1] - band[0]) + 1);
      return lane(seed$1, band[0], band[1], band[2], first_gap, start, acc[0]);
    },
  );
}

/**
 * A way between the paths: one column opened from the topmost path to the
 * bottommost, so a unit can change its mind halfway across.
 * 
 * @ignore
 */
function crossing(open, col) {
  let rows = $list.filter(
    listPrepend(
      0,
      listPrepend(
        1,
        listPrepend(
          2,
          listPrepend(
            3,
            listPrepend(4, listPrepend(5, listPrepend(6, $List$Empty$const))),
          ),
        ),
      ),
    ),
    (row) => { return $list.contains(open, $fight.cell(col, row)); },
  );
  let $ = $list.last(rows);
  if (rows instanceof $Empty) {
    return $List$Empty$const;
  } else if ($ instanceof Ok) {
    let top = rows.head;
    let bottom = $[0];
    let _pipe = $list.filter(
      listPrepend(
        0,
        listPrepend(
          1,
          listPrepend(
            2,
            listPrepend(
              3,
              listPrepend(4, listPrepend(5, listPrepend(6, $List$Empty$const))),
            ),
          ),
        ),
      ),
      (row) => { return (row > top) && (row < bottom); },
    );
    return $list.map(_pipe, (row) => { return $fight.cell(col, row); });
  } else {
    return $List$Empty$const;
  }
}

/**
 * The open squares of no man's land this round. There are six shapes:
 *
 * 0. Two straight paths, along the top and bottom edges. A long way round.
 * 1. The two edge paths and a winding one through the middle.
 * 2. Two winding paths, one in each half.
 * 3. Two winding paths with a crossing between them.
 * 4. A two-square-wide road through the middle and one edge path.
 * 5. Three paths, with a crossing joining all three.
 *
 * Every path keeps to its own band of rows, so no two share a square, and
 * each runs unbroken from one side to the other.
 * 
 * @ignore
 */
function open_ground(ground) {
  let seed = $rng.next(ground);
  let shape = $rng.below(seed, 6);
  let seed$1 = $rng.next(seed);
  let edges = listPrepend([0, 0, 0], listPrepend([6, 6, 0], $List$Empty$const));
  if (shape === 0) {
    return lanes(seed$1, edges)[0];
  } else if (shape === 1) {
    return lanes(seed$1, listPrepend([2, 4, 4], edges))[0];
  } else if (shape === 2) {
    return lanes(
      seed$1,
      listPrepend([0, 2, 4], listPrepend([4, 6, 4], $List$Empty$const)),
    )[0];
  } else if (shape === 3) {
    let $ = lanes(
      seed$1,
      listPrepend([0, 2, 4], listPrepend([4, 6, 4], $List$Empty$const)),
    );
    let open = $[0];
    let seed$2 = $[1];
    return $list.append(crossing(open, 4 + $rng.below(seed$2, 6)), open);
  } else if (shape === 4) {
    let _block;
    let $ = $rng.below(seed$1, 2);
    if ($ === 0) {
      _block = [0, 0, 0];
    } else {
      _block = [6, 6, 0];
    }
    let edge = _block;
    let _block$1;
    let $1 = edge[0];
    if ($1 === 0) {
      _block$1 = listPrepend(
        [3, 3, 0],
        listPrepend([4, 4, 0], $List$Empty$const),
      );
    } else {
      _block$1 = listPrepend(
        [2, 2, 0],
        listPrepend([3, 3, 0], $List$Empty$const),
      );
    }
    let road = _block$1;
    return lanes(seed$1, listPrepend(edge, road))[0];
  } else {
    let $ = lanes(
      seed$1,
      listPrepend(
        [0, 1, 3],
        listPrepend([3, 3, 0], listPrepend([5, 6, 3], $List$Empty$const)),
      ),
    );
    let open = $[0];
    let seed$2 = $[1];
    return $list.append(crossing(open, 4 + $rng.below(seed$2, 6)), open);
  }
}

/**
 * The squares of no man's land nobody can stand on: everything in it that
 * isn't a path.
 */
export function rough(ground) {
  let open = open_ground(ground);
  return $list.flat_map(
    listPrepend(
      3,
      listPrepend(
        4,
        listPrepend(
          5,
          listPrepend(
            6,
            listPrepend(
              7,
              listPrepend(8, listPrepend(9, listPrepend(10, $List$Empty$const))),
            ),
          ),
        ),
      ),
    ),
    (col) => {
      return $list.filter_map(
        listPrepend(
          0,
          listPrepend(
            1,
            listPrepend(
              2,
              listPrepend(
                3,
                listPrepend(
                  4,
                  listPrepend(5, listPrepend(6, $List$Empty$const)),
                ),
              ),
            ),
          ),
        ),
        (row) => {
          let sq = $fight.cell(col, row);
          let $ = $list.contains(open, sq);
          if ($) {
            return new Error(undefined);
          } else {
            return new Ok(sq);
          }
        },
      );
    },
  );
}

function grown(base, level, per_level) {
  return base * (1.0 + (per_level * $int.to_float(level - 1)));
}

/**
 * A soldier as it walks onto the grid. All the home side's numbers are here.
 */
export function soldier_unit(s) {
  let _block;
  let $1 = s.build;
  if ($1 instanceof Heavy) {
    _block = [120.0, 5.0, 0.8, 1.0];
  } else if ($1 instanceof Sharp) {
    _block = [85.0, 7.0, 0.8, 1.0];
  } else {
    _block = [85.0, 5.0, 0.5, 0.8];
  }
  let $ = _block;
  let hp = $[0];
  let attack = $[1];
  let stride = $[2];
  let cooldown = $[3];
  let _block$1;
  let $3 = s.role;
  if ($3 instanceof Guard) {
    _block$1 = [hp * 1.5, attack * 0.7, stride, $fight.melee];
  } else if ($3 instanceof Ranged) {
    _block$1 = [hp * 0.7, attack * 0.8, stride, 5.0];
  } else if ($3 instanceof Flanker) {
    _block$1 = [hp * 0.8, attack * 1.3, stride * 0.6, $fight.melee];
  } else {
    _block$1 = [hp, attack, stride, $fight.melee];
  }
  let $2 = _block$1;
  let hp$1 = $2[0];
  let attack$1 = $2[1];
  let stride$1 = $2[2];
  let range = $2[3];
  let hp$2 = grown(hp$1, s.level, 0.35);
  return new Unit(
    s.id,
    Side$Home$const,
    s.role,
    s.level,
    s.col,
    s.row,
    hp$2,
    hp$2,
    grown(attack$1, s.level, 0.35),
    cooldown,
    stride$1,
    range,
    0.4,
    0.0,
    s.hold,
    0,
    0,
  );
}

/**
 * Who turns up for each fixture: a role, a level, and how many of them.
 */
export function flock(fixture) {
  if (fixture === 1) {
    return listPrepend([Role$Plain$const, 1, 4], $List$Empty$const);
  } else if (fixture === 2) {
    return listPrepend(
      [Role$Plain$const, 1, 4],
      listPrepend([Role$Runt$const, 1, 5], $List$Empty$const),
    );
  } else if (fixture === 3) {
    return listPrepend(
      [Role$Boss$const, 1, 1],
      listPrepend([Role$Plain$const, 1, 4], $List$Empty$const),
    );
  } else if (fixture === 4) {
    return listPrepend(
      [Role$Plain$const, 2, 2],
      listPrepend(
        [Role$Plain$const, 1, 3],
        listPrepend(
          [Role$Runt$const, 1, 4],
          listPrepend([Role$Herald$const, 1, 1], $List$Empty$const),
        ),
      ),
    );
  } else if (fixture === 5) {
    return listPrepend(
      [Role$Plain$const, 2, 4],
      listPrepend(
        [Role$Runt$const, 2, 6],
        listPrepend([Role$Herald$const, 2, 1], $List$Empty$const),
      ),
    );
  } else {
    return listPrepend(
      [Role$Boss$const, 2, 1],
      listPrepend(
        [Role$Plain$const, 3, 1],
        listPrepend(
          [Role$Plain$const, 2, 3],
          listPrepend(
            [Role$Runt$const, 2, 5],
            listPrepend([Role$Herald$const, 2, 1], $List$Empty$const),
          ),
        ),
      ),
    );
  }
}

/**
 * All the away side's numbers are here.
 * 
 * @ignore
 */
function away_unit(id, role, level, col, row) {
  let _block;
  if (role instanceof Runt) {
    _block = [16.0, 2.5, 0.6, 0.45, 1, 1];
  } else if (role instanceof Herald) {
    _block = [70.0, 5.5, 1.0, 1.1, 5, 3];
  } else if (role instanceof Boss) {
    _block = [300.0, 13.0, 1.3, 1.2, 15, 6];
  } else {
    _block = [45.0, 4.5, 1.0, 0.9, 2, 2];
  }
  let $ = _block;
  let hp = $[0];
  let attack = $[1];
  let cooldown = $[2];
  let stride = $[3];
  let value = $[4];
  let toll = $[5];
  let hp$1 = grown(hp, level, 0.35);
  return new Unit(
    id,
    Side$Away$const,
    role,
    level,
    col,
    row,
    hp$1,
    hp$1,
    grown(attack, level, 0.3),
    cooldown,
    stride,
    $fight.melee,
    0.4,
    0.0,
    false,
    value,
    toll,
  );
}

/**
 * The away side lines up nearest column first, centre rows first, in the
 * order the flock lists them.
 */
export function away_units(fixture) {
  let members = $list.flat_map(
    flock(fixture),
    (entry) => { return $list.repeat([entry[0], entry[1]], entry[2]); },
  );
  let squares = $list.flat_map(
    listPrepend(11, listPrepend(12, listPrepend(13, $List$Empty$const))),
    (col) => {
      return $list.map(
        listPrepend(
          3,
          listPrepend(
            2,
            listPrepend(
              4,
              listPrepend(
                1,
                listPrepend(
                  5,
                  listPrepend(0, listPrepend(6, $List$Empty$const)),
                ),
              ),
            ),
          ),
        ),
        (row) => { return [col, row]; },
      );
    },
  );
  let _pipe = $list.zip(members, squares);
  return $list.index_map(
    _pipe,
    (pair, i) => {
      let role;
      let level;
      let col;
      let row;
      role = pair[0][0];
      level = pair[0][1];
      col = pair[1][0];
      row = pair[1][1];
      return away_unit(1000 + i, role, level, col, row);
    },
  );
}

export function fight_units(run) {
  return $list.append(
    $list.map(run.army, soldier_unit),
    away_units(run.fixture),
  );
}

/**
 * Start the fight. From here the round can only go forwards: no more
 * placing, no more buying.
 */
export function begin(run) {
  let $ = run.stage;
  let $1 = run.army;
  if ($1 instanceof $Empty) {
    return run;
  } else if ($ instanceof Ready) {
    return new Run(
      run.fixture,
      run.dominance,
      run.divinity,
      run.seed,
      run.ground,
      run.next_id,
      run.beaten,
      run.picks,
      run.raised,
      Stage$Fighting$const,
      run.hand,
      run.army,
      run.fallen,
    );
  } else {
    return run;
  }
}

/**
 * The fight for this round. Always the same fight for the same run, so a
 * page that is reloaded mid-fight starts it again from the first tick.
 */
export function start_fight(run) {
  return $fight.new$(
    fight_units(run),
    rough(run.ground),
    run.seed,
    run.divinity,
  );
}

/**
 * The final whistle. Every away unit left alive takes its toll. Your dead
 * are set aside, to be brought back or lost. Divinity comes with you, plus
 * a bonus for completing the round.
 */
export function finish(run, f) {
  let $ = run.stage;
  let $1 = f.outcome;
  if ($1 instanceof $fight.Running) {
    if ($ instanceof Fighting) {
      return run;
    } else {
      return run;
    }
  } else if ($ instanceof Fighting) {
    let outcome = $1;
    let dominance = $int.max(0, run.dominance - $fight.toll(f));
    let _block;
    if (outcome instanceof $fight.HomeWon) {
      _block = run.beaten + 1;
    } else {
      _block = run.beaten;
    }
    let beaten = _block;
    let alive = (s) => {
      return $list.any(
        f.units,
        (u) => { return (u.side instanceof Home) && (u.id === s.id); },
      );
    };
    let $2 = $list.partition(run.army, alive);
    let army = $2[0];
    let fallen = $2[1];
    let run$1 = new Run(
      run.fixture,
      dominance,
      f.divinity,
      run.seed,
      run.ground,
      run.next_id,
      beaten,
      run.picks,
      0,
      run.stage,
      $List$Empty$const,
      army,
      fallen,
    );
    let $3 = dominance <= 0;
    let $4 = run$1.fixture >= fixtures;
    if ($3) {
      return new Run(
        run$1.fixture,
        run$1.dominance,
        run$1.divinity,
        run$1.seed,
        run$1.ground,
        run$1.next_id,
        run$1.beaten,
        run$1.picks,
        run$1.raised,
        Stage$Lost$const,
        run$1.hand,
        run$1.army,
        run$1.fallen,
      );
    } else if ($4) {
      return new Run(
        run$1.fixture,
        run$1.dominance,
        run$1.divinity,
        run$1.seed,
        run$1.ground,
        run$1.next_id,
        run$1.beaten,
        run$1.picks,
        run$1.raised,
        Stage$Won$const,
        run$1.hand,
        run$1.army,
        run$1.fallen,
      );
    } else {
      let seed = $rng.next(f.seed);
      let run$2 = new Run(
        run$1.fixture + 1,
        run$1.dominance,
        run$1.divinity + round_bonus,
        seed,
        $rng.next(seed + 77),
        run$1.next_id,
        run$1.beaten,
        run$1.picks,
        run$1.raised,
        run$1.stage,
        run$1.hand,
        run$1.army,
        run$1.fallen,
      );
      if (fallen instanceof $Empty) {
        return open_market(run$2);
      } else {
        return new Run(
          run$2.fixture,
          run$2.dominance,
          run$2.divinity,
          run$2.seed,
          run$2.ground,
          run$2.next_id,
          run$2.beaten,
          run$2.picks,
          run$2.raised,
          Stage$Raising$const,
          run$2.hand,
          run$2.army,
          run$2.fallen,
        );
      }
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

function card_code(c) {
  if (c instanceof Recruit) {
    let b = c.build;
    return "R" + build_code(b);
  } else if (c instanceof Chisel) {
    let r = c.role;
    return "C" + role_code(r);
  } else {
    return "L";
  }
}

function card_from(code) {
  let $ = code.charCodeAt(0);
  if (code === "L") {
    return new Ok(Card$LevelUp$const);
  } else if ($ === 82) {
    let b = code.slice(1);
    return $result.map(build_from(b), (var0) => { return new Recruit(var0); });
  } else if ($ === 67) {
    let r = code.slice(1);
    return $result.map(role_from(r), (var0) => { return new Chisel(var0); });
  } else {
    return new Error(undefined);
  }
}

function stage_code(s) {
  if (s instanceof Raising) {
    return "x";
  } else if (s instanceof Choosing) {
    return "c";
  } else if (s instanceof Applying) {
    let card = s.card;
    return "a" + card_code(card);
  } else if (s instanceof Ready) {
    return "r";
  } else if (s instanceof Fighting) {
    return "f";
  } else if (s instanceof Won) {
    return "w";
  } else {
    return "l";
  }
}

function stage_from(code) {
  if (code === "x") {
    return new Ok(Stage$Raising$const);
  } else if (code === "c") {
    return new Ok(Stage$Choosing$const);
  } else if (code === "r") {
    return new Ok(Stage$Ready$const);
  } else if (code === "f") {
    return new Ok(Stage$Fighting$const);
  } else if (code === "w") {
    return new Ok(Stage$Won$const);
  } else if (code === "l") {
    return new Ok(Stage$Lost$const);
  } else if (code.charCodeAt(0) === 97) {
    let card = code.slice(1);
    return $result.map(
      card_from(card),
      (var0) => { return new Applying(var0); },
    );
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
            $int.to_string(s.level),
            listPrepend(
              (() => {
                let $ = s.hold;
                if ($) {
                  return "1";
                } else {
                  return "0";
                }
              })(),
              listPrepend(
                $int.to_string(s.col),
                listPrepend($int.to_string(s.row), $List$Empty$const),
              ),
            ),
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
          } else {
            let $5 = $4.tail;
            if ($5 instanceof $Empty) {
              return new Error(undefined);
            } else {
              let $6 = $5.tail;
              if ($6 instanceof $Empty) {
                return new Error(undefined);
              } else if ($6.tail instanceof $Empty) {
                let id = $.head;
                let build = $1.head;
                let role = $2.head;
                let level = $3.head;
                let hold = $4.head;
                let col = $5.head;
                let row = $6.head;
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
                              $int.parse(level),
                              (level) => {
                                return $result.try$(
                                  $int.parse(col),
                                  (col) => {
                                    return $result.try$(
                                      $int.parse(row),
                                      (row) => {
                                        let fits$1 = (((((col >= 0) && (col < home_cols)) && (row >= 0)) && (row < $fight.rows)) && (level >= 1)) && (level <= max_level);
                                        if (fits$1) {
                                          return new Ok(
                                            new Soldier(
                                              id,
                                              build,
                                              role,
                                              level,
                                              hold === "1",
                                              col,
                                              row,
                                            ),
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

/**
 * A list saved as text. An empty list is an empty string.
 * 
 * @ignore
 */
function many(text, read) {
  if (text === "") {
    return new Ok($List$Empty$const);
  } else {
    return $list.try_map($string.split(text, ","), read);
  }
}

/**
 * The whole run as one line of text, for the browser to keep.
 */
export function encode(run) {
  return $string.join(
    toList([
      "3",
      $int.to_string(run.fixture),
      $int.to_string(run.dominance),
      $int.to_string(run.divinity),
      $int.to_string(run.seed),
      $int.to_string(run.ground),
      $int.to_string(run.next_id),
      $int.to_string(run.beaten),
      $int.to_string(run.picks),
      $int.to_string(run.raised),
      stage_code(run.stage),
      $string.join($list.map(run.hand, card_code), ","),
      $string.join($list.map(run.army, soldier_code), ","),
      $string.join($list.map(run.fallen, soldier_code), ","),
    ]),
    ";",
  );
}

/**
 * Read a saved run back. Anything that doesn't look right is refused, so a
 * damaged or older save starts a new season and never a broken one.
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
                  } else {
                    let $9 = $8.tail;
                    if ($9 instanceof $Empty) {
                      return new Error(undefined);
                    } else {
                      let $10 = $9.tail;
                      if ($10 instanceof $Empty) {
                        return new Error(undefined);
                      } else {
                        let $11 = $10.tail;
                        if ($11 instanceof $Empty) {
                          return new Error(undefined);
                        } else {
                          let $12 = $11.tail;
                          if ($12 instanceof $Empty) {
                            return new Error(undefined);
                          } else {
                            let $13 = $12.tail;
                            if ($13 instanceof $Empty) {
                              return new Error(undefined);
                            } else if (
                              $13.tail instanceof $Empty &&
                              $.head === "3"
                            ) {
                              let fixture = $1.head;
                              let dominance = $2.head;
                              let divinity = $3.head;
                              let seed = $4.head;
                              let ground = $5.head;
                              let next_id = $6.head;
                              let beaten = $7.head;
                              let picks = $8.head;
                              let raised$1 = $9.head;
                              let stage = $10.head;
                              let hand = $11.head;
                              let army = $12.head;
                              let fallen = $13.head;
                              return $result.try$(
                                $int.parse(fixture),
                                (fixture) => {
                                  return $result.try$(
                                    $int.parse(dominance),
                                    (dominance) => {
                                      return $result.try$(
                                        $int.parse(divinity),
                                        (divinity) => {
                                          return $result.try$(
                                            $int.parse(seed),
                                            (seed) => {
                                              return $result.try$(
                                                $int.parse(ground),
                                                (ground) => {
                                                  return $result.try$(
                                                    $int.parse(next_id),
                                                    (next_id) => {
                                                      return $result.try$(
                                                        $int.parse(beaten),
                                                        (beaten) => {
                                                          return $result.try$(
                                                            $int.parse(picks),
                                                            (picks) => {
                                                              return $result.try$(
                                                                $int.parse(
                                                                  raised$1,
                                                                ),
                                                                (raised) => {
                                                                  return $result.try$(
                                                                    stage_from(
                                                                      stage,
                                                                    ),
                                                                    (stage) => {
                                                                      return $result.try$(
                                                                        many(
                                                                          hand,
                                                                          card_from,
                                                                        ),
                                                                        (hand) => {
                                                                          return $result.try$(
                                                                            many(
                                                                              army,
                                                                              soldier_from,
                                                                            ),
                                                                            (
                                                                                army
                                                                              ) => {
                                                                              return $result.try$(
                                                                                many(
                                                                                  fallen,
                                                                                  soldier_from,
                                                                                ),
                                                                                (
                                                                                    fallen
                                                                                  ) => {
                                                                                  let _block;
                                                                                  if (
                                                                                    stage instanceof Choosing
                                                                                  ) {
                                                                                    _block = ($list.length(
                                                                                      hand,
                                                                                    ) === 3) && (picks >= 1);
                                                                                  } else {
                                                                                    _block = true;
                                                                                  }
                                                                                  let hand_fits = _block;
                                                                                  let sane = ((((((fixture >= 1) && (fixture <= fixtures)) && (dominance >= 0)) && (dominance <= starting_dominance)) && (divinity >= 0)) && (raised >= 0)) && hand_fits;
                                                                                  if (
                                                                                    sane
                                                                                  ) {
                                                                                    return new Ok(
                                                                                      new Run(
                                                                                        fixture,
                                                                                        dominance,
                                                                                        divinity,
                                                                                        seed,
                                                                                        ground,
                                                                                        next_id,
                                                                                        beaten,
                                                                                        picks,
                                                                                        raised,
                                                                                        stage,
                                                                                        hand,
                                                                                        army,
                                                                                        fallen,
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
  if ($ instanceof Raising) {
    return "raising";
  } else if ($ instanceof Choosing) {
    return "choosing";
  } else if ($ instanceof Applying) {
    return "applying";
  } else if ($ instanceof Ready) {
    return "ready";
  } else if ($ instanceof Fighting) {
    return "fighting";
  } else if ($ instanceof Won) {
    return "won";
  } else {
    return "lost";
  }
}

/**
 * A card as two plain words, e.g. #("recruit", "heavy"), #("chisel",
 * "guard") or #("level", "up").
 */
export function card_words(c) {
  if (c instanceof Recruit) {
    let b = c.build;
    return ["recruit", build_name(b)];
  } else if (c instanceof Chisel) {
    let r = c.role;
    return ["chisel", $fight.role_name(r)];
  } else {
    return ["level", "up"];
  }
}

/**
 * Can this unit take the card you're buying?
 */
export function fits(run, id) {
  let $ = run.stage;
  if ($ instanceof Applying) {
    let card = $.card;
    return $list.any(
      run.army,
      (s) => { return (s.id === id) && can_take(s, card); },
    );
  } else {
    return false;
  }
}
