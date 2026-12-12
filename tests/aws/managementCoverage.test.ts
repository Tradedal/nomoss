import { assert, it } from "@effect/vitest";
import { makeAmplifyClient } from "@nomoss/aws/amplify";
import { makeApiGatewayV2Client } from "@nomoss/aws/apigatewayv2";
import { makeECRClient } from "@nomoss/aws/ecr";
import { makeIAMClient } from "@nomoss/aws/iam";
import { AWSDeployment } from "@nomoss/aws/resources/amplify/deployment";
import { AWSJob } from "@nomoss/aws/resources/amplify/job";
import { AWSIntegration } from "@nomoss/aws/resources/apigatewayv2/integration";
import { AWSIntegrationResponse } from "@nomoss/aws/resources/apigatewayv2/integrationresponse";
import {
  AWSModel,
  type AWSModelProps,
} from "@nomoss/aws/resources/apigatewayv2/model";
import { AWSRoute } from "@nomoss/aws/resources/apigatewayv2/route";
import { AWSRouteResponse } from "@nomoss/aws/resources/apigatewayv2/routeresponse";
import {
  AWSRepository,
  type AWSRepositoryProps,
} from "@nomoss/aws/resources/ecr/repository";
import { AWSGroupPolicy } from "@nomoss/aws/resources/iam/grouppolicy";
import { AWSRolePolicy } from "@nomoss/aws/resources/iam/rolepolicy";
import { AWSUserPolicy } from "@nomoss/aws/resources/iam/userpolicy";
import { Effect, Schema, Struct } from "effect";
import { ResourceStackOperations } from "../../src/core/stack/resourceStackOperations.js";
import { ResourceStateStore } from "../../src/core/state/stateStore.js";
import {
  AwsResponseFixture,
  advanceAwsFixtureClock,
  awsResourceTestLayer,
} from "../support/awsResourceTestLayer.js";

/**
 * The Amplify recovery test distinguishes the submitted source ID from the
 * job that the stack owns. Retrying after a denied read must finish the
 * original execution. Teardown must leave that execution absent in Amplify.
 *
 * @see ../../docs/application/resource-operations.md (Read a saved resource and Remove a resource)
 */
it.effect(
  "A retry completes the original Amplify job and removes it when the declaration disappears",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const state = yield* ResourceStateStore;
      const fixture = yield* AwsResponseFixture;
      const amplify = yield* makeAmplifyClient;
      const stack = "site-build";
      const branch = { AppId: "dsite", BranchName: "main" };
      const build = stacks.Stack(
        stack,
        AWSJob({
          logicalId: "Build",
          props: Struct.assign(branch, {
            JobType: "RETRY",
            SourceJobId: "42",
          }),
        }).pipe(
          Effect.map((job) => () => ({ JobId: job.JobId, Status: job.Status })),
        ),
      );

      yield* fixture.rejectNextJobRead;
      yield* stacks.apply(yield* build).pipe(Effect.flip);
      const [submitted] = state.ownedResources(
        yield* state.readSavedStates(stack),
      );

      const completed = yield* stacks.apply(yield* build);
      assert.notStrictEqual(completed.outputs.JobId, "42");
      assert.nestedPropertyVal(
        submitted,
        "outputs.JobId",
        completed.outputs.JobId,
      );
      assert.strictEqual(completed.outputs.Status, "SUCCEED");

      const publish = yield* stacks.Stack(
        stack,
        AWSDeployment({
          logicalId: "Publish",
          props: Struct.assign(branch, { UploadJobId: "37" }),
        }).pipe(Effect.map((deployment) => () => deployment.JobId)),
      );
      const published = yield* stacks.apply(publish);
      assert.notStrictEqual(published.outputs, "37");

      const lookup = (jobId: string) =>
        amplify.getJob({ appId: "dsite", branchName: "main", jobId });
      assert.propertyVal(
        yield* lookup(completed.outputs.JobId).pipe(Effect.flip),
        "code",
        "NotFoundException",
      );
      assert.strictEqual(
        (yield* lookup(published.outputs)).job.summary.jobId,
        published.outputs,
      );

      yield* stacks.destroy(publish);
      assert.propertyVal(
        yield* lookup(published.outputs).pipe(Effect.flip),
        "code",
        "NotFoundException",
      );
    }).pipe(Effect.provide(awsResourceTestLayer)),
);

/**
 * The WebSocket model test checks that a failed confirmation read leaves
 * the stack able to update and delete the model that AWS already created.
 *
 * @see ../../docs/application/resource-operations.md (Create a resource)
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
 * @see ../../docs/application/resource-operations.md (Update a resource)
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
 * @see ../../docs/application/resource-operations.md (Remove a resource)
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

const policy = (Action: string) => ({
  Version: "2012-10-17",
  Statement: [{ Effect: "Allow", Action, Resource: "arn:aws:s3:::reports/*" }],
});

const readPolicy = Schema.decodeEffect(
  Schema.StringFromUriComponent.pipe(
    Schema.decodeTo(Schema.fromJsonString(Schema.JsonObject)),
  ),
);

/**
 * The reports stack grants access to three principals. Reusing a policy name
 * must still let the stack change one grant and revoke another independently.
 *
 * @see ../../docs/application/resource-operations.md (Remove a resource)
 */
it.effect(
  "Removing a group grant and changing a role grant preserves the user's same-named policy",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const iam = yield* makeIAMClient;
      const PolicyName = "Reports";
      const read = policy("s3:GetObject");
      const write = policy("s3:PutObject");

      const declare = (PolicyDocument: typeof read, includeGroup: boolean) =>
        stacks.Stack(
          "reports",
          Effect.gen(function* () {
            yield* AWSRolePolicy({
              logicalId: "Writer",
              props: {
                RoleName: "Worker",
                PolicyName,
                PolicyDocument,
              },
            });
            yield* AWSUserPolicy({
              logicalId: "Reader",
              props: { UserName: "Worker", PolicyName, PolicyDocument: read },
            });

            yield* AWSGroupPolicy({
              logicalId: "Analysts",
              props: { GroupName: "Worker", PolicyName, PolicyDocument: read },
            }).pipe(Effect.when(Effect.succeed(includeGroup)));

            return () => undefined;
          }),
        );

      yield* stacks.apply(yield* declare(read, true));

      const group = yield* iam.getGroupPolicy({
        GroupName: "Worker",
        PolicyName,
      });
      assert.deepStrictEqual(yield* readPolicy(group.PolicyDocument), read);

      const updated = yield* declare(write, false);
      yield* stacks.apply(updated);

      const role = yield* iam.getRolePolicy({ RoleName: "Worker", PolicyName });
      const user = yield* iam.getUserPolicy({ UserName: "Worker", PolicyName });
      const revoked = yield* iam
        .getGroupPolicy({ GroupName: "Worker", PolicyName })
        .pipe(Effect.flip);

      assert.deepStrictEqual(yield* readPolicy(role.PolicyDocument), write);
      assert.deepStrictEqual(yield* readPolicy(user.PolicyDocument), read);
      assert.propertyVal(revoked, "code", "NoSuchEntity");

      yield* stacks.destroy(updated);

      const absent = yield* iam
        .getRolePolicy({ RoleName: "Worker", PolicyName })
        .pipe(Effect.flip);
      assert.propertyVal(absent, "code", "NoSuchEntity");
    }).pipe(Effect.provide(awsResourceTestLayer)),
);

it.effect(
  "Teardown preserves a role policy changed outside the stack and keeps its ownership record",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const iam = yield* makeIAMClient;
      const state = yield* ResourceStateStore;
      const RoleName = "Reports";
      const PolicyName = "Access";
      const external = policy("s3:DeleteObject");

      const stack = yield* stacks.Stack(
        "ownership",
        AWSRolePolicy({
          logicalId: "Grant",
          props: {
            RoleName,
            PolicyName,
            PolicyDocument: policy("s3:GetObject"),
          },
        }).pipe(Effect.map(() => () => undefined)),
      );

      yield* stacks.apply(stack);
      yield* iam.putRolePolicy({
        RoleName,
        PolicyName,
        PolicyDocument: yield* Schema.encodeEffect(
          Schema.fromJsonString(Schema.JsonObject),
        )(external),
      });
      yield* stacks.destroy(stack).pipe(Effect.flip);

      const remaining = yield* iam.getRolePolicy({ RoleName, PolicyName });
      assert.deepStrictEqual(
        yield* readPolicy(remaining.PolicyDocument),
        external,
      );
      assert.lengthOf(yield* state.loadResources("ownership"), 1);
    }).pipe(Effect.provide(awsResourceTestLayer)),
);

it.effect(
  "A stack locks image tags, restores mutable tags at the same ECR URI and removes the repository",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const ecr = yield* makeECRClient;
      const RepositoryName = "team/worker";

      const declare = (props: AWSRepositoryProps) =>
        stacks.Stack(
          "images",
          AWSRepository({ logicalId: "Worker", props }).pipe(
            Effect.map((repository) => () => repository.RepositoryUri),
          ),
        );

      const read = ecr.describeRepositories({
        repositoryNames: [RepositoryName],
      });
      const original = yield* stacks.apply(yield* declare({ RepositoryName }));

      yield* stacks.apply(
        yield* declare({ RepositoryName, ImageTagMutability: "IMMUTABLE" }),
      );

      const locked = (yield* read).repositories?.[0];
      assert.strictEqual(locked?.imageTagMutability, "IMMUTABLE");
      assert.strictEqual(locked?.repositoryUri, original.outputs);

      const stack = yield* declare({ RepositoryName });
      yield* stacks.apply(stack);

      const restored = (yield* read).repositories?.[0];
      assert.strictEqual(restored?.imageTagMutability, "MUTABLE");
      assert.strictEqual(restored?.repositoryUri, original.outputs);

      yield* stacks.destroy(stack);

      const absent = yield* read.pipe(Effect.flip);
      assert.propertyVal(absent, "code", "RepositoryNotFoundException");
    }).pipe(Effect.provide(awsResourceTestLayer)),
);
