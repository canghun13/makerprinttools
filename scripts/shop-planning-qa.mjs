// Known answers for shop-planning.js (hourly rate, pause layer) and the print-time modes in site.js.
import fs from 'node:fs';
import assert from 'node:assert/strict';
const read = name => fs.readFileSync(new URL('../' + name, import.meta.url), 'utf8');
const nodes = {};
for (const id of ['#result-main', '#result-details', '#form-error', '#copy-result', '#print-result']) nodes[id] = { textContent: '', innerHTML: '', disabled: false, addEventListener() {} };
const main = nodes['#result-main'], details = nodes['#result-details'], error = nodes['#form-error'];
const source = read('assets/js/shop-planning.js');
function plan(type, values) {
  const form = { dataset: { calculator: type }, elements: Object.fromEntries(Object.entries(values).map(([k, v]) => [k, { value: String(v) }])), addEventListener() {} };
  globalThis.document = { querySelector: s => s === 'form[data-calculator]' ? form : nodes[s] };
  (0, eval)(source);
}
const ok = (text, ...parts) => { assert.equal(error.textContent, ''); assert.equal(main.textContent, text); for (const p of parts) assert.ok(details.innerHTML.includes(p), `${p} missing in ${details.innerHTML}`); assert.equal(nodes['#copy-result'].disabled, false); };
const bad = () => { assert.notEqual(error.textContent, ''); assert.equal(main.textContent, '—'); assert.equal(nodes['#copy-result'].disabled, true); assert.equal(nodes['#print-result'].disabled, true); };
let checks = 0;

const pocket = { mode: 'pocket', firstLayer: .2, layerHeight: .2, pocketFloor: 1, insertHeight: 3, topGap: .1, changeHeight: 4.2 };
plan('pause-layer', pocket); ok('Pause before layer 22', '1 mm to 4.2 mm', '3.2 mm (16 layers)', '0.2 mm</p>');
plan('pause-layer', { ...pocket, topGap: 0 }); ok('Pause before layer 21', '3 mm (15 layers)');
plan('pause-layer', { ...pocket, mode: 'height' }); ok('Pause before layer 22', 'exact layer boundary');
plan('pause-layer', { ...pocket, mode: 'height', changeHeight: .1 }); bad();
plan('pause-layer', { ...pocket, mode: 'height', firstLayer: .24, changeHeight: 1 }); ok('Pause before layer 6', '1.04 mm', 'above the height you entered');
// Independent brute force: first layer whose middle is above the height.
for (const first of [.1, .2, .24, .3]) for (const h of [.08, .12, .16, .2, .28]) for (let z = .4; z < 12; z += .13) {
  const Z = Math.round(z * 1e4), F = Math.round(first * 1e4), H = Math.round(h * 1e4);
  let k = 1, bottom = 0, top = F;
  while (bottom + top < 2 * Z) { k++; bottom = top; top += H; }
  plan('pause-layer', { ...pocket, mode: 'height', firstLayer: first, layerHeight: h, changeHeight: Z / 1e4 });
  ok(`Pause before layer ${k}`); checks++;
}
for (const name of ['firstLayer', 'layerHeight', 'pocketFloor', 'insertHeight', 'topGap']) for (const v of ['', ' ', -1, 'x', 'Infinity']) { plan('pause-layer', { ...pocket, [name]: v }); bad(); checks++; }

const rate = { printerCost: 600, paybackMonths: 18, weeklyHours: 40, monthlyUpkeep: 10, monthlyOverhead: 15, watts: 120, kwhPrice: .18, failedHours: 8, targetMargin: 30 };
const expected = r => { const g = r.weeklyHours * 52 / 12 * (1 - r.failedHours / 100); return ((r.printerCost / r.paybackMonths + r.monthlyUpkeep + r.monthlyOverhead + r.watts / 1000 * r.kwhPrice * r.weeklyHours * 52 / 12) / g) / (1 - r.targetMargin / 100); };
for (const change of [{}, { weeklyHours: 10 }, { targetMargin: 0 }, { failedHours: 0 }, { printerCost: 0 }, { watts: 350, kwhPrice: .4 }]) {
  const r = { ...rate, ...change }; plan('printer-hourly-rate', r);
  ok(new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(expected(r)) + ' per hour'); checks++;
}
for (const name of Object.keys(rate)) for (const v of ['', ' ', -1, 'x', 'Infinity']) { plan('printer-hourly-rate', { ...rate, [name]: v }); bad(); checks++; }
for (const change of [{ weeklyHours: 169 }, { weeklyHours: 0 }, { paybackMonths: 0 }, { targetMargin: 100 }, { failedHours: 100 }]) { plan('printer-hourly-rate', { ...rate, ...change }); bad(); checks++; }

globalThis.document = { querySelector: s => nodes[s], querySelectorAll: () => [] };
(0, eval)(read('assets/js/site.js') + '\nglobalThis.runTime=calculate;');
const time = values => runTime({ dataset: { calculator: 'print-time' }, elements: Object.fromEntries(Object.entries(values).map(([k, v]) => [k, { value: String(v) }])) });
time({ mode: 'past', pastGrams: 42, pastHours: 2, pastMinutes: 30, newGrams: 95 }); ok('5 h 39 min', '16.8 g per hour');
time({ mode: 'flow', flowGrams: 95, flowDensity: 1.24, avgFlow: 6, flowOverhead: 10 }); ok('3 h 54 min', '76.61 cm³');
time({ mode: 'path', path: 12000, printSpeed: 60, travel: 2500, travelSpeed: 150, overhead: 15 }); ok('4.2 min');
time({ mode: 'past', pastGrams: 60, pastHours: 1, pastMinutes: 0, newGrams: 60 }); ok('1 h 0 min');
time({ mode: 'past', pastGrams: 42, pastHours: 0, pastMinutes: 0, newGrams: 95 }); bad();
time({ mode: 'flow', flowGrams: 95, flowDensity: 0, avgFlow: 6, flowOverhead: 10 }); bad();
console.log(`Shop planning QA PASS: ${checks} grid/invalid checks plus known pause-layer, hourly-rate and print-time answers.`);
