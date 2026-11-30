// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "../../../../../src/core/resource/resourceOutputBinding.js";

interface Content {
  readonly S3ObjectVersion?: string;
  readonly S3Bucket:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "s3";
        readonly resource: "bucket";
      }>
    | string;
  readonly S3Key: string;
  readonly S3ObjectStorageMode?: "COPY" | "REFERENCE";
}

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
  S3ObjectStorageMode: Schema.optionalKey(
    Schema.Literals(["COPY", "REFERENCE"]).annotate({
      description:
        "Specifies whether Lambda should copy the deployment package to its internal storage (COPY) or reference it directly from your S3 bucket (REFERENCE).",
    }),
  ),
}).annotate({ identifier: "Content" });

interface Content_1 {
  readonly S3ObjectVersion?: string;
  readonly S3Bucket: string;
  readonly S3Key: string;
  readonly S3ObjectStorageMode?: "COPY" | "REFERENCE";
}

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
  S3ObjectStorageMode: Schema.optionalKey(
    Schema.Literals(["COPY", "REFERENCE"]).annotate({
      description:
        "Specifies whether Lambda should copy the deployment package to its internal storage (COPY) or reference it directly from your S3 bucket (REFERENCE).",
    }),
  ),
}).annotate({ identifier: "Content_1" });

export interface AWSLayerVersionProps {
  readonly CompatibleRuntimes?: ReadonlyArray<string>;
  readonly LicenseInfo?: string;
  readonly Description?: string;
  readonly LayerName?: string;
  readonly Content: Content;
  readonly CompatibleArchitectures?: ReadonlyArray<string>;
}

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
    CompatibleRuntimes: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          "A list of compatible function runtimes. Used for filtering with ListLayers and ListLayerVersions.",
      }),
    ),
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
    CompatibleArchitectures: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: "A list of compatible instruction set architectures.",
      }),
    ),
  }),
  AWSLayerVersionResourceSchema,
);

export interface AWSLayerVersionOutputs {
  readonly LayerVersionArn?: string;
}

export const AWSLayerVersionOutputsSchema = Schema.Struct({
  LayerVersionArn: Schema.optionalKey(Schema.String),
});

export interface AWSLayerVersionRequest {
  readonly CompatibleRuntimes?: ReadonlyArray<string>;
  readonly LicenseInfo?: string;
  readonly Description?: string;
  readonly LayerName?: string;
  readonly Content: Content_1;
  readonly CompatibleArchitectures?: ReadonlyArray<string>;
}

export const AWSLayerVersionRequestSchema = Schema.Struct({
  CompatibleRuntimes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of compatible function runtimes. Used for filtering with ListLayers and ListLayerVersions.",
    }),
  ),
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
  CompatibleArchitectures: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "A list of compatible instruction set architectures.",
    }),
  ),
});

/**
 * The AWSLayerVersionRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSLayerVersionRelationshipIssues = [];

export const AWSLayerVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("lambda"),
  resource: Schema.Literal("layerversion"),
});

/**
 * The AWSLayerVersionResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
}

/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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

/**
 * The AWSLayerVersion resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSLayerVersion = Effect.fn("AWSLayerVersion")(function* (input: {
  logicalId: string;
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
