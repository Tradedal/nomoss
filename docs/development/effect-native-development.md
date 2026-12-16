# Develop Nomoss services with Effect

## Expose composable public capabilities

Implement the [planned application API](../application/infrastructure-application-api.md) with registration and preparation handled by Nomoss. Application authors must be able to declare resources, relationships, and returned data through the public stack API.

Execute generated provider operations through Nomoss's internal client under the [cloud resource contract](../application/aws-resource-lifecycle-management.md). Expose public APIs that generated operations and resource services can use to resolve credentials, sign requests, and retry. Reuse the prepared payload and idempotency token on each retry. Make credential resolution and the operation that signs requests independently callable so retries can use refreshed credentials.

Bind a public service method's completed result to a descriptive local name with its domain type, then return that value. For example, ResourceStackOperations.apply uses a `result` value typed as `ResourceApplicationResult<Output>`, which checks the lifecycle result and evaluated outputs. TypeScript still infers the method's failures and required services from the calls that produce that value.

## Validate data through canonical schemas

Validate resource declarations through canonical schemas and provider payloads through generated schemas. After a provider mutation, wait for completion and validate the returned resource before persistence, as required by the [cloud resource contract](../application/aws-resource-lifecycle-management.md). Local copies of generated contracts are prohibited because they introduce separate validation rules for the same provider data.

Generate request schemas, response schemas, and invocation metadata from published Smithy models for the operations covered by that contract. Generated client libraries for the same operations are prohibited in dependencies and generated imports because they would execute those calls through a separate client.

Generate methods, schemas, documentation, and exports together through ts-morph and TypeScript AST operations. Compile the generated schemas through Effect.

## Change a provider generator

A generator change starts with one operation from a pinned model and a result its caller can verify. For AWS, trace the shape or member and its Smithy trait to the generated declaration. The [Smithy semantic model guide](../../refs/smithy/docs/source-2.0/guides/building-codegen/using-the-semantic-model.rst) explains how indexes expose model facts. Name the public index or converter hook that supplies the value. For validation changes, name the Effect schema API and confirm its behavior in the installed version.

The converter or compiler passes the modeled fact to the emitter through a typed contract. Extend the existing hook where it already reads the relevant shape or member. A separate pass through the same structure requires a specific reason even when it lives in another file or serves a different protocol.

Before adding a handwritten traversal or storing a second copy of a binding, show the value the existing contract cannot supply, the public APIs and hooks you checked, and the generated operation that needs the value. Stop before editing the generator and obtain explicit approval for the proposed exception. The approval covers the identified gap. Verify the generated behavior separately after implementation.

S3 `GetObject` returns a blob as its HTTP body. Smithy's [`httpPayload` trait](../../refs/smithy/docs/source-2.0/spec/http-bindings.rst#httppayload-trait) marks the body member. [`HttpBindingIndex.getResponseBindings`](../../refs/smithy/smithy-model/src/main/java/software/amazon/smithy/model/knowledge/HttpBindingIndex.java) returns the binding, and the [`streaming` trait](../../refs/smithy/docs/source-2.0/spec/streaming.rst#streaming-trait) tells the client to expose a stream. A string schema alone describes the value type. The body binding says whether the blob goes out as raw bytes or as part of XML. An annotation such as `httpBlob` carries a fact absent from the binding the compiler receives.

The [operation inspection command](../../tools/awsServiceResources/README.md#generate-aws-service-clients) produces the first generated example. Compare its contract with the source and check what the caller receives. Remove any pass that repeats a decision the converter already made. Then regenerate other operations. A reduction report compares line and byte totals for the generator and every emitted file from the same pinned operations.

## Connect services and manage their lifetimes

Declare a service with `Context.Service` and acquire its dependencies through their service keys in `make`. Keep each complete operation on the service that owns its decisions. When an operation depends on data loaded by another service, wait through that service's public method. The service that loads the data supplies its result or failure to callers that arrive before or after the load.

Compose the graph at the application entry point. Use `Layer.provide` to satisfy a dependency and `Layer.provideMerge` when the resulting Layer must also expose that dependency to another consumer. Name reusable Layers for what they supply and reuse the same Layer values within the owning scope. Declaration and execution need the same `ResourceModel` instance: it holds the output schemas execution uses to validate provider results. A second model without those registrations fails with `ResourceOutputSchemaMissing`. [Effect Layer composition](../../refs/effect/packages/effect/src/Layer.ts)

When two clients in a runtime use different credentials, request settings, or HTTP transports, construct separate Layers for the services that capture those dependencies. Reuse the existing Layers for services whose inputs are the same. A fresh memoization map around the whole client also rebuilds its caches and protocol services. Check the shared service's initialization spans with both clients in one runtime to verify the intended sharing. [Effect memoization](../../refs/effect/packages/effect/src/Layer.ts)

When the compiler reports a type mismatch, correct the operation that produces the value or the Layer composition that supplies its services. A manual type alias, cast, caller annotation, or handwritten Layer requirement changes the declared type while the absent service remains unresolved, so it is prohibited as a fix.

If an export exposes implementation types that TypeScript cannot name, reduce its returned value to the required public capability and give that value a named domain type, as in the result example above. The Effect.gen body can still determine failures and required services from its calls, so callers receive those types along with the named result. A handwritten Effect.Effect or Layer.Layer annotation would require another description of the operation's failures and service requirements. Those annotations, universal return types for Effect.gen operations, and replacement iterator contracts are prohibited because their handwritten types can diverge from the composed operation.

Let declaration helpers infer their declaration, provider, and state types from the composed services. Repeated type parameters for those services, manually maintained service unions, and empty defaults for Layer requirements are prohibited because they require callers to maintain a separate description of the service graph.

Obtain a user decision before the declaration API requires authors to add registration, permit acquisition, or preparation calls. Follow the [output guide](../application/resource-outputs.md#output-values-after-apply) for the calls required by the current API.

Keep the application scope open through declaration, plan review, and execution. Execute the reviewed plan through the ResourceStackOperations instance that prepared it so the plan uses the declaration's schema registry and state service. The executable or embedded application closes that scope when its work ends. Code that retains arbitrary Layers, reconstructs their requirements, or installs saved contexts for later calls can supply different service instances at execution and is prohibited by the [application service composition contract](../application/infrastructure-application-api.md#effect-service-composition).

Use Layer.buildWithMemoMap when the caller must supply a [Layer](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/Layer.ts) memoization map and an owning [Scope](https://github.com/Effect-TS/effect/blob/main/packages/effect/src/Scope.ts). The map controls service sharing, and the scope owns cleanup. TypeScript infers the returned Effect's failures and required services from the Layer.

Stop the active stream before its replacement starts. Give each stream its own scope and close that scope to stop it, or store the active fiber in service state and interrupt it directly. Apply that cleanup when a change of identity or runtime requires a new stream.

### Regenerate Effect Layer diagrams

From the repository root, run the [diagram generator](../../tools/docs/generateEffectLayerDiagrams.ts) after changing the dependencies of a documented service. For each view, the generator starts at a service used by the application and reads its constructor's inferred Effect requirements through the TypeScript checker. An arrow points from a service to one it requires. The generator fails if a service named in the view is no longer reachable. It replaces the Mermaid diagram between the document's markers.

```sh
yarn exec tsx tools/docs/generateEffectLayerDiagrams.ts
yarn exec tsx tools/docs/generateEffectLayerDiagrams.ts --check
```

Use `--check` to verify that the diagrams match the current service dependencies. It exits with an error if a diagram needs regeneration and leaves the files unchanged.

Keep Mermaid in repository guides. Package READMEs use rendered PNGs so npm readers can see the diagrams. When the [AWS transport diagram](../application/aws-sdk-feature-support.md#transports-and-streaming) changes, render its Mermaid block to `media/aws-sdk-request-flow.png` for the package README.

## Develop resource management

Resource declarations and lifecycle operations must accept the full API defined by their provider schemas. Handwritten types, field lists, configuration, and mappings must not narrow that API.

### Establish the resource lifecycle

Start with what the stack must be able to create, observe, change, replace, and remove. Read the provider specification and trace each action through the existing lifecycle service and saved state. Establish which provider values identify the owned object, which properties can change, what confirms a mutation, and what a retry needs after partial success. See the [resource lifecycle contract](../application/resource-operations.md).

Use a branded schema for AWS identities and metadata that pass between services. Decode provider replies and saved values through the canonical schema before a service uses an identity. The brand distinguishes values that share a wire type, such as an AWS account ID and an IAM role ID. Use the [AWS environment and ARN contracts](../../providers/aws/README.md) for account, partition, region, and ARN values.

### Combine generation, declarations, and code

Generate schemas and typed client operations from the provider specifications. Use a resource definition to select those operations and map identities, requests, and confirmed results through the shared lifecycle contract. A resource that follows a supported lifecycle should require only its definition and generator inputs. New field names, operation names, and response formats belong in mappings.

Prove a new management pattern in a Nomoss workload before you automate its repetition. Choose a workload in which related resources do something together, such as an HTTP API invoking a Lambda function. Verify the result through the same application path after apply and after a meaningful update. Try the pattern on another workload before making it the default for other resource types.

Review the generated mapping against the provider contract. For [routine, low-level resource management changes](testing.md#choose-resource-management-coverage), you **must not** add, extend or rerun unit or integration tests. For example, when a resource reuses an established rule for resetting a previously managed setting, finish with review, scoped lint and the project type check.

If the contract lacks a required behavior, explain the provider rule and what happens if the stack omits it. Extend the shared contract if the rule applies to other resources. Supply a typed Effect operation at the affected lifecycle step if a resource needs its own decision or sequence. The shared lifecycle still validates inputs, checks ownership, confirms changes, and saves state. A new interface, manifest field, or renderer requires a distinct behavior that the existing contract cannot express. See [Generate lifecycle operations](../application/generation-architecture.md#generate-lifecycle-operations).

When AWS preserves a setting omitted from an update, supply the reset value in the resource definition. Verify the reset against the provider observation and the behavior that setting controls. Normalize known provider defaults in the observation mapping while keeping equality for application-owned settings whose removed entries would still affect the workload.

### Resolve management by resource type

The provider Layer supplies services shared across resource types. The AWS provider uses a registry keyed by the type in each resource declaration. A command uses the saved type to select an entry after the declaration disappears. That entry imports its policy and schemas through literal module paths, and Effect initializes the policy in the application scope. If a definition is missing, report the unsupported command before sending an AWS request.

A new resource must leave provider runtime composition unchanged. A provider-wide `Layer.mergeAll` of resource command Layers builds every registration at startup. A generated list has the same cost, even if the generator writes one list per service. Keep that pattern out of provider composition. See the [Effect Layer implementation](../../refs/effect/packages/effect/src/Layer.ts) for how `mergeAll` builds its inputs.

### Verify the pattern at catalog scale

Show that a new resource can use an existing lifecycle through its definition and generator inputs. Run a fixed stack against a catalog of hundreds of resource types and check which management services initialize. Record the catalog size, the types the stack uses, and the observed startup work. Use the stack to verify mutation results, recovery after a failure, and removal after a declaration disappears.

## Compose operations and return typed failures

### Let Effect infer channels at the call site

Let Effect's combinators infer success values, failures, and required services. A helper whose sole purpose is forwarding `Effect.Effect<A, E, R>` to a combinator repeats the library's signature, even when TypeScript infers the helper's return type. The same rule applies to generic Layer inputs.

For a retry, the service supplies the schedule and the caller decides which failures to retry with `request.pipe(Effect.retry({ schedule, while: isRetryable }))`. Effect checks the predicate against the request's failure type. Keep a domain type parameter when the signature relates application values, such as a resource observation and its readiness predicate. [Effect retry API and overloads](../../refs/effect/packages/effect/src/Effect.ts)

### Keep the complete operation in its Effect

Keep every operation required for a method's result in the Effect returned to its caller. Use explicit Effect sequencing for work that runs after an operation succeeds, such as rendering a plan before returning it. Separate logical steps with blank lines so readers can see where the operation obtains the result, uses it, and returns it. Perform external I/O and process execution through Effect services so the application supplies their implementations and controls their lifetimes. Send program logs through Effect and terminal output through the command renderer that applies the CLI's presentation contract.

Represent provider rejections, transport failures, and invalid responses with Data.TaggedError. Include the affected resource or operation and the provider's failure details so callers can identify the failed work. Decode modeled provider errors through generated contracts, and translate transport and validation failures in internal services into the tagged errors promised by their public methods.

## Run applications through the shared service graph

Run the infrastructure Effect under a stable stack name through the executable's shared application Layers. A later run under that name restores saved resource identities and values before a new plan. Supply provider credentials and configuration, such as the AWS region, through those Layers.

## Test behavior with the production service graph

Start with the public operation a caller uses and the result that existing coverage leaves unverified. For a resource workflow, run the production stack, policy, model, and state services. Supply external dependencies through reusable fixture Layers at the point where the application normally supplies them. For example, an offline AWS stack test uses [the native AWS stack Layer](../../providers/aws/runtime.ts), supplies a controlled provider transport, and uses the production `ResourceStateStore` with `KeyValueStore.layerMemory`. Saved records still pass through the real state service. [Test Nomoss behavior](testing.md#supply-test-dependencies-through-shared-fixtures)

Provide one composed Layer to the Effect returned by `it.effect`. Seed test data, run the public operation, and inspect the outcome through that graph. The writer and reader must receive the same model, provider, and state instances for the actions in the scenario. Give independent cases fresh state. Put shared configuration and provider behavior in the fixture Layer; the test body supplies the data and actions that distinguish its scenario. [Effect Vitest](../../refs/effect/packages/vitest/README.md)

A provider fixture selects its response from the incoming operation and resource identity. Unexpected requests fail the fixture. For example, a Lambda response that confirms a particular function is missing is available only to a configuration read for that function's ARN. A transport that returns the same response to any request can let a reconciliation test pass while the policy reads the wrong resource. When a fixture accepts a write, later reads reflect the change under the provider's visibility rules. Configure failures or delayed visibility through the fixture's API so the test can retry against the same records.

Use the existing provider fixture. If it lacks a response needed to exercise a Nomoss decision, extend the shared fixture with that response. If the question concerns how the provider actually behaves, follow the [integration test criteria](testing.md#choose-resource-management-coverage). A new test case may supply its own input values. It may not install an ad hoc transport, replace a production service on the path the test claims to exercise, or rebuild the application's Layer graph to make a scenario pass. [Test resource graph behavior](resource-graph-testing-approach.md)

Assert what the caller can observe. For reconciliation, check which resources the stack reports as missing and which identities remain in saved state. An SDK test can check signing or serialization through the generated client; a live workflow establishes behavior that depends on the provider. For a new regression case, show that it fails when the production defect is present and passes with the fix. Record the result of each run with the task. [Choose evidence for the required behavior](testing.md#choose-evidence-for-the-required-behavior)
