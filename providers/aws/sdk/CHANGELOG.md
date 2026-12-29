# Changelog

## [0.0.19-dev](https://github.com/Tradedal/nomoss/compare/aws-sdk-v0.0.18...aws-sdk-v0.0.19-dev) (2026-12-29)


### Features

* **aws-sdk:** convert DynamoDB items and stream images to TypeScript documents ([84a7e9f](https://github.com/Tradedal/nomoss/commit/84a7e9ff96d9703457dd017e4adf2533ea1b9727))
* **aws:** manage organization access and account budgets ([ddb9c9d](https://github.com/Tradedal/nomoss/commit/ddb9c9da22615cad3e66ad02b8cf7653e57e058b))
* **aws:** promote Organizations, account access, budgets and DynamoDB support ([b224b19](https://github.com/Tradedal/nomoss/commit/b224b195c87a03199eb645dc0a5d6a837f2dbbea))

## [0.0.18](https://github.com/Tradedal/nomoss/compare/aws-sdk-v0.0.17...aws-sdk-v0.0.18) (2026-12-28)

The AppSync client now accepts empty tag maps on Event APIs, channel namespaces and custom domains. Kinesis shard subscriptions use the account in the consumer ARN. S3 Control now accepts empty success responses for access point policies and tags.

Use `describeAccountPoliciesPages` and `describeQueryDefinitionsPages` to read all pages of CloudWatch Logs account policies and saved queries.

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
