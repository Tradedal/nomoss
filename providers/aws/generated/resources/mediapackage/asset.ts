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

const EgressEndpoint = Schema.Struct({
  PackagingConfigurationId: Schema.String.annotate({
    description:
      "The ID of the PackagingConfiguration being applied to the Asset.",
  }),
  Url: Schema.String.annotate({
    description: "The URL of the parent manifest for the repackaged Asset.",
  }),
}).annotate({
  description:
    "The endpoint URL used to access an Asset using one PackagingConfiguration.",
  identifier: "EgressEndpoint",
});

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  EgressEndpoints: Schema.optionalKey(
    Schema.Array(EgressEndpoint).annotate({
      description: "The list of egress endpoints available for the Asset.",
    }),
  ),
  Id: Schema.String.annotate({
    description: "The unique identifier for the Asset.",
  }),
  PackagingGroupId: Schema.String.annotate({
    description: "The ID of the PackagingGroup for the Asset.",
  }),
  ResourceId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The resource ID to include in SPEKE key requests.",
    }),
  ),
  SourceArn: Schema.String.annotate({
    description: "ARN of the source object in S3.",
  }),
  SourceRoleArn: Schema.String.annotate({
    description: "The IAM role_arn used to access the source S3 bucket.",
  }),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "A collection of tags associated with a resource",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSAssetProps = typeof AWSAssetPropsSchema.Type;

export const AWSAssetResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "mediapackage",
  resource: "asset",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Id"], ["Tags"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSAssetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAssetResourceSchema,
);

export type AWSAssetOutputs = typeof AWSAssetOutputsSchema.Type;

export const AWSAssetOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the Asset." }),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time the Asset was initially submitted for Ingest.",
    }),
  ),
  Id: Schema.String.annotate({
    description: "The unique identifier for the Asset.",
  }),
});

export type AWSAssetRequest = typeof AWSAssetRequestSchema.Type;

export const AWSAssetRequestSchema = ResourceInputProperties;

/**
 * The AWSAssetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAssetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("mediapackage"),
  resource: Schema.tag("asset"),
});

/**
 * The AWSAssetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAssetResource<
  Props = AWSAssetProps,
> extends ResourceDeclaration<typeof AWSAssetResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSAssetOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSAssetOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput("Id", AWSAssetOutputsSchema.fields.Id);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAssetOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSAssetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAssetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAssetDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSAssetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAssetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAssetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAssetResource(fields);
}

/**
 * The AWSAsset function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAsset = Effect.fn("AWSAsset")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAssetProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAssetPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSAssetResourceTypeSchema, {
    propsSchema: AWSAssetPropsSchema,
    requestSchema: AWSAssetRequestSchema,
    outputsSchema: AWSAssetOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSAssetResource = createAWSAssetDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
