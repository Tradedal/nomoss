# AWS REST JSON null members

## Tracker maintenance

Keep this section at the top of each tracker. Consolidate completed tasks into delivered outcomes and combine overlapping tasks as the work progresses.

State the result each task must deliver and the behavior that establishes completion. Include acceptance conditions in the task. Follow repository validation guidance.

Before marking a task complete, compare the requested result and initial behavior with what the affected workflow now delivers. Confirm that it preserves the required existing behavior.

## Scope statement

AWS REST JSON clients omit optional structure members that arrive as `null`. For example, AppSync `GetDataSourceIntrospection` can return a list whose element is `{"kind":"Scalar","name":"String","type":null}`. The client returns that scalar with the `type` key omitted. The [Smithy protocol test](../refs/smithy/smithy-aws-protocol-tests/model/restJson1/json-structs.smithy#L173) establishes the omission rule, and the [AppSync regression](../tests/aws/awsClient.test.ts#L1006) covers it inside a recursive result.

The old generator walked imported schemas and emitted a codec whose wire type included `null` and whose decoded type excluded it. Effect generated `Schema.Codec<FieldType>` for the recursive reference, which requires `FieldType` on both sides. The local patch widened that annotation to make the client compile.

## Direction

Generate schemas whose wire and decoded types match. Apply the Smithy omission rule when Effect derives the HTTP JSON codec. Preserve ordinary query and header encoding, required collection validation, and explicit null entries in sparse collections.

Use the definitions and references supplied by the Smithy converter and Effect. The [Smithy reference strategy](../refs/smithy/smithy-jsonschema/src/main/java/software/amazon/smithy/jsonschema/DefaultRefStrategy.java#L115) gives nested structures their own definitions, and [inline union variants](../refs/smithy/smithy-jsonschema/src/main/java/software/amazon/smithy/jsonschema/JsonSchemaShapeVisitor.java#L237) have a single required member. The generator can project each definition once through its existing hook.

## Completed work

- [x] The [Effect maintainer closed #11245](https://github.com/Effect-TS/effect/issues/11245#issuecomment-7318987401) and confirmed that schema generation requires matching wire and decoded types, including codecs returned by custom `toCode` callbacks.
- [x] Checked Effect 4.1.7's [`Schema.toCodecGoJson`](../refs/effect/packages/effect/src/Schema.ts#L18474). It omits a nested optional `type: null`, and it also decodes a required array with value `null` as `[]` and a required map with value `null` as `{}`. Those extra conversions make it unsuitable as the general REST JSON codec.
- [x] The [member schema](../providers/aws/sdk/client-core/awsJsonCodecs.ts#L37) keeps the original types for generation. Its `toCodecJson` annotation gives the HTTP decoder the omission rule, and its `toCodecStringTree` annotation lets query and header encoders retain their ordinary format. The [model reader](../tools/awsCloudControl/clientModelReader.ts#L193) applies the member schema to optional properties on the definitions Effect already resolved. The handwritten recursion, Effect patch, Yarn resolution, and patch removal document are gone.
- [x] Unpatched Effect generates and checks AppSync `GetDataSourceIntrospection`. The [existing AppSync test](../tests/aws/awsClient.test.ts#L1006) verifies that the client call without query options recognizes a required list of strings and omits null fields in the result. The [SDL regression](../tests/aws/awsClient.test.ts#L1072) covers the previously untested request for a model's GraphQL definition and verifies that the caller receives it.
- [x] The shared JSON codec rejected null required collections and null entries in a dense list, and preserved a null entry in a sparse map. Client generation, the generator check, type checking, and all 69 non-live tests passed. The [Stripe snapshot](../tests/stripe/__snapshots__/stripeClientGenerator.test.ts.snap#L4844) changed only where unpatched Effect emits its original recursive annotations.

## Tasks

No open tasks.
