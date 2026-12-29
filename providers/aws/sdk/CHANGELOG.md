# Changelog

## [0.0.19-dev.1](https://github.com/Tradedal/nomoss/compare/aws-sdk-v0.0.19-dev...aws-sdk-v0.0.19-dev.1) (2026-12-29)


### Features

* **aws:** manage organization access and account budgets ([#103](https://github.com/Tradedal/nomoss/issues/103)) ([4ea9c96](https://github.com/Tradedal/nomoss/commit/4ea9c96160e75e0aefa5b58d24ccfdc867b0d746))

## [0.0.19-dev](https://github.com/Tradedal/nomoss/compare/aws-sdk-v0.0.18-dev...aws-sdk-v0.0.19-dev) (2026-12-28)


### Features

* **aws-sdk:** convert DynamoDB items and stream images to TypeScript documents ([eafe963](https://github.com/Tradedal/nomoss/commit/eafe963f47f589c3efd248f23d3d4e722327aebc))
* **aws:** deploy AppSync APIs and manage Cognito access to notes ([b379daf](https://github.com/Tradedal/nomoss/commit/b379daffdc7db7b60b9d18bf1a0a0792187636c7))
* generate regional AWS declarations and deploy AppSync, EFS and scaling workflows ([309b5a6](https://github.com/Tradedal/nomoss/commit/309b5a623a10d8d62883cf5c09d32b69819a44e0))

## [0.0.18-dev](https://github.com/Tradedal/nomoss/compare/aws-sdk-v0.0.15-dev...aws-sdk-v0.0.18-dev) (2026-12-27)

Kinesis shard subscriptions use the account in the consumer ARN. S3 Control accepts both empty success responses for access point policies and tags. CloudWatch Logs clients can follow pages when they list account policies and saved queries.

The December model update adds 22 clients and 1,340 operations. S3 Tables requests include the required checksum. Regional S3 Outposts requests use SigV4a.

**Breaking changes since the previous preview:** The SDK removes the Proton and Lookout for Equipment clients, 20 Network Firewall proxy operations and two Glue methods. [Check the affected imports and methods](https://github.com/Tradedal/nomoss/releases/tag/aws-sdk-v0.0.16).

## [0.0.15-dev](https://github.com/Tradedal/nomoss/compare/aws-sdk-v0.0.14-dev...aws-sdk-v0.0.15-dev) (2026-12-17)


### Features

* **aws:** manage IAM, messaging, monitoring, and DNS resources ([ebd14c5](https://github.com/Tradedal/nomoss/commit/ebd14c541a546810d4cf5aeb44371923543c2fb1))

## [0.0.14-dev](https://github.com/Tradedal/nomoss/compare/aws-sdk-v0.0.13...aws-sdk-v0.0.14-dev) (2026-12-15)


### Features

* **aws:** expand native network and container management ([c7ea165](https://github.com/Tradedal/nomoss/commit/c7ea165bc6072b0fcb86d21fe9401061a76a7c2c))
