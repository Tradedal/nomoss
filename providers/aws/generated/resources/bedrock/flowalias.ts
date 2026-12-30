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
  new globalThis.RegExp(
    "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:flow\\/[0-9a-zA-Z]{10}$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^([0-9a-zA-Z][_-]?){1,100}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:flow\\/[0-9a-zA-Z]{10}\\/alias\\/[0-9a-zA-Z]{10}$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[0-9a-zA-Z]{10}$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^(\\bTSTALIASID\\b|[0-9a-zA-Z]+)$", "u"),
);

const ConcurrencyType = Schema.Literals(["Automatic", "Manual"]).annotate({
  identifier: "ConcurrencyType",
});

const FlowAliasConcurrencyConfiguration = Schema.Struct({
  Type: ConcurrencyType,
  MaxConcurrency: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Number of nodes executed concurrently at a time",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
}).annotate({ identifier: "FlowAliasConcurrencyConfiguration" });

const FlowAliasRoutingConfigurationListItem = Schema.Struct({
  FlowVersion: Schema.optionalKey(
    Schema.String.annotate({ description: "Version." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(5),
      resourcePattern_1,
    ),
  ),
}).annotate({
  description: "Details about the routing configuration for a Flow alias.",
  identifier: "FlowAliasRoutingConfigurationListItem",
});

const ResourceInputItems = Schema.Array(FlowAliasRoutingConfigurationListItem)
  .annotate({ description: "Routing configuration for a Flow alias." })
  .check(Schema.isMinLength(1), Schema.isMaxLength(1));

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

export type AWSFlowAliasProps = typeof AWSFlowAliasPropsSchema.Type;

export const AWSFlowAliasResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "bedrock",
  resource: "flowalias",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["FlowArn"]],
  },
  primaryIdentifier: ["/properties/Arn", "/properties/FlowArn"],
});

export const AWSFlowAliasPropsSchema = annotateResourceSchema(
  Schema.Struct({
    FlowArn: Schema.String.annotate({
      description: "Arn representation of the Flow",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_3),
    ConcurrencyConfiguration: Schema.optionalKey(
      FlowAliasConcurrencyConfiguration,
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "Description of the Resource.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(200)),
    ),
    Name: Schema.String.annotate({ description: "Name for a resource." }).check(
      resourcePattern_4,
    ),
    RoutingConfiguration: ResourceInputItems,
    Tags: Schema.optionalKey(TagsMap),
  }),
  AWSFlowAliasResourceSchema,
);

export type AWSFlowAliasOutputs = typeof AWSFlowAliasOutputsSchema.Type;

export const AWSFlowAliasOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "Arn of the Flow Alias" }).check(
      Schema.isMaxCodePoints(2048),
      resourcePattern_5,
    ),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({ description: "Time Stamp.", format: "date-time" }),
  ),
  FlowId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Identifier for a flow resource.",
    }).check(resourcePattern_6),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "Id for a Flow Alias generated at the server side.",
    }).check(
      Schema.isMinCodePoints(10),
      Schema.isMaxCodePoints(10),
      resourcePattern_7,
    ),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({ description: "Time Stamp.", format: "date-time" }),
  ),
  FlowArn: Schema.String.annotate({
    description: "Arn representation of the Flow",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_3),
});

export type AWSFlowAliasRequest = typeof AWSFlowAliasRequestSchema.Type;

export const AWSFlowAliasRequestSchema = Schema.Struct({
  FlowArn: Schema.String.annotate({
    description: "Arn representation of the Flow",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_3),
  ConcurrencyConfiguration: Schema.optionalKey(
    FlowAliasConcurrencyConfiguration,
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Description of the Resource.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(200)),
  ),
  Name: Schema.String.annotate({ description: "Name for a resource." }).check(
    resourcePattern_4,
  ),
  RoutingConfiguration: ResourceInputItems,
  Tags: Schema.optionalKey(TagsMap_1),
});

/**
 * The AWSFlowAliasResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFlowAliasResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrock"),
  resource: Schema.tag("flowalias"),
});

/**
 * The AWSFlowAliasResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFlowAliasResource<
  Props = AWSFlowAliasProps,
> extends ResourceDeclaration<
  typeof AWSFlowAliasResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSFlowAliasOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSFlowAliasOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The FlowId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FlowId() {
    return this.readOutput(
      "FlowId",
      Schema.requiredKey(AWSFlowAliasOutputsSchema.fields.FlowId),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSFlowAliasOutputsSchema.fields.Id),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSFlowAliasOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The FlowArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FlowArn() {
    return this.readOutput("FlowArn", AWSFlowAliasOutputsSchema.fields.FlowArn);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFlowAliasOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSFlowAliasOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFlowAliasDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFlowAliasDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSFlowAliasResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFlowAliasResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFlowAliasResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFlowAliasResource(fields);
}

/**
 * The AWSFlowAlias function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFlowAlias = Effect.fn("AWSFlowAlias")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFlowAliasProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSFlowAliasPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSFlowAliasResourceTypeSchema,
    {
      propsSchema: AWSFlowAliasPropsSchema,
      requestSchema: AWSFlowAliasRequestSchema,
      outputsSchema: AWSFlowAliasOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSFlowAliasResource = createAWSFlowAliasDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
