// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const ResourceInputAlternatives = Schema.Literals(["STANDARD", "EXPRESS"]);

const ResourceInputAlternatives_1 = Schema.Literals([
  "ALL",
  "ERROR",
  "FATAL",
  "OFF",
]);

const CloudWatchLogsLogGroup = Schema.Struct({
  LogGroupArn: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
    ]),
  ),
}).annotate({ identifier: "CloudWatchLogsLogGroup" });

const LogDestination = Schema.Struct({
  CloudWatchLogsLogGroup: Schema.optionalKey(CloudWatchLogsLogGroup),
}).annotate({ identifier: "LogDestination" });

const LoggingConfiguration = Schema.Struct({
  Level: Schema.optionalKey(ResourceInputAlternatives_1),
  IncludeExecutionData: Schema.optionalKey(Schema.Boolean),
  Destinations: Schema.optionalKey(
    Schema.Array(LogDestination).check(Schema.isMinLength(1)),
  ),
}).annotate({ identifier: "LoggingConfiguration" });

const TracingConfiguration = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "TracingConfiguration" });

const EncryptionConfiguration = Schema.Struct({
  KmsKeyId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  KmsDataKeyReusePeriodSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(60),
      Schema.isLessThanOrEqualTo(900),
    ),
  ),
  Type: Schema.Literals(["CUSTOMER_MANAGED_KMS_KEY", "AWS_OWNED_KEY"]),
}).annotate({ identifier: "EncryptionConfiguration" });

const S3Location = Schema.Struct({
  Bucket: Schema.String,
  Key: Schema.String,
  Version: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "S3Location" });

const DefinitionSubstitutions = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([Schema.String, Schema.Int, Schema.Boolean]),
).check(
  Schema.isMinProperties(1).annotate({
    expected: "a value with at least 1 entry",
    identifier: "DefinitionSubstitutions",
  }),
);

const Definition = Schema.Record(Schema.String, ResourceInputJsonSchema).check(
  Schema.isMinProperties(1).annotate({
    expected: "a value with at least 1 entry",
    identifier: "Definition",
  }),
);

const TagsEntry = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "TagsEntry" });

const ResourceInputItems = Schema.Array(TagsEntry);

const CloudWatchLogsLogGroup_1 = Schema.Struct({
  LogGroupArn: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
}).annotate({ identifier: "CloudWatchLogsLogGroup_1" });

const LogDestination_1 = Schema.Struct({
  CloudWatchLogsLogGroup: Schema.optionalKey(CloudWatchLogsLogGroup_1),
}).annotate({ identifier: "LogDestination_1" });

const LoggingConfiguration_1 = Schema.Struct({
  Level: Schema.optionalKey(ResourceInputAlternatives_1),
  IncludeExecutionData: Schema.optionalKey(Schema.Boolean),
  Destinations: Schema.optionalKey(
    Schema.Array(LogDestination_1).check(Schema.isMinLength(1)),
  ),
}).annotate({ identifier: "LoggingConfiguration_1" });

const Definition_1 = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).check(
  Schema.isMinProperties(1).annotate({
    expected: "a value with at least 1 entry",
    identifier: "Definition_1",
  }),
);

export type AWSStateMachineProps = typeof AWSStateMachinePropsSchema.Type;

export const AWSStateMachineResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "stepfunctions",
    resource: "statemachine",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["StateMachineName"], ["StateMachineType"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSStateMachinePropsSchema = annotateResourceSchema(
  Schema.Struct({
    DefinitionString: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("lambda"),
              resource: Schema.Literal("alias"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["Id"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("lambda"),
              resource: Schema.Literal("version"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["FunctionArn"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ecs"),
              resource: Schema.Literal("taskdefinition"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["TaskDefinitionArn"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("sns"),
              resource: Schema.Literal("topic"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["TopicArn"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("sqs"),
              resource: Schema.Literal("queue"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["QueueUrl"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("apigateway"),
              resource: Schema.Literal("restapi"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["ApiEndpoint"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(1048576),
        ),
      ]),
    ),
    RoleArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("iam"),
            resource: Schema.Literal("role"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
    ]),
    StateMachineName: Schema.optionalKey(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(80)),
    ),
    StateMachineType: Schema.optionalKey(ResourceInputAlternatives),
    LoggingConfiguration: Schema.optionalKey(LoggingConfiguration),
    TracingConfiguration: Schema.optionalKey(TracingConfiguration),
    EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
    DefinitionS3Location: Schema.optionalKey(S3Location),
    DefinitionSubstitutions: Schema.optionalKey(DefinitionSubstitutions),
    Definition: Schema.optionalKey(Definition),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSStateMachineResourceSchema,
);

export type AWSStateMachineOutputs = typeof AWSStateMachineOutputsSchema.Type;

export const AWSStateMachineOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(80)),
  ),
  StateMachineRevisionId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
});

export type AWSStateMachineRequest = typeof AWSStateMachineRequestSchema.Type;

export const AWSStateMachineRequestSchema = Schema.Struct({
  DefinitionString: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1048576)),
  ),
  RoleArn: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  StateMachineName: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(80)),
  ),
  StateMachineType: Schema.optionalKey(ResourceInputAlternatives),
  LoggingConfiguration: Schema.optionalKey(LoggingConfiguration_1),
  TracingConfiguration: Schema.optionalKey(TracingConfiguration),
  EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
  DefinitionS3Location: Schema.optionalKey(S3Location),
  DefinitionSubstitutions: Schema.optionalKey(DefinitionSubstitutions),
  Definition: Schema.optionalKey(Definition_1),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSStateMachineRelationshipIssues constant lists ambiguous output choices.
 * Pass the raw AWS value for each listed field, or select a source
 * output in relationshipOverrides to enable resource references.
 */
export const AWSStateMachineRelationshipIssues = [
  {
    propertyPath: ["DefinitionString"],
    sourceType: "AWS::Lambda::Function",
    sourceProperties: [["Arn"], ["FunctionName"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: ["DefinitionString"],
    sourceType: "AWS::DynamoDB::Table",
    sourceProperties: [["Arn"], ["TableName"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
];

/**
 * The AWSStateMachineResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSStateMachineResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("stepfunctions"),
  resource: Schema.tag("statemachine"),
});

/**
 * The AWSStateMachineResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSStateMachineResource<
  Props = AWSStateMachineProps,
> extends ResourceDeclaration<
  typeof AWSStateMachineResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSStateMachineOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSStateMachineOutputsSchema.fields.Name),
    );
  }
  /**
   * The StateMachineRevisionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StateMachineRevisionId() {
    return this.readOutput(
      "StateMachineRevisionId",
      Schema.requiredKey(
        AWSStateMachineOutputsSchema.fields.StateMachineRevisionId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSStateMachineOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSStateMachineOutputsSchema.fields, name);
  }
}

/**
 * The createAWSStateMachineDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSStateMachineDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSStateMachineResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSStateMachineResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSStateMachineResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSStateMachineResource(fields);
}

/**
 * The AWSStateMachine function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSStateMachine = Effect.fn("AWSStateMachine")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSStateMachineProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSStateMachinePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSStateMachineResourceTypeSchema,
    {
      propsSchema: AWSStateMachinePropsSchema,
      requestSchema: AWSStateMachineRequestSchema,
      outputsSchema: AWSStateMachineOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSStateMachineResource = createAWSStateMachineDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
