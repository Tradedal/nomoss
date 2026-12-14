## Tracker maintenance

Keep this section at the top of each tracker. Consolidate completed tasks into delivered outcomes and combine overlapping tasks as the work progresses.

State the result each task must deliver and the behavior that establishes completion. Include acceptance conditions in the task. Follow repository validation guidance.

Before marking a task complete, compare the requested result and initial behavior with what the affected workflow now delivers. Confirm that it preserves the required existing behavior.

When handing off work from an agent worktree, record the branch, reviewed commit, target branch, and validation results beside the affected task. Follow [Worktree handoffs](../docs/development/worktree-handoffs.md) to record the integration result.

## Scope statement

A stack must be able to deploy a Lambda ZIP, restrict access to its Function URL and publish the confirmed address. A failed output write must leave enough saved state for the operator to retry.

## Direction

The generated Lambda client supplies the provider requests. The shared lifecycle owns resource state, so an operator can retry with the same URL and grants. An output writer runs after the stack saves that state.

## Completed work

- [x] The [alias lifecycle test](../tests/aws/managementCoverage.test.ts) covers a stack that changes an existing URL from anonymous access to IAM. The provider read confirms the same URL, cleared CORS, and buffered responses. After the declaration is withdrawn, Lambda reports the URL absent and the stack has no saved ownership.
- [x] The [ownership test](../tests/aws/managementCoverage.test.ts) covers a URL recreated outside the stack. Destroy reports a mismatch, preserves the replacement and retains the original ownership record.
- [x] In a live check, CloudFront reached the deployed function with a signed request. Lambda returned 403 for an anonymous request. A code update kept the same URL and both grants.
- [x] A manual recovery check interrupted creation after Lambda accepted a grant. A retry refused a statement with the same ID and a missing invocation condition. With the original condition restored, the stack completed recovery.
- [x] A manual package check uploaded a ZIP with relative links inside the archive. Asset preparation rejected broken links and links to targets outside the package. A separate CLI check confirmed that an unchanged update recovered the saved URL after an output write failed.

## Tasks

- [ ] Publish the Lambda changes in a preview. The preview uses the current AWS SDK and provider packages. The archive and fixture checks must pass before npm receives the packages.

## References

[Pinned Lambda service model](../tools/awsServiceResources/sources/lambda.json) · [Resource lifecycle](../docs/application/resource-operations.md) · [AWS management policies](../tools/awsServiceResources/sources/resources.json)

## Handoff

The original handoff is `feature/lambda-archive` at `92173f6f`. `feature/lambda-archive-preview` at `67285d51` applies the handoff to the stable package layout and adds the rounded SDK metrics. The target is `dev`. The project typecheck and 39 fixture tests passed. Registry regeneration reproduced the committed entry. A local ZIP check extracted a working internal link and rejected broken links and links outside the archive.
