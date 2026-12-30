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

const PositionFiltering = Schema.Literals([
  "TimeBased",
  "DistanceBased",
  "AccuracyBased",
]).annotate({ identifier: "PositionFiltering" });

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
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1000)),
  ),
  EventBridgeEnabled: Schema.optionalKey(Schema.Boolean),
  KmsKeyEnableGeospatialQueries: Schema.optionalKey(Schema.Boolean),
  KmsKeyId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  PositionFiltering: Schema.optionalKey(PositionFiltering),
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
  TrackerName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_3,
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

export type AWSTrackerProps = typeof AWSTrackerPropsSchema.Type;

export const AWSTrackerResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "location",
  resource: "tracker",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["KmsKeyId"], ["TrackerName"]],
  },
  primaryIdentifier: ["/properties/TrackerName"],
});

export const AWSTrackerPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTrackerResourceSchema,
);

export type AWSTrackerOutputs = typeof AWSTrackerOutputsSchema.Type;

export const AWSTrackerOutputsSchema = Schema.Struct({
  CreateTime: Schema.optionalKey(Iso8601UTC),
  Arn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1600), resourcePattern_5),
  ),
  TrackerArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1600), resourcePattern_5),
  ),
  UpdateTime: Schema.optionalKey(Iso8601UTC),
  TrackerName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_3,
  ),
});

export type AWSTrackerRequest = typeof AWSTrackerRequestSchema.Type;

export const AWSTrackerRequestSchema = ResourceInputProperties;

/**
 * The AWSTrackerResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTrackerResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("location"),
  resource: Schema.tag("tracker"),
});

/**
 * The AWSTrackerResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTrackerResource<
  Props = AWSTrackerProps,
> extends ResourceDeclaration<typeof AWSTrackerResourceTypeSchema.Type, Props> {
  /**
   * The CreateTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreateTime() {
    return this.readOutput(
      "CreateTime",
      Schema.requiredKey(AWSTrackerOutputsSchema.fields.CreateTime),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSTrackerOutputsSchema.fields.Arn),
    );
  }
  /**
   * The TrackerArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TrackerArn() {
    return this.readOutput(
      "TrackerArn",
      Schema.requiredKey(AWSTrackerOutputsSchema.fields.TrackerArn),
    );
  }
  /**
   * The UpdateTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdateTime() {
    return this.readOutput(
      "UpdateTime",
      Schema.requiredKey(AWSTrackerOutputsSchema.fields.UpdateTime),
    );
  }
  /**
   * The TrackerName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TrackerName() {
    return this.readOutput(
      "TrackerName",
      AWSTrackerOutputsSchema.fields.TrackerName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTrackerOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSTrackerOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTrackerDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTrackerDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTrackerResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTrackerResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTrackerResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTrackerResource(fields);
}

/**
 * The AWSTracker function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTracker = Effect.fn("AWSTracker")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTrackerProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSTrackerPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTrackerResourceTypeSchema,
    {
      propsSchema: AWSTrackerPropsSchema,
      requestSchema: AWSTrackerRequestSchema,
      outputsSchema: AWSTrackerOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTrackerResource = createAWSTrackerDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
