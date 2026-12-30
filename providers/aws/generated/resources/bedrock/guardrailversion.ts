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
    "^(([a-z0-9]+)|(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:guardrail\\/[a-z0-9]+))$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:guardrail\\/[a-z0-9]+$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[1-9][0-9]{0,7}$", "u"),
);

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Description of the Guardrail version",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(200)),
  ),
  GuardrailIdentifier: Schema.String.annotate({
    description: "Identifier (GuardrailId or GuardrailArn) for the guardrail",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_1),
});

export type AWSGuardrailVersionProps =
  typeof AWSGuardrailVersionPropsSchema.Type;

export const AWSGuardrailVersionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "bedrock",
    resource: "guardrailversion",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Description"], ["GuardrailIdentifier"]],
    },
    primaryIdentifier: ["/properties/GuardrailId", "/properties/Version"],
  });

export const AWSGuardrailVersionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSGuardrailVersionResourceSchema,
);

export type AWSGuardrailVersionOutputs =
  typeof AWSGuardrailVersionOutputsSchema.Type;

export const AWSGuardrailVersionOutputsSchema = Schema.Struct({
  GuardrailArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Arn representation for the guardrail",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_2),
  ),
  GuardrailId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Unique id for the guardrail",
    }).check(Schema.isMaxCodePoints(64), resourcePattern_3),
  ),
  Version: Schema.optionalKey(
    Schema.String.annotate({ description: "Guardrail version" }).check(
      resourcePattern_4,
    ),
  ),
});

export type AWSGuardrailVersionRequest =
  typeof AWSGuardrailVersionRequestSchema.Type;

export const AWSGuardrailVersionRequestSchema = ResourceInputProperties;

/**
 * The AWSGuardrailVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSGuardrailVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrock"),
  resource: Schema.tag("guardrailversion"),
});

/**
 * The AWSGuardrailVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSGuardrailVersionResource<
  Props = AWSGuardrailVersionProps,
> extends ResourceDeclaration<
  typeof AWSGuardrailVersionResourceTypeSchema.Type,
  Props
> {
  /**
   * The GuardrailArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GuardrailArn() {
    return this.readOutput(
      "GuardrailArn",
      Schema.requiredKey(AWSGuardrailVersionOutputsSchema.fields.GuardrailArn),
    );
  }
  /**
   * The GuardrailId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GuardrailId() {
    return this.readOutput(
      "GuardrailId",
      Schema.requiredKey(AWSGuardrailVersionOutputsSchema.fields.GuardrailId),
    );
  }
  /**
   * The Version getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Version() {
    return this.readOutput(
      "Version",
      Schema.requiredKey(AWSGuardrailVersionOutputsSchema.fields.Version),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSGuardrailVersionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSGuardrailVersionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSGuardrailVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSGuardrailVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSGuardrailVersionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSGuardrailVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSGuardrailVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSGuardrailVersionResource(fields);
}

/**
 * The AWSGuardrailVersion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSGuardrailVersion = Effect.fn("AWSGuardrailVersion")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSGuardrailVersionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSGuardrailVersionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSGuardrailVersionResourceTypeSchema,
      {
        propsSchema: AWSGuardrailVersionPropsSchema,
        requestSchema: AWSGuardrailVersionRequestSchema,
        outputsSchema: AWSGuardrailVersionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSGuardrailVersionResource =
      createAWSGuardrailVersionDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
