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

Before a change, the resource policy establishes the provider identity and defines when Nomoss can adopt or replace the object. The plan respects dependencies. Saved state retains what reconciliation and recovery require, subject to the resource's retention rules for values AWS cannot reproduce.

A resource policy selects the native AWS operations for its lifecycle. The operation contract defines how Nomoss interprets requests and responses. The lifecycle defines how long to wait for confirmation and which failures permit a retry or require recovery. The CLI presents the resulting plan and progress. [CLI contract](cli-workflow.md)

Saved Cloud Control records remain readable for inspection. Stack commands reject those records because their identifiers were issued for a different API and cannot be used to change or remove native AWS resources.
