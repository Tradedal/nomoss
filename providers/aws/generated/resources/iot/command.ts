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
  new globalThis.RegExp("^[.$a-zA-Z0-9_-]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^-?\\d+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u"),
);

const CommandParameterName = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(192),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[.$a-zA-Z0-9_-]+$",
    identifier: "CommandParameterName",
  }),
);

const CommandParameterValue = Schema.Struct({
  S: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
  B: Schema.optionalKey(Schema.Boolean),
  I: Schema.optionalKey(Schema.Int),
  L: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(19), resourcePattern_2),
  ),
  D: Schema.optionalKey(Schema.Finite),
  BIN: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
  UL: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(20),
      resourcePattern_3,
    ),
  ),
}).annotate({ identifier: "CommandParameterValue" });

const CommandParameterDescription = Schema.String.check(
  Schema.isMaxCodePoints(2028).annotate({
    expected: "a string with at most 2028 code points",
    identifier: "CommandParameterDescription",
  }),
);

const CommandParameterType = Schema.Literals([
  "STRING",
  "INTEGER",
  "DOUBLE",
  "LONG",
  "UNSIGNEDLONG",
  "BOOLEAN",
  "BINARY",
]).annotate({ identifier: "CommandParameterType" });

const CommandParameterValueComparisonOperator = Schema.Literals([
  "EQUALS",
  "NOT_EQUALS",
  "LESS_THAN",
  "LESS_THAN_EQUALS",
  "GREATER_THAN",
  "GREATER_THAN_EQUALS",
  "IN_SET",
  "NOT_IN_SET",
  "IN_RANGE",
  "NOT_IN_RANGE",
]).annotate({ identifier: "CommandParameterValueComparisonOperator" });

const CommandParameterValueStringList = Schema.Array(Schema.String).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(10).annotate({
    expected: "a value with a length of at most 10",
    identifier: "CommandParameterValueStringList",
  }),
);

const CommandParameterValueNumberRange = Schema.Struct({
  Min: Schema.String.check(Schema.isMinLength(1)),
  Max: Schema.String.check(Schema.isMinLength(1)),
}).annotate({ identifier: "CommandParameterValueNumberRange" });

const CommandParameterValueComparisonOperand = Schema.Struct({
  Number: Schema.optionalKey(Schema.String),
  Numbers: Schema.optionalKey(CommandParameterValueStringList),
  String: Schema.optionalKey(Schema.String),
  Strings: Schema.optionalKey(CommandParameterValueStringList),
  NumberRange: Schema.optionalKey(CommandParameterValueNumberRange),
}).annotate({ identifier: "CommandParameterValueComparisonOperand" });

const CommandParameterValueCondition = Schema.Struct({
  ComparisonOperator: CommandParameterValueComparisonOperator,
  Operand: CommandParameterValueComparisonOperand,
}).annotate({ identifier: "CommandParameterValueCondition" });

const CommandParameterValueConditionList = Schema.Array(
  CommandParameterValueCondition,
).check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
    identifier: "CommandParameterValueConditionList",
  }),
);

const CommandParameter = Schema.Struct({
  Name: CommandParameterName,
  Value: Schema.optionalKey(CommandParameterValue),
  DefaultValue: Schema.optionalKey(CommandParameterValue),
  Description: Schema.optionalKey(CommandParameterDescription),
  Type: Schema.optionalKey(CommandParameterType),
  ValueConditions: Schema.optionalKey(CommandParameterValueConditionList),
}).annotate({ identifier: "CommandParameter" });

const CommandParameterList = Schema.Array(CommandParameter).check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
    identifier: "CommandParameterList",
  }),
);

const CommandPayloadContent = Schema.String.annotate({
  identifier: "CommandPayloadContent",
});

const MimeType = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
    identifier: "MimeType",
  }),
);

const CommandPayload = Schema.Struct({
  Content: Schema.optionalKey(CommandPayloadContent),
  ContentType: Schema.optionalKey(MimeType),
}).annotate({ identifier: "CommandPayload" });

const OutputFormat = Schema.Literals(["JSON", "CBOR"]).annotate({
  identifier: "OutputFormat",
});

const AwsJsonSubstitutionCommandPreprocessorConfig = Schema.Struct({
  OutputFormat: OutputFormat,
}).annotate({ identifier: "AwsJsonSubstitutionCommandPreprocessorConfig" });

const CommandPreprocessor = Schema.Struct({
  AwsJsonSubstitution: Schema.optionalKey(
    AwsJsonSubstitutionCommandPreprocessorConfig,
  ),
}).annotate({ identifier: "CommandPreprocessor" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The tag's key." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Value: Schema.String.annotate({ description: "The tag's value." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  CommandId: Schema.String.annotate({
    description: "The unique identifier for the command.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_4,
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The date and time when the command was created.",
    }),
  ),
  Deprecated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "A flag indicating whether the command is deprecated.",
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the command.",
    }).check(Schema.isMaxCodePoints(2028)),
  ),
  DisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The display name for the command.",
    }),
  ),
  LastUpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The date and time when the command was last updated.",
    }),
  ),
  MandatoryParameters: Schema.optionalKey(CommandParameterList),
  Namespace: Schema.optionalKey(
    Schema.Literals(["AWS-IoT", "AWS-IoT-FleetWise"]).annotate({
      description: "The namespace to which the command belongs.",
    }),
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The customer role associated with the command.",
    }).check(Schema.isMinCodePoints(20), Schema.isMaxCodePoints(2028)),
  ),
  Payload: Schema.optionalKey(CommandPayload),
  PayloadTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description: "The payload template associated with the command.",
    }).check(Schema.isMaxCodePoints(32768)),
  ),
  Preprocessor: Schema.optionalKey(CommandPreprocessor),
  PendingDeletion: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "A flag indicating whether the command is pending deletion.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "The tags to be associated with the command.",
    }),
  ),
});

export type AWSCommandProps = typeof AWSCommandPropsSchema.Type;

export const AWSCommandResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "iot",
  resource: "command",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["CommandId"], ["PayloadTemplate"], ["Preprocessor"]],
  },
  primaryIdentifier: ["/properties/CommandId"],
});

export const AWSCommandPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCommandResourceSchema,
);

export type AWSCommandOutputs = typeof AWSCommandOutputsSchema.Type;

export const AWSCommandOutputsSchema = Schema.Struct({
  CommandArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the command.",
    }),
  ),
  CommandId: Schema.String.annotate({
    description: "The unique identifier for the command.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_4,
  ),
});

export type AWSCommandRequest = typeof AWSCommandRequestSchema.Type;

export const AWSCommandRequestSchema = ResourceInputProperties;

/**
 * The AWSCommandResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCommandResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iot"),
  resource: Schema.tag("command"),
});

/**
 * The AWSCommandResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCommandResource<
  Props = AWSCommandProps,
> extends ResourceDeclaration<typeof AWSCommandResourceTypeSchema.Type, Props> {
  /**
   * The CommandArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CommandArn() {
    return this.readOutput(
      "CommandArn",
      Schema.requiredKey(AWSCommandOutputsSchema.fields.CommandArn),
    );
  }
  /**
   * The CommandId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CommandId() {
    return this.readOutput(
      "CommandId",
      AWSCommandOutputsSchema.fields.CommandId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCommandOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSCommandOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCommandDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCommandDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCommandResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCommandResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCommandResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCommandResource(fields);
}

/**
 * The AWSCommand function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCommand = Effect.fn("AWSCommand")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSCommandProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSCommandPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSCommandResourceTypeSchema,
    {
      propsSchema: AWSCommandPropsSchema,
      requestSchema: AWSCommandRequestSchema,
      outputsSchema: AWSCommandOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSCommandResource = createAWSCommandDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
