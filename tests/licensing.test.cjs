// SPDX-License-Identifier: MIT | (c) 2026 Benjamin Moss. See LICENSING.md
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const root = path.join(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const sha = name => createHash('sha256').update(fs.readFileSync(path.join(root, name))).digest('hex');

test('license files are present and unchanged without review', () => {
  // A changed hash means the legal terms changed: get the owner's approval, then update it here.
  assert.equal(sha('LICENSE'), '3b14c20620215bd5e525db13cc9645af056c4ff25557b252ab5795e6f9e3f1bb');
  assert.equal(sha('LICENSE-CONTENT'), 'f5b745ef98087f531e719ee8ca6a96809444573ecc7173c6fa68eaad39b3cc3f');
  assert.match(read('CITATION.cff'), /CC-BY-4\.0\s*\n\s*- MIT/);
  assert.match(read('README.md'), /CC BY 4\.0[\s\S]*MIT License/);
});

test('every served script and stylesheet declares its license and is in the map', () => {
  const map = read('LICENSING.md');
  const files = fs.readdirSync(root).filter(n => /\.(js|css)$/.test(n))
    .concat(fs.readdirSync(path.join(root, 'scripts'), {withFileTypes: true})
      .filter(e => e.isFile()).map(e => 'scripts/' + e.name)); // skips __pycache__ left by browser tests
  for (const name of files) {
    assert.match(read(name).split('\n').slice(0, 2).join('\n'), /SPDX-License-Identifier: (CC-BY-4\.0 AND MIT|MIT)/, name);
    assert.ok(map.includes('`' + name + '`'), name + ' is missing from LICENSING.md');
  }
});

test('reader footer and generated editions carry the notices', () => {
  const footer = read('index.html').match(/<footer>[\s\S]*<\/footer>/)[0];
  assert.match(footer, /Benjamin Moss/);
  assert.match(footer, /creativecommons\.org\/licenses\/by\/4\.0/);
  assert.match(footer, /MIT/);
  assert.match(read('app.js'), /Textbook content © Benjamin Moss\. Licensed under Creative Commons Attribution 4\.0/);
});

test('published downloads match their checksums', () => {
  for (const line of read('downloads/SHA256SUMS').trim().split('\n')) {
    const [hash, name] = line.split(/\s+\*?/);
    assert.equal(sha('downloads/' + path.basename(name)), hash, name);
  }
});

test('relative links in the rights documents resolve', () => {
  for (const file of ['LICENSING.md', 'README.md']) {
    for (const [, target] of read(file).matchAll(/\]\((?!https?:|mailto:|#)([^)#]+)/g)) {
      assert.ok(fs.existsSync(path.join(root, target)), file + ' -> ' + target);
    }
  }
});

test('no private records are present in the published repository', () => {
  // The whole repository is public through GitHub Pages.
  for (const name of fs.readdirSync(root, {recursive: true})) {
    if (name.startsWith('.git') || name.includes('node_modules')) continue;
    assert.doesNotMatch(name, /(^|\/)(docs\/ip|records)\/|employment|handbook|guidebook|expenses\.csv|sessions\.csv/i, name);
  }
});
