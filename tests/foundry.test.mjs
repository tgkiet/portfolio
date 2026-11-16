import test from 'node:test';
import assert from 'node:assert/strict';
import { prepareOrders, summarizeOrders, pipelineStages } from '../src/features/home/foundryModel.ts';
import { sampleOrders } from '../src/content/foundry.ts';

test('Sample cleaning removes one replay and quarantines one invalid amount', () => {
  const result = prepareOrders(sampleOrders);
  assert.equal(result.orders.length, 3);
  assert.equal(result.duplicates, 1);
  assert.equal(result.rejected, 1);
  assert.equal(result.orders.reduce((sum, row) => sum + row.amount, 0), 365000);
  assert.equal(sampleOrders.length, 5);
});

test('Cleaning rejects empty, negative and non-finite amounts without mutating input', () => {
  const rows = ['', '-1', 'Infinity', 'pending'].map((amount, i) => ({ id: String(i), city: 'HCM', amount }));
  const before = structuredClone(rows);
  assert.deepEqual(prepareOrders(rows), { orders: [], duplicates: 0, rejected: 4 });
  assert.deepEqual(rows, before);
});

test('Serving groups clean orders by city and preserves the total', () => {
  assert.deepEqual(summarizeOrders(prepareOrders(sampleOrders).orders), [
    { city: 'HCM', orders: 2, amount: 276000 },
    { city: 'HAN', orders: 1, amount: 89000 },
  ]);
  assert.deepEqual(summarizeOrders([]), []);
});

test('ELT loads before transformation, ETL transforms before loading', () => {
  assert.deepEqual(pipelineStages('ELT'), ['EXTRACT', 'LOAD', 'TRANSFORM', 'SERVE']);
  assert.deepEqual(pipelineStages('ETL'), ['EXTRACT', 'TRANSFORM', 'LOAD', 'SERVE']);
});
