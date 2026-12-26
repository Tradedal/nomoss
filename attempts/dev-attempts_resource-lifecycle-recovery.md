# Shared resource lifecycle and recovery

## Tracker maintenance

Keep this section at the top of each tracker. Consolidate completed tasks into delivered outcomes and combine overlapping tasks as the work progresses.

State the result each task must deliver and the behavior that establishes completion. Include acceptance conditions in the task. Follow repository validation guidance.

Before marking a task complete, compare the requested result and initial behavior with what the affected workflow now delivers. Confirm that it preserves the required existing behavior.

When handing off work from an agent worktree, record the branch, reviewed commit, target branch, and validation results beside the affected task. Follow [Worktree handoffs](../docs/development/worktree-handoffs.md) to record the integration result.

## Scope statement

When an apply or destroy stops partway through, the next run needs enough evidence to identify what the stack owns. This tracker covers saved state and recovery rules shared by providers. General interruption recovery is deferred. The [AWS policy tracker](dev-attempts_aws-resource-management-repair.md) covers individual AWS operations.

## Direction

Core saves the planned action and confirmed identity. Each provider policy defines what establishes that a request ran, that the object belongs to the stack, or that the object is gone. A recovery decision must preserve the object when ownership is uncertain.

## Completed work

- [x] The [shared lifecycle](../src/core/resource/resourceLifecycle.ts) checks identity before removal when the policy supplies an ownership rule. It waits for absence before releasing ownership and lets an update specify the identity it expects to confirm.
- [x] Commit `a3ba5466` on `feat/route53-dns` connects the lifecycle to the native AWS policies and updates the Stripe policy to use the same contract. The [AWS policy tracker](dev-attempts_aws-resource-management-repair.md#completed-work) records the handoff checks for local `dev`.

## Tasks

### Support TypeScript consumers with exact optional properties

- [ ] Make `nomoss/core` compile with TypeScript 7.1.2, `strict: true` and `exactOptionalPropertyTypes: true`. In Nomoss 0.0.16, [Delete and Destroy](../src/core/stack/resourceStackLifecycle.ts#L671) both pass `pendingUpdate` explicitly. When there is no unfinished update, the value is `undefined`. [ResourceRemoval](../src/core/resource/lifecycle.ts#L68) permits omission but requires a `ResourceNode` whenever the property is present. TypeScript reports TS2379 at lines 671 and 674.

The declaration compiles with those settings when it uses `readonly pendingUpdate?: ResourceNode | undefined`. Preserve the pending node during recovery because [IAM role removal](../providers/aws/management/iam/role.ts#L648) uses it to identify policies attached by an interrupted update. Verify the published package in a TypeScript project with those compiler settings.

### Recover interrupted changes

A retry should finish the original change without creating another object or touching a resource the stack does not own.

- [ ] Recover a create whose reply never arrived. The [create lifecycle](../src/core/resource/resourceLifecycle.ts#L212) resumes from a saved identity. When no identity was saved, establish which provider evidence permits a safe replay and what must be recorded before submission. An IAM role with the requested name could already belong to someone else. When ownership is uncertain, return a recovery error and retain the stack's record.
- [ ] Recover an update that installed a successor before Nomoss saved confirmation. [Gateway teardown](../providers/aws/management/ec2/vpcGatewayAttachment.ts#L248) currently uses the last confirmed gateway. An unconfirmed declaration alone cannot prove that the stack attached its successor. Retain evidence that lets teardown remove the attachment the stack installed while leaving an external attachment in place.

### Keep the policy contract clear

A provider author needs to know what core supplies, which facts the policy must establish before reporting success, and which evidence a later run can use.

- [ ] Document the command contract beside the API, using S3 and a second AWS policy to explain how both use the shared workflow.
- [ ] Let Effect infer error and dependency types where a shared signature only forwards them. Keep the identity and ownership rules in the public API and preserve confirmation and retry behavior through stack operations.

## References

- [Resource lifecycle contract](../docs/design/resource-operations.md)
- [AWS resource repair](dev-attempts_aws-resource-management-repair.md)
