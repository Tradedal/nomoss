# Changelog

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
