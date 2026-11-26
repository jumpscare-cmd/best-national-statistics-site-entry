// Japan in Numbers — the figures behind the site. Every number below is a
// published statistic, checked against its source before it was written in.
// Sources are listed in full on the Sources page (#/sources) and beside each
// chart. Values are the latest available at the time of writing (Nov 2026).

// National population at each census, in millions. 2025 is the preliminary
// count of the 2025 Population Census (Statistics Bureau, 29 May 2026).
export const populationCensus = [
  { year: 1950, pop: 84.1 },
  { year: 1960, pop: 94.3 },
  { year: 1970, pop: 104.7 },
  { year: 1980, pop: 117.1 },
  { year: 1990, pop: 123.6 },
  { year: 2000, pop: 126.9 },
  { year: 2010, pop: 128.1 },
  { year: 2015, pop: 127.1 },
  { year: 2020, pop: 126.1 },
  { year: 2025, pop: 123.0 },
];

// Age structure, percent of total population (Statistics Bureau, Population
// Estimates; Cabinet Office, Annual Report on the Ageing Society). Shares
// may not sum to exactly 100 because of rounding.
export const ageStructure = [
  { year: 1970, young: 24.0, working: 68.9, older: 7.1 },
  { year: 1980, young: 23.5, working: 67.4, older: 9.1 },
  { year: 1990, young: 18.2, working: 69.7, older: 12.1 },
  { year: 2000, young: 14.6, working: 68.0, older: 17.4 },
  { year: 2010, young: 13.2, working: 63.8, older: 23.0 },
  { year: 2020, young: 11.9, working: 59.5, older: 28.6 },
  { year: 2024, young: 11.2, working: 59.6, older: 29.3 },
];

// Headline facts, each with its source and year, shown on the dashboard.
export const headline = {
  population: { value: '123.05m', label: 'Population', detail: '2025 Census, preliminary count, 1 Oct 2025', source: 'Statistics Bureau of Japan' },
  olderShare: { value: '29.3%', label: 'Aged 65 and over', detail: '36.24 million people, 1 Oct 2024', source: 'Statistics Bureau of Japan' },
  medianAge: { value: '49.9', label: 'Median age', detail: 'Years, 2024 — among the highest in the world', source: 'Statistics Bureau / IPSS' },
  gdp: { value: '$4.19tn', label: 'GDP (nominal)', detail: '2024, 4th largest economy in the world', source: 'World Bank, World Development Indicators' },
  gdpPerCapita: { value: '$33,797', label: 'GDP per capita', detail: '2024, current US$', source: 'World Bank, World Development Indicators' },
  unemployment: { value: '2.5%', label: 'Unemployment', detail: '2024, share of the labour force', source: 'World Bank / ILO modelled estimate' },
  lifeExpectancy: { value: '84', label: 'Life expectancy', detail: 'Years at birth, 2023', source: 'World Bank, World Development Indicators' },
  fertility: { value: '1.2', label: 'Fertility rate', detail: 'Children per woman, 2023', source: 'World Bank, World Development Indicators' },
};

// Nominal GDP, current US$ billions (World Bank, World Development Indicators).
export const gdpSeries = [
  { year: 2010, gdp: 5759 },
  { year: 2015, gdp: 4444 },
  { year: 2020, gdp: 5055 },
  { year: 2021, gdp: 5226 },
  { year: 2022, gdp: 4448 },
  { year: 2023, gdp: 4385 },
  { year: 2024, gdp: 4190 },
];

// Unemployment, percent of the total labour force (World Bank / ILO modelled
// estimate). 2024: 2.5%.
export const unemploymentSeries = [
  { year: 2015, rate: 3.4 },
  { year: 2016, rate: 3.1 },
  { year: 2017, rate: 2.8 },
  { year: 2018, rate: 2.4 },
  { year: 2019, rate: 2.4 },
  { year: 2020, rate: 2.8 },
  { year: 2021, rate: 2.8 },
  { year: 2022, rate: 2.6 },
  { year: 2023, rate: 2.6 },
  { year: 2024, rate: 2.5 },
];

// Trade in goods, US$ billions, 2024 (Destatis, from UN Comtrade via the
// German Federal Statistical Office's country profile for Japan).
export const trade2024 = { exports: 707.4, imports: 742.7 };

// Shares of GDP by sector, 2024 (World Bank, World Development Indicators).
export const sectorShares = [
  { sector: 'Services', share: 71.4 },
  { sector: 'Industry', share: 26.8 },
  { sector: 'Agriculture, forestry & fishing', share: 1.0 },
];

// Main export goods, share of goods exports, 2025 (Wikipedia, "Economy of
// Japan", from Ministry of Finance trade statistics).
export const exportGoods = [
  { good: 'Transport equipment', share: 21.0 },
  { good: 'Machinery', share: 19.9 },
  { good: 'Electrical machinery', share: 18.7 },
  { good: 'Chemicals', share: 12.4 },
  { good: 'Manufactured goods', share: 10.4 },
  { good: 'Other', share: 17.6 },
];

// All 47 prefectures. Population is the preliminary count of the 2025
// Population Census (1 Oct 2025); change is against the 2020 Census;
// density is people per km² in 2025. Source: Statistics Bureau of Japan,
// via "List of Japanese prefectures by population".
// pop is in people, changePct in percent, density per km².
export const prefectures = [
  { name: 'Tokyo', capital: 'Shinjuku', pop: 14246219, pop2020: 14047594, changePct: 1.41, density: 6493.17 },
  { name: 'Kanagawa', capital: 'Yokohama', pop: 9193657, pop2020: 9237337, changePct: -0.47, density: 3805.15 },
  { name: 'Osaka', capital: 'Osaka', pop: 8764578, pop2020: 8837685, changePct: -0.83, density: 4600.06 },
  { name: 'Aichi', capital: 'Nagoya', pop: 7449403, pop2020: 7542415, changePct: -1.23, density: 1440.04 },
  { name: 'Saitama', capital: 'Saitama', pop: 7287169, pop2020: 7344765, changePct: -0.78, density: 1918.81 },
  { name: 'Chiba', capital: 'Chiba', pop: 6258512, pop2020: 6284480, changePct: -0.41, density: 1213.46 },
  { name: 'Hyogo', capital: 'Kobe', pop: 5323825, pop2020: 5465002, changePct: -2.58, density: 633.71 },
  { name: 'Fukuoka', capital: 'Fukuoka', pop: 5081879, pop2020: 5135214, changePct: -1.04, density: 1019.13 },
  { name: 'Hokkaido', capital: 'Sapporo', pop: 4985419, pop2020: 5224614, changePct: -4.58, density: 59.76 },
  { name: 'Shizuoka', capital: 'Shizuoka', pop: 3468845, pop2020: 3633202, changePct: -4.52, density: 446.02 },
  { name: 'Ibaraki', capital: 'Mito', pop: 2791207, pop2020: 2867009, changePct: -2.64, density: 457.77 },
  { name: 'Hiroshima', capital: 'Hiroshima', pop: 2683399, pop2020: 2799702, changePct: -4.15, density: 316.45 },
  { name: 'Kyoto', capital: 'Kyoto', pop: 2502747, pop2020: 2578087, changePct: -2.92, density: 542.64 },
  { name: 'Miyagi', capital: 'Sendai', pop: 2227240, pop2020: 2301996, changePct: -3.25, density: 305.84 },
  { name: 'Niigata', capital: 'Niigata', pop: 2068476, pop2020: 2201272, changePct: -6.03, density: 164.37 },
  { name: 'Nagano', capital: 'Nagano', pop: 1954950, pop2020: 2048011, changePct: -4.54, density: 144.15 },
  { name: 'Gifu', capital: 'Gifu', pop: 1891489, pop2020: 1978742, changePct: -4.41, density: 178.08 },
  { name: 'Gunma', capital: 'Maebashi', pop: 1867582, pop2020: 1939110, changePct: -3.69, density: 293.54 },
  { name: 'Tochigi', capital: 'Utsunomiya', pop: 1864833, pop2020: 1933146, changePct: -3.53, density: 291.01 },
  { name: 'Okayama', capital: 'Okayama', pop: 1808664, pop2020: 1888432, changePct: -4.22, density: 254.23 },
  { name: 'Fukushima', capital: 'Fukushima', pop: 1711937, pop2020: 1833152, changePct: -6.61, density: 124.2 },
  { name: 'Mie', capital: 'Tsu', pop: 1694896, pop2020: 1770254, changePct: -4.26, density: 293.51 },
  { name: 'Kumamoto', capital: 'Kumamoto', pop: 1678090, pop2020: 1738301, changePct: -3.46, density: 226.48 },
  { name: 'Kagoshima', capital: 'Kagoshima', pop: 1512969, pop2020: 1588256, changePct: -4.74, density: 164.68 },
  { name: 'Okinawa', capital: 'Naha', pop: 1468220, pop2020: 1467480, changePct: 0.05, density: 643.23 },
  { name: 'Shiga', capital: 'Otsu', pop: 1392439, pop2020: 1413610, changePct: -1.5, density: 346.6 },
  { name: 'Nara', capital: 'Nara', pop: 1269180, pop2020: 1324473, changePct: -4.17, density: 343.86 },
  { name: 'Yamaguchi', capital: 'Yamaguchi', pop: 1264006, pop2020: 1342059, changePct: -5.82, density: 206.79 },
  { name: 'Ehime', capital: 'Matsuyama', pop: 1260088, pop2020: 1334841, changePct: -5.6, density: 222.0 },
  { name: 'Nagasaki', capital: 'Nagasaki', pop: 1232190, pop2020: 1312317, changePct: -6.11, density: 298.28 },
  { name: 'Aomori', capital: 'Aomori', pop: 1140395, pop2020: 1237984, changePct: -7.88, density: 118.23 },
  { name: 'Iwate', capital: 'Morioka', pop: 1125502, pop2020: 1210534, changePct: -7.02, density: 73.68 },
  { name: 'Ishikawa', capital: 'Kanazawa', pop: 1088221, pop2020: 1132526, changePct: -3.91, density: 259.66 },
  { name: 'Oita', capital: 'Oita', pop: 1076875, pop2020: 1123852, changePct: -4.18, density: 169.83 },
  { name: 'Miyazaki', capital: 'Miyazaki', pop: 1018904, pop2020: 1069576, changePct: -4.74, density: 131.72 },
  { name: 'Yamagata', capital: 'Yamagata', pop: 993127, pop2020: 1068027, changePct: -7.01, density: 106.52 },
  { name: 'Toyama', capital: 'Toyama', pop: 985675, pop2020: 1034814, changePct: -4.75, density: 232.06 },
  { name: 'Kagawa', capital: 'Takamatsu', pop: 907725, pop2020: 950244, changePct: -4.47, density: 483.66 },
  { name: 'Akita', capital: 'Akita', pop: 882100, pop2020: 959502, changePct: -8.07, density: 75.8 },
  { name: 'Wakayama', capital: 'Wakayama', pop: 864262, pop2020: 922584, changePct: -6.32, density: 182.93 },
  { name: 'Saga', capital: 'Saga', pop: 781214, pop2020: 811442, changePct: -3.73, density: 320.08 },
  { name: 'Yamanashi', capital: 'Kofu', pop: 779912, pop2020: 809974, changePct: -3.71, density: 174.66 },
  { name: 'Fukui', capital: 'Fukui', pop: 729386, pop2020: 766863, changePct: -4.89, density: 174.06 },
  { name: 'Tokushima', capital: 'Tokushima', pop: 675489, pop2020: 719559, changePct: -6.12, density: 162.9 },
  { name: 'Kochi', capital: 'Kochi', pop: 643437, pop2020: 691527, changePct: -6.95, density: 90.58 },
  { name: 'Shimane', capital: 'Matsue', pop: 629460, pop2020: 671126, changePct: -6.21, density: 93.84 },
  { name: 'Tottori', capital: 'Tottori', pop: 523732, pop2020: 553407, changePct: -5.36, density: 149.33 },
];

// Sources cited on the site, in the order they appear on the Sources page.
export const sources = [
  { name: 'Statistics Bureau of Japan — 2025 Population Census, preliminary counts (29 May 2026)', what: 'Total population 123,049,524 on 1 Oct 2025; every prefecture figure in the table.' },
  { name: 'Statistics Bureau of Japan — Population Estimates as of 1 Oct 2024', what: 'Total population 123,802,000; age groups 0–14 (11.2%), 15–64 (59.6%), 65+ (29.3%).' },
  { name: 'Statistics Bureau of Japan — Population Census 1950–2020', what: 'Census totals used in the population trend chart.' },
  { name: 'Cabinet Office — Annual Report on the Ageing Society FY2024', what: 'Ageing rate 29.1% in 2023; older-age shares over time.' },
  { name: 'World Bank — World Development Indicators', what: 'GDP $4.19 trillion and $33,797 per capita (2024); life expectancy 84 years (2023); fertility rate 1.2 (2023); sector shares of GDP; exports and imports as shares of GDP.' },
  { name: 'World Bank / ILO — modelled unemployment estimates', what: 'Unemployment 2.5% of the labour force in 2024; the 2015–2024 series.' },
  { name: 'Destatis (Federal Statistical Office of Germany) — country profile: Japan', what: 'Exports of goods $707.4bn and imports of goods $742.7bn in 2024; GDP $4,019.4bn in current prices.' },
  { name: 'Ministry of Finance, Japan — trade statistics, via “Economy of Japan”', what: 'Main export goods by share in 2025: transport equipment 21.0%, machinery 19.9%, electrical machinery 18.7%, chemicals 12.4%.' },
];
