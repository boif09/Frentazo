const assert = require('assert/strict');
const { server } = require('./server');
const { CATEGORIES } = require('./public/words');

(async () => {
  assert.equal(new Set(CATEGORIES.map((c) => c.id)).size, CATEGORIES.length, 'ids repetidos');
  for (const { name, words } of CATEGORIES) {
    assert.ok(words.length >= 50, `${name}: solo ${words.length} palabras`);
    const repeated = words.filter((w, i) => words.indexOf(w) !== i);
    assert.deepEqual(repeated, [], `${name}: palabras repetidas`);
  }

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  const status = async (url) => (await fetch(base + url)).status;
  for (const url of ['/', '/app.js', '/words.js', '/styles.css', '/sw.js', '/manifest.webmanifest', '/icons/icon-192.png', '/icons/icon-512.png', '/icons/maskable-512.png', '/icons/apple-touch-icon.png', '/api/health']) {
    assert.equal(await status(url), 200, url);
  }
  for (const url of ['/server.js', '/package.json', '/.git/config', '/..%2fserver.js', '/icons/no-existe.png']) {
    assert.equal(await status(url), 404, url);
  }
  server.close();
  console.log(`OK: ${CATEGORIES.length} categorías, ${CATEGORIES.reduce((n, c) => n + c.words.length, 0)} palabras`);
})().catch((error) => { console.error(error); process.exit(1); });
