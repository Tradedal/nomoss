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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^(DRAFT|[0-9]{0,4}[1-9][0-9]{0,4})$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s._:/=+@-]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^([0-9a-zA-Z][_-]?){1,100}$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-zA-Z]{10}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(|-cn|-us-gov):bedrock:[a-z0-9-]{1,20}:[0-9]{12}:agent-alias\\/[0-9a-zA-Z]{10}\\/[0-9a-zA-Z]{10}$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^(\\bTSTALIASID\\b|[0-9a-zA-Z]+)$", "u"),
);

const AgentAliasRoutingConfigurationListItem = Schema.Struct({
  AgentVersion: Schema.String.annotate({ description: "Agent Version." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(5),
    resourcePattern_1,
  ),
}).annotate({
  description: "Details about the routing configuration for an Agent alias.",
  identifier: "AgentAliasRoutingConfigurationListItem",
});

const ResourceInputItems = Schema.Array(AgentAliasRoutingConfigurationListItem)
  .annotate({ description: "Routing configuration for an Agent alias." })
  .check(Schema.isMaxLength(1));

const TagsMap = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.Union([
    Schema.String.annotate({ description: "Value of a tag" }).check(
      Schema.isMaxCodePoints(256),
      resourcePattern_2,
    ),
    ResourceOutputSchema(
      Schema.String.annotate({ description: "Value of a tag" }).check(
        Schema.isMaxCodePoints(256),
        resourcePattern_2,
      ),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({
  description: "A map of tag keys and values",
  identifier: "TagsMap",
});

const AgentAliasHistoryEvent = Schema.Struct({
  RoutingConfiguration: Schema.optionalKey(
    Schema.Array(AgentAliasRoutingConfigurationListItem)
      .annotate({ description: "Routing configuration for an Agent alias." })
      .check(Schema.isMaxLength(1)),
  ),
  EndDate: Schema.optionalKey(
    Schema.String.annotate({ description: "Time Stamp." }),
  ),
  StartDate: Schema.optionalKey(
    Schema.String.annotate({ description: "Time Stamp." }),
  ),
}).annotate({
  description: "History event for an alias for an Agent.",
  identifier: "AgentAliasHistoryEvent",
});

const AgentAliasStatus = Schema.Literals([
  "CREATING",
  "PREPARED",
  "FAILED",
  "UPDATING",
  "DELETING",
]).annotate({
  description: "The statuses an Agent Alias can be in.",
  identifier: "AgentAliasStatus",
});

const TagsMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.String.annotate({ description: "Value of a tag" }).check(
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
).annotate({
  description: "A map of tag keys and values",
  identifier: "TagsMap_1",
});

export type AWSAgentAliasProps = typeof AWSAgentAliasPropsSchema.Type;

export const AWSAgentAliasResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "bedrock",
  resource: "agentalias",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["AgentId"]],
  },
  primaryIdentifier: ["/properties/AgentId", "/properties/AgentAliasId"],
});

export const AWSAgentAliasPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AgentAliasName: Schema.String.annotate({
      description: "Name for a resource.",
    }).check(resourcePattern_3),
    AgentId: Schema.String.annotate({
      description: "Identifier for a resource.",
    }).check(resourcePattern_4),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "Description of the Resource.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(200)),
    ),
    RoutingConfiguration: Schema.optionalKey(ResourceInputItems),
    Tags: Schema.optionalKey(TagsMap),
  }),
  AWSAgentAliasResourceSchema,
);

export type AWSAgentAliasOutputs = typeof AWSAgentAliasOutputsSchema.Type;

export const AWSAgentAliasOutputsSchema = Schema.Struct({
  AgentAliasArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Arn representation of the Agent Alias.",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_5),
  ),
  AgentAliasHistoryEvents: Schema.optionalKey(
    Schema.Array(AgentAliasHistoryEvent)
      .annotate({
        description: "The list of history events for an alias for an Agent.",
      })
      .check(Schema.isMaxLength(10)),
  ),
  AgentAliasId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Id for an Agent Alias generated at the server side.",
    }).check(
      Schema.isMinCodePoints(10),
      Schema.isMaxCodePoints(10),
      resourcePattern_6,
    ),
  ),
  AgentAliasStatus: Schema.optionalKey(AgentAliasStatus),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({ description: "Time Stamp." }),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({ description: "Time Stamp." }),
  ),
  AgentId: Schema.String.annotate({
    description: "Identifier for a resource.",
  }).check(resourcePattern_4),
});

export type AWSAgentAliasRequest = typeof AWSAgentAliasRequestSchema.Type;

export const AWSAgentAliasRequestSchema = Schema.Struct({
  AgentAliasName: Schema.String.annotate({
    description: "Name for a resource.",
  }).check(resourcePattern_3),
  AgentId: Schema.String.annotate({
    description: "Identifier for a resource.",
  }).check(resourcePattern_4),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Description of the Resource.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(200)),
  ),
  RoutingConfiguration: Schema.optionalKey(ResourceInputItems),
  Tags: Schema.optionalKey(TagsMap_1),
});

/**
 * The AWSAgentAliasResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAgentAliasResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrock"),
  resource: Schema.tag("agentalias"),
});

/**
 * The AWSAgentAliasResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAgentAliasResource<
  Props = AWSAgentAliasProps,
> extends ResourceDeclaration<
  typeof AWSAgentAliasResourceTypeSchema.Type,
  Props
> {
  /**
   * The AgentAliasArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AgentAliasArn() {
    return this.readOutput(
      "AgentAliasArn",
      Schema.requiredKey(AWSAgentAliasOutputsSchema.fields.AgentAliasArn),
    );
  }
  /**
   * The AgentAliasHistoryEvents getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AgentAliasHistoryEvents() {
    return this.readOutput(
      "AgentAliasHistoryEvents",
      Schema.requiredKey(
        AWSAgentAliasOutputsSchema.fields.AgentAliasHistoryEvents,
      ),
    );
  }
  /**
   * The AgentAliasId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AgentAliasId() {
    return this.readOutput(
      "AgentAliasId",
      Schema.requiredKey(AWSAgentAliasOutputsSchema.fields.AgentAliasId),
    );
  }
  /**
   * The AgentAliasStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AgentAliasStatus() {
    return this.readOutput(
      "AgentAliasStatus",
      Schema.requiredKey(AWSAgentAliasOutputsSchema.fields.AgentAliasStatus),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSAgentAliasOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSAgentAliasOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The AgentId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AgentId() {
    return this.readOutput(
      "AgentId",
      AWSAgentAliasOutputsSchema.fields.AgentId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAgentAliasOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAgentAliasOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAgentAliasDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAgentAliasDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAgentAliasResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAgentAliasResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAgentAliasResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAgentAliasResource(fields);
}

/**
 * The AWSAgentAlias function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAgentAlias = Effect.fn("AWSAgentAlias")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAgentAliasProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAgentAliasPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAgentAliasResourceTypeSchema,
    {
      propsSchema: AWSAgentAliasPropsSchema,
      requestSchema: AWSAgentAliasRequestSchema,
      outputsSchema: AWSAgentAliasOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAgentAliasResource = createAWSAgentAliasDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
