// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const TagsEntry = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "TagsEntry" });

const ResourceInputItems = Schema.Array(TagsEntry).annotate({
  description: "Tags associated with the resource.",
});

export type AWSDiscovererProps = typeof AWSDiscovererPropsSchema.Type;

export const AWSDiscovererResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "eventschemas",
  resource: "discoverer",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["SourceArn"]],
  },
  primaryIdentifier: ["/properties/DiscovererArn"],
});

export const AWSDiscovererPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "A description for the discoverer.",
      }),
    ),
    SourceArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("events"),
            resource: Schema.Literal("eventbus"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({ description: "The ARN of the event bus." }),
    ]),
    CrossAccount: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Defines whether event schemas from other accounts are discovered. Default is True.",
      }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSDiscovererResourceSchema,
);

export type AWSDiscovererOutputs = typeof AWSDiscovererOutputsSchema.Type;

export const AWSDiscovererOutputsSchema = Schema.Struct({
  DiscovererArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the discoverer." }),
  ),
  DiscovererId: Schema.optionalKey(
    Schema.String.annotate({ description: "The Id of the discoverer." }),
  ),
  State: Schema.optionalKey(
    Schema.String.annotate({
      description: "Defines the current state of the discoverer.",
    }),
  ),
});

export type AWSDiscovererRequest = typeof AWSDiscovererRequestSchema.Type;

export const AWSDiscovererRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description for the discoverer.",
    }),
  ),
  SourceArn: Schema.String.annotate({
    description: "The ARN of the event bus.",
  }),
  CrossAccount: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Defines whether event schemas from other accounts are discovered. Default is True.",
    }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSDiscovererResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDiscovererResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("eventschemas"),
  resource: Schema.tag("discoverer"),
});

/**
 * The AWSDiscovererResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDiscovererResource<
  Props = AWSDiscovererProps,
> extends ResourceDeclaration<
  typeof AWSDiscovererResourceTypeSchema.Type,
  Props
> {
  /**
   * The DiscovererArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DiscovererArn() {
    return this.readOutput(
      "DiscovererArn",
      Schema.requiredKey(AWSDiscovererOutputsSchema.fields.DiscovererArn),
    );
  }
  /**
   * The DiscovererId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DiscovererId() {
    return this.readOutput(
      "DiscovererId",
      Schema.requiredKey(AWSDiscovererOutputsSchema.fields.DiscovererId),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSDiscovererOutputsSchema.fields.State),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDiscovererOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDiscovererOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDiscovererDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDiscovererDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDiscovererResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDiscovererResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDiscovererResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDiscovererResource(fields);
}

/**
 * The AWSDiscoverer function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDiscoverer = Effect.fn("AWSDiscoverer")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDiscovererProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDiscovererPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDiscovererResourceTypeSchema,
    {
      propsSchema: AWSDiscovererPropsSchema,
      requestSchema: AWSDiscovererRequestSchema,
      outputsSchema: AWSDiscovererOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDiscovererResource = createAWSDiscovererDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
