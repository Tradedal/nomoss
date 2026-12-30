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
  new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]{0,99}-[a-zA-Z0-9]{10}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]{0,47}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^([1-9][0-9]{0,4})$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s._:/=+@-]*$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws(?:-cn|-us-gov|-iso(?:-[bef])?)?):bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:runtime\\/[a-zA-Z0-9_-]+\\/runtime-endpoint\\/[a-zA-Z0-9_-]+$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws(?:-cn|-us-gov|-iso(?:-[bef])?)?):bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:runtime\\/[a-zA-Z][a-zA-Z0-9_]{0,99}-[a-zA-Z0-9]{10}$",
    "u",
  ),
);

const AgentRuntimeId = Schema.String.annotate({
  description: "The ID of the parent Agent Runtime",
}).check(
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^[a-zA-Z][a-zA-Z0-9_]{0,99}-[a-zA-Z0-9]{10}$",
    identifier: "AgentRuntimeId",
  }),
);

const EndpointName = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(48),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z][a-zA-Z0-9_]{0,47}$",
    identifier: "EndpointName",
  }),
);

const AgentRuntimeVersion = Schema.String.check(
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp ^([1-9][0-9]{0,4})$",
    identifier: "AgentRuntimeVersion",
  }),
);

const AgentEndpointDescription = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256).annotate({
    expected: "a string with at most 256 code points",
    identifier: "AgentEndpointDescription",
  }),
);

const TagsMap = Schema.Record(
  Schema.String.check(resourcePattern_4),
  Schema.Union([
    Schema.String.annotate({ description: "Value of a tag" }).check(
      Schema.isMaxCodePoints(256),
      resourcePattern_4,
    ),
    ResourceOutputSchema(
      Schema.String.annotate({ description: "Value of a tag" }).check(
        Schema.isMaxCodePoints(256),
        resourcePattern_4,
      ),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({
  description: "A map of tag keys and values",
  identifier: "TagsMap",
});

const AgentRuntimeEndpointId = Schema.String.annotate({
  description: "The unique ID of the Agent Runtime Endpoint itself",
}).check(
  resourcePattern_5.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9_-]+$",
    identifier: "AgentRuntimeEndpointId",
  }),
);

const AgentRuntimeEndpointArn = Schema.String.check(
  resourcePattern_6.annotate({
    expected:
      "a string matching the RegExp ^arn:(aws(?:-cn|-us-gov|-iso(?:-[bef])?)?):bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:runtime\\/[a-zA-Z0-9_-]+\\/runtime-endpoint\\/[a-zA-Z0-9_-]+$",
    identifier: "AgentRuntimeEndpointArn",
  }),
);

const AgentRuntimeArn = Schema.String.check(
  resourcePattern_7.annotate({
    expected:
      "a string matching the RegExp ^arn:(aws(?:-cn|-us-gov|-iso(?:-[bef])?)?):bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:runtime\\/[a-zA-Z][a-zA-Z0-9_]{0,99}-[a-zA-Z0-9]{10}$",
    identifier: "AgentRuntimeArn",
  }),
);

const AgentRuntimeEndpointStatus = Schema.Literals([
  "CREATING",
  "CREATE_FAILED",
  "UPDATING",
  "UPDATE_FAILED",
  "READY",
  "DELETING",
]).annotate({ identifier: "AgentRuntimeEndpointStatus" });

const DateTimestamp = Schema.String.annotate({
  format: "date-time",
  identifier: "DateTimestamp",
});

const TagsMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_4),
  Schema.String.annotate({ description: "Value of a tag" }).check(
    Schema.isMaxCodePoints(256),
    resourcePattern_4,
  ),
).annotate({
  description: "A map of tag keys and values",
  identifier: "TagsMap_1",
});

export type AWSRuntimeEndpointProps = typeof AWSRuntimeEndpointPropsSchema.Type;

export const AWSRuntimeEndpointResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "bedrockagentcore",
    resource: "runtimeendpoint",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["AgentRuntimeId"], ["Name"]],
    },
    primaryIdentifier: ["/properties/AgentRuntimeEndpointArn"],
  });

export const AWSRuntimeEndpointPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AgentRuntimeId: AgentRuntimeId,
    Name: EndpointName,
    AgentRuntimeVersion: Schema.optionalKey(AgentRuntimeVersion),
    Description: Schema.optionalKey(AgentEndpointDescription),
    Tags: Schema.optionalKey(TagsMap),
  }),
  AWSRuntimeEndpointResourceSchema,
);

export type AWSRuntimeEndpointOutputs =
  typeof AWSRuntimeEndpointOutputsSchema.Type;

export const AWSRuntimeEndpointOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(AgentRuntimeEndpointId),
  AgentRuntimeEndpointArn: Schema.optionalKey(AgentRuntimeEndpointArn),
  AgentRuntimeArn: Schema.optionalKey(AgentRuntimeArn),
  Status: Schema.optionalKey(AgentRuntimeEndpointStatus),
  CreatedAt: Schema.optionalKey(DateTimestamp),
  LastUpdatedAt: Schema.optionalKey(DateTimestamp),
  FailureReason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The reason for failure if the endpoint is in a failed state",
    }),
  ),
  TargetVersion: Schema.optionalKey(AgentRuntimeVersion),
  LiveVersion: Schema.optionalKey(AgentRuntimeVersion),
});

export type AWSRuntimeEndpointRequest =
  typeof AWSRuntimeEndpointRequestSchema.Type;

export const AWSRuntimeEndpointRequestSchema = Schema.Struct({
  AgentRuntimeId: AgentRuntimeId,
  Name: EndpointName,
  AgentRuntimeVersion: Schema.optionalKey(AgentRuntimeVersion),
  Description: Schema.optionalKey(AgentEndpointDescription),
  Tags: Schema.optionalKey(TagsMap_1),
});

/**
 * The AWSRuntimeEndpointResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRuntimeEndpointResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrockagentcore"),
  resource: Schema.tag("runtimeendpoint"),
});

/**
 * The AWSRuntimeEndpointResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRuntimeEndpointResource<
  Props = AWSRuntimeEndpointProps,
> extends ResourceDeclaration<
  typeof AWSRuntimeEndpointResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSRuntimeEndpointOutputsSchema.fields.Id),
    );
  }
  /**
   * The AgentRuntimeEndpointArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AgentRuntimeEndpointArn() {
    return this.readOutput(
      "AgentRuntimeEndpointArn",
      Schema.requiredKey(
        AWSRuntimeEndpointOutputsSchema.fields.AgentRuntimeEndpointArn,
      ),
    );
  }
  /**
   * The AgentRuntimeArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AgentRuntimeArn() {
    return this.readOutput(
      "AgentRuntimeArn",
      Schema.requiredKey(
        AWSRuntimeEndpointOutputsSchema.fields.AgentRuntimeArn,
      ),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSRuntimeEndpointOutputsSchema.fields.Status),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSRuntimeEndpointOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The LastUpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedAt() {
    return this.readOutput(
      "LastUpdatedAt",
      Schema.requiredKey(AWSRuntimeEndpointOutputsSchema.fields.LastUpdatedAt),
    );
  }
  /**
   * The FailureReason getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FailureReason() {
    return this.readOutput(
      "FailureReason",
      Schema.requiredKey(AWSRuntimeEndpointOutputsSchema.fields.FailureReason),
    );
  }
  /**
   * The TargetVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TargetVersion() {
    return this.readOutput(
      "TargetVersion",
      Schema.requiredKey(AWSRuntimeEndpointOutputsSchema.fields.TargetVersion),
    );
  }
  /**
   * The LiveVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LiveVersion() {
    return this.readOutput(
      "LiveVersion",
      Schema.requiredKey(AWSRuntimeEndpointOutputsSchema.fields.LiveVersion),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRuntimeEndpointOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSRuntimeEndpointOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRuntimeEndpointDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRuntimeEndpointDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRuntimeEndpointResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRuntimeEndpointResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRuntimeEndpointResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRuntimeEndpointResource(fields);
}

/**
 * The AWSRuntimeEndpoint function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRuntimeEndpoint = Effect.fn("AWSRuntimeEndpoint")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSRuntimeEndpointProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSRuntimeEndpointPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSRuntimeEndpointResourceTypeSchema,
      {
        propsSchema: AWSRuntimeEndpointPropsSchema,
        requestSchema: AWSRuntimeEndpointRequestSchema,
        outputsSchema: AWSRuntimeEndpointOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSRuntimeEndpointResource =
      createAWSRuntimeEndpointDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
