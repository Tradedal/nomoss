# AWS resource management repair

## Tracker maintenance

Keep this section at the top of each tracker. Consolidate completed tasks into delivered outcomes and combine overlapping tasks as the work progresses.

State the result each task must deliver and the behavior that establishes completion. Include acceptance conditions in the task. Follow repository validation guidance.

Before marking a task complete, compare the requested result and initial behavior with what the affected workflow now delivers. Confirm that it preserves the required existing behavior.

## Scope statement

AWS declarations and SDK clients are available for more types than the stack can manage. This tracker covers IAM and the AWS resources needed by the HTTP workload. The [AWS policy registration](../providers/aws/management/resourcePolicies.ts) lists the types the stack can manage.

## Direction

The CloudFormation Registry defines the writable inputs and read-only outputs. Each AWS resource policy owns its native requests and call order. Use the shared lifecycle for ownership, confirmation, state, and recovery. Validate the complete request before a destructive operation.

## Completed work

- [x] The current [IAM Role policy](../providers/aws/management/iam/role.ts) updates trust and reconciles inline policies, managed policy attachments, and tags. The [live Role case](../tests/aws/native/iam/role.integration.test.ts) verifies a trust update and confirmed removal using the saved role identity.
- [x] The [EC2 VPC policy](../providers/aws/management/ec2/vpc.ts) uses the shared lifecycle to save the VPC ID and confirm availability and removal. The [live VPC case](../tests/aws/native/ec2/vpc.integration.test.ts) verified the requested CIDR and removal from AWS and saved state.
- [x] The [Lambda Function policy](../providers/aws/management/lambda/function.ts) maps the Registry inputs to native operations and waits for configuration to finish before updating code. The [live function case](../tests/aws/native/lambda/function.integration.test.ts) checked the response after both updates at the saved ARN, then cleared the environment variable and confirmed teardown.

## Tasks

### Foundation Defects

- [ ] Make teardown account for owned entries applied during an unfinished update. The [state store](../src/core/state/stateStore.ts) gives teardown the previous node for an updating resource. Persist or recover the accepted pending entries so teardown removes them and preserves entries the stack never owned. Verify cleanup after interruption and after restarting the stack command.
- [ ] Make IAM replacement safe through retries. A native successor request that fails validation must leave the original role owned and available, including when the requested name already exists. With a distinct successor name, confirm that dependent policies move before the original role is removed. Keep the restart regression with the [planner change](../src/core/stack/planner.ts) and verify dependent order through stack execution.

### IAM and HTTP management

- [ ] Verify that changing a Role trust policy changes who can assume it. Show a denied STS call before apply and confirm the resulting target session with signed `GetCallerIdentity` after apply. Verify that setting and clearing one permission leaves unrelated permissions intact. Include an escaped policy document and compare it with the value IAM returns.
- [ ] Register API Gateway and Lambda invocation permission management for the [HTTP workload](dev-attempts_aws-management-acceleration.md#tasks). Support the full writable schemas, including OpenAPI definitions, API CORS and tags, integration TLS and response parameters, and stage access logging and tags. Preserve Route target translation, Model document handling, and unrelated routes.
- [ ] Implement IAM Group changes that update its path and its inline and managed policies in one apply. The Group policy owns that call sequence and the shared lifecycle retains confirmation and recovery. Verify that the stack finishes an interrupted update and removes only the policies it owns. Add other IAM policies in the order the [resource generation backlog](dev-attempts_aws-smithy-resource-generation.md#tasks) needs them.

## References

- [Develop resource management](../docs/development/effect-native-development.md#develop-resource-management)
- [IAM declarations](../providers/aws/generated/resources/iam/)
