# Changelog

## [0.0.16](https://github.com/Tradedal/nomoss/compare/aws-sdk-v0.0.15...aws-sdk-v0.0.16) (2026-12-23)

### Breaking changes

The SDK removes 158 operations, including all operations for Proton and Lookout for Equipment. Imports from `@nomoss/aws-sdk/proton`, `@nomoss/aws-sdk/lookoutequipment` and their `/schemas` subpaths will fail after the upgrade.

The Network Firewall client drops 20 proxy operations. The Glue client drops `putAssetType` and `deleteAssetType`.

### S3 Tables and Outposts

The S3 Tables client now accepts rows through `putRows` and sends the required checksum. The first write creates the default channel. Before that write, `getChannel` returns `NotFoundException`. Afterward, it reports the channel state and the approximate number of rows that await a commit.

The S3 client now signs requests to regional Outposts access points with SigV4a.

### Service coverage

The SDK adds 22 clients and 1,340 operations, for a total of 455 clients and 20,645 operations.

The [December benchmark](https://github.com/Tradedal/nomoss/blob/v0.0.16/docs/benchmarks/aws-sdk.md) compares Nomoss and AWS SDK for JavaScript v3 on the same S3, Lambda and STS requests.

## [0.0.15](https://github.com/Tradedal/nomoss/compare/aws-sdk-v0.0.14...aws-sdk-v0.0.15) (2026-12-23)

### Documentation

Updated service coverage and client configuration. Compatible with the new AWS SDK core.

## [0.0.14](https://github.com/Tradedal/nomoss/compare/v0.0.13...aws-sdk-v0.0.14) (2026-12-16)

### AWS SDK

Corrected Pipes and ELBv2 response handling and attribute limits. Three ELBv2 operations now return `void`: `AddTags`, `RemoveTags`, and `DeleteLoadBalancer`.
