# AWS workload delivery

## Tracker maintenance

Keep this section at the top of each tracker. Consolidate completed tasks into delivered outcomes and combine overlapping tasks as the work progresses.

State the result each task must deliver and the behavior that establishes completion. Include acceptance conditions in the task. Follow repository validation guidance.

Before marking a task complete, compare the requested result and initial behavior with what the affected workflow now delivers. Confirm that it preserves the required existing behavior.

## Scope statement

Verify the workloads Nomoss can deploy through its registered AWS policies. The [AWS provider registration](../providers/aws/management/resourcePolicies.ts) currently lists IAM Role. The [management repair tracker](dev-attempts_aws-resource-management-repair.md#tasks) owns adding the policies and fixing lifecycle behavior. This tracker owns the application checks once those policies are available.

## Direction

Run the stack through its public commands and verify what the workload does after apply. Use the [existing AWS fixture](../docs/development/testing.md#test-aws-workflows). Confirm that updates preserve the expected provider IDs and that teardown removes owned resources while leaving the test environment intact.

## Completed work

- [x] The [IAM Role integration case](../tests/aws/native/iam/role.integration.test.ts) verifies a trust update at the same role ID and confirms removal from AWS and stack state.

## Tasks

- [ ] Verify the HTTP workload once the stack can manage its API, route, integration, stage, Lambda function, and invocation permission. Deploy the ZIP from the integration S3 bucket. Invoke the original route after setting, changing, and clearing function configuration and after updating the ZIP. Deleting the route must revoke its invocation permission and preserve unrelated routes. Teardown must remove the API and function and preserve the fixture bucket and artifact.

## References

- [Resource lifecycle operations](../docs/application/resource-operations.md)
- [Structure resource management tests](../docs/development/testing.md#structure-resource-management-tests)
- [AWS resource generation backlog](dev-attempts_aws-smithy-resource-generation.md#tasks)
