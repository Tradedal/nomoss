// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp(".+", "u"));

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9]([a-zA-Z0-9-_]{0,126}[a-zA-Z0-9])?$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9]+$", "u"),
);

const DictionaryLanguage = Schema.Literals([
  "eng",
  "fra",
  "ita",
  "deu",
  "spa",
  "por",
]).annotate({ identifier: "DictionaryLanguage" });

const TagMap = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([
    Schema.String.check(Schema.isMaxCodePoints(256)),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMaxCodePoints(256)),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({ identifier: "TagMap" });

const TagMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String.check(Schema.isMaxCodePoints(256)),
).annotate({ identifier: "TagMap_1" });

export type AWSDictionaryProps = typeof AWSDictionaryPropsSchema.Type;

export const AWSDictionaryResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "elementalinference",
  resource: "dictionary",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/Id"],
});

export const AWSDictionaryPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Entries: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(40960)),
    ),
    Language: DictionaryLanguage,
    Name: Schema.String.check(resourcePattern_2),
    Tags: Schema.optionalKey(TagMap),
  }),
  AWSDictionaryResourceSchema,
);

export type AWSDictionaryOutputs = typeof AWSDictionaryOutputsSchema.Type;

export const AWSDictionaryOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(19),
      resourcePattern_3,
    ),
  ),
});

export type AWSDictionaryRequest = typeof AWSDictionaryRequestSchema.Type;

export const AWSDictionaryRequestSchema = Schema.Struct({
  Entries: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(40960)),
  ),
  Language: DictionaryLanguage,
  Name: Schema.String.check(resourcePattern_2),
  Tags: Schema.optionalKey(TagMap_1),
});

/**
 * The AWSDictionaryResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDictionaryResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("elementalinference"),
  resource: Schema.tag("dictionary"),
});

/**
 * The AWSDictionaryResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDictionaryResource<
  Props = AWSDictionaryProps,
> extends ResourceDeclaration<
  typeof AWSDictionaryResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSDictionaryOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSDictionaryOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDictionaryOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDictionaryOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDictionaryDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDictionaryDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDictionaryResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDictionaryResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDictionaryResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDictionaryResource(fields);
}

/**
 * The AWSDictionary function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDictionary = Effect.fn("AWSDictionary")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDictionaryProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDictionaryPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDictionaryResourceTypeSchema,
    {
      propsSchema: AWSDictionaryPropsSchema,
      requestSchema: AWSDictionaryRequestSchema,
      outputsSchema: AWSDictionaryOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDictionaryResource = createAWSDictionaryDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
