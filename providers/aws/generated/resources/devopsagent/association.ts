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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("\\d{12}", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[CGD][A-Z0-9]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[TE][A-Z0-9]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^https:\\/\\/[a-zA-Z0-9.-]+(?::[0-9]+)?(?:\\/.*)?$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]+$", "u"),
);

const AgentSpaceId = Schema.String.annotate({
  description: "The unique identifier of the AgentSpace",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "AgentSpaceId",
  }),
);

const ServiceId = Schema.String.annotate({
  description:
    "The identifier for the associated service. For SourceAws and Aws configurations, this must be 'aws'. For all other service types, this is a UUID generated from the RegisterService command",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "ServiceId",
  }),
);

const ResourceInputAlternatives = Schema.Literals([
  "AWS::CloudFormation::Stack",
  "AWS::ECR::Repository",
  "AWS::S3::Bucket",
  "AWS::S3::Object",
]).annotate({ description: "Resource type" });

const AWSResource = Schema.Struct({
  ResourceType: Schema.optionalKey(ResourceInputAlternatives),
  ResourceArn: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the resource",
  }),
  ResourceMetadata: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
      description: "Additional metadata for the resource",
    }),
  ),
}).annotate({
  description: "AWS resource definition",
  identifier: "AWSResource",
});

const AWSResourceList = Schema.Array(AWSResource).annotate({
  description: "List of AWS resources",
  identifier: "AWSResourceList",
});

const KeyValuePair = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_1,
  ),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_1,
  ),
}).annotate({
  description: "A key-value pair for tags",
  identifier: "KeyValuePair",
});

const AWSTagList = Schema.Array(KeyValuePair).annotate({
  description: "List of AWS tags as key-value pairs",
  identifier: "AWSTagList",
});

const SourceAwsConfiguration = Schema.Struct({
  AccountId: Schema.String.annotate({
    description: "AWS Account Id corresponding to provided resources",
  }).check(resourcePattern_2),
  AccountType: Schema.Literal("source").annotate({
    description: "Account Type 'source' for DevOpsAgent monitoring",
  }),
  AssumableRoleArn: Schema.String.annotate({
    description:
      "Role ARN to be assumed by DevOpsAgent to operate on behalf of customer",
  }),
  Resources: Schema.optionalKey(AWSResourceList),
  Tags: Schema.optionalKey(AWSTagList),
}).annotate({
  description: "AWS association for 'source' account",
  identifier: "SourceAwsConfiguration",
});

const AWSConfiguration = Schema.Struct({
  AccountId: Schema.String.annotate({
    description: "AWS Account Id corresponding to provided resources",
  }).check(resourcePattern_2),
  AccountType: Schema.Literal("monitor").annotate({
    description: "Account Type 'monitor' for DevOpsAgent monitoring",
  }),
  AssumableRoleArn: Schema.String.annotate({
    description:
      "Role ARN to be assumed by DevOpsAgent to operate on behalf of customer",
  }),
  Resources: Schema.optionalKey(AWSResourceList),
  Tags: Schema.optionalKey(AWSTagList),
}).annotate({
  description: "AWS association for 'monitor' account",
  identifier: "AWSConfiguration",
});

const GitHubConfiguration = Schema.Struct({
  RepoName: Schema.String.annotate({
    description: "Associated Github repo name",
  }),
  RepoId: Schema.String.annotate({ description: "Associated Github repo ID" }),
  Owner: Schema.String.annotate({ description: "Repository owner" }),
  OwnerType: Schema.Literals(["organization", "user"]).annotate({
    description: "Type of repository owner",
  }),
}).annotate({
  description: "GitHub repository integration configuration",
  identifier: "GitHubConfiguration",
});

const ResourceInputProperties = Schema.Struct({
  GitHub: GitHubConfiguration,
}).annotate({
  description:
    "The configuration that directs how AgentSpace interacts with the given service",
});

const SlackChannel = Schema.Struct({
  ChannelName: Schema.optionalKey(
    Schema.String.annotate({ description: "Slack channel name" }),
  ),
  ChannelId: Schema.String.annotate({ description: "Slack channel ID" }).check(
    Schema.isMinCodePoints(8),
    Schema.isMaxCodePoints(16),
    resourcePattern_3,
  ),
}).annotate({
  description: "Slack channel configuration",
  identifier: "SlackChannel",
});

const SlackTransmissionTarget = Schema.Struct({
  IncidentResponseTarget: SlackChannel,
}).annotate({
  description: "Transmission targets for agent notifications",
  identifier: "SlackTransmissionTarget",
});

const SlackConfiguration = Schema.Struct({
  WorkspaceId: Schema.String.annotate({
    description: "Associated Slack workspace ID",
  }).check(resourcePattern_4),
  WorkspaceName: Schema.String.annotate({
    description: "Associated Slack workspace name",
  }),
  TransmissionTarget: SlackTransmissionTarget,
}).annotate({
  description: "Slack workspace integration configuration",
  identifier: "SlackConfiguration",
});

const ResourceInputProperties_1 = Schema.Struct({
  Slack: SlackConfiguration,
}).annotate({
  description:
    "The configuration that directs how AgentSpace interacts with the given service",
});

const DynatraceConfiguration = Schema.Struct({
  EnvId: Schema.String.annotate({ description: "Dynatrace environment id" }),
  Resources: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "List of Dynatrace resources to monitor",
    }),
  ),
  EnableWebhookUpdates: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When set to true, enables the Agent Space to create and update webhooks for receiving notifications and events from the service",
    }),
  ),
}).annotate({
  description: "Dynatrace monitoring configuration",
  identifier: "DynatraceConfiguration",
});

const ResourceInputProperties_2 = Schema.Struct({
  Dynatrace: DynatraceConfiguration,
}).annotate({
  description:
    "The configuration that directs how AgentSpace interacts with the given service",
});

const ServiceNowConfiguration = Schema.Struct({
  InstanceId: Schema.optionalKey(
    Schema.String.annotate({ description: "ServiceNow instance ID" }),
  ),
  EnableWebhookUpdates: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When set to true, enables the Agent Space to create and update webhooks for receiving notifications and events from the service",
    }),
  ),
}).annotate({
  description: "ServiceNow integration configuration",
  identifier: "ServiceNowConfiguration",
});

const ResourceInputProperties_3 = Schema.Struct({
  ServiceNow: ServiceNowConfiguration,
}).annotate({
  description:
    "The configuration that directs how AgentSpace interacts with the given service",
});

const MCPServerConfiguration = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the MCP server" }).check(
      resourcePattern_5,
    ),
  ),
  Endpoint: Schema.optionalKey(
    Schema.String.annotate({ description: "MCP server endpoint URL" }).check(
      resourcePattern_6,
    ),
  ),
  Tools: Schema.Array(Schema.String.check(resourcePattern_5)).annotate({
    description: "List of MCP tools that can be used with the association",
  }),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the MCP server",
    }),
  ),
  EnableWebhookUpdates: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When set to true, enables the Agent Space to create and update webhooks for receiving notifications and events from the service",
    }),
  ),
}).annotate({
  description: "MCP server configuration",
  identifier: "MCPServerConfiguration",
});

const ResourceInputProperties_4 = Schema.Struct({
  MCPServer: MCPServerConfiguration,
}).annotate({
  description:
    "The configuration that directs how AgentSpace interacts with the given service",
});

const GitLabConfiguration = Schema.Struct({
  ProjectId: Schema.String.annotate({
    description: "GitLab numeric project ID",
  }),
  ProjectPath: Schema.String.annotate({
    description: "Full GitLab project path (e.g., namespace/project-name)",
  }),
  InstanceIdentifier: Schema.optionalKey(
    Schema.String.annotate({ description: "GitLab instance identifier" }),
  ),
  EnableWebhookUpdates: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When set to true, enables the Agent Space to create and update webhooks for receiving notifications and events from the service",
    }),
  ),
}).annotate({
  description: "GitLab project integration configuration",
  identifier: "GitLabConfiguration",
});

const ResourceInputProperties_5 = Schema.Struct({
  GitLab: GitLabConfiguration,
}).annotate({
  description:
    "The configuration that directs how AgentSpace interacts with the given service",
});

const MCPServerDatadogConfiguration = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the MCP server" }).check(
      resourcePattern_5,
    ),
  ),
  Endpoint: Schema.optionalKey(
    Schema.String.annotate({ description: "MCP server endpoint URL" }).check(
      resourcePattern_6,
    ),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the MCP server",
    }),
  ),
  EnableWebhookUpdates: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When set to true, enables the Agent Space to create and update webhooks for receiving notifications and events from the service",
    }),
  ),
}).annotate({
  description: "Datadog MCP server configuration",
  identifier: "MCPServerDatadogConfiguration",
});

const ResourceInputProperties_6 = Schema.Struct({
  MCPServerDatadog: MCPServerDatadogConfiguration,
}).annotate({
  description:
    "The configuration that directs how AgentSpace interacts with the given service",
});

const MCPServerSplunkConfiguration = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the MCP server" }).check(
      resourcePattern_5,
    ),
  ),
  Endpoint: Schema.optionalKey(
    Schema.String.annotate({ description: "MCP server endpoint URL" }).check(
      resourcePattern_6,
    ),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the MCP server",
    }),
  ),
  EnableWebhookUpdates: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When set to true, enables the Agent Space to create and update webhooks for receiving notifications and events from the service",
    }),
  ),
}).annotate({
  description: "Splunk MCP server configuration",
  identifier: "MCPServerSplunkConfiguration",
});

const ResourceInputProperties_7 = Schema.Struct({
  MCPServerSplunk: MCPServerSplunkConfiguration,
}).annotate({
  description:
    "The configuration that directs how AgentSpace interacts with the given service",
});

const MCPServerNewRelicConfiguration = Schema.Struct({
  AccountId: Schema.String.annotate({
    description: "New Relic Account ID",
  }).check(Schema.isMinCodePoints(6), resourcePattern_7),
  Endpoint: Schema.String.annotate({
    description:
      "MCP server endpoint URL (e.g., https://mcp.newrelic.com/mcp/)",
  }).check(resourcePattern_6),
}).annotate({
  description: "NewRelic MCP server configuration",
  identifier: "MCPServerNewRelicConfiguration",
});

const ResourceInputProperties_8 = Schema.Struct({
  MCPServerNewRelic: MCPServerNewRelicConfiguration,
}).annotate({
  description:
    "The configuration that directs how AgentSpace interacts with the given service",
});

const MCPServerGrafanaConfiguration = Schema.Struct({
  Endpoint: Schema.String.annotate({
    description: "MCP server endpoint URL",
  }).check(resourcePattern_6),
  Tools: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        "alerting",
        "annotations",
        "asserts",
        "cloudwatch",
        "dashboard",
        "datasource",
        "elasticsearch",
        "examples",
        "incident",
        "loki",
        "navigation",
        "oncall",
        "prometheus",
        "pyroscope",
        "rendering",
        "runpanelquery",
        "search",
        "searchlogs",
        "sift",
      ]),
    ).annotate({
      description:
        "List of tool categories to enable for the Grafana MCP server",
    }),
  ),
  EnableWebhookUpdates: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When set to true, enables the Agent Space to create and update webhooks for receiving notifications and events from the service",
    }),
  ),
}).annotate({
  description: "Grafana MCP server configuration",
  identifier: "MCPServerGrafanaConfiguration",
});

const ResourceInputProperties_9 = Schema.Struct({
  MCPServerGrafana: MCPServerGrafanaConfiguration,
}).annotate({
  description:
    "The configuration that directs how AgentSpace interacts with the given service",
});

const PagerDutyConfiguration = Schema.Struct({
  Services: Schema.Array(Schema.String).annotate({
    description: "List of PagerDuty service IDs available for the association",
  }),
  CustomerEmail: Schema.String.annotate({
    description: "Email to be used in PagerDuty API header",
  }),
  EnableWebhookUpdates: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When set to true, enables the Agent Space to create and update webhooks for receiving notifications and events from the service",
    }),
  ),
}).annotate({
  description: "PagerDuty integration configuration",
  identifier: "PagerDutyConfiguration",
});

const ResourceInputProperties_10 = Schema.Struct({
  PagerDuty: PagerDutyConfiguration,
}).annotate({
  description:
    "The configuration that directs how AgentSpace interacts with the given service",
});

const EventChannelConfiguration = Schema.Struct({
  EnableWebhookUpdates: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When set to true, enables the Agent Space to create and update webhooks for receiving notifications and events from the service",
    }),
  ),
}).annotate({
  description: "EventChannelconfiguration",
  identifier: "EventChannelConfiguration",
});

const ResourceInputProperties_11 = Schema.Struct({
  EventChannel: EventChannelConfiguration,
}).annotate({
  description:
    "The configuration that directs how AgentSpace interacts with the given service",
});

const AzureConfiguration = Schema.Struct({
  SubscriptionId: Schema.String.annotate({
    description: "Azure subscription ID corresponding to provided resources",
  }),
}).annotate({
  description: "Azure subscription integration configuration",
  identifier: "AzureConfiguration",
});

const ResourceInputProperties_12 = Schema.Struct({
  Azure: AzureConfiguration,
}).annotate({
  description:
    "The configuration that directs how AgentSpace interacts with the given service",
});

const MCPServerSigV4Configuration = Schema.Struct({
  Tools: Schema.Array(Schema.String.check(resourcePattern_5)).annotate({
    description: "List of MCP tools available for the association",
  }),
}).annotate({
  description: "SigV4-authenticated MCP server configuration",
  identifier: "MCPServerSigV4Configuration",
});

const ResourceInputProperties_13 = Schema.Struct({
  MCPServerSigV4: MCPServerSigV4Configuration,
}).annotate({
  description:
    "The configuration that directs how AgentSpace interacts with the given service",
});

const ServiceConfiguration = Schema.Union(
  [
    Schema.Struct({ SourceAws: SourceAwsConfiguration }).annotate({
      description:
        "The configuration that directs how AgentSpace interacts with the given service",
    }),
    Schema.Struct({ Aws: AWSConfiguration }).annotate({
      description:
        "The configuration that directs how AgentSpace interacts with the given service",
    }),
    ResourceInputProperties,
    ResourceInputProperties_1,
    ResourceInputProperties_2,
    ResourceInputProperties_3,
    ResourceInputProperties_4,
    ResourceInputProperties_5,
    ResourceInputProperties_6,
    ResourceInputProperties_7,
    ResourceInputProperties_8,
    ResourceInputProperties_9,
    ResourceInputProperties_10,
    ResourceInputProperties_11,
    ResourceInputProperties_12,
    ResourceInputProperties_13,
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ServiceConfiguration" });

const AssociationId = Schema.String.annotate({
  description: "The unique identifier of the association",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "AssociationId",
  }),
);

const ResourceInputItems = Schema.Array(AssociationId).annotate({
  description: "Set of linked association IDs for parent-child relationships",
});

const AWSResource_1 = Schema.Struct({
  ResourceType: Schema.optionalKey(ResourceInputAlternatives),
  ResourceArn: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the resource",
  }),
  ResourceMetadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({ description: "Additional metadata for the resource" }),
  ),
}).annotate({
  description: "AWS resource definition",
  identifier: "AWSResource_1",
});

const AWSResourceList_1 = Schema.Array(AWSResource_1).annotate({
  description: "List of AWS resources",
  identifier: "AWSResourceList_1",
});

const SourceAwsConfiguration_1 = Schema.Struct({
  AccountId: Schema.String.annotate({
    description: "AWS Account Id corresponding to provided resources",
  }).check(resourcePattern_2),
  AccountType: Schema.Literal("source").annotate({
    description: "Account Type 'source' for DevOpsAgent monitoring",
  }),
  AssumableRoleArn: Schema.String.annotate({
    description:
      "Role ARN to be assumed by DevOpsAgent to operate on behalf of customer",
  }),
  Resources: Schema.optionalKey(AWSResourceList_1),
  Tags: Schema.optionalKey(AWSTagList),
}).annotate({
  description: "AWS association for 'source' account",
  identifier: "SourceAwsConfiguration_1",
});

const AWSConfiguration_1 = Schema.Struct({
  AccountId: Schema.String.annotate({
    description: "AWS Account Id corresponding to provided resources",
  }).check(resourcePattern_2),
  AccountType: Schema.Literal("monitor").annotate({
    description: "Account Type 'monitor' for DevOpsAgent monitoring",
  }),
  AssumableRoleArn: Schema.String.annotate({
    description:
      "Role ARN to be assumed by DevOpsAgent to operate on behalf of customer",
  }),
  Resources: Schema.optionalKey(AWSResourceList_1),
  Tags: Schema.optionalKey(AWSTagList),
}).annotate({
  description: "AWS association for 'monitor' account",
  identifier: "AWSConfiguration_1",
});

const ServiceConfiguration_1 = Schema.Union(
  [
    Schema.Struct({ SourceAws: SourceAwsConfiguration_1 }).annotate({
      description:
        "The configuration that directs how AgentSpace interacts with the given service",
    }),
    Schema.Struct({ Aws: AWSConfiguration_1 }).annotate({
      description:
        "The configuration that directs how AgentSpace interacts with the given service",
    }),
    ResourceInputProperties,
    ResourceInputProperties_1,
    ResourceInputProperties_2,
    ResourceInputProperties_3,
    ResourceInputProperties_4,
    ResourceInputProperties_5,
    ResourceInputProperties_6,
    ResourceInputProperties_7,
    ResourceInputProperties_8,
    ResourceInputProperties_9,
    ResourceInputProperties_10,
    ResourceInputProperties_11,
    ResourceInputProperties_12,
    ResourceInputProperties_13,
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ServiceConfiguration_1" });

export type AWSAssociationProps = typeof AWSAssociationPropsSchema.Type;

export const AWSAssociationResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "devopsagent",
    resource: "association",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["AgentSpaceId"]],
    },
    primaryIdentifier: [
      "/properties/AgentSpaceId",
      "/properties/AssociationId",
    ],
  },
);

export const AWSAssociationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AgentSpaceId: AgentSpaceId,
    ServiceId: ServiceId,
    Configuration: ServiceConfiguration,
    LinkedAssociationIds: Schema.optionalKey(ResourceInputItems),
  }),
  AWSAssociationResourceSchema,
);

export type AWSAssociationOutputs = typeof AWSAssociationOutputsSchema.Type;

export const AWSAssociationOutputsSchema = Schema.Struct({
  AssociationId: Schema.optionalKey(AssociationId),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the association was created",
      format: "date-time",
    }),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the association was last updated",
      format: "date-time",
    }),
  ),
  AgentSpaceId: AgentSpaceId,
});

export type AWSAssociationRequest = typeof AWSAssociationRequestSchema.Type;

export const AWSAssociationRequestSchema = Schema.Struct({
  AgentSpaceId: AgentSpaceId,
  ServiceId: ServiceId,
  Configuration: ServiceConfiguration_1,
  LinkedAssociationIds: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("devopsagent"),
  resource: Schema.tag("association"),
});

/**
 * The AWSAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAssociationResource<
  Props = AWSAssociationProps,
> extends ResourceDeclaration<
  typeof AWSAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The AssociationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssociationId() {
    return this.readOutput(
      "AssociationId",
      Schema.requiredKey(AWSAssociationOutputsSchema.fields.AssociationId),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSAssociationOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSAssociationOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The AgentSpaceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AgentSpaceId() {
    return this.readOutput(
      "AgentSpaceId",
      AWSAssociationOutputsSchema.fields.AgentSpaceId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAssociationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAssociationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAssociationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAssociationResource(fields);
}

/**
 * The AWSAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAssociation = Effect.fn("AWSAssociation")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAssociationPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAssociationResourceTypeSchema,
    {
      propsSchema: AWSAssociationPropsSchema,
      requestSchema: AWSAssociationRequestSchema,
      outputsSchema: AWSAssociationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAssociationResource = createAWSAssociationDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
