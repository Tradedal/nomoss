# AWS management policy development

## Tracker maintenance

Keep this section at the top of each tracker. Consolidate completed tasks into delivered outcomes and combine overlapping tasks as the work progresses.

State the result each task must deliver and the behavior that establishes completion. Include acceptance conditions in the task. Follow repository validation guidance.

Before marking a task complete, compare the requested result and initial behavior with what the affected workflow now delivers. Confirm that it preserves the required existing behavior.

When handing off work from an agent worktree, record the branch, reviewed commit, target branch, and validation results beside the affected task. Follow [Worktree handoffs](../docs/development/worktree-handoffs.md) to record the integration result.

## Scope statement

Reduce the work an engineer must repeat to implement and test a whole AWS service. Use Application Auto Scaling to demonstrate the improvement. A generated declaration establishes which values a stack accepts. Management coverage requires the stack to execute the resource lifecycle.

A Nomoss stack should be able to create an AWS resource, change the settings it owns, and remove the resource using its saved identity. This tracker covers the [native AWS policies](../providers/aws/management/resourcePolicies.ts). The [Route 53 tracker](dev-attempts_aws-route53-resource-management.md) covers existing zone adoption and DNS management. The [core lifecycle tracker](dev-attempts_resource-lifecycle-recovery.md) owns changes that affect more than one provider.

## Direction

Use the generated declaration and SDK contracts first. Where those contracts agree, reuse a typed definition across policies. Keep decisions about reset values, ownership and readiness with the service that defines them. Generate additional mappings only when the existing compiler can emit the required information at the point it already reads it.

Reuse the SDK's request and response schemas directly. Declare differences between stack and SDK names once, where the schemas are composed. For example, Amplify uses the same [request schema](../providers/aws/sdk/generated/clients/amplify/schemas.ts) for reading, stopping and deleting a job. The policy determines when a job has finished and whether it needs cancellation. Effect infers the failures and dependencies of those calls.

A policy validates the declaration before writing, calls the generated AWS client, and checks the result. Core plans the actions and records confirmed identities. A rejection before mutation must leave the existing resource available for a corrected apply. See the [resource management guide](../docs/development/effect-native-development.md#develop-resource-management).

## Completed work

- [x] The [Amplify execution policies](../providers/aws/management/amplify/jobs.ts) use one SDK mapping for the job summary and the same SDK request for reading, stopping and deleting an execution. The [offline stack case](../tests/aws/managementCoverage.test.ts) resumed the ID saved before a denied read. Removing the job left the deployment available until stack teardown deleted it. The source job and upload IDs stayed separate from the returned execution IDs.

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

- [x] The [WebSocket model policy](../providers/aws/management/apigatewayv2/model.ts) uses the [shared lifecycle](../src/core/resource/resourceLifecycle.ts) to recover after creation and confirm updates. The [offline stack test](../tests/aws/managementCoverage.test.ts) verifies that retry returns the ID saved before a failed read, a schema change preserves it, removing a description clears it and removing the declaration deletes the model.
- [x] The [authorizer, integration and route policies](../providers/aws/management/apigatewayv2/routing.ts) use the same lifecycle. Their checkpoints now accept the API ID and resource ID that the stack saves. The route policy still uses the generated relationship codec for integration targets.
- [x] The [registry command](../tools/awsServiceResources/README.md#generate-the-declaration) skips rendering all 170 declarations when registering a policy. The same registry took 4.90 seconds to generate instead of about 100 seconds. The output matched byte for byte. A manifest naming a missing policy export failed before publication.

The commits on `feat/aws-remaining-sdk-clients` in `.nomoss/worktrees/aws-remaining-sdk-clients` are ready for local `dev` review: `a98f07dd` changes registry generation, `35a33359` adds the shared lifecycle and model policy, and `18c97fe9` migrates routing. Scoped type checks and Biome formatting passed. One worker ran 22 core lifecycle tests and four management tests successfully. The interrupted creation case exercises the model policy.

### API Gateway V2 SDK declarations

- [x] The [management registry](../providers/aws/generated/managementRegistry.ts) resolves all 17 API Gateway V2 types in the declaration manifest. The [portal request codecs](../providers/aws/management/apigatewayv2/portalRequests.ts) provide one request schema for each SDK declaration and its policy. The [response mapping](../providers/aws/management/resourceRequest.ts) validates a provider response together with any parent ID that AWS supplies only in the request.

- [x] The [portal stack case](../tests/aws/gatewayPortal.test.ts) exercises a guide that depends on a new portal product. Applying a revision changes the guide at the saved page ID. Removing the declared owner tag waits for a fresh tag read and preserves the audit tag that the stack does not own. Applying an empty declaration removes both resources using the saved IDs. Scoped Biome and Effect TypeScript checks passed. The portal, management coverage, Amplify tags and stack lifecycle suites passed 32 cases. Loading the generated registry resolved the policy and schema exports for all 17 types.

- [x] Verify the provider decisions in an offline stack. The [Gateway workflows](../tests/aws/gatewayWorkflows.test.ts) confirm deployment readiness and its stage association, update a private routing rule at the same ID, and cover VPC link readiness, failure and teardown. The [portal workflows](../tests/aws/gatewayPortal.test.ts) change the draft title and restore the REST operation's rendered label after the author withdraws an override.

- [ ] Establish a definition that can select the ordinary lifecycle without a handwritten policy. The current registry selects a policy export; each author still connects the typed SDK operations to the lifecycle. Use the portal page and a second stack resource to verify that the shared definition removes that work. Keep the separate decisions for a VPC link's readiness or a routing rule's domain address next to those operations.

- [x] Confirm Stage and API configuration changes through provider reads. The [API and stage workflow](../tests/aws/gatewayWorkflows.test.ts) changes the API description and version and the stage description and variables. It waits for the previous CORS rule and log destination to disappear. Withdrawing the stage's declared tag preserves the audit tag added through the SDK.

- [x] Pass a [declared VPC link](../providers/aws/generated/resources/apigatewayv2/integration.ts) to an integration as `ConnectionId`. The private integration workflow confirms that apply waits for the link and that renaming it preserves both resources. A failed link prevents the dependent integration from being created, and removal still deletes the failed link by its saved ID.

- [ ] Decide how a stack should manage a product's display order and portal publication. The SDK updates display order using ARNs of pages created under the product. A product declaration cannot depend on a page that needs the product's ID. The separate publish operation controls when visitors can see draft settings.

- [x] Integrate PR #61 from `feat/aws-gateway-v2-preview` at `ea28b065` into remote `dev`. The scoped Biome and Effect TypeScript checks and 32 Gateway and stack lifecycle tests passed against the release snapshot. The hosted build and SDK check passed before the merge at `b646ef36`. Its registry has 49 policies, including all 17 API Gateway V2 types, across 174 declarations. The alternate index preserved the original stage in `.nomoss/worktrees/aws-remaining-sdk-clients`.

- [x] Stage `0.0.12-dev.5` for npm approval. Release PR #62 merged the version and changelog at `e747696c`. Workflow run `48940253769` staged `nomoss` as `039e4d51-a022-4287-863c-4d982378f4f1`, `@nomoss/aws` as `9ec89eaf-1e99-4859-9130-d42f16dfd55d`, `@nomoss/stripe` as `f5e675e9-92f3-48a7-9c1c-a3eb23884d52` and `@nomoss/tastytrade` as `faf4341c-77df-4dc5-8769-811c697a9bc9`. All four published `dev` tags still point to `0.0.12-dev.4`.

### Work per policy

- [x] The [routing policies](../providers/aws/management/apigatewayv2/routing.ts) share one implementation of identity validation, update preparation, confirmation and removal. The random sample selected Integration and Route from the three existing policies. Authorizer uses the same operations. The second draw selected IntegrationResponse and RouteResponse from seven candidates that also included KMS Alias, Lambda Alias, Events Archive, CloudWatch Dashboard and Logs LogStream.
- [x] The [WebSocket tests](../tests/aws/managementCoverage.test.ts) exercise two previously uncovered changes. At `fc8e7054`, apply returned while the provider still reported a 1,000 ms timeout after a change to 2,500 ms. The stack now waits for 2,500 ms and keeps the original route target. Dropping the model selection expression previously let a model change through. The stack now rejects that update before writing. A corrected apply changes both replies at their original IDs, and removing the replies leaves the route connected.
- [x] The [registry](../providers/aws/generated/managementRegistry.ts) covers 46 of 170 declarations. The registry command verifies the sources and selects the 46 managed types before preparing entries. It skips collecting declaration modules. The output for the same manifest matched byte for byte before and after this change.

For another API Gateway child, check that create and read return the same ID and that read reports the settings supplied on create. Supply the branded identity, the generated request schemas and the four client operations to `gatewayPolicy`. Use `Schema.encodeKeys` to map the Registry names to the SDK fields. The [generated route codec](../providers/aws/generated/resources/apigatewayv2/route.ts) owns the integration prefix. The [manifest](../tools/awsServiceResources/sources/resources.json) names the policy export. Run the [registry command](../tools/awsServiceResources/README.md#generate-the-declaration) after registering it.

The [Smithy model](../refs/aws-api-models/models/apigatewayv2/service/2018-11-29/apigatewayv2-2018-11-29.json) supplies the request bindings. The [Registry definition](../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-apigatewayv2-integrationresponse.json) identifies the parent and child IDs. The policy decides how to handle stale reads and removed settings. KMS Alias needs a different lookup because [CreateAlias](../refs/aws-api-models/models/kms/service/2014-11-01/kms-2014-11-01.json) returns no alias and ListAliases can require several pages.

At `fc8e7054`, the routing module contained 381 lines for three policies. It now contains 472 lines for five, including the 124 lines shared by all five. This reduces the average from 127 to 94.4 lines per policy (26%). The two new definitions occupy 43 and 52 lines including their documentation. They add six imports and eight manifest lines. The generator writes the 44 registry lines. The core lifecycle grew by four lines, the generator by 15, and the two test files by 245. These figures measure code volume. A timed comparison of authoring work remains open.

The policy changes are uncommitted on `feat/aws-remaining-sdk-clients` at `fc8e7054` in `.nomoss/worktrees/aws-remaining-sdk-clients`. Scoped Biome and TypeScript checks passed. One worker ran 28 offline management and stack lifecycle tests in 3.10 seconds. Registry generation took 5.37 seconds. An extra TypeScript check with declaration generation enabled reported TS4020 for `NodeInspectSymbol` in the existing ResourceStackLifecycle and ResourceStackOperations services. The AWS package generates declarations for its SDK only.

### Registry demonstration

- [x] The sample included one randomly selected API Gateway routing resource with an offline test and three other services drawn from ACM, EC2, ECR, IAM and Lambda. The EC2 draw selected Subnet from VPC, Subnet and RouteTable. A temporary manifest kept all 170 declarations and omitted only the four selected management entries. The [generator](../tools/compileAwsServiceResourceDeclarations.ts) produced 42 entries. All four selected workflows failed with `ResourceCommandUnsupported`. The independent [route table teardown](../tests/aws/resourcePolicies.test.ts) passed in both runs.
- [x] Regenerating from the original manifest restored all 46 entries byte for byte. The same five offline workflows passed in one worker. The [WebSocket stack](../tests/aws/managementCoverage.test.ts) changed and removed RouteResponse while keeping its route connected. The [network stack](../tests/aws/resourcePolicies.test.ts) removed the subnet and VPC after both declarations disappeared. The [certificate stack](../tests/aws/acmCertificateLifecycle.test.ts) retained a certificate while it was in use and removed it after release. The [Lambda stack](../tests/aws/lambdaFunctionLifecycle.test.ts) changed the code at the same ARN, cleared the environment and kept an external tag.

The four services share the [registry lookup](../providers/aws/management/resourcePolicies.ts). Only RouteResponse in this sample uses `gatewayPolicy`. Subnet, Certificate and Function each have an existing policy that supplies their provider decisions. The comparison establishes which commands the registry enables. It leaves the cost of developing those policies as a separate question.

## Tasks

### Whole-service development workflow

Local review: `feat/aws-efs` in `.nomoss/worktrees/aws-adaptive-retry` starts at `e1888449` on `dev`. The catalog change in `8b7a3f91` supplies the declarations for the service policies. The local merge into `dev` records the reviewed branch tip as its second parent.

- [x] The [generator](../tools/awsServiceResources/README.md) selected both Application Auto Scaling declarations from one namespace. Both files matched the full build byte for byte. The registry verified 206 management bindings across all services. Missing policy exports block registry generation. The generator guard, scoped lint, generated lint and project Effect check passed.
- [x] The [shared lifecycle](../providers/aws/management/upsert.ts) accepts a generated SDK operation for services that use the same write to create and update. The scaling policy identifies its target by namespace, dimension and resource ID. The target supports SDK tags.
- [x] The [live ECS case](../tests/integration/aws/applicationautoscaling/service.integration.test.ts) verified all three policy strategies, tag and schedule removal, suspension withdrawal, drift and protection of an external schedule. The fixture compares AWS values before and after the change and checks the next plan. Teardown left no saved stack. Other target services received model checks only.
- [ ] Verify replacement when the target identity changes. Keep remaining limits in the [deployment reference](../docs/providers/aws-resource-coverage.md).

### AWS management policies for messaging, identity, monitoring and DNS

The [coverage table](../docs/providers/aws-resource-coverage.md#resource-types) includes 33 new policies. The [service integration suites](../docs/development/testing.md) exercise the following behavior in AWS.

- [x] Move a KMS alias between keys and confirm that teardown schedules both keys for deletion.
- [x] Update a CloudWatch composite alarm and dashboard. Replace a log stream, update metric and subscription filters, preserve unrelated filters and remove a Logs resource policy.
- [x] Remove a queue from an SQS queue policy and confirm that the queue loses the grant.
- [x] Change an IAM group's path and permissions while preserving independent grants. Exercise OIDC and SAML providers with public metadata.
- [x] Change Cognito role assignments while preserving the identity pool.
- [x] Verify SNS delivery to SQS, remove the subscription and check that delivery stops. Remove both forms of topic policy and confirm that the original permissions return.
- [x] Manage a Route 53 health check and preserve unrelated records when changing and removing a record group.
- [x] Change which events an [EventBridge pipe](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-pipes.html) delivers and verify that both queues survive pipe removal.
- [ ] Verify KMS ReplicaKey in a second approved region.
- [ ] Verify the remaining IAM credential, user, policy attachment, instance profile, server certificate and service-linked role operations in AWS. Follow the [IAM ownership and credential requirements](dev-attempts_aws-smithy-resource-generation.md#tasks).
- [ ] Verify Cognito user pool groups, identity providers and resource servers in AWS.
- [ ] Define how to protect the seed that IAM returns only when creating a VirtualMFADevice and how to resume enrollment after interruption. The generated declaration exposes only the serial number.

### Manage complete services with the generated SDK

The [management registry](../providers/aws/generated/managementRegistry.ts) loads policies for App, Branch, Domain, Webhook, BackendEnvironment, Job and Deployment. The [app and branch policies](../providers/aws/management/amplify/applications.ts) share the service that prepares credentials, variables and tags. The scoped policy compiler passed after corrections to automatic branch settings and confirmation of partial requests. Full project type checking stopped under memory pressure. Keep subsequent checks scoped to one consumer at a time.

- [ ] Verify that a failed Amplify job stops dependent work and remains available for teardown. When removing a running job, wait for cancellation before deleting its history.
- [ ] Verify that an update to an unrelated Amplify setting preserves credentials, environment variables and tags that the stack has never managed. Remove previously declared values and confirm the reset on the next provider read.
- [ ] Manage the Amplify app and its branches through the [native stack](../providers/aws/runtime.ts). Verify that a domain and webhook follow the selected branch, a backend environment can be replaced, and a job or deployment can run against that branch. Apply a change and remove the declarations. Verify saved identities, protected webhook URLs and removal order.
- [ ] Manage an Internet Monitor monitor through the same lifecycle. Apply a change to the monitored resources and settings, retain unrelated tags, and verify that removal targets the saved monitor.
- [ ] Review both services for duplicated SDK schemas, request construction and lifecycle decisions. Run lint on changed source during development, type check affected consumers and exercise observable stack behavior before recording coverage.

### Verify existing routing policies

- [ ] Verify interrupted creation for the API Gateway authorizer, integration and route in an offline stack. Confirm that retry reuses each saved ID and that the route still points to the original integration.

### Finish the policy rewrite

Commit `93e3c7bd` on `feat/route53-dns` contains the generated Lambda and Route 53 clients and their manifests. The SDK suite passed 15 tests and the SDK declaration build passed.

- [ ] Finish the [Lambda Function property review](dev-attempts_aws-lambda.md#lambda-function-rewrite) and verify an ECR image update through the existing function ARN.

### Expand AWS resource coverage

- [ ] Establish a resource declaration source for EventBridge V2 buses, sources, subscribers and resource policies. The [client](../tools/awsServiceResources/sources/eventbridgev2.json) covers 25 operations. The pinned Registry defines the original EventBridge bus. V2 creation takes storage and encryption settings, and V2 updates identify the bus by ARN. Verify the V2 identity through creation, update and removal before listing a managed type in the [coverage guide](../docs/providers/aws-resource-coverage.md).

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
