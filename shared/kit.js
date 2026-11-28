// The bits every Turtle Game needs and games 1 and 2 each wrote for
// themselves: storage that can't crash the page, a bad computer voice, and a
// frame loop on a fixed tick. Game 3 is the first to use this copy.

// ---------------------------------------------------------------- Storage
// Private browsing and blocked site data make localStorage throw. A game
// should still play; it just won't remember.

export const store = {
  get(key, fallback = null) {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Nothing to do: the game carries on without saving.
    }
  },
  remove(key) {
    try {
      localStorage.removeItem(key);
    } catch {
      // As above.
    }
  },
};

// ----------------------------------------------------------------- Speech

export function hush() {
  try {
    window.speechSynthesis?.cancel();
  } catch {
    // No voice on this device.
  }
}

export function speak(text, { rate = 1.05, pitch = 0.7 } = {}) {
  try {
    const synth = window.speechSynthesis;
    if (!synth) return;
    synth.cancel();
    const line = new SpeechSynthesisUtterance(text);
    line.rate = rate;
    line.pitch = pitch;
    synth.speak(line);
  } catch {
    // No voice on this device.
  }
}

// ------------------------------------------------------------- Frame loop
// Calls step() once per tick of game time and draw(alpha) once per frame,
// where alpha is how far we are into the next tick (0 to 1). A tab left in
// the background doesn't get to catch up: at most a quarter of a second is
// ever owed.

export function loop({ tickMs, step, draw }) {
  let last = performance.now();
  let owed = 0;
  let id = 0;
  function frame(now) {
    owed += Math.min(250, now - last);
    last = now;
    while (owed >= tickMs) {
      step();
      owed -= tickMs;
    }
    draw(owed / tickMs);
    id = requestAnimationFrame(frame);
  }
  id = requestAnimationFrame(frame);
  return () => cancelAnimationFrame(id);
}
