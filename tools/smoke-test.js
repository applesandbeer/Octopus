// Quick check that every game loads and starts without JavaScript errors.
// Usage: node tools/smoke-test.js   (screenshots are saved to ./smoke-shots/)
// Needs Playwright with Chromium (preinstalled in Claude Code cloud sessions).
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
      var stages = await page.evaluate(function(){ return 6; });
      for (var s = 0; s < stages; s++){
        await page.evaluate(function(n){ window.__tt.wave(n); }, s); await page.waitForTimeout(700);
        await page.evaluate(function(){ window.__tt.tap(512, 400); }); await page.waitForTimeout(900);
        await page.screenshot({ path: path.join(out, "turtles-stage" + (s + 1) + ".png") });
      }
    }
    await page.close();
    if (errors.length){ failed++; console.log("FAIL " + g.name + ": " + errors.join(" | ")); }
    else console.log("ok   " + g.name);
  }
  await browser.close();
  console.log("Screenshots: " + out);
  process.exit(failed ? 1 : 0);
})();
