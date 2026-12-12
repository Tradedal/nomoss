import { makeApiGatewayV2Client } from "@nomoss/aws/apigatewayv2";
import {
  CreateAuthorizerRequest,
  CreateIntegrationRequest,
  CreateRouteRequest,
  GetAuthorizerResponseContent,
  GetIntegrationResponseContent,
  GetRouteResponseContent,
  UpdateAuthorizerRequest,
  UpdateIntegrationRequest,
  UpdateRouteRequest,
} from "@nomoss/aws/apigatewayv2/schemas";
import { AwsServiceError } from "@nomoss/aws/model";
import { Context, Effect, Equal, Layer, Option, Schema, Struct } from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSAuthorizerRequestSchema } from "../../generated/resources/apigatewayv2/authorizer.js";
import { AWSIntegrationRequestSchema } from "../../generated/resources/apigatewayv2/integration.js";
import {
  AWSRouteRelationshipValueCodecs,
  AWSRouteRequestSchema,
} from "../../generated/resources/apigatewayv2/route.js";

const apiId = Schema.NonEmptyString.pipe(Schema.brand("AwsApiGatewayV2ApiId"));
const absent = AwsServiceError.hasCode("NotFoundException");
const authorizerIdentity = Schema.Struct({
  ApiId: apiId,
  AuthorizerId: Schema.NonEmptyString.pipe(
    Schema.brand("AwsApiGatewayV2AuthorizerId"),
  ),
});
const authorizerObservation = authorizerIdentity.mapFields(
  Struct.assign({
    Authorizer: Schema.optionalKey(GetAuthorizerResponseContent),
  }),
);
const integrationIdentity = Schema.Struct({
  ApiId: apiId,
  IntegrationId: Schema.NonEmptyString.pipe(
    Schema.brand("AwsApiGatewayV2IntegrationId"),
  ),
});
const integrationObservation = integrationIdentity.mapFields(
  Struct.assign({
    Integration: Schema.optionalKey(GetIntegrationResponseContent),
  }),
);
const routeIdentity = Schema.Struct({
  ApiId: apiId,
  RouteId: Schema.NonEmptyString.pipe(Schema.brand("AwsApiGatewayV2RouteId")),
});
const routeObservation = routeIdentity.mapFields(
  Struct.assign({ Route: Schema.optionalKey(GetRouteResponseContent) }),
);

/**
 * The GatewayAuthorizerPolicy service keeps the authorizer ID with its API ID.
 * A retry reads the saved authorizer before confirming the JWT settings.
 *
 * @see ../../../../refs/aws-api-models/models/apigatewayv2/service/2018-11-29/apigatewayv2-2018-11-29.json (GetAuthorizer and UpdateAuthorizer)
 */
export class GatewayAuthorizerPolicy extends Context.Service<GatewayAuthorizerPolicy>()(
  "@nomoss/aws/management/apigatewayv2/routing/GatewayAuthorizerPolicy",
  {
    make: Effect.gen(function* () {
      const gateway = yield* makeApiGatewayV2Client;
      const resources = yield* ResourceLifecycle;
      const model = yield* ResourceModel;
      const decode = Schema.decodeUnknownEffect(authorizerObservation);

      const lookup = (key: typeof authorizerIdentity.Type) =>
        gateway.getAuthorizer(key).pipe(
          Effect.flatMap((Authorizer) =>
            decode(Struct.assign(key, { Authorizer })),
          ),
          Effect.asSome,
          Effect.catchIf(absent, () => Effect.succeedNone),
        );

      const lifecycle = resources.forResource(
        {
          identity: authorizerIdentity,
          lookup,
          projectOutputs: (seen) =>
            Struct.pick(seen, ["ApiId", "AuthorizerId"]),
        },
        "3 minutes",
      );

      const prepare = (node: ResourceNode) =>
        model.decodeProps(node, AWSAuthorizerRequestSchema).pipe(
          Effect.map(({ JwtConfiguration, ...props }) => {
            const fields = Struct.renameKeys(props, {
              AuthorizerCredentialsArn: "authorizerCredentialsArn",
              AuthorizerPayloadFormatVersion: "authorizerPayloadFormatVersion",
              AuthorizerResultTtlInSeconds: "authorizerResultTtlInSeconds",
              AuthorizerType: "authorizerType",
              AuthorizerUri: "authorizerUri",
              EnableSimpleResponses: "enableSimpleResponses",
              IdentitySource: "identitySource",
              IdentityValidationExpression: "identityValidationExpression",
              Name: "name",
            });
            return Option.fromUndefinedOr(JwtConfiguration).pipe(
              Option.map(
                Struct.renameKeys({ Issuer: "issuer", Audience: "audience" }),
              ),
              Option.match({
                onNone: () => fields,
                onSome: (jwtConfiguration) =>
                  Struct.assign(fields, { jwtConfiguration }),
              }),
            );
          }),
          Effect.flatMap(Schema.decodeUnknownEffect(CreateAuthorizerRequest)),
        );

      const matches = (
        expected: typeof CreateAuthorizerRequest.Type,
        actual: typeof authorizerObservation.Type,
      ) =>
        actual.Authorizer !== undefined &&
        actual.Authorizer.name === expected.name &&
        actual.Authorizer.authorizerType === expected.authorizerType &&
        actual.Authorizer.jwtConfiguration?.issuer ===
          expected.jwtConfiguration?.issuer &&
        Equal.equals(
          actual.Authorizer.jwtConfiguration?.audience,
          expected.jwtConfiguration?.audience,
        ) &&
        Equal.equals(actual.Authorizer.identitySource, expected.identitySource);

      return lifecycle.direct({
        checkpoint: authorizerIdentity,
        prepare,
        matches,
        create: (desired) =>
          gateway.createAuthorizer(desired).pipe(
            Effect.flatMap((reply) =>
              Schema.decodeUnknownEffect(authorizerIdentity)({
                ApiId: desired.ApiId,
                AuthorizerId: reply.authorizerId,
              }),
            ),
          ),
        update: (desired, saved) =>
          Schema.decodeUnknownEffect(UpdateAuthorizerRequest)(
            Struct.assign(desired, { AuthorizerId: saved.AuthorizerId }),
          ).pipe(Effect.flatMap(gateway.updateAuthorizer)),
        destroy: (key) =>
          gateway
            .deleteAuthorizer(key)
            .pipe(Effect.catchIf(absent, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    GatewayAuthorizerPolicy,
    GatewayAuthorizerPolicy.make,
  );
}

/**
 * The GatewayIntegrationPolicy service keeps the integration ID with its API ID.
 * A route can keep its target when the integration URI changes.
 *
 * @see ../../../../refs/aws-api-models/models/apigatewayv2/service/2018-11-29/apigatewayv2-2018-11-29.json (GetIntegration and UpdateIntegration)
 */
export class GatewayIntegrationPolicy extends Context.Service<GatewayIntegrationPolicy>()(
  "@nomoss/aws/management/apigatewayv2/routing/GatewayIntegrationPolicy",
  {
    make: Effect.gen(function* () {
      const gateway = yield* makeApiGatewayV2Client;
      const resources = yield* ResourceLifecycle;
      const model = yield* ResourceModel;
      const decode = Schema.decodeUnknownEffect(integrationObservation);

      const lookup = (key: typeof integrationIdentity.Type) =>
        gateway.getIntegration(key).pipe(
          Effect.flatMap((Integration) =>
            decode(Struct.assign(key, { Integration })),
          ),
          Effect.asSome,
          Effect.catchIf(absent, () => Effect.succeedNone),
        );

      const lifecycle = resources.forResource(
        {
          identity: integrationIdentity,
          lookup,
          projectOutputs: (seen) =>
            Struct.pick(seen, ["ApiId", "IntegrationId"]),
        },
        "3 minutes",
      );

      const prepare = (node: ResourceNode) =>
        model.decodeProps(node, AWSIntegrationRequestSchema).pipe(
          Effect.map(({ TlsConfig, ...props }) => {
            const fields = Struct.renameKeys(props, {
              ConnectionId: "connectionId",
              ConnectionType: "connectionType",
              ContentHandlingStrategy: "contentHandlingStrategy",
              CredentialsArn: "credentialsArn",
              Description: "description",
              IntegrationMethod: "integrationMethod",
              IntegrationSubtype: "integrationSubtype",
              IntegrationType: "integrationType",
              IntegrationUri: "integrationUri",
              PassthroughBehavior: "passthroughBehavior",
              PayloadFormatVersion: "payloadFormatVersion",
              RequestParameters: "requestParameters",
              RequestTemplates: "requestTemplates",
              ResponseParameters: "responseParameters",
              TemplateSelectionExpression: "templateSelectionExpression",
              TimeoutInMillis: "timeoutInMillis",
            });
            return Option.fromUndefinedOr(TlsConfig).pipe(
              Option.map(
                Struct.renameKeys({ ServerNameToVerify: "serverNameToVerify" }),
              ),
              Option.match({
                onNone: () => fields,
                onSome: (tlsConfig) => Struct.assign(fields, { tlsConfig }),
              }),
            );
          }),
          Effect.flatMap(Schema.decodeUnknownEffect(CreateIntegrationRequest)),
        );

      const matches = (
        expected: typeof CreateIntegrationRequest.Type,
        actual: typeof integrationObservation.Type,
      ) =>
        actual.Integration !== undefined &&
        actual.Integration.integrationType === expected.integrationType &&
        actual.Integration.integrationUri === expected.integrationUri &&
        actual.Integration.credentialsArn === expected.credentialsArn &&
        actual.Integration.payloadFormatVersion ===
          expected.payloadFormatVersion;

      return lifecycle.direct({
        checkpoint: integrationIdentity,
        prepare,
        matches,
        create: (desired) =>
          gateway.createIntegration(desired).pipe(
            Effect.flatMap((reply) =>
              Schema.decodeUnknownEffect(integrationIdentity)({
                ApiId: desired.ApiId,
                IntegrationId: reply.integrationId,
              }),
            ),
          ),
        update: (desired, saved) =>
          Schema.decodeUnknownEffect(UpdateIntegrationRequest)(
            Struct.assign(desired, { IntegrationId: saved.IntegrationId }),
          ).pipe(Effect.flatMap(gateway.updateIntegration)),
        destroy: (key) =>
          gateway
            .deleteIntegration(key)
            .pipe(Effect.catchIf(absent, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    GatewayIntegrationPolicy,
    GatewayIntegrationPolicy.make,
  );
}

/**
 * The GatewayRoutePolicy service keeps the route ID with its API ID.
 * The route keeps its identity when an update selects a different integration.
 *
 * @see ../../../../refs/aws-api-models/models/apigatewayv2/service/2018-11-29/apigatewayv2-2018-11-29.json (GetRoute and UpdateRoute)
 */
export class GatewayRoutePolicy extends Context.Service<GatewayRoutePolicy>()(
  "@nomoss/aws/management/apigatewayv2/routing/GatewayRoutePolicy",
  {
    make: Effect.gen(function* () {
      const gateway = yield* makeApiGatewayV2Client;
      const resources = yield* ResourceLifecycle;
      const model = yield* ResourceModel;
      const decode = Schema.decodeUnknownEffect(routeObservation);

      const lookup = (key: typeof routeIdentity.Type) =>
        gateway.getRoute(key).pipe(
          Effect.flatMap((Route) => decode(Struct.assign(key, { Route }))),
          Effect.asSome,
          Effect.catchIf(absent, () => Effect.succeedNone),
        );

      const lifecycle = resources.forResource(
        {
          identity: routeIdentity,
          lookup,
          projectOutputs: (seen) => Struct.pick(seen, ["ApiId", "RouteId"]),
        },
        "3 minutes",
      );

      const encodeTarget = Schema.encodeEffect(
        Schema.Struct({
          Target: Schema.optionalKey(AWSRouteRelationshipValueCodecs.Target),
        }),
      );

      const prepare = (node: ResourceNode) =>
        model.decodeProps(node, AWSRouteRequestSchema).pipe(
          // The route target uses the value prefix declared in the resource manifest.
          // See docs/application/generation-architecture.md, "Provider contracts and resource metadata".
          Effect.flatMap(({ Target, ...props }) =>
            encodeTarget(
              Option.match(Option.fromUndefinedOr(Target), {
                onNone: () => ({}),
                onSome: (Target) => ({ Target }),
              }),
            ).pipe(Effect.map((target) => Struct.assign(props, target))),
          ),
          Effect.map(
            Struct.renameKeys({
              ApiKeyRequired: "apiKeyRequired",
              AuthorizationScopes: "authorizationScopes",
              AuthorizationType: "authorizationType",
              AuthorizerId: "authorizerId",
              ModelSelectionExpression: "modelSelectionExpression",
              OperationName: "operationName",
              RequestModels: "requestModels",
              RequestParameters: "requestParameters",
              RouteKey: "routeKey",
              RouteResponseSelectionExpression:
                "routeResponseSelectionExpression",
              Target: "target",
            }),
          ),
          Effect.flatMap(Schema.decodeUnknownEffect(CreateRouteRequest)),
        );

      const matches = (
        expected: typeof CreateRouteRequest.Type,
        actual: typeof routeObservation.Type,
      ) =>
        actual.Route !== undefined &&
        actual.Route.routeKey === expected.routeKey &&
        actual.Route.target === expected.target &&
        actual.Route.authorizerId === expected.authorizerId &&
        actual.Route.authorizationType === expected.authorizationType;

      return lifecycle.direct({
        checkpoint: routeIdentity,
        prepare,
        matches,
        create: (desired) =>
          gateway.createRoute(desired).pipe(
            Effect.flatMap((reply) =>
              Schema.decodeUnknownEffect(routeIdentity)({
                ApiId: desired.ApiId,
                RouteId: reply.routeId,
              }),
            ),
          ),
        update: (desired, saved) =>
          Schema.decodeUnknownEffect(UpdateRouteRequest)(
            Struct.assign(desired, { RouteId: saved.RouteId }),
          ).pipe(Effect.flatMap(gateway.updateRoute)),
        destroy: (key) =>
          gateway
            .deleteRoute(key)
            .pipe(Effect.catchIf(absent, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    GatewayRoutePolicy,
    GatewayRoutePolicy.make,
  );
}
