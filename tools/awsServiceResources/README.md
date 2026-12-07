# Generate native AWS resources

The native AWS generators produce resource declarations from the CloudFormation Registry and typed client operations from Smithy. Generate declarations for commonly used resources as a batch so applications can import their types and refer to their outputs. When a workflow needs to deploy one of those resources, register its native lifecycle and record what the stack can manage in the [AWS coverage reference](../../docs/application/aws-resource-coverage.md).

## AWS source layout

The [AWS provider guide](../../providers/aws/README.md) shows where to find a service's npm package, its stack resource declarations, and the lifecycle code and tests.

Put resource definitions in `providers/aws/management/mappings/<service>/`. Use the standard lifecycle for native create, read, update, and delete operations. Use its association configuration when AWS creates an object before it attaches members, as IAM does for instance profiles. Use the association registration when a declaration manages only memberships and teardown must leave the parent intact, as with IAM group membership.

Use [defineDirectResourceLifecycle](../../providers/aws/management/directResourceLifecycle.ts) when each lifecycle action uses one native request and the read returns the values needed to confirm changes. Supply the generated property fields, AWS operations and their member names, and the fields that identify the resource. Distinguish identifiers supplied by the declaration from identifiers returned by creation, so Nomoss can save both for reconciliation and removal. The [API Gateway Model definition](../../providers/aws/management/mappings/apigatewayv2/model.ts) uses a codec for the schema because applications supply an object and AWS expects JSON text.

Put provider code in `providers/aws/management/operations/<service>/` when a shared lifecycle needs provider information that a mapping cannot express. For example, IAM returns an access key's secret only at creation, and a service-linked role deletion returns a task whose status must be checked. The shared lifecycle still manages stack state and confirms the result.

## Generate the declaration

Add the Registry file for the selected region to the resource manifest with its revision and SHA-256 checksum. From the repository root, run the declaration generator. It checks the pinned sources, then writes the declaration and its property, request, and output schemas to `providers/aws/generated/resources/<service>/<resource>.ts`. [Resource manifest](sources/resources.json)

```sh
yarn generate:aws-resources
```

When a manifest change only registers management for declarations already on disk, regenerate the management registry without rewriting those declarations. The command verifies the pinned inputs and checks the registry imports against the published declarations and policy modules.

```sh
yarn generate:aws-resources tools/awsServiceResources/sources/resources.json providers/aws/generated/resources --registry-only
```

## Resolve resource relationships

When a property accepts a reference to another resource, Nomoss needs to know which output to use. The relationship metadata identifies that output so the stack can deploy the referenced resource first and pass its value in the request. If the generated module lists an ambiguous choice in its `RelationshipIssues` export, check which output AWS accepts at that property. Record the reviewed choice in the manifest's `relationshipOverrides` and regenerate. The declaration generator prints the location of its import report in the system temporary directory.

## Generate AWS service clients

Pass one service manifest to generate every operation reachable from its pinned Smithy service. Resource-specific operation selections still apply to callers that request those operations explicitly. To regenerate the Cloud Control client from the project root, run:

```sh
yarn exec tsx tools/compileAwsServiceResources.ts tools/awsServiceResources/sources/cloudcontrol.json
```

Use `--manifest-operations` to publish the operation list declared in a manifest. For example, the Lambda manifest lists the permission and function operations exposed by the current SDK. The command publishes them to the Lambda client's usual directory and fails if the manifest has no operation list.

```sh
yarn exec tsx tools/compileAwsServiceResources.ts tools/awsServiceResources/sources/lambda.json --manifest-operations
```

To inspect one operation, pass its Smithy name with `--operation`. The generator checks the operation's TypeScript in a temporary directory under `.nomoss/codegen`, prints each checked file with its name, and removes the temporary directory when the command exits. The service client that applications import stays at its existing path.

```sh
yarn exec tsx tools/compileAwsServiceResources.ts tools/awsServiceResources/sources/s3.json --operation GetBucketTagging
```

Use `batch` to process several service manifests with one compiled Smithy converter. Each client passes its TypeScript and Biome checks before publication. A service failure leaves its previous client in place during validation. The batch finishes the other services and reports any failures with their manifest paths.

```sh
yarn exec tsx tools/compileAwsServiceResources.ts batch tools/awsServiceResources/sources/{cloudcontrol,iam,sqs}.json
```

The generator keeps temporary models, converter files, and unpublished TypeScript under `.nomoss/codegen` and removes them when their scopes close. Validated SDK clients are written to `providers/aws/sdk/generated/clients`.

Regenerate the foundational clients below from the pinned models in their manifests. Make the referenced model files available before running the batch.

```sh
yarn exec tsx tools/compileAwsServiceResources.ts batch tools/awsServiceResources/sources/{cloudwatch,cognito-identity,dynamodb,ecs,kms,rds,scheduler,sns}.json
```

Both generation commands export Effect spans through the shared runtime. Follow the [observability procedure](../../docs/operations/observability-sop.md) and inspect `codegen.aws.client` or `codegen.aws.declarations` in Jaeger.

Use the Registry schema for declared properties and the Smithy operation for request and response members. The declaration generator uses Registry output metadata to build schemas and output getters. The client generator reads the converted OpenAPI documents and emits codecs that apply the Smithy wire names.

When adding management, follow the [resource management development guide](../../docs/development/effect-native-development.md#develop-resource-management). Verify a basic application workflow: create the resource, read it using saved identity, apply a representative change or replacement, and remove it after deleting the declaration. Record the properties and operations covered by the first workflow. Add cases for optional settings, integrations, permission changes, and recovery when those behaviors are ready to verify.

## Generate credential exchange operations

Run `yarn generate:aws-credential-clients` from the repository root after changing the [pinned credential models](sources/credentials.json). The command writes the AWS Sign-In, STS, SSO, and SSO OIDC clients in [sdk/generated/clients](../../providers/aws/sdk/generated/clients/) and the [partition lookup used to resolve AWS addresses](../../providers/aws/sdk/client-core/generated/partitions.ts). The [SDK credentials code](../../providers/aws/sdk/credentials/) calls the generated operations to obtain or renew credentials.

The Sign-In model comes from the AWS SDK for JavaScript repository. Place `codegen/sdk-codegen/aws-models/signin.json` from the revision in the credential manifest under `refs/aws-sdk-js-v3/`. Generation checks its SHA-256 before reading the model.
