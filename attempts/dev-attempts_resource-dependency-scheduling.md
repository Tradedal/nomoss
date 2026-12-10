# Start each resource after its prerequisites finish

## Tracker maintenance

Consolidate completed tasks into delivered outcomes. Record the behavior and checks that establish completion. Record branch and commit details at handoff using [Worktree handoffs](../docs/development/worktree-handoffs.md).

## Scope statement

Nomoss originally grouped apply actions by dependency depth. The planner first used those groups for both display and execution in `3aa58e54`. In the HTTP echo benchmark, the VPC was ready in 3.3 seconds. The subnet waited another 48.6 seconds for ACM to issue an unrelated certificate. Schedule create, update, and replacement actions using the prerequisites recorded on each resource.

## Direction

Keep the reviewed plan and stack lifecycle as the public API. The review can group actions by depth. Execution uses each action's own prerequisites and enforces the configured limit on active provider actions.

A dependent can use a provider value once its prerequisite records that value in stack state. For example, a subnet needs the VPC ID from EC2. Keep provider errors and recovery records. Remove resources marked for deletion before create and update operations. Remove old instances after replacement and during destroy in reverse dependency order.

## Completed work

- [x] Capture the false dependency in the [single stack trace](http://127.0.0.1:16686/trace/18b685704b34dbeed41b3d0f1876d70e) and identify the depth grouping in the [planner](../src/core/stack/planner.ts#L176).
- [x] Verify with [stack lifecycle tests](../tests/resourceStackLifecycle.test.ts#L1589) that apply records a dependent queue's URL before the provider confirms an unrelated queue. A failed prerequisite leaves both independent queues in stack state and leaves its dependent queue untouched. The previous progress tests covered queues with no dependencies.
- [x] Start each create, update, or replacement in [the stack lifecycle](../src/core/stack/resourceStackLifecycle.ts#L1363) after its own prerequisites finish. A resource takes a concurrency slot only when it can start. Both regressions passed in the 51-test focused run. The project type check and scoped lint passed.
- [x] Deploy a fresh HTTP echo stack in `us-east-2`. The subnet started 8 ms after the VPC finished and before ACM issued the certificate. Deploy took 3m 27s, down from 4m 17s. The immediate request returned HTTP 403. A follow-up returned the expected body about eight seconds after deploy exited.

## Tasks

All tasks are complete.
