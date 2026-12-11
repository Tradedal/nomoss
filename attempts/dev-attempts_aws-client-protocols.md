# AWS client protocol support

## Tracker maintenance

Keep this section at the top. Combine related tasks as they finish and record the public behavior and evidence that support completion. Record the reviewed commit and target branch at handoff. Follow [Worktree handoffs](../docs/development/worktree-handoffs.md).

## Scope statement

`@nomoss/aws` has 316 service clients on `feat/aws-remaining-sdk-clients` in `.nomoss/worktrees/aws-remaining-sdk-clients`. The current batch adds 105 clients with 3,580 modeled operations. The integration target is local `dev`. See the [coverage reference](../docs/application/aws-sdk-client-coverage.md) for each import and its call verification.

## Direction

Use the existing Smithy rule evaluator and event stream index for operation metadata. Preserve the [AWS client dependency policy](dev-attempts_aws-s3.md#direction) and the shared Effect runtime. Record fixture evidence separately from calls to AWS.

## Completed work

- [x] Add 42 service clients with 2,243 modeled operations. All 42 loaded from the package archive and exposed every modeled operation in JavaScript and TypeScript declarations. The same archive check confirmed all 930 operations in the six previously partial clients. The generator check, project type check, and all 77 AWS tests passed. Commit `0211e3dc` is on `feat/aws-remaining-sdk-clients` for review before integration into `dev`.
- [x] The [Security Hub client](../providers/aws/sdk/generated/clients/securityhub/client.ts) exports all 123 modeled operations. Named [finding schemas](../providers/aws/sdk/generated/clients/securityhub/schemas-models.ts) let TypeScript emit declarations for nested resources. A fixture through the built `GetFindings` client decoded an S3 bucket and its compliance status.
- [x] The [SES v2 client](../providers/aws/sdk/generated/clients/sesv2/client.ts) exports 116 operations. A transport fixture accepted a regional `SendEmail` signed with SigV4. With a global resource ID, it verified the multi-region address, the region set, and the SigV4a signature using the [AWS CRT test public key](../refs/aws-crt-nodejs/lib/native/auth.spec.ts).
- [x] The [Bedrock Runtime client](../providers/aws/sdk/generated/clients/bedrock-runtime/client.ts) exports 11 operations. In a TLS HTTP/2 fixture, `InvokeModelWithBidirectionalStream` returned a model event while the caller kept its input stream open. The fixture verified the signature of the input event and the signature of the empty frame sent at the end of the upload. The JSON events carry modeled blob fields as base64 strings.
- [x] Keep the existing signing helper at `@nomoss/aws/signer` and publish the AWS Signer service at `@nomoss/aws/aws-signer`. All 216 new package imports have distinct paths.
- [x] Generate Audit Manager, Directory Service, Data Lifecycle Manager, QuickSight, Recycle Bin and Route 53 Recovery Readiness with Unicode patterns. Each manifest checks the original pattern before applying its correction. QuickSight distributes its model schemas across two files to keep both within Biome's size limit.
- [x] Verify Data Exchange and CodeCatalyst through [transport fixtures](../tests/aws/awsClient.test.ts). `SendApiAsset` signs the caller's prefixed headers, sends query parameters and text, and returns the original response text and headers. `VerifySession` requires the caller's bearer token and sends it in the Authorization header.
- [x] Use Smithy's service rename for the Timestream for InfluxDB `Date` shape. The generated `DateShape` schema checks the original YYYY-MM-DD pattern.
- [x] Commit 108 clients with 4,257 modeled operations in `79f4da0f`.
- [x] Run the generator check, Biome on the changed TypeScript files and the repository's TypeScript module checker on the handwritten changes. All 79 AWS tests passed in 20 files with one worker.

- [x] Verify all 3,580 operation exports against the pinned models for the next 105 clients. Projen added 210 import paths to both package export maps and preserved every existing entry. The generated clients select REST JSON 1 for 87 services, AWS JSON 1.0 for 12 and AWS JSON 1.1 for six.
- [x] Format the staged clients together and run one TypeScript check with a single worker. A Polly type error stopped publication before any file changed. The 64 clients selected after reviewing the errors passed in 149.73 seconds with a maximum resident size of 1.07 GiB.

- [x] Preserve the HTTP `StatusCode` alongside the JSON response fields for Customer Profiles `CreateSegmentEstimate`, `GetSegmentEstimate` and `ListProfileAttributeValues`. All three generated operations bind the response code and keep body decoding enabled.
- [x] Apply Smithy's `aws.auth#unsignedPayload` to Lex Runtime V2 `RecognizeUtterance`. The signer uses `UNSIGNED-PAYLOAD` for buffered audio and HTTPS streams while signing the request. Both regenerated clients and the affected generator and transport code passed scoped TypeScript checks.

## Tasks

- [ ] Prioritize SageMaker, Connect and IoT in a later batch. Keep legacy and niche services deferred.
- [ ] Resolve Smithy protocol selection for Health, Translate, Performance Insights, Application Insights, Firewall Manager, AppStream and GameLift. Their models declare both AWS JSON and RPC v2 CBOR.
- [ ] Handle Polly's optional event stream, Neptune Graph's host label and the status response headers on Bedrock AgentCore's `GetAgentCard`. Check the WorkSpaces Thin Client device name pattern and investigate the Network Security Manager conversion error.

- [ ] Record live validation separately when AWS resources and permissions are available. For Security Hub, use the read-only `GetFindings` operation in an enabled region and record the result.
- [ ] Verify SES v2 SigV4a in browser runtimes. The signer imports the derived P-256 scalar through WebCrypto. Record which runtimes accept the import and verify a global send with the AWS CRT test public key.

## References

- [AWS authentication properties](../refs/smithy/docs/source-2.0/aws/rules-engine/auth-schemes.rst)
- [Smithy event streams](../refs/smithy/docs/source-2.0/aws/amazon-eventstream.rst)
- [AWS client generation](../tools/awsServiceResources/README.md#generate-aws-service-clients)
