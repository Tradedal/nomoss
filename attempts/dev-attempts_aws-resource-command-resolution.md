# Remove saved AWS resources after their declarations are gone

## Tracker maintenance

Keep this section at the top of the tracker. Consolidate completed tasks into delivered outcomes and keep acceptance conditions beside the work they apply to. Record reviewed commits and integration results according to [Worktree handoffs](../docs/development/worktree-handoffs.md).

## Scope statement

A user can remove a resource from the application and still ask Nomoss to tear it down. Core has the saved type and identity. The AWS provider uses the type to find a policy and the identity to address the owned resource.

## Direction

Use the [checked-in registry](../providers/aws/generated/managementRegistry.ts) and load the selected policy in the shared runtime. The [resolver](../providers/aws/management/resourcePolicies.ts) registers the policy's output schema when it first loads the policy. The policy calls the generated client, and the [shared lifecycle](../src/core/resource/resourceLifecycle.ts) checks ownership and confirms absence before releasing the saved identity.

## Completed work

- [x] The [Route Table teardown case](../tests/aws/resourcePolicies.test.ts#L83) removes a table from a fresh runtime with an empty declaration. The policy uses the saved table ID, and the stack clears ownership after confirming absence. IAM Role uses the same dispatch path and verifies the saved role ID before removing stack-owned attachments.
- [x] Imports load on demand. A fresh AWS runtime imported zero policy modules before dispatch. A live teardown of a VPC and route table loaded their policies and the shared EC2 tag service. The tested package includes the [stack service composition](../providers/aws/stack.ts). The [AWS policy tracker](dev-attempts_aws-resource-management-repair.md#completed-work) records current build and lifecycle results.

## Tasks

### Future policy generation

The checked-in policies already cover the resources Nomoss can manage today. Revisit generation when adding a resource would otherwise require repeating lifecycle rules that AWS publishes in a form the generator can use.

- [ ] When adding a resource warrants generation, prove that a stack can create it and then tear it down after its declaration is removed. Keep the typed policies for EC2 and IAM. Their AWS models describe individual calls, and the Registry lists allowed actions. Neither source tells Nomoss how to turn a saved resource ID into the requests for teardown.

Use the default runtime for the rehearsal. The generated policy must use the same saved identity and removal checks as a typed policy. See the [generator exception rule](../docs/development/effect-native-development.md#change-a-provider-generator) before adding a source or traversal.
