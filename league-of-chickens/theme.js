// Every name, face and line of copy in the game. The rules (src/*.gleam)
// know units, cards and numbers; what those are called lives here. Swap
// this file and the stone men become something else.

export const title = 'Stone men vs the League of Chickens';

export const side = { home: 'stone men', away: 'chickens' };

// The player's units, by build.
export const builds = {
  heavy: { name: 'Boulder', blurb: 'More health', colour: '#8d99ae' },
  sharp: { name: 'Flint', blurb: 'Hits harder', colour: '#e76f51' },
  swift: { name: 'Pebble', blurb: 'Faster feet, faster fists', colour: '#4cc9f0' },
};

export const homeFace = '🗿';

// What a chisel turns a stone man into.
export const carvings = {
  plain: { name: 'Stone man', badge: '', blurb: '' },
  guard: { name: 'Shieldbearer', badge: '🛡️', blurb: 'Tough. Draws the attacks.' },
  ranged: { name: 'Slinger', badge: '🎯', blurb: 'Fragile. Hits from three squares away.' },
  flanker: { name: 'Stalker', badge: '🥷', blurb: 'Quick. Goes for chicks and roosters.' },
};

// The other side, by role.
export const away = {
  plain: { name: 'Hen', face: '🐔', size: 1 },
  runt: { name: 'Chick', face: '🐤', size: 0.7 },
  herald: { name: 'Rooster', face: '🐓', size: 1.1 },
  boss: { name: 'Boss', face: '🦃', size: 1.6 },
};

// One flock and one match sponsor per fixture.
export const fixtures = [
  {
    flock: 'Free-Range Rovers',
    style: 'Five hens. They walk forward and peck.',
    sponsor: 'Standup Timer Pro',
    line: 'Now fifteen minutes longer.',
  },
  {
    flock: 'The Old Hens of Peckham',
    style: 'Nine hens. Same plan, more of it.',
    sponsor: 'LegacyCare',
    line: "We don't know what it does either. Don't turn it off.",
  },
  {
    flock: "Big Brenda's Eleven",
    style: 'Boss flock. There are six of them. Brenda counts as six.',
    sponsor: 'Blameless Postmortem Candles',
    line: 'Light one. Say nothing.',
  },
  {
    flock: 'The Nursery Swarm',
    style: 'Ten chicks and three hens. Fast, weak, everywhere.',
    sponsor: 'Microservice Starter Kit',
    line: 'Turn one problem into forty.',
  },
  {
    flock: 'Sunrise Athletic',
    style: 'A rooster crows and the whole flock speeds up. Silence him.',
    sponsor: 'PagerMate',
    line: 'It crows at 3am so you never have to wonder.',
  },
  {
    flock: 'The Invincibles',
    style: 'Boss flock. The Chairhen, a rooster and everyone they could find.',
    sponsor: 'Estimate-o-Matic',
    line: 'Any number you like, doubled.',
  },
];

export const eraNotice = {
  heading: 'The gods have changed the rules',
  body: [
    'Effective immediately. Nobody was consulted.',
    'Chisels now exist. A chisel card carves one stone man into a Shieldbearer, a Slinger or a Stalker.',
    'The chickens have been told too. Expect chicks and roosters.',
  ],
  button: 'Fine',
};

// What the chickens call the world once they own it.
export const renamedWorlds = ['Cluckland', 'New Peckham', 'The Coop', 'Henhalla', 'Egglantis', 'Roostershire'];

export const worldName = 'The World';

export const commentary = {
  kickoff: (f) => `Tonight's fixture is brought to you by ${f.sponsor}. ${f.line}`,
  blessed: ['Blessed ground. The gods are meddling.', 'A miracle, on a budget.', 'Somebody upstairs is paying attention.'],
  broke: ['Not enough Divinity. Kill a chicken first.', 'The gods are skint.'],
  taken: ['That ground is already blessed.'],
  awayFell: ['A chicken is down.', "That's one for the pot.", 'Feathers everywhere.', 'The League will be writing a letter.'],
  homeFell: ['A stone man has crumbled.', "He's gravel now.", 'That one will need more than a chisel.'],
  bossFell: ['The boss is down. The boss is DOWN.'],
};

export const how = [
  'Pick one card. Drag your stone men where you want them. Press Fight.',
  'They fight on their own. Every chicken that dies pays you Divinity.',
  'Tap a square mid-fight to bless it and its neighbours for 4 seconds. Stone men on blessed ground hit harder and take half damage.',
  'Every chicken left standing takes some of your World Dominance. Hit zero and the chickens own the world.',
];
