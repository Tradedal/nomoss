# Provider code generation

Nomoss generates the Effect SDKs that its providers call during deployment. A service model describes the inputs, results and errors of each API operation. The generated SDK turns that description into an Effect method that validates a request, calls the service and decodes its response. Applications can also call those methods directly through the [SDK packages](../providers/provider-packages.md#direct-api-calls).

A stack needs to describe resources before their identifiers exist. A generated resource declaration can accept a reference to another resource where the API expects an identifier. Once that resource exists, Nomoss resolves the reference to a confirmed output. The [resource policy](resource-operations.md) selects the SDK operation for the change and determines which response proves that the stack can save the result.

## How AWS and Stripe share schema generation

The AWS and Stripe generators translate their source models into Effect schema representations. The [shared emitter](../../tools/codegen/schemaEmitter.ts) uses Effect’s `toCode` callbacks to produce declarations and validation checks. When several fields require the same pattern, the emitter declares it once. Each field still reports its own validation errors. The emitter marks schema initializers as pure so a bundler can omit validators the application never imports.

## AWS resource and client generation

The [AWS generator](../../tools/awsServiceResources/README.md) checks each input against a pinned revision and checksum. Most resource declarations come from the CloudFormation Registry. For resources such as API Gateway portal pages, the [SDK resource catalog](../../tools/awsServiceResources/sources/sdkResources.ts) selects a Smithy request and a mapping for the declaration. Smithy also defines the [client operations](../sdk/aws-sdk-client-coverage.md). A stack can [manage a resource](../providers/aws-resource-coverage.md) once a policy connects the declaration to those operations.

### Resource declarations

For an SQS queue, the [declaration generator](../../tools/awsServiceResources/resourceDeclarations.ts) reads the Registry schema to determine which properties the application controls and which AWS returns. A change to a create-only property requires replacement. Write-only properties need a retention rule because AWS can omit them on later reads. The policy supplies decisions the Registry leaves open.

Imported relationships identify which properties can accept other resources. The generator checks these relationships and lifecycle hints against the original Registry definitions. Corrections apply to temporary import files. Validators still use the original definitions so an alternative omitted by the importer remains valid. Import diagnostics identify corrections and unresolved targets.

```mermaid
---
config:
  theme: base
  look: classic
  fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
  themeVariables:
    background: "#fafafa"
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    textColor: "#1e40af"
    lineColor: "#757575"
    edgeLabelBackground: "#fafafa"
  themeCSS: |
    .node *, .edgePath * { filter: none !important; box-shadow: none !important; }
---
flowchart TB
  Sources["Verified Registry schemas<br/>and AWS relationship records"] --> ResourceSchemas["Compile properties and outputs<br/>with imported relationships"]
  ResourceSchemas --> ResourceGeneration["Generate declarations<br/>through TypeScript AST operations"]
  ResourceGeneration --> ResourceModules["Generated AWS resource entities<br/>and schema registrations"]

  classDef default fill:#eff6ff,stroke:#1d4ed8,color:#172554,stroke-width:1px
  classDef data fill:#ecfdf5,stroke:#022c22,color:#022c22,stroke-width:1px
  classDef decision fill:#fffbeb,stroke:#451a03,color:#451a03,stroke-width:1px
  classDef failure fill:#fef2f2,stroke:#450a0a,color:#450a0a,stroke-width:1px
  class Sources,ResourceModules data
  linkStyle default stroke:#757575,stroke-width:2.5px
```

### API clients

The [AWS client generator](../../tools/awsServiceResources/operationGeneration.ts) needs to know how to send an operation as well as which values it accepts. The [Smithy OpenAPI converter](https://smithy.io/2.0/guides/model-translations/converting-to-openapi.html) preserves protocol traits from the [AWS Smithy models](https://github.com/aws/api-models-aws). These traits determine how to address and sign requests and how to handle streams, checksums, idempotency and pagination.

```mermaid
---
config:
  theme: base
  look: classic
  fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
  themeVariables:
    background: "#fafafa"
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    textColor: "#1e40af"
    lineColor: "#757575"
    edgeLabelBackground: "#fafafa"
  themeCSS: |
    .node *, .edgePath * { filter: none !important; box-shadow: none !important; }
---
flowchart TB
  Smithy["Verified Smithy models"] --> Conversion["Convert to OpenAPI<br/>and retain protocol metadata"]
  Conversion --> ClientSchemas["Compile request and response schemas<br/>through Effect"]
  ClientSchemas --> ClientGeneration["Generate client methods<br/>through TypeScript AST operations"]
  ClientGeneration --> ClientModules["Generated AWS API clients"]

  classDef default fill:#eff6ff,stroke:#1d4ed8,color:#172554,stroke-width:1px
  classDef data fill:#ecfdf5,stroke:#022c22,color:#022c22,stroke-width:1px
  classDef decision fill:#fffbeb,stroke:#451a03,color:#451a03,stroke-width:1px
  classDef failure fill:#fef2f2,stroke:#450a0a,color:#450a0a,stroke-width:1px
  class Smithy,ClientModules data
  linkStyle default stroke:#757575,stroke-width:2.5px
```

For example, every Cloud Control operation uses `POST /` with `application/x-amz-json-1.0`. The `X-Amz-Target` header distinguishes the operations. Because OpenAPI identifies an operation by method and path, the converter represents these operations with component schemas. The AWS JSON extension describes each request and response.

The generator verifies the converter's pinned dependencies and removes intermediate OpenAPI documents after compilation. It builds the [client modules](../../providers/aws/sdk/generated/clients/), including exports and documentation, through ts-morph and TypeScript AST operations.

## Stripe resource and client generation

Stripe supplies one OpenAPI document for its clients and resource declarations. The [generator](../../tools/stripe/generator/stripeClientGenerator.ts) verifies the pinned specification and checks the expected source value before it applies each correction. Both outputs use the corrected operation catalog. A client and a declaration for the same request must accept the same field constraints.

```mermaid
---
config:
  theme: base
  look: classic
  fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
  themeVariables:
    background: "#fafafa"
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    textColor: "#1e40af"
    lineColor: "#757575"
    edgeLabelBackground: "#fafafa"
  themeCSS: |
    .node *, .edgePath * { filter: none !important; box-shadow: none !important; }
---
flowchart TB
  Specification["Verified and corrected<br/>Stripe OpenAPI specification"] --> Catalog["Build the operation catalog"]
  Catalog --> ClientSchemas["Compile request and response schemas<br/>through Effect"]
  ClientSchemas --> ClientGeneration["Generate client methods<br/>through TypeScript AST operations"]
  ClientGeneration --> ClientModules["Generated Stripe API clients"]
  Catalog --> Discovery["Discover resources<br/>and resolve relationships"]
  Hints["Checked resource hints"] --> Discovery
  Discovery --> ResourceSchemas["Compile resource properties<br/>and output schemas through Effect"]
  ResourceSchemas --> ResourceGeneration["Generate declarations<br/>through TypeScript AST operations"]
  ResourceGeneration --> ResourceModules["Generated Stripe resource entities<br/>and schema registrations"]

  classDef default fill:#eff6ff,stroke:#1d4ed8,color:#172554,stroke-width:1px
  classDef data fill:#ecfdf5,stroke:#022c22,color:#022c22,stroke-width:1px
  classDef decision fill:#fffbeb,stroke:#451a03,color:#451a03,stroke-width:1px
  classDef failure fill:#fef2f2,stroke:#450a0a,color:#450a0a,stroke-width:1px
  class Specification,ClientModules,ResourceModules data
  class Hints decision
  linkStyle default stroke:#757575,stroke-width:2.5px
```

### Identify Stripe resources in the OpenAPI specification

To generate a resource for a Stripe product, discovery needs a way to find that product again after creation. It pairs collection creation with an item read when the paths correspond and both responses describe the same named model with a required string `id`. If several pairs qualify, a [source hint](../../tools/stripe/openapi-source.json) selects one. If the ID is optional or a required read parameter has no source, the generator cannot produce a callable declaration.

The [schema graph](../../tools/codegen/resourceDiscoverySchemas.ts) preserves shared definitions, array items and alternative schemas. Recursive references point back to their original definitions. A missing definition stops preparation at the broken reference. Discovery compares input and response paths and follows expansion targets to identify [relationships and outputs](resource-mapping.md#relationship-targets).

```mermaid
---
config:
  theme: base
  look: classic
  fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
  themeVariables:
    background: "#fafafa"
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    textColor: "#1e40af"
    lineColor: "#757575"
    edgeLabelBackground: "#fafafa"
  themeCSS: |
    .node *, .edgePath * { filter: none !important; box-shadow: none !important; }
---
flowchart TB
  Catalog["Corrected Stripe operation catalog"] --> Graph["Build the schema graph"]
  Graph --> Candidates["Find collection creation and item reads"]
  Graph --> Relationships["Follow matching property paths<br/>and response expansion targets"]
  Candidates --> Resources["Prepare resource definitions<br/>and operation bindings"]
  Relationships --> Resources
  Hints["Checked resource hints"] --> Resources
  Resources --> Definitions["Resource catalog<br/>with source references"]
  Resources --> Issues["Retain unresolved relationships<br/>and operation issues"]
  Resources -->|"unmatched hints or conflicting resource types"| Failure["Reject generation<br/>with ResourceSourceInvalid"]

  classDef default fill:#eff6ff,stroke:#1d4ed8,color:#172554,stroke-width:1px
  classDef data fill:#ecfdf5,stroke:#022c22,color:#022c22,stroke-width:1px
  classDef decision fill:#fffbeb,stroke:#451a03,color:#451a03,stroke-width:1px
  classDef failure fill:#fef2f2,stroke:#450a0a,color:#450a0a,stroke-width:1px
  class Catalog,Definitions data
  class Hints,Issues decision
  class Failure failure
  linkStyle default stroke:#757575,stroke-width:2.5px
```

The [catalog](../../src/providers/stripe/generated/resourceCatalog.ts) keeps one entry per service-qualified type. Each entry identifies the source of its operation bindings, outputs and relationships. When discovery lacks evidence for a relationship, the entry records what is missing and where it looked. An unmatched hint, an operation or response outside the candidate set, or a conflicting type stops generation with `ResourceSourceInvalid`.

## Lifecycle operation generation

A lifecycle definition connects a stack action to an API operation. For example, Stripe retires a product through an update. The product definition maps removal to that operation with `active: false`. The compiler validates the constant against the request schema and preserves the operation’s input, response and failure types. The [provider policy](resource-operations.md#resource-deletion) determines when removal has succeeded.

When a declaration includes local configuration, the definition identifies the field that holds the provider request. For a URL that needs credentials, the shared service adds them to the outgoing request and saves the original application URL.

<a id="register-resource-operations-with-the-stack-runtime"></a>

### Policy selection at deployment

The [dispatcher](../../src/providers/resourceCommandPolicyLayer.ts) selects an explicit policy before a generated one for the same resource type. If neither supports the command, execution stops before the client sends a request.

The AWS registry uses the type from the declaration or, after removal, from saved state. Each entry imports its policy and schemas through literal module paths. Effect initializes the selected policy in the application scope. This lets a stack remove a resource after its declaration disappears without loading every policy at startup.

Each arrow in the diagram points to a service the caller requires.

<!-- BEGIN GENERATED EFFECT LAYER DIAGRAM -->

```mermaid
---
config:
  layout: elk
---
flowchart LR
  0("ResourceStackOperations<br/>Prepare and run a reviewed plan")
  1["ResourceGraphStore<br/>Store declarations and dependencies"]
  2["ResourceModel<br/>Validate resource properties and outputs"]
  3["ResourceStateStore<br/>Read and save applied resources"]
  4["ResourceStackLifecycle<br/>Run resource actions"]
  5["ResourceOutputResolver<br/>Resolve references from applied outputs"]
  6["ResourceCommandPolicy<br/>Dispatch commands to the provider"]
  7["ResourcePlanner<br/>Compare declarations with saved state"]
  1 --> 2
  0 --> 1
  0 --> 3
  4 --> 1
  4 --> 3
  4 --> 2
  5 --> 2
  4 --> 5
  4 --> 6
  7 --> 2
  4 --> 7
  0 --> 4
```

<!-- END GENERATED EFFECT LAYER DIAGRAM -->

## Compatibility and publication

A generated definition can replace a handwritten operation when the shared lifecycle preserves the same requests, results and failures. A provider rule that requires a different sequence of calls remains part of the policy for that resource.

Applications depend on public imports and deployed stacks depend on [saved names](resource-mapping.md#compatibility-across-provider-revisions). A change to the generator must preserve both contracts across package revisions.

Publication replaces the current modules only after preparation, compilation and lint checks succeed.
