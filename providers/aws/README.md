# @nomoss/aws

<p align="center"><strong>Rolling infra gathers</strong> <img src="https://raw.githubusercontent.com/Tradedal/nomoss/v0.0.7/media/nomoss-logo.png" alt="Nomoss" width="168" align="middle"></p>

**Status:** Experimental

`@nomoss/aws` is a TypeScript SDK for AWS. Import the service you need, such as `@nomoss/aws/s3` for S3 or `@nomoss/aws/sts` for Security Token Service. The SDK uses Effect to validate inputs and decode responses. The [SDK guide](sdk/README.md) covers service imports, credentials, and browser use.

Nomoss uses the same SDK to apply AWS stack changes. When a stack needs a new SQS queue, for example, Nomoss calls `CreateQueue` through the `@nomoss/aws/sqs` client.

## Install

For Node.js applications, use Node.js 24 or later.

```sh
npm install @nomoss/aws effect@4.2.1
```

## Connect to AWS

Set `AWS_PROFILE` to your AWS CLI profile and `AWS_REGION` to the region you want to use. If the profile uses IAM Identity Center, run `aws sso login --profile my-profile` with your profile name first. The [SDK credential guide](sdk/README.md#how-the-sdk-chooses-credentials-and-a-region) covers other ways to supply credentials.

### Check your AWS identity

This example calls `GetCallerIdentity` and prints the ARN of the principal that signed the request. Save it as `whoami.mts` and run `node whoami.mts` with the profile and region you set above.

```ts
import { awsClientLayerLive } from "@nomoss/aws/credentials";
import { makeSTSClient } from "@nomoss/aws/sts";
import * as Effect from "effect/Effect";

const whoami = Effect.gen(function* () {
  const sts = yield* makeSTSClient;
  const identity = yield* sts.getCallerIdentity({});
  return identity.Arn;
}).pipe(Effect.provide(awsClientLayerLive));

console.log(await Effect.runPromise(whoami));
```

## SDK size and latency

Nomoss uses AWS service models to generate typed operations. The SDK rejects invalid inputs before it sends a request and checks successful responses against their schemas before it returns data. These checks add work to each call, and Nomoss aims to keep that cost low. The generator shares repeated schema definitions and lets bundlers discard declarations for operations an application never imports. The goal is for an application to load as little code at startup as it would with AWS SDK v3, or less.

The [bundle benchmark](https://github.com/Tradedal/nomoss/blob/dev/docs/development/testing.md#compare-sdk-speed-on-aws) bundles the imports for one operation per SDK with the same esbuild settings. Startup size counts the minified Node.js code that static imports load. Deployment size also counts code the SDK can load on demand, such as credential providers. Both builds include default credential discovery.

| Operation | Nomoss startup (KiB) | AWS SDK v3 startup (KiB) | Nomoss deployment (KiB) | AWS SDK v3 deployment (KiB) |
| --- | ---: | ---: | ---: | ---: |
| S3 `HeadObject` | 323 | 312 | 463 | 400 |
| Lambda `GetFunctionConfiguration` | 263 | 253 | 424 | 346 |
| STS `GetCallerIdentity` | 252 | 193 | 412 | 295 |

Nomoss loaded about 4% more code at startup for S3 and Lambda and 31% more for STS. All three Nomoss deployment bundles were larger.

The live benchmark used the same AWS resources and credential session in `us-east-1`. It alternated which SDK went first across 30 request pairs per operation after warmup.

| Operation | Nomoss median / p95 (ms) | AWS SDK v3 median / p95 (ms) |
| --- | ---: | ---: |
| S3 `HeadObject` | 48 / 60 | 45 / 55 |
| Lambda `GetFunctionConfiguration` | 120 / 182 | 111 / 161 |
| STS `GetCallerIdentity` | 33 / 39 | 30 / 35 |

Nomoss's median latency was about 3 ms higher for S3 and STS and 9 ms higher for Lambda. Nomoss also had a higher p95 for all three operations in this run. These figures cover all client work and the AWS network round trip. A separate benchmark would isolate validation cost.

## License

[MIT](LICENSE)
