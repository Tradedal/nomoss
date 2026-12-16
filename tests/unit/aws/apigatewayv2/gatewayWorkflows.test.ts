import { assert, it } from "@effect/vitest";
import { AWSApi } from "@nomoss/aws-provider/resources/apigatewayv2/api";
import { AWSDeployment } from "@nomoss/aws-provider/resources/apigatewayv2/deployment";
import { AWSIntegration } from "@nomoss/aws-provider/resources/apigatewayv2/integration";
import { AWSRoutingRule } from "@nomoss/aws-provider/resources/apigatewayv2/routingrule";
import { AWSStage } from "@nomoss/aws-provider/resources/apigatewayv2/stage";
import { AWSVpcLink } from "@nomoss/aws-provider/resources/apigatewayv2/vpclink";
import { makeApiGatewayV2Client } from "@nomoss/aws-sdk/apigatewayv2";
import { Boolean as Bool, Effect, Schema, Struct } from "effect";
import { ResourceStackOperations } from "../../../../src/core/stack/resourceStackOperations.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import {
  AwsResponseFixture,
  advanceAwsFixtureClock,
  awsResourceTestLayer,
} from "../../../support/awsResourceTestLayer.js";

const privateIntegration = Effect.fn("privateIntegration")(function* (
  ApiId: string,
  Name: string,
) {
  const link = yield* AWSVpcLink({
    logicalId: "PrivateLink",
    props: {
      Name,
      SubnetIds: ["subnet-frontend", "subnet-backend"],
    },
  });
  const integration = yield* AWSIntegration({
    logicalId: "Orders",
    props: {
      ApiId,
      IntegrationType: "HTTP_PROXY",
      IntegrationMethod: "GET",
      IntegrationUri:
        "arn:aws:elasticloadbalancing:us-east-1:123456789012:listener/app/orders/test/listener",
      ConnectionType: "VPC_LINK",
      ConnectionId: link,
    },
  });

  return () => ({
    VpcLinkId: link.VpcLinkId,
    IntegrationId: integration.IntegrationId,
  });
});

/**
 * API Gateway rejects an integration whose link is still provisioning.
 * The stack waits for the declared link before it connects the private API.
 *
 * @see ../../../../docs/application/aws-resource-coverage.md (API Gateway V2)
 */
it.effect(
  "A private integration waits for its link and remains connected when the link is renamed",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const client = yield* makeApiGatewayV2Client;
      const ApiId = "orders";
      const stack = "orders-private-integration";
      const draft = yield* stacks.Stack(
        stack,
        privateIntegration(ApiId, "Orders Link"),
      );
      const { outputs: address } = yield* stacks
        .apply(draft)
        .pipe(Effect.raceFirst(advanceAwsFixtureClock));
      const integration = yield* client.getIntegration({
        ApiId,
        IntegrationId: address.IntegrationId,
      });
      assert.strictEqual(integration.connectionId, address.VpcLinkId);

      const revised = yield* stacks.Stack(
        stack,
        privateIntegration(ApiId, "Internal Orders"),
      );
      const applied = yield* stacks.apply(revised);

      assert.deepStrictEqual(applied.outputs, address);
      assert.strictEqual(
        (yield* client.getVpcLink(address)).name,
        "Internal Orders",
      );

      const removed = yield* stacks.Stack(
        stack,
        Effect.succeed(() => undefined),
      );
      yield* stacks.apply(removed);
      assert.propertyVal(
        yield* client.getVpcLink(address).pipe(Effect.flip),
        "code",
        "NotFoundException",
      );
    }).pipe(Effect.provide(awsResourceTestLayer)),
);

const ordersApi = Effect.fn("ordersApi")(function* (registerPublicUi: boolean) {
  const apiSettings = Bool.match(registerPublicUi, {
    onTrue: () => ({
      Description: "Public order search",
      Version: "1",
      CorsConfiguration: { AllowOrigins: ["https://orders.example.test"] },
    }),
    onFalse: () => ({
      Description: "Internal order reconciliation",
      Version: "2",
    }),
  });
  const api = yield* AWSApi({
    logicalId: "OrdersApi",
    props: Struct.assign(apiSettings, {
      Name: "Orders API",
      ProtocolType: "HTTP",
    }),
  });
  const stageSettings = Bool.match(registerPublicUi, {
    onTrue: () => ({
      Description: "Order search",
      StageVariables: { mode: "public" },
      AccessLogSettings: {
        DestinationArn: "arn:aws:logs:us-east-1:123456789012:log-group:/orders",
        Format: "$context.requestId",
      },
      Tags: { owner: "Orders" },
    }),
    onFalse: () => ({
      Description: "Order reconciliation",
      StageVariables: { mode: "internal" },
    }),
  });
  const stage = yield* AWSStage({
    logicalId: "OrdersStage",
    props: Struct.assign(stageSettings, {
      ApiId: api,
      StageName: "production",
    }),
  });

  return () => ({ ApiId: api.ApiId, StageName: stage.StageName });
});

/**
 * Moving the orders API to internal consumers withdraws its public CORS
 * rule and the stage's old log destination and ownership tag.
 *
 * @see ../../../../docs/application/resource-operations.md (Update a resource)
 */
it.effect(
  "An API and stage update confirm the internal settings and remove the old public configuration",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const client = yield* makeApiGatewayV2Client;
      const stack = "orders-api-configuration";
      const initial = yield* stacks.Stack(stack, ordersApi(true));
      const { outputs: address } = yield* stacks.apply(initial);
      const priorStage = yield* client.getStage(address);
      const priorApi = yield* client.getApi(address);
      assert.strictEqual(
        priorApi.corsConfiguration?.allowOrigins?.[0],
        "https://orders.example.test",
      );
      assert.strictEqual(
        priorStage.accessLogSettings?.format,
        "$context.requestId",
      );
      assert.deepStrictEqual(priorStage.tags, { owner: "Orders" });

      const ResourceArn = `arn:aws:apigateway:us-east-1::/apis/${address.ApiId}/stages/${address.StageName}`;
      yield* client.tagResource({ ResourceArn, tags: { audit: "active" } });
      const revised = yield* stacks.Stack(stack, ordersApi(false));
      const applied = yield* stacks
        .apply(revised)
        .pipe(Effect.raceFirst(advanceAwsFixtureClock));
      const api = yield* client.getApi(address);
      const stage = yield* client.getStage(address);

      assert.deepStrictEqual(applied.outputs, address);
      assert.strictEqual(api.description, "Internal order reconciliation");
      assert.strictEqual(api.version, "2");
      assert.isUndefined(api.corsConfiguration);
      assert.strictEqual(stage.description, "Order reconciliation");
      assert.strictEqual(stage.stageVariables?.mode, "internal");
      assert.isUndefined(stage.accessLogSettings);
      assert.deepStrictEqual((yield* client.getTags({ ResourceArn })).tags, {
        audit: "active",
      });
    }).pipe(Effect.provide(awsResourceTestLayer)),
);

/**
 * A failed link leaves an owned resource that a user can remove from the
 * stack. Its failure prevents creation of the private integration.
 *
 * @see ../../../../docs/application/resource-operations.md (Create a resource and Remove a resource)
 */
it.effect(
  "A link provisioning failure stops the private integration and leaves the failed link removable",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const client = yield* makeApiGatewayV2Client;
      const state = yield* ResourceStateStore;
      const fixture = yield* AwsResponseFixture;
      const stack = "unavailable-private-link";
      const draft = yield* stacks.Stack(
        stack,
        privateIntegration("orders", "Orders Link"),
      );

      yield* fixture.failNextVpcLink;
      const failure = yield* stacks
        .apply(draft)
        .pipe(Effect.raceFirst(advanceAwsFixtureClock), Effect.flip);
      assert.nestedPropertyVal(failure, "cause._tag", "GatewayVpcLinkFailed");
      const [link] = state.ownedResources(yield* state.readSavedStates(stack));
      const address = yield* Schema.decodeUnknownEffect(
        Schema.Struct({ VpcLinkId: Schema.String }),
      )(link.outputs);
      assert.strictEqual(
        (yield* client.getVpcLink(address)).vpcLinkStatus,
        "FAILED",
      );
      assert.isEmpty(
        (yield* client.getIntegrations({ ApiId: "orders" })).items ?? [],
      );

      const removed = yield* stacks.Stack(
        stack,
        Effect.succeed(() => undefined),
      );
      yield* stacks.apply(removed);
      assert.propertyVal(
        yield* client.getVpcLink(address).pipe(Effect.flip),
        "code",
        "NotFoundException",
      );
    }).pipe(Effect.provide(awsResourceTestLayer)),
);

const declareDeployment = Effect.fn("declareDeployment")(function* (
  ApiId: string,
  StageName: string,
  Description: string,
) {
  const deployment = yield* AWSDeployment({
    logicalId: "OrdersDeployment",
    props: { ApiId, StageName, Description },
  });

  return () => ({ ApiId, DeploymentId: deployment.DeploymentId });
});

/**
 * The deployment's readiness and association are observable separately.
 * A description edit leaves the stage pointing to the original deployment.
 *
 * @see ../../../../docs/application/aws-resource-coverage.md (API Gateway V2)
 */
it.effect(
  "A deployed snapshot remains associated with its stage after a description change",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const client = yield* makeApiGatewayV2Client;
      const ApiId = "orders";
      const stage = { ApiId, StageName: "beta" };
      const stack = "orders-deployment";
      yield* client.createStage({ ApiId, stageName: stage.StageName });

      const draft = yield* stacks.Stack(
        stack,
        declareDeployment(ApiId, stage.StageName, "Initial routes"),
      );
      const { outputs: address } = yield* stacks
        .apply(draft)
        .pipe(Effect.raceFirst(advanceAwsFixtureClock));
      assert.strictEqual(
        (yield* client.getDeployment(address)).deploymentStatus,
        "DEPLOYED",
      );
      assert.strictEqual(
        (yield* client.getStage(stage)).deploymentId,
        address.DeploymentId,
      );

      const revised = yield* stacks.Stack(
        stack,
        declareDeployment(ApiId, stage.StageName, "Add order routing"),
      );
      const applied = yield* stacks.apply(revised);

      assert.deepStrictEqual(applied.outputs, address);
      assert.strictEqual(
        (yield* client.getDeployment(address)).description,
        "Add order routing",
      );
      assert.strictEqual(
        (yield* client.getStage(stage)).deploymentId,
        address.DeploymentId,
      );

      yield* client.deleteStage(stage);
      yield* stacks.destroy(revised);
      assert.propertyVal(
        yield* client.getDeployment(address).pipe(Effect.flip),
        "code",
        "NotFoundException",
      );
    }).pipe(Effect.provide(awsResourceTestLayer)),
);

const privateDomain = {
  DomainName: "orders.example.test",
  DomainNameId: "private",
};
const declareRouting = Effect.fn("declareRouting")(function* (Stage: string) {
  const rule = yield* AWSRoutingRule({
    logicalId: "RouteOrders",
    props: {
      DomainNameArn:
        "arn:aws:apigateway:us-east-1:123456789012:/domainnames/orders.example.test+private",
      Actions: [{ InvokeApi: { ApiId: "orders", Stage } }],
      Conditions: [
        {
          MatchHeaders: {
            AnyOf: [{ Header: "X-Channel", ValueGlob: "orders" }],
          },
        },
      ],
      Priority: 5,
    },
  });

  return () => ({ ...privateDomain, RoutingRuleId: rule.RoutingRuleId });
});

/**
 * A routing rule selects the target stage for matching traffic from a
 * particular private domain. A new target preserves the rule's identity.
 *
 * @see ../../../../docs/application/aws-resource-coverage.md (API Gateway V2)
 */
it.effect(
  "A private domain's routing rule moves matching traffic to a new stage in place",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const client = yield* makeApiGatewayV2Client;
      const stack = "orders-routing";
      const draft = yield* stacks.Stack(stack, declareRouting("beta"));
      const { outputs: address } = yield* stacks.apply(draft);
      assert.strictEqual(
        (yield* client.getRoutingRule(address)).actions?.[0]?.invokeApi.stage,
        "beta",
      );

      const revised = yield* stacks.Stack(stack, declareRouting("production"));
      const applied = yield* stacks.apply(revised);
      const live = yield* client.getRoutingRule(address);

      assert.deepStrictEqual(applied.outputs, address);
      assert.strictEqual(live.actions?.[0]?.invokeApi.stage, "production");
      assert.deepStrictEqual(live.conditions, [
        {
          matchHeaders: {
            anyOf: [{ header: "X-Channel", valueGlob: "orders" }],
          },
        },
      ]);

      yield* stacks.destroy(revised);
      assert.propertyVal(
        yield* client.getRoutingRule(address).pipe(Effect.flip),
        "code",
        "NotFoundException",
      );
    }).pipe(Effect.provide(awsResourceTestLayer)),
);
