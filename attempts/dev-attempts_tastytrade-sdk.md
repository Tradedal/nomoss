# Tastytrade SDK

## Tracker maintenance

Keep this section at the top of each tracker. Consolidate completed tasks into delivered outcomes and combine overlapping tasks as the work progresses.

State the result each task must deliver and the behavior that establishes completion. Include acceptance conditions in the task. Follow repository validation guidance.

Before marking a task complete, compare the requested result and initial behavior with what the affected workflow now delivers. Confirm that it preserves the required existing behavior.

## Scope statement

Generate the Tastytrade HTTP SDK from the public API reference and provide a CLI example that lists the accounts available to the configured OAuth session.

## Direction

Pin vendor document versions and checksums. Apply reviewed changes through the shared specification correction service. HTTP operations share one OAuth session, and backtesting calls use the vendor’s dedicated host.

## Completed work

- [x] Generate the SDK for the 97 operations in the public OpenAPI downloads and the separately documented public margin configuration. The example exposes account numbers and authority levels.

## Tasks

- [ ] Verify account discovery against the Tastytrade sandbox when live testing is scheduled. Confirm that the command lists the accessible account numbers and authority levels.

## References

- The [SDK example](../src/providers/tastytrade/README.md) shows how to configure OAuth and request accounts. The [account command](../examples/tastytrade/commands.ts) prints each account number and authority level.

- The [tastytrade API reference](https://developer.tastytrade.com/reference/) links the vendor downloads. The [source manifest](../tools/tastytrade/openapi-source.json) records the versions and checksums used for generation.
