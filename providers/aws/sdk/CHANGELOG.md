# Changelog

## [0.0.18](https://github.com/Tradedal/nomoss/compare/aws-sdk-v0.0.17...aws-sdk-v0.0.18) (2026-12-28)


### Features

* **aws:** deploy AppSync APIs and manage Cognito access to notes ([e45ed05](https://github.com/Tradedal/nomoss/commit/e45ed05f41d6171dfd364a7f0c0be559948a08d1))
* **aws:** let each client slow requests after throttling ([8193f2f](https://github.com/Tradedal/nomoss/commit/8193f2f65bca318383debc06df5067ad02ca7d42))
* **aws:** manage Kinesis streams and subscribe registered consumers ([43dbaf5](https://github.com/Tradedal/nomoss/commit/43dbaf512d2b5aea49c4ed4c174a0eedd522a056))
* **aws:** manage Logs Insights queries and CloudWatch Logs account policies ([e39ca1e](https://github.com/Tradedal/nomoss/commit/e39ca1e6b9d67a9d891de3ad5db6a5b76f932e15))
* **aws:** manage RDS proxies, connection pools and database registrations ([e3733b5](https://github.com/Tradedal/nomoss/commit/e3733b5c2476cf76f0212cc841ea7e2b8c75d1f9))
* **aws:** manage S3 access points and their policies ([ffbe615](https://github.com/Tradedal/nomoss/commit/ffbe615efd5a18a5bab23d0ad6eb205e66c33182))
* release Nomoss 0.0.18 with AppSync, GraphQL and Clear Street ([6584d5f](https://github.com/Tradedal/nomoss/commit/6584d5f4dbdd1879ec7677072ca27f41af62ca54))
* release Nomoss 0.0.18 with AppSync, GraphQL and Clear Street ([6584d5f](https://github.com/Tradedal/nomoss/commit/6584d5f4dbdd1879ec7677072ca27f41af62ca54))

## [0.0.17](https://github.com/Tradedal/nomoss/compare/aws-sdk-v0.0.16...aws-sdk-v0.0.17) (2026-12-26)

Fixed a decoding error when CloudFront returns an empty `ContentSecurityPolicy` element in a response headers policy.

## [0.0.16](https://github.com/Tradedal/nomoss/compare/aws-sdk-v0.0.15...aws-sdk-v0.0.16) (2026-12-23)

The SDK adds 22 clients and 1,340 operations across new and existing services. It now covers 455 services and 20,645 operations, up from 435 services and 19,463 operations on October 30.

### Breaking changes

The following removals affect 158 operations:

- **Proton and Lookout for Equipment:** The SDK no longer exports `@nomoss/aws-sdk/proton`, `@nomoss/aws-sdk/lookoutequipment` or their `/schemas` paths.
- **Network Firewall:** The client removes 20 methods for proxies, proxy configurations and proxy rules.
- **Glue:** The client removes `putAssetType` and `deleteAssetType`.

### S3 Tables and Outposts

Applications can now stream rows into an S3 table with `putRows`. After the first write, `getChannel` reports the approximate number of rows still buffered. The [AWS SDK core](https://github.com/Tradedal/nomoss/releases/tag/aws-sdk-core-v0.0.15) routes both requests to the account in the table ARN.

The S3 client now signs requests to regional Outposts access points with SigV4a.

[Compare bundle sizes and request latency for S3, Lambda and STS](https://github.com/Tradedal/nomoss/blob/v0.0.16/docs/benchmarks/aws-sdk.md).

## [0.0.15](https://github.com/Tradedal/nomoss/compare/aws-sdk-v0.0.14...aws-sdk-v0.0.15) (2026-12-23)

### Documentation

Updated service coverage and client configuration. Compatible with the new AWS SDK core.

## [0.0.14](https://github.com/Tradedal/nomoss/compare/v0.0.13...aws-sdk-v0.0.14) (2026-12-16)

### AWS SDK

Corrected Pipes and ELBv2 response handling and attribute limits. Three ELBv2 operations now return `void`: `AddTags`, `RemoveTags`, and `DeleteLoadBalancer`.
