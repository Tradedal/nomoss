# Changelog

## [0.0.15](https://github.com/Tradedal/nomoss/compare/stripe-provider-v0.0.14...stripe-provider-v0.0.15) (2026-12-23)

### Stripe Terminal webhooks

A stack can now configure Stripe to notify an application when a Terminal reader deployment succeeds, fails or is deferred. For example, add `terminal.reader.deployment_failed` to the webhook's `enabled_events` to receive failure notifications. Stripe can also notify the application when it approves or rejects an app version.

Webhook declarations now accept `2026-11-18.endive` and `2026-12-16.endive` for `api_version`.

## [0.0.14](https://github.com/Tradedal/nomoss/compare/stripe-provider-v0.0.13...stripe-provider-v0.0.14) (2026-12-23)

### Documentation

Updated the package guide for TypeScript billing stacks.
