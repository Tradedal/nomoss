# Changelog

## [0.0.15](https://github.com/Tradedal/nomoss/compare/tastytrade-sdk-v0.0.14...tastytrade-sdk-v0.0.15) (2026-12-23)

### Order validation

The Orders documentation clarifies how Tastytrade handles orders when there is no position to close. With `strict-position-effect-validation` at its default of `false`, Tastytrade routes a sell-to-close order as sell-to-open and a buy-to-close order as buy-to-open. Set the flag to `true` to reject either order instead.

### Specification versions

| Specification | Previous version | New version |
| --- | --- | --- |
| Account Status | 7.8.5 | 7.9.0 |
| Market Sessions | 2.3.0 | 2.5.0 |
| Orders | 0.0.1 | 0.0.1 (documentation only) |
| Risk Parameters | 3.72.1 | 3.74.2 |
| Transactions | 11.9.0 | 11.9.1 |

## [0.0.14](https://github.com/Tradedal/nomoss/compare/tastytrade-sdk-v0.0.13...tastytrade-sdk-v0.0.14) (2026-12-23)

### Documentation

Updated the package guide for brokerage service calls.
