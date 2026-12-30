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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-zA-Z]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^([0-9a-zA-Z][_-]?)+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^(DRAFT|[0-9]+)$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[\\w\\-]+:s3:::[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[\\w\\-]+:kms:[\\w\\-]+:[\\d]{12}:(?:key\\/[\\w\\-]+|alias\\/[a-zA-Z0-9:\\/_\\-]{1,256})$",
    "u",
  ),
);

const Id = Schema.String.annotate({
  description: "Unique ID of resource",
}).check(
  Schema.isMinCodePoints(10),
  Schema.isMaxCodePoints(10),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[0-9a-zA-Z]+$",
    identifier: "Id",
  }),
);

const LambdaCodeHook = Schema.Struct({
  CodeHookInterfaceVersion: Schema.String.annotate({
    description:
      "The version of the request-response that you want Amazon Lex to use to invoke your Lambda function.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(5)),
  LambdaArn: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("lambda"),
          resource: Schema.Literal("function"),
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
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the Lambda function.",
    }).check(Schema.isMinCodePoints(20), Schema.isMaxCodePoints(2048)),
  ]),
}).annotate({
  description:
    "Contains information about code hooks that Amazon Lex calls during a conversation.",
  identifier: "LambdaCodeHook",
});

const CodeHookSpecification = Schema.Struct({
  LambdaCodeHook: LambdaCodeHook,
}).annotate({
  description:
    "Contains information about code hooks that Amazon Lex calls during a conversation.",
  identifier: "CodeHookSpecification",
});

const BotAliasLocaleSettings = Schema.Struct({
  CodeHookSpecification: Schema.optionalKey(CodeHookSpecification),
  Enabled: Schema.Boolean.annotate({
    description: "Whether the Lambda code hook is enabled",
  }),
}).annotate({
  description:
    "You can use this parameter to specify a specific Lambda function to run different functions in different locales.",
  identifier: "BotAliasLocaleSettings",
});

const BotAliasLocaleSettingsItem = Schema.Struct({
  LocaleId: Schema.String.annotate({
    description: "A string used to identify the locale",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  BotAliasLocaleSetting: BotAliasLocaleSettings,
}).annotate({
  description: "A locale setting in alias",
  identifier: "BotAliasLocaleSettingsItem",
});

const BotAliasLocaleSettingsList = Schema.Array(BotAliasLocaleSettingsItem)
  .annotate({
    description: "A list of bot alias locale settings to add to the bot alias.",
  })
  .check(
    Schema.isMaxLength(50),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "BotAliasLocaleSettingsList",
    }),
  );

const Name = Schema.String.annotate({
  description: "A unique identifier for a resource.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(100),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^([0-9a-zA-Z][_-]?)+$",
    identifier: "Name",
  }),
);

const BotVersion = Schema.String.annotate({
  description: "The version of a bot.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(5),
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp ^(DRAFT|[0-9]+)$",
    identifier: "BotVersion",
  }),
);

const S3BucketLogDestination = Schema.Struct({
  S3BucketArn: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("s3"),
          resource: Schema.Literal("bucket"),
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
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of an Amazon S3 bucket where audio log files are stored.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_4,
    ),
  ]),
  LogPrefix: Schema.String.annotate({
    description: "The Amazon S3 key of the deployment package.",
  }).check(Schema.isMaxCodePoints(1024)),
  KmsKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of an AWS Key Management Service (KMS) key for encrypting audio log files stored in an S3 bucket.",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_5,
    ),
  ),
}).annotate({
  description: "Specifies an Amazon S3 bucket for logging audio conversations",
  identifier: "S3BucketLogDestination",
});

const AudioLogDestination = Schema.Struct({
  S3Bucket: S3BucketLogDestination,
}).annotate({
  description:
    "The location of audio log files collected when conversation logging is enabled for a bot.",
  identifier: "AudioLogDestination",
});

const AudioLogSetting = Schema.Struct({
  Destination: AudioLogDestination,
  Enabled: Schema.Boolean.annotate({ description: "" }),
}).annotate({
  description:
    "Settings for logging audio of conversations between Amazon Lex and a user. You specify whether to log audio and the Amazon S3 bucket where the audio file is stored.",
  identifier: "AudioLogSetting",
});

const AudioLogSettings = Schema.Array(AudioLogSetting)
  .annotate({ description: "List of audio log settings" })
  .check(
    Schema.isMaxLength(1),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "AudioLogSettings",
    }),
  );

const CloudWatchLogGroupLogDestination = Schema.Struct({
  CloudWatchLogGroupArn: Schema.Union([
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
    Schema.String.annotate({
      description:
        "A string used to identify the groupArn for the Cloudwatch Log Group",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ]),
  LogPrefix: Schema.String.annotate({
    description: "A string containing the value for the Log Prefix",
  }).check(Schema.isMaxCodePoints(1024)),
}).annotate({ identifier: "CloudWatchLogGroupLogDestination" });

const TextLogDestination = Schema.Struct({
  CloudWatch: CloudWatchLogGroupLogDestination,
}).annotate({
  description:
    "Defines the Amazon CloudWatch Logs destination log group for conversation text logs.",
  identifier: "TextLogDestination",
});

const TextLogSetting = Schema.Struct({
  Destination: TextLogDestination,
  Enabled: Schema.Boolean.annotate({ description: "" }),
}).annotate({
  description:
    "Contains information about code hooks that Amazon Lex calls during a conversation.",
  identifier: "TextLogSetting",
});

const TextLogSettings = Schema.Array(TextLogSetting)
  .annotate({ description: "List of text log settings" })
  .check(
    Schema.isMaxLength(1),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "TextLogSettings",
    }),
  );

const ConversationLogSettings = Schema.Struct({
  AudioLogSettings: Schema.optionalKey(AudioLogSettings),
  TextLogSettings: Schema.optionalKey(TextLogSettings),
}).annotate({
  description:
    "Contains information about code hooks that Amazon Lex calls during a conversation.",
  identifier: "ConversationLogSettings",
});

const Description = Schema.String.annotate({
  description:
    "A description of the bot alias. Use the description to help identify the bot alias in lists.",
}).check(
  Schema.isMaxCodePoints(200).annotate({
    expected: "a string with at most 200 code points",
    identifier: "Description",
  }),
);

const ResourceInputProperties = Schema.Struct({
  DetectSentiment: Schema.Boolean.annotate({
    description:
      "Enable to call Amazon Comprehend for Sentiment natively within Lex",
  }),
}).annotate({
  description:
    "Determines whether Amazon Lex will use Amazon Comprehend to detect the sentiment of user utterances.",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "A string used to identify this tag",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description: "A string containing the value for the tag",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A label for tagging Lex resources",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({ description: "A list of tags to add to the bot alias." })
  .check(Schema.isMaxLength(200), Schema.isUnique());

const Arn = Schema.String.annotate({
  description: "The Amazon Resource Name (ARN) of the bot alias.",
}).check(
  Schema.isMaxCodePoints(1000).annotate({
    expected: "a string with at most 1000 code points",
    identifier: "Arn",
  }),
);

const BotAliasStatus = Schema.Literals([
  "Creating",
  "Available",
  "Deleting",
  "Failed",
]).annotate({ identifier: "BotAliasStatus" });

const LambdaCodeHook_1 = Schema.Struct({
  CodeHookInterfaceVersion: Schema.String.annotate({
    description:
      "The version of the request-response that you want Amazon Lex to use to invoke your Lambda function.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(5)),
  LambdaArn: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the Lambda function.",
  }).check(Schema.isMinCodePoints(20), Schema.isMaxCodePoints(2048)),
}).annotate({
  description:
    "Contains information about code hooks that Amazon Lex calls during a conversation.",
  identifier: "LambdaCodeHook_1",
});

const CodeHookSpecification_1 = Schema.Struct({
  LambdaCodeHook: LambdaCodeHook_1,
}).annotate({
  description:
    "Contains information about code hooks that Amazon Lex calls during a conversation.",
  identifier: "CodeHookSpecification_1",
});

const BotAliasLocaleSettings_1 = Schema.Struct({
  CodeHookSpecification: Schema.optionalKey(CodeHookSpecification_1),
  Enabled: Schema.Boolean.annotate({
    description: "Whether the Lambda code hook is enabled",
  }),
}).annotate({
  description:
    "You can use this parameter to specify a specific Lambda function to run different functions in different locales.",
  identifier: "BotAliasLocaleSettings_1",
});

const BotAliasLocaleSettingsItem_1 = Schema.Struct({
  LocaleId: Schema.String.annotate({
    description: "A string used to identify the locale",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  BotAliasLocaleSetting: BotAliasLocaleSettings_1,
}).annotate({
  description: "A locale setting in alias",
  identifier: "BotAliasLocaleSettingsItem_1",
});

const BotAliasLocaleSettingsList_1 = Schema.Array(BotAliasLocaleSettingsItem_1)
  .annotate({
    description: "A list of bot alias locale settings to add to the bot alias.",
  })
  .check(
    Schema.isMaxLength(50),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "BotAliasLocaleSettingsList_1",
    }),
  );

const S3BucketLogDestination_1 = Schema.Struct({
  S3BucketArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of an Amazon S3 bucket where audio log files are stored.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_4,
  ),
  LogPrefix: Schema.String.annotate({
    description: "The Amazon S3 key of the deployment package.",
  }).check(Schema.isMaxCodePoints(1024)),
  KmsKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of an AWS Key Management Service (KMS) key for encrypting audio log files stored in an S3 bucket.",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_5,
    ),
  ),
}).annotate({
  description: "Specifies an Amazon S3 bucket for logging audio conversations",
  identifier: "S3BucketLogDestination_1",
});

const AudioLogDestination_1 = Schema.Struct({
  S3Bucket: S3BucketLogDestination_1,
}).annotate({
  description:
    "The location of audio log files collected when conversation logging is enabled for a bot.",
  identifier: "AudioLogDestination_1",
});

const AudioLogSetting_1 = Schema.Struct({
  Destination: AudioLogDestination_1,
  Enabled: Schema.Boolean.annotate({ description: "" }),
}).annotate({
  description:
    "Settings for logging audio of conversations between Amazon Lex and a user. You specify whether to log audio and the Amazon S3 bucket where the audio file is stored.",
  identifier: "AudioLogSetting_1",
});

const AudioLogSettings_1 = Schema.Array(AudioLogSetting_1)
  .annotate({ description: "List of audio log settings" })
  .check(
    Schema.isMaxLength(1),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "AudioLogSettings_1",
    }),
  );

const CloudWatchLogGroupLogDestination_1 = Schema.Struct({
  CloudWatchLogGroupArn: Schema.String.annotate({
    description:
      "A string used to identify the groupArn for the Cloudwatch Log Group",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  LogPrefix: Schema.String.annotate({
    description: "A string containing the value for the Log Prefix",
  }).check(Schema.isMaxCodePoints(1024)),
}).annotate({ identifier: "CloudWatchLogGroupLogDestination_1" });

const TextLogDestination_1 = Schema.Struct({
  CloudWatch: CloudWatchLogGroupLogDestination_1,
}).annotate({
  description:
    "Defines the Amazon CloudWatch Logs destination log group for conversation text logs.",
  identifier: "TextLogDestination_1",
});

const TextLogSetting_1 = Schema.Struct({
  Destination: TextLogDestination_1,
  Enabled: Schema.Boolean.annotate({ description: "" }),
}).annotate({
  description:
    "Contains information about code hooks that Amazon Lex calls during a conversation.",
  identifier: "TextLogSetting_1",
});

const TextLogSettings_1 = Schema.Array(TextLogSetting_1)
  .annotate({ description: "List of text log settings" })
  .check(
    Schema.isMaxLength(1),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "TextLogSettings_1",
    }),
  );

const ConversationLogSettings_1 = Schema.Struct({
  AudioLogSettings: Schema.optionalKey(AudioLogSettings_1),
  TextLogSettings: Schema.optionalKey(TextLogSettings_1),
}).annotate({
  description:
    "Contains information about code hooks that Amazon Lex calls during a conversation.",
  identifier: "ConversationLogSettings_1",
});

export type AWSBotAliasProps = typeof AWSBotAliasPropsSchema.Type;

export const AWSBotAliasResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "lex",
  resource: "botalias",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["BotId"]],
  },
  primaryIdentifier: ["/properties/BotAliasId", "/properties/BotId"],
});

export const AWSBotAliasPropsSchema = annotateResourceSchema(
  Schema.Struct({
    BotId: Id,
    BotAliasLocaleSettings: Schema.optionalKey(BotAliasLocaleSettingsList),
    BotAliasName: Name,
    BotVersion: Schema.optionalKey(BotVersion),
    ConversationLogSettings: Schema.optionalKey(ConversationLogSettings),
    Description: Schema.optionalKey(Description),
    SentimentAnalysisSettings: Schema.optionalKey(ResourceInputProperties),
    BotAliasTags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSBotAliasResourceSchema,
);

export type AWSBotAliasOutputs = typeof AWSBotAliasOutputsSchema.Type;

export const AWSBotAliasOutputsSchema = Schema.Struct({
  BotAliasId: Schema.optionalKey(Id),
  Arn: Schema.optionalKey(Arn),
  BotAliasStatus: Schema.optionalKey(BotAliasStatus),
  BotId: Id,
});

export type AWSBotAliasRequest = typeof AWSBotAliasRequestSchema.Type;

export const AWSBotAliasRequestSchema = Schema.Struct({
  BotId: Id,
  BotAliasLocaleSettings: Schema.optionalKey(BotAliasLocaleSettingsList_1),
  BotAliasName: Name,
  BotVersion: Schema.optionalKey(BotVersion),
  ConversationLogSettings: Schema.optionalKey(ConversationLogSettings_1),
  Description: Schema.optionalKey(Description),
  SentimentAnalysisSettings: Schema.optionalKey(ResourceInputProperties),
  BotAliasTags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSBotAliasResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSBotAliasResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("lex"),
  resource: Schema.tag("botalias"),
});

/**
 * The AWSBotAliasResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSBotAliasResource<
  Props = AWSBotAliasProps,
> extends ResourceDeclaration<
  typeof AWSBotAliasResourceTypeSchema.Type,
  Props
> {
  /**
   * The BotAliasId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BotAliasId() {
    return this.readOutput(
      "BotAliasId",
      Schema.requiredKey(AWSBotAliasOutputsSchema.fields.BotAliasId),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSBotAliasOutputsSchema.fields.Arn),
    );
  }
  /**
   * The BotAliasStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BotAliasStatus() {
    return this.readOutput(
      "BotAliasStatus",
      Schema.requiredKey(AWSBotAliasOutputsSchema.fields.BotAliasStatus),
    );
  }
  /**
   * The BotId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BotId() {
    return this.readOutput("BotId", AWSBotAliasOutputsSchema.fields.BotId);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSBotAliasOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSBotAliasOutputsSchema.fields, name);
  }
}

/**
 * The createAWSBotAliasDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSBotAliasDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSBotAliasResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSBotAliasResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSBotAliasResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSBotAliasResource(fields);
}

/**
 * The AWSBotAlias function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSBotAlias = Effect.fn("AWSBotAlias")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSBotAliasProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSBotAliasPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSBotAliasResourceTypeSchema,
    {
      propsSchema: AWSBotAliasPropsSchema,
      requestSchema: AWSBotAliasRequestSchema,
      outputsSchema: AWSBotAliasOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSBotAliasResource = createAWSBotAliasDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
