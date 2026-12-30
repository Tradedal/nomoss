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

const ResourceInputProperties = Schema.Struct({
  RegexPatternStrings: Schema.Array(Schema.String),
  Name: Schema.String,
});

export type AWSRegexPatternSetProps = typeof AWSRegexPatternSetPropsSchema.Type;

export const AWSRegexPatternSetResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "wafregional",
    resource: "regexpatternset",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSRegexPatternSetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSRegexPatternSetResourceSchema,
);

export type AWSRegexPatternSetOutputs =
  typeof AWSRegexPatternSetOutputsSchema.Type;

export const AWSRegexPatternSetOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSRegexPatternSetRequest =
  typeof AWSRegexPatternSetRequestSchema.Type;

export const AWSRegexPatternSetRequestSchema = ResourceInputProperties;

/**
 * The AWSRegexPatternSetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRegexPatternSetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("wafregional"),
  resource: Schema.tag("regexpatternset"),
});

/**
 * The AWSRegexPatternSetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRegexPatternSetResource<
  Props = AWSRegexPatternSetProps,
> extends ResourceDeclaration<
  typeof AWSRegexPatternSetResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSRegexPatternSetOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRegexPatternSetOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSRegexPatternSetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRegexPatternSetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRegexPatternSetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRegexPatternSetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRegexPatternSetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRegexPatternSetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRegexPatternSetResource(fields);
}

/**
 * The AWSRegexPatternSet function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRegexPatternSet = Effect.fn("AWSRegexPatternSet")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSRegexPatternSetProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSRegexPatternSetPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSRegexPatternSetResourceTypeSchema,
      {
        propsSchema: AWSRegexPatternSetPropsSchema,
        requestSchema: AWSRegexPatternSetRequestSchema,
        outputsSchema: AWSRegexPatternSetOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSRegexPatternSetResource =
      createAWSRegexPatternSetDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
