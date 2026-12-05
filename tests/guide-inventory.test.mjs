import test from 'node:test';
import assert from 'node:assert/strict';
import { selectGuideVehicles } from '../lib/guide-inventory.ts';
import { fuelForModel } from '../lib/vehicle.ts';

test('blank fuel on ID.4 rows is resolved without guessing other powertrains', () => {
  assert.equal(fuelForModel('Volkswagen', 'ID.4', ''), 'Electric');
  assert.equal(fuelForModel('Volkswagen', 'Tiguan', ''), '');
  assert.equal(fuelForModel('Honda', 'CR-V', 'Hybrid'), 'Hybrid');
});

const vehicle = (vin, model, overrides = {}) => ({ vin, model, make: 'Volkswagen', body: 'SUV', price: 20000, status: 'active', image: 'https://example.com/photo.jpg', ...overrides });
const stock = [vehicle('t1', 'Tiguan'), vehicle('t2', 'Tiguan'), vehicle('a', 'Atlas'), vehicle('c', 'Atlas Cross Sport'), vehicle('x', 'Taos')];

test('EV guide cards show electric powertrains and never substitute gas or hybrid stock', () => {
  const ev = vehicle('ev', 'ID.4', {fuel: 'Electric'});
  const hybrid = vehicle('hybrid', 'Hybrid', {fuel: 'Hybrid'});
  assert.deepEqual(selectGuideVehicles('buying-used-electric-car-pei', [...stock, hybrid, ev], true), [ev]);
  assert.deepEqual(selectGuideVehicles('buying-used-electric-car-pei', [...stock, hybrid], true), []);
  assert.deepEqual(selectGuideVehicles('buying-used-electric-car-pei', [ev], false), []);
});

test('comparison cards cover different matching models and exclude unrelated stock', () => {
  assert.deepEqual(selectGuideVehicles('used-tiguan-vs-atlas-pei', stock, true).map(v => v.model), ['Tiguan', 'Atlas', 'Atlas Cross Sport']);
});

test('sold stock disappears and stale feeds never produce guide cards', () => {
  assert.deepEqual(selectGuideVehicles('used-tiguan-vs-atlas-pei', stock, false), []);
  const result = selectGuideVehicles('used-tiguan-vs-atlas-pei', stock.map(v => ({...v, status: v.model === 'Atlas' ? 'sold' : v.status})), true);
  assert.ok(result.every(v => v.model !== 'Atlas'));
  assert.equal(new Set(result.map(v => v.vin)).size, result.length);
});

test('topic-specific empty states do not substitute unrelated stock', () => {
  assert.deepEqual(selectGuideVehicles('used-truck-inspection-checklist-pei', stock, true), []);
  assert.deepEqual(selectGuideVehicles('used-subaru-buying-checklist-pei', stock, true), []);
  assert.deepEqual(selectGuideVehicles('buying-a-used-hybrid-in-pei', stock, true), []);
  const truck = vehicle('truck', 'Canyon', {make: 'GMC', body: 'Trucks'});
  assert.deepEqual(selectGuideVehicles('used-truck-inspection-checklist-pei', [...stock, truck], true), [truck]);
});

test('budget guides respect price limits and prefer photographed options', () => {
  const cars = [vehicle('photo', 'Jetta'), vehicle('none', 'Golf', {image: ''}), vehicle('expensive', 'Atlas', {price: 30000})];
  assert.deepEqual(selectGuideVehicles('used-car-financing-rates-pei', cars, true).map(v => v.vin), ['photo', 'none']);
});

test('Taos comparison cards remain model-scoped, diverse and freshness-gated', () => {
  const result = selectGuideVehicles('used-taos-vs-tiguan-pei', [...stock, vehicle('other', 'Taos', {make: 'Other'}), vehicle('sold', 'Taos', {status: 'sold'})], true);
  assert.deepEqual(result.slice(0, 2).map(v => v.model), ['Tiguan', 'Taos']);
  assert.ok(result.every(v => v.make === 'Volkswagen' && ['Tiguan', 'Taos'].includes(v.model) && v.status === 'active'));
  assert.deepEqual(selectGuideVehicles('used-taos-vs-tiguan-pei', stock, false), []);
  assert.deepEqual(selectGuideVehicles('used-taos-vs-tiguan-pei', [vehicle('a', 'Atlas')], true), []);
});
