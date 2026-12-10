# @nomoss/aws

<p align="center"><img src="https://raw.githubusercontent.com/Tradedal/nomoss/v0.0.7/media/nomoss-logo.png" alt="Nomoss" width="168" align="middle"></p>

`@nomoss/aws` is an experimental TypeScript SDK for [AWS](https://docs.aws.amazon.com/). The service clients validate requests and decode responses against AWS Smithy models. Nomoss also uses these clients to apply AWS stack changes.

## Support

The SDK signs requests with AWS Signature Version 4. Paginators follow continuation tokens to fetch the next page.

The S3 client uploads and downloads objects. Applications that need parallel multipart uploads coordinate the parts themselves. A read error after the download stream starts ends the download. The Kinesis client reads subscriptions over HTTP/2.

See [SDK feature support](https://github.com/Tradedal/nomoss/blob/dev/docs/application/aws-sdk-feature-support.md) for credentials, protocols, and transfer limits. [AWS operation coverage](https://github.com/Tradedal/nomoss/blob/dev/docs/application/aws-resource-coverage.md#foundational-sdk-inventory) describes what each client supports and which calls passed in AWS.

## Operation tracing

Generated clients run through Nomoss's Effect services directly. When the application provides an Effect tracer, an AWS operation appears under the span that called it. The trace shows which attempt failed, how long the retry waited, and where time went between request preparation and response decoding. Credential resolution, signing, and HTTP use the same Effect trace. The client makes those calls directly, so tracing needs no separate AWS SDK instrumentation.

For a streaming read such as `GetObject`, keep the call and body consumption in the same Effect scope. Put the parent span around both if you need to time the transfer through the last byte. The [tracing guide](https://github.com/Tradedal/nomoss/blob/dev/docs/application/tracing.md) explains how to export those spans to an OTLP collector.

## Bundle size and startup

The [SDK performance comparison](https://github.com/Tradedal/nomoss/tree/dev/tests/aws/performance) shows minified Node.js bundle sizes and live AWS request timings for Nomoss and AWS SDK v3. The report reads the measurements from the latest benchmark runs.

Use Effect's public module imports, such as `effect/Effect` and `effect/Schema`, when building a standalone client. With esbuild, selecting a namespace from the `effect` package root can keep its unused exports in the bundle. The SDK and the benchmark applications use the module imports so the bundler can keep only the functions they call.

For Node deployments that bundle the default credential provider, use ESM output with code splitting. Nomoss selects the credential source before loading its provider. Keep the files reachable from the application entry, including dynamically imported providers, to preserve automatic discovery. A single-file build includes all providers in one file. A workload that receives all its signing keys and request settings in environment variables can instead use `awsClientNodeLayerFromEnvironment` from `@nomoss/aws/node-http`.

## Browser support

For a browser application, provide `AwsClientConfig` from `@nomoss/aws` with temporary credentials and use Effect's `FetchHttpClient.layer`. The S3 `HeadObject` integration test builds that configuration for a browser and checks that the client returns metadata for a signed request. Configure the bucket's CORS rules for the application's origin.

The SDK uses the same CRC32 calculation in both runtimes.

## Install

Use Node.js 24 or later. The SDK includes JavaScript and TypeScript declarations.

```sh
npm install @nomoss/aws effect@4.2.1
```

## Configure

Set `AWS_PROFILE` to your shared profile and `AWS_REGION` to the AWS region. For an IAM Identity Center profile, sign in first with `aws sso login --profile my-profile`. Replace `my-profile` with your profile name.

## Examples

The example calls `GetCallerIdentity` on AWS Security Token Service (STS) and returns the caller's ARN. The call is read only.

### Use with Effect

Save this as `whoami.mts`. The example provides `awsClientLayerLive` to supply the client's AWS settings, credentials, and HTTP transport. TypeScript checks that the program supplies those dependencies. Use `yield* whoami` to get the ARN inside another Effect program.

```ts
import { awsClientLayerLive } from "@nomoss/aws/credentials";
import { makeSTSClient } from "@nomoss/aws/sts";
import * as Effect from "effect/Effect";

export const whoami = Effect.gen(function* () {
  const sts = yield* makeSTSClient;
  const identity = yield* sts.getCallerIdentity({});

  return identity.Arn;
}).pipe(Effect.provide(awsClientLayerLive));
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
AWS_PROFILE=my-profile AWS_REGION=us-east-1 node run-whoami.mts
```

## Service imports

`@nomoss/aws/s3` exports factories for individual operations. For example, `yield* makeHeadObject()` obtains a callable that reads an object's metadata using the current AWS client settings. Keep that callable for subsequent requests. Use `makeS3Client` when you need the full client, including paginators.

When you only need to check which AWS identity is signing requests, import `makeGetCallerIdentity` from `@nomoss/aws/sts`. Bind it once with `yield* makeGetCallerIdentity()` and call the result with `{}` to read the account, ARN, and user ID.

`@nomoss/aws/sqs` exports `makeSQSClient` and the types for its queue operations. Import other service clients from their own paths in the same package. Provide `awsClientLayerLive` once to share AWS configuration across the clients in one Effect program.

Import the default credentials Layer from `@nomoss/aws/credentials`. For custom AWS settings or a custom credential provider, use `@nomoss/aws/config`. Shared types such as ARNs and service errors come from `@nomoss/aws/model`.

The default Node layer uses HTTP/1 for calls such as S3, Lambda, and STS. If your program calls Kinesis `SubscribeToShard`, provide `awsClientNodeHttp2Layer` from `@nomoss/aws/node-http2` in place of `awsClientLayerLive`. The HTTP/2 layer also serves HTTP/1 operations, so the program can share one client and credential session. Both layers support shared profiles and IAM Identity Center.

When a Node workload receives its region and credentials through `AWS_REGION`, `AWS_ACCESS_KEY_ID`, and `AWS_SECRET_ACCESS_KEY`, provide `awsClientNodeLayerFromEnvironment` from `@nomoss/aws/node-http`. It also reads `AWS_SESSION_TOKEN` for temporary credentials. Use the default credentials layer when the workload needs profile discovery or metadata credentials.

If the application already obtains signing credentials, pass its provider Layer to `awsClientNodeLayerWithCredentialProvider` from `@nomoss/aws/node-http`. The provider supplies the current session whenever the client signs a request. Request settings still come from the environment, and the bundle only needs the provider code the application imports.

The [AWS client generation guide](https://github.com/Tradedal/nomoss/blob/dev/docs/application/generation-architecture.md#api-clients) explains how Smithy models define the client schemas and operation bindings.

## Services behind an AWS call

Service clients call [AwsClient](https://github.com/Tradedal/nomoss/blob/dev/providers/aws/sdk/client-core/awsClient.ts) to encode requests and decode results according to the operation model. The transport resolves the service URL and signs each attempt. The retry policy uses the decoded AWS error to decide whether to send the request again.

Query operations supply their form and XML codecs, and REST XML operations supply an error reader that matches the service's modeled envelope. A client that imports only JSON operations and uses environment credentials can omit the XML parser. The default credential layer still uses AWS Query for STS role exchange.

<!-- BEGIN GENERATED EFFECT LAYER DIAGRAM -->

```mermaid
---
config:
  layout: elk
---
flowchart LR
  0("AwsClient<br/>Run generated operations")
  1["AwsHttpTransport<br/>Route requests and run attempts"]
  2["AwsRequestSigner<br/>Sign requests with SigV4"]
  3["AwsClientConfig<br/>Resolve settings and credentials"]
  4["AwsCredentialProvider<br/>Supply credentials for signing"]
  5["HttpClient<br/>Send HTTP requests"]
  6["AwsResponseDecoder<br/>Decode AWS errors"]
  7["AwsRetryPolicy<br/>Decide when to retry"]
  1 --> 2
  3 --> 4
  1 --> 3
  1 --> 5
  1 --> 6
  1 --> 7
  0 --> 1
```

<!-- END GENERATED EFFECT LAYER DIAGRAM -->

## How the SDK chooses credentials and a region

An explicit `AWS_PROFILE` takes precedence over environment credentials. With automatic profile selection, the SDK checks for both `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY` first. It uses `AWS_SESSION_TOKEN` with those keys when present. The `default` profile supplies credentials when either key is missing. `AWS_REGION` takes precedence over the region in the selected profile.

A profile with `role_arn` can get source credentials from a `source_profile` or set `credential_source` to `Environment`, `EcsContainer`, or `Ec2InstanceMetadata`. The SDK uses the source credentials to assume the role through STS. Clients in the same runtime share the role session and renew it when they need fresh credentials. Run the [identity probe](https://github.com/Tradedal/nomoss/blob/dev/examples/aws/README.md) from a Nomoss checkout to check which principal signs requests.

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
