# AWS client validation

## Tracker maintenance

Keep this section at the top of each tracker. Consolidate completed tasks into delivered outcomes and combine overlapping tasks as the work progresses.

State the result each task must deliver and the behavior that establishes completion. Include acceptance conditions in the task. Follow repository validation guidance.

Before marking a task complete, compare the requested result and initial behavior with what the affected workflow now delivers. Confirm that it preserves the required existing behavior.

## Scope statement

Verify requests and responses through the public AWS SDK clients. The [SDK inventory](../docs/application/aws-resource-coverage.md#foundational-sdk-inventory) records client publication and live results by service. The [AWS generation tracker](dev-attempts_aws-s3.md#tasks) owns changes to the models, generator, and publication.

## Direction

Use the application Effect Layer and the [AWS test fixtures](../docs/development/testing.md#test-aws-workflows). Check the signed request and the result the application receives. Record local transport and live AWS evidence separately, with a trace for a live failure when available.

## Completed work

- [x] The [AWS Query codec](../providers/aws/sdk/client-core/awsQueryCodec.ts) serves CloudFormation, ELBv2, IAM, RDS, SNS, and STS. ELBv2's [local test](../tests/aws/awsQueryCodecs.test.ts) checks nested `CreateRule` form fields and decodes the rule ARN and `IsDefault`. RDS exports all 168 operations; a signed local `DescribeDBRecommendations` check decoded two pages.
- [x] The [retry tests](../tests/aws/awsClient.test.ts) verify that a buffered upload sends the original bytes after its source changes, a streamed upload gets one attempt, and a retry after credential expiration can sign with renewed credentials.
- [x] Earlier live S3 checks verified bucket versioning and removal, exact upload and download bytes, object key escaping, and cleanup. [Bucket trace](http://localhost:16686/trace/181ba7b8c337e52daa73b2e21f5176ec) · [Object trace](http://localhost:16686/trace/93f7408d95ddc22ac0899b8d262c58e6). Repeat the bucket checks after the route repair; the earlier results predate the current route failure.
- [x] The [S3 metadata test](../tests/aws/awsClient.test.ts) distinguishes ordinary headers from the `x-amz-meta-*` map. The [event stream tests](../tests/aws/awsEventStream.test.ts) verify that reading one record releases the response and that AWS can return a stream error after delivering records.
- [x] Signed local checks through the regenerated S3 Control and Route 53 clients verified XML decoding for `ListJobs` and `ListHostedZones`, including an empty Route 53 `Marker`. The Route 53 check used a fixture; it does not establish live coverage.
- [x] The signed Route 53 client decoded live `ListHostedZones` and `ListHostedZonesByName` responses. The [source correction](../tools/awsServiceResources/sources/route-53.json) accepts a first page with no echoed `Marker` and keeps the constraints on the value when AWS supplies it.
- [x] The [live Route 53 SDK test](../tests/aws/route53.integration.test.ts) creates and lists an isolated `.test` hosted zone, then creates, updates, and removes a TXT record. It checks the returned value and TTL after the update and verifies that AWS returns `NoSuchHostedZone` after cleanup.
- [x] The [hosted zone response correction](../tools/awsServiceResources/sources/route-53.json) uses the modeled resource path for `HostedZone.Id`. A live response returned a 33-character ID that included `/hostedzone/`. The bare ID still has a 32-character limit in requests.

## Tasks

- [ ] Verify signed `DescribeDBRecommendations` against live RDS. Check the recommendations in the first response and follow `Marker` when AWS returns it. Record the response and live trace in the inventory.
- [ ] Exercise the published S3 XML and header contracts after bucket routing works. Verify `RequestCharged` on `AbortMultipartUpload` with HTTP 204, the `GetBucketTagging` array, escaped XML on `PutBucketTagging`, policy text on `PutBucketPolicy`, and the single `x-id=PutObject` query value in the signed upload. [Tagging response design](../docs/application/designs/getBucketTaggingResponseDecoding.ts)
- [ ] Verify IAM Identity Center session renewal before AWS signing credentials exist. Refresh the cached access token with the generated `CreateToken` operation, then call `GetRoleCredentials` with that token. Verify that the returned role credentials can sign a subsequent AWS call. [Smithy security mapping](../tools/awsCloudControl/openApi.ts)
- [ ] Recheck the live response failures in the inventory. Start with ACM `KeyAlgorithm`, then check Route 53 Resolver, WAFv2, and Identity Store. Capture the field AWS returned and verify that the corrected decoder still rejects invalid values.
- [ ] Verify Route 53 routing generation against the pinned rules before replacing the [published routing table](../providers/aws/sdk/generated/clients/route-53/service.ts). The regenerated European Sovereign Cloud routes omit the fixed signing region `eusc-de-east-1` specified by the model.

## References

- [SDK feature support](../providers/aws/sdk/README.md#sdk-feature-support)
- [SDK generation command](../tools/awsServiceResources/README.md#generate-aws-service-clients)
- [Trace procedure](../docs/operations/observability-sop.md)

## Route 53 handoff

The `.nomoss/worktrees/protocols-and-resources` worktree delivered the Route 53 SDK through `feat/aws-route53` at `4a3ad99`. Local `dev` includes both SDK commits through `e365738`. The integrated SDK passed the scoped Biome checks, the Effect type check, and 19 SDK tests. The live Route 53 test passed in 129 seconds and AWS confirmed that the test zone was gone.
