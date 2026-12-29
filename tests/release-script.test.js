const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

test('release script is deterministic and changes hash when shell content changes', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'moneynest-release-'));
  try {
    fs.mkdirSync(path.join(dir, 'scripts'));
    fs.mkdirSync(path.join(dir, 'css'));
    fs.mkdirSync(path.join(dir, 'js'));
    fs.copyFileSync(require.resolve('../js/price-utils.js'), path.join(dir, 'js/price-utils.js'));
    fs.copyFileSync(path.join(__dirname, '../scripts/bump-version.mjs'), path.join(dir, 'scripts/bump-version.mjs'));
    fs.writeFileSync(path.join(dir, 'README.md'), 'App version: old\n');
    fs.writeFileSync(path.join(dir, 'manifest.json'), JSON.stringify({ description: 'Offline tracker' }));
    fs.writeFileSync(path.join(dir, 'index.html'), 'one');
    fs.writeFileSync(path.join(dir, 'offline.html'), 'offline');
    fs.writeFileSync(path.join(dir, 'moneynest-app.html'), '<link rel="stylesheet" href="css/styles.css?v=old"><script src="js/money.js?v=old"></script>');
    fs.writeFileSync(path.join(dir, 'css/styles.css'), 'body{color:#000;}');
    fs.writeFileSync(path.join(dir, 'js/money.js'), 'window.test = true;');
    fs.writeFileSync(path.join(dir, 'service-worker.js'), 'const VERSION = "old";\nconst OFFLINE_FALLBACK_URL = "./offline.html";\nconst APP_SHELL = ["./", "./manifest.json", "./moneynest-app.html", "./css/styles.css?v=old", "./js/money.js?v=old", OFFLINE_FALLBACK_URL];\n');
    const run = () => { const result = spawnSync(process.execPath, [path.join(dir, 'scripts/bump-version.mjs')], { encoding: 'utf8' }); assert.equal(result.status, 0, result.stderr); return fs.readFileSync(path.join(dir, 'service-worker.js'), 'utf8'); };
    const first = run();
    assert.match(first, /moneynest-[0-9a-f]{8}/);
    assert.equal(run(), first);
    const updatedHtml = fs.readFileSync(path.join(dir, 'moneynest-app.html'), 'utf8');
    assert.match(updatedHtml, /css\/styles\.css\?v=moneynest-[0-9a-f]{8}/);
    assert.match(updatedHtml, /js\/money\.js\?v=moneynest-[0-9a-f]{8}/);
    assert.match(fs.readFileSync(path.join(dir, 'README.md'), 'utf8'), /App version: 2\.1\.0/);
    assert.doesNotMatch(JSON.parse(fs.readFileSync(path.join(dir, 'manifest.json'), 'utf8')).description, /v2\.1\.0/);
    fs.writeFileSync(path.join(dir, 'index.html'), 'two');
    assert.notEqual(run(), first);
  } finally {
    if (path.dirname(path.resolve(dir)) !== path.resolve(os.tmpdir())) throw new Error('Unexpected temporary directory');
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
