const saved = load('pelis-emoji', { rounds: 10, seen: [] });
let game = null;

function nextMovie() {
  let fresh = MOVIES.filter(([title]) => !saved.seen.includes(title));
  if (!fresh.length) {
    saved.seen = [];
    fresh = MOVIES.filter((movie) => movie !== game.movie);
  }
  const movie = shuffle(fresh)[0];
  saved.seen.push(movie[0]);
  store('pelis-emoji', saved);
  return movie;
}

// Pista: primero los huecos con la inicial de cada palabra; luego la mitad de las letras.
function masked(title, level) {
  return title.split(' ').map((word) => [...word].map((letter, i) => {
    const show = !/[\p{L}\d]/u.test(letter) || i === 0 || (level > 1 && i % 2 === 0);
    return show ? letter : '_';
  }).join('')).join('   ');
}

function start() {
  unlockAudio();
  keepAwake();
  game = { round: 0, movie: null, hints: 0, scores: players.map((name) => ({ name, score: 0 })), hits: 0 };
  screenTo('play');
  ask();
}

function ask() {
  if (game.round >= saved.rounds) return finish();
  game.round += 1;
  game.hints = 0;
  game.movie = nextMovie();
  $('status').textContent = `${game.round} de ${saved.rounds}`;
  $('emojis').textContent = game.movie[1];
  $('kind').textContent = game.movie[2] === 's' ? 'Serie o programa' : 'Película';
  $('answer').textContent = '';
  $('answer').classList.remove('masked');
  $('hint').disabled = false;
  $('asking').hidden = false;
  $('scoring').hidden = true;
}

function hint() {
  game.hints += 1;
  $('answer').classList.add('masked');
  $('answer').textContent = masked(game.movie[0], game.hints);
  $('hint').disabled = game.hints >= 2;
}

function reveal() {
  $('answer').classList.remove('masked');
  $('answer').textContent = game.movie[0];
  $('asking').hidden = true;
  $('scoring').hidden = false;
  beep([660]);
  const option = (label, className, action) => {
    const button = el('button', { type: 'button', textContent: label, className });
    button.addEventListener('click', () => { action(); ask(); });
    return button;
  };
  const hit = (scorer) => () => { if (scorer) scorer.score += 1; game.hits += 1; beep([660, 990]); };
  $('winners').replaceChildren(
    ...(game.scores.length ? game.scores.map((s) => option(s.name, '', hit(s))) : [option('¡Acertada!', '', hit(null))]),
    option('Nadie', 'secondary', () => beep([260, 200]))
  );
}

function finish() {
  beep([523, 659, 784], 0.18);
  const top = Math.max(0, ...game.scores.map((s) => s.score));
  const winners = game.scores.filter((s) => s.score === top).map((s) => s.name);
  if (game.scores.length < 2) $('endTitle').textContent = `${game.hits} de ${saved.rounds} acertadas`;
  else if (!top) $('endTitle').textContent = 'Esta vez no gana nadie';
  else $('endTitle').textContent = winners.length > 1 ? `¡Empate! ${winners.join(' y ')}` : `¡Gana ${winners[0]}! 🎉`;
  $('ranking').hidden = game.scores.length < 2;
  renderRanking($('ranking'), game.scores, ['punto', 'puntos']);
  screenTo('end');
}

const commitName = setupPlayers($('playersBox'));
for (const input of document.querySelectorAll('[name=rounds]')) {
  input.checked = Number(input.value) === saved.rounds;
  input.addEventListener('change', () => { saved.rounds = Number(input.value); store('pelis-emoji', saved); });
}
$('start').addEventListener('click', () => { commitName(); start(); });
$('hint').addEventListener('click', hint);
$('reveal').addEventListener('click', reveal);
$('quit').addEventListener('click', () => screenTo('home'));
$('again').addEventListener('click', start);
$('goHome').addEventListener('click', () => screenTo('home'));
