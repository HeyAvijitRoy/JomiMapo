// All texts of the site, in Bengali and English. build.mjs makes the pages from
// them. {40} and other numbers in braces are written with the digits of the language.
export const SITE = 'https://avijitroy.com/JomiMapo/';
export const REPO = 'https://github.com/HeyAvijitRoy/JomiMapo';
export const UPDATED = '2026-12-29';

const BANGLAPEDIA = 'https://en.banglapedia.org/index.php/Agrometrology';

export const bn = {
  lang: 'bn', locale: 'bn_BD', dir: '',
  name: 'জমি মাপ', otherName: 'Jomi Mapo',
  other: { label: 'English', lang: 'en' },
  title: 'জমির মাপ ক্যালকুলেটর: বিঘা, কাঠা, শতাংশ, কানি | জমি মাপ',
  description: 'বিঘা, কাঠা, শতাংশ, কানি, গন্ডা, একর ও বর্গফুটে জমির মাপ হিসাব করুন। কাচ্চা ও সাই কানি বেছে নেওয়া যায়, দৈর্ঘ্য ও প্রস্থ থেকেও জমির পরিমাণ বের হয়। বিনামূল্যে।',
  h1: 'জমির মাপ ক্যালকুলেটর',
  lead: 'বিঘা, কাঠা, শতাংশ, কানি, গন্ডা, একর বা বর্গফুট: যেকোনো এককে জমির মাপ লিখুন, সব এককে হিসাব পেয়ে যাবেন। আপনার এলাকার কানি ও বিঘার মাপও বেছে নিতে পারবেন।',
  toDark: 'গাঢ় রঙে দেখুন', toLight: 'হালকা রঙে দেখুন',
  modeConvert: 'একক বদলান', modePlot: 'দৈর্ঘ্য ও প্রস্থ থেকে', modeLegend: 'কীভাবে হিসাব করবেন',
  value: 'জমির পরিমাণ', from: 'কোন এককে আছে', to: 'কোন এককে চান', swap: 'একক দুটি অদলবদল করুন',
  length1: 'দৈর্ঘ্য', length2: 'বিপরীত দৈর্ঘ্য', width1: 'প্রস্থ', width2: 'বিপরীত প্রস্থ', lengthUnit: 'মাপের একক', optional: 'না থাকলে খালি রাখুন',
  plotNote: 'চার বাহু সমান না হলে বিপরীত দুই বাহুর গড় ধরে হিসাব করা হয়। জমি খুব বাঁকা হলে এই হিসাব শুধু আনুমানিক।',
  lengths: { feet: 'ফুট', hat: 'হাত ({1.5} ফুট)', yard: 'গজ', meter: 'মিটার', link: 'লিংক', chain: 'চেইন ({66} ফুট)' },
  localKani: 'আপনার এলাকায় ১ কানি কত?', localBigha: 'আপনার এলাকায় ১ বিঘা কত?', localPakhi: 'আপনার এলাকায় ১ পাখি কত?',
  localNote: 'এলাকাভেদে মাপ আলাদা। নিশ্চিত না হলে স্থানীয় কারও কাছে জেনে নিন।',
  sizes: {
    kani: { 40: 'কাচ্চা কানি, {40} শতাংশ', 120: 'সাই কানি, {120} শতাংশ', 160: 'সাই কানি, {160} শতাংশ' },
    bigha: { 33: '{33} শতাংশ (প্রচলিত)', 30: '{30} শতাংশ (যেমন টাঙ্গাইল)', 48: '{48} শতাংশ (যেমন দিনাজপুর)', 52: '{52} শতাংশ (যেমন ফরিদপুর)', 60: '{60} শতাংশ (যেমন রংপুর)' },
    pakhi: { 30: '{30} শতাংশ (যেমন টাঙ্গাইল)', 26: '{26} শতাংশ', 35: '{35} শতাংশ (যেমন গাজীপুর)' }
  },
  units: {
    decimal: 'শতাংশ', katha: 'কাঠা', bigha: 'বিঘা', chotak: 'ছটাক', kani: 'কানি', gonda: 'গন্ডা', kora: 'কড়া', kranti: 'ক্রান্তি', til: 'তিল',
    pakhi: 'পাখি', kedar: 'কেদার', hal: 'হাল', acre: 'একর', hectare: 'হেক্টর', are: 'এয়ার', ojutangsho: 'অযুতাংশ',
    sqft: 'বর্গফুট', sqhat: 'বর্গহাত', sqyard: 'বর্গগজ', sqmeter: 'বর্গমিটার', sqlink: 'বর্গলিংক', sqchain: 'বর্গচেইন'
  },
  alias: { decimal: 'শতক, ডেসিমেল', kedar: 'সিলেট', hal: 'সিলেট', pakhi: 'পাকি' },
  prompt: 'জমির মাপ লিখলেই এখানে হিসাব দেখা যাবে।',
  error: 'শুধু সংখ্যা লিখুন, যেমন ২.৫',
  square: 'বর্গাকার হলে প্রতি পাশ প্রায় {feet} ফুট, বা {hat} হাত',
  copy: 'ফলাফল কপি করুন', copied: 'কপি হয়েছে', copyFailed: 'কপি করা যায়নি। লেখাটি ধরে রেখে কপি করুন।', size: '{size} শতাংশ',
  kaniSize: '(১ কানি = {size} শতাংশ)',
  allTitle: 'সব এককে এই জমি', allNote: 'কানি, বিঘা বা পাখির মাপ বদলাতে উপরে সেই এককটি বেছে নিন।',
  tableTitle: 'জমির মাপের তালিকা', tableUnit: 'একক', tableDecimal: 'শতাংশ', tableSqft: 'বর্গফুট',
  tableNote: '১ কাঠা সাধারণত ৭২০ বর্গফুট ধরা হয়। ১ কাঠা = ১.৬৫ শতাংশ ধরে হিসাব করলে সামান্য কম, প্রায় ৭১৮.৭ বর্গফুট আসে। তাই বিঘা ও কাঠার হিসাবে অল্প পার্থক্য দেখা যেতে পারে।',
  guideLink: 'কানি, গন্ডা ও এলাকাভেদে মাপের পুরো তালিকা দেখুন',
  faqTitle: 'সাধারণ প্রশ্ন',
  faq: [
    ['১ বিঘা কত শতাংশ?', 'প্রচলিত হিসাবে ১ বিঘা = ৩৩ শতাংশ = ২০ কাঠা। তবে কোনো কোনো এলাকায় ১ বিঘা ৩০, ৪৮, ৫২ বা ৬০ শতাংশও ধরা হয়।'],
    ['১ কাঠা কত শতাংশ?', '১ কাঠা = ১.৬৫ শতাংশ, অর্থাৎ প্রায় ৭২০ বর্গফুট। ১৬ ছটাকে ১ কাঠা এবং ২০ কাঠায় ১ বিঘা।'],
    ['১ কানি কত শতাংশ?', 'এলাকাভেদে আলাদা। কাচ্চা কানি ৪০ শতাংশ। সাই কানি কোথাও ১২০ শতাংশ, কোথাও ১৬০ শতাংশ। হিসাবের আগে জেনে নিন আপনার এলাকায় কোনটি চলে।'],
    ['১ একর কত শতাংশ ও কত বিঘা?', '১ একর = ১০০ শতাংশ = ৪৩,৫৬০ বর্গফুট। ৩৩ শতাংশের বিঘা ধরলে ১ একর প্রায় ৩.০৩ বিঘা।'],
    ['১ শতাংশ কত বর্গফুট?', '১ শতাংশ = ৪৩৫.৬ বর্গফুট = ৪০.৪৭ বর্গমিটার = ১,০০০ বর্গলিংক। শতাংশ, শতক ও ডেসিমেল একই মাপের আলাদা নাম।'],
    ['দলিলের কাজে কি এই হিসাব ব্যবহার করা যাবে?', 'ধারণা পেতে ব্যবহার করতে পারেন। কেনাবেচা, দলিল বা নামজারির আগে খতিয়ান ও দাগের পরিমাণ দেখুন এবং ভূমি অফিস বা সার্ভেয়ারের কাছে যাচাই করে নিন।'],
    ['আমি যা লিখি তা কি কোথাও পাঠানো হয়?', 'না। সব হিসাব আপনার ফোন বা কম্পিউটারেই হয়। কতজন সাইটটি দেখেন তা জানতে Google Analytics ব্যবহার করা হয়, কিন্তু আপনার লেখা মাপ সেখানে যায় না।'],
    ['ইন্টারনেট ছাড়া কি চলে?', 'হ্যাঁ। একবার খোলার পর ইন্টারনেট না থাকলেও এটি কাজ করে।']
  ],
  footer: { guide: 'মাপের তালিকা', source: 'সোর্স কোড', license: 'MIT লাইসেন্স', author: 'অভিজিত রায়' },
  breadcrumb: ['হোম', 'প্রজেক্ট', 'জমি মাপ', 'জমির মাপের তালিকা'],
  features: ['বিঘা, কাঠা, শতাংশ, কানি, গন্ডা, একর ও বর্গফুটসহ ২২টি একক', 'এলাকাভেদে কানি, বিঘা ও পাখির মাপ', 'দৈর্ঘ্য ও প্রস্থ থেকে জমির পরিমাণ', 'বাংলা ও ইংরেজি দুই ধরনের সংখ্যাই লেখা যায়', 'ইন্টারনেট ছাড়াও চলে'],
  guide: {
    title: 'জমির মাপের তালিকা: কাঠা, বিঘা, কানি, গন্ডা, শতাংশ | জমি মাপ',
    description: '১ বিঘা, ১ কাঠা, ১ কানি, ১ গন্ডা ও ১ একরে কত শতাংশ ও কত বর্গফুট? কাচ্চা ও সাই কানির পার্থক্য, এলাকাভেদে বিঘার মাপ এবং জমি মাপার সূত্র।',
    h1: 'জমির মাপের তালিকা',
    lead: 'বাংলাদেশে জমির মাপে সরকারি হিসাবের পাশাপাশি নানা স্থানীয় একক চলে। একই নামের একক সব এলাকায় সমান নয়, তাই কানি ও বিঘার হিসাবে বিশেষ খেয়াল রাখুন।',
    use: 'নিজের জমির হিসাব করতে জমির মাপ ক্যালকুলেটর খুলুন',
    bighaTitle: 'বিঘা, কাঠা ও ছটাক', bighaText: '১৬ ছটাক = ১ কাঠা। ২০ কাঠা = ১ বিঘা। এখানে বিঘা ধরা হয়েছে ৩৩ শতাংশ।',
    kaniTitle: 'কানি, গন্ডা, কড়া, ক্রান্তি ও তিল', kaniText: '২০ তিল = ১ ক্রান্তি। ৩ ক্রান্তি = ১ কড়া। ৪ কড়া = ১ গন্ডা। ২০ গন্ডা = ১ কানি। কানির মাপ বদলালে গন্ডা, কড়া, ক্রান্তি ও তিলের মাপও বদলায়।',
    kaniHeads: ['কাচ্চা কানি ({40} শতাংশ)', 'সাই কানি ({120} শতাংশ)', 'সাই কানি ({160} শতাংশ)'],
    modernTitle: 'শতাংশ, একর, হেক্টর ও বর্গ একক', modernText: 'শতাংশ, শতক ও ডেসিমেল একই মাপ। ১০০ অযুতাংশ = ১ শতাংশ, আর ১০০ শতাংশ = ১ একর।',
    localTitle: 'এলাকাভেদে মাপ', localText: ['বিঘা সাধারণত ৩৩ শতাংশ। তবে টাঙ্গাইলে ৩০, দিনাজপুরে ৪৮, ফরিদপুরে ৫২ এবং রংপুরে ৬০ শতাংশের হিসাবও পাওয়া যায়।', 'চট্টগ্রামে কানি ৪০ বা ১৬০ শতাংশ, আর নোয়াখালীতে ১২০ শতাংশ ধরা হয়। পাখি টাঙ্গাইলে ৩০ এবং গাজীপুরে ৩৫ শতাংশ। সিলেটে চলে কেদার (৩০ শতাংশ) ও হাল (১২ কেদার)।', 'একই জেলার ভেতরেও মাপ আলাদা হতে পারে। তাই কথা পাকা করার আগে মাপটি শতাংশে লিখে নিন।'],
    formulaTitle: 'দৈর্ঘ্য ও প্রস্থ থেকে জমির পরিমাণ', formula: ['দৈর্ঘ্য ও প্রস্থ ফুটে মাপুন। চার বাহু সমান না হলে বিপরীত দুই বাহু যোগ করে ২ দিয়ে ভাগ করুন।', 'গড় দৈর্ঘ্যকে গড় প্রস্থ দিয়ে গুণ করলে বর্গফুট পাবেন।', 'বর্গফুটকে ৪৩৫.৬ দিয়ে ভাগ করলে শতাংশ পাবেন।'], formulaExample: 'উদাহরণ: দৈর্ঘ্য ৬০ ফুট ও প্রস্থ ৪০ ফুট হলে ৬০ × ৪০ = ২,৪০০ বর্গফুট। ২,৪০০ ÷ ৪৩৫.৬ = প্রায় ৫.৫১ শতাংশ।',
    sourceTitle: 'তথ্যসূত্র', sources: [['বাংলাপিডিয়া: Agrometrology (ইংরেজি)', BANGLAPEDIA], ['উইকিপিডিয়া: ভূমি পরিমাপ', 'https://bn.wikipedia.org/wiki/%E0%A6%AD%E0%A7%82%E0%A6%AE%E0%A6%BF_%E0%A6%AA%E0%A6%B0%E0%A6%BF%E0%A6%AE%E0%A6%BE%E0%A6%AA'], ['Legal Seba: Land Measurement Systems in Bangladesh (ইংরেজি)', 'https://legalseba.com/bd-services/land-measurement-system-in-bangladesh/']],
    warning: 'এই তালিকা ধারণার জন্য। দলিল, নামজারি বা কেনাবেচার আগে ভূমি অফিস বা সার্ভেয়ারের কাছে যাচাই করুন।'
  }
};

export const en = {
  lang: 'en', locale: 'en_US', dir: 'en/',
  name: 'Jomi Mapo', otherName: 'জমি মাপ',
  other: { label: 'বাংলা', lang: 'bn' },
  title: 'Bangladesh Land Converter: Bigha, Katha, Decimal | Jomi Mapo',
  description: 'Convert land in Bangladesh between bigha, katha, decimal (shotok), kani, gonda, acre and square feet. Choose your local kani, or enter length and width. Free.',
  h1: 'Bangladesh land measurement converter',
  lead: 'Enter an area in bigha, katha, decimal, kani, gonda, acre or square feet, and see it in every other unit. You can choose the size of a kani and a bigha in your area.',
  toDark: 'Switch to dark mode', toLight: 'Switch to light mode',
  modeConvert: 'Convert units', modePlot: 'From length and width', modeLegend: 'How to calculate',
  value: 'Area', from: 'From', to: 'To', swap: 'Swap the two units',
  length1: 'Length', length2: 'Opposite length', width1: 'Width', width2: 'Opposite width', lengthUnit: 'Measured in', optional: 'Leave empty if equal',
  plotNote: 'If the sides are not equal, the average of the two opposite sides is used. For a very irregular plot this is only an estimate.',
  lengths: { feet: 'Feet', hat: 'Hat ({1.5} feet)', yard: 'Yards', meter: 'Meters', link: 'Links', chain: 'Chains ({66} feet)' },
  localKani: 'How big is a kani in your area?', localBigha: 'How big is a bigha in your area?', localPakhi: 'How big is a pakhi in your area?',
  localNote: 'Sizes differ from area to area. If you are not sure, ask someone local.',
  sizes: {
    kani: { 40: 'Kaccha kani, {40} decimals', 120: 'Shai kani, {120} decimals', 160: 'Shai kani, {160} decimals' },
    bigha: { 33: '{33} decimals (usual)', 30: '{30} decimals (such as Tangail)', 48: '{48} decimals (such as Dinajpur)', 52: '{52} decimals (such as Faridpur)', 60: '{60} decimals (such as Rangpur)' },
    pakhi: { 30: '{30} decimals (such as Tangail)', 26: '{26} decimals', 35: '{35} decimals (such as Gazipur)' }
  },
  units: {
    decimal: 'decimal', katha: 'katha', bigha: 'bigha', chotak: 'chotak', kani: 'kani', gonda: 'gonda', kora: 'kora', kranti: 'kranti', til: 'til',
    pakhi: 'pakhi', kedar: 'kedar', hal: 'hal', acre: 'acre', hectare: 'hectare', are: 'are', ojutangsho: 'ojutangsho',
    sqft: 'square feet', sqhat: 'square hat', sqyard: 'square yards', sqmeter: 'square meters', sqlink: 'square links', sqchain: 'square chains'
  },
  alias: { decimal: 'shotok, shotangsho', kedar: 'Sylhet', hal: 'Sylhet', pakhi: 'paki' },
  prompt: 'Enter an area to see the result here.',
  error: 'Enter numbers only, such as 2.5',
  square: 'As a square, each side is about {feet} feet, or {hat} hat',
  copy: 'Copy result', copied: 'Result copied', copyFailed: 'The browser blocked copying. Select the result and copy it yourself.', size: '{size} decimals',
  kaniSize: '(1 kani = {size} decimals)',
  allTitle: 'This land in every unit', allNote: 'To change the size of a kani, bigha or pakhi, choose that unit above.',
  tableTitle: 'Land measurement table', tableUnit: 'Unit', tableDecimal: 'Decimals', tableSqft: 'Square feet',
  tableNote: 'A katha is usually taken as 720 square feet. Counting it as 1.65 decimals gives slightly less, about 718.7 square feet, so results in bigha and katha can differ a little.',
  guideLink: 'See the full table with kani, gonda and local sizes',
  faqTitle: 'Common questions',
  faq: [
    ['How many decimals is 1 bigha?', 'Usually 1 bigha = 33 decimals = 20 katha. In some areas a bigha is counted as 30, 48, 52 or 60 decimals.'],
    ['How many decimals is 1 katha?', '1 katha = 1.65 decimals, or about 720 square feet. 16 chotak make 1 katha, and 20 katha make 1 bigha.'],
    ['How many decimals is 1 kani?', 'It depends on the area. A kaccha kani is 40 decimals. A shai kani is 120 decimals in some places and 160 in others. Find out which one is used in your area first.'],
    ['How many decimals and bigha is 1 acre?', '1 acre = 100 decimals = 43,560 square feet. With a bigha of 33 decimals, 1 acre is about 3.03 bigha.'],
    ['How many square feet is 1 decimal?', '1 decimal = 435.6 square feet = 40.47 square meters = 1,000 square links. Decimal, shotok and shotangsho are names for the same size.'],
    ['Can I use the result for a deed?', 'Use it to get an idea. Before you buy, sell or register land, check the area in the khatiyan, and confirm it with the land office or a surveyor.'],
    ['Is what I type sent anywhere?', 'No. Everything is calculated on your own device. The website uses Google Analytics to count visits, but the numbers you type are not sent to it.'],
    ['Does it work offline?', 'Yes. After you have opened it once, it also works without an internet connection.']
  ],
  // The support section is on the English page only
  supportTitle: 'Support Jomi Mapo',
  supportText: 'Jomi Mapo is free, open source, and ad-free. If it’s saved you time, buying me a coffee helps me keep improving it.',
  footer: { guide: 'Measurement table', support: 'Support', source: 'Source code', license: 'MIT License', author: 'Avijit Roy' },
  breadcrumb: ['Home', 'Projects', 'Jomi Mapo', 'Land measurement table'],
  features: ['22 units, including bigha, katha, decimal, kani, gonda, acre and square feet', 'Local sizes of kani, bigha and pakhi', 'Area from length and width', 'Accepts Bengali and English digits', 'Works offline'],
  guide: {
    title: 'Bangladesh Land Units: Bigha, Katha, Kani, Decimal | Jomi Mapo',
    description: 'How many decimals and square feet are in 1 bigha, katha, kani, gonda and acre? The two kinds of kani, local sizes of a bigha, and how to calculate land area.',
    h1: 'Land measurement units of Bangladesh',
    lead: 'Alongside the official units, Bangladesh uses many local ones. A unit with the same name is not the same size everywhere, so take special care with kani and bigha.',
    use: 'Open the converter to calculate your own land',
    bighaTitle: 'Bigha, katha and chotak', bighaText: '16 chotak = 1 katha. 20 katha = 1 bigha. The bigha here is 33 decimals.',
    kaniTitle: 'Kani, gonda, kora, kranti and til', kaniText: '20 til = 1 kranti. 3 kranti = 1 kora. 4 kora = 1 gonda. 20 gonda = 1 kani. When the size of the kani changes, so do gonda, kora, kranti and til.',
    kaniHeads: ['Kaccha kani ({40} decimals)', 'Shai kani ({120} decimals)', 'Shai kani ({160} decimals)'],
    modernTitle: 'Decimal, acre, hectare and square units', modernText: 'Decimal, shotok and shotangsho are the same size. 100 ojutangsho = 1 decimal, and 100 decimals = 1 acre.',
    localTitle: 'Local sizes', localText: ['A bigha is usually 33 decimals. But 30 decimals is also reported for Tangail, 48 for Dinajpur, 52 for Faridpur and 60 for Rangpur.', 'In Chittagong a kani is 40 or 160 decimals, and in Noakhali 120. A pakhi is 30 decimals in Tangail and 35 in Gazipur. Sylhet uses the kedar (30 decimals) and the hal (12 kedar).', 'Sizes can differ even within a district. Before you agree on anything, write the area down in decimals.'],
    formulaTitle: 'Area from length and width', formula: ['Measure the length and width in feet. If the sides are not equal, add the two opposite sides and divide by 2.', 'Multiply the average length by the average width to get square feet.', 'Divide the square feet by 435.6 to get decimals.'], formulaExample: 'Example: a plot of 60 by 40 feet is 60 × 40 = 2,400 square feet. 2,400 ÷ 435.6 = about 5.51 decimals.',
    sourceTitle: 'Sources', sources: [['Banglapedia: Agrometrology', BANGLAPEDIA], ['Wikipedia: ভূমি পরিমাপ (in Bengali)', 'https://bn.wikipedia.org/wiki/%E0%A6%AD%E0%A7%82%E0%A6%AE%E0%A6%BF_%E0%A6%AA%E0%A6%B0%E0%A6%BF%E0%A6%AE%E0%A6%BE%E0%A6%AA'], ['Legal Seba: Land Measurement Systems in Bangladesh', 'https://legalseba.com/bd-services/land-measurement-system-in-bangladesh/']],
    warning: 'This table is for general guidance. Before a deed, mutation or sale, confirm the area with the land office or a surveyor.'
  }
};
