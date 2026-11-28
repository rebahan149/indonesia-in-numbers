// Indonesia in Numbers — one render function per page.
// Each view returns its HTML; its mount() then draws that page's charts
// onto the canvases the HTML declared. Every figure shown comes from
// data.js and is printed with its period and BPS source beside it.

window.Views = (function () {
  var D = window.IDN;

  function esc(t) {
    return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  }

  function kpi(label, value, period, source) {
    return '<article class="kpi"><p class="kpi-label">' + esc(label) + '</p>' +
      '<p class="kpi-value">' + esc(value) + '</p>' +
      '<p class="kpi-meta">' + esc(period) + ' · ' + esc(source) + '</p></article>';
  }

  function chartCard(id, title, source, note) {
    return '<section class="card chart-card"><h3>' + esc(title) + '</h3>' +
      (note ? '<p class="chart-note">' + esc(note) + '</p>' : '') +
      '<canvas id="' + id + '" class="chart"></canvas>' +
      '<p class="src">Source: ' + esc(source) + '</p></section>';
  }

  function fact(label, value, source) {
    return '<div class="fact"><span class="fact-value">' + esc(value) + '</span>' +
      '<span class="fact-label">' + esc(label) + '</span>' +
      '<span class="fact-src">' + esc(source) + '</span></div>';
  }

  // ---------------- Overview ----------------
  function overview() {
    var html = '' +
      '<section class="hero"><p class="eyebrow">The Republic of Indonesia · official statistics, plainly presented</p>' +
      '<h2>One country, 284 million people, in numbers</h2>' +
      '<p class="lede">Indonesia is the world\u2019s fourth most populous nation and Southeast Asia\u2019s largest economy. ' +
      'This almanac gathers the headline figures of its national statistics office, BPS — every number dated, sourced, ' +
      'and drawn from the release that published it.</p></section>' +
      '<section class="kpi-grid">' +
      kpi('Population', '284,438,800', 'Mid-2025', 'BPS projection, Statistical Yearbook 2025') +
      kpi('GDP growth', '5.11%', 'Full year 2025', 'BPS, 5 Feb 2026') +
      kpi('Inflation (y-on-y)', '2.86%', 'Oct 2025', 'BPS BRS No. 93/11/Th. XXVIII') +
      kpi('Unemployment (TPT)', '4.85%', 'Aug 2025', 'BPS Sakernas') +
      kpi('Poverty rate', '8.25%', 'Sep 2025', 'BPS Susenas') +
      kpi('Human Development Index', '75.90', '2025', 'BPS HDI release') +
      '</section>' +
      '<div class="cols">' +
      chartCard('ch-gdp', 'GDP growth, 2015–2025 (% per year)', D.series.gdpGrowth.source,
        'A decade near 5%, one pandemic contraction of −2.07% in 2020, and a return to the 5% band since 2022.') +
      '<section class="card"><h3>At a glance</h3><div class="fact-list">' +
      fact('GDP per capita, 2025', 'Rp83.7 million', 'US$5,083.4 · BPS, 5 Feb 2026') +
      fact('Trade balance, Oct 2025', 'US$2.39 bn surplus', '66th consecutive monthly surplus · BPS') +
      fact('Foreign visitors, Jan–Sep 2025', '11,431,655', 'Up 10.22% on 2024 · BPS') +
      fact('People in work, Aug 2025', '146.54 million', 'Of a 154.00 million labour force · BPS Sakernas') +
      fact('Gini ratio, Sep 2025', '0.363', 'Down from 0.375 in Mar 2025 · BPS Susenas') +
      fact('Life expectancy, 2025', '74.47 years', 'BPS HDI release') +
      '</div><p class="more"><a href="#/indicators">Search all ' + D.indicators.length + ' indicators →</a></p></section>' +
      '</div>';
    return { html: html, mount: function () {
      Charts.bars(document.getElementById('ch-gdp'), D.series.gdpGrowth.labels, D.series.gdpGrowth.values, { unit: '', height: 240 });
    } };
  }

  // ---------------- Economy ----------------
  function economy() {
    var html = '' +
      '<section class="page-head"><h2>Economy</h2><p class="lede">Output, prices and trade — the quarterly pulse of a ' +
      'Rp23,821.1 trillion economy (GDP at current prices, 2025 · BPS).</p></section>' +
      '<section class="kpi-grid">' +
      kpi('GDP, current prices', 'Rp23,821.1 tn', '2025', 'BPS, 5 Feb 2026') +
      kpi('GDP growth, Q3 2025', '+5.04% y-on-y', 'Q3 2025', 'BPS BRS No. 102/11/Th. XXVIII') +
      kpi('Inflation, y-on-y', '2.86%', 'Oct 2025', 'BPS BRS No. 93/11/Th. XXVIII') +
      kpi('CPI (2022 = 100)', '109.04', 'Oct 2025', 'BPS') +
      kpi('Exports', 'US$24.24 bn', 'Oct 2025', 'BPS trade release') +
      kpi('Imports', 'US$21.84 bn', 'Oct 2025', 'BPS trade release') +
      '</section>' +
      '<div class="cols">' +
      chartCard('ch-gdpq', 'GDP growth through 2025 (% y-on-y, by quarter)', D.series.gdpQuarters2025.source,
        'Growth held the 5% band all year and accelerated to 5.39% in the final quarter.') +
      chartCard('ch-infl', 'December inflation, 2019–2024 (% y-on-y)', D.series.inflationDec.source,
        'The 2022 fuel-price spike (5.51%) unwound to 1.57% by December 2024 — the lowest calendar-year inflation since BPS began the series in 1958. October 2025 printed 2.86%.') +
      '</div>' +
      '<div class="cols">' +
      '<section class="card"><h3>What grew, Q3 2025 (y-on-y)</h3><table class="mini-table">' +
      '<tr><td>Household consumption</td><td class="num">+4.89%</td></tr>' +
      '<tr><td>Government consumption</td><td class="num">+5.49%</td></tr>' +
      '<tr><td>Investment (GFCF)</td><td class="num">+5.04%</td></tr>' +
      '<tr><td>Exports of goods &amp; services</td><td class="num">+9.91%</td></tr>' +
      '<tr><td>Manufacturing industry</td><td class="num">+5.54%</td></tr>' +
      '<tr><td>Education services</td><td class="num">+10.59%</td></tr>' +
      '<tr><td>Mining &amp; quarrying</td><td class="num">−1.98%</td></tr>' +
      '</table><p class="src">Source: BPS, GDP by expenditure and by industry, Q3 2025 (BRS No. 102/11/Th. XXVIII)</p></section>' +
      chartCard('ch-dest', 'Where the exports go — non-oil &amp; gas exports, Jan–Oct 2025 (US$ bn)', D.series.exportDestinations.source,
        'China takes 23.51% of non-oil exports, the United States 11.46% and India 6.87%. Total exports reached US$234.04 billion in the ten months, up 6.96%.') +
      '</div>';
    return { html: html, mount: function () {
      Charts.bars(document.getElementById('ch-gdpq'), D.series.gdpQuarters2025.labels, D.series.gdpQuarters2025.values, { height: 220 });
      Charts.line(document.getElementById('ch-infl'), D.series.inflationDec.labels, D.series.inflationDec.values, { height: 220 });
      Charts.hbars(document.getElementById('ch-dest'), D.series.exportDestinations.labels, D.series.exportDestinations.values, { height: 110 });
    } };
  }

  // ---------------- People ----------------
  function people() {
    var html = '' +
      '<section class="page-head"><h2>People &amp; society</h2><p class="lede">284.67 million people at the 2025 ' +
      'intercensal survey (SUPAS), 55.65% of them on Java — and a labour force of 154.00 million.</p></section>' +
      '<section class="kpi-grid">' +
      kpi('Population (SUPAS)', '284.67 million', '2025', 'BPS SUPAS 2025') +
      kpi('Fertility rate', '2.13', '2025', 'BPS SUPAS 2025') +
      kpi('Labour force', '154.00 million', 'Aug 2025', 'BPS Sakernas') +
      kpi('Poverty line', 'Rp641,443', 'per capita / month, Sep 2025', 'BPS Susenas') +
      kpi('Extreme poverty', '0.85%', 'Mar 2025', 'BPS Susenas') +
      kpi('Mean schooling', '9.07 years', '2025', 'BPS HDI release') +
      '</section>' +
      '<div class="cols">' +
      chartCard('ch-pop', 'Population by census and intercensal survey (millions)', D.series.population.source,
        'Growth between the 2020 census and SUPAS 2025 ran at 1.08% a year — the slowest in the republic\u2019s history.') +
      chartCard('ch-tpt', 'Open unemployment rate — TPT (%)', D.series.unemployment.source,
        'Unemployment fell from 5.86% in August 2022 to 4.85% in August 2025; 7.46 million people were out of work.') +
      '</div>' +
      '<div class="cols">' +
      chartCard('ch-pov', 'Poverty rate (%)', D.series.poverty.source,
        'Poverty has fallen at every reading since September 2024: 23.36 million people remained below the line in September 2025, 490,000 fewer than in March 2025.') +
      chartCard('ch-hdi', 'Human Development Index by province, 2025', D.series.hdiProvinces.source,
        'A 30-point spread separates Jakarta (85.05) from Papua Pegunungan (54.91); the national index is 75.90, in the high category.') +
      '</div>' +
      '<section class="card"><h3>Visitors</h3><div class="fact-list">' +
      fact('Foreign arrivals, Sep 2025', '1,394,910', 'Up 9.04% y-on-y · BPS BRS No. 96/11/Th. XXVIII') +
      fact('Largest visitor group', 'Malaysia — 19.53%', 'Of Sep 2025 arrivals; then Australia 11.72%, Singapore 8.55% · BPS') +
      fact('Domestic trips, Jan–Sep 2025', '901.90 million', 'Up 18.99% · BPS') +
      fact('Average foreign visitor spend', 'US$1,297.31', 'Per visit, Q3 2025 · BPS') +
      '</div></section>';
    return { html: html, mount: function () {
      Charts.bars(document.getElementById('ch-pop'), D.series.population.labels, D.series.population.values, { height: 220, color: '#8a5a19' });
      Charts.line(document.getElementById('ch-tpt'), D.series.unemployment.labels, D.series.unemployment.values, { height: 220, color: '#0e7c7b' });
      Charts.bars(document.getElementById('ch-pov'), D.series.poverty.labels, D.series.poverty.values, { height: 220, color: '#5b7f3c' });
      Charts.hbars(document.getElementById('ch-hdi'), D.series.hdiProvinces.labels, D.series.hdiProvinces.values, { highlight: 3 });
    } };
  }

  // ---------------- Indicators ----------------
  var query = '';
  var catFilter = 'All';

  function indicators() {
    var cats = ['All', 'Economy', 'Prices', 'People', 'Work', 'Welfare', 'Trade', 'Tourism'];
    var chips = cats.map(function (c) {
      return '<button type="button" class="chip' + (c === catFilter ? ' on' : '') + '" data-cat="' + c + '">' + c + '</button>';
    }).join('');
    var rows = D.indicators.filter(function (r) {
      var okCat = catFilter === 'All' || r.cat === catFilter;
      var okQ = !query || (r.name + ' ' + r.cat + ' ' + r.period).toLowerCase().indexOf(query.toLowerCase()) !== -1;
      return okCat && okQ;
    });
    var body = rows.map(function (r) {
      return '<tr><td>' + esc(r.name) + '</td><td class="num">' + esc(r.value) + '</td><td>' + esc(r.period) + '</td><td class="src-cell">' + esc(r.source) + '</td></tr>';
    }).join('');
    if (!rows.length) body = '<tr><td colspan="4" class="empty">No indicator matches — try another word or category.</td></tr>';
    var html = '' +
      '<section class="page-head"><h2>All indicators</h2><p class="lede">Every figure on this site, one searchable table. ' +
      'Type to filter by name, or pick a category.</p></section>' +
      '<div class="tools"><input id="q" type="search" placeholder="Search indicators — try “gini”, “exports”, “schooling”…" value="' + esc(query) + '" aria-label="Search indicators">' +
      '<div class="chips">' + chips + '</div></div>' +
      '<p class="count" id="ind-count">' + rows.length + ' of ' + D.indicators.length + ' indicators</p>' +
      '<div class="table-wrap"><table class="ind-table"><thead><tr><th>Indicator</th><th>Value</th><th>Period</th><th>Source</th></tr></thead>' +
      '<tbody id="ind-body">' + body + '</tbody></table></div>';
    return { html: html, mount: function () {
      var input = document.getElementById('q');
      input.addEventListener('input', function () {
        query = input.value;
        var pos = input.selectionStart;
        renderIndicatorsBody();
        var again = document.getElementById('q');
        again.focus(); again.setSelectionRange(pos, pos);
      });
      Array.prototype.forEach.call(document.querySelectorAll('.chip'), function (chip) {
        chip.addEventListener('click', function () {
          catFilter = chip.getAttribute('data-cat');
          window.Main.render();
        });
      });
    } };
  }

  // Re-render only the table body + count while the visitor types, so the
  // search box never loses focus.
  function renderIndicatorsBody() {
    var rows = D.indicators.filter(function (r) {
      var okCat = catFilter === 'All' || r.cat === catFilter;
      var okQ = !query || (r.name + ' ' + r.cat + ' ' + r.period).toLowerCase().indexOf(query.toLowerCase()) !== -1;
      return okCat && okQ;
    });
    var body = rows.map(function (r) {
      return '<tr><td>' + esc(r.name) + '</td><td class="num">' + esc(r.value) + '</td><td>' + esc(r.period) + '</td><td class="src-cell">' + esc(r.source) + '</td></tr>';
    }).join('');
    if (!rows.length) body = '<tr><td colspan="4" class="empty">No indicator matches — try another word or category.</td></tr>';
    document.getElementById('ind-body').innerHTML = body;
    document.getElementById('ind-count').textContent = rows.length + ' of ' + D.indicators.length + ' indicators';
  }

  // ---------------- Sources ----------------
  function sources() {
    var items = D.releases.map(function (r) {
      return '<article class="release"><h3>' + esc(r.title) + '</h3>' +
        '<p class="rel-meta">' + esc(r.ref) + ' · released ' + esc(r.date) + ' · BPS — Statistics Indonesia (bps.go.id)</p>' +
        '<p>' + esc(r.body) + '</p></article>';
    }).join('');
    var html = '<section class="page-head"><h2>Sources &amp; method</h2>' +
      '<p class="lede">This is an independent presentation, not a BPS publication. Every figure is copied from the ' +
      'official release named beside it; BPS surveys behind the numbers include Susenas (consumption and poverty), ' +
      'Sakernas (labour force) and SUPAS (the 2025 intercensal population survey). Where this site rounds a figure ' +
      'for a headline card, the full value appears in the indicator table.</p></section>' +
      '<div class="release-list">' + items + '</div>';
    return { html: html, mount: function () {} };
  }

  return { overview: overview, economy: economy, people: people, indicators: indicators, sources: sources };
})();
