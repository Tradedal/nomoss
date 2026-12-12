# AWS resource management repair

## Tracker maintenance

Keep this section at the top of each tracker. Consolidate completed tasks into delivered outcomes and combine overlapping tasks as the work progresses.

State the result each task must deliver and the behavior that establishes completion. Include acceptance conditions in the task. Follow repository validation guidance.

Before marking a task complete, compare the requested result and initial behavior with what the affected workflow now delivers. Confirm that it preserves the required existing behavior.

When handing off work from an agent worktree, record the branch, reviewed commit, target branch, and validation results beside the affected task. Follow [Worktree handoffs](../docs/development/worktree-handoffs.md) to record the integration result.

## Scope statement

A Nomoss stack should be able to create an AWS resource, change the settings it owns, and remove the resource using its saved identity. This tracker covers the [native AWS policies](../providers/aws/management/resourcePolicies.ts). The [Route 53 tracker](dev-attempts_aws-route53-resource-management.md) covers existing zone adoption and DNS management. The [core lifecycle tracker](dev-attempts_resource-lifecycle-recovery.md) owns changes that affect more than one provider.

## Direction

A policy validates the declaration before writing, calls the generated AWS client, and checks the result. Core plans the actions and records confirmed identities. A rejection before mutation must leave the existing resource available for a corrected apply. See the [resource management guide](../docs/development/effect-native-development.md#develop-resource-management).

## Completed work

- [x] The [EC2 network policies](../providers/aws/management/ec2/) use the shared lifecycle for seven resource types. The live cases confirmed VPC replacement moved the dependent subnet, routing still worked, and teardown used saved IDs. The [IAM Role policy](../providers/aws/management/iam/role.ts) kept the role ID through trust and settings updates. A malformed trust document can be corrected or followed by teardown, and IAM policy cleanup preserves attachments made outside the stack. Commit `e438c98` contains the independent empty `UpdateRole` response fix.
- [x] The [S3 policy](dev-attempts_aws-s3.md#s3-bucket-policy-rewrite) can apply a corrected bucket configuration after a definitive rejection. Regional replacement retains the bucket and its report until the declared cleanup removes them. The [Lambda policy](dev-attempts_aws-lambda.md#lambda-function-rewrite) can deploy inline source or a versioned ZIP from S3 and update the original function ARN.
- [x] The [shared lifecycle](../src/core/resource/resourceLifecycle.ts) checks ownership before removal and accepts a new identity when an update changes it. The [stack tests](../tests/resourceStackLifecycle.test.ts) show that a failed action preserves the last confirmed settings or a newly created prerequisite when another resource uses it. A failed removal remains eligible for teardown.
- [x] The native AWS policies passed 78 offline tests, the project type check, and the AWS provider build. The live EC2, IAM, Lambda, and S3 suites passed 25 cases. The [Route Table teardown case](../tests/aws/resourcePolicies.test.ts#L83) removes a table from a fresh runtime after its declaration disappears.
- [x] Merge commit `43c8b7bb` brought `feat/route53-dns` into local `dev`. The test results above are from before the merge.

### Shared AWS resource tags

A stack must be able to remove tags it previously declared while keeping tags added by other tools.

- [x] The [shared tag service](../providers/aws/management/resourceTags.ts) compares the last applied tags with a fresh AWS read. Incremental writes remove withdrawn keys before adding new ones. EC2 can confirm tags from its normal resource read. S3 waits for the requested ABAC mode before choosing its tag API. Its replacement API preserves unrelated tags from the read; a competing write between the read and replacement can still be lost.

### CloudFront and ACM

- [x] A stack can serve a private S3 site at a delegated Route 53 name. Nomoss manages the ACM viewer certificate, CloudFront distribution, and origin access control. The [live test](../tests/aws/native/cloudfront/distribution.integration.test.ts) confirmed that HTTP and HTTPS return the fresh HTML, S3 denies direct access, and later applies keep the distribution ID. The repeat run passed in 4.88 seconds. It kept the shared distribution in place.
- [x] The CloudFront and ACM change from `feat/acm-cloudfront-policies` is on local `dev`. The type check, scoped Biome, diagram check, and 64 focused tests passed. The SQS case verifies that applying a QueuePolicy reports the missing policy.

### IAM inline policies and ECR repositories

Commit `9510446e` on `feat/aws-remaining-sdk-clients` in `.nomoss/worktrees/aws-remaining-sdk-clients` is ready for integration review on local `dev` after the adoption handoff. Registry generation and scoped type checks passed for the policy modules, adoption helper, IAM and ECR fixtures and generator. All 14 offline tests in the management coverage, adoption, resource policy and IAM role recovery files passed in one worker. The [adoption handoff](dev-attempts_aws-resource-lifecycle-generator.md) records the remaining type validation.

- [x] The [management registry](../providers/aws/generated/managementRegistry.ts) covers 43 of 170 declarations. Standalone IAM inline policies can grant and revoke access independently of the parent role, user or group. ECR repositories support creation, adoption, configuration changes and removal.

The earlier IAM tests covered policy documents embedded in a role. The [standalone policy cases](../tests/aws/managementCoverage.test.ts) verify that a group grant can disappear while a role grant changes and a user keeps the same policy name. An external edit blocks teardown and leaves the policy in state. The ECR case changes image tag mutability, restores the default at the original URI and checks deletion. The [adoption case](../tests/aws/adoption.test.ts) now verifies an update to an existing namespaced repository.

### API Gateway V2 policies and registry generation

- [x] The [management registry](../providers/aws/generated/managementRegistry.ts) covers 44 of 170 declarations. The [WebSocket model policy](../providers/aws/management/apigatewayv2/model.ts) uses the [shared lifecycle](../src/core/resource/resourceLifecycle.ts) to recover after creation and confirm updates. The [offline stack test](../tests/aws/managementCoverage.test.ts) verifies that retry returns the ID saved before a failed read, a schema change preserves it, removing a description clears it and removing the declaration deletes the model.
- [x] The [authorizer, integration and route policies](../providers/aws/management/apigatewayv2/routing.ts) use the same lifecycle. Their checkpoints now accept the API ID and resource ID that the stack saves. The route policy still uses the generated relationship codec for integration targets.
- [x] The [registry command](../tools/awsServiceResources/README.md#generate-the-declaration) skips rendering all 170 declarations when registering a policy. The same registry took 4.90 seconds to generate instead of about 100 seconds. The output matched byte for byte. A manifest naming a missing policy export failed before publication.

The commits on `feat/aws-remaining-sdk-clients` in `.nomoss/worktrees/aws-remaining-sdk-clients` are ready for local `dev` review: `a98f07dd` changes registry generation, `35a33359` adds the shared lifecycle and model policy, and `18c97fe9` migrates routing. Scoped type checks and Biome formatting passed. One worker ran 22 core lifecycle tests and four management tests successfully. The interrupted creation case exercises the model policy.

## Tasks

- [ ] Verify interrupted creation for the API Gateway authorizer, integration and route in an offline stack. Confirm that retry reuses each saved ID and that the route still points to the original integration.

### Finish the policy rewrite

Commit `93e3c7bd` on `feat/route53-dns` contains the generated Lambda and Route 53 clients and their manifests. The SDK suite passed 15 tests and the SDK declaration build passed.

- [ ] Finish the [Lambda Function property review](dev-attempts_aws-lambda.md#lambda-function-rewrite) and verify an ECR image update through the existing function ARN.

### Expand AWS resource coverage

- [ ] Establish a resource declaration source for EventBridge V2 buses, sources, subscribers and resource policies. The [client](../tools/awsServiceResources/sources/eventbridgev2.json) covers 25 operations. The pinned Registry defines the original EventBridge bus. V2 creation takes storage and encryption settings, and V2 updates identify the bus by ARN. Verify the V2 identity through creation, update and removal before listing a managed type in the [coverage guide](../docs/application/aws-resource-coverage.md).

These changes let stacks manage workloads and settings beyond the workflows that passed above.

- [ ] Let the planner replace a VPC when tenancy changes from default to dedicated and update it in place when tenancy changes back. The [VPC policy](../providers/aws/management/ec2/vpc.ts) currently rejects the first change before writing.
- [ ] Let the [HTTP workload](dev-attempts_aws-management-acceleration.md#tasks) deploy an API Gateway route backed by Lambda and manage its invocation permission. Cover the writable API, integration, model, and stage settings. Keep route target translation and preserve unrelated routes.
- [ ] Let a stack change an IAM Group's path and its inline and managed policies in one apply. Keep policies the stack does not own. Order the remaining IAM resources by the [workloads that need them](dev-attempts_aws-smithy-resource-generation.md#tasks).
- [ ] Establish that a Role trust change grants the declared STS access and leaves unrelated permissions in place. Compare the escaped policy document with the value IAM returns. This checks what the role permits after apply.

### Deferred recovery and reliability

Carry the current behavior forward while finishing the policies. Return here when the goal is to handle interrupted or competing changes.

- [ ] Keep an existing IAM role available if creation of its replacement fails, such as when the requested name is taken. When a replacement succeeds, dependent policies must use the new role before Nomoss removes the original.
- [ ] Verify IAM and EC2 with live partial changes. IAM teardown must remove an attachment the stack added before confirmation while preserving external attachments. An interrupted gateway attachment change must recover using the saved identity. Keep shared changes in the [core recovery tracker](dev-attempts_resource-lifecycle-recovery.md#tasks).
- [ ] Check IAM tag key spelling and S3 tag replacement when another writer makes changes. The normal tag workflow already preserves unrelated keys in the provider read.
- [ ] Revisit [policy generation research](dev-attempts_aws-resource-command-resolution.md#tasks) when a new resource needs it. The checked-in registry already lets the current policies handle saved resources.

## References

- [Develop resource management](../docs/development/effect-native-development.md#develop-resource-management)
- [IAM declarations](../providers/aws/generated/resources/iam/)
