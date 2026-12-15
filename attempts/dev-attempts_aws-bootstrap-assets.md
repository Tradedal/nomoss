## Tracker maintenance

Keep this section at the top of each tracker. Consolidate completed tasks into delivered outcomes and combine overlapping tasks as the work progresses.

State the result each task must deliver and the behavior that establishes completion. Include acceptance conditions in the task. Follow repository validation guidance.

Before marking a task complete, compare the requested result and initial behavior with what the affected workflow now delivers. Confirm that it preserves the required existing behavior.

When handing off work from an agent worktree, record the branch, reviewed commit, target branch, and validation results beside the affected task. Follow [Worktree handoffs](../docs/development/worktree-handoffs.md) to record the integration result.

## Scope statement

A stack can deploy Lambda code from S3. The application currently supplies the bucket and arranges the upload. Extend [AWS bootstrap](../providers/aws/awsBootstrapResources.ts) so stacks in the same account and region can share a bucket and deploy local ZIPs through the normal stack commands. An application can still supply its own bucket or refer to a ZIP that already exists.

## Direction

The [CDK bootstrap design](https://github.com/aws/aws-cdk-rfcs/blob/553f23b79b4dbec6be3cacadb380f6ecd3e3ba54/text/0513-app-specific-staging.md#v2) gives deployments a known bucket and a role that can upload files. Nomoss uses its existing bootstrap stack so an operator can update a target through the same CLI and state store. Parameter Store tells a deployment which bucket the operator selected.

The CDK bootstrap template expires older S3 object versions and stops incomplete multipart uploads. The [CDK asset cleanup RFC](https://github.com/aws/aws-cdk-rfcs/blob/553f23b79b4dbec6be3cacadb380f6ecd3e3ba54/text/0064-asset-garbage-collection.md#how-does-the-command-identify-unused-assets) explains how CDK checks stack references before it selects current objects for deletion. Lambda keeps its own copy of deployed code. An operator may still need the S3 ZIP to retry or roll back a deployment.

## Completed work

- [x] The [bootstrap stack](../providers/aws/awsBootstrapResources.ts) provides a private bucket or verifies a bucket in the target account and region. The deploy role receives access to the Nomoss ZIP prefix. The new marker depends on the roles and bucket configuration. An upgrade keeps existing identities, and [commands that need only roles](../providers/aws/awsBootstrap.ts) still accept version 1.
- [x] A [Lambda declaration](../docs/application/aws-resource-coverage.md#lambda) can select a local ZIP as its code. Apply reads the bytes selected by the plan. The publisher checks the checksum of an existing object before reuse and supplies the object version when available. The fixture test applies a reviewed plan after an edit and confirms both functions use the reviewed archive. The explicit upload helper remains available for a caller's S3 bucket.

## Tasks

- [ ] Add `nomoss bootstrap` to generate a readable Nomoss stack for the target AWS account and region. Users should be able to review the IAM permissions, S3 bucket settings and SSM parameters before any AWS changes, then manually deploy the same file they reviewed. Prefer a simple TypeScript template that reuses the [existing bootstrap declarations](../providers/aws/awsBootstrapResources.ts).
- [ ] A complete ZIP can outlive the stack operation that uploaded it. The bootstrap bucket aborts incomplete uploads, but complete archives need a record of which stacks or pending deployments still reference them. Applications choose their own state stores, so one stack's state cannot establish that a shared object is unused. Keep the ZIP while its use is uncertain. Start the rollback period only after Nomoss can account for all references and expire the ZIP after that period.
- [ ] Operators need to know when a deployment requires the new bootstrap version. Record the version 2 requirement for local Lambda assets in the release notes. Verify an interrupted upgrade in a live bootstrap stack before treating that recovery path as tested against AWS.
