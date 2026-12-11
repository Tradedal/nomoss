# AWS SDK service client coverage

| Coverage | Services |
| --- | ---: |
| [Clients exporting all modeled operations](#full-operation-coverage) | 103 |
| [Services without a client](#missing-clients) | 332 |
| Total in the AWS model catalog | 435 |

The catalog count uses AWS API Models revision `1b9ff13`. Operation counts use the models pinned by each client. The verification column records calls separately from export coverage. For stack management, see [AWS resource coverage](aws-resource-coverage.md).

## Missing clients

| Services | Remaining work |
| ---: | --- |
| 329 | At least one wire protocol is already implemented. Add pinned manifests and package exports, then [generate and validate in batches](../../tools/awsServiceResources/README.md#generate-aws-service-clients). Individual operations can require additional protocol support. |
| 3 | CloudWatch Omni, EventBridge V2, and Partner Central Revenue Measurement offer only [Smithy RPC v2 CBOR](aws-sdk-feature-support.md#wire-protocols). Add CBOR support before generating these clients. |

## Service features

### Supported

| Feature | Available behavior |
| --- | --- |
| S3 Express session signing | The SDK renews directory bucket sessions for callers with `s3express:CreateSession`. |
| S3 multipart operations | Callers can create an upload, upload parts, and complete or abort the upload. |
| Kinesis subscriptions | `SubscribeToShard` streams records over HTTP/2. Callers can reopen a subscription using the last continuation sequence number. |
| Lambda invocation | `Invoke` returns response bytes, modeled headers, and HTTP status. `InvokeWithResponseStream` yields payload chunks and the completion event. |
| CodeArtifact asset downloads | `GetPackageVersionAsset` returns package metadata before the caller reads the asset stream. |
| SES v2 multi-region sending | `SendEmail` uses SigV4a when the caller supplies a global sending ID. |
| Bedrock Runtime bidirectional inference | `InvokeModelWithBidirectionalStream` can return model events while the caller is still sending input. |
| DynamoDB attribute values | Operations accept modeled `AttributeValue` values. |
| SQS message checksum fields | Responses expose the MD5 values returned by SQS. |

### Partial

| Feature | Available behavior | Remaining |
| --- | --- | --- |
| S3 request routing | Ordinary and directory buckets, regional access point ARNs, and Outposts ARNs. | Multi-Region Access Point and Object Lambda ARNs, and retrying in the bucket region reported by S3. |

### Unavailable

| Feature | Remaining |
| --- | --- |
| S3 presigning | Create signed URLs for operations such as object uploads and downloads. |
| S3 managed multipart uploads | Coordinate parallel parts and cleanup for callers. |
| Kinesis automatic recovery | Reopen an interrupted subscription from the last continuation sequence number. |
| DynamoDB Document Client | Convert ordinary JavaScript values to and from `AttributeValue`. |
| SQS automatic MD5 verification | Validate the message against the checksum returned by SQS. |

## Full operation coverage

<details>
<summary>103 client imports and their call verification</summary>

A blank verification cell means no call is recorded here.

| Service import | Published / modeled | Verification |
| --- | ---: | --- |
| [`@nomoss/aws/accessanalyzer`](../../tools/awsServiceResources/sources/accessanalyzer.json) | 39 / 39 | |
| [`@nomoss/aws/account`](../../tools/awsServiceResources/sources/account.json) | 18 / 18 | Live 403 `ForbiddenException` ([trace](http://localhost:16686/trace/3c1c87cbca66d52fde124a50ba77a35c)) |
| [`@nomoss/aws/acm`](../../tools/awsServiceResources/sources/acm.json) | 40 / 40 | Live reads; [HTTP fixtures](../../tests/aws/awsClient.test.ts) |
| [`@nomoss/aws/acm-pca`](../../tools/awsServiceResources/sources/acm-pca.json) | 23 / 23 | |
| [`@nomoss/aws/apigateway`](../../tools/awsServiceResources/sources/apigateway.json) | 124 / 124 | [HTTP fixture](../../tests/aws/awsClient.test.ts) |
| [`@nomoss/aws/apigatewayv2`](../../tools/awsServiceResources/sources/apigatewayv2.json) | 103 / 103 | [HTTP fixture](../../tests/aws/awsClient.test.ts) |
| [`@nomoss/aws/appconfig`](../../tools/awsServiceResources/sources/appconfig.json) | 56 / 56 | |
| [`@nomoss/aws/appconfigdata`](../../tools/awsServiceResources/sources/appconfigdata.json) | 2 / 2 | |
| [`@nomoss/aws/application-auto-scaling`](../../tools/awsServiceResources/sources/application-auto-scaling.json) | 14 / 14 | Live empty list ([trace](http://localhost:16686/trace/c9e278722857d4ddba7dc2b78012b824)) |
| [`@nomoss/aws/appsync`](../../tools/awsServiceResources/sources/appsync.json) | 74 / 74 | Live reads; [HTTP fixtures](../../tests/aws/awsClient.test.ts) |
| [`@nomoss/aws/athena`](../../tools/awsServiceResources/sources/athena.json) | 70 / 70 | |
| [`@nomoss/aws/auto-scaling`](../../tools/awsServiceResources/sources/auto-scaling.json) | 68 / 68 | Live empty list; [HTTP fixture](../../tests/aws/awsClient.test.ts) |
| [`@nomoss/aws/backup`](../../tools/awsServiceResources/sources/backup.json) | 115 / 115 | Live read ([trace](http://localhost:16686/trace/97052ed826adb125b090f802d92b6a9e)) |
| [`@nomoss/aws/batch`](../../tools/awsServiceResources/sources/batch.json) | 48 / 48 | |
| [`@nomoss/aws/bedrock-runtime`](../../tools/awsServiceResources/sources/bedrock-runtime.json) | 11 / 11 | [Bidirectional streaming fixture](../../attempts/dev-attempts_aws-client-protocols.md#completed-work) |
| [`@nomoss/aws/budgets`](../../tools/awsServiceResources/sources/budgets.json) | 26 / 26 | |
| [`@nomoss/aws/cloudcontrol`](../../tools/awsServiceResources/sources/cloudcontrol.json) | 8 / 8 | |
| [`@nomoss/aws/cloudformation`](../../tools/awsServiceResources/sources/cloudformation.json) | 90 / 90 | Live read ([trace](http://localhost:16686/trace/d19db7a68e4081407eedec423edff59c)) |
| [`@nomoss/aws/cloudfront`](../../tools/awsServiceResources/sources/cloudfront.json) | 167 / 167 | Live reads; [HTTP fixture](../../tests/aws/awsClient.test.ts) |
| [`@nomoss/aws/cloudtrail`](../../tools/awsServiceResources/sources/cloudtrail.json) | 60 / 60 | Live empty list and modeled rejection ([list trace](http://localhost:16686/trace/9efbacc2974ebcd6105622338b1c7c18)) |
| [`@nomoss/aws/cloudwatch`](../../tools/awsServiceResources/sources/cloudwatch.json) | 55 / 55 | |
| [`@nomoss/aws/cloudwatch-logs`](../../tools/awsServiceResources/sources/cloudwatch-logs.json) | 118 / 118 | Live read ([trace](http://localhost:16686/trace/7aac20971bf6f74f9e821fffdf72deb4)) |
| [`@nomoss/aws/codeartifact`](../../tools/awsServiceResources/sources/codeartifact.json) | 48 / 48 | [Download fixture](../../tests/aws/awsClient.test.ts) |
| [`@nomoss/aws/codebuild`](../../tools/awsServiceResources/sources/codebuild.json) | 59 / 59 | Live read ([trace](http://localhost:16686/trace/4523e3c1f84a81c8a049723a37cebedf)) |
| [`@nomoss/aws/codeconnections`](../../tools/awsServiceResources/sources/codeconnections.json) | 27 / 27 | |
| [`@nomoss/aws/codedeploy`](../../tools/awsServiceResources/sources/codedeploy.json) | 47 / 47 | Live empty list ([trace](http://localhost:16686/trace/b28549bdb711e5c889211f193dad0607)) |
| [`@nomoss/aws/codepipeline`](../../tools/awsServiceResources/sources/codepipeline.json) | 44 / 44 | Live read ([trace](http://localhost:16686/trace/a5f93b0a46e167027e2c1d3acde6a7ea)) |
| [`@nomoss/aws/cognito-identity`](../../tools/awsServiceResources/sources/cognito-identity.json) | 23 / 23 | |
| [`@nomoss/aws/cognito-identity-provider`](../../tools/awsServiceResources/sources/cognito-identity-provider.json) | 132 / 132 | Live read ([trace](http://localhost:16686/trace/05cdaa88d97cab103ed7ddc49ee826f2)) |
| [`@nomoss/aws/compute-optimizer`](../../tools/awsServiceResources/sources/compute-optimizer.json) | 28 / 28 | |
| [`@nomoss/aws/config-service`](../../tools/awsServiceResources/sources/config-service.json) | 102 / 102 | Live empty list ([trace](http://localhost:16686/trace/24f781b6390c588d2f4ccc65a55e1566)) |
| [`@nomoss/aws/cost-and-usage-report-service`](../../tools/awsServiceResources/sources/cost-and-usage-report-service.json) | 7 / 7 | |
| [`@nomoss/aws/cost-explorer`](../../tools/awsServiceResources/sources/cost-explorer.json) | 47 / 47 | |
| [`@nomoss/aws/cost-optimization-hub`](../../tools/awsServiceResources/sources/cost-optimization-hub.json) | 8 / 8 | |
| [`@nomoss/aws/datasync`](../../tools/awsServiceResources/sources/datasync.json) | 53 / 53 | Live empty list ([trace](http://localhost:16686/trace/d73dde96fe50b807ecf3e18b1c5cb21d)) |
| [`@nomoss/aws/direct-connect`](../../tools/awsServiceResources/sources/direct-connect.json) | 73 / 73 | Live read ([trace](http://localhost:16686/trace/18fa611665110c127c295a03ebbe2de5)) |
| [`@nomoss/aws/docdb`](../../tools/awsServiceResources/sources/docdb.json) | 56 / 56 | |
| [`@nomoss/aws/dynamodb`](../../tools/awsServiceResources/sources/dynamodb.json) | 58 / 58 | |
| [`@nomoss/aws/dynamodb-streams`](../../tools/awsServiceResources/sources/dynamodb-streams.json) | 4 / 4 | |
| [`@nomoss/aws/ec2`](../../tools/awsServiceResources/sources/ec2.json) | 811 / 811 | Live [VPC workflows](aws-resource-coverage.md#ec2-vpcs-and-subnets) |
| [`@nomoss/aws/ecr`](../../tools/awsServiceResources/sources/ecr.json) | 62 / 62 | Live read ([trace](http://localhost:16686/trace/2a9b05a299113e0e3847d7170f8b0d5d)) |
| [`@nomoss/aws/ecr-public`](../../tools/awsServiceResources/sources/ecr-public.json) | 23 / 23 | |
| [`@nomoss/aws/ecs`](../../tools/awsServiceResources/sources/ecs.json) | 88 / 88 | |
| [`@nomoss/aws/efs`](../../tools/awsServiceResources/sources/efs.json) | 31 / 31 | Live read ([trace](http://localhost:16686/trace/75d549855a41c88915f6a274c1f03d1c)) |
| [`@nomoss/aws/eks`](../../tools/awsServiceResources/sources/eks.json) | 70 / 70 | Live empty list ([trace](http://localhost:16686/trace/507392fa1b410b1ff80d7766e127fc04)) |
| [`@nomoss/aws/elastic-load-balancing-v2`](../../tools/awsServiceResources/sources/elastic-load-balancing-v2.json) | 51 / 51 | Live empty list; [HTTP fixtures](../../tests/aws/awsQueryCodecs.test.ts) |
| [`@nomoss/aws/elasticache`](../../tools/awsServiceResources/sources/elasticache.json) | 77 / 77 | |
| [`@nomoss/aws/eventbridge`](../../tools/awsServiceResources/sources/eventbridge.json) | 57 / 57 | Live read ([trace](http://localhost:16686/trace/83409987edeb16e64a75e4491185f96c)) |
| [`@nomoss/aws/firehose`](../../tools/awsServiceResources/sources/firehose.json) | 12 / 12 | |
| [`@nomoss/aws/fsx`](../../tools/awsServiceResources/sources/fsx.json) | 48 / 48 | Live empty list ([trace](http://localhost:16686/trace/a6bc905b34bde27a3b1de15233c98278)) |
| [`@nomoss/aws/global-accelerator`](../../tools/awsServiceResources/sources/global-accelerator.json) | 56 / 56 | |
| [`@nomoss/aws/glue`](../../tools/awsServiceResources/sources/glue.json) | 306 / 306 | |
| [`@nomoss/aws/guardduty`](../../tools/awsServiceResources/sources/guardduty.json) | 102 / 102 | |
| [`@nomoss/aws/iam`](../../tools/awsServiceResources/sources/iam.json) | 180 / 180 | Live read and modeled rejection ([trace](http://localhost:16686/trace/9961167bea2fa03dcea24b7b095e425b)) |
| [`@nomoss/aws/identitystore`](../../tools/awsServiceResources/sources/identitystore.json) | 22 / 22 | Live `ListGroups` decode failure: missing `ExternalIds[].Id` ([trace](http://localhost:16686/trace/6be6db5cc5bab6851fb40763b7c93edb)) |
| [`@nomoss/aws/inspector2`](../../tools/awsServiceResources/sources/inspector2.json) | 84 / 84 | |
| [`@nomoss/aws/kafka`](../../tools/awsServiceResources/sources/kafka.json) | 64 / 64 | |
| [`@nomoss/aws/kafkaconnect`](../../tools/awsServiceResources/sources/kafkaconnect.json) | 21 / 21 | |
| [`@nomoss/aws/kinesis`](../../tools/awsServiceResources/sources/kinesis.json) | 45 / 45 | [HTTP/2 fixtures](../../tests/aws/awsKinesis.test.ts) |
| [`@nomoss/aws/kms`](../../tools/awsServiceResources/sources/kms.json) | 56 / 56 | |
| [`@nomoss/aws/lambda`](../../tools/awsServiceResources/sources/lambda.json) | 88 / 88 | Live [function and async invocation workflows](aws-resource-coverage.md#lambda); [streaming fixture](../../tests/aws/awsEventStream.test.ts) |
| [`@nomoss/aws/macie2`](../../tools/awsServiceResources/sources/macie2.json) | 81 / 81 | |
| [`@nomoss/aws/network-firewall`](../../tools/awsServiceResources/sources/network-firewall.json) | 85 / 85 | |
| [`@nomoss/aws/opensearch`](../../tools/awsServiceResources/sources/opensearch.json) | 102 / 102 | |
| [`@nomoss/aws/opensearchserverless`](../../tools/awsServiceResources/sources/opensearchserverless.json) | 54 / 54 | |
| [`@nomoss/aws/organizations`](../../tools/awsServiceResources/sources/organizations.json) | 63 / 63 | Live read ([trace](http://localhost:16686/trace/49925166e593bb4f4582f9d3d53eaeea)) |
| [`@nomoss/aws/pipes`](../../tools/awsServiceResources/sources/pipes.json) | 10 / 10 | Live empty list and modeled rejection |
| [`@nomoss/aws/ram`](../../tools/awsServiceResources/sources/ram.json) | 35 / 35 | Live empty list |
| [`@nomoss/aws/rds`](../../tools/awsServiceResources/sources/rds.json) | 168 / 168 | [Local pagination check](../../attempts/dev-attempts_aws-client-validation.md#completed-work) |
| [`@nomoss/aws/rds-data`](../../tools/awsServiceResources/sources/rds-data.json) | 6 / 6 | |
| [`@nomoss/aws/redshift`](../../tools/awsServiceResources/sources/redshift.json) | 145 / 145 | |
| [`@nomoss/aws/redshift-data`](../../tools/awsServiceResources/sources/redshift-data.json) | 12 / 12 | |
| [`@nomoss/aws/redshift-serverless`](../../tools/awsServiceResources/sources/redshift-serverless.json) | 65 / 65 | |
| [`@nomoss/aws/resource-explorer-2`](../../tools/awsServiceResources/sources/resource-explorer-2.json) | 32 / 32 | |
| [`@nomoss/aws/resource-groups`](../../tools/awsServiceResources/sources/resource-groups.json) | 23 / 23 | |
| [`@nomoss/aws/resource-groups-tagging-api`](../../tools/awsServiceResources/sources/resource-groups-tagging-api.json) | 9 / 9 | |
| [`@nomoss/aws/route-53`](../../tools/awsServiceResources/sources/route-53.json) | 71 / 71 | Live reads and [hosted zone workflow](../../tests/aws/route53.integration.test.ts) |
| [`@nomoss/aws/route-53-domains`](../../tools/awsServiceResources/sources/route-53-domains.json) | 35 / 35 | Live modeled `UnsupportedTLD` rejection |
| [`@nomoss/aws/route53resolver`](../../tools/awsServiceResources/sources/route53resolver.json) | 72 / 72 | Live `ListResolverRules` decode failure: empty `CreatorRequestId` ([trace](http://localhost:16686/trace/d192ee96f004997895ffeffde97bd56d)) |
| [`@nomoss/aws/s3`](../../tools/awsServiceResources/sources/s3.json) | 112 / 112 | Live [bucket and object operations](../../attempts/dev-attempts_aws-client-validation.md#completed-work); [HTTP fixtures](../../tests/aws/awsS3Express.test.ts) |
| [`@nomoss/aws/s3-control`](../../tools/awsServiceResources/sources/s3-control.json) | 97 / 97 | Live empty list |
| [`@nomoss/aws/s3tables`](../../tools/awsServiceResources/sources/s3tables.json) | 49 / 49 | |
| [`@nomoss/aws/savingsplans`](../../tools/awsServiceResources/sources/savingsplans.json) | 10 / 10 | |
| [`@nomoss/aws/scheduler`](../../tools/awsServiceResources/sources/scheduler.json) | 12 / 12 | |
| [`@nomoss/aws/schemas`](../../tools/awsServiceResources/sources/schemas.json) | 31 / 31 | [HTTP fixture](../../tests/aws/awsClient.test.ts) |
| [`@nomoss/aws/secrets-manager`](../../tools/awsServiceResources/sources/secrets-manager.json) | 23 / 23 | Live read ([trace](http://localhost:16686/trace/422e350531c7d0b950bc5e46b167d1a0)) |
| [`@nomoss/aws/securityhub`](../../tools/awsServiceResources/sources/securityhub.json) | 123 / 123 | [Findings fixture](../../attempts/dev-attempts_aws-client-protocols.md#completed-work) |
| [`@nomoss/aws/service-quotas`](../../tools/awsServiceResources/sources/service-quotas.json) | 26 / 26 | |
| [`@nomoss/aws/sesv2`](../../tools/awsServiceResources/sources/sesv2.json) | 116 / 116 | [Signing fixtures](../../attempts/dev-attempts_aws-client-protocols.md#completed-work) |
| [`@nomoss/aws/sfn`](../../tools/awsServiceResources/sources/stepFunctions.json) | 37 / 37 | Live read ([trace](http://localhost:16686/trace/aed9a46c67089cc31fa469ac812c15f3)) |
| [`@nomoss/aws/shield`](../../tools/awsServiceResources/sources/shield.json) | 36 / 36 | Live read ([trace](http://localhost:16686/trace/7b965483288a7324c7955729e3be7019)) |
| [`@nomoss/aws/signin`](../../tools/awsServiceResources/sources/credentials.json) | 12 / 12 | [Credential refresh fixture](../../tests/aws/awsLoginCredentials.test.ts) |
| [`@nomoss/aws/sns`](../../tools/awsServiceResources/sources/sns.json) | 42 / 42 | |
| [`@nomoss/aws/sqs`](../../tools/awsServiceResources/sources/sqs.json) | 23 / 23 | Live [queue workflow](../../tests/awsServiceResources.integration.test.ts) |
| [`@nomoss/aws/ssm`](../../tools/awsServiceResources/sources/ssm.json) | 152 / 152 | Live reads ([trace](http://localhost:16686/trace/7b2953ece83ff0a0647811eed00e40b8)) |
| [`@nomoss/aws/sso`](../../tools/awsServiceResources/sources/credentials.json) | 4 / 4 | |
| [`@nomoss/aws/sso-admin`](../../tools/awsServiceResources/sources/sso-admin.json) | 79 / 79 | Live read ([trace](http://localhost:16686/trace/6be6db5cc5bab6851fb40763b7c93edb)) |
| [`@nomoss/aws/sso-oidc`](../../tools/awsServiceResources/sources/credentials.json) | 4 / 4 | |
| [`@nomoss/aws/storage-gateway`](../../tools/awsServiceResources/sources/storage-gateway.json) | 96 / 96 | Live empty list ([trace](http://localhost:16686/trace/3e04b82088afe0b2abf1383a70a4d6a7)) |
| [`@nomoss/aws/sts`](../../tools/awsServiceResources/sources/credentials.json) | 11 / 11 | Live identity read ([trace](http://localhost:16686/trace/6f33a79098eb897246d6516244839d35)) |
| [`@nomoss/aws/transfer`](../../tools/awsServiceResources/sources/transfer.json) | 71 / 71 | |
| [`@nomoss/aws/wafv2`](../../tools/awsServiceResources/sources/wafv2.json) | 59 / 59 | Live `ListWebACLs` decode failure: empty `Description` ([trace](http://localhost:16686/trace/a7dcb2f0395bd47fdecdba80062887c3)) |
| [`@nomoss/aws/xray`](../../tools/awsServiceResources/sources/xray.json) | 38 / 38 | |

</details>
