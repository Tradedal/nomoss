# AWS resource generation

A stack author can import a generated AWS resource as soon as Nomoss knows its CloudFormation definition. To deploy it, Nomoss also needs a management policy. The policy tells Nomoss how to find the resource in AWS, which changes it can make in place and how to confirm that AWS applied them.

Start with the [AWS coverage reference](../../docs/providers/aws-resource-coverage.md). If the [declaration](#resource-declaration-generation) already describes the properties and outputs your stack needs, you can [add a policy](#management-policies-for-existing-declarations) without regenerating the declaration. If the AWS client lacks a request or response field, check the service's Smithy model and follow the [SDK generation instructions](#aws-service-client-generation).

## AWS source layout

The [resource manifest](sources/resources.json) pins one regional CloudFormation Registry directory. Every AWS definition there produces a [declaration](../../providers/aws/generated/resources). Use `resources` for corrections, resource-specific options, management policies and types defined by an SDK request. The [provider guide](../../providers/aws/README.md) shows how applications import a declaration.

## Management policies for existing declarations

### Decide which resources the provider will manage

For a single resource, add `management.module` and `management.export` to its entry in the [resource manifest](sources/resources.json). These fields tell Nomoss where to import the policy. If the resource has no entry yet, include the path, revision and checksum for its Registry file.

When you intend to support every resource in a service, add the CloudFormation namespace to `managedServices`. For example, `ApplicationAutoScaling` covers every type under `AWS::ApplicationAutoScaling::`. For `ScalableTarget`, the compiler looks for `ScalableTargetManagement` in [scalableTarget.ts](../../providers/aws/management/applicationautoscaling/scalableTarget.ts). Supply an explicit management entry if a policy uses a different name. If a later Registry update adds a type to that namespace, generation stops until you supply its policy.

### Choose how Nomoss will apply a change

AWS uses `PutScalingPolicy` both to create a scaling policy and to change one. A stack that sends this request for the first time could overwrite an existing policy. The [scaling policy implementation](../../providers/aws/management/applicationautoscaling/scalingPolicy.ts) gives [awsUpsert](../../providers/aws/management/upsert.ts) a lookup that checks the policy name and the target it controls. Two targets can have policies with the same name.

For a similar operation, supply schemas for the write request, the lookup key and the identity Nomoss saves. The shared code checks for an existing resource before creation and rejects settings the SDK would discard. Define how to compare the requested settings with the AWS response. Nomoss uses that comparison to confirm a write and to detect later changes made outside the stack. If AWS needs separate calls to finish the update, put them in `configure`. The [scalable target policy](../../providers/aws/management/applicationautoscaling/scalableTarget.ts) uses those calls to update tags and schedules.

When AWS has separate create and update operations that preserve the resource ID, follow the [API Gateway V2 model policy](../../providers/aws/management/apigatewayv2/model.ts). Pass the identity schema, the lookup and the outputs to `ResourceLifecycle.forResource`. AWS may create a model before Nomoss can read it back. Use the saved identity schema as the checkpoint for `lifecycle.direct` so a retry can resume from the ID alone.

The model policy also shows how to handle an edit that removes a setting. API Gateway keeps the old description if the update omits it, so `prepare` sends an empty description. API Gateway can reformat the JSON schema, so `matches` compares the parsed objects. The [resource management guide](../../docs/development/effect-native-development.md#resource-management-development) covers changes that require a new identity.

### Declare a resource that AWS describes through its SDK

Choose the create request in the [SDK resource catalog](sources/sdkResources.ts). A [request codec](../../providers/aws/management/apigatewayv2/portalRequests.ts) maps the property names stack authors use to the SDK request. The generator reads the encoded form of the codec to produce the declaration. The policy uses the same codec to decode the resolved properties.

Check what AWS needs to read the resource again. For example, API Gateway returns a page ID but also needs the parent product ID to read that page. Include the product ID in `savedProperties`. The [response mapping](../../providers/aws/management/resourceRequest.ts) combines it with the page AWS returns so Nomoss can find the page on the next deployment.

### Verify the registration

Run the [registry command](#resource-declaration-generation) below with `--registry-only` when only the policy registration changed. Check that the stack can recover after a failed read, update the resource and remove it. The [model test](../../tests/unit/aws/apigatewayv2/gatewayRouting.test.ts) exercises those operations. Record the supported operations in the [AWS coverage reference](../../docs/providers/aws-resource-coverage.md).

<a id="generate-the-declaration"></a>

## Resource declaration generation

From the repository root, run the declaration generator. It verifies the names and checksums of all `aws-*.json` files together, then checks each source before it applies corrections. A file that disappears or changes stops generation. Each module in `providers/aws/generated/resources/<service>/<resource>.ts` exports a declaration and its property, request and output schemas.

```sh
yarn generate:aws-resources
```

When you update the Registry snapshot, review the added, removed and changed schemas. Update the pinned revision and any affected per-file checksums. Compute `registry.sha256` over the sorted checksum records from the repository root:

```sh
LC_ALL=C shasum -a 256 refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-*.json | shasum -a 256
```

When the declaration template changes and the management registrations stay the same, generate and check the declarations together in a temporary project.

```sh
yarn generate:aws-resources tools/awsServiceResources/sources/resources.json providers/aws/generated/resources --declarations-only
```

Append the CloudFormation namespace to compile only the declarations for one service. The compiler still verifies the pinned catalog before it publishes any files.

```sh
yarn generate:aws-resources tools/awsServiceResources/sources/resources.json providers/aws/generated/resources --declarations-only ApplicationAutoScaling
```

When a manifest change only registers management for declarations already on disk, regenerate only the management registry. The command verifies the pinned inputs and checks that each published module exports the policy or schemas the registry imports. Run the scoped type check for the changed policies separately.

```sh
yarn generate:aws-resources tools/awsServiceResources/sources/resources.json providers/aws/generated/resources --registry-only
```

## Resource relationship resolution

When a property accepts a resource reference, Nomoss uses a selected output from that resource as the value it sends to AWS. The generator emits `RelationshipIssues` only when the catalog lists several possible outputs from the same resource type for a field. For example, a Lambda version's `FunctionName` field may have both the function name and ARN as candidates. Pass the value directly or select an output in the manifest's `relationshipOverrides` and regenerate.

<a id="generate-aws-service-clients"></a>

## AWS service client generation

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

Regenerate the foundational clients below from the pinned models in their manifests. Make the referenced model files available before you run the batch.

```sh
yarn exec tsx tools/compileAwsServiceResources.ts batch tools/awsServiceResources/sources/{cloudwatch,cognito-identity,dynamodb,ecs,kms,rds,scheduler,sns}.json
```

Both generation commands export Effect spans through the shared runtime. Follow the [observability procedure](../../docs/operations/tracing.md) and inspect `codegen.aws.client` or `codegen.aws.declarations` in Jaeger.

When a change introduces new lifecycle behavior, follow the [resource management development guide](../../docs/development/effect-native-development.md#resource-management-development). Verify that a stack can find the resource by its saved identifier after creation, change or replace it, and remove it after its declaration disappears. Use the [testing criteria](../../docs/development/testing.md#resource-management-coverage) to decide which outcomes need new evidence.

## Credential exchange clients

Run `yarn generate:aws-credential-clients` from the repository root after you change the [pinned credential models](sources/credentials.json). The command publishes every operation in each of the AWS Sign-In, STS, SSO, and SSO OIDC models. It also writes the [partition lookup used to resolve AWS addresses](../../providers/aws/sdk/client-core/generated/partitions.ts). The [credential package](../../providers/aws/sdk/credentials/) imports the operations it needs to obtain or renew credentials.
