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

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A map of key and value pairs to use to tag your cluster.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  DeletionProtectionEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether deletion protection is enabled in this cluster.",
    }),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  MultiRegionProperties: Schema.optionalKey(
    Schema.Struct({
      WitnessRegion: Schema.optionalKey(
        Schema.String.annotate({
          description: "The witness region in a multi-region cluster.",
        }),
      ),
      Clusters: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({
            description:
              "The cluster Amazon Resource Name (ARN) in a multi-region cluster.",
          }),
        ).check(Schema.isUnique()),
      ),
    }).annotate({
      description: "The Multi-region properties associated to this cluster.",
    }),
  ),
  KmsEncryptionKey: Schema.optionalKey(
    Schema.String.annotate({
      description: "The KMS key that encrypts data on the cluster.",
    }),
  ),
  PolicyDocument: Schema.optionalKey(
    Schema.String.annotate({
      description: "The IAM policy applied to the cluster resource.",
    }),
  ),
});

export type AWSClusterProps = typeof AWSClusterPropsSchema.Type;

export const AWSClusterResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "dsql",
  resource: "cluster",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/Identifier"],
});

export const AWSClusterPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSClusterResourceSchema,
);

export type AWSClusterOutputs = typeof AWSClusterOutputsSchema.Type;

export const AWSClusterOutputsSchema = Schema.Struct({
  ResourceArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) for the cluster.",
    }),
  ),
  Identifier: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the created cluster." }),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The time of when the cluster was created in ISO-8601 format.",
    }),
  ),
  Status: Schema.optionalKey(
    Schema.String.annotate({ description: "The status of the cluster." }),
  ),
  VpcEndpointServiceName: Schema.optionalKey(
    Schema.String.annotate({ description: "The VPC endpoint service name." }),
  ),
  EncryptionDetails: Schema.optionalKey(
    Schema.Struct({
      EncryptionStatus: Schema.optionalKey(
        Schema.String.annotate({
          description: "The status of encryption for the cluster.",
        }),
      ),
      EncryptionType: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The type of encryption that protects data in the cluster.",
        }),
      ),
      KmsKeyArn: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The Amazon Resource Name (ARN) of the KMS key that encrypts data in the cluster.",
        }),
      ),
    }).annotate({
      description: "The encryption configuration details for the cluster.",
    }),
  ),
  PolicyVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: "The version number of the cluster's resource based policy",
    }),
  ),
  Endpoint: Schema.optionalKey(
    Schema.String.annotate({ description: "The DSQL cluster endpoint." }),
  ),
  VpcEndpoint: Schema.optionalKey(
    Schema.String.annotate({ description: "The DSQL cluster VPC endpoint." }),
  ),
});

export type AWSClusterRequest = typeof AWSClusterRequestSchema.Type;

export const AWSClusterRequestSchema = ResourceInputProperties;

/**
 * The AWSClusterResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSClusterResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("dsql"),
  resource: Schema.tag("cluster"),
});

/**
 * The AWSClusterResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSClusterResource<
  Props = AWSClusterProps,
> extends ResourceDeclaration<typeof AWSClusterResourceTypeSchema.Type, Props> {
  /**
   * The ResourceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceArn() {
    return this.readOutput(
      "ResourceArn",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.ResourceArn),
    );
  }
  /**
   * The Identifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Identifier() {
    return this.readOutput(
      "Identifier",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.Identifier),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.Status),
    );
  }
  /**
   * The VpcEndpointServiceName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VpcEndpointServiceName() {
    return this.readOutput(
      "VpcEndpointServiceName",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.VpcEndpointServiceName),
    );
  }
  /**
   * The EncryptionDetails getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EncryptionDetails() {
    return this.readOutput(
      "EncryptionDetails",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.EncryptionDetails),
    );
  }
  /**
   * The PolicyVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PolicyVersion() {
    return this.readOutput(
      "PolicyVersion",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.PolicyVersion),
    );
  }
  /**
   * The Endpoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Endpoint() {
    return this.readOutput(
      "Endpoint",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.Endpoint),
    );
  }
  /**
   * The VpcEndpoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VpcEndpoint() {
    return this.readOutput(
      "VpcEndpoint",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.VpcEndpoint),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSClusterOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSClusterOutputsSchema.fields, name);
  }
}

/**
 * The createAWSClusterDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSClusterDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSClusterResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSClusterResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSClusterResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSClusterResource(fields);
}

/**
 * The AWSCluster function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCluster = Effect.fn("AWSCluster")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSClusterProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSClusterPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSClusterResourceTypeSchema,
    {
      propsSchema: AWSClusterPropsSchema,
      requestSchema: AWSClusterRequestSchema,
      outputsSchema: AWSClusterOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSClusterResource = createAWSClusterDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
