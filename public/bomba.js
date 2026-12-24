const LIVES = 3;
const FUSES = { corta: [10, 25], normal: [20, 50], larga: [40, 80] }; // segundos, mínimo y máximo
const saved = load('bomba', { fuse: 'normal', voice: true, seen: [] });
const save = () => store('bomba', saved);
// Fases: ready → lit → boom → loser → ready ... → end
const game = { phase: 'off', round: 0, players: [], starter: 0, theme: '', left: 0, total: 0 };
let timer = 0;
const after = (ms, fn) => { clearTimeout(timer); timer = setTimeout(fn, ms); };

const alive = () => game.players.filter((p) => p.lives > 0);
function showText(text, mood = '') {
  for (const theme of document.querySelectorAll('.theme')) theme.textContent = text;
  $('table').className = mood;
}

function nextTheme() {
  let fresh = THEMES.filter((theme) => !saved.seen.includes(theme));
  if (!fresh.length) {
    saved.seen = [];
    fresh = THEMES.filter((theme) => theme !== game.theme);
  }
  game.theme = shuffle(fresh)[0];
  saved.seen.push(game.theme);
  save();
  showText(game.theme, 'lit');
  speak(game.theme);
}

function speak(text) {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  if (!saved.voice || !text) return;
  speechSynthesis.speak(Object.assign(new SpeechSynthesisUtterance(text), { lang: 'es-ES' }));
}

function boomSound() {
  if (!soundOn || !audio) return;
  const length = 1.4;
  const buffer = audio.createBuffer(1, audio.sampleRate * length, audio.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 2;
  const source = audio.createBufferSource();
  const filter = audio.createBiquadFilter();
  source.buffer = buffer;
  filter.type = 'lowpass';
  filter.frequency.value = 900;
  source.connect(filter).connect(audio.destination);
  source.start();
}

function newMatch() {
  // Con menos de dos nombres se juega sin contar vidas.
  game.players = (players.length > 1 ? players : []).map((name) => ({ name, lives: LIVES, rounds: 0 }));
  game.starter = Math.floor(Math.random() * game.players.length);
  game.round = 0;
  screenTo('table');
  prepare();
}

function prepare() {
  game.phase = 'ready';
  const starter = game.players[game.starter];
  showText(starter ? `Empieza ${starter.name}\n${'❤️'.repeat(starter.lives)}` : '¿Preparados?');
  $('light').hidden = false;
  $('skip').hidden = true;
}

function light() {
  if (game.phase !== 'ready') return;
  unlockAudio();
  const [min, max] = FUSES[saved.fuse];
  game.phase = 'lit';
  game.round += 1;
  game.total = (min + Math.random() * (max - min)) * 1000;
  game.left = game.total;
  $('light').hidden = true;
  $('skip').hidden = false;
  nextTheme();
  tick();
}

// El tictac se acelera, pero como la mecha dura distinto cada vez, no se sabe cuándo explota.
function tick() {
  if (game.left <= 0) return boom();
  const pause = Math.min(game.left, 380 + 620 * (game.left / game.total));
  beep([1100], 0.05);
  $('bombIcon').classList.add('tick');
  setTimeout(() => $('bombIcon').classList.remove('tick'), 130);
  after(pause, () => {
    if (!document.hidden) game.left -= pause; // si se cambia de app, la mecha espera
    tick();
  });
}

function boom() {
  game.phase = 'boom';
  $('skip').hidden = true;
  speak('');
  showText('💥 ¡BOOM! 💥', 'boom');
  boomSound();
  navigator.vibrate?.([400, 100, 400]);
  after(2000, game.players.length ? askLoser : prepare);
}

function askLoser() {
  game.phase = 'loser';
  const option = (label, className, action) => {
    const button = el('button', { type: 'button', textContent: label, className });
    button.addEventListener('click', action);
    return button;
  };
  $('losers').replaceChildren(
    ...alive().map((p) => option(`${p.name} ${'❤️'.repeat(p.lives)}`, '', () => lose(p))),
    option('Nadie, repetimos', 'secondary', () => { game.round -= 1; screenTo('table'); prepare(); })
  );
  screenTo('loser');
}

function lose(player) {
  player.lives -= 1;
  for (const p of alive()) p.rounds = game.round;
  if (alive().length === 1) return finish();
  // Empieza quien ha perdido; si ha quedado fuera, el siguiente en la mesa.
  game.starter = game.players.indexOf(player);
  while (!game.players[game.starter].lives) game.starter = (game.starter + 1) % game.players.length;
  screenTo('table');
  prepare();
}

function finish() {
  game.phase = 'end';
  beep([523, 659, 784], 0.18);
  $('endTitle').textContent = `¡Gana ${alive()[0].name}! 🎉`;
  renderRanking($('ranking'), game.players.map((p) => ({ name: p.name, score: p.rounds })), ['ronda', 'rondas']);
  screenTo('end');
}

const commitName = setupPlayers($('playersBox'));
for (const input of document.querySelectorAll('[name=fuse]')) {
  input.checked = input.value === saved.fuse;
  input.addEventListener('change', () => { saved.fuse = input.value; save(); });
}
$('voice').checked = saved.voice;
$('voice').addEventListener('change', () => { saved.voice = $('voice').checked; save(); });
$('start').addEventListener('click', () => { commitName(); unlockAudio(); keepAwake(); newMatch(); });
$('light').addEventListener('click', light);
$('skip').addEventListener('click', () => { if (game.phase === 'lit') nextTheme(); });
$('quit').addEventListener('click', () => { clearTimeout(timer); speak(''); game.phase = 'off'; screenTo('home'); });
$('again').addEventListener('click', newMatch);
$('goHome').addEventListener('click', () => screenTo('home'));
document.addEventListener('visibilitychange', () => { if (!document.hidden && !['off', 'end'].includes(game.phase)) keepAwake(); });
