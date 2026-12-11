# @nomoss/aws

<p align="center"><strong>Rolling infra gathers</strong> <img src="https://raw.githubusercontent.com/Tradedal/nomoss/v0.0.7/media/nomoss-logo.png" alt="Nomoss" width="168" align="middle"></p>

**Status:** Experimental

`@nomoss/aws` contains the [AWS](https://docs.aws.amazon.com/) SDK and the Nomoss stack provider. Use imports such as `@nomoss/aws/sts` to call the API directly. Import `@nomoss/aws/provider` and declarations from `@nomoss/aws/resources/<service>/<resource>` when you deploy a stack. The [SDK guide](sdk/README.md) shows how to use AWS clients without the stack engine.

## SDK size and latency

Nomoss uses AWS service models to generate typed operations. The SDK rejects invalid inputs before it sends a request and checks successful responses against their schemas before it returns data. These checks add work to each call, and Nomoss aims to keep that cost low. The generator shares repeated schema definitions and lets bundlers discard declarations for operations an application never imports. The goal is for an application to load as little code at startup as it would with AWS SDK v3, or less.

The [bundle benchmark](https://github.com/Tradedal/nomoss/blob/dev/docs/development/testing.md#compare-sdk-speed-on-aws) builds one operation at a time with the same esbuild settings for both SDKs. Startup size counts the minified Node.js code that static imports load. Deployment size also counts code the SDK can load on demand, such as credential providers. Both builds include default credential discovery.

| Operation | Nomoss startup (KiB) | AWS SDK v3 startup (KiB) | Nomoss deployment (KiB) | AWS SDK v3 deployment (KiB) |
| --- | ---: | ---: | ---: | ---: |
| S3 `HeadObject` | 323.5 | 311.8 | 462.8 | 400.5 |
| Lambda `GetFunctionConfiguration` | 262.9 | 253.5 | 424.3 | 346.1 |
| STS `GetCallerIdentity` | 251.8 | 192.7 | 411.8 | 295.0 |

Nomoss loaded about 4% more code at startup for S3 and Lambda and 31% more for STS. All three Nomoss deployment bundles were larger.

The live benchmark used the same AWS resources and credential session in `us-east-1`. It alternated which SDK went first across 30 request pairs per operation after warmup.

| Operation | Nomoss median / p95 (ms) | AWS SDK v3 median / p95 (ms) |
| --- | ---: | ---: |
| S3 `HeadObject` | 40.99 / 49.64 | 39.53 / 56.59 |
| Lambda `GetFunctionConfiguration` | 112.46 / 157.53 | 115.15 / 164.28 |
| STS `GetCallerIdentity` | 30.34 / 44.42 | 27.71 / 34.21 |

Median latency differed by less than 3 ms for each operation. Nomoss had a lower p95 for S3 and Lambda and a higher p95 for STS. These figures include the AWS network round trip and all client work. They measure the cost of the full call; a separate benchmark would be needed to measure validation alone.

## Support

Nomoss can deploy, update, and remove supported resources such as VPCs, subnets, IAM roles, S3 buckets, and Lambda functions. Some AWS types have a generated declaration but no management policy. Use the [resource coverage guide](../../docs/application/aws-resource-coverage.md) to check which types have a lifecycle and which operations have run against AWS.

## Install

Use Node.js 24 or later. Install both packages for a stack, or install `@nomoss/aws` and Effect for direct API calls.

```sh
npm install nomoss@dev @nomoss/aws@dev effect@4.1.7
```

## Configure

Set `AWS_PROFILE` to a shared profile and `AWS_REGION` to your target region. If the profile uses IAM Identity Center, first run `aws sso login --profile my-profile` with your profile name. See the [SDK credential guide](sdk/README.md#how-the-sdk-chooses-credentials-and-a-region) for other credential sources.

### Bootstrap an AWS target

Run bootstrap with credentials for the target account. In the bootstrap application, declare the resources with `awsBootstrapResources(target, { trustedRoleArn, deployPolicyArn })`. Install them with Nomoss's `withStackCommands` and provide `awsBootstrapStackRuntimeLayer(target)` alongside the application's state Layer. Review the stack with `diff --detailed`, then use `create` for a new bootstrap or `update` to resume a partial deployment. Both roles trust the supplied IAM role. The deploy role uses the supplied managed policy, and the lookup role uses AWS `ReadOnlyAccess` with an explicit denial of KMS decryption. Preserve the existing stack name and state when switching an already deployed bootstrap to this declaration.

### Run a stack on a bootstrapped target

Pass `withAwsStackCommands` a stack with a `target` containing its AWS partition, account, and region. Supply the application's state Layer with `Command.provide`. The current profile supplies the source credentials for STS. Nomoss uses the target's lookup role for `diff`, `dependencies`, and `reconcile`, and the deploy role for `create`, `update`, and `delete`. Nomoss checks the SSM version marker as the selected role before it runs the command. A failed role assumption or version check stops the command before it reaches the resource operations. The `state` commands read the local store directly.

For a command that calls AWS directly, provide `awsDeploymentTargetLayer(target)` from `@nomoss/aws/bootstrap`. This gives the command AWS clients that use the deploy role after it checks the bootstrap version. Supply the state store separately if the command reads a saved resource identity.

## Examples

Both examples report the account and partition of the AWS principal and the region selected by your configuration. They make an STS request and leave AWS resources unchanged.

### Use with Effect

`AwsEnvironment` needs the same AWS settings and client that the stack uses. Effect checks that the program has those services before it runs. Save this as `aws-environment.mts` and use `yield* readEnvironment` inside an Effect program.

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

### Use from TypeScript

Save this as `run-aws-environment.mts` beside `aws-environment.mts` and run `node run-aws-environment.mts`. The program prints the account, partition, and region or reports the failure.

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

## Additional features

[sdk/client-core](sdk/client-core/) contains the code that signs and sends requests and decodes responses for the generated clients. [sdk/credentials](sdk/credentials/) resolves AWS profiles and obtains sessions through the generated STS, SSO, and SSO OIDC clients. Client core receives credentials through the `AwsCredentialProvider` service.

To call IAM directly with your environment or AWS CLI profile, import `makeIAMClient` from `@nomoss/aws/iam` and provide `awsClientLayerLive` from `@nomoss/aws/credentials`. Nomoss calls the same IAM client when it applies supported IAM resources.

To call AWS as an IAM role, pass the role ARN and session name in the request to `awsAssumeRoleCredentialsLayer(stsRegion, request)` from `@nomoss/aws/credentials`. Provide HTTP transport and the source principal. For environment keys or a CLI sign-in, provide `awsDefaultCredentialsLayer`. For application-managed keys, decode the source with `AwsCredentials` and map a validation failure to `AwsClientConfigurationError`. Give that acquisition function to `awsCredentialProviderLayer`. The schema, error, and provider constructor are available from `@nomoss/aws/config`.

Pass the role provider to `awsClientConfigLayerFromProvider` from `@nomoss/aws/config`, and provide that configuration and HTTP transport to `awsClientLayer`. The STS region selects where AWS issues the session. The application configures the region where it calls AWS with that session.

When a stack needs its AWS account, partition, or region, yield `AwsEnvironment` from `@nomoss/aws/provider` and call `resolve()`. The service uses STS for the account and partition and the client configuration for the region. It returns branded values that callers can pass to `formatArn`. Pass an empty region for a global IAM ARN. Use the `AwsArn` schema to validate an ARN received as text and `AwsArnFromString` to read its components. Both schemas are available from `@nomoss/aws/model`.

## Change IAM support

To add an IAM API operation, select it in the [IAM Smithy manifest](../../tools/awsServiceResources/sources/iam.json) and regenerate the [IAM client](sdk/generated/clients/iam/client.ts) using the [generation guide](../../tools/awsServiceResources/README.md#generate-aws-service-clients).

The [CloudFormation Registry manifest](../../tools/awsServiceResources/sources/resources.json) selects IAM resource declarations. It includes [groups](generated/resources/iam/group.ts) and [group memberships](generated/resources/iam/usertogroupaddition.ts), which currently have declarations only.

The [role policy](management/iam/role.ts) manages role trust, inline policies, policy attachments, and tags. The [role integration case](../../tests/aws/native/iam/role.integration.test.ts) verifies that updates retain the role's identity and that teardown removes the role from AWS and saved state.

## S3 bucket management

Use the [generated S3 bucket declaration](generated/resources/s3/bucket.ts) to set the bucket properties Nomoss manages. S3 creates buckets with ACLs disabled. To grant access through `AccessControl`, declare one ownership rule with `ObjectWriter` or `BucketOwnerPreferred`. The [bucket access service](management/s3/bucketAccess.ts) rejects a grant without that rule before any bucket write. When the app switches to `BucketOwnerEnforced`, the service withdraws any ACL grant that the app previously declared before it disables ACLs.

The [bucket policy](management/s3/bucket.ts) owns the bucket name and submits create and delete requests. It asks the [configuration service](management/s3/bucketConfiguration.ts) to prepare requests from the desired declaration and the last applied declaration. Preparation validates the requests without sending them to S3. After creation, the policy uses those same requests to configure the bucket. The returned check lets Nomoss confirm the requested settings before it saves the result.

Each configuration service owns the S3 rules for its settings. The [versioning service](management/s3/bucketVersioning.ts) enables versioning before it applies Object Lock. The [lifecycle service for bucket objects](management/s3/bucketLifecycle.ts) maps rules for expiration and storage tiers and clears those rules when the app removes its configuration. The [tag service](management/s3/bucketTags.ts) uses the bucket's ABAC setting to choose the S3 tagging API and keeps tags the app never declared.

## License

[MIT](LICENSE)
