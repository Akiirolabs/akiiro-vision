import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';
const source = readFileSync(new URL('../lib/meta-purchase.ts', import.meta.url), 'utf8');
const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } }).outputText;
const { trackPurchaseOnce } = await import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`);
function storage() {
  const values = new Map();
  return { getItem: key => values.get(key) ?? null, setItem: (key, value) => values.set(key, value), removeItem: key => values.delete(key) };
}
test('one live checkout queues one Purchase across repeated mounts/refreshes', () => {
  const saved = storage(), events = [], pixel = (...args) => events.push(args);
  assert.equal(trackPurchaseOnce('cs_live_example1', saved, pixel), true);
  assert.equal(trackPurchaseOnce('cs_live_example1', saved, pixel), false);
  assert.equal(trackPurchaseOnce('cs_live_example2', saved, pixel), true);
  assert.deepEqual(events, [['track', 'Purchase'], ['track', 'Purchase']]);
});
test('missing, malformed and test session IDs never track', () => {
  for (const id of [null, '', '{CHECKOUT_SESSION_ID}', 'anything', 'cs_test_example', 'cs_live_<script>']) {
    assert.equal(trackPurchaseOnce(id, storage(), () => assert.fail('Unexpected event')), false);
  }
});
test('unavailable storage or pixel fails closed', () => {
  assert.equal(trackPurchaseOnce('cs_live_example', storage()), false);
  assert.equal(trackPurchaseOnce('cs_live_example', { getItem() { throw Error('Denied'); } }, () => assert.fail()), false);
  assert.equal(trackPurchaseOnce('cs_live_example', { getItem() { return null; }, setItem() { throw Error('Full'); } }, () => assert.fail()), false);
});
test('synchronous pixel failure permits a later retry', () => {
  const saved = storage();
  assert.equal(trackPurchaseOnce('cs_live_example', saved, () => { throw Error('Failed'); }), false);
  assert.equal(trackPurchaseOnce('cs_live_example', saved, () => {}), true);
});
