# @nomoss/aws

<p align="center"><strong>Rolling infra gathers</strong> <img src="https://raw.githubusercontent.com/Tradedal/nomoss/v0.0.7/media/nomoss-logo.png" alt="Nomoss" width="168" align="middle"></p>

**Status:** Experimental

`@nomoss/aws` provides a TypeScript SDK and lets Nomoss stacks manage AWS resources. To call AWS directly from an Effect application, follow the [SDK guide](sdk/README.md). To deploy resources such as VPCs, IAM roles, S3 buckets, or Lambda functions, use the stack provider.

Check the [AWS resource coverage guide](../../docs/application/aws-resource-coverage.md#resources-a-stack-can-manage) before you choose a resource. Nomoss generates TypeScript declarations for more resource types than a stack can deploy. The guide lists the types a stack can create, update, and delete.

## Install

Use Node.js 24 or later. For a Nomoss stack, install:

```sh
npm install nomoss@dev @nomoss/aws@dev effect@4.2.1
```

## Connect to AWS

Set `AWS_PROFILE` to your AWS CLI profile and `AWS_REGION` to the region you want to use. If the profile uses IAM Identity Center, run `aws sso login --profile my-profile` with your profile name first. The [SDK credential guide](sdk/README.md#how-the-sdk-chooses-credentials-and-a-region) covers other ways to supply credentials.

### Check your AWS identity

Use this probe to check which account and partition your credentials belong to and which region you configured. It calls AWS Security Token Service (STS) and leaves resources unchanged. Save the Effect as `aws-environment.mts`.

```ts
import { awsClientConfigurationLayerLive } from "@nomoss/aws/credentials";
import { Effect, Layer } from "effect";
import { AwsEnvironment, AwsProviderLive } from "@nomoss/aws/provider";

const providerLayer = AwsProviderLive.pipe(
  Layer.provide(awsClientConfigurationLayerLive),
);

export const readEnvironment = Effect.gen(function* () {
  const aws = yield* AwsEnvironment;
  const { account, partition, region } = yield* aws.resolve();
  return { account, partition, region };
}).pipe(Effect.provide(providerLayer));
```

Save this runner as `run-aws-environment.mts` next to the first file, then run `node run-aws-environment.mts`.

```ts
import { Effect } from "effect";
import { readEnvironment } from "./aws-environment.mts";

try {
  console.log(await Effect.runPromise(readEnvironment));
} catch (error) {
  console.error(error);
  process.exitCode = 1;
}
```

## Deploy a stack

Before the first deployment to an AWS account and region, create the lookup and deploy roles that Nomoss will assume there. In the bootstrap stack, call `awsBootstrapResources(target, { trustedRoleArn, deployPolicyArn })` from `@nomoss/aws/provider`. The trusted role is the principal that will run your stack commands. The managed policy sets what the deploy role can change.

Run the bootstrap stack with `withStackCommands`, `awsBootstrapStackRuntimeLayer(target)`, and your state Layer. Use credentials for the target account. Review the plan with `diff --detailed`, then use `create` for a new bootstrap or `update` to resume a partial deployment. Keep the existing stack name and state when you adopt these declarations for an account you already bootstrapped.

For an application stack, import declarations from `@nomoss/aws/resources/<service>/<resource>` and pass the stack to `withAwsStackCommands` from `@nomoss/aws/provider`. Set its target partition, account, and region, and supply its state Layer with `Command.provide`. Nomoss uses the lookup role to inspect AWS and the deploy role to change resources. It checks the bootstrap version before it runs either kind of command.

## SDK size and latency

Nomoss uses AWS service models to generate typed operations. The SDK rejects invalid inputs before it sends a request and checks successful responses against their schemas before it returns data. These checks add work to each call, and Nomoss aims to keep that cost low. The generator shares repeated schema definitions and lets bundlers discard declarations for operations an application never imports. The goal is for an application to load as little code at startup as it would with AWS SDK v3, or less.

The [bundle benchmark](https://github.com/Tradedal/nomoss/blob/dev/docs/development/testing.md#compare-sdk-speed-on-aws) builds one operation at a time with the same esbuild settings for both SDKs. Startup size counts the minified Node.js code that static imports load. Deployment size also counts code the SDK can load on demand, such as credential providers. Both builds include default credential discovery.

| Operation | Nomoss startup (KiB) | AWS SDK v3 startup (KiB) | Nomoss deployment (KiB) | AWS SDK v3 deployment (KiB) |
| --- | ---: | ---: | ---: | ---: |
| S3 `HeadObject` | 323 | 312 | 463 | 400 |
| Lambda `GetFunctionConfiguration` | 263 | 253 | 424 | 346 |
| STS `GetCallerIdentity` | 252 | 193 | 412 | 295 |

Nomoss loaded about 4% more code at startup for S3 and Lambda and 31% more for STS. All three Nomoss deployment bundles were larger.

The live benchmark used the same AWS resources and credential session in `us-east-1`. It alternated which SDK went first across 30 request pairs per operation after warmup.

| Operation | Nomoss median / p95 (ms) | AWS SDK v3 median / p95 (ms) |
| --- | ---: | ---: |
| S3 `HeadObject` | 41 / 50 | 40 / 57 |
| Lambda `GetFunctionConfiguration` | 112 / 158 | 115 / 164 |
| STS `GetCallerIdentity` | 30 / 44 | 28 / 34 |

The two SDKs' median latencies were within 3 ms of each other for every operation. Nomoss had a lower p95 for S3 and Lambda and a higher p95 for STS. These figures include the AWS network round trip and all client work. They measure the cost of the full call; a separate benchmark would be needed to measure validation alone.

## License

[MIT](LICENSE)
