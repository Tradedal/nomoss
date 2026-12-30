// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const SetDimension = Schema.Struct({
  DimensionType: Schema.optionalKey(Schema.String),
  Values: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "SetDimension" });

const Demographic = Schema.Struct({
  AppVersion: Schema.optionalKey(SetDimension),
  DeviceType: Schema.optionalKey(SetDimension),
  Platform: Schema.optionalKey(SetDimension),
  Channel: Schema.optionalKey(SetDimension),
  Model: Schema.optionalKey(SetDimension),
  Make: Schema.optionalKey(SetDimension),
}).annotate({ identifier: "Demographic" });

const ResourceInputProperties = Schema.Record(
  Schema.String,
  ResourceInputJsonSchema,
);

const ResourceInputProperties_1 = Schema.Record(
  Schema.String,
  ResourceInputJsonSchema,
);

const Recency = Schema.Struct({
  Duration: Schema.String,
  RecencyType: Schema.String,
}).annotate({ identifier: "Recency" });

const Behavior = Schema.Struct({
  Recency: Schema.optionalKey(Recency),
}).annotate({ identifier: "Behavior" });

const ResourceInputProperties_2 = Schema.Record(
  Schema.String,
  ResourceInputJsonSchema,
);

const Coordinates = Schema.Struct({
  Latitude: Schema.Finite,
  Longitude: Schema.Finite,
}).annotate({ identifier: "Coordinates" });

const GPSPoint = Schema.Struct({
  RangeInKilometers: Schema.Finite,
  Coordinates: Coordinates,
}).annotate({ identifier: "GPSPoint" });

const Location = Schema.Struct({
  GPSPoint: Schema.optionalKey(GPSPoint),
  Country: Schema.optionalKey(SetDimension),
}).annotate({ identifier: "Location" });

const SegmentDimensions = Schema.Struct({
  Demographic: Schema.optionalKey(Demographic),
  Metrics: Schema.optionalKey(ResourceInputProperties),
  Attributes: Schema.optionalKey(ResourceInputProperties_1),
  Behavior: Schema.optionalKey(Behavior),
  UserAttributes: Schema.optionalKey(ResourceInputProperties_2),
  Location: Schema.optionalKey(Location),
}).annotate({ identifier: "SegmentDimensions" });

const SourceSegments = Schema.Struct({
  Version: Schema.optionalKey(Schema.Int),
  Id: Schema.String,
}).annotate({ identifier: "SourceSegments" });

const ResourceInputItems = Schema.Array(SourceSegments);

const Groups = Schema.Struct({
  Type: Schema.optionalKey(Schema.String),
  SourceType: Schema.optionalKey(Schema.String),
  Dimensions: Schema.optionalKey(Schema.Array(SegmentDimensions)),
  SourceSegments: Schema.optionalKey(ResourceInputItems),
}).annotate({ identifier: "Groups" });

const SegmentGroups = Schema.Struct({
  Groups: Schema.optionalKey(Schema.Array(Groups)),
  Include: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SegmentGroups" });

const SegmentDimensions_1 = Schema.Struct({
  Demographic: Schema.optionalKey(Demographic),
  Metrics: Schema.optionalKey(ResourceInputProperties),
  Attributes: Schema.optionalKey(ResourceInputProperties_1),
  Behavior: Schema.optionalKey(Behavior),
  UserAttributes: Schema.optionalKey(ResourceInputProperties_2),
  Location: Schema.optionalKey(Location),
}).annotate({ identifier: "SegmentDimensions_1" });

const SegmentDimensions_2 = Schema.Struct({
  Demographic: Schema.optionalKey(Demographic),
  Metrics: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  Attributes: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  Behavior: Schema.optionalKey(Behavior),
  UserAttributes: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  Location: Schema.optionalKey(Location),
}).annotate({ identifier: "SegmentDimensions_2" });

const Groups_1 = Schema.Struct({
  Type: Schema.optionalKey(Schema.String),
  SourceType: Schema.optionalKey(Schema.String),
  Dimensions: Schema.optionalKey(Schema.Array(SegmentDimensions_2)),
  SourceSegments: Schema.optionalKey(ResourceInputItems),
}).annotate({ identifier: "Groups_1" });

const SegmentGroups_1 = Schema.Struct({
  Groups: Schema.optionalKey(Schema.Array(Groups_1)),
  Include: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SegmentGroups_1" });

export type AWSSegmentProps = typeof AWSSegmentPropsSchema.Type;

export const AWSSegmentResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "pinpoint",
  resource: "segment",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ApplicationId"]],
  },
  primaryIdentifier: ["/properties/SegmentId"],
});

export const AWSSegmentPropsSchema = annotateResourceSchema(
  Schema.Struct({
    SegmentGroups: Schema.optionalKey(SegmentGroups),
    Dimensions: Schema.optionalKey(SegmentDimensions_1),
    ApplicationId: Schema.String,
    Tags: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
    Name: Schema.String,
  }),
  AWSSegmentResourceSchema,
);

export type AWSSegmentOutputs = typeof AWSSegmentOutputsSchema.Type;

export const AWSSegmentOutputsSchema = Schema.Struct({
  SegmentId: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
});

export type AWSSegmentRequest = typeof AWSSegmentRequestSchema.Type;

export const AWSSegmentRequestSchema = Schema.Struct({
  SegmentGroups: Schema.optionalKey(SegmentGroups_1),
  Dimensions: Schema.optionalKey(SegmentDimensions_2),
  ApplicationId: Schema.String,
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  Name: Schema.String,
});

/**
 * The AWSSegmentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSegmentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("pinpoint"),
  resource: Schema.tag("segment"),
});

/**
 * The AWSSegmentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSegmentResource<
  Props = AWSSegmentProps,
> extends ResourceDeclaration<typeof AWSSegmentResourceTypeSchema.Type, Props> {
  /**
   * The SegmentId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SegmentId() {
    return this.readOutput(
      "SegmentId",
      Schema.requiredKey(AWSSegmentOutputsSchema.fields.SegmentId),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSSegmentOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSegmentOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSSegmentOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSegmentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSegmentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSegmentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSegmentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSegmentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSegmentResource(fields);
}

/**
 * The AWSSegment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSegment = Effect.fn("AWSSegment")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSegmentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSSegmentPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSSegmentResourceTypeSchema,
    {
      propsSchema: AWSSegmentPropsSchema,
      requestSchema: AWSSegmentRequestSchema,
      outputsSchema: AWSSegmentOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSSegmentResource = createAWSSegmentDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
