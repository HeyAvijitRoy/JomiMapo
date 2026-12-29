<div align="center">

<a href="https://avijitroy.com/JomiMapo/"><img src="images/JomiMap-Logo.svg" alt="Jomi Mapo logo" width="96" height="96"></a>

# জমি মাপ · Jomi Mapo

**বাংলাদেশের জমির মাপ ক্যালকুলেটর**

Convert land measurements in Bangladesh between bigha, katha, decimal, kani, gonda, acre and more. In বাংলা and English.

[![Website](https://img.shields.io/badge/website-avijitroy.com%2FJomiMapo-1d6f8f?style=flat-square)](https://avijitroy.com/JomiMapo/) [![Languages](https://img.shields.io/badge/languages-বাংলা%20%7C%20English-12323f?style=flat-square)](https://avijitroy.com/JomiMapo/en/) [![License: MIT](https://img.shields.io/badge/license-MIT-f4c33f?style=flat-square)](LICENSE)

[![বাংলায় খুলুন](https://img.shields.io/badge/বাংলায়_খুলুন-1d6f8f?style=for-the-badge)](https://avijitroy.com/JomiMapo/) [![Open in English](https://img.shields.io/badge/Open_in_English-12323f?style=for-the-badge)](https://avijitroy.com/JomiMapo/en/)

[Features](#-features) &nbsp;•&nbsp; [Sizes](#-sizes-it-uses) &nbsp;•&nbsp; [Privacy](#-privacy) &nbsp;•&nbsp; [Development](#%EF%B8%8F-development) &nbsp;•&nbsp; [Measurement table](https://avijitroy.com/JomiMapo/en/guide/)

<br>

<img src="images/share-bn.png" alt="Jomi Mapo showing that 2.5 bigha is 82.5 decimals" width="820">

</div>

## ✨ Features

| Feature | What it does |
|---|---|
| 📐 **22 units** | Bigha, katha, chotak, decimal, kani, gonda, kora, kranti, til, acre, hectare, square feet and more |
| 📍 **Local sizes** | Choose the size of a kani, bigha or pakhi in your area |
| 📏 **Length and width** | Calculates the area of a plot, also when opposite sides differ |
| 🔢 **Bengali and English digits** | Type ২.৫ or 2.5 |
| 📴 **Works offline** | After the first visit |
| 🌗 **Light and dark mode** | On phones and computers |

## 📍 Sizes it uses

1 decimal (শতাংশ, শতক) = 435.6 square feet. 1 bigha = 20 katha = 33 decimals. 1 acre = 100 decimals.

Some units are not the same size everywhere, so people choose:

| Unit | Sizes |
|---|---|
| Kani (কানি) | 40 decimals (কাচ্চা কানি), or 120 or 160 decimals (সাই কানি) |
| Bigha (বিঘা) | 33 decimals, or 30, 48, 52 or 60 |
| Pakhi (পাখি) | 30, 26 or 35 decimals |

The sources are in the [measurement table](https://avijitroy.com/JomiMapo/en/guide/). Do you know another size from your area? Please [open an issue](https://github.com/HeyAvijitRoy/JomiMapo/issues).

> Results are for general guidance. Before a deed or sale, confirm the area with the land office or a surveyor.

## 🔒 Privacy

Everything is calculated on your own device. The website counts visits with Google Analytics, but the numbers you type are not sent to it.

## 🛠️ Development

The pages are made from one source. Don't change the `.html` files, `sitemap.xml`, `manifest.json`, `sw.js` or the `llms` files by hand.

| File | What is in it |
|---|---|
| `src/content.mjs` | All texts in Bengali and English |
| `js/units.js` | The units and their sizes |
| `js/app.js`, `css/style.css` | The converter and its look |
| `build.mjs` | Makes the pages |

With Node 22 or later, and nothing to install:

```bash
node build.mjs                    # make the pages
node --test tests/site.test.js    # run the tests
```

## ☕ Support Jomi Mapo

Jomi Mapo is free, open source, and ad-free. If it’s saved you time, buying me a coffee helps me keep improving it.

[![Support Jomi Mapo on Ko-fi](https://img.shields.io/badge/Ko--fi-99423D?style=for-the-badge&logo=kofi&logoColor=white)](https://ko-fi.com/heyavijitroy) [![Support Jomi Mapo with PayPal](https://img.shields.io/badge/PayPal-273B66?style=for-the-badge&logo=paypal&logoColor=white)](https://www.paypal.com/donate/?business=BH8LPC5J78KAQ&no_recurring=0&item_name=Jomi+Mapo&currency_code=USD)

## 📄 License

[MIT](LICENSE). The Noto Sans Bengali font has its own [license](fonts/OFL.txt).

<div align="center">
<br>

<a href="https://avropi.com/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="images/by-avropi-labs-for-dark.svg">
    <img src="images/by-avropi-labs-for-light.svg" alt="by AvroPi Labs" width="234" height="44">
  </picture>
</a>

Made in New York by [Avijit Roy](https://avijitroy.com)

</div>
