// Checks that every game's inline JavaScript is plain ES5, so it runs on older iPads (old Safari).
// Usage (from the repo root): npm install --prefix tools && node tools/check-es5.js
var fs = require('fs');
var path = require('path');
var acorn;
try { acorn = require('acorn'); } catch (e) {
  console.log('The syntax checker needs acorn. Run: npm install --prefix tools');
  process.exit(2);
}

var ROOT = path.join(__dirname, '..');
var APPS = ['index.html', 'letters/index.html', 'times/index.html', 'turtles/index.html'];
// Newer-than-ES5 library calls that still parse as ES5 but break on old Safari.
var RISKY = ['.includes(', '.startsWith(', '.endsWith(', '.findIndex(', 'Object.assign(', 'Array.from(', 'Promise', 'fetch(', 'Symbol(', 'new Map(', 'new Set('];

var failed = false;
APPS.forEach(function (rel) {
  var file = path.join(ROOT, rel);
  if (!fs.existsSync(file)) { console.log('SKIP  ' + rel + ' (missing)'); return; }
  var html = fs.readFileSync(file, 'utf8');
  var re = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g, m, n = 0;
  while ((m = re.exec(html))) {
    n++;
    try {
      acorn.parse(m[1], { ecmaVersion: 5 });
    } catch (e) {
      failed = true;
      var line = m[1].split('\n')[e.loc.line - 1] || '';
      console.log('FAIL  ' + rel + ' script #' + n + ': ' + e.message + '\n      ' + line.trim().slice(0, 160));
      continue;
    }
    RISKY.forEach(function (r) {
      if (m[1].indexOf(r) >= 0) console.log('WARN  ' + rel + ' script #' + n + ' uses ' + r + ' (not in old Safari; check it is guarded)');
    });
  }
  if (!failed) console.log('OK    ' + rel + ' (' + n + ' script block' + (n === 1 ? '' : 's') + ', ES5)');
});
process.exit(failed ? 1 : 0);
