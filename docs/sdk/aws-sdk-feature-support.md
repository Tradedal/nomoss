# AWS SDK feature support

An application that calls AWS through the [Nomoss SDK](../../providers/aws/sdk/README.md#installation) supplies an HTTP client and credentials through Effect. The runtime and the [service operation](aws-sdk-client-coverage.md) determine which HTTP clients can carry the request and response. Clients in the same runtime can share connections and credentials.

<a id="transports-and-streaming"></a>

## HTTP clients and streams

Fetch supports ordinary requests and streamed transfers such as S3 downloads in Node.js and [browsers](../../providers/aws/sdk/README.md#browser-support). Browser applications need temporary credentials and a service that permits their origin through CORS. Node.js applications can also select the [native HTTP/1 client](../../providers/aws/sdk/http-node/README.md#http1-requests).

### Kinesis subscriptions and bidirectional Bedrock requests

Both operations require HTTP/2 on Node.js. Import [`awsClientNodeHttp2Layer`](../../providers/aws/sdk/http-node/README.md#kinesis-record-streams) from `@nomoss/aws-http-node/http2`, set `AWS_REGION` and supply an `AwsCredentialProvider` Layer. The HTTP/2 Layer reads its region from the environment even when a shared profile supplies the credentials.

For environment keys, supply `awsEnvironmentCredentialProviderLayer` from `@nomoss/aws-sdk-core/config`. For a profile or workload role, supply `awsDefaultCredentialsLayer` from [`@nomoss/aws-credentials`](../../providers/aws/sdk/credentials/README.md). The default credential chain needs an Effect HTTP client such as `FetchHttpClient.layer` for token exchanges and metadata requests.

Keep the Effect scope open while the application consumes the [event stream](aws-sdk-client-coverage.md#response-streams). When the scope closes, the Layer releases both the HTTP/2 connections and the HTTP/1 connections it provides for ordinary requests.

### Object transfers and event streams

For S3, choose the operation according to how much of the object the application needs. `HeadObject` reads metadata without a download. `GetObject` streams the body to the application. For uploads, `PutObject` accepts a stream as the request body.

The SDK makes one attempt per streamed upload because a failed request may have consumed part of the stream. To retry a single upload, the application must resend the entire body. With [multipart uploads](aws-sdk-client-coverage.md#multipart-uploads), the application can retry just the failed parts.

AWS JSON, REST JSON and REST XML operations can return typed events as an Effect stream. A request can succeed and still deliver an error after the first event. The application must handle failures as it consumes the stream.

<a id="credentials-signing-and-routing"></a>

## AWS credentials and service configuration

The [environment credential provider](../../providers/aws/sdk/README.md#configuration) reads `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY` each time the SDK signs a request. Temporary credentials also require `AWS_SESSION_TOKEN`. For [profile and workload credentials](../../providers/aws/sdk/README.md#credential-and-region-selection-in-nodejs), install [`@nomoss/aws-credentials`](../../providers/aws/sdk/credentials/README.md).

| Credential source | SDK support |
| --- | --- |
| Local development | Use shared role profiles, [`aws login` or `credential_process`](../../providers/aws/sdk/README.md#local-sign-in-and-credential-helpers). Profiles with `mfa_serial` require a custom provider. |
| IAM Identity Center | The SDK renews access tokens for named sessions with a valid cached refresh token. If renewal fails, sign in again. |
| AWS workloads | Use web identity, container credentials or EC2 instance roles through IMDSv2. |

<a id="request-signing"></a>

### Request signatures

The SDK signs each request according to the service's authentication rules. For example, S3 Outposts uses SigV4a even for a regional access point. Browser support for SigV4a remains unverified. The system clock must be accurate because the SDK does not correct clock skew.

For CodeCatalyst bearer authentication, supply [`AwsBearerToken`](../../providers/aws/sdk/client-core/awsClientConfig.ts) with `Effect.provideService` and `Option.some(Redacted.make(token))`.

### Service URLs

| Configuration | Behavior |
| --- | --- |
| `AWS_USE_FIPS_ENDPOINT` or `AWS_USE_DUALSTACK_ENDPOINT` | Selects a FIPS or dual-stack URL where the service and region support it. |
| `AWS_ENDPOINT_URL` or profile `endpoint_url` | Overrides the default service URL. The SDK ignores service-specific environment variables and profile `services` sections. |
| S3 Control account ID | Supply the account ID in the operation input. The client cannot infer it from credentials. |

## Wire protocols

The SDK supports AWS JSON, REST JSON, REST XML, AWS Query and EC2 Query. REST JSON operations can also transfer raw bytes.

For [Smithy RPC v2 CBOR](https://github.com/smithy-lang/smithy/blob/718298e761f6fdad3ff5fa168427681fb695e816/docs/source-2.0/additional-specs/protocols/smithy-rpc-v2-cbor.rst), the SDK buffers requests, responses and modeled errors. Use `Date` for timestamps and `Uint8Array` for blobs. Operations that require CBOR event streams or Smithy Unit input need another client.

<a id="request-and-response-handling"></a>

## Requests and responses

| Feature | Behavior |
| --- | --- |
| Checksums | The SDK supports CRC32, MD5, SHA-1 and SHA-256 for buffered requests. Supply checksums for streams and verify response checksums in your application. CRC32C, CRC64NVME and checksum trailers require another implementation. |
| Compression | The application handles request compression. |
| Pagination | Methods such as S3 `listObjectsV2Pages` preserve filters and follow string or map tokens until AWS omits the token or returns an empty one. Limit the page count if AWS repeats a nonempty token. |
| Asynchronous writes | Poll for completion after AWS accepts the write. |

### Retries and interruption

The SDK limits [attempts per request](../operations/tracing.md), varies the delay and honors valid `Retry-After` values. Each retry reuses the payload and any supplied or generated idempotency token.

When the application interrupts the Effect, the SDK cancels the local request or the wait before the next attempt. The SDK has no shared retry quota or adaptive rate limit.

<details>
<summary>How the HTTP transport signs requests and handles retries</summary>

<!-- BEGIN GENERATED EFFECT LAYER DIAGRAM -->

```mermaid
---
config:
  layout: elk
---
flowchart LR
  0("AwsHttpTransport<br/>Route requests and run attempts")
  1["AwsClientConfig<br/>Resolve settings and credentials"]
  2["AwsCredentialProvider<br/>Supply current credentials"]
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

</details>
