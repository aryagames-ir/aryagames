const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const script = fs.readFileSync(path.join(__dirname, '../site/assets/posthog.js'), 'utf8');
const calls = [];
const posthog = { __loaded: true, init: (_token, config) => calls.push(config) };

vm.runInNewContext(script, { document: {}, window: { posthog }, posthog });

assert.equal(calls.length, 1);
assert.equal(calls[0].capture_performance?.web_vitals, true);
