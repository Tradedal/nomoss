# Changelog

## [0.0.17](https://github.com/Tradedal/nomoss/compare/aws-provider-v0.0.16...aws-provider-v0.0.17) (2026-12-28)


### Features

* **aws:** assign network ACLs and numbered rules to subnets ([a109933](https://github.com/Tradedal/nomoss/commit/a109933d89ba5a411ac2f6c3e5ec17291a28754d))
* **aws:** configure CloudWatch anomaly detectors ([0e5b075](https://github.com/Tradedal/nomoss/commit/0e5b075e5486e26f9d7ebf8c0da34519bbf3947e))
* **aws:** deliver CloudWatch metrics to S3 through Firehose ([0277058](https://github.com/Tradedal/nomoss/commit/02770583d051ceddd6c822f59c2fba25492f0aad))
* **aws:** deploy AppSync APIs and manage Cognito access to notes ([e45ed05](https://github.com/Tradedal/nomoss/commit/e45ed05f41d6171dfd364a7f0c0be559948a08d1))
* **aws:** deploy EC2 instances with persistent EBS volumes ([14e3363](https://github.com/Tradedal/nomoss/commit/14e33638cb3b6b1d22fd5ab1a2c33a03a5aa7c93))
* **aws:** deploy EFS file systems, mount targets and access points ([6f6c9f8](https://github.com/Tradedal/nomoss/commit/6f6c9f89f7daabbbd3231dd1525031c6a28bb16c))
* **aws:** generate declarations for the full regional resource catalog ([810c7df](https://github.com/Tradedal/nomoss/commit/810c7dfd6714a3bc3c2ef6900006ac1e8ee7cc4b))
* **aws:** manage Athena saved queries and prepared statements ([2cf16d5](https://github.com/Tradedal/nomoss/commit/2cf16d53edc4d386b7e44c41c0ee454e0941a5c0))
* **aws:** manage EC2 security groups alongside separate rules ([b4cc1eb](https://github.com/Tradedal/nomoss/commit/b4cc1eb2fabc60f604b46def4b680be4c573d413))
* **aws:** manage EventBridge buses, archive retention and permissions ([03c1f5e](https://github.com/Tradedal/nomoss/commit/03c1f5e44de0b9aebc8c27fc0288805f04bf57c3))
* **aws:** manage Kinesis streams and subscribe registered consumers ([43dbaf5](https://github.com/Tradedal/nomoss/commit/43dbaf512d2b5aea49c4ed4c174a0eedd522a056))
* **aws:** manage Logs Insights queries and CloudWatch Logs account policies ([e39ca1e](https://github.com/Tradedal/nomoss/commit/e39ca1e6b9d67a9d891de3ad5db6a5b76f932e15))
* **aws:** manage RDS instance and cluster parameter groups ([a2ab9a9](https://github.com/Tradedal/nomoss/commit/a2ab9a993031c80df9e67b8c69108ac9c1c2ae02))
* **aws:** manage RDS proxies, connection pools and database registrations ([e3733b5](https://github.com/Tradedal/nomoss/commit/e3733b5c2476cf76f0212cc841ea7e2b8c75d1f9))
* **aws:** manage S3 access points and their policies ([ffbe615](https://github.com/Tradedal/nomoss/commit/ffbe615efd5a18a5bab23d0ad6eb205e66c33182))
* **aws:** manage scalable targets, schedules and scaling policies ([295e464](https://github.com/Tradedal/nomoss/commit/295e464426184da1c0c142e8e3efc27f07c91b47))
* **aws:** publish EC2 launch template versions ([e1d9612](https://github.com/Tradedal/nomoss/commit/e1d9612c4e165588ea896329e330186ef0fd2185))
* **aws:** publish Systems Manager documents and manage associations ([4af1ea6](https://github.com/Tradedal/nomoss/commit/4af1ea601f7ec4bf528f16f3a5e66fd1278fdc45))
* **aws:** register maintenance tasks and targets in Systems Manager ([ddbf9e1](https://github.com/Tradedal/nomoss/commit/ddbf9e1d05d60482e02c165ab050030a113dc79d))
* **aws:** schedule deliveries with EventBridge Scheduler ([02c294a](https://github.com/Tradedal/nomoss/commit/02c294af138793d28b44ca0943c7e197949272d8))
* release Nomoss 0.0.18 with AppSync, GraphQL and Clear Street ([6584d5f](https://github.com/Tradedal/nomoss/commit/6584d5f4dbdd1879ec7677072ca27f41af62ca54))
* release Nomoss 0.0.18 with AppSync, GraphQL and Clear Street ([6584d5f](https://github.com/Tradedal/nomoss/commit/6584d5f4dbdd1879ec7677072ca27f41af62ca54))


### Bug Fixes

* **aws:** use active credentials and resolve public zones by name ([a084001](https://github.com/Tradedal/nomoss/commit/a084001e02e4911b11435d6b97670ceb37f20370))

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
