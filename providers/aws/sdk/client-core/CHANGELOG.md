# Changelog

## [0.0.18-dev](https://github.com/Tradedal/nomoss/compare/aws-sdk-core-v0.0.17-dev...aws-sdk-core-v0.0.18-dev) (2026-12-29)


### Features

* **aws:** manage organization access and account budgets ([#103](https://github.com/Tradedal/nomoss/issues/103)) ([4ea9c96](https://github.com/Tradedal/nomoss/commit/4ea9c96160e75e0aefa5b58d24ccfdc867b0d746))

## [0.0.17-dev](https://github.com/Tradedal/nomoss/compare/aws-sdk-core-v0.0.14-dev...aws-sdk-core-v0.0.17-dev) (2026-12-27)

Set `retryMode` to `"adaptive"` to slow requests on a throttled client. The limit applies to the next operation on that client and recovers after successful responses. Other clients keep their own rates. Standard retries remain the default.

AWS Query now accepts an empty result element when RDS acknowledges a request to deregister proxy targets.

## [0.0.14-dev](https://github.com/Tradedal/nomoss/compare/aws-sdk-core-v0.0.13...aws-sdk-core-v0.0.14-dev) (2026-12-17)


### Bug Fixes

* **aws-sdk-core:** make source imports compatible with strict TypeScript ([16dca41](https://github.com/Tradedal/nomoss/commit/16dca41279e19ab029c4c5e9004b97eeb9f2bfbd))
