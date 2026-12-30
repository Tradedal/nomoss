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
    "arn:aws(|-cn|-us-gov):kms:[a-zA-Z0-9-]*:[0-9]{12}:key\\/[a-zA-Z0-9-]{36}",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*$", "u"),
);

const VectorSearchConfiguration = Schema.Struct({
  VectorSearchDimension: Schema.Number.annotate({
    description: "The vector search dimension",
  }).check(Schema.isInt()),
}).annotate({
  description: "The vector search configuration.",
  identifier: "VectorSearchConfiguration",
});

const Tag = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  PublicConnectivity: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether the Graph can be reached over the internet. Access to all graphs requires IAM authentication.\n\nWhen the Graph is publicly reachable, its Domain Name System (DNS) endpoint resolves to the public IP address from the internet.\n\nWhen the Graph isn't publicly reachable, you need to create a PrivateGraphEndpoint in a given VPC to ensure the DNS name resolves to a private IP address that is reachable from the VPC.\n\n_Default_: If not specified, the default value is false.",
    }),
  ),
  KmsKeyIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the KMS key used to encrypt data in the Neptune Analytics graph. If not specified, the graph is encrypted with an AWS managed key.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1024),
      resourcePattern_1,
    ),
  ),
  GraphName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Contains a user-supplied name for the Graph.\n\nIf you don't specify a name, we generate a unique Graph Name using a combination of Stack Name and a UUID comprising of 4 characters.\n\n_Important_: If you specify a name, you cannot perform updates that require replacement of this resource. You can perform updates that require no or some interruption. If you must replace the resource, specify a new name.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(63),
      resourcePattern_2,
    ),
  ),
  ReplicaCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Specifies the number of replicas you want when finished. All replicas will be provisioned in different availability zones.\n\nReplica Count should always be less than or equal to 2.\n\n_Default_: If not specified, the default value is 1.",
    }).check(Schema.isInt()),
  ),
  ProvisionedMemory: Schema.Number.annotate({
    description: "Memory for the Graph.",
  }).check(Schema.isInt()),
  DeletionProtection: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Value that indicates whether the Graph has deletion protection enabled. The graph can't be deleted when deletion protection is enabled.\n\n_Default_: If not specified, the default value is true.",
    }),
  ),
  VectorSearchConfiguration: Schema.optionalKey(VectorSearchConfiguration),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "The tags associated with this graph." })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSGraphProps = typeof AWSGraphPropsSchema.Type;

export const AWSGraphResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "neptunegraph",
  resource: "graph",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["GraphName"],
      ["ReplicaCount"],
      ["VectorSearchConfiguration"],
      ["KmsKeyIdentifier"],
    ],
  },
  primaryIdentifier: ["/properties/GraphId"],
});

export const AWSGraphPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSGraphResourceSchema,
);

export type AWSGraphOutputs = typeof AWSGraphOutputsSchema.Type;

export const AWSGraphOutputsSchema = Schema.Struct({
  GraphArn: Schema.optionalKey(
    Schema.String.annotate({ description: "Graph resource ARN" }),
  ),
  GraphId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The auto-generated id assigned by the service.",
    }),
  ),
  Endpoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The connection endpoint for the graph. For example: `g-12a3bcdef4.us-east-1.neptune-graph.amazonaws.com`",
    }),
  ),
});

export type AWSGraphRequest = typeof AWSGraphRequestSchema.Type;

export const AWSGraphRequestSchema = ResourceInputProperties;

/**
 * The AWSGraphResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSGraphResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("neptunegraph"),
  resource: Schema.tag("graph"),
});

/**
 * The AWSGraphResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSGraphResource<
  Props = AWSGraphProps,
> extends ResourceDeclaration<typeof AWSGraphResourceTypeSchema.Type, Props> {
  /**
   * The GraphArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GraphArn() {
    return this.readOutput(
      "GraphArn",
      Schema.requiredKey(AWSGraphOutputsSchema.fields.GraphArn),
    );
  }
  /**
   * The GraphId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GraphId() {
    return this.readOutput(
      "GraphId",
      Schema.requiredKey(AWSGraphOutputsSchema.fields.GraphId),
    );
  }
  /**
   * The Endpoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Endpoint() {
    return this.readOutput(
      "Endpoint",
      Schema.requiredKey(AWSGraphOutputsSchema.fields.Endpoint),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSGraphOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSGraphOutputsSchema.fields, name);
  }
}

/**
 * The createAWSGraphDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSGraphDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSGraphResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSGraphResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSGraphResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSGraphResource(fields);
}

/**
 * The AWSGraph function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSGraph = Effect.fn("AWSGraph")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSGraphProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSGraphPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSGraphResourceTypeSchema, {
    propsSchema: AWSGraphPropsSchema,
    requestSchema: AWSGraphRequestSchema,
    outputsSchema: AWSGraphOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSGraphResource = createAWSGraphDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
