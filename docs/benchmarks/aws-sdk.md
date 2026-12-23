# AWS SDK bundle size and request latency

The [benchmarks](../development/testing.md#aws-sdk-performance-benchmarks) compare how much JavaScript each SDK adds to an application and how long the application waits for AWS to respond. Each workload calls one operation through Nomoss and AWS SDK for JavaScript v3 `3.1187.0`.

## Bundle size and startup

In the December 23, 2026 builds, AWS SDK v3 loaded less JavaScript at startup for all three operations. The full deployment included less code with `@nomoss/aws-sdk` `0.0.16` for S3 and Lambda. AWS SDK v3 had the smaller deployment for STS.

The bundle test used Fetch and environment credentials for Nomoss and the default service client for AWS SDK v3.

esbuild `0.27.7` produced a minified ES module per operation. Startup size includes static imports. Deployment size also includes modules loaded on demand. All sizes are in KiB.

| Operation | Nomoss startup | AWS SDK v3 startup | Nomoss deployment | AWS SDK v3 deployment |
| --- | ---: | ---: | ---: | ---: |
| S3 `HeadObject` | 353 | 312 | 373 | 400 |
| Lambda `GetFunctionConfiguration` | 307 | 253 | 327 | 346 |
| STS `GetCallerIdentity` | 304 | 193 | 319 | 295 |

## Live request latency

On December 13, 2026, AWS SDK for JavaScript v3 had lower median response times than `@nomoss/aws-sdk` `0.0.12` in all three workloads. The difference was 1 ms for STS, 3 ms for S3 and 10 ms for Lambda.

The latency benchmark paired requests to each resource in `us-east-1` under one credential session. After warmup, the clients alternated which went first. The median and 95th percentile (p95) include the network round trip and the time AWS took to process each request.

| Operation | Timed pairs | Nomoss median / p95 (ms) | AWS SDK v3 median / p95 (ms) |
| --- | ---: | ---: | ---: |
| S3 `HeadObject` | 90 | 42 / 51 | 39 / 47 |
| Lambda `GetFunctionConfiguration` | 30 | 117 / 170 | 107 / 156 |
| STS `GetCallerIdentity` | 30 | 29 / 35 | 28 / 33 |
