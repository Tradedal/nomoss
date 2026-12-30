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
  new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z\\d\\-_:]+$", "u"),
);

const VehicleAssociationBehavior = Schema.Literals([
  "CreateIotThing",
  "ValidateIotThingExists",
]).annotate({ identifier: "VehicleAssociationBehavior" });

const AttributesMap = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([
    Schema.String,
    ResourceOutputSchema(Schema.String).annotate({
      expected: "ResourceOutput",
    }),
  ]),
).check(
  Schema.isMinProperties(1).annotate({
    expected: "a value with at least 1 entry",
    identifier: "attributesMap",
  }),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(50),
  Schema.isUnique(),
);

const TimeUnit = Schema.Literals([
  "MILLISECOND",
  "SECOND",
  "MINUTE",
  "HOUR",
]).annotate({ identifier: "TimeUnit" });

const TimePeriod = Schema.Struct({
  Unit: TimeUnit,
  Value: Schema.Finite.check(Schema.isGreaterThanOrEqualTo(1)),
}).annotate({ identifier: "TimePeriod" });

const PeriodicStateTemplateUpdateStrategy = Schema.Struct({
  StateTemplateUpdateRate: TimePeriod,
}).annotate({ identifier: "PeriodicStateTemplateUpdateStrategy" });

const OnChangeStateTemplateUpdateStrategy = Schema.Record(
  Schema.String,
  Schema.Never,
).annotate({ identifier: "OnChangeStateTemplateUpdateStrategy" });

const StateTemplateUpdateStrategy = Schema.Union(
  [
    Schema.Struct({ Periodic: PeriodicStateTemplateUpdateStrategy }),
    Schema.Struct({ OnChange: OnChangeStateTemplateUpdateStrategy }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "StateTemplateUpdateStrategy" });

const StateTemplateAssociation = Schema.Struct({
  Identifier: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
  ),
  StateTemplateUpdateStrategy: StateTemplateUpdateStrategy,
}).check(
  Schema.isMinProperties(0).annotate({
    expected: "a value with at least 0 entries",
    identifier: "StateTemplateAssociation",
  }),
);

const ResourceInputItems_1 = Schema.Array(StateTemplateAssociation).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(20),
  Schema.isUnique(),
);

const AttributesMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String,
).check(
  Schema.isMinProperties(1).annotate({
    expected: "a value with at least 1 entry",
    identifier: "attributesMap_1",
  }),
);

export type AWSVehicleProps = typeof AWSVehiclePropsSchema.Type;

export const AWSVehicleResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "iotfleetwise",
  resource: "vehicle",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Name"],
});

export const AWSVehiclePropsSchema = annotateResourceSchema(
  Schema.Struct({
    AssociationBehavior: Schema.optionalKey(VehicleAssociationBehavior),
    Attributes: Schema.optionalKey(AttributesMap),
    DecoderManifestArn: Schema.String,
    Name: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_2,
    ),
    ModelManifestArn: Schema.String,
    Tags: Schema.optionalKey(ResourceInputItems),
    StateTemplates: Schema.optionalKey(ResourceInputItems_1),
  }),
  AWSVehicleResourceSchema,
);

export type AWSVehicleOutputs = typeof AWSVehicleOutputsSchema.Type;

export const AWSVehicleOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  LastModificationTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_2,
  ),
});

export type AWSVehicleRequest = typeof AWSVehicleRequestSchema.Type;

export const AWSVehicleRequestSchema = Schema.Struct({
  AssociationBehavior: Schema.optionalKey(VehicleAssociationBehavior),
  Attributes: Schema.optionalKey(AttributesMap_1),
  DecoderManifestArn: Schema.String,
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_2,
  ),
  ModelManifestArn: Schema.String,
  Tags: Schema.optionalKey(ResourceInputItems),
  StateTemplates: Schema.optionalKey(ResourceInputItems_1),
});

/**
 * The AWSVehicleResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVehicleResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iotfleetwise"),
  resource: Schema.tag("vehicle"),
});

/**
 * The AWSVehicleResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVehicleResource<
  Props = AWSVehicleProps,
> extends ResourceDeclaration<typeof AWSVehicleResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSVehicleOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSVehicleOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The LastModificationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModificationTime() {
    return this.readOutput(
      "LastModificationTime",
      Schema.requiredKey(AWSVehicleOutputsSchema.fields.LastModificationTime),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput("Name", AWSVehicleOutputsSchema.fields.Name);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSVehicleOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSVehicleOutputsSchema.fields, name);
  }
}

/**
 * The createAWSVehicleDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVehicleDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSVehicleResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVehicleResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVehicleResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVehicleResource(fields);
}

/**
 * The AWSVehicle function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVehicle = Effect.fn("AWSVehicle")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSVehicleProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSVehiclePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSVehicleResourceTypeSchema,
    {
      propsSchema: AWSVehiclePropsSchema,
      requestSchema: AWSVehicleRequestSchema,
      outputsSchema: AWSVehicleOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSVehicleResource = createAWSVehicleDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
