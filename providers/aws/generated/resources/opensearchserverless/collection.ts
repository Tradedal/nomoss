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
  new globalThis.RegExp("^[a-z][a-z0-9-]{2,63}$", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key in the key-value pair",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description: "The value in the key-value pair",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair metadata associated with resource",
  identifier: "Tag",
});

const CollectionType = Schema.Literals([
  "SEARCH",
  "TIMESERIES",
  "VECTORSEARCH",
]).annotate({
  description: "The possible types for the collection",
  identifier: "CollectionType",
});

const StandbyReplicas = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  description: "The possible standby replicas for the collection",
  identifier: "StandbyReplicas",
});

const DeletionProtection = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  description: "The deletion protection state of the collection",
  identifier: "DeletionProtection",
});

const EncryptionConfig = Schema.Struct({
  AWSOwnedKey: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Indicates whether to use an AWS owned key for encryption.",
    }),
  ),
  KmsKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Key Management Service key used to encrypt the collection.",
    }),
  ),
}).annotate({
  description: "Encryption settings for the collection",
  identifier: "EncryptionConfig",
});

const ServerlessVectorAcceleration = Schema.Literals([
  "ENABLED",
  "DISABLED",
  "ALLOWED",
]).annotate({
  description:
    "Indicates whether GPU acceleration is enabled for vector indexing",
  identifier: "ServerlessVectorAcceleration",
});

const VectorOptions = Schema.Struct({
  ServerlessVectorAcceleration: Schema.optionalKey(
    ServerlessVectorAcceleration,
  ),
}).annotate({
  description: "Vector search configuration options for the collection",
  identifier: "VectorOptions",
});

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the collection",
    }).check(Schema.isMaxCodePoints(1000)),
  ),
  Name: Schema.String.annotate({
    description:
      "The name of the collection.\n\nThe name must meet the following criteria:\nUnique to your account and AWS Region\nStarts with a lowercase letter\nContains only lowercase letters a-z, the numbers 0-9 and the hyphen (-)\nContains between 3 and 64 characters\n",
  }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(64),
    resourcePattern_1,
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "List of tags to be added to the resource" })
      .check(Schema.isMinLength(0), Schema.isMaxLength(50)),
  ),
  Type: Schema.optionalKey(CollectionType),
  StandbyReplicas: Schema.optionalKey(StandbyReplicas),
  DeletionProtection: Schema.optionalKey(DeletionProtection),
  CollectionGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the collection group to associate with the collection.",
    }),
  ),
  EncryptionConfig: Schema.optionalKey(EncryptionConfig),
  VectorOptions: Schema.optionalKey(VectorOptions),
});

const FipsEndpoints = Schema.Struct({
  CollectionEndpoint: Schema.optionalKey(Schema.String),
  DashboardEndpoint: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "FipsEndpoints" });

export type AWSCollectionProps = typeof AWSCollectionPropsSchema.Type;

export const AWSCollectionResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "opensearchserverless",
  resource: "collection",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["Name"],
      ["Tags"],
      ["Type"],
      ["StandbyReplicas"],
      ["CollectionGroupName"],
      ["EncryptionConfig"],
    ],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSCollectionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCollectionResourceSchema,
);

export type AWSCollectionOutputs = typeof AWSCollectionOutputsSchema.Type;

export const AWSCollectionOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The identifier of the collection",
    }).check(Schema.isMinCodePoints(3), Schema.isMaxCodePoints(40)),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the collection.",
    }),
  ),
  CollectionEndpoint: Schema.optionalKey(
    Schema.String.annotate({ description: "The endpoint for the collection." }),
  ),
  DashboardEndpoint: Schema.optionalKey(
    Schema.String.annotate({
      description: "The OpenSearch Dashboards endpoint for the collection.",
    }),
  ),
  FipsEndpoints: Schema.optionalKey(FipsEndpoints),
  KmsKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Key Management Service key used to encrypt the collection.",
    }),
  ),
});

export type AWSCollectionRequest = typeof AWSCollectionRequestSchema.Type;

export const AWSCollectionRequestSchema = ResourceInputProperties;

/**
 * The AWSCollectionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCollectionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("opensearchserverless"),
  resource: Schema.tag("collection"),
});

/**
 * The AWSCollectionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCollectionResource<
  Props = AWSCollectionProps,
> extends ResourceDeclaration<
  typeof AWSCollectionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSCollectionOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSCollectionOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CollectionEndpoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CollectionEndpoint() {
    return this.readOutput(
      "CollectionEndpoint",
      Schema.requiredKey(AWSCollectionOutputsSchema.fields.CollectionEndpoint),
    );
  }
  /**
   * The DashboardEndpoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DashboardEndpoint() {
    return this.readOutput(
      "DashboardEndpoint",
      Schema.requiredKey(AWSCollectionOutputsSchema.fields.DashboardEndpoint),
    );
  }
  /**
   * The FipsEndpoints getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FipsEndpoints() {
    return this.readOutput(
      "FipsEndpoints",
      Schema.requiredKey(AWSCollectionOutputsSchema.fields.FipsEndpoints),
    );
  }
  /**
   * The KmsKeyArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get KmsKeyArn() {
    return this.readOutput(
      "KmsKeyArn",
      Schema.requiredKey(AWSCollectionOutputsSchema.fields.KmsKeyArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCollectionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSCollectionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCollectionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCollectionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCollectionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCollectionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCollectionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCollectionResource(fields);
}

/**
 * The AWSCollection function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCollection = Effect.fn("AWSCollection")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSCollectionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSCollectionPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSCollectionResourceTypeSchema,
    {
      propsSchema: AWSCollectionPropsSchema,
      requestSchema: AWSCollectionRequestSchema,
      outputsSchema: AWSCollectionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSCollectionResource = createAWSCollectionDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
