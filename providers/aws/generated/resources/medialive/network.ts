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

const IpPool = Schema.Struct({
  Cidr: Schema.optionalKey(
    Schema.String.annotate({ description: "IP address cidr pool" }),
  ),
}).annotate({ description: "IP address cidr pool", identifier: "IpPool" });

const Route = Schema.Struct({
  Cidr: Schema.optionalKey(
    Schema.String.annotate({ description: "Ip address cidr" }),
  ),
  Gateway: Schema.optionalKey(
    Schema.String.annotate({
      description: "IP address for the route packet paths",
    }),
  ),
}).annotate({ identifier: "Route" });

const Tags = Schema.Struct({
  Key: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tags",
});

const ResourceInputProperties = Schema.Struct({
  IpPools: Schema.Array(IpPool).annotate({
    description: "The list of IP address cidr pools for the network",
  }),
  Name: Schema.String.annotate({
    description: "The user-specified name of the Network to be created.",
  }),
  Routes: Schema.optionalKey(
    Schema.Array(Route).annotate({ description: "The routes for the network" }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tags).annotate({
      description: "A collection of key-value pairs.",
    }),
  ),
});

const NetworkState = Schema.Literals([
  "CREATING",
  "CREATE_FAILED",
  "ACTIVE",
  "DELETING",
  "IDLE",
  "IN_USE",
  "UPDATING",
  "DELETED",
  "DELETE_FAILED",
]).annotate({ identifier: "NetworkState" });

export type AWSNetworkProps = typeof AWSNetworkPropsSchema.Type;

export const AWSNetworkResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "medialive",
  resource: "network",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/Id"],
});

export const AWSNetworkPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSNetworkResourceSchema,
);

export type AWSNetworkOutputs = typeof AWSNetworkOutputsSchema.Type;

export const AWSNetworkOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the Network." }),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "The unique ID of the Network." }),
  ),
  State: Schema.optionalKey(NetworkState),
  AssociatedClusterIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description:
          "Cluster Ids which have this network ID in their Interface Network Mappings",
      }),
    ),
  ),
});

export type AWSNetworkRequest = typeof AWSNetworkRequestSchema.Type;

export const AWSNetworkRequestSchema = ResourceInputProperties;

/**
 * The AWSNetworkResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSNetworkResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("medialive"),
  resource: Schema.tag("network"),
});

/**
 * The AWSNetworkResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSNetworkResource<
  Props = AWSNetworkProps,
> extends ResourceDeclaration<typeof AWSNetworkResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSNetworkOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSNetworkOutputsSchema.fields.Id),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSNetworkOutputsSchema.fields.State),
    );
  }
  /**
   * The AssociatedClusterIds getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssociatedClusterIds() {
    return this.readOutput(
      "AssociatedClusterIds",
      Schema.requiredKey(AWSNetworkOutputsSchema.fields.AssociatedClusterIds),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSNetworkOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSNetworkOutputsSchema.fields, name);
  }
}

/**
 * The createAWSNetworkDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSNetworkDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSNetworkResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSNetworkResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSNetworkResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSNetworkResource(fields);
}

/**
 * The AWSNetwork function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSNetwork = Effect.fn("AWSNetwork")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSNetworkProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSNetworkPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSNetworkResourceTypeSchema,
    {
      propsSchema: AWSNetworkPropsSchema,
      requestSchema: AWSNetworkRequestSchema,
      outputsSchema: AWSNetworkOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSNetworkResource = createAWSNetworkDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
