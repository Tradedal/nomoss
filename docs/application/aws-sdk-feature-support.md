# AWS SDK feature support

For operation counts and features specific to a service, see [AWS SDK service client coverage](aws-sdk-client-coverage.md).

## Transports and streaming

The AWS transport uses the application's HTTP client. It resolves settings and credentials through the client configuration before it signs an attempt. The response decoder reports AWS errors to the retry policy.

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

| Feature | Supported | Remaining |
| --- | --- | --- |
| HTTP transports | Node HTTP/1 by default. The Node HTTP/2 Layer also handles HTTP/1 calls. Browser Fetch uses supplied credentials and requires CORS. | |
| Byte streams | REST XML operations such as S3 `PutObject` and `GetObject` can send or receive bytes as a stream. REST JSON downloads such as CodeArtifact `GetPackageVersionAsset` expose the modeled headers before the caller reads the stream. | Resuming downloads after the body starts. |
| AWS event streams | AWS JSON, REST JSON, and REST XML operations can return an Effect stream of modeled events. Bedrock Runtime can send and receive modeled events concurrently over HTTP/2. | |

## Wire protocols

| Protocol | Supported | Remaining |
| --- | --- | --- |
| AWS JSON 1.0 and 1.1 | JSON request and response bodies and modeled service errors. | |
| REST JSON 1 | Operations can send JSON documents, text, blobs and query maps. Data Exchange forwards caller-supplied headers and returns the API response as text with its headers. | |
| REST XML | XML documents and modeled service error envelopes. | |
| AWS Query and EC2 Query | Form requests and XML success and error responses. EC2 Query uses the modeled EC2 form names. | |
| [Smithy RPC v2 CBOR](../../refs/smithy/docs/source-2.0/additional-specs/protocols/smithy-rpc-v2-cbor.rst) | CloudWatch Omni, EventBridge V2 and Partner Central Revenue Measurement use buffered CBOR requests, responses and modeled errors. Timestamps use `Date` and blobs use `Uint8Array`. | CBOR event streams and requests with Smithy Unit input. |

## Credentials, signing, and routing

| Feature | Supported | Remaining |
| --- | --- | --- |
| Credentials | The [Node credential chain](../../providers/aws/sdk/README.md#how-the-sdk-chooses-credentials-and-a-region) covers environment keys, shared role profiles, IAM Identity Center, `aws login`, `credential_process`, web identity, container credentials, and EC2 instance roles through IMDSv2. Applications can supply a custom provider. | Automatic credential discovery for role profiles with `mfa_serial`. |
| Signing | SigV4 uses current credentials on each attempt. A route that supplies a signing region set can select SigV4a, as SES v2 does for multi-region sending. | Browser verification for SigV4a and automatic clock skew correction. |
| Bearer authentication | CodeCatalyst reads [AwsBearerToken](../../providers/aws/sdk/client-core/awsClientConfig.ts) from the calling Effect. Supply the token as `Option.some(Redacted.make(token))` with `Effect.provideService`. | |
| FIPS and dual stack | `AWS_USE_FIPS_ENDPOINT` and `AWS_USE_DUALSTACK_ENDPOINT` select routes where the operation and region support them. | |
| Custom service URLs | `AWS_ENDPOINT_URL` and `endpoint_url` in the selected profile. | Service-specific environment variables, shared config `services` sections, and a setting to ignore configured URLs. |
| Routing by account ID | S3 Control can route by the account ID in the operation input. | Routing by the account ID in credentials. |

## Request and response handling

| Feature | Supported | Remaining |
| --- | --- | --- |
| Retries | Attempt limits, backoff with jitter, and valid `Retry-After` values. A streamed upload gets one attempt. | Shared retry quotas and adaptive rate limiting. |
| Idempotency tokens | The SDK uses the supplied token or generates one for a modeled field. Retries reuse it. | |
| Checksums | CRC32, MD5, SHA-1, and SHA-256 for buffered requests. A streamed request can use a supplied checksum. | CRC32C, CRC64NVME, checksum trailers, and automatic response checksum verification. |
| Pagination | Generated `*Pages` methods retain the original filters and follow string or map tokens. An empty or missing token ends the stream. Stop or limit consumption if AWS repeats a nonempty token. | |
| Request compression | | Automatic compression for modeled operations. |
| Waiters | | Generated helpers that poll for a modeled state. |
| Operation tracing | Effect spans record operations and transport attempts. See [tracing](tracing.md) for export settings. | |
