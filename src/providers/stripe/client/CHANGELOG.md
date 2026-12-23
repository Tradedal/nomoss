# Changelog

## [0.0.15](https://github.com/Tradedal/nomoss/compare/stripe-sdk-v0.0.14...stripe-sdk-v0.0.15) (2026-12-23)

### Stripe API 2026-12-16.endive

The SDK adds 32 operations and retains all 499 previous operations, for a total of 531.

### Terminal deployments

Applications can create a deployment plan for a group of Terminal readers. Import `makeTerminalDeployPlansClient` from `@nomoss/stripe-sdk/terminalDeployPlans` to activate the plan, pause it or advance it to the next rollout percentage.

### Account decisions

Connect platforms can now reverse their own account rejections through the v2 API. Restrictions that Stripe imposed remain in effect.

The SDK can request and retrieve account evaluations. It does not yet support the two Stripe operations that list account signals or retrieve one by ID.

## [0.0.14](https://github.com/Tradedal/nomoss/compare/stripe-sdk-v0.0.13...stripe-sdk-v0.0.14) (2026-12-23)

### Documentation

Updated the package guide for direct Stripe API calls.
