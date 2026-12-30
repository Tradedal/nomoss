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
    "^(?!\\s*$)[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDBFF-\\uDC00\\uDFFF\\t]*$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^\\d+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?!\\s*$)[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDBFF-\\uDC00\\uDFFF\\t\\r\\n]*$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "Tag" });

const Name = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(100),
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^(?!\\s*$)[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDBFF-\\uDC00\\uDFFF\\t]*$",
    identifier: "Name",
  }),
);

const MemberAbility = Schema.Literals([
  "CAN_QUERY",
  "CAN_RUN_JOB",
  "CAN_RECEIVE_RESULTS",
]).annotate({ identifier: "MemberAbility" });

const MemberAbilities = Schema.Array(MemberAbility).check(
  Schema.isUnique().annotate({
    expected: "an array with unique items",
    identifier: "MemberAbilities",
  }),
);

const CustomMLMemberAbility = Schema.Literals([
  "CAN_RECEIVE_MODEL_OUTPUT",
  "CAN_RECEIVE_INFERENCE_OUTPUT",
]).annotate({ identifier: "CustomMLMemberAbility" });

const CustomMLMemberAbilities = Schema.Array(CustomMLMemberAbility).check(
  Schema.isUnique().annotate({
    expected: "an array with unique items",
    identifier: "CustomMLMemberAbilities",
  }),
);

const MLMemberAbilities = Schema.Struct({
  CustomMLMemberAbilities: CustomMLMemberAbilities,
}).annotate({ identifier: "MLMemberAbilities" });

const DataEncryptionMetadata = Schema.Struct({
  AllowCleartext: Schema.Boolean,
  AllowDuplicates: Schema.Boolean,
  AllowJoinsOnColumnsWithDifferentNames: Schema.Boolean,
  PreserveNulls: Schema.Boolean,
}).annotate({ identifier: "DataEncryptionMetadata" });

const JobComputePaymentConfig = Schema.Struct({
  IsResponsible: Schema.Boolean,
}).annotate({ identifier: "JobComputePaymentConfig" });

const QueryComputePaymentConfig = Schema.Struct({
  IsResponsible: Schema.Boolean,
}).annotate({ identifier: "QueryComputePaymentConfig" });

const ModelTrainingPaymentConfig = Schema.Struct({
  IsResponsible: Schema.Boolean,
}).annotate({ identifier: "ModelTrainingPaymentConfig" });

const ModelInferencePaymentConfig = Schema.Struct({
  IsResponsible: Schema.Boolean,
}).annotate({ identifier: "ModelInferencePaymentConfig" });

const SyntheticDataGenerationPaymentConfig = Schema.Struct({
  IsResponsible: Schema.Boolean,
}).annotate({ identifier: "SyntheticDataGenerationPaymentConfig" });

const MLPaymentConfig = Schema.Struct({
  ModelTraining: Schema.optionalKey(ModelTrainingPaymentConfig),
  ModelInference: Schema.optionalKey(ModelInferencePaymentConfig),
  SyntheticDataGeneration: Schema.optionalKey(
    SyntheticDataGenerationPaymentConfig,
  ),
}).annotate({ identifier: "MLPaymentConfig" });

const PaymentConfiguration = Schema.Struct({
  JobCompute: Schema.optionalKey(JobComputePaymentConfig),
  QueryCompute: QueryComputePaymentConfig,
  MachineLearning: Schema.optionalKey(MLPaymentConfig),
}).annotate({ identifier: "PaymentConfiguration" });

const MemberSpecification = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isMinCodePoints(12),
    Schema.isMaxCodePoints(12),
    resourcePattern_2,
  ),
  MemberAbilities: Schema.optionalKey(MemberAbilities),
  MLMemberAbilities: Schema.optionalKey(MLMemberAbilities),
  DisplayName: Name,
  PaymentConfiguration: Schema.optionalKey(PaymentConfiguration),
}).annotate({ identifier: "MemberSpecification" });

const CollaborationJobLogStatus = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "CollaborationJobLogStatus" });

const CollaborationQueryLogStatus = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "CollaborationQueryLogStatus" });

const AnalyticsEngine = Schema.Literals(["CLEAN_ROOMS_SQL", "SPARK"]).annotate({
  identifier: "AnalyticsEngine",
});

const AutoApprovedChangeType = Schema.Literals([
  "ADD_MEMBER",
  "GRANT_RECEIVE_RESULTS_ABILITY",
  "REVOKE_RECEIVE_RESULTS_ABILITY",
]).annotate({ identifier: "AutoApprovedChangeType" });

const AutoApprovedChangeTypeList = Schema.Array(AutoApprovedChangeType).check(
  Schema.isUnique().annotate({
    expected: "an array with unique items",
    identifier: "AutoApprovedChangeTypeList",
  }),
);

const SupportedS3Region = Schema.Literals([
  "us-west-1",
  "us-west-2",
  "us-east-1",
  "us-east-2",
  "af-south-1",
  "ap-east-1",
  "ap-east-2",
  "ap-south-2",
  "ap-southeast-1",
  "ap-southeast-2",
  "ap-southeast-3",
  "ap-southeast-5",
  "ap-southeast-4",
  "ap-southeast-7",
  "ap-south-1",
  "ap-northeast-3",
  "ap-northeast-1",
  "ap-northeast-2",
  "ca-central-1",
  "ca-west-1",
  "eu-south-1",
  "eu-west-3",
  "eu-south-2",
  "eu-central-2",
  "eu-central-1",
  "eu-north-1",
  "eu-west-1",
  "eu-west-2",
  "me-south-1",
  "me-central-1",
  "il-central-1",
  "sa-east-1",
  "mx-central-1",
]).annotate({ identifier: "SupportedS3Region" });

const AllowedResultRegions = Schema.Array(SupportedS3Region).check(
  Schema.isUnique().annotate({
    expected: "an array with unique items",
    identifier: "AllowedResultRegions",
  }),
);

const ResourceInputProperties = Schema.Struct({
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "An arbitrary set of tags (key-value pairs) for this cleanrooms collaboration.",
      })
      .check(Schema.isUnique()),
  ),
  CreatorDisplayName: Name,
  CreatorMemberAbilities: Schema.optionalKey(MemberAbilities),
  CreatorMLMemberAbilities: Schema.optionalKey(MLMemberAbilities),
  DataEncryptionMetadata: Schema.optionalKey(DataEncryptionMetadata),
  Description: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_3,
  ),
  Members: Schema.optionalKey(
    Schema.Array(MemberSpecification).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(9),
    ),
  ),
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_1,
  ),
  JobLogStatus: Schema.optionalKey(CollaborationJobLogStatus),
  QueryLogStatus: CollaborationQueryLogStatus,
  AnalyticsEngine: Schema.optionalKey(AnalyticsEngine),
  CreatorPaymentConfiguration: Schema.optionalKey(PaymentConfiguration),
  AutoApprovedChangeTypes: Schema.optionalKey(AutoApprovedChangeTypeList),
  AllowedResultRegions: Schema.optionalKey(AllowedResultRegions),
  IsMetricsEnabled: Schema.optionalKey(Schema.Boolean),
});

export type AWSCollaborationProps = typeof AWSCollaborationPropsSchema.Type;

export const AWSCollaborationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cleanrooms",
    resource: "collaboration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["CreatorDisplayName"],
        ["CreatorMemberAbilities"],
        ["CreatorMLMemberAbilities"],
        ["DataEncryptionMetadata"],
        ["JobLogStatus"],
        ["QueryLogStatus"],
        ["Members"],
        ["CreatorPaymentConfiguration"],
        ["AutoApprovedChangeTypes"],
        ["AllowedResultRegions"],
      ],
    },
    primaryIdentifier: ["/properties/CollaborationIdentifier"],
  });

export const AWSCollaborationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCollaborationResourceSchema,
);

export type AWSCollaborationOutputs = typeof AWSCollaborationOutputsSchema.Type;

export const AWSCollaborationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(100))),
  CollaborationIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36),
      Schema.isMaxCodePoints(36),
      resourcePattern_4,
    ),
  ),
});

export type AWSCollaborationRequest = typeof AWSCollaborationRequestSchema.Type;

export const AWSCollaborationRequestSchema = ResourceInputProperties;

/**
 * The AWSCollaborationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCollaborationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cleanrooms"),
  resource: Schema.tag("collaboration"),
});

/**
 * The AWSCollaborationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCollaborationResource<
  Props = AWSCollaborationProps,
> extends ResourceDeclaration<
  typeof AWSCollaborationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSCollaborationOutputsSchema.fields.Arn),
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
        AWSCollaborationOutputsSchema.fields.CollaborationIdentifier,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCollaborationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSCollaborationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCollaborationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCollaborationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCollaborationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCollaborationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCollaborationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCollaborationResource(fields);
}

/**
 * The AWSCollaboration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCollaboration = Effect.fn("AWSCollaboration")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSCollaborationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSCollaborationPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSCollaborationResourceTypeSchema,
      {
        propsSchema: AWSCollaborationPropsSchema,
        requestSchema: AWSCollaborationRequestSchema,
        outputsSchema: AWSCollaborationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSCollaborationResource =
      createAWSCollaborationDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
