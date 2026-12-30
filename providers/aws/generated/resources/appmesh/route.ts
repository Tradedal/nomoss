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

const WeightedTarget = Schema.Struct({
  VirtualNode: Schema.String,
  Weight: Schema.Int,
  Port: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "WeightedTarget" });

const HttpRouteAction = Schema.Struct({
  WeightedTargets: Schema.Array(WeightedTarget),
}).annotate({ identifier: "HttpRouteAction" });

const Duration = Schema.Struct({
  Value: Schema.Int,
  Unit: Schema.String,
}).annotate({ identifier: "Duration" });

const HttpRetryPolicy = Schema.Struct({
  MaxRetries: Schema.Int,
  TcpRetryEvents: Schema.optionalKey(Schema.Array(Schema.String)),
  PerRetryTimeout: Duration,
  HttpRetryEvents: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "HttpRetryPolicy" });

const HttpTimeout = Schema.Struct({
  PerRequest: Schema.optionalKey(Duration),
  Idle: Schema.optionalKey(Duration),
}).annotate({ identifier: "HttpTimeout" });

const HttpPathMatch = Schema.Struct({
  Regex: Schema.optionalKey(Schema.String),
  Exact: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "HttpPathMatch" });

const MatchRange = Schema.Struct({
  Start: Schema.Int,
  End: Schema.Int,
}).annotate({ identifier: "MatchRange" });

const HeaderMatchMethod = Schema.Struct({
  Suffix: Schema.optionalKey(Schema.String),
  Exact: Schema.optionalKey(Schema.String),
  Prefix: Schema.optionalKey(Schema.String),
  Regex: Schema.optionalKey(Schema.String),
  Range: Schema.optionalKey(MatchRange),
}).annotate({ identifier: "HeaderMatchMethod" });

const HttpRouteHeader = Schema.Struct({
  Invert: Schema.optionalKey(Schema.Boolean),
  Name: Schema.String,
  Match: Schema.optionalKey(HeaderMatchMethod),
}).annotate({ identifier: "HttpRouteHeader" });

const HttpQueryParameterMatch = Schema.Struct({
  Exact: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "HttpQueryParameterMatch" });

const QueryParameter = Schema.Struct({
  Name: Schema.String,
  Match: Schema.optionalKey(HttpQueryParameterMatch),
}).annotate({ identifier: "QueryParameter" });

const HttpRouteMatch = Schema.Struct({
  Path: Schema.optionalKey(HttpPathMatch),
  Scheme: Schema.optionalKey(Schema.String),
  Headers: Schema.optionalKey(Schema.Array(HttpRouteHeader)),
  Port: Schema.optionalKey(Schema.Int),
  Prefix: Schema.optionalKey(Schema.String),
  Method: Schema.optionalKey(Schema.String),
  QueryParameters: Schema.optionalKey(Schema.Array(QueryParameter)),
}).annotate({ identifier: "HttpRouteMatch" });

const HttpRoute = Schema.Struct({
  Action: HttpRouteAction,
  RetryPolicy: Schema.optionalKey(HttpRetryPolicy),
  Timeout: Schema.optionalKey(HttpTimeout),
  Match: HttpRouteMatch,
}).annotate({ identifier: "HttpRoute" });

const GrpcRouteAction = Schema.Struct({
  WeightedTargets: Schema.Array(WeightedTarget),
}).annotate({ identifier: "GrpcRouteAction" });

const GrpcRetryPolicy = Schema.Struct({
  MaxRetries: Schema.Int,
  TcpRetryEvents: Schema.optionalKey(Schema.Array(Schema.String)),
  PerRetryTimeout: Duration,
  GrpcRetryEvents: Schema.optionalKey(Schema.Array(Schema.String)),
  HttpRetryEvents: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "GrpcRetryPolicy" });

const GrpcTimeout = Schema.Struct({
  PerRequest: Schema.optionalKey(Duration),
  Idle: Schema.optionalKey(Duration),
}).annotate({ identifier: "GrpcTimeout" });

const GrpcRouteMetadataMatchMethod = Schema.Struct({
  Suffix: Schema.optionalKey(Schema.String),
  Exact: Schema.optionalKey(Schema.String),
  Prefix: Schema.optionalKey(Schema.String),
  Regex: Schema.optionalKey(Schema.String),
  Range: Schema.optionalKey(MatchRange),
}).annotate({ identifier: "GrpcRouteMetadataMatchMethod" });

const GrpcRouteMetadata = Schema.Struct({
  Invert: Schema.optionalKey(Schema.Boolean),
  Name: Schema.String,
  Match: Schema.optionalKey(GrpcRouteMetadataMatchMethod),
}).annotate({ identifier: "GrpcRouteMetadata" });

const GrpcRouteMatch = Schema.Struct({
  Metadata: Schema.optionalKey(Schema.Array(GrpcRouteMetadata)),
  MethodName: Schema.optionalKey(Schema.String),
  ServiceName: Schema.optionalKey(Schema.String),
  Port: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "GrpcRouteMatch" });

const GrpcRoute = Schema.Struct({
  Action: GrpcRouteAction,
  RetryPolicy: Schema.optionalKey(GrpcRetryPolicy),
  Timeout: Schema.optionalKey(GrpcTimeout),
  Match: GrpcRouteMatch,
}).annotate({ identifier: "GrpcRoute" });

const TcpRouteAction = Schema.Struct({
  WeightedTargets: Schema.Array(WeightedTarget),
}).annotate({ identifier: "TcpRouteAction" });

const TcpTimeout = Schema.Struct({
  Idle: Schema.optionalKey(Duration),
}).annotate({ identifier: "TcpTimeout" });

const TcpRouteMatch = Schema.Struct({
  Port: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "TcpRouteMatch" });

const TcpRoute = Schema.Struct({
  Action: TcpRouteAction,
  Timeout: Schema.optionalKey(TcpTimeout),
  Match: Schema.optionalKey(TcpRouteMatch),
}).annotate({ identifier: "TcpRoute" });

const RouteSpec = Schema.Struct({
  HttpRoute: Schema.optionalKey(HttpRoute),
  Http2Route: Schema.optionalKey(HttpRoute),
  GrpcRoute: Schema.optionalKey(GrpcRoute),
  TcpRoute: Schema.optionalKey(TcpRoute),
  Priority: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "RouteSpec" });

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  MeshName: Schema.String,
  VirtualRouterName: Schema.String,
  MeshOwner: Schema.optionalKey(Schema.String),
  RouteName: Schema.optionalKey(Schema.String),
  Spec: RouteSpec,
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSRouteProps = typeof AWSRoutePropsSchema.Type;

export const AWSRouteResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "appmesh",
  resource: "route",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["MeshName"],
      ["VirtualRouterName"],
      ["RouteName"],
      ["MeshOwner"],
    ],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSRoutePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSRouteResourceSchema,
);

export type AWSRouteOutputs = typeof AWSRouteOutputsSchema.Type;

export const AWSRouteOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  ResourceOwner: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
  Uid: Schema.optionalKey(Schema.String),
});

export type AWSRouteRequest = typeof AWSRouteRequestSchema.Type;

export const AWSRouteRequestSchema = ResourceInputProperties;

/**
 * The AWSRouteResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRouteResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appmesh"),
  resource: Schema.tag("route"),
});

/**
 * The AWSRouteResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRouteResource<
  Props = AWSRouteProps,
> extends ResourceDeclaration<typeof AWSRouteResourceTypeSchema.Type, Props> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSRouteOutputsSchema.fields.Id),
    );
  }
  /**
   * The ResourceOwner getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceOwner() {
    return this.readOutput(
      "ResourceOwner",
      Schema.requiredKey(AWSRouteOutputsSchema.fields.ResourceOwner),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSRouteOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Uid getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Uid() {
    return this.readOutput(
      "Uid",
      Schema.requiredKey(AWSRouteOutputsSchema.fields.Uid),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRouteOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSRouteOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRouteDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRouteDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSRouteResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRouteResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRouteResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRouteResource(fields);
}

/**
 * The AWSRoute function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRoute = Effect.fn("AWSRoute")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSRouteProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSRoutePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSRouteResourceTypeSchema, {
    propsSchema: AWSRoutePropsSchema,
    requestSchema: AWSRouteRequestSchema,
    outputsSchema: AWSRouteOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSRouteResource = createAWSRouteDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
