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
  new globalThis.RegExp(
    "^[a-zA-Z0-9_#=@\\/;,\\- \\^\\$\\?\\[\\]\\{\\}\\|\\\\\\*\\+\\.\\(\\)]+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]{12}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z]*:cleanrooms-ml:[-a-z0-9]+:[0-9]{12}:configured-model-algorithm\\/[-a-zA-Z0-9_/.]+$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?!\\s*$)[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDBFF-\\uDC00\\uDFFF\\t]*$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDBFF-\\uDC00\\uDFFF\\t\\r\\n]*$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z]*:cleanrooms-ml:[-a-z0-9]+:[0-9]{12}:membership\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\\/configured-model-algorithm-association\\/[-a-zA-Z0-9_/.]+$",
    "u",
  ),
);

const LogType = Schema.Literals(["ALL", "ERROR_SUMMARY"]).annotate({
  identifier: "LogType",
});

const EntityType = Schema.Literals([
  "ALL_PERSONALLY_IDENTIFIABLE_INFORMATION",
  "NUMBERS",
  "CUSTOM",
]).annotate({ identifier: "EntityType" });

const CustomEntityConfig = Schema.Struct({
  CustomDataIdentifiers: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(200),
      resourcePattern_1,
    ),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(10), Schema.isUnique()),
}).annotate({ identifier: "CustomEntityConfig" });

const LogRedactionConfiguration = Schema.Struct({
  EntitiesToRedact: Schema.Array(EntityType).check(
    Schema.isMinLength(1),
    Schema.isUnique(),
  ),
  CustomEntityConfig: Schema.optionalKey(CustomEntityConfig),
}).annotate({ identifier: "LogRedactionConfiguration" });

const LogsConfigurationPolicy = Schema.Struct({
  AllowedAccountIds: Schema.Array(Schema.String.check(resourcePattern_2)),
  FilterPattern: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024)),
  ),
  LogType: Schema.optionalKey(LogType),
  LogRedactionConfiguration: Schema.optionalKey(LogRedactionConfiguration),
}).annotate({ identifier: "LogsConfigurationPolicy" });

const NoiseLevelType = Schema.Literals([
  "HIGH",
  "MEDIUM",
  "LOW",
  "NONE",
]).annotate({ identifier: "NoiseLevelType" });

const MetricsConfigurationPolicy = Schema.Struct({
  NoiseLevel: NoiseLevelType,
}).annotate({ identifier: "MetricsConfigurationPolicy" });

const TrainedModelArtifactMaxSizeUnitType = Schema.Literal("GB").annotate({
  identifier: "TrainedModelArtifactMaxSizeUnitType",
});

const TrainedModelArtifactMaxSize = Schema.Struct({
  Unit: TrainedModelArtifactMaxSizeUnitType,
  Value: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(0.01),
    Schema.isLessThanOrEqualTo(10),
  ),
}).annotate({ identifier: "TrainedModelArtifactMaxSize" });

const TrainedModelsConfigurationPolicy = Schema.Struct({
  ContainerLogs: Schema.optionalKey(
    Schema.Array(LogsConfigurationPolicy).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(5),
      Schema.isUnique(),
    ),
  ),
  ContainerMetrics: Schema.optionalKey(MetricsConfigurationPolicy),
  MaxArtifactSize: Schema.optionalKey(TrainedModelArtifactMaxSize),
}).annotate({ identifier: "TrainedModelsConfigurationPolicy" });

const TrainedModelExportsMaxSizeUnitType = Schema.Literal("GB").annotate({
  identifier: "TrainedModelExportsMaxSizeUnitType",
});

const TrainedModelExportsMaxSize = Schema.Struct({
  Unit: TrainedModelExportsMaxSizeUnitType,
  Value: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(0.01),
    Schema.isLessThanOrEqualTo(10),
  ),
}).annotate({ identifier: "TrainedModelExportsMaxSize" });

const TrainedModelExportFileType = Schema.Literals([
  "MODEL",
  "OUTPUT",
]).annotate({ identifier: "TrainedModelExportFileType" });

const TrainedModelExportsConfigurationPolicy = Schema.Struct({
  MaxSize: TrainedModelExportsMaxSize,
  FilesToExport: Schema.Array(TrainedModelExportFileType).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(2),
    Schema.isUnique(),
  ),
}).annotate({ identifier: "TrainedModelExportsConfigurationPolicy" });

const TrainedModelInferenceMaxOutputSizeUnitType = Schema.Literal(
  "GB",
).annotate({ identifier: "TrainedModelInferenceMaxOutputSizeUnitType" });

const TrainedModelInferenceMaxOutputSize = Schema.Struct({
  Unit: TrainedModelInferenceMaxOutputSizeUnitType,
  Value: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(0.01),
    Schema.isLessThanOrEqualTo(50),
  ),
}).annotate({ identifier: "TrainedModelInferenceMaxOutputSize" });

const TrainedModelInferenceJobsConfigurationPolicy = Schema.Struct({
  ContainerLogs: Schema.optionalKey(
    Schema.Array(LogsConfigurationPolicy).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(5),
      Schema.isUnique(),
    ),
  ),
  MaxOutputSize: Schema.optionalKey(TrainedModelInferenceMaxOutputSize),
}).annotate({ identifier: "TrainedModelInferenceJobsConfigurationPolicy" });

const PrivacyConfigurationPolicies = Schema.Struct({
  TrainedModels: Schema.optionalKey(TrainedModelsConfigurationPolicy),
  TrainedModelExports: Schema.optionalKey(
    TrainedModelExportsConfigurationPolicy,
  ),
  TrainedModelInferenceJobs: Schema.optionalKey(
    TrainedModelInferenceJobsConfigurationPolicy,
  ),
}).annotate({ identifier: "PrivacyConfigurationPolicies" });

const PrivacyConfiguration = Schema.Struct({
  Policies: PrivacyConfigurationPolicies,
}).annotate({ identifier: "PrivacyConfiguration" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  MembershipIdentifier: Schema.String.check(
    Schema.isMinCodePoints(36),
    Schema.isMaxCodePoints(36),
    resourcePattern_3,
  ),
  ConfiguredModelAlgorithmArn: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_4,
  ),
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_5,
  ),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(255), resourcePattern_6),
  ),
  PrivacyConfiguration: Schema.optionalKey(PrivacyConfiguration),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "An arbitrary set of tags (key-value pairs) for this cleanrooms-ml configured model algorithm association.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSConfiguredModelAlgorithmAssociationProps =
  typeof AWSConfiguredModelAlgorithmAssociationPropsSchema.Type;

export const AWSConfiguredModelAlgorithmAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cleanroomsml",
    resource: "configuredmodelalgorithmassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["MembershipIdentifier"],
        ["ConfiguredModelAlgorithmArn"],
        ["Name"],
        ["Description"],
        ["PrivacyConfiguration"],
      ],
    },
    primaryIdentifier: ["/properties/ConfiguredModelAlgorithmAssociationArn"],
  });

export const AWSConfiguredModelAlgorithmAssociationPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSConfiguredModelAlgorithmAssociationResourceSchema,
  );

export type AWSConfiguredModelAlgorithmAssociationOutputs =
  typeof AWSConfiguredModelAlgorithmAssociationOutputsSchema.Type;

export const AWSConfiguredModelAlgorithmAssociationOutputsSchema =
  Schema.Struct({
    ConfiguredModelAlgorithmAssociationArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
        resourcePattern_7,
      ),
    ),
    CollaborationIdentifier: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(36),
        Schema.isMaxCodePoints(36),
        resourcePattern_3,
      ),
    ),
  });

export type AWSConfiguredModelAlgorithmAssociationRequest =
  typeof AWSConfiguredModelAlgorithmAssociationRequestSchema.Type;

export const AWSConfiguredModelAlgorithmAssociationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSConfiguredModelAlgorithmAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConfiguredModelAlgorithmAssociationResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("cleanroomsml"),
    resource: Schema.tag("configuredmodelalgorithmassociation"),
  });

/**
 * The AWSConfiguredModelAlgorithmAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConfiguredModelAlgorithmAssociationResource<
  Props = AWSConfiguredModelAlgorithmAssociationProps,
> extends ResourceDeclaration<
  typeof AWSConfiguredModelAlgorithmAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The ConfiguredModelAlgorithmAssociationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConfiguredModelAlgorithmAssociationArn() {
    return this.readOutput(
      "ConfiguredModelAlgorithmAssociationArn",
      Schema.requiredKey(
        AWSConfiguredModelAlgorithmAssociationOutputsSchema.fields
          .ConfiguredModelAlgorithmAssociationArn,
      ),
    );
  }
  /**
   * The CollaborationIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CollaborationIdentifier() {
    return this.readOutput(
      "CollaborationIdentifier",
      Schema.requiredKey(
        AWSConfiguredModelAlgorithmAssociationOutputsSchema.fields
          .CollaborationIdentifier,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSConfiguredModelAlgorithmAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSConfiguredModelAlgorithmAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSConfiguredModelAlgorithmAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConfiguredModelAlgorithmAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSConfiguredModelAlgorithmAssociationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConfiguredModelAlgorithmAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConfiguredModelAlgorithmAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConfiguredModelAlgorithmAssociationResource(fields);
}

/**
 * The AWSConfiguredModelAlgorithmAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConfiguredModelAlgorithmAssociation = Effect.fn(
  "AWSConfiguredModelAlgorithmAssociation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSConfiguredModelAlgorithmAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSConfiguredModelAlgorithmAssociationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSConfiguredModelAlgorithmAssociationResourceTypeSchema,
    {
      propsSchema: AWSConfiguredModelAlgorithmAssociationPropsSchema,
      requestSchema: AWSConfiguredModelAlgorithmAssociationRequestSchema,
      outputsSchema: AWSConfiguredModelAlgorithmAssociationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSConfiguredModelAlgorithmAssociationResource =
    createAWSConfiguredModelAlgorithmAssociationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
