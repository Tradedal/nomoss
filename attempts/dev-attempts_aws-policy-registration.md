# Load the AWS policy a stack needs

## Tracker maintenance

Keep this section at the top of the tracker. Consolidate completed tasks into delivered outcomes and combine overlapping tasks as work progresses.

State what each task must deliver and how to verify the behavior. Compare the result with the original requirements before marking a task complete. Follow [Worktree handoffs](../docs/development/worktree-handoffs.md) when recording a reviewed commit and its integration target.

## Scope statement

A saved resource still needs a native policy after its declaration disappears. The AWS runtime must resolve that policy using the saved type and load it only when a command needs it.

## Direction

Use the existing resource schema and output validators and the policy's Effect Layer in the same stack runtime. Adding a policy must leave the resolver's composition unchanged.

## Completed work

- [x] The [checked-in registry](../providers/aws/generated/managementRegistry.ts) pairs each managed type with literal module paths for its declaration and policy. The [resolver](../providers/aws/management/resourcePolicies.ts) selects that entry from the saved type and registers its outputs in the stack runtime.
- [x] The [AWS policy workflow tests](../tests/aws/resourcePolicies.test.ts) show that a stack can tear down a saved Route Table after its declaration disappears. A type with no registered policy fails before contacting AWS.
- [x] Commit `a3ba5466` on `feat/route53-dns` supplies the policies referenced by the registry. The [AWS policy tracker](dev-attempts_aws-resource-management-repair.md#completed-work) records the build and live checks for the handoff to local `dev`.
- [x] The earlier registry compiler proved that a policy source's resource import could identify its schema exports. Commit `4d43126d` replaced that compiler with the checked-in registry. The current declaration generator publishes resource declarations; the older compiler checks are historical.

## Tasks

The [command resolution tracker](dev-attempts_aws-resource-command-resolution.md#future-policy-generation) owns future automation. That work needs a reliable source for the native operations, their identity arguments, and the response that establishes absence.

## References

[Resource management development](../docs/development/effect-native-development.md#develop-resource-management) defines the rules for generation and policy lifetimes. [Test Nomoss behavior](../docs/development/testing.md#resource-management-tests) defines the evidence required for saved state and resource removal. [AWS resource management repair](dev-attempts_aws-resource-management-repair.md) covers the policy rewrites independently of this registration work.
