import { makeApiGatewayV2Client } from "@nomoss/aws-sdk/apigatewayv2";
import {
  CreateAuthorizerRequest,
  CreateIntegrationRequest,
  CreateIntegrationResponseRequest,
  CreateRouteRequest,
  CreateRouteResponseRequest,
  IntegrationParameters,
  JWTConfiguration,
  ParameterConstraints,
  TlsConfigInput,
  UpdateAuthorizerRequest,
  UpdateIntegrationRequest,
  UpdateIntegrationResponseRequest,
  UpdateRouteRequest,
  UpdateRouteResponseRequest,
} from "@nomoss/aws-sdk/apigatewayv2/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Effect,
  Equal,
  Layer,
  Option,
  Predicate,
  Record,
  Schema,
  SchemaGetter,
  Struct,
} from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
} from "nomoss/core/resource/model";
import type { ResourceCommandFailure } from "nomoss/core/resource/resourceCommandPolicy";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSAuthorizerRequestSchema } from "../../generated/resources/apigatewayv2/authorizer.js";
import { AWSIntegrationRequestSchema } from "../../generated/resources/apigatewayv2/integration.js";
import { AWSIntegrationResponseRequestSchema } from "../../generated/resources/apigatewayv2/integrationresponse.js";
import {
  AWSRouteRelationshipValueCodecs,
  AWSRouteRequestSchema,
} from "../../generated/resources/apigatewayv2/route.js";
import { AWSRouteResponseRequestSchema } from "../../generated/resources/apigatewayv2/routeresponse.js";
import { resourceRequest } from "../resourceRequest.js";

const apiId = Schema.NonEmptyString.pipe(Schema.brand("AwsApiGatewayV2ApiId"));
const absent = AwsServiceError.hasCode("NotFoundException");
const authorizerIdentity = Schema.Struct({
  ApiId: apiId,
  AuthorizerId: Schema.NonEmptyString.pipe(
    Schema.brand("AwsApiGatewayV2AuthorizerId"),
  ),
});
const integrationIdentity = Schema.Struct({
  ApiId: apiId,
  IntegrationId: Schema.NonEmptyString.pipe(
    Schema.brand("AwsApiGatewayV2IntegrationId"),
  ),
});
const routeIdentity = Schema.Struct({
  ApiId: apiId,
  RouteId: Schema.NonEmptyString.pipe(Schema.brand("AwsApiGatewayV2RouteId")),
});

/**
 * The gatewayPolicy helper supports children whose create and read operations
 * return the child ID. API Gateway can acknowledge a change before reads
 * reflect it. Confirmation compares each supplied setting with the read
 * result and allows AWS to fill in defaults for omitted settings. A PATCH
 * keeps omitted settings, so removing a previously declared property
 * requires a reset rule before the stack can accept the change.
 *
 * @see ../../../../refs/aws-api-models/models/apigatewayv2/service/2018-11-29/apigatewayv2-2018-11-29.json (CreateIntegration and GetIntegration)
 * @see ../../../../refs/effect/packages/effect/src/Context.ts (Service)
 * @see ../../../../refs/effect/packages/effect/src/Record.ts (every)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (encodeKeys)
 */
const gatewayPolicy = Effect.fn("ApiGateway.gatewayPolicy")(function* <
  Props extends Schema.JsonObject,
  Key extends Schema.JsonObject,
  Request extends Schema.JsonObject,
  Reply extends Schema.JsonObject,
  Update,
>(
  define: (client: Effect.Success<typeof makeApiGatewayV2Client>) => {
    readonly props: Schema.Schema<Props>;
    readonly identity: Schema.Decoder<Key> & {
      readonly fields: Schema.Struct.Fields;
    };
    readonly id: keyof Key & string;
    readonly returnedId: keyof Reply & string;
    readonly request: Schema.Decoder<Request>;
    readonly updateRequest: Schema.Decoder<Update>;
    readonly create: (
      input: Request,
    ) => Effect.Effect<Reply, ResourceCommandFailure>;
    readonly read: (key: Key) => Effect.Effect<Reply, ResourceCommandFailure>;
    readonly update: (
      input: Update,
    ) => Effect.Effect<unknown, ResourceCommandFailure>;
    readonly remove: (
      key: Key,
    ) => Effect.Effect<unknown, ResourceCommandFailure>;
  },
) {
  const resources = yield* ResourceLifecycle;
  const model = yield* ResourceModel;
  const definition = define(yield* makeApiGatewayV2Client);
  const { identity, id, returnedId } = definition;
  const request = Schema.decodeUnknownEffect(definition.request, {
    onExcessProperty: "error",
  });

  type Observation = Schema.JsonObject & { readonly response?: Reply };

  const lookup = (key: Key) =>
    definition.read(key).pipe(
      Effect.filterOrFail(
        (reply) => Equal.equals(reply[returnedId], key[id]),
        (reply) =>
          new ResourceIdentityMismatch({
            property: id,
            expected: key[id],
            actual: reply[returnedId] ?? null,
          }),
      ),
      Effect.map((response): Observation => Struct.assign(key, { response })),
      Effect.asSome,
      Effect.catchIf(absent, () => Effect.succeedNone),
    );

  const lifecycle = resources.forResource(
    {
      identity,
      lookup,
      projectOutputs: (seen) => Struct.omit(seen, ["response"]),
    },
    "3 minutes",
  );

  return lifecycle.direct({
    checkpoint: identity,
    prepare: (node, update) =>
      model.decodeProps(node, definition.props).pipe(
        Effect.tap((props) =>
          update.pipe(
            Option.filter(
              ({ current }) =>
                !Predicate.isObject(current.props) ||
                Record.some(
                  current.props,
                  (_, key) => !Predicate.hasProperty(props, key),
                ),
            ),
            Option.map(ResourceLifecycle.unsupported),
            Effect.transposeOption,
          ),
        ),
        Effect.flatMap(request),
      ),
    create: (desired) =>
      definition
        .create(desired)
        .pipe(
          Effect.flatMap((reply) =>
            Schema.decodeUnknownEffect(identity)(
              Struct.assign(desired, { [id]: reply[returnedId] }),
            ),
          ),
        ),
    update: (desired, saved) =>
      Schema.decodeUnknownEffect(definition.updateRequest, {
        onExcessProperty: "error",
      })(Struct.assign(desired, Struct.omit(saved, ["response"]))).pipe(
        Effect.flatMap(definition.update),
      ),
    matches: (desired, { response }) =>
      response !== undefined &&
      Record.every(
        desired,
        (value, key) =>
          Record.has(identity.fields, key) ||
          Equal.equals(response[key], value),
      ),
    destroy: (key) =>
      definition.remove(key).pipe(Effect.catchIf(absent, () => Effect.void)),
  });
});

/**
 * The GatewayAuthorizerPolicy service waits for the requested issuer and
 * audience before the stack can use a changed JWT authorizer.
 *
 * @see ../../../../refs/aws-api-models/models/apigatewayv2/service/2018-11-29/apigatewayv2-2018-11-29.json (GetAuthorizer)
 */
export class GatewayAuthorizerPolicy extends Context.Service<GatewayAuthorizerPolicy>()(
  "@nomoss/aws-provider/management/apigatewayv2/routing/GatewayAuthorizerPolicy",
  {
    make: gatewayPolicy((gateway) => ({
      props: AWSAuthorizerRequestSchema,
      identity: authorizerIdentity,
      id: "AuthorizerId",
      returnedId: "authorizerId",
      request: CreateAuthorizerRequest.mapFields(
        Struct.assign({
          jwtConfiguration: Schema.optionalKey(
            JWTConfiguration.pipe(resourceRequest),
          ),
        }),
      ).pipe(resourceRequest),
      updateRequest: UpdateAuthorizerRequest,
      create: gateway.createAuthorizer,
      read: gateway.getAuthorizer,
      update: gateway.updateAuthorizer,
      remove: gateway.deleteAuthorizer,
    })),
  },
) {
  static readonly layer = Layer.effect(
    GatewayAuthorizerPolicy,
    GatewayAuthorizerPolicy.make,
  );
}

/**
 * The responseParameters schema requires a source for each destination.
 * API Gateway uses the destination as a map key within one HTTP status.
 *
 * @see ../../generated/resources/apigatewayv2/integration.ts (ResponseParameterMap)
 * @see ../../../../refs/effect/packages/effect/src/SchemaGetter.ts (transform)
 */
const responseParameters = Schema.Struct({
  ResponseParameters: Schema.Array(
    Schema.Struct({
      Destination: Schema.NonEmptyString,
      Source: Schema.String,
    }),
  ),
}).pipe(
  Schema.decodeTo(IntegrationParameters, {
    decode: SchemaGetter.transform(({ ResponseParameters }) =>
      Record.fromIterableWith(ResponseParameters, ({ Destination, Source }) => [
        Destination,
        Source,
      ]),
    ),
    encode: SchemaGetter.forbiddenEncoding,
  }),
);

/**
 * The GatewayIntegrationPolicy service preserves the route target when
 * the application changes the backend URI or timeout within the same API.
 *
 * @see ../../../../refs/aws-api-models/models/apigatewayv2/service/2018-11-29/apigatewayv2-2018-11-29.json (UpdateIntegration)
 */
export class GatewayIntegrationPolicy extends Context.Service<GatewayIntegrationPolicy>()(
  "@nomoss/aws-provider/management/apigatewayv2/routing/GatewayIntegrationPolicy",
  {
    make: gatewayPolicy((gateway) => ({
      props: AWSIntegrationRequestSchema,
      identity: integrationIdentity,
      id: "IntegrationId",
      returnedId: "integrationId",
      request: CreateIntegrationRequest.mapFields(
        Struct.assign({
          tlsConfig: Schema.optionalKey(TlsConfigInput.pipe(resourceRequest)),
          responseParameters: Schema.optionalKey(
            Schema.Record(Schema.String, responseParameters),
          ),
        }),
      ).pipe(resourceRequest),
      updateRequest: UpdateIntegrationRequest,
      create: gateway.createIntegration,
      read: gateway.getIntegration,
      update: gateway.updateIntegration,
      remove: gateway.deleteIntegration,
    })),
  },
) {
  static readonly layer = Layer.effect(
    GatewayIntegrationPolicy,
    GatewayIntegrationPolicy.make,
  );
}

/**
 * The GatewayRoutePolicy service accepts an integration reference as a
 * route target. API Gateway expects the integration ID prefixed with
 * "integrations/" even when the stack stores the ID alone.
 *
 * @see ../../generated/resources/apigatewayv2/route.ts (AWSRouteRelationshipValueCodecs.Target)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (flip)
 */
export class GatewayRoutePolicy extends Context.Service<GatewayRoutePolicy>()(
  "@nomoss/aws-provider/management/apigatewayv2/routing/GatewayRoutePolicy",
  {
    make: gatewayPolicy((gateway) => ({
      props: AWSRouteRequestSchema,
      identity: routeIdentity,
      id: "RouteId",
      returnedId: "routeId",
      request: CreateRouteRequest.mapFields(
        Struct.assign({
          target: Schema.optionalKey(
            Schema.flip(AWSRouteRelationshipValueCodecs.Target),
          ),
        }),
      ).pipe(resourceRequest),
      updateRequest: UpdateRouteRequest,
      create: gateway.createRoute,
      read: gateway.getRoute,
      update: gateway.updateRoute,
      remove: gateway.deleteRoute,
    })),
  },
) {
  static readonly layer = Layer.effect(
    GatewayRoutePolicy,
    GatewayRoutePolicy.make,
  );
}

/**
 * The GatewayIntegrationResponsePolicy service keeps the integration ID
 * in the saved identity. API Gateway needs it to address a response after
 * the application removes its template declaration.
 *
 * @see ../../../../refs/aws-api-models/models/apigatewayv2/service/2018-11-29/apigatewayv2-2018-11-29.json (DeleteIntegrationResponse)
 */
export class GatewayIntegrationResponsePolicy extends Context.Service<GatewayIntegrationResponsePolicy>()(
  "@nomoss/aws-provider/management/apigatewayv2/routing/GatewayIntegrationResponsePolicy",
  {
    make: gatewayPolicy((gateway) => ({
      props: AWSIntegrationResponseRequestSchema,
      identity: integrationIdentity.mapFields(
        Struct.assign({
          IntegrationResponseId: Schema.NonEmptyString.pipe(
            Schema.brand("AwsApiGatewayV2IntegrationResponseId"),
          ),
        }),
      ),
      id: "IntegrationResponseId",
      returnedId: "integrationResponseId",
      request: CreateIntegrationResponseRequest.pipe(resourceRequest),
      updateRequest: UpdateIntegrationResponseRequest,
      create: gateway.createIntegrationResponse,
      read: gateway.getIntegrationResponse,
      update: gateway.updateIntegrationResponse,
      remove: gateway.deleteIntegrationResponse,
    })),
  },
) {
  static readonly layer = Layer.effect(
    GatewayIntegrationResponsePolicy,
    GatewayIntegrationResponsePolicy.make,
  );
}

/**
 * The GatewayRouteResponsePolicy service lets a WebSocket route change
 * its response models while retaining the route and response IDs.
 *
 * @see ../../../../refs/aws-api-models/models/apigatewayv2/service/2018-11-29/apigatewayv2-2018-11-29.json (UpdateRouteResponse and ParameterConstraints)
 */
export class GatewayRouteResponsePolicy extends Context.Service<GatewayRouteResponsePolicy>()(
  "@nomoss/aws-provider/management/apigatewayv2/routing/GatewayRouteResponsePolicy",
  {
    make: gatewayPolicy((gateway) => ({
      props: AWSRouteResponseRequestSchema,
      identity: routeIdentity.mapFields(
        Struct.assign({
          RouteResponseId: Schema.NonEmptyString.pipe(
            Schema.brand("AwsApiGatewayV2RouteResponseId"),
          ),
        }),
      ),
      id: "RouteResponseId",
      returnedId: "routeResponseId",
      request: CreateRouteResponseRequest.mapFields(
        Struct.assign({
          responseParameters: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              ParameterConstraints.pipe(resourceRequest),
            ),
          ),
        }),
      ).pipe(resourceRequest),
      updateRequest: UpdateRouteResponseRequest,
      create: gateway.createRouteResponse,
      read: gateway.getRouteResponse,
      update: gateway.updateRouteResponse,
      remove: gateway.deleteRouteResponse,
    })),
  },
) {
  static readonly layer = Layer.effect(
    GatewayRouteResponsePolicy,
    GatewayRouteResponsePolicy.make,
  );
}
