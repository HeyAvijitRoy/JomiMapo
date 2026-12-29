// Makes the pages, sitemap.xml, llms files, manifest.json and sw.js from src/.
//   node build.mjs          write the files
//   node build.mjs --check  only report whether they are up to date
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { SITE, REPO, UPDATED, bn, en } from './src/content.mjs';

const Units = createRequire(import.meta.url)('./js/units.js');
const root = import.meta.dirname;
const local = Units.defaults();

const hash = (data) => crypto.createHash('sha256').update(data).digest('hex').slice(0, 10);
// Git may check files out with Windows line endings; ignore that difference
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8').replaceAll('\r\n', '\n');
const asset = (file) => `${file}?v=${hash(read(file))}`;
const esc = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const json = (data) => JSON.stringify(data).replaceAll('<', '\\u003c');

const ASSETS = ['css/style.css', 'js/theme.js', 'js/analytics.js', 'js/units.js', 'js/app.js', 'js/offline.js'];
const FILES = ['fonts/bengali.woff2', 'fonts/latin.woff2', 'images/JomiMap-Logo.svg', 'images/by-avropi-labs-for-light.svg',
  'images/by-avropi-labs-for-dark.svg', 'images/paypal-wordmark.svg', 'images/ko-fi-wordmark.avif', 'favicon/favicon-96x96.png',
  'favicon/apple-touch-icon.png', 'favicon/512.png', 'manifest.json'];

const PERSON = {
  '@type': 'Person', '@id': 'https://avijitroy.com/#person', name: 'Avijit Roy', alternateName: 'অভিজিত রায়', url: 'https://avijitroy.com/',
  sameAs: ['https://www.linkedin.com/in/HeyAvijitRoy/', 'https://github.com/HeyAvijitRoy', 'https://orcid.org/0009-0007-8036-0952', 'https://scholar.google.com/citations?user=mCpLl1EAAAAJ']
};

const CSP = "default-src 'self'; script-src 'self' https://www.googletagmanager.com; connect-src 'self' https://www.googletagmanager.com https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com; img-src 'self' data: https://www.googletagmanager.com https://*.google-analytics.com; object-src 'none'; base-uri 'none'; form-action 'none'";

// Writes {40} with the digits of the language
const digits = (template, t) => template.replace(/\{([\d.]+)\}/g, (_, number) => Units.format(Number(number), t.lang));
const pageUrl = (t, guide) => `${SITE}${t.dir}${guide ? 'guide/' : ''}`;

function structuredData(t, guide) {
  const home = pageUrl(t);
  const url = pageUrl(t, guide);
  const page = guide ? t.guide : t;
  const ref = (id) => ({ '@id': id });
  const app = {
    '@type': 'WebApplication', '@id': `${SITE}#software`, name: t.name, alternateName: [t.otherName, 'JomiMapo'], url: home, description: t.description,
    applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', browserRequirements: 'Requires JavaScript', inLanguage: ['bn', 'en'],
    isAccessibleForFree: true, offers: { '@type': 'Offer', price: 0, priceCurrency: 'BDT' }, featureList: t.features,
    audience: { '@type': 'Audience', geographicArea: { '@type': 'Country', name: 'Bangladesh' } },
    image: `${SITE}images/share-${t.lang}.png`, license: `${REPO}/blob/main/LICENSE`, sameAs: [REPO], author: ref(PERSON['@id'])
  };
  const crumbs = ['https://avijitroy.com/', 'https://avijitroy.com/projects/', home, ...(guide ? [url] : [])];
  const graph = [
    {
      '@type': 'WebPage', '@id': `${url}#page`, url, name: page.title, description: page.description, inLanguage: t.lang, dateModified: UPDATED,
      isPartOf: ref(`${SITE}#website`), about: ref(app['@id']), mainEntity: ref(guide ? `${url}#article` : app['@id']), breadcrumb: ref(`${url}#breadcrumb`),
      primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE}images/share-${t.lang}.png`, width: 1200, height: 630 }
    },
    { '@type': 'WebSite', '@id': `${SITE}#website`, name: 'জমি মাপ', alternateName: ['Jomi Mapo', 'JomiMapo'], url: SITE, inLanguage: ['bn', 'en'], publisher: ref(PERSON['@id']) },
    app, PERSON,
    { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: crumbs.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: t.breadcrumb[i], item })) }
  ];
  if (guide) {
    graph.push({
      '@type': 'Article', '@id': `${url}#article`, headline: page.h1, description: page.description, url, inLanguage: t.lang, image: `${SITE}images/share-${t.lang}.png`,
      datePublished: UPDATED, dateModified: UPDATED, author: ref(PERSON['@id']), publisher: ref(PERSON['@id']), mainEntityOfPage: ref(`${url}#page`), citation: page.sources.map(([, link]) => link)
    });
  } else {
    graph.push({ '@type': 'FAQPage', '@id': `${url}#faq`, url, inLanguage: t.lang, mainEntity: t.faq.map(([name, answer]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text: answer } })) });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

function layout(t, guide, main, scripts = '') {
  const page = guide ? t.guide : t;
  const url = pageUrl(t, guide);
  const up = '../'.repeat((t.dir ? 1 : 0) + (guide ? 1 : 0));
  const other = t === bn ? en : bn;
  const link = (target, targetGuide) => `${up}${target.dir}${targetGuide ? 'guide/' : ''}` || './';
  const image = `${SITE}images/share-${t.lang}.png`;
  return `<!DOCTYPE html>
<html lang="${t.lang}">
<!-- Made by build.mjs from src/content.mjs. Change those, not this file. -->
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="${CSP}">
  <title>${esc(page.title)}</title>
  <meta name="description" content="${esc(page.description)}">
  <meta name="author" content="Avijit Roy">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">
  <meta name="theme-color" content="#ffffff">
  <link rel="canonical" href="${url}">
  <link rel="alternate" hreflang="bn" href="${pageUrl(bn, guide)}">
  <link rel="alternate" hreflang="en" href="${pageUrl(en, guide)}">
  <link rel="alternate" hreflang="x-default" href="${pageUrl(bn, guide)}">
  <link rel="alternate" type="text/plain" href="${SITE}llms.txt" title="Summary for AI assistants">
  <meta property="og:type" content="${guide ? 'article' : 'website'}">
  <meta property="og:site_name" content="${esc(t.name)}">
  <meta property="og:locale" content="${t.locale}">
  <meta property="og:locale:alternate" content="${other.locale}">
  <meta property="og:title" content="${esc(page.title)}">
  <meta property="og:description" content="${esc(page.description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${image}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(t.h1)}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" type="image/svg+xml" href="${up}favicon/favicon.svg">
  <link rel="icon" type="image/png" sizes="96x96" href="${up}favicon/favicon-96x96.png">
  <link rel="apple-touch-icon" sizes="180x180" href="${up}favicon/apple-touch-icon.png">
  <link rel="manifest" href="${up}manifest.json">
  <link rel="preload" as="font" type="font/woff2" href="${up}fonts/${t === bn ? 'bengali' : 'latin'}.woff2" crossorigin>
  <script src="${up}${asset('js/theme.js')}"></script>
  <script src="${up}${asset('js/analytics.js')}" defer></script>
  <link rel="stylesheet" href="${up}${asset('css/style.css')}">
  <script type="application/ld+json">${json(structuredData(t, guide))}</script>
</head>
<body>
  <header class="top">
    <a class="brand" href="${link(t)}"><img src="${up}images/JomiMap-Logo.svg" alt="" width="38" height="38">${esc(t.name)}</a>
    <a class="language" href="${link(other, guide)}" lang="${other.lang}" hreflang="${other.lang}">${t.other.label}</a>
    <button id="themeButton" class="theme-button" type="button" aria-label="${esc(t.toDark)}" data-to-dark="${esc(t.toDark)}" data-to-light="${esc(t.toLight)}">
      <svg class="for-light" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/></svg>
      <svg class="for-dark" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
    </button>
  </header>
${main(up, link)}
  <footer>
    <a href="https://avropi.com/" target="_blank" rel="noopener">
      <img class="for-light" src="${up}images/by-avropi-labs-for-light.svg" alt="by AvroPi Labs" width="234" height="44">
      <img class="for-dark" src="${up}images/by-avropi-labs-for-dark.svg" alt="by AvroPi Labs" width="234" height="44">
    </a>
    <p>
      <span>&copy; ${t.lang === 'bn' ? '২০২৬' : '2026'} <a href="https://avijitroy.com/" target="_blank" rel="noopener">${t.footer.author}</a></span>
      <a href="${link(t, true)}">${t.footer.guide}</a>
${t.footer.support ? `      <a href="${guide ? link(t) : ''}#support">${t.footer.support}</a>\n` : ''}      <a href="${REPO}" target="_blank" rel="noopener">${t.footer.source}</a>
      <a href="${REPO}/blob/main/LICENSE" target="_blank" rel="noopener">${t.footer.license}</a>
    </p>
  </footer>
${scripts.replaceAll('{up}', up)}  <script src="${up}${asset('js/offline.js')}" data-worker="${up}sw.js"></script>
</body>
</html>
`;
}

const table = (t, units) => `<div class="table-wrap"><table>
        <thead><tr><th scope="col">${t.tableUnit}</th><th scope="col">${t.tableDecimal}</th><th scope="col">${t.tableSqft}</th></tr></thead>
        <tbody>
${units.map((unit) => {
  const decimals = Units.inDecimals(unit, local);
  return `          <tr><th scope="row">${Units.format(1, t.lang)} ${t.units[unit]}</th><td>${Units.format(decimals, t.lang)}</td><td>${Units.format(Units.convert(1, unit, 'sqft', local), t.lang)}</td></tr>`;
}).join('\n')}
        </tbody>
      </table></div>`;

function support(t, up) {
  const paypal = `https://www.paypal.com/donate/?business=BH8LPC5J78KAQ&amp;no_recurring=0&amp;item_name=${encodeURIComponent(t.supportText).replaceAll('%20', '+')}&amp;currency_code=USD`;
  return `
    <section id="support" class="support">
      <div>
        <h2>${t.supportTitle}</h2>
        <p>${t.supportText}</p>
      </div>
      <div class="support-links">
        <a class="paypal" href="${paypal}" target="_blank" rel="noopener">Support with <img src="${up}images/paypal-wordmark.svg" width="135" height="48" alt="PayPal"></a>
        <a class="ko-fi" href="https://ko-fi.com/heyavijitroy" target="_blank" rel="noopener">Support on <img src="${up}images/ko-fi-wordmark.avif" width="1475" height="402" alt="Ko-fi"></a>
      </div>
    </section>
`;
}

function homePage(t) {
  const label = (unit) => t.units[unit] + (t.alias[unit] ? ` (${t.alias[unit]})` : '');
  const options = (chosen) => Units.ORDER.map((unit) => `<option value="${unit}"${unit === chosen ? ' selected' : ''}>${label(unit)}</option>`).join('');
  const localField = (unit, title) => `
        <div id="local-${unit}" class="local" hidden>
          <label class="field"><span>${title}</span><select>${Units.LOCAL[unit].map((size) => `<option value="${size}">${digits(t.sizes[unit][size], t)}</option>`).join('')}</select></label>
          <p class="muted">${t.localNote}</p>
        </div>`;
  const number = (id, title, hint = '') => `<label class="field"><span>${title}</span><input id="${id}" type="text" inputmode="decimal" autocomplete="off"${hint ? ` placeholder="${hint}"` : ''}></label>`;
  const texts = { lang: t.lang, units: t.units, square: t.square, size: t.size, kaniSize: t.kaniSize, copied: t.copied, copyFailed: t.copyFailed };

  return layout(t, false, (up, link) => `
  <main>
    <div class="intro">
      <h1>${t.h1}</h1>
      <p>${t.lead}</p>
    </div>

    <div class="tool">
      <div id="entry" class="entry">
        <fieldset class="modes">
          <legend class="muted" hidden>${t.modeLegend}</legend>
          <label><input type="radio" name="mode" id="modeConvert" checked><span>${t.modeConvert}</span></label>
          <label><input type="radio" name="mode" id="modePlot"><span>${t.modePlot}</span></label>
        </fieldset>
        <div id="convertFields">
          ${number('value', t.value, digits('{2.5}', t))}
          <label class="field"><span>${t.from}</span><select id="from">${options('bigha')}</select></label>
        </div>
        <div id="plotFields" hidden>
          <label class="field"><span>${t.lengthUnit}</span><select id="lengthUnit">${Object.keys(Units.LENGTHS).map((unit) => `<option value="${unit}">${digits(t.lengths[unit], t)}</option>`).join('')}</select></label>
          <div class="pair">
            ${number('length1', t.length1)}
            ${number('length2', t.length2, t.optional)}
            ${number('width1', t.width1)}
            ${number('width2', t.width2, t.optional)}
          </div>
          <p class="muted field">${t.plotNote}</p>
        </div>
        <p id="error" class="error" role="alert" hidden>${t.error}</p>
        <div class="swap">
          <label class="field"><span>${t.to}</span><select id="to">${options('decimal')}</select></label>
          <button id="swap" type="button" aria-label="${t.swap}" title="${t.swap}"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 4v16M8 20l-4-4M8 20l4-4M16 20V4M16 4l-4 4M16 4l4 4"/></svg></button>
        </div>${localField('bigha', t.localBigha)}${localField('kani', t.localKani)}${localField('pakhi', t.localPakhi)}
      </div>
      <div class="answer">
        <svg class="parcels" viewBox="0 0 600 420" preserveAspectRatio="xMaxYMax slice" aria-hidden="true"><path class="mine" d="M497 300l78-14 12 88-84 16z"/><path d="M-10 92l150-34 118 26 130-44 222 30M140 58l22 128-172 40M258 84l14 112-110-10M388 40l26 142-142 14M610 70l-24 118-172-6M162 186l18 124-190 30M272 196l16 128-108-14M414 182l83 118-105 38-104-14M586 188l-11 98M575 286l35-8M497 300l78-14 12 88-84 16zM392 338l10 92M180 310l-8 120M288 324l6 106M503 390l4 40M587 374l23 6"/></svg>
        <div aria-live="polite">
          <p id="prompt" class="prompt">${t.prompt}</p>
          <output id="result"></output>
          <div id="details" hidden>
            <ul id="parts"></ul>
            <p id="square" class="square"></p>
          </div>
        </div>
        <div><button id="copy" class="copy" type="button" hidden>${t.copy}</button></div>
      </div>
    </div>

    <section>
      <h2>${t.allTitle}</h2>
      <dl class="all">
${Units.ORDER.map((unit) => {
    const note = Units.localFor(unit) === unit ? ` <small data-size="${unit}"></small>` : t.alias[unit] ? ` <small>${t.alias[unit]}</small>` : '';
    return `        <div><dt>${t.units[unit]}${note}</dt><dd data-unit="${unit}">–</dd></div>`;
  }).join('\n')}
      </dl>
      <p class="muted more">${t.allNote}</p>
    </section>

    <section>
      <h2>${t.tableTitle}</h2>
      ${table(t, ['chotak', 'katha', 'bigha', 'decimal', 'acre', 'hectare'])}
      <p class="muted more">${t.tableNote}</p>
      <p class="more"><a href="${link(t, true)}">${t.guideLink}</a></p>
    </section>

    <section>
      <h2>${t.faqTitle}</h2>
      <div class="faq">
${t.faq.map(([question, answer]) => `        <div><h3>${question}</h3><p>${answer}</p></div>`).join('\n')}
      </div>
    </section>
${t.supportTitle ? support(t, up) : ''}  </main>
`, `  <div id="toast" role="status"></div>
  <script type="application/json" id="texts">${json(texts)}</script>
  <script src="{up}${asset('js/units.js')}"></script>
  <script src="{up}${asset('js/app.js')}"></script>
`);
}

function guidePage(t) {
  const g = t.guide;
  const f = (value) => Units.format(value, t.lang);
  const kaniRow = (unit) => `          <tr><th scope="row">${f(1)} ${t.units[unit]}</th>${Units.LOCAL.kani.map((kani) => {
    const decimals = Units.inDecimals(unit, { ...local, kani });
    return `<td>${f(decimals)} ${t.units.decimal}<br><span class="muted">${f(Math.round(decimals * 435.6 * 100) / 100)} ${t.units.sqft}</span></td>`;
  }).join('')}</tr>`;
  return layout(t, true, (up, link) => `
  <main class="article">
    <h1>${g.h1}</h1>
    <p>${g.lead}</p>
    <p class="more"><a href="${link(t)}">${g.use}</a></p>

    <section>
      <h2>${g.bighaTitle}</h2>
      <p>${g.bighaText}</p>
      ${table(t, ['chotak', 'katha', 'bigha'])}
      <p class="muted">${t.tableNote}</p>
    </section>

    <section>
      <h2>${g.kaniTitle}</h2>
      <p>${g.kaniText}</p>
      <div class="table-wrap"><table>
        <thead><tr><th scope="col">${t.tableUnit}</th>${g.kaniHeads.map((head) => `<th scope="col">${digits(head, t)}</th>`).join('')}</tr></thead>
        <tbody>
${['kani', 'gonda', 'kora', 'kranti', 'til'].map(kaniRow).join('\n')}
        </tbody>
      </table></div>
    </section>

    <section>
      <h2>${g.modernTitle}</h2>
      <p>${g.modernText}</p>
      ${table(t, ['ojutangsho', 'decimal', 'acre', 'hectare', 'are', 'sqhat', 'sqyard', 'sqmeter', 'sqlink', 'sqchain'])}
    </section>

    <section>
      <h2>${g.localTitle}</h2>
${g.localText.map((text) => `      <p>${text}</p>`).join('\n')}
    </section>

    <section>
      <h2>${g.formulaTitle}</h2>
      <ol>
${g.formula.map((step) => `        <li>${step}</li>`).join('\n')}
      </ol>
      <p>${g.formulaExample}</p>
    </section>

    <section>
      <h2>${g.sourceTitle}</h2>
      <ul>
${g.sources.map(([name, url]) => `        <li><a href="${url}" target="_blank" rel="noopener">${name}</a></li>`).join('\n')}
      </ul>
      <p>${g.warning}</p>
    </section>
  </main>
`);
}

const pages = [[bn, false], [en, false], [bn, true], [en, true]];
const files = {};
for (const [t, guide] of pages) files[`${t.dir}${guide ? 'guide/' : ''}index.html`] = guide ? guidePage(t) : homePage(t);

files['sitemap.xml'] = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages.map(([t, guide]) => `  <url>
    <loc>${pageUrl(t, guide)}</loc>
    <lastmod>${UPDATED}</lastmod>
    <xhtml:link rel="alternate" hreflang="bn" href="${pageUrl(bn, guide)}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${pageUrl(en, guide)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${pageUrl(bn, guide)}"/>
  </url>`).join('\n')}
</urlset>
`;

files['manifest.json'] = `${JSON.stringify({
  id: './', name: 'জমি মাপ', short_name: 'জমি মাপ', description: bn.description, lang: 'bn', start_url: './', scope: './', display: 'standalone',
  background_color: '#ffffff', theme_color: '#1d6f8f',
  icons: [
    { src: 'favicon/web-app-manifest-192x192.png', sizes: '192x192', type: 'image/png' },
    { src: 'favicon/512.png', sizes: '512x512', type: 'image/png' }
  ]
}, null, 2)}\n`;

const facts = ['chotak', 'katha', 'bigha', 'ojutangsho', 'acre', 'hectare', 'sqhat', 'sqyard', 'sqmeter', 'sqlink', 'sqchain', 'kedar', 'hal']
  .map((unit) => `- 1 ${en.units[unit]} (${bn.units[unit]}) = ${Units.format(Units.inDecimals(unit, local), 'en')} decimals`).join('\n');
const summary = `# Jomi Mapo (জমি মাপ)

> Jomi Mapo is a free, open-source web app that converts land measurements used in Bangladesh, such as bigha, katha, decimal, kani, gonda and acre. It is in Bengali and English.

Jomi Mapo is made by [Avijit Roy](https://avijitroy.com/). It has 22 units, calculates an area from length and width, accepts Bengali and English digits, and works offline after the first visit. Results are for general guidance. For a deed or sale, the area must be confirmed with the land office or a surveyor.

## Sizes it uses

1 decimal (শতাংশ, শতক) = 435.6 square feet.

${facts}
- 20 gonda = 1 kani, 4 kora = 1 gonda, 3 kranti = 1 kora, 20 til = 1 kranti

Sizes that depend on the area, so the user chooses:

- Kani (কানি): 40 decimals (kaccha kani, কাচ্চা কানি), or 120 or 160 decimals (shai kani, সাই কানি)
- Bigha (বিঘা): usually 33 decimals. 30, 48, 52 and 60 are also reported.
- Pakhi (পাখি): 26, 30 or 35 decimals

## Pages

${pages.map(([t, guide]) => `- [${(guide ? t.guide : t).h1}](${pageUrl(t, guide)}): ${(guide ? t.guide : t).description}`).join('\n')}

## Source

- [Source code](${REPO}): MIT License
`;
files['llms.txt'] = `${summary}
## Optional

- [The texts of this website](${SITE}llms-full.txt)
`;
files['llms-full.txt'] = `${summary}${[en, bn].map((t) => `
## ${t.h1}

${t.lead}

${t.faq.map(([question, answer]) => `### ${question}\n\n${answer}`).join('\n\n')}

## ${t.guide.h1}

${[t.guide.lead, t.guide.bighaText, t.guide.kaniText, t.guide.modernText, ...t.guide.localText].join('\n\n')}

### ${t.guide.formulaTitle}

${t.guide.formula.map((step, i) => `${i + 1}. ${step}`).join('\n')}

${t.guide.formulaExample}

${t.guide.warning}
`).join('')}`;

// A new cache name for every change, so old versions are cleaned up
const cached = ['./', 'en/', 'guide/', 'en/guide/', ...ASSETS.map(asset), ...FILES];
const release = hash(Object.values(files).join('') + FILES.filter((file) => !(file in files)).map((file) => hash(file.endsWith('.svg') ? read(file) : fs.readFileSync(path.join(root, file)))).join(''));
files['sw.js'] = read('src/sw.js').replace('__CACHE__', release).replace('__FILES__', JSON.stringify(cached, null, 2));

const outdated = Object.keys(files).filter((file) => !fs.existsSync(path.join(root, file)) || read(file) !== files[file]);
if (process.argv.includes('--check')) {
  if (outdated.length) {
    console.error(`Outdated: ${outdated.join(', ')}. Run: node build.mjs`);
    process.exitCode = 1;
  }
} else {
  for (const file of outdated) {
    fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
    fs.writeFileSync(path.join(root, file), files[file]);
  }
  console.log(outdated.length ? `Updated ${outdated.join(', ')}` : 'Already up to date');
}
