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
  new globalThis.RegExp("^[-._\\w]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[A-Z]{3}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9 _=@:.+-/]*$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^([0-2]\\d{3})-(0[0-9]|1[0-2])-([0-2]\\d|3[01])T([01]\\d|2[0-4]):([0-5]\\d):([0-6]\\d)((\\.\\d{3})?)Z$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:([^/].*)?$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn(:[a-z0-9]+([.-][a-z0-9]+)*):geo(:([a-z0-9]+([.-][a-z0-9]+)*))(:[0-9]+):((\\*)|([-a-z]+[/][*-._\\w]+))$",
    "u",
  ),
);

const MapConfiguration = Schema.Struct({
  Style: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_1,
  ),
  PoliticalView: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(3),
      resourcePattern_2,
    ),
  ),
  CustomLayers: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(100),
        resourcePattern_1,
      ),
    ).check(Schema.isMaxLength(10)),
  ),
}).annotate({ identifier: "MapConfiguration" });

const PricingPlan = Schema.Literal("RequestBasedUsage").annotate({
  identifier: "PricingPlan",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_3,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_4),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Configuration: MapConfiguration,
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1000)),
  ),
  MapName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_1,
  ),
  PricingPlan: Schema.optionalKey(PricingPlan),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(200), Schema.isUnique()),
  ),
});

const Iso8601UTC = Schema.String.annotate({
  description:
    "The datetime value in ISO 8601 format. The timezone is always UTC. (YYYY-MM-DDThh:mm:ss.sssZ)",
}).check(
  resourcePattern_5.annotate({
    expected:
      "a string matching the RegExp ^([0-2]\\d{3})-(0[0-9]|1[0-2])-([0-2]\\d|3[01])T([01]\\d|2[0-4]):([0-5]\\d):([0-6]\\d)((\\.\\d{3})?)Z$",
    identifier: "iso8601UTC",
  }),
);

export type AWSMapProps = typeof AWSMapPropsSchema.Type;

export const AWSMapResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "location",
  resource: "map",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Configuration"], ["MapName"]],
  },
  primaryIdentifier: ["/properties/MapName"],
});

export const AWSMapPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSMapResourceSchema,
);

export type AWSMapOutputs = typeof AWSMapOutputsSchema.Type;

export const AWSMapOutputsSchema = Schema.Struct({
  CreateTime: Schema.optionalKey(Iso8601UTC),
  Arn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1600), resourcePattern_6),
  ),
  MapArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1600), resourcePattern_7),
  ),
  UpdateTime: Schema.optionalKey(Iso8601UTC),
  MapName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_1,
  ),
});

export type AWSMapRequest = typeof AWSMapRequestSchema.Type;

export const AWSMapRequestSchema = ResourceInputProperties;

/**
 * The AWSMapResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMapResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("location"),
  resource: Schema.tag("map"),
});

/**
 * The AWSMapResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMapResource<Props = AWSMapProps> extends ResourceDeclaration<
  typeof AWSMapResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreateTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreateTime() {
    return this.readOutput(
      "CreateTime",
      Schema.requiredKey(AWSMapOutputsSchema.fields.CreateTime),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSMapOutputsSchema.fields.Arn),
    );
  }
  /**
   * The MapArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MapArn() {
    return this.readOutput(
      "MapArn",
      Schema.requiredKey(AWSMapOutputsSchema.fields.MapArn),
    );
  }
  /**
   * The UpdateTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdateTime() {
    return this.readOutput(
      "UpdateTime",
      Schema.requiredKey(AWSMapOutputsSchema.fields.UpdateTime),
    );
  }
  /**
   * The MapName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MapName() {
    return this.readOutput("MapName", AWSMapOutputsSchema.fields.MapName);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSMapOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSMapOutputsSchema.fields, name);
  }
}

/**
 * The createAWSMapDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMapDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSMapResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMapResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMapResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMapResource(fields);
}

/**
 * The AWSMap function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMap = Effect.fn("AWSMap")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSMapProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSMapPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSMapResourceTypeSchema, {
    propsSchema: AWSMapPropsSchema,
    requestSchema: AWSMapRequestSchema,
    outputsSchema: AWSMapOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSMapResource = createAWSMapDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
