// Regression: an empty number box must never be calculated as 0.
// Covers every public calculator page that runs on assets/js/site.js.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const root = new URL('..', import.meta.url).pathname;
const main = { textContent: '' }, details = { innerHTML: '' }, error = { textContent: '' };
const copy = { disabled: false, addEventListener() {} }, print = { disabled: false, addEventListener() {} };
globalThis.document = {
  querySelector(s) { return { '#result-main': main, '#result-details': details, '#form-error': error, '#copy-result': copy, '#print-result': print }[s]; },
  querySelectorAll() { return []; }
};
eval(fs.readFileSync(path.join(root, 'assets/js/site.js'), 'utf8') + '\nglobalThis.runCalculator=calculate;');

// Fields that may legitimately stay blank.
const optional = { scale: ['weight'] };

function pages(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? pages(full) : entry.name === 'index.html' ? [full] : [];
  });
}

function formFields(html) {
  const fields = {};
  for (const [tag] of html.matchAll(/<input\b[^>]*>/g)) {
    const name = tag.match(/name="([^"]+)"/)?.[1];
    if (!name) continue;
    fields[name] = { type: tag.match(/type="([^"]+)"/)?.[1] || 'text', value: tag.match(/value="([^"]*)"/)?.[1] ?? '' };
  }
  for (const [, name, body] of html.matchAll(/<select\b[^>]*name="([^"]+)"[^>]*>([\s\S]*?)<\/select>/g)) {
    const options = [...body.matchAll(/<option\b([^>]*)>/g)];
    const chosen = options.find(([, attrs]) => /\bselected\b/.test(attrs)) || options[0];
    fields[name] = { type: 'select-one', value: chosen?.[1].match(/value="([^"]*)"/)?.[1] ?? '' };
  }
  return fields;
}

function run(type, fields) {
  const elements = Object.fromEntries(Object.entries(fields).map(([name, field]) => [name, { ...field }]));
  runCalculator({ dataset: { calculator: type }, elements });
}

// Multi-method calculators: disable the fields of the other modes, as the page does.
function variants(html, fields) {
  const owner = {};
  for (const [, mode, body] of html.matchAll(/<div class="field[^"]*" data-mode="([^"]+)"[^>]*>([\s\S]*?)<\/div>/g)) owner[body.match(/name="([^"]+)"/)[1]] = mode;
  const modes = [...new Set(Object.values(owner))];
  if (!modes.length) return [fields];
  return modes.map(mode => Object.fromEntries(Object.entries(fields).map(([name, field]) =>
    [name, name === 'mode' ? { ...field, value: mode } : { ...field, disabled: Boolean(owner[name]) && owner[name] !== mode }])));
}

let calculators = 0, blanks = 0, optionalBlanks = 0;
for (const file of pages(path.join(root, 'tools'))) {
  const html = fs.readFileSync(file, 'utf8');
  if (!/<script src="\/assets\/js\/site\.js/.test(html)) continue;
  const type = html.match(/data-calculator="([^"]+)"/)?.[1];
  if (!type) continue;
  if (/<script src="\/assets\/js\/(production-planning|motion-mechanics|filament-recycling|shop-planning)\.js/.test(html)) continue;
  const where = path.relative(root, file);
  calculators++;
  for (const fields of variants(html, formFields(html))) {

  run(type, fields);
  assert.equal(error.textContent, '', `${where}: default values must calculate`);
  assert.notEqual(main.textContent, '—', `${where}: default result missing`);
  assert.equal(copy.disabled, false, `${where}: Copy must be enabled for a valid result`);

  for (const [name, field] of Object.entries(fields)) {
    if (field.type !== 'number' || field.disabled) continue;
    if (name === 'density' && fields.material && fields.material.value !== 'custom') continue;
    for (const empty of ['', '   ']) {
      run(type, { ...fields, [name]: { ...field, value: empty } });
      if ((optional[type] || []).includes(name)) {
        assert.equal(error.textContent, '', `${where}: optional ${name} may stay blank`);
        optionalBlanks++;
        continue;
      }
      assert.notEqual(error.textContent, '', `${where}: blank ${name} must be rejected`);
      assert.equal(main.textContent, '—', `${where}: blank ${name} must clear the result`);
      assert.doesNotMatch(details.innerHTML, /<strong>/, `${where}: blank ${name} left stale details`);
      assert.equal(copy.disabled, true, `${where}: Copy must be disabled after blank ${name}`);
      assert.equal(print.disabled, true, `${where}: Print must be disabled after blank ${name}`);
      blanks++;
    }
  }
  }
}
assert.equal(calculators, 26, 'expected 26 site.js calculators');
console.log(`Blank-input QA PASS: ${calculators} calculators, ${blanks} blank cases rejected, ${optionalBlanks} optional blanks accepted.`);
