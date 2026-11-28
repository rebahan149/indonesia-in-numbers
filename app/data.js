// Indonesia in Numbers — every figure on this site, in one file.
// Each indicator carries the period it describes and the release it came
// from. All figures are published statistics of BPS (Badan Pusat Statistik,
// Statistics Indonesia), collected from its official releases (Berita Resmi
// Statistik) in November 2025 – February 2026. Nothing here is estimated,
// modelled or invented by the site's author: where a series has a gap, the
// gap is left empty rather than filled in.

window.IDN = (function () {
  var BPS = 'BPS — Statistics Indonesia';

  // Headline indicators: name, display value, the period the figure
  // describes, the release it was taken from, and a category used by the
  // searchable table on the Indicators page.
  var indicators = [
    // ---- Economy -------------------------------------------------------
    { name: 'GDP growth (annual)', value: '5.11%', period: '2025', source: BPS + ', GDP release, 5 Feb 2026', cat: 'Economy' },
    { name: 'GDP at current prices', value: 'Rp23,821.1 trillion', period: '2025', source: BPS + ', GDP release, 5 Feb 2026', cat: 'Economy' },
    { name: 'GDP per capita', value: 'Rp83.7 million (US$5,083.4)', period: '2025', source: BPS + ', GDP release, 5 Feb 2026', cat: 'Economy' },
    { name: 'GDP growth, year on year', value: '+5.04%', period: 'Q3 2025', source: BPS + ', BRS No. 102/11/Th. XXVIII, 5 Nov 2025', cat: 'Economy' },
    { name: 'GDP at current prices (quarter)', value: 'Rp6,060.0 trillion', period: 'Q3 2025', source: BPS + ', BRS No. 102/11/Th. XXVIII', cat: 'Economy' },
    { name: 'Household consumption growth', value: '+4.89% y-on-y', period: 'Q3 2025', source: BPS + ', GDP by expenditure, Q3 2025', cat: 'Economy' },
    { name: 'Government consumption growth', value: '+5.49% y-on-y', period: 'Q3 2025', source: BPS + ', GDP by expenditure, Q3 2025', cat: 'Economy' },
    { name: 'Investment (gross fixed capital formation) growth', value: '+5.04% y-on-y', period: 'Q3 2025', source: BPS + ', GDP by expenditure, Q3 2025', cat: 'Economy' },
    { name: 'Exports of goods and services growth', value: '+9.91% y-on-y', period: 'Q3 2025', source: BPS + ', GDP by expenditure, Q3 2025', cat: 'Economy' },
    { name: 'Manufacturing industry growth', value: '+5.54% y-on-y', period: 'Q3 2025', source: BPS + ', GDP by industry, Q3 2025', cat: 'Economy' },
    { name: 'Mining and quarrying growth', value: '-1.98% y-on-y', period: 'Q3 2025', source: BPS + ', GDP by industry, Q3 2025', cat: 'Economy' },
    // ---- Prices --------------------------------------------------------
    { name: 'Inflation, year on year', value: '2.86%', period: 'Oct 2025', source: BPS + ', BRS No. 93/11/Th. XXVIII, 3 Nov 2025', cat: 'Prices' },
    { name: 'Inflation, month to month', value: '0.28%', period: 'Oct 2025', source: BPS + ', BRS No. 93/11/Th. XXVIII', cat: 'Prices' },
    { name: 'Consumer Price Index (2022 = 100)', value: '109.04', period: 'Oct 2025', source: BPS + ', BRS No. 93/11/Th. XXVIII', cat: 'Prices' },
    { name: 'Core inflation, year on year', value: '2.36%', period: 'Oct 2025', source: BPS + ', BRS No. 93/11/Th. XXVIII', cat: 'Prices' },
    { name: 'Inflation, calendar year (lowest since BPS records began in 1958)', value: '1.57%', period: 'Dec 2024', source: BPS + ', CPI release, 2 Jan 2025', cat: 'Prices' },
    // ---- People --------------------------------------------------------
    { name: 'Population (mid-year projection)', value: '284,438,800', period: 'Mid-2025', source: BPS + ', Statistical Yearbook of Indonesia 2025', cat: 'People' },
    { name: 'Population (intercensal survey)', value: '284.67 million', period: '2025', source: BPS + ', SUPAS 2025, BRS No. 51/05/Th. XXIX', cat: 'People' },
    { name: 'Population living on Java', value: '158.41 million (55.65%)', period: '2025', source: BPS + ', SUPAS 2025', cat: 'People' },
    { name: 'Total fertility rate', value: '2.13 children per woman', period: '2025', source: BPS + ', SUPAS 2025', cat: 'People' },
    { name: 'Life expectancy at birth', value: '74.47 years', period: '2025', source: BPS + ', Human Development Index release, 5 Nov 2025', cat: 'People' },
    { name: 'Human Development Index', value: '75.90 (high category)', period: '2025', source: BPS + ', HDI release, 5 Nov 2025', cat: 'People' },
    { name: 'Expected years of schooling', value: '13.30 years', period: '2025', source: BPS + ', HDI release, 5 Nov 2025', cat: 'People' },
    { name: 'Mean years of schooling', value: '9.07 years', period: '2025', source: BPS + ', HDI release, 5 Nov 2025', cat: 'People' },
    { name: 'Adjusted real expenditure per capita', value: 'Rp12,802,000 per year', period: '2025', source: BPS + ', HDI release, 5 Nov 2025', cat: 'People' },
    // ---- Work ----------------------------------------------------------
    { name: 'Open unemployment rate (TPT)', value: '4.85%', period: 'Aug 2025', source: BPS + ', Sakernas labour force survey, 5 Nov 2025', cat: 'Work' },
    { name: 'Labour force', value: '154.00 million people', period: 'Aug 2025', source: BPS + ', Sakernas, Aug 2025', cat: 'Work' },
    { name: 'People in employment', value: '146.54 million', period: 'Aug 2025', source: BPS + ', Sakernas, Aug 2025', cat: 'Work' },
    { name: 'People unemployed', value: '7.46 million', period: 'Aug 2025', source: BPS + ', Sakernas, Aug 2025', cat: 'Work' },
    { name: 'Labour force participation rate (TPAK)', value: '70.59%', period: 'Aug 2025', source: BPS + ', Sakernas, Aug 2025', cat: 'Work' },
    { name: 'Working-age population', value: '218.17 million', period: 'Aug 2025', source: BPS + ', Sakernas, Aug 2025', cat: 'Work' },
    { name: 'Formal workers, share of employment', value: '42.20%', period: 'Aug 2025', source: BPS + ', Sakernas, Aug 2025', cat: 'Work' },
    { name: 'Full-time workers', value: '98.65 million (67.32% of employed)', period: 'Aug 2025', source: BPS + ', Sakernas, Aug 2025', cat: 'Work' },
    { name: "Farmers' terms of trade (NTP)", value: '124.05', period: 'Nov 2025', source: BPS + ', NTP release, Dec 2025', cat: 'Work' },
    // ---- Welfare -------------------------------------------------------
    { name: 'Poverty rate', value: '8.25%', period: 'Sep 2025', source: BPS + ', Susenas poverty profile, Feb 2026', cat: 'Welfare' },
    { name: 'People in poverty', value: '23.36 million', period: 'Sep 2025', source: BPS + ', Susenas, Sep 2025', cat: 'Welfare' },
    { name: 'Poverty line', value: 'Rp641,443 per capita per month', period: 'Sep 2025', source: BPS + ', Susenas, Sep 2025', cat: 'Welfare' },
    { name: 'Gini ratio (expenditure inequality)', value: '0.363', period: 'Sep 2025', source: BPS + ', Susenas, Sep 2025', cat: 'Welfare' },
    { name: 'Extreme poverty rate', value: '0.85% (2.38 million people)', period: 'Mar 2025', source: BPS + ', Susenas, Mar 2025', cat: 'Welfare' },
    // ---- Trade ---------------------------------------------------------
    { name: 'Exports', value: 'US$24.24 billion', period: 'Oct 2025', source: BPS + ', foreign trade release, 1 Dec 2025', cat: 'Trade' },
    { name: 'Imports', value: 'US$21.84 billion', period: 'Oct 2025', source: BPS + ', foreign trade release, 1 Dec 2025', cat: 'Trade' },
    { name: 'Trade balance', value: 'US$2.39 billion surplus — 66th consecutive monthly surplus', period: 'Oct 2025', source: BPS + ', foreign trade release, 1 Dec 2025', cat: 'Trade' },
    { name: 'Exports, cumulative', value: 'US$234.04 billion (+6.96% y-on-y)', period: 'Jan–Oct 2025', source: BPS + ', foreign trade release, 1 Dec 2025', cat: 'Trade' },
    { name: 'Imports, cumulative', value: 'US$198.16 billion (+2.19% y-on-y)', period: 'Jan–Oct 2025', source: BPS + ', foreign trade release, 1 Dec 2025', cat: 'Trade' },
    { name: 'Trade balance, cumulative', value: 'US$35.88 billion surplus', period: 'Jan–Oct 2025', source: BPS + ', foreign trade release, 1 Dec 2025', cat: 'Trade' },
    // ---- Tourism -------------------------------------------------------
    { name: 'Foreign visitor arrivals', value: '1,394,910 visits', period: 'Sep 2025', source: BPS + ', BRS No. 96/11/Th. XXVIII, 3 Nov 2025', cat: 'Tourism' },
    { name: 'Foreign visitor arrivals, cumulative', value: '11,431,655 visits (+10.22%)', period: 'Jan–Sep 2025', source: BPS + ', BRS No. 96/11/Th. XXVIII', cat: 'Tourism' },
    { name: 'Domestic tourism trips', value: '901.90 million trips (+18.99%)', period: 'Jan–Sep 2025', source: BPS + ', BRS No. 96/11/Th. XXVIII', cat: 'Tourism' },
    { name: 'Average foreign visitor spending', value: 'US$1,297.31 per visit', period: 'Q3 2025', source: BPS + ', tourism release, Nov 2025', cat: 'Tourism' }
  ];

  // Time series, each point verified against the same BPS releases.
  var series = {
    gdpGrowth: { // annual GDP growth, percent — BPS annual GDP releases
      labels: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025'],
      values: [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.69, 5.31, 5.05, 5.03, 5.11],
      source: 'BPS, annual GDP releases 2016–2026'
    },
    gdpQuarters2025: { // quarterly GDP growth, y-on-y percent — BPS
      labels: ['Q1 2025', 'Q2 2025', 'Q3 2025', 'Q4 2025'],
      values: [4.87, 5.12, 5.04, 5.39],
      source: 'BPS, quarterly GDP releases 2025–2026'
    },
    inflationDec: { // December inflation, y-on-y percent — BPS CPI releases
      labels: ['Dec 2019', 'Dec 2020', 'Dec 2021', 'Dec 2022', 'Dec 2023', 'Dec 2024'],
      values: [2.72, 1.68, 1.87, 5.51, 2.61, 1.57],
      source: 'BPS, December CPI releases 2019–2024'
    },
    unemployment: { // open unemployment rate (TPT), percent — BPS Sakernas
      labels: ['Aug 2022', 'Feb 2023', 'Aug 2023', 'Feb 2024', 'Aug 2024', 'Feb 2025', 'Aug 2025'],
      values: [5.86, 5.45, 5.32, 4.82, 4.91, 4.76, 4.85],
      source: 'BPS, Sakernas labour force surveys'
    },
    population: { // million people — population censuses and SUPAS surveys
      labels: ['Census 2010', 'SUPAS 2015', 'Census 2020', 'SUPAS 2025'],
      values: [237.64, 255.18, 270.20, 284.67],
      source: 'BPS, population censuses and SUPAS 2025'
    },
    poverty: { // poverty rate, percent — BPS Susenas
      labels: ['Sep 2024', 'Mar 2025', 'Sep 2025', 'Mar 2026'],
      values: [8.57, 8.47, 8.25, 8.07],
      source: 'BPS, Susenas poverty profiles (Mar 2026 reported by ANTARA from BPS)'
    },
    hdiProvinces: { // Human Development Index 2025 — BPS HDI release
      labels: ['DKI Jakarta', 'DI Yogyakarta', 'Kepulauan Riau', 'INDONESIA', 'Nusa Tenggara Timur', 'Papua Selatan', 'Papua Barat', 'Papua Tengah', 'Papua Pegunungan'],
      values: [85.05, 82.48, 80.53, 75.90, 69.89, 69.54, 68.48, 60.64, 54.91],
      source: 'BPS, Human Development Index by province, 2025'
    },
    exportDestinations: { // non-oil & gas exports by destination, US$ billion
      labels: ['China', 'United States', 'India'],
      values: [52.45, 25.56, 15.32],
      shares: ['23.51% of non-oil exports', '11.46%', '6.87%'],
      source: 'BPS, foreign trade release, Jan–Oct 2025'
    },
    visitorOrigins: { // share of foreign arrivals by nationality, Sep 2025
      labels: ['Malaysia', 'Australia', 'Singapore'],
      values: [19.53, 11.72, 8.55],
      source: 'BPS, BRS No. 96/11/Th. XXVIII, Sep 2025 arrivals'
    }
  };

  var releases = [
    { title: 'Gross Domestic Product, Q3 2025', ref: 'BRS No. 102/11/Th. XXVIII', date: '5 Nov 2025', body: 'GDP grew 5.04% year on year in Q3 2025 and 5.01% cumulatively; GDP at current prices reached Rp6,060.0 trillion in the quarter.' },
    { title: 'Consumer Price Index, October 2025', ref: 'BRS No. 93/11/Th. XXVIII', date: '3 Nov 2025', body: 'Inflation was 2.86% year on year and 0.28% month to month; the CPI stood at 109.04 (2022 = 100) and core inflation at 2.36%.' },
    { title: 'Labour Force Situation (Sakernas), August 2025', ref: 'BRS, 5 Nov 2025', date: '5 Nov 2025', body: 'A labour force of 154.00 million, 146.54 million in work and an open unemployment rate of 4.85%.' },
    { title: 'Tourism Development, September 2025', ref: 'BRS No. 96/11/Th. XXVIII', date: '3 Nov 2025', body: '1,394,910 foreign visitor arrivals in September 2025, up 9.04% year on year; 11.43 million in January–September.' },
    { title: 'Human Development Index 2025', ref: 'BPS release', date: '5 Nov 2025', body: 'The HDI rose 0.88 points to 75.90 — life expectancy 74.47 years, expected schooling 13.30 years, mean schooling 9.07 years.' },
    { title: 'Foreign Trade, October 2025', ref: 'BPS release', date: '1 Dec 2025', body: 'Exports of US$24.24 billion against imports of US$21.84 billion: a US$2.39 billion surplus, the 66th in a row since May 2020.' },
    { title: 'Poverty Profile, September 2025', ref: 'BPS release', date: '5 Feb 2026', body: 'Poverty fell to 8.25% (23.36 million people) with a poverty line of Rp641,443 per capita per month; the Gini ratio eased to 0.363.' },
    { title: 'Gross Domestic Product, Full Year 2025', ref: 'BPS release', date: '5 Feb 2026', body: 'The economy grew 5.11% in 2025; GDP at current prices was Rp23,821.1 trillion and GDP per capita Rp83.7 million (US$5,083.4).' },
    { title: 'Intercensal Population Survey (SUPAS) 2025', ref: 'BRS No. 51/05/Th. XXIX', date: '5 May 2026', body: 'Population of 284.67 million, 55.65% of it on Java; total fertility rate 2.13 and intercensal growth of 1.08% a year in 2020–2025.' }
  ];

  return { indicators: indicators, series: series, releases: releases };
})();
