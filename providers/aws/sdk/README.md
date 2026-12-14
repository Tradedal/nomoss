# @nomoss/aws-sdk

<p align="center"><img src="https://raw.githubusercontent.com/Tradedal/nomoss/v0.0.7/media/nomoss-logo.png" alt="Nomoss" width="168" align="middle"></p>

`@nomoss/aws-sdk` is an experimental TypeScript SDK for [AWS](https://docs.aws.amazon.com/). The service clients validate requests and decode responses against AWS Smithy models. Use the [AWS stack provider](https://github.com/Tradedal/nomoss/tree/v0.0.12/providers/aws#readme) to declare and manage infrastructure.

## Support

See [shared SDK features and wire protocols](https://github.com/Tradedal/nomoss/blob/v0.0.12/docs/application/aws-sdk-feature-support.md) and [service client coverage](https://github.com/Tradedal/nomoss/blob/v0.0.12/docs/application/aws-sdk-client-coverage.md).

## Operation tracing

Generated clients run through Nomoss's Effect services directly. When the application provides an Effect tracer, an AWS operation appears under the span that called it. The trace shows which attempt failed, how long the retry waited, and where time went between request preparation and response decoding. Credential resolution, signing, and HTTP use the same Effect trace. The client makes those calls directly, so tracing needs no separate AWS SDK instrumentation.

For a streaming read such as `GetObject`, keep the call and body consumption in the same Effect scope. Put the parent span around both if you need to time the transfer through the last byte. The [tracing guide](https://github.com/Tradedal/nomoss/blob/v0.0.12/docs/application/tracing.md) explains how to export those spans to an OTLP collector.

## Bundle size and startup

The December 13, 2026 benchmark bundled one operation at a time from the published Nomoss SDK `0.0.12` and AWS SDK v3 `3.1187.0` with esbuild `0.27.7`. It used Fetch and environment credentials for Nomoss and the default service client configuration for AWS SDK v3. Startup counts the minified JavaScript reached by static imports. Deployment also counts modules that can load on demand.

| Operation | Nomoss startup / deployment (KiB) | AWS SDK v3 startup / deployment (KiB) |
| --- | ---: | ---: |
| S3 `HeadObject` | 351 / 372 | 312 / 401 |
| Lambda `GetFunctionConfiguration` | 306 / 326 | 254 / 346 |
| STS `GetCallerIdentity` | 303 / 318 | 193 / 295 |

Nomoss has more startup code in all three builds. Its deployment bundles are smaller for S3 and Lambda and larger for STS.

Use Effect's public module imports, such as `effect/Effect` and `effect/Schema`, when building a standalone client. With esbuild, selecting a namespace from the `effect` package root can keep its unused exports in the bundle. The SDK and the benchmark applications use the module imports so the bundler can keep only the functions they call.

For deployments that use environment credentials, import the Fetch Layer from the SDK. A Node application that reads shared profiles or discovers workload credentials can add [AWS credentials](https://github.com/Tradedal/nomoss/tree/v0.0.12/providers/aws/sdk/credentials#readme).

## Live request latency

On December 13, 2026, Nomoss `0.0.12` and AWS SDK v3 `3.1187.0` read the same AWS resources in `us-east-1` with one shared credential session. The benchmark alternated SDK order after warmup. The timings include client work and the network round trip.

| Operation | Timed pairs | Nomoss median / p95 (ms) | AWS SDK v3 median / p95 (ms) |
| --- | ---: | ---: | ---: |
| S3 `HeadObject` | 90 | 42 / 51 | 39 / 47 |
| Lambda `GetFunctionConfiguration` | 30 | 117 / 170 | 107 / 156 |
| STS `GetCallerIdentity` | 30 | 29 / 35 | 28 / 33 |

## Browser support

For a browser application, provide a temporary credential source to `awsClientFetchLayer` from `@nomoss/aws-sdk`. The S3 `HeadObject` integration test builds that configuration for a browser and checks that the client returns metadata for a signed request. Configure the bucket's CORS rules for the application's origin.

The SDK uses the same CRC32 calculation in both runtimes.

## Install

Use Node.js 24 or later. The SDK runs compiled JavaScript. TypeScript uses the generated schemas to infer request and response types.

```sh
npm install @nomoss/aws-sdk effect@4.2.1
```

## Configure

Set `AWS_REGION`, `AWS_ACCESS_KEY_ID`, and `AWS_SECRET_ACCESS_KEY` through the application's environment. Include `AWS_SESSION_TOKEN` when the keys belong to a temporary session.

## Examples

The example calls `GetCallerIdentity` on AWS Security Token Service (STS) and returns the caller's ARN. The call is read only.

### Use with Effect

Save this as `whoami.mts`. The example provides `awsClientFetchLayerFromEnvironment` to supply the client's AWS settings, credentials, and HTTP transport. TypeScript checks that the program supplies those dependencies. Use `yield* whoami` to get the ARN inside another Effect program.

```ts
import { awsClientFetchLayerFromEnvironment } from "@nomoss/aws-sdk";
import { makeSTSClient } from "@nomoss/aws-sdk/sts";
import * as Effect from "effect/Effect";

export const whoami = Effect.gen(function* () {
  const sts = yield* makeSTSClient;
  const identity = yield* sts.getCallerIdentity({});

  return identity.Arn;
}).pipe(Effect.provide(awsClientFetchLayerFromEnvironment));
```

### Use from TypeScript

Save this as `run-whoami.mts` beside `whoami.mts`. The script prints the ARN on success. On failure it prints the error and exits with status 1.

```ts
import * as Effect from "effect/Effect";
import { whoami } from "./whoami.mts";

try {
  console.log(await Effect.runPromise(whoami));
} catch (error) {
  console.error(error);
  process.exitCode = 1;
}
```

```sh
node run-whoami.mts
```

## Service imports

`@nomoss/aws-sdk/s3` exports factories for individual operations. For example, `yield* makeHeadObject()` obtains a callable that reads an object's metadata using the current AWS client settings. Keep that callable for subsequent requests. Use `makeS3Client` when you need the full client, including paginators.

When you only need to check which AWS identity is signing requests, import `makeGetCallerIdentity` from `@nomoss/aws-sdk/sts`. Bind it once with `yield* makeGetCallerIdentity()` and call the result with `{}` to read the account, ARN, and user ID.

`@nomoss/aws-sdk/sqs` exports `makeSQSClient` and the types for its queue operations. Import other service clients from their own paths in the same package. Provide `awsClientFetchLayerFromEnvironment` once to share AWS configuration across the clients in one Effect program.

Import the default credentials Layer from `@nomoss/aws-credentials`. For custom AWS settings or a custom credential provider, use `@nomoss/aws-sdk-core/config`. Shared types such as ARNs and service errors come from `@nomoss/aws-sdk-core/model`.

For Kinesis `SubscribeToShard`, supply `awsClientNodeHttp2Layer` from `@nomoss/aws-http-node/http2` and a credential provider. The owning Effect scope closes the HTTP/1 and HTTP/2 connections.

When a Node workload receives its region and credentials through `AWS_REGION`, `AWS_ACCESS_KEY_ID`, and `AWS_SECRET_ACCESS_KEY`, provide `awsClientNodeLayerFromEnvironment` from `@nomoss/aws-http-node`. It also reads `AWS_SESSION_TOKEN` for temporary credentials. Use the default credentials layer when the workload needs profile discovery or metadata credentials.

If the application already obtains signing credentials, pass its provider Layer to `awsClientNodeLayerWithCredentialProvider` from `@nomoss/aws-http-node`. The provider supplies the current session whenever the client signs a request. Request settings still come from the environment, and the bundle only needs the provider code the application imports.

The [AWS client generation guide](https://github.com/Tradedal/nomoss/blob/v0.0.12/docs/application/generation-architecture.md#api-clients) explains how Smithy models define the client schemas and operation bindings.

## Services behind an AWS call

Service clients call [AwsClient](https://github.com/Tradedal/nomoss/blob/v0.0.12/providers/aws/sdk/client-core/awsClient.ts) to encode requests and decode results according to the operation model. The transport resolves the service URL and signs each attempt. The retry policy uses the decoded AWS error to decide whether to send the request again.

Query operations supply their form and XML codecs, and REST XML operations supply an error reader that matches the service's modeled envelope. The SDK installs the protocol libraries required by its catalog.

<!-- BEGIN GENERATED EFFECT LAYER DIAGRAM -->

```mermaid
---
config:
  layout: elk
---
flowchart LR
  0("AwsHttpTransport<br/>Route requests and run attempts")
  1["AwsClientConfig<br/>Resolve settings and credentials"]
  2["AwsCredentialProvider<br/>Supply credentials for signing"]
  3["HttpClient<br/>Send HTTP requests"]
  4["AwsRequestSigner<br/>Sign requests with SigV4"]
  5["AwsResponseDecoder<br/>Decode AWS errors"]
  6["AwsRetryPolicy<br/>Decide when to retry"]
  1 --> 2
  0 --> 1
  0 --> 3
  0 --> 4
  0 --> 5
  0 --> 6
```

<!-- END GENERATED EFFECT LAYER DIAGRAM -->

## How the Node credential package chooses credentials and a region

An explicit `AWS_PROFILE` takes precedence over environment credentials. With automatic profile selection, the SDK checks for both `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY` first. It uses `AWS_SESSION_TOKEN` with those keys when present. The `default` profile supplies credentials when either key is missing. `AWS_REGION` takes precedence over the region in the selected profile.

A profile with `role_arn` can get source credentials from a `source_profile` or set `credential_source` to `Environment`, `EcsContainer`, or `Ec2InstanceMetadata`. The SDK uses the source credentials to assume the role through STS. Clients in the same runtime share the role session and renew it when they need fresh credentials. Run the [identity probe](https://github.com/Tradedal/nomoss/blob/v0.0.12/examples/aws/README.md) from a Nomoss checkout to check which principal signs requests.

### Local sign-in and credential helpers

`aws login` sets `login_session` on the profile. The SDK reads that session from `~/.aws/login/cache`. Set `AWS_LOGIN_CACHE_DIRECTORY` to use another cache directory. As credentials approach expiration, the SDK refreshes them through AWS Sign-In and saves the new refresh token. An unavailable session produces an error that names the profile to sign in to again.

Set `credential_process` to a trusted command that emits [Version 1 credential JSON](https://docs.aws.amazon.com/sdkref/latest/guide/feature-process-credentials.html#valid-output-from-the-credentials-program). The SDK runs the command in a shell and signs requests with the credentials it returns. An expiration time in the output tells the SDK when to run the command again for fresh credentials.

### Workload credentials

With automatic profile selection, the SDK tries workload credentials after it has checked the environment keys and the default profile. It checks for a web identity token file first, then a container credential URL, then EC2 instance metadata. A failure from a configured source ends the lookup and reports the error. Set `AWS_EC2_METADATA_DISABLED=true` to disable instance metadata requests.

A web identity workload supplies `AWS_WEB_IDENTITY_TOKEN_FILE`, `AWS_ROLE_ARN`, and optionally `AWS_ROLE_SESSION_NAME`. A shared profile can instead specify `web_identity_token_file`, `role_arn`, and optionally `role_session_name`. The SDK reads the file again each time it exchanges the token for a new STS session.

On ECS or EKS, `AWS_CONTAINER_CREDENTIALS_RELATIVE_URI` takes precedence over `AWS_CONTAINER_CREDENTIALS_FULL_URI`. For an agent that requires an authorization token, set `AWS_CONTAINER_AUTHORIZATION_TOKEN_FILE` to have the SDK read the token on each request, or supply `AWS_CONTAINER_AUTHORIZATION_TOKEN` directly. A full URL can use HTTPS. Plain HTTP is limited to loopback and AWS container credential addresses.

On EC2, the SDK obtains an IMDSv2 token before it reads the instance role and its credentials. Set `AWS_EC2_METADATA_SERVICE_ENDPOINT_MODE=IPv6` to use the IPv6 metadata address.

In a Lambda handler, leave `AWS_PROFILE` unset to use the function's execution role. [Lambda sets the region and temporary credentials in the environment](https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-runtime), so the same Layer can sign requests with the execution role credentials.

## License

[MIT](LICENSE)
