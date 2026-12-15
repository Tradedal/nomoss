# Lambda resource coverage

## Tracker maintenance

Keep this section at the top of each tracker. Consolidate completed tasks into delivered outcomes and combine overlapping tasks as the work progresses.

State the result each task must deliver and the behavior that establishes completion. Include acceptance conditions in the task. Follow repository validation guidance.

Before marking a task complete, compare the requested result and initial behavior with what the affected workflow now delivers. Confirm that it preserves the required existing behavior.

When handing off work from an agent worktree, record the branch, reviewed commit, target branch, and validation results beside the affected task. Follow [Worktree handoffs](../docs/development/worktree-handoffs.md) to record the integration result.

## Scope statement

A stack should be able to deploy and update an `AWS::Lambda::Function` from inline source, an existing S3 ZIP, or an ECR image. The policy must apply the writable properties the declaration accepts and explain how a user can clear each setting. Other Lambda resource types have their own work below.

## Direction

The [Function policy](../providers/aws/management/lambda/functionPolicy.ts) uses the generated Lambda API for code and configuration. The [shared lifecycle](../src/core/resource/resourceLifecycle.ts) keeps the ARN and saved ownership. Check each package source by invoking the resulting function through the same ARN after a code update.

## Completed work

- [x] The [live reports stack](../tests/aws/native/lambda/function.integration.test.ts) deployed inline source, updated code at the same ARN, and restored the default environment and text logging. It confirmed that a renamed function served the report before teardown cleared its saved state. Lambda can return a different revision after an update settles, so the policy confirms the requested values and successful status using a fresh read. Writes still carry the last observed revision.
- [x] The [tag test](../tests/aws/lambdaFunctionLifecycle.test.ts) confirms the stack removes its own tags and preserves external tags. The [read and destroy tests](../tests/aws/lambdaFunctionRead.test.ts) retain ownership when a read returns a different identity and permit removal once the identity matches.
- [x] A stack can [connect an EventBridge rule to a Lambda function](../providers/aws/eventBridgeLambda.ts). The [live report test](../tests/aws/native/lambda/eventBridge.integration.test.ts) delivered both payload versions to the same function, then removed the rule and invocation permission while keeping the function available.
- [x] A stack can [publish Lambda versions and manage an alias](../tests/aws/lambdaRelease.test.ts). The earlier Function test updated code at one function ARN. The offline release test applies a new numbered version and moves the alias in one operation. It then restores the first version and invokes the alias at the same ARN through both changes. Teardown from an empty declaration removes the alias and clears the stack's saved state.
- [x] A stack can [pause a queue mapping and later remove it](../tests/aws/lambdaEventSourceAndSigning.test.ts) while preserving the queue and its worker. The same suite verifies that a stack can move an attached signing configuration from Warn to Enforce while leaving the configuration and function at their existing ARNs.
- [x] A stack can [manage the compute and VPC connections for a Lambda workload](../tests/aws/lambdaManagedCompute.test.ts). The offline capacity test raises the vCPU limit while the function stays on the same capacity provider. The MicroVM test revises the image and changes the connector protocol while the image keeps the same connector ARN. Teardown removes the managed resources from an empty declaration.
- [x] A stack can [publish a Lambda web revision and run a MicroVM from a managed image](../tests/aws/lambdaSdkResources.test.ts). The web test promotes a revision at the same domain and withdraws the preview rate limit. The inspection test runs the image's current version and terminates the instance while keeping the image available.

## Tasks

### Lambda Function rewrite

The inline and versioned S3 ZIP paths passed the live reports workflow. The [code service](../providers/aws/management/lambda/functionCode.ts) also passes ECR inputs to the generated client. The ECR path still needs live deployment evidence.

- [x] The [reports test](../tests/aws/native/lambda/function.integration.test.ts) deployed an older ZIP version while a newer version already existed at the same key. Apply changed the original function ARN to serve the newer archive, and teardown removed the function. Commit `63a4d75d` on `fix/aws-lambda-s3-deployment` builds on the S3 handoff. Both live cases, scoped lint, and the project type check passed.
- [ ] Deploy an ECR image, update it to another image version, and invoke the same function ARN to confirm the change.
- [ ] Check each declared Function property against create, update, removal from the declaration, and replacement where applicable. Fix missing behavior and record AWS-required inputs and reset rules in the policy. Use the [AWS policy handoff](dev-attempts_aws-resource-management-repair.md#finish-the-policy-rewrite) to record the reviewed commit and any work still open.

### Lambda Managed Instances and other follow-up validation

Functions with a capacity provider serve the published version and apply scaling limits to it. The inline ZIP case exercises a standard function.

- [ ] When `PublishToLatestPublished` remains true, make a configuration change visible through `$LATEST.PUBLISHED` while keeping the ARN. The policy calls `PublishVersion` after confirming the change. Verify it by invoking a function with a capacity provider. See [AWS version publishing](https://docs.aws.amazon.com/lambda/latest/dg/lambda-managed-instances-version-publishing.html).
- [ ] Let the stack withdraw an owned `FunctionScalingConfig` limit. The [settings service](../providers/aws/management/lambda/functionSettings.ts) currently requires a replacement value. Establish what AWS does when the request contains the remaining limits or an empty configuration, then implement the reset.

### Deferred reliability

These cases concern a change that was interrupted or superseded by another writer.

- [ ] Verify rejection of a stale revision and recovery after an interrupted write. The next run must use the saved identity and distinguish a completed change from unfinished work.

### Lambda coverage backlog

These resources extend what a stack can deploy around a function. They have separate lifecycles from the function's own properties.

- [ ] Verify that a different EventBridge rule cannot invoke a function through the scoped permission and that removing the connection preserves any permission added outside the stack.
- [ ] Manage the S3 asset for a ZIP larger than 50 MiB. Keep the archive available while the function uses it and remove it during teardown. This is the asset's lifecycle. Deployment from an existing S3 archive is part of the Function rewrite.
- [ ] Use a layer version published by another account and confirm that the stack can revoke its grant while preserving unrelated grants.
- [ ] Verify Lambda version and alias settings on AWS. Confirm weighted routing and its removal, alias provisioned concurrency, and the settings Lambda applies to a published version. Establish how AWS resets a previously declared Managed Instances scaling limit before allowing the stack to remove that limit.
- [ ] Connect an SQS queue to Lambda through an event source mapping. Give the function's execution role access to consume messages from that queue and confirm the function receives a message. Use the [CDK SQS event source](../refs/aws-cdk/packages/aws-cdk-lib/aws-lambda-event-sources/lib/sqs.ts) for the division between polling configuration and queue access.
- [ ] Verify how AWS clears previously declared event source mapping settings when the update request has no documented reset value. The [mapping policy](../providers/aws/management/lambda/eventSourceMapping.ts) requires a replacement value because omitting those settings can leave the old values in place.
- [ ] Add native management for [function URLs](dev-attempts_aws-lambda-function-url.md). [Asynchronous invocation settings](dev-attempts_aws-lambda-async-invocation.md) have their own tracker.
- [ ] Let a stack enforce trusted code through CodeSigningConfig and the associated Signer resources. Verify that Lambda accepts trusted code and rejects untrusted code.
- [ ] Verify capacity provider settings and MicroVM image builds on AWS. Confirm a function uses its declared capacity provider and that AWS builds and runs an image through the declared connector. Establish how AWS restores default capacity provider scaling, telemetry, and network connector roles after the stack withdraws those settings.
- [ ] Establish ownership rules for whole Lambda resource policies before registering them. The [Lambda model](../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json) says PutResourcePolicy replaces permissions created by AddPermission. The [Web Lambda model](../refs/aws-api-models/models/lambda-web/service/2025-03-07/lambda-web-2025-03-07.json) allows checks against an existing revision. Its create request needs a safe way to claim a policy that is still absent when the write occurs.
- [ ] Decide whether to support management of existing historical network connector and MicroVM image versions. Lambda creates these versions through parent create and update requests. The version APIs expose separate read and removal operations, and MicroVM images expose a version status update. A standalone declaration needs a way to claim an existing version without creating a new parent build or deleting versions that the stack does not own.
- [ ] Validate the [SDK-only resources](../tests/aws/lambdaSdkResources.test.ts) on AWS. Verify the web domain serves the selected revision and a running MicroVM can serve the inspection request. The MicroVM API supplies session tokens and suspend and resume actions at run time. The instance declaration manages the lifecycle from provisioning to termination and leaves those actions available through the generated client.

## References

The [resource management guide](../docs/development/effect-native-development.md#develop-resource-management) defines the division between a provider policy and the shared lifecycle. The [resource management repair tracker](dev-attempts_aws-resource-management-repair.md) covers the shared AWS work. The [Lambda coverage list](../docs/application/aws-resource-coverage.md#lambda) records provider support.

## Integration

The `.nomoss/worktrees/lambda-coverage` worktree prepares `feature/aws-lambda-coverage` for local `dev`. Commit `8b3ab3f2` keeps available dependency outputs during planning. Commit `3f9fff77` adds version and alias management. The project type check, scoped lint, and 44 tests across the Lambda and shared stack suites passed for those changes.

Commit `77fe6cdc` adds event source mapping and code signing configuration management. The project type check, scoped lint, and 16 tests across the focused Lambda suites passed.

Commit `b4aec5c1` adds capacity provider, network connector, and MicroVM image management. The project type check, scoped lint, and 18 tests across the focused Lambda suites passed.

Commit `2ee9b540` adds web function, web revision, web traffic route, and MicroVM instance management. The project type check, scoped lint, and 20 tests across six Lambda suites passed. The historical version and resource policy ownership questions remain open.

Commit `811254f1` merged `feature/aws-lambda-coverage` at `a08d942b` into local `dev`. The generator reproduced all 17 Lambda declarations and policies after the CloudFront merge at `7ce6edf7`. See the [combined coverage tracker](dev-attempts_aws-cloudfront-lambda-coverage.md#integration) for the catalog check.
