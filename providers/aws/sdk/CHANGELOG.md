# Changelog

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
