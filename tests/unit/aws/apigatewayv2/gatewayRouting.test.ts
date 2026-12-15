import { assert, it } from "@effect/vitest";
import { AWSIntegration } from "@nomoss/aws-provider/resources/apigatewayv2/integration";
import { AWSIntegrationResponse } from "@nomoss/aws-provider/resources/apigatewayv2/integrationresponse";
import {
  AWSModel,
  type AWSModelProps,
} from "@nomoss/aws-provider/resources/apigatewayv2/model";
import { AWSRoute } from "@nomoss/aws-provider/resources/apigatewayv2/route";
import { AWSRouteResponse } from "@nomoss/aws-provider/resources/apigatewayv2/routeresponse";
import { makeApiGatewayV2Client } from "@nomoss/aws-sdk/apigatewayv2";
import { Effect, Schema, Struct } from "effect";
import { ResourceStackOperations } from "../../../../src/core/stack/resourceStackOperations.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import {
  AwsResponseFixture,
  advanceAwsFixtureClock,
  awsResourceTestLayer,
} from "../../../support/awsResourceTestLayer.js";

/**
 * The WebSocket model test checks that a failed confirmation read leaves
 * the stack able to update and delete the model that AWS already created.
 *
 * @see ../../../../docs/application/resource-operations.md (Create a resource)
 */
it.effect(
  "A retry recovers the WebSocket model, changes its schema in place and removes it by saved ID",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const aws = yield* AwsResponseFixture;
      const gateway = yield* makeApiGatewayV2Client;
      const state = yield* ResourceStateStore;
      const ApiId = "chat";
      const stack = "messages";

      const declare = (props: AWSModelProps) =>
        stacks.Stack(
          stack,
          Effect.gen(function* () {
            const model = yield* AWSModel({ logicalId: "Message", props });

            return () => model.ModelId;
          }),
        );

      const draft = {
        ApiId,
        Name: "Message",
        Schema: { type: "object" },
        Description: "Draft",
      };

      yield* aws.rejectNextModelRead;
      yield* stacks.apply(yield* declare(draft)).pipe(Effect.flip);

      const [pending] = state.ownedResources(
        yield* state.readSavedStates(stack),
      );
      const { outputs: ModelId } = yield* stacks.apply(yield* declare(draft));

      assert.deepStrictEqual(pending.outputs, { ApiId, ModelId });

      const original = yield* gateway.getModel({ ApiId, ModelId });
      assert.strictEqual(original.description, "Draft");

      const revised = yield* declare({
        ApiId,
        Name: "Message",
        Schema: { type: "object", required: ["text"] },
      });
      const applied = yield* stacks.apply(revised);

      assert.strictEqual(applied.outputs, ModelId);

      const updated = yield* gateway.getModel({ ApiId, ModelId });
      assert.deepStrictEqual(
        yield* Schema.decodeUnknownEffect(
          Schema.fromJsonString(Schema.JsonObject),
        )(updated.schema),
        { type: "object", required: ["text"] },
      );
      assert.strictEqual(updated.description, "");

      yield* stacks.apply(
        yield* stacks.Stack(
          stack,
          Effect.succeed(() => undefined),
        ),
      );

      const absent = yield* gateway
        .getModel({ ApiId, ModelId })
        .pipe(Effect.flip);
      assert.propertyVal(absent, "code", "NotFoundException");
    }).pipe(Effect.provide(awsResourceTestLayer)),
);

const chatRoute = Effect.fn("chatRoute")(function* (
  ApiId: string,
  TimeoutInMillis: number,
) {
  const integration = yield* AWSIntegration({
    logicalId: "Backend",
    props: { ApiId, IntegrationType: "MOCK", TimeoutInMillis },
  });

  const route = yield* AWSRoute({
    logicalId: "Send",
    props: {
      ApiId,
      RouteKey: "send",
      Target: integration,
      RouteResponseSelectionExpression: "$default",
    },
  });

  return { integration, route };
});

/**
 * The WebSocket route test checks that apply waits for the new timeout.
 * The integration ID stays the same while AWS reports the old value.
 *
 * @see ../../../../docs/application/resource-operations.md (Update a resource)
 */
it.effect(
  "A timeout change reaches the existing integration before apply returns and preserves the route target",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const state = yield* ResourceStateStore;
      const gateway = yield* makeApiGatewayV2Client;
      const ApiId = "chat";
      const stack = "chat-routing";

      const declare = (TimeoutInMillis: number) =>
        stacks.Stack(
          stack,
          chatRoute(ApiId, TimeoutInMillis).pipe(
            Effect.map(({ integration, route }) => () => ({
              IntegrationId: integration.IntegrationId,
              RouteId: route.RouteId,
            })),
          ),
        );

      const original = yield* stacks.apply(yield* declare(1000));
      const { IntegrationId, RouteId } = original.outputs;

      const updated = yield* stacks
        .apply(yield* declare(2500))
        .pipe(Effect.raceFirst(advanceAwsFixtureClock));
      const backend = yield* gateway.getIntegration({ ApiId, IntegrationId });
      const route = yield* gateway.getRoute({ ApiId, RouteId });

      assert.strictEqual(backend.timeoutInMillis, 2500);
      assert.deepStrictEqual(updated.outputs, original.outputs);
      assert.strictEqual(route.target, `integrations/${IntegrationId}`);

      yield* stacks.destroy(yield* declare(2500));

      assert.propertyVal(
        yield* gateway
          .getIntegration({ ApiId, IntegrationId })
          .pipe(Effect.flip),
        "code",
        "NotFoundException",
      );
      assert.propertyVal(
        yield* gateway.getRoute({ ApiId, RouteId }).pipe(Effect.flip),
        "code",
        "NotFoundException",
      );
      assert.isEmpty(yield* state.loadResources(stack));
    }).pipe(Effect.provide(awsResourceTestLayer)),
);

/**
 * The WebSocket response test checks that changing a reply keeps both
 * response IDs. Removing those replies must leave the send route connected.
 *
 * @see ../../../../docs/application/resource-operations.md (Remove a resource)
 */
it.effect(
  "A stack changes WebSocket replies in place and can remove them without disconnecting the route",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const gateway = yield* makeApiGatewayV2Client;
      const ApiId = "chat";
      const stack = "replies";

      const declare = (
        template: string,
        model: string,
        selection: { ModelSelectionExpression?: string },
      ) =>
        stacks.Stack(
          stack,
          Effect.gen(function* () {
            const { integration, route } = yield* chatRoute(ApiId, 1000);
            const backend = yield* AWSIntegrationResponse({
              logicalId: "Reply",
              props: {
                ApiId,
                IntegrationId: integration,
                IntegrationResponseKey: "$default",
                ResponseTemplates: { "application/json": template },
              },
            });
            const response = yield* AWSRouteResponse({
              logicalId: "Message",
              props: Struct.assign(
                {
                  ApiId,
                  RouteId: route,
                  RouteResponseKey: "$default",
                  ResponseModels: { "application/json": model },
                },
                selection,
              ),
            });

            return () => ({
              backend: {
                ApiId,
                IntegrationId: integration.IntegrationId,
                IntegrationResponseId: backend.IntegrationResponseId,
              },
              route: {
                ApiId,
                RouteId: route.RouteId,
                RouteResponseId: response.RouteResponseId,
              },
            });
          }),
        );

      const selection = { ModelSelectionExpression: "$default" };
      const original = yield* stacks.apply(
        yield* declare("{}", "Draft", selection),
      );
      const { backend, route } = original.outputs;

      yield* stacks
        .apply(yield* declare("{}", "Message", {}))
        .pipe(Effect.flip);
      assert.deepStrictEqual(
        (yield* gateway.getRouteResponse(route)).responseModels,
        { "application/json": "Draft" },
      );

      const updated = yield* stacks.apply(
        yield* declare("$input.body", "Message", selection),
      );

      assert.deepStrictEqual(updated.outputs, original.outputs);
      assert.deepStrictEqual(
        (yield* gateway.getIntegrationResponse(backend)).responseTemplates,
        { "application/json": "$input.body" },
      );
      assert.deepStrictEqual(
        (yield* gateway.getRouteResponse(route)).responseModels,
        { "application/json": "Message" },
      );

      const parents = yield* stacks.Stack(
        stack,
        chatRoute(ApiId, 1000).pipe(Effect.map(() => () => undefined)),
      );
      yield* stacks.apply(parents);

      assert.propertyVal(
        yield* gateway.getIntegrationResponse(backend).pipe(Effect.flip),
        "code",
        "NotFoundException",
      );
      assert.propertyVal(
        yield* gateway.getRouteResponse(route).pipe(Effect.flip),
        "code",
        "NotFoundException",
      );

      const retained = yield* gateway.getRoute({
        ApiId,
        RouteId: route.RouteId,
      });
      const integration = yield* gateway.getIntegration({
        ApiId,
        IntegrationId: backend.IntegrationId,
      });
      assert.strictEqual(
        retained.target,
        `integrations/${integration.integrationId}`,
      );
    }).pipe(Effect.provide(awsResourceTestLayer)),
);
