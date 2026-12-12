// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

export const AWSStateMachineResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("stepfunctions"),
  resource: Schema.Literal("statemachine"),
});

/**
 * The AWSStateMachineResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSStateMachineResource<
  Props = AWSStateMachineProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "stepfunctions";
  readonly resource: "statemachine";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "stepfunctions",
        resource: "statemachine",
      },
    });
  }
  /**
   * The Arn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Arn(): Required<AWSStateMachineOutputs>["Arn"] {
    const value: Required<AWSStateMachineOutputs>["Arn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Arn",
        Schema.requiredKey(AWSStateMachineOutputsSchema.fields.Arn),
      );
    return value;
  }
  /**
   * The Name getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Name(): Required<AWSStateMachineOutputs>["Name"] {
    const value: Required<AWSStateMachineOutputs>["Name"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Name",
        Schema.requiredKey(AWSStateMachineOutputsSchema.fields.Name),
      );
    return value;
  }
  /**
   * The StateMachineRevisionId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get StateMachineRevisionId(): Required<AWSStateMachineOutputs>["StateMachineRevisionId"] {
    const value: Required<AWSStateMachineOutputs>["StateMachineRevisionId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "StateMachineRevisionId",
        Schema.requiredKey(
          AWSStateMachineOutputsSchema.fields.StateMachineRevisionId,
        ),
      );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSStateMachineOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSStateMachineOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSStateMachineDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSStateMachineDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSStateMachineResource<Props> {
  const resource: AWSStateMachineResource<Props> =
    new AWSStateMachineResource<Props>(key, props, binding);
  return resource;
}

export const AWSStateMachine = Effect.fn("AWSStateMachine")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSStateMachineProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSStateMachinePropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSStateMachineResourceTypeSchema, {
    propsSchema: AWSStateMachinePropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSStateMachineRequestSchema,
    outputsSchema: AWSStateMachineOutputsSchema,
    props,
  });
  const resource: AWSStateMachineResource = createAWSStateMachineDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
