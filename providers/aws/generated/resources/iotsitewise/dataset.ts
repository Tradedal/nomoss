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
    "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
    "u",
  ),
);

const KendraSourceDetail = Schema.Struct({
  KnowledgeBaseArn: Schema.String.annotate({
    description: "The knowledgeBaseArn details for the Kendra dataset source.",
  }),
  RoleArn: Schema.String.annotate({
    description: "The roleARN details for the Kendra dataset source.",
  }),
}).annotate({ identifier: "KendraSourceDetail" });

const SourceDetail = Schema.Struct({
  Kendra: Schema.optionalKey(KendraSourceDetail),
}).annotate({ identifier: "SourceDetail" });

const DatasetSource = Schema.Struct({
  SourceFormat: Schema.Literal("KNOWLEDGE_BASE").annotate({
    description:
      "The format of the dataset source associated with the dataset.",
  }),
  SourceType: Schema.Literal("KENDRA").annotate({
    description: "The type of data source for the dataset.",
  }),
  SourceDetail: Schema.optionalKey(SourceDetail),
}).annotate({ identifier: "DatasetSource" });

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  DatasetName: Schema.String.annotate({
    description: "The name of the dataset.",
  }),
  DatasetDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description about the dataset, and its functionality.",
    }),
  ),
  DatasetSource: DatasetSource,
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSDatasetProps = typeof AWSDatasetPropsSchema.Type;

export const AWSDatasetResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "iotsitewise",
  resource: "dataset",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/DatasetId"],
});

export const AWSDatasetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDatasetResourceSchema,
);

export type AWSDatasetOutputs = typeof AWSDatasetOutputsSchema.Type;

export const AWSDatasetOutputsSchema = Schema.Struct({
  DatasetArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the dataset." }),
  ),
  DatasetId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the dataset." }).check(
      Schema.isMinCodePoints(36),
      Schema.isMaxCodePoints(36),
      resourcePattern_1,
    ),
  ),
});

export type AWSDatasetRequest = typeof AWSDatasetRequestSchema.Type;

export const AWSDatasetRequestSchema = ResourceInputProperties;

/**
 * The AWSDatasetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDatasetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iotsitewise"),
  resource: Schema.tag("dataset"),
});

/**
 * The AWSDatasetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDatasetResource<
  Props = AWSDatasetProps,
> extends ResourceDeclaration<typeof AWSDatasetResourceTypeSchema.Type, Props> {
  /**
   * The DatasetArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DatasetArn() {
    return this.readOutput(
      "DatasetArn",
      Schema.requiredKey(AWSDatasetOutputsSchema.fields.DatasetArn),
    );
  }
  /**
   * The DatasetId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DatasetId() {
    return this.readOutput(
      "DatasetId",
      Schema.requiredKey(AWSDatasetOutputsSchema.fields.DatasetId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDatasetOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSDatasetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDatasetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDatasetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDatasetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDatasetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDatasetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDatasetResource(fields);
}

/**
 * The AWSDataset function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDataset = Effect.fn("AWSDataset")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDatasetProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDatasetPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDatasetResourceTypeSchema,
    {
      propsSchema: AWSDatasetPropsSchema,
      requestSchema: AWSDatasetRequestSchema,
      outputsSchema: AWSDatasetOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDatasetResource = createAWSDatasetDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
