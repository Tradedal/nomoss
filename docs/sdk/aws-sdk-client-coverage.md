# AWS SDK service coverage

[`@nomoss/aws-sdk`](../../providers/aws/sdk/README.md#installation) provides Effect-native clients for 455 of the 457 services in the [AWS API catalog at revision `2db7585`](https://github.com/aws/api-models-aws/tree/2db75858fb106a3570a7f936172e785c7b2f12c1/models). Each client exposes the operations in its service model as Effects with typed results and errors.

Assurance and Context require support for CBOR event streams before Nomoss can generate their clients. See [wire protocols](aws-sdk-feature-support.md#wire-protocols).

## Find a service operation

Open the service directory in the [client catalog](../../providers/aws/sdk/generated/clients) and look up the operation in `client.ts`. The directory name is the service's [import path](../../providers/aws/sdk/README.md#service-imports) after `@nomoss/aws-sdk/`. For example, [S3](../../providers/aws/sdk/generated/clients/s3/client.ts) exports `makeS3Client` from `@nomoss/aws-sdk/s3`. The client method for AWS `HeadObject` is `headObject`. For that operation alone, import `makeHeadObject`.

For infrastructure that Nomoss manages across deployments, see [AWS resource coverage](../providers/aws-resource-coverage.md).

## S3

The S3 client accepts general purpose and directory bucket names, regional access point ARNs and Outposts ARNs. For S3 Express directory buckets, the client needs `s3express:CreateSession` to obtain and renew sessions. Multi-Region Access Point and Object Lambda ARNs require another client.

If S3 reports a different bucket region, the application must retry the request in that region. Presigned upload and download URLs require a separate presigner.

### Multipart uploads

The application controls concurrency and tracks completed parts. Pass the upload ID from `createMultipartUpload` to each `uploadPart` call. Save each part number with the ETag that S3 returns.

To finish the upload, sort the pairs by part number from lowest to highest and pass them to `completeMultipartUpload`. To discard the uploaded parts, call `abortMultipartUpload`.

## Route 53 DNSSEC

Route 53 requires an active key that signs the DNSKEY records for the [public hosted zone](../providers/aws-resource-coverage.md#web-applications-and-dns). Import `makeRoute53Client` from `@nomoss/aws-sdk/route-53`. If the zone needs a key, call `createKeySigningKey` with the KMS key ARN. Once the key is active, pass the hosted zone ID to `enableHostedZoneDNSSEC`.

## DynamoDB items

The client uses DynamoDB's `AttributeValue` format. Encode each item attribute before you write it and decode it after a read. For example, the string `"Notebook"` becomes `{ S: "Notebook" }`.

## SQS message checksums

SQS returns the message body checksum in `MD5OfMessageBody` after `sendMessage` and in `MD5OfBody` on each message from `receiveMessage`. To verify the body, the application compares its own MD5 digest with the returned value.

## SES v2 across regions

Pass the ID that SES assigns to the multi-region configuration as `EndpointId` to `sendEmail` on the `@nomoss/aws-sdk/sesv2` client. The SDK signs the request with [SigV4a](aws-sdk-feature-support.md#request-signatures).

<a id="streaming-responses"></a>

## Response streams

Kinesis subscriptions and bidirectional Bedrock requests require the [Node.js HTTP/2 client](aws-sdk-feature-support.md#http-clients-and-streams).

| Service | Operation | How to consume the response |
| --- | --- | --- |
| Bedrock Runtime | `InvokeModelWithBidirectionalStream` | Read model events while you send input. |
| CodeArtifact | `GetPackageVersionAsset` | Read asset metadata from the headers before you consume the body stream. |
| Kinesis | `SubscribeToShard` | Save `ContinuationSequenceNumber` from each event. After an interruption, the application reopens the subscription with that value in `StartingPosition.SequenceNumber`. |
| Lambda | `InvokeWithResponseStream` | Read payload chunks followed by a completion event. Use `Invoke` for a single response with payload bytes, headers and HTTP status. |
