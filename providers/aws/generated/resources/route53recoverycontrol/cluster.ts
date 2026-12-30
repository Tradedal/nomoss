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
  new globalThis.RegExp("^[A-Za-z0-9:\\/_-]*$", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description:
      "Name of a Cluster. You can use any non-white space character in the name",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "A collection of tags associated with a resource",
    }),
  ),
  NetworkType: Schema.optionalKey(
    Schema.Literals(["IPV4", "DUALSTACK"]).annotate({
      description:
        "Cluster supports IPv4 endpoints and Dual-stack IPv4 and IPv6 endpoints. NetworkType can be IPV4 or DUALSTACK.",
    }),
  ),
});

const ClusterEndpoint = Schema.Struct({
  Endpoint: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  Region: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(32)),
  ),
}).annotate({ identifier: "ClusterEndpoint" });

export type AWSClusterProps = typeof AWSClusterPropsSchema.Type;

export const AWSClusterResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "route53recoverycontrol",
  resource: "cluster",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"], ["Tags"]],
  },
  primaryIdentifier: ["/properties/ClusterArn"],
});

export const AWSClusterPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSClusterResourceSchema,
);

export type AWSClusterOutputs = typeof AWSClusterOutputsSchema.Type;

export const AWSClusterOutputsSchema = Schema.Struct({
  ClusterArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the cluster.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
  ),
  ClusterEndpoints: Schema.optionalKey(
    Schema.Array(ClusterEndpoint).annotate({
      description: "Endpoints for the cluster.",
    }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(["PENDING", "DEPLOYED", "PENDING_DELETION"]).annotate({
      description:
        "Deployment status of a resource. Status can be one of the following: PENDING, DEPLOYED, PENDING_DELETION.",
    }),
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
  service: Schema.tag("route53recoverycontrol"),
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
   * The ClusterArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ClusterArn() {
    return this.readOutput(
      "ClusterArn",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.ClusterArn),
    );
  }
  /**
   * The ClusterEndpoints getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ClusterEndpoints() {
    return this.readOutput(
      "ClusterEndpoints",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.ClusterEndpoints),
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
