import { execFileSync } from 'node:child_process';
import { it } from 'node:test';

it('keeps the tracing SDK unloaded until startup, then propagates a real span', () => {
	// The SDK installs a process-wide tracer; keep it out of subsequent suites.
	const preloads = process.execArgv.flatMap((flag, i, args) => (flag === '--require' ? [flag, args[i + 1]] : []));
	execFileSync(process.execPath, [...preloads, require.resolve('./fixtures/deferTracingSdk.check.ts')], {
		env: {
			...process.env,
			TRACING_ENABLED: 'false',
			OTEL_TRACES_SAMPLER: 'always_off',
			OTEL_PROPAGATORS: 'tracecontext',
			OTEL_SDK_DISABLED: 'false',
			OTEL_METRICS_EXPORTER: 'none',
			OTEL_LOGS_EXPORTER: 'none',
		},
	});
});
