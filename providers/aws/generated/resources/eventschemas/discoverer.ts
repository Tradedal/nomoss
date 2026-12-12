// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

export const AWSDiscovererResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("eventschemas"),
  resource: Schema.Literal("discoverer"),
});

/**
 * The AWSDiscovererResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSDiscovererResource<
  Props = AWSDiscovererProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "eventschemas";
  readonly resource: "discoverer";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "eventschemas",
        resource: "discoverer",
      },
    });
  }
  /**
   * The DiscovererArn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get DiscovererArn(): Required<AWSDiscovererOutputs>["DiscovererArn"] {
    const value: Required<AWSDiscovererOutputs>["DiscovererArn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "DiscovererArn",
        Schema.requiredKey(AWSDiscovererOutputsSchema.fields.DiscovererArn),
      );
    return value;
  }
  /**
   * The DiscovererId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get DiscovererId(): Required<AWSDiscovererOutputs>["DiscovererId"] {
    const value: Required<AWSDiscovererOutputs>["DiscovererId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "DiscovererId",
        Schema.requiredKey(AWSDiscovererOutputsSchema.fields.DiscovererId),
      );
    return value;
  }
  /**
   * The State getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get State(): Required<AWSDiscovererOutputs>["State"] {
    const value: Required<AWSDiscovererOutputs>["State"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "State",
        Schema.requiredKey(AWSDiscovererOutputsSchema.fields.State),
      );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSDiscovererOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSDiscovererOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSDiscovererDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSDiscovererDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDiscovererResource<Props> {
  const resource: AWSDiscovererResource<Props> =
    new AWSDiscovererResource<Props>(key, props, binding);
  return resource;
}

export const AWSDiscoverer = Effect.fn("AWSDiscoverer")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSDiscovererProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSDiscovererPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSDiscovererResourceTypeSchema, {
    propsSchema: AWSDiscovererPropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSDiscovererRequestSchema,
    outputsSchema: AWSDiscovererOutputsSchema,
    props,
  });
  const resource: AWSDiscovererResource = createAWSDiscovererDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
