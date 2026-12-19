// Quick check that every game loads and starts without JavaScript errors, plus deeper checks for Puzzle Practice.
// Usage: node tools/smoke-test.js   (screenshots are saved to ./smoke-shots/)
// Needs Playwright with Chromium (preinstalled in Claude Code cloud sessions: require('playwright') works with no install).
var path = require("path"), fs = require("fs");
var chromium = require("playwright").chromium;

var root = path.resolve(__dirname, "..");
var out = path.join(process.cwd(), "smoke-shots");
var games = [
  { name: "puzzles", file: "index.html" },
  { name: "times", file: "times/index.html" },
  { name: "turtles", file: "turtles/index.html" },
  { name: "letters", file: "letters/index.html" }
];

(async function(){
  fs.mkdirSync(out, { recursive: true });
  var browser = await chromium.launch(), failed = 0;

  // 1) Every game: loads, survives a couple of taps, no JavaScript errors.
  for (var i = 0; i < games.length; i++){
    var g = games[i], errors = [];
    var page = await browser.newPage({ viewport: { width: 1024, height: 768 }, hasTouch: true });
    page.on("pageerror", function(e){ errors.push(e.message); });
    page.on("console", function(m){ if (m.type() === "error") errors.push(m.text()); });
    await page.goto("file://" + path.join(root, g.file));
    await page.waitForTimeout(800);
    await page.screenshot({ path: path.join(out, g.name + "-1-home.png") });
    // tap the middle of the screen twice (starts the arcade game; harmless elsewhere)
    await page.mouse.click(512, 400); await page.waitForTimeout(800);
    await page.mouse.click(512, 400); await page.waitForTimeout(1200);
    await page.screenshot({ path: path.join(out, g.name + "-2-after-taps.png") });
    if (g.name === "turtles"){
      // visit every Turtle Times stage
      for (var s = 0; s < 6; s++){
        await page.evaluate(function(n){ window.__tt.wave(n); }, s); await page.waitForTimeout(700);
        await page.evaluate(function(){ window.__tt.tap(512, 400); }); await page.waitForTimeout(900);
        await page.screenshot({ path: path.join(out, "turtles-stage" + (s + 1) + ".png") });
      }
    }
    await page.close();
    if (errors.length){ failed++; console.log("FAIL " + g.name + ": " + errors.join(" | ")); }
    else console.log("ok   " + g.name);
  }

  // 2) Puzzle Practice: generate thousands of questions (window.__pp test hooks) and check each has exactly one right answer.
  var ctx = await browser.newContext({ viewport: { width: 1024, height: 768 }, hasTouch: true, isMobile: true });
  var pp = await ctx.newPage(), ppErrors = [];
  pp.on("pageerror", function(e){ ppErrors.push(e.message); });
  await pp.goto("file://" + path.join(root, "index.html"));
  await pp.waitForTimeout(800);
  var report = await pp.evaluate(function(){
    var P = window.__pp, res = { checked: 0, problems: [] };
    ["verbal", "nonverbal", "quant"].forEach(function(kind){
      for (var round = 0; round < 60; round++){
        P.genItems(kind, 40, { recent: [], keys: {} }).forEach(function(it, i){
          res.checked++;
          var tag = kind + " #" + (i + 1), n = kind === "verbal" ? 6 : 5;
          if (!(it.answer >= 0 && it.answer < n)) res.problems.push(tag + ": bad answer index");
          if (kind === "verbal"){
            var seen = {};
            it.pics.forEach(function(p){ seen[p.e] = 1; });
            if (Object.keys(seen).length !== 6) res.problems.push(tag + ": repeated picture");
            if (it.pics[it.answer].n !== it.odd) res.problems.push(tag + ": answer is not the odd one out");
          } else if (it.sub === "pattern"){
            var truth = P.pcSample({ p: it.p, hx: it.hx, hy: it.hy, tf: "none" });
            if (P.sigDiff(P.pcSample(it.options[it.answer]), truth) !== 0) res.problems.push(tag + ": pattern answer is not the real piece");
            for (var x = 0; x < 5; x++) for (var y = x + 1; y < 5; y++){
              if (P.sigDiff(P.pcSample(it.options[x]), P.pcSample(it.options[y])) < 14) res.problems.push(tag + ": two pattern pieces look alike");
            }
          } else {
            var keys = it.options.map(function(o){ return typeof o === "object" ? (o.shape ? P.figKey(o) : o.a + "," + o.b) : String(o); });
            var uniq = {};
            keys.forEach(function(k){ uniq[k] = 1; });
            if (Object.keys(uniq).length !== 5) res.problems.push(tag + ": two answer choices are the same");
          }
          if (kind === "quant"){
            [].concat(it.seq, it.options).forEach(function(v){ if (typeof v === "number" && v > 20) res.problems.push(tag + ": number above 20"); });
          }
          if (/undefined|NaN/.test(P.explain(it))) res.problems.push(tag + ": broken explanation");
        });
      }
    });
    ["verbal", "nonverbal", "quant"].forEach(function(k){ if (!P.examples[k]) res.problems.push("missing slide example: " + k); });
    res.problems = res.problems.slice(0, 20);
    return res;
  });
  if (report.problems.length){ failed++; console.log("FAIL puzzles questions (" + report.checked + " checked):\n     " + report.problems.join("\n     ")); }
  else console.log("ok   puzzles questions: " + report.checked + " checked, each has exactly one right answer");

  // 3) Puzzle Practice: start the Verbal part, watch the how-to demo, and reach the first practice question.
  await pp.evaluate(function(){ window.__pp.settings.count = 10; });
  await pp.touchscreen.tap(230 * 1.024, 400 * 1.024); // Verbal card on the home screen
  await pp.waitForTimeout(5000);                      // the wordless how-to demo plays
  await pp.screenshot({ path: path.join(out, "puzzles-3-howto.png") });
  var arrows = await pp.$$(".frame .arrow");
  var box = await arrows[1].boundingBox();
  await pp.touchscreen.tap(box.x + box.width / 2, box.y + 20);
  await pp.waitForTimeout(500);
  await pp.screenshot({ path: path.join(out, "puzzles-4-practice.png") });
  var title = await pp.evaluate(function(){ return document.querySelector(".bartitle").textContent; });
  if (!/Practice 1 of 3/.test(title) || ppErrors.length){ failed++; console.log("FAIL puzzles flow: reached \"" + title + "\" " + ppErrors.join(" | ")); }
  else console.log("ok   puzzles flow: home -> how-to demo -> \"" + title + "\"");
  await ctx.close();

  await browser.close();
  console.log("Screenshots: " + out);
  process.exit(failed ? 1 : 0);
})();
