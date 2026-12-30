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
  new globalThis.RegExp(
    "^(^$|arn:aws:iam:[A-Za-z0-9_\\/.-]{0,63}:[A-Za-z0-9_\\/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_\\/+=,@.-]{0,1023})$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws:chatbot:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9_/.-]{0,63}:custom-action\\/[a-zA-Z0-9_-]{1,64}$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[0-9A-Z]{1,255}$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9-_]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*)?:[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,1023}$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^(ERROR|INFO|NONE)$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*)?:chatbot:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,1023}$",
    "u",
  ),
);

const ResourceInputItems = Schema.Array(
  Schema.String.check(resourcePattern_1),
).annotate({
  description:
    "The list of IAM policy ARNs that are applied as channel guardrails. The AWS managed 'AdministratorAccess' policy is applied as a default if this is not set.",
});

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputItems_1 = Schema.Array(Tag).annotate({
  description: "The tags to add to the configuration",
});

const ResourceInputItems_2 = Schema.Array(
  Schema.String.check(resourcePattern_2),
).annotate({
  description:
    "ARNs of Custom Actions to associate with notifications in the provided chat channel.",
});

export type AWSSlackChannelConfigurationProps =
  typeof AWSSlackChannelConfigurationPropsSchema.Type;

export const AWSSlackChannelConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "chatbot",
    resource: "slackchannelconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["SlackWorkspaceId"], ["ConfigurationName"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSSlackChannelConfigurationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    SlackWorkspaceId: Schema.String.annotate({
      description: "The id of the Slack workspace",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_3,
    ),
    SlackChannelId: Schema.String.annotate({
      description: "The id of the Slack channel",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_4,
    ),
    ConfigurationName: Schema.String.annotate({
      description: "The name of the configuration",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_5,
    ),
    IamRoleArn: Schema.Union([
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
      Schema.String.annotate({
        description:
          "The ARN of the IAM role that defines the permissions for AWS Chatbot",
      }).check(resourcePattern_6),
    ]),
    SnsTopicArns: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Union([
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
          ]),
          Schema.String.check(resourcePattern_6),
        ]),
      ).annotate({
        description:
          "ARNs of SNS topics which delivers notifications to AWS Chatbot, for example CloudWatch alarm notifications.",
      }),
    ),
    LoggingLevel: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Specifies the logging level for this configuration:ERROR,INFO or NONE. This property affects the log entries pushed to Amazon CloudWatch logs",
      }).check(resourcePattern_7),
    ),
    GuardrailPolicies: Schema.optionalKey(ResourceInputItems),
    Tags: Schema.optionalKey(ResourceInputItems_1),
    UserRoleRequired: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Enables use of a user role requirement in your chat configuration",
      }),
    ),
    CustomizationResourceArns: Schema.optionalKey(ResourceInputItems_2),
  }),
  AWSSlackChannelConfigurationResourceSchema,
);

export type AWSSlackChannelConfigurationOutputs =
  typeof AWSSlackChannelConfigurationOutputsSchema.Type;

export const AWSSlackChannelConfigurationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Amazon Resource Name (ARN) of the configuration",
    }).check(resourcePattern_8),
  ),
});

export type AWSSlackChannelConfigurationRequest =
  typeof AWSSlackChannelConfigurationRequestSchema.Type;

export const AWSSlackChannelConfigurationRequestSchema = Schema.Struct({
  SlackWorkspaceId: Schema.String.annotate({
    description: "The id of the Slack workspace",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_3,
  ),
  SlackChannelId: Schema.String.annotate({
    description: "The id of the Slack channel",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_4,
  ),
  ConfigurationName: Schema.String.annotate({
    description: "The name of the configuration",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_5,
  ),
  IamRoleArn: Schema.String.annotate({
    description:
      "The ARN of the IAM role that defines the permissions for AWS Chatbot",
  }).check(resourcePattern_6),
  SnsTopicArns: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_6)).annotate({
      description:
        "ARNs of SNS topics which delivers notifications to AWS Chatbot, for example CloudWatch alarm notifications.",
    }),
  ),
  LoggingLevel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the logging level for this configuration:ERROR,INFO or NONE. This property affects the log entries pushed to Amazon CloudWatch logs",
    }).check(resourcePattern_7),
  ),
  GuardrailPolicies: Schema.optionalKey(ResourceInputItems),
  Tags: Schema.optionalKey(ResourceInputItems_1),
  UserRoleRequired: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Enables use of a user role requirement in your chat configuration",
    }),
  ),
  CustomizationResourceArns: Schema.optionalKey(ResourceInputItems_2),
});

/**
 * The AWSSlackChannelConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSlackChannelConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("chatbot"),
  resource: Schema.tag("slackchannelconfiguration"),
});

/**
 * The AWSSlackChannelConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSlackChannelConfigurationResource<
  Props = AWSSlackChannelConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSSlackChannelConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSSlackChannelConfigurationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSSlackChannelConfigurationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSSlackChannelConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSSlackChannelConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSlackChannelConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSSlackChannelConfigurationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSlackChannelConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSlackChannelConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSlackChannelConfigurationResource(fields);
}

/**
 * The AWSSlackChannelConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSlackChannelConfiguration = Effect.fn(
  "AWSSlackChannelConfiguration",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSlackChannelConfigurationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSSlackChannelConfigurationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSSlackChannelConfigurationResourceTypeSchema,
    {
      propsSchema: AWSSlackChannelConfigurationPropsSchema,
      requestSchema: AWSSlackChannelConfigurationRequestSchema,
      outputsSchema: AWSSlackChannelConfigurationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSSlackChannelConfigurationResource =
    createAWSSlackChannelConfigurationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
