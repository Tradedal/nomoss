# AWS Cloud Control client generation

Nomoss generates the Cloud Control client from the AWS Smithy model. When a model or compiler change affects one request or response, inspect that operation before you replace the whole client. In [operation mode](../awsServiceResources/README.md#aws-service-client-generation), the compiler prints the checked TypeScript and removes its temporary files.

## Regenerate the Cloud Control client

Use Java 17 or newer. From the repository root, run the compiler with the manifest that pins the Cloud Control Smithy model:

```sh
yarn exec tsx tools/compileAwsServiceResources.ts tools/awsServiceResources/sources/cloudcontrol.json
```

The shared AWS generator writes `providers/aws/sdk/generated/clients/cloudcontrol/client.ts`. Check the generated method for the operation you are investigating.

## Smithy operation conversion

Cloud Control uses [AWS JSON 1.0](https://github.com/smithy-lang/smithy/blob/718298e761f6fdad3ff5fa168427681fb695e816/docs/source-2.0/aws/protocols/aws-json-1_0-protocol.rst). Every operation sends `POST /`, so the [Smithy converter](https://github.com/smithy-lang/smithy/tree/718298e761f6fdad3ff5fa168427681fb695e816/smithy-openapi/src/main/java/software/amazon/smithy/openapi/fromsmithy) must preserve the `X-Amz-Target` header that identifies the operation. Check the [protocol requirements](https://github.com/smithy-lang/smithy/blob/718298e761f6fdad3ff5fa168427681fb695e816/docs/source-2.0/aws/protocols/aws-json.rst.template) and [OpenAPI conversion guide](https://github.com/smithy-lang/smithy/blob/718298e761f6fdad3ff5fa168427681fb695e816/docs/source-2.0/guides/model-translations/converting-to-openapi.rst) before you change the conversion.

`smithy-dependencies.json` pins each converter artifact's version and SHA-256. The generator verifies the downloaded artifacts before it compiles the Java extension. The classpath includes the checked-in Java SPI registration so Smithy can load that extension. The generator removes the temporary build files when it finishes.

`Convert.java` projects the service to one operation at a time and calls Smithy's official `OpenApiConverter`. `AwsJsonOpenApiExtension` registers AWS JSON 1.0 through `Smithy2OpenApiExtension`. Its protocol implementation declares the request body, target header, and responses. Smithy converts the component schemas and constructs each OpenAPI 3.1 document. The AWS metadata mappers retain service execution rules and modeled error retry traits as OpenAPI extensions.

The generator compiles the client from these temporary documents. When modeled errors share an HTTP status, the response decoder uses AWS's error identifier to select the modeled error.

Declare source corrections in `corrections.json` under the operation document filename. The generator checks that each original value matches the expected value before it compiles the client.

## Client publication

The [model reader](clientModelReader.ts) checks that the selected operations use one AWS service configuration and prepares their schema representations. The [shared emitter](../codegen/schemaEmitter.ts) assigns names to the validators and shares repeated patterns in the module. The [module definition service](clientModuleDefinition.ts) uses those names to bind requests, responses, and modeled errors. Operations that reference the same modeled error use one validator. The client and its companion files must pass the publisher's TypeScript and Biome checks before they are written.

`AwsClient.bindOperation` connects a generated service operation to the shared AWS execution services. It encodes caller input through the generated schema and supplies any absent modeled idempotency token before serialization. The request executes through Effect's HTTP client, and the generated output schema validates the response. The shared AWS graph supplies signing, credential refresh, regional resolution, modeled error validation, retries, and interruption behavior.

Import `makeCloudControlClient` from `@nomoss/aws-sdk/cloudcontrol` to call the API directly.

The [generation architecture](../../docs/design/generation-architecture.md) explains how provider definitions become validated operation contracts and resource declarations, and how lifecycle services use those contracts to execute requests and save provider results.
