const saved = load('reflejos', { goal: 5, tricks: true });
const TRICKS = ['amarillo', 'rosa', 'naranja', 'morado'];
const sides = [$('side0'), $('side1')];
// Fases: ready (los dos tocan para empezar) → wait (colores trampa) → go (verde) → result → ... → end
const game = { phase: 'off', score: [0, 0], ready: [false, false], goAt: 0 };
let timer = 0;
const after = (ms, fn) => { clearTimeout(timer); timer = setTimeout(fn, ms); };

function paint(i, color, text) {
  sides[i].dataset.color = color;
  sides[i].querySelector('.msg').textContent = text;
  sides[i].querySelector('.points').textContent = game.score[i];
}
const paintBoth = (color, text) => sides.forEach((_, i) => paint(i, color, text));

function newMatch() {
  clearTimeout(timer);
  Object.assign(game, { phase: 'ready', score: [0, 0], ready: [false, false] });
  paintBoth('', 'Toca cuando estés listo');
}

function round() {
  game.phase = 'wait';
  paintBoth('wait', 'Espera al verde...');
  const fakes = saved.tricks ? Math.floor(Math.random() * 3) : 0;
  after(1500 + Math.random() * 2500, () => trick(shuffle(TRICKS).slice(0, fakes)));
}

function trick(colors) {
  if (!colors.length) return go();
  paintBoth(colors[0], '');
  after(600 + Math.random() * 900, () => {
    paintBoth('wait', '');
    after(500 + Math.random() * 1500, () => trick(colors.slice(1)));
  });
}

function go() {
  game.phase = 'go';
  paintBoth('go', '¡YA!');
  // Se cuenta desde que el verde está en pantalla.
  game.goAt = performance.now();
  requestAnimationFrame(() => { game.goAt = performance.now(); });
}

function press(i) {
  if (game.phase === 'ready') {
    game.ready[i] = true;
    paint(i, 'ready', '¡Listo!');
    unlockAudio();
    if (game.ready.every(Boolean)) round();
  } else if (game.phase === 'wait') {
    point(1 - i, '¡Punto para ti!', 'Demasiado pronto');
  } else if (game.phase === 'go') {
    const ms = Math.max(1, Math.round(performance.now() - game.goAt));
    point(i, `¡Punto! ${ms} ms`, 'Por poco...');
  } else if (game.phase === 'end') {
    newMatch();
  }
}

function point(winner, winText, loseText) {
  clearTimeout(timer);
  game.score[winner] += 1;
  const over = game.score[winner] >= saved.goal;
  game.phase = 'result';
  paint(winner, 'win', over ? '¡HAS GANADO! 🎉' : winText);
  paint(1 - winner, 'lose', over ? 'Esta vez no...' : loseText);
  beep(over ? [523, 659, 784, 1047] : [660, 990]);
  navigator.vibrate?.(over ? 300 : 80);
  // Un momento sin responder, para que los toques tardíos no cuenten en la ronda siguiente.
  if (!over) return after(1800, round);
  after(1800, () => {
    game.phase = 'end';
    sides.forEach((side) => { side.querySelector('.msg').textContent += '\nToca para la revancha'; });
  });
}

sides.forEach((side, i) => side.addEventListener('pointerdown', (event) => { event.preventDefault(); press(i); }));
$('duel').addEventListener('contextmenu', (event) => event.preventDefault());

$('start').addEventListener('click', () => { unlockAudio(); keepAwake(); newMatch(); screenTo('duel'); });
$('quit').addEventListener('click', () => { clearTimeout(timer); game.phase = 'off'; screenTo('home'); });
// Si se cambia de app a media ronda, se repite la ronda.
document.addEventListener('visibilitychange', () => {
  if (!['wait', 'go', 'result'].includes(game.phase) || game.score.some((n) => n >= saved.goal)) return;
  if (document.hidden) clearTimeout(timer);
  else { keepAwake(); game.phase = 'result'; paintBoth('wait', 'Preparados...'); after(1500, round); }
});

for (const input of document.querySelectorAll('[name=goal]')) {
  input.checked = Number(input.value) === saved.goal;
  input.addEventListener('change', () => { saved.goal = Number(input.value); store('reflejos', saved); });
}
$('tricks').checked = saved.tricks;
$('tricks').addEventListener('change', () => { saved.tricks = $('tricks').checked; store('reflejos', saved); });
