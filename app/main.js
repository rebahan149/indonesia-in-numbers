// Indonesia in Numbers — hash router and boot.
// Pages: #/ overview, #/economy, #/people, #/indicators, #/sources.
// Rendering is synchronous: the view's HTML is inserted, then its mount()
// draws the charts. window.__shotReady tells screenshot tooling the page
// is fully drawn.

window.Main = (function () {
  var routes = {
    '/': Views.overview,
    '/economy': Views.economy,
    '/people': Views.people,
    '/indicators': Views.indicators,
    '/sources': Views.sources
  };

  function currentPath() {
    var h = window.location.hash.replace(/^#/, '');
    return routes[h] ? h : '/';
  }

  function render() {
    window.__shotReady = false;
    var path = currentPath();
    var view = routes[path]();
    document.getElementById('app').innerHTML = view.html;
    Array.prototype.forEach.call(document.querySelectorAll('.nav a'), function (a) {
      a.classList.toggle('on', a.getAttribute('href') === '#' + path);
    });
    view.mount();
    window.scrollTo(0, 0);
    window.__shotReady = true;
  }

  window.addEventListener('hashchange', render);

  // Canvases are sized from their container's width, so a resize means
  // re-rendering the current page (debounced) to redraw them crisply.
  var resizeTimer = null;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(render, 150);
  });

  render();
  return { render: render };
})();

// Optional self-check, run only when the page is opened with ?selftest:
// exercises the router, the indicator search and one category chip, and
// verifies every canvas actually has drawn (non-blank) pixels. Results
// are written into the DOM so a headless browser can read them back.
if (window.location.search.indexOf('selftest') !== -1) {
  window.addEventListener('load', function () {
    setTimeout(function () {
      var out = [];
      function check(name, ok) { out.push((ok ? 'PASS' : 'FAIL') + ' ' + name); }
      function canvasesDrawn() {
        var cs = document.querySelectorAll('canvas');
        if (!cs.length) return false;
        for (var i = 0; i < cs.length; i++) {
          if (cs[i].toDataURL().length < 2000) return false;
        }
        return true;
      }
      check('overview renders 1 chart canvas, drawn', canvasesDrawn());
      window.location.hash = '#/economy';
      setTimeout(function () {
        check('economy renders 3 charts, drawn', document.querySelectorAll('canvas').length === 3 && canvasesDrawn());
        window.location.hash = '#/people';
        setTimeout(function () {
          check('people renders 4 charts, drawn', document.querySelectorAll('canvas').length === 4 && canvasesDrawn());
          window.location.hash = '#/indicators';
          setTimeout(function () {
            var input = document.getElementById('q');
            input.value = 'gini';
            input.dispatchEvent(new window.Event('input', { bubbles: true }));
            var rows = document.querySelectorAll('#ind-body tr');
            check('search "gini" narrows table to the Gini row', rows.length === 1 && rows[0].textContent.indexOf('0.363') !== -1);
            input.value = '';
            input.dispatchEvent(new window.Event('input', { bubbles: true }));
            check('clearing search restores all rows', document.querySelectorAll('#ind-body tr').length === window.IDN.indicators.length);
            var chip = document.querySelector('[data-cat="Trade"]');
            chip.click();
            var tradeRows = document.querySelectorAll('#ind-body tr').length;
            var expect = window.IDN.indicators.filter(function (r) { return r.cat === 'Trade'; }).length;
            check('Trade chip filters table', tradeRows === expect);
            var pre = document.createElement('pre');
            pre.id = 'selftest-results';
            pre.textContent = out.join('\n');
            document.body.appendChild(pre);
            document.title = 'SELFTEST DONE';
          }, 60);
        }, 60);
      }, 60);
    }, 60);
  });
}
