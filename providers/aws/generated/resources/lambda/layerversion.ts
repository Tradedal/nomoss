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

const ResourceInputItems = Schema.Array(Schema.String).annotate({
  description:
    "A list of compatible function runtimes. Used for filtering with ListLayers and ListLayerVersions.",
});

const ResourceInputAlternatives = Schema.Literals([
  "COPY",
  "REFERENCE",
]).annotate({
  description:
    "Specifies whether Lambda should copy the deployment package to its internal storage (COPY) or reference it directly from your S3 bucket (REFERENCE).",
});

const Content = Schema.Struct({
  S3ObjectVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "For versioned objects, the version of the layer archive object to use.",
    }),
  ),
  S3Bucket: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("s3"),
          resource: Schema.Literal("bucket"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["BucketName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.annotate({
      description: "The Amazon S3 bucket of the layer archive.",
    }),
  ]),
  S3Key: Schema.String.annotate({
    description: "The Amazon S3 key of the layer archive.",
  }),
  S3ObjectStorageMode: Schema.optionalKey(ResourceInputAlternatives),
}).annotate({ identifier: "Content" });

const ResourceInputItems_1 = Schema.Array(Schema.String).annotate({
  description: "A list of compatible instruction set architectures.",
});

const Content_1 = Schema.Struct({
  S3ObjectVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "For versioned objects, the version of the layer archive object to use.",
    }),
  ),
  S3Bucket: Schema.String.annotate({
    description: "The Amazon S3 bucket of the layer archive.",
  }),
  S3Key: Schema.String.annotate({
    description: "The Amazon S3 key of the layer archive.",
  }),
  S3ObjectStorageMode: Schema.optionalKey(ResourceInputAlternatives),
}).annotate({ identifier: "Content_1" });

export type AWSLayerVersionProps = typeof AWSLayerVersionPropsSchema.Type;

export const AWSLayerVersionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "lambda",
    resource: "layerversion",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["CompatibleRuntimes"],
        ["LicenseInfo"],
        ["CompatibleArchitectures"],
        ["LayerName"],
        ["Description"],
        ["Content"],
      ],
    },
    primaryIdentifier: ["/properties/LayerVersionArn"],
  });

export const AWSLayerVersionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    CompatibleRuntimes: Schema.optionalKey(ResourceInputItems),
    LicenseInfo: Schema.optionalKey(
      Schema.String.annotate({ description: "The layer's software license." }),
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of the version.",
      }),
    ),
    LayerName: Schema.optionalKey(
      Schema.String.annotate({
        description: "The name or Amazon Resource Name (ARN) of the layer.",
      }),
    ),
    Content: Content,
    CompatibleArchitectures: Schema.optionalKey(ResourceInputItems_1),
  }),
  AWSLayerVersionResourceSchema,
);

export type AWSLayerVersionOutputs = typeof AWSLayerVersionOutputsSchema.Type;

export const AWSLayerVersionOutputsSchema = Schema.Struct({
  LayerVersionArn: Schema.optionalKey(Schema.String),
});

export type AWSLayerVersionRequest = typeof AWSLayerVersionRequestSchema.Type;

export const AWSLayerVersionRequestSchema = Schema.Struct({
  CompatibleRuntimes: Schema.optionalKey(ResourceInputItems),
  LicenseInfo: Schema.optionalKey(
    Schema.String.annotate({ description: "The layer's software license." }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "The description of the version." }),
  ),
  LayerName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name or Amazon Resource Name (ARN) of the layer.",
    }),
  ),
  Content: Content_1,
  CompatibleArchitectures: Schema.optionalKey(ResourceInputItems_1),
});

/**
 * The AWSLayerVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLayerVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("lambda"),
  resource: Schema.tag("layerversion"),
});

/**
 * The AWSLayerVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLayerVersionResource<
  Props = AWSLayerVersionProps,
> extends ResourceDeclaration<
  typeof AWSLayerVersionResourceTypeSchema.Type,
  Props
> {
  /**
   * The LayerVersionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LayerVersionArn() {
    return this.readOutput(
      "LayerVersionArn",
      Schema.requiredKey(AWSLayerVersionOutputsSchema.fields.LayerVersionArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLayerVersionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSLayerVersionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSLayerVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLayerVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLayerVersionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLayerVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLayerVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLayerVersionResource(fields);
}

/**
 * The AWSLayerVersion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLayerVersion = Effect.fn("AWSLayerVersion")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSLayerVersionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSLayerVersionPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSLayerVersionResourceTypeSchema,
    {
      propsSchema: AWSLayerVersionPropsSchema,
      requestSchema: AWSLayerVersionRequestSchema,
      outputsSchema: AWSLayerVersionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSLayerVersionResource = createAWSLayerVersionDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
