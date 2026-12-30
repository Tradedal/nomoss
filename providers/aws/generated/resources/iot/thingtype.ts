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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9:$.]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9_.,@/:#-]+", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9:_-]+", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("[\\x21-\\x7e\\x20]*", "u"),
);

const PropagatingAttribute = Schema.Struct({
  UserPropertyKey: Schema.String.check(
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  ThingAttribute: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(128), resourcePattern_2),
  ),
  ConnectionAttribute: Schema.optionalKey(
    Schema.Literals(["iot:ClientId", "iot:Thing.ThingName"]),
  ),
}).annotate({ identifier: "PropagatingAttribute" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "Tag key (1-128 chars). No 'aws:' prefix. Allows: [A-Za-z0-9 _.:/=+-]",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_3,
  ),
  Value: Schema.String.annotate({
    description:
      "Tag value (1-256 chars). No 'aws:' prefix. Allows: [A-Za-z0-9 _.:/=+-]",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  ThingTypeName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_4,
    ),
  ),
  DeprecateThingType: Schema.optionalKey(Schema.Boolean),
  ThingTypeProperties: Schema.optionalKey(
    Schema.Struct({
      SearchableAttributes: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(128), resourcePattern_2),
        ).check(Schema.isMaxLength(3), Schema.isUnique()),
      ),
      ThingTypeDescription: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(2028), resourcePattern_5),
      ),
      Mqtt5Configuration: Schema.optionalKey(
        Schema.Struct({
          PropagatingAttributes: Schema.optionalKey(
            Schema.Array(PropagatingAttribute).check(Schema.isUnique()),
          ),
        }),
      ),
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSThingTypeProps = typeof AWSThingTypePropsSchema.Type;

export const AWSThingTypeResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "iot",
  resource: "thingtype",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ThingTypeName"]],
  },
  primaryIdentifier: ["/properties/ThingTypeName"],
});

export const AWSThingTypePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSThingTypeResourceSchema,
);

export type AWSThingTypeOutputs = typeof AWSThingTypeOutputsSchema.Type;

export const AWSThingTypeOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.String),
  ThingTypeName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_4,
    ),
  ),
});

export type AWSThingTypeRequest = typeof AWSThingTypeRequestSchema.Type;

export const AWSThingTypeRequestSchema = ResourceInputProperties;

/**
 * The AWSThingTypeResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSThingTypeResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iot"),
  resource: Schema.tag("thingtype"),
});

/**
 * The AWSThingTypeResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSThingTypeResource<
  Props = AWSThingTypeProps,
> extends ResourceDeclaration<
  typeof AWSThingTypeResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSThingTypeOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSThingTypeOutputsSchema.fields.Id),
    );
  }
  /**
   * The ThingTypeName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ThingTypeName() {
    return this.readOutput(
      "ThingTypeName",
      Schema.requiredKey(AWSThingTypeOutputsSchema.fields.ThingTypeName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSThingTypeOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSThingTypeOutputsSchema.fields, name);
  }
}

/**
 * The createAWSThingTypeDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSThingTypeDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSThingTypeResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSThingTypeResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSThingTypeResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSThingTypeResource(fields);
}

/**
 * The AWSThingType function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSThingType = Effect.fn("AWSThingType")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSThingTypeProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSThingTypePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSThingTypeResourceTypeSchema,
    {
      propsSchema: AWSThingTypePropsSchema,
      requestSchema: AWSThingTypeRequestSchema,
      outputsSchema: AWSThingTypeOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSThingTypeResource = createAWSThingTypeDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
