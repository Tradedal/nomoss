# AWS resource lifecycle management

An AWS stack uses CloudFormation Registry definitions to validate declarations and Smithy models to call native service APIs. A resource has a deployable lifecycle once the runtime registers a policy for its type. See the [AWS coverage guide](aws-resource-coverage.md) before deploying a generated declaration.

## Declare AWS resources

Registry annotations identify each resource and distinguish read-only, write-only, and create-only properties. The planner uses those classifications to select an action. The state service retains values that future reads may omit.

Pass a resource entity when the AWS declaration has a relationship for that property. The [resource graph contract](resource-graph.md) explains which source types are accepted and when Nomoss resolves their outputs. The resource policy determines what it must ask AWS to do.

## Generate AWS operations

The [AWS client generation guide](generation-architecture.md#api-clients) explains how Nomoss compiles the [official AWS Smithy models](https://github.com/aws/api-models-aws). The [Smithy OpenAPI converter](https://smithy.io/2.0/guides/model-translations/converting-to-openapi.html) carries protocol traits as well as schemas. Generated clients use these traits to select a service address, sign the request, and follow rules for idempotency, pagination, and retries.

Cloud Control uses AWS JSON RPC 1.0. All operations share POST / and application/x-amz-json-1.0. X-Amz-Target identifies the operation. Since OpenAPI identifies operations by method and path, Smithy's converter creates a document with component schemas for each operation. The AWS JSON extension describes its request and response.

The generator verifies the converter's pinned dependencies and removes intermediate OpenAPI documents after compilation. Generated clients live under [`providers/aws/sdk/generated/clients`](../../providers/aws/sdk/generated/clients/).

The generator constructs and transforms the complete TypeScript module through ts-morph and TypeScript AST operations. That rule also covers documentation and exports.

The client must honor the Smithy protocol for each new AWS capability. Authentication calls and service requests can require a particular wire format, stream, or checksum.

## Execute AWS requests

Generated operations use the shared AWS client. A resource service can call those operations through the same Effect runtime that supplies credentials and HTTP transport. Applications that supply credentials independently can use the [AWS package guide](../../providers/aws/README.md).

The client validates input against the generated schema before sending a request. It applies the service's address rules to the selected region and fills in an idempotency token when the operation declares one and the caller omits it. The generated output schema validates the response before the caller receives it.

Clients use SigV4 for operations that require it. Each retry signs with the credentials available for that attempt and sends the same payload and idempotency token. The retry policy honors AWS retry hints within the configured attempt limit. Interruption stops local requests and retry waits.

The [SDK setup guide](../../providers/aws/sdk/README.md#configure) shows how to sign in with IAM Identity Center. The [credential provider](../../providers/aws/sdk/credentials/awsIdentityCenter.ts) can renew an expired access token when the profile uses a named session and the cache has a valid refresh token. Sign in again if the provider cannot renew it.

The AWS runtime uses generated Nomoss clients and Effect services for request execution. AWS SDK and JavaScript Smithy packages are outside the runtime dependency graph. The [runtime dependency tracker](../../attempts/dev-attempts_aws-runtime-dependencies.md#tasks) records the remaining coverage for credential sources, service addresses, and AWS Query.

## Resource policy and recovery

For [adoption by ARN](resource-operations.md#adopt-an-existing-aws-resource-by-arn), the declaration supplies a native read operation. The prepared stack keeps the reader for apply and reconciliation. State records the verified identity and outputs. Both created and adopted resources use the saved `retainOnDelete` setting. A value of `true` releases ownership on removal. Otherwise the stack requests deletion through the resource policy.

For managed resources, the resource policy establishes the provider identity and defines when Nomoss can take over management or replace the object. The plan respects dependencies. Saved state retains what reconciliation and recovery require, subject to the resource's retention rules for values AWS cannot reproduce.

A resource policy selects the native AWS operations for its lifecycle. The operation contract defines how Nomoss interprets requests and responses. The lifecycle defines how long to wait for confirmation and which failures permit a retry or require recovery. The CLI presents the resulting plan and progress. [CLI contract](cli-workflow.md)

Nomoss checks resource status immediately after a change. While the provider reports that the change is pending, the shared policy doubles the delay between checks from a base of one second up to ten seconds. It adds random variation to spread requests from concurrent operations. Each resource sets the deadline for confirmation.

Some AWS rejections report that a prerequisite is still pending, such as Route 53 processing another change in the same zone. The resource policy selects the rejection it can retry. The shared retry schedule starts at 200 milliseconds, doubles up to a base of five seconds, and varies each delay. When the next retry would exceed the operation's retry budget, Nomoss returns the AWS rejection.

Saved Cloud Control records remain readable for inspection. Stack commands reject those records because their identifiers were issued for a different API and cannot be used to change or remove native AWS resources.

## Lambda VPC teardown

Functions and published versions that use the same subnet and security groups can share a Lambda network interface. Nomoss lists those versions before deleting a function. When the function is the last user of an interface, Nomoss saves the interface ID and waits up to 45 minutes for EC2 to stop reporting it. The stack keeps the function's removal open during the wait, which keeps its execution role and network dependencies available. A retry resumes the wait from saved state even after Lambda has removed the function.

The credentials running the stack need `lambda:ListFunctions` to check for other users and `ec2:DescribeNetworkInterfaces` to confirm that AWS released the interface. The function's own execution role needs the EC2 permissions Lambda uses to release it. See [Lambda VPC documentation](https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html#configuration-vpc-enis).

## ACM validation records

Certificate destroy retains the DNS validation CNAME. ACM can reuse the record for replacement certificates and can depend on it to renew a surviving certificate. A certificate declaration may also have reused a record that existed before apply. Remove a validation CNAME separately after verifying its DNS ownership and checking that no surviving certificate uses it. A separately declared Route 53 record follows its own lifecycle and ownership rules.
