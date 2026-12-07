# Who does what when Nomoss updates an IAM role?

An application author manages an existing AWS Identity and Access Management (IAM) role through Nomoss. The last declaration the author applied attached two managed policies to the role: one for logs and one for billing. The author now removes billing from the declaration and keeps logs. Editing the declaration changes what the author wants. The billing policy is still attached in AWS until someone calls IAM to detach it.

```mermaid
flowchart TB
  Schema["AWS CloudFormation schema for an IAM role"] -->|"Names the properties that require a new role"| Planner["Nomoss core: plan the change"]
  Planner -->|"Update the existing role"| Apply["Nomoss core: apply the plan"]
  Apply -->|"Send the previous and desired declarations"| Role["IAM role command policy"]
  Role -->|"Supply both declarations and read the attachments from IAM"| Compare["Shared function: reconcileResourceEntries"]
  Compare -->|"Select billing for removal"| Write["Role policy: call IAM to detach billing"]
  Write --> Check["Role policy: read the attachments again"]
  Check -->|"Report the confirmed update"| State["Nomoss core: save the updated role"]
```

## Resource Management

Does the author’s edit require a new role? Nomoss can answer that before it calls IAM. AWS publishes a CloudFormation schema for the role. The author edited the property called `ManagedPolicyArns`: each string in that list is the Amazon Resource Name (ARN) of a policy to attach. To decide whether the role itself must change, Nomoss needs a different part of the same schema: `createOnlyProperties` names the properties that AWS allows an author to set only when creating a role.

```json
{
  "properties": {
    "ManagedPolicyArns": {
      "type": "array",
      "uniqueItems": true,
      "insertionOrder": false,
      "items": { "type": "string" }
    }
  },
  "readOnlyProperties": ["/properties/Arn", "/properties/RoleId"],
  "createOnlyProperties": ["/properties/Path", "/properties/RoleName"],
  "primaryIdentifier": ["/properties/RoleName"]
}
```

The [Nomoss generator](../../../tools/awsServiceResources/resourceDeclarations.ts#L243) takes the path and name from that list and puts them in the [generated declaration for IAM roles](../../../providers/aws/generated/resources/iam/role.ts#L119) as reasons to replace a role. The author kept both the path and the name. Only the attachments changed, so the [Nomoss planning service, `ResourcePlanner`](../../../src/core/stack/planner.ts#L260), chooses an update to the existing role. This is work the AWS schema saves the IAM policy author: the planner already knows when a role needs replacement. The remaining question is which attachment the update should remove.

## Shared Resource Policies Management

The new declaration says to keep logs. Taken alone, it says nothing about why billing is attached in AWS. The previous declaration establishes that the application managed billing. The role’s current attachments tell Nomoss whether billing still needs to be detached. A policy that someone else attached to the role may also appear in IAM, but the application never named it in either declaration. Removing that policy would go beyond the author’s edit.

Nomoss [registers a command policy for IAM roles](../../../providers/aws/management/resourcePolicies.ts#L55). In this context, a command policy is the Nomoss implementation that carries out a plan for a particular kind of resource. The Effect `makeIamRoleManagement` constructs it. Inside that policy, the [function `reconcileAttachments`](../../../providers/aws/management/iam/role.ts#L246) passes the desired and previous attachments to the [shared function `reconcileResourceEntries`](../../../src/core/resource/resourceEntries.ts#L49). The role policy uses each ARN as the key for comparison. It also supplies the IAM calls that read and change attachments:

```typescript
reconcileResourceEntries(desired, previous, {
  key: Fn.identity,
  equivalent: Str.Equivalence,
  read: iam.listAttachedRolePoliciesPages({ RoleName }).pipe(
    Stream.runCollect,
    Effect.map(
      Arr.flatMap(({ AttachedPolicies = [] }) => AttachedPolicies),
    ),
    Effect.flatMap((attached) =>
      Effect.forEach(attached, ({ PolicyArn }) =>
        Schema.decodeUnknownEffect(attachedPolicyArn)(PolicyArn),
      ),
    ),
  ),
  write: (changed, removed) =>
    Effect.forEach(
      removed,
      (PolicyArn) =>
        ignoreMissing(iam.detachRolePolicy({ RoleName, PolicyArn })),
      { discard: true },
    ).pipe(
      Effect.flatMap(() =>
        Effect.forEach(
          changed,
          (PolicyArn) => iam.attachRolePolicy({ RoleName, PolicyArn }),
          { discard: true },
        ),
      ),
    ),
});
```

For this update, the shared function finds billing in the previous declaration and among the live attachments. Billing is absent from the desired declaration, so the function passes its ARN to the role policy for removal. Logs stays attached. Any attachment that the application never declared also stays. Another resource can reuse this comparison if it manages entries by key. The IAM role policy owns the choice to call `detachRolePolicy` and knows which role name and policy ARN AWS needs.

## Nomoss Core

After the detach call succeeds, the IAM role policy reads the attachments again to confirm that billing is gone and logs remains. Core needs that confirmation before it can save the new declaration as applied. The connection between the two domains starts with the update decision that core sent. Here is how the [Nomoss service that applies the plan, `ResourceStackLifecycle`](../../../src/core/stack/resourceStackLifecycle.ts#L308), includes both declarations in that decision:

```typescript
Match.tag("Update", ({ node, current }) =>
  PlanDecision.Update({ node, current }),
),
```

Here `current` is the saved role from the previous apply, when the application declared billing and logs. The value named `node` is the role the author now wants, with logs alone. Core supplies that history to the role policy. The role policy checks the result in IAM and reports the updated role. Core then [writes the result to stack state](../../../src/core/stack/resourceStackLifecycle.ts#L402), where it becomes the history for the next change.

Core [checks the policy’s reply](../../../src/core/stack/resourceStackLifecycle.ts#L337) before it records the update. The IAM policy checks which attachments remain in AWS. Core checks that the policy reported an update to the role. A deletion reply fails the apply and leaves the previous declaration available for retry.
