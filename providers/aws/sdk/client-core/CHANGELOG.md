# Changelog

## [0.0.16](https://github.com/Tradedal/nomoss/compare/aws-sdk-core-v0.0.15...aws-sdk-core-v0.0.16) (2026-12-26)


### Features

* **aws:** deliver CloudWatch logs to an archive and manage Athena workgroups ([66a948c](https://github.com/Tradedal/nomoss/commit/66a948c4c4ff7c5c7650941b7349033452b10e41))

## [0.0.15](https://github.com/Tradedal/nomoss/compare/aws-sdk-core-v0.0.14...aws-sdk-core-v0.0.15) (2026-12-23)

S3 Tables requests now use the AWS account in the table ARN. For `PutRows` and `GetChannel`, the client builds the regional service URL from that account and checks that the ARN matches the configured region and AWS partition.

## [0.0.14](https://github.com/Tradedal/nomoss/compare/aws-sdk-core-v0.0.13...aws-sdk-core-v0.0.14) (2026-12-23)

### Fixes

Fix strict TypeScript compatibility for HTTP responses and event stream decoding.
