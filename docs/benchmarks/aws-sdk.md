# AWS SDK bundle size and request latency

The [December 13, 2026 benchmarks](../development/testing.md#aws-sdk-performance-benchmarks) compared Nomoss SDK `0.0.12` with AWS SDK for JavaScript v3 `3.1187.0` to measure how the choice of SDK affects deployment size, the amount of JavaScript an application loads at startup and the time it takes to receive a response from AWS. Each build used one service operation.

## Bundle size and startup

AWS SDK v3 loaded less JavaScript at startup in all three builds. The total deployment size varied by operation because it also includes modules that load on demand. Nomoss shipped 29 KiB less for S3 and 20 KiB less for Lambda. AWS SDK v3 shipped 23 KiB less for STS.

The bundle test used Fetch and environment credentials for Nomoss and the default service client for AWS SDK v3.

esbuild `0.27.7` produced a minified ES module per operation. Startup size includes static imports. Deployment size also includes modules loaded on demand. All sizes are in KiB.

| Operation | Nomoss startup | AWS SDK v3 startup | Nomoss deployment | AWS SDK v3 deployment |
| --- | ---: | ---: | ---: | ---: |
| S3 `HeadObject` | 351 | 312 | 372 | 401 |
| Lambda `GetFunctionConfiguration` | 306 | 254 | 326 | 346 |
| STS `GetCallerIdentity` | 303 | 193 | 318 | 295 |

## Live request latency

AWS SDK for JavaScript v3 had lower median response times in all three workloads. The difference was 1 ms for STS, 3 ms for S3 and 10 ms for Lambda.

The latency benchmark paired requests to each resource in `us-east-1` under one credential session. After warmup, the clients alternated which went first. The median and 95th percentile (p95) include the network round trip and the time AWS took to process each request.

| Operation | Timed pairs | Nomoss median / p95 (ms) | AWS SDK v3 median / p95 (ms) |
| --- | ---: | ---: | ---: |
| S3 `HeadObject` | 90 | 42 / 51 | 39 / 47 |
| Lambda `GetFunctionConfiguration` | 30 | 117 / 170 | 107 / 156 |
| STS `GetCallerIdentity` | 30 | 29 / 35 | 28 / 33 |
