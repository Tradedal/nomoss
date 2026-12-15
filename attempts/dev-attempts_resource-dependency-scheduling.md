# Start each resource after its prerequisites finish

## Tracker maintenance

Consolidate completed tasks into delivered outcomes. Record the behavior and checks that establish completion. Record branch and commit details at handoff using [Worktree handoffs](../docs/development/worktree-handoffs.md).

## Scope statement

Nomoss originally grouped apply actions by dependency depth. The planner first used those groups for both display and execution in `3aa58e54`. In the HTTP echo benchmark, the VPC was ready in 3.3 seconds. The subnet waited another 48.6 seconds for ACM to issue an unrelated certificate. Schedule create, update, and replacement actions using the prerequisites recorded on each resource.

The planner also selects dependents for targeted teardown and decides which removals can run before updates. Replace the manual teardown traversal with Effect Graph and evaluate its graph difference operation for finding withdrawn dependencies. Preserve deletion order, saved resource ownership, and update recovery.

## Direction

Keep the reviewed plan and stack lifecycle as the public API. The review can group actions by depth. Execution uses each action's own prerequisites and enforces the configured limit on active provider actions.

A dependent can use a provider value once its prerequisite records that value in stack state. For example, a subnet needs the VPC ID from EC2. Keep provider errors and recovery records. Apply processes ordinary deletions before create and update operations. When an update withdraws a dependency on a resource scheduled for deletion, apply waits for the create and update phase to succeed before deleting that resource and its removed prerequisites. Full stack teardown uses saved dependencies to remove consumers before their prerequisites.

## Completed work

- [x] Capture the false dependency in the [single stack trace](http://127.0.0.1:16686/trace/18b685704b34dbeed41b3d0f1876d70e) and identify the depth grouping in the [planner](../src/core/stack/planner.ts#L144).
- [x] Verify with [stack lifecycle tests](../tests/resourceStackLifecycle.test.ts#L1589) that apply records a dependent queue's URL before the provider confirms an unrelated queue. A failed prerequisite leaves both independent queues in stack state and leaves its dependent queue untouched. The previous progress tests covered queues with no dependencies.
- [x] Start each create, update, or replacement in [the stack lifecycle](../src/core/stack/resourceStackLifecycle.ts#L1363) after its own prerequisites finish. A resource takes a concurrency slot only when it can start. Both regressions passed in the 51-test focused run. The project type check and scoped lint passed.
- [x] Deploy a fresh HTTP echo stack in `us-east-2`. The subnet started 8 ms after the VPC finished and before ACM issued the certificate. Deploy took 3m 27s, down from 4m 17s. The immediate request returned HTTP 403. A follow-up returned the expected body about eight seconds after deploy exited.
- [x] Use `Graph.bfs` for [targeted teardown](../src/core/stack/planner.ts#L548). Ordinary apply supplies no teardown roots, so the planner returns an empty teardown list before indexing the graph. It also skips the traversal when all requested IDs are missing. The [planner regression](../tests/resourcePlanner.test.ts#L41) selects two signing keys and an already removed ID. The plan places their shared CloudFront key group once before either key and leaves the unrelated key out of the plan. The existing [CloudFront rotation](../tests/aws/cloudFrontKeyGroups.test.ts#L37) covers updating a key group before deleting a withdrawn key and destroying the remaining stack from saved state.
- [x] Evaluate `Graph.difference` for [deferred apply removals](../src/core/stack/planner.ts#L701). The planner compares each in-place update's last applied dependency IDs with its desired dependency IDs. For a saved instance without dependency IDs, it reads the legacy relationship references. A graph comparison would need to match resources by logical ID and treat all edges between the same ordered pair as one dependency. It would also need to preserve each saved edge's consumer generation so the planner could restrict the result to the instances selected for update. The existing graph of saved resources contains only resources scheduled for removal and therefore omits the consumers whose updates release them. Keep `Array.difference` for the comparison within each update. The planner also defers the prerequisites of each deferred resource when those prerequisites are scheduled for removal. [Apply executes deferred removals](../src/core/stack/resourceStackLifecycle.ts#L1687) after the create and update phase and replacement retirements succeed.

The focused run passed all 28 tests with `vitest run --pool forks --configLoader runner --no-cache tests/resourcePlanner.test.ts tests/resourceStackLifecycle.test.ts tests/aws/cloudFrontKeyGroups.test.ts`. The [CloudFront fixture](../tests/support/awsCloudFrontResponseFixture.ts#L568) rejects deletion of an in-use public key, so the rotation verifies that apply updates the key group first. The full `effect-tsgo tsc --build . --checkers 1` check and scoped Biome check passed.

## Tasks

- [ ] Integrate `fix/effect-graph-planner` from `.nomoss/worktrees/effect-graph-planner` into local `dev`. The reviewed code includes `f80c2b72` and the empty-root correction in `8c3be826`. Run the focused planner, lifecycle, and CloudFront rotation suites again on the merge commit.

## References

- The Effect Graph source documents the [start indexes accepted by `Graph.bfs`](../refs/effect/packages/effect/src/Graph.ts#L8011) and the [node and edge identities used by `Graph.difference`](../refs/effect/packages/effect/src/Graph.ts#L1209).
