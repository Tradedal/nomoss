# AWS SDK service client coverage

| Coverage | Services |
| --- | ---: |
| [Clients exporting all modeled operations](#full-operation-coverage) | 435 |
| Services without a client | 0 |
| Total in the AWS model catalog | 435 |

The catalog count uses AWS API Models revision `1b9ff13`. Operation counts use the models pinned by each client. Live checks send requests to AWS. Fixtures exercise the generated client with local responses. For resources a stack can create, update, or remove, see [AWS resource coverage](aws-resource-coverage.md).

Counts include operations that Smithy attaches to the service or its resources. For example, HealthLake exposes 26 operations. Its model file also contains five operations from a separate namespace that the service does not reference.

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
<summary>435 client imports and their call verification</summary>

A blank verification cell means no call is recorded here.

| Service import | Published / modeled | Verification |
| --- | ---: | --- |
| [`@nomoss/aws-sdk/accessanalyzer`](../../tools/awsServiceResources/sources/accessanalyzer.json) | 39 / 39 | |
| [`@nomoss/aws-sdk/account`](../../tools/awsServiceResources/sources/account.json) | 18 / 18 | Live 403 `ForbiddenException` ([trace](http://localhost:16686/trace/3c1c87cbca66d52fde124a50ba77a35c)) |
| [`@nomoss/aws-sdk/account-access`](../../tools/awsServiceResources/sources/account-access.json) | 11 / 11 | |
| [`@nomoss/aws-sdk/acm`](../../tools/awsServiceResources/sources/acm.json) | 40 / 40 | Live reads; [HTTP fixtures](../../tests/aws/awsClient.test.ts) |
| [`@nomoss/aws-sdk/acm-pca`](../../tools/awsServiceResources/sources/acm-pca.json) | 23 / 23 | |
| [`@nomoss/aws-sdk/agent-registry`](../../tools/awsServiceResources/sources/agent-registry.json) | 3 / 3 | |
| [`@nomoss/aws-sdk/agent-registry-control`](../../tools/awsServiceResources/sources/agent-registry-control.json) | 15 / 15 | |
| [`@nomoss/aws-sdk/aiops`](../../tools/awsServiceResources/sources/aiops.json) | 11 / 11 | |
| [`@nomoss/aws-sdk/amp`](../../tools/awsServiceResources/sources/amp.json) | 44 / 44 | |
| [`@nomoss/aws-sdk/amplify`](../../tools/awsServiceResources/sources/amplify.json) | 37 / 37 | |
| [`@nomoss/aws-sdk/amplifybackend`](../../tools/awsServiceResources/sources/amplifybackend.json) | 31 / 31 | |
| [`@nomoss/aws-sdk/amplifyuibuilder`](../../tools/awsServiceResources/sources/amplifyuibuilder.json) | 28 / 28 | |
| [`@nomoss/aws-sdk/apigateway`](../../tools/awsServiceResources/sources/apigateway.json) | 124 / 124 | [HTTP fixture](../../tests/aws/awsClient.test.ts) |
| [`@nomoss/aws-sdk/apigatewaymanagementapi`](../../tools/awsServiceResources/sources/apigatewaymanagementapi.json) | 3 / 3 | |
| [`@nomoss/aws-sdk/apigatewayv2`](../../tools/awsServiceResources/sources/apigatewayv2.json) | 103 / 103 | [HTTP fixture](../../tests/aws/awsClient.test.ts) |
| [`@nomoss/aws-sdk/app-mesh`](../../tools/awsServiceResources/sources/app-mesh.json) | 38 / 38 | |
| [`@nomoss/aws-sdk/appconfig`](../../tools/awsServiceResources/sources/appconfig.json) | 56 / 56 | |
| [`@nomoss/aws-sdk/appconfigdata`](../../tools/awsServiceResources/sources/appconfigdata.json) | 2 / 2 | |
| [`@nomoss/aws-sdk/appfabric`](../../tools/awsServiceResources/sources/appfabric.json) | 26 / 26 | |
| [`@nomoss/aws-sdk/appflow`](../../tools/awsServiceResources/sources/appflow.json) | 25 / 25 | |
| [`@nomoss/aws-sdk/appintegrations`](../../tools/awsServiceResources/sources/appintegrations.json) | 23 / 23 | |
| [`@nomoss/aws-sdk/application-auto-scaling`](../../tools/awsServiceResources/sources/application-auto-scaling.json) | 14 / 14 | Live empty list ([trace](http://localhost:16686/trace/c9e278722857d4ddba7dc2b78012b824)) |
| [`@nomoss/aws-sdk/application-discovery-service`](../../tools/awsServiceResources/sources/application-discovery-service.json) | 28 / 28 | |
| [`@nomoss/aws-sdk/application-insights`](../../tools/awsServiceResources/sources/application-insights.json) | 33 / 33 | |
| [`@nomoss/aws-sdk/application-signals`](../../tools/awsServiceResources/sources/application-signals.json) | 30 / 30 | |
| [`@nomoss/aws-sdk/applicationcostprofiler`](../../tools/awsServiceResources/sources/applicationcostprofiler.json) | 6 / 6 | |
| [`@nomoss/aws-sdk/apprunner`](../../tools/awsServiceResources/sources/apprunner.json) | 37 / 37 | |
| [`@nomoss/aws-sdk/appstream`](../../tools/awsServiceResources/sources/appstream.json) | 89 / 89 | |
| [`@nomoss/aws-sdk/appsync`](../../tools/awsServiceResources/sources/appsync.json) | 74 / 74 | Live reads; [HTTP fixtures](../../tests/aws/awsClient.test.ts) |
| [`@nomoss/aws-sdk/arc-region-switch`](../../tools/awsServiceResources/sources/arc-region-switch.json) | 22 / 22 | |
| [`@nomoss/aws-sdk/arc-zonal-shift`](../../tools/awsServiceResources/sources/arc-zonal-shift.json) | 15 / 15 | |
| [`@nomoss/aws-sdk/artifact`](../../tools/awsServiceResources/sources/artifact.json) | 17 / 17 | |
| [`@nomoss/aws-sdk/athena`](../../tools/awsServiceResources/sources/athena.json) | 70 / 70 | |
| [`@nomoss/aws-sdk/auditmanager`](../../tools/awsServiceResources/sources/auditmanager.json) | 62 / 62 | |
| [`@nomoss/aws-sdk/auto-scaling`](../../tools/awsServiceResources/sources/auto-scaling.json) | 68 / 68 | Live empty list; [HTTP fixture](../../tests/aws/awsClient.test.ts) |
| [`@nomoss/aws-sdk/auto-scaling-plans`](../../tools/awsServiceResources/sources/auto-scaling-plans.json) | 6 / 6 | |
| [`@nomoss/aws-sdk/aws-signer`](../../tools/awsServiceResources/sources/signer.json) | 19 / 19 | |
| [`@nomoss/aws-sdk/b2bi`](../../tools/awsServiceResources/sources/b2bi.json) | 30 / 30 | |
| [`@nomoss/aws-sdk/backup`](../../tools/awsServiceResources/sources/backup.json) | 115 / 115 | Live read ([trace](http://localhost:16686/trace/97052ed826adb125b090f802d92b6a9e)) |
| [`@nomoss/aws-sdk/backup-gateway`](../../tools/awsServiceResources/sources/backup-gateway.json) | 25 / 25 | |
| [`@nomoss/aws-sdk/backupsearch`](../../tools/awsServiceResources/sources/backupsearch.json) | 12 / 12 | |
| [`@nomoss/aws-sdk/batch`](../../tools/awsServiceResources/sources/batch.json) | 48 / 48 | |
| [`@nomoss/aws-sdk/bcm-dashboards`](../../tools/awsServiceResources/sources/bcm-dashboards.json) | 15 / 15 | |
| [`@nomoss/aws-sdk/bcm-data-exports`](../../tools/awsServiceResources/sources/bcm-data-exports.json) | 12 / 12 | |
| [`@nomoss/aws-sdk/bcm-pricing-calculator`](../../tools/awsServiceResources/sources/bcm-pricing-calculator.json) | 36 / 36 | |
| [`@nomoss/aws-sdk/bcm-recommended-actions`](../../tools/awsServiceResources/sources/bcm-recommended-actions.json) | 1 / 1 | |
| [`@nomoss/aws-sdk/bedrock`](../../tools/awsServiceResources/sources/bedrock.json) | 108 / 108 | |
| [`@nomoss/aws-sdk/bedrock-agent`](../../tools/awsServiceResources/sources/bedrock-agent.json) | 86 / 86 | |
| [`@nomoss/aws-sdk/bedrock-agent-runtime`](../../tools/awsServiceResources/sources/bedrock-agent-runtime.json) | 35 / 35 | |
| [`@nomoss/aws-sdk/bedrock-agentcore`](../../tools/awsServiceResources/sources/bedrock-agentcore.json) | 67 / 67 | |
| [`@nomoss/aws-sdk/bedrock-agentcore-control`](../../tools/awsServiceResources/sources/bedrock-agentcore-control.json) | 172 / 172 | |
| [`@nomoss/aws-sdk/bedrock-data-automation`](../../tools/awsServiceResources/sources/bedrock-data-automation.json) | 27 / 27 | |
| [`@nomoss/aws-sdk/bedrock-data-automation-runtime`](../../tools/awsServiceResources/sources/bedrock-data-automation-runtime.json) | 6 / 6 | |
| [`@nomoss/aws-sdk/bedrock-runtime`](../../tools/awsServiceResources/sources/bedrock-runtime.json) | 11 / 11 | [Bidirectional streaming fixture](../../attempts/dev-attempts_aws-client-protocols.md#completed-work) |
| [`@nomoss/aws-sdk/billing`](../../tools/awsServiceResources/sources/billing.json) | 32 / 32 | |
| [`@nomoss/aws-sdk/billingconductor`](../../tools/awsServiceResources/sources/billingconductor.json) | 34 / 34 | |
| [`@nomoss/aws-sdk/braket`](../../tools/awsServiceResources/sources/braket.json) | 17 / 17 | |
| [`@nomoss/aws-sdk/budgets`](../../tools/awsServiceResources/sources/budgets.json) | 26 / 26 | |
| [`@nomoss/aws-sdk/chatbot`](../../tools/awsServiceResources/sources/chatbot.json) | 34 / 34 | |
| [`@nomoss/aws-sdk/chime`](../../tools/awsServiceResources/sources/chime.json) | 62 / 62 | |
| [`@nomoss/aws-sdk/chime-sdk-identity`](../../tools/awsServiceResources/sources/chime-sdk-identity.json) | 30 / 30 | |
| [`@nomoss/aws-sdk/chime-sdk-media-pipelines`](../../tools/awsServiceResources/sources/chime-sdk-media-pipelines.json) | 31 / 31 | |
| [`@nomoss/aws-sdk/chime-sdk-meetings`](../../tools/awsServiceResources/sources/chime-sdk-meetings.json) | 16 / 16 | |
| [`@nomoss/aws-sdk/chime-sdk-messaging`](../../tools/awsServiceResources/sources/chime-sdk-messaging.json) | 51 / 51 | |
| [`@nomoss/aws-sdk/chime-sdk-voice`](../../tools/awsServiceResources/sources/chime-sdk-voice.json) | 96 / 96 | |
| [`@nomoss/aws-sdk/cleanrooms`](../../tools/awsServiceResources/sources/cleanrooms.json) | 103 / 103 | |
| [`@nomoss/aws-sdk/cleanroomsml`](../../tools/awsServiceResources/sources/cleanroomsml.json) | 59 / 59 | |
| [`@nomoss/aws-sdk/cloud9`](../../tools/awsServiceResources/sources/cloud9.json) | 13 / 13 | |
| [`@nomoss/aws-sdk/cloudcontrol`](../../tools/awsServiceResources/sources/cloudcontrol.json) | 8 / 8 | |
| [`@nomoss/aws-sdk/clouddirectory`](../../tools/awsServiceResources/sources/clouddirectory.json) | 66 / 66 | |
| [`@nomoss/aws-sdk/cloudformation`](../../tools/awsServiceResources/sources/cloudformation.json) | 90 / 90 | Live read ([trace](http://localhost:16686/trace/d19db7a68e4081407eedec423edff59c)) |
| [`@nomoss/aws-sdk/cloudfront`](../../tools/awsServiceResources/sources/cloudfront.json) | 167 / 167 | Live reads and [distribution workflow](aws-resource-coverage.md#cloudfront-and-acm); [HTTP fixture](../../tests/aws/awsClient.test.ts); [viewer function fixture](../../tests/aws/cloudFrontFunction.test.ts) |
| [`@nomoss/aws-sdk/cloudfront-keyvaluestore`](../../tools/awsServiceResources/sources/cloudfront-keyvaluestore.json) | 6 / 6 | |
| [`@nomoss/aws-sdk/cloudhsm`](../../tools/awsServiceResources/sources/cloudhsm.json) | 20 / 20 | |
| [`@nomoss/aws-sdk/cloudhsm-v2`](../../tools/awsServiceResources/sources/cloudhsm-v2.json) | 18 / 18 | |
| [`@nomoss/aws-sdk/cloudsearch`](../../tools/awsServiceResources/sources/cloudsearch.json) | 26 / 26 | |
| [`@nomoss/aws-sdk/cloudsearch-domain`](../../tools/awsServiceResources/sources/cloudsearch-domain.json) | 3 / 3 | |
| [`@nomoss/aws-sdk/cloudtrail`](../../tools/awsServiceResources/sources/cloudtrail.json) | 60 / 60 | Live empty list and modeled rejection ([list trace](http://localhost:16686/trace/9efbacc2974ebcd6105622338b1c7c18)) |
| [`@nomoss/aws-sdk/cloudtrail-data`](../../tools/awsServiceResources/sources/cloudtrail-data.json) | 1 / 1 | |
| [`@nomoss/aws-sdk/cloudwatch`](../../tools/awsServiceResources/sources/cloudwatch.json) | 55 / 55 | |
| [`@nomoss/aws-sdk/cloudwatch-events`](../../tools/awsServiceResources/sources/cloudwatch-events.json) | 51 / 51 | |
| [`@nomoss/aws-sdk/cloudwatch-logs`](../../tools/awsServiceResources/sources/cloudwatch-logs.json) | 118 / 118 | Live read ([trace](http://localhost:16686/trace/7aac20971bf6f74f9e821fffdf72deb4)) |
| [`@nomoss/aws-sdk/cloudwatchomni`](../../tools/awsServiceResources/sources/cloudwatchomni.json) | 61 / 61 | |
| [`@nomoss/aws-sdk/codeartifact`](../../tools/awsServiceResources/sources/codeartifact.json) | 48 / 48 | [Download fixture](../../tests/aws/awsClient.test.ts) |
| [`@nomoss/aws-sdk/codebuild`](../../tools/awsServiceResources/sources/codebuild.json) | 59 / 59 | Live read ([trace](http://localhost:16686/trace/4523e3c1f84a81c8a049723a37cebedf)) |
| [`@nomoss/aws-sdk/codecatalyst`](../../tools/awsServiceResources/sources/codecatalyst.json) | 38 / 38 | [`VerifySession` fixture](../../tests/aws/awsClient.test.ts) |
| [`@nomoss/aws-sdk/codecommit`](../../tools/awsServiceResources/sources/codecommit.json) | 80 / 80 | |
| [`@nomoss/aws-sdk/codeconnections`](../../tools/awsServiceResources/sources/codeconnections.json) | 27 / 27 | |
| [`@nomoss/aws-sdk/codedeploy`](../../tools/awsServiceResources/sources/codedeploy.json) | 47 / 47 | Live empty list ([trace](http://localhost:16686/trace/b28549bdb711e5c889211f193dad0607)) |
| [`@nomoss/aws-sdk/codeguru-reviewer`](../../tools/awsServiceResources/sources/codeguru-reviewer.json) | 14 / 14 | |
| [`@nomoss/aws-sdk/codeguru-security`](../../tools/awsServiceResources/sources/codeguru-security.json) | 13 / 13 | |
| [`@nomoss/aws-sdk/codeguruprofiler`](../../tools/awsServiceResources/sources/codeguruprofiler.json) | 23 / 23 | |
| [`@nomoss/aws-sdk/codepipeline`](../../tools/awsServiceResources/sources/codepipeline.json) | 44 / 44 | Live read ([trace](http://localhost:16686/trace/a5f93b0a46e167027e2c1d3acde6a7ea)) |
| [`@nomoss/aws-sdk/codestar-connections`](../../tools/awsServiceResources/sources/codestar-connections.json) | 27 / 27 | |
| [`@nomoss/aws-sdk/codestar-notifications`](../../tools/awsServiceResources/sources/codestar-notifications.json) | 13 / 13 | |
| [`@nomoss/aws-sdk/cognito-identity`](../../tools/awsServiceResources/sources/cognito-identity.json) | 23 / 23 | |
| [`@nomoss/aws-sdk/cognito-identity-provider`](../../tools/awsServiceResources/sources/cognito-identity-provider.json) | 132 / 132 | Live read ([trace](http://localhost:16686/trace/05cdaa88d97cab103ed7ddc49ee826f2)) |
| [`@nomoss/aws-sdk/cognito-sync`](../../tools/awsServiceResources/sources/cognito-sync.json) | 17 / 17 | |
| [`@nomoss/aws-sdk/comprehend`](../../tools/awsServiceResources/sources/comprehend.json) | 85 / 85 | |
| [`@nomoss/aws-sdk/comprehendmedical`](../../tools/awsServiceResources/sources/comprehendmedical.json) | 26 / 26 | |
| [`@nomoss/aws-sdk/compute-optimizer`](../../tools/awsServiceResources/sources/compute-optimizer.json) | 28 / 28 | |
| [`@nomoss/aws-sdk/compute-optimizer-automation`](../../tools/awsServiceResources/sources/compute-optimizer-automation.json) | 23 / 23 | |
| [`@nomoss/aws-sdk/config-service`](../../tools/awsServiceResources/sources/config-service.json) | 102 / 102 | Live empty list ([trace](http://localhost:16686/trace/24f781b6390c588d2f4ccc65a55e1566)) |
| [`@nomoss/aws-sdk/connect`](../../tools/awsServiceResources/sources/connect.json) | 404 / 404 | |
| [`@nomoss/aws-sdk/connect-contact-lens`](../../tools/awsServiceResources/sources/connect-contact-lens.json) | 1 / 1 | |
| [`@nomoss/aws-sdk/connectcampaigns`](../../tools/awsServiceResources/sources/connectcampaigns.json) | 22 / 22 | |
| [`@nomoss/aws-sdk/connectcampaignsv2`](../../tools/awsServiceResources/sources/connectcampaignsv2.json) | 37 / 37 | |
| [`@nomoss/aws-sdk/connectcases`](../../tools/awsServiceResources/sources/connectcases.json) | 43 / 43 | |
| [`@nomoss/aws-sdk/connecthealth`](../../tools/awsServiceResources/sources/connecthealth.json) | 16 / 16 | |
| [`@nomoss/aws-sdk/connectparticipant`](../../tools/awsServiceResources/sources/connectparticipant.json) | 11 / 11 | |
| [`@nomoss/aws-sdk/continuum`](../../tools/awsServiceResources/sources/continuum.json) | 33 / 33 | |
| [`@nomoss/aws-sdk/controlcatalog`](../../tools/awsServiceResources/sources/controlcatalog.json) | 6 / 6 | |
| [`@nomoss/aws-sdk/controltower`](../../tools/awsServiceResources/sources/controltower.json) | 28 / 28 | |
| [`@nomoss/aws-sdk/cost-and-usage-report-service`](../../tools/awsServiceResources/sources/cost-and-usage-report-service.json) | 7 / 7 | |
| [`@nomoss/aws-sdk/cost-explorer`](../../tools/awsServiceResources/sources/cost-explorer.json) | 47 / 47 | |
| [`@nomoss/aws-sdk/cost-optimization-hub`](../../tools/awsServiceResources/sources/cost-optimization-hub.json) | 8 / 8 | |
| [`@nomoss/aws-sdk/customer-profiles`](../../tools/awsServiceResources/sources/customer-profiles.json) | 115 / 115 | |
| [`@nomoss/aws-sdk/data-pipeline`](../../tools/awsServiceResources/sources/data-pipeline.json) | 19 / 19 | |
| [`@nomoss/aws-sdk/database-migration-service`](../../tools/awsServiceResources/sources/database-migration-service.json) | 119 / 119 | |
| [`@nomoss/aws-sdk/databrew`](../../tools/awsServiceResources/sources/databrew.json) | 44 / 44 | |
| [`@nomoss/aws-sdk/dataexchange`](../../tools/awsServiceResources/sources/dataexchange.json) | 37 / 37 | [`SendApiAsset` fixture](../../tests/aws/awsClient.test.ts) |
| [`@nomoss/aws-sdk/datasync`](../../tools/awsServiceResources/sources/datasync.json) | 53 / 53 | Live empty list ([trace](http://localhost:16686/trace/d73dde96fe50b807ecf3e18b1c5cb21d)) |
| [`@nomoss/aws-sdk/datazone`](../../tools/awsServiceResources/sources/datazone.json) | 195 / 195 | |
| [`@nomoss/aws-sdk/dax`](../../tools/awsServiceResources/sources/dax.json) | 21 / 21 | |
| [`@nomoss/aws-sdk/deadline`](../../tools/awsServiceResources/sources/deadline.json) | 127 / 127 | |
| [`@nomoss/aws-sdk/detective`](../../tools/awsServiceResources/sources/detective.json) | 29 / 29 | |
| [`@nomoss/aws-sdk/device-farm`](../../tools/awsServiceResources/sources/device-farm.json) | 77 / 77 | |
| [`@nomoss/aws-sdk/devops-agent`](../../tools/awsServiceResources/sources/devops-agent.json) | 63 / 63 | |
| [`@nomoss/aws-sdk/devops-guru`](../../tools/awsServiceResources/sources/devops-guru.json) | 31 / 31 | |
| [`@nomoss/aws-sdk/direct-connect`](../../tools/awsServiceResources/sources/direct-connect.json) | 73 / 73 | Live read ([trace](http://localhost:16686/trace/18fa611665110c127c295a03ebbe2de5)) |
| [`@nomoss/aws-sdk/directory-service`](../../tools/awsServiceResources/sources/directory-service.json) | 80 / 80 | |
| [`@nomoss/aws-sdk/directory-service-data`](../../tools/awsServiceResources/sources/directory-service-data.json) | 17 / 17 | |
| [`@nomoss/aws-sdk/dlm`](../../tools/awsServiceResources/sources/dlm.json) | 8 / 8 | |
| [`@nomoss/aws-sdk/docdb`](../../tools/awsServiceResources/sources/docdb.json) | 56 / 56 | |
| [`@nomoss/aws-sdk/docdb-elastic`](../../tools/awsServiceResources/sources/docdb-elastic.json) | 19 / 19 | |
| [`@nomoss/aws-sdk/drs`](../../tools/awsServiceResources/sources/drs.json) | 70 / 70 | |
| [`@nomoss/aws-sdk/dsql`](../../tools/awsServiceResources/sources/dsql.json) | 16 / 16 | |
| [`@nomoss/aws-sdk/dynamodb`](../../tools/awsServiceResources/sources/dynamodb.json) | 58 / 58 | |
| [`@nomoss/aws-sdk/dynamodb-streams`](../../tools/awsServiceResources/sources/dynamodb-streams.json) | 4 / 4 | |
| [`@nomoss/aws-sdk/ebs`](../../tools/awsServiceResources/sources/ebs.json) | 6 / 6 | |
| [`@nomoss/aws-sdk/ec2`](../../tools/awsServiceResources/sources/ec2.json) | 811 / 811 | Live [VPC workflows](aws-resource-coverage.md#ec2-vpcs-and-subnets) |
| [`@nomoss/aws-sdk/ec2-instance-connect`](../../tools/awsServiceResources/sources/ec2-instance-connect.json) | 2 / 2 | |
| [`@nomoss/aws-sdk/ecr`](../../tools/awsServiceResources/sources/ecr.json) | 62 / 62 | Live read ([trace](http://localhost:16686/trace/2a9b05a299113e0e3847d7170f8b0d5d)) |
| [`@nomoss/aws-sdk/ecr-public`](../../tools/awsServiceResources/sources/ecr-public.json) | 23 / 23 | |
| [`@nomoss/aws-sdk/ecs`](../../tools/awsServiceResources/sources/ecs.json) | 88 / 88 | |
| [`@nomoss/aws-sdk/efs`](../../tools/awsServiceResources/sources/efs.json) | 31 / 31 | Live read ([trace](http://localhost:16686/trace/75d549855a41c88915f6a274c1f03d1c)) |
| [`@nomoss/aws-sdk/eks`](../../tools/awsServiceResources/sources/eks.json) | 70 / 70 | Live empty list ([trace](http://localhost:16686/trace/507392fa1b410b1ff80d7766e127fc04)) |
| [`@nomoss/aws-sdk/eks-auth`](../../tools/awsServiceResources/sources/eks-auth.json) | 1 / 1 | |
| [`@nomoss/aws-sdk/elastic-beanstalk`](../../tools/awsServiceResources/sources/elastic-beanstalk.json) | 47 / 47 | |
| [`@nomoss/aws-sdk/elastic-load-balancing`](../../tools/awsServiceResources/sources/elastic-load-balancing.json) | 29 / 29 | |
| [`@nomoss/aws-sdk/elastic-load-balancing-v2`](../../tools/awsServiceResources/sources/elastic-load-balancing-v2.json) | 51 / 51 | Live empty list; [HTTP fixtures](../../tests/aws/awsQueryCodecs.test.ts) |
| [`@nomoss/aws-sdk/elasticache`](../../tools/awsServiceResources/sources/elasticache.json) | 77 / 77 | |
| [`@nomoss/aws-sdk/elasticsearch-service`](../../tools/awsServiceResources/sources/elasticsearch-service.json) | 51 / 51 | |
| [`@nomoss/aws-sdk/elementalinference`](../../tools/awsServiceResources/sources/elementalinference.json) | 24 / 24 | |
| [`@nomoss/aws-sdk/emr`](../../tools/awsServiceResources/sources/emr.json) | 65 / 65 | |
| [`@nomoss/aws-sdk/emr-containers`](../../tools/awsServiceResources/sources/emr-containers.json) | 25 / 25 | |
| [`@nomoss/aws-sdk/emr-serverless`](../../tools/awsServiceResources/sources/emr-serverless.json) | 22 / 22 | |
| [`@nomoss/aws-sdk/endusermessaging`](../../tools/awsServiceResources/sources/endusermessaging.json) | 27 / 27 | |
| [`@nomoss/aws-sdk/entityresolution`](../../tools/awsServiceResources/sources/entityresolution.json) | 38 / 38 | |
| [`@nomoss/aws-sdk/eventbridge`](../../tools/awsServiceResources/sources/eventbridge.json) | 57 / 57 | Live read ([trace](http://localhost:16686/trace/83409987edeb16e64a75e4491185f96c)) |
| [`@nomoss/aws-sdk/eventbridgev2`](../../tools/awsServiceResources/sources/eventbridgev2.json) | 25 / 25 | |
| [`@nomoss/aws-sdk/evs`](../../tools/awsServiceResources/sources/evs.json) | 24 / 24 | |
| [`@nomoss/aws-sdk/firehose`](../../tools/awsServiceResources/sources/firehose.json) | 12 / 12 | |
| [`@nomoss/aws-sdk/fis`](../../tools/awsServiceResources/sources/fis.json) | 26 / 26 | |
| [`@nomoss/aws-sdk/fms`](../../tools/awsServiceResources/sources/fms.json) | 42 / 42 | |
| [`@nomoss/aws-sdk/forecast`](../../tools/awsServiceResources/sources/forecast.json) | 63 / 63 | |
| [`@nomoss/aws-sdk/forecastquery`](../../tools/awsServiceResources/sources/forecastquery.json) | 2 / 2 | |
| [`@nomoss/aws-sdk/frauddetector`](../../tools/awsServiceResources/sources/frauddetector.json) | 73 / 73 | |
| [`@nomoss/aws-sdk/freetier`](../../tools/awsServiceResources/sources/freetier.json) | 5 / 5 | |
| [`@nomoss/aws-sdk/fsx`](../../tools/awsServiceResources/sources/fsx.json) | 48 / 48 | Live empty list ([trace](http://localhost:16686/trace/a6bc905b34bde27a3b1de15233c98278)) |
| [`@nomoss/aws-sdk/gamelift`](../../tools/awsServiceResources/sources/gamelift.json) | 120 / 120 | |
| [`@nomoss/aws-sdk/gameliftstreams`](../../tools/awsServiceResources/sources/gameliftstreams.json) | 30 / 30 | |
| [`@nomoss/aws-sdk/geo-maps`](../../tools/awsServiceResources/sources/geo-maps.json) | 5 / 5 | |
| [`@nomoss/aws-sdk/geo-places`](../../tools/awsServiceResources/sources/geo-places.json) | 7 / 7 | |
| [`@nomoss/aws-sdk/geo-routes`](../../tools/awsServiceResources/sources/geo-routes.json) | 5 / 5 | |
| [`@nomoss/aws-sdk/glacier`](../../tools/awsServiceResources/sources/glacier.json) | 33 / 33 | |
| [`@nomoss/aws-sdk/global-accelerator`](../../tools/awsServiceResources/sources/global-accelerator.json) | 56 / 56 | |
| [`@nomoss/aws-sdk/glue`](../../tools/awsServiceResources/sources/glue.json) | 306 / 306 | |
| [`@nomoss/aws-sdk/grafana`](../../tools/awsServiceResources/sources/grafana.json) | 25 / 25 | |
| [`@nomoss/aws-sdk/greengrass`](../../tools/awsServiceResources/sources/greengrass.json) | 92 / 92 | |
| [`@nomoss/aws-sdk/greengrassv2`](../../tools/awsServiceResources/sources/greengrassv2.json) | 29 / 29 | |
| [`@nomoss/aws-sdk/groundstation`](../../tools/awsServiceResources/sources/groundstation.json) | 40 / 40 | |
| [`@nomoss/aws-sdk/guardduty`](../../tools/awsServiceResources/sources/guardduty.json) | 102 / 102 | |
| [`@nomoss/aws-sdk/health`](../../tools/awsServiceResources/sources/health.json) | 15 / 15 | |
| [`@nomoss/aws-sdk/healthlake`](../../tools/awsServiceResources/sources/healthlake.json) | 26 / 26 | |
| [`@nomoss/aws-sdk/iam`](../../tools/awsServiceResources/sources/iam.json) | 180 / 180 | Live read and modeled rejection ([trace](http://localhost:16686/trace/9961167bea2fa03dcea24b7b095e425b)) |
| [`@nomoss/aws-sdk/iam-toolbox`](../../tools/awsServiceResources/sources/iam-toolbox.json) | 1 / 1 | |
| [`@nomoss/aws-sdk/identitystore`](../../tools/awsServiceResources/sources/identitystore.json) | 22 / 22 | Live `ListGroups` decode failure: missing `ExternalIds[].Id` ([trace](http://localhost:16686/trace/6be6db5cc5bab6851fb40763b7c93edb)) |
| [`@nomoss/aws-sdk/imagebuilder`](../../tools/awsServiceResources/sources/imagebuilder.json) | 77 / 77 | |
| [`@nomoss/aws-sdk/inspector`](../../tools/awsServiceResources/sources/inspector.json) | 37 / 37 | |
| [`@nomoss/aws-sdk/inspector-scan`](../../tools/awsServiceResources/sources/inspector-scan.json) | 1 / 1 | |
| [`@nomoss/aws-sdk/inspector2`](../../tools/awsServiceResources/sources/inspector2.json) | 84 / 84 | |
| [`@nomoss/aws-sdk/interconnect`](../../tools/awsServiceResources/sources/interconnect.json) | 13 / 13 | |
| [`@nomoss/aws-sdk/internetmonitor`](../../tools/awsServiceResources/sources/internetmonitor.json) | 16 / 16 | |
| [`@nomoss/aws-sdk/invoicing`](../../tools/awsServiceResources/sources/invoicing.json) | 21 / 21 | |
| [`@nomoss/aws-sdk/iot`](../../tools/awsServiceResources/sources/iot.json) | 272 / 272 | |
| [`@nomoss/aws-sdk/iot-data-plane`](../../tools/awsServiceResources/sources/iot-data-plane.json) | 11 / 11 | |
| [`@nomoss/aws-sdk/iot-jobs-data-plane`](../../tools/awsServiceResources/sources/iot-jobs-data-plane.json) | 5 / 5 | |
| [`@nomoss/aws-sdk/iot-managed-integrations`](../../tools/awsServiceResources/sources/iot-managed-integrations.json) | 83 / 83 | |
| [`@nomoss/aws-sdk/iot-wireless`](../../tools/awsServiceResources/sources/iot-wireless.json) | 112 / 112 | |
| [`@nomoss/aws-sdk/iotdeviceadvisor`](../../tools/awsServiceResources/sources/iotdeviceadvisor.json) | 14 / 14 | |
| [`@nomoss/aws-sdk/iotfleetwise`](../../tools/awsServiceResources/sources/iotfleetwise.json) | 57 / 57 | |
| [`@nomoss/aws-sdk/iotsecuretunneling`](../../tools/awsServiceResources/sources/iotsecuretunneling.json) | 8 / 8 | |
| [`@nomoss/aws-sdk/iotsitewise`](../../tools/awsServiceResources/sources/iotsitewise.json) | 149 / 149 | |
| [`@nomoss/aws-sdk/iotthingsgraph`](../../tools/awsServiceResources/sources/iotthingsgraph.json) | 35 / 35 | |
| [`@nomoss/aws-sdk/iottwinmaker`](../../tools/awsServiceResources/sources/iottwinmaker.json) | 40 / 40 | |
| [`@nomoss/aws-sdk/ivs`](../../tools/awsServiceResources/sources/ivs.json) | 46 / 46 | |
| [`@nomoss/aws-sdk/ivs-realtime`](../../tools/awsServiceResources/sources/ivs-realtime.json) | 40 / 40 | |
| [`@nomoss/aws-sdk/ivschat`](../../tools/awsServiceResources/sources/ivschat.json) | 17 / 17 | |
| [`@nomoss/aws-sdk/kafka`](../../tools/awsServiceResources/sources/kafka.json) | 64 / 64 | |
| [`@nomoss/aws-sdk/kafkaconnect`](../../tools/awsServiceResources/sources/kafkaconnect.json) | 21 / 21 | |
| [`@nomoss/aws-sdk/kendra`](../../tools/awsServiceResources/sources/kendra.json) | 66 / 66 | |
| [`@nomoss/aws-sdk/kendra-ranking`](../../tools/awsServiceResources/sources/kendra-ranking.json) | 9 / 9 | |
| [`@nomoss/aws-sdk/keyspaces`](../../tools/awsServiceResources/sources/keyspaces.json) | 19 / 19 | |
| [`@nomoss/aws-sdk/keyspacesstreams`](../../tools/awsServiceResources/sources/keyspacesstreams.json) | 4 / 4 | |
| [`@nomoss/aws-sdk/kinesis`](../../tools/awsServiceResources/sources/kinesis.json) | 45 / 45 | [HTTP/2 fixtures](../../tests/aws/awsKinesis.test.ts) |
| [`@nomoss/aws-sdk/kinesis-analytics`](../../tools/awsServiceResources/sources/kinesis-analytics.json) | 20 / 20 | |
| [`@nomoss/aws-sdk/kinesis-analytics-v2`](../../tools/awsServiceResources/sources/kinesis-analytics-v2.json) | 33 / 33 | |
| [`@nomoss/aws-sdk/kinesis-video`](../../tools/awsServiceResources/sources/kinesis-video.json) | 32 / 32 | |
| [`@nomoss/aws-sdk/kinesis-video-archived-media`](../../tools/awsServiceResources/sources/kinesis-video-archived-media.json) | 6 / 6 | |
| [`@nomoss/aws-sdk/kinesis-video-media`](../../tools/awsServiceResources/sources/kinesis-video-media.json) | 1 / 1 | |
| [`@nomoss/aws-sdk/kinesis-video-signaling`](../../tools/awsServiceResources/sources/kinesis-video-signaling.json) | 2 / 2 | |
| [`@nomoss/aws-sdk/kinesis-video-webrtc-storage`](../../tools/awsServiceResources/sources/kinesis-video-webrtc-storage.json) | 2 / 2 | |
| [`@nomoss/aws-sdk/kms`](../../tools/awsServiceResources/sources/kms.json) | 56 / 56 | |
| [`@nomoss/aws-sdk/lakeformation`](../../tools/awsServiceResources/sources/lakeformation.json) | 69 / 69 | |
| [`@nomoss/aws-sdk/lambda`](../../tools/awsServiceResources/sources/lambda.json) | 88 / 88 | Live [function and async invocation workflows](aws-resource-coverage.md#lambda); [release fixture](../../tests/aws/lambdaRelease.test.ts); [streaming fixture](../../tests/aws/awsEventStream.test.ts) |
| [`@nomoss/aws-sdk/lambda-core`](../../tools/awsServiceResources/sources/lambda-core.json) | 6 / 6 | [Network connector fixture](../../tests/aws/lambdaManagedCompute.test.ts) |
| [`@nomoss/aws-sdk/lambda-microvms`](../../tools/awsServiceResources/sources/lambda-microvms.json) | 24 / 24 | [MicroVM image fixture](../../tests/aws/lambdaManagedCompute.test.ts) and [instance fixture](../../tests/aws/lambdaSdkResources.test.ts) |
| [`@nomoss/aws-sdk/lambda-web`](../../tools/awsServiceResources/sources/lambda-web.json) | 20 / 20 | [Web revision fixture](../../tests/aws/lambdaSdkResources.test.ts) |
| [`@nomoss/aws-sdk/launch-wizard`](../../tools/awsServiceResources/sources/launch-wizard.json) | 15 / 15 | |
| [`@nomoss/aws-sdk/lex-model-building-service`](../../tools/awsServiceResources/sources/lex-model-building-service.json) | 42 / 42 | |
| [`@nomoss/aws-sdk/lex-models-v2`](../../tools/awsServiceResources/sources/lex-models-v2.json) | 107 / 107 | |
| [`@nomoss/aws-sdk/lex-runtime-service`](../../tools/awsServiceResources/sources/lex-runtime-service.json) | 5 / 5 | |
| [`@nomoss/aws-sdk/lex-runtime-v2`](../../tools/awsServiceResources/sources/lex-runtime-v2.json) | 6 / 6 | |
| [`@nomoss/aws-sdk/license-manager`](../../tools/awsServiceResources/sources/license-manager.json) | 62 / 62 | |
| [`@nomoss/aws-sdk/license-manager-linux-subscriptions`](../../tools/awsServiceResources/sources/license-manager-linux-subscriptions.json) | 11 / 11 | |
| [`@nomoss/aws-sdk/license-manager-user-subscriptions`](../../tools/awsServiceResources/sources/license-manager-user-subscriptions.json) | 17 / 17 | |
| [`@nomoss/aws-sdk/lightsail`](../../tools/awsServiceResources/sources/lightsail.json) | 162 / 162 | |
| [`@nomoss/aws-sdk/location`](../../tools/awsServiceResources/sources/location.json) | 64 / 64 | |
| [`@nomoss/aws-sdk/lookoutequipment`](../../tools/awsServiceResources/sources/lookoutequipment.json) | 49 / 49 | |
| [`@nomoss/aws-sdk/m2`](../../tools/awsServiceResources/sources/m2.json) | 37 / 37 | |
| [`@nomoss/aws-sdk/machine-learning`](../../tools/awsServiceResources/sources/machine-learning.json) | 28 / 28 | |
| [`@nomoss/aws-sdk/macie2`](../../tools/awsServiceResources/sources/macie2.json) | 81 / 81 | |
| [`@nomoss/aws-sdk/mailmanager`](../../tools/awsServiceResources/sources/mailmanager.json) | 60 / 60 | |
| [`@nomoss/aws-sdk/managedblockchain`](../../tools/awsServiceResources/sources/managedblockchain.json) | 27 / 27 | |
| [`@nomoss/aws-sdk/managedblockchain-query`](../../tools/awsServiceResources/sources/managedblockchain-query.json) | 9 / 9 | |
| [`@nomoss/aws-sdk/marketplace-agreement`](../../tools/awsServiceResources/sources/marketplace-agreement.json) | 25 / 25 | |
| [`@nomoss/aws-sdk/marketplace-catalog`](../../tools/awsServiceResources/sources/marketplace-catalog.json) | 15 / 15 | |
| [`@nomoss/aws-sdk/marketplace-commerce-analytics`](../../tools/awsServiceResources/sources/marketplace-commerce-analytics.json) | 2 / 2 | |
| [`@nomoss/aws-sdk/marketplace-deployment`](../../tools/awsServiceResources/sources/marketplace-deployment.json) | 4 / 4 | |
| [`@nomoss/aws-sdk/marketplace-discovery`](../../tools/awsServiceResources/sources/marketplace-discovery.json) | 9 / 9 | |
| [`@nomoss/aws-sdk/marketplace-entitlement-service`](../../tools/awsServiceResources/sources/marketplace-entitlement-service.json) | 1 / 1 | |
| [`@nomoss/aws-sdk/marketplace-metering`](../../tools/awsServiceResources/sources/marketplace-metering.json) | 4 / 4 | |
| [`@nomoss/aws-sdk/marketplace-reporting`](../../tools/awsServiceResources/sources/marketplace-reporting.json) | 1 / 1 | |
| [`@nomoss/aws-sdk/mediaconnect`](../../tools/awsServiceResources/sources/mediaconnect.json) | 96 / 96 | |
| [`@nomoss/aws-sdk/mediaconvert`](../../tools/awsServiceResources/sources/mediaconvert.json) | 34 / 34 | |
| [`@nomoss/aws-sdk/medialive`](../../tools/awsServiceResources/sources/medialive.json) | 123 / 123 | |
| [`@nomoss/aws-sdk/mediapackage`](../../tools/awsServiceResources/sources/mediapackage.json) | 19 / 19 | |
| [`@nomoss/aws-sdk/mediapackage-vod`](../../tools/awsServiceResources/sources/mediapackage-vod.json) | 17 / 17 | |
| [`@nomoss/aws-sdk/mediapackagev2`](../../tools/awsServiceResources/sources/mediapackagev2.json) | 30 / 30 | |
| [`@nomoss/aws-sdk/mediastore`](../../tools/awsServiceResources/sources/mediastore.json) | 21 / 21 | |
| [`@nomoss/aws-sdk/mediastore-data`](../../tools/awsServiceResources/sources/mediastore-data.json) | 5 / 5 | |
| [`@nomoss/aws-sdk/mediatailor`](../../tools/awsServiceResources/sources/mediatailor.json) | 48 / 48 | |
| [`@nomoss/aws-sdk/medical-imaging`](../../tools/awsServiceResources/sources/medical-imaging.json) | 18 / 18 | |
| [`@nomoss/aws-sdk/memorydb`](../../tools/awsServiceResources/sources/memorydb.json) | 45 / 45 | |
| [`@nomoss/aws-sdk/mgn`](../../tools/awsServiceResources/sources/mgn.json) | 95 / 95 | |
| [`@nomoss/aws-sdk/migration-hub`](../../tools/awsServiceResources/sources/migration-hub.json) | 21 / 21 | |
| [`@nomoss/aws-sdk/migration-hub-refactor-spaces`](../../tools/awsServiceResources/sources/migration-hub-refactor-spaces.json) | 24 / 24 | |
| [`@nomoss/aws-sdk/migrationhub-config`](../../tools/awsServiceResources/sources/migrationhub-config.json) | 4 / 4 | |
| [`@nomoss/aws-sdk/migrationhuborchestrator`](../../tools/awsServiceResources/sources/migrationhuborchestrator.json) | 31 / 31 | |
| [`@nomoss/aws-sdk/migrationhubstrategy`](../../tools/awsServiceResources/sources/migrationhubstrategy.json) | 22 / 22 | |
| [`@nomoss/aws-sdk/mpa`](../../tools/awsServiceResources/sources/mpa.json) | 22 / 22 | |
| [`@nomoss/aws-sdk/mq`](../../tools/awsServiceResources/sources/mq.json) | 25 / 25 | |
| [`@nomoss/aws-sdk/mturk`](../../tools/awsServiceResources/sources/mturk.json) | 39 / 39 | |
| [`@nomoss/aws-sdk/mwaa`](../../tools/awsServiceResources/sources/mwaa.json) | 12 / 12 | |
| [`@nomoss/aws-sdk/mwaa-serverless`](../../tools/awsServiceResources/sources/mwaa-serverless.json) | 15 / 15 | |
| [`@nomoss/aws-sdk/neptune`](../../tools/awsServiceResources/sources/neptune.json) | 70 / 70 | |
| [`@nomoss/aws-sdk/neptune-graph`](../../tools/awsServiceResources/sources/neptune-graph.json) | 34 / 34 | |
| [`@nomoss/aws-sdk/neptunedata`](../../tools/awsServiceResources/sources/neptunedata.json) | 48 / 48 | |
| [`@nomoss/aws-sdk/network-firewall`](../../tools/awsServiceResources/sources/network-firewall.json) | 85 / 85 | |
| [`@nomoss/aws-sdk/network-security-manager`](../../tools/awsServiceResources/sources/network-security-manager.json) | 46 / 46 | |
| [`@nomoss/aws-sdk/networkflowmonitor`](../../tools/awsServiceResources/sources/networkflowmonitor.json) | 25 / 25 | |
| [`@nomoss/aws-sdk/networkmanager`](../../tools/awsServiceResources/sources/networkmanager.json) | 97 / 97 | |
| [`@nomoss/aws-sdk/networkmonitor`](../../tools/awsServiceResources/sources/networkmonitor.json) | 12 / 12 | |
| [`@nomoss/aws-sdk/notifications`](../../tools/awsServiceResources/sources/notifications.json) | 40 / 40 | |
| [`@nomoss/aws-sdk/notificationscontacts`](../../tools/awsServiceResources/sources/notificationscontacts.json) | 9 / 9 | |
| [`@nomoss/aws-sdk/nova-act`](../../tools/awsServiceResources/sources/nova-act.json) | 16 / 16 | |
| [`@nomoss/aws-sdk/oam`](../../tools/awsServiceResources/sources/oam.json) | 15 / 15 | |
| [`@nomoss/aws-sdk/observabilityadmin`](../../tools/awsServiceResources/sources/observabilityadmin.json) | 45 / 45 | |
| [`@nomoss/aws-sdk/odb`](../../tools/awsServiceResources/sources/odb.json) | 81 / 81 | |
| [`@nomoss/aws-sdk/omics`](../../tools/awsServiceResources/sources/omics.json) | 107 / 107 | |
| [`@nomoss/aws-sdk/opensearch`](../../tools/awsServiceResources/sources/opensearch.json) | 102 / 102 | |
| [`@nomoss/aws-sdk/opensearchserverless`](../../tools/awsServiceResources/sources/opensearchserverless.json) | 54 / 54 | |
| [`@nomoss/aws-sdk/organizations`](../../tools/awsServiceResources/sources/organizations.json) | 63 / 63 | Live read ([trace](http://localhost:16686/trace/49925166e593bb4f4582f9d3d53eaeea)) |
| [`@nomoss/aws-sdk/osis`](../../tools/awsServiceResources/sources/osis.json) | 22 / 22 | |
| [`@nomoss/aws-sdk/outposts`](../../tools/awsServiceResources/sources/outposts.json) | 45 / 45 | |
| [`@nomoss/aws-sdk/partnercentral-account`](../../tools/awsServiceResources/sources/partnercentral-account.json) | 34 / 34 | |
| [`@nomoss/aws-sdk/partnercentral-benefits`](../../tools/awsServiceResources/sources/partnercentral-benefits.json) | 17 / 17 | |
| [`@nomoss/aws-sdk/partnercentral-channel`](../../tools/awsServiceResources/sources/partnercentral-channel.json) | 17 / 17 | |
| [`@nomoss/aws-sdk/partnercentral-revenue-measurement`](../../tools/awsServiceResources/sources/partnercentral-revenue-measurement.json) | 18 / 18 | |
| [`@nomoss/aws-sdk/partnercentral-selling`](../../tools/awsServiceResources/sources/partnercentral-selling.json) | 45 / 45 | |
| [`@nomoss/aws-sdk/payment-cryptography`](../../tools/awsServiceResources/sources/payment-cryptography.json) | 32 / 32 | |
| [`@nomoss/aws-sdk/payment-cryptography-data`](../../tools/awsServiceResources/sources/payment-cryptography-data.json) | 15 / 15 | |
| [`@nomoss/aws-sdk/pca-connector-ad`](../../tools/awsServiceResources/sources/pca-connector-ad.json) | 25 / 25 | |
| [`@nomoss/aws-sdk/pca-connector-scep`](../../tools/awsServiceResources/sources/pca-connector-scep.json) | 12 / 12 | |
| [`@nomoss/aws-sdk/pcs`](../../tools/awsServiceResources/sources/pcs.json) | 19 / 19 | |
| [`@nomoss/aws-sdk/personalize`](../../tools/awsServiceResources/sources/personalize.json) | 71 / 71 | |
| [`@nomoss/aws-sdk/personalize-events`](../../tools/awsServiceResources/sources/personalize-events.json) | 5 / 5 | |
| [`@nomoss/aws-sdk/personalize-runtime`](../../tools/awsServiceResources/sources/personalize-runtime.json) | 3 / 3 | |
| [`@nomoss/aws-sdk/pi`](../../tools/awsServiceResources/sources/pi.json) | 14 / 14 | |
| [`@nomoss/aws-sdk/pinpoint`](../../tools/awsServiceResources/sources/pinpoint.json) | 122 / 122 | |
| [`@nomoss/aws-sdk/pinpoint-email`](../../tools/awsServiceResources/sources/pinpoint-email.json) | 42 / 42 | |
| [`@nomoss/aws-sdk/pinpoint-sms-voice`](../../tools/awsServiceResources/sources/pinpoint-sms-voice.json) | 8 / 8 | |
| [`@nomoss/aws-sdk/pinpoint-sms-voice-v2`](../../tools/awsServiceResources/sources/pinpoint-sms-voice-v2.json) | 110 / 110 | |
| [`@nomoss/aws-sdk/pipes`](../../tools/awsServiceResources/sources/pipes.json) | 10 / 10 | Live empty list and modeled rejection |
| [`@nomoss/aws-sdk/polly`](../../tools/awsServiceResources/sources/polly.json) | 10 / 10 | |
| [`@nomoss/aws-sdk/pricing`](../../tools/awsServiceResources/sources/pricing.json) | 5 / 5 | |
| [`@nomoss/aws-sdk/pricing-plan-manager`](../../tools/awsServiceResources/sources/pricing-plan-manager.json) | 9 / 9 | |
| [`@nomoss/aws-sdk/proton`](../../tools/awsServiceResources/sources/proton.json) | 87 / 87 | |
| [`@nomoss/aws-sdk/qapps`](../../tools/awsServiceResources/sources/qapps.json) | 35 / 35 | |
| [`@nomoss/aws-sdk/qbusiness`](../../tools/awsServiceResources/sources/qbusiness.json) | 83 / 83 | |
| [`@nomoss/aws-sdk/qconnect`](../../tools/awsServiceResources/sources/qconnect.json) | 94 / 94 | |
| [`@nomoss/aws-sdk/quicksight`](../../tools/awsServiceResources/sources/quicksight.json) | 299 / 299 | |
| [`@nomoss/aws-sdk/ram`](../../tools/awsServiceResources/sources/ram.json) | 35 / 35 | Live empty list |
| [`@nomoss/aws-sdk/rbin`](../../tools/awsServiceResources/sources/rbin.json) | 10 / 10 | |
| [`@nomoss/aws-sdk/rds`](../../tools/awsServiceResources/sources/rds.json) | 168 / 168 | [Local pagination check](../../attempts/dev-attempts_aws-client-validation.md#completed-work) |
| [`@nomoss/aws-sdk/rds-data`](../../tools/awsServiceResources/sources/rds-data.json) | 6 / 6 | |
| [`@nomoss/aws-sdk/redshift`](../../tools/awsServiceResources/sources/redshift.json) | 145 / 145 | |
| [`@nomoss/aws-sdk/redshift-data`](../../tools/awsServiceResources/sources/redshift-data.json) | 12 / 12 | |
| [`@nomoss/aws-sdk/redshift-serverless`](../../tools/awsServiceResources/sources/redshift-serverless.json) | 65 / 65 | |
| [`@nomoss/aws-sdk/rekognition`](../../tools/awsServiceResources/sources/rekognition.json) | 75 / 75 | |
| [`@nomoss/aws-sdk/repostspace`](../../tools/awsServiceResources/sources/repostspace.json) | 19 / 19 | |
| [`@nomoss/aws-sdk/resiliencehub`](../../tools/awsServiceResources/sources/resiliencehub.json) | 63 / 63 | |
| [`@nomoss/aws-sdk/resiliencehubv2`](../../tools/awsServiceResources/sources/resiliencehubv2.json) | 73 / 73 | |
| [`@nomoss/aws-sdk/resource-explorer-2`](../../tools/awsServiceResources/sources/resource-explorer-2.json) | 32 / 32 | |
| [`@nomoss/aws-sdk/resource-groups`](../../tools/awsServiceResources/sources/resource-groups.json) | 23 / 23 | |
| [`@nomoss/aws-sdk/resource-groups-tagging-api`](../../tools/awsServiceResources/sources/resource-groups-tagging-api.json) | 9 / 9 | |
| [`@nomoss/aws-sdk/rolesanywhere`](../../tools/awsServiceResources/sources/rolesanywhere.json) | 30 / 30 | |
| [`@nomoss/aws-sdk/route-53`](../../tools/awsServiceResources/sources/route-53.json) | 71 / 71 | Live reads and [hosted zone workflow](../../tests/aws/route53.integration.test.ts) |
| [`@nomoss/aws-sdk/route-53-domains`](../../tools/awsServiceResources/sources/route-53-domains.json) | 35 / 35 | Live modeled `UnsupportedTLD` rejection |
| [`@nomoss/aws-sdk/route53-recovery-cluster`](../../tools/awsServiceResources/sources/route53-recovery-cluster.json) | 4 / 4 | |
| [`@nomoss/aws-sdk/route53-recovery-control-config`](../../tools/awsServiceResources/sources/route53-recovery-control-config.json) | 25 / 25 | |
| [`@nomoss/aws-sdk/route53-recovery-readiness`](../../tools/awsServiceResources/sources/route53-recovery-readiness.json) | 32 / 32 | |
| [`@nomoss/aws-sdk/route53globalresolver`](../../tools/awsServiceResources/sources/route53globalresolver.json) | 48 / 48 | |
| [`@nomoss/aws-sdk/route53profiles`](../../tools/awsServiceResources/sources/route53profiles.json) | 16 / 16 | |
| [`@nomoss/aws-sdk/route53resolver`](../../tools/awsServiceResources/sources/route53resolver.json) | 72 / 72 | Live `ListResolverRules` decode failure: empty `CreatorRequestId` ([trace](http://localhost:16686/trace/d192ee96f004997895ffeffde97bd56d)) |
| [`@nomoss/aws-sdk/rtbfabric`](../../tools/awsServiceResources/sources/rtbfabric.json) | 36 / 36 | |
| [`@nomoss/aws-sdk/rum`](../../tools/awsServiceResources/sources/rum.json) | 20 / 20 | |
| [`@nomoss/aws-sdk/s3`](../../tools/awsServiceResources/sources/s3.json) | 112 / 112 | Live [bucket and object operations](../../attempts/dev-attempts_aws-client-validation.md#completed-work); [HTTP fixtures](../../tests/aws/awsS3Express.test.ts) |
| [`@nomoss/aws-sdk/s3-control`](../../tools/awsServiceResources/sources/s3-control.json) | 97 / 97 | Live empty list |
| [`@nomoss/aws-sdk/s3files`](../../tools/awsServiceResources/sources/s3files.json) | 21 / 21 | |
| [`@nomoss/aws-sdk/s3outposts`](../../tools/awsServiceResources/sources/s3outposts.json) | 5 / 5 | |
| [`@nomoss/aws-sdk/s3tables`](../../tools/awsServiceResources/sources/s3tables.json) | 49 / 49 | |
| [`@nomoss/aws-sdk/s3vectors`](../../tools/awsServiceResources/sources/s3vectors.json) | 21 / 21 | |
| [`@nomoss/aws-sdk/sagemaker`](../../tools/awsServiceResources/sources/sagemaker.json) | 409 / 409 | |
| [`@nomoss/aws-sdk/sagemaker-a2i-runtime`](../../tools/awsServiceResources/sources/sagemaker-a2i-runtime.json) | 5 / 5 | |
| [`@nomoss/aws-sdk/sagemaker-edge`](../../tools/awsServiceResources/sources/sagemaker-edge.json) | 3 / 3 | |
| [`@nomoss/aws-sdk/sagemaker-featurestore-runtime`](../../tools/awsServiceResources/sources/sagemaker-featurestore-runtime.json) | 7 / 7 | |
| [`@nomoss/aws-sdk/sagemaker-geospatial`](../../tools/awsServiceResources/sources/sagemaker-geospatial.json) | 19 / 19 | |
| [`@nomoss/aws-sdk/sagemaker-metrics`](../../tools/awsServiceResources/sources/sagemaker-metrics.json) | 2 / 2 | |
| [`@nomoss/aws-sdk/sagemaker-runtime`](../../tools/awsServiceResources/sources/sagemaker-runtime.json) | 3 / 3 | |
| [`@nomoss/aws-sdk/sagemaker-runtime-http2`](../../tools/awsServiceResources/sources/sagemaker-runtime-http2.json) | 1 / 1 | |
| [`@nomoss/aws-sdk/sagemakerjobruntime`](../../tools/awsServiceResources/sources/sagemakerjobruntime.json) | 4 / 4 | |
| [`@nomoss/aws-sdk/sagemakertrainingsessionruntime`](../../tools/awsServiceResources/sources/sagemakertrainingsessionruntime.json) | 6 / 6 | |
| [`@nomoss/aws-sdk/savingsplans`](../../tools/awsServiceResources/sources/savingsplans.json) | 10 / 10 | |
| [`@nomoss/aws-sdk/scheduler`](../../tools/awsServiceResources/sources/scheduler.json) | 12 / 12 | |
| [`@nomoss/aws-sdk/schemas`](../../tools/awsServiceResources/sources/schemas.json) | 31 / 31 | [HTTP fixture](../../tests/aws/awsClient.test.ts) |
| [`@nomoss/aws-sdk/secrets-manager`](../../tools/awsServiceResources/sources/secrets-manager.json) | 23 / 23 | Live read ([trace](http://localhost:16686/trace/422e350531c7d0b950bc5e46b167d1a0)) |
| [`@nomoss/aws-sdk/security-ir`](../../tools/awsServiceResources/sources/security-ir.json) | 25 / 25 | |
| [`@nomoss/aws-sdk/securityagent`](../../tools/awsServiceResources/sources/securityagent.json) | 96 / 96 | |
| [`@nomoss/aws-sdk/securityhub`](../../tools/awsServiceResources/sources/securityhub.json) | 123 / 123 | [Findings fixture](../../attempts/dev-attempts_aws-client-protocols.md#completed-work) |
| [`@nomoss/aws-sdk/securitylake`](../../tools/awsServiceResources/sources/securitylake.json) | 31 / 31 | |
| [`@nomoss/aws-sdk/serverlessapplicationrepository`](../../tools/awsServiceResources/sources/serverlessapplicationrepository.json) | 14 / 14 | |
| [`@nomoss/aws-sdk/service-catalog`](../../tools/awsServiceResources/sources/service-catalog.json) | 90 / 90 | |
| [`@nomoss/aws-sdk/service-catalog-appregistry`](../../tools/awsServiceResources/sources/service-catalog-appregistry.json) | 24 / 24 | |
| [`@nomoss/aws-sdk/service-quotas`](../../tools/awsServiceResources/sources/service-quotas.json) | 26 / 26 | |
| [`@nomoss/aws-sdk/servicediscovery`](../../tools/awsServiceResources/sources/servicediscovery.json) | 30 / 30 | |
| [`@nomoss/aws-sdk/ses`](../../tools/awsServiceResources/sources/ses.json) | 71 / 71 | |
| [`@nomoss/aws-sdk/sesv2`](../../tools/awsServiceResources/sources/sesv2.json) | 116 / 116 | [Signing fixtures](../../attempts/dev-attempts_aws-client-protocols.md#completed-work) |
| [`@nomoss/aws-sdk/sfn`](../../tools/awsServiceResources/sources/stepFunctions.json) | 37 / 37 | Live read ([trace](http://localhost:16686/trace/aed9a46c67089cc31fa469ac812c15f3)) |
| [`@nomoss/aws-sdk/shield`](../../tools/awsServiceResources/sources/shield.json) | 36 / 36 | Live read ([trace](http://localhost:16686/trace/7b965483288a7324c7955729e3be7019)) |
| [`@nomoss/aws-sdk/signer-data`](../../tools/awsServiceResources/sources/signer-data.json) | 1 / 1 | |
| [`@nomoss/aws-sdk/signin`](../../tools/awsServiceResources/sources/credentials.json) | 12 / 12 | [Credential refresh fixture](../../tests/aws/awsLoginCredentials.test.ts) |
| [`@nomoss/aws-sdk/simpledbv2`](../../tools/awsServiceResources/sources/simpledbv2.json) | 3 / 3 | |
| [`@nomoss/aws-sdk/snow-device-management`](../../tools/awsServiceResources/sources/snow-device-management.json) | 13 / 13 | |
| [`@nomoss/aws-sdk/snowball`](../../tools/awsServiceResources/sources/snowball.json) | 27 / 27 | |
| [`@nomoss/aws-sdk/sns`](../../tools/awsServiceResources/sources/sns.json) | 42 / 42 | |
| [`@nomoss/aws-sdk/socialmessaging`](../../tools/awsServiceResources/sources/socialmessaging.json) | 38 / 38 | |
| [`@nomoss/aws-sdk/sqs`](../../tools/awsServiceResources/sources/sqs.json) | 23 / 23 | Live [queue workflow](../../tests/awsServiceResources.integration.test.ts) |
| [`@nomoss/aws-sdk/ssm`](../../tools/awsServiceResources/sources/ssm.json) | 152 / 152 | Live reads ([trace](http://localhost:16686/trace/7b2953ece83ff0a0647811eed00e40b8)) |
| [`@nomoss/aws-sdk/ssm-contacts`](../../tools/awsServiceResources/sources/ssm-contacts.json) | 39 / 39 | |
| [`@nomoss/aws-sdk/ssm-guiconnect`](../../tools/awsServiceResources/sources/ssm-guiconnect.json) | 3 / 3 | |
| [`@nomoss/aws-sdk/ssm-incidents`](../../tools/awsServiceResources/sources/ssm-incidents.json) | 31 / 31 | |
| [`@nomoss/aws-sdk/ssm-quicksetup`](../../tools/awsServiceResources/sources/ssm-quicksetup.json) | 14 / 14 | |
| [`@nomoss/aws-sdk/ssm-sap`](../../tools/awsServiceResources/sources/ssm-sap.json) | 27 / 27 | |
| [`@nomoss/aws-sdk/sso`](../../tools/awsServiceResources/sources/credentials.json) | 4 / 4 | |
| [`@nomoss/aws-sdk/sso-admin`](../../tools/awsServiceResources/sources/sso-admin.json) | 79 / 79 | Live read ([trace](http://localhost:16686/trace/6be6db5cc5bab6851fb40763b7c93edb)) |
| [`@nomoss/aws-sdk/sso-oidc`](../../tools/awsServiceResources/sources/credentials.json) | 4 / 4 | |
| [`@nomoss/aws-sdk/storage-gateway`](../../tools/awsServiceResources/sources/storage-gateway.json) | 96 / 96 | Live empty list ([trace](http://localhost:16686/trace/3e04b82088afe0b2abf1383a70a4d6a7)) |
| [`@nomoss/aws-sdk/sts`](../../tools/awsServiceResources/sources/credentials.json) | 11 / 11 | Live identity read ([trace](http://localhost:16686/trace/6f33a79098eb897246d6516244839d35)) |
| [`@nomoss/aws-sdk/supplychain`](../../tools/awsServiceResources/sources/supplychain.json) | 30 / 30 | |
| [`@nomoss/aws-sdk/support`](../../tools/awsServiceResources/sources/support.json) | 20 / 20 | |
| [`@nomoss/aws-sdk/support-app`](../../tools/awsServiceResources/sources/support-app.json) | 10 / 10 | |
| [`@nomoss/aws-sdk/supportauthz`](../../tools/awsServiceResources/sources/supportauthz.json) | 11 / 11 | |
| [`@nomoss/aws-sdk/sustainability`](../../tools/awsServiceResources/sources/sustainability.json) | 4 / 4 | |
| [`@nomoss/aws-sdk/swf`](../../tools/awsServiceResources/sources/swf.json) | 39 / 39 | |
| [`@nomoss/aws-sdk/synthetics`](../../tools/awsServiceResources/sources/synthetics.json) | 22 / 22 | |
| [`@nomoss/aws-sdk/taxsettings`](../../tools/awsServiceResources/sources/taxsettings.json) | 16 / 16 | |
| [`@nomoss/aws-sdk/textract`](../../tools/awsServiceResources/sources/textract.json) | 25 / 25 | |
| [`@nomoss/aws-sdk/timestream-influxdb`](../../tools/awsServiceResources/sources/timestream-influxdb.json) | 24 / 24 | |
| [`@nomoss/aws-sdk/timestream-query`](../../tools/awsServiceResources/sources/timestream-query.json) | 15 / 15 | |
| [`@nomoss/aws-sdk/timestream-write`](../../tools/awsServiceResources/sources/timestream-write.json) | 19 / 19 | |
| [`@nomoss/aws-sdk/transcribe`](../../tools/awsServiceResources/sources/transcribe.json) | 44 / 44 | |
| [`@nomoss/aws-sdk/transcribe-streaming`](../../tools/awsServiceResources/sources/transcribe-streaming.json) | 5 / 5 | |
| [`@nomoss/aws-sdk/transfer`](../../tools/awsServiceResources/sources/transfer.json) | 71 / 71 | |
| [`@nomoss/aws-sdk/translate`](../../tools/awsServiceResources/sources/translate.json) | 19 / 19 | |
| [`@nomoss/aws-sdk/trustedadvisor`](../../tools/awsServiceResources/sources/trustedadvisor.json) | 12 / 12 | |
| [`@nomoss/aws-sdk/uxc`](../../tools/awsServiceResources/sources/uxc.json) | 3 / 3 | |
| [`@nomoss/aws-sdk/verifiedpermissions`](../../tools/awsServiceResources/sources/verifiedpermissions.json) | 34 / 34 | |
| [`@nomoss/aws-sdk/voice-id`](../../tools/awsServiceResources/sources/voice-id.json) | 29 / 29 | |
| [`@nomoss/aws-sdk/vpc-lattice`](../../tools/awsServiceResources/sources/vpc-lattice.json) | 73 / 73 | |
| [`@nomoss/aws-sdk/waf`](../../tools/awsServiceResources/sources/waf.json) | 77 / 77 | |
| [`@nomoss/aws-sdk/waf-regional`](../../tools/awsServiceResources/sources/waf-regional.json) | 81 / 81 | |
| [`@nomoss/aws-sdk/wafv2`](../../tools/awsServiceResources/sources/wafv2.json) | 59 / 59 | Live `ListWebACLs` decode failure: empty `Description` ([trace](http://localhost:16686/trace/a7dcb2f0395bd47fdecdba80062887c3)) |
| [`@nomoss/aws-sdk/wellarchitected`](../../tools/awsServiceResources/sources/wellarchitected.json) | 95 / 95 | |
| [`@nomoss/aws-sdk/wickr`](../../tools/awsServiceResources/sources/wickr.json) | 44 / 44 | |
| [`@nomoss/aws-sdk/wisdom`](../../tools/awsServiceResources/sources/wisdom.json) | 41 / 41 | |
| [`@nomoss/aws-sdk/workdocs`](../../tools/awsServiceResources/sources/workdocs.json) | 44 / 44 | |
| [`@nomoss/aws-sdk/workmail`](../../tools/awsServiceResources/sources/workmail.json) | 92 / 92 | |
| [`@nomoss/aws-sdk/workmailmessageflow`](../../tools/awsServiceResources/sources/workmailmessageflow.json) | 2 / 2 | |
| [`@nomoss/aws-sdk/workspaces`](../../tools/awsServiceResources/sources/workspaces.json) | 91 / 91 | |
| [`@nomoss/aws-sdk/workspaces-instances`](../../tools/awsServiceResources/sources/workspaces-instances.json) | 14 / 14 | |
| [`@nomoss/aws-sdk/workspaces-thin-client`](../../tools/awsServiceResources/sources/workspaces-thin-client.json) | 16 / 16 | |
| [`@nomoss/aws-sdk/workspaces-web`](../../tools/awsServiceResources/sources/workspaces-web.json) | 75 / 75 | |
| [`@nomoss/aws-sdk/xray`](../../tools/awsServiceResources/sources/xray.json) | 38 / 38 | |

</details>
