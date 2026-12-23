# Changelog

## [0.0.15](https://github.com/Tradedal/nomoss/compare/aws-sdk-v0.0.14...aws-sdk-v0.0.15) (2026-12-23)


### Bug Fixes

* **aws-sdk:** document service coverage and client configuration ([bf02dee](https://github.com/Tradedal/nomoss/commit/bf02deecd57936e9426edb55b5ac93fa23273201))

## [0.0.14](https://github.com/Tradedal/nomoss/compare/v0.0.13...aws-sdk-v0.0.14) (2026-12-16)

### AWS SDK

Corrected Pipes and ELBv2 response handling and attribute limits. Three ELBv2 operations now return `void`: `AddTags`, `RemoveTags`, and `DeleteLoadBalancer`.
