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
    "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^\\d+$", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "Tag" });

const MembershipQueryLogStatus = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "MembershipQueryLogStatus" });

const MembershipJobLogStatus = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "MembershipJobLogStatus" });

const ResultFormat = Schema.Literals(["CSV", "PARQUET"]).annotate({
  identifier: "ResultFormat",
});

const ProtectedQueryS3OutputConfiguration = Schema.Struct({
  ResultFormat: ResultFormat,
  Bucket: Schema.String.check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(63),
  ),
  KeyPrefix: Schema.optionalKey(Schema.String),
  SingleFileOutput: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "ProtectedQueryS3OutputConfiguration" });

const MembershipProtectedQueryOutputConfiguration = Schema.Struct({
  S3: ProtectedQueryS3OutputConfiguration,
}).annotate({ identifier: "MembershipProtectedQueryOutputConfiguration" });

const MembershipProtectedQueryResultConfiguration = Schema.Struct({
  OutputConfiguration: MembershipProtectedQueryOutputConfiguration,
  RoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(32),
      Schema.isMaxCodePoints(512),
    ),
  ),
}).annotate({ identifier: "MembershipProtectedQueryResultConfiguration" });

const ProtectedJobS3OutputConfigurationInput = Schema.Struct({
  Bucket: Schema.String.check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(63),
  ),
  KeyPrefix: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ProtectedJobS3OutputConfigurationInput" });

const MembershipProtectedJobOutputConfiguration = Schema.Struct({
  S3: ProtectedJobS3OutputConfigurationInput,
}).annotate({ identifier: "MembershipProtectedJobOutputConfiguration" });

const MembershipProtectedJobResultConfiguration = Schema.Struct({
  OutputConfiguration: MembershipProtectedJobOutputConfiguration,
  RoleArn: Schema.String.check(
    Schema.isMinCodePoints(32),
    Schema.isMaxCodePoints(512),
  ),
}).annotate({ identifier: "MembershipProtectedJobResultConfiguration" });

const MembershipQueryComputePaymentConfig = Schema.Struct({
  IsResponsible: Schema.Boolean,
}).annotate({ identifier: "MembershipQueryComputePaymentConfig" });

const MembershipModelTrainingPaymentConfig = Schema.Struct({
  IsResponsible: Schema.Boolean,
}).annotate({ identifier: "MembershipModelTrainingPaymentConfig" });

const MembershipModelInferencePaymentConfig = Schema.Struct({
  IsResponsible: Schema.Boolean,
}).annotate({ identifier: "MembershipModelInferencePaymentConfig" });

const MembershipSyntheticDataGenerationPaymentConfig = Schema.Struct({
  IsResponsible: Schema.Boolean,
}).annotate({ identifier: "MembershipSyntheticDataGenerationPaymentConfig" });

const MembershipMLPaymentConfig = Schema.Struct({
  ModelTraining: Schema.optionalKey(MembershipModelTrainingPaymentConfig),
  ModelInference: Schema.optionalKey(MembershipModelInferencePaymentConfig),
  SyntheticDataGeneration: Schema.optionalKey(
    MembershipSyntheticDataGenerationPaymentConfig,
  ),
}).annotate({ identifier: "MembershipMLPaymentConfig" });

const MembershipJobComputePaymentConfig = Schema.Struct({
  IsResponsible: Schema.Boolean,
}).annotate({ identifier: "MembershipJobComputePaymentConfig" });

const MembershipPaymentConfiguration = Schema.Struct({
  QueryCompute: MembershipQueryComputePaymentConfig,
  MachineLearning: Schema.optionalKey(MembershipMLPaymentConfig),
  JobCompute: Schema.optionalKey(MembershipJobComputePaymentConfig),
}).annotate({ identifier: "MembershipPaymentConfiguration" });

const ResourceInputProperties = Schema.Struct({
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "An arbitrary set of tags (key-value pairs) for this cleanrooms membership.",
      })
      .check(Schema.isUnique()),
  ),
  CollaborationIdentifier: Schema.String.check(
    Schema.isMinCodePoints(36),
    Schema.isMaxCodePoints(36),
    resourcePattern_1,
  ),
  QueryLogStatus: MembershipQueryLogStatus,
  JobLogStatus: Schema.optionalKey(MembershipJobLogStatus),
  DefaultResultConfiguration: Schema.optionalKey(
    MembershipProtectedQueryResultConfiguration,
  ),
  DefaultJobResultConfiguration: Schema.optionalKey(
    MembershipProtectedJobResultConfiguration,
  ),
  PaymentConfiguration: Schema.optionalKey(MembershipPaymentConfiguration),
  IsMetricsEnabled: Schema.optionalKey(Schema.Boolean),
});

export type AWSMembershipProps = typeof AWSMembershipPropsSchema.Type;

export const AWSMembershipResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "cleanrooms",
  resource: "membership",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["CollaborationIdentifier"]],
  },
  primaryIdentifier: ["/properties/MembershipIdentifier"],
});

export const AWSMembershipPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSMembershipResourceSchema,
);

export type AWSMembershipOutputs = typeof AWSMembershipOutputsSchema.Type;

export const AWSMembershipOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(100))),
  CollaborationArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(100)),
  ),
  CollaborationCreatorAccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(12),
      resourcePattern_2,
    ),
  ),
  MembershipIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36),
      Schema.isMaxCodePoints(36),
      resourcePattern_1,
    ),
  ),
});

export type AWSMembershipRequest = typeof AWSMembershipRequestSchema.Type;

export const AWSMembershipRequestSchema = ResourceInputProperties;

/**
 * The AWSMembershipResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMembershipResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cleanrooms"),
  resource: Schema.tag("membership"),
});

/**
 * The AWSMembershipResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMembershipResource<
  Props = AWSMembershipProps,
> extends ResourceDeclaration<
  typeof AWSMembershipResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSMembershipOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CollaborationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CollaborationArn() {
    return this.readOutput(
      "CollaborationArn",
      Schema.requiredKey(AWSMembershipOutputsSchema.fields.CollaborationArn),
    );
  }
  /**
   * The CollaborationCreatorAccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CollaborationCreatorAccountId() {
    return this.readOutput(
      "CollaborationCreatorAccountId",
      Schema.requiredKey(
        AWSMembershipOutputsSchema.fields.CollaborationCreatorAccountId,
      ),
    );
  }
  /**
   * The MembershipIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MembershipIdentifier() {
    return this.readOutput(
      "MembershipIdentifier",
      Schema.requiredKey(
        AWSMembershipOutputsSchema.fields.MembershipIdentifier,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSMembershipOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSMembershipOutputsSchema.fields, name);
  }
}

/**
 * The createAWSMembershipDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMembershipDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSMembershipResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMembershipResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMembershipResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMembershipResource(fields);
}

/**
 * The AWSMembership function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMembership = Effect.fn("AWSMembership")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSMembershipProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSMembershipPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSMembershipResourceTypeSchema,
    {
      propsSchema: AWSMembershipPropsSchema,
      requestSchema: AWSMembershipRequestSchema,
      outputsSchema: AWSMembershipOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSMembershipResource = createAWSMembershipDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
