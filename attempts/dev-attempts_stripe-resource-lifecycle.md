# Stripe resource lifecycle

## Tracker maintenance

Record verified behavior under Completed work. Track new resource coverage and relationships in [Resource API maturity and stability](dev-attempts_unified-resource-generation.md).

## Scope statement

A stack must recover a Stripe create after losing the response and confirm updates or removal before changing saved ownership. The workflow must still work when the original declaration is gone.

## Direction

The [shared lifecycle](../src/core/resource/resourceLifecycle.ts) handles the create checkpoint, identity checks, and saved state. The [Stripe policy](../src/providers/stripe/management/resourcePolicy.ts) supplies the provider reads that confirm each operation.

## Completed work

- [x] Webhook recovery reuses the saved request and valid idempotency key. Changed inputs, credentials, or resource type and expired keys stop replay. A saved response can finish recovery without a second POST. Signing secrets remain protected when the stack uses external secret storage.
- [x] Product updates confirm the requested values on the saved Stripe ID. The policy rejects changes it cannot confirm before writing. Price updates verify lookup key transfers through a fresh provider read.
- [x] Webhook removal uses the saved ID after the declaration disappears. A denied confirmation preserves ownership, and a later 404 clears the record. Product retirement and Price replacement wait until the saved object becomes inactive. A Price replacement also waits until the lookup key is released.
- [x] The policy registry loads the requested Stripe policy from its resource type. The billing fixture rejects a portal offer with the wrong product or price, and the mixed stack test verifies that the published file contains the webhook ID returned by Stripe.

## Tasks

- [ ] Track additional Stripe lifecycle coverage under [Stripe resources](dev-attempts_unified-resource-generation.md#stripe-resources).

## References

The [stack lifecycle tests](../tests/resourceStackLifecycle.test.ts) exercise recovery, confirmation, and saved ownership. The [mixed stack test](../tests/aws/ec2Replacement.test.ts) exercises the EC2, Stripe, and file declarations together through the production stack.
