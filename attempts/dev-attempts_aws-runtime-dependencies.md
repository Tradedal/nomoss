# Replace AWS SDK runtime dependencies

## Tracker maintenance

Keep each task open until its acceptance check passes. Record delivered behavior under Completed work. Keep source references with the task they support.

## Scope statement

Nomoss must obtain and renew AWS credentials, choose a service address, sign requests, and execute generated AWS operations without an AWS SDK or JavaScript Smithy runtime dependency. A TypeScript application must be able to supply source credentials and a target role, then use that role through a generated client. Preserve the generated client and stack workflows, including the existing development profile and workload credential sources. Keep Smithy models and the converter as inputs to generation.

For AWS stack deployments, the operator bootstraps a target once. The application declares the target partition, account, and region. Nomoss derives the deployment role from that target and uses the operator's credentials to assume it.

## Direction

Keep credential discovery and renewal behind the public credential Layer. That Layer uses the generated credential exchange clients and supplies signing credentials to the shared runtime. A selected profile controls the identity used for the request. If its source fails, report the failure without choosing a different identity.

Use the same request execution code for credential exchanges and other AWS operations. A signed STS request uses the source credentials for the role assumption. An operation that Smithy marks as unsigned skips signing; its token or other input supplies the authorization AWS requires. Authentication executes in TypeScript. Keep the generator responsible for carrying the model's requirements into the operation contract.

## Completed work

- [x] The [SDK package](../providers/aws/sdk/README.md) provides generated service clients and public credential Layers to standalone applications and Nomoss stacks. The default provider uses environment keys, static profile keys, or IAM Identity Center credentials. A live suite used Identity Center credentials to sign IAM and SQS requests.
- [x] Applications can supply source credentials and a target role to the [programmatic STS Layer](../providers/aws/sdk/credentials/awsAssumeRole.ts). The [request recovery test](../tests/aws/awsClient.test.ts) verifies that a retry after STS renewal resends the original payload and idempotency token with the renewed credentials.
- [x] The shared AWS Query client sends signed form requests and decodes XML replies for IAM, STS, and other published services. The [feature reference](../docs/sdk/aws-sdk-feature-support.md) records protocol coverage and the current credential gaps.
- [x] The default credential provider signs as the role selected by a shared profile with `source_profile` or `credential_source = Environment`. The [role profile tests](../tests/unit/aws/credentials/awsRoleProfiles.test.ts) verify that concurrent requests share session renewal and that missing or cyclic sources fail before an AWS request. The [Nomoss verification stack](../docs/development/testing.md#iam-role-for-live-verification) created a test role, and the identity probe returned the expected assumed role ARN in AWS.
- [x] The public SDK Layer supports web identity token files, container task credentials, and IMDSv2. The [workload credential tests](../tests/aws/awsWorkloadCredentials.test.ts) confirm that signing keeps the expected identity through renewal, that shared role profiles can use container or instance credentials, and that disabling IMDS prevents requests.
- [x] Two IAM Identity Center roles can share a sign-in after its token expires. The [credential tests](../tests/aws/awsNativeCredentials.test.ts) exercise a provider that accepts the refresh token once, then verify that a generated call signs as the selected role. An expired sign-in that needs replacement reports its profile name.
- [x] A shared profile can use a trusted `credential_process` helper. The [process credential tests](../tests/aws/awsProcessCredentials.test.ts) verify that the SDK signs as the selected identity after the helper renews its credentials. A helper failure names the profile without exposing the helper's output.
- [x] A profile created by `aws login` can use and renew its cached session. The [Sign-In renewal test](../tests/aws/awsLoginCredentials.test.ts) verifies that a generated call signs as the selected identity after renewal and that the CLI cache receives the new refresh token. The standalone install also verified that a missing sign-in reports the affected profile.
- [x] A standalone application installed the packed SDK and exercised shared role and web identity exchanges through the public Layer with simulated AWS responses. Its dependency graph contained no AWS SDK, AWS Crypto, or JavaScript Smithy packages.
- [x] The [AWS bootstrap declaration](../providers/aws/awsBootstrapResources.ts) creates the deploy and lookup roles and the SSM version marker with verified caller credentials. An existing bootstrap reported all resources unchanged and retained its state file. A second target created only the three bootstrap resources and showed them unchanged in a follow-up diff.
- [x] The [AWS stack commands](../providers/aws/runtime.ts) select the lookup role for reads and the deploy role for deployment and removal. They check the SSM marker before declaration or execution. CloudTrail showed the lookup role reading the marker and the deploy role creating an IAM role. A source identity outside the role trust policy caused the command to stop at STS before it could read the marker or run resource operations.

## Tasks

### Live web identity verification

- [ ] Run a generated identity call with a projected web identity token. Verify the expected role ARN before and after renewal.

### Live AWS Sign-In verification

- [ ] Run a generated identity call with a live `aws login` session. Verify that the call reports the selected identity before and after renewal.

### Separate request settings and signing work

- [ ] Verify the remaining settings and signing cases for explicit region precedence, shared file overrides, region discovery, retry limits, restricted partitions, and signed and unsigned requests. Preserve the tested global and regional signing rules, FIPS, dual stack, and custom URLs. Confirm that local stack preparation succeeds without AWS credentials.

### Last: live ECS and EC2 verification

- [ ] Run a generated identity call in an ECS task and confirm it returns the task role ARN before and after renewal. Verify that a shared role profile can use the task credentials as its source.
- [ ] Run a generated identity call on an EC2 instance that requires IMDSv2 and confirm it returns the instance role ARN before and after renewal. Verify that a shared role profile can use the instance credentials as its source.

## Shared role profile integration

Local `dev` merged `feat/aws-core-credentials` at `079a3e1` in merge commit `b173dfd`. All 19 focused tests and lint passed on the merged checkout. The live identity probe returned the expected test role ARN in the development account. The identical tracked tree passed the project type check in the feature worktree.

## Workload credential integration

Local `dev` merged `feat/aws-workload-credentials` at `28a8272` in merge commit `fdb1ab4`. All 25 focused tests, lint, and the project type check passed on the merged checkout. The tests exercised the public SDK Layer with simulated provider responses.

## Local credential integration

The 29 focused credential tests, scoped lint, and the project type check passed. Live credential checks remain open under Tasks.

## AWS bootstrap handoff

The bootstrap workflow passed scoped Biome lint, the project type check, and 37 tests across AWS signing, role profiles, stack lifecycle, and the CLI. Live verification used the bootstrap and AWS stack commands.
