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
    "(^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}::foundation-model\\/[a-z0-9-]{1,63}[.]{1}([a-z0-9-]{1,63}[.]){0,2}[a-z0-9-]{1,63}([:][a-z0-9-]{1,63}){0,2})|(^arn:aws(|-us-gov|-cn|-iso|-iso-b):bedrock:(|[0-9a-z-]{0,20}):(|[0-9]{12}):(inference-profile|application-inference-profile)\\/[a-zA-Z0-9-:.]+)$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s._:/=+@-]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^([0-9a-zA-Z:.][ _-]?)+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^([0-9a-zA-Z][ _-]?)+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:(default-)?prompt-router\\/[a-zA-Z0-9-:.]+$",
    "u",
  ),
);

const PromptRouterTargetModel = Schema.Struct({
  ModelArn: Schema.String.annotate({
    description:
      "Arn of underlying model which are added in the Prompt Router.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
}).annotate({
  description: "Model configuration",
  identifier: "PromptRouterTargetModel",
});

const RoutingCriteria = Schema.Struct({
  ResponseQualityDifference: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(100),
  ),
}).annotate({
  description: "Represents the criteria used for routing requests.",
  identifier: "RoutingCriteria",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "Tag Key" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  Value: Schema.String.annotate({ description: "Tag Value" }).check(
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
}).annotate({
  description: "Definition of the key/value pair for a tag",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Description of the Prompt Router.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(200),
      resourcePattern_3,
    ),
  ),
  FallbackModel: PromptRouterTargetModel,
  Models: Schema.Array(PromptRouterTargetModel).annotate({
    description: "List of model configuration",
  }),
  PromptRouterName: Schema.String.annotate({
    description: "Name of the Prompt Router.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_4,
  ),
  RoutingCriteria: RoutingCriteria,
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "List of Tags" })
      .check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
});

const PromptRouterStatus = Schema.Literal("AVAILABLE").annotate({
  description: "Status of a PromptRouter",
  identifier: "PromptRouterStatus",
});

const PromptRouterType = Schema.Literals(["custom", "default"]).annotate({
  description: "Type of a Prompt Router",
  identifier: "PromptRouterType",
});

export type AWSIntelligentPromptRouterProps =
  typeof AWSIntelligentPromptRouterPropsSchema.Type;

export const AWSIntelligentPromptRouterResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "bedrock",
    resource: "intelligentpromptrouter",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["FallbackModel"],
        ["Models"],
        ["PromptRouterName"],
        ["RoutingCriteria"],
        ["Description"],
      ],
    },
    primaryIdentifier: ["/properties/PromptRouterArn"],
  });

export const AWSIntelligentPromptRouterPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSIntelligentPromptRouterResourceSchema,
);

export type AWSIntelligentPromptRouterOutputs =
  typeof AWSIntelligentPromptRouterOutputsSchema.Type;

export const AWSIntelligentPromptRouterOutputsSchema = Schema.Struct({
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({ description: "Time Stamp", format: "date-time" }),
  ),
  PromptRouterArn: Schema.optionalKey(
    Schema.String.annotate({ description: "Arn of the Prompt Router." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_5,
    ),
  ),
  Status: Schema.optionalKey(PromptRouterStatus),
  Type: Schema.optionalKey(PromptRouterType),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({ description: "Time Stamp", format: "date-time" }),
  ),
});

export type AWSIntelligentPromptRouterRequest =
  typeof AWSIntelligentPromptRouterRequestSchema.Type;

export const AWSIntelligentPromptRouterRequestSchema = ResourceInputProperties;

/**
 * The AWSIntelligentPromptRouterResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIntelligentPromptRouterResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrock"),
  resource: Schema.tag("intelligentpromptrouter"),
});

/**
 * The AWSIntelligentPromptRouterResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIntelligentPromptRouterResource<
  Props = AWSIntelligentPromptRouterProps,
> extends ResourceDeclaration<
  typeof AWSIntelligentPromptRouterResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(
        AWSIntelligentPromptRouterOutputsSchema.fields.CreatedAt,
      ),
    );
  }
  /**
   * The PromptRouterArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PromptRouterArn() {
    return this.readOutput(
      "PromptRouterArn",
      Schema.requiredKey(
        AWSIntelligentPromptRouterOutputsSchema.fields.PromptRouterArn,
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
      Schema.requiredKey(AWSIntelligentPromptRouterOutputsSchema.fields.Status),
    );
  }
  /**
   * The Type getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Type() {
    return this.readOutput(
      "Type",
      Schema.requiredKey(AWSIntelligentPromptRouterOutputsSchema.fields.Type),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(
        AWSIntelligentPromptRouterOutputsSchema.fields.UpdatedAt,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSIntelligentPromptRouterOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSIntelligentPromptRouterOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSIntelligentPromptRouterDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIntelligentPromptRouterDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSIntelligentPromptRouterResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIntelligentPromptRouterResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIntelligentPromptRouterResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIntelligentPromptRouterResource(fields);
}

/**
 * The AWSIntelligentPromptRouter function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIntelligentPromptRouter = Effect.fn(
  "AWSIntelligentPromptRouter",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSIntelligentPromptRouterProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSIntelligentPromptRouterPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSIntelligentPromptRouterResourceTypeSchema,
    {
      propsSchema: AWSIntelligentPromptRouterPropsSchema,
      requestSchema: AWSIntelligentPromptRouterRequestSchema,
      outputsSchema: AWSIntelligentPromptRouterOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSIntelligentPromptRouterResource =
    createAWSIntelligentPromptRouterDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
