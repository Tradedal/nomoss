# AWS resource coverage

An [AWS stack](../../providers/aws/README.md#first-project) can deploy 212 resource types. The [management registry](../../providers/aws/generated/managementRegistry.ts) supplies deployment policies for 198 of the 1,623 resource types in the [pinned CloudFormation Registry for us-east-1](../../tools/awsServiceResources/sources/resources.json) and for all 14 types that Nomoss defines from [AWS SDK requests](../../tools/awsServiceResources/sources/sdkResources.ts).

Check the [deployment plan](../cli/stack-commands.md#review-and-apply-infrastructure-changes) for the resources your change would replace. For example, changing an EBS device name replaces the attachment. The instance and volume keep their IDs.

<a id="resource-types"></a>

## Deployment support by AWS service

[Compute and containers](#compute-and-containers) · [Web applications and DNS](#web-applications-and-dns) · [Databases and storage](#databases-and-storage) · [Messaging and workflows](#messaging-and-workflows) · [Identity, access and configuration](#identity-access-and-configuration) · [Monitoring and logs](#monitoring-and-logs)

### Compute and containers

| Service | Stack support | Deployment limits and update behavior |
| --- | --- | --- |
| VPC and security groups | Create VPCs, subnets, route tables, internet and NAT gateways, Elastic IP addresses and private connections to AWS services. Declare a security group with its rules or add rules separately. | If you remove a rule from the group declaration, Nomoss [keeps rules declared separately](../../tests/integration/aws/ec2/securityGroup.integration.test.ts). |
| Network access control lists (ACLs) | Give a subnet a [custom ACL with numbered inbound and outbound rules](../../tests/integration/aws/ec2/networkAcl.integration.test.ts). | Each direction has its own rule numbers. A subnet must use the VPC default ACL before the stack can assign a custom one. Removing the assignment restores the default. |
| EC2 | Launch instances and publish launch template versions. Update monitoring, CPU credits, shutdown behavior, metadata options, private DNS settings and Systems Manager associations in place. | Nomoss stops and restarts a running instance to change its user data. A new machine image replaces the instance. A launch template update leaves the default version in place. |
| EBS | Create volumes and [attach them to instances](../../tests/integration/aws/ec2/volumeAttachment.integration.test.ts) in the same Availability Zone. | A device name change detaches the volume before Nomoss reattaches it. A different Availability Zone or encryption setting requires a new volume. |
| Elastic Container Registry (ECR) | Create or [adopt a private repository](../operations/aws-resource-adoption.md#aws-resource-adoption-by-arn). | Public repositories and registry replication require separate setup. |
| Elastic Container Service (ECS) | Deploy a cluster, register task definitions and run a service. | Nomoss rejects a launch type change on an existing service. Deploy a replacement service for the new launch type. Configure capacity providers separately. |
| Application Auto Scaling | Register a scalable target, set capacity limits, suspend or resume scaling, manage tags and scheduled actions, and [change scaling policies](../../tests/integration/aws/applicationautoscaling/service.integration.test.ts). | AWS supports predictive scaling for ECS services. Other targets vary in their support for step scaling and target tracking. A policy name or type change replaces the policy. If you specified `RoleARN`, keep it or supply a replacement. AWS retains the role when an update omits it. Remove external policies and schedules before you deregister a target. Use the SDK to inspect scaling activity and retrieve forecasts. |
| Elastic Load Balancing V2 | Create a load balancer and route traffic to target groups through listeners with rules and certificates. | Trust stores require separate configuration. |
| <a id="lambda"></a>Lambda | Deploy functions with layers, versions, aliases, permissions, function URLs and event source mappings. | A change to the function name or package type requires replacement. Layer changes require a new version. [VPC teardown](../design/aws-resource-lifecycle-management.md#lambda-vpc-teardown) can delay deletion. |
| Lambda web functions | [Deploy local code or a versioned S3 object](lambda-web-functions.md) and route traffic between revisions. | You can change revision weights and authorization rules while keeping the same domain. Each function has one resource policy. |
| Lambda MicroVMs | Create an image and launch a MicroVM from it. | When you remove the MicroVM, Nomoss terminates the instance and keeps the image if it remains in the stack. |

### Web applications and DNS

| Service | Stack support | Deployment limits and update behavior |
| --- | --- | --- |
| Amplify | Set up an app with branches, backend environments, webhooks and a custom domain. Run a build job or deploy a prepared upload or source URL. | Switching apps or renaming the branch replaces it. You can point a webhook at a different branch and keep its URL. |
| API Gateway | Publish [HTTP APIs](../../examples/items-api/README.md) and WebSocket APIs with routes, integrations, authorizers, stages and custom domains. Create a [developer portal](../../tests/unit/aws/apigatewayv2/gatewayPortal.test.ts) with products, guides and reference pages. | A reference page can document an existing REST API. Nomoss cannot deploy the REST API itself. |
| AppSync | Deploy a [GraphQL API backed by DynamoDB](../../tests/integration/aws/appsync/graphql.integration.test.ts) with a schema, data sources, functions and resolvers. [Merge source APIs](../../tests/integration/aws/appsync/merge.integration.test.ts) or [publish and subscribe to events](../../tests/integration/aws/appsync/events.integration.test.ts) through a channel namespace. | Removing a schema declaration leaves the compiled schema on the API. Changing cache encryption replaces the cache. A custom domain needs a certificate and a separate DNS record. |
| Certificate Manager | Request a certificate and validate it through DNS. | [Validation records](../design/aws-resource-lifecycle-management.md#acm-validation-records) can outlive the certificate. |
| CloudFront | Serve content through distributions with origin access controls, cache policies and CloudFront Functions. Attach [field-level encryption](../../tests/unit/aws/cloudfront/cloudFrontFieldLevelEncryption.test.ts) to a distribution. | You can add field patterns to an encryption profile while the distribution keeps its encryption configuration. To clear a default root document that the stack manages, remove `DefaultRootObject` and apply the update. Nomoss ignores differences in capitalization when it compares cache tag header names. Nomoss cannot manage legacy streaming distributions. |
| Route 53 | Create hosted zones or [adopt a public zone](../operations/aws-resource-adoption.md#public-hosted-zone-adoption). Publish individual records or record groups and configure health checks. | Manage [DNSSEC signing](../sdk/aws-sdk-client-coverage.md#route-53-dnssec) and CIDR collections outside the stack. |

#### AppSync deployment

The [notes example](../../examples/appsync-notes/README.md) passes a Cognito user pool and its app client to the GraphQL API. Its resolvers restrict edits to the author and give reviewers read access.

Pass the GraphQL schema declaration as the resolver’s `ApiId` or the source association’s `SourceApiIdentifier` to wait for compilation. AppSync removes the schema when it deletes the API.

For a [versioned DynamoDB data source](../../tests/integration/aws/appsync/graphql.integration.test.ts), specify the retention periods in `DeltaSyncConfig` as strings that represent whole minutes. If you remove `Versioned` and `DeltaSyncConfig`, Nomoss turns off versioning on the existing data source.

AppSync uses the API key as its ID. The key, ID and ARN all contain the credential. Configure [secret storage](../design/resource-lifecycle.md#secrets-across-runs) before deployment to protect those values in local state. Once you specify `Expires`, keep it or supply a new expiry. Nomoss rejects an update that drops it.

The [custom domain and cache tests](../../tests/unit/aws/appsync/management.test.ts) use simulated AWS responses. They check that teardown preserves a domain reassigned to another API and that a cache retains its expiry after encryption changes.

### Databases and storage

| Service | Stack support | Deployment limits and update behavior |
| --- | --- | --- |
| DynamoDB | Create regional tables or [global tables](#dynamodb-global-table-updates). | Global tables require on-demand capacity and eventual consistency. |
| Elastic File System (EFS) | Create a file system with [mount targets and access points](../../tests/integration/aws/efs/sharedDirectory.integration.test.ts). Set storage transitions, backups, access policies and replication. | A security group change keeps the mount target. A new subnet or IP address requires Nomoss to remove the target before it creates another. A new root directory replaces the access point. EFS keeps the destination file system after replication ends. |
| RDS | Deploy database instances and clusters into DB subnet groups. Set database parameters through [instance and cluster parameter groups](../../tests/integration/aws/rds/parameterGroup.integration.test.ts). | A new instance identifier or subnet group requires replacement. When you remove a parameter override, Nomoss restores the default. Manage global clusters separately. |
| RDS Proxy | Create a proxy, add connection addresses and configure the connection pool and database registrations in its [default target group](../../tests/unit/aws/rds/dbProxyTargetGroup.test.ts). | RDS creates the default target group with the proxy. If you remove the target group declaration, Nomoss withdraws the registrations it owns and leaves the group in place. |
| S3 | Create buckets and [access points](../../tests/integration/aws/s3/accessPoint.integration.test.ts) and manage their policies. | Policy and tag changes preserve the access point alias. Changing the public access block settings replaces the access point. A new bucket name requires a new bucket. Configure Storage Lens separately. |

#### DynamoDB global table updates

Declare one replica per region, including the stack's region. All replicas must belong to one AWS account. After creation, Nomoss can add or remove replicas but rejects changes to other table settings. It blocks deletion if the table has replicas outside the declared regions.

### Messaging and workflows

| Service | Stack support | Deployment limits and update behavior |
| --- | --- | --- |
| EventBridge | Create custom event buses, manage [individual policy statements](../../tests/integration/aws/events/eventBusPolicy.integration.test.ts), route events with rules and [archive events from a bus](../../tests/integration/aws/events/archive.integration.test.ts). Connect sources to targets through pipes and discover schemas in a registry. | Nomoss preserves other statements and refuses to overwrite or remove a statement that changed outside the stack. A retention change keeps the archive on its original bus. |
| EventBridge Scheduler | Create groups and [schedule deliveries to a target](../../tests/integration/aws/scheduler/schedule.integration.test.ts). | Moving a schedule to another group replaces it. Nomoss keeps the group if it still contains schedules after the stack removes its own. |
| Amazon Data Firehose | Create a delivery stream and [send CloudWatch metrics to S3](../../tests/integration/aws/cloudwatch/metricStream.integration.test.ts). | You can switch S3 buckets without replacing either stream. Firehose retains omitted destination settings, so supply replacement values for settings you previously declared. |
| Kinesis Data Streams | Create a [stream and register consumers](../../tests/integration/aws/kinesis/stream.integration.test.ts). Attach a resource policy to a stream or a consumer. | Specify a shard count for a provisioned stream. You can change retention in place. A new consumer name, stream or set of consumer tags requires a new registration. |
| SNS | Create or [adopt topics](../operations/aws-resource-adoption.md#aws-resource-adoption-by-arn), set access policies and subscribe consumers. | Nomoss preserves subscriptions outside the topic declaration when it updates the topic. |
| SQS | Create or [adopt queues](../operations/aws-resource-adoption.md#aws-resource-adoption-by-arn) and set access policies. | The queue keeps its URL after a [visibility timeout change](../../examples/queue/README.md). Changing the queue name or switching between standard and FIFO queues requires replacement. |
| Step Functions | Deploy a [state machine with its execution role](../../examples/state-machine/README.md), define activities and publish versions with aliases. | Supply one JSON definition per workflow. |

### Identity, access and configuration

| Service | Stack support | Deployment limits and update behavior |
| --- | --- | --- |
| Cognito | Authenticate users through user pools and connect identity pools to IAM roles. | Manage individual users and group memberships outside the stack. |
| <a id="iam"></a>IAM | Grant access through roles, users, groups and [policies](../design/aws-resource-lifecycle-management.md#policy-attachment-ownership). Configure identity providers. | Changes to a role's [name or path](../design/aws-resource-lifecycle-management.md#role-replacement-criteria) require replacement. Console login profiles and virtual MFA devices require separate setup. |
| <a id="kms"></a>Key Management Service | Create keys, assign aliases and replicate keys across regions. | Automatic rotation requires a symmetric key with AWS KMS key material. |
| IAM Identity Center | Declare a [permission set](../../providers/aws/management/sso/permissionSet.ts) and pass it to each [account assignment](../../providers/aws/management/sso/assignment.ts). Nomoss provisions policy changes to accounts that use the set. | Changing the name or instance replaces the permission set. AWS requires a nonempty description and relay URL when supplied. To clear either field, replace the set. Changing any assignment field replaces the grant. |
| Organizations | Manage the organization, organizational units, accounts, policies and the organization resource policy. [Account creation can resume after a failed status read](../../tests/unit/aws/organizations/account.test.ts). | Call `previewMove(accountId, destinationId)` on the [OrganizationHierarchy service](../../providers/aws/management/organizations/hierarchy.ts) to compare inherited policy attachments. Stack teardown cannot close accounts or delete the organization. |
| Resource Access Manager | Share resources with other principals. | Define custom permissions outside the stack. |
| Secrets Manager | Store [secrets](../design/resource-operations.md#credentials-in-saved-resource-requests), grant access and schedule rotation. | Attach secrets to database targets outside the stack. |
| Systems Manager | Store configuration in Parameter Store, associate documents with instances and [register maintenance tasks and targets](../../tests/integration/aws/ssm/maintenanceWindow.integration.test.ts). | Set `UpdateMethod` to `NewVersion` to [publish new content under the same document name](../../tests/integration/aws/ssm/document.integration.test.ts). You can change task priority in place. A different target resource type requires a new registration. |

### Monitoring and logs

| Service | Stack support | Deployment limits and update behavior |
| --- | --- | --- |
| AWS Budgets | Declare a [named cost budget](../../providers/aws/management/budgets/budget.ts) with a fixed limit and notifications. Pass an SNS topic directly as a subscriber address. | The budget name is fixed. A limit change updates the existing budget. A change to the notification or subscriber list requires replacement and a distinct budget name. |
| CloudWatch | Set alarms, combine them into composite alarms and display metrics on dashboards. Configure [anomaly detectors](../../tests/integration/aws/cloudwatch/anomalyDetector.integration.test.ts) for individual metrics or math expressions. Stream selected metrics to Firehose. | You can exclude a time range from training and keep the detector ID. The Firehose delivery stream and IAM role must belong to the same account as the metric stream. |
| <a id="logs"></a>CloudWatch Logs | Collect logs in groups and streams, extract metrics, forward filtered events to subscribers and connect delivery sources to destinations. Save [Logs Insights queries](../../tests/integration/aws/cloudwatch/queryDefinition.integration.test.ts) and set account policies. | Supply the resource ARN and log type for each delivery source. A new source name or destination ARN replaces the delivery. Manage delivery tags and destination policies separately. |
| Athena | Create a workgroup with [saved queries and prepared statements](../../tests/integration/aws/athena/savedQueries.integration.test.ts). Set query limits, result storage and tags. | A SQL change replaces a saved query and updates a prepared statement in place. Remove a scan limit from the declaration to clear it. If you remove `RequesterPaysEnabled`, Nomoss disables access to Requester Pays buckets. Set `RecursiveDeleteOption` to `true` to delete the workgroup even when it contains queries outside the stack. |
