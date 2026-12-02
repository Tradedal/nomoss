# @nomoss/aws

<p align="center"><strong>Rolling infra gathers</strong> <img src="https://raw.githubusercontent.com/Tradedal/nomoss/v0.0.7/media/nomoss-logo.png" alt="Nomoss" width="168" align="middle"></p>

**Status:** Experimental

`@nomoss/aws` is a TypeScript SDK for [AWS](https://docs.aws.amazon.com/). Its 59 clients use AWS Smithy models to validate requests and decode responses. Nomoss uses the same clients when it applies changes to an AWS stack.

## Support

The SDK signs requests with AWS Signature Version 4 and follows continuation tokens for operations that expose paginators. It can upload and download S3 objects and read Kinesis subscriptions over HTTP/2. S3 transfers have limits: the SDK leaves parallel multipart uploads to the application, and a download stops if a read fails after the stream starts. See [SDK feature support](https://github.com/Tradedal/nomoss/blob/dev/docs/application/aws-sdk-feature-support.md) for credentials, protocols, and other limits, and [AWS operation coverage](https://github.com/Tradedal/nomoss/blob/dev/docs/application/aws-resource-coverage.md#foundational-sdk-inventory) for available operations and live checks.

## Install

Use Node.js 24 or later. The SDK includes JavaScript and TypeScript declarations.

```sh
npm install @nomoss/aws effect@4.1.7
```

## Configure

To run the example with a shared AWS profile, set `AWS_PROFILE` to your profile name and `AWS_REGION` to the region you want to use. If the profile uses IAM Identity Center, first run `aws sso login --profile my-profile` with your profile name.

## Examples

Both examples call AWS Security Token Service (STS) to identify the principal that signed the request. They return its ARN and leave AWS resources unchanged.

### Use with Effect

Provide `awsClientLayerLive` to supply AWS settings, credentials, and HTTP transport. TypeScript checks that the client has these dependencies, and you can share the Layer across calls in one Effect program. Save this as `whoami.mts` and use `yield* whoami` inside that program.

```ts
import { awsClientLayerLive } from "@nomoss/aws/credentials";
import { makeSTSClient } from "@nomoss/aws/sts";
import { Effect } from "effect";

export const whoami = Effect.gen(function* () {
  const sts = yield* makeSTSClient;
  const identity = yield* sts.getCallerIdentity({});

  return identity.Arn;
}).pipe(Effect.provide(awsClientLayerLive));
```

### Use from TypeScript

Save this as `run-whoami.mts` beside `whoami.mts`. It prints the ARN or reports the failure if the request cannot complete.

```ts
import { Effect } from "effect";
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

## Additional features

For another AWS service, import its client from the same package. For example, `@nomoss/aws/sqs` exports `makeSQSClient` and the types for its queue operations. Provide `awsClientLayerLive` once to share the same AWS configuration across clients in the program.

Use the service imports and `@nomoss/aws/credentials` for ordinary AWS calls. Use `@nomoss/aws/config` to supply your own AWS settings or credential provider, and `@nomoss/aws/model` for shared AWS types such as ARNs and service errors.

The [AWS client generation pipeline](https://github.com/Tradedal/nomoss/blob/dev/docs/application/generation-architecture.md#api-clients) explains how Nomoss turns Smithy models into the schemas and operation bindings used by these clients.

## Services behind an AWS call

Generated clients share [AwsClient](https://github.com/Tradedal/nomoss/blob/dev/providers/aws/sdk/client-core/awsClient.ts), which uses the operation model to encode the request and decode the result. The transport resolves the service URL and signs each attempt. When AWS rejects a request, the transport decodes the error before the retry policy decides whether to send it again.

<!-- BEGIN GENERATED EFFECT LAYER DIAGRAM -->

```mermaid
---
config:
  layout: elk
---
flowchart LR
  0("AwsClient<br/>Run generated operations")
  1["AwsQueryCodec<br/>Encode and decode AWS Query"]
  2["AwsHttpTransport<br/>Route requests and run attempts"]
  3["AwsClientConfig<br/>Resolve settings and credentials"]
  4["AwsCredentialProvider<br/>Supply credentials for signing"]
  5["AwsRequestSigner<br/>Sign requests with SigV4"]
  6["HttpClient<br/>Send HTTP requests"]
  7["AwsResponseDecoder<br/>Decode AWS errors"]
  8["AwsRetryPolicy<br/>Decide when to retry"]
  9["AwsEventStream<br/>Read AWS event frames"]
  0 --> 1
  3 --> 4
  2 --> 3
  2 --> 5
  2 --> 6
  2 --> 7
  2 --> 8
  0 --> 2
  9 --> 7
  0 --> 9
```

<!-- END GENERATED EFFECT LAYER DIAGRAM -->

## How the SDK chooses credentials and a region

With `AWS_PROFILE` set, the Layer uses that profile for credentials even when access keys are present in the environment. If `AWS_PROFILE` is unset, it looks for `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY`, along with `AWS_SESSION_TOKEN` when present. If either key is missing, it reads the `default` profile. The region comes from `AWS_REGION` when set and otherwise from the named or default profile.

A profile with `role_arn` can name a `source_profile` or set `credential_source` to `Environment`, `EcsContainer`, or `Ec2InstanceMetadata`. The SDK uses the source credentials to call STS, then signs application requests with the returned role credentials. Clients in the same runtime share the session and renew it when a request needs fresh credentials. Use the [identity probe](https://github.com/Tradedal/nomoss/blob/dev/examples/aws/README.md) from a Nomoss checkout to check which principal signs requests.

### Local sign-in and credential helpers

A profile created by `aws login` sets `login_session`. The SDK reads the CLI session from `~/.aws/login/cache`, or from the directory set by `AWS_LOGIN_CACHE_DIRECTORY`. It contacts AWS Sign-In when credentials are close to expiration and saves the new refresh token. If the session is unavailable, the error names the profile that needs a new sign-in.

A profile can set `credential_process` to a trusted command that emits [Version 1 credential JSON](https://docs.aws.amazon.com/sdkref/latest/guide/feature-process-credentials.html#valid-output-from-the-credentials-program). The SDK runs that command in a shell and uses its output to sign requests. If the output includes an expiration, the SDK runs the helper again when it needs fresh credentials.

### Workload credentials

When the application leaves profile selection unset and supplies neither environment keys nor credentials in the default profile, the SDK looks for a web identity token file, then a container credential URL. It uses EC2 instance metadata when neither is configured. If a configured source fails, the SDK reports that failure. Set `AWS_EC2_METADATA_DISABLED=true` to prevent instance metadata requests.

A web identity workload supplies `AWS_WEB_IDENTITY_TOKEN_FILE`, `AWS_ROLE_ARN`, and optionally `AWS_ROLE_SESSION_NAME`. A shared profile can instead specify `web_identity_token_file`, `role_arn`, and optionally `role_session_name`. The SDK reads the file again each time it exchanges the token for a new STS session.

On ECS or EKS, the SDK uses `AWS_CONTAINER_CREDENTIALS_RELATIVE_URI` when present and otherwise uses `AWS_CONTAINER_CREDENTIALS_FULL_URI`. The agent can require an authorization token. Set `AWS_CONTAINER_AUTHORIZATION_TOKEN_FILE` to read the current token on each request, or supply `AWS_CONTAINER_AUTHORIZATION_TOKEN` directly. A full URL can use HTTPS. HTTP is allowed on loopback and on AWS container credential addresses.

On EC2, the SDK obtains an IMDSv2 token before it reads the instance role and its credentials. Set `AWS_EC2_METADATA_SERVICE_ENDPOINT_MODE=IPv6` to use the IPv6 metadata address.

In a Lambda handler, leave `AWS_PROFILE` unset to use the function's execution role. [Lambda sets the region and temporary credentials in the environment](https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-runtime), so the same Layer can sign requests with the execution role credentials.

## License

[MIT](LICENSE)
