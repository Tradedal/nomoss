# @nomoss/aws

<p align="center"><img src="https://raw.githubusercontent.com/Tradedal/nomoss/v0.0.7/media/nomoss-logo.png" alt="Nomoss" width="168" align="middle"></p>

`@nomoss/aws` is an experimental TypeScript SDK for [AWS](https://docs.aws.amazon.com/). The service clients validate requests and decode responses against AWS Smithy models. Nomoss also uses these clients to apply AWS stack changes.

## Support

The SDK signs requests with AWS Signature Version 4. Paginators follow continuation tokens to fetch the next page.

The S3 client uploads and downloads objects. Applications that need parallel multipart uploads coordinate the parts themselves. A read error after the download stream starts ends the download. The Kinesis client reads subscriptions over HTTP/2.

See [SDK feature support](https://github.com/Tradedal/nomoss/blob/dev/docs/application/aws-sdk-feature-support.md) for credentials, protocols, and transfer limits. [AWS operation coverage](https://github.com/Tradedal/nomoss/blob/dev/docs/application/aws-resource-coverage.md#foundational-sdk-inventory) describes what each client supports and which calls passed in AWS.

## Install

Use Node.js 24 or later. The SDK includes JavaScript and TypeScript declarations.

```sh
npm install @nomoss/aws effect@4.1.7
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
import { Effect } from "effect";

export const whoami = Effect.gen(function* () {
  const sts = yield* makeSTSClient;
  const identity = yield* sts.getCallerIdentity({});

  return identity.Arn;
}).pipe(Effect.provide(awsClientLayerLive));
```

### Use from TypeScript

Save this as `run-whoami.mts` beside `whoami.mts`. The script prints the ARN on success. On failure it prints the error and exits with status 1.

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

## Service imports

`@nomoss/aws/sqs` exports `makeSQSClient` and the types for its queue operations. Import other service clients from their own paths in the same package. Provide `awsClientLayerLive` once to share AWS configuration across the clients in one Effect program.

Import the default credentials Layer from `@nomoss/aws/credentials`. For custom AWS settings or a custom credential provider, use `@nomoss/aws/config`. Shared types such as ARNs and service errors come from `@nomoss/aws/model`.

The [AWS client generation guide](https://github.com/Tradedal/nomoss/blob/dev/docs/application/generation-architecture.md#api-clients) explains how Smithy models define the client schemas and operation bindings.

## Services behind an AWS call

Service clients call [AwsClient](https://github.com/Tradedal/nomoss/blob/dev/providers/aws/sdk/client-core/awsClient.ts) to encode requests and decode results according to the operation model. The transport resolves the service URL and signs each attempt. The retry policy uses the decoded AWS error to decide whether to send the request again.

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
  3["AwsRequestSigner<br/>Sign requests with SigV4"]
  4["AwsClientConfig<br/>Resolve settings and credentials"]
  5["AwsCredentialProvider<br/>Supply credentials for signing"]
  6["HttpClient<br/>Send HTTP requests"]
  7["AwsResponseDecoder<br/>Decode AWS errors"]
  8["AwsRetryPolicy<br/>Decide when to retry"]
  9["AwsEventStream<br/>Read AWS event frames"]
  0 --> 1
  2 --> 3
  4 --> 5
  2 --> 4
  2 --> 6
  2 --> 7
  2 --> 8
  0 --> 2
  9 --> 7
  0 --> 9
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
