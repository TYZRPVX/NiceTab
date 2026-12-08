import assert from 'node:assert/strict';
import fs from 'node:fs';
import ts from 'typescript';

const source = fs.readFileSync(new URL('../entrypoints/common/utils/shortTitlePath.ts', import.meta.url), 'utf8');
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
});
const exports = {};
new Function('exports', outputText)(exports);
const { getShortTitlePath: hint } = exports;
const ticket = 'https://infosec.shopee.io/#/ticket/list/detail?id=58701';
const kafka = 'https://datasuite.shopee.io/datamap/data-warehouse/KAFKA/a2Fma2FAbGl2ZSNESUBrYWZrYV9hdDAxQHNlYXRhbGstYW5hbHl0aWNzLWRhdGFzdHJlYW0=/Consumer_Group';
assert.equal(hint({ title: 'Ticket Detail - Security Centre', url: ticket }).text, 'ticket/list/detail?id=58701');
assert.equal(hint({ title: 'Data Map', url: kafka }).text, 'datamap/data-warehouse/KAFKA/a2Fma2FA…JlYW0=/Consumer_Group');
assert.equal(hint({ url: kafka }).full, new URL(kafka).pathname.slice(1));
for (const title of ['', ' '.repeat(5), 'x'.repeat(32), '中'.repeat(32), '😀'.repeat(32)]) {
  assert.ok(hint({ title, url: ticket }));
}
for (const title of ['x'.repeat(33), '中'.repeat(33), '😀'.repeat(33)]) {
  assert.equal(hint({ title, url: ticket }), undefined);
}
assert.ok(hint({ title: '  Data Map  ', url: ticket }));
assert.equal(hint({ title: 'Data Map', url: ticket }, false), undefined);
for (const url of [undefined, '', 'invalid url', 'https://example.com/', 'about:blank']) {
  assert.equal(hint({ title: '', url }), undefined);
}
assert.equal(hint({ url: 'https://example.com/?lang=en#!/ticket?id=1' }).text, 'ticket?id=1 ?lang=en');
assert.equal(hint({ url: 'https://example.com/a?b=2#section' }).text, 'a?b=2#section');
assert.equal(hint({ url: 'https://example.com/%E4%B8%AD%E6%96%87/a%2Fb?q=a%26b' }).text, '中文/a%2Fb?q=a%26b');
assert.equal(hint({ url: 'https://example.com/%E0%A4%A' }).text, '%E0%A4%A');
const long = hint({ url: 'https://example.com/' + 'abcdefghij/'.repeat(20) + '?id=12345' });
assert.ok(Array.from(long.text).length <= 72);
assert.ok(long.text.endsWith('?id=12345'));
assert.ok(long.full.length > long.text.length);
const frozenTab = Object.freeze({ title: 'Data Map', url: kafka });
hint(frozenTab);
assert.equal(frozenTab.title, 'Data Map');
console.log('Short-title path regressions passed.');
