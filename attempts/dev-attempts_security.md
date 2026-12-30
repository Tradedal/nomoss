# Deployment security

## Tracker maintenance

Keep this section at the top of the tracker. Consolidate completed tasks into delivered outcomes and combine overlapping tasks as the work progresses.

State the result each task must deliver and the behavior that establishes completion. Include acceptance conditions in the task. Follow [repository validation guidance](../docs/development/testing.md).

Before marking a task complete, compare the requested result and initial behavior with what the affected workflow now delivers. Confirm that it preserves the required existing behavior.

When handing off work from an agent worktree, record the branch, reviewed commit, target branch and validation results beside the affected task. Follow [Worktree handoffs](../docs/development/worktree-handoffs.md) to record the integration result.

## Scope statement

Nomoss needs to prevent accidental deletion of resources that a developer marks with `lifecycle: { protected: true }`. In production, the stack must refuse any plan that would delete a protected resource. A direct call through the Nomoss SDK must stop before the provider receives the delete request.

[Secrets management](../docs/design/secrets-management.md) is a separate feature. A deployment can read a credential through Effect configuration without copying the secret into the project or stack state.

## Direction

The application owns its Cedar files. [allow-delete.cedar](../policies/allow-delete.cedar) permits deletion and [prevent-destroy.cedar](../policies/prevent-destroy.cedar) forbids it for marked resources in production. The [Cedar service](../src/core/cedarPolicy.ts) loads the selected files and validates them against the supplied schema. The [resource binding](../src/core/cedar.ts) translates saved lifecycle facts into a request. The resource manager enforces the decision before changes reach a provider. See [Protect resources from deletion in production](../docs/design/deletion-protection.md) for setup.

The source branch is `feat/security` in `.nomoss/worktrees/security`. The review target is local `dev`.

The AWS generator check, Biome and the project TypeScript build passed. All 249 unit tests passed across the full run and a Yarn rerun of two code generation tests whose subprocesses had picked up Node 11. The local package build produced 11 archives. The release checks found no private paths, credential files or matching tokens. An additional search for private key headers matched two AWS schema patterns. Neither contained a private key.

## Completed work

- [x] The [macOS Keychain Layer](../src/core/keychain.ts) requests access to the dedicated Nomoss keychain. macOS handles authorization and the [lock policy](../docs/design/secrets-management.md#control-how-long-the-keychain-stays-unlocked). The previous test used a single keychain and could not detect a read from the login keychain. The [Stripe deployment test](../tests/unit/core/secrets.test.ts) now checks that denied access or a missing item stops provider setup even when another source has a working key. With access granted, Stripe accepts the dedicated keychain's credential despite a conflicting login item.

- [x] The [secret configuration Layer](../src/core/secrets.ts) supplies [StripeClientConfig](../src/providers/stripe/client/stripeClientConfig.ts) through its existing Effect configuration. The earlier tests passed an API key directly and could not detect an unintended fallback to the shell. The [deployment tests](../tests/unit/core/secrets.test.ts) now confirm that Stripe can create a product with the selected Keychain item despite a stale shell key. A missing item stops setup even with a working shell key. A missing AWS secret also stops setup, and a fresh deployment authenticates with the replacement key after rotation. These checks use synthetic credentials and local service fixtures.

## Tasks

### Resource deletion protection

- [x] Let the application change its policy independently of the resource manager and evaluator. The previous tests could pass with a hardcoded production rule. The [policy substitution test](../tests/unit/aws/cedar.test.ts) now supplies [a different rule](../tests/support/freeze.cedar) for the same unmarked resource in the same deployment. The rule blocks the request before the provider receives it. The original policy allows the same request to delete the resource.

- [x] Apply the same policy through the shared declaration and command paths. Earlier coverage could only detect a failure for one provider operation. The [network tests](../tests/unit/aws/cedar.test.ts) now prove that production rejects a stack teardown, a teardown reviewed in dev and a direct EC2 delete. The network remains available. Dev can destroy the same marked resource.
- [x] Preserve protection after the declaration disappears. The [stack and SDK tests](../tests/unit/aws/cedar.test.ts) check that removal, replacement and omission of the lifecycle setting leave saved ownership unchanged. A replacement cannot clear protection and delete the original in one update.
- [x] Check both SDK entry points before the first outbound delete. An unknown identity stops the request, while a known unprotected resource can be deleted.
- [x] Allow an explicit update to clear protection. Earlier tests only covered blocked deletions and deletion in development. The [production workflow test](../tests/unit/aws/cedar.test.ts) verifies that a preview leaves both stack and SDK deletion blocked. An update saves `protected: false` on the same VPC and the next stack deletion succeeds. A live run in the development account with the `prod` target confirmed that EC2 kept the same VPC through the update and removed it after deletion.
- [x] Recheck the saved flag before each AWS attempt. A successful first-attempt test would miss a stale decision after a transient failure. The [retry test](../tests/unit/aws/cedar.test.ts) saves a lock during backoff and verifies that the resource survives with only one request sent.
- [x] Cover providers that retire a resource through an update. The [Stripe test](../tests/unit/aws/management/stackComposition.test.ts) caught a direct request that bypassed the first implementation. The product now stays active after both stack teardown and direct deactivation are denied.
- [x] Protect both instances when a deployment reopens an interrupted replacement. Earlier recovery tests covered one instance per logical ID. The [recovery case](../tests/unit/aws/cedar.test.ts) reopens saved state with the original queue awaiting deletion and its replacement already created. Production rejects stack teardown and both direct SDK deletes. Both queues remain readable, and no delete reaches the provider fixture.
- [x] Generate AWS deletion candidates from CloudFormation handler permissions in the [management registry](../providers/aws/generated/managementRegistry.ts). The previous verb list missed account closure. The [SDK test](../tests/unit/aws/cedar.test.ts) now shows that Cedar denies `CloseAccount` for the protected account and the caller can still read its active status.
- [ ] Resolve remaining direct SDK gaps with provider metadata. Of 215 managed resource types, 172 have at least one candidate. The 15 SDK-only types lack Registry handlers and 28 Registry types have no distinct candidate after filtering. IAM permissions can differ from SDK operation names and some delete handlers need additional operations such as snapshot creation. The [request check](../providers/aws/management/deletionPolicy.ts) can reject those calls or fail to recognize a removal when the permission is missing. Managed removals use the lifecycle action independently of these candidates.

### Secrets management

- [ ] Check a full deployment with a synthetic key. Inspect process arguments, plans, saved state, logs, traces and errors for the value. Confirm that denied access stops deployment before a resource changes.
- [x] Keep recovery passwords out of process arguments. The [state secret service](../src/core/state/stateSecretService.ts) sends one command through standard input and rejects a command that would exceed the macOS input buffer. The earlier fixture accepted passwords in arguments and could miss this exposure. The [IAM recovery test](../tests/unit/core/state/stateSecretService.test.ts) now restores both the previous and pending passwords after an oversized write fails. It checks that the saved state and diff omit both passwords and that the error omits the rejected value. All nine local tests for state secrets, deployment credentials and domain registration passed with fixtures.
