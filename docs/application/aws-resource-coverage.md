# AWS provider resource coverage

## Resources a stack can manage

The [management registry](../../providers/aws/generated/managementRegistry.ts) lists the resource types with native AWS policies. The table uses the resource names from the generated TypeScript declarations.

| AWS service | Resources |
| --- | --- |
| API Gateway V2 | Api, ApiMapping, Authorizer, DomainName, Integration, Route, Stage |
| Certificate Manager (ACM) | Certificate |
| CloudFront | Distribution, OriginAccessControl |
| CloudWatch | Alarm |
| CloudWatch Logs | LogGroup |
| Cognito | UserPool, UserPoolClient, UserPoolDomain |
| DynamoDB | Table |
| EC2 | Elastic IP (EIP), InternetGateway, NatGateway, Route, RouteTable, Subnet, SubnetRouteTableAssociation, VPC, VPCEndpoint, VPCGatewayAttachment |
| EventBridge | Rule |
| IAM | Role |
| Lambda | EventInvokeConfig, Function, Permission |
| Resource Access Manager (RAM) | ResourceShare |
| Route 53 | HostedZone, RecordSet |
| S3 | Bucket, BucketPolicy |
| SQS | Queue, QueueInlinePolicy |
| Systems Manager | Parameter |

## Core AWS declarations

Import a [generated resource declaration](../../providers/aws/generated/resources/) from `@nomoss/aws/resources/<service>/<resource>`, for example `@nomoss/aws/resources/sqs/queue`. The [declaration manifest](../../tools/awsServiceResources/sources/resources.json) records the pinned AWS Registry source for each type. A stack rejects apply for a type that has a declaration but lacks a management policy.

| Application need | Services with declarations |
| --- | --- |
| Run APIs and serverless workloads | API Gateway, API Gateway V2, AppSync, Lambda, Step Functions, and EventBridge with Scheduler, Pipes, and Schemas |
| Store data and deliver messages | S3, DynamoDB, RDS, SQS, and SNS |
| Run containers and instances | ECS, ECR, and EC2 |
| Connect and publish services | VPC resources in EC2, Elastic Load Balancing V2, CloudFront, Route 53, and ACM |
| Manage access, configuration, and telemetry | IAM, Cognito, KMS, Secrets Manager, Systems Manager, CloudWatch, and CloudWatch Logs |

## API Gateway V2

The [Items API example](../../examples/items-api/README.md) declares an HTTP API, a Cognito JWT authorizer, one Lambda integration per route, and a stage that publishes the routes automatically. The custom domain maps to that stage.

## Lambda

The [Lambda Function policy](../../providers/aws/management/lambda/functionPolicy.ts) lets a stack create, update, reconcile, and remove a function through the native Lambda API. A stack can deploy new code to the same function and clear its environment by removing the declared settings. The stack keeps tags added outside its declaration. See the [Lambda tracker](../../attempts/dev-attempts_aws-lambda.md#lambda-function-rewrite) for the validation results.

Import [eventBridgeRuleWithLambdaTargets](../../providers/aws/resources/events/targets.ts) from `@nomoss/aws/events/targets` to send events from a declared rule to functions in the same stack. Nomoss grants EventBridge invocation permission for that rule's ARN. The [live test](../../tests/aws/native/lambda/eventBridge.integration.test.ts) changed the payload sent to a report writer and removed the connection while keeping the function available.

A stack can manage [Lambda invocation settings](../../providers/aws/management/lambda/eventInvokeConfig.ts) and the [SQS queue](../../providers/aws/management/sqs/queue.ts) used for delivery of invocation records. The [live stack test](../../tests/aws/native/lambda/eventInvokeConfig.integration.test.ts) changed which outcomes were reported, then removed reporting while leaving the function and queue available.

## Storage policies and monitoring

Declare an [S3 bucket policy](../../providers/aws/management/s3/bucketPolicyDocument.ts) or an [SQS queue inline policy](../../providers/aws/management/sqs/queueInlinePolicy.ts) to manage the complete policy document for one resource. A stack can refer directly to the bucket or queue declaration. Declare a [CloudWatch Logs log group](../../providers/aws/management/cloudwatchLogs/logGroup.ts) to set retention for application logs and a [CloudWatch metric alarm](../../providers/aws/management/cloudwatch/alarm.ts) to monitor a metric such as Lambda errors.

## AWS Resource Access Manager

The [resource share policy](../../providers/aws/management/ram/resourceShare.ts) manages associations and permissions for a share identified by its ARN. Nomoss confirms resources and principals through `GetResourceShareAssociations` and reads source associations through `ListSourceAssociations`. A live AWS check verified that principals in different organizational units could read an advanced Systems Manager parameter through a share. That check covered resource and principal associations.

## AppSync, Systems Manager, and EventBridge

The catalog includes all 12 pinned AppSync types for GraphQL and Events. A GraphQL schema can refer directly to a GraphQL API declaration, and a channel namespace can refer directly to an Events API declaration. Data sources, API keys, and custom domain associations accept either API type.

Systems Manager includes all nine pinned `AWS::SSM` declarations. Applications can refer to a document from an association and to a maintenance window from its targets and tasks. The catalog also includes Parameter Store, patch baselines, resource data sync, and resource policies.

EventBridge includes all 14 pinned declarations across Events, EventSchemas, Scheduler, and Pipes. The catalog includes global routing and schema discovery as well as event buses, rules, schedules, and pipes. A schema or registry policy can refer directly to its schema registry.

The [native EventBridge rule policy](../../providers/aws/management/events/rule.ts) manages a rule's schedule or event pattern and its targets. The [native Systems Manager parameter policy](../../providers/aws/management/ssm/parameter.ts) manages parameter values and configuration.

## IAM

Nomoss generates [declarations for 16 IAM types](../../providers/aws/generated/resources/iam/). The [Role policy](../../providers/aws/management/iam/role.ts) manages trust, inline policies, managed policy attachments, and tags. The [Role integration case](../../tests/aws/native/iam/role.integration.test.ts) checks an update at the same role ID and confirms removal from AWS and saved state. The other IAM declarations await policy registration.

## EC2 VPCs and subnets

The [VPC policy](../../providers/aws/management/ec2/vpc.ts) creates a VPC, waits for it to become available, and uses the saved VPC ID to read or remove it. The [live VPC case](../../tests/aws/native/ec2/vpc.integration.test.ts) verifies the requested CIDR and confirms removal from AWS and saved state. [Live trace](http://localhost:16686/trace/407ec12b00813a431e3f3cbdbb45df4b)

Pass the VPC declaration as `VpcId` on an [AWSSubnet declaration](../../providers/aws/generated/resources/ec2/subnet.ts) to create the subnet in that VPC. The stack resolves the VPC ID during apply and removes the subnet before it removes the VPC. The [live network cases](../../tests/aws/native/ec2/vpc.integration.test.ts) verify that changing public IP assignment keeps the subnet ID and that a VPC replacement moves the declared subnet before the old VPC is removed. If EC2 rejects an overlapping subnet range, the applied subnet stays available while the application submits a corrected range.

Declare a [route table](../../providers/aws/generated/resources/ec2/routetable.ts) and pass it with the subnet to a [subnet route table association](../../providers/aws/generated/resources/ec2/subnetroutetableassociation.ts). The [live routing case](../../tests/aws/native/ec2/routeTable.integration.test.ts) verifies that changing the selected table creates a new association for the same subnet. Between removal and creation, AWS uses the VPC's main table. The [VPC coverage tracker](../../attempts/dev-attempts_aws-vpc-coverage.md) maps the remaining configurations in the CDK VPC guide to native work.

Pass the isolated subnet's route table to an [EC2 gateway declaration](../../providers/aws/generated/resources/ec2/vpcendpoint.ts) for DynamoDB. Nomoss confirms that EC2 has associated the declared route table with the gateway.

Declare an [internet gateway](../../providers/aws/generated/resources/ec2/internetgateway.ts) to manage the gateway independently of a VPC. The [live gateway case](../../tests/aws/native/ec2/internetGateway.integration.test.ts) verifies that a stack can remove its own tag while preserving the gateway ID and tags set outside the stack. Teardown removes the gateway by its saved ID.

For a public subnet, declare the [VPC gateway attachment](../../providers/aws/generated/resources/ec2/vpcgatewayattachment.ts) and the [default route](../../providers/aws/generated/resources/ec2/route.ts). Pass the gateway to the route as its target. Call `requireBefore(attachment.key, route.key, reason)` inside the stack declaration to make apply confirm the attachment first and teardown remove the route first. The [live routing case](../../tests/aws/native/ec2/routeTable.integration.test.ts) verifies that replacing the VPC restores the subnet's active default route through the same internet gateway.

For IPv4 egress from a private subnet, pass an [Elastic IP](../../providers/aws/generated/resources/ec2/eip.ts) as the `AllocationId` of a [public NAT gateway](../../providers/aws/generated/resources/ec2/natgateway.ts) in a public subnet. Make the gateway depend on the public subnet's route table association and internet route with `requireBefore`. Use the NAT gateway as the target of the private route table's default route. Keep an isolated subnet in a separate table without a default route. The [local routing case](../../tests/aws/ec2PrivateRouting.test.ts) verifies the route and recovery after an interrupted allocation.

The Elastic IP policy manages allocations and tags. Instance association and address transfer require separate support. The NAT gateway policy updates tags in place. To replace a public NAT gateway while it still serves traffic, use a different Elastic IP allocation for the replacement.

## Public DNS and TLS

Nomoss manages [Route 53 public hosted zones](../../providers/aws/management/route53/hostedZone.ts) and [record sets](../../providers/aws/management/route53/recordSet.ts). The record policy accepts every record type in the Route 53 model, including aliases and records with routing policies. Use [record adoption](resource-operations.md#adopt-an-existing-record-set) to claim a retained record while keeping its DNS answers.

## CloudFront and ACM

| Resource | What a stack manages |
| --- | --- |
| [ACM certificate](../../providers/aws/management/acm/certificate.ts) | Requests the certificate and waits for ACM to issue it before a dependent receives its ARN. Supply a Route 53 hosted zone ID to publish the validation CNAME. The CNAME stays in DNS for later issuance and renewal. Changes to the export setting replace the certificate. |
| [CloudFront distribution](../../providers/aws/management/cloudfront/distribution.ts) | Manages the configuration, including viewer certificates, aliases, origins, and cache behaviors. Nomoss uses the current distribution version for updates and disables the distribution before removal. A stack can adopt a distribution by account and ID. |
| [CloudFront origin access control](../../providers/aws/management/cloudfront/originAccessControl.ts) | Manages the settings that tell CloudFront how to sign requests to an origin. The distribution references the control by ID, and the origin's own policy grants CloudFront access. |

CloudFront Functions, cache policies, origin request policies, and response headers policies have declarations. Use existing resources for these settings: pass a function ARN or a policy ID to the distribution. The [live distribution test](../../tests/aws/native/cloudfront/distribution.integration.test.ts) serves HTML from a private S3 bucket over HTTP and HTTPS at a delegated Route 53 name. It also checks that the direct S3 URL returns HTTP 403.

## Foundational SDK inventory

The [SDK feature table](aws-sdk-feature-support.md) describes protocol, routing, and credential support. This inventory records operation coverage and the results of AWS calls in `us-east-1`. An empty list confirms that the client decoded the response; a separate read verifies how it handles an existing resource.

| Service | Pinned manifest | SDK result | Live verification |
| --- | --- | --- | --- |
| AWS Account Management | [account.json](../../tools/awsServiceResources/sources/account.json) | Published all 18 operations. | `GetRegionOptStatus` returned HTTP 403 `ForbiddenException`. [Trace](http://localhost:16686/trace/3c1c87cbca66d52fde124a50ba77a35c) |
| ACM | [acm.json](../../tools/awsServiceResources/sources/acm.json) | Exports all 40 operations. Signed HTTP fixtures verified custom URLs with FIPS or dual stack. The response schemas preserve the key algorithm spelling AWS returns. | `GetAccountConfiguration` and `ListAcmeEndpoints` passed. The certificate policy used `DescribeCertificate` to confirm that ACM issued a DNS-validated certificate. |
| API Gateway | [apigateway.json](../../tools/awsServiceResources/sources/apigateway.json) | Exports all 124 operations. `GetExport` accepts the export options map and returns the document bytes and modeled headers. | Pending. A signed request against an HTTP fixture requested integration extensions and decoded YAML bytes. |
| API Gateway V2 | [apigatewayv2.json](../../tools/awsServiceResources/sources/apigatewayv2.json) | Exports all 103 operations. `ExportApi` returns the document bytes. | Pending. A signed request against an HTTP fixture decoded a YAML export. |
| Application Auto Scaling | [application-auto-scaling.json](../../tools/awsServiceResources/sources/application-auto-scaling.json) | Published all 14 operations. | `DescribeScalableTargets` found no ECS scaling targets. [Trace](http://localhost:16686/trace/c9e278722857d4ddba7dc2b78012b824) |
| AppSync | [appsync.json](../../tools/awsServiceResources/sources/appsync.json) | Exports all 74 operations. `GetIntrospectionSchema` returns SDL bytes. Local tests verify that `GetDataSourceIntrospection` [omits null members in nested field types](../../tests/aws/awsClient.test.ts#L1006) and [returns a model's SDL when requested](../../tests/aws/awsClient.test.ts#L1072). | `ListGraphqlApis` and `GetGraphqlApi` returned the same API ID and hyphenated name. `ListTagsForResource` returned the CloudFormation system tags from the API list. |
| EC2 Auto Scaling | [auto-scaling.json](../../tools/awsServiceResources/sources/auto-scaling.json) | `@nomoss/aws/auto-scaling` exports all 68 operations. A signed `DescribeAutoScalingGroups` request against an HTTP fixture returned the desired capacity for a named group. | `DescribeAutoScalingGroups` decoded an empty group list. |
| Backup | [backup.json](../../tools/awsServiceResources/sources/backup.json) | Published all 115 operations. | `ListBackupVaults` returned one vault. [Trace](http://localhost:16686/trace/97052ed826adb125b090f802d92b6a9e) |
| Cloud Control | [cloudcontrol.json](../../tools/awsServiceResources/sources/cloudcontrol.json) | Published all 8 operations. | Pending. |
| CloudFormation | [cloudformation.json](../../tools/awsServiceResources/sources/cloudformation.json) | Published all 90 operations. | `ListStacks` decoded active stack summaries. [Trace](http://localhost:16686/trace/d19db7a68e4081407eedec423edff59c) |
| CloudFront | [cloudfront.json](../../tools/awsServiceResources/sources/cloudfront.json) | `@nomoss/aws/cloudfront` exports all 167 operations. A signed `ListTagsForResource` request against an HTTP fixture returned ownership tags for a distribution. | `ListPublicKeys` decoded an empty list. `ListDistributions` decoded a live distribution whose `HttpVersion` was `HTTP2`. |
| CloudTrail | [cloudtrail.json](../../tools/awsServiceResources/sources/cloudtrail.json) | Published all 60 operations. | `DescribeTrails` found no trails in the selected region. A signed `GetTrail` call for an absent trail returned `TrailNotFoundException` and HTTP 400. [DescribeTrails trace](http://localhost:16686/trace/9efbacc2974ebcd6105622338b1c7c18) |
| CloudWatch Logs | [cloudwatch-logs.json](../../tools/awsServiceResources/sources/cloudwatch-logs.json) | Published all 118 operations. | `DescribeLogGroups` returned a log group. [Trace](http://localhost:16686/trace/7aac20971bf6f74f9e821fffdf72deb4) |
| CloudWatch | [cloudwatch.json](../../tools/awsServiceResources/sources/cloudwatch.json) | Published all 55 operations. | Pending. |
| CodeBuild | [codebuild.json](../../tools/awsServiceResources/sources/codebuild.json) | Published all 59 operations. | `ListProjects` returned a project. [Trace](http://localhost:16686/trace/4523e3c1f84a81c8a049723a37cebedf) |
| CodeDeploy | [codedeploy.json](../../tools/awsServiceResources/sources/codedeploy.json) | Published all 47 operations. | `ListApplications` found no applications. [Trace](http://localhost:16686/trace/b28549bdb711e5c889211f193dad0607) |
| CodePipeline | [codepipeline.json](../../tools/awsServiceResources/sources/codepipeline.json) | Published all 44 operations. | `ListPipelines` returned a pipeline. [Trace](http://localhost:16686/trace/a5f93b0a46e167027e2c1d3acde6a7ea) |
| Cognito User Pools | [cognito-identity-provider.json](../../tools/awsServiceResources/sources/cognito-identity-provider.json) | Published all 132 operations. | `ListUserPools` returned a user pool. [Trace](http://localhost:16686/trace/05cdaa88d97cab103ed7ddc49ee826f2) |
| Cognito Identity | [cognito-identity.json](../../tools/awsServiceResources/sources/cognito-identity.json) | Published all 23 operations. | Pending. |
| AWS Config | [config-service.json](../../tools/awsServiceResources/sources/config-service.json) | Published all 102 operations. | `DescribeConfigurationRecorders` found no recorders. [Trace](http://localhost:16686/trace/24f781b6390c588d2f4ccc65a55e1566) |
| IAM Identity Center SSO | [credentials.json](../../tools/awsServiceResources/sources/credentials.json) | Published the credential selection: 1 of 4 operations. | Pending. |
| IAM Identity Center OIDC | [credentials.json](../../tools/awsServiceResources/sources/credentials.json) | Published the credential selection: 1 of 4 operations. | Pending. |
| AWS Sign-In | [credentials.json](../../tools/awsServiceResources/sources/credentials.json) | Exports `CreateOAuth2Token`. The [renewal test](../../tests/aws/awsLoginCredentials.test.ts) verified that an application can keep signing as the selected identity after its CLI session renews. | Pending. |
| STS | [credentials.json](../../tools/awsServiceResources/sources/credentials.json) | Published the credential selection: 3 of 11 operations. | `GetCallerIdentity` matched the configured principal. [Trace](http://localhost:16686/trace/6f33a79098eb897246d6516244839d35) |
| DataSync | [datasync.json](../../tools/awsServiceResources/sources/datasync.json) | Published all 53 operations. | `ListTasks` found no tasks. [Trace](http://localhost:16686/trace/d73dde96fe50b807ecf3e18b1c5cb21d) |
| Direct Connect | [direct-connect.json](../../tools/awsServiceResources/sources/direct-connect.json) | Published all 73 operations. | `DescribeLocations` returned 14 locations. [Trace](http://localhost:16686/trace/18fa611665110c127c295a03ebbe2de5) |
| DynamoDB | [dynamodb.json](../../tools/awsServiceResources/sources/dynamodb.json) | Published all 58 operations. | Pending. |
| EC2 | [ec2.json](../../tools/awsServiceResources/sources/ec2.json) | Exports operations for VPCs, subnets, routes, route tables, subnet route table associations, internet gateways, gateway attachments, Elastic IPs, and NAT gateways. Describe operations for VPCs, subnets, route tables, internet gateways, and NAT gateways have page streams. | Live stacks verified subnet updates, route table reassignment, gateway tag ownership, and restoration of an active default route after VPC replacement. The local private routing case verifies Elastic IP recovery, NAT routing, and teardown. |
| ECR | [ecr.json](../../tools/awsServiceResources/sources/ecr.json) | Published all 62 operations. | `DescribeRepositories` returned a repository. [Trace](http://localhost:16686/trace/2a9b05a299113e0e3847d7170f8b0d5d) |
| ECS | [ecs.json](../../tools/awsServiceResources/sources/ecs.json) | Published all 88 operations. | Pending. |
| EFS | [efs.json](../../tools/awsServiceResources/sources/efs.json) | Published all 31 operations. | `DescribeFileSystems` returned a file system. [Trace](http://localhost:16686/trace/75d549855a41c88915f6a274c1f03d1c) |
| EKS | [eks.json](../../tools/awsServiceResources/sources/eks.json) | Published all 70 operations. | `ListClusters` found no clusters. [Trace](http://localhost:16686/trace/507392fa1b410b1ff80d7766e127fc04) |
| Elastic Load Balancing V2 | [elastic-load-balancing-v2.json](../../tools/awsServiceResources/sources/elastic-load-balancing-v2.json) | Published all 51 operations. | `DescribeLoadBalancers` returned an empty list. |
| EventBridge | [eventbridge.json](../../tools/awsServiceResources/sources/eventbridge.json) | Published all 57 operations. | `ListEventBuses` returned an event bus. [Trace](http://localhost:16686/trace/83409987edeb16e64a75e4491185f96c) |
| FSx | [fsx.json](../../tools/awsServiceResources/sources/fsx.json) | Published all 48 operations. | `DescribeFileSystems` found no file systems. [Trace](http://localhost:16686/trace/a6bc905b34bde27a3b1de15233c98278) |
| IAM | [iam.json](../../tools/awsServiceResources/sources/iam.json) | Published all 180 operations. | `GetRole` verified the configured role and reported the modeled error for an absent role. [Trace](http://localhost:16686/trace/9961167bea2fa03dcea24b7b095e425b) |
| Identity Store | [identitystore.json](../../tools/awsServiceResources/sources/identitystore.json) | Published all 22 operations. | The `ListGroups` decoder could not find `Groups[0].ExternalIds[0].Id`. [Trace](http://localhost:16686/trace/6be6db5cc5bab6851fb40763b7c93edb) |
| Kinesis Data Streams | [kinesis.json](../../tools/awsServiceResources/sources/kinesis.json) | Exports all 45 operations, including `SubscribeToShard` as an HTTP/2 event stream. | [Signed HTTP/2 tests](../../tests/aws/awsKinesis.test.ts) verified record order, a modeled error after records, and response closure when the subscriber stops reading. |
| KMS | [kms.json](../../tools/awsServiceResources/sources/kms.json) | Published all 56 operations. | Pending. |
| Lambda | [lambda.json](../../tools/awsServiceResources/sources/lambda.json) | Publishes 24 of 88 operations, including `Invoke` and function management. | The live stack verified the function's response before and after code and configuration changes, then removed the function. |
| AWS Organizations | [organizations.json](../../tools/awsServiceResources/sources/organizations.json) | Published all 63 operations. | `DescribeOrganization` returned the current organization. [Trace](http://localhost:16686/trace/49925166e593bb4f4582f9d3d53eaeea) |
| EventBridge Pipes | [pipes.json](../../tools/awsServiceResources/sources/pipes.json) | Published all 10 operations. | `ListPipes` found no pipes. `DescribePipe` returned the modeled `NotFoundException` for a fresh name. [Trace](http://localhost:16686/trace/7e15564c26a9c647e700417f61f08540) |
| RDS | [rds.json](../../tools/awsServiceResources/sources/rds.json) | Exports all 168 AWS Query operations. A signed local `DescribeDBRecommendations` read followed the continuation token and decoded both pages. | Pending. |
| Route 53 | [route-53.json](../../tools/awsServiceResources/sources/route-53.json) | Publishes all 71 operations. Hosted-zone and reusable delegation-set listings accept a first page without an echoed `Marker`. | The [SDK integration test](../../tests/aws/route53.integration.test.ts) created and listed an isolated zone, changed a TXT record, and verified cleanup. A separate signed `ListReusableDelegationSets` call decoded the live response. |
| Route 53 Domains | [route-53-domains.json](../../tools/awsServiceResources/sources/route-53-domains.json) | Reads domain details, updates registrar name servers, and reads the submitted operation's status. | `GetDomainDetail` decoded the modeled `UnsupportedTLD` error. |
| AWS Resource Access Manager | [ram.json](../../tools/awsServiceResources/sources/ram.json) | Publishes the operations needed to configure resource shares and their associations. | A signed `GetResourceShares` decoded an empty list. |
| Route 53 Resolver | [route53resolver.json](../../tools/awsServiceResources/sources/route53resolver.json) | Published all 72 operations. | `ListResolverRules` failed decoding an empty `CreatorRequestId`. [Trace](http://localhost:16686/trace/d192ee96f004997895ffeffde97bd56d) |
| S3 Control | [s3-control.json](../../tools/awsServiceResources/sources/s3-control.json) | Published all 97 operations. | `ListJobs` returned an empty list. |
| S3 Tables | [s3tables.json](../../tools/awsServiceResources/sources/s3tables.json) | Exports 49 operations and a [TableBucket declaration](../../providers/aws/generated/resources/s3tables/tablebucket.ts). | The client and declaration compile from the pinned models. Live calls and native stack management are pending. |
| S3 | [s3.json](../../tools/awsServiceResources/sources/s3.json) | Exports all 112 operations. Local tests cover [general purpose bucket creation, lookup, and removal](../../tests/aws/awsClient.test.ts#L519), [`GetObject` through regional access point and Outposts ARNs](../../tests/aws/awsClient.test.ts#L545), and [directory bucket downloads before and after session expiration](../../tests/aws/awsS3Express.test.ts). | Earlier live bucket and object operations passed. See [SDK checks](../../attempts/dev-attempts_aws-client-validation.md#completed-work). |
| EventBridge Scheduler | [scheduler.json](../../tools/awsServiceResources/sources/scheduler.json) | Published all 12 operations. | Pending. |
| EventBridge Schemas | [schemas.json](../../tools/awsServiceResources/sources/schemas.json) | Exports all 31 operations. `GetCodeBindingSource` returns the source bytes for the requested version and language. | Pending. A signed request against an HTTP fixture returned TypeScript source bytes. |
| Secrets Manager | [secrets-manager.json](../../tools/awsServiceResources/sources/secrets-manager.json) | Published all 23 operations. | `ListSecrets` returned secret metadata. [Trace](http://localhost:16686/trace/422e350531c7d0b950bc5e46b167d1a0) |
| Shield | [shield.json](../../tools/awsServiceResources/sources/shield.json) | Published all 36 operations. | `GetSubscriptionState` returned `INACTIVE`. [Trace](http://localhost:16686/trace/7b965483288a7324c7955729e3be7019) |
| SNS | [sns.json](../../tools/awsServiceResources/sources/sns.json) | Published all 42 operations. | Pending. |
| SQS | [sqs.json](../../tools/awsServiceResources/sources/sqs.json) | Published all 23 operations. | The live case created a queue, changed its visibility timeout and confirmed deletion. |
| Systems Manager | [ssm.json](../../tools/awsServiceResources/sources/ssm.json) | Published all 152 operations. | `DescribeParameters` returned a parameter. `GetParameter` reopened it at the listed version. [Trace](http://localhost:16686/trace/7b2953ece83ff0a0647811eed00e40b8) |
| IAM Identity Center Admin | [sso-admin.json](../../tools/awsServiceResources/sources/sso-admin.json) | Published all 79 operations. | `ListInstances` returned an IAM Identity Center instance. [Trace](http://localhost:16686/trace/6be6db5cc5bab6851fb40763b7c93edb) |
| Step Functions | [stepFunctions.json](../../tools/awsServiceResources/sources/stepFunctions.json) | Published all 37 operations. | `ListStateMachines` returned a state machine. [Trace](http://localhost:16686/trace/aed9a46c67089cc31fa469ac812c15f3) |
| Storage Gateway | [storage-gateway.json](../../tools/awsServiceResources/sources/storage-gateway.json) | Published all 96 operations. | `ListGateways` found no gateways. [Trace](http://localhost:16686/trace/3e04b82088afe0b2abf1383a70a4d6a7) |
| WAFv2 | [wafv2.json](../../tools/awsServiceResources/sources/wafv2.json) | Published all 59 operations. | `ListWebACLs` failed decoding an empty `Description`. [Trace](http://localhost:16686/trace/a7dcb2f0395bd47fdecdba80062887c3) |
