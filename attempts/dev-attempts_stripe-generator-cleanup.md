# Stripe generator cleanup

## Tracker maintenance

Keep this section at the top of each tracker. Consolidate completed tasks into delivered outcomes and combine overlapping tasks as the work progresses.

State the result each task must deliver and the behavior that establishes completion. Include acceptance conditions in the task. Follow repository validation guidance.

Before marking a task complete, compare the requested result and initial behavior with what the affected workflow now delivers. Confirm that it preserves the required existing behavior.

## Scope statement

Reduce generated Stripe schema duplication while preserving the public declarations, request validation, and modeled provider errors. The [unified resource generation tracker](dev-attempts_unified-resource-generation.md) owns catalog and lifecycle changes.

## Direction

Use Effect's `CodeDocument.Type` and `CodeDocument.runtime` as generated. Share a binding when constraints and annotations agree. The declaration schema accepts references where the catalog allows them; the request schema validates resolved provider values. Use `Schema.suspend` only where an initializer depends on a model that has yet to initialize. Keep the full supported API in the production command.

## Completed work

- [x] The generator compiles each resource's declaration and request schemas together. Both use the same generated validators while keeping separate public input schemas. Commit `01ffcd6` reduced the batch by 50,193 lines, including the new validator files. [PaymentIntent inputs](../src/providers/stripe/client/generated/resourceInputs/StripePaymentIntentPropsSchema.ts) · [Generator tests](../tests/stripe/stripeClientGenerator.test.ts)
- [x] The published clients retain named operation input, success, and error contracts. Grouped models preserve recursive validation, and application workflow tests use the production declarations and shared Layer. [Generation architecture](../docs/application/generation-architecture.md)

## Tasks

- [ ] Measure repeated scalar validators in the [Account models](../src/providers/stripe/client/generated/models/accounts.ts), starting with `Schema.isMaxCodePoints(5000)`. Share the compiled validator only where the constraints and annotations agree. Verify that the affected fields reject the same invalid values and report the line and byte change across all emitted files.
