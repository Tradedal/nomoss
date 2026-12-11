# AWS SDK wire protocol support

See [shared runtime features](aws-sdk-feature-support.md) for transport, routing, and signing. See [service client coverage](aws-sdk-client-coverage.md) for operation counts and verification.

## Request and response formats

| Protocol | Status | Scope |
| --- | --- | --- |
| AWS JSON 1.0 | Supported | JSON requests and responses with modeled service errors. |
| AWS JSON 1.1 | Supported | JSON requests and responses with modeled service errors. |
| REST JSON 1 | Partial | Supports JSON documents, query maps, and raw buffered blob payloads with modeled headers and status. Whole-body string requests and streaming payloads are unavailable. |
| REST XML | Supported | Uses modeled XML names and decodes service error envelopes. Supports scoped byte streams for modeled streaming payloads. |
| AWS Query | Supported | Sends form requests and decodes XML success and error responses. |
| EC2 Query | Supported | Sends form requests with EC2 member names and decodes XML success and error responses. |
| Smithy RPC v2 CBOR | Unavailable | Requires a CBOR request serializer and response decoder. |

## Streaming

| Feature | Status | Scope |
| --- | --- | --- |
| Streaming request and response bodies | Partial | REST XML operations such as S3 `PutObject` and `GetObject` support byte streams. A failure after a download starts ends the stream; the caller can issue a new request. |
| Inbound AWS event streams | Supported | AWS JSON and REST XML operations can return an Effect stream of modeled events. The HTTP response closes when the caller stops reading. |
| Outbound AWS event streams | Unavailable | The SDK reads AWS event frames. Sending outbound frames requires an encoder. |
