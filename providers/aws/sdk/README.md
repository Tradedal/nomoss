<p align="center"><strong>Rolling infra gathers</strong> <img src="https://raw.githubusercontent.com/Tradedal/nomoss/v0.0.6/media/nomoss-logo.svg" alt="Nomoss" width="168" align="middle"></p>

## What works

`@nomoss/aws` provides 58 clients generated from AWS Smithy models. It supports signed requests, shared AWS profiles and IAM Identity Center, pagination, S3 uploads and downloads, and Kinesis subscriptions over HTTP/2.

See [SDK feature support](https://github.com/Tradedal/nomoss/blob/dev/docs/application/aws-sdk-feature-support.md) for credentials, protocols, and current gaps, and [AWS operation coverage](https://github.com/Tradedal/nomoss/blob/dev/docs/application/aws-resource-coverage.md#foundational-sdk-inventory) for service coverage and live checks.

## Check which AWS identity your program uses

Install the SDK and its required Effect peer. The SDK includes JavaScript and TypeScript declarations. Run the example with Node.js 24 or later.

```sh
npm install @nomoss/aws effect@4.1.7
```

Save this as `whoami.mjs`. It calls AWS Security Token Service (STS) and prints the ARN of the identity that signed the request. The `awsClientLayerLive` Layer supplies the AWS settings, credentials, and HTTP client. The SDK uses those credentials to sign the request with AWS Signature Version 4 before sending it.

```js
import { awsClientLayerLive } from "@nomoss/aws/credentials";
import { makeSTSClient } from "@nomoss/aws/sts";
import { Effect } from "effect";

const whoami = Effect.gen(function* () {
  const sts = yield* makeSTSClient;
  const identity = yield* sts.getCallerIdentity({});

  return identity.Arn;
});

whoami.pipe(Effect.provide(awsClientLayerLive), Effect.runPromise).then(
  (arn) => console.log(arn),
  (error) => {
    console.error(error);
    process.exitCode = 1;
  },
);
```

To run the script with a shared AWS profile, replace `my-profile` with your profile name. If the profile uses IAM Identity Center, first run `aws sso login --profile my-profile`.

```sh
AWS_PROFILE=my-profile AWS_REGION=us-east-1 node whoami.mjs
```

For another AWS service, import its client from the same package. For example, `@nomoss/aws/sqs` exports `makeSQSClient` and the types for its queue operations. Provide `awsClientLayerLive` once to share the same AWS configuration across clients in the program.

Use the service imports and `@nomoss/aws/credentials` for ordinary AWS calls. Use `@nomoss/aws/config` to supply your own AWS settings or credential provider, and `@nomoss/aws/model` for shared AWS types such as ARNs and service errors.

The [AWS client generation pipeline](../../../docs/application/generation-architecture.md#api-clients) explains how Nomoss turns Smithy models into the schemas and operation bindings used by these clients.

## Services behind an AWS call

Generated clients share [AwsClient](client-core/awsClient.ts), which uses the modeled operation to choose how to encode a request and decode its result. The transport resolves the service URL and signs each attempt. When AWS rejects a request, the transport decodes the error before the retry policy decides whether to send it again. The arrows show service dependencies.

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

A profile with `role_arn` can name a `source_profile` or set `credential_source` to `Environment`, `EcsContainer`, or `Ec2InstanceMetadata`. The SDK uses the source credentials to call STS, then signs application requests with the returned role credentials. Clients in the same runtime share the session and renew it when a request needs fresh credentials. Use the [identity probe](../../../examples/aws/README.md) from a Nomoss checkout to check which principal signs requests.

### Local sign-in and credential helpers

A profile created by `aws login` sets `login_session`. The SDK reads the CLI session from `~/.aws/login/cache`, or from the directory set by `AWS_LOGIN_CACHE_DIRECTORY`. It contacts AWS Sign-In when credentials are close to expiration and saves the new refresh token. If the session is unavailable, the error names the profile that needs a new sign-in.

A profile can set `credential_process` to a trusted command that emits [Version 1 credential JSON](../../../refs/aws-sdk-js-v3/packages/credential-providers/README.md). The SDK runs that command in a shell and uses its output to sign requests. If the output includes an expiration, the SDK runs the helper again when it needs fresh credentials.

### Workload credentials

When the application leaves profile selection unset and supplies neither environment keys nor credentials in the default profile, the SDK looks for a web identity token file, then a container credential URL. It uses EC2 instance metadata when neither is configured. If a configured source fails, the SDK reports that failure. Set `AWS_EC2_METADATA_DISABLED=true` to prevent instance metadata requests.

A web identity workload supplies `AWS_WEB_IDENTITY_TOKEN_FILE`, `AWS_ROLE_ARN`, and optionally `AWS_ROLE_SESSION_NAME`. A shared profile can instead specify `web_identity_token_file`, `role_arn`, and optionally `role_session_name`. The SDK reads the file again each time it exchanges the token for a new STS session.

On ECS or EKS, the SDK uses `AWS_CONTAINER_CREDENTIALS_RELATIVE_URI` when present and otherwise uses `AWS_CONTAINER_CREDENTIALS_FULL_URI`. The agent can require an authorization token. Set `AWS_CONTAINER_AUTHORIZATION_TOKEN_FILE` to read the current token on each request, or supply `AWS_CONTAINER_AUTHORIZATION_TOKEN` directly. A full URL can use HTTPS. HTTP is allowed on loopback and on AWS container credential addresses.

On EC2, the SDK obtains an IMDSv2 token before it reads the instance role and its credentials. Set `AWS_EC2_METADATA_SERVICE_ENDPOINT_MODE=IPv6` to use the IPv6 metadata address.

In a Lambda handler, leave `AWS_PROFILE` unset to use the function's execution role. [Lambda sets the region and temporary credentials in the environment](https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-runtime), so the same Layer can sign requests with the execution role credentials.
