// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const AccessLogSettings = Schema.Struct({
  DestinationArn: Schema.optionalKey(Schema.String),
  Format: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AccessLogSettings" });

const RouteSettings = Schema.Struct({
  DetailedMetricsEnabled: Schema.optionalKey(Schema.Boolean),
  LoggingLevel: Schema.optionalKey(Schema.String),
  DataTraceEnabled: Schema.optionalKey(Schema.Boolean),
  ThrottlingBurstLimit: Schema.optionalKey(Schema.Int),
  ThrottlingRateLimit: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "RouteSettings" });

const StageOverrides = Schema.Struct({
  Description: Schema.optionalKey(Schema.String),
  AccessLogSettings: Schema.optionalKey(AccessLogSettings),
  AutoDeploy: Schema.optionalKey(Schema.Boolean),
  RouteSettings: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema),
  ),
  StageVariables: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema),
  ),
  DefaultRouteSettings: Schema.optionalKey(RouteSettings),
}).annotate({ identifier: "StageOverrides" });

const IntegrationOverrides = Schema.Struct({
  TimeoutInMillis: Schema.optionalKey(Schema.Int),
  Description: Schema.optionalKey(Schema.String),
  PayloadFormatVersion: Schema.optionalKey(Schema.String),
  IntegrationMethod: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "IntegrationOverrides" });

const RouteOverrides = Schema.Struct({
  AuthorizationScopes: Schema.optionalKey(Schema.Array(Schema.String)),
  Target: Schema.optionalKey(Schema.String),
  AuthorizationType: Schema.optionalKey(Schema.String),
  AuthorizerId: Schema.optionalKey(Schema.String),
  OperationName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "RouteOverrides" });

const StageOverrides_1 = Schema.Struct({
  Description: Schema.optionalKey(Schema.String),
  AccessLogSettings: Schema.optionalKey(AccessLogSettings),
  AutoDeploy: Schema.optionalKey(Schema.Boolean),
  RouteSettings: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  StageVariables: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  DefaultRouteSettings: Schema.optionalKey(RouteSettings),
}).annotate({ identifier: "StageOverrides_1" });

export type AWSApiGatewayManagedOverridesProps =
  typeof AWSApiGatewayManagedOverridesPropsSchema.Type;

export const AWSApiGatewayManagedOverridesResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "apigatewayv2",
    resource: "apigatewaymanagedoverrides",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ApiId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSApiGatewayManagedOverridesPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Stage: Schema.optionalKey(StageOverrides),
    Integration: Schema.optionalKey(IntegrationOverrides),
    ApiId: Schema.String,
    Route: Schema.optionalKey(RouteOverrides),
  }),
  AWSApiGatewayManagedOverridesResourceSchema,
);

export type AWSApiGatewayManagedOverridesOutputs =
  typeof AWSApiGatewayManagedOverridesOutputsSchema.Type;

export const AWSApiGatewayManagedOverridesOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSApiGatewayManagedOverridesRequest =
  typeof AWSApiGatewayManagedOverridesRequestSchema.Type;

export const AWSApiGatewayManagedOverridesRequestSchema = Schema.Struct({
  Stage: Schema.optionalKey(StageOverrides_1),
  Integration: Schema.optionalKey(IntegrationOverrides),
  ApiId: Schema.String,
  Route: Schema.optionalKey(RouteOverrides),
});

/**
 * The AWSApiGatewayManagedOverridesResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSApiGatewayManagedOverridesResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("apigatewayv2"),
  resource: Schema.tag("apigatewaymanagedoverrides"),
});

/**
 * The AWSApiGatewayManagedOverridesResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSApiGatewayManagedOverridesResource<
  Props = AWSApiGatewayManagedOverridesProps,
> extends ResourceDeclaration<
  typeof AWSApiGatewayManagedOverridesResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSApiGatewayManagedOverridesOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSApiGatewayManagedOverridesOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSApiGatewayManagedOverridesOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSApiGatewayManagedOverridesDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSApiGatewayManagedOverridesDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSApiGatewayManagedOverridesResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApiGatewayManagedOverridesResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSApiGatewayManagedOverridesResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSApiGatewayManagedOverridesResource(fields);
}

/**
 * The AWSApiGatewayManagedOverrides function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSApiGatewayManagedOverrides = Effect.fn(
  "AWSApiGatewayManagedOverrides",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSApiGatewayManagedOverridesProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSApiGatewayManagedOverridesPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSApiGatewayManagedOverridesResourceTypeSchema,
    {
      propsSchema: AWSApiGatewayManagedOverridesPropsSchema,
      requestSchema: AWSApiGatewayManagedOverridesRequestSchema,
      outputsSchema: AWSApiGatewayManagedOverridesOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSApiGatewayManagedOverridesResource =
    createAWSApiGatewayManagedOverridesDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
