# Deployment security

## Tracker maintenance

Keep this section at the top of the tracker. Consolidate completed tasks into delivered outcomes and combine overlapping tasks as the work progresses.

State the result each task must deliver and the behavior that establishes completion. Include acceptance conditions in the task. Follow [repository validation guidance](../docs/development/testing.md).

Before marking a task complete, compare the requested result and initial behavior with what the affected workflow now delivers. Confirm that it preserves the required existing behavior.

When handing off work from an agent worktree, record the branch, reviewed commit, target branch and validation results beside the affected task. Follow [Worktree handoffs](../docs/development/worktree-handoffs.md) to record the integration result.

## Scope statement

[Secrets management](../docs/design/secrets-management.md) lets a deployment read a credential through Effect configuration without copying the secret into the project or stack state.

## Direction

The source branch is `feat/security` in `.nomoss/worktrees/security`. The review target is local `dev`.

## Completed work

- [x] The [macOS Keychain Layer](../src/core/keychain.ts) requests access to the dedicated Nomoss keychain. macOS handles authorization and the [lock policy](../docs/design/secrets-management.md#control-how-long-the-keychain-stays-unlocked). The previous test used a single keychain and could not detect a read from the login keychain. The [Stripe deployment test](../tests/unit/core/secrets.test.ts) now checks that denied access or a missing item stops provider setup even when another source has a working key. With access granted, Stripe accepts the dedicated keychain's credential despite a conflicting login item.

- [x] The [secret configuration Layer](../src/core/secrets.ts) supplies [StripeClientConfig](../src/providers/stripe/client/stripeClientConfig.ts) through its existing Effect configuration. The earlier tests passed an API key directly and could not detect an unintended fallback to the shell. The [deployment tests](../tests/unit/core/secrets.test.ts) now confirm that Stripe can create a product with the selected Keychain item despite a stale shell key. A missing item stops setup even with a working shell key. A missing AWS secret also stops setup, and a fresh deployment authenticates with the replacement key after rotation. These checks use synthetic credentials and local service fixtures.

## Tasks

### Secrets management

- [ ] Check a full deployment with a synthetic key. Inspect process arguments, plans, saved state, logs, traces and errors for the value. Confirm that denied access stops deployment before a resource changes.
- [x] Keep recovery passwords out of process arguments. The [state secret service](../src/core/state/stateSecretService.ts) sends one command through standard input and rejects a command that would exceed the macOS input buffer. The earlier fixture accepted passwords in arguments and could miss this exposure. The [IAM recovery test](../tests/unit/core/state/stateSecretService.test.ts) now restores both the previous and pending passwords after an oversized write fails. It checks that the saved state and diff omit both passwords and that the error omits the rejected value. All nine local tests for state secrets, deployment credentials and domain registration passed with fixtures.
