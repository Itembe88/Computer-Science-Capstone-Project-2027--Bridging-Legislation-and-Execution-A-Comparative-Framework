#!/usr/bin/env node
/* Regenerate the CSV exports in ../data from ../assets/js/data.js.
 *
 *   node tools/build-csv.js
 *
 * The app never reads these files — they are derived artefacts for the
 * dissertation appendices and for reuse elsewhere. Run this after editing
 * data.js so the CSVs cannot drift from what the interface shows.
 * Node 14+. No dependencies.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const DATA = path.join(ROOT, 'assets/js/data.js');
const OUT = path.join(ROOT, 'data');

const src = fs.readFileSync(DATA, 'utf8');
const ctx = {};
vm.createContext(ctx);
vm.runInContext(
  src + '\nthis.GAPS=GAPS;this.CONTROLS=CONTROLS;this.TIERS=TIERS;' +
  'this.INSTRUMENTS=INSTRUMENTS;this.DIVERGENCE_TYPES=DIVERGENCE_TYPES;' +
  'this.CONTROL_TYPES=CONTROL_TYPES;',
  ctx
);
const { GAPS, CONTROLS, TIERS, INSTRUMENTS, DIVERGENCE_TYPES, CONTROL_TYPES } = ctx;

const SEV_W = { High: 3, Medium: 2, Low: 1 };
const TIER_ORDER = ['Basic', 'Intermediate', 'Advanced'];

const cell = v => {
  const s = String(v == null ? '' : v);
  return /[",\n\r;]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
};

const write = (name, rows) => {
  const csv = rows.map(r => r.map(cell).join(',')).join('\r\n');
  fs.writeFileSync(path.join(OUT, name), '\uFEFF' + csv + '\r\n', 'utf8');
  console.log(name.padEnd(42), (rows.length - 1) + ' rows');
};

const scoreOf = c => {
  let sum = 0, boost = false;
  c.gaps.forEach(id => {
    const g = GAPS.find(x => x.id === id);
    if (!g) return;
    sum += SEV_W[g.sev];
    if (g.type === 'procedural' || g.type === 'institutional') boost = true;
  });
  return Math.round(sum * (boost ? 1.5 : 1) * 10) / 10;
};

const appliesAt = (c, tierIndex) =>
  c.baseline || TIER_ORDER.indexOf(c.tier) <= tierIndex;

if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true });

write('mozambique-normative-gap-matrix.csv', [
  ['gap_id', 'mozambican_provision', 'benchmark_provision', 'divergence_type', 'severity',
   'severity_weight', 'technical_control_implication', 'legal_instrument_en', 'legal_instrument_pt',
   'mozambican_provision_pt', 'benchmark_provision_pt'],
  ...GAPS.map(g => [g.id, g.moz.en, g.bench.en, DIVERGENCE_TYPES[g.type].en, g.sev, SEV_W[g.sev],
    g.impl.en, INSTRUMENTS[g.inst].en, INSTRUMENTS[g.inst].pt, g.moz.pt, g.bench.pt])
]);

write('mozambique-control-catalogue.csv', [
  ['control_id', 'control_name', 'control_type', 'minimum_tier', 'baseline_control', 'gaps_remediated',
   'effort_person_days', 'cost_band', 'dependency', 'priority_score', 'control_name_pt', 'description'],
  ...CONTROLS.map(c => [c.id, c.name.en, CONTROL_TYPES[c.type].en, c.tier, c.baseline ? 'Yes' : 'No',
    c.gaps.join(' / '), c.effort, c.cost.en, c.dep || 'None', scoreOf(c).toFixed(1), c.name.pt, c.desc.en])
]);

write('mozambique-maturity-tiers.csv', [
  ['tier', 'rank', 'definition_en', 'definition_pt', 'applicable_controls', 'baseline_controls', 'total_controls'],
  ...TIERS.map((t, i) => {
    const app = CONTROLS.filter(c => appliesAt(c, i));
    return [t.name.en, i + 1, t.desc.en, t.desc.pt, app.length,
      app.filter(c => c.baseline).length, CONTROLS.length];
  })
]);

write('mozambique-gap-coverage.csv', [
  ['gap_id', 'severity', 'divergence_type', 'remediating_controls', 'first_tier_at_which_closed'],
  ...GAPS.map(g => {
    const cov = CONTROLS.filter(c => c.gaps.indexOf(g.id) !== -1);
    let first = 'Not closed by any control';
    TIER_ORDER.forEach((t, i) => {
      if (first !== 'Not closed by any control') return;
      if (CONTROLS.some(c => appliesAt(c, i) && c.gaps.indexOf(g.id) !== -1)) first = t;
    });
    return [g.id, g.sev, DIVERGENCE_TYPES[g.type].en, cov.map(c => c.id).join(' / ') || 'none', first];
  })
]);

