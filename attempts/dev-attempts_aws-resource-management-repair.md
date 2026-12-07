# AWS resource management repair

## Tracker maintenance

Keep this section at the top of each tracker. Consolidate completed tasks into delivered outcomes and combine overlapping tasks as the work progresses.

State the result each task must deliver and the behavior that establishes completion. Include acceptance conditions in the task. Follow repository validation guidance.

Before marking a task complete, compare the requested result and initial behavior with what the affected workflow now delivers. Confirm that it preserves the required existing behavior.

When handing off work from an agent worktree, record the branch, reviewed commit, target branch, and validation results beside the affected task. Follow [Worktree handoffs](../docs/development/worktree-handoffs.md) to record the integration result.

## Scope statement

Start with the contract between Nomoss core and the policies that manage AWS resources. Core validates command results before it saves state. The S3 policy uses documented Effect services to validate and apply its configuration. Verify that the native policies honor those contracts under a failed apply, then review the [other registered AWS policies](../providers/aws/management/resourcePolicies.ts).

Finish the core and policy repairs before resuming [native Route 53](dev-attempts_aws-route53-resource-management.md).

## Direction

Core decides which resource action to take, checks that the provider reports the result of that action, and saves the result or the information needed to retry. The resource policy decides what AWS requests to send and what to observe before it can report success. Document that division on the core API and document AWS rules beside the policy operations they affect.

Let TypeScript infer Effect success values, errors, and service requirements from composition. Keep request validation ahead of mutations that depend on it. Share behavior after a second resource demonstrates that it needs the same contract. The [resource management guide](../docs/development/effect-native-development.md#develop-resource-management) describes how to review that decision.

## Completed work

- [x] The current [IAM Role policy](../providers/aws/management/iam/role.ts) updates trust and reconciles inline policies, managed policy attachments, and tags. The [live Role case](../tests/aws/native/iam/role.integration.test.ts) verifies a trust update and confirmed removal using the saved role identity.
- [x] The [EC2 VPC policy](../providers/aws/management/ec2/vpc.ts) uses the shared lifecycle to save the VPC ID and confirm availability and removal. The [live VPC case](../tests/aws/native/ec2/vpc.integration.test.ts) verified the requested CIDR and removal from AWS and saved state.
- [x] The [Lambda Function policy](../providers/aws/management/lambda/function.ts) maps the Registry inputs to native operations and waits for configuration to finish before updating code. The [live function case](../tests/aws/native/lambda/function.integration.test.ts) checked the response after both updates at the saved ARN, then cleared the environment variable and confirmed teardown.

- [x] The [stack lifecycle service](../src/core/stack/resourceStackLifecycle.ts#L337) checks the provider's reply against the action it sent. The [queue stack tests](../tests/resourceStackLifecycle.test.ts) cover two cases the existing workflow missed: a deletion reply leaves the previously applied settings available for retry, and a later failure leaves a newly created prerequisite available to the queue that now uses it.

- [x] The [native lifecycle service](../src/core/resource/resourceLifecycle.ts) checks identity before deletion and accepts the expected identity as a separate argument when it confirms an update. The [EC2 gateway policy](../providers/aws/management/ec2/vpcGatewayAttachment.ts) uses that API to confirm the new attachment without modifying the saved node.

- [x] The [S3 configuration service](../providers/aws/management/s3/bucketConfiguration.ts) composes separate operations for bucket settings. Preparation returns validated requests that the policy uses after creation. The [S3 management guide](../providers/aws/README.md#s3-bucket-management) explains the requirement for explicit ownership controls before an application can declare an ACL grant.


- [x] An application can correct a malformed IAM trust document and update the same role on its next apply. It can also remove the role immediately after the rejection. When IAM accepts a policy attachment and confirmation fails, a new runtime can finish teardown after the first attempt fails. The [stack lifecycle service](../src/core/stack/resourceStackLifecycle.ts) restores the last confirmed record when policy validation rejects a fresh update and retains the original request when provider changes are possible.

- [x] A failed queue removal remains eligible for teardown even if the next apply declares the same queue. The [stack recovery test](../tests/resourceStackLifecycle.test.ts) verifies that apply reports the unfinished removal and that a new destroy can complete it. Eleven local IAM, stack, planner, and EC2 replacement tests passed. The recovery repair is in the same worktree for review.

## Tasks

### Foundation Defects

- [ ] Verify IAM update and teardown recovery in an isolated AWS account. Correct a rejected trust document and confirm that apply updates the existing role. Interrupt an update after it attaches a managed policy, then retry teardown after a failed removal. Verify that Nomoss detaches the managed policy and preserves a policy attached outside Nomoss.
- [ ] Resolve the `unknown` service requirement reported by the Effect TypeScript check on the [native lifecycle service](../src/core/resource/resourceLifecycle.ts). Identify the public method that exposes this requirement and give its caller an inferred Effect type with named dependencies. Verify that both IAM and EC2 can use the API through their provider Layers.
- [ ] Verify the new update API on IAM and EC2 in an isolated AWS account. Change a role's attachments while preserving its identity. Change the gateway attachment and confirm the new identity. Interrupt the attachment change and verify that the next apply uses the saved identity to recover.
- [ ] Verify that native AWS removal skips a confirmed absent object and issues no delete request after an identity mismatch. Exercise the public stack operation with the saved identity.

### AWS policy repair

- [ ] Verify the S3 configuration services through stack apply in an isolated AWS account. Check that invalid configuration stops before a write. Verify that the logging bucket needs an explicit ownership rule for its ACL and that switching it to `BucketOwnerEnforced` removes the previously declared grant. Set and clear a managed setting and verify that unrelated tags remain.
- [ ] Follow create, update, and removal through the other registered AWS policies. Record a finding against the affected operation when a policy repeats a decision core already makes, skips a lifecycle guarantee, or sends AWS-specific decisions into core. Repair each confirmed case in the part that owns the decision. Verify through the affected stack operation that the provider uses the saved identity, checks the requested change, and leaves state available for retry when the operation fails.
- [ ] Document the command policy contract alongside the API. State what core sends, what each policy must establish before returning success, and what core records on success or retains for retry. Use the S3 policy and a second AWS policy to verify that the contract expresses each resource's AWS operations without requiring either policy to reproduce the stack workflow. Follow the [source documentation guide](../docs/development/code-documentation.md).

### IAM and HTTP management

- [ ] Make IAM replacement safe through retries. A native successor request that fails validation must leave the original role owned and available, including when the requested name already exists. With a distinct successor name, confirm that dependent policies move before the original role is removed. Keep the restart regression with the [planner change](../src/core/stack/planner.ts) and verify dependent order through stack execution.
- [ ] Verify that changing a Role trust policy changes who can assume it. Show a denied STS call before apply and confirm the resulting target session with signed `GetCallerIdentity` after apply. Verify that setting and clearing one permission leaves unrelated permissions intact. Include an escaped policy document and compare it with the value IAM returns.
- [ ] Register API Gateway and Lambda invocation permission management for the [HTTP workload](dev-attempts_aws-management-acceleration.md#tasks). Support the full writable schemas, including OpenAPI definitions, API CORS and tags, integration TLS and response parameters, and stage access logging and tags. Preserve Route target translation, Model document handling, and unrelated routes.
- [ ] Implement IAM Group changes that update its path and its inline and managed policies in one apply. The Group policy owns that call sequence and the shared lifecycle retains confirmation and recovery. Verify that the stack finishes an interrupted update and removes only the policies it owns. Add other IAM policies in the order the [resource generation backlog](dev-attempts_aws-smithy-resource-generation.md#tasks) needs them.

## References

- [Develop resource management](../docs/development/effect-native-development.md#develop-resource-management)
- [IAM declarations](../providers/aws/generated/resources/iam/)
