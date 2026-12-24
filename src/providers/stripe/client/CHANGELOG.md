# Changelog

## [0.0.15](https://github.com/Tradedal/nomoss/compare/stripe-sdk-v0.0.14...stripe-sdk-v0.0.15) (2026-12-23)

The SDK moves from Stripe API `2026-10-28.endive` to `2026-12-16.endive`. It adds 32 operations for a total of 531.

**Terminal:** Applications can deploy an app version to a group of readers in stages. The client returned by `makeTerminalDeployPlansClient` can create and activate a deployment plan, pause the rollout or increase the percentage of readers that receive the update.

**Connect:** Platforms can now reverse their own account rejections through the v2 API.

**Signals:** Applications can request an account evaluation and retrieve the result by ID.

## [0.0.14](https://github.com/Tradedal/nomoss/compare/stripe-sdk-v0.0.13...stripe-sdk-v0.0.14) (2026-12-23)

### Documentation

Updated the package guide for direct Stripe API calls.
