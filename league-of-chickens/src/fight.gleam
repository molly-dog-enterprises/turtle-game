//// The fight: two sides of units on a grid, fighting on their own on a fixed
//// tick, with a hard limit on how long it can run.
////
//// It is a pure function. The same units, the same ground, the same seed and
//// the same list of taps always give the same fight, so fights can be
//// replayed and tested.
////
//// Units stand on whole squares, one to a square. Some squares are rough
//// ground that nobody can stand on, so units find their way round, and a
//// unit standing in a one-square path is a door.
////
//// Nothing here knows about stone, chickens or card text. Home is the
//// player's side (on the left), Away is the other side (on the right), and
//// the names live in the shell.

import gleam/float
import gleam/int
import gleam/list
import gleam/result
import gleam/set.{type Set}
import rng

pub const cols = 14

pub const rows = 7

pub const ticks_per_second = 10

/// The hard limit: 60 seconds.
pub const max_ticks = 600

const dt = 0.1

/// How long a blessed patch lasts: 6 seconds.
pub const patch_ticks = 60

pub const first_cost = 4

pub const cost_step = 2

const blessed_attack = 2.0

const blessed_defence = 0.5

/// The small shield a unit gets for holding its ground.
const held_defence = 0.85

/// How much faster the Away side moves and attacks while a Herald lives.
const herald_pace = 1.3

/// Reach of a unit that fights hand to hand: the eight squares around it.
pub const melee = 1.5

pub type Side {
  Home
  Away
}

pub type Role {
  /// No special behaviour. Walks at the nearest enemy and hits it.
  Plain
  /// Draws attacks.
  Guard
  /// Attacks from a distance, over rough ground.
  Ranged
  /// Goes for the enemy's back line.
  Flanker
  /// Fast and weak.
  Runt
  /// Speeds up its whole side while it lives.
  Herald
  Boss
}

pub type Unit {
  Unit(
    id: Int,
    side: Side,
    role: Role,
    level: Int,
    col: Int,
    row: Int,
    hp: Float,
    max_hp: Float,
    attack: Float,
    /// Seconds between attacks.
    cooldown: Float,
    /// Seconds to walk one square.
    stride: Float,
    range: Float,
    /// Seconds until the next attack.
    wait: Float,
    /// Seconds until the next step.
    step: Float,
    /// Standing its ground: never steps, and takes a little less damage.
    hold: Bool,
    /// Divinity paid to the Home god when this unit dies, before level.
    value: Int,
    /// World Dominance this unit takes if it survives the fight.
    toll: Int,
  )
}

pub type Patch {
  Patch(col: Int, row: Int, until: Int)
}

/// One Empower, recorded as "this square, on this tick".
pub type Tap {
  Tap(tick: Int, col: Int, row: Int)
}

pub type Outcome {
  Running
  HomeWon
  AwayWon
  TimeUp
}

/// What happened on the last tick, for the shell to draw and sound.
pub type Event {
  Struck(
    by: Int,
    target: Int,
    from_col: Int,
    from_row: Int,
    col: Int,
    row: Int,
    thrown: Bool,
  )
  Fell(id: Int, side: Side, role: Role, col: Int, row: Int, paid: Int)
}

pub type Fight {
  Fight(
    units: List(Unit),
    /// Squares nobody can stand on, as square numbers. See `cell`.
    rough: List(Int),
    tick: Int,
    seed: Int,
    divinity: Int,
    earned: Int,
    empowers: Int,
    patches: List(Patch),
    events: List(Event),
    outcome: Outcome,
  )
}

type Hit {
  Hit(by: Int, target: Int, amount: Float)
}

/// A square's number: columns count along, rows count down.
pub fn cell(col: Int, row: Int) -> Int {
  row * cols + col
}

pub fn new(
  units: List(Unit),
  rough: List(Int),
  seed: Int,
  divinity: Int,
) -> Fight {
  Fight(
    units: units,
    rough: rough,
    tick: 0,
    seed: rng.next(seed),
    divinity: divinity,
    earned: 0,
    empowers: 0,
    patches: [],
    events: [],
    outcome: Running,
  )
}

// ---------------------------------------------------------------- Empower

/// What the next Empower costs: 4, then 6, then 8.
pub fn cost(f: Fight) -> Int {
  first_cost + cost_step * f.empowers
}

fn in_patch(p: Patch, col: Int, row: Int) -> Bool {
  int.absolute_value(p.col - col) <= 1 && int.absolute_value(p.row - row) <= 1
}

/// Is this square blessed ground right now?
pub fn blessed(f: Fight, col: Int, row: Int) -> Bool {
  list.any(f.patches, fn(p) { p.until > f.tick && in_patch(p, col, row) })
}

pub fn can_empower(f: Fight, col: Int, row: Int) -> Bool {
  f.outcome == Running
  && col >= 0
  && col < cols
  && row >= 0
  && row < rows
  && f.divinity >= cost(f)
  && !blessed(f, col, row)
}

/// Bless a square and its eight neighbours. Does nothing if you can't pay,
/// or if that square is already blessed.
pub fn empower(f: Fight, col: Int, row: Int) -> Fight {
  case can_empower(f, col, row) {
    False -> f
    True ->
      Fight(
        ..f,
        divinity: f.divinity - cost(f),
        empowers: f.empowers + 1,
        patches: [Patch(col, row, f.tick + patch_ticks), ..f.patches],
      )
  }
}

// ------------------------------------------------------------------- Tick

pub fn step(f: Fight) -> Fight {
  case f.outcome {
    Running -> advance(f)
    _ -> f
  }
}

fn advance(f: Fight) -> Fight {
  let patches = list.filter(f.patches, fn(p) { p.until > f.tick })
  let f = Fight(..f, patches: patches)
  let herald = list.any(f.units, fn(u) { u.side == Away && u.role == Herald })
  let rough = set.from_list(f.rough)
  let taken = set.from_list(list.map(f.units, fn(u) { cell(u.col, u.row) }))

  // Everyone chooses who to hit from where units stood at the start of the
  // tick. Steps are taken one unit at a time, so no two share a square.
  let #(seed, _, acted, hits) =
    list.fold(f.units, #(f.seed, taken, [], []), fn(acc, u) {
      let #(seed, taken, done, hits) = acc
      let pace = case u.side, herald {
        Away, True -> herald_pace
        _, _ -> 1.0
      }
      let u =
        Unit(
          ..u,
          wait: float.max(0.0, u.wait -. dt *. pace),
          step: float.max(0.0, u.step -. dt *. pace),
        )
      case in_reach(u, f.units), u.wait <=. 0.0, u.step <=. 0.0 && !u.hold {
        Ok(t), True, _ -> {
          let seed = rng.next(seed)
          let roll = 0.85 +. 0.3 *. rng.unit(seed)
          let amount =
            u.attack *. roll *. attack_bonus(f, u) *. defence_bonus(f, t)
          let u = Unit(..u, wait: u.cooldown)
          #(seed, taken, [u, ..done], [Hit(u.id, t.id, amount), ..hits])
        }
        Ok(_), False, _ -> #(seed, taken, [u, ..done], hits)
        Error(Nil), _, False -> #(seed, taken, [u, ..done], hits)
        Error(Nil), _, True ->
          case next_square(u, f.units, rough, taken) {
            Error(Nil) -> #(seed, taken, [u, ..done], hits)
            Ok(to) -> {
              let taken =
                taken
                |> set.delete(cell(u.col, u.row))
                |> set.insert(to)
              let u = Unit(..u, col: to % cols, row: to / cols, step: u.stride)
              #(seed, taken, [u, ..done], hits)
            }
          }
      }
    })
  let acted = list.reverse(acted)

  let struck =
    list.filter_map(hits, fn(h) {
      use by <- result.try(list.find(f.units, fn(u) { u.id == h.by }))
      use t <- result.map(list.find(f.units, fn(u) { u.id == h.target }))
      Struck(h.by, h.target, by.col, by.row, t.col, t.row, by.range >. melee)
    })

  let hurt =
    list.map(acted, fn(u) {
      let damage =
        list.fold(hits, 0.0, fn(sum, h) {
          case h.target == u.id {
            True -> sum +. h.amount
            False -> sum
          }
        })
      Unit(..u, hp: u.hp -. damage)
    })

  let #(alive, dead) = list.partition(hurt, fn(u) { u.hp >. 0.0 })
  let fallen =
    list.map(dead, fn(u) {
      let paid = case u.side {
        Away -> u.value * u.level
        Home -> 0
      }
      Fell(u.id, u.side, u.role, u.col, u.row, paid)
    })
  let paid =
    list.fold(fallen, 0, fn(sum, e) {
      case e {
        Fell(paid: p, ..) -> sum + p
        _ -> sum
      }
    })

  let tick = f.tick + 1
  let home_left = list.any(alive, fn(u) { u.side == Home })
  let away_left = list.any(alive, fn(u) { u.side == Away })
  let outcome = case away_left, home_left {
    False, _ -> HomeWon
    True, False -> AwayWon
    True, True ->
      case tick >= max_ticks {
        True -> TimeUp
        False -> Running
      }
  }

  Fight(
    ..f,
    units: alive,
    tick: tick,
    seed: seed,
    divinity: f.divinity + paid,
    earned: f.earned + paid,
    events: list.append(struck, fallen),
    outcome: outcome,
  )
}

fn on_blessed_ground(f: Fight, u: Unit) -> Bool {
  u.side == Home && blessed(f, u.col, u.row)
}

fn attack_bonus(f: Fight, u: Unit) -> Float {
  case on_blessed_ground(f, u) {
    True -> blessed_attack
    False -> 1.0
  }
}

fn defence_bonus(f: Fight, t: Unit) -> Float {
  let ground = case on_blessed_ground(f, t) {
    True -> blessed_defence
    False -> 1.0
  }
  let dug_in = case t.hold {
    True -> held_defence
    False -> 1.0
  }
  ground *. dug_in
}

fn gap(col: Int, row: Int, t: Unit) -> Float {
  let dx = int.to_float(col - t.col)
  let dy = int.to_float(row - t.row)
  float.square_root(dx *. dx +. dy *. dy) |> result.unwrap(0.0)
}

/// How much closer a target looks than it really is.
fn lure(u: Unit, t: Unit) -> Float {
  case u.role, t.role {
    Flanker, Herald | Flanker, Ranged | Flanker, Runt -> 4.0
    Flanker, _ -> 0.0
    _, Guard -> 2.5
    _, _ -> 0.0
  }
}

/// The enemy this unit would hit from where it stands, if any is in reach.
fn in_reach(u: Unit, units: List(Unit)) -> Result(Unit, Nil) {
  list.fold(units, Error(Nil), fn(best, t) {
    let d = gap(u.col, u.row, t)
    case t.side != u.side && d <=. u.range {
      False -> best
      True -> {
        let score = d -. lure(u, t)
        case best {
          Ok(#(_, best_score)) if best_score <=. score -> best
          _ -> Ok(#(t, score))
        }
      }
    }
  })
  |> result.map(fn(pair) { pair.0 })
}

// ------------------------------------------------------------ Finding a way

fn every_square() -> List(Int) {
  count_up(0, cols * rows, [])
}

fn count_up(from: Int, to: Int, acc: List(Int)) -> List(Int) {
  case to <= from {
    True -> acc
    False -> count_up(from, to - 1, [to - 1, ..acc])
  }
}

/// The squares next to this one, forwards first. Units with odd numbers try
/// up before down and the rest the other way, so a crowd spreads out.
fn neighbours(at: Int, u: Unit) -> List(Int) {
  let col = at % cols
  let row = at / cols
  let forward = case u.side {
    Home -> 1
    Away -> -1
  }
  let turn = case u.id % 2 {
    0 -> 1
    _ -> -1
  }
  [
    #(col + forward, row),
    #(col, row + turn),
    #(col, row - turn),
    #(col - forward, row),
  ]
  |> list.filter(fn(sq) { sq.0 >= 0 && sq.0 < cols && sq.1 >= 0 && sq.1 < rows })
  |> list.map(fn(sq) { cell(sq.0, sq.1) })
}

/// The first step of the shortest way from `start` to any square in `goals`
/// without standing on anything in `blocked`.
fn first_step(
  u: Unit,
  start: Int,
  blocked: Set(Int),
  goals: Set(Int),
) -> Result(Int, Nil) {
  let open =
    list.filter(neighbours(start, u), fn(n) { !set.contains(blocked, n) })
  let seen = set.from_list([start, ..open])
  search(u, list.map(open, fn(n) { #(n, n) }), [], seen, blocked, goals)
}

fn search(
  u: Unit,
  frontier: List(#(Int, Int)),
  later: List(#(Int, Int)),
  seen: Set(Int),
  blocked: Set(Int),
  goals: Set(Int),
) -> Result(Int, Nil) {
  case frontier, later {
    [], [] -> Error(Nil)
    [], _ -> search(u, list.reverse(later), [], seen, blocked, goals)
    [#(at, first), ..rest], _ ->
      case set.contains(goals, at) {
        True -> Ok(first)
        False -> {
          let #(later, seen) =
            list.fold(neighbours(at, u), #(later, seen), fn(acc, n) {
              case set.contains(acc.1, n) || set.contains(blocked, n) {
                True -> acc
                False -> #([#(n, first), ..acc.0], set.insert(acc.1, n))
              }
            })
          search(u, rest, later, seen, blocked, goals)
        }
      }
  }
}

/// Where this unit steps next: one square along the shortest way to
/// somewhere it can hit an enemy from. It goes round friends if it can. If
/// friends fill the only way through, it follows them and queues.
fn next_square(
  u: Unit,
  units: List(Unit),
  rough: Set(Int),
  taken: Set(Int),
) -> Result(Int, Nil) {
  let enemies = list.filter(units, fn(t) { t.side != u.side })
  let favoured =
    list.filter(enemies, fn(t) {
      u.role == Flanker
      && { t.role == Runt || t.role == Herald || t.role == Ranged }
    })
  let targets = case favoured {
    [] -> enemies
    _ -> favoured
  }
  let start = cell(u.col, u.row)
  let standable =
    list.filter(every_square(), fn(sq) {
      !set.contains(rough, sq)
      && list.any(targets, fn(t) { gap(sq % cols, sq / cols, t) <=. u.range })
    })
  let free = list.filter(standable, fn(sq) { !set.contains(taken, sq) })
  case first_step(u, start, set.union(rough, taken), set.from_list(free)) {
    Ok(to) -> Ok(to)
    Error(Nil) ->
      case first_step(u, start, rough, set.from_list(standable)) {
        Ok(to) ->
          case set.contains(taken, to) {
            True -> Error(Nil)
            False -> Ok(to)
          }
        Error(Nil) -> Error(Nil)
      }
  }
}

// ----------------------------------------------------------------- Result

/// World Dominance the surviving Away units take.
pub fn toll(f: Fight) -> Int {
  list.fold(f.units, 0, fn(sum, u) {
    case u.side {
      Away -> sum + u.toll
      Home -> sum
    }
  })
}

pub fn count(f: Fight, side: Side) -> Int {
  list.count(f.units, fn(u) { u.side == side })
}

/// Run a whole fight from its setup and a list of taps. This is the same
/// fight the shell plays live, with no screen attached.
pub fn replay(
  units: List(Unit),
  rough: List(Int),
  seed: Int,
  divinity: Int,
  taps: List(Tap),
) -> Fight {
  run(new(units, rough, seed, divinity), taps)
}

fn run(f: Fight, taps: List(Tap)) -> Fight {
  case f.outcome {
    Running -> {
      let f =
        list.fold(taps, f, fn(f, t) {
          case t.tick == f.tick {
            True -> empower(f, t.col, t.row)
            False -> f
          }
        })
      run(step(f), taps)
    }
    _ -> f
  }
}

// ------------------------------------------------------------ For the shell

pub fn role_name(role: Role) -> String {
  case role {
    Plain -> "plain"
    Guard -> "guard"
    Ranged -> "ranged"
    Flanker -> "flanker"
    Runt -> "runt"
    Herald -> "herald"
    Boss -> "boss"
  }
}

pub fn is_home(u: Unit) -> Bool {
  u.side == Home
}

pub fn outcome_name(f: Fight) -> String {
  case f.outcome {
    Running -> "running"
    HomeWon -> "home"
    AwayWon -> "away"
    TimeUp -> "time"
  }
}
