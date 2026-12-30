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
    "^arn:[a-z-]*?:wisdom:[a-z0-9-]*?:[0-9]{12}:[a-z-]*?\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(?:\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}){0,2}(:[A-Z0-9_$]+){0,1}$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}(:[A-Z0-9_$]+){0,1}$",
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
  AIPromptId: Schema.String.check(resourcePattern_1),
  AssistantId: Schema.String.check(resourcePattern_1),
  ModifiedTimeSeconds: Schema.optionalKey(Schema.Finite),
});

export type AWSAIPromptVersionProps = typeof AWSAIPromptVersionPropsSchema.Type;

export const AWSAIPromptVersionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "wisdom",
    resource: "aipromptversion",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["AssistantId"], ["AIPromptId"], ["ModifiedTimeSeconds"]],
    },
    primaryIdentifier: [
      "/properties/AssistantId",
      "/properties/AIPromptId",
      "/properties/VersionNumber",
    ],
  });

export const AWSAIPromptVersionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAIPromptVersionResourceSchema,
);

export type AWSAIPromptVersionOutputs =
  typeof AWSAIPromptVersionOutputsSchema.Type;

export const AWSAIPromptVersionOutputsSchema = Schema.Struct({
  AIPromptArn: Schema.optionalKey(Schema.String.check(resourcePattern_2)),
  AIPromptVersionId: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
  AssistantArn: Schema.optionalKey(Schema.String.check(resourcePattern_4)),
  VersionNumber: Schema.optionalKey(Schema.Finite),
  AssistantId: Schema.String.check(resourcePattern_1),
  AIPromptId: Schema.String.check(resourcePattern_1),
});

export type AWSAIPromptVersionRequest =
  typeof AWSAIPromptVersionRequestSchema.Type;

export const AWSAIPromptVersionRequestSchema = ResourceInputProperties;

/**
 * The AWSAIPromptVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAIPromptVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("wisdom"),
  resource: Schema.tag("aipromptversion"),
});

/**
 * The AWSAIPromptVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAIPromptVersionResource<
  Props = AWSAIPromptVersionProps,
> extends ResourceDeclaration<
  typeof AWSAIPromptVersionResourceTypeSchema.Type,
  Props
> {
  /**
   * The AIPromptArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AIPromptArn() {
    return this.readOutput(
      "AIPromptArn",
      Schema.requiredKey(AWSAIPromptVersionOutputsSchema.fields.AIPromptArn),
    );
  }
  /**
   * The AIPromptVersionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AIPromptVersionId() {
    return this.readOutput(
      "AIPromptVersionId",
      Schema.requiredKey(
        AWSAIPromptVersionOutputsSchema.fields.AIPromptVersionId,
      ),
    );
  }
  /**
   * The AssistantArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssistantArn() {
    return this.readOutput(
      "AssistantArn",
      Schema.requiredKey(AWSAIPromptVersionOutputsSchema.fields.AssistantArn),
    );
  }
  /**
   * The VersionNumber getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VersionNumber() {
    return this.readOutput(
      "VersionNumber",
      Schema.requiredKey(AWSAIPromptVersionOutputsSchema.fields.VersionNumber),
    );
  }
  /**
   * The AssistantId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssistantId() {
    return this.readOutput(
      "AssistantId",
      AWSAIPromptVersionOutputsSchema.fields.AssistantId,
    );
  }
  /**
   * The AIPromptId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AIPromptId() {
    return this.readOutput(
      "AIPromptId",
      AWSAIPromptVersionOutputsSchema.fields.AIPromptId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAIPromptVersionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAIPromptVersionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAIPromptVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAIPromptVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAIPromptVersionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAIPromptVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAIPromptVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAIPromptVersionResource(fields);
}

/**
 * The AWSAIPromptVersion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAIPromptVersion = Effect.fn("AWSAIPromptVersion")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSAIPromptVersionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSAIPromptVersionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSAIPromptVersionResourceTypeSchema,
      {
        propsSchema: AWSAIPromptVersionPropsSchema,
        requestSchema: AWSAIPromptVersionRequestSchema,
        outputsSchema: AWSAIPromptVersionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSAIPromptVersionResource =
      createAWSAIPromptVersionDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
