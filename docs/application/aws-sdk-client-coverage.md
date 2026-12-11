# AWS SDK service client coverage

`@nomoss/aws` exports 3,735 of 4,587 operations across 61 pinned service models. It exports every operation for 55 of those services. A dash in the verification column means no call is recorded here.

For behavior shared across services, see [SDK feature support](aws-sdk-feature-support.md) and [wire protocol support](aws-sdk-protocol-support.md). For native stack management, see [AWS resource coverage](aws-resource-coverage.md).

| Service import | Operations | Verification |
| --- | --- | --- |
| [`@nomoss/aws/account`](../../tools/awsServiceResources/sources/account.json) | 18 / 18 | Live 403 `ForbiddenException` ([trace](http://localhost:16686/trace/3c1c87cbca66d52fde124a50ba77a35c)) |
| [`@nomoss/aws/acm`](../../tools/awsServiceResources/sources/acm.json) | 40 / 40 | Live reads; [HTTP fixtures](../../tests/aws/awsClient.test.ts) |
| [`@nomoss/aws/apigateway`](../../tools/awsServiceResources/sources/apigateway.json) | 124 / 124 | [HTTP fixture](../../tests/aws/awsClient.test.ts) |
| [`@nomoss/aws/apigatewayv2`](../../tools/awsServiceResources/sources/apigatewayv2.json) | 103 / 103 | [HTTP fixture](../../tests/aws/awsClient.test.ts) |
| [`@nomoss/aws/application-auto-scaling`](../../tools/awsServiceResources/sources/application-auto-scaling.json) | 14 / 14 | Live empty list ([trace](http://localhost:16686/trace/c9e278722857d4ddba7dc2b78012b824)) |
| [`@nomoss/aws/appsync`](../../tools/awsServiceResources/sources/appsync.json) | 74 / 74 | Live reads; [HTTP fixtures](../../tests/aws/awsClient.test.ts) |
| [`@nomoss/aws/auto-scaling`](../../tools/awsServiceResources/sources/auto-scaling.json) | 68 / 68 | Live empty list; [HTTP fixture](../../tests/aws/awsClient.test.ts) |
| [`@nomoss/aws/backup`](../../tools/awsServiceResources/sources/backup.json) | 115 / 115 | Live read ([trace](http://localhost:16686/trace/97052ed826adb125b090f802d92b6a9e)) |
| [`@nomoss/aws/cloudcontrol`](../../tools/awsServiceResources/sources/cloudcontrol.json) | 8 / 8 | — |
| [`@nomoss/aws/cloudformation`](../../tools/awsServiceResources/sources/cloudformation.json) | 90 / 90 | Live read ([trace](http://localhost:16686/trace/d19db7a68e4081407eedec423edff59c)) |
| [`@nomoss/aws/cloudfront`](../../tools/awsServiceResources/sources/cloudfront.json) | 167 / 167 | Live reads; [HTTP fixture](../../tests/aws/awsClient.test.ts) |
| [`@nomoss/aws/cloudtrail`](../../tools/awsServiceResources/sources/cloudtrail.json) | 60 / 60 | Live empty list and modeled rejection ([list trace](http://localhost:16686/trace/9efbacc2974ebcd6105622338b1c7c18)) |
| [`@nomoss/aws/cloudwatch`](../../tools/awsServiceResources/sources/cloudwatch.json) | 55 / 55 | — |
| [`@nomoss/aws/cloudwatch-logs`](../../tools/awsServiceResources/sources/cloudwatch-logs.json) | 118 / 118 | Live read ([trace](http://localhost:16686/trace/7aac20971bf6f74f9e821fffdf72deb4)) |
| [`@nomoss/aws/codebuild`](../../tools/awsServiceResources/sources/codebuild.json) | 59 / 59 | Live read ([trace](http://localhost:16686/trace/4523e3c1f84a81c8a049723a37cebedf)) |
| [`@nomoss/aws/codedeploy`](../../tools/awsServiceResources/sources/codedeploy.json) | 47 / 47 | Live empty list ([trace](http://localhost:16686/trace/b28549bdb711e5c889211f193dad0607)) |
| [`@nomoss/aws/codepipeline`](../../tools/awsServiceResources/sources/codepipeline.json) | 44 / 44 | Live read ([trace](http://localhost:16686/trace/a5f93b0a46e167027e2c1d3acde6a7ea)) |
| [`@nomoss/aws/cognito-identity`](../../tools/awsServiceResources/sources/cognito-identity.json) | 23 / 23 | — |
| [`@nomoss/aws/cognito-identity-provider`](../../tools/awsServiceResources/sources/cognito-identity-provider.json) | 132 / 132 | Live read ([trace](http://localhost:16686/trace/05cdaa88d97cab103ed7ddc49ee826f2)) |
| [`@nomoss/aws/config-service`](../../tools/awsServiceResources/sources/config-service.json) | 102 / 102 | Live empty list ([trace](http://localhost:16686/trace/24f781b6390c588d2f4ccc65a55e1566)) |
| [`@nomoss/aws/datasync`](../../tools/awsServiceResources/sources/datasync.json) | 53 / 53 | Live empty list ([trace](http://localhost:16686/trace/d73dde96fe50b807ecf3e18b1c5cb21d)) |
| [`@nomoss/aws/direct-connect`](../../tools/awsServiceResources/sources/direct-connect.json) | 73 / 73 | Live read ([trace](http://localhost:16686/trace/18fa611665110c127c295a03ebbe2de5)) |
| [`@nomoss/aws/dynamodb`](../../tools/awsServiceResources/sources/dynamodb.json) | 58 / 58 | — |
| [`@nomoss/aws/ec2`](../../tools/awsServiceResources/sources/ec2.json) | 43 / 811 | Live [VPC workflows](aws-resource-coverage.md#ec2-vpcs-and-subnets) |
| [`@nomoss/aws/ecr`](../../tools/awsServiceResources/sources/ecr.json) | 62 / 62 | Live read ([trace](http://localhost:16686/trace/2a9b05a299113e0e3847d7170f8b0d5d)) |
| [`@nomoss/aws/ecs`](../../tools/awsServiceResources/sources/ecs.json) | 88 / 88 | — |
| [`@nomoss/aws/efs`](../../tools/awsServiceResources/sources/efs.json) | 31 / 31 | Live read ([trace](http://localhost:16686/trace/75d549855a41c88915f6a274c1f03d1c)) |
| [`@nomoss/aws/eks`](../../tools/awsServiceResources/sources/eks.json) | 70 / 70 | Live empty list ([trace](http://localhost:16686/trace/507392fa1b410b1ff80d7766e127fc04)) |
| [`@nomoss/aws/elastic-load-balancing-v2`](../../tools/awsServiceResources/sources/elastic-load-balancing-v2.json) | 51 / 51 | Live empty list; [HTTP fixtures](../../tests/aws/awsQueryCodecs.test.ts) |
| [`@nomoss/aws/eventbridge`](../../tools/awsServiceResources/sources/eventbridge.json) | 57 / 57 | Live read ([trace](http://localhost:16686/trace/83409987edeb16e64a75e4491185f96c)) |
| [`@nomoss/aws/fsx`](../../tools/awsServiceResources/sources/fsx.json) | 48 / 48 | Live empty list ([trace](http://localhost:16686/trace/a6bc905b34bde27a3b1de15233c98278)) |
| [`@nomoss/aws/iam`](../../tools/awsServiceResources/sources/iam.json) | 180 / 180 | Live read and modeled rejection ([trace](http://localhost:16686/trace/9961167bea2fa03dcea24b7b095e425b)) |
| [`@nomoss/aws/identitystore`](../../tools/awsServiceResources/sources/identitystore.json) | 22 / 22 | Live `ListGroups` decode failure: missing `ExternalIds[].Id` ([trace](http://localhost:16686/trace/6be6db5cc5bab6851fb40763b7c93edb)) |
| [`@nomoss/aws/kinesis`](../../tools/awsServiceResources/sources/kinesis.json) | 45 / 45 | [HTTP/2 fixtures](../../tests/aws/awsKinesis.test.ts) |
| [`@nomoss/aws/kms`](../../tools/awsServiceResources/sources/kms.json) | 56 / 56 | — |
| [`@nomoss/aws/lambda`](../../tools/awsServiceResources/sources/lambda.json) | 29 / 88 | Live [function and async invocation workflows](aws-resource-coverage.md#lambda) |
| [`@nomoss/aws/organizations`](../../tools/awsServiceResources/sources/organizations.json) | 63 / 63 | Live read ([trace](http://localhost:16686/trace/49925166e593bb4f4582f9d3d53eaeea)) |
| [`@nomoss/aws/pipes`](../../tools/awsServiceResources/sources/pipes.json) | 10 / 10 | Live empty list and modeled rejection |
| [`@nomoss/aws/ram`](../../tools/awsServiceResources/sources/ram.json) | 35 / 35 | Live empty list |
| [`@nomoss/aws/rds`](../../tools/awsServiceResources/sources/rds.json) | 168 / 168 | [Local pagination check](../../attempts/dev-attempts_aws-client-validation.md#completed-work) |
| [`@nomoss/aws/route-53`](../../tools/awsServiceResources/sources/route-53.json) | 71 / 71 | Live reads and [hosted zone workflow](../../tests/aws/route53.integration.test.ts) |
| [`@nomoss/aws/route-53-domains`](../../tools/awsServiceResources/sources/route-53-domains.json) | 35 / 35 | Live modeled `UnsupportedTLD` rejection |
| [`@nomoss/aws/route53resolver`](../../tools/awsServiceResources/sources/route53resolver.json) | 72 / 72 | Live `ListResolverRules` decode failure: empty `CreatorRequestId` ([trace](http://localhost:16686/trace/d192ee96f004997895ffeffde97bd56d)) |
| [`@nomoss/aws/s3`](../../tools/awsServiceResources/sources/s3.json) | 112 / 112 | Live [bucket and object operations](../../attempts/dev-attempts_aws-client-validation.md#completed-work); [HTTP fixtures](../../tests/aws/awsS3Express.test.ts) |
| [`@nomoss/aws/s3-control`](../../tools/awsServiceResources/sources/s3-control.json) | 97 / 97 | Live empty list |
| [`@nomoss/aws/s3tables`](../../tools/awsServiceResources/sources/s3tables.json) | 49 / 49 | — |
| [`@nomoss/aws/scheduler`](../../tools/awsServiceResources/sources/scheduler.json) | 12 / 12 | — |
| [`@nomoss/aws/schemas`](../../tools/awsServiceResources/sources/schemas.json) | 31 / 31 | [HTTP fixture](../../tests/aws/awsClient.test.ts) |
| [`@nomoss/aws/secrets-manager`](../../tools/awsServiceResources/sources/secrets-manager.json) | 23 / 23 | Live read ([trace](http://localhost:16686/trace/422e350531c7d0b950bc5e46b167d1a0)) |
| [`@nomoss/aws/sfn`](../../tools/awsServiceResources/sources/stepFunctions.json) | 37 / 37 | Live read ([trace](http://localhost:16686/trace/aed9a46c67089cc31fa469ac812c15f3)) |
| [`@nomoss/aws/shield`](../../tools/awsServiceResources/sources/shield.json) | 36 / 36 | Live read ([trace](http://localhost:16686/trace/7b965483288a7324c7955729e3be7019)) |
| [`@nomoss/aws/signin`](../../tools/awsServiceResources/sources/credentials.json) | 1 / 12 | [Credential refresh fixture](../../tests/aws/awsLoginCredentials.test.ts) |
| [`@nomoss/aws/sns`](../../tools/awsServiceResources/sources/sns.json) | 42 / 42 | — |
| [`@nomoss/aws/sqs`](../../tools/awsServiceResources/sources/sqs.json) | 23 / 23 | Live [queue workflow](../../tests/awsServiceResources.integration.test.ts) |
| [`@nomoss/aws/ssm`](../../tools/awsServiceResources/sources/ssm.json) | 152 / 152 | Live reads ([trace](http://localhost:16686/trace/7b2953ece83ff0a0647811eed00e40b8)) |
| [`@nomoss/aws/sso`](../../tools/awsServiceResources/sources/credentials.json) | 1 / 4 | — |
| [`@nomoss/aws/sso-admin`](../../tools/awsServiceResources/sources/sso-admin.json) | 79 / 79 | Live read ([trace](http://localhost:16686/trace/6be6db5cc5bab6851fb40763b7c93edb)) |
| [`@nomoss/aws/sso-oidc`](../../tools/awsServiceResources/sources/credentials.json) | 1 / 4 | — |
| [`@nomoss/aws/storage-gateway`](../../tools/awsServiceResources/sources/storage-gateway.json) | 96 / 96 | Live empty list ([trace](http://localhost:16686/trace/3e04b82088afe0b2abf1383a70a4d6a7)) |
| [`@nomoss/aws/sts`](../../tools/awsServiceResources/sources/credentials.json) | 3 / 11 | Live identity read ([trace](http://localhost:16686/trace/6f33a79098eb897246d6516244839d35)) |
| [`@nomoss/aws/wafv2`](../../tools/awsServiceResources/sources/wafv2.json) | 59 / 59 | Live `ListWebACLs` decode failure: empty `Description` ([trace](http://localhost:16686/trace/a7dcb2f0395bd47fdecdba80062887c3)) |

## Service features beyond operation counts

| Feature | Status | Scope |
| --- | --- | --- |
| S3 request routing | Partial | Supports ordinary buckets, regional access point and Outposts ARNs, and directory buckets. Multi-Region Access Point and Object Lambda ARNs are unavailable. An AWS bucket region error leaves the configured region in place. |
| S3 Express session signing | Supported | The SDK refreshes directory bucket sessions for operations that require them. The configured identity needs `s3express:CreateSession`. |
| S3 presigned URLs | Unavailable | The SDK has no helper for creating a signed URL that another party can use. |
| S3 managed multipart uploads | Unavailable | The client exposes multipart operations. Applications coordinate parallel parts and cleanup. |
| Kinesis subscription recovery | Partial | `SubscribeToShard` uses HTTP/2 and yields an Effect stream. The application opens the next subscription with the last continuation sequence number it received. |
| Lambda streamed invocation results | Unavailable | `Invoke` returns buffered bytes, modeled headers, and HTTP status. The client does not export `InvokeWithResponseStream`. |
| DynamoDB Document Client | Unavailable | The DynamoDB client accepts modeled `AttributeValue` values. Applications convert ordinary JavaScript values themselves. |
| SQS message MD5 verification | Unavailable | The client exposes the modeled MD5 values. Applications verify message integrity themselves. |
