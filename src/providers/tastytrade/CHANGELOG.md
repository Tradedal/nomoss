# Changelog

## [0.0.16](https://github.com/Tradedal/nomoss/compare/tastytrade-sdk-v0.0.15...tastytrade-sdk-v0.0.16) (2026-12-28)


### Features

* release Nomoss 0.0.18 with AppSync, GraphQL and Clear Street ([6584d5f](https://github.com/Tradedal/nomoss/commit/6584d5f4dbdd1879ec7677072ca27f41af62ca54))
* release Nomoss 0.0.18 with AppSync, GraphQL and Clear Street ([6584d5f](https://github.com/Tradedal/nomoss/commit/6584d5f4dbdd1879ec7677072ca27f41af62ca54))


### Bug Fixes

* **tastytrade-sdk:** remove wrapped lines from order descriptions ([6a5d189](https://github.com/Tradedal/nomoss/commit/6a5d1891fcc409124eed986d761c886c4397f4e2))

## [0.0.15](https://github.com/Tradedal/nomoss/compare/tastytrade-sdk-v0.0.14...tastytrade-sdk-v0.0.15) (2026-12-23)

The SDK updates Account Status to 7.9.0, Market Sessions to 2.5.0, Risk Parameters to 3.74.2 and Transactions to 11.9.1.

The Orders reference clarifies the existing `strict-position-effect-validation` option. When there is no position to close, Tastytrade normally routes a sell-to-close order as sell-to-open. With strict validation enabled, Tastytrade rejects the order instead.

## [0.0.14](https://github.com/Tradedal/nomoss/compare/tastytrade-sdk-v0.0.13...tastytrade-sdk-v0.0.14) (2026-12-23)

### Documentation

Updated the package guide for brokerage service calls.
