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

const RoleArn = Schema.String.annotate({
  description: "The Investigation Role's ARN.",
}).check(
  Schema.isMinCodePoints(20),
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "RoleArn",
  }),
);

const StringWithPatternAndLengthLimits = Schema.String.annotate({
  description: "User friendly name for resources.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(512).annotate({
    expected: "a string with at most 512 code points",
    identifier: "StringWithPatternAndLengthLimits",
  }),
);

const EncryptionConfigMap = Schema.Struct({
  EncryptionConfigurationType: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
}).annotate({ identifier: "EncryptionConfigMap" });

const ChatbotNotificationChannel = Schema.Struct({
  SNSTopicArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
    ),
  ),
  ChatConfigurationArns: Schema.optionalKey(
    Schema.Array(Schema.String).check(Schema.isUnique()),
  ),
}).annotate({ identifier: "ChatbotNotificationChannel" });

const CrossAccountConfiguration = Schema.Struct({
  SourceRoleArn: Schema.optionalKey(RoleArn),
}).annotate({ identifier: "CrossAccountConfiguration" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  RoleArn: Schema.optionalKey(RoleArn),
  Name: StringWithPatternAndLengthLimits,
  RetentionInDays: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The number of days to retain the investigation group",
    }).check(Schema.isInt()),
  ),
  EncryptionConfig: Schema.optionalKey(EncryptionConfigMap),
  InvestigationGroupPolicy: Schema.optionalKey(
    Schema.String.annotate({ description: "Investigation Group policy" }),
  ),
  IsCloudTrailEventHistoryEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Flag to enable cloud trail history",
    }),
  ),
  TagKeyBoundaries: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(200)),
    ).check(Schema.isUnique()),
  ),
  ChatbotNotificationChannels: Schema.optionalKey(
    Schema.Array(ChatbotNotificationChannel)
      .annotate({
        description:
          "An array of key-value pairs of notification channels to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
  CrossAccountConfigurations: Schema.optionalKey(
    Schema.Array(CrossAccountConfiguration)
      .annotate({ description: "An array of cross account configurations." })
      .check(Schema.isUnique()),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

const Timestamp = Schema.String.annotate({
  description: "The timestamp value.",
  identifier: "Timestamp",
});

const InvestigationGroupArn = Schema.String.annotate({
  description: "The Investigation Group's ARN.",
}).check(
  Schema.isMinCodePoints(20),
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "InvestigationGroupArn",
  }),
);

export type AWSInvestigationGroupProps =
  typeof AWSInvestigationGroupPropsSchema.Type;

export const AWSInvestigationGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "aiops",
    resource: "investigationgroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["RetentionInDays"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSInvestigationGroupPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSInvestigationGroupResourceSchema,
);

export type AWSInvestigationGroupOutputs =
  typeof AWSInvestigationGroupOutputsSchema.Type;

export const AWSInvestigationGroupOutputsSchema = Schema.Struct({
  CreatedBy: Schema.optionalKey(StringWithPatternAndLengthLimits),
  CreatedAt: Schema.optionalKey(Timestamp),
  LastModifiedBy: Schema.optionalKey(StringWithPatternAndLengthLimits),
  LastModifiedAt: Schema.optionalKey(StringWithPatternAndLengthLimits),
  Arn: Schema.optionalKey(InvestigationGroupArn),
});

export type AWSInvestigationGroupRequest =
  typeof AWSInvestigationGroupRequestSchema.Type;

export const AWSInvestigationGroupRequestSchema = ResourceInputProperties;

/**
 * The AWSInvestigationGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSInvestigationGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("aiops"),
  resource: Schema.tag("investigationgroup"),
});

/**
 * The AWSInvestigationGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSInvestigationGroupResource<
  Props = AWSInvestigationGroupProps,
> extends ResourceDeclaration<
  typeof AWSInvestigationGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreatedBy getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedBy() {
    return this.readOutput(
      "CreatedBy",
      Schema.requiredKey(AWSInvestigationGroupOutputsSchema.fields.CreatedBy),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSInvestigationGroupOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The LastModifiedBy getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedBy() {
    return this.readOutput(
      "LastModifiedBy",
      Schema.requiredKey(
        AWSInvestigationGroupOutputsSchema.fields.LastModifiedBy,
      ),
    );
  }
  /**
   * The LastModifiedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedAt() {
    return this.readOutput(
      "LastModifiedAt",
      Schema.requiredKey(
        AWSInvestigationGroupOutputsSchema.fields.LastModifiedAt,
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
      Schema.requiredKey(AWSInvestigationGroupOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSInvestigationGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSInvestigationGroupOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSInvestigationGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSInvestigationGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSInvestigationGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSInvestigationGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSInvestigationGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSInvestigationGroupResource(fields);
}

/**
 * The AWSInvestigationGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSInvestigationGroup = Effect.fn("AWSInvestigationGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSInvestigationGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSInvestigationGroupPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSInvestigationGroupResourceTypeSchema,
      {
        propsSchema: AWSInvestigationGroupPropsSchema,
        requestSchema: AWSInvestigationGroupRequestSchema,
        outputsSchema: AWSInvestigationGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSInvestigationGroupResource =
      createAWSInvestigationGroupDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
