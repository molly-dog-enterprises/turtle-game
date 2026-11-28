import fight.{Away, Home, Plain, Tap, Unit}
import gleam/float
import gleam/list
import gleam/set
import gleeunit
import season.{
  Applying, Chisel, Choosing, Fighting, LevelUp, Raising, Ready, Recruit, Run,
  Soldier,
}

/// A plain level 1 Boulder, for tests that need a soldier to price.
fn boulder(role: fight.Role, level: Int) -> season.Soldier {
  Soldier(1, season.Heavy, role, level, False, 0, 0)
}

pub fn main() {
  gleeunit.main()
}

fn range(from: Int, to: Int) -> List(Int) {
  case from > to {
    True -> []
    False -> [from, ..range(from + 1, to)]
  }
}

fn unit(id: Int, side: fight.Side, col: Int, row: Int) -> fight.Unit {
  Unit(
    id: id,
    side: side,
    role: Plain,
    level: 1,
    col: col,
    row: row,
    hp: 100.0,
    max_hp: 100.0,
    attack: 10.0,
    cooldown: 1.0,
    stride: 0.5,
    range: fight.melee,
    wait: 0.0,
    step: 0.0,
    hold: False,
    value: 2,
    toll: 2,
  )
}

/// Two units already toe to toe.
fn duel() -> List(fight.Unit) {
  [unit(1, Home, 5, 2), unit(2, Away, 6, 2)]
}

fn steps(f: fight.Fight, n: Int) -> fight.Fight {
  case n <= 0 {
    True -> f
    False -> steps(fight.step(f), n - 1)
  }
}

/// A run that has drafted (always the first card) and is ready to fight.
fn drafted(seed: Int) -> season.Run {
  season.new_run(seed) |> season.pick(0) |> season.pick(0) |> season.pick(0)
}

// ------------------------------------------------------------------ Fight

pub fn every_fixture_ends_inside_the_limit_test() {
  list.each(range(1, season.fixtures), fn(fixture) {
    let run = Run(..drafted(7), fixture: fixture)
    let f = fight.replay(season.fight_units(run), season.rough(99), 99, 5, [])
    assert f.outcome != fight.Running
    assert f.tick <= fight.max_ticks
  })
}

pub fn two_units_that_cannot_hurt_each_other_time_out_test() {
  let harmless = fn(u) { Unit(..u, attack: 0.0) }
  let f = fight.replay(list.map(duel(), harmless), [], 1, 5, [])
  assert f.outcome == fight.TimeUp
  assert f.tick == fight.max_ticks
  assert fight.toll(f) == 2
}

pub fn same_seed_same_fight_test() {
  let units = season.fight_units(drafted(3))
  let rough = season.rough(3)
  assert fight.replay(units, rough, 42, 5, [])
    == fight.replay(units, rough, 42, 5, [])
}

pub fn a_different_seed_gives_a_different_fight_test() {
  let units = season.fight_units(drafted(3))
  let rough = season.rough(3)
  assert fight.replay(units, rough, 42, 5, [])
    != fight.replay(units, rough, 43, 5, [])
}

pub fn replay_matches_the_live_fight_test() {
  let units = season.fight_units(drafted(3))
  let rough = season.rough(3)
  // Played live: step, tap on tick 12, step to the end.
  let live =
    fight.new(units, rough, 42, 5)
    |> steps(12)
    |> fight.empower(5, 3)
    |> steps(fight.max_ticks)
  let replayed = fight.replay(units, rough, 42, 5, [Tap(12, 5, 3)])
  assert live == replayed
  assert replayed.empowers == 1
}

pub fn empower_costs_four_then_six_then_eight_test() {
  let f = fight.new(duel(), [], 1, 100)
  assert fight.cost(f) == 4
  let f = fight.empower(f, 0, 0)
  assert f.divinity == 96
  assert fight.cost(f) == 6
  let f = fight.empower(f, 13, 6)
  assert f.divinity == 90
  assert fight.cost(f) == 8
}

pub fn you_cannot_bless_what_you_cannot_pay_for_test() {
  let f = fight.new(duel(), [], 1, 4)
  assert fight.can_empower(f, 2, 4)
  let f = fight.empower(f, 2, 4)
  assert f.divinity == 0
  assert !fight.can_empower(f, 9, 0)
  assert fight.empower(f, 9, 0) == f
}

pub fn a_blessed_square_cannot_be_blessed_again_test() {
  let f = fight.new(duel(), [], 1, 100) |> fight.empower(2, 4)
  assert fight.blessed(f, 3, 5)
  assert !fight.blessed(f, 4, 4)
  assert !fight.can_empower(f, 2, 4)
  assert fight.empower(f, 3, 5) == f
  // A patch next door is fine: it overlaps, but its centre is fresh ground.
  assert fight.can_empower(f, 4, 4)
}

pub fn a_blessing_wears_off_after_six_seconds_test() {
  let harmless = fn(u) { Unit(..u, attack: 0.0) }
  let f = fight.new(list.map(duel(), harmless), [], 1, 5) |> fight.empower(2, 4)
  assert fight.blessed(steps(f, fight.patch_ticks - 1), 2, 4)
  assert !fight.blessed(steps(f, fight.patch_ticks), 2, 4)
}

pub fn taps_off_the_grid_do_nothing_test() {
  let f = fight.new(duel(), [], 1, 5)
  assert fight.empower(f, -1, 0) == f
  assert fight.empower(f, fight.cols, 0) == f
  assert fight.empower(f, 0, fight.rows) == f
}

fn hp_of(f: fight.Fight, id: Int) -> Float {
  case list.find(f.units, fn(u) { u.id == id }) {
    Ok(u) -> u.hp
    Error(Nil) -> 0.0
  }
}

pub fn blessed_ground_halves_damage_taken_and_doubles_damage_dealt_test() {
  let plain = fight.new(duel(), [], 5, 5) |> steps(1)
  let blessed = fight.new(duel(), [], 5, 5) |> fight.empower(4, 2) |> steps(1)
  let taken = 100.0 -. hp_of(plain, 1)
  let dealt = 100.0 -. hp_of(plain, 2)
  assert taken >. 0.0
  assert float.loosely_equals(100.0 -. hp_of(blessed, 1), taken *. 0.5, 0.0001)
  assert float.loosely_equals(100.0 -. hp_of(blessed, 2), dealt *. 2.0, 0.0001)
}

pub fn a_kill_pays_value_times_the_dead_units_own_level_test() {
  let weak = [
    unit(1, Home, 5, 2),
    Unit(..unit(2, Away, 6, 2), hp: 1.0, level: 3),
    Unit(..unit(3, Away, 6, 3), hp: 1.0, level: 1),
  ]
  let f = fight.replay(weak, [], 1, 5, [])
  assert f.outcome == fight.HomeWon
  assert f.earned == 2 * 3 + 2 * 1
  assert f.divinity == 5 + 8
  assert fight.toll(f) == 0
}

pub fn losing_your_own_units_pays_nothing_test() {
  let weak = [Unit(..unit(1, Home, 5, 2), hp: 1.0), unit(2, Away, 6, 2)]
  let f = fight.replay(weak, [], 1, 5, [])
  assert f.outcome == fight.AwayWon
  assert f.earned == 0
  assert fight.toll(f) == 2
}

// --------------------------------------------------------------- Movement

pub fn no_two_units_ever_share_a_square_or_stand_on_rough_ground_test() {
  list.each(range(1, 12), fn(seed) {
    let run = Run(..drafted(seed), fixture: 1 + seed % 6)
    let rough = season.rough(seed)
    walk_checked(fight.new(season.fight_units(run), rough, seed, 5), rough)
  })
}

fn walk_checked(f: fight.Fight, rough: List(Int)) -> Nil {
  let squares = list.map(f.units, fn(u) { fight.cell(u.col, u.row) })
  assert list.length(list.unique(squares)) == list.length(squares)
  assert !list.any(squares, fn(sq) { list.contains(rough, sq) })
  case f.outcome {
    fight.Running -> walk_checked(fight.step(f), rough)
    _ -> Nil
  }
}

/// The bug in the first build: units queued behind a friend never attacked.
pub fn units_queued_behind_a_friend_still_get_their_hits_in_test() {
  let column = [
    unit(1, Home, 2, 3),
    unit(2, Home, 1, 3),
    unit(3, Home, 0, 3),
    Unit(..unit(9, Away, 11, 3), hp: 100_000.0, attack: 0.0),
  ]
  let strikers =
    strikers_of(fight.new(column, [], 1, 5), [])
    |> list.filter(fn(id) { id != 9 })
  assert list.length(list.unique(strikers)) == 3
}

fn strikers_of(f: fight.Fight, seen: List(Int)) -> List(Int) {
  let seen =
    list.fold(f.events, seen, fn(seen, e) {
      case e {
        fight.Struck(by: by, ..) -> [by, ..seen]
        _ -> seen
      }
    })
  case f.outcome {
    fight.Running -> strikers_of(fight.step(f), seen)
    _ -> seen
  }
}

pub fn a_unit_walks_round_rough_ground_to_reach_its_enemy_test() {
  // A wall down column 5 with one gap at the bottom.
  let wall = list.map(range(0, 5), fn(row) { fight.cell(5, row) })
  let units = [
    unit(1, Home, 3, 0),
    Unit(..unit(2, Away, 7, 0), hp: 30.0, attack: 0.0, stride: 1000.0),
  ]
  let f = fight.replay(units, wall, 1, 5, [])
  assert f.outcome == fight.HomeWon
}

pub fn a_slinger_throws_over_rough_ground_test() {
  // A solid wall: nobody can cross. Only the thrower can reach.
  let wall = list.map(range(0, 6), fn(row) { fight.cell(5, row) })
  let units = [
    Unit(..unit(1, Home, 3, 2), range: 5.0),
    Unit(..unit(2, Away, 7, 2), hp: 30.0, attack: 0.0),
  ]
  let f = fight.replay(units, wall, 1, 5, [])
  assert f.outcome == fight.HomeWon
  let walled_in = [unit(1, Home, 3, 2), unit(2, Away, 7, 2)]
  assert fight.replay(walled_in, wall, 1, 5, []).outcome == fight.TimeUp
}

pub fn a_unit_told_to_hold_never_moves_and_takes_less_damage_test() {
  let holder = Unit(..unit(1, Home, 1, 3), hold: True, attack: 0.0)
  let walker = Unit(..unit(1, Home, 1, 3), attack: 0.0)
  let hen = Unit(..unit(2, Away, 12, 3), stride: 0.2)
  let held = fight.new([holder, hen], [], 7, 5) |> steps(60)
  let walked = fight.new([walker, hen], [], 7, 5) |> steps(60)
  let assert Ok(h) = list.find(held.units, fn(u) { u.id == 1 })
  let assert Ok(w) = list.find(walked.units, fn(u) { u.id == 1 })
  assert #(h.col, h.row) == #(1, 3)
  assert w.col > 1
  // The enemy still comes, and the holder is still hurt, only less.
  assert h.hp <. 100.0
  let plain = fight.new(duel(), [], 5, 5) |> steps(1)
  let dug_in =
    fight.new(list.map(duel(), fn(u) { Unit(..u, hold: True) }), [], 5, 5)
    |> steps(1)
  let taken = 100.0 -. hp_of(plain, 1)
  assert float.loosely_equals(100.0 -. hp_of(dug_in, 1), taken *. 0.85, 0.0001)
}

// ----------------------------------------------------------------- Ground

fn reachable(
  from: List(Int),
  rough: set.Set(Int),
  seen: set.Set(Int),
) -> set.Set(Int) {
  case from {
    [] -> seen
    [sq, ..rest] -> {
      let col = sq % fight.cols
      let row = sq / fight.cols
      let next =
        [#(col + 1, row), #(col - 1, row), #(col, row + 1), #(col, row - 1)]
        |> list.filter(fn(n) {
          n.0 >= 0 && n.0 < fight.cols && n.1 >= 0 && n.1 < fight.rows
        })
        |> list.map(fn(n) { fight.cell(n.0, n.1) })
        |> list.filter(fn(n) {
          !set.contains(rough, n) && !set.contains(seen, n)
        })
      reachable(
        list.append(next, rest),
        rough,
        set.union(seen, set.from_list(next)),
      )
    }
  }
}

fn in_gap(sq: Int) -> Bool {
  sq % fight.cols >= season.home_cols
  && sq % fight.cols < season.home_cols + season.gap_cols
}

pub fn there_are_always_at_least_two_separate_ways_across_test() {
  let far = fight.cell(fight.cols - 1, fight.rows - 1)
  list.each(range(1, 600), fn(ground) {
    let rough = season.rough(ground)
    let rough_set = set.from_list(rough)
    // Rough ground stays inside no man's land.
    assert list.all(rough, in_gap)
    // You can walk from one side to the other.
    let start = fight.cell(0, 0)
    let seen = reachable([start], rough_set, set.from_list([start]))
    assert set.contains(seen, far)
    // Shutting any one open square of no man's land still leaves a way
    // through, so no two paths share a door.
    let open =
      list.filter(range(0, fight.cols * fight.rows - 1), fn(sq) {
        in_gap(sq) && !set.contains(rough_set, sq)
      })
    list.each(open, fn(door) {
      let shut = set.insert(rough_set, door)
      let seen = reachable([start], shut, set.from_list([start]))
      assert set.contains(seen, far)
    })
  })
}

pub fn the_ground_comes_in_more_than_one_shape_test() {
  let counts =
    list.map(range(1, 200), fn(ground) { list.length(season.rough(ground)) })
  // Somewhere between "mostly open" and "two thin paths", and not all alike.
  assert list.length(list.unique(counts)) >= 6
  assert list.all(counts, fn(n) { n >= 20 && n <= 40 })
}

// ----------------------------------------------------------------- Season

pub fn a_new_run_starts_with_nobody_and_three_free_picks_test() {
  let run = season.new_run(11)
  assert run.fixture == 1
  assert run.dominance == season.starting_dominance
  assert run.divinity == season.starting_divinity
  assert run.army == []
  assert run.picks == 3
  assert run.stage == Choosing
  assert list.length(run.hand) == 3
}

pub fn the_draft_is_three_free_picks_then_the_market_opens_test() {
  let one = season.pick(season.new_run(11), 0)
  assert one.stage == Choosing
  assert list.length(one.army) == 1
  assert one.divinity == season.starting_divinity
  let two = season.pick(one, 1)
  assert two.stage == Choosing
  let three = season.pick(two, 2)
  assert three.stage == Ready
  assert list.length(three.army) == 3
  assert three.divinity == season.starting_divinity
  assert list.length(three.hand) == season.market_size
  let squares = list.map(three.army, fn(s) { #(s.col, s.row) })
  assert list.length(list.unique(squares)) == 3
  // The draft is over: picking again does nothing.
  assert season.pick(three, 0) == three
}

fn is_recruit(c: season.Card) -> Bool {
  case c {
    Recruit(_) -> True
    _ -> False
  }
}

pub fn the_market_has_five_cards_and_always_two_different_new_units_test() {
  list.each(range(1, 300), fn(seed) {
    list.each(range(1, season.fixtures), fn(fixture) {
      let #(hand, _) = season.stock(seed, fixture, False)
      assert list.length(hand) == season.market_size
      let assert [first, second, ..] = hand
      assert is_recruit(first) && is_recruit(second) && first != second
      assert list.all(hand, fn(c) { list.contains(season.pool(fixture), c) })
    })
  })
}

pub fn a_card_new_this_round_is_always_on_sale_test() {
  list.each(range(1, 100), fn(seed) {
    list.each([2, 3, 4, 5], fn(fixture) {
      let #(hand, _) = season.stock(seed, fixture, False)
      let assert Ok(fresh) = season.new_card(fixture)
      assert list.contains(hand, fresh)
    })
  })
}

pub fn with_nobody_left_every_card_is_a_new_unit_test() {
  list.each(range(1, 100), fn(seed) {
    let #(hand, _) = season.stock(seed, 6, True)
    assert list.all(hand, is_recruit)
  })
}

pub fn the_round_bonus_always_covers_somebody_in_the_market_test() {
  list.each(range(1, 300), fn(seed) {
    let #(hand, _) = season.stock(seed, 6, False)
    assert list.any(hand, fn(c) {
      is_recruit(c) && season.price(c) <= season.round_bonus
    })
  })
}

pub fn every_kind_of_card_has_a_price_and_they_are_not_all_the_same_test() {
  let prices = list.map(season.pool(6), season.price)
  assert list.all(prices, fn(p) { p > 0 })
  assert list.length(list.unique(prices)) >= 4
}

pub fn one_new_card_joins_the_deck_before_fixtures_two_to_five_test() {
  assert list.length(season.pool(1)) == 3
  assert season.new_card(1) == Error(Nil)
  assert season.new_card(2) == Ok(Chisel(fight.Guard))
  assert season.new_card(3) == Ok(Chisel(fight.Ranged))
  assert season.new_card(4) == Ok(LevelUp)
  assert season.new_card(5) == Ok(Chisel(fight.Flanker))
  assert season.new_card(6) == Error(Nil)
  assert list.length(season.pool(6)) == 7
}

/// A drafted run with a market we choose and plenty to spend.
fn shopping(hand: List(season.Card), divinity: Int) -> season.Run {
  Run(..drafted(11), hand: hand, divinity: divinity)
}

pub fn buying_a_new_unit_costs_its_price_and_takes_it_off_the_shelf_test() {
  let hand = [Recruit(season.Swift), Recruit(season.Heavy), LevelUp]
  let run = shopping(hand, 20)
  let bought = season.buy(run, 0)
  assert bought.stage == Ready
  assert bought.divinity == 20 - season.price(Recruit(season.Swift))
  assert list.length(bought.army) == 4
  assert bought.hand == [Recruit(season.Heavy), LevelUp]
  // You can keep buying while you can pay.
  let again = season.buy(bought, 0)
  assert list.length(again.army) == 5
  assert again.hand == [LevelUp]
}

pub fn you_cannot_buy_what_you_cannot_pay_for_test() {
  let run = shopping([Recruit(season.Heavy), LevelUp], 5)
  assert !season.can_buy(run, 0)
  assert !season.can_buy(run, 1)
  assert season.buy(run, 0) == run
  assert season.buy(run, 9) == run
}

pub fn a_chisel_is_paid_for_when_it_is_used_test() {
  let hand = [Chisel(fight.Guard), Recruit(season.Heavy)]
  let run = shopping(hand, 20)
  let holding = season.buy(run, 0)
  assert holding.stage == Applying(Chisel(fight.Guard))
  assert holding.divinity == 20
  // Put it back and nothing was spent.
  assert season.put_back(holding) == run
  assert season.apply(holding, 999) == holding
  let carved = season.apply(holding, 2)
  assert carved.stage == Ready
  assert carved.divinity == 20 - season.price(Chisel(fight.Guard))
  assert carved.hand == [Recruit(season.Heavy)]
  let assert Ok(s) = list.find(carved.army, fn(s) { s.id == 2 })
  assert s.role == fight.Guard
  // Carving a Shieldbearer into a Shieldbearer is not a choice.
  let again = Run(..carved, stage: Applying(Chisel(fight.Guard)))
  assert season.apply(again, 2) == again
}

pub fn a_level_up_raises_one_unit_up_to_the_cap_test() {
  let run = Run(..shopping([LevelUp], 20), stage: Applying(LevelUp))
  let up = season.apply(run, 1)
  let assert Ok(s) = list.find(up.army, fn(s) { s.id == 1 })
  assert s.level == 2
  let top =
    Run(..run, army: list.map(run.army, fn(s) { Soldier(..s, level: 3) }))
  assert season.apply(top, 1) == top
  // With everyone at the cap, the card can't be bought at all.
  assert !season.can_buy(Run(..top, stage: Ready), 0)
  let plain = season.soldier_unit(boulder(Plain, 1))
  let better = season.soldier_unit(boulder(Plain, 2))
  assert better.max_hp >. plain.max_hp
  assert better.attack >. plain.attack
}

pub fn moving_onto_a_friend_swaps_places_test() {
  let run = drafted(11)
  let assert [a, b, ..] = run.army
  let moved = season.move(run, a.id, b.col, b.row)
  let assert Ok(a2) = list.find(moved.army, fn(s) { s.id == a.id })
  let assert Ok(b2) = list.find(moved.army, fn(s) { s.id == b.id })
  assert #(a2.col, a2.row) == #(b.col, b.row)
  assert #(b2.col, b2.row) == #(a.col, a.row)
}

pub fn you_can_only_place_units_on_your_own_side_test() {
  let run = drafted(11)
  assert season.move(run, 1, season.home_cols, 2) == run
  assert season.move(run, 1, 0, fight.rows) == run
  assert season.move(run, 1, 0, 0) != run
}

pub fn holding_is_an_order_you_can_give_and_take_back_test() {
  let run = drafted(11)
  let held = season.toggle_hold(run, 1)
  let assert Ok(s) = list.find(held.army, fn(s) { s.id == 1 })
  assert s.hold
  assert season.soldier_unit(s).hold
  assert season.toggle_hold(held, 1) == run
  // Not once the fight has started.
  let fighting = season.begin(run)
  assert season.toggle_hold(fighting, 1) == fighting
}

pub fn once_the_fight_starts_there_is_no_going_back_test() {
  let run = season.begin(Run(..drafted(11), divinity: 50))
  assert run.stage == Fighting
  assert season.move(run, 1, 0, 0) == run
  assert season.buy(run, 0) == run
  // The same run always gives the same fight, reloaded or not.
  assert season.start_fight(run) == season.start_fight(run)
  // And a season with nobody in it can't kick off.
  let empty = Run(..season.new_run(1), stage: Ready)
  assert season.begin(empty) == empty
}

fn fight_out(run: season.Run) -> season.Run {
  let run = season.begin(run)
  season.finish(run, steps(season.start_fight(run), fight.max_ticks))
}

pub fn a_fight_still_running_cannot_be_finished_test() {
  let run = season.begin(drafted(11))
  assert season.finish(run, season.start_fight(run)) == run
}

pub fn divinity_carries_over_with_a_bonus_for_the_round_test() {
  let before = season.begin(drafted(11))
  let f = steps(season.start_fight(before), fight.max_ticks)
  let after = season.finish(before, f)
  assert after.fixture == 2
  assert after.dominance == before.dominance - fight.toll(f)
  assert after.divinity == f.divinity + season.round_bonus
  assert f.divinity == season.starting_divinity + f.earned
}

/// A run whose three units are too feeble to survive fixture 1.
fn doomed() -> season.Run {
  let run = season.begin(Run(..drafted(11), divinity: 20))
  let units =
    list.map(season.fight_units(run), fn(u) {
      case u.side {
        Home -> Unit(..u, hp: 1.0, attack: 0.0)
        Away -> Unit(..u, toll: 0)
      }
    })
  season.finish(run, fight.replay(units, season.rough(run.ground), 1, 20, []))
}

pub fn the_dead_can_be_brought_back_only_before_the_market_test() {
  let run = doomed()
  assert run.stage == Raising
  assert run.army == []
  assert list.length(run.fallen) == 3
  assert run.divinity == 20 + season.round_bonus
  let assert [first, second, ..] = run.fallen

  let one = season.raise(run, first.id)
  assert list.length(one.army) == 1
  assert list.length(one.fallen) == 2
  // Nobody comes back twice, and nobody who wasn't there comes back at all.
  assert season.raise(one, first.id) == one
  assert season.raise(one, 999) == one

  let done = season.done_raising(one)
  assert done.stage == Ready
  assert done.fallen == []
  assert done.raised == 0
  assert list.length(done.hand) == season.market_size
  // The moment has passed.
  assert season.raise(done, second.id) == done
}

pub fn each_one_you_bring_back_costs_half_as_much_again_test() {
  let run = doomed()
  let assert [a, b, c] = run.fallen
  // All three are plain and level 1: base price 4.
  assert season.base_raise_cost(a) == 4
  assert season.raise_cost(run, a) == 4
  let one = season.raise(run, a.id)
  assert one.divinity == run.divinity - 4
  // Second: one and a half times.
  assert season.raise_cost(one, b) == 6
  let two = season.raise(one, b.id)
  assert two.divinity == one.divinity - 6
  // Third: double.
  assert season.raise_cost(two, c) == 8
  let three = season.raise(two, c.id)
  assert three.divinity == two.divinity - 8
  assert list.length(three.army) == 3
}

pub fn you_cannot_raise_what_you_cannot_pay_for_test() {
  let run = Run(..doomed(), divinity: 3)
  let assert [first, ..] = run.fallen
  assert season.raise(run, first.id) == run
}

pub fn a_carved_or_levelled_unit_costs_more_to_bring_back_test() {
  assert season.base_raise_cost(boulder(Plain, 1)) == 4
  assert season.base_raise_cost(boulder(fight.Guard, 1)) == 6
  assert season.base_raise_cost(boulder(fight.Guard, 3)) == 10
  // Halves round up: a 5 at one and a half times is 8.
  let second = Run(..doomed(), raised: 1)
  assert season.raise_cost(second, boulder(fight.Guard, 1)) == 9
  assert season.raise_cost(second, Soldier(..boulder(Plain, 1), level: 2)) == 9
}

pub fn with_no_dead_you_go_straight_to_the_market_test() {
  let run = season.begin(drafted(11))
  let units =
    list.map(season.fight_units(run), fn(u) {
      case u.side {
        Home -> u
        Away -> Unit(..u, hp: 1.0, attack: 0.0)
      }
    })
  let after =
    season.finish(run, fight.replay(units, season.rough(run.ground), 1, 5, []))
  assert after.stage == Ready
  assert after.beaten == 1
  assert list.length(after.army) == 3
  assert list.length(after.hand) == season.market_size
}

/// Play a season the laziest way: draft, buy nothing, raise nobody.
fn lazy_season(run: season.Run, guard: Int) -> season.Run {
  case run.stage, guard <= 0 {
    _, True -> run
    season.Won, _ | season.Lost, _ | Fighting, _ -> run
    Raising, _ -> lazy_season(season.done_raising(run), guard - 1)
    Choosing, _ -> lazy_season(season.pick(run, 0), guard - 1)
    Applying(_), _ -> lazy_season(season.put_back(run), guard - 1)
    Ready, _ ->
      case run.army {
        [] -> lazy_season(season.buy(run, 0), guard - 1)
        _ -> lazy_season(fight_out(run), guard - 1)
      }
  }
}

pub fn a_season_always_ends_won_or_lost_test() {
  list.each(range(1, 8), fn(seed) {
    let end = lazy_season(season.new_run(seed), 200)
    assert end.stage == season.Won || end.stage == season.Lost
    assert end.dominance >= 0
  })
}

pub fn dominance_at_zero_loses_the_season_test() {
  let run = season.begin(Run(..drafted(11), dominance: 1))
  let helpless =
    list.map(season.fight_units(run), fn(u) {
      case u.side {
        Home -> Unit(..u, hp: 1.0, attack: 0.0)
        Away -> u
      }
    })
  let after = season.finish(run, fight.replay(helpless, [], 1, 5, []))
  assert after.dominance == 0
  assert after.stage == season.Lost
}

pub fn a_run_survives_being_saved_and_loaded_at_every_stage_test() {
  let runs = [
    season.new_run(5),
    season.pick(season.new_run(5), 0),
    drafted(5),
    season.toggle_hold(drafted(5), 2),
    season.begin(drafted(5)),
    doomed(),
    season.done_raising(doomed()),
    Run(..drafted(5), stage: Applying(LevelUp)),
    Run(..drafted(5), hand: []),
    lazy_season(season.new_run(9), 200),
  ]
  list.each(runs, fn(run) {
    assert season.decode(season.encode(run)) == Ok(run)
  })
}

pub fn a_damaged_or_older_save_is_refused_test() {
  assert season.decode("") == Error(Nil)
  assert season.decode("nonsense") == Error(Nil)
  // Saves from the first and second builds.
  assert season.decode("1;1;20;5;4;0;c;Rh,Rs,Rw;1.h.p.2.4") == Error(Nil)
  assert season.decode("2;1;20;5;7;8;4;0;0;0;r;;1.h.p.1.3.2;") == Error(Nil)
  let good = season.encode(drafted(5))
  assert season.decode(good) == Ok(drafted(5))
  assert season.decode("4" <> good) == Error(Nil)
  // A unit on the wrong side of the board.
  assert season.decode("3;1;20;5;7;8;4;0;0;0;r;;1.h.p.1.0.9.2;") == Error(Nil)
  // Drafting with no cards to choose from.
  assert season.decode("3;1;20;5;7;8;4;0;1;0;c;;1.h.p.1.0.2.2;") == Error(Nil)
}
