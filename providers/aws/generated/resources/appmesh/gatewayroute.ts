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

const GatewayRouteVirtualService = Schema.Struct({
  VirtualServiceName: Schema.String,
}).annotate({ identifier: "GatewayRouteVirtualService" });

const GatewayRouteTarget = Schema.Struct({
  VirtualService: GatewayRouteVirtualService,
  Port: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "GatewayRouteTarget" });

const HttpGatewayRoutePathRewrite = Schema.Struct({
  Exact: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "HttpGatewayRoutePathRewrite" });

const GatewayRouteHostnameRewrite = Schema.Struct({
  DefaultTargetHostname: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "GatewayRouteHostnameRewrite" });

const HttpGatewayRoutePrefixRewrite = Schema.Struct({
  Value: Schema.optionalKey(Schema.String),
  DefaultPrefix: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "HttpGatewayRoutePrefixRewrite" });

const HttpGatewayRouteRewrite = Schema.Struct({
  Path: Schema.optionalKey(HttpGatewayRoutePathRewrite),
  Hostname: Schema.optionalKey(GatewayRouteHostnameRewrite),
  Prefix: Schema.optionalKey(HttpGatewayRoutePrefixRewrite),
}).annotate({ identifier: "HttpGatewayRouteRewrite" });

const HttpGatewayRouteAction = Schema.Struct({
  Target: GatewayRouteTarget,
  Rewrite: Schema.optionalKey(HttpGatewayRouteRewrite),
}).annotate({ identifier: "HttpGatewayRouteAction" });

const HttpPathMatch = Schema.Struct({
  Regex: Schema.optionalKey(Schema.String),
  Exact: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "HttpPathMatch" });

const GatewayRouteRangeMatch = Schema.Struct({
  Start: Schema.Int,
  End: Schema.Int,
}).annotate({ identifier: "GatewayRouteRangeMatch" });

const HttpGatewayRouteHeaderMatch = Schema.Struct({
  Suffix: Schema.optionalKey(Schema.String),
  Exact: Schema.optionalKey(Schema.String),
  Prefix: Schema.optionalKey(Schema.String),
  Regex: Schema.optionalKey(Schema.String),
  Range: Schema.optionalKey(GatewayRouteRangeMatch),
}).annotate({ identifier: "HttpGatewayRouteHeaderMatch" });

const HttpGatewayRouteHeader = Schema.Struct({
  Invert: Schema.optionalKey(Schema.Boolean),
  Name: Schema.String,
  Match: Schema.optionalKey(HttpGatewayRouteHeaderMatch),
}).annotate({ identifier: "HttpGatewayRouteHeader" });

const GatewayRouteHostnameMatch = Schema.Struct({
  Suffix: Schema.optionalKey(Schema.String),
  Exact: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "GatewayRouteHostnameMatch" });

const HttpQueryParameterMatch = Schema.Struct({
  Exact: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "HttpQueryParameterMatch" });

const QueryParameter = Schema.Struct({
  Name: Schema.String,
  Match: Schema.optionalKey(HttpQueryParameterMatch),
}).annotate({ identifier: "QueryParameter" });

const HttpGatewayRouteMatch = Schema.Struct({
  Path: Schema.optionalKey(HttpPathMatch),
  Headers: Schema.optionalKey(Schema.Array(HttpGatewayRouteHeader)),
  Port: Schema.optionalKey(Schema.Int),
  Hostname: Schema.optionalKey(GatewayRouteHostnameMatch),
  Prefix: Schema.optionalKey(Schema.String),
  Method: Schema.optionalKey(Schema.String),
  QueryParameters: Schema.optionalKey(Schema.Array(QueryParameter)),
}).annotate({ identifier: "HttpGatewayRouteMatch" });

const HttpGatewayRoute = Schema.Struct({
  Action: HttpGatewayRouteAction,
  Match: HttpGatewayRouteMatch,
}).annotate({ identifier: "HttpGatewayRoute" });

const GrpcGatewayRouteRewrite = Schema.Struct({
  Hostname: Schema.optionalKey(GatewayRouteHostnameRewrite),
}).annotate({ identifier: "GrpcGatewayRouteRewrite" });

const GrpcGatewayRouteAction = Schema.Struct({
  Target: GatewayRouteTarget,
  Rewrite: Schema.optionalKey(GrpcGatewayRouteRewrite),
}).annotate({ identifier: "GrpcGatewayRouteAction" });

const GatewayRouteMetadataMatch = Schema.Struct({
  Suffix: Schema.optionalKey(Schema.String),
  Exact: Schema.optionalKey(Schema.String),
  Prefix: Schema.optionalKey(Schema.String),
  Regex: Schema.optionalKey(Schema.String),
  Range: Schema.optionalKey(GatewayRouteRangeMatch),
}).annotate({ identifier: "GatewayRouteMetadataMatch" });

const GrpcGatewayRouteMetadata = Schema.Struct({
  Invert: Schema.optionalKey(Schema.Boolean),
  Name: Schema.String,
  Match: Schema.optionalKey(GatewayRouteMetadataMatch),
}).annotate({ identifier: "GrpcGatewayRouteMetadata" });

const GrpcGatewayRouteMatch = Schema.Struct({
  Hostname: Schema.optionalKey(GatewayRouteHostnameMatch),
  Metadata: Schema.optionalKey(Schema.Array(GrpcGatewayRouteMetadata)),
  ServiceName: Schema.optionalKey(Schema.String),
  Port: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "GrpcGatewayRouteMatch" });

const GrpcGatewayRoute = Schema.Struct({
  Action: GrpcGatewayRouteAction,
  Match: GrpcGatewayRouteMatch,
}).annotate({ identifier: "GrpcGatewayRoute" });

const GatewayRouteSpec = Schema.Struct({
  HttpRoute: Schema.optionalKey(HttpGatewayRoute),
  Http2Route: Schema.optionalKey(HttpGatewayRoute),
  GrpcRoute: Schema.optionalKey(GrpcGatewayRoute),
  Priority: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "GatewayRouteSpec" });

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  MeshName: Schema.String,
  VirtualGatewayName: Schema.String,
  MeshOwner: Schema.optionalKey(Schema.String),
  GatewayRouteName: Schema.optionalKey(Schema.String),
  Spec: GatewayRouteSpec,
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSGatewayRouteProps = typeof AWSGatewayRoutePropsSchema.Type;

export const AWSGatewayRouteResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "appmesh",
    resource: "gatewayroute",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["MeshName"],
        ["VirtualGatewayName"],
        ["MeshOwner"],
        ["GatewayRouteName"],
      ],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSGatewayRoutePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSGatewayRouteResourceSchema,
);

export type AWSGatewayRouteOutputs = typeof AWSGatewayRouteOutputsSchema.Type;

export const AWSGatewayRouteOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  ResourceOwner: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
  Uid: Schema.optionalKey(Schema.String),
});

export type AWSGatewayRouteRequest = typeof AWSGatewayRouteRequestSchema.Type;

export const AWSGatewayRouteRequestSchema = ResourceInputProperties;

/**
 * The AWSGatewayRouteResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSGatewayRouteResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appmesh"),
  resource: Schema.tag("gatewayroute"),
});

/**
 * The AWSGatewayRouteResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSGatewayRouteResource<
  Props = AWSGatewayRouteProps,
> extends ResourceDeclaration<
  typeof AWSGatewayRouteResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSGatewayRouteOutputsSchema.fields.Id),
    );
  }
  /**
   * The ResourceOwner getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceOwner() {
    return this.readOutput(
      "ResourceOwner",
      Schema.requiredKey(AWSGatewayRouteOutputsSchema.fields.ResourceOwner),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSGatewayRouteOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Uid getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Uid() {
    return this.readOutput(
      "Uid",
      Schema.requiredKey(AWSGatewayRouteOutputsSchema.fields.Uid),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSGatewayRouteOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSGatewayRouteOutputsSchema.fields, name);
  }
}

/**
 * The createAWSGatewayRouteDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSGatewayRouteDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSGatewayRouteResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSGatewayRouteResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSGatewayRouteResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSGatewayRouteResource(fields);
}

/**
 * The AWSGatewayRoute function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSGatewayRoute = Effect.fn("AWSGatewayRoute")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSGatewayRouteProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSGatewayRoutePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSGatewayRouteResourceTypeSchema,
    {
      propsSchema: AWSGatewayRoutePropsSchema,
      requestSchema: AWSGatewayRouteRequestSchema,
      outputsSchema: AWSGatewayRouteOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSGatewayRouteResource = createAWSGatewayRouteDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
