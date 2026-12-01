# Replace AWS SDK runtime dependencies

## Tracker maintenance

Keep each task open until its acceptance check passes. Record delivered behavior under Completed work. Keep source references with the task they support.

## Scope statement

Nomoss must obtain and renew AWS credentials, choose a service address, sign requests, and execute generated AWS operations without an AWS SDK or JavaScript Smithy runtime dependency. A TypeScript application must be able to supply source credentials and a target role, then use that role through a generated client. Preserve the generated client and stack workflows, including the existing development profile and workload credential sources. Keep Smithy models and the converter as inputs to generation.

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

## Tasks

- [ ] Complete credential discovery. Preserve configured profile precedence, static environment keys, shared credentials files, IAM Identity Center and login profiles, process credentials, web identity, and container and EC2 workload credentials. Resolve and refresh each source through the production credential provider. Coordinate Identity Center refresh for callers sharing a session, and keep secrets out of diagnostic output. Use the [SDK default chain](../refs/aws-sdk-js-v3/packages-internal/credential-provider-node/src/defaultProvider.ts) and the [profile resolver](../refs/aws-sdk-js-v3/packages-internal/credential-provider-ini/src/resolveProfileData.ts) as the compatibility reference.
- [ ] Complete request settings and signing compatibility. Preserve explicit region precedence, shared file overrides, region discovery, retry limits, FIPS, dual-stack, and custom service URLs. Verify that global IAM and regional services use the correct host and signing region. Cover restricted partitions, signed and unsigned operations, and supported path and query forms. Confirm that local commands can prepare a stack without AWS credentials. Use the [Smithy rules specification](../refs/smithy/docs/source-2.0/additional-specs/rules-engine/specification.rst) and the [signing fixtures](../refs/smithy-typescript/packages/signature-v4/src/suite.fixture.ts).
- [ ] Complete the AWS Query replacement. Generate wire metadata from Smithy and use it for form requests and XML replies, including nested and flattened collections, timestamps, pagination, and modeled errors with request IDs. Keep the existing JSON execution path. An XML parser can handle XML syntax; Nomoss implements the AWS Query wire rules and validates the result against the generated schema. Verify IAM behavior against the [AWS Query specification](../refs/smithy/docs/source-2.0/aws/protocols/aws-query-protocol.rst).
- [ ] Repeat the package install and live AWS checks after completing the remaining credential sources and protocol work. Follow the [integration testing procedure](../docs/development/testing.md#test-aws-workflows).

## Shared role profile handoff

The credentials implementation is commit `448271a` and the live verification stack is commit `3abf78d` on `feat/aws-core-credentials` in `.nomoss/worktrees/protocols-and-resources`. The receiving branch is local `dev`. The 19 tests in the credential and AWS client suites passed, along with lint on the changed files and the project type check.

The test role plan lists one IAM role and shows the supplied role ARN as its trusted principal. The CLI rejects a missing ARN or an STS session ARN before preparing the plan. The live verification role remains available for repeat checks. Use the provisioning profile and the same Nomoss state to delete it when testing ends.
