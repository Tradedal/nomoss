# AWS SDK feature support

See [wire protocol support](aws-sdk-protocol-support.md) and [service client coverage](aws-sdk-client-coverage.md) for their own status.

## Runtime and credentials

| Feature | Status | Scope |
| --- | --- | --- |
| Node HTTP | Supported | `awsClientLayerLive` uses HTTP/1. Supply `awsClientNodeHttp2Layer` for operations that require HTTP/2; it also handles HTTP/1 calls. |
| Browser Fetch | Supported | Supply temporary credentials through `AwsClientConfig` and provide `awsClientFetchLayer`. The AWS service must allow the browser origin through CORS. |
| Credential discovery and refresh | Partial | The [Node credential chain](../../providers/aws/sdk/README.md#how-the-sdk-chooses-credentials-and-a-region) supports environment keys, shared role profiles, IAM Identity Center, `aws login`, `credential_process`, web identity, container credentials, and EC2 instance roles through IMDSv2. Profiles with `mfa_serial` require a custom provider. |
| Custom credential providers | Supported | `awsClientNodeLayerWithCredentialProvider` uses the supplied provider for signing and reads request settings from the environment. |
| Operation tracing | Supported | Effect spans record operation execution and transport attempts. See [tracing](tracing.md) for export settings. |

## Request routing and signing

| Feature | Status | Scope |
| --- | --- | --- |
| SigV4 | Supported | The signer uses `AWS4-HMAC-SHA256` and the local clock. Each attempt signs with current credentials. |
| SigV4a and clock skew correction | Unavailable | SigV4a requests and automatic correction for a difference between the client and AWS clocks require additional signer support. |
| FIPS and dual stack | Partial | Set `AWS_USE_FIPS_ENDPOINT` or `AWS_USE_DUALSTACK_ENDPOINT`. Available combinations depend on the generated routes for the operation and region. |
| Custom service URLs | Partial | Set `AWS_ENDPOINT_URL` or `endpoint_url` in the selected profile. Service-specific environment variables, shared config `services` sections, and a setting to ignore configured URLs are unavailable. |
| Routing by account ID from credentials | Unavailable | The SDK can use an account ID supplied as operation input, as in S3 Control. It does not derive the account ID from credentials when choosing a URL. |

## Request and response handling

| Feature | Status | Scope |
| --- | --- | --- |
| Retries | Partial | Eligible failures use an attempt limit, backoff with jitter, and valid `Retry-After` values. A streamed upload gets one attempt. Shared retry quotas and adaptive rate limiting are unavailable. |
| Idempotency tokens | Supported | The SDK uses a caller-supplied token or generates one for a modeled idempotency field. Retries reuse the same token. |
| Checksums | Partial | The SDK computes CRC32, MD5, SHA-1, and SHA-256 for buffered requests when the operation calls for a checksum. Supply a checksum for streamed uploads that require one. CRC32C, CRC64NVME, checksum trailers, and automatic response checksum verification are unavailable. |
| Request compression | Unavailable | The SDK sends the request codec's output without automatic compression. |
| Pagination | Supported | Generated `*Pages` methods follow modeled string or map tokens and retain the original filters. An empty or missing token ends the stream. Stop or limit consumption if AWS repeats a nonempty token. |
| Modeled waiters | Unavailable | Applications poll the relevant read operation to wait for a state change. |
