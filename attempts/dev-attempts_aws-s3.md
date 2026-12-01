# Foundational AWS clients and S3 Bucket management

## Tracker maintenance

Keep this section at the top of each tracker. Consolidate completed tasks into delivered outcomes and combine overlapping tasks as the work progresses.

State the result each task must deliver and the behavior that establishes completion. Include acceptance conditions in the task. Follow repository validation guidance.

Before marking a task complete, compare the requested result and initial behavior with what the affected workflow now delivers. Confirm that it preserves the required existing behavior.

## Scope statement

Nomoss exports 50 AWS service clients. Finish the SDK gaps that block foundational workloads and reduce generated source while retaining the modeled operations. The [SDK inventory](../docs/application/aws-resource-coverage.md#foundational-sdk-inventory) records service coverage. The AWS provider currently has an IAM Role policy and no S3 Bucket policy; this tracker owns the S3 Bucket work. [AWS policy registration](../providers/aws/management/resourcePolicies.ts) · [IAM and API management repair](dev-attempts_aws-resource-management-repair.md#tasks)

## Direction

Use the pinned Smithy model to select addresses, signing settings, and operation bindings. The [batch command](../tools/awsServiceResources/README.md#generate-aws-service-clients) and single service command use the same generator. Count the maintained source and every emitted file when measuring reductions. Compare runs against the same pinned input and verify the operation list and package imports.

The S3 Bucket declaration follows the CloudFormation Registry. The resource policy supplies AWS rules and call order. The shared lifecycle owns identity, confirmation, saved state, and recovery.

## Completed work

- [x] The shared SDK publishes the full IAM, RDS, SNS, and ELBv2 AWS Query models. The clients share request and response codecs. The [validation tracker](dev-attempts_aws-client-validation.md#completed-work) records verified calls.
- [x] S3 exports all 112 modeled methods and S3 Control exports all 97. Shared REST XML codecs removed 13,696 lines and 628,046 bytes across S3 Control and Route 53. S3 Control kept its previous address table because regenerated routes were empty for 96 operations in the standard mode.
- [x] The ACM client verified 45 modeled routing successes and four modeled rejections locally. Live `GetAccountConfiguration` and `ListAcmeEndpoints` passed. [SDK inventory](../docs/application/aws-resource-coverage.md#foundational-sdk-inventory)
- [x] Signed S3 Control calls applied, changed, and removed a tag on a general purpose bucket. Reads confirmed each change, and `HeadBucket` returned HTTP 404 after cleanup.
- [x] All 50 published clients meet the generated file layout target: 46 use two TypeScript files and four use three. The [package exports](../providers/aws/sdk/package.json) point to their client entries.

## Tasks

### SDK generation priorities

- [ ] Restore S3 routing and signing before publishing refreshed address tables. The [generated S3 table](../providers/aws/sdk/generated/clients/s3/service.ts) has no URL for 70 operations, including `CreateBucket` and `DeleteBucket`. The [converter](../tools/awsCloudControl/AwsJsonOpenApiExtension.java) discards modeled signing names that differ from the service default. Use the Smithy result for the operation and its request inputs. Share identical tables. Verify signed bucket create and delete, S3 Control `ListJobs` with its account ID, and the ACM cases that select different addresses.
- [ ] Verify custom URLs and FIPS and dual stack settings against the pinned Smithy cases. Two ACM cases expect a custom URL even when an address flag is set. Check the final host and signing region, including IAM's partition-wide address.
- [ ] Generate EC2 Query through the shared client. Smithy's converter has no provider for the distinct EC2 Query protocol. Verify signed `DescribeVpcs` and `DescribeSubnets` before exposing the client for VPC workloads. [EC2 manifest](../tools/awsServiceResources/sources/ec2.json)
- [ ] Support the Lambda `Invoke` payload binding. Verify that the generated client sends and receives the blob payload before publishing the full Lambda client.
- [ ] Support REST JSON responses with the media types that AppSync `GetIntrospectionSchema`, EventBridge Schemas `GetCodeBindingSource`, and API Gateway V2 `ExportApi` declare. Verify that each client returns the modeled payload.
- [ ] Support the query parameter map in API Gateway `GetExport`. Verify that the client sends the map values alongside the ordinary request parameters.
- [ ] Regenerate CloudFront and EC2 Auto Scaling from their pinned models and measure the current files. Publish each client once its full operation list passes TypeScript and the existing 1 MiB limit per file. Verify one signed read through each published client.
- [ ] Generate Kinesis `SubscribeToShard` as an HTTP/2 event stream. Verify ordered events, modeled errors after data, and response release on cancellation. [Kinesis manifest](../tools/awsServiceResources/sources/kinesis.json)

### Reduce the generator and SDK

- [ ] Share identical scalar validators in [CloudTrail](../providers/aws/sdk/generated/clients/cloudtrail/schemas.ts) and [SSM](../providers/aws/sdk/generated/clients/ssm/schemas.ts), starting with repeated 128-character checks. Preserve each field's modeled constraints and annotations. Verify accepted and rejected values and measure the emitted bytes for both clients.
- [ ] Refresh CloudTrail to remove stale `fault` and `httpStatus` fields from its [generated error catalog](../providers/aws/sdk/generated/clients/cloudtrail/client.ts). Verify that a signed call still returns the modeled error and the HTTP status AWS sent. Compare two runs of the same model and confirm the operation list and generated byte count.

### S3 Bucket verification

- [ ] Register S3 Bucket management once it handles every writable Registry property and returns validated outputs. Verify global and account regional names, saved identity, and required replacements. A denied `HeadBucket` must preserve ownership; an explicit HTTP 404 confirms absence. Deleting a bucket that still contains an application object must preserve the object and the saved bucket record.
- [ ] Apply versioning and a separately removable configuration at the same saved bucket identity. Clear that configuration and verify that versioning and unrelated provider values remain. Cover ABAC tagging through S3 Control, ordinary tagging through S3, ACLs and ownership controls, default encryption after a reset, logging and notification removal, replication prerequisites, and Object Lock rules. For configuration lists, page through identifiers and clear only entries the stack manages.
- [ ] Check all metadata inputs and outputs against the Registry. Generate separate writable and output schemas for the V1 and V2 metadata configurations, including write-only encryption settings and the read-only ARNs, namespaces, and table names. Resolve the analytics format discrepancy before accepting the mapping: the Registry lists CSV, ORC, and Parquet, while the pinned S3 analytics operation models CSV.

## References

- [S3 Bucket Registry schema](../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-s3-bucket.json)
- [Pinned S3 model manifest](../tools/awsServiceResources/sources/s3.json) and [S3 Control manifest](../tools/awsServiceResources/sources/s3-control.json)
- [Develop resource management](../docs/development/effect-native-development.md#develop-resource-management)
