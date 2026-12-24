// Utilidades compartidas por todos los juegos.
const $ = (id) => document.getElementById(id);

function el(tag, props = {}, ...children) {
  const element = Object.assign(document.createElement(tag), props);
  element.append(...children);
  return element;
}

function shuffle(list) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// Todo se guarda solo en este dispositivo.
function load(key, defaults) {
  try { return { ...defaults, ...JSON.parse(localStorage.getItem(key)) }; } catch { return { ...defaults }; }
}
function store(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* modo privado */ }
}

// ---------- Sonido ----------
let soundOn = true;
let audio = null;
function unlockAudio() {
  const Context = window.AudioContext || window.webkitAudioContext;
  if (!soundOn || !Context) return;
  audio ||= new Context();
  audio.resume().catch(() => {});
}
function beep(notes, length = 0.13) {
  if (!soundOn || !audio) return;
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

// ---------- Pantalla ----------
let wakeLock = null;
async function keepAwake() {
  try { wakeLock = await navigator.wakeLock.request('screen'); } catch { /* no disponible */ }
}
// Muestra una de las pantallas de la página (los hijos directos de body con id).
function screenTo(id) {
  for (const screen of document.querySelectorAll('body > [id]')) screen.hidden = screen.id !== id;
  window.scrollTo(0, 0);
}

// ---------- Jugadores (la misma lista para todos los juegos) ----------
const MAX_PLAYERS = 12;
let players = load('jugadores', { names: [] }).names;
function setupPlayers(box) {
  const list = el('ul', { className: 'players' });
  const input = el('input', { type: 'text', maxLength: 14, placeholder: 'Nombre', autocomplete: 'off', enterKeyHint: 'done' });
  input.setAttribute('aria-label', 'Nombre del jugador');
  const add = el('button', { type: 'submit', className: 'secondary', textContent: 'Añadir' });
  const form = el('form', { className: 'player-form' }, input, add);
  const render = () => {
    store('jugadores', { names: players });
    list.replaceChildren(...players.map((name) => {
      const remove = el('button', { type: 'button', textContent: '×' });
      remove.setAttribute('aria-label', `Quitar a ${name}`);
      remove.addEventListener('click', () => { players = players.filter((p) => p !== name); render(); });
      return el('li', {}, el('span', { textContent: name }), remove);
    }));
    form.hidden = players.length >= MAX_PLAYERS;
  };
  const commit = () => {
    const name = input.value.trim();
    input.value = '';
    if (name && !players.includes(name) && players.length < MAX_PLAYERS) { players = [...players, name]; render(); }
  };
  form.addEventListener('submit', (event) => { event.preventDefault(); commit(); });
  box.append(list, form);
  render();
  return commit; // para no perder un nombre escrito pero sin añadir
}

// Clasificación final. `rows` = [{ name, score }]; los empates comparten puesto.
function renderRanking(box, rows, unit) {
  const sorted = [...rows].sort((a, b) => b.score - a.score);
  box.replaceChildren(...sorted.map((row) => {
    const place = sorted.findIndex((r) => r.score === row.score);
    return el('li', {},
      el('span', { textContent: `${['🥇', '🥈', '🥉'][place] || `${place + 1}.`} ${row.name}` }),
      el('strong', { textContent: `${row.score} ${row.score === 1 ? unit[0] : unit[1]}` }));
  }));
}

if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
