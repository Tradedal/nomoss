# @nomoss/aws-sdk

<p align="center"><strong>Rolling infra gathers</strong> <img src="https://raw.githubusercontent.com/Tradedal/nomoss/v0.0.7/media/nomoss-logo.png" alt="Nomoss" width="168" align="middle"></p>

The Nomoss AWS SDK exposes [AWS service operations](../../../docs/sdk/aws-sdk-client-coverage.md) as Effects with typed results and errors. Use the [AWS provider](../README.md) to manage resources across deployments.

## Installation

Install the SDK and Effect in a Node.js 24 or later project:

```sh
npm install @nomoss/aws-sdk effect@4.2.1
```

## Service imports

Each service has its own import path. For S3, import `makeHeadObject` from `@nomoss/aws-sdk/s3` if the application only needs object metadata. Inside an Effect program, `yield* makeHeadObject()` returns a function that can handle successive requests with the same client configuration. For multiple S3 operations or paginators, import `makeS3Client` from the same module.

The [bundle comparison](../../../docs/benchmarks/aws-sdk.md#bundle-size-and-startup) shows how much code each workload loads at startup and how much ships with the application.

## DynamoDB documents

Use `dynamoDbDocument()` from `@nomoss/aws-sdk/dynamodb/utils` to convert between a TypeScript document and the attribute maps that DynamoDB and DynamoDB Streams use. `Schema.encodeEffect` prepares an item for a write. `Schema.decodeEffect` reads an item or a stream image into native values. The codec reports a schema error with the field path when it encounters an unsupported value. Use your own Effect schema to validate the application's fields after decoding.

The codec accepts plain objects, arrays, strings, booleans, null, numbers, bigint, Effect BigDecimal, Uint8Array, and nonempty sets of strings, numbers or binary values. Omit an absent property and use `null` for an explicitly saved null. A property with `undefined` fails conversion. Binary values return as Uint8Array, and sets return as JavaScript Set instances.

Numbers decode as JavaScript numbers when their decimal text preserves the value and integers are in the safe integer range. All other stored numbers decode as Effect BigDecimal values. Pass `"number"` to `dynamoDbDocument` if the application needs JavaScript numbers and wants conversion to fail when a stored value cannot be represented without loss. Write exact numeric values as bigint or BigDecimal; an unsafe integer or non-finite JavaScript number fails conversion.

Save this example as `document.mts` in a project that has the SDK and Effect installed. It prepares a write and decodes the same item from a sample read response and a sample stream image. Run `node document.mts` to see the reconstructed documents without making an AWS request.

```ts
import { dynamoDbDocument } from "@nomoss/aws-sdk/dynamodb/utils";
import type { GetItemOutput, PutItemInput } from "@nomoss/aws-sdk/dynamodb/schemas";
import type { StreamRecord } from "@nomoss/aws-sdk/dynamodb-streams/schemas";
import { Console, Effect, Schema } from "effect";

const codec = dynamoDbDocument();

await Effect.runPromise(Effect.gen(function* () {
  const Item = yield* Schema.encodeEffect(codec)({
    name: "oak",
    details: {
      count: 3,
      tags: new Set(["tree", "native"]),
      note: null,
    },
  });

  const write = { TableName: "Trees", Item } satisfies PutItemInput;
  const read = { Item: write.Item } satisfies GetItemOutput;
  const change = { NewImage: write.Item } satisfies StreamRecord;

  const saved = yield* Schema.decodeEffect(codec)(read.Item);
  const image = yield* Schema.decodeEffect(codec)(change.NewImage);

  yield* Console.log(saved, image);
}));
```

Inside an Effect program with the configured [DynamoDB client](../../../docs/sdk/aws-sdk-client-coverage.md), send `yield* client.putItem(write)`. When `client.getItem` returns an `Item`, pass it to the same decoder. DynamoDB Streams records may contain `OldImage`, `NewImage` or both, depending on the stream configuration. Decode any image the record contains.

## Configuration

Provide `awsClientFetchLayerFromEnvironment` from `@nomoss/aws-sdk` once to share configuration across service clients in an Effect program. It reads `AWS_REGION`, `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY` from the environment. Temporary credentials also require `AWS_SESSION_TOKEN`.

For a shared profile or workload role, supply [`awsClientConfigLayer`](credentials/README.md) from `@nomoss/aws-credentials` to `awsClientFetchLayer`. Applications that supply their own credential provider can import the configuration services from [`@nomoss/aws-sdk-core/config`](client-core/README.md).

For native HTTP on Node.js, install [`@nomoss/aws-http-node`](http-node/README.md). Its `awsClientNodeLayerFromEnvironment` reads the same environment variables. If the application already obtains credentials, pass its provider Layer to `awsClientNodeLayerWithCredentialProvider`.

[Kinesis shard subscriptions](../../../docs/sdk/aws-sdk-feature-support.md#kinesis-subscriptions-and-bidirectional-bedrock-requests) require HTTP/2. Provide `awsClientNodeHttp2Layer` from `@nomoss/aws-http-node/http2` with a credential provider. Keep the Effect scope open until the application finishes with the stream.

## AWS client services

The client validates the request against the operation schema. For each attempt, the transport resolves the service URL, obtains credentials and signs the request. If AWS returns an error, the retry policy checks the decoded error before it schedules another attempt.

![AWS transport dependencies. The client configuration obtains credentials from its provider.](https://raw.githubusercontent.com/Tradedal/nomoss/dev/media/aws-sdk-request-flow.png)

### Adaptive retries

By default, the SDK allows three attempts per request and applies backoff to retries. It recognizes AWS throttling errors even when the service returns HTTP 400 instead of HTTP 429. To slow new requests after AWS throttles a client, install [`@nomoss/aws-sdk-core`](client-core/README.md) and provide `AwsRetryOptions` to the configuration Layer. The explicit attempt limit overrides `AWS_MAX_ATTEMPTS` and the profile's `max_attempts`. Eight attempts allow the initial request and up to seven retries. The client sends a streamed request body only once.

For Cognito Identity, create one client per identity pool. Reuse it for every page of `listIdentities` and each batch of up to 60 IDs in `deleteIdentities`. If Cognito throttles a page request, the same client can delay the next batch. Successful requests let the rate recover. A second client has its own rate limit even when both use the same credentials and HTTP transport.

```ts
import { awsClientFetchLayerFromEnvironment } from "@nomoss/aws-sdk";
import { makeCognitoIdentityClient } from "@nomoss/aws-sdk/cognito-identity";
import { AwsRetryOptions } from "@nomoss/aws-sdk-core/config";
import { Effect, Layer } from "effect";

const runtime = awsClientFetchLayerFromEnvironment.pipe(
  Layer.provide(
    Layer.succeed(AwsRetryOptions, { retryMode: "adaptive", maxAttempts: 8 }),
  ),
);

export const makePoolClient = (identityPoolId: string) =>
  Effect.gen(function* () {
    const client = yield* makeCognitoIdentityClient;

    return {
      listPage: (nextToken?: string) =>
        client.listIdentities({
          IdentityPoolId: identityPoolId,
          MaxResults: 60,
          ...nextToken && { NextToken: nextToken },
        }),
      deleteBatch: client.deleteIdentities,
    };
  }).pipe(Effect.provide(runtime));
```

Call `const pool = yield* makePoolClient(identityPoolId)` once for each pool. Start with `yield* pool.listPage()`. Pass the returned `NextToken` to `pool.listPage` for the next page. Supply the eligible IDs from that pool to `pool.deleteBatch({ IdentityIdsToDelete: ids })`.

## Credential and region selection in Node.js

The following rules apply to the [default credential chain](credentials/README.md). `awsClientFetchLayerFromEnvironment` reads environment keys directly and skips profile discovery.

An explicit `AWS_PROFILE` takes precedence over environment credentials. With automatic profile selection, the SDK checks for both `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY` first. It uses `AWS_SESSION_TOKEN` with those keys when present. The `default` profile supplies credentials when either key is missing. `AWS_REGION` takes precedence over the region in the selected profile.

A profile with `role_arn` can get source credentials from a `source_profile` or set `credential_source` to `Environment`, `EcsContainer`, or `Ec2InstanceMetadata`. The SDK uses the source credentials to assume the role through STS. Clients in the same runtime share the role session and renew it when they need fresh credentials.

### Local sign-in and credential helpers

`aws login` sets `login_session` on the profile. The SDK reads that session from `~/.aws/login/cache`. Set `AWS_LOGIN_CACHE_DIRECTORY` to use another cache directory. As credentials approach expiration, the SDK refreshes them through AWS Sign-In and saves the new refresh token. An unavailable session produces an error that names the profile to sign in to again.

Set `credential_process` to a trusted command that emits [Version 1 credential JSON](https://docs.aws.amazon.com/sdkref/latest/guide/feature-process-credentials.html#valid-output-from-the-credentials-program). The SDK runs the command in a shell and signs requests with the credentials it returns. An expiration time in the output tells the SDK when to run the command again for fresh credentials.

### Workload credentials

With automatic profile selection, the SDK tries workload credentials after it has checked the environment keys and the default profile. It checks for a web identity token file first, then a container credential URL, then EC2 instance metadata. A failure from a configured source ends the lookup and reports the error. Set `AWS_EC2_METADATA_DISABLED=true` to disable instance metadata requests.

A web identity workload supplies `AWS_WEB_IDENTITY_TOKEN_FILE`, `AWS_ROLE_ARN`, and optionally `AWS_ROLE_SESSION_NAME`. A shared profile can instead specify `web_identity_token_file`, `role_arn`, and optionally `role_session_name`. The SDK reads the file again each time it exchanges the token for a new STS session.

On ECS or EKS, `AWS_CONTAINER_CREDENTIALS_RELATIVE_URI` takes precedence over `AWS_CONTAINER_CREDENTIALS_FULL_URI`. For an agent that requires an authorization token, set `AWS_CONTAINER_AUTHORIZATION_TOKEN_FILE` to have the SDK read the token on each request, or supply `AWS_CONTAINER_AUTHORIZATION_TOKEN` directly. A full URL can use HTTPS. Plain HTTP is limited to loopback and AWS container credential addresses.

On EC2, the SDK obtains an IMDSv2 token before it reads the instance role and its credentials. Set `AWS_EC2_METADATA_SERVICE_ENDPOINT_MODE=IPv6` to use the IPv6 metadata address.

In a Lambda handler, leave `AWS_PROFILE` unset to use the function's execution role. [Lambda sets the region and temporary credentials in the environment](https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-runtime), so the same Layer can sign requests with the execution role credentials.

## Browser support

For a browser application, provide a temporary credential source to `awsClientFetchLayer` from `@nomoss/aws-sdk`. The S3 `HeadObject` integration test builds that configuration for a browser and checks that the client returns metadata for a signed request. Configure the bucket's CORS rules for the application's origin.

## Operation tracing

With an Effect tracer in the application runtime, each AWS operation appears beneath the span that called it. Expand the operation to inspect credential lookup, signing, HTTP requests and response decoding. For a retry, the trace identifies the failed attempt and the delay before the next request.

For a streaming read such as `GetObject`, keep the call and body consumption in the same Effect scope. Put the parent span around both if you need to time the transfer through the last byte. The [tracing guide](../../../docs/operations/tracing.md) explains how to export those spans to an OTLP collector.

## License

[MIT](LICENSE)
