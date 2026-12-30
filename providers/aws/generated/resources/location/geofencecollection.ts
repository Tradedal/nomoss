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
  new globalThis.RegExp("^[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9 _=@:.+-/]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[-._\\w]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^([0-2]\\d{3})-(0[0-9]|1[0-2])-([0-2]\\d|3[01])T([01]\\d|2[0-4]):([0-5]\\d):([0-6]\\d)((\\.\\d{3})?)Z$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:([^/].*)?$",
    "u",
  ),
);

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
    resourcePattern_1,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_2),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  CollectionName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_3,
  ),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1000)),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  PricingPlan: Schema.optionalKey(PricingPlan),
  PricingPlanDataSource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This shape is deprecated since 2022-02-01: Deprecated. No longer allowed.",
    }),
  ),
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
  resourcePattern_4.annotate({
    expected:
      "a string matching the RegExp ^([0-2]\\d{3})-(0[0-9]|1[0-2])-([0-2]\\d|3[01])T([01]\\d|2[0-4]):([0-5]\\d):([0-6]\\d)((\\.\\d{3})?)Z$",
    identifier: "iso8601UTC",
  }),
);

export type AWSGeofenceCollectionProps =
  typeof AWSGeofenceCollectionPropsSchema.Type;

export const AWSGeofenceCollectionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "location",
    resource: "geofencecollection",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["CollectionName"], ["KmsKeyId"]],
    },
    primaryIdentifier: ["/properties/CollectionName"],
  });

export const AWSGeofenceCollectionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSGeofenceCollectionResourceSchema,
);

export type AWSGeofenceCollectionOutputs =
  typeof AWSGeofenceCollectionOutputsSchema.Type;

export const AWSGeofenceCollectionOutputsSchema = Schema.Struct({
  CollectionArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1600), resourcePattern_5),
  ),
  Arn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1600), resourcePattern_5),
  ),
  CreateTime: Schema.optionalKey(Iso8601UTC),
  UpdateTime: Schema.optionalKey(Iso8601UTC),
  CollectionName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_3,
  ),
});

export type AWSGeofenceCollectionRequest =
  typeof AWSGeofenceCollectionRequestSchema.Type;

export const AWSGeofenceCollectionRequestSchema = ResourceInputProperties;

/**
 * The AWSGeofenceCollectionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSGeofenceCollectionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("location"),
  resource: Schema.tag("geofencecollection"),
});

/**
 * The AWSGeofenceCollectionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSGeofenceCollectionResource<
  Props = AWSGeofenceCollectionProps,
> extends ResourceDeclaration<
  typeof AWSGeofenceCollectionResourceTypeSchema.Type,
  Props
> {
  /**
   * The CollectionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CollectionArn() {
    return this.readOutput(
      "CollectionArn",
      Schema.requiredKey(
        AWSGeofenceCollectionOutputsSchema.fields.CollectionArn,
      ),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSGeofenceCollectionOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreateTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreateTime() {
    return this.readOutput(
      "CreateTime",
      Schema.requiredKey(AWSGeofenceCollectionOutputsSchema.fields.CreateTime),
    );
  }
  /**
   * The UpdateTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdateTime() {
    return this.readOutput(
      "UpdateTime",
      Schema.requiredKey(AWSGeofenceCollectionOutputsSchema.fields.UpdateTime),
    );
  }
  /**
   * The CollectionName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CollectionName() {
    return this.readOutput(
      "CollectionName",
      AWSGeofenceCollectionOutputsSchema.fields.CollectionName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSGeofenceCollectionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSGeofenceCollectionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSGeofenceCollectionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSGeofenceCollectionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSGeofenceCollectionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSGeofenceCollectionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSGeofenceCollectionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSGeofenceCollectionResource(fields);
}

/**
 * The AWSGeofenceCollection function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSGeofenceCollection = Effect.fn("AWSGeofenceCollection")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSGeofenceCollectionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSGeofenceCollectionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSGeofenceCollectionResourceTypeSchema,
      {
        propsSchema: AWSGeofenceCollectionPropsSchema,
        requestSchema: AWSGeofenceCollectionRequestSchema,
        outputsSchema: AWSGeofenceCollectionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSGeofenceCollectionResource =
      createAWSGeofenceCollectionDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
