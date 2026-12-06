import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

const source = readFileSync(new URL('../lib/meta-pixel.ts', import.meta.url), 'utf8');
const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } }).outputText;
const { metaPixelBase, META_PIXEL_ID } = await import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`);

test('base defines fbq and queues initialization before PageView, never Purchase', () => {
  const inserted = [];
  const context = vm.createContext({ document: {
    createElement: () => ({}),
    getElementsByTagName: () => [{ parentNode: { insertBefore: script => inserted.push(script) } }],
  } });
  context.window = context;
  vm.runInContext(metaPixelBase, context);
  assert.equal(typeof context.fbq, 'function');
  assert.deepEqual(context.fbq.queue.map(args => Array.from(args)).map(args => JSON.stringify(args)).join('|'),
    [JSON.stringify(['init', META_PIXEL_ID]), JSON.stringify(['track', 'PageView'])].join('|'));
  assert.equal(inserted.length, 1);
  assert.equal(inserted[0].src, 'https://connect.facebook.net/en_US/fbevents.js');
  assert.equal(inserted[0].async, true);
  vm.runInContext("fbq('track', 'TestEvent')", context);
  assert.equal(context.fbq.queue.length, 3);
});
