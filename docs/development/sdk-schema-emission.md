# Review generated SDK schemas

AWS and Stripe client generation pass Effect schema representations to the [shared emitter](../../tools/codegen/schemaEmitter.ts). AWS uses the pinned Smithy models and their operation definitions. Stripe uses the corrected OpenAPI catalog for both full generation and operation inspection.

The previous client generators used Effect's `Codegen.Module.addSchemas`, which printed a check at each use. The IAM client, for example, constructed the same name pattern separately for multiple fields. Effect's `toCode` callbacks supply expressions for individual declarations or filters. The [shared emitter](../../tools/codegen/schemaEmitter.ts) assigns reusable declarations across the generated modules, keeps diagnostics that belong to each modeled field, and marks schema initializers as pure so a bundler can remove validators the application never uses.

## Inspect an operation

```sh
yarn exec tsx tools/compileAwsServiceResources.ts tools/awsServiceResources/sources/lambda.json --operation GetFunctionConfiguration
yarn exec tsx tools/compileStripeClient.ts --operation GetV2CoreAccountsAccountIdPersonTokensId
```

The AWS command prints the checked modules and a JSON line named `schema-emission`. The Stripe command writes the checked client to `.nomoss/stripe-schema-emission` and prints its paths and statistics as JSON. It assigns referenced models to the same family files that regular Stripe generation uses. To check the Product model, pass `--operation GetProductsId`. Pass `--reference` with the location of the pinned Stripe checkout when it is outside `refs/stripe-openapi`.

The report counts exported roots, reachable references, emitted validators, and validators with a deferred reference. `checkUses` counts constraint applications, and `checksByKind` identifies the checks responsible for them. `regexUses` counts pattern applications, while `distinctPatterns` counts the emitted pattern declarations. Patterns and repeated scalar checks include the originating schema paths. These are source counts. To determine what an application retains, compare equivalent minified and gzip bundles and inspect the esbuild module contributions.

## Regenerate AWS SDK files

```sh
yarn exec tsx tools/compileAwsServiceResources.ts batch tools/awsServiceResources/sources/{codepipeline,dynamodb}.json
yarn exec tsx tools/compileAwsServiceResources.ts tools/awsServiceResources/sources/ec2.json --manifest-operations
yarn generate:aws-credential-clients
```

All three commands use the shared emitter and replace the checked SDK files in `providers/aws/sdk/generated/clients`. The EC2 command uses the operations selected in its manifest. `batch` generates all operations in each pinned service model. The credential command uses the operation lists in the [credential manifest](../../tools/awsServiceResources/sources/credentials.json).

## Verify generated clients

Use the publisher's checks for operation inspections. For the complete Stripe client, run `yarn generate:stripe-client` and check the regenerated client with `yarn exec effect-tsgo tsc --noEmit`. The Stripe publisher checks every generated module with Biome before replacing the SDK files, including the file size check. An unsupported schema, missing reference, or eager initialization cycle fails generation with its location.

Exercise the imported operation through the existing SDK Layer against a controlled HTTP transport. Verify the outgoing path, parameters, and authentication. Verify that an invalid input fails before transport and that valid responses and modeled failures match the existing client. Compare source size, retained minified and gzip bytes, and cold startup using the same operation and credentials in each build.
