## Tracker maintenance

Keep this section at the top of each tracker. Consolidate completed tasks into delivered outcomes and combine overlapping tasks as the work progresses.

State the result each task must deliver and the behavior that establishes completion. Include acceptance conditions in the task. Follow repository validation guidance.

Before marking a task complete, compare the requested result and initial behavior with what the affected workflow now delivers. Confirm that it preserves the required existing behavior.

When handing off work from an agent worktree, record the branch, reviewed commit, target branch, and validation results beside the affected task. Follow [Worktree handoffs](../docs/development/worktree-handoffs.md) to record the integration result.

## Scope statement

A Nomoss stack can deploy a Lambda function and route requests to it through CloudFront. A release still requires separate changes when it moves a Lambda alias or updates a CloudFront Function. Both changes belong in the same stack plan as the application.

A stack should be able to manage every Lambda resource in the pinned AWS models and every lifecycle operation AWS supports for that resource. This includes resources with their own lifecycle that AWS exposes only through the SDK. The [Lambda tracker](dev-attempts_aws-lambda.md) records gaps on resources Nomoss already manages. The [AWS bootstrap tracker](dev-attempts_aws-bootstrap-assets.md) covers how local ZIPs reach S3.

### Current coverage

The counts compare the [management registry](../providers/aws/generated/managementRegistry.ts) with the CloudFormation schemas in `refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1`. Each registered type counts once. Property support and resources available only through the SDK need separate review.

| Service | CloudFormation types | Nomoss declarations | Registered policies | Coverage |
| --- | ---: | ---: | ---: | ---: |
| Lambda | 13 | 10 | 6 | 46% |
| CloudFront | 20 | 6 | 5 | 25% |

Lambda has declarations for Version, Alias, EventSourceMapping and CodeSigningConfig. Each still needs a management policy. CapacityProvider, MicrovmImage and NetworkConnector also need declarations.

CloudFront Function has a declaration and still needs a policy. The other 14 gaps start with declarations. They include VPC origins, key groups, public keys, distribution tenants and continuous deployment policies.

## Direction

The [existing policy pattern](../docs/development/effect-native-development.md#develop-resource-management) already uses the generated AWS request and response schemas. A policy describes how AWS identifies a resource and applies a change. The [shared lifecycle](../src/core/resource/resourceLifecycle.ts) checks that the stack has the right instance, confirms the change, and saves what a retry needs. Reuse those operations through the resource definition and keep handwritten Effect logic for rules specific to the AWS resource.

## Completed work

- [x] Stacks manage functions, invocation permissions, Function URLs, and asynchronous invocation settings. In the [live Function URL check](dev-attempts_aws-lambda-function-url.md#completed-work), CloudFront invoked the protected URL and Lambda rejected anonymous requests.
- [x] Stacks manage CloudFront distributions and origin access controls. In the [live distribution test](../tests/aws/native/cloudfront/distribution.integration.test.ts), a custom domain served content from private S3 while S3 denied direct access.
- [x] The [Lambda stack test](../tests/aws/lambdaFunctionLifecycle.test.ts) revoked access to a published layer version. The version and the function grant remained available until teardown.
- [x] The [CloudFront stack test](../tests/aws/cloudFrontPolicies.test.ts) removed language preferences from the cache key and origin request and changed the viewer response header. All three policies kept their IDs. Both new tests used AWS fixtures and verified that teardown cleared saved state.

The project type check and scoped lint passed. All 14 tests in the three focused suites passed. The new policies still need live AWS verification.

## Tasks

- [ ] Lambda versions and aliases still change outside the stack, so the stack cannot roll back those changes. A deployment should move an alias to new code and restore the prior version while callers keep the same address. Close the remaining gaps in Lambda resource management, including the Function policy, so the stack can apply and reverse changes where AWS permits it.
- [ ] A function can depend on a layer that another account publishes. A live deployment should show that the function can use the declared version and that the stack can revoke its grant while preserving unrelated grants.
- [ ] A stack cannot yet connect a queue to a Lambda function or enforce a code signature through a declaration. The [Lambda tracker](dev-attempts_aws-lambda.md) describes the workloads that prove those policies work. Full coverage also requires a review of the pinned SDK for resources with an independent lifecycle that CloudFormation omits.
- [ ] A distribution still needs an external ARN for a CloudFront Function. A stack should publish the function and attach it to the distribution. After a change to the function or its associated policies, a request to the public URL should show the intended result while the private origin continues to deny direct requests.
- [ ] Copies of schemas and lifecycle code leave more places to fix the same problem as coverage grows. Reuse the generated SDK contracts and the shared lifecycle in both services. When several resources follow the same AWS rule, express it once and reuse it. A retry should continue with the resource recorded in state. Teardown should still find that resource after the application removes its declaration.

## Integration

The `.nomoss/worktrees/lambda-archive` worktree prepared three commits on `feature/lambda-archive-preview` for local `dev`. Commit `96fe87f6` adds the bootstrap bucket and ZIP deployment. Commit `67a615d5` adds Lambda layer and grant management. Commit `e33ab81f` adds CloudFront policy management.

Merge commit `358c4810` brought the branch into `dev` in the primary worktree. The project type check, scoped lint, and all 14 focused tests passed on the merge.
