# Foundational AWS clients and S3 Bucket management

## Tracker maintenance

Keep this section at the top of each tracker. Consolidate completed tasks into delivered outcomes and combine overlapping tasks as the work progresses.

State the result each task must deliver and the behavior that establishes completion. Include acceptance conditions in the task. Follow repository validation guidance.

Before marking a task complete, compare the requested result and initial behavior with what the affected workflow now delivers. Confirm that it preserves the required existing behavior.

## Scope statement

Nomoss exports 57 AWS service clients. The [SDK inventory](../docs/application/aws-resource-coverage.md#foundational-sdk-inventory) records service coverage. This tracker covers the S3 Bucket policy rewrite, its lifecycle verification, and AWS client gaps that affect resource management.

## Direction

Use the pinned Smithy model to select addresses, signing settings, and operation bindings. The [batch command](../tools/awsServiceResources/README.md#generate-aws-service-clients) and single service command use the same generator. Count the maintained source and every emitted file when measuring reductions. Compare runs against the same pinned input and verify the operation list and package imports.

Keep `@nomoss/aws` and its tests free of AWS SDK and Smithy JavaScript dependencies. Commit `1af8ca0` removed those dependencies from request execution and credential resolution. Commit `57853fb` removed `@smithy/core` from event stream decoding. Use the [existing Smithy rule evaluation in the generator](../tools/awsCloudControl/AwsJsonOpenApiExtension.java) when extending the routing metadata that the shared client consumes.

The S3 Bucket declaration follows the CloudFormation Registry. The resource policy supplies AWS rules and call order. The shared lifecycle owns identity, confirmation, saved state, and recovery.

## Completed work

### S3 Bucket policy rewrite

A stack can change an existing bucket without losing its identity or settings owned by another tool. Preparation handles definitive configuration errors before writes can start.

- [x] The [bucket policy](../providers/aws/management/s3/bucket.ts) exposes its lifecycle through the default registry. The 12 live bucket cases passed on `feat/route53-dns` on 2026-12-06. They cover bucket identity and removal, CORS withdrawal, KMS reset to AES256, and rejection of versioning suspension when Object Lock requires it. The account regional case kept the original report until the declared cleanup removed it. A denied bucket read retained saved ownership.
- [x] A corrected replication or analytics declaration applies to the original bucket after rejection. Replication requires versioning on both buckets. Storage Class Analysis accepts the format in the pinned S3 model; ORC and Parquet requests direct users to S3 Inventory. Commit `742d0d6` contains the `PutBucketAnalyticsConfiguration` response fix and preserves all 112 S3 operations.
- [x] The live settings cases confirm that withdrawing logging, EventBridge delivery, or a named metric clears the owned setting and preserves an external metric. S3 moves to `BucketOwnerEnforced` after the stack withdraws its log delivery ACL. Metadata V2 saves table identifiers and omits the encryption settings from saved outputs. See the [bucket suite](../tests/aws/native/s3/bucket.integration.test.ts).
- [x] Ordinary tagging and ABAC transitions preserve an unrelated cost tag. The bucket stays in its prior ABAC mode after invalid tags are rejected, and a corrected tag applies to the same bucket. The [client manifest](../tools/awsServiceResources/sources/s3.json) and shared codec handle the response and checksum requirements for these calls.

### Shared AWS client behavior

The same SDK needs to make correctly signed requests across AWS services and preserve the provider's data and errors. The [SDK inventory](../docs/application/aws-resource-coverage.md#foundational-sdk-inventory) and [client validation tracker](dev-attempts_aws-client-validation.md#completed-work) record service counts, trace links, and live operation evidence.

- [x] Generated clients cover AWS Query operations for IAM, RDS, SNS, and ELBv2 and EC2 reads for VPCs and subnets. The package exposes 57 clients. S3 and S3 Control expose 112 and 97 operations respectively. S3 Control kept its address table when regenerated routes lacked standard-mode addresses.
- [x] S3 can read general purpose buckets, regional access points, Outposts access points, and directory buckets using the correct host and signing scope. The [S3 Express test](../tests/aws/awsS3Express.test.ts) reopens a report after session expiration. The [AWS client cases](../tests/aws/awsClient.test.ts) check regional mismatch and custom address rules for FIPS and dual stack.
- [x] Shared XML decoding handles namespaces, empty structures, and accepted empty success responses. The SDK sends checksums when the modeled operation requires them. The [event stream tests](../tests/aws/awsEventStream.test.ts) confirm checksum handling and preservation of records received before a later error. Kinesis uses the same event reader to deliver records over HTTP/2 and close the response when the subscriber stops.
- [x] Generated API Gateway, API Gateway V2, and EventBridge Schemas operations preserve binary bodies. AppSync accepts the provider's optional null values while retaining required list types. CloudFront decodes the uppercase HTTP version AWS returned while keeping its request enum. CloudTrail retains the HTTP status attached to its modeled error. These behaviors are recorded alongside their services in the [SDK inventory](../docs/application/aws-resource-coverage.md#foundational-sdk-inventory).

## Tasks

All 12 live bucket cases passed with the rewritten S3 policy.

- [ ] Verify the bucket workflows when the [AWS policy rewrite](dev-attempts_aws-resource-management-repair.md#finish-the-policy-rewrite) reaches local `dev`.

## References

- [S3 Bucket Registry schema](../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-s3-bucket.json)
- [Pinned S3 model manifest](../tools/awsServiceResources/sources/s3.json) and [S3 Control manifest](../tools/awsServiceResources/sources/s3-control.json)
- [Develop resource management](../docs/development/effect-native-development.md#develop-resource-management)
