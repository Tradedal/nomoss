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
  new globalThis.RegExp("^\\S+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp("^.+$", "u"));

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^arn:aws[-a-z0-9]*:iam::[0-9]{12}:role\\/(.+)$", "u"),
);

const ResourceInputAlternatives = Schema.Literals([
  "none",
  "all",
  "high",
]).annotate({
  description:
    "The severity level of a support case that a customer wants to get notified for.",
});

export type AWSSlackChannelConfigurationProps =
  typeof AWSSlackChannelConfigurationPropsSchema.Type;

export const AWSSlackChannelConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "supportapp",
    resource: "slackchannelconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["TeamId"], ["ChannelId"]],
    },
    primaryIdentifier: ["/properties/TeamId", "/properties/ChannelId"],
  });

export const AWSSlackChannelConfigurationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    TeamId: Schema.String.annotate({
      description:
        "The team ID in Slack, which uniquely identifies a workspace.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
    ChannelId: Schema.String.annotate({
      description:
        "The channel ID in Slack, which identifies a channel within a workspace.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
    ChannelName: Schema.optionalKey(
      Schema.String.annotate({
        description: "The channel name in Slack.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
        resourcePattern_2,
      ),
    ),
    NotifyOnCreateOrReopenCase: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether to notify when a case is created or reopened.",
      }),
    ),
    NotifyOnAddCorrespondenceToCase: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether to notify when a correspondence is added to a case.",
      }),
    ),
    NotifyOnResolveCase: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether to notify when a case is resolved.",
      }),
    ),
    NotifyOnCaseSeverity: ResourceInputAlternatives,
    ChannelRoleArn: Schema.Union([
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
          "The Amazon Resource Name (ARN) of an IAM role that grants the AWS Support App access to perform operations for AWS services.",
      }).check(
        Schema.isMinCodePoints(31),
        Schema.isMaxCodePoints(2048),
        resourcePattern_3,
      ),
    ]),
  }),
  AWSSlackChannelConfigurationResourceSchema,
);

export type AWSSlackChannelConfigurationOutputs =
  typeof AWSSlackChannelConfigurationOutputsSchema.Type;

export const AWSSlackChannelConfigurationOutputsSchema = Schema.Struct({
  TeamId: Schema.String.annotate({
    description: "The team ID in Slack, which uniquely identifies a workspace.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
  ChannelId: Schema.String.annotate({
    description:
      "The channel ID in Slack, which identifies a channel within a workspace.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
});

export type AWSSlackChannelConfigurationRequest =
  typeof AWSSlackChannelConfigurationRequestSchema.Type;

export const AWSSlackChannelConfigurationRequestSchema = Schema.Struct({
  TeamId: Schema.String.annotate({
    description: "The team ID in Slack, which uniquely identifies a workspace.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
  ChannelId: Schema.String.annotate({
    description:
      "The channel ID in Slack, which identifies a channel within a workspace.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
  ChannelName: Schema.optionalKey(
    Schema.String.annotate({ description: "The channel name in Slack." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_2,
    ),
  ),
  NotifyOnCreateOrReopenCase: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether to notify when a case is created or reopened.",
    }),
  ),
  NotifyOnAddCorrespondenceToCase: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether to notify when a correspondence is added to a case.",
    }),
  ),
  NotifyOnResolveCase: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether to notify when a case is resolved.",
    }),
  ),
  NotifyOnCaseSeverity: ResourceInputAlternatives,
  ChannelRoleArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of an IAM role that grants the AWS Support App access to perform operations for AWS services.",
  }).check(
    Schema.isMinCodePoints(31),
    Schema.isMaxCodePoints(2048),
    resourcePattern_3,
  ),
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
  service: Schema.tag("supportapp"),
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
   * The TeamId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TeamId() {
    return this.readOutput(
      "TeamId",
      AWSSlackChannelConfigurationOutputsSchema.fields.TeamId,
    );
  }
  /**
   * The ChannelId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ChannelId() {
    return this.readOutput(
      "ChannelId",
      AWSSlackChannelConfigurationOutputsSchema.fields.ChannelId,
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
