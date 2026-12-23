# Changelog

## [0.0.16](https://github.com/Tradedal/nomoss/compare/aws-sdk-v0.0.15...aws-sdk-v0.0.16) (2026-12-23)


### Features

* **aws-sdk:** add 22 clients and support S3 Tables PutRows ([b2eafaf](https://github.com/Tradedal/nomoss/commit/b2eafafe449ea9e3db76fbe3de93e75f121003ba))

## [0.0.15](https://github.com/Tradedal/nomoss/compare/aws-sdk-v0.0.14...aws-sdk-v0.0.15) (2026-12-23)

### Documentation

Updated service coverage and client configuration. Compatible with the new AWS SDK core.

## [0.0.14](https://github.com/Tradedal/nomoss/compare/v0.0.13...aws-sdk-v0.0.14) (2026-12-16)

### AWS SDK

Corrected Pipes and ELBv2 response handling and attribute limits. Three ELBv2 operations now return `void`: `AddTags`, `RemoveTags`, and `DeleteLoadBalancer`.
