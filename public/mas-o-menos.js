const LIVES = 3;
const saved = load('mas-o-menos', { best: 0 });
const MIX = { id: 'mezcla', name: 'Mezcla', emoji: '🎲' };
let game = null;

function format(value, unit) {
  const number = (n) => n.toLocaleString('es-ES', { maximumFractionDigits: 2 });
  if (unit === 'año' || !unit) return String(value);
  if (unit === 'kg' && value < 1) return `unos ${number(value * 1000)} g`;
  if (unit === 'kg' && value >= 1000) return `unas ${number(value / 1000)} toneladas`.replace('unas 1 toneladas', '1 tonelada');
  if (unit === 'años' && value < 1) return `unas ${Math.round(value * 52)} semanas`;
  if (unit === 'millones' && value < 1) return `unos ${number(value * 1e6)}`;
  return `unos ${number(value)} ${unit}`;
}

// Empieza asequible y aprieta según los aciertos de cada jugador: así quien va mejor lo tiene más difícil.
const levelOf = (player) => (player.score >= 6 ? 2 : player.score >= 2 ? 1 : 0);

// Pareja igualada. Nada se repite hasta que no quedan parejas de su tema.
function nextPair(level) {
  const topic = game.topic === MIX ? TOPICS[Math.floor(Math.random() * TOPICS.length)] : game.topic;
  const used = game.used[topic.id] ||= new Set();
  const search = () => {
    const free = shuffle(topic.items.filter((item) => !used.has(item[0])));
    for (let l = level; l >= 0; l -= 1) {
      for (const a of free) {
        const b = shuffle(free).find((x) => x !== a && comparable(topic, a, x, l));
        if (b) return [a, b];
      }
    }
    return null;
  };
  let pair = search();
  if (!pair) { used.clear(); pair = search(); }
  pair.forEach((item) => used.add(item[0]));
  return { topic, pair: shuffle(pair) };
}

const alive = () => game.players.filter((p) => p.lives > 0);

function start(topic) {
  unlockAudio();
  keepAwake();
  const names = players.length ? players : [''];
  game = { topic, used: {}, turn: 0, players: shuffle(names).map((name) => ({ name, lives: LIVES, score: 0 })) };
  screenTo('play');
  ask();
}

function ask() {
  const player = game.players[game.turn];
  const { topic, pair } = nextPair(levelOf(player));
  $('status').textContent = `${'❤️'.repeat(player.lives)}${'🖤'.repeat(LIVES - player.lives)}`;
  $('status').setAttribute('aria-label', `${player.lives} vidas`);
  $('turn').textContent = game.players.length > 1 ? `Turno de ${player.name}` : `Aciertos: ${player.score}`;
  $('question').textContent = topic.question;
  $('verdict').textContent = '';
  $('next').hidden = true;
  const best = topic.lower ? Math.min(pair[0][2], pair[1][2]) : Math.max(pair[0][2], pair[1][2]);
  $('options').replaceChildren(...pair.map((item) => {
    const button = el('button', { type: 'button' },
      el('span', { className: 'emoji', textContent: item[1] }),
      el('span', { textContent: item[0] }),
      el('span', { className: 'value' }));
    button.dataset.right = item[2] === best;
    button.addEventListener('click', () => choose(button, topic, pair));
    return button;
  }));
}

function choose(chosen, topic, pair) {
  const player = game.players[game.turn];
  const ok = chosen.dataset.right === 'true';
  [...$('options').children].forEach((button, i) => {
    button.disabled = true;
    button.querySelector('.value').textContent = format(pair[i][2], topic.unit);
    if (button.dataset.right === 'true') button.classList.add('right');
    else if (button === chosen) button.classList.add('wrong');
  });
  if (ok) player.score += 1; else player.lives -= 1;
  beep(ok ? [660, 990] : [260, 200]);
  $('status').textContent = `${'❤️'.repeat(player.lives)}${'🖤'.repeat(LIVES - player.lives)}`;
  $('verdict').textContent = ok ? '¡Correcto!' : player.lives ? 'No... pierdes una vida' : `${player.name ? `${player.name} queda` : 'Quedas'} fuera`;
  $('next').hidden = false;
  $('next').textContent = isOver() ? 'Ver resultado' : 'Siguiente';
}

function isOver() {
  return alive().length <= (game.players.length > 1 ? 1 : 0);
}

function next() {
  if (isOver()) return finish();
  do { game.turn = (game.turn + 1) % game.players.length; } while (!game.players[game.turn].lives);
  ask();
}

function finish() {
  beep([523, 659, 784], 0.18);
  const solo = game.players.length === 1;
  if (solo) {
    const { score } = game.players[0];
    const record = score > saved.best;
    if (record) { saved.best = score; store('mas-o-menos', saved); }
    $('endTitle').textContent = score === 1 ? '1 acierto' : `${score} aciertos`;
    $('endText').textContent = record ? '¡Nuevo récord! 🎉' : `Tu récord: ${saved.best}`;
  } else {
    $('endTitle').textContent = `¡Gana ${alive()[0].name}! 🎉`;
    $('endText').textContent = 'Aciertos de cada uno:';
  }
  $('ranking').hidden = solo;
  renderRanking($('ranking'), game.players, ['acierto', 'aciertos']);
  screenTo('end');
}

const commitName = setupPlayers($('playersBox'));
$('topics').append(...[MIX, ...TOPICS].map((topic) => {
  const button = el('button', { type: 'button', className: topic === MIX ? 'category mix' : 'category' },
    el('span', { className: 'emoji', textContent: topic.emoji }),
    el('span', { textContent: topic.name }));
  button.addEventListener('click', () => { commitName(); start(topic); });
  return button;
}));
$('next').addEventListener('click', next);
$('quit').addEventListener('click', () => screenTo('home'));
$('again').addEventListener('click', () => start(game.topic));
$('goHome').addEventListener('click', () => screenTo('home'));
