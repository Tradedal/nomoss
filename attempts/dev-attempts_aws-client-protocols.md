# AWS client protocol support

## Tracker maintenance

Keep this section at the top. Combine related tasks as they finish and record the public behavior and evidence that support completion. Record the reviewed commit and target branch at handoff. Follow [Worktree handoffs](../docs/development/worktree-handoffs.md).

## Scope statement

`@nomoss/aws` has 103 service clients on `feat/aws-remaining-sdk-clients`. Each client exports every operation in its pinned AWS model. The next batch targets about 100 additional services. See the [coverage reference](../docs/application/aws-sdk-client-coverage.md) for the available imports and their call verification.

## Direction

Use the existing Smithy rule evaluator and event stream index for operation metadata. Preserve the [AWS client dependency policy](dev-attempts_aws-s3.md#direction) and the shared Effect runtime. Record fixture evidence separately from calls to AWS.

## Completed work

- [x] Add 42 service clients with 2,243 modeled operations. All 42 loaded from the package archive and exposed every modeled operation in JavaScript and TypeScript declarations. The same archive check confirmed all 930 operations in the six previously partial clients. The generator check and all 77 AWS tests passed.
- [x] The [Security Hub client](../providers/aws/sdk/generated/clients/securityhub/client.ts) exports all 123 modeled operations. Named [finding schemas](../providers/aws/sdk/generated/clients/securityhub/schemas-models.ts) let TypeScript emit declarations for nested resources. A fixture through the built `GetFindings` client decoded an S3 bucket and its compliance status.
- [x] The [SES v2 client](../providers/aws/sdk/generated/clients/sesv2/client.ts) exports 116 operations. A transport fixture accepted a regional `SendEmail` signed with SigV4. With a global resource ID, it verified the multi-region address, the region set, and the SigV4a signature using the [AWS CRT test public key](../refs/aws-crt-nodejs/lib/native/auth.spec.ts).
- [x] The [Bedrock Runtime client](../providers/aws/sdk/generated/clients/bedrock-runtime/client.ts) exports 11 operations. In a TLS HTTP/2 fixture, `InvokeModelWithBidirectionalStream` returned a model event while the caller kept its input stream open. The fixture verified the signature of the input event and the signature of the empty frame sent at the end of the upload. The JSON events carry modeled blob fields as base64 strings.

## Tasks

- [ ] Add about 100 service clients with [pinned AWS models](../tools/awsServiceResources/README.md#generate-aws-service-clients). Select services whose operations can use the shared protocols. Check that the package archive exports every modeled operation in JavaScript and TypeScript, and record any service that requires a separate protocol change.
- [ ] Record live validation separately when AWS resources and permissions are available. For Security Hub, use the read-only `GetFindings` operation in an enabled region and record the result.
- [ ] Verify SES v2 SigV4a in browser runtimes. The signer imports the derived P-256 scalar through WebCrypto. Record which runtimes accept the import and verify a global send with the AWS CRT test public key.

## References

- [AWS authentication properties](../refs/smithy/docs/source-2.0/aws/rules-engine/auth-schemes.rst)
- [Smithy event streams](../refs/smithy/docs/source-2.0/aws/amazon-eventstream.rst)
- [AWS client generation](../tools/awsServiceResources/README.md#generate-aws-service-clients)
