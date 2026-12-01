# @nomoss/aws

[Tradedal](https://github.com/Tradedal) develops `@nomoss/aws` as part of Nomoss, an open source tool for managing infrastructure declared in TypeScript. When Nomoss applies a stack that declares AWS resources, it uses this SDK to make the AWS API calls. The SDK generates its clients from AWS Smithy models, so the TypeScript inputs and results follow the shapes AWS defines for each operation.

Developers can use the SDK on its own to call AWS from Effect applications on Node.js 24 or later. For example, a worker can read messages from an existing SQS queue using the same SDK that Nomoss uses to manage queues.

The SDK runs on Effect and uses Effect's `@effect/platform-node-shared` package to read AWS configuration and credentials from disk. It also uses `fast-xml-parser` to read XML responses from AWS Query services such as IAM and STS. It makes HTTP requests directly to AWS and does not depend on the AWS SDK for JavaScript.

## SDK feature support

The SDK exports 51 AWS service clients. The [service inventory](../../../docs/application/aws-resource-coverage.md#foundational-sdk-inventory) records operation coverage for each service and the results of live AWS calls.

| Area | Feature | Status | What works | What is missing and why |
| --- | --- | --- | --- | --- |
| Credentials and signing | AWS credentials | Partial | `awsClientLayerLive` uses environment keys, static profile keys, or an IAM Identity Center session. Applications can supply a credential provider or use `awsAssumeRoleCredentialsLayer` to assume a role through STS. | The default credential provider does not load ECS or EC2 workload credentials, assume profile roles through `source_profile` or `credential_source`, run `credential_process`, read web identity token files, or use `aws login` profiles. Supply a credential provider for those sources. |
| Credentials and signing | AWS request signing | Partial | The SDK signs requests with `AWS4-HMAC-SHA256` using the local clock. Each retry uses the credentials available for that attempt. | Requests that require SigV4a need asymmetric signing, which the SDK lacks. The SDK also has no clock skew correction based on the server's time. |
| Credentials and signing | S3 presigned URLs | Unavailable | The S3 client signs and sends requests using the application's credentials. | The SDK has no helper that puts an expiring signature in a URL for someone else to upload or download an object. |
| Request routing | S3 request URLs | Partial | The S3 client can send requests such as `GetObject` and `PutObject`. | The generator emits no request URL for 70 of 112 operations, so they fail before signing. It omits routes that use a signing name other than `s3`, including S3 Express routes for `CreateBucket` and `DeleteBucket` and the `s3-object-lambda` route for `WriteGetObjectResponse`. The SDK keeps the original region when AWS reports that the bucket is in another region. |
| Request routing | FIPS and dual stack | Partial | Set `AWS_USE_FIPS_ENDPOINT=true`, `AWS_USE_DUALSTACK_ENDPOINT=true`, or both. RDS supports all three settings in `us-east-1`. | S3 `CreateBucket` fails with `AwsRequestError` for any of these settings because the generator supplies no URL for that operation in any mode. |
| Request routing | Custom service URLs | Partial | Set `AWS_ENDPOINT_URL` or the shared profile's `endpoint_url`. For example, RDS accepts a custom URL in `us-east-1`. | The SDK accepts a custom URL only when FIPS and dual stack are off. It has no support for per-service environment settings such as `AWS_ENDPOINT_URL_S3`, shared config `services` sections, or the setting to ignore configured URLs. |
| Request routing | Account ID in service URLs | Unavailable | The client uses the operation, region, and address settings to select a request URL. | The shared client does not use the account ID from credentials to select a request URL. AWS SDK v3 account ID routing preferences are unavailable. |
| Protocols and transport | AWS JSON 1.0 | Supported | The SDK validates requests, decodes responses, and returns modeled AWS errors. DynamoDB exports all 58 modeled operations, including `GetItem` and `PutItem`. | None identified for the DynamoDB operations covered by this row. |
| Protocols and transport | AWS JSON 1.1 | Partial | CloudTrail exports all 60 modeled operations, including `DescribeTrails`. | A live Identity Store `ListGroups` response failed to decode because the first group's first `ExternalIds` entry lacked the required `Id`. |
| Protocols and transport | REST JSON 1 | Partial | The SDK validates modeled requests and decodes responses and errors. EventBridge Scheduler exports all 12 operations. | The SDK has no AppSync client because `GetIntrospectionSchema` returns a blob as the HTTP body and the generator requires a JSON response. |
| Protocols and transport | AWS Query | Supported | CloudFormation, ELBv2, IAM, RDS, SNS, and STS send signed form requests and decode XML responses. RDS exports all 168 operations. A signed local `DescribeDBRecommendations` test decoded both pages. | The [credential service manifest](../../../tools/awsServiceResources/sources/credentials.json) selects three STS operations: `AssumeRole`, `AssumeRoleWithWebIdentity`, and `GetCallerIdentity`. The other eight STS operations are absent. |
| Protocols and transport | REST XML | Partial | S3, S3 Control, and Route 53 use REST XML. S3 Control's `ListJobs` decoded a live AWS response. | A live Route 53 `ListHostedZones` response failed to decode because the generated decoder requires `Marker` and the response omitted it. |
| Protocols and transport | EC2 Query | Partial | `@nomoss/aws/ec2` exports VPC lifecycle operations and paginated subnet reads. The VPC lifecycle and subnet reads ran against AWS in `us-east-1`. | The [EC2 manifest](../../../tools/awsServiceResources/sources/ec2.json) lists the available operations. |
| Protocols and transport | Smithy RPC v2 CBOR | Unavailable | | The SDK has no serializer or decoder for this protocol. |
| Protocols and transport | S3 Select event stream | Supported | `SelectObjectContent` returns an Effect stream of AWS events. Stopping consumption closes the response. | The SDK reads one response and keeps no position from which to resume after a read failure. |
| Protocols and transport | Outbound event streams and HTTP/2 | Unavailable | The live SDK layer supplies a Node.js HTTP transport. The shared event reader decodes incoming frames. | The SDK has no outbound event stream encoder and does not configure an HTTP/2 transport for its operations. |
| Transfers and integrity | S3 object uploads and downloads | Partial | `PutObject` accepts bytes or an Effect stream. `GetObject` returns response headers and a byte stream. Closing the Effect scope releases the response. | A download can retry while opening the response. A read failure after the caller receives the stream ends the download because a fresh request could repeat bytes already read. |
| Transfers and integrity | Request and response checksums | Partial | For modeled requirements, the SDK computes CRC32, MD5, SHA-1, and SHA-256 over buffered bodies. It accepts a supplied checksum and exposes modeled checksum fields in responses. | The SDK has no CRC32C or CRC64NVME calculation, checksum trailers for streamed uploads, automatic response checksum validation, or SQS message MD5 verification. Supply a checksum for a streamed upload when required and verify returned checksums in the application. |
| Transfers and integrity | Request compression | Unavailable | The SDK sends the request body produced by the operation's codec. | It does not gzip requests based on the model and payload size, as AWS SDK v3 can for CloudWatch `PutMetricData`. |
| Retries and pagination | Retries | Partial | The SDK retries eligible failures with the same request input. It applies an attempt limit, jitter, and any valid `Retry-After` value. | A streamed upload gets one attempt because sending it can consume the body. The SDK has no shared retry quota or adaptive rate limiter. |
| Retries and pagination | Idempotency tokens | Supported | The SDK generates a UUID for an omitted field marked `@idempotencyToken` in Smithy. It keeps a caller's token and reuses the token across retries. | Operations without a modeled token field cannot use automatic token generation. |
| Retries and pagination | Pagination | Supported | Generated `*Pages` methods follow the continuation tokens in the Smithy pagination trait. | An operation needs modeled request and response token fields to expose `*Pages`. The paginator continues when AWS repeats a nonempty token, so the caller must limit or stop consumption if that occurs. |
| Retries and pagination | Modeled waiters | Unavailable | Applications can call the operation that reads the state they need. | The SDK does not generate polling helpers that wait for a modeled state, such as a resource becoming available. |
| Service coverage and helpers | Lambda | Partial | The client exports 8 of 88 modeled operations, including `CreateFunction` and `UpdateFunctionCode`. | Full client generation stops at `Invoke` because the Smithy OpenAPI converter rejects its HTTP payload binding. `Invoke` sends and receives its `Payload` blob as the HTTP body. |
| Service coverage and helpers | API Gateway V2 | Partial | The client exports 20 of 103 modeled operations, including `CreateApi` and `CreateRoute`. | Full client generation stops at `ExportApi` because the operation returns a blob as the HTTP body and the OpenAPI reader requires a JSON response. |
| Service coverage and helpers | Kinesis Data Streams | Unavailable | The SDK exports no Kinesis client. | `SubscribeToShard` requires an HTTP/2 event stream. The generator treats its response as ordinary JSON. |
| Service coverage and helpers | Managed S3 multipart uploads | Unavailable | The S3 client exposes operations to start an upload, upload parts, complete it, or abort it. | The application must coordinate parts and cleanup. The SDK has no equivalent of the AWS SDK v3 `Upload` helper for parallel multipart uploads. |
| Service coverage and helpers | DynamoDB Document Client | Unavailable | The DynamoDB client accepts and returns modeled `AttributeValue` values. | The application must convert ordinary JavaScript values to and from `AttributeValue` because the SDK has no Document Client. |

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

Use the service imports and `@nomoss/aws/credentials` for ordinary AWS calls. Use `@nomoss/aws/config` to supply your own AWS settings or credential provider, and `@nomoss/aws/model` for shared AWS types such as ARNs and service errors. The `decoder`, `http-operation`, `retry`, and `signer` imports support the generated clients and Nomoss runtime; applications should call the clients through the supported imports above.

## How the SDK chooses credentials and a region

With `AWS_PROFILE` set, the Layer uses that profile for credentials even when access keys are present in the environment. If `AWS_PROFILE` is unset, it looks for `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY`, along with `AWS_SESSION_TOKEN` when present. If either key is missing, it reads the `default` profile. The region comes from `AWS_REGION` when set and otherwise from the named or default profile.

In a Lambda handler, leave `AWS_PROFILE` unset to use the function's execution role. [Lambda sets the region and temporary credentials in the environment](https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-runtime), so the same Layer can sign requests with the execution role credentials.
