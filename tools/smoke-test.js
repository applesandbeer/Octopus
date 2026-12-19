// Opens every app in a headless iPad-sized browser with touch, taps around, and reports page errors.
// For Puzzle Practice it also generates thousands of questions and checks each has exactly one right answer,
// and clicks into a test part.
// Usage: cd tools && npm install && node smoke-test.js
// Browser: uses $CHROMIUM_PATH, else a preinstalled Playwright Chromium under /opt/pw-browsers, else Playwright's default.
var fs = require('fs');
var path = require('path');
var chromium = require('playwright-core').chromium;

var ROOT = path.join(__dirname, '..');
function findChromium() {
  if (process.env.CHROMIUM_PATH) return process.env.CHROMIUM_PATH;
  var base = '/opt/pw-browsers';
  if (!fs.existsSync(base)) return undefined;
  var dirs = fs.readdirSync(base).filter(function (d) { return /^chromium-\d+$/.test(d); }).sort().reverse();
  for (var i = 0; i < dirs.length; i++) {
    var cands = ['chrome-linux64/chrome', 'chrome-linux/chrome'];
    for (var j = 0; j < cands.length; j++) {
      var p = path.join(base, dirs[i], cands[j]);
      if (fs.existsSync(p)) return p;
    }
  }
  return undefined;
}

(async function () {
  var browser = await chromium.launch({ executablePath: findChromium() });
  var problems = 0;

  async function open(rel) {
    var ctx = await browser.newContext({ viewport: { width: 1024, height: 768 }, hasTouch: true, isMobile: true });
    var page = await ctx.newPage();
    var errors = [];
    page.on('pageerror', function (e) { errors.push(String(e)); });
    await page.goto('file://' + path.join(ROOT, rel));
    await page.waitForTimeout(800);
    return { page: page, errors: errors, ctx: ctx };
  }

  // 1) Every app loads and survives some taps without errors.
  var apps = ['index.html', 'letters/index.html', 'times/index.html', 'turtles/index.html'];
  for (var a = 0; a < apps.length; a++) {
    var t = await open(apps[a]);
    var spots = [[512, 384], [512, 220], [300, 500], [700, 500]];
    for (var s = 0; s < spots.length; s++) { await t.page.touchscreen.tap(spots[s][0], spots[s][1]); await t.page.waitForTimeout(400); }
    console.log((t.errors.length ? 'FAIL  ' : 'OK    ') + apps[a] + (t.errors.length ? '  ' + t.errors.join(' | ') : '  (loads, taps, no page errors)'));
    problems += t.errors.length;
    await t.ctx.close();
  }

  // 2) Puzzle Practice: question generators (uses the window.__pp test hooks in index.html).
  var pp = await open('index.html');
  var report = await pp.page.evaluate(function () {
    var P = window.__pp, out = { checked: 0, problems: [] };
    var kinds = ['verbal', 'nonverbal', 'quant'];
    for (var round = 0; round < 60; round++) {
      kinds.forEach(function (kind) {
        P.genItems(kind, 40, { recent: [], keys: {} }).forEach(function (it, i) {
          out.checked++;
          var tag = kind + ' #' + (i + 1);
          var n = kind === 'verbal' ? 6 : 5;
          if (!(it.answer >= 0 && it.answer < n)) out.problems.push(tag + ': bad answer index');
          if (kind === 'verbal') {
            var seen = {};
            it.pics.forEach(function (p) { seen[p.e] = 1; });
            if (Object.keys(seen).length !== 6) out.problems.push(tag + ': repeated picture');
            if (it.pics[it.answer].n !== it.odd) out.problems.push(tag + ': answer is not the odd one out');
          } else if (it.sub === 'pattern') {
            var truth = P.pcSample({ p: it.p, hx: it.hx, hy: it.hy, tf: 'none' });
            if (P.sigDiff(P.pcSample(it.options[it.answer]), truth) !== 0) out.problems.push(tag + ': pattern answer is not the real piece');
            for (var x = 0; x < 5; x++) for (var y = x + 1; y < 5; y++) {
              if (P.sigDiff(P.pcSample(it.options[x]), P.pcSample(it.options[y])) < 14) out.problems.push(tag + ': two pattern pieces look alike');
            }
          } else {
            var keys = it.options.map(function (o) { return typeof o === 'object' ? (o.shape ? P.figKey(o) : o.a + ',' + o.b) : String(o); });
            var uniq = {};
            keys.forEach(function (k) { uniq[k] = 1; });
            if (Object.keys(uniq).length !== 5) out.problems.push(tag + ': two answer choices are the same');
          }
          if (kind === 'quant') {
            [].concat(it.seq, it.options).forEach(function (v) { if (typeof v === 'number' && v > 20) out.problems.push(tag + ': number above 20'); });
          }
          if (/undefined|NaN/.test(P.explain(it))) out.problems.push(tag + ': broken explanation');
        });
      });
    }
    ['verbal', 'nonverbal', 'quant'].forEach(function (k) { if (!P.examples[k]) out.problems.push('missing slide example: ' + k); });
    out.problems = out.problems.slice(0, 20);
    return out;
  });
  console.log((report.problems.length ? 'FAIL  ' : 'OK    ') + 'Puzzle Practice generators: ' + report.checked + ' questions checked' +
    (report.problems.length ? '\n      ' + report.problems.join('\n      ') : ', each has exactly one right answer'));
  problems += report.problems.length;

  // 3) Puzzle Practice: start the Verbal part and reach the first practice question.
  await pp.page.evaluate(function () { window.__pp.settings.count = 10; });
  await pp.page.touchscreen.tap(230 * 1.024, 400 * 1.024); // Verbal card on the home screen
  await pp.page.waitForTimeout(5000); // the wordless how-to demo plays
  var arrows = await pp.page.$$('.frame .arrow');
  var box = await arrows[1].boundingBox();
  await pp.page.touchscreen.tap(box.x + box.width / 2, box.y + 20);
  await pp.page.waitForTimeout(500);
  var title = await pp.page.evaluate(function () { return document.querySelector('.bartitle').textContent; });
  var ok = /Practice 1 of 3/.test(title) && !pp.errors.length;
  console.log((ok ? 'OK    ' : 'FAIL  ') + 'Puzzle Practice flow: home -> how-to demo -> "' + title + '"' + (pp.errors.length ? '  ' + pp.errors.join(' | ') : ''));
  if (!ok) problems++;

  await browser.close();
  console.log(problems ? '\n' + problems + ' problem(s) found.' : '\nAll checks passed.');
  process.exit(problems ? 1 : 0);
})();
