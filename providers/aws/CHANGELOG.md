# Changelog

## [0.0.18](https://github.com/Tradedal/nomoss/compare/aws-provider-v0.0.17...aws-provider-v0.0.18) (2026-12-29)

### AWS Organizations

You can now manage an organization, its organizational units and accounts, and the policies attached to them. Before you move an account, call `previewMove(accountId, destinationId)` to compare the policies it inherits in each location. Stack teardown leaves the organization and its accounts intact.

### IAM Identity Center

Declare a permission set once and reference it in each account assignment. When you change its policies, Nomoss provisions the updated permission set in the accounts that use it.

If a deployment stops after Nomoss saves an account creation or assignment request ID, the next apply resumes the status check for that request.

### AWS Budgets

Set a monthly cost limit and send alerts to an SNS topic. You can change the limit on the existing budget. To change the notifications or subscribers, give the replacement budget a new name.

## [0.0.17](https://github.com/Tradedal/nomoss/compare/aws-provider-v0.0.16...aws-provider-v0.0.17) (2026-12-28)

Nomoss now deploys AppSync GraphQL APIs with their schemas, data sources and resolvers. Nomoss waits for AppSync to compile the schema before it attaches the field resolvers.

- Stacks can launch EC2 instances with persistent EBS volumes. Changing the device name replaces the attachment and keeps the instance and volume intact.
- Stacks can assign a custom network ACL to a subnet and manage inbound and outbound rules separately. Removing the association restores the subnet's default ACL.
- Stacks can configure EFS replication. The destination file system remains available after replication ends.
- Application Auto Scaling can adjust capacity on a schedule or in response to demand. Nomoss reports a conflict if a schedule or policy outside the stack still depends on a target you want to remove.
- Stacks can archive events from a custom EventBridge bus and schedule deliveries to a target. Kinesis consumers keep their registrations when you change stream retention.
- CloudWatch can send selected metrics through Firehose to S3. Stacks can also configure anomaly detection and save Logs Insights queries.
- Stacks can configure RDS proxy connection pools and register databases. Removing the registrations preserves the proxy's default target group.
- Athena workgroups now support saved queries and prepared statements. Changing the SQL replaces a saved query and updates a prepared statement in place.

## [0.0.16](https://github.com/Tradedal/nomoss/compare/aws-provider-v0.0.15...aws-provider-v0.0.16) (2026-12-26)

Nomoss now deploys dependent AWS stacks in one command. It deploys each shared prerequisite once and uses its saved outputs to plan dependent stacks. Stacks deployed independently can also read outputs from a previous deployment.

- The AWS provider now manages CloudWatch Logs delivery sources, destinations and deliveries. Stacks can route logs from supported AWS resources to an archive.
- Stacks can create Athena workgroups, configure query settings and enable or disable workgroups. If configuration fails after creation, the next deployment resumes with the existing workgroup.
- Fixed the "no prepared artifact" error when a dependent stack deploys updated Lambda code from a local directory.
- CloudFront distribution updates now tolerate changes in the order of aliases and origins while preserving cache behavior priority. Cache and origin request policies no longer send empty lists for unspecified settings.

## [0.0.15](https://github.com/Tradedal/nomoss/compare/aws-provider-v0.0.14...aws-provider-v0.0.15) (2026-12-23)

### Documentation

Updated resource coverage, deployment configuration and examples. Compatible with the new AWS SDK core.

## [0.0.14](https://github.com/Tradedal/nomoss/compare/v0.0.13...aws-provider-v0.0.14) (2026-12-16)

### AWS provider

CLI bootstrap, reviewable CloudFormation templates, and expanded management coverage from 93 to 151 resources including ECS, RDS, DynamoDB GlobalTable, ELBv2 and Step Functions.
