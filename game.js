const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const scoreEl = document.getElementById("score");
const bestEl = document.getElementById("best");
const worldRecordEl = document.getElementById("worldRecord");
const speedEl = document.getElementById("speed");
const levelEl = document.getElementById("level");
const factorEl = document.getElementById("factor");
const entryProgressEl = document.getElementById("entryProgress");
const entryLabelEl = document.getElementById("entryLabel");
const entryPercentEl = document.getElementById("entryPercent");
const entryFillEl = document.getElementById("entryFill");
const levelSelectScreenEl = document.getElementById("levelSelectScreen");
const levelGridEl = document.getElementById("levelGrid");
const levelPreviewEl = document.getElementById("levelPreview");
const sportGridEl = document.getElementById("sportGrid");
const sportPreviewEl = document.getElementById("sportPreview");
const startSelectedLevelBtn = document.getElementById("startSelectedLevel");
const creatorUnlockEl = document.getElementById("creatorUnlock");

const restartBtn = document.getElementById("restart");
const musicToggleBtn = document.getElementById("musicToggle");
const levelSelectOpenBtn = document.getElementById("levelSelectOpen");
const homeScreenBtn = document.getElementById("homeScreen");
const skinCycleBtn = document.getElementById("skinCycle");

const W = canvas.width;
const H = canvas.height;
const GROUND_Y = H - 78;
const BASE_PLAYER_RADIUS = 28;
const TOP_SPIKE_BAND = 24;

const LEVELS = [
  {
    scoreAt: 0,
    name: "Warmup Court",
    factor: "Balanced intro rhythm",
    miniature: "Sunny practice gym with a center-circle spotlight",
    theme: { sky: "#f3dcb4", stripeA: "rgba(255,255,255,0.05)", stripeB: "rgba(0,0,0,0.04)", paint: "#ca5a2f", line: "#f6d2a6", deco: "spotlight" },
    speedBoost: 0,
    spawnMin: 1.1,
    spawnMax: 1.5,
    obstacleWeights: { cone: 0.62, backboard: 0.28, hurdle: 0, platform: 0.1 },
    moveChance: 0,
    pairChance: 0,
    tripleChance: 0,
    giantChance: 0,
    miniChance: 0,
    pulseAmp: 0,
    pulseRate: 0,
    gravityWaveAmp: 0,
    gravityWaveRate: 0,
    gravityMult: 1,
    jumpMult: 1,
  },
  {
    scoreAt: 6,
    name: "Fast Break",
    factor: "Tempo surge with quick close-outs",
    miniature: "Sunset court with speed streaks racing across hardwood",
    theme: { sky: "#f1c18b", stripeA: "rgba(255,255,255,0.07)", stripeB: "rgba(0,0,0,0.05)", paint: "#bf4d24", line: "#ffe4c3", deco: "streaks" },
    speedBoost: 28,
    spawnMin: 0.95,
    spawnMax: 1.2,
    obstacleWeights: { cone: 0.5, backboard: 0.35, hurdle: 0, platform: 0.15 },
    moveChance: 0,
    pairChance: 0.12,
    tripleChance: 0,
    giantChance: 0,
    miniChance: 0,
    pulseAmp: 22,
    pulseRate: 3,
    gravityWaveAmp: 0,
    gravityWaveRate: 0,
    gravityMult: 1.03,
    jumpMult: 1,
  },
  {
    scoreAt: 12,
    name: "Fakeout Lane",
    factor: "Back-to-back doubles with mixed heights",
    miniature: "Neon lane with mirrored fakeout arrows",
    theme: { sky: "#dcb8ff", stripeA: "rgba(255,255,255,0.08)", stripeB: "rgba(35,0,60,0.06)", paint: "#9f3ca8", line: "#f3d7ff", deco: "arrows" },
    speedBoost: 48,
    spawnMin: 0.82,
    spawnMax: 1.06,
    obstacleWeights: { cone: 0.42, backboard: 0.43, hurdle: 0, platform: 0.15 },
    moveChance: 0,
    pairChance: 0.34,
    tripleChance: 0,
    giantChance: 0.08,
    miniChance: 0,
    pulseAmp: 0,
    pulseRate: 0,
    gravityWaveAmp: 0,
    gravityWaveRate: 0,
    gravityMult: 1.06,
    jumpMult: 0.98,
  },
  {
    scoreAt: 18,
    name: "Press Defense",
    factor: "Moving blockers sweep the lane",
    miniature: "Arena defense grid with pressure lines",
    theme: { sky: "#c4d8ea", stripeA: "rgba(255,255,255,0.07)", stripeB: "rgba(0,32,58,0.06)", paint: "#1d6a9a", line: "#d6ecff", deco: "grid" },
    speedBoost: 68,
    spawnMin: 0.78,
    spawnMax: 0.98,
    obstacleWeights: { cone: 0.36, backboard: 0.46, hurdle: 0, platform: 0.18 },
    moveChance: 0.4,
    pairChance: 0.35,
    tripleChance: 0,
    giantChance: 0.05,
    miniChance: 0,
    pulseAmp: 0,
    pulseRate: 0,
    gravityWaveAmp: 0,
    gravityWaveRate: 0,
    gravityMult: 1.1,
    jumpMult: 0.99,
  },
  {
    scoreAt: 24,
    name: "Float Arc",
    factor: "Low gravity creates long hang-time jumps",
    miniature: "Cloud-lit rooftop court with float markers",
    theme: { sky: "#d7edff", stripeA: "rgba(255,255,255,0.09)", stripeB: "rgba(0,60,120,0.03)", paint: "#2b8fca", line: "#f0f9ff", deco: "clouds" },
    speedBoost: 76,
    spawnMin: 0.74,
    spawnMax: 0.92,
    obstacleWeights: { cone: 0.4, backboard: 0.3, hurdle: 0.1, platform: 0.2 },
    moveChance: 0.28,
    pairChance: 0.3,
    tripleChance: 0,
    giantChance: 0.06,
    miniChance: 0.08,
    pulseAmp: 0,
    pulseRate: 0,
    gravityWaveAmp: 0,
    gravityWaveRate: 0,
    gravityMult: 0.92,
    jumpMult: 0.92,
  },
  {
    scoreAt: 30,
    name: "Brick Wall",
    factor: "Heavy gravity forces earlier jumps",
    miniature: "Street court with brick-wall backdrops",
    theme: { sky: "#d7b39a", stripeA: "rgba(255,255,255,0.05)", stripeB: "rgba(60,20,0,0.06)", paint: "#9e3a24", line: "#ffd8c4", deco: "bricks" },
    speedBoost: 88,
    spawnMin: 0.7,
    spawnMax: 0.9,
    obstacleWeights: { cone: 0.35, backboard: 0.26, hurdle: 0.18, platform: 0.21 },
    moveChance: 0.22,
    pairChance: 0.34,
    tripleChance: 0.05,
    giantChance: 0.1,
    miniChance: 0.03,
    pulseAmp: 0,
    pulseRate: 0,
    gravityWaveAmp: 0,
    gravityWaveRate: 0,
    gravityMult: 1.22,
    jumpMult: 1.02,
  },
  {
    scoreAt: 36,
    name: "Skyhook Towers",
    factor: "Frequent giant obstacles dominate the lane",
    miniature: "Downtown high-rise court under tower silhouettes",
    theme: { sky: "#99b7d9", stripeA: "rgba(255,255,255,0.06)", stripeB: "rgba(0,26,58,0.07)", paint: "#385f8f", line: "#dbeafe", deco: "towers" },
    speedBoost: 100,
    spawnMin: 0.65,
    spawnMax: 0.86,
    obstacleWeights: { cone: 0.24, backboard: 0.45, hurdle: 0.15, platform: 0.16 },
    moveChance: 0.35,
    pairChance: 0.34,
    tripleChance: 0.08,
    giantChance: 0.35,
    miniChance: 0,
    pulseAmp: 0,
    pulseRate: 0,
    gravityWaveAmp: 0,
    gravityWaveRate: 0,
    gravityMult: 1.07,
    jumpMult: 0.97,
  },
  {
    scoreAt: 42,
    name: "Quick Handles",
    factor: "Tiny hazards and low hurdles appear rapidly",
    miniature: "Training lab with dribble cone micro-course",
    theme: { sky: "#bff1cf", stripeA: "rgba(255,255,255,0.08)", stripeB: "rgba(0,60,18,0.05)", paint: "#1f8e4f", line: "#dcfce7", deco: "cones" },
    speedBoost: 112,
    spawnMin: 0.56,
    spawnMax: 0.75,
    obstacleWeights: { cone: 0.32, backboard: 0.14, hurdle: 0.34, platform: 0.2 },
    moveChance: 0.4,
    pairChance: 0.45,
    tripleChance: 0.14,
    giantChance: 0.02,
    miniChance: 0.42,
    pulseAmp: 10,
    pulseRate: 2.5,
    gravityWaveAmp: 0,
    gravityWaveRate: 0,
    gravityMult: 1,
    jumpMult: 0.95,
  },
  {
    scoreAt: 50,
    name: "Pulse Crowd",
    factor: "Lane speed surges in rhythmic waves",
    miniature: "Night arena with pulsing crowd lights",
    theme: { sky: "#8c8ccf", stripeA: "rgba(255,255,255,0.09)", stripeB: "rgba(18,0,60,0.08)", paint: "#4b3e9b", line: "#e0e7ff", deco: "pulse" },
    speedBoost: 128,
    spawnMin: 0.52,
    spawnMax: 0.72,
    obstacleWeights: { cone: 0.25, backboard: 0.22, hurdle: 0.29, platform: 0.24 },
    moveChance: 0.46,
    pairChance: 0.48,
    tripleChance: 0.2,
    giantChance: 0.12,
    miniChance: 0.22,
    pulseAmp: 44,
    pulseRate: 5.2,
    gravityWaveAmp: 0,
    gravityWaveRate: 0,
    gravityMult: 1.04,
    jumpMult: 0.94,
  },
  {
    scoreAt: 60,
    name: "Championship Clutch",
    factor: "Gravity waves plus triple stacks for final pressure",
    miniature: "Finals stage with a glowing trophy silhouette",
    theme: { sky: "#f6d889", stripeA: "rgba(255,255,255,0.1)", stripeB: "rgba(90,50,0,0.07)", paint: "#b8860b", line: "#fff5cc", deco: "trophy" },
    speedBoost: 140,
    spawnMin: 0.48,
    spawnMax: 0.66,
    obstacleWeights: { cone: 0.22, backboard: 0.22, hurdle: 0.3, platform: 0.26 },
    moveChance: 0.6,
    pairChance: 0.54,
    tripleChance: 0.32,
    giantChance: 0.2,
    miniChance: 0.18,
    pulseAmp: 36,
    pulseRate: 6.2,
    gravityWaveAmp: 0.22,
    gravityWaveRate: 4.8,
    gravityMult: 1.02,
    jumpMult: 0.93,
  },
];

const SPORTS = [
  {
    id: "basketball",
    name: "Basketball",
    sky: "#df9b54",
    stripeA: "rgba(255,255,255,0.05)",
    stripeB: "rgba(0,0,0,0.04)",
    paint: "#ca5a2f",
    line: "#f6d2a6",
    decorStroke: "rgba(255,255,255,0.2)",
  },
  {
    id: "football",
    name: "Football",
    sky: "#2d8a3e",
    stripeA: "rgba(255,255,255,0.06)",
    stripeB: "rgba(0,0,0,0.03)",
    paint: "#14532d",
    line: "#ecfdf5",
    decorStroke: "rgba(255,255,255,0.22)",
  },
  {
    id: "soccer",
    name: "Soccer",
    sky: "#4aa56b",
    stripeA: "rgba(255,255,255,0.05)",
    stripeB: "rgba(0,0,0,0.03)",
    paint: "#15803d",
    line: "#f8fafc",
    decorStroke: "rgba(255,255,255,0.24)",
  },
];
const SKINS = [
  { id: "classic", name: "Classic" },
  { id: "flame", name: "Flame" },
  { id: "ice", name: "Ice" },
  { id: "neon", name: "Neon" },
  { id: "camo", name: "Camo" },
  { id: "gold", name: "Gold" },
  { id: "galaxy", name: "Galaxy" },
  { id: "pixel", name: "Pixel" },
];
const LEVEL_SOUNDTRACKS = [
  { bpm: 108, kick: [1, 0, 1, 0, 1, 0, 1, 0], hat: [0, 1, 0, 1, 0, 1, 0, 1], bass: [82, 0, 98, 0, 82, 0, 98, 0] },
  { bpm: 116, kick: [1, 0, 1, 1, 1, 0, 1, 0], hat: [0, 1, 1, 1, 0, 1, 1, 1], bass: [82, 98, 110, 98, 82, 98, 110, 123] },
  { bpm: 122, kick: [1, 1, 0, 1, 1, 0, 1, 0], hat: [1, 1, 1, 1, 0, 1, 1, 1], bass: [98, 0, 123, 0, 98, 110, 123, 0] },
  { bpm: 126, kick: [1, 0, 1, 0, 1, 1, 0, 1], hat: [1, 1, 0, 1, 1, 1, 0, 1], bass: [110, 0, 110, 123, 0, 123, 110, 98] },
  { bpm: 112, kick: [1, 0, 0, 1, 1, 0, 0, 1], hat: [0, 1, 0, 1, 0, 1, 0, 1], bass: [82, 0, 82, 98, 82, 0, 82, 110] },
  { bpm: 132, kick: [1, 1, 0, 1, 1, 1, 0, 1], hat: [1, 1, 1, 1, 1, 1, 1, 1], bass: [73, 98, 73, 110, 73, 98, 123, 110] },
  { bpm: 124, kick: [1, 0, 1, 0, 1, 0, 1, 1], hat: [0, 1, 1, 0, 1, 1, 0, 1], bass: [110, 98, 123, 110, 98, 123, 110, 147] },
  { bpm: 136, kick: [1, 1, 1, 0, 1, 1, 1, 0], hat: [1, 1, 1, 1, 1, 1, 1, 1], bass: [98, 110, 123, 0, 110, 123, 147, 0] },
  { bpm: 138, kick: [1, 0, 1, 1, 1, 0, 1, 1], hat: [1, 1, 1, 1, 1, 1, 1, 1], bass: [123, 98, 123, 147, 110, 123, 147, 123] },
  { bpm: 144, kick: [1, 1, 1, 1, 1, 1, 1, 1], hat: [1, 1, 1, 1, 1, 1, 1, 1], bass: [147, 123, 147, 123, 165, 147, 123, 110] },
];
const BASE_LEVEL_SEEDS = LEVELS.map((_, i) => (0x9e3779b9 ^ ((i + 1) * 0x85ebca6b)) >>> 0);
const PLATFORM_FORCE_EVERY = 5;
const PORTAL_FORCE_EVERY = 9;
const GRAVITY_PORTAL_FORCE_EVERY = 13;
const TOP_SPIKE_SCROLL_SPEED = 110;

let best = Number(localStorage.getItem("james-dash-best") || 0);
bestEl.textContent = best;
const WORLD_RECORD_DEFAULT = 125;
let worldRecord = Number(localStorage.getItem("james-dash-world-record") || WORLD_RECORD_DEFAULT);
if (!Number.isFinite(worldRecord) || worldRecord < 0) worldRecord = WORLD_RECORD_DEFAULT;
worldRecordEl.textContent = String(worldRecord);
const savedSportId = localStorage.getItem("james-dash-sport");
let savedSport = SPORTS.findIndex((sport) => sport.id === savedSportId);
if (savedSport < 0) savedSport = 0;
const savedSkinsUnlocked = localStorage.getItem("james-dash-skins-unlocked") === "1";
let savedSkinIndex = Number(localStorage.getItem("james-dash-selected-skin") || 0);
if (!Number.isFinite(savedSkinIndex) || savedSkinIndex < 0 || savedSkinIndex >= SKINS.length) {
  savedSkinIndex = 0;
}

const state = {
  running: true,
  entering: false,
  menuOpen: false,
  score: 0,
  levelOffset: 0,
  selectedStartLevel: 0,
  selectedSport: savedSport,
  skinsUnlocked: savedSkinsUnlocked,
  selectedSkin: savedSkinIndex,
  speed: 300,
  baseGravity: 2300,
  baseJumpPower: 820,
  gravity: 2300,
  jumpPower: 820,
  t: 0,
  levelIndex: 0,
  player: {
    x: 190,
    y: GROUND_Y - BASE_PLAYER_RADIUS,
    vy: 0,
    radius: BASE_PLAYER_RADIUS,
    rotation: 0,
    spinActive: false,
    spinDuration: 0.22,
    spinProgress: 0,
    spinStart: 0,
    spinTarget: 0,
  },
  obstacles: [],
  spawnTimer: 0,
  spawnEvery: 1.2,
  spawnCount: 0,
  canJump: false,
  isFlying: false,
  nextPortalMode: "fly",
  gravityFlipMode: false,
  gravitySign: 1,
  nextGravityPortalMode: "on",
  portalGraceTimer: 0,
  levelRngStates: [],
  topSpikeSegments: [],
  lastSpikeLevel: -1,
  deathFx: null,
  entryDuration: 1.45,
  entryTimer: 0,
  musicEnabled: true,
};

let audioCtx = null;
let masterGain = null;
let musicStarted = false;
let nextBeatAt = 0;
let musicStep = 0;
const input = {
  holdRise: false,
};

function startMusic() {
  if (!state.musicEnabled) return;

  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContextClass();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.06;
    masterGain.connect(audioCtx.destination);
  }

  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }

  if (!musicStarted) {
    musicStarted = true;
    nextBeatAt = audioCtx.currentTime + 0.05;
    musicStep = 0;
    scheduleMusic();
  }
}

function stopMusic() {
  if (!audioCtx || !masterGain) return;
  masterGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.04);
}

function playDeathVoice() {
  if (!("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance("FAAAAAAAAAAAAAAAAAAH!");
    utterance.rate = 0.78;
    utterance.pitch = 0.22;
    utterance.volume = 1;
    window.speechSynthesis.speak(utterance);
  } catch {
    // Ignore speech synthesis failures.
  }
}

function triggerDeath(x = state.player.x, y = state.player.y) {
  if (!state.running) return;
  state.running = false;
  stopMusic();
  playDeathVoice();

  const particles = [];
  for (let i = 0; i < 22; i++) {
    particles.push({
      angle: (Math.PI * 2 * i) / 22,
      speed: 60 + i * 6,
      size: 2 + (i % 4),
      hue: 10 + i * 12,
    });
  }

  state.deathFx = {
    x,
    y,
    t: 0,
    duration: 0.75,
    particles,
  };
}

function scheduleKick(time) {
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(150, time);
  osc.frequency.exponentialRampToValueAtTime(50, time + 0.1);

  gain.gain.setValueAtTime(0.001, time);
  gain.gain.exponentialRampToValueAtTime(0.48, time + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, time + 0.13);

  osc.connect(gain);
  gain.connect(masterGain);
  osc.start(time);
  osc.stop(time + 0.14);
}

function scheduleHat(time) {
  const osc = audioCtx.createOscillator();
  const filter = audioCtx.createBiquadFilter();
  const gain = audioCtx.createGain();

  osc.type = "square";
  osc.frequency.value = 5400;

  filter.type = "highpass";
  filter.frequency.value = 4200;

  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.exponentialRampToValueAtTime(0.11, time + 0.005);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.035);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(masterGain);
  osc.start(time);
  osc.stop(time + 0.04);
}

function scheduleBass(time, freq) {
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = "triangle";
  osc.frequency.value = freq;

  gain.gain.setValueAtTime(0.001, time);
  gain.gain.linearRampToValueAtTime(0.18, time + 0.02);
  gain.gain.linearRampToValueAtTime(0.001, time + 0.24);

  osc.connect(gain);
  gain.connect(masterGain);
  osc.start(time);
  osc.stop(time + 0.25);
}

function scheduleMusic() {
  if (!musicStarted || !audioCtx || !state.musicEnabled) return;

  const track = LEVEL_SOUNDTRACKS[state.levelIndex] || LEVEL_SOUNDTRACKS[0];
  const beatDur = 60 / track.bpm;
  const stepDur = beatDur / 2;
  const horizon = audioCtx.currentTime + 0.4;
  const steps = track.kick.length;

  while (nextBeatAt < horizon) {
    const step = musicStep % steps;
    if (track.kick[step]) {
      scheduleKick(nextBeatAt);
    }
    if (track.hat[step]) {
      scheduleHat(nextBeatAt);
    }
    if (track.bass[step]) {
      scheduleBass(nextBeatAt + 0.01, track.bass[step]);
    }

    musicStep += 1;
    nextBeatAt += stepDur;
  }

  requestAnimationFrame(scheduleMusic);
}

function getEffectiveScore() {
  return state.score + state.levelOffset;
}

function getCurrentLevel() {
  let idx = 0;
  const effectiveScore = getEffectiveScore();
  for (let i = 0; i < LEVELS.length; i++) {
    if (effectiveScore >= LEVELS[i].scoreAt) idx = i;
  }
  return idx;
}

function resetLevelRngStates() {
  state.levelRngStates = BASE_LEVEL_SEEDS.map((seed) => seed);
}

function randForLevel(levelIndex = state.levelIndex) {
  let x = state.levelRngStates[levelIndex] >>> 0;
  x = (x + 0x6d2b79f5) >>> 0;
  state.levelRngStates[levelIndex] = x;
  let t = Math.imul(x ^ (x >>> 15), 1 | x);
  t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

function setSpawnEvery(level, levelIndex = state.levelIndex) {
  state.spawnEvery = level.spawnMin + randForLevel(levelIndex) * (level.spawnMax - level.spawnMin);
}

function rebuildTopSpikeSegments(levelIndex) {
  let seed = (BASE_LEVEL_SEEDS[levelIndex] ^ 0xa341316c) >>> 0;
  const next = () => {
    seed = (seed + 0x6d2b79f5) >>> 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  const segments = [];
  let x = 0;
  while (x < W) {
    const spikeWidth = 52 + Math.floor(next() * 92);
    segments.push({ start: x, end: Math.min(W, x + spikeWidth) });
    const gap = 120 + Math.floor(next() * 190);
    x += spikeWidth + gap;
  }
  state.topSpikeSegments = segments;
  state.lastSpikeLevel = levelIndex;
}

function getTopSpikeOffset() {
  if (!state.gravityFlipMode) return 0;
  return (state.t * TOP_SPIKE_SCROLL_SPEED) % W;
}

function isOnTopSpikeSegment(playerLeft, playerRight) {
  const offset = getTopSpikeOffset();
  for (const seg of state.topSpikeSegments) {
    const shiftedAStart = seg.start + offset;
    const shiftedAEnd = seg.end + offset;
    const shiftedBStart = shiftedAStart - W;
    const shiftedBEnd = shiftedAEnd - W;

    const hitA = playerRight >= shiftedAStart && playerLeft <= shiftedAEnd;
    const hitB = playerRight >= shiftedBStart && playerLeft <= shiftedBEnd;
    if (hitA || hitB) return true;
  }
  return false;
}

function updateDifficulty() {
  const nextLevelIndex = getCurrentLevel();
  state.levelIndex = nextLevelIndex;
  const level = LEVELS[state.levelIndex];

  state.gravity = state.baseGravity * level.gravityMult;
  state.jumpPower = state.baseJumpPower * level.jumpMult;

  if (state.lastSpikeLevel !== state.levelIndex) {
    rebuildTopSpikeSegments(state.levelIndex);
  }

  levelEl.textContent = String(state.levelIndex + 1);
  factorEl.textContent = `Factor: ${level.name} - ${level.factor}. Miniature: ${level.miniature}.`;
}

function setEntryProgress(progress) {
  const pct = Math.round(progress * 100);
  entryFillEl.style.width = `${pct}%`;
  entryPercentEl.textContent = `${pct}%`;
}

function beginLevelEntry() {
  state.entering = true;
  state.running = false;
  state.entryTimer = 0;

  entryLabelEl.textContent = `Entering Level ${state.selectedStartLevel + 1}`;
  setEntryProgress(0);
  entryProgressEl.classList.remove("hidden");
}

function setInGameMode(enabled) {
  document.body.classList.toggle("in-game", enabled);
}

async function enterGameFullscreen() {
  if (document.fullscreenElement) return;
  try {
    await document.documentElement.requestFullscreen();
  } catch {
    // Fullscreen can be blocked by browser policy; keep game running.
  }
}

async function exitGameFullscreen() {
  if (!document.fullscreenElement) return;
  try {
    await document.exitFullscreen();
  } catch {
    // Ignore fullscreen exit failures.
  }
}

function openLevelSelect() {
  state.menuOpen = true;
  state.running = false;
  state.entering = false;
  entryProgressEl.classList.add("hidden");
  levelSelectScreenEl.classList.remove("hidden");
  setInGameMode(false);
  void exitGameFullscreen();
}

function closeLevelSelect() {
  state.menuOpen = false;
  levelSelectScreenEl.classList.add("hidden");
}

function setSelectedLevel(levelIndex) {
  state.selectedStartLevel = levelIndex;
  const level = LEVELS[levelIndex];
  levelPreviewEl.textContent = `Level ${levelIndex + 1}: ${level.name} - ${level.factor}. Miniature: ${level.miniature}.`;

  const buttons = levelGridEl.querySelectorAll("button");
  for (const button of buttons) {
    button.classList.toggle("active", Number(button.dataset.level) === levelIndex);
  }
}

function buildLevelButtons() {
  levelGridEl.textContent = "";
  for (let i = 0; i < LEVELS.length; i++) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "level-btn";
    button.dataset.level = String(i);
    button.textContent = String(i + 1);
    button.addEventListener("click", () => {
      setSelectedLevel(i);
      startSelectedLevel();
    });
    levelGridEl.appendChild(button);
  }
  setSelectedLevel(0);
}

function setSelectedSport(sportIndex) {
  state.selectedSport = sportIndex;
  const sport = SPORTS[sportIndex];
  localStorage.setItem("james-dash-sport", sport.id);
  sportPreviewEl.textContent = `Sport: ${sport.name}`;

  const buttons = sportGridEl.querySelectorAll("button");
  for (const button of buttons) {
    button.classList.toggle("active", Number(button.dataset.sport) === sportIndex);
  }
}

function buildSportButtons() {
  sportGridEl.textContent = "";
  for (let i = 0; i < SPORTS.length; i++) {
    const sport = SPORTS[i];
    const button = document.createElement("button");
    button.type = "button";
    button.className = "sport-btn";
    button.dataset.sport = String(i);
    button.textContent = sport.name;
    button.addEventListener("click", () => setSelectedSport(i));
    sportGridEl.appendChild(button);
  }
  setSelectedSport(state.selectedSport);
}

function updateSkinUi() {
  skinCycleBtn.classList.toggle("hidden", !state.skinsUnlocked);
  const skin = SKINS[state.selectedSkin] || SKINS[0];
  skinCycleBtn.textContent = `Skin: ${skin.name}`;
  if (creatorUnlockEl) {
    creatorUnlockEl.textContent = state.skinsUnlocked ? "Skins Unlocked: Tap to cycle in game" : "made by James Parham";
  }
}

function unlockSkins() {
  state.skinsUnlocked = true;
  localStorage.setItem("james-dash-skins-unlocked", "1");
  updateSkinUi();
}

function cycleSkin() {
  if (!state.skinsUnlocked) return;
  state.selectedSkin = (state.selectedSkin + 1) % SKINS.length;
  localStorage.setItem("james-dash-selected-skin", String(state.selectedSkin));
  updateSkinUi();
}

function startSelectedLevel() {
  state.levelOffset = LEVELS[state.selectedStartLevel].scoreAt;
  closeLevelSelect();
  setInGameMode(true);
  void enterGameFullscreen();
  reset();
}

function goHomeScreen() {
  openLevelSelect();
}

function reset() {
  state.running = false;
  state.entering = false;
  state.score = 0;
  state.speed = 300;
  state.t = 0;
  state.levelIndex = state.selectedStartLevel;

  state.player.radius = BASE_PLAYER_RADIUS;
  state.player.y = GROUND_Y - state.player.radius;
  state.player.vy = 0;
  state.player.rotation = 0;
  state.player.spinActive = false;
  state.player.spinProgress = 0;
  state.player.spinStart = 0;
  state.player.spinTarget = 0;

  state.obstacles = [];
  state.spawnTimer = 0;
  state.spawnCount = 0;
  state.canJump = false;
  state.isFlying = false;
  state.nextPortalMode = "fly";
  state.gravityFlipMode = false;
  state.gravitySign = 1;
  state.nextGravityPortalMode = "on";
  state.portalGraceTimer = 0;
  state.topSpikeSegments = [];
  state.lastSpikeLevel = -1;
  state.deathFx = null;
  input.holdRise = false;
  resetLevelRngStates();

  updateDifficulty();
  setSpawnEvery(LEVELS[state.levelIndex]);

  scoreEl.textContent = "0";
  speedEl.textContent = "1.0x";

  if (state.musicEnabled) {
    startMusic();
    if (masterGain && audioCtx) masterGain.gain.setTargetAtTime(0.06, audioCtx.currentTime, 0.03);
  }

  beginLevelEntry();
}

function chooseObstacleType(level, levelIndex = state.levelIndex) {
  const weights = level.obstacleWeights;
  const entries = Object.entries(weights).filter(([, weight]) => weight > 0);
  const total = entries.reduce((sum, [, weight]) => sum + weight, 0);
  if (total <= 0) return "cone";

  let pick = randForLevel(levelIndex) * total;
  for (const [type, weight] of entries) {
    pick -= weight;
    if (pick <= 0) return type;
  }
  return entries[entries.length - 1][0];
}

function spawnObstacle(offset = 0, allowPortal = true) {
  const level = LEVELS[state.levelIndex];
  const levelIndex = state.levelIndex;
  const forceGravityPortal =
    allowPortal && state.spawnCount > 5 && state.spawnCount % GRAVITY_PORTAL_FORCE_EVERY === 0;
  const forcePortal =
    allowPortal && state.spawnCount > 3 && state.spawnCount % PORTAL_FORCE_EVERY === 0;
  const forcePlatform =
    state.spawnCount === 1 ||
    (state.spawnCount > 1 && state.spawnCount % PLATFORM_FORCE_EVERY === 0);
  const type = forceGravityPortal
    ? "gravityPortal"
    : forcePortal
      ? "portal"
      : forcePlatform
        ? "platform"
        : chooseObstacleType(level, levelIndex);
  const moving = type === "backboard" ? false : randForLevel(levelIndex) < level.moveChance;
  const giant = randForLevel(levelIndex) < level.giantChance;
  const mini = randForLevel(levelIndex) < level.miniChance;

  let h;
  let w;
  if (type === "cone") {
    h = 70 + randForLevel(levelIndex) * 25;
    w = 30 + randForLevel(levelIndex) * 8;
  } else if (type === "hurdle") {
    h = 42 + randForLevel(levelIndex) * 18;
    w = 62 + randForLevel(levelIndex) * 20;
  } else if (type === "platform") {
    h = 20 + randForLevel(levelIndex) * 12;
    w = 90 + randForLevel(levelIndex) * 58;
  } else if (type === "portal" || type === "gravityPortal") {
    h = H;
    w = 120;
  } else {
    h = 62 + randForLevel(levelIndex) * 22;
    w = 20 + randForLevel(levelIndex) * 6;
  }

  if (giant) {
    h *= 1.35;
    w *= 1.22;
  }
  if (mini) {
    h *= 0.72;
    w *= 0.78;
  }
  if (type === "portal" || type === "gravityPortal") {
    h = H;
    w = 120;
  }

  const portalMode = type === "portal" ? state.nextPortalMode : null;
  const gravityPortalMode = type === "gravityPortal" ? state.nextGravityPortalMode : null;
  if (type === "portal") {
    state.nextPortalMode = state.nextPortalMode === "fly" ? "land" : "fly";
  }
  if (type === "gravityPortal") {
    state.nextGravityPortalMode = state.nextGravityPortalMode === "on" ? "off" : "on";
  }

  state.obstacles.push({
    x: W + 50 + offset,
    w,
    h,
    type,
    moving,
    lift: type === "platform" ? 60 + randForLevel(levelIndex) * 120 : 0,
    portalY: type === "portal" || type === "gravityPortal" ? 0 : 0,
    portalMode,
    gravityPortalMode,
    used: false,
    yOffset: 0,
    moveAmp: moving ? 14 + randForLevel(levelIndex) * 20 : 0,
    moveRate: moving ? 2.7 + randForLevel(levelIndex) * 1.2 : 0,
    movePhase: randForLevel(levelIndex) * Math.PI * 2,
    passed: false,
  });
  state.spawnCount += 1;
}

function getObstacleRect(o) {
  if (o.type === "platform") {
    return {
      x: o.x,
      y: GROUND_Y - o.lift + o.yOffset,
      w: o.w,
      h: o.h,
    };
  }

  if (o.type === "portal" || o.type === "gravityPortal") {
    return {
      x: o.x,
      y: o.portalY + o.yOffset,
      w: o.w,
      h: o.h,
    };
  }

  return {
    x: o.x,
    y: GROUND_Y + o.yOffset - o.h,
    w: o.w,
    h: o.h,
  };
}

function jump() {
  if (state.menuOpen || state.entering) return;
  startMusic();

  if (!state.running) {
    reset();
    return;
  }

  if (state.gravityFlipMode) {
    state.gravitySign *= -1;
    state.player.vy = 0;
    return;
  }

  if (state.isFlying) {
    state.player.vy = Math.min(state.player.vy, -220);
    return;
  }

  if (state.canJump) {
    state.player.vy = -state.jumpPower;
    state.player.spinActive = true;
    state.player.spinProgress = 0;
    state.player.spinStart = state.player.rotation;
    state.player.spinTarget = state.player.rotation + Math.PI * 2;
    state.canJump = false;
  }
}

function circleRectCollision(circle, rect) {
  const closestX = Math.max(rect.x, Math.min(circle.x, rect.x + rect.w));
  const closestY = Math.max(rect.y, Math.min(circle.y, rect.y + rect.h));
  const dx = circle.x - closestX;
  const dy = circle.y - closestY;
  return dx * dx + dy * dy < circle.radius * circle.radius;
}

function drawCourt(level) {
  const theme = level.theme;
  const sport = SPORTS[state.selectedSport];
  ctx.fillStyle = theme.sky;
  ctx.fillRect(0, 0, W, H);

  for (let i = 0; i < 12; i++) {
    ctx.fillStyle = i % 2 ? theme.stripeA : theme.stripeB;
    ctx.fillRect((i * W) / 12, 0, W / 12, H);
  }

  const tint =
    sport.id === "basketball"
      ? "rgba(234,111,33,0.08)"
      : sport.id === "football"
        ? "rgba(22,101,52,0.1)"
        : "rgba(15,118,110,0.08)";
  ctx.fillStyle = tint;
  ctx.fillRect(0, 0, W, H);

  // Ceiling spikes for advanced gravity-flip sections.
  ctx.fillStyle = "rgba(255,255,255,0.75)";
  const offset = getTopSpikeOffset();
  for (const seg of state.topSpikeSegments) {
    for (const wrap of [offset, offset - W]) {
      const start = seg.start + wrap;
      const end = seg.end + wrap;
      if (end < 0 || start > W) continue;

      for (let x = start; x < end; x += 28) {
        ctx.beginPath();
        ctx.moveTo(x, 2);
        ctx.lineTo(x + 14, TOP_SPIKE_BAND);
        ctx.lineTo(x + 28, 2);
        ctx.closePath();
        ctx.fill();
      }
    }
  }

  if (theme.deco === "spotlight") {
    ctx.fillStyle = "rgba(255,255,255,0.18)";
    ctx.beginPath();
    ctx.arc(W * 0.5, H * 0.2, 95, 0, Math.PI * 2);
    ctx.fill();
  } else if (theme.deco === "streaks") {
    ctx.strokeStyle = "rgba(255,255,255,0.2)";
    ctx.lineWidth = 3;
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo(70 + i * 150, 40);
      ctx.lineTo(30 + i * 150, 140);
      ctx.stroke();
    }
  } else if (theme.deco === "arrows") {
    ctx.fillStyle = "rgba(255,255,255,0.17)";
    for (let i = 0; i < 5; i++) {
      const x = 110 + i * 170;
      ctx.beginPath();
      ctx.moveTo(x, 65);
      ctx.lineTo(x + 28, 84);
      ctx.lineTo(x, 103);
      ctx.closePath();
      ctx.fill();
    }
  } else if (theme.deco === "grid") {
    ctx.strokeStyle = "rgba(255,255,255,0.16)";
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 9; i++) {
      const y = 22 + i * 30;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
  } else if (theme.deco === "clouds") {
    ctx.fillStyle = "rgba(255,255,255,0.26)";
    for (let i = 0; i < 4; i++) {
      const x = 140 + i * 220;
      ctx.beginPath();
      ctx.arc(x, 78, 20, 0, Math.PI * 2);
      ctx.arc(x + 20, 68, 24, 0, Math.PI * 2);
      ctx.arc(x + 42, 78, 18, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (theme.deco === "bricks") {
    ctx.strokeStyle = "rgba(255,230,220,0.2)";
    ctx.lineWidth = 2;
    for (let y = 28; y < 148; y += 24) {
      for (let x = 0; x < W; x += 80) {
        const offset = (Math.floor(y / 24) % 2) * 40;
        ctx.strokeRect(x + offset, y, 78, 22);
      }
    }
  } else if (theme.deco === "towers") {
    ctx.fillStyle = "rgba(15, 23, 42, 0.24)";
    for (let i = 0; i < 8; i++) {
      const x = i * 130;
      const h = 40 + (i % 4) * 24;
      ctx.fillRect(x, 160 - h, 58, h);
    }
  } else if (theme.deco === "cones") {
    ctx.fillStyle = "rgba(255,255,255,0.18)";
    for (let i = 0; i < 10; i++) {
      const x = 30 + i * 95;
      ctx.beginPath();
      ctx.moveTo(x, 132);
      ctx.lineTo(x + 12, 106);
      ctx.lineTo(x + 24, 132);
      ctx.closePath();
      ctx.fill();
    }
  } else if (theme.deco === "pulse") {
    const pulse = 0.08 + Math.abs(Math.sin(state.t * 4.5)) * 0.14;
    ctx.fillStyle = `rgba(255,255,255,${pulse.toFixed(3)})`;
    for (let i = 0; i < 6; i++) {
      ctx.fillRect(70 + i * 150, 32, 14, 92);
    }
  } else if (theme.deco === "trophy") {
    ctx.fillStyle = "rgba(255,255,255,0.24)";
    ctx.beginPath();
    ctx.moveTo(W * 0.5 - 30, 50);
    ctx.lineTo(W * 0.5 + 30, 50);
    ctx.lineTo(W * 0.5 + 16, 82);
    ctx.lineTo(W * 0.5 - 16, 82);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(W * 0.5 - 10, 82, 20, 22);
    ctx.fillRect(W * 0.5 - 24, 104, 48, 8);
  }

  ctx.fillStyle = theme.paint;
  ctx.fillRect(0, GROUND_Y + 2, W, 80);

  ctx.strokeStyle = theme.line;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, GROUND_Y + 2);
  ctx.lineTo(W, GROUND_Y + 2);
  ctx.stroke();

  if (sport.id === "basketball") {
    ctx.beginPath();
    ctx.arc(W * 0.5, GROUND_Y + 2, 66, Math.PI, 0);
    ctx.stroke();
  } else if (sport.id === "football") {
    ctx.strokeStyle = sport.line;
    ctx.lineWidth = 2.6;
    for (let x = 46; x < W; x += 84) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, GROUND_Y + 2);
      ctx.stroke();
    }
  } else if (sport.id === "soccer") {
    ctx.beginPath();
    ctx.moveTo(W * 0.5, 0);
    ctx.lineTo(W * 0.5, GROUND_Y + 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(W * 0.5, GROUND_Y * 0.45, 48, 0, Math.PI * 2);
    ctx.stroke();
  }
}

function drawSkinOverlay(radius) {
  if (!state.skinsUnlocked) return;
  const skin = SKINS[state.selectedSkin] || SKINS[0];
  if (skin.id === "classic") return;

  if (skin.id === "flame") {
    ctx.fillStyle = "rgba(220,38,38,0.42)";
    ctx.fillRect(-radius, -radius, radius * 2, radius * 2);
    ctx.fillStyle = "rgba(251,146,60,0.9)";
    ctx.fillRect(-radius + 3, radius * 0.15, radius * 0.5, radius * 0.78);
    ctx.fillRect(-radius * 0.1, -radius * 0.35, radius * 0.44, radius * 1.35);
    ctx.fillRect(radius * 0.36, -radius * 0.05, radius * 0.5, radius * 0.98);
  } else if (skin.id === "ice") {
    ctx.fillStyle = "rgba(59,130,246,0.32)";
    ctx.fillRect(-radius, -radius, radius * 2, radius * 2);
    ctx.strokeStyle = "rgba(186,230,253,0.95)";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-radius, -radius * 0.2);
    ctx.lineTo(radius, -radius * 0.6);
    ctx.moveTo(-radius * 0.5, radius);
    ctx.lineTo(radius * 0.75, -radius * 0.2);
    ctx.stroke();
  } else if (skin.id === "neon") {
    ctx.fillStyle = "rgba(15,23,42,0.55)";
    ctx.fillRect(-radius, -radius, radius * 2, radius * 2);
    ctx.strokeStyle = "rgba(34,211,238,0.92)";
    ctx.lineWidth = 2;
    ctx.strokeRect(-radius + 2, -radius + 2, radius * 2 - 4, radius * 2 - 4);
    ctx.strokeStyle = "rgba(217,70,239,0.92)";
    ctx.strokeRect(-radius + 7, -radius + 7, radius * 2 - 14, radius * 2 - 14);
  } else if (skin.id === "camo") {
    ctx.fillStyle = "rgba(22,101,52,0.34)";
    ctx.fillRect(-radius, -radius, radius * 2, radius * 2);
    ctx.fillStyle = "rgba(101,163,13,0.92)";
    ctx.fillRect(-radius * 0.9, -radius * 0.45, radius * 0.8, radius * 0.45);
    ctx.fillRect(radius * 0.06, -radius * 0.84, radius * 0.82, radius * 0.5);
    ctx.fillRect(-radius * 0.36, radius * 0.1, radius * 0.95, radius * 0.72);
  } else if (skin.id === "gold") {
    ctx.fillStyle = "rgba(250,204,21,0.5)";
    ctx.fillRect(-radius, -radius, radius * 2, radius * 2);
    ctx.strokeStyle = "rgba(133,77,14,0.9)";
    ctx.lineWidth = 2;
    ctx.strokeRect(-radius + 2.5, -radius + 2.5, radius * 2 - 5, radius * 2 - 5);
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.fillRect(-radius * 0.35, -radius * 0.35, radius * 0.7, radius * 0.18);
  } else if (skin.id === "galaxy") {
    ctx.fillStyle = "rgba(30,41,59,0.58)";
    ctx.fillRect(-radius, -radius, radius * 2, radius * 2);
    ctx.fillStyle = "rgba(129,140,248,0.92)";
    ctx.fillRect(-radius * 0.65, -radius * 0.65, 4, 4);
    ctx.fillRect(radius * 0.1, -radius * 0.25, 3.5, 3.5);
    ctx.fillRect(-radius * 0.15, radius * 0.3, 3, 3);
    ctx.fillRect(radius * 0.48, radius * 0.45, 4, 4);
  } else if (skin.id === "pixel") {
    ctx.fillStyle = "rgba(17,24,39,0.5)";
    ctx.fillRect(-radius, -radius, radius * 2, radius * 2);
    const block = Math.max(3, Math.floor(radius * 0.26));
    ctx.fillStyle = "rgba(34,197,94,0.92)";
    for (let y = -radius + 2; y < radius - 2; y += block * 2) {
      for (let x = -radius + 2; x < radius - 2; x += block * 2) {
        ctx.fillRect(x, y, block, block);
      }
    }
  }
}

function drawPlayer(p) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rotation);

  const sport = SPORTS[state.selectedSport];
  const style =
    sport.id === "football"
      ? { fill: "#8b5e34", line: "#fef3c7", accent: "#fef3c7" }
      : sport.id === "soccer"
        ? { fill: "#f8fafc", line: "#111827", accent: "#111827" }
        : { fill: "#ea6f21", line: "#4b2a13", accent: "#4b2a13" };

  if (state.gravityFlipMode) {
    // Spider form in gravity-flip mode.
    ctx.fillStyle = style.fill;
    ctx.strokeStyle = style.line;
    ctx.lineWidth = 2.4;

    ctx.beginPath();
    ctx.moveTo(0, -p.radius);
    ctx.lineTo(p.radius * 0.92, -p.radius * 0.2);
    ctx.lineTo(p.radius * 0.55, p.radius * 0.88);
    ctx.lineTo(-p.radius * 0.55, p.radius * 0.88);
    ctx.lineTo(-p.radius * 0.92, -p.radius * 0.2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = style.line;
    ctx.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      const y = -p.radius * 0.45 + i * (p.radius * 0.38);
      const x = p.radius * 0.45;
      ctx.beginPath();
      ctx.moveTo(-x, y);
      ctx.lineTo(-p.radius * 1.35, y - 6);
      ctx.moveTo(x, y);
      ctx.lineTo(p.radius * 1.35, y - 6);
      ctx.stroke();
    }

    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.arc(-p.radius * 0.23, -p.radius * 0.2, 3.2, 0, Math.PI * 2);
    ctx.arc(p.radius * 0.23, -p.radius * 0.2, 3.2, 0, Math.PI * 2);
    ctx.fill();
    drawSkinOverlay(p.radius);

    ctx.restore();
    return;
  }

  if (state.isFlying) {
    // Wing set for fly mode.
    ctx.fillStyle = "rgba(255,255,255,0.95)";
    ctx.beginPath();
    ctx.ellipse(-p.radius - 8, -6, 14, 8, -0.5, 0, Math.PI * 2);
    ctx.ellipse(-p.radius - 12, 6, 12, 7, -0.3, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(p.radius + 8, -6, 14, 8, 0.5, 0, Math.PI * 2);
    ctx.ellipse(p.radius + 12, 6, 12, 7, 0.3, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "rgba(148,163,184,0.9)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-p.radius - 18, -8);
    ctx.lineTo(-p.radius - 2, -2);
    ctx.moveTo(-p.radius - 16, 8);
    ctx.lineTo(-p.radius - 2, 4);
    ctx.moveTo(p.radius + 18, -8);
    ctx.lineTo(p.radius + 2, -2);
    ctx.moveTo(p.radius + 16, 8);
    ctx.lineTo(p.radius + 2, 4);
    ctx.stroke();
  }

  const side = p.radius * 2;
  ctx.fillStyle = style.fill;
  ctx.fillRect(-p.radius, -p.radius, side, side);
  ctx.strokeStyle = style.line;
  ctx.lineWidth = 2.3;
  ctx.strokeRect(-p.radius, -p.radius, side, side);

  if (sport.id === "basketball") {
    ctx.strokeStyle = style.line;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-p.radius, 0);
    ctx.lineTo(p.radius, 0);
    ctx.moveTo(0, -p.radius);
    ctx.lineTo(0, p.radius);
    ctx.stroke();
  } else if (sport.id === "soccer") {
    ctx.fillStyle = style.accent;
    ctx.fillRect(-3.5, -3.5, 7, 7);
    ctx.fillRect(-p.radius * 0.55, -p.radius * 0.55, 6, 6);
    ctx.fillRect(p.radius * 0.35, -p.radius * 0.55, 6, 6);
    ctx.fillRect(-p.radius * 0.55, p.radius * 0.35, 6, 6);
    ctx.fillRect(p.radius * 0.35, p.radius * 0.35, 6, 6);
  } else if (sport.id === "football") {
    ctx.strokeStyle = style.accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-p.radius * 0.42, 0);
    ctx.lineTo(p.radius * 0.42, 0);
    ctx.moveTo(-p.radius * 0.2, -p.radius * 0.13);
    ctx.lineTo(-p.radius * 0.2, p.radius * 0.13);
    ctx.moveTo(0, -p.radius * 0.13);
    ctx.lineTo(0, p.radius * 0.13);
    ctx.moveTo(p.radius * 0.2, -p.radius * 0.13);
    ctx.lineTo(p.radius * 0.2, p.radius * 0.13);
    ctx.stroke();
  }
  drawSkinOverlay(p.radius);

  ctx.restore();
}

function drawObstacle(o) {
  const y = GROUND_Y + o.yOffset;
  const sport = SPORTS[state.selectedSport];

  if (o.type === "portal" || o.type === "gravityPortal") {
    const top = o.portalY + o.yOffset;
    const cx = o.x + o.w * 0.5;
    const cy = top + o.h * 0.5;
    const glow =
      o.type === "gravityPortal" ? "#22c55e" : o.portalMode === "fly" ? "#38bdf8" : "#f97316";

    ctx.save();
    ctx.fillStyle = `${glow}40`;
    ctx.fillRect(o.x, top, o.w, o.h);
    ctx.strokeStyle = `${glow}cc`;
    ctx.lineWidth = 3;
    ctx.strokeRect(o.x + 1.5, top + 1.5, o.w - 3, o.h - 3);

    ctx.strokeStyle = glow;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(cx, cy, Math.min(o.w, 80) * 0.38, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = "rgba(255,255,255,0.75)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, Math.min(o.w, 80) * 0.29, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "rgba(255,255,255,0.9)";
    ctx.font = "700 14px Rubik";
    ctx.textAlign = "center";
    const label = o.type === "gravityPortal" ? "GRAVITY FLIP" : o.portalMode === "fly" ? "FLY IN" : "FLY OUT";
    ctx.fillText(label, cx, 24);
    ctx.restore();
    return;
  }

  if (o.type === "platform") {
    const top = GROUND_Y - o.lift + o.yOffset;
    ctx.fillStyle = sport.id === "football" ? "#7f1d1d" : sport.id === "soccer" ? "#166534" : "#7c2d12";
    ctx.fillRect(o.x, top, o.w, o.h);
    ctx.fillStyle = sport.id === "football" ? "#fef3c7" : sport.id === "soccer" ? "#dcfce7" : "#fbbf24";
    ctx.fillRect(o.x + 4, top + 4, o.w - 8, 5);
    return;
  }

  if (o.type === "cone") {
    ctx.fillStyle = o.moving ? "#9d3918" : "#8a3e1f";
    ctx.beginPath();
    ctx.moveTo(o.x, y);
    ctx.lineTo(o.x + o.w / 2, y - o.h);
    ctx.lineTo(o.x + o.w, y);
    ctx.closePath();
    ctx.fill();
    return;
  }

  if (o.type === "hurdle") {
    const top = y - o.h;
    ctx.fillStyle = o.moving ? "#9a3412" : "#7c2d12";
    ctx.fillRect(o.x, top, o.w, o.h * 0.38);
    ctx.fillStyle = "#fbbf24";
    ctx.fillRect(o.x + 4, top + 4, o.w - 8, 4);
    ctx.fillRect(o.x + 4, top + 12, o.w - 8, 4);
    return;
  }

  if (sport.id === "football") {
    const top = y - o.h;
    const cx = o.x + o.w * 0.55;
    ctx.strokeStyle = "#fef3c7";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(cx, y);
    ctx.lineTo(cx, top + 26);
    ctx.moveTo(cx - 26, top + 26);
    ctx.lineTo(cx + 26, top + 26);
    ctx.moveTo(cx - 26, top + 26);
    ctx.lineTo(cx - 26, top);
    ctx.moveTo(cx + 26, top + 26);
    ctx.lineTo(cx + 26, top);
    ctx.stroke();
    return;
  }

  if (sport.id === "soccer") {
    const top = y - o.h;
    ctx.strokeStyle = "#f8fafc";
    ctx.lineWidth = 4;
    ctx.strokeRect(o.x, top, o.w + 20, o.h * 0.44);
    ctx.strokeStyle = "rgba(255,255,255,0.65)";
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 4; i++) {
      const nx = o.x + 4 + i * ((o.w + 12) / 3);
      ctx.beginPath();
      ctx.moveTo(nx, top + 4);
      ctx.lineTo(nx, top + o.h * 0.44 - 4);
      ctx.stroke();
    }
    return;
  }

  const poleX = o.x + o.w * 0.45;
  const boardY = y - o.h;

  ctx.fillStyle = "#5f3e2c";
  ctx.fillRect(poleX, boardY + 30, 10, o.h - 30);

  ctx.fillStyle = o.moving ? "#ffedd5" : "#f3f4f6";
  ctx.fillRect(o.x - 8, boardY, o.w + 24, 46);

  ctx.strokeStyle = "#db4c1d";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(o.x + o.w * 0.56, boardY + 52, 12, 0, Math.PI);
  ctx.stroke();

  ctx.strokeStyle = "#f1f5f9";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(o.x + o.w * 0.45, boardY + 52);
  ctx.lineTo(o.x + o.w * 0.65, boardY + 52);
  ctx.stroke();
}

function update(dt) {
  state.t += dt;
  state.portalGraceTimer = Math.max(0, state.portalGraceTimer - dt);

  if (state.menuOpen) return;

  if (state.entering) {
    state.entryTimer += dt;
    const progress = Math.min(1, state.entryTimer / state.entryDuration);
    setEntryProgress(progress);
    if (progress >= 1) {
      state.entering = false;
      state.running = true;
      entryProgressEl.classList.add("hidden");
    }
    return;
  }

  if (state.deathFx && state.deathFx.t < state.deathFx.duration) {
    state.deathFx.t += dt;
  }

  if (!state.running) return;

  state.spawnTimer += dt;

  updateDifficulty();

  const level = LEVELS[state.levelIndex];

  if (state.spawnTimer > state.spawnEvery) {
    state.spawnTimer = 0;
    setSpawnEvery(level);

    spawnObstacle();

    if (randForLevel() < level.pairChance) {
      const gap = 74 + randForLevel() * 54;
      spawnObstacle(gap, false);
    }
    if (randForLevel() < level.tripleChance) {
      const gap = 126 + randForLevel() * 66;
      spawnObstacle(gap, false);
    }
  }

  const gravityWave =
    level.gravityWaveAmp > 0
      ? 1 + Math.sin(state.t * level.gravityWaveRate) * level.gravityWaveAmp
      : 1;
  const effectiveGravity =
    state.gravity *
    gravityWave *
    (state.isFlying ? 0.42 : 1) *
    (state.gravityFlipMode ? state.gravitySign : 1);
  const prevBottom = state.player.y + state.player.radius;
  state.player.vy += effectiveGravity * dt;
  if (state.isFlying && input.holdRise) {
    state.player.vy -= 920 * dt;
    state.player.vy = Math.max(state.player.vy, -320);
  }
  if (state.isFlying) {
    state.player.vy = Math.min(state.player.vy, 520);
  }
  state.player.y += state.player.vy * dt;
  if (state.isFlying || state.gravityFlipMode) {
    state.player.rotation += (state.player.vy / 1200) * dt * 12;
  } else if (state.player.spinActive) {
    state.player.spinProgress = Math.min(1, state.player.spinProgress + dt / state.player.spinDuration);
    state.player.rotation =
      state.player.spinStart + (state.player.spinTarget - state.player.spinStart) * state.player.spinProgress;
    if (state.player.spinProgress >= 1) {
      state.player.spinActive = false;
      state.player.rotation = state.player.spinTarget;
    }
  }

  state.speed += dt * 7.2;
  const pulse = level.pulseAmp ? Math.sin(state.t * level.pulseRate) * level.pulseAmp : 0;
  const laneSpeed = Math.max(200, state.speed + level.speedBoost + pulse);
  const displayedSpeed = laneSpeed / 300;
  speedEl.textContent = `${displayedSpeed.toFixed(1)}x`;

  let supportTop = null;

  for (const o of state.obstacles) {
    o.x -= laneSpeed * dt;

    if (o.moving) {
      o.yOffset = Math.sin(state.t * o.moveRate + o.movePhase) * o.moveAmp;
    }

    const rect = getObstacleRect(o);

    if ((o.type === "portal" || o.type === "gravityPortal") && !o.used) {
      const overlapX =
        state.player.x + state.player.radius > rect.x &&
        state.player.x - state.player.radius < rect.x + rect.w;
      if (overlapX) {
        o.used = true;
        state.portalGraceTimer = 0.65;

        if (o.type === "gravityPortal") {
          const enableFlip = o.gravityPortalMode === "on";
          state.gravityFlipMode = enableFlip;
          state.isFlying = false;
          state.player.spinActive = false;
          state.player.spinProgress = 0;
          state.canJump = false;
          state.player.radius = enableFlip ? 22 : BASE_PLAYER_RADIUS;
          state.gravitySign = 1;
          state.player.vy = 0;
          state.player.y = Math.min(state.player.y, GROUND_Y - state.player.radius - 12);
        } else {
          state.isFlying = o.portalMode === "fly";
          state.gravityFlipMode = false;
          state.player.spinActive = false;
          state.player.spinProgress = 0;
          state.gravitySign = 1;
          state.player.radius = BASE_PLAYER_RADIUS;
          state.canJump = false;
          if (!state.isFlying) {
            state.player.vy = Math.min(state.player.vy, 180);
          } else {
            state.player.y = Math.min(state.player.y, GROUND_Y - 140);
            state.player.vy = Math.min(state.player.vy, -120);
          }
        }
      }
    }

    if (o.type === "platform") {
      const halfWidth = state.player.radius * 0.75;
      const playerBottom = state.player.y + state.player.radius;
      const overlapX =
        state.player.x + halfWidth > rect.x && state.player.x - halfWidth < rect.x + rect.w;

      if (
        overlapX &&
        state.player.vy >= 0 &&
        prevBottom <= rect.y + 10 &&
        playerBottom >= rect.y - 8
      ) {
        supportTop = supportTop === null ? rect.y : Math.max(supportTop, rect.y);
      }
    }

    if (o.type === "backboard") {
      rect.x += 9;
      rect.w = Math.max(7, rect.w - 16);
      rect.h = Math.max(24, rect.h * 0.42);
      rect.y = GROUND_Y + o.yOffset - rect.h;
    }

    if (
      state.portalGraceTimer <= 0 &&
      o.type !== "platform" &&
      o.type !== "portal" &&
      o.type !== "gravityPortal" &&
      circleRectCollision(state.player, rect)
    ) {
      triggerDeath(state.player.x, state.player.y);
    }

    if (!o.passed && o.x + o.w < state.player.x) {
      o.passed = true;
      state.score += 1;
      scoreEl.textContent = String(state.score);

      if (state.score > best) {
        best = state.score;
        localStorage.setItem("james-dash-best", String(best));
        bestEl.textContent = String(best);
      }

      if (state.score > worldRecord) {
        worldRecord = state.score;
        localStorage.setItem("james-dash-world-record", String(worldRecord));
        worldRecordEl.textContent = String(worldRecord);
      }
    }
  }

  if (supportTop !== null && state.player.y + state.player.radius >= supportTop - 10) {
    state.player.y = supportTop - state.player.radius;
    state.player.vy = 0;
    state.player.rotation *= 0.85;
    if (!state.isFlying && !state.gravityFlipMode && state.player.spinActive) {
      state.player.rotation = state.player.spinTarget;
      state.player.spinActive = false;
      state.player.spinProgress = 0;
    }
    state.canJump = true;
  }

  if (state.player.y > GROUND_Y - state.player.radius) {
    state.player.y = GROUND_Y - state.player.radius;
    state.player.vy = 0;
    state.player.rotation *= 0.75;
    if (!state.isFlying && !state.gravityFlipMode && state.player.spinActive) {
      state.player.rotation = state.player.spinTarget;
      state.player.spinActive = false;
      state.player.spinProgress = 0;
    }
    state.canJump = true;
  } else if (supportTop === null) {
    state.canJump = false;
  }

  const topLimitY = TOP_SPIKE_BAND + state.player.radius;
  if (state.player.y < topLimitY) {
    state.player.y = topLimitY;
    if (state.player.vy < 0) {
      state.player.vy = 0;
    }
  }

  if (state.player.y - state.player.radius <= TOP_SPIKE_BAND) {
    const playerLeft = state.player.x - state.player.radius;
    const playerRight = state.player.x + state.player.radius;
    const onSpikeSegment = isOnTopSpikeSegment(playerLeft, playerRight);
    if (onSpikeSegment) {
      triggerDeath(state.player.x, state.player.y);
    }
  }

  state.obstacles = state.obstacles.filter((o) => o.x + o.w > -120);
}

function drawOverlay() {
  if (state.running || state.entering || state.menuOpen) return;

  ctx.fillStyle = "rgba(15, 23, 42, 0.52)";
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  ctx.font = "700 52px Bangers";
  ctx.fillText("GAME OVER", W / 2, H / 2 - 10);

  ctx.font = "700 24px Rubik";
  ctx.fillText("Press Space / Tap to run it back", W / 2, H / 2 + 34);
}

function drawModeBadge() {
  if (!state.running || !state.isFlying) return;
  ctx.fillStyle = "rgba(14, 165, 233, 0.9)";
  ctx.fillRect(W - 164, 18, 146, 34);
  ctx.fillStyle = "#fff";
  ctx.font = "700 18px Rubik";
  ctx.textAlign = "center";
  ctx.fillText("FLY MODE", W - 91, 42);
}

function drawDeathFx() {
  if (!state.deathFx) return;
  const fx = state.deathFx;
  const progress = Math.min(1, fx.t / fx.duration);
  const fade = 1 - progress;

  for (const particle of fx.particles) {
    const dist = particle.speed * progress;
    const px = fx.x + Math.cos(particle.angle) * dist;
    const py = fx.y + Math.sin(particle.angle) * dist;
    ctx.fillStyle = `hsla(${particle.hue}, 95%, 55%, ${fade.toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(px, py, particle.size * fade, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = `rgba(255,255,255,${Math.max(0.2, fade).toFixed(3)})`;
  ctx.font = "700 96px Bangers";
  ctx.textAlign = "center";
  ctx.fillText("F-A-H", fx.x, fx.y - 56);
}

function render() {
  drawCourt(LEVELS[state.levelIndex]);

  for (const o of state.obstacles) {
    drawObstacle(o);
  }

  drawPlayer(state.player);
  drawDeathFx();
  drawModeBadge();
  drawOverlay();
}

let last = performance.now();
function loop(now) {
  const dt = Math.min((now - last) / 1000, 0.033);
  last = now;
  update(dt);
  render();
  requestAnimationFrame(loop);
}

window.addEventListener("keydown", (e) => {
  if (e.code === "Space" || e.code === "ArrowUp") {
    e.preventDefault();
    input.holdRise = true;
    jump();
  }
});

window.addEventListener("keyup", (e) => {
  if (e.code === "Space" || e.code === "ArrowUp") {
    input.holdRise = false;
  }
});

window.addEventListener("blur", () => {
  input.holdRise = false;
});

canvas.addEventListener("pointerdown", () => {
  input.holdRise = true;
  jump();
});
canvas.addEventListener("pointerup", () => {
  input.holdRise = false;
});
canvas.addEventListener("pointercancel", () => {
  input.holdRise = false;
});

musicToggleBtn.addEventListener("click", () => {
  state.musicEnabled = !state.musicEnabled;
  musicToggleBtn.textContent = `Music: ${state.musicEnabled ? "On" : "Off"}`;

  if (state.musicEnabled) {
    startMusic();
    if (masterGain && audioCtx) masterGain.gain.setTargetAtTime(0.06, audioCtx.currentTime, 0.04);
  } else {
    stopMusic();
  }
});

restartBtn.addEventListener("click", reset);
levelSelectOpenBtn.addEventListener("click", openLevelSelect);
homeScreenBtn.addEventListener("click", goHomeScreen);
startSelectedLevelBtn.addEventListener("click", startSelectedLevel);
skinCycleBtn.addEventListener("click", cycleSkin);
creatorUnlockEl?.addEventListener("click", () => {
  if (!state.skinsUnlocked) {
    unlockSkins();
    return;
  }
  cycleSkin();
});

buildLevelButtons();
buildSportButtons();
updateSkinUi();
openLevelSelect();
requestAnimationFrame(loop);
