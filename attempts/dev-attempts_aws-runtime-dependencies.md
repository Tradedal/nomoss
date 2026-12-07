# Replace AWS SDK runtime dependencies

## Tracker maintenance

Keep each task open until its acceptance check passes. Record delivered behavior under Completed work. Keep source references with the task they support.

## Scope statement

Nomoss must obtain and renew AWS credentials, choose a service address, sign requests, and execute generated AWS operations without an AWS SDK or JavaScript Smithy runtime dependency. A TypeScript application must be able to supply source credentials and a target role, then use that role through a generated client. Preserve the generated client and stack workflows, including the existing development profile and workload credential sources. Keep Smithy models and the converter as inputs to generation.

For AWS stack deployments, the operator bootstraps a target once. The application declares the target partition, account, and region. Nomoss derives the deployment role from that target and uses the operator's credentials to assume it.

## Direction

Publish STS, SSO, and SSO OIDC as service client packages under `providers/aws/generated/clients/`, using the same workspace rules as IAM and SQS. Keep the handwritten credential provider in its own package. It depends on those clients to acquire sessions. The generated clients depend on `@tradedal/aws-client-core`, which executes requests and receives credentials through Effect. Core has no dependency on the credential package. The application combines the packages through Layers.

Use the same request execution code for credential exchanges and other AWS operations. A signed STS request uses the source credentials for the role assumption. An operation that Smithy marks as unsigned skips signing; its token or other input supplies the authorization AWS requires. Authentication executes in TypeScript. Keep the generator responsible for carrying the model's requirements into the operation contract.

## Completed work

- [x] The AWS provider has separate packages for generated service clients and shared request execution. IAM and SQS install independently of the Nomoss stack engine. See the [AWS package layout](../providers/aws/README.md).
- [x] Projen configures STS, SSO, and SSO OIDC as generated service packages and `@tradedal/aws-credentials` as the handwritten credential package. The Nomoss runtime uses its public Layers. Yarn resolves the workspaces, and the client core package has no dependency on the credential package. See the [AWS package layout](../providers/aws/README.md).
- [x] Applications can supply source credentials and a target role to the [programmatic STS Layer](../providers/aws/credentials/awsAssumeRole.ts). The [request recovery test](../tests/aws/awsClient.test.ts) recovers an accepted result after STS renewal by resending the original payload and idempotency token.
- [x] The production Identity Center provider signed requests successfully in the live AWS suite. IAM User, Group, Role, and AccessKey passed creation, read, and teardown. The generated SQS client passed creation, update, and deletion. The other 12 IAM cases lack entries in the [native management registry](../providers/aws/management/resourceManagementRegistry.ts).
- [x] A clean application installed the packed IAM and SQS clients with client core, the credential package, and its generated service clients. The application constructed both clients with the public credential Layer. The installed dependency graph contained no AWS SDK, AWS Crypto, or JavaScript Smithy packages.
- [x] The default credential provider resolves shared role profiles through the same STS exchange used by the programmatic provider. The previous credential tests covered Identity Center renewal and roles selected in code. The [role profile tests](../tests/aws/awsRoleProfiles.test.ts) verify that applications select an identity through either a profile chain or an environment credential source, that concurrent calls share one renewed role session, and that missing or cyclic source profiles fail before an AWS request.
- [x] The [Nomoss role verification stack](../examples/aws/README.md#create-a-role-for-live-verification) created a role that trusts the IAM role selected by an Identity Center profile. A shared profile used that source to assume the new role, and the live identity probe returned the expected assumed role ARN.
- [x] The public SDK Layer supports web identity, container task credentials, and EC2 role credentials through IMDSv2. The earlier credential tests covered Identity Center and shared role profiles, leaving workload renewal unverified. The [workload tests](../tests/aws/awsWorkloadCredentials.test.ts) confirm that calls signed after web identity and ECS token rotation still use the intended role. They also confirm that shared role profiles can renew through either metadata source and that disabling IMDS prevents provider requests.
- [x] The [AWS bootstrap declaration](../providers/aws/awsBootstrapResources.ts) creates the deploy and lookup roles and the SSM version marker with verified caller credentials. An existing bootstrap reported all resources unchanged and retained its state file. A second target created only the three bootstrap resources and showed them unchanged in a follow-up diff.
- [x] The [AWS stack commands](../providers/aws/runtime.ts) select the lookup role for reads and the deploy role for deployment and removal. They check the SSM marker before declaration or execution. CloudTrail showed the lookup role reading the marker and the deploy role creating an IAM role. A source identity outside the role trust policy caused the command to stop at STS before it could read the marker or run resource operations.

## Tasks

- [ ] Verify workload credentials in live AWS environments. Run a generated identity call with a projected web identity token, an ECS task role, and an EC2 instance role with IMDSv2 required. Check the expected ARN before and after renewal.
- [ ] Complete credential discovery for `credential_process` and `aws login` profiles. Verify renewal through the public SDK Layer and keep tokens and keys out of diagnostics. Coordinate Identity Center refresh for callers who share a sign-in, and verify that a sign-in that needs renewal identifies the selected profile.
- [ ] Complete request settings and signing compatibility. Preserve explicit region precedence, shared file overrides, region discovery, retry limits, FIPS, dual-stack, and custom service URLs. Verify that global IAM and regional services use the correct host and signing region. Cover restricted partitions, signed and unsigned operations, and supported path and query forms. Confirm that local commands can prepare a stack without AWS credentials. Use the [Smithy rules specification](../refs/smithy/docs/source-2.0/additional-specs/rules-engine/specification.rst) and the [signing fixtures](../refs/smithy-typescript/packages/signature-v4/src/suite.fixture.ts).
- [ ] Complete the AWS Query replacement. Generate wire metadata from Smithy and use it for form requests and XML replies, including nested and flattened collections, timestamps, pagination, and modeled errors with request IDs. Keep the existing JSON execution path. An XML parser can handle XML syntax; Nomoss implements the AWS Query wire rules and validates the result against the generated schema. Verify IAM behavior against the [AWS Query specification](../refs/smithy/docs/source-2.0/aws/protocols/aws-query-protocol.rst).
- [ ] Repeat the package install and live AWS checks after completing the remaining credential sources and protocol work. Follow the [integration testing procedure](../docs/development/testing.md#test-aws-workflows).

## Shared role profile handoff

The 19 credential and AWS client tests passed, along with scoped lint and the project type check.

The test role plan lists one IAM role and shows the supplied role ARN as its trusted principal. The CLI rejects a missing ARN or an STS session ARN before preparing the plan. The live verification role remains available for repeat checks. Use the provisioning profile and the same Nomoss state to delete it when testing ends.

## Workload credential handoff

The project type check, scoped lint, and all 25 tests across workload, shared role, Identity Center, and AWS client suites passed. These tests use the public SDK Layer and simulated provider responses. Live workload verification remains open under Tasks.

## AWS bootstrap handoff

The bootstrap workflow passed scoped Biome lint, the project type check, and 37 tests across AWS signing, role profiles, stack lifecycle, and the CLI. Live verification used the bootstrap and AWS stack commands.
