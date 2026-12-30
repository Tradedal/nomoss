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
  new globalThis.RegExp("^\\$\\{[a-z][a-z0-9_]*\\}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-z][a-z0-9_]{0,63}$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9 _\\-#$*!@]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^arn:aws(-cn|-us-gov)?:[a-zA-Z0-9-:/_\\.]+$", "u"),
);

const AnomalyDetectionComputationModelConfiguration = Schema.Struct({
  InputProperties: Schema.String.annotate({
    description: "Input properties for anomaly detection.",
  }).check(
    Schema.isMinCodePoints(4),
    Schema.isMaxCodePoints(67),
    resourcePattern_1,
  ),
  ResultProperty: Schema.String.annotate({
    description: "Result property for anomaly detection.",
  }).check(
    Schema.isMinCodePoints(4),
    Schema.isMaxCodePoints(67),
    resourcePattern_1,
  ),
}).annotate({ identifier: "AnomalyDetectionComputationModelConfiguration" });

const ComputationModelConfiguration = Schema.Struct({
  AnomalyDetection: Schema.optionalKey(
    AnomalyDetectionComputationModelConfiguration,
  ),
}).annotate({ identifier: "ComputationModelConfiguration" });

const AssetModelPropertyBindingValue = Schema.Struct({
  AssetModelId: Schema.String.annotate({
    description: "The ID of the asset model.",
  }).check(
    Schema.isMinCodePoints(36),
    Schema.isMaxCodePoints(36),
    resourcePattern_2,
  ),
  PropertyId: Schema.String.annotate({
    description: "The ID of the asset model property.",
  }).check(
    Schema.isMinCodePoints(36),
    Schema.isMaxCodePoints(36),
    resourcePattern_2,
  ),
}).annotate({ identifier: "AssetModelPropertyBindingValue" });

const AssetPropertyBindingValue = Schema.Struct({
  AssetId: Schema.String.annotate({
    description: "The ID of the asset.",
  }).check(
    Schema.isMinCodePoints(36),
    Schema.isMaxCodePoints(36),
    resourcePattern_2,
  ),
  PropertyId: Schema.String.annotate({
    description: "The ID of the asset property.",
  }).check(
    Schema.isMinCodePoints(36),
    Schema.isMaxCodePoints(36),
    resourcePattern_2,
  ),
}).annotate({ identifier: "AssetPropertyBindingValue" });

const ComputationModelDataBindingValue = Schema.Struct({
  AssetModelProperty: Schema.optionalKey(AssetModelPropertyBindingValue),
  AssetProperty: Schema.optionalKey(AssetPropertyBindingValue),
  List: Schema.optionalKey(
    Schema.Array(
      Schema.suspend(
        (): Schema.Codec<ComputationModelDataBindingValue> =>
          ComputationModelDataBindingValue,
      ),
    ).annotate({
      description: "Defines a list of computation model binding values.",
    }),
  ),
}).annotate({ identifier: "ComputationModelDataBindingValue" });

const ComputationModelDataBinding = Schema.Record(
  Schema.String.check(resourcePattern_3),
  ComputationModelDataBindingValue,
).annotate({ identifier: "ComputationModelDataBinding" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  ComputationModelName: Schema.String.annotate({
    description: "The name of the computation model.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_4,
  ),
  ComputationModelDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description about the computation model.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_4,
    ),
  ),
  ComputationModelConfiguration: ComputationModelConfiguration,
  ComputationModelDataBinding: ComputationModelDataBinding,
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSComputationModelProps =
  typeof AWSComputationModelPropsSchema.Type;

export const AWSComputationModelResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iotsitewise",
    resource: "computationmodel",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/ComputationModelId"],
  });

export const AWSComputationModelPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSComputationModelResourceSchema,
);

export type AWSComputationModelOutputs =
  typeof AWSComputationModelOutputsSchema.Type;

export const AWSComputationModelOutputsSchema = Schema.Struct({
  ComputationModelArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the computation model.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1600),
      resourcePattern_5,
    ),
  ),
  ComputationModelId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the computation model.",
    }).check(
      Schema.isMinCodePoints(36),
      Schema.isMaxCodePoints(36),
      resourcePattern_2,
    ),
  ),
});

export type AWSComputationModelRequest =
  typeof AWSComputationModelRequestSchema.Type;

export const AWSComputationModelRequestSchema = ResourceInputProperties;

/**
 * The AWSComputationModelResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSComputationModelResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iotsitewise"),
  resource: Schema.tag("computationmodel"),
});

/**
 * The AWSComputationModelResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSComputationModelResource<
  Props = AWSComputationModelProps,
> extends ResourceDeclaration<
  typeof AWSComputationModelResourceTypeSchema.Type,
  Props
> {
  /**
   * The ComputationModelArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ComputationModelArn() {
    return this.readOutput(
      "ComputationModelArn",
      Schema.requiredKey(
        AWSComputationModelOutputsSchema.fields.ComputationModelArn,
      ),
    );
  }
  /**
   * The ComputationModelId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ComputationModelId() {
    return this.readOutput(
      "ComputationModelId",
      Schema.requiredKey(
        AWSComputationModelOutputsSchema.fields.ComputationModelId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSComputationModelOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSComputationModelOutputsSchema.fields, name);
  }
}

/**
 * The createAWSComputationModelDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSComputationModelDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSComputationModelResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSComputationModelResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSComputationModelResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSComputationModelResource(fields);
}

/**
 * The AWSComputationModel function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSComputationModel = Effect.fn("AWSComputationModel")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSComputationModelProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSComputationModelPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSComputationModelResourceTypeSchema,
      {
        propsSchema: AWSComputationModelPropsSchema,
        requestSchema: AWSComputationModelRequestSchema,
        outputsSchema: AWSComputationModelOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSComputationModelResource =
      createAWSComputationModelDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);

type AnomalyDetectionComputationModelConfiguration = {
  readonly InputProperties: string;
  readonly ResultProperty: string;
};

type ComputationModelConfiguration = {
  readonly AnomalyDetection?: AnomalyDetectionComputationModelConfiguration;
};

type AssetModelPropertyBindingValue = {
  readonly AssetModelId: string;
  readonly PropertyId: string;
};

type AssetPropertyBindingValue = {
  readonly AssetId: string;
  readonly PropertyId: string;
};

type ComputationModelDataBindingValue = {
  readonly AssetModelProperty?: AssetModelPropertyBindingValue;
  readonly AssetProperty?: AssetPropertyBindingValue;
  readonly List?: globalThis.ReadonlyArray<ComputationModelDataBindingValue>;
};

type ComputationModelDataBinding = {
  readonly [x: string]: ComputationModelDataBindingValue;
};

type Tag = {
  readonly Key: string;
  readonly Value: string;
};

type ResourceInputProperties = {
  readonly ComputationModelName: string;
  readonly ComputationModelDescription?: string;
  readonly ComputationModelConfiguration: ComputationModelConfiguration;
  readonly ComputationModelDataBinding: ComputationModelDataBinding;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};
