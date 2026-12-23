# AWS resource generation

Nomoss generates [resource declarations](#resource-declaration-generation) for stack authors and [SDK clients](#aws-service-client-generation) for calls to AWS. Check the declaration when a stack needs a new property or output. Check the service’s Smithy model when an SDK method needs to accept a new input or decode a new response field.

Before a stack can deploy a resource, register a management policy that implements its lifecycle. Record which resources Nomoss can manage in the [AWS coverage reference](../../docs/providers/aws-resource-coverage.md).

## AWS source layout

The [resource manifest](sources/resources.json) selects Registry schemas and SDK requests for the [generated declarations](../../providers/aws/generated/resources). The [management policies](../../providers/aws/management) implement the lifecycle for each supported resource. The [provider guide](../../providers/aws/README.md) shows how applications import those declarations.

## Management policies for existing declarations

Put the policy in `providers/aws/management/<service>/`. Start with the [API Gateway V2 model policy](../../providers/aws/management/apigatewayv2/model.ts) when updates keep the same resource ID and a read can confirm both creation and changes. The [shared lifecycle](../../src/core/resource/resourceLifecycle.ts) saves the ID after creation, resumes interrupted work and confirms removal.

Call `ResourceLifecycle.forResource` with the identity schema, the provider lookup and the outputs the stack saves. Pass the saved identity schema as the checkpoint to `lifecycle.direct`. A retry can start before the first successful read, so the checkpoint must decode the saved outputs alone.

Use `prepare` to decode the declaration and supply defaults for settings that AWS keeps when an update omits them. The model policy sends an empty description when the declaration drops it. Its `matches` predicate compares the JSON schema as an object because API Gateway can change the formatting. Supply the generated client operations for creation, update and deletion. For workflows that need additional writes or a change of identity, compose the individual lifecycle operations described in the [resource management guide](../../docs/development/effect-native-development.md#resource-management-development).

For a resource defined by the SDK, select its create request in [the SDK resource catalog](sources/sdkResources.ts). Use [a request codec](../../providers/aws/management/apigatewayv2/portalRequests.ts) to expose the SDK schema under the names the stack uses. The declaration generator reads the encoded form of that codec and the policy decodes the resolved properties through the same codec. Select response properties that callers can reference and use `savedProperties` for any parent ID the provider expects after creation. For example, the product page's read requires the product ID even though the response contains only the page ID. [The response mapping](../../providers/aws/management/resourceRequest.ts) joins the saved parent to the typed response and validates the observation before the shared lifecycle records the page.

Set `management.module` and `management.export` on the existing entry in the [resource manifest](sources/resources.json). Run the registry command below when the binding changes. When you edit only the policy body, follow the [resource management checks](../../docs/development/testing.md#resource-management-coverage). For routine changes, review the policy, lint the affected files and run the project type check. The [model test](../../tests/unit/aws/apigatewayv2/gatewayRouting.test.ts) exercises a failed confirmation read, an update and removal through the stack.

<a id="generate-the-declaration"></a>

## Resource declaration generation

Add the Registry file for the selected region to the resource manifest with its revision and SHA-256 checksum. From the repository root, run the declaration generator. It checks the pinned sources, then writes the declaration and its property, request, and output schemas to `providers/aws/generated/resources/<service>/<resource>.ts`.

```sh
yarn generate:aws-resources
```

When the declaration template changes and the management registrations stay the same, generate and check the declarations together in a temporary project.

```sh
yarn generate:aws-resources tools/awsServiceResources/sources/resources.json providers/aws/generated/resources --declarations-only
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

The Sign-In model comes from the AWS SDK for JavaScript repository. Place `codegen/sdk-codegen/aws-models/signin.json` from the revision in the credential manifest under `refs/aws-sdk-js-v3/`. Generation checks its SHA-256 before it reads the model.
