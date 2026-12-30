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
  AIGuardrailId: Schema.String.check(resourcePattern_1),
  AssistantId: Schema.String.check(resourcePattern_1),
  ModifiedTimeSeconds: Schema.optionalKey(Schema.Finite),
});

export type AWSAIGuardrailVersionProps =
  typeof AWSAIGuardrailVersionPropsSchema.Type;

export const AWSAIGuardrailVersionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "wisdom",
    resource: "aiguardrailversion",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["AssistantId"], ["AIGuardrailId"], ["ModifiedTimeSeconds"]],
    },
    primaryIdentifier: [
      "/properties/AssistantId",
      "/properties/AIGuardrailId",
      "/properties/VersionNumber",
    ],
  });

export const AWSAIGuardrailVersionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAIGuardrailVersionResourceSchema,
);

export type AWSAIGuardrailVersionOutputs =
  typeof AWSAIGuardrailVersionOutputsSchema.Type;

export const AWSAIGuardrailVersionOutputsSchema = Schema.Struct({
  AIGuardrailVersionId: Schema.optionalKey(
    Schema.String.check(resourcePattern_2),
  ),
  AIGuardrailArn: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
  AssistantArn: Schema.optionalKey(Schema.String.check(resourcePattern_4)),
  VersionNumber: Schema.optionalKey(Schema.Finite),
  AssistantId: Schema.String.check(resourcePattern_1),
  AIGuardrailId: Schema.String.check(resourcePattern_1),
});

export type AWSAIGuardrailVersionRequest =
  typeof AWSAIGuardrailVersionRequestSchema.Type;

export const AWSAIGuardrailVersionRequestSchema = ResourceInputProperties;

/**
 * The AWSAIGuardrailVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAIGuardrailVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("wisdom"),
  resource: Schema.tag("aiguardrailversion"),
});

/**
 * The AWSAIGuardrailVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAIGuardrailVersionResource<
  Props = AWSAIGuardrailVersionProps,
> extends ResourceDeclaration<
  typeof AWSAIGuardrailVersionResourceTypeSchema.Type,
  Props
> {
  /**
   * The AIGuardrailVersionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AIGuardrailVersionId() {
    return this.readOutput(
      "AIGuardrailVersionId",
      Schema.requiredKey(
        AWSAIGuardrailVersionOutputsSchema.fields.AIGuardrailVersionId,
      ),
    );
  }
  /**
   * The AIGuardrailArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AIGuardrailArn() {
    return this.readOutput(
      "AIGuardrailArn",
      Schema.requiredKey(
        AWSAIGuardrailVersionOutputsSchema.fields.AIGuardrailArn,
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
      Schema.requiredKey(
        AWSAIGuardrailVersionOutputsSchema.fields.AssistantArn,
      ),
    );
  }
  /**
   * The VersionNumber getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VersionNumber() {
    return this.readOutput(
      "VersionNumber",
      Schema.requiredKey(
        AWSAIGuardrailVersionOutputsSchema.fields.VersionNumber,
      ),
    );
  }
  /**
   * The AssistantId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssistantId() {
    return this.readOutput(
      "AssistantId",
      AWSAIGuardrailVersionOutputsSchema.fields.AssistantId,
    );
  }
  /**
   * The AIGuardrailId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AIGuardrailId() {
    return this.readOutput(
      "AIGuardrailId",
      AWSAIGuardrailVersionOutputsSchema.fields.AIGuardrailId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAIGuardrailVersionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSAIGuardrailVersionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSAIGuardrailVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAIGuardrailVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAIGuardrailVersionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAIGuardrailVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAIGuardrailVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAIGuardrailVersionResource(fields);
}

/**
 * The AWSAIGuardrailVersion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAIGuardrailVersion = Effect.fn("AWSAIGuardrailVersion")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSAIGuardrailVersionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSAIGuardrailVersionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSAIGuardrailVersionResourceTypeSchema,
      {
        propsSchema: AWSAIGuardrailVersionPropsSchema,
        requestSchema: AWSAIGuardrailVersionRequestSchema,
        outputsSchema: AWSAIGuardrailVersionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSAIGuardrailVersionResource =
      createAWSAIGuardrailVersionDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
