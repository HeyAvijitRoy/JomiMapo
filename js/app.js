const $ = (id) => document.getElementById(id);
const text = JSON.parse($('texts').textContent);
const { lang, units: names } = text;
const STORE = 'jomimapo-local';

const local = Units.defaults();
try {
  const saved = JSON.parse(localStorage.getItem(STORE)) || {};
  for (const [unit, sizes] of Object.entries(Units.LOCAL)) {
    if (sizes.includes(saved[unit])) local[unit] = saved[unit];
  }
} catch { /* Storage is blocked or damaged: keep the usual sizes */ }

const format = (value) => Units.format(value, lang);
const fill = (template, values) => template.replace(/\{(\w+)\}/g, (_, key) => values[key]);
const isPlot = () => $('modePlot').checked;

let copyText = '';
let toastTimer;

// The area that was entered, in decimals. Null if there is none yet.
function readArea() {
  if (!isPlot()) {
    const value = Units.parseNumber($('value').value);
    return value === null ? null : value * Units.inDecimals($('from').value, local);
  }
  const sides = ['length1', 'length2', 'width1', 'width2'].map((id) => Units.parseNumber($(id).value));
  const [length1, length2, width1, width2] = sides;
  if (length1 === null || width1 === null) return null;
  // The opposite sides may be left empty for a rectangular plot
  if (length2 === null && $('length2').value.trim() || width2 === null && $('width2').value.trim()) return null;
  return Units.plotInDecimals(length1, length2 ?? length1, width1, width2 ?? width1, $('lengthUnit').value);
}

const hasBadInput = () => [...document.querySelectorAll('.entry input[type="text"]')]
  .some((input) => input.offsetParent && input.value.trim() && Units.parseNumber(input.value) === null);

const joinParts = (parts) => {
  const used = parts.filter((part) => part.count);
  return used.map((part) => `${format(part.count)} ${names[part.unit]}`).join(' ');
};

function renderLocal(to) {
  // Ask for a local size only when it changes the answer that is asked for
  const shown = new Set([isPlot() ? null : $('from').value, to].map((unit) => unit && Units.localFor(unit)));
  for (const unit of Object.keys(Units.LOCAL)) $(`local-${unit}`).hidden = !shown.has(unit);
}

function render() {
  const plot = isPlot();
  $('convertFields').hidden = plot;
  $('plotFields').hidden = !plot;
  $('swap').hidden = plot;
  const to = $('to').value;
  renderLocal(to);

  const area = readArea();
  const decimals = area ?? 0;
  const value = decimals / Units.inDecimals(to, local);
  $('error').hidden = !hasBadInput();
  $('result').textContent = area === null ? '' : `${format(value)} ${names[to]}`;
  $('prompt').hidden = area !== null;
  $('details').hidden = area === null || area === 0;
  $('copy').hidden = area === null;

  if (area) {
    const side = Math.sqrt(decimals * 435.6);
    $('square').textContent = fill(text.square, { feet: format(Math.round(side * 10) / 10), hat: format(Math.round(side / 1.5 * 10) / 10) });
    const parts = [];
    // 20 katha make a bigha only when a bigha is 33 decimals
    if (local.bigha === 33) parts.push(joinParts(Units.split(decimals, ['bigha', 'katha', 'chotak'], local)));
    // Always say which kani is meant, because its size differs so much
    const inKani = joinParts(Units.split(decimals, ['kani', 'gonda', 'kora', 'kranti'], local));
    if (inKani) parts.push(`${inKani} ${fill(text.kaniSize, { size: format(local.kani) })}`);
    $('parts').replaceChildren(...parts.filter(Boolean).map((part) => {
      const item = document.createElement('li');
      item.textContent = part;
      return item;
    }));
  }
  for (const cell of document.querySelectorAll('[data-unit]')) {
    cell.textContent = area === null ? '–' : format(decimals / Units.inDecimals(cell.dataset.unit, local));
  }
  for (const [unit, size] of Object.entries(local)) {
    for (const node of document.querySelectorAll(`[data-size="${unit}"]`)) node.textContent = fill(text.size, { size: format(size) });
  }
  const given = plot ? '' : `${format(Units.parseNumber($('value').value) ?? 0)} ${names[$('from').value]} = `;
  copyText = `${given}${$('result').textContent}`;
}

for (const unit of Object.keys(Units.LOCAL)) {
  const select = $(`local-${unit}`).querySelector('select');
  select.value = local[unit];
  select.addEventListener('change', () => {
    local[unit] = Number(select.value);
    try { localStorage.setItem(STORE, JSON.stringify(local)); } catch { /* Not remembered */ }
    render();
  });
}

$('entry').addEventListener('input', render);
$('entry').addEventListener('change', render);

$('swap').addEventListener('click', () => {
  [$('from').value, $('to').value] = [$('to').value, $('from').value];
  render();
});

$('copy').addEventListener('click', async () => {
  let message = text.copied;
  try { await navigator.clipboard.writeText(copyText); } catch { message = text.copyFailed; }
  $('toast').textContent = message;
  $('toast').classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('toast').classList.remove('show'), 2500);
});

render(); // Browsers may restore typed values after a reload
