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
  new globalThis.RegExp("^[A-Za-z0-9_.-]{1,64}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(?![_-])[a-z][a-z0-9_-]*$", "u"),
);

const IndexSettings = Schema.Struct({
  Index: Schema.optionalKey(
    Schema.Struct({
      RefreshInterval: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "How often to perform refresh operation (e.g. '1s', '5s')",
        }),
      ),
      Knn: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: "Enable/disable k-nearest neighbor search capability",
        }),
      ),
      KnnAlgoParamEfSearch: Schema.optionalKey(
        Schema.Number.annotate({
          description: "Size of the dynamic list for the nearest neighbors",
        }).check(Schema.isInt()),
      ),
    }),
  ),
  Analysis: Schema.optionalKey(
    Schema.Struct({
      Analyzer: Schema.optionalKey(
        Schema.Record(
          Schema.String.check(resourcePattern_1),
          Schema.Struct({
            Type: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The analyzer type (e.g. custom, standard, simple)",
              }),
            ),
            Tokenizer: Schema.optionalKey(
              Schema.String.annotate({ description: "The tokenizer to use" }),
            ),
            Filter: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: "Token filters to apply",
              }),
            ),
            CharFilter: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: "Character filters to apply",
              }),
            ),
          }),
        ).annotate({ description: "Custom analyzer definitions" }),
      ),
    }).annotate({
      description:
        "Custom analysis configuration including analyzers, tokenizers, and filters",
    }),
  ),
}).annotate({ identifier: "IndexSettings" });

const PropertyMapping = Schema.Struct({
  Dimension: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Dimension size for vector fields, defines the number of dimensions in the vector",
    }).check(Schema.isInt()),
  ),
  Index: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether a field should be indexed",
    }),
  ),
  Method: Schema.optionalKey(
    Schema.Struct({
      Engine: Schema.optionalKey(
        Schema.Literals(["nmslib", "faiss", "lucene"]).annotate({
          description: "The k-NN search engine to use",
        }),
      ),
      Name: Schema.Literals(["hnsw", "ivf"]).annotate({
        description: "The algorithm name for k-NN search",
      }),
      SpaceType: Schema.optionalKey(
        Schema.Literals([
          "l2",
          "l1",
          "linf",
          "cosinesimil",
          "innerproduct",
          "hamming",
        ]).annotate({
          description: "The distance function used for k-NN search",
        }),
      ),
      Parameters: Schema.optionalKey(
        Schema.Struct({
          EfConstruction: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                "The size of the dynamic list used during k-NN graph creation",
            }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          M: Schema.optionalKey(
            Schema.Number.annotate({
              description: "Number of neighbors to consider during k-NN search",
            }).check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(2),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
        }).annotate({
          description: "Additional parameters for the k-NN algorithm",
        }),
      ),
    }).annotate({ description: "Configuration for k-NN search method" }),
  ),
  Properties: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.suspend((): Schema.Codec<PropertyMapping> => PropertyMapping),
    ).annotate({
      description: "Nested fields within an object or nested field type",
    }),
  ),
  Type: Schema.Literals(["text", "knn_vector", "keyword", "integer"]).annotate({
    description: "The field data type. Must be a valid OpenSearch field type.",
  }),
  Analyzer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The analyzer to use for this field (for text and keyword fields)",
    }),
  ),
  SpaceType: Schema.optionalKey(
    Schema.Literals([
      "l2",
      "l1",
      "linf",
      "cosinesimil",
      "innerproduct",
      "hamming",
    ]).annotate({
      description:
        "The distance function used for k-NN search (field-level, outside Method)",
    }),
  ),
  CompressionLevel: Schema.optionalKey(
    Schema.Literals(["16x", "32x", "8x", "4x", "2x", "1x"]).annotate({
      description: "The compression level for knn_vector fields",
    }),
  ),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Default value for the field when not specified in a document",
    }),
  ),
}).annotate({ identifier: "PropertyMapping" });

const ResourceInputProperties = Schema.Struct({
  CollectionEndpoint: Schema.String.annotate({
    description: "The endpoint for the collection.",
  }),
  IndexName: Schema.String.annotate({
    description: "The name of the OpenSearch Serverless index.",
  }).check(resourcePattern_2),
  Settings: Schema.optionalKey(IndexSettings),
  Mappings: Schema.optionalKey(
    Schema.Struct({
      Properties: Schema.optionalKey(
        Schema.Record(
          Schema.String.check(resourcePattern_1),
          PropertyMapping,
        ).annotate({
          description:
            "Defines the fields within the mapping, including their types and configurations",
        }),
      ),
    }).annotate({ description: "Index Mappings" }),
  ),
});

export type AWSIndexProps = typeof AWSIndexPropsSchema.Type;

export const AWSIndexResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "opensearchserverless",
  resource: "index",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["IndexName"],
      ["CollectionEndpoint"],
      ["Settings", "Analysis"],
    ],
  },
  primaryIdentifier: [
    "/properties/IndexName",
    "/properties/CollectionEndpoint",
  ],
});

export const AWSIndexPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSIndexResourceSchema,
);

export type AWSIndexOutputs = typeof AWSIndexOutputsSchema.Type;

export const AWSIndexOutputsSchema = Schema.Struct({
  Uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier for the index.",
    }),
  ),
  IndexName: Schema.String.annotate({
    description: "The name of the OpenSearch Serverless index.",
  }).check(resourcePattern_2),
  CollectionEndpoint: Schema.String.annotate({
    description: "The endpoint for the collection.",
  }),
});

export type AWSIndexRequest = typeof AWSIndexRequestSchema.Type;

export const AWSIndexRequestSchema = ResourceInputProperties;

/**
 * The AWSIndexResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIndexResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("opensearchserverless"),
  resource: Schema.tag("index"),
});

/**
 * The AWSIndexResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIndexResource<
  Props = AWSIndexProps,
> extends ResourceDeclaration<typeof AWSIndexResourceTypeSchema.Type, Props> {
  /**
   * The Uuid getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Uuid() {
    return this.readOutput(
      "Uuid",
      Schema.requiredKey(AWSIndexOutputsSchema.fields.Uuid),
    );
  }
  /**
   * The IndexName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IndexName() {
    return this.readOutput("IndexName", AWSIndexOutputsSchema.fields.IndexName);
  }
  /**
   * The CollectionEndpoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CollectionEndpoint() {
    return this.readOutput(
      "CollectionEndpoint",
      AWSIndexOutputsSchema.fields.CollectionEndpoint,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSIndexOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSIndexOutputsSchema.fields, name);
  }
}

/**
 * The createAWSIndexDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIndexDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSIndexResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIndexResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIndexResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIndexResource(fields);
}

/**
 * The AWSIndex function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIndex = Effect.fn("AWSIndex")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSIndexProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSIndexPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSIndexResourceTypeSchema, {
    propsSchema: AWSIndexPropsSchema,
    requestSchema: AWSIndexRequestSchema,
    outputsSchema: AWSIndexOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSIndexResource = createAWSIndexDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

type IndexSettings = {
  readonly Index?: {
    readonly RefreshInterval?: string;
    readonly Knn?: boolean;
    readonly KnnAlgoParamEfSearch?: number;
  };
  readonly Analysis?: {
    readonly Analyzer?: {
      readonly [x: string]: {
        readonly Type?: string;
        readonly Tokenizer?: string;
        readonly Filter?: globalThis.ReadonlyArray<string>;
        readonly CharFilter?: globalThis.ReadonlyArray<string>;
      };
    };
  };
};

type PropertyMapping = {
  readonly Dimension?: number;
  readonly Index?: boolean;
  readonly Method?: {
    readonly Engine?: "nmslib" | "faiss" | "lucene";
    readonly Name: "hnsw" | "ivf";
    readonly SpaceType?:
      | "l2"
      | "l1"
      | "linf"
      | "cosinesimil"
      | "innerproduct"
      | "hamming";
    readonly Parameters?: {
      readonly EfConstruction?: number;
      readonly M?: number;
    };
  };
  readonly Properties?: {
    readonly [x: string]: PropertyMapping;
  };
  readonly Type: "text" | "knn_vector" | "keyword" | "integer";
  readonly Analyzer?: string;
  readonly SpaceType?:
    | "l2"
    | "l1"
    | "linf"
    | "cosinesimil"
    | "innerproduct"
    | "hamming";
  readonly CompressionLevel?: "16x" | "32x" | "8x" | "4x" | "2x" | "1x";
  readonly Value?: string;
};

type ResourceInputProperties = {
  readonly CollectionEndpoint: string;
  readonly IndexName: string;
  readonly Settings?: IndexSettings;
  readonly Mappings?: {
    readonly Properties?: {
      readonly [x: string]: PropertyMapping;
    };
  };
};
