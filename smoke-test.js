const assert = require('assert/strict');
const { server } = require('./server');
const { CATEGORIES } = require('./public/frentazo-data');
const { TOPICS, comparable } = require('./public/mas-o-menos-data');
const { THEMES } = require('./public/bomba-data');
const { MOVIES } = require('./public/pelis-emoji-data');

(async () => {
  assert.equal(new Set(CATEGORIES.map((c) => c.id)).size, CATEGORIES.length, 'ids repetidos');
  for (const { name, words } of CATEGORIES) {
    assert.ok(words.length >= 50, `${name}: solo ${words.length} palabras`);
    const repeated = words.filter((w, i) => words.indexOf(w) !== i);
    assert.deepEqual(repeated, [], `${name}: palabras repetidas`);
  }

  for (const topic of TOPICS) {
    assert.equal(new Set(topic.items.map((i) => i[0])).size, topic.items.length, `${topic.name}: repetidos`);
    for (const item of topic.items) {
      assert.ok(item[1] && item[2] > 0, `${topic.name}: ${item[0]} incompleto`);
      const rivals = topic.items.filter((other) => other !== item && comparable(topic, item, other, 0)).length;
      assert.ok(rivals >= 2, `${topic.name}: ${item[0]} solo tiene ${rivals} rivales`);
    }
  }
  assert.equal(new Set(THEMES).size, THEMES.length, 'temas de la bomba repetidos');
  assert.equal(new Set(MOVIES.map((m) => m[0])).size, MOVIES.length, 'pelis repetidas');
  assert.equal(new Set(MOVIES.map((m) => m[1])).size, MOVIES.length, 'emojis repetidos');
  assert.ok(MOVIES.every((m) => ['p', 's'].includes(m[2])), 'tipo de peli');

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  const status = async (url) => (await fetch(base + url)).status;
  for (const url of ['/', '/frentazo', '/mas-o-menos', '/pelis-emoji', '/reflejos', '/bomba', '/bomba.js', '/bomba-data.js', '/common.js', '/frentazo.js', '/frentazo-data.js', '/mas-o-menos.js', '/mas-o-menos-data.js', '/pelis-emoji.js', '/pelis-emoji-data.js', '/reflejos.js', '/styles.css', '/sw.js', '/manifest.webmanifest', '/icons/icon-192.png', '/icons/icon-512.png', '/icons/maskable-512.png', '/icons/apple-touch-icon.png', '/api/health']) {
    assert.equal(await status(url), 200, url);
  }
  for (const url of ['/server.js', '/constructor', '/frentazo.html', '/package.json', '/.git/config', '/..%2fserver.js', '/icons/no-existe.png']) {
    assert.equal(await status(url), 404, url);
  }
  const moved = await fetch(`${base}/Frentazo/`, { redirect: 'manual' });
  assert.deepEqual([moved.status, moved.headers.get('location')], [302, '/frentazo']);
  // Todo lo que el service worker guarda para jugar sin conexión existe.
  const sw = await (await fetch(`${base}/sw.js`)).text();
  for (const url of sw.match(/SHELL = \[([^\]]+)/)[1].match(/\/[^']*/g)) assert.equal(await status(url), 200, `sw: ${url}`);
  server.close();
  console.log(`OK: ${CATEGORIES.length} categorías, ${CATEGORIES.reduce((n, c) => n + c.words.length, 0)} palabras, ${TOPICS.length} temas, ${MOVIES.length} pelis, ${THEMES.length} temas de la bomba`);
})().catch((error) => { console.error(error); process.exit(1); });
