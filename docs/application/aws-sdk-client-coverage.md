# AWS SDK service client coverage

| Coverage | Services |
| --- | ---: |
| [Clients exporting all modeled operations](#full-operation-coverage) | 435 |
| Services without a client | 0 |
| Total in the AWS model catalog | 435 |

The catalog count uses AWS API Models revision `1b9ff13`. Operation counts use the models pinned by each client. The verification column records calls separately from export coverage. For stack management, see [AWS resource coverage](aws-resource-coverage.md).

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
| [`@nomoss/aws/accessanalyzer`](../../tools/awsServiceResources/sources/accessanalyzer.json) | 39 / 39 | |
| [`@nomoss/aws/account`](../../tools/awsServiceResources/sources/account.json) | 18 / 18 | Live 403 `ForbiddenException` ([trace](http://localhost:16686/trace/3c1c87cbca66d52fde124a50ba77a35c)) |
| [`@nomoss/aws/account-access`](../../tools/awsServiceResources/sources/account-access.json) | 11 / 11 | |
| [`@nomoss/aws/acm`](../../tools/awsServiceResources/sources/acm.json) | 40 / 40 | Live reads; [HTTP fixtures](../../tests/aws/awsClient.test.ts) |
| [`@nomoss/aws/acm-pca`](../../tools/awsServiceResources/sources/acm-pca.json) | 23 / 23 | |
| [`@nomoss/aws/agent-registry`](../../tools/awsServiceResources/sources/agent-registry.json) | 3 / 3 | |
| [`@nomoss/aws/agent-registry-control`](../../tools/awsServiceResources/sources/agent-registry-control.json) | 15 / 15 | |
| [`@nomoss/aws/aiops`](../../tools/awsServiceResources/sources/aiops.json) | 11 / 11 | |
| [`@nomoss/aws/amp`](../../tools/awsServiceResources/sources/amp.json) | 44 / 44 | |
| [`@nomoss/aws/amplify`](../../tools/awsServiceResources/sources/amplify.json) | 37 / 37 | |
| [`@nomoss/aws/amplifybackend`](../../tools/awsServiceResources/sources/amplifybackend.json) | 31 / 31 | |
| [`@nomoss/aws/amplifyuibuilder`](../../tools/awsServiceResources/sources/amplifyuibuilder.json) | 28 / 28 | |
| [`@nomoss/aws/apigateway`](../../tools/awsServiceResources/sources/apigateway.json) | 124 / 124 | [HTTP fixture](../../tests/aws/awsClient.test.ts) |
| [`@nomoss/aws/apigatewaymanagementapi`](../../tools/awsServiceResources/sources/apigatewaymanagementapi.json) | 3 / 3 | |
| [`@nomoss/aws/apigatewayv2`](../../tools/awsServiceResources/sources/apigatewayv2.json) | 103 / 103 | [HTTP fixture](../../tests/aws/awsClient.test.ts) |
| [`@nomoss/aws/app-mesh`](../../tools/awsServiceResources/sources/app-mesh.json) | 38 / 38 | |
| [`@nomoss/aws/appconfig`](../../tools/awsServiceResources/sources/appconfig.json) | 56 / 56 | |
| [`@nomoss/aws/appconfigdata`](../../tools/awsServiceResources/sources/appconfigdata.json) | 2 / 2 | |
| [`@nomoss/aws/appfabric`](../../tools/awsServiceResources/sources/appfabric.json) | 26 / 26 | |
| [`@nomoss/aws/appflow`](../../tools/awsServiceResources/sources/appflow.json) | 25 / 25 | |
| [`@nomoss/aws/appintegrations`](../../tools/awsServiceResources/sources/appintegrations.json) | 23 / 23 | |
| [`@nomoss/aws/application-auto-scaling`](../../tools/awsServiceResources/sources/application-auto-scaling.json) | 14 / 14 | Live empty list ([trace](http://localhost:16686/trace/c9e278722857d4ddba7dc2b78012b824)) |
| [`@nomoss/aws/application-discovery-service`](../../tools/awsServiceResources/sources/application-discovery-service.json) | 28 / 28 | |
| [`@nomoss/aws/application-insights`](../../tools/awsServiceResources/sources/application-insights.json) | 33 / 33 | |
| [`@nomoss/aws/application-signals`](../../tools/awsServiceResources/sources/application-signals.json) | 30 / 30 | |
| [`@nomoss/aws/applicationcostprofiler`](../../tools/awsServiceResources/sources/applicationcostprofiler.json) | 6 / 6 | |
| [`@nomoss/aws/apprunner`](../../tools/awsServiceResources/sources/apprunner.json) | 37 / 37 | |
| [`@nomoss/aws/appstream`](../../tools/awsServiceResources/sources/appstream.json) | 89 / 89 | |
| [`@nomoss/aws/appsync`](../../tools/awsServiceResources/sources/appsync.json) | 74 / 74 | Live reads; [HTTP fixtures](../../tests/aws/awsClient.test.ts) |
| [`@nomoss/aws/arc-region-switch`](../../tools/awsServiceResources/sources/arc-region-switch.json) | 22 / 22 | |
| [`@nomoss/aws/arc-zonal-shift`](../../tools/awsServiceResources/sources/arc-zonal-shift.json) | 15 / 15 | |
| [`@nomoss/aws/artifact`](../../tools/awsServiceResources/sources/artifact.json) | 17 / 17 | |
| [`@nomoss/aws/athena`](../../tools/awsServiceResources/sources/athena.json) | 70 / 70 | |
| [`@nomoss/aws/auditmanager`](../../tools/awsServiceResources/sources/auditmanager.json) | 62 / 62 | |
| [`@nomoss/aws/auto-scaling`](../../tools/awsServiceResources/sources/auto-scaling.json) | 68 / 68 | Live empty list; [HTTP fixture](../../tests/aws/awsClient.test.ts) |
| [`@nomoss/aws/auto-scaling-plans`](../../tools/awsServiceResources/sources/auto-scaling-plans.json) | 6 / 6 | |
| [`@nomoss/aws/aws-signer`](../../tools/awsServiceResources/sources/signer.json) | 19 / 19 | |
| [`@nomoss/aws/b2bi`](../../tools/awsServiceResources/sources/b2bi.json) | 30 / 30 | |
| [`@nomoss/aws/backup`](../../tools/awsServiceResources/sources/backup.json) | 115 / 115 | Live read ([trace](http://localhost:16686/trace/97052ed826adb125b090f802d92b6a9e)) |
| [`@nomoss/aws/backup-gateway`](../../tools/awsServiceResources/sources/backup-gateway.json) | 25 / 25 | |
| [`@nomoss/aws/backupsearch`](../../tools/awsServiceResources/sources/backupsearch.json) | 12 / 12 | |
| [`@nomoss/aws/batch`](../../tools/awsServiceResources/sources/batch.json) | 48 / 48 | |
| [`@nomoss/aws/bcm-dashboards`](../../tools/awsServiceResources/sources/bcm-dashboards.json) | 15 / 15 | |
| [`@nomoss/aws/bcm-data-exports`](../../tools/awsServiceResources/sources/bcm-data-exports.json) | 12 / 12 | |
| [`@nomoss/aws/bcm-pricing-calculator`](../../tools/awsServiceResources/sources/bcm-pricing-calculator.json) | 36 / 36 | |
| [`@nomoss/aws/bcm-recommended-actions`](../../tools/awsServiceResources/sources/bcm-recommended-actions.json) | 1 / 1 | |
| [`@nomoss/aws/bedrock`](../../tools/awsServiceResources/sources/bedrock.json) | 108 / 108 | |
| [`@nomoss/aws/bedrock-agent`](../../tools/awsServiceResources/sources/bedrock-agent.json) | 86 / 86 | |
| [`@nomoss/aws/bedrock-agent-runtime`](../../tools/awsServiceResources/sources/bedrock-agent-runtime.json) | 35 / 35 | |
| [`@nomoss/aws/bedrock-agentcore`](../../tools/awsServiceResources/sources/bedrock-agentcore.json) | 67 / 67 | |
| [`@nomoss/aws/bedrock-agentcore-control`](../../tools/awsServiceResources/sources/bedrock-agentcore-control.json) | 172 / 172 | |
| [`@nomoss/aws/bedrock-data-automation`](../../tools/awsServiceResources/sources/bedrock-data-automation.json) | 27 / 27 | |
| [`@nomoss/aws/bedrock-data-automation-runtime`](../../tools/awsServiceResources/sources/bedrock-data-automation-runtime.json) | 6 / 6 | |
| [`@nomoss/aws/bedrock-runtime`](../../tools/awsServiceResources/sources/bedrock-runtime.json) | 11 / 11 | [Bidirectional streaming fixture](../../attempts/dev-attempts_aws-client-protocols.md#completed-work) |
| [`@nomoss/aws/billing`](../../tools/awsServiceResources/sources/billing.json) | 32 / 32 | |
| [`@nomoss/aws/billingconductor`](../../tools/awsServiceResources/sources/billingconductor.json) | 34 / 34 | |
| [`@nomoss/aws/braket`](../../tools/awsServiceResources/sources/braket.json) | 17 / 17 | |
| [`@nomoss/aws/budgets`](../../tools/awsServiceResources/sources/budgets.json) | 26 / 26 | |
| [`@nomoss/aws/chatbot`](../../tools/awsServiceResources/sources/chatbot.json) | 34 / 34 | |
| [`@nomoss/aws/chime`](../../tools/awsServiceResources/sources/chime.json) | 62 / 62 | |
| [`@nomoss/aws/chime-sdk-identity`](../../tools/awsServiceResources/sources/chime-sdk-identity.json) | 30 / 30 | |
| [`@nomoss/aws/chime-sdk-media-pipelines`](../../tools/awsServiceResources/sources/chime-sdk-media-pipelines.json) | 31 / 31 | |
| [`@nomoss/aws/chime-sdk-meetings`](../../tools/awsServiceResources/sources/chime-sdk-meetings.json) | 16 / 16 | |
| [`@nomoss/aws/chime-sdk-messaging`](../../tools/awsServiceResources/sources/chime-sdk-messaging.json) | 51 / 51 | |
| [`@nomoss/aws/chime-sdk-voice`](../../tools/awsServiceResources/sources/chime-sdk-voice.json) | 96 / 96 | |
| [`@nomoss/aws/cleanrooms`](../../tools/awsServiceResources/sources/cleanrooms.json) | 103 / 103 | |
| [`@nomoss/aws/cleanroomsml`](../../tools/awsServiceResources/sources/cleanroomsml.json) | 59 / 59 | |
| [`@nomoss/aws/cloud9`](../../tools/awsServiceResources/sources/cloud9.json) | 13 / 13 | |
| [`@nomoss/aws/cloudcontrol`](../../tools/awsServiceResources/sources/cloudcontrol.json) | 8 / 8 | |
| [`@nomoss/aws/clouddirectory`](../../tools/awsServiceResources/sources/clouddirectory.json) | 66 / 66 | |
| [`@nomoss/aws/cloudformation`](../../tools/awsServiceResources/sources/cloudformation.json) | 90 / 90 | Live read ([trace](http://localhost:16686/trace/d19db7a68e4081407eedec423edff59c)) |
| [`@nomoss/aws/cloudfront`](../../tools/awsServiceResources/sources/cloudfront.json) | 167 / 167 | Live reads; [HTTP fixture](../../tests/aws/awsClient.test.ts) |
| [`@nomoss/aws/cloudfront-keyvaluestore`](../../tools/awsServiceResources/sources/cloudfront-keyvaluestore.json) | 6 / 6 | |
| [`@nomoss/aws/cloudhsm`](../../tools/awsServiceResources/sources/cloudhsm.json) | 20 / 20 | |
| [`@nomoss/aws/cloudhsm-v2`](../../tools/awsServiceResources/sources/cloudhsm-v2.json) | 18 / 18 | |
| [`@nomoss/aws/cloudsearch`](../../tools/awsServiceResources/sources/cloudsearch.json) | 26 / 26 | |
| [`@nomoss/aws/cloudsearch-domain`](../../tools/awsServiceResources/sources/cloudsearch-domain.json) | 3 / 3 | |
| [`@nomoss/aws/cloudtrail`](../../tools/awsServiceResources/sources/cloudtrail.json) | 60 / 60 | Live empty list and modeled rejection ([list trace](http://localhost:16686/trace/9efbacc2974ebcd6105622338b1c7c18)) |
| [`@nomoss/aws/cloudtrail-data`](../../tools/awsServiceResources/sources/cloudtrail-data.json) | 1 / 1 | |
| [`@nomoss/aws/cloudwatch`](../../tools/awsServiceResources/sources/cloudwatch.json) | 55 / 55 | |
| [`@nomoss/aws/cloudwatch-events`](../../tools/awsServiceResources/sources/cloudwatch-events.json) | 51 / 51 | |
| [`@nomoss/aws/cloudwatch-logs`](../../tools/awsServiceResources/sources/cloudwatch-logs.json) | 118 / 118 | Live read ([trace](http://localhost:16686/trace/7aac20971bf6f74f9e821fffdf72deb4)) |
| [`@nomoss/aws/cloudwatchomni`](../../tools/awsServiceResources/sources/cloudwatchomni.json) | 61 / 61 | |
| [`@nomoss/aws/codeartifact`](../../tools/awsServiceResources/sources/codeartifact.json) | 48 / 48 | [Download fixture](../../tests/aws/awsClient.test.ts) |
| [`@nomoss/aws/codebuild`](../../tools/awsServiceResources/sources/codebuild.json) | 59 / 59 | Live read ([trace](http://localhost:16686/trace/4523e3c1f84a81c8a049723a37cebedf)) |
| [`@nomoss/aws/codecatalyst`](../../tools/awsServiceResources/sources/codecatalyst.json) | 38 / 38 | [`VerifySession` fixture](../../tests/aws/awsClient.test.ts) |
| [`@nomoss/aws/codecommit`](../../tools/awsServiceResources/sources/codecommit.json) | 80 / 80 | |
| [`@nomoss/aws/codeconnections`](../../tools/awsServiceResources/sources/codeconnections.json) | 27 / 27 | |
| [`@nomoss/aws/codedeploy`](../../tools/awsServiceResources/sources/codedeploy.json) | 47 / 47 | Live empty list ([trace](http://localhost:16686/trace/b28549bdb711e5c889211f193dad0607)) |
| [`@nomoss/aws/codeguru-reviewer`](../../tools/awsServiceResources/sources/codeguru-reviewer.json) | 14 / 14 | |
| [`@nomoss/aws/codeguru-security`](../../tools/awsServiceResources/sources/codeguru-security.json) | 13 / 13 | |
| [`@nomoss/aws/codeguruprofiler`](../../tools/awsServiceResources/sources/codeguruprofiler.json) | 23 / 23 | |
| [`@nomoss/aws/codepipeline`](../../tools/awsServiceResources/sources/codepipeline.json) | 44 / 44 | Live read ([trace](http://localhost:16686/trace/a5f93b0a46e167027e2c1d3acde6a7ea)) |
| [`@nomoss/aws/codestar-connections`](../../tools/awsServiceResources/sources/codestar-connections.json) | 27 / 27 | |
| [`@nomoss/aws/codestar-notifications`](../../tools/awsServiceResources/sources/codestar-notifications.json) | 13 / 13 | |
| [`@nomoss/aws/cognito-identity`](../../tools/awsServiceResources/sources/cognito-identity.json) | 23 / 23 | |
| [`@nomoss/aws/cognito-identity-provider`](../../tools/awsServiceResources/sources/cognito-identity-provider.json) | 132 / 132 | Live read ([trace](http://localhost:16686/trace/05cdaa88d97cab103ed7ddc49ee826f2)) |
| [`@nomoss/aws/cognito-sync`](../../tools/awsServiceResources/sources/cognito-sync.json) | 17 / 17 | |
| [`@nomoss/aws/comprehend`](../../tools/awsServiceResources/sources/comprehend.json) | 85 / 85 | |
| [`@nomoss/aws/comprehendmedical`](../../tools/awsServiceResources/sources/comprehendmedical.json) | 26 / 26 | |
| [`@nomoss/aws/compute-optimizer`](../../tools/awsServiceResources/sources/compute-optimizer.json) | 28 / 28 | |
| [`@nomoss/aws/compute-optimizer-automation`](../../tools/awsServiceResources/sources/compute-optimizer-automation.json) | 23 / 23 | |
| [`@nomoss/aws/config-service`](../../tools/awsServiceResources/sources/config-service.json) | 102 / 102 | Live empty list ([trace](http://localhost:16686/trace/24f781b6390c588d2f4ccc65a55e1566)) |
| [`@nomoss/aws/connect`](../../tools/awsServiceResources/sources/connect.json) | 404 / 404 | |
| [`@nomoss/aws/connect-contact-lens`](../../tools/awsServiceResources/sources/connect-contact-lens.json) | 1 / 1 | |
| [`@nomoss/aws/connectcampaigns`](../../tools/awsServiceResources/sources/connectcampaigns.json) | 22 / 22 | |
| [`@nomoss/aws/connectcampaignsv2`](../../tools/awsServiceResources/sources/connectcampaignsv2.json) | 37 / 37 | |
| [`@nomoss/aws/connectcases`](../../tools/awsServiceResources/sources/connectcases.json) | 43 / 43 | |
| [`@nomoss/aws/connecthealth`](../../tools/awsServiceResources/sources/connecthealth.json) | 16 / 16 | |
| [`@nomoss/aws/connectparticipant`](../../tools/awsServiceResources/sources/connectparticipant.json) | 11 / 11 | |
| [`@nomoss/aws/continuum`](../../tools/awsServiceResources/sources/continuum.json) | 33 / 33 | |
| [`@nomoss/aws/controlcatalog`](../../tools/awsServiceResources/sources/controlcatalog.json) | 6 / 6 | |
| [`@nomoss/aws/controltower`](../../tools/awsServiceResources/sources/controltower.json) | 28 / 28 | |
| [`@nomoss/aws/cost-and-usage-report-service`](../../tools/awsServiceResources/sources/cost-and-usage-report-service.json) | 7 / 7 | |
| [`@nomoss/aws/cost-explorer`](../../tools/awsServiceResources/sources/cost-explorer.json) | 47 / 47 | |
| [`@nomoss/aws/cost-optimization-hub`](../../tools/awsServiceResources/sources/cost-optimization-hub.json) | 8 / 8 | |
| [`@nomoss/aws/customer-profiles`](../../tools/awsServiceResources/sources/customer-profiles.json) | 115 / 115 | |
| [`@nomoss/aws/data-pipeline`](../../tools/awsServiceResources/sources/data-pipeline.json) | 19 / 19 | |
| [`@nomoss/aws/database-migration-service`](../../tools/awsServiceResources/sources/database-migration-service.json) | 119 / 119 | |
| [`@nomoss/aws/databrew`](../../tools/awsServiceResources/sources/databrew.json) | 44 / 44 | |
| [`@nomoss/aws/dataexchange`](../../tools/awsServiceResources/sources/dataexchange.json) | 37 / 37 | [`SendApiAsset` fixture](../../tests/aws/awsClient.test.ts) |
| [`@nomoss/aws/datasync`](../../tools/awsServiceResources/sources/datasync.json) | 53 / 53 | Live empty list ([trace](http://localhost:16686/trace/d73dde96fe50b807ecf3e18b1c5cb21d)) |
| [`@nomoss/aws/datazone`](../../tools/awsServiceResources/sources/datazone.json) | 195 / 195 | |
| [`@nomoss/aws/dax`](../../tools/awsServiceResources/sources/dax.json) | 21 / 21 | |
| [`@nomoss/aws/deadline`](../../tools/awsServiceResources/sources/deadline.json) | 127 / 127 | |
| [`@nomoss/aws/detective`](../../tools/awsServiceResources/sources/detective.json) | 29 / 29 | |
| [`@nomoss/aws/device-farm`](../../tools/awsServiceResources/sources/device-farm.json) | 77 / 77 | |
| [`@nomoss/aws/devops-agent`](../../tools/awsServiceResources/sources/devops-agent.json) | 63 / 63 | |
| [`@nomoss/aws/devops-guru`](../../tools/awsServiceResources/sources/devops-guru.json) | 31 / 31 | |
| [`@nomoss/aws/direct-connect`](../../tools/awsServiceResources/sources/direct-connect.json) | 73 / 73 | Live read ([trace](http://localhost:16686/trace/18fa611665110c127c295a03ebbe2de5)) |
| [`@nomoss/aws/directory-service`](../../tools/awsServiceResources/sources/directory-service.json) | 80 / 80 | |
| [`@nomoss/aws/directory-service-data`](../../tools/awsServiceResources/sources/directory-service-data.json) | 17 / 17 | |
| [`@nomoss/aws/dlm`](../../tools/awsServiceResources/sources/dlm.json) | 8 / 8 | |
| [`@nomoss/aws/docdb`](../../tools/awsServiceResources/sources/docdb.json) | 56 / 56 | |
| [`@nomoss/aws/docdb-elastic`](../../tools/awsServiceResources/sources/docdb-elastic.json) | 19 / 19 | |
| [`@nomoss/aws/drs`](../../tools/awsServiceResources/sources/drs.json) | 70 / 70 | |
| [`@nomoss/aws/dsql`](../../tools/awsServiceResources/sources/dsql.json) | 16 / 16 | |
| [`@nomoss/aws/dynamodb`](../../tools/awsServiceResources/sources/dynamodb.json) | 58 / 58 | |
| [`@nomoss/aws/dynamodb-streams`](../../tools/awsServiceResources/sources/dynamodb-streams.json) | 4 / 4 | |
| [`@nomoss/aws/ebs`](../../tools/awsServiceResources/sources/ebs.json) | 6 / 6 | |
| [`@nomoss/aws/ec2`](../../tools/awsServiceResources/sources/ec2.json) | 811 / 811 | Live [VPC workflows](aws-resource-coverage.md#ec2-vpcs-and-subnets) |
| [`@nomoss/aws/ec2-instance-connect`](../../tools/awsServiceResources/sources/ec2-instance-connect.json) | 2 / 2 | |
| [`@nomoss/aws/ecr`](../../tools/awsServiceResources/sources/ecr.json) | 62 / 62 | Live read ([trace](http://localhost:16686/trace/2a9b05a299113e0e3847d7170f8b0d5d)) |
| [`@nomoss/aws/ecr-public`](../../tools/awsServiceResources/sources/ecr-public.json) | 23 / 23 | |
| [`@nomoss/aws/ecs`](../../tools/awsServiceResources/sources/ecs.json) | 88 / 88 | |
| [`@nomoss/aws/efs`](../../tools/awsServiceResources/sources/efs.json) | 31 / 31 | Live read ([trace](http://localhost:16686/trace/75d549855a41c88915f6a274c1f03d1c)) |
| [`@nomoss/aws/eks`](../../tools/awsServiceResources/sources/eks.json) | 70 / 70 | Live empty list ([trace](http://localhost:16686/trace/507392fa1b410b1ff80d7766e127fc04)) |
| [`@nomoss/aws/eks-auth`](../../tools/awsServiceResources/sources/eks-auth.json) | 1 / 1 | |
| [`@nomoss/aws/elastic-beanstalk`](../../tools/awsServiceResources/sources/elastic-beanstalk.json) | 47 / 47 | |
| [`@nomoss/aws/elastic-load-balancing`](../../tools/awsServiceResources/sources/elastic-load-balancing.json) | 29 / 29 | |
| [`@nomoss/aws/elastic-load-balancing-v2`](../../tools/awsServiceResources/sources/elastic-load-balancing-v2.json) | 51 / 51 | Live empty list; [HTTP fixtures](../../tests/aws/awsQueryCodecs.test.ts) |
| [`@nomoss/aws/elasticache`](../../tools/awsServiceResources/sources/elasticache.json) | 77 / 77 | |
| [`@nomoss/aws/elasticsearch-service`](../../tools/awsServiceResources/sources/elasticsearch-service.json) | 51 / 51 | |
| [`@nomoss/aws/elementalinference`](../../tools/awsServiceResources/sources/elementalinference.json) | 24 / 24 | |
| [`@nomoss/aws/emr`](../../tools/awsServiceResources/sources/emr.json) | 65 / 65 | |
| [`@nomoss/aws/emr-containers`](../../tools/awsServiceResources/sources/emr-containers.json) | 25 / 25 | |
| [`@nomoss/aws/emr-serverless`](../../tools/awsServiceResources/sources/emr-serverless.json) | 22 / 22 | |
| [`@nomoss/aws/endusermessaging`](../../tools/awsServiceResources/sources/endusermessaging.json) | 27 / 27 | |
| [`@nomoss/aws/entityresolution`](../../tools/awsServiceResources/sources/entityresolution.json) | 38 / 38 | |
| [`@nomoss/aws/eventbridge`](../../tools/awsServiceResources/sources/eventbridge.json) | 57 / 57 | Live read ([trace](http://localhost:16686/trace/83409987edeb16e64a75e4491185f96c)) |
| [`@nomoss/aws/eventbridgev2`](../../tools/awsServiceResources/sources/eventbridgev2.json) | 25 / 25 | |
| [`@nomoss/aws/evs`](../../tools/awsServiceResources/sources/evs.json) | 24 / 24 | |
| [`@nomoss/aws/firehose`](../../tools/awsServiceResources/sources/firehose.json) | 12 / 12 | |
| [`@nomoss/aws/fis`](../../tools/awsServiceResources/sources/fis.json) | 26 / 26 | |
| [`@nomoss/aws/fms`](../../tools/awsServiceResources/sources/fms.json) | 42 / 42 | |
| [`@nomoss/aws/forecast`](../../tools/awsServiceResources/sources/forecast.json) | 63 / 63 | |
| [`@nomoss/aws/forecastquery`](../../tools/awsServiceResources/sources/forecastquery.json) | 2 / 2 | |
| [`@nomoss/aws/frauddetector`](../../tools/awsServiceResources/sources/frauddetector.json) | 73 / 73 | |
| [`@nomoss/aws/freetier`](../../tools/awsServiceResources/sources/freetier.json) | 5 / 5 | |
| [`@nomoss/aws/fsx`](../../tools/awsServiceResources/sources/fsx.json) | 48 / 48 | Live empty list ([trace](http://localhost:16686/trace/a6bc905b34bde27a3b1de15233c98278)) |
| [`@nomoss/aws/gamelift`](../../tools/awsServiceResources/sources/gamelift.json) | 120 / 120 | |
| [`@nomoss/aws/gameliftstreams`](../../tools/awsServiceResources/sources/gameliftstreams.json) | 30 / 30 | |
| [`@nomoss/aws/geo-maps`](../../tools/awsServiceResources/sources/geo-maps.json) | 5 / 5 | |
| [`@nomoss/aws/geo-places`](../../tools/awsServiceResources/sources/geo-places.json) | 7 / 7 | |
| [`@nomoss/aws/geo-routes`](../../tools/awsServiceResources/sources/geo-routes.json) | 5 / 5 | |
| [`@nomoss/aws/glacier`](../../tools/awsServiceResources/sources/glacier.json) | 33 / 33 | |
| [`@nomoss/aws/global-accelerator`](../../tools/awsServiceResources/sources/global-accelerator.json) | 56 / 56 | |
| [`@nomoss/aws/glue`](../../tools/awsServiceResources/sources/glue.json) | 306 / 306 | |
| [`@nomoss/aws/grafana`](../../tools/awsServiceResources/sources/grafana.json) | 25 / 25 | |
| [`@nomoss/aws/greengrass`](../../tools/awsServiceResources/sources/greengrass.json) | 92 / 92 | |
| [`@nomoss/aws/greengrassv2`](../../tools/awsServiceResources/sources/greengrassv2.json) | 29 / 29 | |
| [`@nomoss/aws/groundstation`](../../tools/awsServiceResources/sources/groundstation.json) | 40 / 40 | |
| [`@nomoss/aws/guardduty`](../../tools/awsServiceResources/sources/guardduty.json) | 102 / 102 | |
| [`@nomoss/aws/health`](../../tools/awsServiceResources/sources/health.json) | 15 / 15 | |
| [`@nomoss/aws/healthlake`](../../tools/awsServiceResources/sources/healthlake.json) | 26 / 26 | |
| [`@nomoss/aws/iam`](../../tools/awsServiceResources/sources/iam.json) | 180 / 180 | Live read and modeled rejection ([trace](http://localhost:16686/trace/9961167bea2fa03dcea24b7b095e425b)) |
| [`@nomoss/aws/iam-toolbox`](../../tools/awsServiceResources/sources/iam-toolbox.json) | 1 / 1 | |
| [`@nomoss/aws/identitystore`](../../tools/awsServiceResources/sources/identitystore.json) | 22 / 22 | Live `ListGroups` decode failure: missing `ExternalIds[].Id` ([trace](http://localhost:16686/trace/6be6db5cc5bab6851fb40763b7c93edb)) |
| [`@nomoss/aws/imagebuilder`](../../tools/awsServiceResources/sources/imagebuilder.json) | 77 / 77 | |
| [`@nomoss/aws/inspector`](../../tools/awsServiceResources/sources/inspector.json) | 37 / 37 | |
| [`@nomoss/aws/inspector-scan`](../../tools/awsServiceResources/sources/inspector-scan.json) | 1 / 1 | |
| [`@nomoss/aws/inspector2`](../../tools/awsServiceResources/sources/inspector2.json) | 84 / 84 | |
| [`@nomoss/aws/interconnect`](../../tools/awsServiceResources/sources/interconnect.json) | 13 / 13 | |
| [`@nomoss/aws/internetmonitor`](../../tools/awsServiceResources/sources/internetmonitor.json) | 16 / 16 | |
| [`@nomoss/aws/invoicing`](../../tools/awsServiceResources/sources/invoicing.json) | 21 / 21 | |
| [`@nomoss/aws/iot`](../../tools/awsServiceResources/sources/iot.json) | 272 / 272 | |
| [`@nomoss/aws/iot-data-plane`](../../tools/awsServiceResources/sources/iot-data-plane.json) | 11 / 11 | |
| [`@nomoss/aws/iot-jobs-data-plane`](../../tools/awsServiceResources/sources/iot-jobs-data-plane.json) | 5 / 5 | |
| [`@nomoss/aws/iot-managed-integrations`](../../tools/awsServiceResources/sources/iot-managed-integrations.json) | 83 / 83 | |
| [`@nomoss/aws/iot-wireless`](../../tools/awsServiceResources/sources/iot-wireless.json) | 112 / 112 | |
| [`@nomoss/aws/iotdeviceadvisor`](../../tools/awsServiceResources/sources/iotdeviceadvisor.json) | 14 / 14 | |
| [`@nomoss/aws/iotfleetwise`](../../tools/awsServiceResources/sources/iotfleetwise.json) | 57 / 57 | |
| [`@nomoss/aws/iotsecuretunneling`](../../tools/awsServiceResources/sources/iotsecuretunneling.json) | 8 / 8 | |
| [`@nomoss/aws/iotsitewise`](../../tools/awsServiceResources/sources/iotsitewise.json) | 149 / 149 | |
| [`@nomoss/aws/iotthingsgraph`](../../tools/awsServiceResources/sources/iotthingsgraph.json) | 35 / 35 | |
| [`@nomoss/aws/iottwinmaker`](../../tools/awsServiceResources/sources/iottwinmaker.json) | 40 / 40 | |
| [`@nomoss/aws/ivs`](../../tools/awsServiceResources/sources/ivs.json) | 46 / 46 | |
| [`@nomoss/aws/ivs-realtime`](../../tools/awsServiceResources/sources/ivs-realtime.json) | 40 / 40 | |
| [`@nomoss/aws/ivschat`](../../tools/awsServiceResources/sources/ivschat.json) | 17 / 17 | |
| [`@nomoss/aws/kafka`](../../tools/awsServiceResources/sources/kafka.json) | 64 / 64 | |
| [`@nomoss/aws/kafkaconnect`](../../tools/awsServiceResources/sources/kafkaconnect.json) | 21 / 21 | |
| [`@nomoss/aws/kendra`](../../tools/awsServiceResources/sources/kendra.json) | 66 / 66 | |
| [`@nomoss/aws/kendra-ranking`](../../tools/awsServiceResources/sources/kendra-ranking.json) | 9 / 9 | |
| [`@nomoss/aws/keyspaces`](../../tools/awsServiceResources/sources/keyspaces.json) | 19 / 19 | |
| [`@nomoss/aws/keyspacesstreams`](../../tools/awsServiceResources/sources/keyspacesstreams.json) | 4 / 4 | |
| [`@nomoss/aws/kinesis`](../../tools/awsServiceResources/sources/kinesis.json) | 45 / 45 | [HTTP/2 fixtures](../../tests/aws/awsKinesis.test.ts) |
| [`@nomoss/aws/kinesis-analytics`](../../tools/awsServiceResources/sources/kinesis-analytics.json) | 20 / 20 | |
| [`@nomoss/aws/kinesis-analytics-v2`](../../tools/awsServiceResources/sources/kinesis-analytics-v2.json) | 33 / 33 | |
| [`@nomoss/aws/kinesis-video`](../../tools/awsServiceResources/sources/kinesis-video.json) | 32 / 32 | |
| [`@nomoss/aws/kinesis-video-archived-media`](../../tools/awsServiceResources/sources/kinesis-video-archived-media.json) | 6 / 6 | |
| [`@nomoss/aws/kinesis-video-media`](../../tools/awsServiceResources/sources/kinesis-video-media.json) | 1 / 1 | |
| [`@nomoss/aws/kinesis-video-signaling`](../../tools/awsServiceResources/sources/kinesis-video-signaling.json) | 2 / 2 | |
| [`@nomoss/aws/kinesis-video-webrtc-storage`](../../tools/awsServiceResources/sources/kinesis-video-webrtc-storage.json) | 2 / 2 | |
| [`@nomoss/aws/kms`](../../tools/awsServiceResources/sources/kms.json) | 56 / 56 | |
| [`@nomoss/aws/lakeformation`](../../tools/awsServiceResources/sources/lakeformation.json) | 69 / 69 | |
| [`@nomoss/aws/lambda`](../../tools/awsServiceResources/sources/lambda.json) | 88 / 88 | Live [function and async invocation workflows](aws-resource-coverage.md#lambda); [streaming fixture](../../tests/aws/awsEventStream.test.ts) |
| [`@nomoss/aws/lambda-core`](../../tools/awsServiceResources/sources/lambda-core.json) | 6 / 6 | |
| [`@nomoss/aws/lambda-microvms`](../../tools/awsServiceResources/sources/lambda-microvms.json) | 24 / 24 | |
| [`@nomoss/aws/lambda-web`](../../tools/awsServiceResources/sources/lambda-web.json) | 20 / 20 | |
| [`@nomoss/aws/launch-wizard`](../../tools/awsServiceResources/sources/launch-wizard.json) | 15 / 15 | |
| [`@nomoss/aws/lex-model-building-service`](../../tools/awsServiceResources/sources/lex-model-building-service.json) | 42 / 42 | |
| [`@nomoss/aws/lex-models-v2`](../../tools/awsServiceResources/sources/lex-models-v2.json) | 107 / 107 | |
| [`@nomoss/aws/lex-runtime-service`](../../tools/awsServiceResources/sources/lex-runtime-service.json) | 5 / 5 | |
| [`@nomoss/aws/lex-runtime-v2`](../../tools/awsServiceResources/sources/lex-runtime-v2.json) | 6 / 6 | |
| [`@nomoss/aws/license-manager`](../../tools/awsServiceResources/sources/license-manager.json) | 62 / 62 | |
| [`@nomoss/aws/license-manager-linux-subscriptions`](../../tools/awsServiceResources/sources/license-manager-linux-subscriptions.json) | 11 / 11 | |
| [`@nomoss/aws/license-manager-user-subscriptions`](../../tools/awsServiceResources/sources/license-manager-user-subscriptions.json) | 17 / 17 | |
| [`@nomoss/aws/lightsail`](../../tools/awsServiceResources/sources/lightsail.json) | 162 / 162 | |
| [`@nomoss/aws/location`](../../tools/awsServiceResources/sources/location.json) | 64 / 64 | |
| [`@nomoss/aws/lookoutequipment`](../../tools/awsServiceResources/sources/lookoutequipment.json) | 49 / 49 | |
| [`@nomoss/aws/m2`](../../tools/awsServiceResources/sources/m2.json) | 37 / 37 | |
| [`@nomoss/aws/machine-learning`](../../tools/awsServiceResources/sources/machine-learning.json) | 28 / 28 | |
| [`@nomoss/aws/macie2`](../../tools/awsServiceResources/sources/macie2.json) | 81 / 81 | |
| [`@nomoss/aws/mailmanager`](../../tools/awsServiceResources/sources/mailmanager.json) | 60 / 60 | |
| [`@nomoss/aws/managedblockchain`](../../tools/awsServiceResources/sources/managedblockchain.json) | 27 / 27 | |
| [`@nomoss/aws/managedblockchain-query`](../../tools/awsServiceResources/sources/managedblockchain-query.json) | 9 / 9 | |
| [`@nomoss/aws/marketplace-agreement`](../../tools/awsServiceResources/sources/marketplace-agreement.json) | 25 / 25 | |
| [`@nomoss/aws/marketplace-catalog`](../../tools/awsServiceResources/sources/marketplace-catalog.json) | 15 / 15 | |
| [`@nomoss/aws/marketplace-commerce-analytics`](../../tools/awsServiceResources/sources/marketplace-commerce-analytics.json) | 2 / 2 | |
| [`@nomoss/aws/marketplace-deployment`](../../tools/awsServiceResources/sources/marketplace-deployment.json) | 4 / 4 | |
| [`@nomoss/aws/marketplace-discovery`](../../tools/awsServiceResources/sources/marketplace-discovery.json) | 9 / 9 | |
| [`@nomoss/aws/marketplace-entitlement-service`](../../tools/awsServiceResources/sources/marketplace-entitlement-service.json) | 1 / 1 | |
| [`@nomoss/aws/marketplace-metering`](../../tools/awsServiceResources/sources/marketplace-metering.json) | 4 / 4 | |
| [`@nomoss/aws/marketplace-reporting`](../../tools/awsServiceResources/sources/marketplace-reporting.json) | 1 / 1 | |
| [`@nomoss/aws/mediaconnect`](../../tools/awsServiceResources/sources/mediaconnect.json) | 96 / 96 | |
| [`@nomoss/aws/mediaconvert`](../../tools/awsServiceResources/sources/mediaconvert.json) | 34 / 34 | |
| [`@nomoss/aws/medialive`](../../tools/awsServiceResources/sources/medialive.json) | 123 / 123 | |
| [`@nomoss/aws/mediapackage`](../../tools/awsServiceResources/sources/mediapackage.json) | 19 / 19 | |
| [`@nomoss/aws/mediapackage-vod`](../../tools/awsServiceResources/sources/mediapackage-vod.json) | 17 / 17 | |
| [`@nomoss/aws/mediapackagev2`](../../tools/awsServiceResources/sources/mediapackagev2.json) | 30 / 30 | |
| [`@nomoss/aws/mediastore`](../../tools/awsServiceResources/sources/mediastore.json) | 21 / 21 | |
| [`@nomoss/aws/mediastore-data`](../../tools/awsServiceResources/sources/mediastore-data.json) | 5 / 5 | |
| [`@nomoss/aws/mediatailor`](../../tools/awsServiceResources/sources/mediatailor.json) | 48 / 48 | |
| [`@nomoss/aws/medical-imaging`](../../tools/awsServiceResources/sources/medical-imaging.json) | 18 / 18 | |
| [`@nomoss/aws/memorydb`](../../tools/awsServiceResources/sources/memorydb.json) | 45 / 45 | |
| [`@nomoss/aws/mgn`](../../tools/awsServiceResources/sources/mgn.json) | 95 / 95 | |
| [`@nomoss/aws/migration-hub`](../../tools/awsServiceResources/sources/migration-hub.json) | 21 / 21 | |
| [`@nomoss/aws/migration-hub-refactor-spaces`](../../tools/awsServiceResources/sources/migration-hub-refactor-spaces.json) | 24 / 24 | |
| [`@nomoss/aws/migrationhub-config`](../../tools/awsServiceResources/sources/migrationhub-config.json) | 4 / 4 | |
| [`@nomoss/aws/migrationhuborchestrator`](../../tools/awsServiceResources/sources/migrationhuborchestrator.json) | 31 / 31 | |
| [`@nomoss/aws/migrationhubstrategy`](../../tools/awsServiceResources/sources/migrationhubstrategy.json) | 22 / 22 | |
| [`@nomoss/aws/mpa`](../../tools/awsServiceResources/sources/mpa.json) | 22 / 22 | |
| [`@nomoss/aws/mq`](../../tools/awsServiceResources/sources/mq.json) | 25 / 25 | |
| [`@nomoss/aws/mturk`](../../tools/awsServiceResources/sources/mturk.json) | 39 / 39 | |
| [`@nomoss/aws/mwaa`](../../tools/awsServiceResources/sources/mwaa.json) | 12 / 12 | |
| [`@nomoss/aws/mwaa-serverless`](../../tools/awsServiceResources/sources/mwaa-serverless.json) | 15 / 15 | |
| [`@nomoss/aws/neptune`](../../tools/awsServiceResources/sources/neptune.json) | 70 / 70 | |
| [`@nomoss/aws/neptune-graph`](../../tools/awsServiceResources/sources/neptune-graph.json) | 34 / 34 | |
| [`@nomoss/aws/neptunedata`](../../tools/awsServiceResources/sources/neptunedata.json) | 48 / 48 | |
| [`@nomoss/aws/network-firewall`](../../tools/awsServiceResources/sources/network-firewall.json) | 85 / 85 | |
| [`@nomoss/aws/network-security-manager`](../../tools/awsServiceResources/sources/network-security-manager.json) | 46 / 46 | |
| [`@nomoss/aws/networkflowmonitor`](../../tools/awsServiceResources/sources/networkflowmonitor.json) | 25 / 25 | |
| [`@nomoss/aws/networkmanager`](../../tools/awsServiceResources/sources/networkmanager.json) | 97 / 97 | |
| [`@nomoss/aws/networkmonitor`](../../tools/awsServiceResources/sources/networkmonitor.json) | 12 / 12 | |
| [`@nomoss/aws/notifications`](../../tools/awsServiceResources/sources/notifications.json) | 40 / 40 | |
| [`@nomoss/aws/notificationscontacts`](../../tools/awsServiceResources/sources/notificationscontacts.json) | 9 / 9 | |
| [`@nomoss/aws/nova-act`](../../tools/awsServiceResources/sources/nova-act.json) | 16 / 16 | |
| [`@nomoss/aws/oam`](../../tools/awsServiceResources/sources/oam.json) | 15 / 15 | |
| [`@nomoss/aws/observabilityadmin`](../../tools/awsServiceResources/sources/observabilityadmin.json) | 45 / 45 | |
| [`@nomoss/aws/odb`](../../tools/awsServiceResources/sources/odb.json) | 81 / 81 | |
| [`@nomoss/aws/omics`](../../tools/awsServiceResources/sources/omics.json) | 107 / 107 | |
| [`@nomoss/aws/opensearch`](../../tools/awsServiceResources/sources/opensearch.json) | 102 / 102 | |
| [`@nomoss/aws/opensearchserverless`](../../tools/awsServiceResources/sources/opensearchserverless.json) | 54 / 54 | |
| [`@nomoss/aws/organizations`](../../tools/awsServiceResources/sources/organizations.json) | 63 / 63 | Live read ([trace](http://localhost:16686/trace/49925166e593bb4f4582f9d3d53eaeea)) |
| [`@nomoss/aws/osis`](../../tools/awsServiceResources/sources/osis.json) | 22 / 22 | |
| [`@nomoss/aws/outposts`](../../tools/awsServiceResources/sources/outposts.json) | 45 / 45 | |
| [`@nomoss/aws/partnercentral-account`](../../tools/awsServiceResources/sources/partnercentral-account.json) | 34 / 34 | |
| [`@nomoss/aws/partnercentral-benefits`](../../tools/awsServiceResources/sources/partnercentral-benefits.json) | 17 / 17 | |
| [`@nomoss/aws/partnercentral-channel`](../../tools/awsServiceResources/sources/partnercentral-channel.json) | 17 / 17 | |
| [`@nomoss/aws/partnercentral-revenue-measurement`](../../tools/awsServiceResources/sources/partnercentral-revenue-measurement.json) | 18 / 18 | |
| [`@nomoss/aws/partnercentral-selling`](../../tools/awsServiceResources/sources/partnercentral-selling.json) | 45 / 45 | |
| [`@nomoss/aws/payment-cryptography`](../../tools/awsServiceResources/sources/payment-cryptography.json) | 32 / 32 | |
| [`@nomoss/aws/payment-cryptography-data`](../../tools/awsServiceResources/sources/payment-cryptography-data.json) | 15 / 15 | |
| [`@nomoss/aws/pca-connector-ad`](../../tools/awsServiceResources/sources/pca-connector-ad.json) | 25 / 25 | |
| [`@nomoss/aws/pca-connector-scep`](../../tools/awsServiceResources/sources/pca-connector-scep.json) | 12 / 12 | |
| [`@nomoss/aws/pcs`](../../tools/awsServiceResources/sources/pcs.json) | 19 / 19 | |
| [`@nomoss/aws/personalize`](../../tools/awsServiceResources/sources/personalize.json) | 71 / 71 | |
| [`@nomoss/aws/personalize-events`](../../tools/awsServiceResources/sources/personalize-events.json) | 5 / 5 | |
| [`@nomoss/aws/personalize-runtime`](../../tools/awsServiceResources/sources/personalize-runtime.json) | 3 / 3 | |
| [`@nomoss/aws/pi`](../../tools/awsServiceResources/sources/pi.json) | 14 / 14 | |
| [`@nomoss/aws/pinpoint`](../../tools/awsServiceResources/sources/pinpoint.json) | 122 / 122 | |
| [`@nomoss/aws/pinpoint-email`](../../tools/awsServiceResources/sources/pinpoint-email.json) | 42 / 42 | |
| [`@nomoss/aws/pinpoint-sms-voice`](../../tools/awsServiceResources/sources/pinpoint-sms-voice.json) | 8 / 8 | |
| [`@nomoss/aws/pinpoint-sms-voice-v2`](../../tools/awsServiceResources/sources/pinpoint-sms-voice-v2.json) | 110 / 110 | |
| [`@nomoss/aws/pipes`](../../tools/awsServiceResources/sources/pipes.json) | 10 / 10 | Live empty list and modeled rejection |
| [`@nomoss/aws/polly`](../../tools/awsServiceResources/sources/polly.json) | 10 / 10 | |
| [`@nomoss/aws/pricing`](../../tools/awsServiceResources/sources/pricing.json) | 5 / 5 | |
| [`@nomoss/aws/pricing-plan-manager`](../../tools/awsServiceResources/sources/pricing-plan-manager.json) | 9 / 9 | |
| [`@nomoss/aws/proton`](../../tools/awsServiceResources/sources/proton.json) | 87 / 87 | |
| [`@nomoss/aws/qapps`](../../tools/awsServiceResources/sources/qapps.json) | 35 / 35 | |
| [`@nomoss/aws/qbusiness`](../../tools/awsServiceResources/sources/qbusiness.json) | 83 / 83 | |
| [`@nomoss/aws/qconnect`](../../tools/awsServiceResources/sources/qconnect.json) | 94 / 94 | |
| [`@nomoss/aws/quicksight`](../../tools/awsServiceResources/sources/quicksight.json) | 299 / 299 | |
| [`@nomoss/aws/ram`](../../tools/awsServiceResources/sources/ram.json) | 35 / 35 | Live empty list |
| [`@nomoss/aws/rbin`](../../tools/awsServiceResources/sources/rbin.json) | 10 / 10 | |
| [`@nomoss/aws/rds`](../../tools/awsServiceResources/sources/rds.json) | 168 / 168 | [Local pagination check](../../attempts/dev-attempts_aws-client-validation.md#completed-work) |
| [`@nomoss/aws/rds-data`](../../tools/awsServiceResources/sources/rds-data.json) | 6 / 6 | |
| [`@nomoss/aws/redshift`](../../tools/awsServiceResources/sources/redshift.json) | 145 / 145 | |
| [`@nomoss/aws/redshift-data`](../../tools/awsServiceResources/sources/redshift-data.json) | 12 / 12 | |
| [`@nomoss/aws/redshift-serverless`](../../tools/awsServiceResources/sources/redshift-serverless.json) | 65 / 65 | |
| [`@nomoss/aws/rekognition`](../../tools/awsServiceResources/sources/rekognition.json) | 75 / 75 | |
| [`@nomoss/aws/repostspace`](../../tools/awsServiceResources/sources/repostspace.json) | 19 / 19 | |
| [`@nomoss/aws/resiliencehub`](../../tools/awsServiceResources/sources/resiliencehub.json) | 63 / 63 | |
| [`@nomoss/aws/resiliencehubv2`](../../tools/awsServiceResources/sources/resiliencehubv2.json) | 73 / 73 | |
| [`@nomoss/aws/resource-explorer-2`](../../tools/awsServiceResources/sources/resource-explorer-2.json) | 32 / 32 | |
| [`@nomoss/aws/resource-groups`](../../tools/awsServiceResources/sources/resource-groups.json) | 23 / 23 | |
| [`@nomoss/aws/resource-groups-tagging-api`](../../tools/awsServiceResources/sources/resource-groups-tagging-api.json) | 9 / 9 | |
| [`@nomoss/aws/rolesanywhere`](../../tools/awsServiceResources/sources/rolesanywhere.json) | 30 / 30 | |
| [`@nomoss/aws/route-53`](../../tools/awsServiceResources/sources/route-53.json) | 71 / 71 | Live reads and [hosted zone workflow](../../tests/aws/route53.integration.test.ts) |
| [`@nomoss/aws/route-53-domains`](../../tools/awsServiceResources/sources/route-53-domains.json) | 35 / 35 | Live modeled `UnsupportedTLD` rejection |
| [`@nomoss/aws/route53-recovery-cluster`](../../tools/awsServiceResources/sources/route53-recovery-cluster.json) | 4 / 4 | |
| [`@nomoss/aws/route53-recovery-control-config`](../../tools/awsServiceResources/sources/route53-recovery-control-config.json) | 25 / 25 | |
| [`@nomoss/aws/route53-recovery-readiness`](../../tools/awsServiceResources/sources/route53-recovery-readiness.json) | 32 / 32 | |
| [`@nomoss/aws/route53globalresolver`](../../tools/awsServiceResources/sources/route53globalresolver.json) | 48 / 48 | |
| [`@nomoss/aws/route53profiles`](../../tools/awsServiceResources/sources/route53profiles.json) | 16 / 16 | |
| [`@nomoss/aws/route53resolver`](../../tools/awsServiceResources/sources/route53resolver.json) | 72 / 72 | Live `ListResolverRules` decode failure: empty `CreatorRequestId` ([trace](http://localhost:16686/trace/d192ee96f004997895ffeffde97bd56d)) |
| [`@nomoss/aws/rtbfabric`](../../tools/awsServiceResources/sources/rtbfabric.json) | 36 / 36 | |
| [`@nomoss/aws/rum`](../../tools/awsServiceResources/sources/rum.json) | 20 / 20 | |
| [`@nomoss/aws/s3`](../../tools/awsServiceResources/sources/s3.json) | 112 / 112 | Live [bucket and object operations](../../attempts/dev-attempts_aws-client-validation.md#completed-work); [HTTP fixtures](../../tests/aws/awsS3Express.test.ts) |
| [`@nomoss/aws/s3-control`](../../tools/awsServiceResources/sources/s3-control.json) | 97 / 97 | Live empty list |
| [`@nomoss/aws/s3files`](../../tools/awsServiceResources/sources/s3files.json) | 21 / 21 | |
| [`@nomoss/aws/s3outposts`](../../tools/awsServiceResources/sources/s3outposts.json) | 5 / 5 | |
| [`@nomoss/aws/s3tables`](../../tools/awsServiceResources/sources/s3tables.json) | 49 / 49 | |
| [`@nomoss/aws/s3vectors`](../../tools/awsServiceResources/sources/s3vectors.json) | 21 / 21 | |
| [`@nomoss/aws/sagemaker`](../../tools/awsServiceResources/sources/sagemaker.json) | 409 / 409 | |
| [`@nomoss/aws/sagemaker-a2i-runtime`](../../tools/awsServiceResources/sources/sagemaker-a2i-runtime.json) | 5 / 5 | |
| [`@nomoss/aws/sagemaker-edge`](../../tools/awsServiceResources/sources/sagemaker-edge.json) | 3 / 3 | |
| [`@nomoss/aws/sagemaker-featurestore-runtime`](../../tools/awsServiceResources/sources/sagemaker-featurestore-runtime.json) | 7 / 7 | |
| [`@nomoss/aws/sagemaker-geospatial`](../../tools/awsServiceResources/sources/sagemaker-geospatial.json) | 19 / 19 | |
| [`@nomoss/aws/sagemaker-metrics`](../../tools/awsServiceResources/sources/sagemaker-metrics.json) | 2 / 2 | |
| [`@nomoss/aws/sagemaker-runtime`](../../tools/awsServiceResources/sources/sagemaker-runtime.json) | 3 / 3 | |
| [`@nomoss/aws/sagemaker-runtime-http2`](../../tools/awsServiceResources/sources/sagemaker-runtime-http2.json) | 1 / 1 | |
| [`@nomoss/aws/sagemakerjobruntime`](../../tools/awsServiceResources/sources/sagemakerjobruntime.json) | 4 / 4 | |
| [`@nomoss/aws/sagemakertrainingsessionruntime`](../../tools/awsServiceResources/sources/sagemakertrainingsessionruntime.json) | 6 / 6 | |
| [`@nomoss/aws/savingsplans`](../../tools/awsServiceResources/sources/savingsplans.json) | 10 / 10 | |
| [`@nomoss/aws/scheduler`](../../tools/awsServiceResources/sources/scheduler.json) | 12 / 12 | |
| [`@nomoss/aws/schemas`](../../tools/awsServiceResources/sources/schemas.json) | 31 / 31 | [HTTP fixture](../../tests/aws/awsClient.test.ts) |
| [`@nomoss/aws/secrets-manager`](../../tools/awsServiceResources/sources/secrets-manager.json) | 23 / 23 | Live read ([trace](http://localhost:16686/trace/422e350531c7d0b950bc5e46b167d1a0)) |
| [`@nomoss/aws/security-ir`](../../tools/awsServiceResources/sources/security-ir.json) | 25 / 25 | |
| [`@nomoss/aws/securityagent`](../../tools/awsServiceResources/sources/securityagent.json) | 96 / 96 | |
| [`@nomoss/aws/securityhub`](../../tools/awsServiceResources/sources/securityhub.json) | 123 / 123 | [Findings fixture](../../attempts/dev-attempts_aws-client-protocols.md#completed-work) |
| [`@nomoss/aws/securitylake`](../../tools/awsServiceResources/sources/securitylake.json) | 31 / 31 | |
| [`@nomoss/aws/serverlessapplicationrepository`](../../tools/awsServiceResources/sources/serverlessapplicationrepository.json) | 14 / 14 | |
| [`@nomoss/aws/service-catalog`](../../tools/awsServiceResources/sources/service-catalog.json) | 90 / 90 | |
| [`@nomoss/aws/service-catalog-appregistry`](../../tools/awsServiceResources/sources/service-catalog-appregistry.json) | 24 / 24 | |
| [`@nomoss/aws/service-quotas`](../../tools/awsServiceResources/sources/service-quotas.json) | 26 / 26 | |
| [`@nomoss/aws/servicediscovery`](../../tools/awsServiceResources/sources/servicediscovery.json) | 30 / 30 | |
| [`@nomoss/aws/ses`](../../tools/awsServiceResources/sources/ses.json) | 71 / 71 | |
| [`@nomoss/aws/sesv2`](../../tools/awsServiceResources/sources/sesv2.json) | 116 / 116 | [Signing fixtures](../../attempts/dev-attempts_aws-client-protocols.md#completed-work) |
| [`@nomoss/aws/sfn`](../../tools/awsServiceResources/sources/stepFunctions.json) | 37 / 37 | Live read ([trace](http://localhost:16686/trace/aed9a46c67089cc31fa469ac812c15f3)) |
| [`@nomoss/aws/shield`](../../tools/awsServiceResources/sources/shield.json) | 36 / 36 | Live read ([trace](http://localhost:16686/trace/7b965483288a7324c7955729e3be7019)) |
| [`@nomoss/aws/signer-data`](../../tools/awsServiceResources/sources/signer-data.json) | 1 / 1 | |
| [`@nomoss/aws/signin`](../../tools/awsServiceResources/sources/credentials.json) | 12 / 12 | [Credential refresh fixture](../../tests/aws/awsLoginCredentials.test.ts) |
| [`@nomoss/aws/simpledbv2`](../../tools/awsServiceResources/sources/simpledbv2.json) | 3 / 3 | |
| [`@nomoss/aws/snow-device-management`](../../tools/awsServiceResources/sources/snow-device-management.json) | 13 / 13 | |
| [`@nomoss/aws/snowball`](../../tools/awsServiceResources/sources/snowball.json) | 27 / 27 | |
| [`@nomoss/aws/sns`](../../tools/awsServiceResources/sources/sns.json) | 42 / 42 | |
| [`@nomoss/aws/socialmessaging`](../../tools/awsServiceResources/sources/socialmessaging.json) | 38 / 38 | |
| [`@nomoss/aws/sqs`](../../tools/awsServiceResources/sources/sqs.json) | 23 / 23 | Live [queue workflow](../../tests/awsServiceResources.integration.test.ts) |
| [`@nomoss/aws/ssm`](../../tools/awsServiceResources/sources/ssm.json) | 152 / 152 | Live reads ([trace](http://localhost:16686/trace/7b2953ece83ff0a0647811eed00e40b8)) |
| [`@nomoss/aws/ssm-contacts`](../../tools/awsServiceResources/sources/ssm-contacts.json) | 39 / 39 | |
| [`@nomoss/aws/ssm-guiconnect`](../../tools/awsServiceResources/sources/ssm-guiconnect.json) | 3 / 3 | |
| [`@nomoss/aws/ssm-incidents`](../../tools/awsServiceResources/sources/ssm-incidents.json) | 31 / 31 | |
| [`@nomoss/aws/ssm-quicksetup`](../../tools/awsServiceResources/sources/ssm-quicksetup.json) | 14 / 14 | |
| [`@nomoss/aws/ssm-sap`](../../tools/awsServiceResources/sources/ssm-sap.json) | 27 / 27 | |
| [`@nomoss/aws/sso`](../../tools/awsServiceResources/sources/credentials.json) | 4 / 4 | |
| [`@nomoss/aws/sso-admin`](../../tools/awsServiceResources/sources/sso-admin.json) | 79 / 79 | Live read ([trace](http://localhost:16686/trace/6be6db5cc5bab6851fb40763b7c93edb)) |
| [`@nomoss/aws/sso-oidc`](../../tools/awsServiceResources/sources/credentials.json) | 4 / 4 | |
| [`@nomoss/aws/storage-gateway`](../../tools/awsServiceResources/sources/storage-gateway.json) | 96 / 96 | Live empty list ([trace](http://localhost:16686/trace/3e04b82088afe0b2abf1383a70a4d6a7)) |
| [`@nomoss/aws/sts`](../../tools/awsServiceResources/sources/credentials.json) | 11 / 11 | Live identity read ([trace](http://localhost:16686/trace/6f33a79098eb897246d6516244839d35)) |
| [`@nomoss/aws/supplychain`](../../tools/awsServiceResources/sources/supplychain.json) | 30 / 30 | |
| [`@nomoss/aws/support`](../../tools/awsServiceResources/sources/support.json) | 20 / 20 | |
| [`@nomoss/aws/support-app`](../../tools/awsServiceResources/sources/support-app.json) | 10 / 10 | |
| [`@nomoss/aws/supportauthz`](../../tools/awsServiceResources/sources/supportauthz.json) | 11 / 11 | |
| [`@nomoss/aws/sustainability`](../../tools/awsServiceResources/sources/sustainability.json) | 4 / 4 | |
| [`@nomoss/aws/swf`](../../tools/awsServiceResources/sources/swf.json) | 39 / 39 | |
| [`@nomoss/aws/synthetics`](../../tools/awsServiceResources/sources/synthetics.json) | 22 / 22 | |
| [`@nomoss/aws/taxsettings`](../../tools/awsServiceResources/sources/taxsettings.json) | 16 / 16 | |
| [`@nomoss/aws/textract`](../../tools/awsServiceResources/sources/textract.json) | 25 / 25 | |
| [`@nomoss/aws/timestream-influxdb`](../../tools/awsServiceResources/sources/timestream-influxdb.json) | 24 / 24 | |
| [`@nomoss/aws/timestream-query`](../../tools/awsServiceResources/sources/timestream-query.json) | 15 / 15 | |
| [`@nomoss/aws/timestream-write`](../../tools/awsServiceResources/sources/timestream-write.json) | 19 / 19 | |
| [`@nomoss/aws/transcribe`](../../tools/awsServiceResources/sources/transcribe.json) | 44 / 44 | |
| [`@nomoss/aws/transcribe-streaming`](../../tools/awsServiceResources/sources/transcribe-streaming.json) | 5 / 5 | |
| [`@nomoss/aws/transfer`](../../tools/awsServiceResources/sources/transfer.json) | 71 / 71 | |
| [`@nomoss/aws/translate`](../../tools/awsServiceResources/sources/translate.json) | 19 / 19 | |
| [`@nomoss/aws/trustedadvisor`](../../tools/awsServiceResources/sources/trustedadvisor.json) | 12 / 12 | |
| [`@nomoss/aws/uxc`](../../tools/awsServiceResources/sources/uxc.json) | 3 / 3 | |
| [`@nomoss/aws/verifiedpermissions`](../../tools/awsServiceResources/sources/verifiedpermissions.json) | 34 / 34 | |
| [`@nomoss/aws/voice-id`](../../tools/awsServiceResources/sources/voice-id.json) | 29 / 29 | |
| [`@nomoss/aws/vpc-lattice`](../../tools/awsServiceResources/sources/vpc-lattice.json) | 73 / 73 | |
| [`@nomoss/aws/waf`](../../tools/awsServiceResources/sources/waf.json) | 77 / 77 | |
| [`@nomoss/aws/waf-regional`](../../tools/awsServiceResources/sources/waf-regional.json) | 81 / 81 | |
| [`@nomoss/aws/wafv2`](../../tools/awsServiceResources/sources/wafv2.json) | 59 / 59 | Live `ListWebACLs` decode failure: empty `Description` ([trace](http://localhost:16686/trace/a7dcb2f0395bd47fdecdba80062887c3)) |
| [`@nomoss/aws/wellarchitected`](../../tools/awsServiceResources/sources/wellarchitected.json) | 95 / 95 | |
| [`@nomoss/aws/wickr`](../../tools/awsServiceResources/sources/wickr.json) | 44 / 44 | |
| [`@nomoss/aws/wisdom`](../../tools/awsServiceResources/sources/wisdom.json) | 41 / 41 | |
| [`@nomoss/aws/workdocs`](../../tools/awsServiceResources/sources/workdocs.json) | 44 / 44 | |
| [`@nomoss/aws/workmail`](../../tools/awsServiceResources/sources/workmail.json) | 92 / 92 | |
| [`@nomoss/aws/workmailmessageflow`](../../tools/awsServiceResources/sources/workmailmessageflow.json) | 2 / 2 | |
| [`@nomoss/aws/workspaces`](../../tools/awsServiceResources/sources/workspaces.json) | 91 / 91 | |
| [`@nomoss/aws/workspaces-instances`](../../tools/awsServiceResources/sources/workspaces-instances.json) | 14 / 14 | |
| [`@nomoss/aws/workspaces-thin-client`](../../tools/awsServiceResources/sources/workspaces-thin-client.json) | 16 / 16 | |
| [`@nomoss/aws/workspaces-web`](../../tools/awsServiceResources/sources/workspaces-web.json) | 75 / 75 | |
| [`@nomoss/aws/xray`](../../tools/awsServiceResources/sources/xray.json) | 38 / 38 | |

</details>
