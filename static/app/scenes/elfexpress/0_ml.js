import { s as sceneApi } from '../../_476cd1e2.js';
import '../../_7108bf0d.js';
const TUNE = {
  baseRunSpeed: 1200,
  baseClimbSpeed: 700,
  speedPct: 100,
  runSpeed: 1200,
  climbSpeed: 700,
  beltSpeed: 49,
  snowballSlowTime: 2.5,
  snowballSlowMul: 0.50,
  snowballRadius: 31.5,
  teeterTime: 2.35,
  onMyWayGrace: 1.0,
  mouseTimeMul: 1.15,
  fallTime: 0.34,
  humanTimePerGift: 0.60,
  reactionTime: 0.30,
  minSpareByWave: [0.60, 0.60, 0.60, 0.60, 0.60, 0.60, 0.60, 0.60],
  recycleLimit: 10,
  relaxTime: 3.0,
  sleighFlyTime: 1.8,
  dualToysFromWave: 3,
  hurryMusicFromWave: 8,
  snowBigFlakesFromWave: 5,
  basePoints: 100,
  sleighBonus: 400,
  comboStep: 4,
  comboMax: 5,
  starGood: 4,
  starOk: 9
};
const GUST = {
  warnTime: 1.00,
  dur: 2.40,
  front: 0.55,
  beltMul: 1.95
};
const WAVES = [{
  wave: 1,
  floors: 2,
  startFloors: 2,
  pulses: 1,
  flowCount: 4,
  flowGap: 1.73,
  speedUpCount: 3,
  speedUpGap: 1.55,
  burstSize: 1,
  burstGap: 1.48,
  pairs: 2,
  snowballs: 0,
  gusts: 0,
  gustMul: 1,
  sameCatProb: 0.69,
  fullSpreadPairRatio: 0,
  splitPairProb: 0,
  preseedCount: 2,
  breathe: 3,
  teeter: 2.1,
  gustOnBurst: false,
  peakSize: 3,
  farPairRatio: 0
}, {
  wave: 2,
  floors: 5,
  startFloors: 2,
  progressiveFloors: [{
    atGift: 0,
    floors: 3
  }, {
    atGift: 2,
    floors: 4
  }, {
    atGift: 4,
    floors: 5
  }],
  pulses: 1,
  flowCount: 5,
  flowGap: 1.55,
  speedUpCount: 4,
  speedUpGap: 1.37,
  burstSize: 2,
  burstGap: 1.29,
  pairs: 3,
  snowballs: 0,
  gusts: 0,
  gustMul: 1,
  sameCatProb: 0.62,
  fullSpreadPairRatio: 0,
  splitPairProb: 0,
  preseedCount: 3,
  breathe: 3,
  teeter: 2,
  gustOnBurst: false,
  peakSize: 3,
  farPairRatio: 0
}, {
  wave: 3,
  floors: 5,
  startFloors: 5,
  pulses: 1,
  flowCount: 7,
  flowGap: 1.36,
  speedUpCount: 5,
  speedUpGap: 1.22,
  burstSize: 3,
  burstGap: 1.14,
  pairs: 4,
  snowballs: 1,
  gusts: 1,
  gustMul: 1.36,
  sameCatProb: 0.39,
  fullSpreadPairRatio: 0,
  splitPairProb: 0.24,
  preseedCount: 3,
  breathe: 3,
  teeter: 1.9,
  gustOnBurst: false,
  peakSize: 3,
  farPairRatio: 0.86
}, {
  wave: 4,
  floors: 5,
  startFloors: 5,
  pulses: 1,
  flowCount: 10,
  flowGap: 1.21,
  speedUpCount: 7,
  speedUpGap: 1.09,
  burstSize: 4,
  burstGap: 1.01,
  pairs: 10,
  snowballs: 2,
  gusts: 2,
  gustMul: 1.51,
  sameCatProb: 0.26,
  fullSpreadPairRatio: 0,
  splitPairProb: 0.3,
  preseedCount: 3,
  breathe: 3,
  teeter: 1.83,
  gustOnBurst: false,
  peakSize: 3,
  farPairRatio: 0.86
}, {
  wave: 5,
  floors: 5,
  startFloors: 5,
  pulses: 1,
  flowCount: 10,
  flowGap: 1.08,
  speedUpCount: 9,
  speedUpGap: 1,
  burstSize: 4,
  burstGap: 0.91,
  pairs: 11,
  snowballs: 2,
  gusts: 2,
  gustMul: 1.66,
  sameCatProb: 0.17,
  fullSpreadPairRatio: 0.21,
  splitPairProb: 0.43,
  preseedCount: 4,
  breathe: 3,
  teeter: 1.76,
  gustOnBurst: false,
  peakSize: 4,
  farPairRatio: 0.86
}, {
  wave: 6,
  floors: 5,
  startFloors: 5,
  pulses: 1,
  flowCount: 10,
  flowGap: 0.98,
  speedUpCount: 10,
  speedUpGap: 0.9,
  burstSize: 4,
  burstGap: 0.82,
  pairs: 12,
  snowballs: 3,
  gusts: 3,
  gustMul: 1.81,
  sameCatProb: 0.1,
  fullSpreadPairRatio: 0.39,
  splitPairProb: 0.46,
  preseedCount: 4,
  breathe: 3,
  teeter: 1.7,
  gustOnBurst: false,
  peakSize: 4,
  farPairRatio: 0.86
}, {
  wave: 7,
  floors: 5,
  startFloors: 5,
  pulses: 1,
  flowCount: 11,
  flowGap: 0.87,
  speedUpCount: 11,
  speedUpGap: 0.8,
  burstSize: 4,
  burstGap: 0.74,
  pairs: 13,
  snowballs: 3,
  gusts: 3,
  gustMul: 1.96,
  sameCatProb: 0.04,
  fullSpreadPairRatio: 0.55,
  splitPairProb: 0.61,
  preseedCount: 5,
  breathe: 3,
  teeter: 1.66,
  gustOnBurst: false,
  peakSize: 4,
  farPairRatio: 0.86
}, {
  wave: 8,
  floors: 5,
  startFloors: 5,
  pulses: 1,
  flowCount: 13,
  flowGap: 0.79,
  speedUpCount: 12,
  speedUpGap: 0.73,
  burstSize: 5,
  burstGap: 0.67,
  pairs: 15,
  snowballs: 4,
  gusts: 4,
  gustMul: 2.11,
  sameCatProb: 0,
  fullSpreadPairRatio: 0.75,
  splitPairProb: 0.75,
  preseedCount: 5,
  breathe: 3,
  teeter: 1.62,
  gustOnBurst: false,
  peakSize: 4,
  farPairRatio: 0.86
}];
const SLEIGHS = WAVES.map(w => w.flowCount + (w.speedUpCount || 0) + w.burstSize);
const SNOW = [{
  at: 0,
  fall: 0.00,
  label: 'None'
}, {
  at: 1,
  fall: 0.22,
  label: 'Light flurries'
}, {
  at: 2,
  fall: 0.45,
  label: 'Light snow'
}, {
  at: 3,
  fall: 0.72,
  label: 'Steady snow'
}, {
  at: 4,
  fall: 1.02,
  label: 'Big flakes'
}, {
  at: 5,
  fall: 1.36,
  label: 'Heavy snow'
}, {
  at: 6,
  fall: 1.75,
  label: 'Blustery snow'
}, {
  at: 7,
  fall: 2.20,
  label: 'Heaviest blizzard'
}];
const SNOW_PILE = 0.048;
const SNOW_BIG_FLAKES_FROM_WAVE = 5;
const SNOW_MAX_GIFT_COVER = 0.32;
const ELVES = [{
  id: 'elf1',
  front: {
    w: 267.2,
    h: 560.6,
    pad: 16.25,
    src: 'img/elf-1-front.svg'
  },
  side: {
    w: 173.6,
    h: 522.8,
    pad: 16.25,
    src: 'img/elf-1-side.svg'
  }
}, {
  id: 'elf2',
  front: {
    w: 236.6,
    h: 404.0,
    pad: 14.89,
    src: 'img/elf-2-front.svg'
  },
  side: {
    w: 150.2,
    h: 382.4,
    pad: 14.96,
    src: 'img/elf-2-side.svg'
  }
}, {
  id: 'elf3',
  front: {
    w: 234.8,
    h: 405.8,
    pad: 16.04,
    src: 'img/elf-3-front.svg'
  },
  side: {
    w: 150.2,
    h: 369.8,
    pad: 16.04,
    src: 'img/elf-3-side.svg'
  }
}, {
  id: 'elf4',
  front: {
    w: 265.4,
    h: 558.8,
    pad: 14.70,
    src: 'img/elf-4-front.svg'
  },
  side: {
    w: 155.6,
    h: 535.4,
    pad: 14.70,
    src: 'img/elf-4-side.svg'
  }
}, {
  id: 'elf5',
  front: {
    w: 270.8,
    h: 486.8,
    pad: 15.55,
    src: 'img/elf-5-front.svg'
  },
  side: {
    w: 184.4,
    h: 456.2,
    pad: 15.16,
    src: 'img/elf-5-side.svg'
  }
}, {
  id: 'elf6',
  front: {
    w: 270.8,
    h: 427.4,
    pad: 14.81,
    src: 'img/elf-6-front.svg'
  },
  side: {
    w: 186.2,
    h: 389.6,
    pad: 14.78,
    src: 'img/elf-6-side.svg'
  }
}];
const PROPS = {
  sleigh: {
    w: 125.9,
    h: 103,
    file: 'img/sleigh-empty.svg'
  },
  reindeer: {
    w: 260.65,
    h: 365.5,
    file: 'img/reindeer.svg'
  },
  snowball: {
    w: 128,
    h: 128,
    file: 'img/snowball.svg'
  },
  padlock: {
    w: 24,
    h: 24,
    file: 'img/padlock.svg'
  },
  guideArrow: {
    x: -18,
    y: -32,
    w: 36,
    h: 34,
    file: 'img/guide-arrow.svg'
  },
  takeoffBg: {
    w: 912,
    h: 700,
    file: 'img/takeoff-bg.svg'
  }
};
const CHUTE_BOX = {
  x: -6,
  y: -34,
  w: 230,
  h: 63
};
const CHUTE_ART = ['sports', 'vehicles', 'treats', 'books', 'plush'].map(c => `img/chute-${c}.svg`);
const CHUTE_LOCKED_ART = 'img/chute-locked.svg';
const REINDEER_GEAR_ART = {
  hooves: {
    src: 'img/reindeer-hooves.svg',
    y: 0,
    h: 372
  },
  sneakers: {
    src: 'img/reindeer-sneakers.svg',
    y: 0,
    h: 372
  },
  blanket: {
    src: 'img/reindeer-blanket.svg',
    y: 0,
    h: 365.5
  },
  goggles: {
    src: 'img/reindeer-goggles.svg',
    y: 0,
    h: 365.5
  },
  lights: {
    src: 'img/reindeer-lights.svg',
    y: -30,
    h: 395.5
  },
  hat: {
    src: 'img/reindeer-hat.svg',
    y: 0,
    h: 365.5
  }
};
const PRESENTS = ['img/present-a.svg', 'img/present-b.svg'];
const TOY_ICONS = [[{
  w: 64,
  h: 64,
  size: 32,
  src: 'img/icon-sports-football.svg'
}, {
  w: 64,
  h: 64,
  size: 32,
  src: 'img/icon-sports-skate.svg'
}], [{
  w: 64,
  h: 64,
  size: 32,
  src: 'img/icon-vehicles-car.svg'
}, {
  w: 64,
  h: 64,
  size: 32,
  src: 'img/icon-vehicles-train.svg'
}], [{
  w: 64,
  h: 64,
  size: 32,
  src: 'img/icon-treats-candy-cane.svg'
}, {
  w: 56,
  h: 34,
  size: 27,
  src: 'img/icon-treats-candy.svg'
}], [{
  w: 64,
  h: 64,
  size: 32,
  src: 'img/icon-books-stack.svg'
}, {
  w: 64,
  h: 64,
  size: 32,
  src: 'img/icon-books-storybook.svg'
}], [{
  w: 64,
  h: 64,
  size: 32,
  src: 'img/icon-plush-bear.svg'
}, {
  w: 64,
  h: 64,
  size: 32,
  src: 'img/icon-plush-frenchie.svg'
}]];
const ENDING = {
  big: "\u0D38\u0D28\u0D4D\u0D24\u0D4B\u0D37\u0D2A\u0D4D\u0D30\u0D26\u0D2E\u0D3E\u0D2F \u0D05\u0D35\u0D27\u0D3F\u0D26\u0D3F\u0D28\u0D19\u0D4D\u0D19\u0D7E",
  small: "\u0D0E\u0D32\u0D4D\u0D32\u0D3E \u0D38\u0D2E\u0D4D\u0D2E\u0D3E\u0D28\u0D19\u0D4D\u0D19\u0D33\u0D41\u0D02 \u0D24\u0D2F\u0D4D\u0D2F\u0D3E\u0D31\u0D3E\u0D23\u0D4D!"
};
const SKIN_TONES = ['#FADCBC', '#E0BB95', '#BF8F68', '#9B643D', '#584539'];
const CATS = [{
  label: "\u0D38\u0D4D\u0D2A\u0D4B\u0D7C\u0D1F\u0D4D\u200C\u0D38\u0D4D",
  color: '#03B4C9',
  glow: 'rgba(3,180,201,.45)',
  ink: '#1D1D1D'
}, {
  label: "\u0D35\u0D3E\u0D39\u0D28\u0D19\u0D4D\u0D19\u0D7E",
  color: '#FFE14D',
  glow: 'rgba(255,225,77,.45)',
  ink: '#1D1D1D'
}, {
  label: "\u0D1F\u0D4D\u0D30\u0D40\u0D31\u0D4D\u0D31\u0D41\u0D15\u0D7E",
  color: '#FF3333',
  glow: 'rgba(255,51,51,.45)',
  ink: '#1D1D1D'
}, {
  label: "\u0D2A\u0D41\u0D38\u0D4D\u200C\u0D24\u0D15\u0D19\u0D4D\u0D19\u0D7E",
  color: '#6F00FF',
  glow: 'rgba(111,0,255,.45)',
  ink: '#FFFFFF'
}, {
  label: "\u0D2A\u0D4D\u0D32\u0D37\u0D4D",
  color: '#32A658',
  glow: 'rgba(50,166,88,.45)',
  ink: '#1D1D1D'
}];
const CAT_UPPER = CATS.map(c => c.label.toUpperCase());
const ELF_LABELS = ["\u0D13\u0D31\u0D1E\u0D4D\u0D1A\u0D4D \u0D35\u0D38\u0D4D\u0D24\u0D4D\u0D30\u0D02 \u0D27\u0D30\u0D3F\u0D1A\u0D4D\u0D1A \u0D0E\u0D7D\u0D2B\u0D4D", "\u0D2A\u0D7C\u0D2A\u0D4D\u0D2A\u0D3F\u0D7E \u0D35\u0D38\u0D4D\u0D24\u0D4D\u0D30\u0D02 \u0D27\u0D30\u0D3F\u0D1A\u0D4D\u0D1A \u0D0E\u0D7D\u0D2B\u0D4D", "\u0D1A\u0D41\u0D35\u0D2A\u0D4D\u0D2A\u0D4D \u0D35\u0D38\u0D4D\u0D24\u0D4D\u0D30\u0D02 \u0D27\u0D30\u0D3F\u0D1A\u0D4D\u0D1A \u0D0E\u0D7D\u0D2B\u0D4D", "\u0D2A\u0D1A\u0D4D\u0D1A \u0D35\u0D38\u0D4D\u0D24\u0D4D\u0D30\u0D02 \u0D27\u0D30\u0D3F\u0D1A\u0D4D\u0D1A \u0D0E\u0D7D\u0D2B\u0D4D", "\u0D28\u0D40\u0D32 \u0D35\u0D38\u0D4D\u0D24\u0D4D\u0D30\u0D02 \u0D27\u0D30\u0D3F\u0D1A\u0D4D\u0D1A \u0D0E\u0D7D\u0D2B\u0D4D", "\u0D2E\u0D1E\u0D4D\u0D1E \u0D35\u0D38\u0D4D\u0D24\u0D4D\u0D30\u0D02 \u0D27\u0D30\u0D3F\u0D1A\u0D4D\u0D1A \u0D0E\u0D7D\u0D2B\u0D4D"];
const SNOWMAN_ART = ['orange', 'purple', 'red', 'green', 'blue', 'yellow'].map(c => ({
  front: `img/snowman-front-${c}.svg`,
  side: `img/snowman-side-${c}.svg`
}));
const SNOWMAN_ARM_ART = 'img/snowman-arm.svg';
const ELF_HAT_ART = [{
  front: {
    src: 'img/elf-hat-front-orange.svg',
    trim: 'img/elf-hat-trim-front-orange.svg',
    box: [79.7, 13.74, 108.44, 97.76],
    trimBox: [1.0, 41.85, 106.44, 54.91]
  },
  side: {
    src: 'img/elf-hat-side-orange.svg',
    trim: 'img/elf-hat-trim-side-orange.svg',
    box: [13.86, 13.52, 90.58, 80.88],
    trimBox: [9.14, 11.69, 80.44, 68.18]
  }
}, {
  front: {
    src: 'img/elf-hat-front-purple.svg',
    trim: 'img/elf-hat-trim-front-purple.svg',
    box: [64.32, 13.53, 108.44, 97.76],
    trimBox: [1.0, 41.85, 106.44, 54.91]
  },
  side: {
    src: 'img/elf-hat-side-purple.svg',
    trim: 'img/elf-hat-trim-side-purple.svg',
    box: [8.86, 13.6, 90.63, 83.08],
    trimBox: [1.0, 26.53, 88.63, 55.56]
  }
}, {
  front: {
    src: 'img/elf-hat-front-red.svg',
    trim: 'img/elf-hat-trim-front-red.svg',
    box: [63.32, 14.17, 108.44, 107.76],
    trimBox: [1.0, 51.85, 106.44, 54.91]
  },
  side: {
    src: 'img/elf-hat-side-red.svg',
    trim: 'img/elf-hat-trim-side-red.svg',
    box: [14.07, 14.73, 88.18, 82.66],
    trimBox: [1.0, 21.74, 86.18, 59.92]
  }
}, {
  front: {
    src: 'img/elf-hat-front-green.svg',
    trim: 'img/elf-hat-trim-front-green.svg',
    box: [79.17, 13.49, 108.43, 97.76],
    trimBox: [1.0, 41.85, 106.43, 54.91]
  },
  side: {
    src: 'img/elf-hat-side-green.svg',
    trim: 'img/elf-hat-trim-side-green.svg',
    box: [14.67, 14.65, 87.82, 82.57],
    trimBox: [1.0, 21.05, 85.82, 60.52]
  }
}, {
  front: {
    src: 'img/elf-hat-front-blue.svg',
    trim: 'img/elf-hat-trim-front-blue.svg',
    box: [81.22, 13.24, 108.44, 107.76],
    trimBox: [1.0, 51.85, 106.44, 54.91]
  },
  side: {
    src: 'img/elf-hat-side-blue.svg',
    trim: 'img/elf-hat-trim-side-blue.svg',
    box: [14.18, 13.51, 92.78, 78.69],
    trimBox: [19.25, 1.0, 72.53, 76.69]
  }
}, {
  front: {
    src: 'img/elf-hat-front-yellow.svg',
    trim: 'img/elf-hat-trim-front-yellow.svg',
    box: [80.83, 13.22, 108.44, 102.77],
    trimBox: [1.0, 46.85, 106.44, 54.92]
  },
  side: {
    src: 'img/elf-hat-side-yellow.svg',
    trim: 'img/elf-hat-trim-side-yellow.svg',
    box: [14.64, 14.16, 92.13, 78.95],
    trimBox: [15.32, 4.47, 75.81, 73.47]
  }
}];
const SNOWBALL_PLAIN_ART = 'img/snowball-plain.svg';
const msgSleighAway = (done, total) => "\u0D38\u0D4D\u0D32\u0D46\u0D21\u0D4D\u200C\u0D1C\u0D4D \u0D2A\u0D41\u0D31\u0D2A\u0D4D\u0D2A\u0D46\u0D1F\u0D4D\u0D1F\u0D41. {total}-\u0D7D {done}-\u0D3E\u0D2E\u0D24\u0D4D\u0D24\u0D47\u0D24\u0D4D.".replace('{done}', done).replace('{total}', total);
const msgSleighCounter = (current, total) => "{total}-\u0D7D {current}-\u0D3E\u0D2E\u0D24\u0D4D\u0D24\u0D46 \u0D38\u0D4D\u0D32\u0D46\u0D21\u0D4D\u200C\u0D1C\u0D4D".replace('{current}', current).replace('{total}', total);
const W = 900,
  H = 700;
const FLOOR_H = 112;
const BUILD_X0 = 44,
  BUILD_X1 = 624;
const GROUND_Y = 620;
const LADDER_CX = 372;
const TAP_SPLIT = 336;
const TEETER_X = 200;
const DROP_X0 = 156,
  DROP_X1 = 250;
const DROP_CX = (DROP_X0 + DROP_X1) / 2;
const CHUTE_BX = 410,
  CHUTE_BW = 204,
  CHUTE_BH = 58;
const CHUTE_CX = 512;
const MACH_CX = 664,
  MACH_W = 64,
  MACH_H = 40;
const MACH_L = MACH_CX - MACH_W / 2,
  MACH_R = MACH_CX + MACH_W / 2;
const SPINE_X = MACH_CX;
const WRAP_X = 730;
const LINE_SPEED = 620;
const BIN_X = 664,
  BIN_Y = 664;
const SLEIGH_X = 760,
  SLEIGH_Y = 596;
const DEER_X = 848;
const GEAR = {
  appear: 0,
  scarf: 0,
  goggles: 1,
  sneakers: 2,
  bells: 3,
  blanket: 4,
  lights: 5,
  hat: 6
};
const ELF_MIN_X = 72,
  ELF_MAX_X = 598;
const ELF_H = 94;
const ELF_SCALE = ELF_H / ELVES[0].front.h;
const CARRY_OFF = 54;
const GIFT_R = 17;
const BOX_X = 14,
  BOX_Y = 2,
  BOX_W = 874,
  BOX_H = 692;
const PAD_TOP = 8,
  PAD_BOT = 4,
  PAD_SIDE = 4;
const feetY = f => GROUND_Y - f * FLOOR_H;
const beltY = f => feetY(f) - 88;
const chuteY = f => feetY(f) - 30;
const elfCarryOff = (elfIdx = 0) => Math.round(CARRY_OFF * ((ELVES[elfIdx] || ELVES[0]).front.h / ELVES[0].front.h));
const carryY = (f, elfIdx = 0) => feetY(f) - elfCarryOff(elfIdx);
const STARS_BG = [[60, 90, 3], [120, 180, 2], [210, 64, 2], [690, 80, 3], [762, 150, 2], [830, 70, 2], [872, 210, 3], [700, 244, 2], [58, 300, 2], [132, 360, 3], [30, 190, 2], [792, 300, 2], [860, 362, 2], [662, 178, 2], [750, 58, 2], [40, 424, 2], [880, 120, 2], [722, 332, 3], [-90, 110, 2], [-180, 220, 3], [-260, 85, 2], [-140, 340, 2], [-320, 180, 2], [-410, 290, 3], [970, 105, 2], [1060, 230, 3], [1150, 90, 2], [1020, 350, 2], [1220, 175, 3], [1310, 280, 2]];
const HILLS_BG = [[-360, 760, 145], [-200, 766, 135], [-30, 756, 150], [712, 762, 140], [866, 748, 126], [1010, 758, 142], [1170, 764, 136], [1330, 754, 148]];
const PXS = 3,
  CWS = 300,
  CHS = 233,
  GYS = 206;
const MOON_X = 206,
  MOON_Y = 58;
function takeoffPath(k) {
  const e = 1 - Math.pow(1 - Math.min(Math.max(k, 0), 1), 2.2);
  return {
    x: 6 + e * 236,
    y: 168 - e * 150
  };
}
const TUT = [{
  step: 1,
  go: 'ok',
  ok: true,
  text: "\u0D38\u0D2E\u0D4D\u0D2E\u0D3E\u0D28\u0D19\u0D4D\u0D19\u0D7E \u0D2A\u0D4A\u0D24\u0D3F\u0D2F\u0D3E\u0D7B \u0D0E\u0D7D\u0D2B\u0D41\u0D15\u0D33\u0D46 \u0D38\u0D39\u0D3E\u0D2F\u0D3F\u0D1A\u0D4D\u0D1A\u0D24\u0D3F\u0D28\u0D4D \u0D28\u0D28\u0D4D\u0D26\u0D3F!"
}, {
  step: 2,
  go: 'play',
  ok: false,
  text: "\u0D15\u0D33\u0D3F\u0D2A\u0D4D\u0D2A\u0D3E\u0D1F\u0D4D\u0D1F\u0D19\u0D4D\u0D19\u0D7E \u0D2A\u0D3F\u0D1F\u0D3F\u0D15\u0D4D\u0D15\u0D41\u0D15, \u0D24\u0D41\u0D1F\u0D7C\u0D28\u0D4D\u0D28\u0D4D \u0D05\u0D35 \u0D2A\u0D4A\u0D24\u0D3F\u0D2F\u0D3E\u0D7B \u0D05\u0D2F\u0D2F\u0D4D\u0D15\u0D4D\u0D15\u0D41\u0D28\u0D4D\u0D28\u0D24\u0D3F\u0D28\u0D3E\u0D2F\u0D3F \u0D2A\u0D4A\u0D30\u0D41\u0D24\u0D4D\u0D24\u0D2A\u0D4D\u0D2A\u0D46\u0D1F\u0D41\u0D28\u0D4D\u0D28 \u0D37\u0D42\u0D1F\u0D4D\u0D1F\u0D3F\u0D7D \u0D1F\u0D3E\u0D2A\u0D4D\u0D2A\u0D4D \u0D1A\u0D46\u0D2F\u0D4D\u0D2F\u0D41\u0D15.\n\u0D28\u0D3F\u0D19\u0D4D\u0D19\u0D7E\u0D15\u0D4D\u0D15\u0D4D \u0D12\u0D30\u0D47 \u0D38\u0D2E\u0D2F\u0D02 \u0D30\u0D23\u0D4D\u0D1F\u0D4D \u0D15\u0D33\u0D3F\u0D2A\u0D4D\u0D2A\u0D3E\u0D1F\u0D4D\u0D1F\u0D19\u0D4D\u0D19\u0D7E \u0D15\u0D4A\u0D23\u0D4D\u0D1F\u0D41\u0D2A\u0D4B\u0D15\u0D3E\u0D02!"
}, {
  step: 3,
  go: 'ok',
  ok: true,
  text: "\u0D1A\u0D3F\u0D32\u0D2A\u0D4D\u0D2A\u0D4B\u0D7E \u0D28\u0D3F\u0D19\u0D4D\u0D19\u0D7E\u0D15\u0D4D\u0D15\u0D4D \u0D15\u0D43\u0D24\u0D4D\u0D2F\u0D38\u0D2E\u0D2F\u0D24\u0D4D\u0D24\u0D4D \u0D05\u0D24\u0D4D \u0D1A\u0D46\u0D2F\u0D4D\u0D2F\u0D3E\u0D28\u0D3E\u0D15\u0D3F\u0D32\u0D4D\u0D32, \u0D05\u0D32\u0D4D\u0D32\u0D46\u0D19\u0D4D\u0D15\u0D3F\u0D7D \u0D28\u0D3F\u0D19\u0D4D\u0D19\u0D7E \u0D24\u0D46\u0D31\u0D4D\u0D31\u0D3E\u0D2F \u0D37\u0D42\u0D1F\u0D4D\u0D1F\u0D3F\u0D7D \u0D15\u0D33\u0D3F\u0D2A\u0D4D\u0D2A\u0D3E\u0D1F\u0D4D\u0D1F\u0D02 \u0D07\u0D1F\u0D41\u0D02. \u0D35\u0D3F\u0D1F\u0D4D\u0D1F\u0D41\u0D2A\u0D4B\u0D2F \u0D15\u0D33\u0D3F\u0D2A\u0D4D\u0D2A\u0D3E\u0D1F\u0D4D\u0D1F\u0D19\u0D4D\u0D19\u0D7E \u0D31\u0D40\u0D38\u0D48\u0D15\u0D4D\u0D32\u0D31\u0D3F\u0D32\u0D47\u0D15\u0D4D\u0D15\u0D4D \u0D2A\u0D4B\u0D15\u0D41\u0D28\u0D4D\u0D28\u0D41."
}];
const SNOWBALL_TUT_BOX = {
  ok: true,
  text: "\u0D38\u0D4D\u0D28\u0D4B\u0D2C\u0D4B\u0D33\u0D41\u0D15\u0D7E \u0D36\u0D4D\u0D30\u0D26\u0D4D\u0D27\u0D3F\u0D15\u0D4D\u0D15\u0D41\u0D15! \u0D05\u0D35 \u0D28\u0D3F\u0D19\u0D4D\u0D19\u0D33\u0D41\u0D1F\u0D46 \u0D35\u0D47\u0D17\u0D24 \u0D15\u0D41\u0D31\u0D2F\u0D4D\u0D15\u0D4D\u0D15\u0D41\u0D02."
};
const KEYMAP = {
  ArrowLeft: 'left',
  Left: 'left',
  a: 'left',
  A: 'left',
  ArrowRight: 'right',
  Right: 'right',
  d: 'right',
  D: 'right',
  ArrowUp: 'up',
  Up: 'up',
  w: 'up',
  W: 'up',
  ArrowDown: 'down',
  Down: 'down',
  s: 'down',
  S: 'down'
};
const SNOWMAN_BOX = {
  w: 80,
  h: 100
};
const SNOWMAN_ARM_BOX = {
  len: 20,
  x: -1.5,
  y: -1.5,
  w: 23,
  h: 10
};
const SNOWMAN_SIZE = 1.08;
function snowmanHeight(elfIdx) {
  const d = ELVES[elfIdx] || ELVES[0];
  return d.front.h * ELF_SCALE * SNOWMAN_SIZE;
}
function snowmanArms(h, side, facing, toys) {
  const s = h / SNOWMAN_BOX.h;
  const f = facing < 0 ? -1 : 1;
  const arm = (sx, sy, hx, hy, hold) => ({
    sx: (sx - 40) * s * f,
    sy: (sy - 100) * s,
    hx: (hx - 40) * s * f,
    hy: (hy - 100) * s,
    hold
  });
  if (side) {
    if (toys >= 2) return [arm(48, 55, 76, 56, true), arm(46, 66, 72, 82, true)];
    if (toys === 1) return [arm(48, 56, 76, 60, true)];
    return [arm(48, 56, 64, 66, false)];
  }
  const near = hold => arm(55, 55, 79, 60, hold);
  const far = hold => arm(25, 55, hold ? 1 : 9, hold ? 60 : 68, hold);
  if (toys >= 2) return [near(true), far(true)];
  if (toys === 1) return [near(true), far(false)];
  return [arm(55, 55, 71, 68, false), far(false)];
}
function snowmanToySpots(h, side, facing, toys) {
  return snowmanArms(h, side, facing, toys).filter(a => a.hold).map(a => ({
    x: a.hx,
    y: a.hy
  }));
}
const clamp01 = v => Math.max(0, Math.min(1, v));
const SNOW_ROLL_TIME = 0.4;
const SNOW_SHAKE_TIME = 0.3;
const smooth01 = v => {
  v = clamp01(v);
  return v * v * (3 - 2 * v);
};
function snowLandTime(dist) {
  return 0.17 + 0.07 * clamp01(dist / 150);
}
function snowRollEnd(hit) {
  const land = hit && hit.land ? hit.land : 0.17;
  return Math.max(SNOW_ROLL_TIME, land + 0.17);
}
function snowState(S, still) {
  if (!S || !(S.snowballHitT > 0)) return null;
  const hit = S.snowHit;
  const end = snowRollEnd(hit);
  const t = hit && !hit.again && !still ? (S.uiT || 0) - hit.t0 : end;
  if (S.snowballHitT < SNOW_SHAKE_TIME && !still) {
    const q = 1 - S.snowballHitT / SNOW_SHAKE_TIME;
    return {
      phase: 'shake',
      t,
      q,
      amount: 1 - smooth01(q / 0.7)
    };
  }
  if (t < end) {
    const a0 = hit && hit.land ? hit.land : 0.17;
    return {
      phase: 'roll',
      t,
      q: 0,
      amount: smooth01((t - a0) / (end - a0))
    };
  }
  return {
    phase: 'snow',
    t,
    q: 0,
    amount: 1
  };
}
const cv = document.getElementById('game');
cv.setAttribute('aria-label', "\u0D0E\u0D7D\u0D2B\u0D4D \u0D0E\u0D15\u0D4D\u200C\u0D38\u0D4D\u0D2A\u0D4D\u0D30\u0D38\u0D4D");
const cx = cv.getContext('2d');
for (const k in PROPS) {
  const p = PROPS[k];
  p.img = new Image();
  p.img.src = p.file;
}
const ELF_IMG = ELVES.map(d => {
  const f = new Image();
  f.src = d.front.src;
  const s = new Image();
  s.src = d.side.src;
  return {
    front: f,
    side: s
  };
});
const SNOWMAN_IMG = SNOWMAN_ART.map(a => {
  const f = new Image();
  f.src = a.front;
  const s = new Image();
  s.src = a.side;
  return {
    front: f,
    side: s
  };
});
const loadImg = src => {
  const im = new Image();
  im.src = src;
  return im;
};
const HAT_IMG = ELF_HAT_ART.map(a => ({
  front: loadImg(a.front.src),
  side: loadImg(a.side.src)
}));
const HAT_TRIM_IMG = ELF_HAT_ART.map(a => ({
  front: loadImg(a.front.trim),
  side: loadImg(a.side.trim)
}));
const SNOWBALL_PLAIN_IMG = loadImg(SNOWBALL_PLAIN_ART);
const REINDEER_GEAR_IMG = Object.fromEntries(Object.entries(REINDEER_GEAR_ART).map(([k, spec]) => [k, loadImg(spec.src)]));
const CHUTE_IMG = CHUTE_ART.map(loadImg);
const CHUTE_LOCKED_IMG = loadImg(CHUTE_LOCKED_ART);
const SNOWMAN_ARM_IMG = new Image();
SNOWMAN_ARM_IMG.src = SNOWMAN_ARM_ART;
const PRESENT_IMG = PRESENTS.map(src => {
  const im = new Image();
  im.src = src;
  return im;
});
const ICON_IMG = TOY_ICONS.map(pair => pair.map(spec => {
  const im = new Image();
  im.src = spec.src;
  return im;
}));
const BG = new Image();
let bgReady = false;
BG.onload = () => {
  bgReady = true;
};
BG.src = 'img/workshop-bg.svg';
let scale = 1,
  offsetX = 0,
  offsetY = 0;
let lastFitW = 0,
  lastFitH = 0;
let viewX0 = 0,
  viewY0 = 0,
  viewX1 = W,
  viewY1 = H;
const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
let reduceMotion = mqReduce.matches;
if (mqReduce.addEventListener) {
  mqReduce.addEventListener('change', e => {
    reduceMotion = e.matches;
  });
}
function fit() {
  const stg = document.getElementById('stage');
  const vw = stg && stg.clientWidth || window.innerWidth || W;
  const vh = stg && stg.clientHeight || window.innerHeight || H;
  lastFitW = vw;
  lastFitH = vh;
  const availW = Math.max(120, vw - PAD_SIDE * 2);
  const availH = Math.max(120, vh - PAD_TOP - PAD_BOT);
  scale = Math.min(availW / BOX_W, availH / BOX_H);
  offsetX = Math.round((vw - BOX_W * scale) / 2 - BOX_X * scale);
  offsetY = Math.round(PAD_TOP + (availH - BOX_H * scale) / 2 - BOX_Y * scale);
  viewX0 = -offsetX / scale;
  viewY0 = -offsetY / scale;
  viewX1 = (vw - offsetX) / scale;
  viewY1 = (vh - offsetY) / scale;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  cv.width = Math.round(vw * dpr);
  cv.height = Math.round(vh * dpr);
  cv.style.width = vw + 'px';
  cv.style.height = vh + 'px';
  cx.setTransform(scale * dpr, 0, 0, scale * dpr, offsetX * dpr, offsetY * dpr);
  const dir = document.documentElement.dir || document.dir || 'inherit';
  if (cx.direction !== dir) cx.direction = dir;
  const skipBtn = document.getElementById('btnSkipTut');
  if (skipBtn) {
    skipBtn.style.left = Math.round(offsetX + (BUILD_X1 - 12) * scale) + 'px';
    skipBtn.style.top = Math.round(offsetY + 68 * scale) + 'px';
  }
}
function toGame(ev) {
  const stg = document.getElementById('stage');
  if (stg && stg.clientWidth > 0 && stg.clientHeight > 0 && (stg.clientWidth !== lastFitW || stg.clientHeight !== lastFitH)) {
    fit();
  }
  const r = cv.getBoundingClientRect();
  return {
    x: (ev.clientX - r.left - offsetX) / scale,
    y: (ev.clientY - r.top - offsetY) / scale
  };
}
const GRAD = {};
const grad = (k, make) => GRAD[k] || (GRAD[k] = make());
const has = (S, k) => S.tutGear || S.sleighsDone >= GEAR[k];
const gustFront$1 = S => -160 + (W + 320) * Math.min(1, (GUST.dur - S.gustT) / GUST.front);
function drawBackdrop(g2) {
  const x0 = viewX0 - 40,
    y0 = viewY0 - 40;
  const x1 = viewX1 + 40,
    y1 = viewY1 + 40;
  const skyR = Math.round(Math.max(650, (x1 - x0) * 0.55, (y1 - y0) * 0.72));
  const sky = grad('sky' + skyR, () => {
    const gr = g2.createRadialGradient(W * 0.5, H * 0.28, 0, W * 0.5, H * 0.28, skyR);
    gr.addColorStop(0, '#E3F4FF');
    gr.addColorStop(1, '#2B7FD9');
    return gr;
  });
  g2.fillStyle = sky;
  g2.fillRect(x0, y0, x1 - x0, y1 - y0);
  g2.save();
  g2.fillStyle = '#FFFFFF';
  g2.globalAlpha = 0.9;
  for (const [sx, sy, sr] of STARS_BG) {
    g2.beginPath();
    g2.arc(sx, sy, sr, 0, Math.PI * 2);
    g2.fill();
  }
  g2.restore();
  g2.fillStyle = '#FFFFFF';
  for (const [hx, hy, hr] of HILLS_BG) {
    g2.beginPath();
    g2.arc(hx, hy, hr, 0, Math.PI * 2);
    g2.fill();
  }
  const groundH = Math.max(H - GROUND_Y, y1 - GROUND_Y);
  g2.fillRect(x0, GROUND_Y, x1 - x0, groundH);
  g2.fillStyle = '#C1E8ED';
  g2.fillRect(x0, GROUND_Y, x1 - x0, 7);
  g2.fillStyle = '#FFFFFF';
  g2.fillRect(x0, GROUND_Y, x1 - x0, 3);
}
function drawDrift(g2, x0, x1, y, depth, lumpy) {
  if (depth < 0.04) return;
  const h = 3 + depth * 24;
  g2.save();
  g2.beginPath();
  g2.moveTo(x0, y + 3);
  if (lumpy) {
    const n = Math.max(3, Math.round((x1 - x0) / 78));
    let lx = x0,
      ly = y - h * 0.55;
    g2.lineTo(lx, ly);
    for (let i = 1; i <= n; i++) {
      const t = i / n,
        xx = x0 + (x1 - x0) * t;
      const yy = y - h * (0.5 + 0.5 * Math.abs(Math.sin(i * 2.3 + 0.7)));
      g2.quadraticCurveTo((lx + xx) / 2, Math.min(ly, yy) - h * 0.3, xx, yy);
      lx = xx;
      ly = yy;
    }
  } else {
    const r = Math.min(h * 0.85, (x1 - x0) / 2.2);
    g2.lineTo(x0, y - h + r);
    g2.quadraticCurveTo(x0, y - h, x0 + r, y - h);
    g2.lineTo(x1 - r, y - h);
    g2.quadraticCurveTo(x1, y - h, x1, y - h + r);
  }
  g2.lineTo(x1, y + 3);
  g2.closePath();
  g2.fillStyle = '#FFFFFF';
  g2.globalAlpha = 0.94;
  g2.fill();
  g2.globalAlpha = 0.28;
  g2.fillStyle = '#6BB4FD';
  g2.fill();
  g2.restore();
}
function drawReindeerGear(g2, key) {
  const spec = REINDEER_GEAR_ART[key];
  const im = REINDEER_GEAR_IMG[key];
  if (spec && im && im.complete && im.naturalWidth) {
    g2.drawImage(im, 0, spec.y, PROPS.reindeer.w, spec.h);
  }
}
function gearA(g2, S) {
  const t = S.t,
    gust = S.gustT > 0;
  drawReindeerGear(g2, has(S, 'sneakers') ? 'sneakers' : 'hooves');
  if (has(S, 'blanket')) drawReindeerGear(g2, 'blanket');
  g2.save();
  if (!has(S, 'blanket') && S.snowDepth > 0.3) {
    g2.globalAlpha = Math.min(1, (S.snowDepth - 0.3) * 2);
    g2.fillStyle = '#F1F5F9';
    g2.beginPath();
    g2.ellipse(160, 177, 45, 9, 0, 0, 7);
    g2.fill();
    g2.globalAlpha = 1;
  }
  if (has(S, 'scarf')) {
    const f = (gust ? 3.2 : 1) * Math.sin(t * (gust ? 11 : 3)) * 5;
    g2.fillStyle = '#FF2D55';
    g2.beginPath();
    g2.roundRect(50, 140, 52, 22, 10);
    g2.fill();
    g2.beginPath();
    g2.moveTo(95, 144);
    g2.quadraticCurveTo(125, 142 + f, 150, 127 + f * 2);
    g2.quadraticCurveTo(128, 160 + f, 95, 160);
    g2.closePath();
    g2.fill();
    g2.fillStyle = '#FFFFFF';
    for (const x of [64, 84]) g2.fillRect(x, 140, 6, 22);
  }
  if (has(S, 'bells')) {
    const s = Math.sin(t * (gust ? 9 : 2.4)) * 3;
    g2.fillStyle = '#FF2D55';
    g2.fillRect(54, 172, 46, 8);
    g2.fillStyle = '#FDE047';
    g2.beginPath();
    g2.arc(60 + s, 191, 12, 0, 7);
    g2.fill();
    g2.fillStyle = '#FFFFFF';
    g2.beginPath();
    g2.arc(56 + s, 187, 3.5, 0, 7);
    g2.fill();
  }
  g2.restore();
}
function gearB(g2, S) {
  if (has(S, 'goggles')) drawReindeerGear(g2, 'goggles');
  if (has(S, 'lights')) drawReindeerGear(g2, 'lights');
  if (has(S, 'hat')) drawReindeerGear(g2, 'hat');
}
function drawReindeer(g2, S) {
  if (!has(S, 'appear')) return;
  const r = PROPS.reindeer;
  if (!r.img.complete) return;
  const h = 90,
    k = h / r.h,
    w = r.w * k;
  const gy = SLEIGH_Y + 36,
    cxPos = DEER_X + 12;
  g2.save();
  g2.strokeStyle = 'rgba(201,138,70,.6)';
  g2.lineWidth = 2;
  g2.setLineDash([5, 4]);
  g2.lineCap = 'round';
  g2.beginPath();
  g2.moveTo(SLEIGH_X + 54, SLEIGH_Y - 17);
  g2.lineTo(cxPos - 10, gy - h * 0.45);
  g2.stroke();
  g2.setLineDash([]);
  g2.translate(cxPos, gy + Math.sin(S.t * 1.6) * 0.6);
  g2.scale(-1, 1);
  g2.translate(-w / 2, -h);
  g2.scale(k, k);
  g2.lineCap = 'round';
  g2.lineJoin = 'round';
  g2.drawImage(r.img, 0, 0, r.w, r.h);
  gearA(g2, S);
  gearB(g2, S);
  g2.restore();
}
function drawIcon(g2, cat, x, y, s, v = 0) {
  const vIdx = v ? 1 : 0;
  const spec = TOY_ICONS[cat] && TOY_ICONS[cat][vIdx];
  const im = ICON_IMG[cat] && ICON_IMG[cat][vIdx];
  if (!spec || !im || !im.complete || !im.naturalWidth) return;
  const maxDim = spec.size || 32;
  const fitK = maxDim / Math.max(spec.w, spec.h);
  const dw = spec.w * fitK;
  const dh = spec.h * fitK;
  g2.save();
  g2.translate(x, y);
  g2.scale(s, s);
  g2.drawImage(im, -dw / 2, -dh / 2, dw, dh);
  g2.restore();
}
function drawWrapped(g2, x, y, s, variant = 0) {
  const idx = Math.abs(Math.round(Number(variant) || 0)) % PRESENT_IMG.length;
  const im = PRESENT_IMG[idx];
  g2.save();
  g2.translate(x, y);
  g2.scale(s, s);
  if (im && im.complete && im.naturalWidth) {
    g2.drawImage(im, -16, -16, 32, 32);
  } else {
    g2.fillStyle = idx === 0 ? '#00C1F2' : '#D93670';
    g2.fillRect(-15, -14, 30, 28);
    g2.fillStyle = '#FFE14D';
    g2.fillRect(-2.5, -14, 5, 28);
    g2.fillRect(-15, -6, 30, 4.5);
  }
  g2.restore();
}
function drawIconBadge(g2, cat, x, y, s, v = 0) {
  const c = CATS[cat];
  g2.save();
  g2.translate(x, y);
  g2.scale(s, s);
  g2.fillStyle = c.glow;
  g2.beginPath();
  g2.arc(0, 0, GIFT_R + 7, 0, 7);
  g2.fill();
  g2.fillStyle = 'rgba(15,23,42,.85)';
  g2.beginPath();
  g2.arc(0, 0, GIFT_R + 2, 0, 7);
  g2.fill();
  g2.strokeStyle = c.color;
  g2.lineWidth = 2.4;
  g2.beginPath();
  g2.arc(0, 0, GIFT_R + 2, 0, 7);
  g2.stroke();
  g2.restore();
  drawIcon(g2, cat, x, y, 1.02 * s, v);
}
function drawSnowballOnBelt(g2, g) {
  const r = TUNE.snowballRadius || 31.5;
  const sz = r * 2;
  const yOff = g.state === 'falling' ? 0 : -6.5;
  const ang = reduceMotion ? 0 : g.state === 'falling' ? g.spin || 0 : g.tilt || 0;
  const sbImg = PROPS.snowball && PROPS.snowball.img;
  g2.save();
  g2.translate(0, yOff);
  g2.rotate(ang);
  if (sbImg && sbImg.complete && sbImg.naturalWidth) {
    g2.drawImage(sbImg, -sz / 2, -sz / 2, sz, sz);
  } else {
    g2.fillStyle = '#FFFFFF';
    g2.beginPath();
    g2.arc(0, 0, r, 0, Math.PI * 2);
    g2.fill();
  }
  g2.restore();
}
function drawGift(g2, g) {
  g2.save();
  if (g.state === 'belt' && g.x < 44) {
    g2.beginPath();
    g2.rect(18, 0, W, H);
    g2.clip();
  }
  g2.translate(g.x, g.y);
  if (g.isSnowball) {
    drawSnowballOnBelt(g2, g);
    g2.restore();
    return;
  }
  let drawToyBody = true;
  if (g.state === 'fading') {
    const a = Math.max(0, Math.min(1, g.fadeAlpha !== undefined ? g.fadeAlpha : 1));
    const sc = g.fadeScale !== undefined ? g.fadeScale : 0.72 + 0.28 * a;
    if (a <= 0.01 || sc <= 0.02) {
      drawToyBody = false;
    } else {
      g2.globalAlpha *= a;
      g2.scale(sc, sc);
    }
  } else if (g.state === 'inBin') {
    g2.scale(0.80, 0.80);
  }
  if (drawToyBody) {
    if (g.tilt) g2.rotate(g.tilt);
    if (g.spin && (g.state === 'toBin' || g.state === 'landed')) g2.rotate(Math.sin(g.spin) * 0.28);
    if (g.wrapped) drawWrapped(g2, 0, 0, 0.92, g.id || g.cat || 0);else {
      const c = CATS[g.cat];
      g2.fillStyle = c.glow;
      g2.beginPath();
      g2.arc(0, 0, GIFT_R + 7, 0, 7);
      g2.fill();
      g2.fillStyle = 'rgba(15,23,42,.85)';
      g2.beginPath();
      g2.arc(0, 0, GIFT_R + 2, 0, 7);
      g2.fill();
      g2.strokeStyle = c.color;
      g2.lineWidth = 2.4;
      g2.beginPath();
      g2.arc(0, 0, GIFT_R + 2, 0, 7);
      g2.stroke();
      drawIcon(g2, g.cat, 0, 0, 1.02, g.v || 0);
    }
  }
  g2.restore();
}
function drawSnowmanLocal(g2, pics, elfChoice, moving, facing, toys, flip, armAlpha = 1) {
  const im = moving ? pics.side : pics.front;
  if (!im.complete || !im.naturalWidth) return false;
  const h = snowmanHeight(elfChoice);
  const w = h * SNOWMAN_BOX.w / SNOWMAN_BOX.h;
  g2.save();
  if (flip < 0) g2.scale(-1, 1);
  g2.drawImage(im, -w / 2, -h, w, h);
  g2.restore();
  if (armAlpha > 0.01 && SNOWMAN_ARM_IMG.complete && SNOWMAN_ARM_IMG.naturalWidth) {
    const u = h / SNOWMAN_BOX.h;
    const A = SNOWMAN_ARM_BOX;
    g2.save();
    g2.globalAlpha *= armAlpha;
    for (const a of snowmanArms(h, moving, facing, toys)) {
      const dx = a.hx - a.sx,
        dy = a.hy - a.sy;
      g2.save();
      g2.translate(a.sx, a.sy);
      g2.rotate(Math.atan2(dy, dx));
      g2.scale(Math.hypot(dx, dy) / A.len, u);
      g2.drawImage(SNOWMAN_ARM_IMG, A.x, A.y, A.w, A.h);
      g2.restore();
    }
    g2.restore();
  }
  return true;
}
const smoothStep = v => {
  v = Math.max(0, Math.min(1, v));
  return v * v * (3 - 2 * v);
};
const lerpN = (a, b, u) => a + (b - a) * u;
const elfHop = (e, moving) => e.climbing ? -Math.abs(Math.sin(e.bob)) * 2 : moving ? -Math.abs(Math.sin(e.bob)) * 3 : 0;
function elfArt(elfChoice, moving) {
  const d = ELVES[elfChoice] || ELVES[0];
  const v = moving ? d.side : d.front;
  const k = ELF_SCALE;
  return {
    k,
    w: v.w * k,
    h: v.h * k,
    pad: (v.pad || 0) * k
  };
}
function hatAtElf(elfChoice, moving) {
  const A = elfArt(elfChoice, moving);
  const b = (ELF_HAT_ART[elfChoice] || ELF_HAT_ART[0])[moving ? 'side' : 'front'].box;
  return {
    x: -A.w / 2 + b[0] * A.k,
    y: -A.h + A.pad + b[1] * A.k,
    w: b[2] * A.k,
    h: b[3] * A.k
  };
}
function hatAtSnowman(elfChoice, moving) {
  const A = elfArt(elfChoice, moving);
  const art = (ELF_HAT_ART[elfChoice] || ELF_HAT_ART[0])[moving ? 'side' : 'front'];
  const b = art.box,
    t = art.trimBox;
  const u = snowmanHeight(elfChoice) / SNOWMAN_BOX.h;
  const headW = 24.4 * u,
    headH = 23.4 * u,
    headTop = -(SNOWMAN_BOX.h - 19.3) * u;
  const front = (ELF_HAT_ART[elfChoice] || ELF_HAT_ART[0]).front.trimBox;
  const s = headW * 0.95 / (front[2] * ELF_SCALE);
  const trimCx = 0,
    trimBottom = headTop + headH * 0.3;
  const w = b[2] * A.k * s,
    h = b[3] * A.k * s;
  return {
    x: trimCx - (t[0] + t[2] / 2) * A.k * s,
    y: trimBottom - (t[1] + t[3]) * A.k * s,
    w,
    h
  };
}
const TRIM_SHADE = {};
function drawHatTrimLocal(g2, elfChoice, moving, box, flip, shade) {
  const view = moving ? 'side' : 'front';
  const im = (HAT_TRIM_IMG[elfChoice] || HAT_TRIM_IMG[0])[view];
  if (!im.complete || !im.naturalWidth) return;
  g2.save();
  if (flip < 0) g2.scale(-1, 1);
  if (shade > 0.01) {
    const key = elfChoice + view;
    let c = TRIM_SHADE[key];
    if (!c) {
      c = TRIM_SHADE[key] = document.createElement('canvas');
      c.width = im.naturalWidth * 2;
      c.height = im.naturalHeight * 2;
      const x = c.getContext('2d');
      x.drawImage(im, 0, 0, c.width, c.height);
      x.globalCompositeOperation = 'source-in';
      x.fillStyle = '#D6DCE4';
      x.fillRect(0, 0, c.width, c.height);
    }
    g2.save();
    g2.globalAlpha *= shade;
    g2.drawImage(c, box.x, box.y + box.h * 0.06, box.w, box.h);
    g2.restore();
  }
  g2.drawImage(im, box.x, box.y, box.w, box.h);
  g2.restore();
}
function drawHatLocal(g2, elfChoice, moving, box, flip) {
  const im = (HAT_IMG[elfChoice] || HAT_IMG[0])[moving ? 'side' : 'front'];
  if (!im.complete || !im.naturalWidth) return;
  g2.save();
  if (flip < 0) g2.scale(-1, 1);
  g2.drawImage(im, box.x, box.y, box.w, box.h);
  g2.restore();
}
const HATLESS = {};
function hatlessElf(elfChoice, moving) {
  const key = elfChoice + (moving ? 's' : 'f');
  if (HATLESS[key]) return HATLESS[key];
  const view = moving ? 'side' : 'front';
  const im = (ELF_IMG[elfChoice] || ELF_IMG[0])[view];
  const hat = (HAT_IMG[elfChoice] || HAT_IMG[0])[view];
  if (!im.complete || !im.naturalWidth || !hat.complete || !hat.naturalWidth) return null;
  const d = ELVES[elfChoice] || ELVES[0];
  const v = d[view];
  const sc = 4 * ELF_SCALE;
  const c = document.createElement('canvas');
  c.width = Math.ceil(v.w * sc);
  c.height = Math.ceil(v.h * sc);
  const x = c.getContext('2d');
  x.drawImage(im, 0, 0, c.width, c.height);
  x.globalCompositeOperation = 'destination-out';
  const b = (ELF_HAT_ART[elfChoice] || ELF_HAT_ART[0])[view].box;
  for (const [ox, oy] of [[0, 0], [-0.8, 0], [0.8, 0], [0, -0.8], [0, 0.8]]) {
    x.drawImage(hat, b[0] * sc + ox, b[1] * sc + oy, b[2] * sc, b[3] * sc);
  }
  HATLESS[key] = c;
  return c;
}
function drawElfArtLocal(g2, elfChoice, moving, flip) {
  const im = (ELF_IMG[elfChoice] || ELF_IMG[0])[moving ? 'side' : 'front'];
  if (!im.complete || !im.naturalWidth) return;
  const A = elfArt(elfChoice, moving);
  g2.save();
  if (flip < 0) g2.scale(-1, 1);
  g2.drawImage(im, -A.w / 2, -A.h + A.pad, A.w, A.h);
  g2.restore();
}
function drawElfLocal(g2, elfChoice, moving, flip) {
  const c = hatlessElf(elfChoice, moving);
  if (!c) return;
  const A = elfArt(elfChoice, moving);
  g2.save();
  if (flip < 0) g2.scale(-1, 1);
  g2.drawImage(c, -A.w / 2, -A.h + A.pad, A.w, A.h);
  g2.restore();
}
function snowLinePath(g2, y, phase, below) {
  g2.beginPath();
  const pts = [];
  for (let x = -70; x <= 70; x += 4) pts.push([x, y + 2.6 * Math.sin(x * 0.42 + phase) + 1.6 * Math.sin(x * 0.17 - phase * 0.7)]);
  if (below) {
    g2.moveTo(-70, 12);
    for (const [px, py] of pts) g2.lineTo(px, py);
    g2.lineTo(70, 12);
  } else {
    g2.moveTo(-70, -240);
    g2.lineTo(70, -240);
    for (let i = pts.length - 1; i >= 0; i--) g2.lineTo(pts[i][0], pts[i][1]);
  }
  g2.closePath();
}
function drawLandingBall(g2, S, e, elfChoice, hop) {
  const hit = S.snowHit;
  const im = PROPS.snowball && PROPS.snowball.img;
  if (!hit || !im || !im.complete || !im.naturalWidth || reduceMotion) return;
  const bt = (S.uiT || 0) - hit.t0;
  const T = hit.land || 0.17;
  const r0 = TUNE.snowballRadius || 31.5;
  const endT = T + 0.1;
  if (bt < 0 || bt >= endT) return;
  const r1 = r0 * 1.08;
  const lx = e.x;
  const ly = hit.again ? e.y + hop - snowmanHeight(elfChoice) * 0.45 : e.y + hop - r1;
  const far = Math.min(1, Math.abs(lx - hit.x) / 80);
  const spinAt = (x, u) => (x - hit.x) / r1 + u * 1.2 * (1 - far);
  g2.save();
  if (bt < T) {
    const u = bt / T;
    const ux = far * u + (1 - far) * (1 - (1 - u) * (1 - u));
    const x = hit.x + (lx - hit.x) * ux;
    const lift = 12 * far;
    const y = hit.y + (ly - hit.y) * u * u - lift * 4 * u * (1 - u);
    const r = r0 + (r1 - r0) * u;
    g2.translate(x, y);
    g2.rotate(spinAt(x, u));
    g2.drawImage(im, -r, -r, r * 2, r * 2);
  } else {
    const v = (bt - T) / (endT - T);
    const spin = spinAt(lx, 1);
    const white = SNOWBALL_PLAIN_IMG.complete && SNOWBALL_PLAIN_IMG.naturalWidth ? SNOWBALL_PLAIN_IMG : null;
    const toWhite = smoothStep(v / 0.45);
    const fade = 1 - smoothStep((v - 0.35) / 0.5);
    const drawBall = rr => {
      g2.globalAlpha = fade;
      g2.drawImage(im, -rr, -rr, rr * 2, rr * 2);
      if (white) {
        g2.globalAlpha = fade * toWhite;
        g2.drawImage(white, -rr, -rr, rr * 2, rr * 2);
      }
    };
    if (hit.again) {
      g2.translate(lx, ly);
      g2.rotate(spin);
      drawBall(r1 * (1 - 0.08 * v));
    } else {
      const ground = ly + r1;
      const sy = 1 - 0.75 * v * v,
        sx = 1 + 0.12 * v;
      g2.translate(lx, ground);
      g2.scale(sx, sy);
      g2.translate(0, -r1);
      g2.rotate(spin);
      drawBall(r1);
    }
  }
  g2.restore();
}
function drawSnowmanAnim(g2, S, e, elfChoice, moving, sn) {
  const pics = SNOWMAN_IMG[elfChoice] || SNOWMAN_IMG[0];
  const sh = snowmanHeight(elfChoice);
  const flip = moving && e.facing < 0 ? -1 : 1;
  const toys = (e.bag || []).length;
  const snowHop = moving ? -Math.abs(Math.sin(e.bob)) * 2 : 0;
  const hop = lerpN(elfHop(e, moving), snowHop, sn.amount);
  const hatE = hatAtElf(elfChoice, moving),
    hatS = hatAtSnowman(elfChoice, moving);
  const hatBox = p => ({
    x: lerpN(hatE.x, hatS.x, p),
    y: lerpN(hatE.y, hatS.y, p),
    w: lerpN(hatE.w, hatS.w, p),
    h: lerpN(hatE.h, hatS.h, p)
  });
  g2.save();
  g2.translate(e.x, e.y + hop);
  if (sn.phase === 'roll') {
    const t = sn.t;
    const phase = t * 9;
    let hatP;
    const land = S.snowHit && S.snowHit.land || 0.17;
    const end = snowRollEnd(S.snowHit);
    const ballTop = 2 * (TUNE.snowballRadius || 31.5) * 1.08;
    const hFill = smoothStep((t - (land - 0.01)) / 0.06) * Math.min(ballTop * 0.92, sh * 0.62);
    const hRise = lerpN(sh * 0.62, sh + 8, smoothStep((t - (land + 0.05)) / (end - land - 0.05)));
    const p = t < land - 0.01 ? 0 : 1;
    const y = 4 - (t < land + 0.05 ? hFill : Math.max(hFill, hRise));
    const hatSwapY = hatE.y + hatE.h * 0.45;
    const top = -(sh + 8);
    const onSnowman = y <= hatSwapY;
    hatP = onSnowman ? smoothStep((hatSwapY - y) / (hatSwapY - top)) : 0;
    g2.save();
    snowLinePath(g2, y, phase, false);
    g2.clip();
    if (onSnowman) drawElfLocal(g2, elfChoice, moving, flip);else drawElfArtLocal(g2, elfChoice, moving, flip);
    g2.restore();
    let hb = null;
    if (onSnowman) {
      const art = (ELF_HAT_ART[elfChoice] || ELF_HAT_ART[0])[moving ? 'side' : 'front'];
      const tb = (art.trimBox[1] + art.trimBox[3]) / art.box[3];
      const rideOff = hatE.y + tb * hatE.h - hatSwapY;
      hb = hatBox(hatP);
      hb.y = Math.max(hatS.y, Math.min(hb.y, y + rideOff - tb * hb.h));
      drawHatLocal(g2, elfChoice, moving, hb, flip);
    }
    if (p > 0) {
      g2.save();
      snowLinePath(g2, y, phase, true);
      g2.clip();
      drawSnowmanLocal(g2, pics, elfChoice, moving, e.facing, toys, flip, 0);
      g2.restore();
    }
    if (onSnowman) drawHatTrimLocal(g2, elfChoice, moving, hb, flip, hatP);
    const armA = smoothStep((t - (end - 0.13)) / 0.13);
    if (armA > 0) {
      g2.save();
      g2.globalAlpha = armA;
      drawSnowmanArmsOnly(g2, elfChoice, moving, e.facing, toys);
      g2.restore();
    }
  } else if (sn.phase === 'snow') {
    drawHatLocal(g2, elfChoice, moving, hatS, flip);
    drawSnowmanLocal(g2, pics, elfChoice, moving, e.facing, toys, flip, 1);
    drawHatTrimLocal(g2, elfChoice, moving, hatS, flip, 1);
  } else {
    const q = sn.q;
    const slide = sh * 0.95 * q * q;
    const hatP = 1 - Math.min(1, slide / Math.max(2, hatE.y - hatS.y));
    const bodyTop = -sh + slide;
    const elfArtBack = hatP <= 0 && bodyTop > hatE.y + hatE.h * 0.45;
    if (elfArtBack) {
      drawElfArtLocal(g2, elfChoice, moving, flip);
    } else {
      drawElfLocal(g2, elfChoice, moving, flip);
      drawHatLocal(g2, elfChoice, moving, hatBox(hatP), flip);
    }
    g2.save();
    g2.beginPath();
    g2.rect(-90, -260, 180, 262);
    g2.clip();
    const s = q * q;
    g2.globalAlpha = 1 - smoothStep((q - 0.6) / 0.4);
    g2.translate(0, sh * 0.95 * s);
    g2.scale(1 + 0.25 * q, 1);
    drawSnowmanLocal(g2, pics, elfChoice, moving, e.facing, toys, flip, 0);
    g2.restore();
    if (!elfArtBack) drawHatTrimLocal(g2, elfChoice, moving, hatBox(hatP), flip, hatP);
    const armA = 1 - smoothStep(q / 0.4);
    if (armA > 0) {
      g2.save();
      g2.globalAlpha = armA;
      drawSnowmanArmsOnly(g2, elfChoice, moving, e.facing, toys);
      g2.restore();
    }
  }
  g2.restore();
  drawLandingBall(g2, S, e, elfChoice, hop);
}
function drawSnowmanArmsOnly(g2, elfChoice, moving, facing, toys) {
  if (!SNOWMAN_ARM_IMG.complete || !SNOWMAN_ARM_IMG.naturalWidth) return;
  const h = snowmanHeight(elfChoice);
  const u = h / SNOWMAN_BOX.h;
  const A = SNOWMAN_ARM_BOX;
  for (const a of snowmanArms(h, moving, facing, toys)) {
    const dx = a.hx - a.sx,
      dy = a.hy - a.sy;
    g2.save();
    g2.translate(a.sx, a.sy);
    g2.rotate(Math.atan2(dy, dx));
    g2.scale(Math.hypot(dx, dy) / A.len, u);
    g2.drawImage(SNOWMAN_ARM_IMG, A.x, A.y, A.w, A.h);
    g2.restore();
  }
}
function drawElf(g2, S, e, elfChoice) {
  const moving = e.bob !== 0 || e.climbing;
  const sn = snowState(S, reduceMotion);
  if (!sn || !hatlessElf(elfChoice, moving)) {
    drawElfBody(g2, S, e, elfChoice, moving);
    return;
  }
  drawSnowmanAnim(g2, S, e, elfChoice, moving, sn);
}
function drawElfBody(g2, S, e, elfChoice, moving) {
  const d = ELVES[elfChoice] || ELVES[0];
  const pics = ELF_IMG[elfChoice] || ELF_IMG[0];
  const im = moving ? pics.side : pics.front;
  if (!im.complete || !im.naturalWidth) return;
  const v = moving ? d.side : d.front;
  const k = ELF_SCALE;
  const w = v.w * k,
    h = v.h * k;
  const footPad = (v.pad || 0) * k;
  const hop = e.climbing ? -Math.abs(Math.sin(e.bob)) * 2 : moving ? -Math.abs(Math.sin(e.bob)) * 3 : 0;
  const resting = Boolean(S && S.relaxT > 0 && !moving && !e.climbing && !reduceMotion);
  const bPhase = resting ? (S.t || 0) * 3.8 : 0;
  const bSin = resting ? Math.sin(bPhase) : 0;
  g2.save();
  g2.translate(e.x, e.y + hop);
  if (resting) {
    g2.scale(1 - 0.028 * bSin, 1 + 0.036 * bSin);
  }
  if (moving && e.facing < 0) g2.scale(-1, 1);
  g2.drawImage(im, -w / 2, -h + footPad, w, h);
  g2.restore();
  if (resting) {
    const cyc = (bPhase % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
    if (cyc >= Math.PI * 0.45 && cyc <= Math.PI * 1.45) {
      const p = (cyc - Math.PI * 0.45) / Math.PI;
      const alpha = Math.sin(p * Math.PI) * 0.72;
      const dir = e.facing >= 0 ? 1 : -1;
      const mx0 = e.x + dir * 7;
      const my0 = e.y - h * 0.77;
      g2.save();
      for (let i = 0; i < 3; i++) {
        const ip = Math.min(1, Math.max(0, p - i * 0.12));
        if (ip <= 0) continue;
        const px = mx0 + dir * (4 + ip * 16 + i * 3.5);
        const py = my0 - ip * 8 - i * 2;
        const pr = 2.4 + ip * 3.4 + i * 0.8;
        g2.fillStyle = i === 0 ? `rgba(255,255,255,${(alpha * 0.85).toFixed(3)})` : `rgba(224,242,254,${(alpha * 0.65).toFixed(3)})`;
        g2.beginPath();
        g2.arc(px, py, pr, 0, Math.PI * 2);
        g2.fill();
      }
      g2.restore();
    }
  }
}
function drawPadlock(g2, x, y, s) {
  const p = PROPS.padlock;
  if (!p || !p.img || !p.img.complete || !p.img.naturalWidth) return;
  g2.save();
  g2.translate(x, y);
  g2.scale(s, s);
  g2.drawImage(p.img, -p.w / 2, -p.h / 2, p.w, p.h);
  g2.restore();
}
function drawFloorBelt(g2, S, f) {
  const by = beltY(f);
  const bx0 = 18,
    bw = 188,
    bh = 20;
  g2.save();
  g2.fillStyle = '#41474C';
  g2.beginPath();
  g2.roundRect(bx0, by, bw, bh, 5);
  g2.fill();
  g2.fillStyle = '#565D63';
  g2.beginPath();
  g2.roundRect(bx0 + 3, by + 3, bw - 6, bh - 6, 3);
  g2.fill();
  g2.clip();
  const bt = S.beltAnimT !== undefined ? S.beltAnimT : S.t;
  const step = 28;
  const shift = reduceMotion ? 0 : bt * 40 % step;
  g2.fillStyle = '#B9BDC3';
  const cy = by + bh / 2;
  for (let cx0 = bx0 - step + shift; cx0 < bx0 + bw + step; cx0 += step) {
    g2.beginPath();
    g2.moveTo(cx0 - 5, cy - 5);
    g2.lineTo(cx0 + 1, cy - 5);
    g2.lineTo(cx0 + 6, cy);
    g2.lineTo(cx0 + 1, cy + 5);
    g2.lineTo(cx0 - 5, cy + 5);
    g2.lineTo(cx0, cy);
    g2.closePath();
    g2.fill();
  }
  g2.restore();
}
function drawSorter(g2, S, f, live) {
  const cy = chuteY(f);
  const fl = S.machFlash[f],
    ok = S.machOk[f];
  const hot = fl > 0;
  const T = cy - MACH_H / 2;
  g2.save();
  if (hot) {
    g2.fillStyle = ok ? 'rgba(43,127,217,.94)' : 'rgba(229,28,35,.94)';
    g2.strokeStyle = '#FFFFFF';
    g2.lineWidth = 2.4;
    g2.beginPath();
    g2.roundRect(MACH_L, T, MACH_W, MACH_H, 9);
    g2.fill();
    g2.stroke();
  }
  drawWrapped(g2, MACH_CX, cy, 0.5, f);
  g2.lineCap = 'round';
  g2.lineJoin = 'round';
  g2.lineWidth = 2.6;
  g2.strokeStyle = hot && ok ? '#FFFFFF' : 'rgba(255,255,255,.75)';
  g2.beginPath();
  g2.moveTo(MACH_R + 6, cy - 5);
  g2.lineTo(MACH_R + 12, cy);
  g2.lineTo(MACH_R + 6, cy + 5);
  g2.stroke();
  g2.strokeStyle = hot && !ok ? '#FFFFFF' : 'rgba(229,28,35,.6)';
  g2.beginPath();
  g2.moveTo(MACH_CX - 5, T + MACH_H + 5);
  g2.lineTo(MACH_CX, T + MACH_H + 11);
  g2.lineTo(MACH_CX + 5, T + MACH_H + 5);
  g2.stroke();
  if (!live) {
    g2.fillStyle = 'rgba(185,189,195,.72)';
    g2.fillRect(MACH_L - 20, T - 8, 128, MACH_H + 16);
  }
  g2.restore();
}
const FIT_CACHE = new Map();
function drawFitText(g2, txt, x, y, maxW, baseSize, minSize = 9) {
  const mw = Math.round(maxW);
  const key = txt + '|' + mw + '|' + baseSize + '|' + minSize;
  let entry = FIT_CACHE.get(key);
  if (!entry) {
    let sz = baseSize;
    let font = 'bold ' + sz + "px 'Google Sans',sans-serif";
    g2.font = font;
    while (sz > minSize && g2.measureText(txt).width > mw) {
      sz -= 0.5;
      font = 'bold ' + sz + "px 'Google Sans',sans-serif";
      g2.font = font;
    }
    const clamp = g2.measureText(txt).width > mw;
    entry = {
      font,
      clamp
    };
    FIT_CACHE.set(key, entry);
  } else {
    g2.font = entry.font;
  }
  if (entry.clamp) g2.fillText(txt, x, y, mw);else g2.fillText(txt, x, y);
}
const WRAP_CACHE = new Map();
function wrapSingleLine(g2, txt, maxW) {
  if (!txt) return [];
  if (g2.measureText(txt).width <= maxW) {
    return [txt];
  }
  const words = txt.split(' ');
  let bestIdx = -1,
    bestDiff = Infinity;
  for (let i = 1; i < words.length; i++) {
    const l1 = words.slice(0, i).join(' '),
      l2 = words.slice(i).join(' ');
    const w1 = g2.measureText(l1).width,
      w2 = g2.measureText(l2).width;
    if (w1 <= maxW && w2 <= maxW && Math.abs(w1 - w2) < bestDiff) {
      bestDiff = Math.abs(w1 - w2);
      bestIdx = i;
    }
  }
  if (bestIdx > 0) {
    return [words.slice(0, bestIdx).join(' '), words.slice(bestIdx).join(' ')];
  }
  const lines = [];
  let cur = '';
  for (const w of words) {
    const next = cur ? cur + ' ' + w : w;
    if (cur && g2.measureText(next).width > maxW) {
      lines.push(cur);
      cur = w;
    } else cur = next;
  }
  if (cur) lines.push(cur);
  return lines;
}
function wrapText(g2, txt, maxW) {
  if (!txt) return [];
  const key = g2.font + '|' + maxW + '|' + txt;
  const cached = WRAP_CACHE.get(key);
  if (cached) return cached;
  const res = [];
  for (const part of String(txt).split('\n')) {
    for (const ln of wrapSingleLine(g2, part.trim(), maxW)) {
      if (ln) res.push(ln);
    }
  }
  WRAP_CACHE.set(key, res);
  return res;
}
function getGuideTargets(S) {
  let beltFloor = -1;
  let beltFloors = [];
  let chuteFloor = -1;
  let chuteFloors = [];
  let beltGift = null;
  let beltGifts = [];
  if (S.tut === 2) {
    const bag = S.elf && S.elf.bag || [];
    chuteFloors = Array.from(new Set(bag.map(g => g.cat)));
    chuteFloor = chuteFloors.length ? chuteFloors[0] : -1;
    if (bag.length < (S.carryCap || 2)) {
      beltGifts = S.gifts.filter(g => g.tutGift && (g.state === 'belt' || g.state === 'teeter'));
      beltFloors = Array.from(new Set(beltGifts.map(g => g.belt)));
      beltGift = beltGifts[0] || null;
      beltFloor = beltFloors.length ? beltFloors[0] : -1;
    }
  }
  return {
    beltFloor,
    beltFloors,
    chuteFloor,
    chuteFloors,
    beltGift,
    beltGifts
  };
}
function drawChuteFunnel(g2, cyy, im, highlightColor, highlightAlpha = 1) {
  const topY = cyy - CHUTE_BH / 2;
  const botY = cyy + CHUTE_BH / 2;
  const leftX = CHUTE_BX;
  const plateR = CHUTE_BX + 172;
  const coneR = CHUTE_BX + CHUTE_BW;
  if (highlightColor) {
    g2.save();
    g2.globalAlpha = highlightAlpha;
    g2.fillStyle = highlightColor;
    g2.beginPath();
    g2.moveTo(leftX - 10, topY - 8);
    g2.lineTo(plateR + 4, topY - 8);
    g2.lineTo(coneR + 8, cyy - 15);
    g2.lineTo(coneR + 8, cyy + 15);
    g2.lineTo(plateR + 4, botY + 5);
    g2.lineTo(leftX - 6, botY + 5);
    g2.closePath();
    g2.fill();
    g2.restore();
  }
  if (im && im.complete && im.naturalWidth) {
    g2.drawImage(im, CHUTE_BX + CHUTE_BOX.x, cyy + CHUTE_BOX.y, CHUTE_BOX.w, CHUTE_BOX.h);
  }
}
function drawWorkshop(g2, S, floors) {
  if (S.snowDepth > 0.01) {
    g2.save();
    g2.strokeStyle = '#FFFFFF';
    g2.lineWidth = 8 + S.snowDepth * 15;
    g2.lineJoin = 'round';
    g2.lineCap = 'round';
    g2.beginPath();
    g2.moveTo(BUILD_X0 - 22, feetY(4) - FLOOR_H);
    g2.lineTo((BUILD_X0 + BUILD_X1) / 2, feetY(4) - FLOOR_H - 48);
    g2.lineTo(BUILD_X1 + 22, feetY(4) - FLOOR_H);
    g2.stroke();
    g2.restore();
  }
  const bag = S.elf.bag || (S.elf.carrying ? [S.elf.carrying] : []);
  const carrying = bag.length > 0;
  const canCarryMore = bag.length < (S.carryCap || 2);
  const guide = getGuideTargets(S);
  for (let f = 0; f < 5; f++) {
    const y = feetY(f),
      open = f < floors;
    if (!open) {
      g2.fillStyle = 'rgba(185,189,195,.58)';
      g2.fillRect(BUILD_X0 + 2, y - FLOOR_H + 2, BUILD_X1 - BUILD_X0 - 4, FLOOR_H - 4);
      const cyy = chuteY(f);
      const lby = cyy - CHUTE_BH / 2;
      drawChuteFunnel(g2, cyy, CHUTE_LOCKED_IMG, null, 1);
      drawPadlock(g2, CHUTE_BX + 90, lby + CHUTE_BH / 2, 1.25);
      continue;
    }
    const beltSel = S.cmd && S.cmd.type === 'belt' && S.cmd.floor === f;
    const beltQ = S.queue && S.queue.type === 'belt' && S.queue.floor === f;
    const tutBeltGlow = guide.beltFloor === f || guide.beltFloors && guide.beltFloors.includes(f);
    const liveHere = canCarryMore && S.gifts.some(g => g.belt === f && !g.isSnowball && !g.tutWatch && (g.state === 'belt' || g.state === 'teeter' || g.state === 'falling'));
    if (beltSel || tutBeltGlow || S.beltPulse[f] > 0) {
      g2.fillStyle = tutBeltGlow ? 'rgba(253,224,71,.24)' : beltSel ? 'rgba(43,127,217,.16)' : 'rgba(42,157,92,.16)';
      g2.beginPath();
      g2.roundRect(BUILD_X0 + 6, y - FLOOR_H + 6, TAP_SPLIT - BUILD_X0 - 14, FLOOR_H - 12, 10);
      g2.fill();
    }
    if (beltSel || tutBeltGlow || liveHere && canCarryMore) {
      g2.strokeStyle = tutBeltGlow ? '#FDE047' : beltSel ? '#3399FF' : 'rgba(43,127,217,' + (reduceMotion ? 0.55 : 0.32 + 0.38 * Math.abs(Math.sin(S.t * 3.5))) + ')';
      g2.lineWidth = beltSel || tutBeltGlow ? 3.2 : 2.4;
      g2.beginPath();
      g2.roundRect(BUILD_X0 + 6, y - FLOOR_H + 6, TAP_SPLIT - BUILD_X0 - 14, FLOOR_H - 12, 10);
      g2.stroke();
    }
    if (beltQ) {
      g2.strokeStyle = '#32A658';
      g2.lineWidth = 2.6;
      g2.setLineDash([8, 6]);
      g2.beginPath();
      g2.roundRect(BUILD_X0 + 4, y - FLOOR_H + 4, TAP_SPLIT - BUILD_X0 - 10, FLOOR_H - 8, 12);
      g2.stroke();
      g2.setLineDash([]);
    }
    drawFloorBelt(g2, S, f);
    const liveDrop = S.gifts.some(g => g.belt === f && !g.isSnowball && !g.tutWatch && (g.state === 'teeter' || g.state === 'falling'));
    if (liveDrop) {
      g2.strokeStyle = '#1B69C1';
      g2.lineWidth = 2.6;
      g2.setLineDash([6, 5]);
      g2.strokeRect(DROP_X0, y - 56, DROP_X1 - DROP_X0, 56);
      g2.setLineDash([]);
    }
    const sel = S.cmd && S.cmd.type === 'chute' && S.cmd.floor === f;
    const tutChuteGlow = guide.chuteFloor === f || guide.chuteFloors && guide.chuteFloors.includes(f);
    const match = tutChuteGlow || carrying && bag.some(g => g.cat === f);
    const hi = sel || match;
    const q = S.queue && S.queue.type === 'chute' && S.queue.floor === f;
    const cyy = chuteY(f),
      by2 = cyy - CHUTE_BH / 2;
    const cat = CATS[f],
      pulse = S.floorPulse[f];
    const popT = S.catPop ? S.catPop[f] : 0;
    const popDur = S.tut ? 1.4 : 2.6;
    const popElapsed = Math.max(0, popDur - popT);
    const blink = !reduceMotion && popT > 0 && Math.sin(popElapsed * Math.PI * 3.5) > 0;
    let hiColor = null;
    let hiAlpha = 1;
    if (popT > 0) {
      hiColor = reduceMotion || blink ? '#FFE14D' : '#FFFFFF';
    } else if (tutChuteGlow) {
      hiColor = '#FDE047';
      hiAlpha = reduceMotion ? 0.9 : 0.55 + 0.45 * Math.abs(Math.sin(S.t * 5));
    } else if (q) {
      hiColor = '#32A658';
    } else if (match) {
      hiColor = '#FFFFFF';
      hiAlpha = reduceMotion ? 0.85 : 0.55 + 0.45 * Math.abs(Math.sin(S.t * 3.5));
    } else if (hi || pulse > 0) {
      hiColor = '#FFFFFF';
    }
    drawChuteFunnel(g2, cyy, CHUTE_IMG[f], hiColor, hiAlpha);
    if (hi || pulse > 0 || popT > 0) {
      g2.fillStyle = popT > 0 || tutChuteGlow ? reduceMotion ? 'rgba(255,225,77,.35)' : blink || tutChuteGlow ? 'rgba(255,225,77,.35)' : 'rgba(255,255,255,.38)' : hi ? 'rgba(255,255,255,.22)' : 'rgba(255,255,255,.34)';
      g2.beginPath();
      g2.roundRect(CHUTE_BX + 4, by2 + 3, 168, CHUTE_BH - 3, 6);
      g2.fill();
    }
    g2.save();
    g2.globalAlpha = 1;
    const iconY = by2 + CHUTE_BH / 2 + 1;
    if (S.catDual && S.catDual[f]) {
      const prog = popT > 0 && !reduceMotion ? Math.min(1, popElapsed / 1.4) : 1;
      const slide = Math.min(1, prog / 0.28);
      const ease = 1 - Math.pow(1 - slide, 3);
      const x0 = CHUTE_BX + 30 - 9 * ease;
      const s0 = 0.90 - 0.12 * ease;
      const x1 = CHUTE_BX + 30 + 24 * ease;
      const s1 = prog < 0.24 ? 0.2 + prog / 0.24 * 0.88 : prog < 0.65 ? 0.78 + 0.30 * Math.abs(Math.cos((prog - 0.24) / 0.41 * Math.PI)) : 0.78;
      drawIconBadge(g2, f, x0, iconY, s0, 0);
      if (popT > 0) {
        g2.fillStyle = reduceMotion || blink ? '#FFE14D' : '#FFFFFF';
        g2.beginPath();
        g2.arc(x1, iconY, (GIFT_R + 6) * s1, 0, 7);
        g2.fill();
      }
      drawIconBadge(g2, f, x1, iconY, s1, 1);
      g2.restore();
      g2.fillStyle = cat.ink;
      g2.textAlign = 'left';
      drawFitText(g2, CAT_UPPER[f], CHUTE_BX + 58 + 16 * ease, cyy + 6, 114 - 16 * ease, 14, 9);
    } else {
      drawIconBadge(g2, f, CHUTE_BX + 30, iconY, 0.9, 0);
      g2.restore();
      g2.fillStyle = cat.ink;
      g2.textAlign = 'left';
      drawFitText(g2, CAT_UPPER[f], CHUTE_BX + 58, cyy + 6, 114, 14, 9);
    }
  }
}
function drawSleighAndReindeer(g2, S, giftsCount, dx, dy, rot, alpha, hasStar = true) {
  if (alpha <= 0.001) return;
  const SK = 1.1,
    sw = PROPS.sleigh.w * SK,
    sh = PROPS.sleigh.h * SK;
  const sx = SLEIGH_X - sw / 2,
    sy = SLEIGH_Y + 36 - sh;
  g2.save();
  g2.globalAlpha = Math.min(1, Math.max(0, alpha));
  g2.translate(SLEIGH_X + dx, SLEIGH_Y + dy);
  if (rot) g2.rotate(rot);
  g2.translate(-SLEIGH_X, -SLEIGH_Y);
  const nGifts = Math.min(giftsCount || 0, 12);
  for (let i = 0; i < nGifts; i++) {
    drawWrapped(g2, SLEIGH_X - 22 + i % 4 * 20, SLEIGH_Y - 12 - Math.floor(i / 4) * 14, 0.38, i);
  }
  if (PROPS.sleigh.img.complete) g2.drawImage(PROPS.sleigh.img, sx, sy, sw, sh);
  g2.save();
  g2.font = "bold 20px 'Google Sans',sans-serif";
  g2.textAlign = 'center';
  g2.textBaseline = 'middle';
  if (hasStar) {
    g2.strokeStyle = '#92400E';
    g2.lineWidth = 3.5;
    g2.strokeText('★', SLEIGH_X + 34, SLEIGH_Y - 10);
    g2.fillStyle = '#FFE14D';
    g2.fillText('★', SLEIGH_X + 34, SLEIGH_Y - 10);
  } else {
    g2.strokeStyle = 'rgba(15,23,42,.6)';
    g2.lineWidth = 3;
    g2.strokeText('☆', SLEIGH_X + 34, SLEIGH_Y - 10);
    g2.fillStyle = 'rgba(255,255,255,.55)';
    g2.fillText('☆', SLEIGH_X + 34, SLEIGH_Y - 10);
  }
  g2.restore();
  drawReindeer(g2, S);
  g2.restore();
}
function drawLines(g2, S, floors, sleighTargetVal) {
  g2.lineCap = 'round';
  g2.lineJoin = 'round';
  for (let f = 4; f >= 0; f--) drawSorter(g2, S, f, f < floors);
  drawDrift(g2, BIN_X - 37, BIN_X + 37, BIN_Y - 18, S.snowDepth * 0.85, false);
  if (S.binPulse && S.binPulse > 0) {
    g2.save();
    const bp = reduceMotion ? 0.8 : 0.5 + 0.5 * Math.abs(Math.sin(S.t * 10));
    g2.fillStyle = 'rgba(253,224,71,' + 0.28 * bp + ')';
    g2.strokeStyle = '#FDE047';
    g2.lineWidth = 3.5;
    g2.beginPath();
    g2.roundRect(BIN_X - 48, BIN_Y - 46, 96, 80, 14);
    g2.fill();
    g2.stroke();
    g2.restore();
  }
  g2.strokeStyle = '#FFFFFF';
  g2.lineWidth = 2.6;
  g2.lineCap = 'round';
  g2.beginPath();
  g2.moveTo(BIN_X - 9, BIN_Y + 2);
  g2.lineTo(BIN_X, BIN_Y - 7);
  g2.lineTo(BIN_X + 9, BIN_Y + 2);
  g2.stroke();
  g2.beginPath();
  g2.moveTo(BIN_X, BIN_Y - 7);
  g2.lineTo(BIN_X, BIN_Y + 9);
  g2.stroke();
  const draining = S.relaxT > 0 && (S.recycleDrainFrom || 0) > 0 && (S.recycleDrainDur || 0) > 0;
  const drainVal = draining ? S.recycleDrainFrom * Math.max(0, (S.relaxT - 0.35) / Math.max(0.5, S.recycleDrainDur - 0.35)) : S.recycled;
  const frac = Math.min(1, Math.max(0, drainVal / TUNE.recycleLimit));
  const fw = 84,
    fh = 9,
    fx = BIN_X - fw / 2,
    fy = BIN_Y - 38;
  const bShake = S.binShake && S.binShake > 0 && !reduceMotion ? S.binShake : 0;
  const bxOff = bShake > 0 ? Math.sin(S.t * 48) * 5.5 * bShake : 0;
  const byOff = bShake > 0 ? Math.cos(S.t * 36) * 2.5 * bShake : 0;
  g2.save();
  if (bShake > 0) g2.translate(bxOff, byOff);
  g2.fillStyle = 'rgba(255,255,255,.9)';
  g2.beginPath();
  g2.roundRect(fx, fy, fw, fh, 5);
  g2.fill();
  if (drainVal > 0.02) {
    const fillW = Math.max(4, fw * frac);
    g2.fillStyle = draining ? '#38BDF8' : S.binPulse && S.binPulse > 0 ? '#FF3333' : frac > 0.75 ? '#FF3333' : frac > 0.5 ? '#FF7733' : '#32A658';
    g2.beginPath();
    g2.roundRect(fx, fy, fillW, fh, 5);
    g2.fill();
    if (draining || bShake > 0 || S.binPulse && S.binPulse > 0) {
      g2.strokeStyle = draining ? '#BAE6FD' : '#FDE047';
      g2.lineWidth = 2;
      g2.beginPath();
      g2.roundRect(fx - 1, fy - 1, fillW + 2, fh + 2, 5);
      g2.stroke();
    }
  }
  g2.font = bShake > 0 ? "bold 14px 'Google Sans',sans-serif" : "bold 13px 'Google Sans',sans-serif";
  g2.textAlign = 'center';
  g2.strokeStyle = 'rgba(15,23,42,.75)';
  g2.lineWidth = 3;
  g2.strokeText(S.recycled + ' / ' + TUNE.recycleLimit, BIN_X, BIN_Y + 22);
  g2.fillStyle = draining ? '#BAE6FD' : bShake > 0 || S.binPulse && S.binPulse > 0 ? '#FDE047' : '#FFFFFF';
  g2.fillText(S.recycled + ' / ' + TUNE.recycleLimit, BIN_X, BIN_Y + 22);
  g2.restore();
  const curWaveHasStar = (S.waveRecycled || 0) === 0;
  if (S.sleighFlyT > 0) {
    const flyDur = S.sleighFlyDur || TUNE.sleighFlyTime || TUNE.relaxTime || 1.5;
    const prog = Math.min(1, Math.max(0, 1 - S.sleighFlyT / flyDur));
    const depStar = S.lastSleighStar !== undefined ? S.lastSleighStar : true;
    if (reduceMotion) {
      if (prog < 0.5) {
        drawSleighAndReindeer(g2, S, S.sleighFlyGifts || 10, 0, 0, 0, 1 - prog * 2, depStar);
      } else {
        drawSleighAndReindeer(g2, S, S.inSleigh, 0, 0, 0, (prog - 0.5) * 2, curWaveHasStar);
      }
    } else if (prog < 0.52) {
      const p1 = prog / 0.52;
      const e1 = p1 * p1;
      const dx = e1 * 340;
      const dy = -e1 * 260;
      const rot = -0.16 * Math.sin(p1 * Math.PI * 0.5);
      const alpha = p1 > 0.82 ? (1 - p1) / 0.18 : 1;
      drawSleighAndReindeer(g2, S, S.sleighFlyGifts || 10, dx, dy, rot, alpha, depStar);
    } else {
      const p2 = (prog - 0.52) / 0.48;
      const rem = Math.pow(1 - p2, 3);
      const dx = rem * 260;
      const dy = -rem * 80;
      const rot = -0.08 * rem;
      const alpha = Math.min(1, p2 / 0.22);
      drawSleighAndReindeer(g2, S, S.inSleigh, dx, dy, rot, alpha, curWaveHasStar);
    }
  } else {
    drawSleighAndReindeer(g2, S, S.inSleigh, 0, 0, 0, 1, curWaveHasStar);
  }
  const sleighNum = Math.min(SLEIGHS.length, (S.sleighsDone || 0) + 1);
  g2.fillStyle = 'rgba(255,255,255,.96)';
  g2.strokeStyle = '#D92626';
  g2.lineWidth = 1.8;
  g2.beginPath();
  g2.roundRect(SLEIGH_X - 48, SLEIGH_Y - 2, 96, 32, 10);
  g2.fill();
  g2.stroke();
  g2.textAlign = 'center';
  g2.fillStyle = '#B91C1C';
  g2.font = "bold 10px 'Google Sans',sans-serif";
  g2.fillText(msgSleighCounter(sleighNum, SLEIGHS.length), SLEIGH_X, SLEIGH_Y + 9);
  g2.fillStyle = '#1D1D1D';
  g2.font = "bold 13px 'Google Sans',sans-serif";
  g2.fillText(S.inSleigh + ' / ' + sleighTargetVal, SLEIGH_X, SLEIGH_Y + 23);
  if (S.waveStars && S.waveStars.length) {
    g2.save();
    g2.font = "bold 12px 'Google Sans',sans-serif";
    g2.textAlign = 'center';
    const nStars = S.waveStars.length;
    const stepX = 12;
    const startX = SLEIGH_X - (nStars - 1) * stepX / 2;
    for (let i = 0; i < nStars; i++) {
      const sx0 = startX + i * stepX;
      const sy0 = SLEIGH_Y + 42;
      const done = i < S.sleighsDone;
      const earned = !!S.waveStars[i];
      g2.strokeStyle = 'rgba(15,23,42,.75)';
      g2.lineWidth = 2.5;
      const ch = done && earned ? '★' : '☆';
      g2.strokeText(ch, sx0, sy0);
      g2.fillStyle = done && earned ? '#FFE14D' : done ? 'rgba(255,255,255,.55)' : 'rgba(255,255,255,.35)';
      g2.fillText(ch, sx0, sy0);
    }
    g2.restore();
  }
  const m = Math.min(1 + Math.floor(S.combo / TUNE.comboStep), TUNE.comboMax);
  if (m > 1) {
    g2.fillStyle = 'rgba(255,255,255,.96)';
    g2.strokeStyle = '#E7AD03';
    g2.lineWidth = 1.8;
    g2.beginPath();
    g2.roundRect(SLEIGH_X - 25, SLEIGH_Y + 48, 50, 18, 9);
    g2.fill();
    g2.stroke();
    g2.fillStyle = '#E7AD03';
    g2.font = "bold 12px 'Google Sans',sans-serif";
    g2.fillText('✨ x' + m, SLEIGH_X, SLEIGH_Y + 61);
  }
  g2.textAlign = 'left';
}
function drawSnow(g2, S) {
  if (S.snowAmt < 0.01) return;
  g2.save();
  g2.fillStyle = '#FFFFFF';
  const maxFall = SNOW[SNOW.length - 1] ? SNOW[SNOW.length - 1].fall : 2.20;
  const norm = Math.min(1, S.snowAmt / maxFall);
  const n = Math.min(S.snow.length, Math.max(14, Math.round(S.snow.length * (0.12 + 0.88 * norm))));
  const snowCoverWave = TUNE && TUNE.snowBigFlakesFromWave || SNOW_BIG_FLAKES_FROM_WAVE || 5;
  const bigFlakesOn = (S.sleighsDone || 0) + 1 >= snowCoverWave;
  const giftArea = Math.PI * GIFT_R * GIFT_R;
  const maxCoverArea = bigFlakesOn ? giftArea * SNOW_MAX_GIFT_COVER : 0;
  const visGifts = [];
  if (S.gifts) {
    for (const g of S.gifts) {
      if (g.state === 'done' || g.state === 'fading') continue;
      visGifts.push({
        x: g.x,
        y: g.y,
        cover: 0
      });
    }
  }
  for (let i = 0; i < n; i++) {
    const s = S.snow[i];
    let r = bigFlakesOn && s.large ? s.bigR || s.r * 1.8 : s.baseR || s.r;
    let blocked = false;
    for (let gi = 0; gi < visGifts.length; gi++) {
      const vg = visGifts[gi];
      const dx = s.x - vg.x;
      const dy = s.y - vg.y;
      if (dx * dx + dy * dy < (GIFT_R + r) * (GIFT_R + r)) {
        const flakeArea = Math.PI * r * r;
        if (vg.cover + flakeArea > maxCoverArea) {
          const remArea = maxCoverArea - vg.cover;
          if (remArea >= Math.PI * 1.2 * 1.2) {
            r = Math.min(r, Math.sqrt(remArea / Math.PI));
          } else {
            blocked = true;
            break;
          }
        }
      }
    }
    if (blocked) continue;
    const usedArea = Math.PI * r * r;
    for (let gi = 0; gi < visGifts.length; gi++) {
      const vg = visGifts[gi];
      const dx = s.x - vg.x;
      const dy = s.y - vg.y;
      if (dx * dx + dy * dy < (GIFT_R + r) * (GIFT_R + r)) {
        vg.cover += usedArea;
      }
    }
    g2.globalAlpha = Math.min(0.92, s.a * (0.50 + norm * 0.42));
    g2.beginPath();
    g2.arc(s.x, s.y, r, 0, 7);
    g2.fill();
  }
  g2.restore();
}
function drawWind(g2, S, g) {
  if (g.state === 'belt' && g.x < 18) return;
  const k = 1 - Math.abs(S.gustT / GUST.dur - 0.5) * 2;
  const mul = g.gustMul || S.gustMul || GUST.beltMul;
  const strength = Math.max(0.55, Math.min(1.30, (mul - 1.15) / 0.95));
  g2.save();
  g2.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const off = (i - 1) * 9;
    const ph = (S.t * 2.4 + i * 0.41) % 1;
    const taper = 1 - Math.abs(off) / 22;
    const len = (14 + 28 * taper) * strength * (0.65 + 0.35 * Math.sin(S.t * 9 + i));
    const x = g.x - 18 - ph * 18;
    g2.globalAlpha = 0.8 * k * strength * taper * (1 - ph * 0.55);
    g2.strokeStyle = i === 1 ? '#FFFFFF' : '#C1E8ED';
    g2.lineWidth = (1.4 + 1.4 * taper) * Math.min(1.15, 0.75 + 0.35 * strength);
    g2.beginPath();
    g2.moveTo(x - len, g.y + off);
    g2.lineTo(x, g.y + off * 0.75);
    g2.stroke();
  }
  g2.restore();
}
function drawGust(g2, S) {
  if (S.gustT <= 0 && S.gustWarnT <= 0 || reduceMotion) return;
  g2.save();
  g2.lineCap = 'round';
  const mul = S.gustMul || GUST.beltMul;
  const strength = Math.max(0.55, Math.min(1.30, (mul - 1.15) / 0.95));
  if (S.gustWarnT > 0 && S.gustT <= 0) {
    const warnDur = GUST.warnTime;
    const prog = Math.min(1, Math.max(0, 1 - S.gustWarnT / warnDur));
    const sweepRight = viewX0 + (TEETER_X + 90 - viewX0) * (0.35 + 0.65 * prog);
    const kWarn = Math.sin(prog * Math.PI);
    const nWarn = Math.round(10 + 8 * strength);
    for (let i = 0; i < nWarn; i++) {
      const y = i * 139 % (H - 30) + 15;
      const len = (44 + i % 4 * 28) * strength;
      const x = viewX0 - 60 + (S.t * 620 + i * 97) % Math.max(180, sweepRight - viewX0 + 80);
      if (x > sweepRight) continue;
      g2.globalAlpha = (0.35 + 0.50 * kWarn) * Math.min(1, 0.7 + 0.3 * strength) * Math.max(0.2, 1 - (sweepRight - x) / 320);
      g2.strokeStyle = i % 2 === 0 ? '#FFFFFF' : '#BAE6FD';
      g2.lineWidth = 2.0 + i % 2 * 1.0;
      g2.beginPath();
      g2.moveTo(x - len, y - 2);
      g2.lineTo(x, y + 2);
      g2.stroke();
    }
    g2.restore();
    return;
  }
  const front = gustFront$1(S);
  const k = Math.min(1, S.gustT / (GUST.dur * 0.35));
  const nStreaks = Math.round(12 + 10 * strength);
  for (let i = 0; i < nStreaks; i++) {
    const y = i * 149 % (H - 20) + 10;
    const len = (64 + i % 4 * 38) * strength;
    const x = (S.t * 820 + i * 137) % (W + 520) - 260;
    if (x > front) continue;
    const near = Math.max(0, 1 - (front - x) / 420);
    g2.globalAlpha = 0.82 * k * Math.min(1, 0.65 + 0.35 * strength) * (0.25 + near * 0.75);
    g2.strokeStyle = i % 3 ? '#C1E8ED' : '#FFFFFF';
    g2.lineWidth = 2.0 + i % 2 * 1.2;
    g2.beginPath();
    g2.moveTo(x - len, y);
    g2.lineTo(x, y + 2);
    g2.stroke();
  }
  g2.globalAlpha = 0.08 * k * strength;
  g2.fillStyle = '#BFDBFE';
  g2.fillRect(viewX0 - 40, viewY0 - 40, viewX1 - viewX0 + 80, viewY1 - viewY0 + 80);
  g2.restore();
}
function pxs(g2, x, y, w, h, c) {
  g2.fillStyle = c;
  g2.fillRect(Math.round(x) * PXS, Math.round(y) * PXS, Math.round(w) * PXS, Math.round(h) * PXS);
}
function drawTakeoff(g2, S, t) {
  const tx0 = viewX0 - 40,
    ty0 = viewY0 - 40,
    tw = viewX1 - viewX0 + 80,
    th = viewY1 - viewY0 + 80;
  g2.fillStyle = '#3A068D';
  g2.fillRect(tx0, ty0, tw, th);
  g2.fillStyle = '#4802B8';
  g2.fillRect(tx0, 380, tw, 150);
  g2.fillStyle = '#2A56AD';
  g2.fillRect(tx0, 530, tw, Math.max(170, viewY1 + 40 - 530));
  for (let i = 0; i < 150; i++) {
    const x = (i * 47 + 13) % CWS,
      y = (i * 29 + 7) % 150;
    if (i % 7 === 0) {
      const twk = Math.sin(t * 3 + i) > 0.2;
      if (!twk) continue;
      pxs(g2, x, y, 1, 1, '#FFFFFF');
    } else pxs(g2, x, y, 1, 1, i % 4 ? '#FFFFFF' : '#9FCEFF');
  }
  g2.fillStyle = '#FFFFFF';
  g2.fillRect(tx0, GYS * PXS, tw, Math.max((CHS - GYS) * PXS, viewY1 + 40 - GYS * PXS));
  g2.fillStyle = '#C1E8ED';
  g2.fillRect(tx0, GYS * PXS, tw, PXS);
  const bg = PROPS.takeoffBg;
  if (bg && bg.img && bg.img.complete && bg.img.naturalWidth) {
    g2.drawImage(bg.img, 0, 0, bg.w, bg.h);
  }
  const SPK = [[-19, -11], [17, -14], [21, 7], [-16, 10], [2, -20], [-6, 19]];
  for (let i = 0; i < SPK.length; i++) {
    const ph = Math.sin(t * 2.4 + i * 1.7);
    if (ph < 0.1) continue;
    const arm = 1 + Math.round(ph * 2.4);
    const sx = MOON_X + SPK[i][0],
      sy = MOON_Y + SPK[i][1];
    const c = i % 2 ? '#FFFFFF' : '#FFF8BD';
    pxs(g2, sx - arm, sy, arm * 2 + 1, 1, c);
    pxs(g2, sx, sy - arm, 1, arm * 2 + 1, c);
  }
  if (!reduceMotion) {
    for (let i = 0; i < 130; i++) {
      const sp = 1 + i % 3 * 0.5;
      const x = Math.floor((i * 53 + 11 + t * 4 * sp) % CWS);
      const y = Math.floor((i * 37 + 19 + t * 26 * sp) % CHS);
      pxs(g2, x, y, 1, 1, i % 5 ? '#FFFFFF' : '#9FCEFF');
    }
  }
  const k = Math.min(t / 2.4, 1);
  const p = takeoffPath(k);
  for (let i = 1; i < 30; i++) {
    const q = takeoffPath(k - i * 0.028);
    if (q.x <= 6) break;
    pxs(g2, q.x - 2, q.y + 30 + Math.round(Math.sin(i * 0.6 + t * 4) * 3), 1, 1, i % 3 ? '#FFE14D' : '#FFFFFF');
  }
  const sx = p.x * PXS + 36;
  const sy = p.y * PXS + 36;
  g2.save();
  g2.translate(sx, sy);
  g2.scale(0.82, 0.82);
  g2.translate(-SLEIGH_X, -SLEIGH_Y);
  drawSleighAndReindeer(g2, S, 12, 0, 0, -0.18, 1, true);
  g2.restore();
  const CONFETTI_COLS = ['#FF3333', '#FFE14D', '#32A658', '#03B4C9', '#6F00FF', '#FFFFFF'];
  g2.save();
  for (let i = 0; i < 48; i++) {
    const col = CONFETTI_COLS[i % CONFETTI_COLS.length];
    const fallSpd = 68 + i % 5 * 22;
    const startY = -(i * 41 % 320);
    const cy = reduceMotion ? i * 53 % (H - 80) + 24 : (startY + t * fallSpd) % (H + 60) - 20;
    if (cy < -20 || cy > H + 20) continue;
    const sway = reduceMotion ? 0 : Math.sin(t * (2.6 + i % 4 * 0.5) + i * 1.3) * 18;
    const cx0 = (i * 73 + 29) % (W - 40) + 20 + sway;
    const ang = reduceMotion ? i * 0.5 : t * (2.2 + i % 3 * 0.8) * (i % 2 ? 1 : -1) + i;
    const cw = i % 3 === 0 ? 10 : 12;
    const ch = i % 2 === 0 ? 6 : 8;
    g2.save();
    g2.translate(cx0, cy);
    g2.rotate(ang);
    g2.fillStyle = col;
    g2.fillRect(-cw / 2, -ch / 2, cw, ch);
    g2.restore();
  }
  g2.restore();
  if (t > 0.65) {
    const waveStars = S && S.waveStars && S.waveStars.length ? S.waveStars : Array.from({
      length: SLEIGHS.length
    }, () => true);
    const starStr = waveStars.map(s => s ? '★' : '☆').join(' ');
    g2.textAlign = 'center';
    g2.font = "400 64px Lobster, 'Google Sans', cursive";
    g2.lineJoin = 'round';
    g2.strokeStyle = '#1D1D1D';
    g2.lineWidth = 14;
    g2.strokeText(ENDING.big, W / 2, H * 0.60, 820);
    g2.fillStyle = '#FFE14D';
    g2.fillText(ENDING.big, W / 2, H * 0.60, 820);
    g2.font = "bold 20px 'Google Sans',sans-serif";
    g2.strokeStyle = '#1D1D1D';
    g2.lineWidth = 7;
    g2.strokeText(ENDING.small, W / 2, H * 0.60 + 34, 820);
    g2.fillStyle = '#FFFFFF';
    g2.fillText(ENDING.small, W / 2, H * 0.60 + 34, 820);
    g2.font = "bold 36px 'Google Sans',sans-serif";
    g2.strokeStyle = '#1D1D1D';
    g2.lineWidth = 9;
    g2.strokeText(starStr, W / 2, H * 0.60 + 78);
    g2.fillStyle = '#FF7733';
    g2.fillText(starStr, W / 2, H * 0.60 + 78);
    g2.textAlign = 'left';
  }
}
function drawGustWarning(g2, S) {
  if (!S.gustWarnT || S.gustWarnT <= 0) return;
  const pulse = reduceMotion ? 0.85 : 0.45 + 0.55 * Math.abs(Math.sin(S.t * 14));
  const warnBelts = S.gustWarnBelts && S.gustWarnBelts.length ? S.gustWarnBelts : [0, 1, 2, 3, 4];
  const gl = grad('gustWarn', () => {
    const gr = g2.createLinearGradient(BUILD_X0 - 20, 0, TEETER_X + 10, 0);
    gr.addColorStop(0, 'rgba(56,189,248,0.55)');
    gr.addColorStop(1, 'rgba(224,242,254,0)');
    return gr;
  });
  g2.save();
  g2.lineCap = 'round';
  g2.lineJoin = 'round';
  for (const f of warnBelts) {
    const by = beltY(f) - 10;
    g2.globalAlpha = pulse;
    g2.fillStyle = gl;
    g2.fillRect(BUILD_X0 - 20, by - 26, TEETER_X - BUILD_X0 + 30, 48);
    for (let i = 0; i < 3; i++) {
      const cx0 = BUILD_X0 - 4 + i * 24 + (reduceMotion ? 0 : S.t * 95 % 18);
      g2.strokeStyle = i % 2 === 0 ? '#FFFFFF' : '#7DD3FC';
      g2.globalAlpha = pulse * (1 - i * 0.22);
      g2.lineWidth = 3;
      g2.beginPath();
      g2.moveTo(cx0 - 8, by - 10);
      g2.lineTo(cx0 + 2, by);
      g2.lineTo(cx0 - 8, by + 10);
      g2.stroke();
    }
  }
  g2.restore();
}
function drawBounceArrow(g2, x, y, pulse) {
  const a = PROPS.guideArrow;
  if (!a || !a.img || !a.img.complete || !a.img.naturalWidth) return;
  const bob = reduceMotion ? 0 : Math.sin(pulse * Math.PI * 2) * 7;
  g2.drawImage(a.img, x + a.x, y + bob + a.y, a.w, a.h);
}
function drawGuideArrows(g2, S) {
  const guide = getGuideTargets(S);
  const pulse = (S.uiT || S.t || 0) * 1.9;
  if (guide.chuteFloors && guide.chuteFloors.length) {
    const cx0 = CHUTE_BX + CHUTE_BW / 2;
    for (const cf of guide.chuteFloors) {
      const cy0 = chuteY(cf) - CHUTE_BH / 2 - 6;
      drawBounceArrow(g2, cx0, cy0, pulse);
    }
  }
  if (guide.beltGifts && guide.beltGifts.length) {
    for (const bg of guide.beltGifts) {
      const gx = Math.max(BUILD_X0 + 36, Math.min(TEETER_X, bg.x));
      const gy = beltY(bg.belt) - 34;
      drawBounceArrow(g2, gx, gy, pulse);
    }
  } else if (guide.beltGift || guide.beltFloor >= 0) {
    const gx = guide.beltGift ? Math.max(BUILD_X0 + 36, Math.min(TEETER_X, guide.beltGift.x)) : (BUILD_X0 + TEETER_X) / 2;
    const bf = guide.beltGift ? guide.beltGift.belt : guide.beltFloor;
    const gy = beltY(bf) - 34;
    drawBounceArrow(g2, gx, gy, pulse);
  } else if (guide.chuteFloor >= 0 && !(guide.chuteFloors && guide.chuteFloors.length)) {
    const cx0 = CHUTE_BX + CHUTE_BW / 2;
    const cy0 = chuteY(guide.chuteFloor) - CHUTE_BH / 2 - 6;
    drawBounceArrow(g2, cx0, cy0, pulse);
  }
}
function drawBreatheCue(g2, S, elfChoice) {
  if (!S || !S.breatheCueT || S.breatheCueT <= 0) return;
  const e = S.elf;
  const d = ELVES[elfChoice] || ELVES[0];
  const elfH = d.front.h * ELF_SCALE;
  const dur = S.breatheCueDur || 3.0;
  const prog = Math.min(1, Math.max(0, 1 - S.breatheCueT / dur));
  const alpha = prog < 0.12 ? prog / 0.12 : prog > 0.80 ? (1 - prog) / 0.20 : 1;
  const floatY = reduceMotion ? 0 : prog * 18;
  const bx = Math.max(BUILD_X0 + 60, Math.min(BUILD_X1 - 60, e.x));
  const by = Math.max(72, e.y - elfH - 12 - floatY);
  g2.save();
  g2.globalAlpha = Math.max(0, Math.min(1, alpha));
  g2.font = "400 28px Lobster, 'Google Sans', cursive";
  g2.textAlign = 'center';
  g2.textBaseline = 'middle';
  g2.strokeStyle = 'rgba(15,23,42,.65)';
  g2.lineWidth = 4;
  const phewText = "\u0D39\u0D3E\u0D35\u0D42!";
  g2.strokeText(phewText, bx, by);
  g2.fillStyle = '#FFFFFF';
  g2.fillText(phewText, bx, by);
  g2.restore();
}
function getActiveTextBox(S) {
  if (!S) return null;
  if (S.tut) return TUT[S.tut - 1] || null;
  if (S.snowballBoxUp) return SNOWBALL_TUT_BOX;
  return null;
}
function drawTutorialBox(g2, S) {
  const st = getActiveTextBox(S);
  if (!st || !st.text) return;
  const showTapFooter = Boolean(S.snowballBoxUp || st.go === 'ok');
  const boxW = 460;
  g2.save();
  g2.font = "bold 18px 'Google Sans',sans-serif";
  const lines = wrapText(g2, st.text, boxW - 44);
  const lineH = 25;
  const textH = lines.length * lineH;
  const boxH = textH + (showTapFooter ? 62 : 40);
  const boxX = Math.round((BUILD_X0 + BUILD_X1) / 2 - boxW / 2);
  const boxY = 132;
  g2.shadowColor = 'rgba(15,23,42,.42)';
  g2.shadowBlur = 18;
  g2.shadowOffsetY = 6;
  g2.fillStyle = '#FFFBEB';
  g2.strokeStyle = '#D97706';
  g2.lineWidth = 4;
  g2.beginPath();
  g2.roundRect(boxX, boxY, boxW, boxH, 18);
  g2.fill();
  g2.shadowBlur = 0;
  g2.shadowOffsetY = 0;
  g2.stroke();
  g2.strokeStyle = '#FDE68A';
  g2.lineWidth = 2;
  g2.beginPath();
  g2.roundRect(boxX + 4, boxY + 4, boxW - 8, boxH - 8, 14);
  g2.stroke();
  g2.fillStyle = '#1E293B';
  g2.textAlign = 'center';
  g2.textBaseline = 'middle';
  const startY = boxY + (showTapFooter ? 24 : 20) + lineH * 0.35;
  for (let i = 0; i < lines.length; i++) {
    g2.fillText(lines[i], boxX + boxW / 2, startY + i * lineH);
  }
  if (showTapFooter) {
    g2.font = "500 13px 'Google Sans',sans-serif";
    g2.fillStyle = '#64748B';
    g2.fillText("\u0D24\u0D41\u0D1F\u0D30\u0D3E\u0D7B, \u0D0E\u0D35\u0D3F\u0D1F\u0D46\u0D2F\u0D46\u0D19\u0D4D\u0D15\u0D3F\u0D32\u0D41\u0D02 \u0D1F\u0D3E\u0D2A\u0D4D\u0D2A\u0D4D \u0D1A\u0D46\u0D2F\u0D4D\u0D2F\u0D41\u0D15", boxX + boxW / 2, boxY + boxH - 20);
  }
  g2.restore();
}
function drawTuneSpeedHud(g2, S) {
  if (!S || !S.tuneMode) return;
  const sleighNum = Math.min(SLEIGHS.length, (S.sleighsDone || 0) + 1);
  const timerStr = (S.sleighTimer || 0).toFixed(1);
  const slowed = S.snowballHitT > 0;
  const spdMul = slowed ? TUNE.snowballSlowMul || 0.5 : 1.0;
  const runSpd = Math.round((TUNE.runSpeed || 1200) * spdMul);
  const climbSpd = Math.round((TUNE.climbSpeed || 700) * spdMul);
  const pct = Math.round((TUNE.speedPct || 100) * spdMul);
  const live = Math.round(S.liveSpeed || 0);
  const isMouse = S.inputMode === 'mouse';
  const modeName = isMouse ? 'Mouse' : 'Touch';
  const mulStr = isMouse ? '×1.15' : '×1.00';
  const tapNum = S.inputTapCount || 0;
  const slowTag = slowed ? ` [SNOWBALL ½ SPEED ${S.snowballHitT.toFixed(1)}s]` : '';
  const label = `Input: ${modeName} (${mulStr}) [tap #${tapNum}] · Sleigh ${sleighNum}/${SLEIGHS.length}: ${timerStr}s · Speed: ${runSpd}/${climbSpd} px/s (${pct}%)${slowTag} · Live ${live} px/s`;
  g2.save();
  g2.font = "bold 13px 'Google Sans',monospace,sans-serif";
  const w = Math.max(410, g2.measureText(label).width + 24);
  const x = Math.round((BUILD_X0 + BUILD_X1) / 2 - w / 2);
  const y = 14;
  g2.fillStyle = slowed ? 'rgba(12,74,110,.94)' : 'rgba(15,23,42,.90)';
  g2.strokeStyle = slowed ? '#7DD3FC' : isMouse ? '#4ADE80' : '#38BDF8';
  g2.lineWidth = 2.2;
  g2.beginPath();
  g2.roundRect(x, y, w, 28, 8);
  g2.fill();
  g2.stroke();
  g2.fillStyle = '#F8FAFC';
  g2.textAlign = 'left';
  g2.textBaseline = 'middle';
  g2.fillText(label, x + 12, y + 14);
  g2.restore();
}
function drawBinPops(g2, S) {
  if (!S || !S.binPops || !S.binPops.length) return;
  g2.save();
  g2.font = "bold 20px 'Google Sans',sans-serif";
  g2.textAlign = 'center';
  g2.textBaseline = 'middle';
  for (const bp of S.binPops) {
    const prog = Math.min(1, Math.max(0, bp.age / (bp.life || 0.95)));
    const alpha = prog < 0.10 ? prog / 0.10 : prog > 0.68 ? (1 - prog) / 0.32 : 1;
    const lift = reduceMotion ? 12 : prog * 28;
    const sc = prog < 0.22 ? 0.88 + 0.32 * (prog / 0.22) : 1.0;
    g2.save();
    g2.globalAlpha = Math.max(0, Math.min(1, alpha));
    g2.translate(bp.x || BIN_X, (bp.y || BIN_Y - 26) - lift);
    g2.scale(sc, sc);
    g2.fillStyle = '#FF3333';
    g2.strokeStyle = '#FFFFFF';
    g2.lineWidth = 2.5;
    g2.beginPath();
    g2.roundRect(-20, -13, 40, 26, 13);
    g2.fill();
    g2.stroke();
    g2.fillStyle = '#FFFFFF';
    g2.fillText('+1', 0, 1);
    g2.restore();
  }
  g2.restore();
}
function renderScene(S, elfChoice, floors, sleighTargetVal, canCatch) {
  const stg = document.getElementById('stage');
  if (stg && stg.clientWidth > 0 && stg.clientHeight > 0 && (stg.clientWidth !== lastFitW || stg.clientHeight !== lastFitH)) {
    fit();
  }
  if (S.mode === 'takeoff' || S.mode === 'over' && S.won) {
    drawTakeoff(cx, S, S.takeoff);
    return;
  }
  cx.save();
  if (S.shake > 0 && !reduceMotion) {
    cx.translate((Math.random() - 0.5) * S.shake * 14, (Math.random() - 0.5) * S.shake * 14);
  }
  drawBackdrop(cx);
  if (bgReady) cx.drawImage(BG, 0, 0, W, H);
  drawDrift(cx, viewX0 - 20, viewX1 + 20, GROUND_Y + 8, S.snowDepth, true);
  drawLines(cx, S, floors, sleighTargetVal);
  drawWorkshop(cx, S, floors);
  drawGustWarning(cx, S);
  const front = gustFront$1(S);
  for (const g of S.gifts) {
    if (g.state === 'carried') continue;
    if (S.gustT > 0 && g.state === 'belt' && g.x < front) drawWind(cx, S, g);
    drawGift(cx, g);
  }
  drawElf(cx, S, S.elf, elfChoice);
  const bag = S.elf.bag || (S.elf.carrying ? [S.elf.carrying] : []);
  for (const g of bag) drawGift(cx, g);
  drawBreatheCue(cx, S, elfChoice);
  const canCarryMore = bag.length < (S.carryCap || 2);
  if (canCarryMore && canCatch && S.catchFlash <= 0) {
    const r = 26 + (reduceMotion ? 4 : Math.abs(Math.sin(S.t * 3.5)) * 8);
    cx.strokeStyle = '#FF7733';
    cx.lineWidth = 4;
    cx.beginPath();
    cx.arc(S.elf.x, carryY(S.elf.floor, elfChoice), r, 0, 7);
    cx.stroke();
  }
  if (S.catchFlash > 0) {
    cx.strokeStyle = 'rgba(245,166,35,' + S.catchFlash * 2.5 + ')';
    cx.lineWidth = 5;
    cx.beginPath();
    cx.arc(S.elf.x, carryY(S.elf.floor, elfChoice), 26 + (0.3 - S.catchFlash) * 85, 0, 7);
    cx.stroke();
  }
  for (const p of S.fx) {
    cx.globalAlpha = Math.max(0, 1 - p.age / p.life);
    cx.fillStyle = p.color;
    if (p.star) {
      const z = p.r * 1.6;
      cx.beginPath();
      cx.moveTo(p.x, p.y - z);
      cx.lineTo(p.x + z * 0.3, p.y);
      cx.lineTo(p.x + z, p.y);
      cx.lineTo(p.x + z * 0.3, p.y + z * 0.3);
      cx.lineTo(p.x, p.y + z);
      cx.lineTo(p.x - z * 0.3, p.y + z * 0.3);
      cx.lineTo(p.x - z, p.y);
      cx.lineTo(p.x - z * 0.3, p.y);
      cx.closePath();
      cx.fill();
    } else {
      cx.beginPath();
      cx.arc(p.x, p.y, p.r, 0, 7);
      cx.fill();
    }
  }
  cx.globalAlpha = 1;
  drawBinPops(cx, S);
  drawSnow(cx, S);
  drawGust(cx, S);
  drawGuideArrows(cx, S);
  drawTutorialBox(cx, S);
  drawTuneSpeedHud(cx, S);
  cx.restore();
}
sceneApi.preload.sounds('pd_load_sounds', 'qd_load_sounds');
try {
  for (let i = localStorage.length - 1; i >= 0; i--) {
    const k = localStorage.key(i);
    if (k && /\btune\b|[_.-]tune|tune[_.-]/i.test(k)) localStorage.removeItem(k);
  }
} catch (_) {}
TUNE.speedPct = 100;
TUNE.runSpeed = TUNE.baseRunSpeed || 1200;
TUNE.climbSpeed = TUNE.baseClimbSpeed || 700;
let S = null;
let elfChoice = 0;
let shortcutWave = 0;
let shortcutWin = false;
let tunePanelEl = null;
let tuneControls = null;
let activeInputMode = 'touch';
function inputTimeMul(mode = S && S.inputMode || activeInputMode) {
  return mode === 'mouse' ? TUNE.mouseTimeMul || 1.15 : 1.0;
}
function effEventDelay(ev, mode = S && S.inputMode || activeInputMode) {
  if (!ev) return 0;
  const mul = inputTimeMul(mode);
  if (ev.baseGap !== undefined) {
    return Math.max(0.18, ev.baseGap * mul + (ev.pairOffset || 0));
  }
  if (ev.isPairSecond) return ev.delay;
  return ev.delay * mul;
}
function setInputMode(pointerType) {
  if (!pointerType) return;
  const nextMode = pointerType === 'mouse' ? 'mouse' : 'touch';
  const prevMode = S && S.inputMode || activeInputMode;
  activeInputMode = nextMode;
  if (S) {
    S.inputMode = nextMode;
    S.inputTapCount = (S.inputTapCount || 0) + 1;
    S.inputFlashT = 0.35;
    if (prevMode !== nextMode) {
      const oldMul = inputTimeMul(prevMode);
      const newMul = inputTimeMul(nextMode);
      const nextEv = S.waveQueue && S.waveQueue[0];
      if (S.spawnTimer > 0 && (!nextEv || !nextEv.isPairSecond)) {
        S.spawnTimer *= newMul / oldMul;
      }
    }
    syncTunePanel();
  } else {
    syncTunePanel();
  }
}
function parseWaveShortcut(data) {
  let raw = data && data.wave;
  if (raw === undefined || raw === null || raw === '') {
    try {
      raw = new URLSearchParams(window.location.search).get('wave');
    } catch (_) {}
  }
  if ((raw === undefined || raw === null || raw === '') && document.referrer) {
    try {
      raw = new URL(document.referrer).searchParams.get('wave');
    } catch (_) {}
  }
  if (raw === undefined || raw === null || raw === '') {
    try {
      raw = new URLSearchParams(window.top.location.search).get('wave');
    } catch (_) {}
  }
  const n = parseInt(raw, 10);
  return n >= 1 && n <= WAVES.length ? n : 0;
}
function hasWinShortcut(data) {
  if (data && (data.win === 1 || data.win === '1' || data.win === true || data.win === 'true')) return true;
  try {
    const v = new URLSearchParams(window.location.search).get('win');
    if (v === '1' || v === 'true') return true;
  } catch (_) {}
  if (document.referrer) {
    try {
      const v = new URL(document.referrer).searchParams.get('win');
      if (v === '1' || v === 'true') return true;
    } catch (_) {}
  }
  try {
    const v = new URLSearchParams(window.top.location.search).get('win');
    if (v === '1' || v === 'true') return true;
  } catch (_) {}
  return false;
}
function hasTuneFlag(data) {
  if (data && data.tune !== undefined) return true;
  try {
    if (new URLSearchParams(window.location.search).has('tune')) return true;
  } catch (_) {}
  if (document.referrer) {
    try {
      if (new URL(document.referrer).searchParams.has('tune')) return true;
    } catch (_) {}
  }
  try {
    if (new URLSearchParams(window.top.location.search).has('tune')) return true;
  } catch (_) {}
  return false;
}
function syncTunePanel() {
  if (!tuneControls) return;
  const w = S ? wave() : WAVES[0];
  const wNum = w ? w.wave : 1;
  const openF = S ? activeFloors() : w.floors || 2;
  const isMouse = (S && S.inputMode || activeInputMode) === 'mouse';
  const modeLabel = isMouse ? 'Mouse' : 'Touch';
  const mulStr = isMouse ? '×1.15' : '×1.00';
  tuneControls.title.textContent = `Tuning (Sleigh ${wNum} · ${openF}F · ${modeLabel} ${mulStr})`;
  tuneControls.flowGap.input.value = w.flowGap;
  tuneControls.flowGap.val.textContent = Number(w.flowGap).toFixed(2) + 's';
  tuneControls.burstGap.input.value = w.burstGap;
  tuneControls.burstGap.val.textContent = Number(w.burstGap).toFixed(2) + 's';
  tuneControls.burstSize.input.value = w.burstSize;
  tuneControls.burstSize.val.textContent = String(w.burstSize);
  tuneControls.breathe.input.value = w.breathe;
  tuneControls.breathe.val.textContent = Number(w.breathe).toFixed(1) + 's';
  tuneControls.teeter.input.value = w.teeter;
  tuneControls.teeter.val.textContent = Number(w.teeter).toFixed(2) + 's';
  const pct = TUNE.speedPct || 100;
  const slowed = Boolean(S && S.snowballHitT > 0);
  const spdMul = slowed ? TUNE.snowballSlowMul || 0.5 : 1.0;
  const curRun = Math.round((TUNE.runSpeed || 1200) * spdMul);
  const curClimb = Math.round((TUNE.climbSpeed || 700) * spdMul);
  const curPct = Math.round(pct * spdMul);
  tuneControls.speed.input.value = pct;
  tuneControls.speed.val.textContent = slowed ? `${curPct}% (${curRun}/${curClimb} px/s · Snowball ${S.snowballHitT.toFixed(1)}s)` : `${pct}% (${curRun}/${curClimb} px/s)`;
  tuneControls.relax.input.value = TUNE.relaxTime;
  tuneControls.relax.val.textContent = Number(TUNE.relaxTime).toFixed(1) + 's';
}
function initTunePanel() {
  if (S) S.tuneMode = true;
  if (tunePanelEl) {
    syncTunePanel();
    return;
  }
  const stg = document.getElementById('stage') || document.body;
  const panel = document.createElement('div');
  panel.id = 'tunePanel';
  panel.className = 'tune-panel';
  ['pointerdown', 'mousedown', 'touchstart', 'click', 'keydown'].forEach(evName => {
    panel.addEventListener(evName, ev => ev.stopPropagation());
  });
  const titleRow = document.createElement('div');
  titleRow.className = 'tune-panel-title';
  const titleSpan = document.createElement('span');
  titleSpan.textContent = 'Tuning (Wave 1)';
  titleRow.appendChild(titleSpan);
  panel.appendChild(titleRow);
  const makeSlider = (labelTxt, min, max, step, initVal, fmt, onInput) => {
    const row = document.createElement('div');
    row.className = 'tune-row';
    const lbl = document.createElement('label');
    const nameSpan = document.createElement('span');
    nameSpan.textContent = labelTxt;
    const valSpan = document.createElement('span');
    valSpan.textContent = fmt(initVal);
    lbl.appendChild(nameSpan);
    lbl.appendChild(valSpan);
    const inp = document.createElement('input');
    inp.type = 'range';
    inp.min = String(min);
    inp.max = String(max);
    inp.step = String(step);
    inp.value = String(initVal);
    inp.addEventListener('input', () => {
      const v = parseFloat(inp.value);
      onInput(v);
      valSpan.textContent = fmt(v);
    });
    inp.addEventListener('change', () => {
      inp.blur();
      cv.focus({
        preventScroll: true
      });
    });
    row.appendChild(lbl);
    row.appendChild(inp);
    panel.appendChild(row);
    return {
      input: inp,
      val: valSpan
    };
  };
  const w0 = S ? wave() : WAVES[0];
  const flowGapCtrl = makeSlider('Flow gap', 0.5, 3.5, 0.05, w0.flowGap, v => v.toFixed(2) + 's', v => {
    const w = S ? wave() : WAVES[0];
    w.flowGap = v;
    if (S && S.waveQueue) {
      for (const ev of S.waveQueue) {
        if (ev.delayType === 'flow') ev.delay = v;
      }
    }
  });
  const burstGapCtrl = makeSlider('Burst gap', 0.3, 2.5, 0.05, w0.burstGap, v => v.toFixed(2) + 's', v => {
    const w = S ? wave() : WAVES[0];
    w.burstGap = v;
    if (S && S.waveQueue) {
      for (const ev of S.waveQueue) {
        if (ev.delayType === 'burst') ev.delay = v;
      }
      if (S.phase === 'burst') S.spawnTimer = Math.min(S.spawnTimer, v);
    }
  });
  const burstSizeCtrl = makeSlider('Burst size', 0, 6, 1, w0.burstSize, v => String(Math.round(v)), v => {
    const w = S ? wave() : WAVES[0];
    w.burstSize = Math.round(v);
    SLEIGHS[w.wave - 1] = w.flowCount + (w.speedUpCount || 0) + w.burstSize;
  });
  const breatheCtrl = makeSlider('Breathe', 1.0, 6.0, 0.2, w0.breathe, v => v.toFixed(1) + 's', v => {
    const w = S ? wave() : WAVES[0];
    w.breathe = v;
    TUNE.relaxTime = v;
  });
  const teeterCtrl = makeSlider('Teeter time', 0.8, 3.5, 0.05, w0.teeter, v => v.toFixed(2) + 's', v => {
    const w = S ? wave() : WAVES[0];
    w.teeter = v;
    TUNE.teeterTime = v;
    if (S && S.gifts) {
      for (const g of S.gifts) if (!g.tutGift) g.teeter = v;
    }
  });
  const speedCtrl = makeSlider('Elf speed', 50, 150, 5, TUNE.speedPct || 100, v => `${Math.round(v)}% (${TUNE.runSpeed}/${TUNE.climbSpeed} px/s)`, v => {
    TUNE.speedPct = Math.round(v);
    TUNE.runSpeed = Math.round((TUNE.baseRunSpeed || 1200) * (TUNE.speedPct / 100));
    TUNE.climbSpeed = Math.round((TUNE.baseClimbSpeed || 700) * (TUNE.speedPct / 100));
  });
  const relaxCtrl = makeSlider('Relax pause', 0.5, 4.0, 0.1, TUNE.relaxTime, v => v.toFixed(1) + 's', v => {
    TUNE.relaxTime = v;
    TUNE.sleighFlyTime = v;
  });
  const copyBtn = document.createElement('button');
  copyBtn.type = 'button';
  copyBtn.id = 'btnCopyTune';
  copyBtn.className = 'tune-copy-btn';
  copyBtn.textContent = 'Copy values';
  copyBtn.addEventListener('click', () => {
    const w = S ? wave() : WAVES[0];
    const summary = `Wave ${w.wave}: floors=${w.floors}, flowGap=${Number(w.flowGap).toFixed(2)}s, burstGap=${Number(w.burstGap).toFixed(2)}s, burstSize=${w.burstSize}, breathe=${Number(w.breathe).toFixed(1)}s, teeter=${Number(w.teeter).toFixed(2)}s, elfSpeed=${TUNE.speedPct || 100}% (${TUNE.runSpeed}/${TUNE.climbSpeed} px/s), relax=${Number(TUNE.relaxTime).toFixed(1)}s`;
    const finishCopy = () => {
      copyBtn.textContent = 'Copied!';
      setTimeout(() => {
        copyBtn.textContent = 'Copy values';
      }, 1400);
      copyBtn.blur();
      cv.focus({
        preventScroll: true
      });
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(summary).then(finishCopy).catch(() => {
        const ta = document.createElement('textarea');
        ta.value = summary;
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand('copy');
        } catch (_) {}
        ta.remove();
        finishCopy();
      });
    } else {
      const ta = document.createElement('textarea');
      ta.value = summary;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch (_) {}
      ta.remove();
      finishCopy();
    }
  });
  panel.appendChild(copyBtn);
  stg.appendChild(panel);
  tunePanelEl = panel;
  tuneControls = {
    title: titleSpan,
    flowGap: flowGapCtrl,
    burstGap: burstGapCtrl,
    burstSize: burstSizeCtrl,
    breathe: breatheCtrl,
    teeter: teeterCtrl,
    speed: speedCtrl,
    relax: relaxCtrl,
    copyBtn
  };
  syncTunePanel();
}
function selectElf(box, idx, focusBtn) {
  elfChoice = (idx + ELVES.length) % ELVES.length;
  const btns = box.querySelectorAll('.elf-card');
  btns.forEach((btn, j) => {
    const sel = j === elfChoice;
    btn.setAttribute('aria-checked', sel ? 'true' : 'false');
    btn.tabIndex = sel ? 0 : -1;
    if (sel && focusBtn) btn.focus();
  });
}
function buildElfPicker() {
  document.querySelectorAll('.elf-picker').forEach(box => {
    box.setAttribute('aria-label', "\u0D28\u0D3F\u0D19\u0D4D\u0D19\u0D33\u0D41\u0D1F\u0D46 \u0D0E\u0D7D\u0D2B\u0D3F\u0D28\u0D46 \u0D24\u0D3F\u0D30\u0D1E\u0D4D\u0D1E\u0D46\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D41\u0D15");
    if (box.querySelectorAll('.elf-card').length === ELVES.length) {
      selectElf(box, elfChoice, false);
      return;
    }
    box.innerHTML = '';
    ELVES.forEach((d, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'elf-card';
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', i === elfChoice ? 'true' : 'false');
      b.tabIndex = i === elfChoice ? 0 : -1;
      b.setAttribute('aria-label', ELF_LABELS[i] || 'Elf ' + (i + 1));
      b.innerHTML = '<img alt="" style="height:' + Math.round(d.front.h / 606 * 100) + '%;margin-top:auto" src="' + d.front.src + '">';
      b.style.display = 'flex';
      b.style.flexDirection = 'column';
      b.addEventListener('click', () => selectElf(box, i, true));
      b.addEventListener('keydown', ev => {
        if (ev.key === 'ArrowRight' || ev.key === 'ArrowDown') {
          ev.preventDefault();
          selectElf(box, i + 1, true);
        } else if (ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') {
          ev.preventDefault();
          selectElf(box, i - 1, true);
        } else if (ev.key === 'Enter') {
          ev.preventDefault();
          b.blur();
          start(shortcutWave || 0);
        }
      });
      box.appendChild(b);
    });
  });
}
function makeSnow() {
  return Array.from({
    length: 160
  }, (_, i) => {
    const isLarge = i % 3 === 0;
    const beltFront = i % 2 === 0;
    const baseR = 1.3 + i % 5 * 0.28;
    const bigR = isLarge ? 3.8 + i % 4 * 0.55 : baseR;
    const x = beltFront ? BUILD_X0 - 40 + Math.random() * (TEETER_X - BUILD_X0 + 120) : -260 + Math.random() * (W + 520);
    return {
      x,
      y: -80 + Math.random() * (H + 160),
      r: baseR,
      baseR,
      bigR,
      vy: 52 + baseR * 28 + Math.random() * 28,
      sw: 0.8 + Math.random() * 1.8,
      ph: Math.random() * 6.28,
      a: 0.52 + Math.random() * 0.44,
      crystal: false,
      large: isLarge,
      beltFront
    };
  });
}
function reportScore() {
  if (!S) return;
  sceneApi.score({
    score: S.score,
    level: Math.min(S.sleighsDone + 1, SLEIGHS.length),
    maxLevel: SLEIGHS.length
  });
}
function newGame() {
  if (!tunePanelEl) {
    TUNE.speedPct = 100;
    TUNE.runSpeed = TUNE.baseRunSpeed || 1200;
    TUNE.climbSpeed = TUNE.baseClimbSpeed || 700;
  }
  S = {
    mode: 'play',
    t: 0,
    uiT: 0,
    beltAnimT: 0,
    score: 0,
    combo: 0,
    sleighsDone: 0,
    inSleigh: 0,
    recycled: 0,
    waveRecycled: 0,
    recycleDrainFrom: 0,
    recycleDrainDur: 0,
    missed: 0,
    misfiled: 0,
    unlockedFloors: 2,
    waveStars: Array.from({
      length: SLEIGHS.length
    }, () => false),
    lastSleighStar: true,
    firstMissFlashed: false,
    phase: 'flow',
    relaxT: 0,
    sleighFlyT: 0,
    sleighFlyDur: 1.8,
    sleighFlyGifts: 0,
    breatheCueT: 0,
    breatheCueDur: 3.0,
    breatheSlowT: 0,
    breatheArmed: false,
    sleighTimer: 0,
    waveQueue: [],
    spawnTimer: 1.0,
    lastBelt: -1,
    lastCat: 0,
    gifts: [],
    fx: [],
    nextId: 1,
    recent: [],
    shake: 0,
    catchFlash: 0,
    machFlash: [0, 0, 0, 0, 0],
    machOk: [false, false, false, false, false],
    snow: makeSnow(),
    snowAmt: 0,
    snowDepth: 0,
    gustT: 0,
    gustX: 0,
    gustWarnT: 0,
    gustWarnBelts: [],
    gustBelts: null,
    gustMul: GUST.beltMul,
    hint: 0,
    floorPulse: [0, 0, 0, 0, 0],
    beltPulse: [0, 0, 0, 0, 0],
    binPulse: 0,
    binShake: 0,
    binPops: [],
    catDual: [false, false, false, false, false],
    catPop: [0, 0, 0, 0, 0],
    revealT: 0,
    revealed: false,
    carryCap: 2,
    actionEdge: false,
    actionHeld: false,
    actionBuf: 0,
    skin: SKIN_TONES[Math.floor(Math.random() * SKIN_TONES.length)],
    elf: {
      x: DROP_CX,
      y: GROUND_Y,
      floor: 0,
      climbing: false,
      climbTo: null,
      climbPause: 0,
      facing: 1,
      carrying: null,
      bag: [],
      bob: 0
    },
    liveSpeed: 0,
    inputMode: activeInputMode,
    tuneMode: !!tunePanelEl,
    cmd: null,
    queue: null,
    keys: {},
    beltIdleAfterGiftFloor: -1,
    firstSnowballShown: false,
    snowballBoxUp: false,
    snowballBoxLockT: 0,
    snowballHitT: 0,
    snowballShedAcc: 0,
    snowballSchedule: [],
    takeoff: 0,
    hitchT: 0,
    stars: 0,
    won: false,
    tut: 0,
    tutBoxUp: false,
    tutTimer: 0,
    sky: Array.from({
      length: 40
    }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.4 + 0.5,
      a: Math.random() * 0.5 + 0.2,
      s: Math.random() * 2 + 1
    }))
  };
  reportScore();
}
const syncCarry = () => {
  if (S && S.elf) S.elf.carrying = S.elf.bag[0] || null;
};
const wave = () => WAVES[Math.min(S.sleighsDone, WAVES.length - 1)];
const activeFloors = () => S && S.tut ? 2 : S && S.unlockedFloors || wave().floors || 2;
const teeterLen = g => {
  if (g && g.tutWatch) return g.teeter || 0.45;
  if (S && S.tut || g && g.tutGift) return 1e9;
  const baseTeeter = g && g.teeter || wave().teeter || TUNE.teeterTime;
  return baseTeeter * inputTimeMul();
};
const sleighTarget = () => SLEIGHS[Math.min(S.sleighsDone, SLEIGHS.length - 1)];
const gustFront = () => -160 + (W + 320) * Math.min(1, (GUST.dur - S.gustT) / GUST.front);
function snowTarget() {
  let a = 0;
  for (const s of SNOW) if (S.sleighsDone >= s.at) a = s.fall;
  return a;
}
function pickCategory(recentArr = null, nFloorsOverride = 0) {
  const nFloors = nFloorsOverride || activeFloors();
  const w = Array.from({
    length: nFloors
  }, () => 1);
  const h = recentArr || S.recent,
    n = h.length;
  for (let i = 0; i < w.length; i++) {
    if (n >= 2 && h[n - 1] === i && h[n - 2] === i) w[i] *= 0.10;else if (n >= 1 && h[n - 1] === i) w[i] *= 0.45;
  }
  let tot = 0;
  for (const v of w) tot += v;
  let r = Math.random() * tot;
  for (let i = 0; i < w.length; i++) {
    r -= w[i];
    if (r <= 0) return i;
  }
  return 0;
}
function simTravelTime(f1, x1, f2, x2) {
  const runSpd = TUNE.runSpeed || 1200;
  const climbSpd = TUNE.climbSpeed || 700;
  if (f1 === f2) return Math.abs(x2 - x1) / runSpd;
  return (Math.abs(LADDER_CX - x1) + Math.abs(x2 - LADDER_CX)) / runSpd + Math.abs(f2 - f1) * FLOOR_H / climbSpd;
}
function verifyWaveSolvable(q, teeter, carryCap, startFloor, startX, timeMul = 1.0) {
  const humanPerGift = TUNE.humanTimePerGift !== undefined ? TUNE.humanTimePerGift : 0.60;
  const reactTap = humanPerGift / 2;
  const beltSpd = TUNE.beltSpeed || 38;
  const mode = timeMul > 1.01 ? 'mouse' : 'touch';
  const gifts = [];
  let t = 0;
  for (const ev of q) {
    t += effEventDelay(ev, mode);
    if (ev.action === 'gift') {
      const spd = ev.gusted ? beltSpd * (ev.gustMul || GUST.beltMul) : beltSpd;
      const startXPos = ev.startX !== undefined ? ev.startX : -26;
      const tTeeter = t + Math.max(0, (TEETER_X - startXPos) / spd);
      const tReady = tTeeter;
      gifts.push({
        belt: ev.belt,
        cat: ev.cat,
        tSpawn: t,
        tReady,
        tTeeter,
        tDeadline: tTeeter + teeter * timeMul
      });
    }
  }
  const n = gifts.length;
  if (!n) return 1;
  const CATCH_X = TAP_SPLIT + 16;
  const DROP_X = CHUTE_BX - 12;
  const levels = Array.from({
    length: 2 * n + 1
  }, () => new Map());
  levels[0].set(`0||${startFloor}|2`, {
    mask: 0n,
    bag: [],
    floor: startFloor,
    x: startX,
    t: 0,
    tapT: 0,
    minSlack: Infinity
  });
  for (let prog = 0; prog < 2 * n; prog++) {
    for (const st of levels[prog].values()) {
      let firstUncaught = -1;
      for (let gi = 0; gi < n; gi++) {
        if (!(st.mask & 1n << BigInt(gi))) {
          firstUncaught = gi;
          break;
        }
      }
      if (firstUncaught >= 0 && gifts[firstUncaught].tDeadline < st.t) continue;
      if (st.bag.length > 0) {
        const tried = new Set();
        for (const cat of st.bag) {
          if (tried.has(cat)) continue;
          tried.add(cat);
          const nextTapT = st.tapT + reactTap;
          const departT = Math.max(st.t, nextTapT - reactTap * 2);
          const nextT = Math.max(nextTapT, departT + simTravelTime(st.floor, st.x, cat, DROP_X));
          if (firstUncaught >= 0 && gifts[firstUncaught].tDeadline < nextT) continue;
          const nextBag = st.bag.filter(c => c !== cat);
          const nextProg = prog + (st.bag.length - nextBag.length);
          const k = `${st.mask}|${nextBag.join(',')}|${cat}|1`;
          const map = levels[nextProg];
          const prev = map.get(k);
          if (!prev || nextT < prev.t - 1e-5 || Math.abs(nextT - prev.t) <= 1e-5 && st.minSlack > prev.minSlack) {
            map.set(k, {
              mask: st.mask,
              bag: nextBag,
              floor: cat,
              x: DROP_X,
              t: nextT,
              tapT: nextTapT,
              minSlack: st.minSlack
            });
          }
        }
      }
      if (st.bag.length < carryCap && firstUncaught >= 0) {
        const winEnd = Math.min(n, firstUncaught + 4);
        for (let gi = firstUncaught; gi < winEnd; gi++) {
          const bit = 1n << BigInt(gi);
          if (st.mask & bit) continue;
          const g = gifts[gi];
          const nextTapT = Math.max(st.tapT, g.tSpawn) + reactTap;
          const departT = Math.max(st.t, nextTapT - reactTap * 2);
          const arriveT = Math.max(nextTapT, departT + simTravelTime(st.floor, st.x, g.belt, CATCH_X));
          const catchT = Math.max(arriveT, g.tReady);
          const slack = g.tDeadline - catchT;
          if (slack < humanPerGift) continue;
          let expiredEarlier = false;
          for (let ei = firstUncaught; ei < n; ei++) {
            if (ei === gi || st.mask & 1n << BigInt(ei)) continue;
            if (gifts[ei].tDeadline < catchT) {
              expiredEarlier = true;
              break;
            }
          }
          if (expiredEarlier) continue;
          const nextSlack = Math.min(st.minSlack, slack);
          const nextMask = st.mask | bit;
          const nextBag = st.bag.concat([g.cat]).sort((a, b) => a - b);
          const k = `${nextMask}|${nextBag.join(',')}|${g.belt}|0`;
          const map = levels[prog + 1];
          const prev = map.get(k);
          if (!prev || catchT < prev.t - 1e-5 || Math.abs(catchT - prev.t) <= 1e-5 && nextSlack > prev.minSlack) {
            map.set(k, {
              mask: nextMask,
              bag: nextBag,
              floor: g.belt,
              x: CATCH_X,
              t: catchT,
              tapT: nextTapT,
              minSlack: nextSlack
            });
          }
        }
      }
    }
  }
  let bestSlack = -1;
  for (const st of levels[2 * n].values()) {
    if (st.minSlack > bestSlack) bestSlack = st.minSlack;
  }
  return bestSlack;
}
const BELT_CAP_BY_WAVE = [4, 5, 5, 6, 6, 5, 5, 5];
const BUILD_UP_DUR = 8.0;
const BREATHER_DUR = 2.0;
function beltCapForWave(waveIdx = S ? S.sleighsDone : 0) {
  return BELT_CAP_BY_WAVE[Math.max(0, Math.min(BELT_CAP_BY_WAVE.length - 1, waveIdx))];
}
function shuffleBag(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}
function refillFloorBag(sp, anchorFloor = -1, forbidFloor = -1) {
  const n = sp.curFloors;
  const bag = [];
  for (let f = 0; f < n; f++) bag.push(f);
  if (sp.waveIdx <= 1 && anchorFloor >= 0 && anchorFloor < n && anchorFloor !== forbidFloor) {
    bag.push(anchorFloor);
  }
  shuffleBag(bag);
  if (sp.maxFloorRun < 2 && sp.lastFloor >= 0 && sp.lastFloor < n && sp.floorRunLen === 1) {
    const idx = bag.indexOf(sp.lastFloor);
    if (idx > 0) {
      bag.splice(idx, 1);
      bag.unshift(sp.lastFloor);
    }
  }
  sp.floorBag = bag;
}
function drawFloorFromBag(sp, anchorFloor = -1, avoidFloor = -1, preferDist = -1) {
  const n = sp.curFloors;
  sp.floorBag = sp.floorBag.filter(f => f < n);
  const forbidRepeat = sp.floorRunLen >= 2 ? sp.lastFloor : -1;
  if (!sp.floorBag.length) {
    refillFloorBag(sp, anchorFloor, forbidRepeat);
  }
  const maxDist = preferDist >= 0 ? preferDist : sp.waveIdx <= 1 ? 1 : -1;
  let chosenIdx = -1;
  if (maxDist >= 0 && anchorFloor >= 0) {
    for (let i = 0; i < sp.floorBag.length; i++) {
      const f = sp.floorBag[i];
      if (f !== forbidRepeat && f !== avoidFloor && Math.abs(f - anchorFloor) <= maxDist) {
        chosenIdx = i;
        break;
      }
    }
  }
  if (chosenIdx < 0) {
    for (let i = 0; i < sp.floorBag.length; i++) {
      const f = sp.floorBag[i];
      if (f !== forbidRepeat && f !== avoidFloor) {
        chosenIdx = i;
        break;
      }
    }
  }
  let b;
  if (chosenIdx >= 0) {
    b = sp.floorBag.splice(chosenIdx, 1)[0];
  } else {
    const cands = [];
    for (let f = 0; f < n; f++) {
      if (f !== forbidRepeat && f !== avoidFloor) cands.push(f);
    }
    if (!cands.length) {
      for (let f = 0; f < n; f++) {
        if (f !== forbidRepeat) cands.push(f);
      }
    }
    b = cands.length ? cands[Math.floor(Math.random() * cands.length)] : 0;
  }
  if (b === sp.lastFloor) {
    sp.floorRunLen++;
  } else {
    sp.lastFloor = b;
    sp.floorRunLen = 1;
  }
  if (sp.floorRunLen > sp.maxFloorRun) sp.maxFloorRun = sp.floorRunLen;
  return b;
}
function refillCatBag(sp, beltFloor = -1, forbidCat = -1) {
  const n = sp.curFloors;
  const bag = [];
  for (let c = 0; c < n; c++) bag.push(c);
  const sameProb = sp.w.sameCatProb || 0;
  if (sp.lastCat >= 0 && sp.lastCat < n && sp.lastCat !== forbidCat && Math.random() < sameProb) {
    bag.push(sp.lastCat);
  } else if (sp.waveIdx <= 1 && beltFloor >= 0 && beltFloor < n && beltFloor !== forbidCat && Math.random() < sameProb) {
    bag.push(beltFloor);
  }
  shuffleBag(bag);
  sp.catBag = bag;
}
function drawCatFromBag(sp, beltFloor = -1, preferDist = -1) {
  const n = sp.curFloors;
  sp.catBag = sp.catBag.filter(c => c < n);
  const forbidRepeat = sp.catRunLen >= 2 ? sp.lastCat : -1;
  if (!sp.catBag.length) {
    refillCatBag(sp, beltFloor, forbidRepeat);
  }
  const maxDist = preferDist >= 0 ? preferDist : sp.waveIdx <= 1 ? 1 : -1;
  let chosenIdx = -1;
  if (sp.lastCat >= 0 && sp.lastCat < n && sp.lastCat !== forbidRepeat && Math.random() < (sp.w.sameCatProb || 0)) {
    const sameIdx = sp.catBag.indexOf(sp.lastCat);
    if (sameIdx >= 0 && (maxDist < 0 || Math.abs(sp.lastCat - beltFloor) <= maxDist)) {
      chosenIdx = sameIdx;
    }
  }
  if (chosenIdx < 0 && maxDist >= 0 && beltFloor >= 0) {
    for (let i = 0; i < sp.catBag.length; i++) {
      const c = sp.catBag[i];
      if (c !== forbidRepeat && Math.abs(c - beltFloor) <= maxDist) {
        chosenIdx = i;
        break;
      }
    }
  }
  if (chosenIdx < 0) {
    for (let i = 0; i < sp.catBag.length; i++) {
      if (sp.catBag[i] !== forbidRepeat) {
        chosenIdx = i;
        break;
      }
    }
  }
  let c;
  if (chosenIdx >= 0) {
    c = sp.catBag.splice(chosenIdx, 1)[0];
  } else {
    const cands = [];
    for (let i = 0; i < n; i++) {
      if (i !== forbidRepeat) cands.push(i);
    }
    c = cands.length ? cands[Math.floor(Math.random() * cands.length)] : 0;
  }
  if (c === sp.lastCat) {
    sp.catRunLen++;
  } else {
    sp.lastCat = c;
    sp.catRunLen = 1;
  }
  return c;
}
function spawnerIntervalAt(sp, t = sp.clock) {
  const u = Math.min(1, Math.max(0, t / sp.curveHorizon));
  return sp.startGap + (sp.endGap - sp.startGap) * u;
}
function checkSpawnerProgressiveFloor(sp) {
  if (!sp.w.progressiveFloors) return 0;
  const match = sp.w.progressiveFloors.find(p => p.atGift === sp.giftsSpawned);
  if (match && match.floors > sp.curFloors) {
    sp.curFloors = match.floors;
    return match.floors;
  }
  return 0;
}
function createWaveSpawner(waveIdx, startFloor = 0) {
  const w = WAVES[Math.min(waveIdx, WAVES.length - 1)];
  const target = SLEIGHS[Math.min(waveIdx, SLEIGHS.length - 1)];
  const startGap = w.flowGap;
  const endGap = w.burstGap || w.speedUpGap || w.flowGap;
  const avgGap = (startGap + endGap) * 0.5;
  const curFloors = w.startFloors || w.floors || 2;
  const wantSnowballs = w.snowballs || 0;
  const snowballSlots = [];
  if (wantSnowballs === 1) {
    snowballSlots.push({
      cycle: 0,
      buildT: 3.0
    });
  } else if (wantSnowballs === 2) {
    snowballSlots.push({
      cycle: 0,
      buildT: 2.8
    }, {
      cycle: 0,
      buildT: 5.6
    });
  } else if (wantSnowballs === 3) {
    snowballSlots.push({
      cycle: 0,
      buildT: 2.6
    }, {
      cycle: 0,
      buildT: 5.4
    }, {
      cycle: 1,
      buildT: 2.8
    });
  } else if (wantSnowballs >= 4) {
    snowballSlots.push({
      cycle: 0,
      buildT: 2.4
    }, {
      cycle: 0,
      buildT: 5.2
    }, {
      cycle: 1,
      buildT: 2.4
    }, {
      cycle: 1,
      buildT: 5.2
    });
  }
  return {
    waveIdx,
    w,
    target,
    startGap,
    endGap,
    curveHorizon: Math.max(8, target * avgGap),
    beltCap: beltCapForWave(waveIdx),
    peakSize: w.peakSize || (waveIdx >= 4 ? 4 : 3),
    curFloors,
    floorBag: [],
    catBag: [],
    lastFloor: -1,
    floorRunLen: 0,
    maxFloorRun: 0,
    lastCat: Math.max(0, Math.min(curFloors - 1, startFloor)),
    catRunLen: 0,
    clock: 0,
    nomClock: 0,
    cycleStartClock: 0.10,
    stage: 'preseed',
    cycleIdx: 0,
    cycleBuildT: 0,
    peakRemaining: 0,
    pairDoneInCycle: false,
    pairsSpawned: 0,
    gustsSpawned: 0,
    snowballsSpawned: 0,
    snowballSlots,
    lastSnowballBelt: -1,
    beltLastWasSnowball: [false, false, false, false, false],
    pendingAfterSnowballBelt: -1,
    peakTimes: [],
    giftsSpawned: 0,
    pendingJitter: 0,
    postBreatherHold: 0,
    heldTime: 0
  };
}
function generateNextSpawnerEvents(sp, missesSoFar = 0) {
  const events = [];
  const w = sp.w;
  const goalGifts = sp.target + missesSoFar;
  if (sp.stage === 'preseed') {
    const preN = sp.waveIdx === 0 ? 1 : 2;
    const prePositions = preN === 1 ? [78] : [88, 32];
    for (let i = 0; i < preN; i++) {
      const unlocked = checkSpawnerProgressiveFloor(sp);
      const avoidF = i === 1 && events.length ? events[0].belt : -1;
      const b = unlocked ? unlocked - 1 : drawFloorFromBag(sp, sp.lastCat, avoidF);
      const c = drawCatFromBag(sp, b);
      const delay = i === 0 ? 0.04 : 0.06;
      sp.clock += delay;
      sp.nomClock += delay;
      sp.giftsSpawned++;
      events.push({
        delay,
        delayType: 'init',
        phase: 'flow',
        action: 'gift',
        belt: b,
        cat: c,
        startX: prePositions[i],
        unlockFloor: unlocked,
        gusted: false
      });
    }
    sp.stage = 'buildup';
    sp.cycleBuildT = 0;
    sp.cycleStartClock = sp.nomClock;
    sp.pairDoneInCycle = false;
    return events;
  }
  if (sp.giftsSpawned >= goalGifts && sp.stage !== 'peak') {
    const extraHold = sp.postBreatherHold || 0;
    sp.postBreatherHold = 0;
    const delay = sp.endGap + extraHold;
    const unlocked = checkSpawnerProgressiveFloor(sp);
    const forcedBelt = !unlocked && sp.pendingAfterSnowballBelt >= 0 && sp.pendingAfterSnowballBelt < sp.curFloors ? sp.pendingAfterSnowballBelt : -1;
    if (forcedBelt >= 0) sp.pendingAfterSnowballBelt = -1;
    const b = unlocked ? unlocked - 1 : forcedBelt >= 0 ? forcedBelt : drawFloorFromBag(sp, sp.lastCat, -1, 1);
    sp.beltLastWasSnowball[b] = false;
    const c = drawCatFromBag(sp, b, 1);
    sp.clock += delay;
    sp.nomClock += delay;
    sp.giftsSpawned++;
    events.push({
      delay,
      delayType: 'flow',
      phase: 'flow',
      action: 'gift',
      belt: b,
      cat: c,
      startX: -26,
      unlockFloor: unlocked,
      gusted: false
    });
    return events;
  }
  if (sp.stage === 'peak') {
    const baseGap = spawnerIntervalAt(sp, sp.cycleStartClock + BUILD_UP_DUR);
    const peakGap = Number((baseGap * 0.5).toFixed(3));
    const isPeakStart = sp.peakRemaining === sp.peakSize;
    const unlocked = checkSpawnerProgressiveFloor(sp);
    const forcedBelt = !unlocked && sp.pendingAfterSnowballBelt >= 0 && sp.pendingAfterSnowballBelt < sp.curFloors ? sp.pendingAfterSnowballBelt : -1;
    if (forcedBelt >= 0) sp.pendingAfterSnowballBelt = -1;
    const b = unlocked ? unlocked - 1 : forcedBelt >= 0 ? forcedBelt : drawFloorFromBag(sp, sp.lastCat, -1, 1);
    sp.beltLastWasSnowball[b] = false;
    const c = drawCatFromBag(sp, b, 1);
    sp.clock += peakGap;
    sp.nomClock += peakGap;
    sp.giftsSpawned++;
    sp.peakRemaining--;
    events.push({
      delay: peakGap,
      delayType: 'burst',
      phase: 'burst',
      action: 'gift',
      belt: b,
      cat: c,
      startX: -26,
      unlockFloor: unlocked,
      gusted: false,
      isPeakGift: true,
      isPeakStart,
      peakClock: isPeakStart ? Number((sp.nomClock - peakGap).toFixed(2)) : 0
    });
    if (sp.peakRemaining <= 0) {
      sp.stage = 'buildup';
      sp.cycleIdx++;
      sp.cycleBuildT = 0;
      sp.pairDoneInCycle = false;
      sp.pendingJitter = 0;
      sp.postBreatherHold = BREATHER_DUR;
      sp.cycleStartClock = sp.nomClock + BREATHER_DUR;
    }
    return events;
  }
  const extraHold = sp.postBreatherHold || 0;
  sp.postBreatherHold = 0;
  if (extraHold > 0) {
    sp.nomClock += extraHold;
  }
  const nomBuildT = sp.nomClock - sp.cycleStartClock;
  const baseGap = spawnerIntervalAt(sp, sp.nomClock);
  const remBuild = sp.cycleStartClock + BUILD_UP_DUR - sp.nomClock;
  const nearGoal = sp.giftsSpawned >= goalGifts - 3 ? 1 : -1;
  const nextSlot = sp.snowballSlots[0] || null;
  const urgentSnowball = Boolean(nextSlot && goalGifts - sp.giftsSpawned <= sp.snowballSlots.length * 2 + 1);
  const slotDueNow = Boolean(nextSlot && sp.pendingAfterSnowballBelt < 0 && sp.giftsSpawned + 2 <= goalGifts && (urgentSnowball || sp.cycleIdx > nextSlot.cycle || sp.cycleIdx === nextSlot.cycle && nomBuildT >= nextSlot.buildT));
  const canPair = !sp.pairDoneInCycle && sp.pendingAfterSnowballBelt < 0 && !slotDueNow && sp.pairsSpawned < (w.pairs || 0) && sp.curFloors >= 2 && sp.giftsSpawned + 2 < goalGifts && nomBuildT >= 1.5 && remBuild >= baseGap * 1.45;
  if (canPair) {
    sp.pairDoneInCycle = true;
    sp.pairsSpawned++;
    const useGust = sp.gustsSpawned < (w.gusts || 0);
    if (useGust) sp.gustsSpawned++;
    const unlocked1 = checkSpawnerProgressiveFloor(sp);
    const b1 = unlocked1 ? unlocked1 - 1 : drawFloorFromBag(sp, sp.lastCat, -1, 1);
    sp.beltLastWasSnowball[b1] = false;
    const c1 = drawCatFromBag(sp, b1, 1);
    const pairLag = useGust ? 0.24 : 0.22;
    const nomPairStep = Math.max(0.28 + pairLag, baseGap);
    const delay1 = Math.max(0.28, nomPairStep - pairLag - sp.pendingJitter) + extraHold;
    sp.pendingJitter = 0;
    sp.clock += delay1;
    sp.nomClock += nomPairStep - pairLag;
    sp.cycleBuildT = sp.nomClock - sp.cycleStartClock;
    sp.giftsSpawned++;
    const unlocked2 = checkSpawnerProgressiveFloor(sp);
    const b2 = unlocked2 ? unlocked2 - 1 : drawFloorFromBag(sp, c1, b1, 1);
    sp.beltLastWasSnowball[b2] = false;
    const c2 = sp.waveIdx <= 1 ? c1 : drawCatFromBag(sp, b2, 1);
    sp.clock += pairLag;
    sp.nomClock += pairLag;
    sp.cycleBuildT = sp.nomClock - sp.cycleStartClock;
    sp.giftsSpawned++;
    const mul = w.gustMul || GUST.beltMul || 1.95;
    const beltSpd = TUNE.beltSpeed || 115;
    const travelNormal = (TEETER_X - -26) / beltSpd;
    const gustStartX = useGust ? Math.min(-26, Math.round(TEETER_X - travelNormal * beltSpd * mul)) : -26;
    events.push({
      delay: delay1,
      delayType: 'flow',
      phase: 'flow',
      action: 'gift',
      belt: b1,
      cat: c1,
      startX: -26,
      unlockFloor: unlocked1,
      paired: true,
      gustLead: useGust,
      warnDur: useGust ? Math.max(GUST.warnTime, pairLag) : 0,
      warnBelts: useGust ? [b2, b1] : null,
      gusted: false
    });
    events.push({
      delay: pairLag,
      delayType: 'flow',
      phase: 'flow',
      action: 'gift',
      belt: b2,
      cat: c2,
      startX: gustStartX,
      unlockFloor: unlocked2,
      paired: true,
      isPairSecond: true,
      gusted: useGust,
      gustMul: useGust ? mul : 0,
      triggerGust: useGust,
      gustBelts: useGust ? [b2] : null
    });
    return events;
  }
  let nomStep;
  let stepGap;
  if (remBuild <= baseGap * 1.45 || sp.giftsSpawned + 1 === goalGifts) {
    nomStep = sp.giftsSpawned + 1 === goalGifts && remBuild > baseGap * 1.45 ? baseGap : remBuild;
    stepGap = nomStep - sp.pendingJitter;
    sp.pendingJitter = 0;
  } else if (sp.pendingJitter !== 0) {
    nomStep = baseGap;
    stepGap = baseGap - sp.pendingJitter;
    sp.pendingJitter = 0;
  } else if (remBuild >= baseGap * 2.85 && sp.giftsSpawned + 2 < goalGifts) {
    nomStep = baseGap;
    const jSec = (Math.random() * 0.12 - 0.06) * baseGap;
    sp.pendingJitter = jSec;
    stepGap = baseGap + jSec;
  } else {
    nomStep = baseGap;
    stepGap = baseGap;
  }
  const delay = stepGap + extraHold;
  const unlocked = checkSpawnerProgressiveFloor(sp);
  let b;
  if (unlocked) {
    b = unlocked - 1;
  } else if (sp.pendingAfterSnowballBelt >= 0 && sp.pendingAfterSnowballBelt < sp.curFloors) {
    b = sp.pendingAfterSnowballBelt;
    sp.pendingAfterSnowballBelt = -1;
    if (b === sp.lastFloor) sp.floorRunLen++;else {
      sp.lastFloor = b;
      sp.floorRunLen = 1;
    }
  } else if (slotDueNow) {
    const avoidBelt = sp.curFloors >= 2 ? sp.lastSnowballBelt : -1;
    b = drawFloorFromBag(sp, sp.lastCat, avoidBelt, nearGoal);
    if (sp.beltLastWasSnowball[b]) {
      for (let f = 0; f < sp.curFloors; f++) {
        if (!sp.beltLastWasSnowball[f]) {
          b = f;
          break;
        }
      }
    }
  } else {
    b = drawFloorFromBag(sp, sp.lastCat, -1, nearGoal);
  }
  sp.beltLastWasSnowball[b] = false;
  const c = drawCatFromBag(sp, b, nearGoal);
  sp.clock += delay;
  sp.nomClock += nomStep;
  sp.cycleBuildT = sp.nomClock - sp.cycleStartClock;
  sp.giftsSpawned++;
  const phase = sp.cycleBuildT >= BUILD_UP_DUR * 0.55 ? 'speedup' : 'flow';
  events.push({
    delay,
    delayType: phase,
    phase,
    action: 'gift',
    belt: b,
    cat: c,
    startX: -26,
    unlockFloor: unlocked,
    gusted: false
  });
  if (slotDueNow && !unlocked && !sp.beltLastWasSnowball[b] && sp.giftsSpawned < goalGifts) {
    sp.snowballSlots.shift();
    sp.snowballsSpawned++;
    sp.lastSnowballBelt = b;
    sp.beltLastWasSnowball[b] = true;
    sp.pendingAfterSnowballBelt = b;
    events.push({
      delay: 0,
      delayType: 'snowball',
      phase,
      action: 'snowball',
      belt: b
    });
  }
  if (sp.cycleBuildT >= BUILD_UP_DUR - 1e-4 && sp.giftsSpawned <= goalGifts) {
    sp.stage = 'peak';
    sp.peakRemaining = sp.peakSize;
  }
  return events;
}
function buildWaveQueue(waveIdx) {
  const w = WAVES[Math.min(waveIdx, WAVES.length - 1)];
  const maxFloors = w.floors || 2;
  const carryCap = 2;
  const startFloor = S && S.elf ? Math.min(maxFloors - 1, S.elf.floor) : 0;
  const startX = S && S.elf ? S.elf.x : DROP_CX;
  const checkSp = createWaveSpawner(waveIdx, startFloor);
  const checkQ = [];
  while (checkSp.giftsSpawned < checkSp.target) {
    const evs = generateNextSpawnerEvents(checkSp);
    for (const ev of evs) {
      checkQ.push(ev);
      if (checkSp.giftsSpawned >= checkSp.target && !ev.paired) break;
    }
  }
  const slackTouch = verifyWaveSolvable(checkQ, w.teeter, carryCap, startFloor, startX, 1.0);
  const slackMouse = verifyWaveSolvable(checkQ, w.teeter, carryCap, startFloor, startX, TUNE.mouseTimeMul || 1.15);
  if (S) {
    if (!S.waveSolvableReport) S.waveSolvableReport = [];
    S.waveSolvableReport[waveIdx] = {
      wave: waveIdx + 1,
      slackTouch: Number(slackTouch.toFixed(2)),
      slackMouse: Number(slackMouse.toFixed(2))
    };
  }
  const liveSp = createWaveSpawner(waveIdx, startFloor);
  const initialEvents = generateNextSpawnerEvents(liveSp);
  if (S) {
    S.spawner = liveSp;
    S.lastBelt = liveSp.lastFloor;
    S.lastCat = liveSp.lastCat;
  }
  return initialEvents;
}
function startWave(waveIdx) {
  show('btnSkipTut', false);
  S.sleighsDone = Math.max(0, Math.min(WAVES.length - 1, waveIdx));
  S.inSleigh = 0;
  S.recycled = 0;
  S.waveRecycled = 0;
  S.recycleDrainFrom = 0;
  S.recycleDrainDur = 0;
  S.binPops = [];
  S.sleighTimer = 0;
  S.phase = 'flow';
  S.relaxT = 0;
  S.breatheCueT = 0;
  S.breatheSlowT = 0;
  S.breatheArmed = false;
  S.gustWarnT = 0;
  S.gustWarnBelts = [];
  S.gustBelts = null;
  const w = wave();
  S.gustMul = w.gustMul || GUST.beltMul;
  const waveNum = S.sleighsDone + 1;
  const startFloors = w.startFloors || w.floors || 2;
  S.unlockedFloors = startFloors;
  if (waveNum >= TUNE.dualToysFromWave && !S.revealed) {
    S.revealed = true;
    for (let i = 0; i < 5; i++) {
      S.catDual[i] = true;
      S.catPop[i] = 2.6;
      if (i < startFloors) puff(CHUTE_BX + 56, chuteY(i), CATS[i].color, 12);
    }
  }
  S.carryCap = 2;
  S.snowAmt = snowTarget();
  if (waveNum >= TUNE.hurryMusicFromWave) {
    sceneApi.play('game_hurry_up');
    say("\u0D05\u0D35\u0D38\u0D3E\u0D28 \u0D38\u0D4D\u0D32\u0D46\u0D21\u0D4D\u200C\u0D1C\u0D4D. \u0D05\u0D35\u0D3F\u0D1F\u0D46 \u0D15\u0D28\u0D24\u0D4D\u0D24 \u0D2E\u0D1E\u0D4D\u0D1E\u0D41\u0D35\u0D40\u0D34\u0D4D\u0D1A\u0D2F\u0D41\u0D23\u0D4D\u0D1F\u0D4D.");
  }
  S.waveQueue = buildWaveQueue(S.sleighsDone);
  S.gifts = [];
  S.snowballSchedule = [];
  S.beltLastWasSnowball = [false, false, false, false, false];
  S.snowHit = null;
  S.snowballHitT = 0;
  S.snowballShedAcc = 0;
  S.spawnTimer = S.waveQueue.length ? effEventDelay(S.waveQueue[0]) : 0.04;
  if (!S.tut && !S.firstSnowballShown && (w.snowballs || 0) > 0) {
    S.firstSnowballShown = true;
    S.snowballBoxUp = true;
    S.snowballBoxLockT = 1.0;
    S.cmd = null;
    S.queue = null;
    S.actionEdge = false;
    S.actionBuf = 0;
    S.actionHeld = false;
    clearKeys();
  }
  syncTunePanel();
  reportScore();
}
function nextBeltEdgeItem(floor) {
  if (!S || !S.gifts) return null;
  let best = null;
  for (const g of S.gifts) {
    if (g.belt === floor && (g.state === 'belt' || g.state === 'teeter')) {
      if (!best || g.x > best.x) best = g;
    }
  }
  return best;
}
function frontSnowballAtEdge(floor) {
  const front = nextBeltEdgeItem(floor);
  if (!front || !front.isSnowball) return null;
  if (front.state === 'teeter' || front.state === 'belt' && front.x >= TEETER_X - 36) {
    return front;
  }
  return null;
}
function activeCommittedSnowball() {
  if (!S || !S.cmd || S.cmd.type !== 'belt' || !S.cmd.commitSnowballId || !S.gifts) return null;
  return S.gifts.find(g => g.id === S.cmd.commitSnowballId && g.isSnowball && (g.state === 'belt' || g.state === 'teeter')) || null;
}
function clearSnowballTaps() {
  if (!S || !S.gifts) return;
  const keepId = S.cmd && S.cmd.commitSnowballId;
  for (const g of S.gifts) {
    if (g.isSnowball && g.id !== keepId) g.tappedByPlayer = false;
  }
}
const isTutBlockingBox = () => Boolean(S && S.tut === 1 && S.tutBoxUp);
function tryGrabBeltSnowball(forgiving = false) {
  if (!S || S.mode !== 'play' || isTutBlockingBox() || S.snowballBoxUp) return false;
  const e = S.elf;
  if (e.climbing) return false;
  const maxX = forgiving ? LADDER_CX + 16 : TAP_SPLIT + 16;
  if (e.x < BUILD_X0 || e.x > maxX) return false;
  if (!forgiving && S.beltIdleAfterGiftFloor === e.floor) return false;
  const sb = frontSnowballAtEdge(e.floor);
  if (sb) return pickupSnowball(sb);
  return false;
}
function pickupSnowball(sb) {
  if (!S || !sb || !sb.isSnowball || sb.state === 'done') return false;
  const e = S.elf;
  if (e.x > TAP_SPLIT + 16) {
    e.x = DROP_X1;
  }
  sb.state = 'done';
  sb.tappedByPlayer = false;
  S.beltIdleAfterGiftFloor = -1;
  if (S.cmd && S.cmd.commitSnowballId === sb.id) {
    S.cmd.commitSnowballId = 0;
  }
  if (S.cmd && S.cmd.type === 'belt' && S.cmd.floor === sb.belt) {
    S.cmd = S.queue || null;
    S.queue = null;
  }
  const wasSnowman = S.snowballHitT > 0;
  S.snowballHitT = TUNE.snowballSlowTime || 2.5;
  S.snowballShedAcc = 0;
  S.actionBuf = 0;
  S.actionHeld = false;
  S.snowHit = {
    t0: S.uiT || 0,
    x: sb.x,
    y: sb.y - 6.5,
    again: wasSnowman,
    land: snowLandTime(Math.abs(e.x - sb.x))
  };
  sceneApi.play('pd_item_miss');
  syncTunePanel();
  return true;
}
function beltTailX(floor) {
  if (!S || !S.gifts) return Infinity;
  let minX = Infinity;
  for (const g of S.gifts) {
    if (g.belt === floor && (g.state === 'belt' || g.state === 'teeter')) {
      if (g.x < minX) minX = g.x;
    }
  }
  return minX;
}
function spawnSnowballOnBelt(belt, startX = -78) {
  const nFloors = activeFloors();
  const safeBelt = Math.max(0, Math.min(nFloors - 1, belt || 0));
  if (!S.beltLastWasSnowball) S.beltLastWasSnowball = [false, false, false, false, false];
  if (S.beltLastWasSnowball[safeBelt]) return null;
  const tailX = beltTailX(safeBelt);
  const spawnX = tailX < Infinity ? Math.min(startX, tailX - 56) : startX;
  const g = {
    id: S.nextId++,
    cat: 0,
    v: 0,
    belt: safeBelt,
    state: 'belt',
    isSnowball: true,
    tappedByPlayer: false,
    x: spawnX,
    y: beltY(safeBelt) - GIFT_R,
    timer: 0,
    teeter: wave().teeter,
    wrapped: false,
    tilt: 0,
    spin: 0,
    gusted: false,
    path: null,
    seg: 0,
    p: 0,
    speed: 0,
    dropFloor: -1,
    ductFloor: -1
  };
  S.beltLastWasSnowball[safeBelt] = true;
  S.gifts.push(g);
  return g;
}
function spawnGiftOnBelt(belt, startX = -30, teeterOverride = null, catOverride = null) {
  const nFloors = activeFloors();
  const safeBelt = Math.max(0, Math.min(nFloors - 1, belt));
  const tailX = beltTailX(safeBelt);
  const minTailGap = S.beltLastWasSnowball && S.beltLastWasSnowball[safeBelt] ? 56 : 52;
  const spawnX = tailX < Infinity ? Math.min(startX, tailX - minTailGap) : startX;
  if (!S.beltLastWasSnowball) S.beltLastWasSnowball = [false, false, false, false, false];
  S.beltLastWasSnowball[safeBelt] = false;
  const cat = catOverride !== null && catOverride !== undefined ? Math.max(0, Math.min(nFloors - 1, catOverride)) : pickCategory(null, nFloors);
  S.recent.push(cat);
  if (S.recent.length > 4) S.recent.shift();
  const v = S.revealed && Math.random() < 0.55 ? 1 : 0;
  const g = {
    id: S.nextId++,
    cat,
    v,
    belt: safeBelt,
    state: 'belt',
    x: spawnX,
    y: beltY(safeBelt) - GIFT_R,
    timer: 0,
    teeter: teeterOverride || wave().teeter,
    wrapped: false,
    tilt: 0,
    spin: 0,
    gusted: false,
    path: null,
    seg: 0,
    p: 0,
    speed: 0,
    dropFloor: -1,
    ductFloor: -1
  };
  S.gifts.push(g);
  return g;
}
function triggerGustNow(belts, mul) {
  const gustMul = mul || wave().gustMul || GUST.beltMul;
  S.gustWarnT = 0;
  S.gustT = GUST.dur;
  S.gustX = -220;
  S.gustMul = gustMul;
  S.gustBelts = belts ? belts.slice() : null;
  if (!reduceMotion) {
    const strength = Math.max(0.4, Math.min(1.3, (gustMul - 1.2) / 0.9));
    S.shake = Math.max(S.shake, 0.10 + 0.10 * strength);
  }
  say("\u0D05\u0D2F\u0D4D\u0D2F\u0D4B, \u0D0E\u0D28\u0D4D\u0D24\u0D4A\u0D30\u0D41 \u0D15\u0D4A\u0D1F\u0D41\u0D19\u0D4D\u0D15\u0D3E\u0D31\u0D4D\u0D31\u0D3E\u0D23\u0D4D \u0D2A\u0D41\u0D31\u0D24\u0D4D\u0D24\u0D4D!");
  for (const g of S.gifts) {
    if (g.state === 'belt' && (!belts || belts.includes(g.belt))) {
      g.gusted = true;
      if (!g.gustMul) g.gustMul = gustMul;
    }
  }
}
function processWaveQueue(dt) {
  if (S.tut) return;
  if (S.relaxT > 0) {
    S.relaxT = Math.max(0, S.relaxT - dt);
    if (S.recycleDrainFrom > 0 && S.recycleDrainDur > 0) {
      const k = Math.max(0, (S.relaxT - 0.35) / Math.max(0.5, S.recycleDrainDur - 0.35));
      S.recycled = Math.max(0, Math.ceil(S.recycleDrainFrom * k - 0.05));
    }
    if (S.relaxT <= 0) {
      startWave(S.sleighsDone);
    }
    return;
  }
  if (S.inSleigh >= sleighTarget()) return;
  if (!S.spawner) {
    S.spawner = createWaveSpawner(S.sleighsDone, S.elf ? S.elf.floor : 0);
  }
  const sp = S.spawner;
  if (!S.waveQueue.length) {
    const nextEvs = generateNextSpawnerEvents(sp, S.waveRecycled || 0);
    for (const ev of nextEvs) S.waveQueue.push(ev);
    S.lastBelt = sp.lastFloor;
    S.lastCat = sp.lastCat;
    if (S.waveQueue.length && S.spawnTimer <= 0) {
      S.spawnTimer = effEventDelay(S.waveQueue[0]);
    }
  }
  const beltCap = beltCapForWave(S.sleighsDone);
  S.spawnTimer -= dt;
  while (S.waveQueue.length && S.spawnTimer <= 0) {
    const nextAction = S.waveQueue[0].action;
    const onBelts = S.gifts.filter(g => !g.isSnowball && (g.state === 'belt' || g.state === 'teeter')).length;
    if (nextAction !== 'snowball' && onBelts >= beltCap) {
      S.spawnTimer = 0;
      break;
    }
    const ev = S.waveQueue.shift();
    if (ev.phase) S.phase = ev.phase;
    if (ev.unlockFloor && ev.unlockFloor > (S.unlockedFloors || 2)) {
      for (let f = S.unlockedFloors || 2; f < ev.unlockFloor; f++) {
        S.floorPulse[f] = 0.85;
        puff(CHUTE_CX, chuteY(f), CATS[f].color, 14);
      }
      S.unlockedFloors = ev.unlockFloor;
      syncTunePanel();
    }
    if (ev.action === 'gustWarn') {
      S.gustWarnT = ev.warnDur || GUST.warnTime;
      S.gustWarnBelts = ev.belts ? ev.belts.slice() : [0, 1, 2, 3, 4];
    } else if (ev.action === 'snowball') {
      spawnSnowballOnBelt(ev.belt, -78);
    } else if (ev.action === 'gift') {
      if (ev.isPeakStart) {
        sp.peakTimes.push(ev.peakClock);
      }
      const g = spawnGiftOnBelt(ev.belt, ev.startX !== undefined ? ev.startX : -30, null, ev.cat);
      if (ev.gustLead) {
        S.gustWarnT = ev.warnDur || GUST.warnTime;
        S.gustWarnBelts = ev.warnBelts ? ev.warnBelts.slice() : [ev.belt];
      }
      if (ev.gusted) {
        g.gusted = true;
        g.gustMul = ev.gustMul || wave().gustMul || GUST.beltMul;
      }
      if (ev.triggerGust) {
        triggerGustNow(ev.gustBelts || (S.gustWarnBelts.length ? S.gustWarnBelts : [ev.belt]), ev.gustMul);
      }
    }
    if (!S.waveQueue.length) {
      const nextEvs = generateNextSpawnerEvents(sp, S.waveRecycled || 0);
      for (const nextEv of nextEvs) S.waveQueue.push(nextEv);
      S.lastBelt = sp.lastFloor;
      S.lastCat = sp.lastCat;
    }
    if (S.waveQueue.length) {
      S.spawnTimer += effEventDelay(S.waveQueue[0]);
    } else {
      S.spawnTimer = 0;
    }
  }
}
function elfHeadingTargetGift() {
  if (!S || S.tut || !S.elf || S.elf.bag.length >= S.carryCap) return null;
  let targetFloor = -1;
  if (S.cmd && S.cmd.type === 'belt' && !S.cmd.commitSnowballId) {
    targetFloor = S.cmd.floor;
  } else if (S.queue && S.queue.type === 'belt') {
    targetFloor = S.queue.floor;
  } else if (S.elf.climbTo !== null && !S.keys.right) {
    targetFloor = S.elf.climbTo;
  } else if (!S.elf.climbing && S.keys.left && !S.keys.right) {
    targetFloor = S.elf.floor;
  }
  if (targetFloor < 0) return null;
  const cands = S.gifts.filter(g => !g.tutWatch && !g.isSnowball && g.belt === targetFloor && (g.state === 'teeter' || g.state === 'belt'));
  if (!cands.length) return null;
  cands.sort((a, b) => {
    const pa = a.state === 'teeter' ? 2 : 1;
    const pb = b.state === 'teeter' ? 2 : 1;
    if (pb !== pa) return pb - pa;
    return b.timer - a.timer || b.x - a.x;
  });
  return cands[0];
}
function recordGiftMiss(g) {
  if (g.missCounted) return;
  g.missCounted = true;
  breakCombo();
  sceneApi.play('pd_item_miss');
  if (g.tutWatch) {
    S.recycled = Math.min(TUNE.recycleLimit, (S.recycled || 0) + 1);
    triggerBinRecycleFeedback(true);
  } else {
    S.missed++;
    S.recycled++;
    S.waveRecycled = (S.waveRecycled || 0) + 1;
    triggerBinRecycleFeedback(false);
    checkLoss();
  }
}
function updateGifts(dt) {
  const pausedByBox = Boolean(S.tut === 1 && S.tutBoxUp || S.snowballBoxUp);
  const pausedBelts = S.relaxT > 0 || pausedByBox;
  const beltSpeedMul = S.breatheSlowT > 0 ? 0.35 : 1.0;
  const headedGift = elfHeadingTargetGift();
  const teetering = [];
  for (const g of S.gifts) {
    if (g.state === 'teeter' || g.state === 'fading' && !g.missCounted) {
      teetering[g.belt] = g;
    }
  }
  for (const g of S.gifts) {
    if (g.state === 'done') continue;
    switch (g.state) {
      case 'belt':
        {
          if (pausedBelts) break;
          const edgeItem = teetering[g.belt];
          const edgeGap = g.isSnowball || edgeItem && edgeItem.isSnowball ? 56 : 40;
          let limit = edgeItem ? TEETER_X - edgeGap : TEETER_X;
          for (const o of S.gifts) {
            if (o !== g && o.belt === g.belt && (o.state === 'belt' || o.state === 'teeter' || o.state === 'fading' && !o.missCounted) && o.x > g.x && o.x - g.x < 240) {
              const minSep = g.isSnowball || o.isSnowball ? 56 : 40;
              limit = Math.min(limit, o.x - minSep);
            }
          }
          if (g.isSnowball) {
            const inGustBelts = !S.gustBelts || S.gustBelts.includes(g.belt);
            const blown = g.gusted || S.gustT > 0 && inGustBelts && g.x < gustFront();
            if (blown) {
              g.gusted = true;
              if (!g.gustMul) g.gustMul = S.gustMul || wave().gustMul || GUST.beltMul;
            }
            const effGustMul = g.gustMul || S.gustMul || wave().gustMul || GUST.beltMul;
            const beltSpd = TUNE.beltSpeed || 49;
            const spd = beltSpd * (blown ? effGustMul : beltSpeedMul);
            const prevX = g.x;
            g.x = Math.min(g.x + spd * dt, limit);
            g.spin = (g.spin || 0) + Math.max(0, g.x - prevX) / (TUNE.snowballRadius || GIFT_R);
            if (g.tappedByPlayer) {
              const e = S.elf;
              if (!e.climbing && e.floor === g.belt && e.x <= TAP_SPLIT + 16 && g.x >= TEETER_X - 36) {
                pickupSnowball(g);
                break;
              }
              if (S.cmd && S.cmd.type === 'belt' && S.cmd.floor === g.belt && S.cmd.commitSnowballId === g.id) {
                if (!teetering[g.belt] && g.x >= TEETER_X - 0.5) {
                  g.x = TEETER_X;
                  g.state = 'teeter';
                  g.timer = 0;
                  teetering[g.belt] = g;
                }
                break;
              }
              g.tappedByPlayer = false;
            }
            if (!teetering[g.belt] && g.x >= TEETER_X - 0.5) {
              g.x = TEETER_X;
              g.state = 'teeter';
              g.timer = 0;
              teetering[g.belt] = g;
            }
            break;
          }
          const inGustBelts = !S.gustBelts || S.gustBelts.includes(g.belt);
          const blown = g.gusted || S.gustT > 0 && inGustBelts && g.x < gustFront();
          if (blown) {
            g.gusted = true;
            if (!g.gustMul) g.gustMul = S.gustMul || wave().gustMul || GUST.beltMul;
          }
          const effGustMul = g.gustMul || S.gustMul || wave().gustMul || GUST.beltMul;
          const strength = Math.max(0.45, Math.min(1.25, (effGustMul - 1.2) / 0.9));
          g.tilt = blown ? 0.10 + 0.08 * strength : 0;
          const beltSpd = S.tut || g.tutGift || g.tutWatch ? 49 : TUNE.beltSpeed || 115;
          g.x = Math.min(g.x + beltSpd * (blown ? effGustMul : beltSpeedMul) * dt, limit);
          if (!teetering[g.belt] && g.x >= TEETER_X - 0.5) {
            g.state = 'teeter';
            g.timer = 0;
            teetering[g.belt] = g;
          }
          break;
        }
      case 'teeter':
        {
          if (pausedBelts) break;
          g.timer += dt;
          const len = teeterLen(g);
          if (g.isSnowball && S.cmd && S.cmd.type === 'belt' && S.cmd.commitSnowballId === g.id) {
            g.timer = Math.min(g.timer, Math.max(0, len - 0.02));
          }
          const k = g.tutGift && len > 100 ? 0.65 : Math.min(g.timer / len, 1);
          g.teeterProg = g.tutGift && len > 100 ? 0 : k;
          if (reduceMotion || g.isSnowball) {
            g.tilt = 0;
          } else if (g.tutGift && len > 100) {
            g.tilt = Math.sin(g.timer * 4.5 * Math.PI) * 0.10;
          } else {
            const freq = (1.4 + 3.2 * k * k) * Math.PI * 2;
            g.wobblePhase = (g.wobblePhase || 0) + dt * freq;
            const amp = 0.09 + 0.35 * Math.pow(k, 1.35);
            g.tilt = Math.sin(g.wobblePhase) * amp;
          }
          if (!g.tutGift && g.timer >= len) {
            if (g.isSnowball) {
              puff(g.x, g.y - 6, '#FFFFFF', 14);
              puff(g.x, g.y - 6, '#BAE6FD', 10);
              g.state = 'done';
              g.tilt = 0;
            } else if (g === headedGift && (g.graceTimer || 0) < (TUNE.onMyWayGrace || 1.0)) {
              g.graceTimer = (g.graceTimer || 0) + dt;
            } else {
              g.state = 'fading';
              g.timer = 0;
              g.baseX = g.x;
              g.baseY = g.y;
              g.fadeDur = 0.34;
              g.fadeAlpha = 1;
              g.fadeScale = 1;
              g.puffDone = false;
              g.missCounted = false;
              g.tilt = 0;
            }
          }
          break;
        }
      case 'fading':
        {
          if (pausedByBox) break;
          g.timer += dt;
          const dur = g.fadeDur || 0.34;
          const u = Math.min(1, g.timer / dur);
          const toyCol = CATS[g.cat] ? CATS[g.cat].color : '#BAE6FD';
          g.x = g.baseX !== undefined ? g.baseX : g.x;
          g.y = g.baseY !== undefined ? g.baseY : g.y;
          g.tilt = 0;
          if (u < 0.38) {
            const s = u / 0.38;
            g.fadeScale = 1 + 0.28 * Math.sin(s * Math.PI * 0.5);
            g.fadeAlpha = 1;
          } else {
            if (!g.missCounted) {
              recordGiftMiss(g);
            }
            const s = (u - 0.38) / 0.62;
            g.fadeScale = Math.max(0, 1.28 * (1 - s * s));
            g.fadeAlpha = Math.max(0, 1 - Math.pow(s, 1.4));
            if (!g.puffDone && u >= 0.42) {
              g.puffDone = true;
              puff(g.x, g.y, '#FFFFFF', 8);
              puff(g.x, g.y, toyCol, 6);
            }
          }
          if (g.timer >= dur) {
            if (!g.missCounted) {
              recordGiftMiss(g);
            }
            g.state = 'done';
          }
          break;
        }
      case 'falling':
        {
          if (pausedByBox) break;
          g.timer += dt;
          const k = Math.min(1, g.timer / TUNE.fallTime);
          if (g.isSnowball) {
            g.spin = (g.spin || 0) + dt * 6;
            const y0 = beltY(g.belt) - GIFT_R,
              y1 = feetY(g.belt) - 10;
            g.x = TEETER_X + 20 * k;
            g.y = y0 + (y1 - y0) * k * k;
            if (g.timer >= TUNE.fallTime) {
              puff(g.x, feetY(g.belt) - 8, '#FFFFFF', 14);
              puff(g.x, feetY(g.belt) - 8, '#BAE6FD', 10);
              g.state = 'done';
            }
            break;
          }
          const y0 = beltY(g.belt) - GIFT_R,
            y1 = carryY(g.belt, elfChoice);
          g.x = TEETER_X + 16 * k;
          g.y = y0 + (y1 - y0) * k * k;
          if (g.timer >= TUNE.fallTime) {
            g.state = 'landed';
            g.y = feetY(g.belt) - 14;
            if (!g.tutWatch) S.missed++;
            breakCombo();
            sceneApi.play('pd_item_miss');
          }
          break;
        }
      case 'carried':
        {
          const e = S.elf;
          const idx = e.bag.indexOf(g);
          const side = idx === 1 ? -e.facing : e.facing;
          g.x = e.x + side * 18;
          g.y = e.y - elfCarryOff(elfChoice) + Math.sin(e.bob) * 2;
          const sn = snowState(S, reduceMotion);
          if (sn && sn.amount > 0) {
            const moving = e.bob !== 0 || e.climbing;
            const hop = moving ? -Math.abs(Math.sin(e.bob)) * 2 : 0;
            const spots = snowmanToySpots(snowmanHeight(elfChoice), moving, e.facing, e.bag.length);
            const spot = spots[Math.min(idx, spots.length - 1)] || {
              x: 0,
              y: -elfCarryOff(elfChoice)
            };
            g.x += (e.x + spot.x - g.x) * sn.amount;
            g.y += (e.y + hop + spot.y - g.y) * sn.amount;
          }
          break;
        }
      case 'landed':
        {
          if (pausedByBox) break;
          const slideSpeed = g.tutWatch ? 440 : 230;
          g.x += slideSpeed * dt;
          g.spin += dt * 5;
          if (g.x >= BUILD_X1 - 14) {
            g.state = 'toStation';
            g.spin = 0;
            g.ductFloor = g.belt;
            g.dropFloor = -1;
            pathTo(g, [{
              x: MACH_CX,
              y: chuteY(g.belt)
            }], g.tutWatch ? LINE_SPEED : LINE_SPEED * 0.85);
          }
          break;
        }
      default:
        if (!pausedByBox) updateTransit(g, dt);
    }
  }
  S.gifts = S.gifts.filter(g => g.state !== 'done');
}
function pathTo(g, pts, speed) {
  g.path = [{
    x: g.x,
    y: g.y
  }].concat(pts);
  g.seg = 0;
  g.p = 0;
  g.speed = speed;
}
function stepPath(g, dt) {
  let move = g.speed * dt;
  while (move > 0 && g.seg < g.path.length - 1) {
    const a = g.path[g.seg],
      b = g.path[g.seg + 1];
    const len = Math.hypot(b.x - a.x, b.y - a.y) || 0.001;
    const rem = len * (1 - g.p);
    if (move < rem) {
      g.p += move / len;
      move = 0;
    } else {
      move -= rem;
      g.seg++;
      g.p = 0;
    }
  }
  if (g.seg >= g.path.length - 1) {
    const last = g.path[g.path.length - 1];
    g.x = last.x;
    g.y = last.y;
    return true;
  }
  const a = g.path[g.seg],
    b = g.path[g.seg + 1];
  g.x = a.x + (b.x - a.x) * g.p;
  g.y = a.y + (b.y - a.y) * g.p;
  return false;
}
function triggerBinRecycleFeedback(isTutorial = false) {
  if (!S) return;
  if (isTutorial) {
    S.binPulse = 2.4;
    S.binShake = 0.85;
    if (!reduceMotion) S.shake = Math.max(S.shake, 0.24);
  } else if (!S.firstMissFlashed) {
    S.firstMissFlashed = true;
    S.binPulse = 2.4;
    S.binShake = 0.90;
    if (!reduceMotion) S.shake = Math.max(S.shake, 0.24);
  } else {
    S.binPulse = Math.max(S.binPulse || 0, 0.95);
    S.binShake = 0.55;
  }
  if (!S.binPops) S.binPops = [];
  S.binPops.push({
    x: BIN_X + (S.binPops.length % 2 === 0 ? 0 : S.binPops.length % 4 === 1 ? -14 : 14),
    y: BIN_Y - 26,
    age: 0,
    life: 0.95
  });
  puff(BIN_X, BIN_Y - 10, '#FF3333', 12);
}
function updateTransit(g, dt) {
  if (g.state === 'inBin') return;
  if (g.state === 'wrapping' || g.state === 'rejecting') {
    g.timer += dt;
    const hold = g.state === 'wrapping' ? 0.40 : 0.24;
    if (g.state === 'wrapping' && g.timer >= hold * 0.5) g.wrapped = true;
    if (g.timer >= hold) {
      const cy = chuteY(g.ductFloor);
      if (g.state === 'wrapping') {
        g.state = 'toSleigh';
        pathTo(g, [{
          x: WRAP_X,
          y: cy
        }, {
          x: WRAP_X,
          y: SLEIGH_Y - 52
        }, {
          x: SLEIGH_X - 20 + Math.random() * 40,
          y: SLEIGH_Y - 12
        }], LINE_SPEED);
      } else {
        g.state = 'toBin';
        pathTo(g, [{
          x: SPINE_X,
          y: BIN_Y - 30
        }, {
          x: BIN_X + (g.tutWatch ? 0 : Math.random() * 16 - 8),
          y: g.tutWatch ? BIN_Y - 11 : BIN_Y - 6
        }], LINE_SPEED);
      }
    }
    return;
  }
  if (g.state === 'toBin') g.spin += dt * 4;
  if (!stepPath(g, dt)) return;
  if (g.state === 'toStation') {
    const ok = g.dropFloor === g.cat;
    g.state = ok ? 'wrapping' : 'rejecting';
    g.timer = 0;
    S.machFlash[g.ductFloor] = 0.42;
    S.machOk[g.ductFloor] = ok;
  } else if (g.state === 'toSleigh') {
    g.state = 'done';
    landInSleigh(g);
  } else if (g.state === 'toBin') {
    if (g.tutWatch) {
      g.state = 'done';
      S.recycled = Math.min(TUNE.recycleLimit, (S.recycled || 0) + 1);
      sceneApi.play('pd_item_miss');
      triggerBinRecycleFeedback(true);
      return;
    }
    g.state = 'done';
    S.recycled++;
    S.waveRecycled = (S.waveRecycled || 0) + 1;
    triggerBinRecycleFeedback(false);
    checkLoss();
  }
}
function catchable(forgiving) {
  const e = S.elf;
  if (e.climbing || e.bag.length >= S.carryCap) return null;
  if (S.tut && S.tut !== 2) return null;
  const minX = BUILD_X0;
  const maxX = forgiving ? LADDER_CX + 16 : TAP_SPLIT + 16;
  if (e.x < minX || e.x > maxX) return null;
  const beltMinX = g => forgiving ? BUILD_X0 + 10 : g.gusted || g.tilt ? TEETER_X - 30 : TEETER_X - 20;
  const cands = S.gifts.filter(g => !g.tutWatch && !g.isSnowball && g.belt === e.floor && (!S.tut || g.tutGift) && (g.state === 'fading' && !g.missCounted || g.state === 'teeter' || g.state === 'falling' || g.state === 'belt' && g.x >= beltMinX(g) || g.state === 'landed' && (forgiving ? g.x <= BUILD_X1 - 24 : g.x <= TAP_SPLIT + 16 || Math.abs(g.x - e.x) <= 72)));
  if (!cands.length) return null;
  const prio = st => st === 'fading' ? 5 : st === 'falling' ? 4 : st === 'teeter' ? 3 : st === 'landed' ? 2 : 1;
  cands.sort((a, b) => prio(b.state) - prio(a.state) || b.timer - a.timer || b.x - a.x);
  return cands[0];
}
const atChute = () => !S.elf.climbing && S.elf.x >= LADDER_CX - 16;
function doAction(edge, manual) {
  if (!S || S.mode !== 'play') return;
  if (isTutBlockingBox() || S.snowballBoxUp) return;
  if (manual && S.tut === 2 && S.tutBoxUp) {
    S.tutBoxUp = false;
  }
  const e = S.elf;
  if (manual && edge && e.bag.length > 0 && atChute()) {
    if (e.x < CHUTE_BX - 18) {
      e.x = CHUTE_BX - 12;
      e.facing = 1;
    }
    if (releaseGift(false)) {
      S.actionBuf = 0;
      S.actionHeld = false;
    }
    return;
  }
  if (!S.tut && tryGrabBeltSnowball(manual)) {
    return;
  }
  if (e.bag.length >= S.carryCap) {
    if (edge && manual && !e.climbing && !S.keys.left) {
      if (!S.tut || S.tut === 2 && e.bag.some(item => item.cat === e.floor)) {
        S.cmd = {
          type: 'chute',
          floor: e.floor
        };
        S.queue = null;
        S.actionBuf = 0;
      }
    }
    return;
  }
  if (S.tut && S.tut !== 2) {
    return;
  }
  const g = catchable(manual);
  if (!g) {
    if (edge && manual && !e.climbing) {
      if (e.bag.length > 0 && e.x >= LADDER_CX - 16 && !S.keys.left) {
        if (!S.tut || S.tut === 2 && e.bag.some(item => item.cat === e.floor)) {
          S.cmd = {
            type: 'chute',
            floor: e.floor
          };
          S.queue = null;
          S.actionBuf = 0;
        }
      } else if (e.x > DROP_X1 + 24 && !S.keys.right) {
        if (!S.tut || S.gifts.some(item => item.tutGift && item.belt === e.floor && item.state !== 'carried')) {
          S.cmd = {
            type: 'belt',
            floor: e.floor
          };
          S.queue = null;
          S.actionBuf = 0;
        }
      }
    }
    return;
  }
  if (manual && (e.x < DROP_X0 || e.x > DROP_X1)) {
    e.x = Math.max(DROP_X0, Math.min(DROP_X1, e.x));
  }
  g.state = 'carried';
  g.tilt = 0;
  g.timer = 0;
  g.spin = 0;
  g.fadeScale = 1;
  g.fadeAlpha = 1;
  g.graceTimer = 0;
  e.bag.push(g);
  syncCarry();
  S.actionBuf = 0;
  S.actionHeld = false;
  sceneApi.play('pd_player_present_pickup');
  S.cmd = null;
  S.queue = null;
  S.beltIdleAfterGiftFloor = S.keys.left ? -1 : e.floor;
  clearSnowballTaps();
  S.catchFlash = 0.3;
  S.beltPulse[e.floor] = 0.5;
  puff(e.x, carryY(e.floor, elfChoice), '#FF7733', 10);
}
function releaseGift(onlyMatching = false) {
  const e = S.elf;
  if (!e.bag.length || e.climbing || e.x < LADDER_CX - 16) return false;
  if (S.tut && (S.tut !== 2 || !e.bag.some(item => item.cat === e.floor))) return false;
  const matching = e.bag.filter(item => item.cat === e.floor);
  if (onlyMatching && !matching.length) return false;
  const toDrop = matching.length ? matching : [e.bag[0]];
  for (let dIdx = 0; dIdx < toDrop.length; dIdx++) {
    const g = toDrop[dIdx];
    const bagIdx = e.bag.indexOf(g);
    if (bagIdx >= 0) e.bag.splice(bagIdx, 1);
    g.dropFloor = e.floor;
    g.ductFloor = e.floor;
    g.state = 'toStation';
    g.tilt = 0;
    g.spin = 0;
    const cy = chuteY(e.floor);
    const startX = Math.max(g.x, CHUTE_CX) - dIdx * 20;
    pathTo(g, [{
      x: startX,
      y: cy
    }, {
      x: MACH_CX,
      y: cy
    }], LINE_SPEED);
    if (e.floor === g.cat) {
      S.combo++;
      const m = Math.min(1 + Math.floor(S.combo / TUNE.comboStep), TUNE.comboMax);
      S.score += TUNE.basePoints * m;
      S.floorPulse[e.floor] = 0.5;
      puff(CHUTE_CX, chuteY(e.floor), CATS[e.floor].color, 10);
    } else {
      S.misfiled++;
      breakCombo();
      puff(CHUTE_CX, chuteY(e.floor), '#FF3333', 8);
    }
  }
  syncCarry();
  if (matching.length) {
    sceneApi.play('pd_player_present_pickup');
    reportScore();
  } else {
    sceneApi.play('pd_item_miss');
  }
  const hasBeltTutGift = S.gifts.some(item => item.tutGift && (item.state === 'belt' || item.state === 'teeter'));
  if (S.tut === 2 && e.bag.length === 0 && !hasBeltTutGift) {
    S.cmd = null;
    S.queue = null;
    clearKeys();
  }
  return true;
}
function autoDropAtChute() {
  const e = S.elf;
  if (e.climbing || !e.bag.length || e.x < CHUTE_BX - 12) return false;
  return releaseGift(true);
}
function landInSleigh(g) {
  if (S.mode !== 'play') return;
  if (g && g.tutGift) {
    S.inSleigh = Math.min(2, (S.inSleigh || 0) + 1);
    puff(SLEIGH_X, SLEIGH_Y - 18, '#FFE14D', 16);
    if (S.tut === 2 && S.inSleigh >= 2 && S.elf.bag.length === 0) {
      startTutMissDemo();
    }
    return;
  }
  S.inSleigh++;
  const prevTarget = sleighTarget();
  if (S.inSleigh < prevTarget) return;
  const earnedStar = (S.waveRecycled || 0) === 0;
  if (S.waveStars && S.sleighsDone < S.waveStars.length) {
    S.waveStars[S.sleighsDone] = earnedStar;
  }
  S.lastSleighStar = earnedStar;
  S.inSleigh = 0;
  S.sleighsDone++;
  S.score += TUNE.sleighBonus * S.sleighsDone + (earnedStar ? 150 : 0);
  reportScore();
  if (!reduceMotion) S.shake = 0.32;
  puff(SLEIGH_X, SLEIGH_Y - 18, '#FFE14D', 22);
  puff(SLEIGH_X, SLEIGH_Y - 18, '#32A658', 18);
  if (S.sleighsDone >= WAVES.length) {
    S.stars = S.waveStars ? S.waveStars.filter(Boolean).length : 0;
    say("\u0D05\u0D2D\u0D3F\u0D28\u0D28\u0D4D\u0D26\u0D28\u0D19\u0D4D\u0D19\u0D7E! \u0D0E\u0D32\u0D4D\u0D32\u0D3E \u0D38\u0D2E\u0D4D\u0D2E\u0D3E\u0D28\u0D19\u0D4D\u0D19\u0D33\u0D41\u0D02 \u0D2A\u0D4A\u0D24\u0D3F\u0D2F\u0D3E\u0D7B \u0D28\u0D3F\u0D19\u0D4D\u0D19\u0D7E \u0D38\u0D39\u0D3E\u0D2F\u0D3F\u0D1A\u0D4D\u0D1A\u0D41!");
    endRun(true);
  } else {
    sceneApi.play('pd_player_level_up');
    say(msgSleighAway(S.sleighsDone, SLEIGHS.length));
    const prevWave = WAVES[Math.max(0, S.sleighsDone - 1)] || WAVES[0];
    const pauseDur = prevWave.breathe || TUNE.relaxTime || 3.0;
    S.phase = 'relax';
    S.relaxT = pauseDur;
    S.breatheCueDur = pauseDur;
    S.breatheCueT = pauseDur;
    S.breatheSlowT = pauseDur;
    S.recycleDrainFrom = S.recycled || 0;
    S.recycleDrainDur = pauseDur;
    if (S.recycleDrainFrom > 0) {
      puff(BIN_X, BIN_Y - 12, '#38BDF8', 10);
    }
    S.sleighFlyDur = Math.min(pauseDur, TUNE.sleighFlyTime || 1.8);
    S.sleighFlyT = S.sleighFlyDur;
    S.sleighFlyGifts = prevTarget;
    S.waveQueue = [];
    S.gifts = [];
    S.elf.bag = [];
    S.cmd = null;
    S.queue = null;
    S.actionEdge = false;
    S.actionBuf = 0;
    S.actionHeld = false;
    clearKeys();
    syncCarry();
  }
}
function breakCombo() {
  S.combo = 0;
  if (!reduceMotion) S.shake = Math.max(S.shake, 0.14);
}
function checkLoss() {
  if (S.mode === 'play' && !S.tut && S.recycled >= TUNE.recycleLimit) endRun(false);
}
function elfSpeedMul() {
  return S && S.snowballHitT > 0 ? TUNE.snowballSlowMul || 0.5 : 1.0;
}
function moveX(e, tx, dt) {
  const spd = TUNE.runSpeed * elfSpeedMul();
  const d = tx - e.x,
    step = spd * dt;
  if (Math.abs(d) <= step) e.x = tx;else {
    e.x += Math.sign(d) * step;
    e.facing = Math.sign(d);
  }
  e.x = Math.max(ELF_MIN_X, Math.min(ELF_MAX_X, e.x));
  e.bob += dt * 15 * elfSpeedMul();
}
function stepTo(e, tf, tx, dt) {
  const spdMul = elfSpeedMul();
  const runSpd = TUNE.runSpeed * spdMul;
  const climbSpd = TUNE.climbSpeed * spdMul;
  let rem = dt;
  if (e.climbing || e.floor !== tf) {
    if (!e.climbing) {
      const dx = LADDER_CX - e.x;
      if (Math.abs(dx) > 4) {
        const needT = Math.abs(dx) / runSpd;
        if (rem < needT) {
          moveX(e, LADDER_CX, rem);
          return false;
        }
        moveX(e, LADDER_CX, needT);
        rem -= needT;
      }
      e.x = LADDER_CX;
      e.climbing = true;
    }
    const wantY = feetY(tf);
    const dy = wantY - e.y;
    const dir = dy < 0 ? -1 : 1;
    const needClimbT = Math.abs(dy) / climbSpd;
    if (rem < needClimbT) {
      e.x += (LADDER_CX - e.x) * Math.min(1, rem * 16);
      e.y += dir * climbSpd * rem;
      e.bob += rem * 14 * spdMul;
      return false;
    }
    e.x = LADDER_CX;
    e.y = wantY;
    e.floor = tf;
    e.climbing = false;
    e.bob = 0;
    rem -= needClimbT;
  }
  e.y = feetY(tf);
  if (Math.abs(e.x - tx) > 5) {
    if (rem > 0) moveX(e, tx, rem);
    if (Math.abs(e.x - tx) > 5) return false;
  }
  e.bob = 0;
  return true;
}
function updateElf(dt) {
  const e = S.elf;
  const prevX = e.x,
    prevY = e.y;
  const tutHasBeltGift = Boolean(S.tut === 2 && S.gifts.some(g => g.tutGift && (g.state === 'belt' || g.state === 'teeter')));
  if (S.snowballBoxUp || S.tut && (isTutBlockingBox() || S.tut !== 2 || e.bag.length === 0 && !tutHasBeltGift)) {
    clearKeys();
    if (!e.climbing && S.tut !== 3) {
      e.y = feetY(e.floor);
      e.bob = 0;
    }
    S.cmd = null;
    S.queue = null;
    S.liveSpeed = 0;
    return;
  }
  const spdMul = elfSpeedMul();
  const effRunSpd = TUNE.runSpeed * spdMul;
  const effClimbSpd = TUNE.climbSpeed * spdMul;
  const k = S.keys,
    maxF = activeFloors() - 1;
  e.climbPause = 0;
  let mx = 0,
    my = 0;
  if (k.left) mx--;
  if (k.right) mx++;
  if (k.up) my--;
  if (k.down) my++;
  if (S.beltIdleAfterGiftFloor >= 0) {
    if (e.climbing || e.floor !== S.beltIdleAfterGiftFloor || e.x > TAP_SPLIT + 16 || mx < 0) {
      S.beltIdleAfterGiftFloor = -1;
    }
  }
  if (mx <= 0 || e.climbing || e.x < CHUTE_BX - 12) {
    e.droppedOnRun = false;
  }
  const lockedSnowball = activeCommittedSnowball();
  if ((mx || my) && !lockedSnowball) {
    if (e.climbing && e.climbTo === null) {
      let near = S.cmd ? S.cmd.floor : e.floor,
        best = 1e9;
      if (!S.cmd) {
        for (let f = 0; f <= maxF; f++) {
          const d = Math.abs(e.y - feetY(f));
          if (d < best) {
            best = d;
            near = f;
          }
        }
      }
      e.climbTo = near;
    }
    S.cmd = null;
    S.queue = null;
    clearSnowballTaps();
  }
  if (!lockedSnowball && my && e.climbTo === null && !e.climbing) {
    const dir = my < 0 ? 1 : -1;
    const nextF = Math.max(0, Math.min(maxF, e.floor + dir));
    if (nextF !== e.floor) e.climbTo = nextF;
  }
  const finishUpdateElf = () => {
    if (dt > 0) {
      const dist = Math.hypot(e.x - prevX, e.y - prevY);
      S.liveSpeed = dist > 0.1 ? dist / dt : 0;
      if (S.snowballHitT > 0 && dist > 0.15 && S.relaxT <= 0) {
        const prevHit = S.snowballHitT;
        const moveDt = dist >= effClimbSpd * dt * 0.45 ? dt : Math.min(dt, dist / Math.max(1, effRunSpd));
        S.snowballHitT = Math.max(0, S.snowballHitT - moveDt);
        if (Math.floor(prevHit * 3) !== Math.floor(S.snowballHitT * 3)) {
          puff(e.x + (Math.random() - 0.5) * 20, e.y - 36, '#FFFFFF', 2);
        }
        S.snowballShedAcc = (S.snowballShedAcc || 0) + dist;
        if (S.snowballShedAcc >= 16) {
          S.snowballShedAcc -= 16;
          puff(e.x + (Math.random() - 0.5) * 24, e.y - 38 + (Math.random() - 0.5) * 20, '#FFFFFF', 2);
        }
        if (prevHit >= SNOW_SHAKE_TIME && S.snowballHitT < SNOW_SHAKE_TIME) {
          puff(e.x - 10, e.y - 40, '#FFFFFF', 4);
          puff(e.x + 10, e.y - 60, '#FFFFFF', 4);
        }
        if (S.snowballHitT === 0 || Math.floor(prevHit * 10) !== Math.floor(S.snowballHitT * 10)) {
          syncTunePanel();
        }
      }
    }
  };
  const runIntoChuteDrop = () => {
    if (mx > 0 && !e.droppedOnRun) {
      if (autoDropAtChute() || e.x >= CHUTE_BX + 18 && releaseGift(false)) {
        e.droppedOnRun = true;
      }
    }
  };
  if (!lockedSnowball && e.climbTo !== null) {
    const tf = Math.max(0, Math.min(maxF, e.climbTo));
    e.climbTo = tf;
    if (tf === e.floor && !e.climbing) {
      e.climbTo = null;
    } else {
      let remDt = dt;
      if (!e.climbing) {
        const dx = LADDER_CX - e.x;
        if (Math.abs(dx) > 4) {
          const needT = Math.abs(dx) / effRunSpd;
          if (remDt < needT) {
            moveX(e, LADDER_CX, remDt);
            finishUpdateElf();
            return;
          }
          moveX(e, LADDER_CX, needT);
          remDt -= needT;
        }
        e.x = LADDER_CX;
        e.climbing = true;
      }
      if (!my && mx && Math.abs(e.y - feetY(e.climbTo)) <= 20) {
        e.y = feetY(e.climbTo);
        e.floor = e.climbTo;
        e.climbing = false;
        e.climbTo = null;
        e.bob = 0;
        moveX(e, e.x + mx * 1000, remDt);
        runIntoChuteDrop();
        if (!tryGrabBeltSnowball(false) && e.bag.length < S.carryCap) doAction(false, false);
        finishUpdateElf();
        return;
      }
      e.x += (LADDER_CX - e.x) * Math.min(1, remDt * 16);
      let rem = effClimbSpd * remDt;
      while (rem > 0 && e.climbing) {
        const wantY = feetY(e.climbTo);
        const dy = wantY - e.y;
        if (Math.abs(dy) <= rem) {
          rem -= Math.abs(dy);
          e.y = wantY;
          e.floor = e.climbTo;
          e.climbing = false;
          e.climbTo = null;
          e.bob = 0;
        } else {
          e.y += Math.sign(dy) * rem;
          rem = 0;
        }
      }
      if (e.climbing) {
        e.bob += remDt * 14 * spdMul;
      } else if (mx) {
        moveX(e, e.x + mx * 1000, rem / effClimbSpd);
        runIntoChuteDrop();
        if (!tryGrabBeltSnowball(false) && e.bag.length < S.carryCap) doAction(false, false);
      } else {
        e.bob = 0;
      }
      finishUpdateElf();
      return;
    }
  }
  if (!lockedSnowball && mx) {
    e.y = feetY(e.floor);
    moveX(e, e.x + mx * 1000, dt);
    runIntoChuteDrop();
    if (!tryGrabBeltSnowball(false) && e.bag.length < S.carryCap) doAction(false, false);
    finishUpdateElf();
    return;
  }
  const idleCatch = () => {
    if (tryGrabBeltSnowball(false)) return;
    if (e.bag.length < S.carryCap) doAction(false, false);
  };
  if (S.cmd) {
    if (S.cmd.floor >= activeFloors()) {
      S.cmd = null;
      clearSnowballTaps();
      finishUpdateElf();
      return;
    }
    const cmdType = S.cmd.type;
    const cmdFloor = S.cmd.floor;
    const tx = cmdType === 'belt' ? DROP_CX : CHUTE_CX;
    const arrived = stepTo(e, cmdFloor, tx, dt);
    if (!e.climbing && e.floor === cmdFloor) {
      if (cmdType === 'chute') {
        if (e.x >= CHUTE_BX - 12 || arrived) {
          if (e.bag.length > 0) releaseGift(false);
          S.cmd = null;
          S.queue = null;
          clearSnowballTaps();
          if (!S.cmd) e.bob = 0;
          finishUpdateElf();
          return;
        }
      } else {
        const targetSb = S.cmd.commitSnowballId ? S.gifts.find(g => g.id === S.cmd.commitSnowballId && g.isSnowball && (g.state === 'belt' || g.state === 'teeter')) : null;
        if (targetSb) {
          if ((e.x <= TAP_SPLIT + 16 || arrived) && (targetSb.state === 'teeter' || targetSb.x >= TEETER_X - 36)) {
            pickupSnowball(targetSb);
            finishUpdateElf();
            return;
          }
          finishUpdateElf();
          return;
        }
        const edgeSb = e.x <= TAP_SPLIT + 16 || arrived ? frontSnowballAtEdge(cmdFloor) : null;
        if (edgeSb) {
          pickupSnowball(edgeSb);
          finishUpdateElf();
          return;
        }
        idleCatch();
        if (!S.cmd || S.cmd.type !== 'belt') {
          if (!S.cmd) e.bob = 0;
          finishUpdateElf();
          return;
        }
      }
    }
    if (arrived && S.cmd) {
      if (S.cmd.type === 'chute') {
        if (e.bag.length > 0) releaseGift(false);
        S.cmd = null;
        S.queue = null;
        clearSnowballTaps();
      } else {
        const targetSb = S.cmd.commitSnowballId ? S.gifts.find(g => g.id === S.cmd.commitSnowballId && g.isSnowball && (g.state === 'belt' || g.state === 'teeter')) : null;
        if (targetSb) {
          if (targetSb.state === 'teeter' || targetSb.x >= TEETER_X - 36) {
            pickupSnowball(targetSb);
          }
          finishUpdateElf();
          return;
        }
        const edgeSb = frontSnowballAtEdge(cmdFloor);
        if (edgeSb) {
          pickupSnowball(edgeSb);
          finishUpdateElf();
          return;
        }
        idleCatch();
        if (S.cmd && S.cmd.type === 'belt') {
          S.cmd = null;
          S.queue = null;
        }
      }
      if (!S.cmd) e.bob = 0;
    }
    finishUpdateElf();
    return;
  }
  if (!e.climbing) e.y = feetY(e.floor);
  e.bob = 0;
  idleCatch();
  finishUpdateElf();
}
function puff(x, y, color, n) {
  if (reduceMotion) return;
  for (let i = 0; i < n; i++) {
    S.fx.push({
      x,
      y,
      color,
      vx: (Math.random() - 0.5) * 210,
      vy: -Math.random() * 150 - 28,
      life: 0.5 + Math.random() * 0.32,
      age: 0,
      r: 2.4 + Math.random() * 3.2,
      star: Math.random() > 0.45
    });
  }
}
function updateFx(dt) {
  for (const p of S.fx) {
    p.age += dt;
    p.vy += 470 * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
  }
  S.fx = S.fx.filter(p => p.age < p.life);
  if (S.binPops && S.binPops.length) {
    for (const bp of S.binPops) bp.age += dt;
    S.binPops = S.binPops.filter(bp => bp.age < bp.life);
  }
}
function updateSnow(dt) {
  S.snowAmt += (snowTarget() - S.snowAmt) * Math.min(1, dt * 0.7);
  S.snowDepth = Math.min(1, S.snowDepth + S.snowAmt * SNOW_PILE * dt);
  if (S.gustWarnT > 0) {
    S.gustWarnT = Math.max(0, S.gustWarnT - dt);
  }
  if (S.gustT > 0) {
    S.gustT = Math.max(0, S.gustT - dt);
    S.gustX += (W + 420) / GUST.dur * dt;
  }
  if (S.snowAmt < 0.01 || reduceMotion) return;
  const gustStrength = Math.max(0.55, Math.min(1.30, ((S.gustMul || GUST.beltMul) - 1.15) / 0.95));
  const gust = S.gustT > 0 ? Math.round(300 * gustStrength) : S.gustWarnT > 0 ? Math.round(95 * gustStrength) : 0;
  const fall = 0.75 + 0.5 * S.snowAmt;
  for (const s of S.snow) {
    s.y += s.vy * dt * fall;
    s.x += Math.sin(S.t * s.sw + s.ph) * 16 * dt + (16 * S.snowAmt + gust) * dt;
    if (s.y > Math.max(H, viewY1) + 6) {
      s.y = Math.min(0, viewY0) - 8;
      s.x = s.beltFront ? BUILD_X0 - 60 + Math.random() * (TEETER_X - BUILD_X0 + 140) : viewX0 + Math.random() * (viewX1 - viewX0);
    }
    if (s.x > Math.max(W, viewX1) + 6) {
      s.x = s.beltFront ? BUILD_X0 - 50 : Math.min(0, viewX0) - 6;
    }
  }
}
function tutGift(cat, belt = 0) {
  S.gifts.push({
    id: S.nextId++,
    cat,
    v: 0,
    belt,
    state: 'belt',
    x: TEETER_X - 42,
    y: beltY(belt) - GIFT_R,
    timer: 0,
    teeter: 1e9,
    tutGift: true,
    wrapped: false,
    tilt: 0,
    spin: 0,
    gusted: false,
    path: null,
    seg: 0,
    p: 0,
    speed: 0,
    dropFloor: -1,
    ductFloor: -1
  });
}
function ensureTutGift(cat, belt = 0) {
  if (!S || !S.gifts) return;
  const existing = S.gifts.find(g => g.tutGift && g.belt === belt && g.state !== 'carried');
  if (existing) {
    if (existing.state !== 'belt' && existing.state !== 'teeter') {
      existing.state = 'belt';
      existing.x = TEETER_X - 42;
      existing.y = beltY(belt) - GIFT_R;
      existing.timer = 0;
      existing.tilt = 0;
      existing.spin = 0;
    }
    return;
  }
  tutGift(cat, belt);
}
function startTutMissDemo() {
  if (!S) return;
  S.tut = 3;
  S.tutBoxUp = true;
  S.tutTimer = 0;
  S.tutDemoLockT = 0.35;
  S.cmd = null;
  S.queue = null;
  clearKeys();
  S.gifts = [];
  S.recycled = 0;
  S.binPops = [];
  const e = S.elf;
  e.bag = [];
  e.carrying = null;
  e.climbing = false;
  e.climbTo = null;
  e.floor = 0;
  e.x = CHUTE_CX;
  e.y = feetY(0);
  e.facing = -1;
  e.bob = 0;
  syncCarry();
  S.gifts.push({
    id: S.nextId++,
    cat: 0,
    v: 0,
    belt: 1,
    state: 'teeter',
    x: TEETER_X,
    y: beltY(1) - GIFT_R,
    timer: 0.15,
    teeter: 1.45,
    teeterProg: 0.10,
    tutWatch: true,
    wrapped: false,
    tilt: 0,
    spin: 0,
    gusted: false,
    path: null,
    seg: 0,
    p: 0,
    speed: 0,
    dropFloor: -1,
    ductFloor: -1
  });
  const wrongGift = {
    id: S.nextId++,
    cat: 1,
    v: 0,
    belt: 0,
    state: 'toStation',
    x: CHUTE_BX + 24,
    y: chuteY(0),
    timer: 0,
    teeter: 1.0,
    tutWatch: true,
    wrapped: false,
    tilt: 0,
    spin: 0,
    gusted: false,
    path: null,
    seg: 0,
    p: 0,
    speed: 0,
    dropFloor: 0,
    ductFloor: 0
  };
  pathTo(wrongGift, [{
    x: MACH_CX,
    y: chuteY(0)
  }], 360);
  S.gifts.push(wrongGift);
  S.floorPulse[0] = 0.45;
  puff(CHUTE_CX, chuteY(0), '#FF3333', 8);
}
function tutFinish() {
  if (!S) return;
  S.tut = 0;
  S.tutBoxUp = false;
  S.tutTimer = 0;
  S.binPulse = 0;
  S.binShake = 0;
  S.binPops = [];
  S.gifts = [];
  if (S.elf) {
    S.elf.bag = [];
    S.elf.carrying = null;
    S.elf.climbing = false;
    S.elf.climbTo = null;
    S.elf.climbPause = 0;
    S.elf.floor = 0;
    S.elf.x = DROP_CX;
    S.elf.y = feetY(0);
    S.elf.facing = 1;
    S.elf.bob = 0;
  }
  S.cmd = null;
  S.queue = null;
  S.actionEdge = false;
  S.actionBuf = 0;
  S.actionHeld = false;
  clearKeys();
  syncCarry();
  S.inSleigh = 0;
  S.recycled = 0;
  S.waveRecycled = 0;
  S.missed = 0;
  S.misfiled = 0;
  S.combo = 0;
  S.score = 0;
  S.floorPulse = [0, 0, 0, 0, 0];
  S.beltPulse = [0, 0, 0, 0, 0];
  S.machFlash = [0, 0, 0, 0, 0];
  show('btnSkipTut', false);
  sceneApi.play('pd_player_level_up');
  startWave(0);
}
function tutDismissOk() {
  if (!S) return false;
  if (S.snowballBoxUp) {
    if ((S.snowballBoxLockT || 0) > 0) return false;
    S.snowballBoxUp = false;
    S.snowballBoxLockT = 0;
    sceneApi.play('pd_player_present_pickup');
    return true;
  }
  if (!S.tut || !S.tutBoxUp) return false;
  const st = TUT[S.tut - 1];
  if (!st) return false;
  sceneApi.play('pd_player_present_pickup');
  S.cmd = null;
  S.queue = null;
  S.actionEdge = false;
  S.actionBuf = 0;
  S.actionHeld = false;
  clearKeys();
  if (S.tut === 1) {
    S.tut = 2;
    S.tutBoxUp = false;
    S.tutTimer = 0;
    ensureTutGift(1, 0);
    ensureTutGift(0, 1);
    return true;
  }
  if (S.tut === 2) {
    S.tutBoxUp = false;
    S.tutTimer = 0;
    return true;
  }
  if (S.tut === 3) {
    if ((S.tutDemoLockT || 0) > 0) return false;
    tutFinish();
    return true;
  }
  return false;
}
function updateTutorial(dt) {
  if (!S || !S.tut) return;
  if (S.tut === 2) {
    const totalActiveOrDone = (S.inSleigh || 0) + S.elf.bag.length + S.gifts.filter(g => g.tutGift && g.state !== 'carried').length;
    if (totalActiveOrDone === 0) {
      ensureTutGift(1, 0);
      ensureTutGift(0, 1);
    }
  } else if (S.tut === 3) {
    S.tutTimer = (S.tutTimer || 0) + dt;
    if (S.tutDemoLockT > 0) {
      S.tutDemoLockT = Math.max(0, S.tutDemoLockT - dt);
    }
    const e = S.elf;
    const beltToy = S.gifts.find(g => g.tutWatch && g.belt === 1 && g.state === 'teeter');
    if (beltToy && S.tutTimer >= 0.14) {
      stepTo(e, 1, DROP_CX + 52, dt * 0.42);
    } else if (!e.climbing) {
      e.y = feetY(e.floor);
      e.bob = 0;
    }
  }
}
let last = 0,
  raf = 0;
function frame(now) {
  raf = requestAnimationFrame(frame);
  if (!last) last = now;
  let dt = (now - last) / 1000;
  last = now;
  if (dt > 0.05) dt = 0.05;
  if (S && (S.mode === 'takeoff' || S.mode === 'over' && S.won)) {
    S.takeoff += dt;
    if (S.takeoffLockT > 0) S.takeoffLockT = Math.max(0, S.takeoffLockT - dt);
    if (S.mode === 'takeoff' && S.takeoff >= 4.0) {
      finishWinGameOver();
    }
  } else if (S && S.mode === 'play') {
    S.uiT = (S.uiT || 0) + dt;
    if (S.snowballBoxUp && S.snowballBoxLockT > 0) {
      S.snowballBoxLockT = Math.max(0, S.snowballBoxLockT - dt);
    }
    const pausedByTutBox = Boolean(S.tut === 1 && S.tutBoxUp || S.snowballBoxUp);
    if (!pausedByTutBox) {
      S.t += dt;
      if (!S.tut && S.relaxT <= 0) {
        S.sleighTimer = (S.sleighTimer || 0) + dt;
      }
      const beltMul = S.breatheSlowT > 0 || S.relaxT > 0 ? 0.28 : 1.0;
      S.beltAnimT += dt * beltMul;
      processWaveQueue(dt);
    }
    updateElf(dt);
    if (S.actionBuf > 0) S.actionBuf = Math.max(0, S.actionBuf - dt);
    if (S.actionEdge || S.actionBuf > 0) doAction(S.actionEdge, true);else if (S.actionHeld) doAction(false, true);
    S.actionEdge = false;
    updateGifts(dt);
    updateTutorial(dt);
    updateFx(dt);
    if (!pausedByTutBox) updateSnow(dt);
    if (S.shake > 0) S.shake = Math.max(0, S.shake - dt * 2.2);
    if (S.catchFlash > 0) S.catchFlash = Math.max(0, S.catchFlash - dt * 1.4);
    if (!pausedByTutBox && S.breatheCueT > 0) S.breatheCueT = Math.max(0, S.breatheCueT - dt);
    if (!pausedByTutBox && S.breatheSlowT > 0) S.breatheSlowT = Math.max(0, S.breatheSlowT - dt);
    if (S.binPulse > 0 && S.tut !== 3) S.binPulse = Math.max(0, S.binPulse - dt);
    if (S.binShake > 0) S.binShake = Math.max(0, S.binShake - dt * 1.4);
    if (S.sleighFlyT > 0) S.sleighFlyT = Math.max(0, S.sleighFlyT - dt);
    for (let i = 0; i < 5; i++) {
      if (S.floorPulse[i] > 0) S.floorPulse[i] = Math.max(0, S.floorPulse[i] - dt * 1.6);
      if (S.beltPulse[i] > 0) S.beltPulse[i] = Math.max(0, S.beltPulse[i] - dt * 1.6);
      if (S.machFlash[i] > 0) S.machFlash[i] = Math.max(0, S.machFlash[i] - dt * 2.4);
      if (S.catPop[i] > 0) S.catPop[i] = Math.max(0, S.catPop[i] - dt);
    }
  }
  if (S) {
    renderScene(S, elfChoice, activeFloors(), sleighTarget(), !!catchable(false));
  }
}
const clearKeys = () => {
  if (S) S.keys.left = S.keys.right = S.keys.up = S.keys.down = false;
};
let keysBound = false;
function onKeyDown(ev) {
  if (!S) return;
  if (S.mode === 'takeoff') {
    if ((ev.key === ' ' || ev.code === 'Space' || ev.key === 'Enter' || ev.keyCode === 32) && !ev.repeat) {
      if ((S.takeoffLockT || 0) <= 0) finishWinGameOver();
      ev.preventDefault();
    }
    return;
  }
  if (S.mode !== 'play') return;
  const k = KEYMAP[ev.key];
  if (k) {
    const tutHasBeltGift = Boolean(S.tut === 2 && S.gifts.some(g => g.tutGift && (g.state === 'belt' || g.state === 'teeter')));
    if (S.snowballBoxUp || S.tut && (isTutBlockingBox() || S.tut !== 2 || S.elf.bag.length === 0 && !tutHasBeltGift)) {
      ev.preventDefault();
      return;
    }
    if (S.tut && S.tutBoxUp && S.tut === 2) {
      S.tutBoxUp = false;
    }
    const wasDown = !!S.keys[k];
    S.keys[k] = true;
    if (k === 'left') S.beltIdleAfterGiftFloor = -1;
    if (!activeCommittedSnowball()) {
      S.cmd = null;
      S.queue = null;
      clearSnowballTaps();
      if (!ev.repeat && !wasDown) {
        const e = S.elf,
          maxF = activeFloors() - 1;
        if (k === 'up' || k === 'down') {
          const dir = k === 'up' ? 1 : -1;
          let base = e.climbTo !== null ? e.climbTo : e.floor;
          if (e.climbing) {
            const curDir = feetY(base) < e.y ? 1 : feetY(base) > e.y ? -1 : 0;
            if (curDir && curDir !== dir) {
              if (dir > 0) {
                for (let f = 0; f <= maxF; f++) {
                  if (feetY(f) < e.y - 1) {
                    base = f - 1;
                    break;
                  }
                }
              } else {
                for (let f = maxF; f >= 0; f--) {
                  if (feetY(f) > e.y + 1) {
                    base = f + 1;
                    break;
                  }
                }
              }
            }
          }
          const nextF = Math.max(0, Math.min(maxF, base + dir));
          if (nextF !== e.floor || e.climbing) {
            e.climbTo = nextF;
            e.climbPause = 0;
          }
        } else if (!e.climbing && !S.keys.up && !S.keys.down) {
          if (k === 'left' && e.x <= LADDER_CX + 8 || k === 'right' && e.x >= LADDER_CX - 8) {
            e.climbTo = null;
          }
        }
      }
    }
    ev.preventDefault();
    return;
  }
  if (ev.key === ' ' || ev.code === 'Space' || ev.key === 'Enter' || ev.keyCode === 32) {
    if (document.activeElement && document.activeElement.tagName === 'BUTTON') {
      document.activeElement.blur();
      cv.focus({
        preventScroll: true
      });
    }
    if (isTutBlockingBox() || S.snowballBoxUp) {
      if (!ev.repeat) tutDismissOk();
      ev.preventDefault();
      return;
    }
    if (S.tut && S.tutBoxUp && S.tut === 2) {
      S.tutBoxUp = false;
    }
    if (!ev.repeat) {
      S.actionEdge = true;
      S.actionBuf = 0.28;
    }
    S.actionHeld = true;
    ev.preventDefault();
    return;
  }
}
function onKeyUp(ev) {
  if (!S) return;
  if (ev.key === ' ' || ev.code === 'Space' || ev.key === 'Enter' || ev.keyCode === 32) {
    S.actionHeld = false;
    ev.preventDefault();
    return;
  }
  const k = KEYMAP[ev.key];
  if (k) {
    S.keys[k] = false;
    ev.preventDefault();
  }
}
function bindKeys() {
  if (!keysBound) {
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    keysBound = true;
  }
  if (document.activeElement && document.activeElement !== cv && document.activeElement !== document.body) {
    document.activeElement.blur();
  }
  window.focus();
  cv.focus({
    preventScroll: true
  });
}
function unbindKeys() {
  if (keysBound) {
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
    keysBound = false;
  }
  if (S) {
    clearKeys();
    S.actionHeld = false;
    S.actionEdge = false;
    S.actionBuf = 0;
  }
}
window.addEventListener('resize', fit);
window.addEventListener('orientationchange', () => setTimeout(fit, 120));
window.addEventListener('pagehide', unbindKeys);
window.addEventListener('beforeunload', unbindKeys);
window.addEventListener('blur', () => {
  if (S) {
    clearKeys();
    S.actionHeld = false;
    S.actionEdge = false;
    S.actionBuf = 0;
  }
});
function resolveTapFloor(p) {
  const maxF = activeFloors() - 1;
  if (p.x < TAP_SPLIT && S && S.gifts) {
    let bestF = -1;
    let bestDist = Infinity;
    for (const g of S.gifts) {
      if (g.tutWatch || g.state === 'done' || g.state === 'carried' || g.belt > maxF) continue;
      if (g.state === 'belt' || g.state === 'teeter' || g.state === 'fading' && !g.missCounted || g.state === 'falling' || g.state === 'landed') {
        const r = g.isSnowball ? TUNE.snowballRadius || GIFT_R + 7 : GIFT_R + 7;
        const d = Math.hypot(p.x - g.x, p.y - g.y);
        if (d <= r && d < bestDist) {
          bestDist = d;
          bestF = g.belt;
        }
      }
    }
    if (bestF >= 0) return bestF;
  }
  return Math.max(0, Math.min(4, Math.floor((GROUND_Y - p.y) / FLOOR_H)));
}
function tapTarget(p) {
  if (S.snowballBoxUp) {
    if (!tutDismissOk()) return;
  }
  if (S.tut) {
    const st = TUT[S.tut - 1];
    if (!st) return;
    if (st.go === 'ok') {
      tutDismissOk();
      return;
    }
    if (S.tutBoxUp) {
      S.tutBoxUp = false;
    }
    const tf = resolveTapFloor(p);
    const side = p.x < TAP_SPLIT ? 'belt' : 'chute';
    if (st.go === 'play') {
      if (side === 'belt') {
        const hasToyHere = S.elf.bag.length < S.carryCap && S.gifts.some(g => g.tutGift && g.belt === tf && (g.state === 'belt' || g.state === 'teeter'));
        if (!hasToyHere) return;
      } else if (side === 'chute') {
        if (!S.elf.bag.some(g => g.cat === tf)) return;
      }
    } else if (st.go === 'belt') {
      if (side !== 'belt' || tf !== st.f) return;
    } else if (st.go === 'chute') {
      if (side !== 'chute' || !S.elf.bag.some(g => g.cat === tf)) return;
    } else {
      return;
    }
  }
  const f = resolveTapFloor(p);
  if (f >= activeFloors()) return;
  const t = {
    type: p.x < TAP_SPLIT ? 'belt' : 'chute',
    floor: f
  };
  if (activeCommittedSnowball()) {
    if (t.type !== 'belt' || t.floor !== S.cmd.floor) {
      S.queue = t;
    }
    return;
  }
  clearSnowballTaps();
  if (t.type === 'belt') {
    S.beltIdleAfterGiftFloor = -1;
    const edgeSb = frontSnowballAtEdge(f);
    if (edgeSb) {
      edgeSb.tappedByPlayer = true;
      t.commitSnowballId = edgeSb.id;
    }
  }
  S.elf.climbTo = null;
  S.cmd = t;
  S.queue = null;
  clearKeys();
  if (!S.elf.climbing && S.elf.floor === f) {
    if (t.type === 'chute' && S.elf.x >= CHUTE_BX - 12 && S.elf.bag.length > 0) {
      releaseGift(false);
      S.cmd = null;
    } else if (t.type === 'belt' && t.commitSnowballId) {
      const sb = S.gifts.find(g => g.id === t.commitSnowballId && g.isSnowball && (g.state === 'belt' || g.state === 'teeter'));
      if (sb && S.elf.x <= TAP_SPLIT + 16 && (sb.state === 'teeter' || sb.x >= TEETER_X - 36)) {
        pickupSnowball(sb);
      }
    } else if (t.type === 'belt' && S.elf.bag.length < S.carryCap && catchable(false)) {
      doAction(false, false);
    }
  }
}
window.addEventListener('pointerdown', ev => {
  if (ev && ev.pointerType) setInputMode(ev.pointerType);
}, {
  passive: true
});
cv.addEventListener('pointerdown', ev => {
  if (ev && ev.pointerType) setInputMode(ev.pointerType);
  if (!S) return;
  if (S.mode === 'takeoff') {
    if ((S.takeoffLockT || 0) <= 0) finishWinGameOver();
    ev.preventDefault();
    return;
  }
  if (S.mode !== 'play') return;
  window.focus();
  cv.focus({
    preventScroll: true
  });
  tapTarget(toGame(ev));
  ev.preventDefault();
}, {
  passive: false
});
cv.addEventListener('contextmenu', ev => ev.preventDefault());
const el = id => document.getElementById(id);
const show = (id, on) => {
  const node = el(id);
  if (node) node.classList.toggle('on', on);
};
const say = m => {
  el('sr').textContent = m;
};
function finishWinGameOver() {
  if (!S || S.mode === 'over') return;
  S.mode = 'over';
  unbindKeys();
  sceneApi.gameover();
}
function endRun(won) {
  if (S.mode === 'over' || S.mode === 'takeoff') return;
  S.won = won;
  show('btnSkipTut', false);
  reportScore();
  sceneApi.play('game_hurry_up_end');
  if (won) {
    S.mode = 'takeoff';
    S.takeoff = 0;
    S.takeoffLockT = 0.25;
    sceneApi.play('pd_player_level_up');
    sceneApi.play('qd_complete');
    sceneApi.play('music_start_scene');
  } else {
    S.mode = 'over';
    unbindKeys();
    sceneApi.play('music_ingame_gameover');
    sceneApi.play('pd_game_over');
    sceneApi.gameover();
  }
}
function start(waveNum = 0) {
  fit();
  newGame();
  sceneApi.play('game_hurry_up_end');
  sceneApi.play('music_start_ingame');
  if (document.activeElement && document.activeElement !== cv && document.activeElement !== document.body) {
    document.activeElement.blur();
  }
  show('scrTitle', false);
  bindKeys();
  if (shortcutWin) {
    S.tut = 0;
    S.tutBoxUp = false;
    show('btnSkipTut', false);
    S.sleighsDone = WAVES.length;
    S.waveStars = Array.from({
      length: SLEIGHS.length
    }, () => true);
    S.stars = SLEIGHS.length;
    S.score = 12800;
    say("\u0D05\u0D2D\u0D3F\u0D28\u0D28\u0D4D\u0D26\u0D28\u0D19\u0D4D\u0D19\u0D7E! \u0D0E\u0D32\u0D4D\u0D32\u0D3E \u0D38\u0D2E\u0D4D\u0D2E\u0D3E\u0D28\u0D19\u0D4D\u0D19\u0D33\u0D41\u0D02 \u0D2A\u0D4A\u0D24\u0D3F\u0D2F\u0D3E\u0D7B \u0D28\u0D3F\u0D19\u0D4D\u0D19\u0D7E \u0D38\u0D39\u0D3E\u0D2F\u0D3F\u0D1A\u0D4D\u0D1A\u0D41!");
    endRun(true);
  } else if (waveNum >= 1 && waveNum <= WAVES.length) {
    S.tut = 0;
    S.tutBoxUp = false;
    show('btnSkipTut', false);
    startWave(waveNum - 1);
  } else {
    S.sleighsDone = 0;
    S.tut = 1;
    S.tutBoxUp = true;
    S.tutTimer = 0;
    S.elf.x = CHUTE_CX;
    S.elf.facing = -1;
    show('btnSkipTut', true);
    syncTunePanel();
  }
  last = 0;
  if (!raf) raf = requestAnimationFrame(frame);
}
if (el('btnSkipTut')) {
  el('btnSkipTut').addEventListener('pointerdown', ev => ev.stopPropagation());
  el('btnSkipTut').addEventListener('click', ev => {
    ev.stopPropagation();
    ev.currentTarget.blur();
    cv.focus({
      preventScroll: true
    });
    if (S && S.mode === 'play' && S.tut > 0) {
      tutFinish();
    } else {
      show('btnSkipTut', false);
    }
  });
}
buildElfPicker();
el('btnStart').addEventListener('click', ev => {
  ev.currentTarget.blur();
  start(shortcutWave || 0);
});
sceneApi.config({
  pause: true,
  orientation: 'landscape'
});
sceneApi.addEventListener('pause', () => {
  if (!S) return;
  unbindKeys();
  if (S.mode === 'play' || S.mode === 'takeoff') {
    S.pausedFrom = S.mode;
    S.mode = 'pause';
  }
});
sceneApi.addEventListener('resume', () => {
  if (!S) return;
  if (S.mode === 'pause') {
    S.mode = S.pausedFrom || 'play';
    S.pausedFrom = null;
    bindKeys();
    last = 0;
  }
});
sceneApi.addEventListener('restart', () => {
  shortcutWin = false;
  start(shortcutWave || 0);
});
sceneApi.addEventListener('data', ev => {
  const detail = ev && ev.detail;
  if (hasTuneFlag(detail)) initTunePanel();
  if (hasWinShortcut(detail)) {
    shortcutWin = true;
    start(0);
    return;
  }
  const w = parseWaveShortcut(detail);
  if (w) {
    shortcutWave = w;
    start(w);
  }
});
if (typeof CanvasRenderingContext2D !== 'undefined' && !CanvasRenderingContext2D.prototype.roundRect) {
  CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    this.moveTo(x + r, y);
    this.arcTo(x + w, y, x + w, y + h, r);
    this.arcTo(x + w, y + h, x, y + h, r);
    this.arcTo(x, y + h, x, y, r);
    this.arcTo(x, y, x + w, y, r);
    this.closePath();
    return this;
  };
}
shortcutWin = hasWinShortcut(null);
fit();
newGame();
S.mode = 'idle';
if (hasTuneFlag(null)) initTunePanel();
raf = requestAnimationFrame(frame);
sceneApi.ready(data => {
  fit();
  sceneApi.play('qd_load_sounds');
  if (hasTuneFlag(data)) initTunePanel();
  shortcutWin = hasWinShortcut(data);
  shortcutWave = parseWaveShortcut(data);
  if (shortcutWin || shortcutWave) {
    start(shortcutWave);
  } else {
    show('scrTitle', true);
  }
  last = 0;
});