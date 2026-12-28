# Changelog

## [0.0.17](https://github.com/Tradedal/nomoss/compare/aws-sdk-core-v0.0.16...aws-sdk-core-v0.0.17) (2026-12-28)


### Features

* **aws:** let each client slow requests after throttling ([8193f2f](https://github.com/Tradedal/nomoss/commit/8193f2f65bca318383debc06df5067ad02ca7d42))
* **aws:** manage Kinesis streams and subscribe registered consumers ([43dbaf5](https://github.com/Tradedal/nomoss/commit/43dbaf512d2b5aea49c4ed4c174a0eedd522a056))
* **aws:** manage RDS proxies, connection pools and database registrations ([e3733b5](https://github.com/Tradedal/nomoss/commit/e3733b5c2476cf76f0212cc841ea7e2b8c75d1f9))
* release Nomoss 0.0.18 with AppSync, GraphQL and Clear Street ([6584d5f](https://github.com/Tradedal/nomoss/commit/6584d5f4dbdd1879ec7677072ca27f41af62ca54))
* release Nomoss 0.0.18 with AppSync, GraphQL and Clear Street ([6584d5f](https://github.com/Tradedal/nomoss/commit/6584d5f4dbdd1879ec7677072ca27f41af62ca54))

## [0.0.16](https://github.com/Tradedal/nomoss/compare/aws-sdk-core-v0.0.15...aws-sdk-core-v0.0.16) (2026-12-26)

Fixed a decoding error when AWS returns `{}` for a successful operation that declares no response content.

## [0.0.15](https://github.com/Tradedal/nomoss/compare/aws-sdk-core-v0.0.14...aws-sdk-core-v0.0.15) (2026-12-23)

S3 Tables requests now use the AWS account in the table ARN. For `PutRows` and `GetChannel`, the client builds the regional service URL from that account and checks that the ARN matches the configured region and AWS partition.

## [0.0.14](https://github.com/Tradedal/nomoss/compare/aws-sdk-core-v0.0.13...aws-sdk-core-v0.0.14) (2026-12-23)

### Fixes

Fix strict TypeScript compatibility for HTTP responses and event stream decoding.
