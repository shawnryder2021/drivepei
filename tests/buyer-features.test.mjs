import test from 'node:test';
import assert from 'node:assert/strict';
import { observationFromCsv, summarizeObservations, vehicleChange } from '../lib/inventory-observations.ts';
import { parseSharedVins, sharedComparePath } from '../lib/compare.ts';
import { ownershipCost } from '../lib/ownership-cost.ts';
const a = '3VVLX7B27NM070424', b = '2HKRS6H95PH202868';
const snapshot = (date, vehicles) => ({ at: `${date}T09:00:00`, vehicles: vehicles.map(([vin, price]) => ({ vin, price })) });

test('baseline stock is not new; later VINs are new only within the observation window', () => {
  const history = summarizeObservations([snapshot('2026-12-05', [[a, 20000]]), snapshot('2026-12-06', [[a, 20000], [b, 25000]])]);
  assert.equal(vehicleChange(history, a, 20000, '2026-12-06').arrival, undefined);
  assert.equal(vehicleChange(history, b, 25000, '2026-12-06').arrival, '2026-12-06T09:00:00');
  assert.deepEqual(vehicleChange(history, b, 25000, '2026-12-20'), {});
});

test('reductions require an observed lower price and match today’s feed; increases clear them', () => {
  const rows = [snapshot('2026-12-05', [[a, 20000]]), snapshot('2026-12-06', [[a, 19000]])];
  assert.deepEqual(vehicleChange(summarizeObservations(rows), a, 19000, '2026-12-06').reduction, { from: 20000, to: 19000, at: '2026-12-06T09:00:00' });
  assert.equal(vehicleChange(summarizeObservations(rows), a, 19500, '2026-12-06').reduction, undefined);
  assert.equal(vehicleChange(summarizeObservations([...rows, snapshot('2026-12-07', [[a, 19500]])]), a, 19500, '2026-12-07').reduction, undefined);
});

test('observer rejects stale, mixed, duplicate and empty source reads', () => {
  const head = 'Status,VIN,Price,Pulled At\n';
  const row = `In Stock,${a},20000,"2026-12-05, 09:00:00"`;
  assert.equal(observationFromCsv(head + row, '2026-12-05').vehicles.length, 1);
  assert.throws(() => observationFromCsv(head + row, '2026-12-06'));
  assert.throws(() => observationFromCsv(head + row + '\n' + row, '2026-12-05'));
  assert.throws(() => observationFromCsv(head + row + `\nIn Stock,${b},22000,"2026-12-05, 10:00:00"`, '2026-12-05'));
  assert.throws(() => observationFromCsv(head, '2026-12-05'));
});

test('shared comparisons accept only unique valid VINs with a three-vehicle limit', () => {
  assert.deepEqual(parseSharedVins(`${a.toLowerCase()},bad,${b},${a}`), [a, b]);
  assert.equal(sharedComparePath([a, b]), `/compare?vins=${a},${b}`);
  assert.deepEqual(parseSharedVins('<script>alert(1)</script>'), []);
  assert.equal(sharedComparePath([]), '/compare');
});

test('ownership budget annualizes monthly, tire and energy costs without double counting', () => {
  assert.deepEqual(ownershipCost({ payment: 300, insurance: 100, maintenance: 75, parking: 0, annualTires: 600, annualKm: 20000, consumption: 8, unitPrice: 1.5 }), { annualEnergy: 2400, annual: 8700, monthly: 725 });
  assert.equal(ownershipCost({ payment: -1 }), null);
  assert.equal(ownershipCost({ payment: Infinity }), null);
});
