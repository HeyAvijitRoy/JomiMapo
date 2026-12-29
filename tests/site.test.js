// Run from the repo root (Node 22+, nothing to install): node --test tests/site.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Units = require('../js/units.js');

const root = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const usual = Units.defaults();
const near = (actual, expected, message) => assert.ok(Math.abs(actual - expected) <= Math.abs(expected) * 1e-4, `${message}: ${actual}, expected ${expected}`);

test('published relations between units', () => {
  const cases = [
    [1, 'acre', 100, 'decimal'], [1, 'acre', 43560, 'sqft'], [1, 'acre', 4840, 'sqyard'], [1, 'acre', 19360, 'sqhat'],
    [1, 'acre', 100000, 'sqlink'], [1, 'acre', 10, 'sqchain'], [1, 'acre', 4046.856, 'sqmeter'],
    [1, 'decimal', 435.6, 'sqft'], [1, 'decimal', 100, 'ojutangsho'], [1, 'decimal', 40.46856, 'sqmeter'],
    [1, 'bigha', 33, 'decimal'], [1, 'bigha', 20, 'katha'], [1, 'katha', 16, 'chotak'], [1, 'katha', 1.65, 'decimal'],
    [1, 'hectare', 10000, 'sqmeter'], [1, 'hectare', 100, 'are'], [1, 'hal', 12, 'kedar'],
    [1, 'kani', 20, 'gonda'], [1, 'gonda', 4, 'kora'], [1, 'kora', 3, 'kranti'], [1, 'kranti', 20, 'til']
  ];
  for (const [value, from, expected, to] of cases) near(Units.convert(value, from, to, usual), expected, `${value} ${from} in ${to}`);
});

test('local sizes change the unit and its parts', () => {
  near(Units.convert(1, 'gonda', 'decimal', { ...usual, kani: 40 }), 2, 'gonda of a kaccha kani');
  near(Units.convert(1, 'gonda', 'decimal', { ...usual, kani: 120 }), 6, 'gonda of a shai kani');
  near(Units.convert(1, 'bigha', 'decimal', { ...usual, bigha: 52 }), 52, 'bigha in Faridpur');
  near(Units.convert(1, 'katha', 'decimal', { ...usual, bigha: 52 }), 1.65, 'katha does not follow the bigha');
});

test('every conversion can be undone', () => {
  for (const from of Units.ORDER) for (const to of Units.ORDER) near(Units.convert(Units.convert(7.3, from, to, usual), to, from, usual), 7.3, `${from} ${to}`);
});

test('splits an area into bigha, katha and chotak', () => {
  const split = (decimals) => Units.split(decimals, ['bigha', 'katha', 'chotak'], usual).map((part) => part.count);
  assert.deepEqual(split(82.5), [2, 10, 0]);
  assert.deepEqual(split(1.65 / 16 * 5), [0, 0, 5]);
  assert.deepEqual(split(33 - 1e-9), [1, 0, 0]);
  assert.deepEqual(split(33 - 0.01), [1, 0, 0]);
});

test('area of a plot', () => {
  near(Units.plotInDecimals(60, 60, 40, 40, 'feet'), 2400 / 435.6, 'rectangle');
  near(Units.plotInDecimals(60, 70, 40, 50, 'feet'), 65 * 45 / 435.6, 'unequal sides');
  near(Units.plotInDecimals(10, 10, 1, 1, 'chain'), 100, 'an acre in chains');
  near(Units.plotInDecimals(100, 100, 100, 100, 'meter'), 247.105, 'a hectare in meters');
});

test('reads Bengali and English numbers', () => {
  for (const [text, value] of [['2.5', 2.5], ['২.৫', 2.5], [' ১,২০০ ', 1200], ['.5', 0.5], ['5.', 5], ['0', 0]]) assert.equal(Units.parseNumber(text), value, text);
  for (const text of ['', 'abc', '-3', '1.2.3', '1e5', '৫ কাঠা', '.']) assert.equal(Units.parseNumber(text), null, text);
  assert.equal(Units.format(1234567.5, 'bn'), '১২,৩৪,৫৬৭.৫');
  assert.equal(Units.format(0.000229568, 'en'), '0.0002296');
});

test('generated files are up to date (fix: node build.mjs)', () => {
  const { status, stderr } = require('node:child_process').spawnSync(process.execPath, [path.join(root, 'build.mjs'), '--check'], { encoding: 'utf8' });
  assert.equal(status, 0, stderr);
});

test('structured data and links are complete', () => {
  for (const file of ['index.html', 'en/index.html', 'guide/index.html', 'en/guide/index.html']) {
    const html = read(file);
    const json = /<script type="application\/ld\+json">(.*?)<\/script>/s.exec(html)[1];
    const graph = JSON.parse(json)['@graph'];
    const ids = new Set(graph.map((node) => node['@id']));
    for (const [, id] of json.matchAll(/\{"@id":"([^"]+)"\}/g)) assert.ok(ids.has(id), `${file}: ${id}`);
    const canonical = /rel="canonical" href="([^"]+)"/.exec(html)[1];
    assert.ok(read('sitemap.xml').includes(`<loc>${canonical}</loc>`));
    assert.ok(!/undefined|\{\w*\}(?!")/.test(html.replace(/<script.*?<\/script>/gs, '')), `${file}: unfilled text`);
    for (const [, link] of html.matchAll(/(?:href|src|data-worker)="([^"#:]+)"/g)) {
      const target = path.join(root, path.dirname(file), link.split('?')[0]);
      assert.ok(fs.existsSync(target), `${file}: ${link}`);
    }
  }
});
