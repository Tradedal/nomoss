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

export const AWSLayerVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("lambda"),
  resource: Schema.Literal("layerversion"),
});

/**
 * The AWSLayerVersionResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSLayerVersionResource<
  Props = AWSLayerVersionProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "lambda";
  readonly resource: "layerversion";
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
        service: "lambda",
        resource: "layerversion",
      },
    });
  }
  /**
   * The LayerVersionArn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get LayerVersionArn(): Required<AWSLayerVersionOutputs>["LayerVersionArn"] {
    const value: Required<AWSLayerVersionOutputs>["LayerVersionArn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "LayerVersionArn",
        Schema.requiredKey(AWSLayerVersionOutputsSchema.fields.LayerVersionArn),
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
  output<Name extends keyof typeof AWSLayerVersionOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSLayerVersionOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSLayerVersionDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSLayerVersionDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLayerVersionResource<Props> {
  const resource: AWSLayerVersionResource<Props> =
    new AWSLayerVersionResource<Props>(key, props, binding);
  return resource;
}

export const AWSLayerVersion = Effect.fn("AWSLayerVersion")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSLayerVersionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSLayerVersionPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSLayerVersionResourceTypeSchema, {
    propsSchema: AWSLayerVersionPropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSLayerVersionRequestSchema,
    outputsSchema: AWSLayerVersionOutputsSchema,
    props,
  });
  const resource: AWSLayerVersionResource = createAWSLayerVersionDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
