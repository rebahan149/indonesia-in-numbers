// Indonesia in Numbers — small canvas chart helpers, drawn by hand.
// No chart library: three renderers (vertical bars, line, horizontal
// bars) that scale to the device pixel ratio so screenshots stay crisp,
// label every point with its value, and handle negative values.

window.Charts = (function () {
  var INK = '#22303c';
  var FAINT = '#8a97a3';
  var GRID = '#e3ddd0';

  function setup(canvas, height) {
    var dpr = window.devicePixelRatio || 1;
    var width = canvas.clientWidth || canvas.parentNode.clientWidth || 600;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.height = height + 'px';
    var ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.font = '11px system-ui, sans-serif';
    return { ctx: ctx, w: width, h: height };
  }

  // English formatting throughout the site: 5.11, 237.64, 1,394.9.
  function fmt(v, decimals) {
    var parts = v.toFixed(decimals).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  // Vertical bars. opts: {color, negColor, unit, decimals, height}
  function bars(canvas, labels, values, opts) {
    opts = opts || {};
    var s = setup(canvas, opts.height || 230);
    var ctx = s.ctx;
    var padL = 8, padR = 8, padT = 22;
    var min0 = Math.min.apply(null, values.concat([0]));
    var padB = min0 < 0 ? 42 : 26; // room for a below-axis value label
    var max = Math.max.apply(null, values.concat([0]));
    var min = Math.min.apply(null, values.concat([0]));
    var span = (max - min) || 1;
    var plotH = s.h - padT - padB;
    var y = function (v) { return padT + (max - v) / span * plotH; };
    // zero line
    ctx.strokeStyle = GRID; ctx.beginPath();
    ctx.moveTo(padL, y(0)); ctx.lineTo(s.w - padR, y(0)); ctx.stroke();
    var slot = (s.w - padL - padR) / values.length;
    var bw = Math.min(46, slot * 0.62);
    values.forEach(function (v, i) {
      var cx = padL + slot * i + slot / 2;
      ctx.fillStyle = v < 0 ? (opts.negColor || '#c8402a') : (opts.color || '#0e7c7b');
      var top = y(Math.max(v, 0)), bottom = y(Math.min(v, 0));
      ctx.fillRect(cx - bw / 2, top, bw, Math.max(2, bottom - top));
      ctx.fillStyle = INK; ctx.textAlign = 'center';
      ctx.fillText(fmt(v, opts.decimals == null ? 2 : opts.decimals) + (opts.unit || ''), cx, (v < 0 ? bottom + 14 : top - 6));
      ctx.fillStyle = FAINT;
      ctx.fillText(labels[i], cx, s.h - 8);
    });
  }

  // Line with dots and value labels. opts: {color, unit, decimals, height, minPad}
  function line(canvas, labels, values, opts) {
    opts = opts || {};
    var s = setup(canvas, opts.height || 230);
    var ctx = s.ctx;
    var padL = 30, padR = 16, padT = 22, padB = 26;
    var max = Math.max.apply(null, values);
    var min = Math.min.apply(null, values);
    var pad = (max - min) * 0.35 || 1;
    max += pad; min -= pad;
    var plotW = s.w - padL - padR, plotH = s.h - padT - padB;
    var x = function (i) { return padL + plotW * (values.length === 1 ? 0.5 : i / (values.length - 1)); };
    var y = function (v) { return padT + (max - v) / (max - min) * plotH; };
    ctx.strokeStyle = GRID;
    [0.25, 0.5, 0.75].forEach(function (f) {
      var gy = padT + plotH * f;
      ctx.beginPath(); ctx.moveTo(padL, gy); ctx.lineTo(s.w - padR, gy); ctx.stroke();
    });
    ctx.strokeStyle = opts.color || '#c8402a';
    ctx.lineWidth = 2.5; ctx.beginPath();
    values.forEach(function (v, i) { if (i === 0) ctx.moveTo(x(i), y(v)); else ctx.lineTo(x(i), y(v)); });
    ctx.stroke(); ctx.lineWidth = 1;
    values.forEach(function (v, i) {
      ctx.fillStyle = opts.color || '#c8402a';
      ctx.beginPath(); ctx.arc(x(i), y(v), 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = INK; ctx.textAlign = 'center';
      ctx.fillText(fmt(v, opts.decimals == null ? 2 : opts.decimals) + (opts.unit || ''), x(i), y(v) - 9);
      ctx.fillStyle = FAINT;
      ctx.fillText(labels[i], x(i), s.h - 8);
    });
  }

  // Horizontal bars for rankings. opts: {color, highlight (index), unit, decimals, height}
  function hbars(canvas, labels, values, opts) {
    opts = opts || {};
    var rowH = 25;
    var s = setup(canvas, opts.height || (values.length * rowH + 14));
    var ctx = s.ctx;
    var padL = 118, padR = 52, padT = 6;
    var max = Math.max.apply(null, values) * 1.05;
    var plotW = s.w - padL - padR;
    values.forEach(function (v, i) {
      var cy = padT + i * rowH;
      ctx.fillStyle = INK; ctx.textAlign = 'right';
      ctx.fillText(labels[i], padL - 8, cy + 15);
      ctx.fillStyle = (opts.highlight === i) ? (opts.highlightColor || '#c8402a') : (opts.color || '#0e7c7b');
      ctx.fillRect(padL, cy + 4, Math.max(2, plotW * v / max), 13);
      ctx.fillStyle = INK; ctx.textAlign = 'left';
      ctx.fillText(fmt(v, opts.decimals == null ? 2 : opts.decimals) + (opts.unit || ''), padL + plotW * v / max + 6, cy + 15);
    });
  }

  return { bars: bars, line: line, hbars: hbars };
})();
