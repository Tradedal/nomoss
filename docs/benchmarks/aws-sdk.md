# AWS SDK bundle size and request latency

The [benchmarks](../development/testing.md#aws-sdk-performance-benchmarks) compare how much JavaScript each SDK adds to an application and how long the application waits for AWS to respond. Each workload calls one operation through Nomoss and AWS SDK for JavaScript v3 `3.1187.0`.

## Bundle size and startup

On December 23, 2026, AWS SDK v3 loaded less JavaScript at startup for all three operations. The full deployment was smaller with `@nomoss/aws-sdk` `0.0.16` for S3 and Lambda and with AWS SDK v3 for STS.

The bundle test used Fetch and environment credentials for Nomoss and the default service client for AWS SDK v3.

esbuild `0.27.7` produced a minified ES module per operation. Startup size includes static imports. Deployment size also includes modules loaded on demand. All sizes are in KiB.

| Operation | Nomoss startup | AWS SDK v3 startup | Nomoss deployment | AWS SDK v3 deployment |
| --- | ---: | ---: | ---: | ---: |
| S3 `HeadObject` | 353 | 312 | 373 | 400 |
| Lambda `GetFunctionConfiguration` | 307 | 253 | 327 | 346 |
| STS `GetCallerIdentity` | 304 | 193 | 319 | 295 |

## Live request latency

In the December 23 run, AWS SDK v3 returned the median S3 response 3.3 ms sooner than Nomoss and the median Lambda response 8.2 ms sooner. Both clients took about 28 ms for STS.

The latency benchmark paired requests to each resource in `us-east-1` under one credential session. After warmup, the clients alternated which went first. The median and 95th percentile (p95) include the network round trip and the time AWS took to process each request.

| Operation | Timed pairs | Nomoss median / p95 (ms) | AWS SDK v3 median / p95 (ms) |
| --- | ---: | ---: | ---: |
| S3 `HeadObject` | 30 | 46.2 / 88.1 | 42.9 / 56.5 |
| Lambda `GetFunctionConfiguration` | 30 | 111.5 / 138.1 | 103.3 / 147.1 |
| STS `GetCallerIdentity` | 30 | 27.6 / 32.0 | 28.1 / 36.0 |
