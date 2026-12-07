import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

import { injectCurrentContext, startTracing, tracerSpan } from '@rocket.chat/tracing';
import { MongoClient } from 'mongodb';

const fromTracing = createRequire(require.resolve('@rocket.chat/tracing/package.json'));
const sdk = fromTracing.resolve('@opentelemetry/sdk-node');
const options = {
	service: 'unit-test',
	db: new MongoClient('mongodb://127.0.0.1'),
};
startTracing(options);
assert.equal(Object.hasOwn(require.cache, sdk), false);

process.env.TRACING_ENABLED = 'true';
startTracing(options);
const traceparent = tracerSpan('test', {}, () => injectCurrentContext().traceparent);
assert.match(traceparent, /^00-(?!0{32}-)[0-9a-f]{32}-(?!0{16}-)[0-9a-f]{16}-00$/);
