# Changelog

## [0.0.16](https://github.com/Tradedal/nomoss/compare/tastytrade-sdk-v0.0.15...tastytrade-sdk-v0.0.16) (2026-12-28)

The SDK now joins wrapped lines in order descriptions while preserving the spaces in option symbols.

## [0.0.15](https://github.com/Tradedal/nomoss/compare/tastytrade-sdk-v0.0.14...tastytrade-sdk-v0.0.15) (2026-12-23)

The SDK updates Account Status to 7.9.0, Market Sessions to 2.5.0, Risk Parameters to 3.74.2 and Transactions to 11.9.1.

The Orders reference clarifies the existing `strict-position-effect-validation` option. When there is no position to close, Tastytrade normally routes a sell-to-close order as sell-to-open. With strict validation enabled, Tastytrade rejects the order instead.

## [0.0.14](https://github.com/Tradedal/nomoss/compare/tastytrade-sdk-v0.0.13...tastytrade-sdk-v0.0.14) (2026-12-23)

### Documentation

Updated the package guide for brokerage service calls.
