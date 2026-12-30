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
  new globalThis.RegExp("^[a-zA-Z*]+[a-zA-Z0-9-]*$", "u"),
);

const CloudFormationCollectionFilter = Schema.Struct({
  StackNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(128),
        resourcePattern_1,
      ),
    )
      .annotate({ description: "An array of CloudFormation stack names." })
      .check(Schema.isMinLength(1), Schema.isMaxLength(1000)),
  ),
}).annotate({
  description: "CloudFormation resource for DevOps Guru to monitor",
  identifier: "CloudFormationCollectionFilter",
});

const TagCollection = Schema.Struct({
  AppBoundaryKey: Schema.optionalKey(
    Schema.String.annotate({
      description: "A Tag key for DevOps Guru app boundary.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  TagValues: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
    )
      .annotate({ description: "Tag values of DevOps Guru app boundary." })
      .check(Schema.isMinLength(1), Schema.isMaxLength(1000)),
  ),
}).annotate({
  description: "Tagged resource for DevOps Guru to monitor",
  identifier: "TagCollection",
});

const TagCollections = Schema.Array(TagCollection).annotate({
  description: "Tagged resources for DevOps Guru to monitor",
  identifier: "TagCollections",
});

const ResourceCollectionFilter = Schema.Struct({
  CloudFormation: Schema.optionalKey(CloudFormationCollectionFilter),
  Tags: Schema.optionalKey(TagCollections),
}).annotate({
  description:
    "Information about a filter used to specify which AWS resources are analyzed for anomalous behavior by DevOps Guru.",
  identifier: "ResourceCollectionFilter",
});

const ResourceInputProperties = Schema.Struct({
  ResourceCollectionFilter: ResourceCollectionFilter,
});

export type AWSResourceCollectionProps =
  typeof AWSResourceCollectionPropsSchema.Type;

export const AWSResourceCollectionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "devopsguru",
    resource: "resourcecollection",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/ResourceCollectionType"],
  });

export const AWSResourceCollectionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSResourceCollectionResourceSchema,
);

export type AWSResourceCollectionOutputs =
  typeof AWSResourceCollectionOutputsSchema.Type;

export const AWSResourceCollectionOutputsSchema = Schema.Struct({
  ResourceCollectionType: Schema.optionalKey(
    Schema.Literals(["AWS_CLOUD_FORMATION", "AWS_TAGS"]).annotate({
      description: "The type of ResourceCollection",
    }),
  ),
});

export type AWSResourceCollectionRequest =
  typeof AWSResourceCollectionRequestSchema.Type;

export const AWSResourceCollectionRequestSchema = ResourceInputProperties;

/**
 * The AWSResourceCollectionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSResourceCollectionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("devopsguru"),
  resource: Schema.tag("resourcecollection"),
});

/**
 * The AWSResourceCollectionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSResourceCollectionResource<
  Props = AWSResourceCollectionProps,
> extends ResourceDeclaration<
  typeof AWSResourceCollectionResourceTypeSchema.Type,
  Props
> {
  /**
   * The ResourceCollectionType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceCollectionType() {
    return this.readOutput(
      "ResourceCollectionType",
      Schema.requiredKey(
        AWSResourceCollectionOutputsSchema.fields.ResourceCollectionType,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSResourceCollectionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSResourceCollectionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSResourceCollectionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSResourceCollectionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSResourceCollectionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSResourceCollectionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSResourceCollectionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSResourceCollectionResource(fields);
}

/**
 * The AWSResourceCollection function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSResourceCollection = Effect.fn("AWSResourceCollection")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSResourceCollectionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSResourceCollectionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSResourceCollectionResourceTypeSchema,
      {
        propsSchema: AWSResourceCollectionPropsSchema,
        requestSchema: AWSResourceCollectionRequestSchema,
        outputsSchema: AWSResourceCollectionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSResourceCollectionResource =
      createAWSResourceCollectionDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
