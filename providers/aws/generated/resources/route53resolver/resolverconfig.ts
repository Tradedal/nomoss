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
  ResourceId: Schema.String.annotate({ description: "ResourceId" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
  ),
  AutodefinedReverseFlag: Schema.Literal("DISABLE").annotate({
    description:
      "Represents the desired status of AutodefinedReverse. The only supported value on creation is DISABLE. Deletion of this resource will return AutodefinedReverse to its default value (ENABLED).",
  }),
});

export type AWSResolverConfigProps = typeof AWSResolverConfigPropsSchema.Type;

export const AWSResolverConfigResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "route53resolver",
    resource: "resolverconfig",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ResourceId"], ["AutodefinedReverseFlag"]],
    },
    primaryIdentifier: ["/properties/ResourceId"],
  });

export const AWSResolverConfigPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSResolverConfigResourceSchema,
);

export type AWSResolverConfigOutputs =
  typeof AWSResolverConfigOutputsSchema.Type;

export const AWSResolverConfigOutputsSchema = Schema.Struct({
  OwnerId: Schema.optionalKey(
    Schema.String.annotate({ description: "AccountId" }).check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(32),
    ),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "Id" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
    ),
  ),
  AutodefinedReverse: Schema.optionalKey(
    Schema.Literals(["ENABLING", "ENABLED", "DISABLING", "DISABLED"]).annotate({
      description:
        "ResolverAutodefinedReverseStatus, possible values are ENABLING, ENABLED, DISABLING AND DISABLED.",
    }),
  ),
  ResourceId: Schema.String.annotate({ description: "ResourceId" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
  ),
});

export type AWSResolverConfigRequest =
  typeof AWSResolverConfigRequestSchema.Type;

export const AWSResolverConfigRequestSchema = ResourceInputProperties;

/**
 * The AWSResolverConfigResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSResolverConfigResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("route53resolver"),
  resource: Schema.tag("resolverconfig"),
});

/**
 * The AWSResolverConfigResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSResolverConfigResource<
  Props = AWSResolverConfigProps,
> extends ResourceDeclaration<
  typeof AWSResolverConfigResourceTypeSchema.Type,
  Props
> {
  /**
   * The OwnerId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OwnerId() {
    return this.readOutput(
      "OwnerId",
      Schema.requiredKey(AWSResolverConfigOutputsSchema.fields.OwnerId),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSResolverConfigOutputsSchema.fields.Id),
    );
  }
  /**
   * The AutodefinedReverse getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AutodefinedReverse() {
    return this.readOutput(
      "AutodefinedReverse",
      Schema.requiredKey(
        AWSResolverConfigOutputsSchema.fields.AutodefinedReverse,
      ),
    );
  }
  /**
   * The ResourceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceId() {
    return this.readOutput(
      "ResourceId",
      AWSResolverConfigOutputsSchema.fields.ResourceId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSResolverConfigOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSResolverConfigOutputsSchema.fields, name);
  }
}

/**
 * The createAWSResolverConfigDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSResolverConfigDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSResolverConfigResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSResolverConfigResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSResolverConfigResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSResolverConfigResource(fields);
}

/**
 * The AWSResolverConfig function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSResolverConfig = Effect.fn("AWSResolverConfig")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSResolverConfigProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSResolverConfigPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSResolverConfigResourceTypeSchema,
      {
        propsSchema: AWSResolverConfigPropsSchema,
        requestSchema: AWSResolverConfigRequestSchema,
        outputsSchema: AWSResolverConfigOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSResolverConfigResource =
      createAWSResolverConfigDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
