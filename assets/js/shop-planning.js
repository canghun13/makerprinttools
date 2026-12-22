(() => {
  const form = document.querySelector('form[data-calculator]');
  if (!form) return;

  const $ = selector => document.querySelector(selector);
  const fmt = (number, digits = 2) => new Intl.NumberFormat('en-US', { maximumFractionDigits: digits }).format(number);
  const value = name => {
    const raw = form.elements[name]?.value;
    return raw == null || raw.trim() === '' ? Number.NaN : Number(raw);
  };
  const positive = number => Number.isFinite(number) && number > 0;
  const nonNegative = number => Number.isFinite(number) && number >= 0;

  function hourlyRate() {
    const names = ['printerCost', 'paybackMonths', 'weeklyHours', 'monthlyUpkeep', 'monthlyOverhead', 'watts', 'kwhPrice', 'failedHours', 'targetMargin'];
    const [cost, months, weekly, upkeep, overhead, watts, kwh, failed, margin] = names.map(value);
    if (![cost, upkeep, overhead, watts, kwh, failed, margin].every(nonNegative) || !positive(months) || !positive(weekly))
      throw Error('Complete every field. Payback months and weekly print hours must be above zero; enter 0 where a cost does not apply.');
    if (weekly > 168) throw Error('One printer cannot run more than 168 hours in a week. Enter hours for a single machine.');
    if (failed >= 100 || margin >= 100) throw Error('Failed print time and target margin must each stay below 100%.');
    const runHours = weekly * 52 / 12;
    const goodHours = runHours * (1 - failed / 100);
    const payback = cost / months / goodHours;
    const running = (upkeep + overhead) / goodHours;
    const power = watts / 1000 * kwh / (1 - failed / 100);
    const floor = payback + running + power;
    const rate = floor / (1 - margin / 100);
    if (![goodHours, floor, rate, rate * goodHours].every(Number.isFinite)) throw Error('These values exceed reliable numeric range. Use less extreme numbers.');
    return [`${fmt(rate)} per hour`, [
      ['Break-even rate', `${fmt(floor)} per hour`],
      ['Printer payback', `${fmt(payback)} per hour`],
      ['Upkeep + overhead', `${fmt(running)} per hour`],
      ['Electricity', `${fmt(power, 3)} per hour`],
      ['Sellable hours per month', fmt(goodHours, 1)],
      ['Monthly machine income at this rate', fmt(rate * goodHours)]
    ]];
  }

  // Heights are compared as whole 0.0001 mm units so 0.2 mm layers land exactly on their boundaries.
  const units = number => Math.round(number * 10000);
  const mm = number => `${fmt(number / 10000, 3)} mm`;
  const topOf = (layer, first, height) => layer < 1 ? 0 : first + (layer - 1) * height;

  // Slicers commonly cut each layer at its middle, so a layer belongs to whatever the model is at mid-height.
  function firstLayerAbove(z, first, height) {
    if (2 * z <= first) return { layer: 1, tie: 2 * z === first };
    const span = 2 * z - 2 * first + height;
    const layer = Math.max(2, Math.ceil(span / (2 * height)) + 1);
    return { layer, tie: span > 0 && span % (2 * height) === 0 };
  }

  function pauseLayer() {
    const first = units(value('firstLayer')), height = units(value('layerHeight'));
    if (!positive(first) || !positive(height)) throw Error('First-layer height and regular layer height must be above zero.');
    if (first > 50000 || height > 50000) throw Error('Layer heights above 5 mm are outside this planner. Check the units.');
    if (form.elements.mode.value === 'pocket') {
      const floor = units(value('pocketFloor')), insert = units(value('insertHeight')), gap = units(value('topGap'));
      if (!positive(floor) || !positive(insert) || !nonNegative(gap)) throw Error('Pocket floor and insert thickness must be above zero; top clearance can be 0.');
      if (floor + insert + gap > 20000000) throw Error('Heights above 2,000 mm are outside this planner. Check the units.');
      const solid = firstLayerAbove(floor, first, height).layer - 1;
      if (solid < 1) throw Error('The pocket floor is thinner than the first layer can print. Raise the pocket floor.');
      const open = Math.ceil((insert + gap) / height);
      const top = topOf(solid, first, height) + open * height;
      return [`Pause before layer ${fmt(solid + open + 1, 0)}`, [
        ['Print height at the pause', mm(top)],
        ['Model the pocket from', `${mm(topOf(solid, first, height))} to ${mm(top)}`],
        ['Pocket depth', `${mm(open * height)} (${fmt(open, 0)} ${open === 1 ? 'layer' : 'layers'})`],
        ['Gap above the insert', mm(open * height - insert)],
        ['Solid layers under the insert', fmt(solid, 0)]
      ]];
    }
    const z = units(value('changeHeight'));
    if (!positive(z) || z > 20000000) throw Error('Enter a change height above zero and below 2,000 mm.');
    const { layer, tie } = firstLayerAbove(z, first, height);
    if (layer === 1) throw Error('That height falls inside the first layer, so there is no earlier layer to pause after.');
    const below = topOf(layer - 1, first, height), aligned = below === z;
    return [`Pause before layer ${fmt(layer, 0)}`, [
      ['Print height at the pause', mm(below)],
      ['Last layer before the change', fmt(layer - 1, 0)],
      ['Layer ' + fmt(layer, 0) + ' spans', `${mm(below)} to ${mm(below + height)}`],
      ['Fit to layers', aligned ? 'exact layer boundary' : `${mm(Math.abs(z - below))} ${z > below ? 'below' : 'above'} the height you entered`],
      ...(tie ? [['Check the preview', 'this height is exactly mid-layer, so slicers can round it either way']] : [])
    ]];
  }

  const run = { 'printer-hourly-rate': hourlyRate, 'pause-layer': pauseLayer }[form.dataset.calculator];
  if (!run) return;

  function calculate() {
    let failed = false;
    try {
      const [main, lines] = run();
      $('#form-error').textContent = '';
      $('#result-main').textContent = main;
      $('#result-details').innerHTML = lines.map(([label, output]) => `<p><strong>${label}:</strong> ${output}</p>`).join('');
    } catch (problem) {
      failed = true;
      $('#form-error').textContent = problem.message;
      $('#result-main').textContent = '—';
      $('#result-details').innerHTML = '<p>Correct the values to calculate.</p>';
    }
    for (const selector of ['#copy-result', '#print-result']) { const button = $(selector); if (button) button.disabled = failed; }
  }

  form.addEventListener('submit', event => { event.preventDefault(); calculate(); });
  form.addEventListener('input', calculate);
  form.addEventListener('reset', () => requestAnimationFrame(calculate));
  calculate();
})();
