# Changelog

## [0.0.19-dev.1](https://github.com/Tradedal/nomoss/compare/aws-provider-v0.0.19-dev...aws-provider-v0.0.19-dev.1) (2026-12-29)


### Features

* **aws:** manage organization access and account budgets ([#103](https://github.com/Tradedal/nomoss/issues/103)) ([4ea9c96](https://github.com/Tradedal/nomoss/commit/4ea9c96160e75e0aefa5b58d24ccfdc867b0d746))

## [0.0.19-dev](https://github.com/Tradedal/nomoss/compare/aws-provider-v0.0.17-dev...aws-provider-v0.0.19-dev) (2026-12-28)


### Features

* **aws:** adopt and manage AWS Organizations accounts, units and policies ([cce03cb](https://github.com/Tradedal/nomoss/commit/cce03cb6d8bd91b92e0dd1b37695378f49f39751))
* **aws:** assign network ACLs and numbered rules to subnets ([4242874](https://github.com/Tradedal/nomoss/commit/424287439805ff2a8b9a70fff31c65f564de4a74))
* **aws:** deploy AppSync APIs and manage Cognito access to notes ([b379daf](https://github.com/Tradedal/nomoss/commit/b379daffdc7db7b60b9d18bf1a0a0792187636c7))
* **aws:** deploy EFS file systems, mount targets and access points ([3b9414d](https://github.com/Tradedal/nomoss/commit/3b9414d13f1d0cc2d690bd81ca2a17b721080622))
* **aws:** generate declarations for the full regional resource catalog ([7aa4c21](https://github.com/Tradedal/nomoss/commit/7aa4c2106f5ef98ddcbc6c57944580f792d2c3a4))
* **aws:** manage Athena saved queries and prepared statements ([2589d28](https://github.com/Tradedal/nomoss/commit/2589d28ed0724ed56dc97aae59f40063194f4a1b))
* **aws:** manage scalable targets, schedules and scaling policies ([6e96f05](https://github.com/Tradedal/nomoss/commit/6e96f054a7e7a7a51d5722f1b7ac3f3410aab23f))
* generate regional AWS declarations and deploy AppSync, EFS and scaling workflows ([309b5a6](https://github.com/Tradedal/nomoss/commit/309b5a623a10d8d62883cf5c09d32b69819a44e0))


### Bug Fixes

* **aws:** use active credentials and resolve public zones by name ([a5aaf8d](https://github.com/Tradedal/nomoss/commit/a5aaf8df40e1cf3d09f585997eea7d71352f6259))

## [0.0.17-dev](https://github.com/Tradedal/nomoss/compare/aws-provider-v0.0.15-dev...aws-provider-v0.0.17-dev) (2026-12-27)

Stacks can deploy EC2 instances with persistent EBS volumes, publish launch templates and schedule Systems Manager maintenance. Changing a device name keeps the instance and volume intact. Security group updates preserve rules that other declarations own.

EventBridge can archive events and schedule deliveries. Kinesis consumers keep their registrations when a stack changes stream retention. CloudWatch can detect anomalies and send selected metrics through Firehose to S3. Stacks can also save Logs Insights queries and set account policies.

Stacks can set RDS parameters, configure proxy connection pools and register databases. They can also grant access to S3 buckets through access points.

Dependent stacks can deploy local Lambda assets. Stacks can route CloudWatch Logs to an archive and configure Athena workgroups. CloudFront updates preserve cache behavior priority when the service returns aliases or origins in a different order.

## [0.0.15-dev](https://github.com/Tradedal/nomoss/compare/aws-provider-v0.0.14-dev...aws-provider-v0.0.15-dev) (2026-12-17)


### Features

* **aws:** manage IAM, messaging, monitoring, and DNS resources ([ebd14c5](https://github.com/Tradedal/nomoss/commit/ebd14c541a546810d4cf5aeb44371923543c2fb1))
* **aws:** manage listeners, ECS workloads, RDS databases and DynamoDB global tables ([0b23129](https://github.com/Tradedal/nomoss/commit/0b231298740919bf25cd715e31c29243ab9621c5))
* **aws:** manage target groups, listener certificates, EventBridge schemas, secrets and state machines ([55a5030](https://github.com/Tradedal/nomoss/commit/55a5030db418a636e4058136353c84354c45adc1))

## [0.0.14-dev](https://github.com/Tradedal/nomoss/compare/aws-provider-v0.0.13...aws-provider-v0.0.14-dev) (2026-12-15)


### Features

* **aws:** add bootstrap command and CloudFormation template ([ab84175](https://github.com/Tradedal/nomoss/commit/ab84175b117e3224f8fe004c2e1130671c2dd89c))
* **aws:** expand native network and container management ([c7ea165](https://github.com/Tradedal/nomoss/commit/c7ea165bc6072b0fcb86d21fe9401061a76a7c2c))
