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
    "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(:[A-Z0-9_$]+){0,1}$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z-]*?:wisdom:[a-z0-9-]*?:[0-9]{12}:[a-z-]*?\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(?:\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}){0,2}(:[A-Z0-9_$]+){0,1}$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z-]*?:wisdom:[a-z0-9-]*?:[0-9]{12}:[a-z-]*?\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(?:\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})?$",
    "u",
  ),
);

const ResourceInputProperties = Schema.Struct({
  AIAgentId: Schema.String.check(resourcePattern_1),
  AssistantId: Schema.String.check(resourcePattern_1),
  ModifiedTimeSeconds: Schema.optionalKey(Schema.Finite),
});

export type AWSAIAgentVersionProps = typeof AWSAIAgentVersionPropsSchema.Type;

export const AWSAIAgentVersionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "wisdom",
    resource: "aiagentversion",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["AssistantId"], ["AIAgentId"], ["ModifiedTimeSeconds"]],
    },
    primaryIdentifier: [
      "/properties/AssistantId",
      "/properties/AIAgentId",
      "/properties/VersionNumber",
    ],
  });

export const AWSAIAgentVersionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAIAgentVersionResourceSchema,
);

export type AWSAIAgentVersionOutputs =
  typeof AWSAIAgentVersionOutputsSchema.Type;

export const AWSAIAgentVersionOutputsSchema = Schema.Struct({
  AIAgentVersionId: Schema.optionalKey(Schema.String.check(resourcePattern_2)),
  AIAgentArn: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
  AssistantArn: Schema.optionalKey(Schema.String.check(resourcePattern_4)),
  VersionNumber: Schema.optionalKey(Schema.Finite),
  AssistantId: Schema.String.check(resourcePattern_1),
  AIAgentId: Schema.String.check(resourcePattern_1),
});

export type AWSAIAgentVersionRequest =
  typeof AWSAIAgentVersionRequestSchema.Type;

export const AWSAIAgentVersionRequestSchema = ResourceInputProperties;

/**
 * The AWSAIAgentVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAIAgentVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("wisdom"),
  resource: Schema.tag("aiagentversion"),
});

/**
 * The AWSAIAgentVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAIAgentVersionResource<
  Props = AWSAIAgentVersionProps,
> extends ResourceDeclaration<
  typeof AWSAIAgentVersionResourceTypeSchema.Type,
  Props
> {
  /**
   * The AIAgentVersionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AIAgentVersionId() {
    return this.readOutput(
      "AIAgentVersionId",
      Schema.requiredKey(
        AWSAIAgentVersionOutputsSchema.fields.AIAgentVersionId,
      ),
    );
  }
  /**
   * The AIAgentArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AIAgentArn() {
    return this.readOutput(
      "AIAgentArn",
      Schema.requiredKey(AWSAIAgentVersionOutputsSchema.fields.AIAgentArn),
    );
  }
  /**
   * The AssistantArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssistantArn() {
    return this.readOutput(
      "AssistantArn",
      Schema.requiredKey(AWSAIAgentVersionOutputsSchema.fields.AssistantArn),
    );
  }
  /**
   * The VersionNumber getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VersionNumber() {
    return this.readOutput(
      "VersionNumber",
      Schema.requiredKey(AWSAIAgentVersionOutputsSchema.fields.VersionNumber),
    );
  }
  /**
   * The AssistantId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssistantId() {
    return this.readOutput(
      "AssistantId",
      AWSAIAgentVersionOutputsSchema.fields.AssistantId,
    );
  }
  /**
   * The AIAgentId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AIAgentId() {
    return this.readOutput(
      "AIAgentId",
      AWSAIAgentVersionOutputsSchema.fields.AIAgentId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAIAgentVersionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAIAgentVersionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAIAgentVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAIAgentVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAIAgentVersionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAIAgentVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAIAgentVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAIAgentVersionResource(fields);
}

/**
 * The AWSAIAgentVersion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAIAgentVersion = Effect.fn("AWSAIAgentVersion")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSAIAgentVersionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSAIAgentVersionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSAIAgentVersionResourceTypeSchema,
      {
        propsSchema: AWSAIAgentVersionPropsSchema,
        requestSchema: AWSAIAgentVersionRequestSchema,
        outputsSchema: AWSAIAgentVersionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSAIAgentVersionResource =
      createAWSAIAgentVersionDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
