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
    "^[0-9A-Fa-f]{8}(?:-[0-9A-Fa-f]{4}){3}-[0-9A-Fa-f]{12}$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^([a-zA-Z0-9-_=+/.,])*%3[aA]([a-zA-Z0-9-_=+/.,])*%40([a-zA-Z0-9-_=+/.,])*$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^(.*)$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9-_]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*)?:[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,1023}$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^(ERROR|INFO|NONE)$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^(^$|arn:aws:iam:[A-Za-z0-9_\\/.-]{0,63}:[A-Za-z0-9_\\/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_\\/+=,@.-]{0,1023})$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws:chatbot:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9_/.-]{0,63}:custom-action\\/[a-zA-Z0-9_-]{1,64}$",
    "u",
  ),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*)?:chatbot:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,1023}$",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  TeamId: Schema.String.annotate({
    description: "The id of the Microsoft Teams team",
  }).check(
    Schema.isMinCodePoints(36),
    Schema.isMaxCodePoints(36),
    resourcePattern_1,
  ),
  TeamsChannelId: Schema.String.annotate({
    description: "The id of the Microsoft Teams channel",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
  TeamsChannelName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the Microsoft Teams channel",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_3,
    ),
  ),
  TeamsTenantId: Schema.String.annotate({
    description: "The id of the Microsoft Teams tenant",
  }).check(
    Schema.isMinCodePoints(36),
    Schema.isMaxCodePoints(36),
    resourcePattern_1,
  ),
  ConfigurationName: Schema.String.annotate({
    description: "The name of the configuration",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_4,
  ),
  IamRoleArn: Schema.String.annotate({
    description:
      "The ARN of the IAM role that defines the permissions for AWS Chatbot",
  }).check(resourcePattern_5),
  SnsTopicArns: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_5)).annotate({
      description:
        "ARNs of SNS topics which delivers notifications to AWS Chatbot, for example CloudWatch alarm notifications.",
    }),
  ),
  LoggingLevel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the logging level for this configuration:ERROR,INFO or NONE. This property affects the log entries pushed to Amazon CloudWatch logs",
    }).check(resourcePattern_6),
  ),
  GuardrailPolicies: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_7)).annotate({
      description:
        "The list of IAM policy ARNs that are applied as channel guardrails. The AWS managed 'AdministratorAccess' policy is applied as a default if this is not set.",
    }),
  ),
  UserRoleRequired: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Enables use of a user role requirement in your chat configuration",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "The tags to add to the configuration",
    }),
  ),
  CustomizationResourceArns: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_8)).annotate({
      description:
        "ARNs of Custom Actions to associate with notifications in the provided chat channel.",
    }),
  ),
});

export type AWSMicrosoftTeamsChannelConfigurationProps =
  typeof AWSMicrosoftTeamsChannelConfigurationPropsSchema.Type;

export const AWSMicrosoftTeamsChannelConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "chatbot",
    resource: "microsoftteamschannelconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["TeamId"], ["TeamsTenantId"], ["ConfigurationName"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSMicrosoftTeamsChannelConfigurationPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSMicrosoftTeamsChannelConfigurationResourceSchema,
  );

export type AWSMicrosoftTeamsChannelConfigurationOutputs =
  typeof AWSMicrosoftTeamsChannelConfigurationOutputsSchema.Type;

export const AWSMicrosoftTeamsChannelConfigurationOutputsSchema = Schema.Struct(
  {
    Arn: Schema.optionalKey(
      Schema.String.annotate({
        description: "Amazon Resource Name (ARN) of the configuration",
      }).check(resourcePattern_9),
    ),
  },
);

export type AWSMicrosoftTeamsChannelConfigurationRequest =
  typeof AWSMicrosoftTeamsChannelConfigurationRequestSchema.Type;

export const AWSMicrosoftTeamsChannelConfigurationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSMicrosoftTeamsChannelConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMicrosoftTeamsChannelConfigurationResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("chatbot"),
    resource: Schema.tag("microsoftteamschannelconfiguration"),
  });

/**
 * The AWSMicrosoftTeamsChannelConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMicrosoftTeamsChannelConfigurationResource<
  Props = AWSMicrosoftTeamsChannelConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSMicrosoftTeamsChannelConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(
        AWSMicrosoftTeamsChannelConfigurationOutputsSchema.fields.Arn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSMicrosoftTeamsChannelConfigurationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSMicrosoftTeamsChannelConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSMicrosoftTeamsChannelConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMicrosoftTeamsChannelConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSMicrosoftTeamsChannelConfigurationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMicrosoftTeamsChannelConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMicrosoftTeamsChannelConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMicrosoftTeamsChannelConfigurationResource(fields);
}

/**
 * The AWSMicrosoftTeamsChannelConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMicrosoftTeamsChannelConfiguration = Effect.fn(
  "AWSMicrosoftTeamsChannelConfiguration",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSMicrosoftTeamsChannelConfigurationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSMicrosoftTeamsChannelConfigurationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSMicrosoftTeamsChannelConfigurationResourceTypeSchema,
    {
      propsSchema: AWSMicrosoftTeamsChannelConfigurationPropsSchema,
      requestSchema: AWSMicrosoftTeamsChannelConfigurationRequestSchema,
      outputsSchema: AWSMicrosoftTeamsChannelConfigurationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSMicrosoftTeamsChannelConfigurationResource =
    createAWSMicrosoftTeamsChannelConfigurationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
