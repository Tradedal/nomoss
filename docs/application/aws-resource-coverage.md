# AWS provider resource coverage

The [management registry](../../providers/aws/generated/managementRegistry.ts) lists native policies for 151 of the 204 generated declarations. The remaining 53 types have declarations only. For adoption of existing resources, see [resource lifecycle operations](resource-operations.md#adopt-an-existing-aws-resource-by-arn).

## Resource types

The [CloudFormation manifest](../../tools/awsServiceResources/sources/resources.json) and [SDK resource catalog](../../tools/awsServiceResources/sources/sdkResources.ts) supply the declarations. † marks a type from the SDK catalog. A registered policy can support a subset of the resource's operations.

| AWS service | Native management policy | Declaration only |
| --- | --- | --- |
| [Amplify](../../providers/aws/generated/resources/amplify/) | `App`, `BackendEnvironment`†, `Branch`, `Deployment`†, `Domain`, `Job`†, `Webhook`† | None |
| [API Gateway](../../providers/aws/generated/resources/apigateway/) | None | `ApiKey`, `Authorizer`, `BasePathMapping`, `Deployment`, `DomainName`, `GatewayResponse`, `Method`, `Model`, `RequestValidator`, `Resource`, `RestApi`, `Stage`, `UsagePlan`, `UsagePlanKey` |
| [API Gateway V2](../../providers/aws/generated/resources/apigatewayv2/) | `Api`, `ApiMapping`, `Authorizer`, `Deployment`, `DomainName`, `Integration`, `IntegrationResponse`, `Model`, `Portal`†, `PortalProduct`†, `ProductPage`†, `ProductRestEndpointPage`†, `Route`, `RouteResponse`, `RoutingRule`, `Stage`, `VpcLink` | None |
| [AppSync](../../providers/aws/generated/resources/appsync/) | None | `Api`, `ApiCache`, `ApiKey`, `ChannelNamespace`, `DataSource`, `DomainName`, `DomainNameApiAssociation`, `FunctionConfiguration`, `GraphQLApi`, `GraphQLSchema`, `Resolver`, `SourceApiAssociation` |
| [Certificate Manager (ACM)](../../providers/aws/generated/resources/certificatemanager/) | `Certificate` | None |
| [CloudFront](../../providers/aws/generated/resources/cloudfront/) | `AnycastIpList`, `CachePolicy`, `CloudFrontOriginAccessIdentity`, `ConnectionFunction`, `ConnectionGroup`, `ContinuousDeploymentPolicy`, `Distribution`, `DistributionTenant`, `FieldLevelEncryptionConfig`†, `FieldLevelEncryptionProfile`†, `Function`, `KeyGroup`, `KeyValueStore`, `MonitoringSubscription`, `OriginAccessControl`, `OriginRequestPolicy`, `PublicKey`, `RealtimeLogConfig`, `ResponseHeadersPolicy`, `TrustStore`, `VpcOrigin` | None |
| [CloudWatch](../../providers/aws/generated/resources/cloudwatch/) | `Alarm`, `CompositeAlarm`, `Dashboard` | None |
| [CloudWatch Logs](../../providers/aws/generated/resources/logs/) | `LogGroup`, `LogStream`, `MetricFilter`, `ResourcePolicy`, `SubscriptionFilter` | None |
| [Cognito](../../providers/aws/generated/resources/cognito/) | `IdentityPool`, `IdentityPoolRoleAttachment`, `UserPool`, `UserPoolClient`, `UserPoolDomain`, `UserPoolGroup`, `UserPoolIdentityProvider`, `UserPoolResourceServer` | None |
| [DynamoDB](../../providers/aws/generated/resources/dynamodb/) | `GlobalTable` (on-demand tables with eventual consistency and replicas specified by region), `Table` | None |
| [EC2](../../providers/aws/generated/resources/ec2/) | `EIP`, `InternetGateway`, `NatGateway`, `Route`, `RouteTable`, `SecurityGroupEgress`, `SecurityGroupIngress`, `Subnet`, `SubnetRouteTableAssociation`, `VPC`, `VPCEndpoint`, `VPCGatewayAttachment` | `Instance`, `LaunchTemplate`, `SecurityGroup`, `Volume`, `VolumeAttachment`, `VPCPeeringConnection` |
| [ECR](../../providers/aws/generated/resources/ecr/) | `Repository` | None |
| [ECS](../../providers/aws/generated/resources/ecs/) | `Cluster`, `Service`, `TaskDefinition` | None |
| [Elastic Load Balancing V2](../../providers/aws/generated/resources/elasticloadbalancingv2/) | `Listener`, `ListenerCertificate`, `ListenerRule`, `LoadBalancer`, `TargetGroup` | None |
| [EventBridge](../../providers/aws/generated/resources/events/) | `Rule` | `ApiDestination`, `Archive`, `Connection`, `Endpoint`, `EventBus`, `EventBusPolicy` |
| [EventBridge Pipes](../../providers/aws/generated/resources/pipes/) | `Pipe` | None |
| [EventBridge Scheduler](../../providers/aws/generated/resources/scheduler/) | None | `Schedule`, `ScheduleGroup` |
| [EventBridge Schemas](../../providers/aws/generated/resources/eventschemas/) | `Discoverer`, `Registry`, `RegistryPolicy`, `Schema` | None |
| [IAM](../../providers/aws/generated/resources/iam/) | `AccessKey`, `Group`, `GroupPolicy`, `InstanceProfile`, `ManagedPolicy`, `OIDCProvider`, `Policy`, `Role`, `RolePolicy`, `SAMLProvider`, `ServerCertificate`, `ServiceLinkedRole`, `User`, `UserPolicy`, `UserToGroupAddition` | `VirtualMFADevice` |
| [Internet Monitor](../../providers/aws/generated/resources/internetmonitor/) | None | `Monitor` |
| [KMS](../../providers/aws/generated/resources/kms/) | `Alias`, `Key`, `ReplicaKey` | None |
| [Lambda](../../providers/aws/generated/resources/lambda/) | `Alias`, `CapacityProvider`, `CodeSigningConfig`, `EventInvokeConfig`, `EventSourceMapping`, `Function`, `LayerVersion`, `LayerVersionPermission`, `Microvm`†, `MicrovmImage`, `NetworkConnector`, `Permission`, `Url`, `Version`, `WebFunction`†, `WebFunctionEndpoint`†, `WebFunctionRevision`† | None |
| [Resource Access Manager](../../providers/aws/generated/resources/ram/) | `ResourceShare` | None |
| [RDS](../../providers/aws/generated/resources/rds/) | `DBCluster`, `DBInstance`, `DBSubnetGroup` | None |
| [Route 53](../../providers/aws/generated/resources/route53/) | `HealthCheck`, `HostedZone`, `RecordSet`, `RecordSetGroup` | None |
| [S3](../../providers/aws/generated/resources/s3/) | `Bucket`, `BucketPolicy` | `AccessPoint` |
| [S3 Tables](../../providers/aws/generated/resources/s3tables/) | None | `TableBucket` |
| [Secrets Manager](../../providers/aws/generated/resources/secretsmanager/) | `ResourcePolicy`, `RotationSchedule`, `Secret` | `SecretTargetAttachment` |
| [SNS](../../providers/aws/generated/resources/sns/) | `Subscription`, `Topic`, `TopicInlinePolicy`, `TopicPolicy` | None |
| [SQS](../../providers/aws/generated/resources/sqs/) | `Queue`, `QueueInlinePolicy`, `QueuePolicy` | None |
| [Systems Manager](../../providers/aws/generated/resources/ssm/) | `Parameter` | `Association`, `Document`, `MaintenanceWindow`, `MaintenanceWindowTarget`, `MaintenanceWindowTask`, `PatchBaseline`, `ResourceDataSync`, `ResourcePolicy` |
| [Step Functions](../../providers/aws/generated/resources/stepfunctions/) | `Activity`, `StateMachine`, `StateMachineAlias`, `StateMachineVersion` | None |

See [AWS SDK service client coverage](aws-sdk-client-coverage.md#full-operation-coverage) for the operations applications can call directly.
