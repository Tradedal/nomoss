# Foundational AWS clients and S3 Bucket management

## Tracker maintenance

Keep this section at the top of each tracker. Consolidate completed tasks into delivered outcomes and combine overlapping tasks as the work progresses.

State the result each task must deliver and the behavior that establishes completion. Include acceptance conditions in the task. Follow repository validation guidance.

Before marking a task complete, compare the requested result and initial behavior with what the affected workflow now delivers. Confirm that it preserves the required existing behavior.

## Scope statement

Nomoss exports 57 AWS service clients. The [SDK inventory](../docs/application/aws-resource-coverage.md#foundational-sdk-inventory) records service coverage. This tracker covers S3 Bucket lifecycle verification and AWS client gaps that affect resource management.

## Direction

Use the pinned Smithy model to select addresses, signing settings, and operation bindings. The [batch command](../tools/awsServiceResources/README.md#generate-aws-service-clients) and single service command use the same generator. Count the maintained source and every emitted file when measuring reductions. Compare runs against the same pinned input and verify the operation list and package imports.

Keep `@nomoss/aws` and its tests free of AWS SDK and Smithy JavaScript dependencies. Commit `1af8ca0` removed those dependencies from request execution and credential resolution. Commit `57853fb` removed `@smithy/core` from event stream decoding. Use the [existing Smithy rule evaluation in the generator](../tools/awsCloudControl/AwsJsonOpenApiExtension.java) when extending the routing metadata that the shared client consumes.

The S3 Bucket declaration follows the CloudFormation Registry. The resource policy supplies AWS rules and call order. The shared lifecycle owns identity, confirmation, saved state, and recovery.

## Completed work

- [x] The shared SDK publishes the full IAM, RDS, SNS, and ELBv2 AWS Query models. The clients share request and response codecs. The [validation tracker](dev-attempts_aws-client-validation.md#completed-work) records verified calls.
- [x] The shared SDK generates `DescribeVpcs` and `DescribeSubnets` from the pinned EC2 Query model. Signed AWS calls returned one VPC by ID and three subnets in that VPC. The [SDK inventory](../docs/application/aws-resource-coverage.md#foundational-sdk-inventory) links the live trace and records the local pagination and error checks.
- [x] S3 exports all 112 modeled methods and S3 Control exports all 97. Shared REST XML codecs removed 13,696 lines and 628,046 bytes across S3 Control and Route 53. S3 Control kept its previous address table because regenerated routes were empty for 96 operations in the standard mode.
- [x] The shared client selects the bucket or account address from named generated variants. Ordinary S3 buckets can use the bucket name in the host or path, and S3 directory control requests use their own signing scope. The [bucket lifecycle unit test](../tests/aws/awsClient.test.ts) verifies create, read, and confirmed removal.
- [x] The [native S3 Bucket policy](../providers/aws/management/s3/bucket.ts) uses the full Registry declaration and saves its identity through the shared lifecycle. The [live stack test](../tests/aws/native/s3/bucket.integration.test.ts) created a bucket, enabled versioning and added CORS at the saved identity, cleared CORS, and verified deletion from AWS and saved state.
- [x] The ACM client verified 45 modeled routing successes and four modeled rejections locally. Live `GetAccountConfiguration` and `ListAcmeEndpoints` passed. [SDK inventory](../docs/application/aws-resource-coverage.md#foundational-sdk-inventory)
- [x] Signed S3 Control calls applied, changed, and removed a tag on a general purpose bucket. Reads confirmed each change, and `HeadBucket` returned HTTP 404 after cleanup.
- [x] A signed S3 Control `ListJobs` call succeeded for the integration account with the account address variant.
- [x] The generated Lambda client binds the request and response blobs and returns the actual HTTP status. The [live Lambda stack test](../tests/aws/native/lambda/function.integration.test.ts) verified signed synchronous invocations before and after an update.
- [x] The [package exports](../providers/aws/sdk/package.json) point to the generated client entries. Of the 57 clients, 53 use two TypeScript files and four use three.
- [x] The [shared XML codec](../providers/aws/sdk/client-core/awsRestXmlCodecs.ts) preserves qualified attributes and looks up elements by local name. The [live S3 test](../tests/aws/native/s3/bucket.integration.test.ts) verifies that a new bucket grants its canonical owner full control. The prefixed ELBv2 response still decodes, and an XML list with only namespace declarations remains empty.
- [x] The [AWS event stream reader](../providers/aws/sdk/client-core/awsEventStream.ts) verifies both message checksums before delivering an event. The [S3 selection tests](../tests/aws/awsEventStream.test.ts) use fixed response bytes to verify that an import receives its records when AWS sends binary metadata and keeps those records if AWS later rejects the stream. The SDK and its tests run without the Smithy JavaScript packages.
- [x] API Gateway, API Gateway V2, and EventBridge Schemas export every modeled operation. Signed calls against HTTP fixtures returned the YAML export and code binding source as bytes. The [API import regression](../tests/aws/awsClient.test.ts) covers a regional import that supplies a query map and an explicit warning setting. The named setting takes precedence over the conflicting map entry.
- [x] The AppSync client exports all 74 operations. The [AppSync regression](../tests/aws/awsClient.test.ts) verifies that a required list still identifies its scalar item type when the service sends null for optional fields. Signed `ListGraphqlApis` and `GetGraphqlApi` calls returned the same API ID and hyphenated name. `ListTagsForResource` returned the same CloudFormation system tags as the API list. AppSync reserves the `aws:` prefix for system tags.
- [x] The S3 client uses generated routes for regional access point and Outposts ARNs. The [GetObject regression](../tests/aws/awsClient.test.ts#L545) reads separate reports through both ARNs using the modeled hosts and signing scopes. It also verifies that `AWS_S3_USE_ARN_REGION=false` rejects a region mismatch before HTTP. The existing general purpose bucket workflow still passes.
- [x] The client looks up custom URL support with the requested FIPS and dual stack flags. Signed HTTP fixtures verified that ACM reads certificate expiry settings from the configured URL with either flag, IAM rejects both combinations before HTTP, and standard IAM calls use the global host and sign in `us-east-1`. [AWS client tests](../tests/aws/awsClient.test.ts)
- [x] The package exports all 167 CloudFront operations and 68 EC2 Auto Scaling operations from the pinned models. CloudFront's three generated source files total 585,020 bytes. EC2 Auto Scaling's two total 401,607 bytes. Each source file is below 1 MiB, and the package build emits TypeScript declarations for both clients. Signed AWS calls decoded an empty public key list from CloudFront and an empty group list from EC2 Auto Scaling. Signed HTTP fixtures also verified reads with existing distribution tags and a named scaling group. [SDK inventory](../docs/application/aws-resource-coverage.md#foundational-sdk-inventory)
- [x] The package exports all 45 Kinesis operations from the [pinned model](../tools/awsServiceResources/sources/kinesis.json). `SubscribeToShard` uses the shared AWS event reader over HTTP/2. [Signed HTTP/2 tests](../tests/aws/awsKinesis.test.ts) verified record order, a modeled error after records, and response closure when the subscriber stops reading. S3 `SelectObjectContent` generates the same code with the shared event metadata.

## Tasks

### SDK generation priorities

- [ ] Support S3 Express when the [pinned S3 model](../tools/awsServiceResources/sources/s3.json) selects `sigv4-s3express`. The [generated directory routes](../providers/aws/sdk/generated/clients/s3/service.ts#L224) are empty for `GetObject` and `CreateSession`. The [route compiler](../tools/awsCloudControl/AwsJsonOpenApiExtension.java) drops addresses that retain the zone probe and reads signing properties only for `sigv4`. Preserve the zone and signing scheme from the evaluated rule. The model sets `DisableS3ExpressSessionAuth` on `CreateSession`, so the [generated method](../providers/aws/sdk/generated/clients/s3/client.ts#L6887) can use the configured AWS credentials to start the session. The [AWS SDK reference](../refs/aws-sdk-js-v3/clients/client-s3/src/S3Client.ts) explicitly supplies that operation when it configures session authentication. Verify that `GetObject` uses the modeled zonal URL and signs with the directory bucket credentials and `x-amz-s3session-token`. Verify that the client replaces expired credentials and that ordinary SigV4 operations keep using the configured AWS credentials.
- [ ] Verify why the CloudFront `ListDistributions` response fails validation at `DistributionList.Items.DistributionSummary.HttpVersion`. Compare the field AWS returns with the pinned model and confirm that the client can decode a distribution before closing the task.

### Reduce the generator and SDK

- [ ] Share identical scalar validators in [CloudTrail](../providers/aws/sdk/generated/clients/cloudtrail/schemas.ts) and [SSM](../providers/aws/sdk/generated/clients/ssm/schemas.ts), starting with repeated 128-character checks. Preserve each field's modeled constraints and annotations. Verify accepted and rejected values and measure the emitted bytes for both clients.
- [ ] Refresh CloudTrail to remove stale `fault` and `httpStatus` fields from its [generated error catalog](../providers/aws/sdk/generated/clients/cloudtrail/client.ts). Verify that a signed call still returns the modeled error and the HTTP status AWS sent. Compare two runs of the same model and confirm the operation list and generated byte count.

### S3 Bucket verification

- [ ] Verify account regional names and replacement. A denied `HeadBucket` must preserve ownership; an explicit HTTP 404 confirms absence. Deleting a bucket that still contains an application object must preserve the object and the saved bucket record.
- [ ] Verify ABAC tagging through S3 Control, ordinary tagging through S3, ACLs and ownership controls, default encryption after a reset, logging and notification removal, replication prerequisites, and Object Lock rules. Verify that clearing a named configuration removes only entries the stack manages.
- [ ] Check all metadata inputs and outputs against the Registry. Generate separate writable and output schemas for the V1 and V2 metadata configurations, including write-only encryption settings and the read-only ARNs, namespaces, and table names. Resolve the analytics format discrepancy before accepting the mapping: the Registry lists CSV, ORC, and Parquet, while the pinned S3 analytics operation models CSV.

## References

- [S3 Bucket Registry schema](../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-s3-bucket.json)
- [Pinned S3 model manifest](../tools/awsServiceResources/sources/s3.json) and [S3 Control manifest](../tools/awsServiceResources/sources/s3-control.json)
- [Develop resource management](../docs/development/effect-native-development.md#develop-resource-management)
