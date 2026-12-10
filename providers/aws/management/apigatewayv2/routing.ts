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
import {
  Context,
  Effect,
  Equal,
  Layer,
  Option,
  Schema,
  Stream,
  Struct,
} from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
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
  Struct.assign({ Authorizer: GetAuthorizerResponseContent }),
);
const integrationIdentity = Schema.Struct({
  ApiId: apiId,
  IntegrationId: Schema.NonEmptyString.pipe(
    Schema.brand("AwsApiGatewayV2IntegrationId"),
  ),
});
const integrationObservation = integrationIdentity.mapFields(
  Struct.assign({ Integration: GetIntegrationResponseContent }),
);
const routeIdentity = Schema.Struct({
  ApiId: apiId,
  RouteId: Schema.NonEmptyString.pipe(Schema.brand("AwsApiGatewayV2RouteId")),
});
const routeObservation = routeIdentity.mapFields(
  Struct.assign({ Route: GetRouteResponseContent }),
);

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
          Effect.flatMap((Authorizer) => decode({ ...key, Authorizer })),
          Effect.asSome,
          Effect.catchIf(absent, () => Effect.succeedNone),
        );

      const lifecycle = resources.forResource(
        {
          identity: authorizerIdentity,
          lookup,
          projectOutputs: Struct.pick(["ApiId", "AuthorizerId"]),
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
        actual.Authorizer.name === expected.name &&
        actual.Authorizer.authorizerType === expected.authorizerType &&
        actual.Authorizer.jwtConfiguration?.issuer ===
          expected.jwtConfiguration?.issuer &&
        Equal.equals(
          actual.Authorizer.jwtConfiguration?.audience,
          expected.jwtConfiguration?.audience,
        ) &&
        Equal.equals(actual.Authorizer.identitySource, expected.identitySource);

      const create = Effect.fn("GatewayAuthorizer.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* prepare(node);
        const { observed } = yield* lifecycle.create(
          node,
          gateway.createAuthorizer(desired).pipe(
            Effect.flatMap((Authorizer) =>
              decode({
                ApiId: desired.ApiId,
                AuthorizerId: Authorizer.authorizerId,
                Authorizer,
              }),
            ),
          ),
          {
            checkpoint: authorizerObservation,
            matches: (_, actual) => matches(desired, actual),
          },
        );

        return lifecycle.created(observed);
      });

      const update = Effect.fn("GatewayAuthorizer.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const desired = yield* prepare(node);
        const key = yield* lifecycle.readForUpdate(current);
        const input = yield* Schema.decodeUnknownEffect(
          UpdateAuthorizerRequest,
        )({ ...desired, ...key });

        yield* gateway.updateAuthorizer(input);

        const observations = yield* lifecycle.observeUpdate(node, key);

        return yield* observations.pipe(
          Stream.filter(({ outputs }) => matches(desired, outputs)),
          lifecycle.confirmUpdate,
        );
      });

      const execute = Effect.fn("ResourceLifecycle.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Create: create,
            Read: lifecycle.observe,
            Update: update,
            Destroy: lifecycle.remove(({ identity }) =>
              gateway
                .deleteAuthorizer(identity)
                .pipe(Effect.catchIf(absent, () => Effect.void)),
            ),
          }),
        ),
      );

      return { execute };
    }),
  },
) {
  static readonly layer = Layer.effect(
    GatewayAuthorizerPolicy,
    GatewayAuthorizerPolicy.make,
  );
}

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
          Effect.flatMap((Integration) => decode({ ...key, Integration })),
          Effect.asSome,
          Effect.catchIf(absent, () => Effect.succeedNone),
        );

      const lifecycle = resources.forResource(
        {
          identity: integrationIdentity,
          lookup,
          projectOutputs: Struct.pick(["ApiId", "IntegrationId"]),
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
        actual.Integration.integrationType === expected.integrationType &&
        actual.Integration.integrationUri === expected.integrationUri &&
        actual.Integration.credentialsArn === expected.credentialsArn &&
        actual.Integration.payloadFormatVersion ===
          expected.payloadFormatVersion;

      const create = Effect.fn("GatewayIntegration.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* prepare(node);
        const { observed } = yield* lifecycle.create(
          node,
          gateway.createIntegration(desired).pipe(
            Effect.flatMap((Integration) =>
              decode({
                ApiId: desired.ApiId,
                IntegrationId: Integration.integrationId,
                Integration,
              }),
            ),
          ),
          {
            checkpoint: integrationObservation,
            matches: (_, actual) => matches(desired, actual),
          },
        );

        return lifecycle.created(observed);
      });

      const update = Effect.fn("GatewayIntegration.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const desired = yield* prepare(node);
        const key = yield* lifecycle.readForUpdate(current);
        const input = yield* Schema.decodeUnknownEffect(
          UpdateIntegrationRequest,
        )({ ...desired, ...key });

        yield* gateway.updateIntegration(input);

        const observations = yield* lifecycle.observeUpdate(node, key);

        return yield* observations.pipe(
          Stream.filter(({ outputs }) => matches(desired, outputs)),
          lifecycle.confirmUpdate,
        );
      });

      const execute = Effect.fn("ResourceLifecycle.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Create: create,
            Read: lifecycle.observe,
            Update: update,
            Destroy: lifecycle.remove(({ identity }) =>
              gateway
                .deleteIntegration(identity)
                .pipe(Effect.catchIf(absent, () => Effect.void)),
            ),
          }),
        ),
      );

      return { execute };
    }),
  },
) {
  static readonly layer = Layer.effect(
    GatewayIntegrationPolicy,
    GatewayIntegrationPolicy.make,
  );
}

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
          Effect.flatMap((Route) => decode({ ...key, Route })),
          Effect.asSome,
          Effect.catchIf(absent, () => Effect.succeedNone),
        );

      const lifecycle = resources.forResource(
        {
          identity: routeIdentity,
          lookup,
          projectOutputs: Struct.pick(["ApiId", "RouteId"]),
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
        actual.Route.routeKey === expected.routeKey &&
        actual.Route.target === expected.target &&
        actual.Route.authorizerId === expected.authorizerId &&
        actual.Route.authorizationType === expected.authorizationType;

      const create = Effect.fn("GatewayRoute.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* prepare(node);
        const { observed } = yield* lifecycle.create(
          node,
          gateway.createRoute(desired).pipe(
            Effect.flatMap((Route) =>
              decode({
                ApiId: desired.ApiId,
                RouteId: Route.routeId,
                Route,
              }),
            ),
          ),
          {
            checkpoint: routeObservation,
            matches: (_, actual) => matches(desired, actual),
          },
        );

        return lifecycle.created(observed);
      });

      const update = Effect.fn("GatewayRoute.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const desired = yield* prepare(node);
        const key = yield* lifecycle.readForUpdate(current);
        const input = yield* Schema.decodeUnknownEffect(UpdateRouteRequest)({
          ...desired,
          ...key,
        });

        yield* gateway.updateRoute(input);

        const observations = yield* lifecycle.observeUpdate(node, key);

        return yield* observations.pipe(
          Stream.filter(({ outputs }) => matches(desired, outputs)),
          lifecycle.confirmUpdate,
        );
      });

      const execute = Effect.fn("ResourceLifecycle.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Create: create,
            Read: lifecycle.observe,
            Update: update,
            Destroy: lifecycle.remove(({ identity }) =>
              gateway
                .deleteRoute(identity)
                .pipe(Effect.catchIf(absent, () => Effect.void)),
            ),
          }),
        ),
      );

      return { execute };
    }),
  },
) {
  static readonly layer = Layer.effect(
    GatewayRoutePolicy,
    GatewayRoutePolicy.make,
  );
}
