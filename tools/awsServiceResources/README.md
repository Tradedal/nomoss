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

When the declaration template changes and the management registrations stay the same, generate and check the declarations together in a temporary project.

```sh
yarn generate:aws-resources tools/awsServiceResources/sources/resources.json providers/aws/generated/resources --declarations-only
```

When a manifest change only registers management for declarations already on disk, regenerate the management registry without rewriting those declarations. The command verifies the pinned inputs and checks that each published module exports the policy or schemas the registry imports. Run the scoped type check for the changed policies separately.

```sh
yarn generate:aws-resources tools/awsServiceResources/sources/resources.json providers/aws/generated/resources --registry-only
```

## Resolve resource relationships

When a property accepts a resource reference, Nomoss uses a selected output from that resource as the value it sends to AWS. The generator emits `RelationshipIssues` only when the catalog lists several possible outputs from the same resource type for a field. For example, a Lambda version's `FunctionName` field may have both the function name and ARN as candidates. Pass the value directly or select an output in the manifest's `relationshipOverrides` and regenerate.

## Generate AWS service clients

Pass a service manifest to publish every operation that its pinned Smithy model includes in the service. To regenerate the Cloud Control client from the project root, run:

```sh
yarn exec tsx tools/compileAwsServiceResources.ts tools/awsServiceResources/sources/cloudcontrol.json
```

To inspect one operation, pass its Smithy name with `--operation`. The generator checks the operation's TypeScript in a temporary directory under `.nomoss/codegen`, prints each checked file with its name, and removes the temporary directory when the command exits. The service client that applications import stays at its existing path.

```sh
yarn exec tsx tools/compileAwsServiceResources.ts tools/awsServiceResources/sources/s3.json --operation GetBucketTagging
```

Use `batch` to process manifests one at a time with one compiled Smithy converter. The generator reports each manifest it cannot render. Biome formats the remaining clients and organizes their imports in one pass. A single TypeScript worker checks those files together with `--noEmit`. Lint and Effect plugin diagnostics run during repository review. If formatting or compilation fails, the generator reports the error once and leaves the previous clients in place.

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

## Generate the clients used for credential exchange

Run `yarn generate:aws-credential-clients` from the repository root after changing the [pinned credential models](sources/credentials.json). The command publishes every operation in each of the AWS Sign-In, STS, SSO, and SSO OIDC models. It also writes the [partition lookup used to resolve AWS addresses](../../providers/aws/sdk/client-core/generated/partitions.ts). The [SDK credentials code](../../providers/aws/sdk/credentials/) imports the operations it needs to obtain or renew credentials.

The Sign-In model comes from the AWS SDK for JavaScript repository. Place `codegen/sdk-codegen/aws-models/signin.json` from the revision in the credential manifest under `refs/aws-sdk-js-v3/`. Generation checks its SHA-256 before reading the model.
