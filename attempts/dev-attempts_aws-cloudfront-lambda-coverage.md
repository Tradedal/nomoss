## Tracker maintenance

Keep this section at the top of each tracker. Consolidate completed tasks into delivered outcomes and combine overlapping tasks as the work progresses.

State the result each task must deliver and the behavior that establishes completion. Include acceptance conditions in the task. Follow repository validation guidance.

Before marking a task complete, compare the requested result and initial behavior with what the affected workflow now delivers. Confirm that it preserves the required existing behavior.

When handing off work from an agent worktree, record the branch, reviewed commit, target branch, and validation results beside the affected task. Follow [Worktree handoffs](../docs/development/worktree-handoffs.md) to record the integration result.

## Scope statement

A Nomoss stack can deploy a Lambda function and route requests to it through CloudFront. A release should be able to move a Lambda alias and publish a new CloudFront Function in the same stack plan as the application.

A stack should be able to manage supported Lambda and CloudFront resources from the pinned AWS models. This includes resources with their own lifecycle that AWS exposes only through the SDK. The [Lambda tracker](dev-attempts_aws-lambda.md) records gaps on resources Nomoss already manages. The [AWS bootstrap tracker](dev-attempts_aws-bootstrap-assets.md) covers how local ZIPs reach S3.

### Current coverage

The counts compare the [management registry](../providers/aws/generated/managementRegistry.ts) at each branch reference with the CloudFormation schemas in `refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1`. Each registered CloudFormation type counts once. The SDK audit below records the resources outside that catalog.

| Branch reference | Service | CloudFormation types | Registered policies |
| --- | --- | ---: | ---: |
| `dev` at `77bfe3ce` | Lambda | 13 | 6 |
| `dev` at `77bfe3ce` | CloudFront | 20 | 5 |
| `feature/aws-lambda-coverage` at `a08d942b` | Lambda | 13 | 13 |
| `feature/aws-cloudfront-coverage` at `46305d10` | CloudFront | 20 | 19 |

The CloudFront branch excludes StreamingDistribution. AWS discontinued RTMP distributions on December 31, 2020, so the pinned model retains legacy operations for a type that the service has retired. The [CloudFront Developer Guide history](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/WhatsNew.html) records the retirement.

## Direction

The [existing policy pattern](../docs/development/effect-native-development.md#develop-resource-management) already uses the generated AWS request and response schemas. A policy describes how AWS identifies a resource and applies a change. The [shared lifecycle](../src/core/resource/resourceLifecycle.ts) checks that the stack has the right instance, confirms the change, and saves what a retry needs. Reuse those operations through the resource definition and keep handwritten Effect logic for rules specific to the AWS resource.

## Completed work

- [x] Stacks manage functions, invocation permissions, Function URLs, and asynchronous invocation settings. In the [live Function URL check](dev-attempts_aws-lambda-function-url.md#completed-work), CloudFront invoked the protected URL and Lambda rejected anonymous requests.
- [x] Stacks manage CloudFront distributions and origin access controls. In the [live distribution test](../tests/aws/native/cloudfront/distribution.integration.test.ts), a custom domain served content from private S3 while S3 denied direct access.
- [x] The [Lambda stack test](../tests/aws/lambdaFunctionLifecycle.test.ts) revoked access to a published layer version. The version and the function grant remained available until teardown.
- [x] The [CloudFront stack test](../tests/aws/cloudFrontPolicies.test.ts) removed language preferences from the cache key and origin request and changed the viewer response header. All three policies kept their IDs. Both new tests used AWS fixtures and verified that teardown cleared saved state.
- [x] The [viewer function test](../tests/aws/cloudFrontFunction.test.ts) publishes code and attaches it to a distribution. A second apply publishes revised code while the distribution keeps the original ARN. Teardown removes both resources after the declarations disappear.
- [x] The [signing key test](../tests/aws/cloudFrontKeyGroups.test.ts) rotates public keys without replacing the key group. After the overlap, one apply stops trusting the old key and removes it. The planner preserves the old key until the group update succeeds.
- [x] The [observability test](../tests/aws/cloudFrontObservability.test.ts) changes real-time log sampling and removes the extra CloudWatch metrics subscription. The site's distribution and log configuration keep their identifiers.
- [x] The [edge configuration tests](../tests/aws/cloudFrontConfiguration.test.ts) retain a function's associated key value store after a description change, increase staging traffic at the same continuous deployment policy ID, and retain the canonical S3 principal when the origin access identity's comment changes. A staging policy takes an existing staging distribution's DNS name.
- [x] The [deployment test](../tests/aws/cloudFrontDeployments.test.ts) waits for the VPC origin, Anycast IP list, and trust store to finish deploying. A second apply changes the private origin port, address family, and CA certificate bundle at the existing resource IDs.
- [x] The [tenant test](../tests/aws/cloudFrontTenants.test.ts) publishes a connection function, associates it with a multi-tenant distribution, and routes a tenant through a connection group. A rollout changes the domain, updates the LIVE function, and enables IPv6 while keeping the routing hostname. Teardown disables the tenant and group before deleting them.
- [x] The [field-level encryption test](../tests/aws/cloudFrontFieldLevelEncryption.test.ts) declares a public key, encryption profile, configuration, and distribution. The stack adds a form field to the encrypted profile while the deployed distribution keeps its association.
- [x] On `feature/aws-lambda-coverage` at `a08d942b`, the release fixture moves an alias to a new function version and rolls back while callers keep the same ARN. The event source and signing fixtures connect an SQS queue to a function and enforce code signing. The managed compute fixtures cover capacity providers, MicroVM images, and network connectors. Commit `2ee9b540` adds four SDK-only resources: Microvm, WebFunction, WebFunctionRevision, and WebFunctionEndpoint. The Lambda branch passed 20 focused tests.

### CloudFront SDK audit

The [pinned CloudFront SDK model](../refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json) defines separate create, read, update, and delete operations for FieldLevelEncryptionConfig and FieldLevelEncryptionProfile. Both have their own ID and revision. They have native declarations and policies on the CloudFront branch and are counted separately from the 19 CloudFormation types.

CopyDistribution creates a staging copy of the existing Distribution type. CloudFront invalidations submit cache changes for an existing distribution or tenant and expose status reads; the model has no cancellation or deletion operation. Alias changes, WAF associations, publication, tags, and DNS or certificate validation operate on resources in the catalog. The separate [KeyValueStore data client](../providers/aws/sdk/generated/clients/cloudfront-keyvaluestore/client.ts) reads and writes entries in an existing store. Resource policy operations address the ARN of the resource that AWS shares. The documented [CloudFront sharing workflow](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/sharing-resources.html) uses AWS Resource Access Manager for VPC origin shares.

## Tasks

- [ ] Run the Lambda release workflow against AWS. Verify that invoking the same alias before the release, after publishing the new version, and after rollback reaches the expected code.
- [ ] A function can depend on a layer that another account publishes. A live deployment should show that the function can use the declared version and that the stack can revoke its grant while preserving unrelated grants.
- [ ] Run the Lambda event source and signing workflows against AWS. Verify that the function processes work from the declared queue and Lambda rejects code that fails the declared signing policy. The [Lambda tracker](dev-attempts_aws-lambda.md) records the Function policy work separately.
- [ ] Run the CloudFront Function workflow against AWS. After changing the function or its associated policies, verify that the public URL returns the intended result while the private origin denies direct requests. The local test confirms publication, configuration, and dependency order.
- [ ] Copies of schemas and lifecycle code leave more places to fix the same problem as coverage grows. Reuse the generated SDK contracts and the shared lifecycle in both services. When several resources follow the same AWS rule, express it once and reuse it. A retry should continue with the resource recorded in state. Teardown should still find that resource after the application removes its declaration.

## Integration

The `.nomoss/worktrees/lambda-archive` worktree prepared three commits on `feature/lambda-archive-preview` for local `dev`. Commit `96fe87f6` adds the bootstrap bucket and ZIP deployment. Commit `67a615d5` adds Lambda layer and grant management. Commit `e33ab81f` adds CloudFront policy management.

Merge commit `358c4810` brought the branch into `dev` in the primary worktree. The project type check, scoped lint, and all 14 focused tests passed on the merge.

The `.nomoss/worktrees/cloudfront-coverage` worktree prepares `feature/aws-cloudfront-coverage` for local `dev`. The CloudFront lifecycle commits are `f68014f9` for viewer functions, `d7e5519e` for signing keys, `b218e43a` for logs and monitoring, `ed3e7891` for edge configuration, `108016c5` for network and trust resources, `7b275840` for tenant routing, and `a7ffa58d` for field-level encryption. Commit `f8626a60` retains modeled XML list members in SDK declarations while the provider continues to encode XML requests and decode XML responses through the same wire codec.

At `a7ffa58d`, declaration and registry generation, the project type check, scoped Biome checks, and the Git whitespace check passed. The AWS client and CloudFront fixture suites passed 29 tests. The resource catalog suite passed 24 tests. When merging the CloudFront and Lambda branches, retain both sets of imports in the [SDK resource catalog](../tools/awsServiceResources/sources/sdkResources.ts) and rerun the generator and focused checks on local `dev`.

Commit `46305d10` adds the shared removal ordering used by the signing key rotation. The project type check, scoped Biome checks, and Git whitespace check passed, along with 37 tests across the planner, stack, renderer, and CloudFront suites.
