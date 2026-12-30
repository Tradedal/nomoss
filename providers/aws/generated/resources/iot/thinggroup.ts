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

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9_.,@/:#-]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9:_-]+", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("[\\x21-\\x7e\\x20]*", "u"),
);

const AttributePayload = Schema.Struct({
  Attributes: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ),
  ),
}).annotate({ identifier: "AttributePayload" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "Tag key (1-128 chars). No 'aws:' prefix. Allows: [A-Za-z0-9 _.:/=+-]",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  Value: Schema.String.annotate({
    description:
      "Tag value (1-256 chars). No 'aws:' prefix. Allows: [A-Za-z0-9 _.:/=+-]",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource.",
  })
  .check(Schema.isMaxLength(50), Schema.isUnique());

const AttributePayload_1 = Schema.Struct({
  Attributes: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_1), Schema.String),
  ),
}).annotate({ identifier: "AttributePayload_1" });

export type AWSThingGroupProps = typeof AWSThingGroupPropsSchema.Type;

export const AWSThingGroupResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "iot",
  resource: "thinggroup",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ThingGroupName"], ["ParentGroupName"]],
  },
  primaryIdentifier: ["/properties/ThingGroupName"],
});

export const AWSThingGroupPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ThingGroupName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(128),
        resourcePattern_3,
      ),
    ),
    ParentGroupName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(128),
        resourcePattern_3,
      ),
    ),
    QueryString: Schema.optionalKey(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1000)),
    ),
    ThingGroupProperties: Schema.optionalKey(
      Schema.Struct({
        AttributePayload: Schema.optionalKey(AttributePayload),
        ThingGroupDescription: Schema.optionalKey(
          Schema.String.check(Schema.isMaxCodePoints(2028), resourcePattern_4),
        ),
      }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSThingGroupResourceSchema,
);

export type AWSThingGroupOutputs = typeof AWSThingGroupOutputsSchema.Type;

export const AWSThingGroupOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.String),
  ThingGroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_3,
    ),
  ),
});

export type AWSThingGroupRequest = typeof AWSThingGroupRequestSchema.Type;

export const AWSThingGroupRequestSchema = Schema.Struct({
  ThingGroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_3,
    ),
  ),
  ParentGroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_3,
    ),
  ),
  QueryString: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1000)),
  ),
  ThingGroupProperties: Schema.optionalKey(
    Schema.Struct({
      AttributePayload: Schema.optionalKey(AttributePayload_1),
      ThingGroupDescription: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(2028), resourcePattern_4),
      ),
    }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSThingGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSThingGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iot"),
  resource: Schema.tag("thinggroup"),
});

/**
 * The AWSThingGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSThingGroupResource<
  Props = AWSThingGroupProps,
> extends ResourceDeclaration<
  typeof AWSThingGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSThingGroupOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSThingGroupOutputsSchema.fields.Id),
    );
  }
  /**
   * The ThingGroupName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ThingGroupName() {
    return this.readOutput(
      "ThingGroupName",
      Schema.requiredKey(AWSThingGroupOutputsSchema.fields.ThingGroupName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSThingGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSThingGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSThingGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSThingGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSThingGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSThingGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSThingGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSThingGroupResource(fields);
}

/**
 * The AWSThingGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSThingGroup = Effect.fn("AWSThingGroup")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSThingGroupProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSThingGroupPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSThingGroupResourceTypeSchema,
    {
      propsSchema: AWSThingGroupPropsSchema,
      requestSchema: AWSThingGroupRequestSchema,
      outputsSchema: AWSThingGroupOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSThingGroupResource = createAWSThingGroupDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
