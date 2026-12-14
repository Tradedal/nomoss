## Tracker maintenance

Keep this section at the top of each tracker. Consolidate completed tasks into delivered outcomes and combine overlapping tasks as the work progresses.

State the result each task must deliver and the behavior that establishes completion. Include acceptance conditions in the task. Follow repository validation guidance.

Before marking a task complete, compare the requested result and initial behavior with what the affected workflow now delivers. Confirm that it preserves the required existing behavior.

When handing off work from an agent worktree, record the branch, reviewed commit, target branch, and validation results beside the affected task. Follow [Worktree handoffs](../docs/development/worktree-handoffs.md) to record the integration result.

## Scope statement

The AWS SDK exposes every modeled Lambda operation. The [URL policy](../providers/aws/management/lambda/url.ts) connects the generated URL declaration to the shared lifecycle. A stack must be able to deploy a packaged function, restrict invocation to a CloudFront distribution and publish the confirmed URL.

## Direction

Use the pinned Lambda model and the existing resource lifecycle. Keep the URL and each invocation grant independently owned. Stack outputs must remain available after an interrupted deployment.

## Completed work

- [x] The [Lambda client](../providers/aws/sdk/generated/clients/lambda/client.ts) exports all 88 operations in the pinned model. The complete client includes streaming invocation and all Function URL operations.
- [x] The [alias lifecycle test](../tests/aws/managementCoverage.test.ts) covers a stack that changes an existing URL from anonymous access to IAM. The provider read confirms the same URL, cleared CORS, and buffered responses. After the declaration is withdrawn, Lambda reports the URL absent and the stack has no saved ownership.
- [x] The [generated declaration](../providers/aws/generated/resources/lambda/url.ts) exposes the FunctionUrl and FunctionArn properties.
- [x] A signed CloudFront request reached the deployed function. An anonymous request to the same Function URL returned 403. A code update kept the original URL and both invocation permissions.
- [x] The [ownership test](../tests/aws/managementCoverage.test.ts) covers an independently recreated URL on the same function. Destroy reports an identity mismatch, leaves the replacement accessible and retains the original state for recovery.
- [x] A simulated failure after AddPermission left the accepted grant in the checkpoint. A retry rejected a statement with the original ID and a missing invocation condition. Restoring the accepted condition completed recovery without a second submission.
- [x] Asset preparation rejected a relative link outside the archive and a broken link. Publication of a package with internal dependencies succeeded.
- [x] A failed output writer left a confirmed URL in stack state. An unchanged CLI update supplied the same URL to the writer.

## Tasks

- [ ] Integrate the generated client dependency before the Lambda branch and run the full workspace checks on the integrated tree.

## References

[Pinned Lambda service model](../tools/awsServiceResources/sources/lambda.json) · [Resource lifecycle](../docs/application/resource-operations.md) · [AWS management policies](../tools/awsServiceResources/sources/resources.json)

## Handoff

Development is in .nomoss/worktrees/lambda-archive on feature/lambda-archive, based on feat/aws-remaining-sdk-clients at e968587e. The URL policy is in ce5a8d88. Commit 5009bae3 preserves permission statements during recovery. Commit c6131a67 adds package publication and output refresh. The target is local dev after that dependency integrates. The management, stack lifecycle, CLI and Lambda function suites passed 40 tests. The expanded management suite passed all nine cases including the added URL ownership case. The AWS event stream tests also passed. Biome and the TypeScript module publisher checked all nine changed source and test files. Both full project checks were stopped under memory pressure. The second run used a single checker and remained incomplete after five minutes.
