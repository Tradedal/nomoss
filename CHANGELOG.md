# Changelog

## [0.0.7-dev.3](https://github.com/Tradedal/nomoss/compare/v0.0.7-dev.2...v0.0.7-dev.3) (2026-12-01)


### Bug Fixes

* **packaging:** keep build tools out of the npm install ([44b5ab5](https://github.com/Tradedal/nomoss/commit/44b5ab5730cde1126a8c893d4eeac7cd1dd32adc))

## [0.0.7-dev.2](https://github.com/Tradedal/nomoss/compare/v0.0.7-dev.1...v0.0.7-dev.2) (2026-12-01)


### Bug Fixes

* **aws:** reconcile S3 bucket access and delivery settings ([d07eb1b](https://github.com/Tradedal/nomoss/commit/d07eb1bb7f17ea3355e4eff97d0ddd596870b065))
* **packaging:** share Effect and remove the Redis runtime declaration ([77df636](https://github.com/Tradedal/nomoss/commit/77df636188a9afd369336170bddb07aaa144bfeb))

## [0.0.7-dev.1](https://github.com/Tradedal/nomoss/compare/v0.0.7-dev...v0.0.7-dev.1) (2026-12-01)


### Features

* **aws:** announce S3 Express sessions and CloudFront fixes ([144599b](https://github.com/Tradedal/nomoss/commit/144599bc32abd9a86c84a8f2d606cf200b132026))

## [0.0.7-dev](https://github.com/Tradedal/nomoss/compare/v0.0.6...v0.0.7-dev) (2026-12-01)


### Features

* **aws:** add Kinesis client with HTTP/2 event streaming ([4ef001b](https://github.com/Tradedal/nomoss/commit/4ef001b7a021d04852881e6b6fa2dcd5ca260345))
* **aws:** add Kinesis streaming and update package READMEs ([2cb78f9](https://github.com/Tradedal/nomoss/commit/2cb78f91bfaa5b624d52774196b6b457cf251db2))

## [0.0.6](https://github.com/Tradedal/nomoss/compare/v0.0.5...v0.0.6) (2026-12-01)


### Features

* **aws:** consolidate clients into @nomoss/aws ([e772fb0](https://github.com/Tradedal/nomoss/commit/e772fb0643370e00a005c88da52f06d8fd8bf83d))
* **aws:** honor custom URL flags and generate two service clients ([27859ec](https://github.com/Tradedal/nomoss/commit/27859ec5944c23a32beeeb8468d426d544f77ecf))
* **aws:** route S3 access point and Outposts ARNs ([967a5a6](https://github.com/Tradedal/nomoss/commit/967a5a627a94278189bc5e264f7c95b4d64b2ba0))


### Bug Fixes

* **aws:** derive REST JSON null handling with Effect ([d87b9a1](https://github.com/Tradedal/nomoss/commit/d87b9a1e560ed8a78877d2c9b4460a45174cb080))
* **aws:** refresh Projen metadata for SDK workspace ([e1d3bac](https://github.com/Tradedal/nomoss/commit/e1d3bac31f8b3c967804c3753c395cd26ad370fe))
* **ci:** keep Projen's Biome configuration stable ([7ca4225](https://github.com/Tradedal/nomoss/commit/7ca422542a3308225f235659716fcca541a96bc6))

## [0.0.5](https://github.com/Tradedal/nomoss/compare/v0.0.3...v0.0.5) (2026-11-28)


### Features

* **aws:** package native clients and verify IAM lifecycles ([#21](https://github.com/Tradedal/nomoss/issues/21)) ([2833ab2](https://github.com/Tradedal/nomoss/commit/2833ab29ca744a2aa67d7e507bb6eb64265b09e0))

## [0.0.3](https://github.com/Tradedal/nomoss/compare/v0.0.2...v0.0.3) (2026-11-25)


### Features

* prepare Nomoss experimental release ([7bc2186](https://github.com/Tradedal/nomoss/commit/7bc21868cd1f72166aff12cb33adeb52ffee1aa4))
* separate application stack composition ([4841c7d](https://github.com/Tradedal/nomoss/commit/4841c7d3caed064867b36ab8a44c822ebd76d37e))
* separate application stack composition ([aae61c4](https://github.com/Tradedal/nomoss/commit/aae61c4797f5e3652c0006d3fd575a49c3325fa8))


### Bug Fixes

* validate source correction paths through one lookup ([d44d90e](https://github.com/Tradedal/nomoss/commit/d44d90ee470ddb5578a236782be813532d488965))

## [0.0.2](https://github.com/Tradedal/nomoss/compare/v0.0.1...v0.0.2) (2026-07-18)


### Highlights

* Initial public Nomoss package release, with the `nomoss` executable and GitHub Actions trusted npm publishing.
* Effect-native planning, AWS resource reconciliation, and Stripe resource declarations use explicit provider operations and immutable collections.

### Compatibility

* No public API or resource-behavior changes.
