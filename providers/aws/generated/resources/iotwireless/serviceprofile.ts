// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const LoRaWANServiceProfile = Schema.Struct({
  UlRate: Schema.optionalKey(Schema.Int),
  UlBucketSize: Schema.optionalKey(Schema.Int),
  UlRatePolicy: Schema.optionalKey(Schema.String),
  DlRate: Schema.optionalKey(Schema.Int),
  DlBucketSize: Schema.optionalKey(Schema.Int),
  DlRatePolicy: Schema.optionalKey(Schema.String),
  AddGwMetadata: Schema.optionalKey(Schema.Boolean),
  DevStatusReqFreq: Schema.optionalKey(Schema.Int),
  ReportDevStatusBattery: Schema.optionalKey(Schema.Boolean),
  ReportDevStatusMargin: Schema.optionalKey(Schema.Boolean),
  DrMin: Schema.optionalKey(Schema.Int),
  DrMax: Schema.optionalKey(Schema.Int),
  ChannelMask: Schema.optionalKey(Schema.String),
  PrAllowed: Schema.optionalKey(Schema.Boolean),
  HrAllowed: Schema.optionalKey(Schema.Boolean),
  RaAllowed: Schema.optionalKey(Schema.Boolean),
  NwkGeoLoc: Schema.optionalKey(Schema.Boolean),
  TargetPer: Schema.optionalKey(Schema.Int),
  MinGwDiversity: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "LoRaWANServiceProfile" });

const Tag = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  Value: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "Name of service profile" }).check(
      Schema.isMaxCodePoints(256),
    ),
  ),
  LoRaWAN: Schema.optionalKey(LoRaWANServiceProfile),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "A list of key-value pairs that contain metadata for the service profile.",
      })
      .check(Schema.isMaxLength(200), Schema.isUnique()),
  ),
});

export type AWSServiceProfileProps = typeof AWSServiceProfilePropsSchema.Type;

export const AWSServiceProfileResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iotwireless",
    resource: "serviceprofile",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["LoRaWAN"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSServiceProfilePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSServiceProfileResourceSchema,
);

export type AWSServiceProfileOutputs =
  typeof AWSServiceProfileOutputsSchema.Type;

export const AWSServiceProfileOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "Service profile Id. Returned after successful create.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Service profile Arn. Returned after successful create.",
    }),
  ),
});

export type AWSServiceProfileRequest =
  typeof AWSServiceProfileRequestSchema.Type;

export const AWSServiceProfileRequestSchema = ResourceInputProperties;

/**
 * The AWSServiceProfileResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSServiceProfileResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iotwireless"),
  resource: Schema.tag("serviceprofile"),
});

/**
 * The AWSServiceProfileResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSServiceProfileResource<
  Props = AWSServiceProfileProps,
> extends ResourceDeclaration<
  typeof AWSServiceProfileResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSServiceProfileOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSServiceProfileOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSServiceProfileOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSServiceProfileOutputsSchema.fields, name);
  }
}

/**
 * The createAWSServiceProfileDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSServiceProfileDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSServiceProfileResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSServiceProfileResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSServiceProfileResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSServiceProfileResource(fields);
}

/**
 * The AWSServiceProfile function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSServiceProfile = Effect.fn("AWSServiceProfile")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSServiceProfileProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSServiceProfilePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSServiceProfileResourceTypeSchema,
      {
        propsSchema: AWSServiceProfilePropsSchema,
        requestSchema: AWSServiceProfileRequestSchema,
        outputsSchema: AWSServiceProfileOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSServiceProfileResource =
      createAWSServiceProfileDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
