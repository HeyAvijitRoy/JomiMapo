// Every unit in decimals (shotangsho): 1 acre = 100 decimals = 43,560 square feet.
// Used by the page, the build and the tests.
const Units = (() => {
  const SQFT = 1 / 435.6;

  // Units whose size depends on the area. The first size is the default.
  const LOCAL = { bigha: [33, 30, 48, 52, 60], kani: [40, 120, 160], pakhi: [30, 26, 35] };

  // Units that follow the chosen kani: 20 gonda = 1 kani, 4 kora = 1 gonda,
  // 3 kranti = 1 kora, 20 til = 1 kranti
  const KANI_PARTS = { gonda: 20, kora: 80, kranti: 240, til: 4800 };

  const FIXED = {
    decimal: 1,
    ojutangsho: 0.01,
    katha: 1.65,
    chotak: 1.65 / 16,
    kedar: 30,
    hal: 360,
    acre: 100,
    hectare: 247.105381,
    are: 2.47105381,
    sqft: SQFT,
    sqhat: 2.25 * SQFT, // 1 hat = 1.5 feet
    sqyard: 9 * SQFT,
    sqmeter: 0.0247105381,
    sqlink: 0.001,
    sqchain: 10
  };

  const ORDER = ['decimal', 'katha', 'bigha', 'chotak', 'kani', 'gonda', 'kora', 'kranti', 'til', 'pakhi', 'kedar', 'hal',
    'acre', 'hectare', 'are', 'ojutangsho', 'sqft', 'sqhat', 'sqyard', 'sqmeter', 'sqlink', 'sqchain'];

  // Lengths in feet
  const LENGTHS = { feet: 1, hat: 1.5, yard: 3, meter: 1 / 0.3048, link: 0.66, chain: 66 };

  const defaults = () => Object.fromEntries(Object.entries(LOCAL).map(([unit, sizes]) => [unit, sizes[0]]));

  // Which local size a unit depends on, or null
  const localFor = (unit) => (unit in LOCAL ? unit : unit in KANI_PARTS ? 'kani' : null);

  function inDecimals(unit, local) {
    if (unit in LOCAL) return local[unit];
    if (unit in KANI_PARTS) return local.kani / KANI_PARTS[unit];
    return FIXED[unit];
  }

  const convert = (value, from, to, local) => (value * inDecimals(from, local)) / inDecimals(to, local);

  // Splits an area over units from large to small, such as bigha, katha, chotak.
  // The last unit is rounded, and carries over when it is full.
  function split(decimals, units, local) {
    const last = inDecimals(units.at(-1), local);
    let rest = Math.round(decimals / last);
    return units.map((unit) => {
      const size = Math.round(inDecimals(unit, local) / last);
      const count = Math.floor(rest / size);
      rest -= count * size;
      return { unit, count };
    });
  }

  // Four sides of a plot, as measured in the field: average the opposite sides
  function plotInDecimals(length1, length2, width1, width2, unit) {
    const feet = LENGTHS[unit];
    return ((length1 + length2) / 2) * ((width1 + width2) / 2) * feet * feet * SQFT;
  }

  // Reads a number typed with Bengali or English digits. Null if it is not one.
  function parseNumber(text) {
    const plain = text.trim()
      .replace(/[০-৯]/g, (digit) => digit.charCodeAt(0) - 0x09e6)
      .replace(/[,\s]/g, '');
    return /^(\d+\.?\d*|\.\d+)$/.test(plain) ? Number(plain) : null;
  }

  // Indian grouping (12,34,567), and enough decimals for small numbers
  function format(value, lang) {
    const options = value !== 0 && value < 1 ? { maximumSignificantDigits: 4 } : { maximumFractionDigits: 4 };
    return value.toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-IN', options);
  }

  return { LOCAL, KANI_PARTS, ORDER, LENGTHS, defaults, localFor, inDecimals, convert, split, plotInDecimals, parseNumber, format };
})();

if (typeof module !== 'undefined') module.exports = Units;
