// Every name, face and line of copy in the game. The rules (src/*.gleam)
// know units, cards and numbers; what those are called lives here.

export const title = 'Stone men vs the League of Chickens';

export const words = {
  unit: 'stone man',
  units: 'stone men',
  enemy: 'chicken',
  enemies: 'chickens',
  currency: 'Divinity',
  score: 'Dominance',
};

// The player's units, by build. `wide` and `tall` stretch the face so each
// build has a shape of its own.
export const builds = {
  heavy: { name: 'Boulder', blurb: 'More health', colour: '#aeb8c8', wide: 1.2, tall: 0.95 },
  sharp: { name: 'Flint', blurb: 'Hits harder', colour: '#f08a6c', wide: 0.82, tall: 1.2 },
  swift: { name: 'Pebble', blurb: 'Faster feet, faster fists', colour: '#6fd3f5', wide: 0.78, tall: 0.78 },
};

export const homeFace = '🗿';

// What a chisel turns a stone man into.
export const carvings = {
  plain: { name: 'Stone man', badge: '', blurb: '' },
  guard: { name: 'Shieldbearer', badge: '🛡️', blurb: 'Tough. Draws the attacks. Park him in a path.' },
  ranged: { name: 'Slinger', badge: '🎯', blurb: "Fragile. Throws across no man's land." },
  flanker: { name: 'Stalker', badge: '🥷', blurb: 'Quick. Goes for chicks and roosters.' },
};

export const levelUp = { name: 'Promotion', badge: '⭐', blurb: 'One stone man gains a level. Tougher and hits harder.' };

// Every stone man gets a name, so you know who you lost.
export const names = [
  'Greywacke', 'Tuff', 'Marl', 'Gneiss', 'Chert', 'Basil', 'Skerry', 'Cobble', 'Tor', 'Scree',
  'Dolly', 'Karst', 'Flagg', 'Grit', 'Slab', 'Mica', 'Cairn', 'Shale', 'Onyx', 'Rubble',
  'Schist', 'Pumice', 'Morag', 'Crag',
];

// The other side, by role.
export const away = {
  plain: { name: 'Hen', face: '🐔', size: 1 },
  runt: { name: 'Chick', face: '🐤', size: 0.7 },
  herald: { name: 'Rooster', face: '🐓', size: 1.1 },
  boss: { name: 'Boss', face: '🦃', size: 1.5 },
};

// One flock and one match sponsor per fixture.
export const fixtures = [
  {
    flock: 'Free-Range Rovers',
    style: 'Four hens. They walk forward and peck.',
    sponsor: 'Standup Timer Pro',
    line: 'Now fifteen minutes longer.',
  },
  {
    flock: 'Peckham Nursery',
    style: 'Four hens and five chicks. The chicks get there first.',
    sponsor: 'Microservice Starter Kit',
    line: 'Turn one problem into forty.',
  },
  {
    flock: "Big Brenda's Eleven",
    style: 'Boss flock. There are five of them. Brenda counts as seven.',
    sponsor: 'Blameless Postmortem Candles',
    line: 'Light one. Say nothing.',
  },
  {
    flock: 'Sunrise Athletic',
    style: 'A rooster crows and the whole flock speeds up. Two of the hens are level 2.',
    sponsor: 'PagerMate',
    line: 'It crows at 3am so you never have to wonder.',
  },
  {
    flock: 'The Old Hens of Peckham',
    style: 'Everyone is level 2. Four hens, six chicks, one rooster.',
    sponsor: 'LegacyCare',
    line: "We don't know what it does either. Don't turn it off.",
  },
  {
    flock: 'The Invincibles',
    style: 'Boss flock. The Chairhen, a rooster, a level 3 hen and everyone they could find.',
    sponsor: 'Estimate-o-Matic',
    line: 'Any number you like, doubled.',
  },
];

// What the chickens call the world once they own it.
export const renamedWorlds = ['Cluckland', 'New Peckham', 'The Coop', 'Henhalla', 'Egglantis', 'Roostershire'];

export const worldName = 'The World';

export const copy = {
  worldYours: 'is yours. For now.',
  worldTaken: 'Win a season to take the name back.',
  newInDeck: 'New in the deck. Effective immediately. Nobody was consulted.',
  draft: (left) => `The draft. These are free. Pick ${left === 1 ? 'one more' : `${left} more`}.`,
  place: "Drag your stone men into place. The paths through no man's land change every round.",
  hold: 'Double-tap one to make him hold his ground: he waits for them to come, behind a small shield.',
  market: 'The market. Every card has a price. Buy as many as you can pay for.',
  marketEmpty: 'The market is bare.',
  raising: 'Bring back your dead. This is the only chance.',
  raisingPrice: 'Each one you bring back makes the next one dearer: full price, then one and a half times, then double.',
  noneLost: 'Nobody died.',
  leaveThem: 'Leave the rest and go to the market',
  seeCards: 'Go to the market',
  bless: 'Tap a square to bless it and the squares around it.',
  flockBeaten: 'Flock beaten. No chickens left standing, so no Dominance lost.',
  wonTitle: 'The world is still yours',
  lostTitle: 'The chickens own the world',
};

export const commentary = {
  kickoff: (f) => `Tonight's fixture is brought to you by ${f.sponsor}. ${f.line}`,
  blessed: ['Blessed ground. The gods are meddling.', 'A miracle, on a budget.', 'Somebody upstairs is paying attention.'],
  broke: ['Not enough Divinity. Kill a chicken first.', 'The gods are skint.'],
  taken: ['That ground is already blessed.'],
  awayFell: ['One for the pot.', 'Feathers everywhere.', 'The League will be writing a letter.', 'That hen has pecked her last.'],
  homeFell: (name) => [`${name} has crumbled.`, `${name} is gravel now.`, `${name} will need more than a chisel.`],
  bossFell: ['The boss is down. The boss is DOWN.'],
};

export const how = [
  'You start with nobody. Draft three stone men for free.',
  "Place them against the paths through no man's land. The paths change every round. Double-tap a stone man to make him hold his ground.",
  'They fight on their own. Dead chickens pay Divinity. Tap a square mid-fight to bless it: stone men there hit twice as hard and take half damage for 6 seconds.',
  'After the fight, Divinity brings back your dead and buys cards from the market. What you keep comes with you.',
  'Every chicken left standing takes World Dominance. Hit zero and the chickens own the world.',
];
