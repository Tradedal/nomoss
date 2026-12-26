# Changelog

## [0.0.16](https://github.com/Tradedal/nomoss/compare/stripe-provider-v0.0.15...stripe-provider-v0.0.16) (2026-12-26)

The Stripe provider now adopts existing products, prices, billing portal configurations and webhooks by ID. Adoption preserves the original Stripe IDs and requires no changes to existing subscriptions or webhook signing secrets.

## [0.0.15](https://github.com/Tradedal/nomoss/compare/stripe-provider-v0.0.14...stripe-provider-v0.0.15) (2026-12-23)

Stripe webhook declarations now accept API versions `2026-11-18.endive` and `2026-12-16.endive`.

Stacks can subscribe a webhook to five new Terminal events. Stripe notifies the application when it approves or rejects an app version and when a reader deployment succeeds, fails or is deferred.

## [0.0.14](https://github.com/Tradedal/nomoss/compare/stripe-provider-v0.0.13...stripe-provider-v0.0.14) (2026-12-23)

### Documentation

Updated the package guide for TypeScript billing stacks.
