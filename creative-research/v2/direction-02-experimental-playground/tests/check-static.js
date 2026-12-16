/* Static checks: syntax of every JS file, existence of every referenced asset, and no forbidden fonts/styles. Run: node tests/check-static.js */
const fs = require('fs'), path = require('path'), cp = require('child_process');
const root = path.resolve(__dirname, '..');
let fail = 0;
function ok(c, m) { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fail++; }
['js/data.js', 'js/intro.js', 'js/reveal.js', 'js/app.js'].forEach(f => {
  const r = cp.spawnSync(process.execPath, ['--check', path.join(root, f)]);
  ok(r.status === 0, 'node --check ' + f);
});
global.window = {};
new Function('window', fs.readFileSync(path.join(root, 'js/data.js'), 'utf8'))(global.window);
const ASSET = path.resolve(root, '../../../Editable Portfolio Website_files') + path.sep;
ok(window.ASSET_ROOT === '../../../Editable%20Portfolio%20Website_files/', 'ASSET_ROOT value');
ok(fs.existsSync(ASSET), 'asset folder resolves from this folder');
const refs = new Set();
(function walk(o) { if (!o || typeof o !== 'object') { return; } for (const k in o) { const v = o[k]; if (typeof v === 'string' && /\.(png|jpe?g|webp|svg|mp4|pdf|gif)$/i.test(v)) refs.add(v); else walk(v); } })(window.PORTFOLIO);
const extra = ['Video/map_effect.mp4', 'Ninh Phan Quang Hieu_CV.pdf'];
extra.forEach(e => refs.add(e));
let missing = [];
refs.forEach(r => { if (!fs.existsSync(ASSET + decodeURIComponent(r))) missing.push(r); });
ok(missing.length === 0, refs.size + ' referenced asset paths exist' + (missing.length ? ' MISSING: ' + missing.join(', ') : ''));
const idx = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const m = idx.match(/(?:src|href)="\.\.\/[^"]+"/g) || [];
let bad = 0; m.forEach(x => { const p = decodeURIComponent(x.replace(/^(src|href)="/, '').replace(/[#"].*$/, '')); if (!fs.existsSync(path.resolve(root, p))) { bad++; console.log('  missing', p); } });
ok(bad === 0, 'index.html ../ references exist (' + m.length + ')');
['fonts/fonts.css'].forEach(f => { const css = fs.readFileSync(path.join(root, f), 'utf8'); (css.match(/url\(([^)]+)\)/g) || []).forEach(u => { const p = u.slice(4, -1).replace(/['"]/g, ''); if (!fs.existsSync(path.join(root, 'fonts', p))) { fail++; console.log('FAIL font file missing ' + p); } }); ok(!/https?:\/\//.test(css), 'fonts.css has no remote URLs'); });
const all = ['css/styles.css', 'index.html', 'js/app.js', 'js/reveal.js', 'js/intro.js'].map(f => fs.readFileSync(path.join(root, f), 'utf8')).join('\n');
ok(!/Inter\b|Roboto|Fraunces|Geist|Plus Jakarta|Space Grotesk/.test(all), 'no prohibited font names in code');
ok(!/radial-gradient|box-shadow:[^;}]*blur|filter:s*blur|drop-shadow/.test(all), "no radial gradients, blurred shadows or glows (only linear-gradient: hairline grid-paper background)");
ok(!/https?:\/\/(?!www\.w3\.org)/.test(all.replace(/mailto:[^"']*/g, '')), 'no remote http(s) URLs in code');
ok(!/font(-size)?:[^;}]*[ :(,].[0-6]d*rem/.test(fs.readFileSync(path.join(root, 'css/styles.css'), 'utf8').replace(/.6[89]d*rem/g, 'X')), 'no font size below .6875rem (11px) in CSS');
process.exit(fail ? 1 : 0);
