# AWS Organizations resource management

## Tracker maintenance

Keep this section at the top of the tracker. Consolidate completed tasks into delivered outcomes and combine overlapping tasks as the work progresses.

State the result each task must deliver and the behavior that establishes completion. Include acceptance conditions in the task. Follow repository validation guidance.

Before marking a task complete, compare the requested result and initial behavior with what the affected workflow now delivers. Confirm that it preserves the required existing behavior.

When handing off work from an agent worktree, record the branch, reviewed commit, target branch, and validation results beside the affected task. Follow [Worktree handoffs](../docs/development/worktree-handoffs.md) to record the integration result.

## Scope statement

A Nomoss stack must be able to declare an AWS organization, arrange accounts in organizational units (OUs) and manage the policies that apply to them. A stack can also adopt an existing resource by its AWS identity. Operators must be able to preview changes to the hierarchy and see which accounts a policy change affects.

## Direction

Use the [generated resource declarations](../providers/aws/generated/resources/organizations/) and [Organizations client](../providers/aws/sdk/generated/clients/organizations/client.ts) through the [shared resource lifecycle](../docs/development/effect-native-development.md#resource-management-development). Compare each declaration with the [Organizations service model](../refs/aws-api-models/models/organizations/service/2016-11-28/organizations-2016-11-28.json) to identify persistent settings managed by separate operations.

## Completed work

- [x] The [management registry](../providers/aws/generated/managementRegistry.ts) selects policies for Organization, OrganizationalUnit, Account, Policy and ResourcePolicy from the saved AWS resource type. The [service manifest](../tools/awsServiceResources/sources/resources.json) requires a management policy for each Organizations declaration.
- [x] The [organization policy](../providers/aws/management/organizations/organization.ts) returns the management account and root identities. An outstanding all-features handshake reports its ID and state. An omitted feature set leaves an adopted organization's feature set unchanged.
- [x] The [OU policy](../providers/aws/management/organizations/organizationalUnit.ts) identifies the OU by ID and reads its parent before an update. It can rename and tag an OU without replacing it. It refuses a replacement creation and identifies children that prevent deletion.
- [x] The [account recovery case](../tests/unit/aws/organizations/account.test.ts) passed offline. AWS accepted the account request and the first status read failed. A retry used the saved request ID, returned the original account ID and left the next apply unchanged. If the stack saved an attempt but has no receipt, it refuses a second submission.
- [x] The [hierarchy case](../tests/unit/aws/organizations/hierarchy.test.ts) passed offline. It adopted a member account, confirmed that the next apply had no changes, and attached a policy directly to a nested OU. The move preview followed a continuation token on an empty page. After the move, the account inherited the policy through the expected OU path. Removing the attachment outside the stack caused reconciliation to report drift. The account remained active in the same nested OU after the stack released it.
- [x] The [policy implementation](../providers/aws/management/organizations/policy.ts) compares direct targets with the current and previous declarations. It confirms new attachments before withdrawing old ones, reads the remaining changes after a failed request and leaves unrelated targets in place. It refuses to edit an AWS-managed document.
- [x] The [resource policy implementation](../providers/aws/management/organizations/resourcePolicy.ts) checks the singleton's ID and compares parsed permission documents before an update or deletion. Creation refuses to overwrite an existing policy. The [permissions conflict case](../tests/unit/aws/organizations/resourcePolicy.test.ts) confirmed that an external edit prevented both an overwrite and a removal. The live document and the stack ownership record survived both failures.
- [x] The [adoption helper](../providers/aws/management/organizations/adoption.ts) accepts all five declarations. It checks the active organization and invokes the resource's normal read policy before the stack records an ownership claim. The account and organization management policies refuse destructive teardown.
- [x] The [public provider entry](../providers/aws/runtime.ts) exports the hierarchy service and the settings operations. The project type check and scoped Biome checks passed in the source checkout. All three offline Organizations stack cases passed with the DynamoDB tests on `release/aws-dxfeed-preview` for `dev` in `.nomoss/worktrees/aws-dynamodb-documents`.

## Tasks

- [ ] Verify the effect of an external ancestor change on a previously saved OU path and the account move precondition when another operation changes the source parent.
- [ ] Verify the [root and delegated administration operations](../providers/aws/management/organizations/settings.ts) against their acceptance conditions: show the policy attachments and delegated administrators affected by disabling access, preserve unowned registrations, and confirm the resulting settings. These operations are available to Effect programs; the offline CLI diff does not query AWS for them.
- [ ] Check that the CLI and an Effect program produce the same hierarchy plan and that removal can load the policy after the declaration disappears.
