const $ = (id) => document.getElementById(id);
const STORE = 'frentazo';
const MIX = { id: 'mezcla', name: 'Mezcla', emoji: '🎲', hint: 'Un poco de todo', words: [...new Set(CATEGORIES.flatMap((c) => c.words))] };
const ALL = [MIX, ...CATEGORIES];

// ---------- Ajustes y palabras ya vistas (solo en este dispositivo) ----------
const saved = { seconds: 60, sound: true, touch: false, seen: {} };
try { Object.assign(saved, JSON.parse(localStorage.getItem(STORE)) || {}); } catch { /* sin datos guardados */ }
function save() {
  try { localStorage.setItem(STORE, JSON.stringify(saved)); } catch { /* modo privado */ }
}

function shuffle(list) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// Una palabra no se repite hasta que han salido todas las de su categoría.
function nextWord() {
  if (!game.queue.length) {
    const seen = new Set(saved.seen[game.category.id] || []);
    let fresh = game.category.words.filter((w) => !seen.has(w));
    if (!fresh.length) {
      saved.seen[game.category.id] = [];
      fresh = game.category.words.filter((w) => w !== game.word);
    }
    game.queue = shuffle(fresh);
  }
  const word = game.queue.pop();
  (saved.seen[game.category.id] ||= []).push(word);
  save();
  return word;
}

// ---------- Sonido ----------
let audio = null;
function unlockAudio() {
  const Context = window.AudioContext || window.webkitAudioContext;
  if (!saved.sound || !Context) return;
  audio ||= new Context();
  audio.resume().catch(() => {});
}
function beep(notes, length = 0.13) {
  if (!saved.sound || !audio) return;
  notes.forEach((frequency, i) => {
    const start = audio.currentTime + i * length;
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.frequency.value = frequency;
    oscillator.type = 'triangle';
    gain.gain.setValueAtTime(0.35, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + length);
    oscillator.connect(gain).connect(audio.destination);
    oscillator.start(start);
    oscillator.stop(start + length);
  });
}

// ---------- Inclinación ----------
// `facing` indica hacia dónde mira la pantalla: 1 = techo, 0 = al frente (en la frente), -1 = suelo.
// Se calcula con la gravedad, así que da igual hacia qué lado se gire el móvil.
// Los umbrales son el seno del ángulo de inclinación respecto a la vertical.
const NEUTRAL = 0.45; // unos 27°: por debajo, el móvil ha vuelto a la frente
const TILTED = 0.57; // unos 35°: por encima, cuenta como acierto o pasar
const sensor = { ready: false, facing: 0, side: 0 };
function onOrientation(event) {
  if (event.beta === null || event.gamma === null) return;
  const beta = (event.beta * Math.PI) / 180;
  const gamma = (event.gamma * Math.PI) / 180;
  sensor.ready = true;
  sensor.facing = Math.cos(beta) * Math.cos(gamma);
  sensor.side = -Math.cos(beta) * Math.sin(gamma); // > 0: el borde derecho del móvil queda arriba
  rotateStage();
  onTilt();
}
async function startSensor() {
  sensor.ready = false;
  if (saved.touch || typeof DeviceOrientationEvent === 'undefined') return;
  try {
    // iPhone: hay que pedir permiso, y solo se puede tras un toque.
    if (DeviceOrientationEvent.requestPermission && await DeviceOrientationEvent.requestPermission() !== 'granted') return;
    window.addEventListener('deviceorientation', onOrientation);
  } catch { /* sin permiso: se juega con botones */ }
}

// ---------- Pantalla ----------
let wakeLock = null;
async function keepAwake() {
  try { wakeLock = await navigator.wakeLock.request('screen'); } catch { /* no disponible */ }
}
async function enterFullscreen() {
  try {
    await document.documentElement.requestFullscreen({ navigationUI: 'hide' });
    if (game.phase === 'off') return leaveFullscreen(); // se ha salido mientras tanto
    await screen.orientation.lock('landscape');
  } catch { /* iPhone y ordenador: se gira con CSS */ }
}
function leaveFullscreen() {
  wakeLock?.release().catch(() => {});
  wakeLock = null;
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
}

let turn = 90;
function rotateStage() {
  const { innerWidth: w, innerHeight: h } = window;
  const portrait = h > w;
  if (Math.abs(sensor.side) > 0.5) turn = sensor.side > 0 ? 90 : -90;
  const style = $('stage').style;
  const next = [portrait ? `${h}px` : `${w}px`, portrait ? `${w}px` : `${h}px`, portrait ? `${turn}deg` : '0deg'];
  if (next.join() === rotateStage.last) return;
  rotateStage.last = next.join();
  style.setProperty('--stage-w', next[0]);
  style.setProperty('--stage-h', next[1]);
  style.setProperty('--stage-r', next[2]);
  fitWord();
}

// La letra más grande que cabe sin cortar palabras.
function fitWord() {
  const box = $('wordBox');
  const word = $('word');
  if (!box.clientHeight) return;
  let low = 16;
  let high = 260;
  while (high - low > 2) {
    const size = (low + high) / 2;
    word.style.fontSize = `${size}px`;
    if (word.scrollWidth <= box.clientWidth && word.offsetHeight <= box.clientHeight) low = size;
    else high = size;
  }
  word.style.fontSize = `${low}px`;
}
function show(text, help = '', mood = '') {
  $('word').textContent = text;
  $('help').textContent = help;
  $('game').className = mood;
  fitWord();
}
function screenTo(id) {
  for (const name of ['home', 'results', 'game']) $(name).hidden = name !== id;
  window.scrollTo(0, 0);
}

// ---------- Partida ----------
// Fases: wait (colocarse el móvil) → count (3, 2, 1) → play ⇄ feedback → end
const game = { phase: 'off', round: 0, category: null, queue: [], word: '', log: [], left: 0, deadline: 0 };
let timers = [];
function later(fn, ms) {
  timers.push(setTimeout(fn, ms));
}
function clearTimers() {
  timers.forEach(clearTimeout);
  timers = [];
}

async function start(category) {
  if (game.phase !== 'off') return;
  const round = game.round += 1;
  Object.assign(game, { phase: 'starting', category, queue: [], word: '', log: [], left: saved.seconds * 1000 });
  unlockAudio();
  await startSensor(); // antes que nada: iPhone exige que siga siendo parte del toque
  if (round !== game.round) return;
  enterFullscreen(); // sin await: en Chrome de Android puede no responder nunca y dejaría el juego sin abrir
  keepAwake();
  screenTo('game');
  $('timer').textContent = '';
  $('timer').className = '';
  $('touchButtons').hidden = true;
  rotateStage();
  game.phase = 'wait';
  show('Móvil en la frente', saved.touch ? '' : 'Acierto: inclina hacia el suelo · Pasar: inclina hacia el techo');
  if (saved.touch) later(countdown, 1500);
  else later(() => { if (!sensor.ready) countdown(); else onTilt(); }, 1500);
}

function countdown(number = 3) {
  game.phase = 'count';
  if (number === 0) return play();
  show(String(number), game.category.hint);
  beep([440]);
  later(() => countdown(number - 1), 1000);
}

function play() {
  $('touchButtons').hidden = sensor.ready;
  game.deadline = performance.now() + game.left;
  beep([660, 880]);
  tick();
  showWord();
}

function showWord() {
  game.phase = 'play';
  game.word = nextWord();
  show(game.word);
}

let neutralSince = 0;
function onTilt() {
  const facing = sensor.facing;
  const neutral = Math.abs(facing) < NEUTRAL;
  if (game.phase === 'wait') {
    // Empieza solo cuando el móvil lleva un momento apaisado y en la frente.
    if (!neutral || Math.abs(sensor.side) < 0.6) neutralSince = 0;
    else if (!neutralSince) neutralSince = performance.now();
    else if (performance.now() - neutralSince > 900) {
      neutralSince = 0;
      clearTimers();
      countdown();
    }
  } else if (game.phase === 'play') {
    if (facing < -TILTED) answer(true);
    else if (facing > TILTED) answer(false);
  } else if (game.phase === 'return' && neutral) {
    showWord();
  }
}

function answer(ok) {
  if (game.phase !== 'play') return;
  game.log.push({ word: game.word, ok });
  game.phase = 'feedback';
  show(ok ? '¡Bien!' : 'Paso', '', ok ? 'ok' : 'pass');
  beep(ok ? [660, 990] : [260, 200]);
  navigator.vibrate?.(ok ? 120 : [50, 60, 50]);
  // Con sensor, la siguiente palabra sale en cuanto el móvil vuelve a la frente.
  later(() => {
    if (sensor.ready) { game.phase = 'return'; onTilt(); } else showWord();
  }, sensor.ready ? 200 : 450);
}

function tick() {
  if (document.hidden) return later(tick, 100); // en pausa
  game.left = Math.max(0, game.deadline - performance.now());
  const seconds = Math.ceil(game.left / 1000);
  if ($('timer').textContent !== String(seconds)) {
    $('timer').textContent = seconds;
    $('timer').className = seconds <= 10 ? 'hurry' : '';
    if (seconds <= 5 && seconds > 0) beep([520], 0.08);
  }
  if (game.left <= 0) return finish();
  later(tick, 100);
}

function finish() {
  clearTimers();
  if (game.phase === 'play') game.log.push({ word: game.word, ok: false, late: true });
  game.phase = 'end';
  $('touchButtons').hidden = true;
  show('¡Tiempo!', '', 'end');
  beep([523, 392, 262], 0.25);
  navigator.vibrate?.(500);
  later(() => { stop(); renderResults(); screenTo('results'); }, 1800);
}

function stop() {
  clearTimers();
  game.phase = 'off';
  game.round += 1;
  neutralSince = 0;
  window.removeEventListener('deviceorientation', onOrientation);
  leaveFullscreen();
}

function renderResults() {
  const hits = game.log.filter((entry) => entry.ok).length;
  $('resultCategory').textContent = `${game.category.emoji} ${game.category.name}`;
  $('score').textContent = hits;
  $('scoreLabel').textContent = hits === 1 ? 'acierto' : 'aciertos';
  $('resultList').replaceChildren(...game.log.map((entry) => {
    const item = document.createElement('li');
    const button = document.createElement('button');
    const word = document.createElement('span');
    const mark = document.createElement('span');
    button.type = 'button';
    button.className = entry.ok ? 'ok' : '';
    word.textContent = entry.word;
    mark.textContent = entry.ok ? 'Acierto' : entry.late ? 'Sin tiempo' : 'Pasada';
    button.append(word, mark);
    button.addEventListener('click', () => { entry.ok = !entry.ok; renderResults(); });
    item.append(button);
    return item;
  }));
}

// ---------- Inicio ----------
$('categories').append(...ALL.map((category) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = category === MIX ? 'category mix' : 'category';
  for (const [tag, className, text] of [['span', 'emoji', category.emoji], ['span', '', category.name], ['small', '', category.hint]]) {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    button.append(element);
  }
  button.addEventListener('click', () => start(category));
  return button;
}));

for (const input of document.querySelectorAll('[name=seconds]')) {
  input.checked = Number(input.value) === saved.seconds;
  input.addEventListener('change', () => { saved.seconds = Number(input.value); save(); });
}
for (const id of ['sound', 'touch']) {
  $(id).checked = saved[id];
  $(id).addEventListener('change', () => { saved[id] = $(id).checked; save(); });
}

$('okButton').addEventListener('click', () => answer(true));
$('passButton').addEventListener('click', () => answer(false));
$('again').addEventListener('click', () => start(game.category));
$('goHome').addEventListener('click', () => screenTo('home'));

// Dos toques para salir: con el móvil en la mano es fácil tocar sin querer.
let quitArmed = 0;
$('quit').addEventListener('click', () => {
  if (performance.now() - quitArmed < 2500) {
    quitArmed = 0;
    $('quit').textContent = 'Salir';
    stop();
    screenTo('home');
    return;
  }
  quitArmed = performance.now();
  $('quit').textContent = '¿Salir? Toca otra vez';
  setTimeout(() => { $('quit').textContent = 'Salir'; }, 2500);
});

window.addEventListener('resize', () => { if (game.phase !== 'off') { rotateStage(); fitWord(); } });

// Si entra una llamada o se cambia de app, el tiempo se para.
let hiddenAt = 0;
document.addEventListener('visibilitychange', () => {
  if (game.phase === 'off') return;
  if (document.hidden) hiddenAt = performance.now();
  else {
    if (hiddenAt) game.deadline += performance.now() - hiddenAt;
    hiddenAt = 0;
    keepAwake();
  }
});

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
