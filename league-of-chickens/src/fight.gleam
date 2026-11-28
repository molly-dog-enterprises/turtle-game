//// The fight: two sides of units on a grid, fighting on their own on a fixed
//// tick, with a hard limit on how long it can run.
////
//// It is a pure function. The same units, the same seed and the same list of
//// taps always give the same fight, so fights can be replayed and tested.
////
//// Nothing here knows about stone, chickens or card text. Home is the
//// player's side, Away is the other side, and the names live in the shell.

import gleam/float
import gleam/int
import gleam/list
import gleam/result
import rng

pub const cols = 6

pub const rows = 8

pub const ticks_per_second = 10

/// The hard limit: 30 seconds.
pub const max_ticks = 300

const dt = 0.1

/// How long a blessed patch lasts: 4 seconds.
pub const patch_ticks = 40

pub const first_cost = 5

pub const cost_step = 3

/// Enough for one Empower, so a bad start still leaves a way back.
pub const opening_divinity = 5

const blessed_attack = 1.5

const blessed_defence = 0.5

/// How much faster the Away side moves and attacks while a Herald lives.
const herald_pace = 1.3

pub type Side {
  Home
  Away
}

pub type Role {
  /// No special behaviour. Walks at the nearest enemy and hits it.
  Plain
  /// Draws attacks.
  Guard
  /// Attacks from a distance.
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
    x: Float,
    y: Float,
    hp: Float,
    max_hp: Float,
    attack: Float,
    cooldown: Float,
    speed: Float,
    range: Float,
    wait: Float,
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
  Struck(by: Int, target: Int, x: Float, y: Float)
  Fell(id: Int, side: Side, role: Role, x: Float, y: Float, paid: Int)
}

pub type Fight {
  Fight(
    units: List(Unit),
    tick: Int,
    seed: Int,
    level: Int,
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

pub fn new(units: List(Unit), seed: Int, level: Int) -> Fight {
  Fight(
    units: units,
    tick: 0,
    seed: rng.next(seed),
    level: level,
    divinity: opening_divinity,
    earned: 0,
    empowers: 0,
    patches: [],
    events: [],
    outcome: Running,
  )
}

// ---------------------------------------------------------------- Empower

/// What the next Empower costs: 5, then 8, then 11.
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

  // Everyone decides from the same snapshot, so the order units are listed
  // in never changes who wins.
  let #(seed, acted, hits) =
    list.fold(f.units, #(f.seed, [], []), fn(acc, u) {
      let #(seed, done, hits) = acc
      let #(seed, u, hit) = act(f, u, herald, seed)
      let hits = case hit {
        Ok(h) -> [h, ..hits]
        Error(Nil) -> hits
      }
      #(seed, [u, ..done], hits)
    })
  let acted = list.reverse(acted)

  let struck =
    list.filter_map(hits, fn(h) {
      list.find(acted, fn(u) { u.id == h.target })
      |> result.map(fn(t) { Struck(h.by, h.target, t.x, t.y) })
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
        Away -> u.value * f.level
        Home -> 0
      }
      Fell(u.id, u.side, u.role, u.x, u.y, paid)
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

fn act(
  f: Fight,
  u: Unit,
  herald: Bool,
  seed: Int,
) -> #(Int, Unit, Result(Hit, Nil)) {
  let pace = case u.side, herald {
    Away, True -> herald_pace
    _, _ -> 1.0
  }
  let rested = float.max(0.0, u.wait -. dt *. pace)
  case pick_target(u, f.units) {
    Error(Nil) -> #(seed, Unit(..u, wait: rested), Error(Nil))
    Ok(t) -> {
      let d = distance(u, t)
      case d <=. u.range, rested <=. 0.0 {
        True, True -> {
          let seed = rng.next(seed)
          let roll = 0.85 +. 0.3 *. rng.unit(seed)
          let amount =
            u.attack *. roll *. attack_bonus(f, u) *. defence_bonus(f, t)
          #(seed, Unit(..u, wait: u.cooldown), Ok(Hit(u.id, t.id, amount)))
        }
        True, False -> #(seed, Unit(..u, wait: rested), Error(Nil))
        False, _ -> #(
          seed,
          walk(Unit(..u, wait: rested), t, d, pace, f.units),
          Error(Nil),
        )
      }
    }
  }
}

fn on_blessed_ground(f: Fight, u: Unit) -> Bool {
  u.side == Home && blessed(f, float.truncate(u.x), float.truncate(u.y))
}

fn attack_bonus(f: Fight, u: Unit) -> Float {
  case on_blessed_ground(f, u) {
    True -> blessed_attack
    False -> 1.0
  }
}

fn defence_bonus(f: Fight, t: Unit) -> Float {
  case on_blessed_ground(f, t) {
    True -> blessed_defence
    False -> 1.0
  }
}

fn distance(a: Unit, b: Unit) -> Float {
  let dx = a.x -. b.x
  let dy = a.y -. b.y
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

fn pick_target(u: Unit, units: List(Unit)) -> Result(Unit, Nil) {
  list.fold(units, Error(Nil), fn(best, t) {
    case t.side == u.side {
      True -> best
      False -> {
        let score = distance(u, t) -. lure(u, t)
        case best {
          Ok(#(_, best_score)) if best_score <=. score -> best
          _ -> Ok(#(t, score))
        }
      }
    }
  })
  |> result.map(fn(pair) { pair.0 })
}

fn clamp(v: Float, low: Float, high: Float) -> Float {
  float.min(high, float.max(low, v))
}

fn walk(u: Unit, t: Unit, d: Float, pace: Float, units: List(Unit)) -> Unit {
  let stride = float.min(u.speed *. pace *. dt, d -. u.range *. 0.9)
  let #(dx, dy) = case d >. 0.0 {
    True -> #({ t.x -. u.x } /. d, { t.y -. u.y } /. d)
    False -> #(0.0, 0.0)
  }

  // Shoulder past anyone standing too close, so units don't pile onto one
  // spot.
  let #(px, py) =
    list.fold(units, #(0.0, 0.0), fn(push, o) {
      case o.id == u.id {
        True -> push
        False -> {
          let gap = distance(u, o)
          case gap <. 0.7, gap >. 0.0 {
            True, True -> {
              let force = { 0.7 -. gap } /. gap
              #(
                push.0 +. { u.x -. o.x } *. force,
                push.1 +. { u.y -. o.y } *. force,
              )
            }
            True, False ->
              case u.id > o.id {
                True -> #(push.0 +. 0.2, push.1)
                False -> #(push.0 -. 0.2, push.1)
              }
            False, _ -> push
          }
        }
      }
    })

  Unit(
    ..u,
    x: clamp(u.x +. dx *. stride +. px *. 0.4, 0.3, int.to_float(cols) -. 0.3),
    y: clamp(u.y +. dy *. stride +. py *. 0.4, 0.3, int.to_float(rows) -. 0.3),
  )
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
  seed: Int,
  level: Int,
  taps: List(Tap),
) -> Fight {
  run(new(units, seed, level), taps)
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
