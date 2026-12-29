# AWS Organizations resource management

## Tracker maintenance

Keep this section at the top of the tracker. Consolidate completed tasks into delivered outcomes and combine overlapping tasks as the work progresses.

State the result each task must deliver and the behavior that establishes completion. Include acceptance conditions in the task. Follow repository validation guidance.

Before marking a task complete, compare the requested result and initial behavior with what the affected workflow now delivers. Confirm that it preserves the required existing behavior.

When handing off work from an agent worktree, record the branch, reviewed commit, target branch, and validation results beside the affected task. Follow [Worktree handoffs](../docs/development/worktree-handoffs.md) to record the integration result.

## Scope statement

A Nomoss stack must be able to declare an AWS organization, arrange accounts in organizational units (OUs) and manage the policies that apply to them. A stack can also adopt an existing resource by its AWS identity. Operators must be able to preview changes to the hierarchy and see which accounts a policy change affects.

## Direction

Adopt existing OUs and accounts by ID. Recreating an OU changes the ID that account placements and other resources use, even if the new OU has the same name. Preserve empty OUs and current parents during adoption. Show proposed moves in a separate plan. Manage reproducible policy documents, attachments and grants through the normal resource lifecycle.

Use the [generated resource declarations](../providers/aws/generated/resources/organizations/) and [Organizations client](../providers/aws/sdk/generated/clients/organizations/client.ts) through the [shared resource lifecycle](../docs/development/effect-native-development.md#resource-management-development). Compare each declaration with the [Organizations service model](../refs/aws-api-models/models/organizations/service/2016-11-28/organizations-2016-11-28.json) to identify persistent settings managed by separate operations.

## Completed work

- [x] The [management registry](../providers/aws/generated/managementRegistry.ts) selects policies for Organization, OrganizationalUnit, Account, Policy and ResourcePolicy from the saved AWS resource type. The [service manifest](../tools/awsServiceResources/sources/resources.json) requires a management policy for each Organizations declaration.
- [x] The [organization policy](../providers/aws/management/organizations/organization.ts) returns the management account and root identities. An outstanding all-features handshake reports its ID and state. An omitted feature set leaves an adopted organization's feature set unchanged.
- [x] The [OU policy](../providers/aws/management/organizations/organizationalUnit.ts) identifies the OU by ID and reads its parent before an update. It can rename and tag an OU without replacing it. It refuses a replacement creation and identifies children that prevent deletion.
- [x] The [account recovery case](../tests/unit/aws/organizations/account.test.ts) passed offline. AWS accepted the account request and the first status read failed. A retry used the saved request ID, returned the original account ID and left the next apply unchanged. If the stack saved an attempt but has no receipt, it refuses a second submission.
- [x] The [parent mappings](../tools/awsServiceResources/sources/resources.json) let an OU or account refer to its parent directly. Nomoss uses the organization's root ID or the parent OU's ID. The earlier test supplied literal IDs, so it could not detect an adoption read that used unresolved references. The [hierarchy case](../tests/unit/aws/organizations/hierarchy.test.ts) now adopts the organization, two nested OUs and an account at the root. The stack returned the original account and empty OU IDs, and a second apply had no changes. Reconciliation kept the account at the root before the move. After the move, the account inherited the expected policy. Reconciliation detected an external detachment. The account remained active in the nested OU after release.
- [x] On `feat/aws-organizations-management` for `dev`, the project compiler and scoped lint passed. The hierarchy case and five [adoption cases](../tests/unit/aws/management/adoption.test.ts) passed offline. The latter cover existing readers that supply an Effect directly.
- [x] The [policy implementation](../providers/aws/management/organizations/policy.ts) compares direct targets with the current and previous declarations. It confirms new attachments before withdrawing old ones, reads the remaining changes after a failed request and leaves unrelated targets in place. It refuses to edit an AWS-managed document.
- [x] The [resource policy implementation](../providers/aws/management/organizations/resourcePolicy.ts) checks the singleton's ID and compares parsed permission documents before an update or deletion. Creation refuses to overwrite an existing policy. The [permissions conflict case](../tests/unit/aws/organizations/resourcePolicy.test.ts) confirmed that an external edit prevented both an overwrite and a removal. The live document and the stack ownership record survived both failures.
- [x] The [adoption helper](../providers/aws/management/organizations/adoption.ts) accepts all five declarations. It checks the active organization and invokes the resource's normal read policy before the stack records an ownership claim. The account and organization management policies refuse destructive teardown.
- [x] The [public provider entry](../providers/aws/runtime.ts) exports the hierarchy service and the settings operations. The project type check and scoped Biome checks passed in the source checkout. All three offline Organizations stack cases passed with the DynamoDB tests on `release/aws-dxfeed-preview` for `dev` in `.nomoss/worktrees/aws-dynamodb-documents`.
- [x] The [Organizations model correction](../tools/awsServiceResources/sources/organizations.json) aligns the policy ARN suffix with `PolicyId`. The generated SDK passed its publication checks. A live Organizations workload that previously failed while decoding a customer-managed policy now reads the policy inventory and direct attachments, and confirms the policy document.
- [x] The [SDK error decoder](../providers/aws/sdk/client-core/awsResponseDecoder.ts) recognizes named throttling rejections independently of retry mode. A live Organizations inventory stopped when AWS returned `TooManyRequestsException` with HTTP 400 and no Smithy retryable trait. Previous SDK coverage exercised adaptive retry only. The [default-mode policy inventory case](../tests/unit/aws/sdk/awsClient.test.ts) now recovers from that rejection and returns the customer-managed policy with a valid eight-character ID suffix. All 23 SDK behavior cases and the project compiler passed on `feat/aws-organizations-management`.

- [x] A stack can now target an organization, OU or account directly in [a policy declaration](../providers/aws/generated/resources/organizations/policy.ts). The provider resolves the organization's root ID, the OU ID or the account ID. The [hierarchy case](../tests/unit/aws/organizations/hierarchy.test.ts) previously supplied a literal OU ID. It now targets the adopted OU and confirms that moving an account into that OU gives it the expected policy and that reconciliation detects a later detachment. The CLI also resolved an adopted organization to its root in a policy creation plan. The project type check and hierarchy test passed.

## Tasks

- [ ] Verify that recording a stateful resource in Nomoss leaves the existing deployment system operational. A later external change must appear in the next comparison without Nomoss writing to AWS or requiring the operator to disable the existing system.
- [ ] Verify that hierarchy adoption preserves OU IDs, including an empty OU, and all account placements. A missing OU must stop adoption before any creation or account move. Keep policy declarations and changes to their targets in the normal policy plan.
- [ ] Verify that a stack can adopt an existing account at its observed parent and later preview a move to a different OU. The first plan must preserve the account ID and parent. A missing adoption target must stop the operation before any account creation request.
- [ ] Verify the effect of an external ancestor change on a previously saved OU path and the account move precondition when another operation changes the source parent.
- [ ] Verify the [root and delegated administration operations](../providers/aws/management/organizations/settings.ts) against their acceptance conditions: show the policy attachments and delegated administrators affected by disabling access, preserve unowned registrations, and confirm the resulting settings. These operations are available to Effect programs; the offline CLI diff does not query AWS for them.
- [ ] Check that the CLI and an Effect program produce the same hierarchy plan and that removal can load the policy after the declaration disappears.
- [ ] Support updates to an existing account's name through the [AWS Account Management client](../providers/aws/sdk/generated/clients/account/client.ts). Verify the existing identity and use `GetAccountInformation` and `PutAccountName` with credentials authorized for that account. Keep account email changes separate from an ordinary update because `StartPrimaryEmailUpdate` and `AcceptPrimaryEmailUpdate` require a confirmation code.
- [ ] Manage the sign-in alias through the [IAM client](../providers/aws/sdk/generated/clients/iam/client.ts) in the selected account. Compare `ListAccountAliases` with the declaration. Leave a matching alias in place and report a failed read separately from an absent alias. Verify the account identity before changing the alias.

### Reduce the work required to register an AWS policy

- [x] [Source preparation](../tools/awsServiceResources/sourcePreparation.ts) verifies the pinned catalog and selects individual policies and managed services before metadata import for registry builds. The registry build published 214 bindings with the default Node heap. Full declaration generation still selects all definitions.
- [x] [Registry generation](../tools/compileAwsServiceResourceDeclarations.ts) saves fingerprints of successful export checks. Each fingerprint covers the compiler version, module path, expected names and source. A missing file fails the read. Changed names or source require another check. A clean run checked 420 imports in 12.05 seconds with 696 MiB peak resident memory. The next run checked zero imports in 6.44 seconds with 448 MiB peak resident memory. Both produced the same 214 registrations.

### Manage services across accounts

- [x] [Assignment adoption](../providers/aws/management/sso/adoption.ts) reads the permission set selection from the declaration graph. A stack supplies the ARN once. A live diff preserved every existing assignment.
- [x] The [assignment policy](../providers/aws/management/sso/assignment.ts) saves AWS creation and deletion request IDs before it checks status. The [stack case](../tests/unit/aws/sso/permissionSet.test.ts) recovered access after the first creation status read failed. An attempt without a receipt blocks another submission.

- [x] [Identity Center adoption](../providers/aws/management/sso/adoption.ts) confirmed the declared groups and permission sets against AWS. The SDK accepted the empty inline policy on reads. Reconciliation and the next diff preserved access.
- [x] The [permission set](../providers/aws/management/sso/permissionSet.ts) and [assignment](../providers/aws/management/sso/assignment.ts) policies use the SSO Admin client. Live reconciliation covered existing grants. The [stack test](../tests/unit/aws/sso/permissionSet.test.ts) covers the case where a changed policy has yet to reach the account. The failed rollout preserved the group's original access. Retry applied the revised policy under the same ARN and teardown revoked access.
- [x] The [access test](../tests/unit/aws/sso/permissionSet.test.ts) rejected a second stack's claim on the same grant. A change of principal planned the new grant before removal of the original one.
- [x] The [budget policy](../providers/aws/management/budgets/budget.ts) checks named cost budgets, fixed limits, notifications and subscribers through the [Budgets client](../providers/aws/sdk/generated/clients/budgets/client.ts). A budget and an inline SNS policy can reference a topic declaration directly.
- [x] AWS confirmed the deployed budget settings and topic permissions. The next diff reported no changes. SNS requires the recipient to confirm a new email subscription.
- [ ] Preview changes to the monthly limit and email recipient. Check which resources the plan updates or replaces before any further deployment.
- [ ] Check the existing management policies for resources that hold deployment assets, grant deployment access or require subscriber confirmation. Extend adoption where replacement would lose data, break a trust relationship or require a new confirmation. Confirm that the same physical resources remain in use after adoption and that the next plan is empty.
