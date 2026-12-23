# Verify generated SDK schemas

The generated schemas determine which inputs an SDK method accepts and how it decodes the service response. After a change to a model or the [schema emitter](../design/generation-architecture.md#how-aws-and-stripe-share-schema-generation), inspect one affected operation before you regenerate the full client. Compare the request and response fields with the pinned model and check that the generated validators enforce its constraints.

## Inspect the schemas for one operation

From the repository root, pass the AWS service manifest and the Smithy operation name:

```sh
yarn exec tsx tools/compileAwsServiceResources.ts tools/awsServiceResources/sources/lambda.json --operation GetFunctionConfiguration
```

The AWS compiler prints the checked modules followed by `// schema-emission:` and the JSON report. For Stripe, pass the operation ID from the pinned OpenAPI document:

```sh
yarn exec tsx tools/compileStripeClient.ts --operation GetV2CoreAccountsAccountIdPersonTokensId
```

The Stripe compiler writes the checked client to `.nomoss/stripe-schema-emission` and prints its paths and statistics as JSON. It assigns referenced models to the same family files that regular Stripe generation uses. To check the Product model, pass `--operation GetProductsId`. Pass `--reference` with the location of the pinned Stripe checkout when it is outside `refs/stripe-openapi`.

## Interpret the report

To check whether the generator shares a pattern, compare `regexUses` with `distinctPatterns`. The first counts the places that use a pattern, and the second counts the declarations the generator emits. The report includes the source paths for patterns and repeated scalar checks. Use `checksByKind` to see which constraints contribute to the total in `checkUses`.

Use the source paths to locate the fields that share a pattern. If a check disappears, trace its field from an exported schema through the referenced models. The report counts reachable references and validators, including those the client initializes on demand.

## AWS SDK regeneration

To regenerate the [complete service](../../tools/awsServiceResources/README.md#aws-service-client-generation), pass its manifest without `--operation`. The compiler validates the complete client before it replaces the files in `providers/aws/sdk/generated/clients`.

```sh
yarn exec tsx tools/compileAwsServiceResources.ts tools/awsServiceResources/sources/ec2.json
```

For several services, `batch` shares the Smithy converter across the selected manifests:

```sh
yarn exec tsx tools/compileAwsServiceResources.ts batch tools/awsServiceResources/sources/{codepipeline,dynamodb}.json
```

For the clients that obtain and renew credentials, run `yarn generate:aws-credential-clients`. The [credential manifest](../../tools/awsServiceResources/sources/credentials.json) selects the service models for this command.

## Generated client checks

For [Stripe](../../tools/stripe/README.md#client-regeneration), run `yarn generate:stripe-client` and then `yarn exec effect-tsgo tsc --noEmit`. The publisher checks each module with Biome before it replaces the SDK files. If generation stops, use the reported location to identify an unsupported schema, a missing reference, an eager initialization cycle or a file that exceeds the size limit.

Exercise the imported operation through the existing SDK Layer against a controlled HTTP transport. Verify the outgoing path, parameters, and authentication. Verify that an invalid input fails before transport and that valid responses and modeled failures match the existing client.

For a size or performance change, compare builds of the same operation with the same credentials. Measure source size, minified and compressed bundle sizes and cold startup time. Check the esbuild module contributions to identify which validators reach the application.
