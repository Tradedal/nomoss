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

const StorageConnector = Schema.Struct({
  Domains: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "The names of the domains for the account.",
    }),
  ),
  ResourceIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the storage connector.",
    }),
  ),
  ConnectorType: Schema.String.annotate({
    description: "The type of storage connector.",
  }),
}).annotate({
  description: "A connector that enables persistent storage for users.",
  identifier: "StorageConnector",
});

const UserSetting = Schema.Struct({
  Permission: Schema.String.annotate({
    description: "Indicates whether the action is enabled or disabled.",
  }),
  Action: Schema.String.annotate({
    description: "The action that is enabled or disabled.",
  }),
  MaximumLength: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Specifies the number of characters that can be copied by end users from the local device to the remote session, and to the local device from the remote session. This can be specified only for the CLIPBOARD_COPY_FROM_LOCAL_DEVICE and CLIPBOARD_COPY_TO_LOCAL_DEVICE actions. This defaults to 20,971,520 (20 MB) when unspecified and the permission is ENABLED. This can't be specified when the permission is DISABLED. The value can be between 1 and 20,971,520 (20 MB).",
    }).check(Schema.isInt()),
  ),
}).annotate({
  description:
    "Specifies an action and whether the action is enabled or disabled for users during their streaming sessions.",
  identifier: "UserSetting",
});

const StreamingExperienceSettings = Schema.Struct({
  PreferredProtocol: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The preferred protocol that you want to use while streaming your application.",
    }),
  ),
}).annotate({
  description:
    "The streaming protocol that you want your stack to prefer. This can be UDP or TCP. Currently, UDP is only supported in the Windows native client.",
  identifier: "StreamingExperienceSettings",
});

const ApplicationSettings = Schema.Struct({
  SettingsGroup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The path prefix for the S3 bucket where users' persistent application settings are stored. You can allow the same persistent application settings to be used across multiple stacks by specifying the same settings group for each stack.",
    }),
  ),
  Enabled: Schema.Boolean.annotate({
    description:
      "Enables or disables persistent application settings for users during their streaming sessions.",
  }),
}).annotate({
  description: "The persistent application settings for users of a stack.",
  identifier: "ApplicationSettings",
});

const Tag = Schema.Struct({
  Value: Schema.String.annotate({ description: "The value of the tag." }),
  Key: Schema.String.annotate({ description: "The key of the tag." }),
}).annotate({ description: "The tag of the stack.", identifier: "Tag" });

const AccessEndpoint = Schema.Struct({
  EndpointType: Schema.String.annotate({
    description: "The type of interface endpoint.",
  }),
  VpceId: Schema.String.annotate({
    description:
      "The identifier (ID) of the VPC in which the interface endpoint is used.",
  }),
}).annotate({
  description:
    "Describes an interface VPC endpoint (interface endpoint) that lets you create a private connection between the virtual private cloud (VPC) that you specify and AppStream 2.0. When you specify an interface endpoint for a stack, users of the stack can connect to AppStream 2.0 only through that endpoint. When you specify an interface endpoint for an image builder, administrators can connect to the image builder only through that endpoint.",
  identifier: "AccessEndpoint",
});

const UrlRedirectionConfig = Schema.Struct({
  Enabled: Schema.Boolean.annotate({
    description: "Specifies whether URL redirection is enabled or disabled.",
  }),
  AllowedUrls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "The URLs that are allowed for redirection.",
    }),
  ),
  DeniedUrls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "The URLs that are denied for redirection.",
    }),
  ),
}).annotate({
  description: "The configuration for URL redirection.",
  identifier: "UrlRedirectionConfig",
});

const ContentRedirection = Schema.Struct({
  HostToClient: Schema.optionalKey(UrlRedirectionConfig),
}).annotate({
  description: "The content redirection settings for the stack.",
  identifier: "ContentRedirection",
});

const AgentAccessSetting = Schema.Struct({
  AgentAction: Schema.String.annotate({
    description:
      "The agent action to configure. Valid values are COMPUTER_VISION, COMPUTER_INPUT, and FORWARD_MCP_TOOLS. COMPUTER_VISION allows agents to take screenshots of the desktop. COMPUTER_INPUT allows agents to click, type, and scroll on the desktop and requires COMPUTER_VISION to also be enabled. FORWARD_MCP_TOOLS allows agents to interact with applications and the desktop operating system through direct MCP calls rather than using computer use tools. Forwards MCP tools configured on the WorkSpaces application session to the agent.",
  }),
  Permission: Schema.String.annotate({
    description: "Whether the agent action is enabled or disabled.",
  }),
}).annotate({
  description:
    "A permission setting for an agent action. Each setting specifies an agent action and whether it is enabled or disabled.",
  identifier: "AgentAccessSetting",
});

const AgentAccessConfig = Schema.Struct({
  Settings: Schema.Array(AgentAccessSetting).annotate({
    description:
      "The list of agent access settings that define permissions for each agent action. You must specify at least one setting.",
  }),
  ScreenResolution: Schema.String.annotate({
    description: "The screen resolution for the agent streaming environment.",
  }),
  ScreenImageFormat: Schema.String.annotate({
    description: "The image format for agent screen captures.",
  }),
  S3BucketArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the Amazon S3 bucket where agent screenshots are stored. Required when ScreenshotsUploadEnabled is true.",
    }),
  ),
  ScreenshotsUploadEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether screenshot uploads to Amazon S3 are enabled for agent sessions.",
    }),
  ),
  UserControlMode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The user control mode for agent sessions. This setting determines how users can interact with agent sessions. Valid values are VIEW_ONLY, VIEW_STOP, and DISABLED.",
    }),
  ),
}).annotate({
  description:
    "The configuration for agent access on a stack. Agent access enables AI agents to interact with desktop applications during streaming sessions.",
  identifier: "AgentAccessConfig",
});

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "The description to display." }),
  ),
  StorageConnectors: Schema.optionalKey(
    Schema.Array(StorageConnector).annotate({
      description: "The storage connectors to enable.",
    }),
  ),
  DeleteStorageConnectors: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "This parameter has been deprecated. Deletes the storage connectors currently enabled for the stack.",
    }),
  ),
  EmbedHostDomains: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The domains where AppStream 2.0 streaming sessions can be embedded in an iframe. You must approve the domains that you want to host embedded AppStream 2.0 streaming sessions.",
    }),
  ),
  UserSettings: Schema.optionalKey(
    Schema.Array(UserSetting).annotate({
      description:
        "The actions that are enabled or disabled for users during their streaming sessions. By default, these actions are enabled.",
    }),
  ),
  AttributesToDelete: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "The stack attributes to delete.",
    }),
  ),
  RedirectURL: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URL that users are redirected to after their streaming session ends.",
    }),
  ),
  StreamingExperienceSettings: Schema.optionalKey(StreamingExperienceSettings),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the stack." }),
  ),
  FeedbackURL: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URL that users are redirected to after they click the Send Feedback link. If no URL is specified, no Send Feedback link is displayed.",
    }),
  ),
  ApplicationSettings: Schema.optionalKey(ApplicationSettings),
  DisplayName: Schema.optionalKey(
    Schema.String.annotate({ description: "The stack name to display." }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({ description: "An array of key-value pairs." }),
  ),
  AccessEndpoints: Schema.optionalKey(
    Schema.Array(AccessEndpoint).annotate({
      description:
        "The list of virtual private cloud (VPC) interface endpoint objects. Users of the stack can connect to AppStream 2.0 only through the specified endpoints.",
    }),
  ),
  ContentRedirection: Schema.optionalKey(ContentRedirection),
  AgentAccessConfig: Schema.optionalKey(AgentAccessConfig),
});

export type AWSStackProps = typeof AWSStackPropsSchema.Type;

export const AWSStackResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "appstream",
  resource: "stack",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Name"],
});

export const AWSStackPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSStackResourceSchema,
);

export type AWSStackOutputs = typeof AWSStackOutputsSchema.Type;

export const AWSStackOutputsSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the stack." }),
  ),
});

export type AWSStackRequest = typeof AWSStackRequestSchema.Type;

export const AWSStackRequestSchema = ResourceInputProperties;

/**
 * The AWSStackResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSStackResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appstream"),
  resource: Schema.tag("stack"),
});

/**
 * The AWSStackResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSStackResource<
  Props = AWSStackProps,
> extends ResourceDeclaration<typeof AWSStackResourceTypeSchema.Type, Props> {
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSStackOutputsSchema.fields.Name),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSStackOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSStackOutputsSchema.fields, name);
  }
}

/**
 * The createAWSStackDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSStackDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSStackResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSStackResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSStackResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSStackResource(fields);
}

/**
 * The AWSStack function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSStack = Effect.fn("AWSStack")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSStackProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSStackPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSStackResourceTypeSchema, {
    propsSchema: AWSStackPropsSchema,
    requestSchema: AWSStackRequestSchema,
    outputsSchema: AWSStackOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSStackResource = createAWSStackDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
