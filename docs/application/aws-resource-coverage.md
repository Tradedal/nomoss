# AWS provider resource coverage

## Resources a stack can manage

The [management registry](../../providers/aws/generated/managementRegistry.ts) supplies native AWS policies for 93 of the 204 generated resource declarations.

| AWS service | Resources |
| --- | --- |
| Amplify | App, BackendEnvironment, Branch, Deployment, Domain, Job, Webhook |
| API Gateway V2 | Api, ApiMapping, Authorizer, Deployment, DomainName, Integration, IntegrationResponse, Model, Portal, PortalProduct, ProductPage, ProductRestEndpointPage, Route, RouteResponse, RoutingRule, Stage, VpcLink |
| Certificate Manager (ACM) | Certificate |
| CloudFront | AnycastIpList, CachePolicy, CloudFrontOriginAccessIdentity, ConnectionFunction, ConnectionGroup, ContinuousDeploymentPolicy, Distribution, DistributionTenant, FieldLevelEncryptionConfig, FieldLevelEncryptionProfile, Function, KeyGroup, KeyValueStore, MonitoringSubscription, OriginAccessControl, OriginRequestPolicy, PublicKey, RealtimeLogConfig, ResponseHeadersPolicy, TrustStore, VpcOrigin |
| CloudWatch | Alarm |
| CloudWatch Logs | LogGroup |
| Cognito | UserPool, UserPoolClient, UserPoolDomain |
| DynamoDB | Table |
| EC2 | Elastic IP (EIP), InternetGateway, NatGateway, Route, RouteTable, Subnet, SubnetRouteTableAssociation, VPC, VPCEndpoint, VPCGatewayAttachment |
| ECR | Repository |
| EventBridge | Rule |
| IAM | GroupPolicy, Role, RolePolicy, UserPolicy |
| Lambda | Alias, CapacityProvider, CodeSigningConfig, EventInvokeConfig, EventSourceMapping, Function, LayerVersion, LayerVersionPermission, Microvm, MicrovmImage, NetworkConnector, Permission, Url, Version, WebFunction, WebFunctionEndpoint, WebFunctionRevision |
| Resource Access Manager (RAM) | ResourceShare |
| Route 53 | HostedZone, RecordSet |
| S3 | Bucket, BucketPolicy |
| SQS | Queue, QueueInlinePolicy |
| Systems Manager | Parameter |

## Adopt existing resources

A stack can [adopt an SNS topic, SQS queue or ECR repository by ARN](resource-operations.md#adopt-an-existing-aws-resource-by-arn). All three support adoption and reconciliation. SQS queues and ECR repositories also support updates and deletion. Set `retainOnDelete: true` to release ownership on removal and keep the resource in AWS.

## Core AWS declarations

Import a [generated resource declaration](../../providers/aws/generated/resources/) from `@nomoss/aws-provider/resources/<service>/<resource>`, for example `@nomoss/aws-provider/resources/sqs/queue`. The [declaration manifest](../../tools/awsServiceResources/sources/resources.json) selects types from the pinned CloudFormation Registry. The [SDK resource catalog](../../tools/awsServiceResources/sources/sdkResources.ts) defines additional types from AWS service operations. Apply requires a registered policy when a declaration needs a provider mutation.

| Application need | Services with declarations |
| --- | --- |
| Run APIs and serverless workloads | API Gateway, API Gateway V2, AppSync, Lambda, Step Functions, and EventBridge with Scheduler, Pipes, and Schemas |
| Store data and deliver messages | S3, DynamoDB, RDS, SQS, and SNS |
| Run containers and instances | ECS, ECR, and EC2 |
| Connect and publish services | VPC resources in EC2, Elastic Load Balancing V2, CloudFront, Route 53, and ACM |
| Manage access, configuration, and telemetry | IAM, Cognito, KMS, Secrets Manager, Systems Manager, CloudWatch, and CloudWatch Logs |

## API Gateway V2

The [Items API example](../../examples/items-api/README.md) declares an HTTP API, a Cognito JWT authorizer, one Lambda integration per route, and a stage that publishes the routes automatically. The custom domain maps to that stage.

For a WebSocket API, declare a [request model](../../providers/aws/management/apigatewayv2/model.ts) with the API identifier, model name and JSON schema. A stack can change the schema at the same model ID. If AWS accepted the create request and the confirmation read failed, the next apply resumes with the saved API and model IDs.

To change a WebSocket reply, pass the integration to `AWSIntegrationResponse` and the route to `AWSRouteResponse`. The [routing policies](../../providers/aws/management/apigatewayv2/routing.ts) update the response template and response model in place. Removing both response declarations keeps the route connected to its integration.

Pass a [VPC link](../../providers/aws/generated/resources/apigatewayv2/vpclink.ts) to an integration as `ConnectionId` and set `ConnectionType` to `VPC_LINK`. The stack waits for the link before sending the integration request. A [routing rule](../../providers/aws/generated/resources/apigatewayv2/routingrule.ts) uses its domain ARN to address the rule and can change the target stage at the same rule ID.

Use an [API deployment](../../providers/aws/generated/resources/apigatewayv2/deployment.ts) to take a snapshot of routes and integrations. Supply `StageName` to point an existing stage at the deployment. Move the stage to a different deployment before withdrawing that association. When a declaration withdraws an API's CORS settings or a stage's log configuration, Nomoss uses the corresponding delete operation and confirms the new settings before apply returns.

Declare a [portal product](../../providers/aws/generated/resources/apigatewayv2/portalproduct.ts) and pass it as `PortalProductId` to a [product page](../../providers/aws/generated/resources/apigatewayv2/productpage.ts) or a [REST operation page](../../providers/aws/generated/resources/apigatewayv2/productrestendpointpage.ts). A [portal](../../providers/aws/generated/resources/apigatewayv2/portal.ts) selects which products to include. Nomoss can revise the draft at the same page ID and remove each page through its saved product ID. Publish the portal separately with the SDK's `publishPortal` operation when its contents are ready for visitors.

## Lambda

Declare [`AWSUrl`](../../providers/aws/generated/resources/lambda/url.ts) for a function or an alias. Apply returns the address through the resource's `FunctionUrl` output. A change to authentication or CORS keeps the address. For IAM access, declare the invocation permissions separately. If someone recreates the URL outside the stack, Nomoss detects the changed address and leaves it in place.

Set `AWSFunction.Code` to `Asset.fromPath(directory)` or `Asset.fromBuild(entry, options)` to deploy local code through the [AWS bootstrap bucket](cli-workflow.md#bootstrap-an-aws-target). Diff reads the local archive and shows its digest. Apply uploads the ZIP from the plan, then passes its S3 location to Lambda. Two functions that use the same archive can share the uploaded object. Use `{ preserveInternalLinks: true }` with `Asset.fromPath` when dependencies need relative symbolic links within the package.

To upload a ZIP explicitly, call [`publishLambdaDirectory`](../../providers/aws/management/lambda/publishDirectory.ts) with your bucket and pass its result to `AWSFunction.Code`. You can also supply a ZIP location that already exists in S3.

The [Lambda Function policy](../../providers/aws/management/lambda/functionPolicy.ts) lets a stack create, update, reconcile, and remove a function through the native Lambda API. A stack can deploy new code to the same function and clear its environment by removing the declared settings. The stack keeps tags added outside its declaration. See the [Lambda tracker](../../attempts/dev-attempts_aws-lambda.md#lambda-function-rewrite) for the validation results.

Import [eventBridgeRuleWithLambdaTargets](../../providers/aws/resources/events/targets.ts) from `@nomoss/aws-provider/events/targets` to send events from a declared rule to functions in the same stack. Nomoss grants EventBridge invocation permission for that rule's ARN. The [live test](../../tests/aws/native/lambda/eventBridge.integration.test.ts) changed the payload sent to a report writer and removed the connection while keeping the function available.

A stack can manage [Lambda invocation settings](../../providers/aws/management/lambda/eventInvokeConfig.ts) and the [SQS queue](../../providers/aws/management/sqs/queue.ts) used for delivery of invocation records. The [live stack test](../../tests/aws/native/lambda/eventInvokeConfig.integration.test.ts) changed which outcomes were reported, then removed reporting while leaving the function and queue available.

Declare `AWSVersion` to publish a function version, then pass that declaration as `FunctionVersion` on `AWSAlias`. Move the alias to a new version to release code, or point it back to the previous version to roll back. The [release fixture](../../tests/aws/lambdaRelease.test.ts) verifies that the alias invokes the selected version through both changes at the same ARN.

The [queue mapping and code signing fixtures](../../tests/aws/lambdaEventSourceAndSigning.test.ts) check that a stack can pause a queue mapping and change a signing policy from warning to enforcement. The [compute fixtures](../../tests/aws/lambdaManagedCompute.test.ts) cover capacity providers, MicroVM images, and network connectors. The [web and MicroVM fixtures](../../tests/aws/lambdaSdkResources.test.ts) cover promotion of a web revision at the same domain and termination of a MicroVM while its image stays available. The [Lambda tracker](../../attempts/dev-attempts_aws-lambda.md#lambda-coverage-backlog) records the live AWS checks still open for these workflows.

## Container images

The [ECR repository policy](../../providers/aws/management/ecr/repository.ts) manages private repositories, including names such as `team/worker`. Use the repository's `RepositoryUri` output to identify the image location. A stack can change tag mutability, scanning, tags, access rules and lifecycle rules. ECR requires an empty repository for deletion by default. Setting `EmptyOnDelete: true` authorizes ECR to delete the images with the repository.

## Storage policies and monitoring

Declare an [S3 bucket policy](../../providers/aws/management/s3/bucketPolicyDocument.ts) or an [SQS queue inline policy](../../providers/aws/management/sqs/queueInlinePolicy.ts) to manage the complete policy document for one resource. A stack can refer directly to the bucket or queue declaration. Declare a [CloudWatch Logs log group](../../providers/aws/management/cloudwatchLogs/logGroup.ts) to set retention for application logs and a [CloudWatch metric alarm](../../providers/aws/management/cloudwatch/alarm.ts) to monitor a metric such as Lambda errors.

## AWS Resource Access Manager

The [resource share policy](../../providers/aws/management/ram/resourceShare.ts) manages associations and permissions for a share identified by its ARN. Nomoss confirms resources and principals through `GetResourceShareAssociations` and reads source associations through `ListSourceAssociations`. A live AWS check verified that principals in different organizational units could read an advanced Systems Manager parameter through a share. That check covered resource and principal associations.

## AppSync, Systems Manager, and EventBridge

The catalog includes all 12 pinned AppSync types for GraphQL and Events. A GraphQL schema can refer directly to a GraphQL API declaration, and a channel namespace can refer directly to an Events API declaration. Data sources, API keys, and custom domain associations accept either API type.

Systems Manager includes all nine pinned `AWS::SSM` declarations. Applications can refer to a document from an association and to a maintenance window from its targets and tasks. The catalog also includes Parameter Store, patch baselines, resource data sync, and resource policies.

EventBridge includes all 14 pinned declarations across Events, EventSchemas, Scheduler, and Pipes. The catalog includes global routing and schema discovery as well as event buses, rules, schedules, and pipes. A schema or registry policy can refer directly to its schema registry.

The [native EventBridge rule policy](../../providers/aws/management/events/rule.ts) manages a rule's schedule or event pattern and its targets. The [native Systems Manager parameter policy](../../providers/aws/management/ssm/parameter.ts) manages parameter values and configuration.

The [EventBridge V2 client](aws-sdk-client-coverage.md) exposes all 25 operations in its [Smithy model](../../tools/awsServiceResources/sources/eventbridgev2.json). The pinned Registry supplies no V2 declarations. V2 applications use the client directly for event buses, event sources, subscribers and resource policies. The existing `AWS::Events::EventBus` declaration describes the original EventBridge API.

## IAM

Nomoss generates [declarations for 16 IAM types](../../providers/aws/generated/resources/iam/). The [Role policy](../../providers/aws/management/iam/role.ts) manages trust, inline policies, managed policy attachments, and tags. The [Role integration case](../../tests/aws/native/iam/role.integration.test.ts) checks an update at the same role ID and confirms removal from AWS and saved state.

Use [RolePolicy, GroupPolicy or UserPolicy](../../providers/aws/management/iam/inlinePolicy.ts) to manage one named inline policy independently of its principal. Declare each policy in one place. Creation refuses a name already in use on that principal. If another writer changes the document, the stack preserves it and reports the conflict.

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

A stack can manage [cache, origin request, and response headers policies](../../providers/aws/management/cloudfront/cachePolicies.ts). These policies keep their IDs when the stack changes their configuration.

To publish a viewer function, import `AWSFunction` from `@nomoss/aws-provider/resources/cloudfront/function` and set `AutoPublish: true`. Pass the declaration as `FunctionARN` in a distribution's `FunctionAssociations`. To use a function managed elsewhere, supply its ARN. The [viewer function fixture](../../tests/aws/cloudFrontFunction.test.ts) verifies that updating the code publishes it to `LIVE` while the distribution keeps the same function ARN.

Pass `AWSPublicKey` declarations to a key group's `Items` property to control which keys CloudFront trusts. The [key rotation fixture](../../tests/aws/cloudFrontKeyGroups.test.ts) verifies that the stack can add a new key and later remove the old key after the group stops trusting it, with the same group ID throughout.

The [live distribution test](../../tests/aws/native/cloudfront/distribution.integration.test.ts) verifies that CloudFront serves HTML from a private S3 bucket over HTTP and HTTPS at a delegated Route 53 name. The direct S3 URL returns HTTP 403. The [CloudFront tracker](../../attempts/dev-attempts_aws-cloudfront-lambda-coverage.md#tasks) records the remaining live check for a viewer function attached to a distribution.

## Foundational SDK inventory

See [AWS SDK service client coverage](aws-sdk-client-coverage.md) for operation counts and verification.
