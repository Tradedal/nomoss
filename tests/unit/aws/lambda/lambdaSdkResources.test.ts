import { assert, it } from "@effect/vitest";
import { makeLambdaMicroVMsClient } from "@nomoss/aws-sdk/lambda-microvms";
import { makeLambdaWebClient } from "@nomoss/aws-sdk/lambda-web";
import { Effect, Layer, Match, Option, Struct } from "effect";
import { AWSMicrovm } from "../../../../providers/aws/generated/resources/lambda/microvm.js";
import { AWSMicrovmImage } from "../../../../providers/aws/generated/resources/lambda/microvmimage.js";
import { AWSWebFunction } from "../../../../providers/aws/generated/resources/lambda/webfunction.js";
import { AWSWebFunctionEndpoint } from "../../../../providers/aws/generated/resources/lambda/webfunctionendpoint.js";
import { AWSWebFunctionRevision } from "../../../../providers/aws/generated/resources/lambda/webfunctionrevision.js";
import { withLifecycle } from "../../../../src/core/resource/model.js";
import { ResourceStackOperations } from "../../../../src/core/stack/resourceStackOperations.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import {
  advanceAwsFixtureClock,
  awsLambdaResourceTestLayer,
} from "../../../support/awsResourceTestLayer.js";
import { deploymentPolicy } from "../../../support/resourcePolicy.js";

const role = "arn:aws:iam::123456789012:role/reports-operator";
const webReports = Effect.fnUntraced(function* (release: "preview" | "public") {
  const web = yield* AWSWebFunction({
    logicalId: "ReportsWebApp",
    props: { FunctionName: "reports" },
  });
  const publish = (edition: string) =>
    AWSWebFunctionRevision({
      logicalId: edition,
      props: {
        FunctionName: web,
        BuildConfig: {
          codeConfig: {
            s3Object: { bucket: "report-archives", key: `${edition}.zip` },
          },
          runtimeConfig: { runtime: "nodejs24.x" },
        },
        ServiceConfig: { executionRoleArn: role },
      },
    });
  const preview = yield* publish("Preview");
  const production = yield* publish("Public").pipe(
    Effect.when(Effect.succeed(release === "public")),
  );
  const live = Option.getOrElse(production, () => preview);
  const access = Match.value(release).pipe(
    Match.when("preview", () => ({
      AuthType: "IamAuth",
      ThrottleConfig: { rateLimit: 20 },
    })),
    Match.when("public", () => ({ AuthType: "ApplicationManaged" })),
    Match.exhaustive,
  );
  const route = yield* AWSWebFunctionEndpoint({
    logicalId: "LiveReports",
    props: Struct.assign(access, {
      FunctionName: web,
      EndpointName: "live-reports",
      EndpointType: "HomeRegion",
      RevisionWeights: [{ revisionId: live, weight: 100 }],
    }),
  });

  return () => ({
    functionArn: web.FunctionArn,
    routeArn: route.EndpointArn,
    domain: route.DomainName,
    liveRevision: live.RevisionId,
  });
});

/**
 * REVIEW_Q: Use awsIntegrationStackLayer in a region and account with Lambda Web access.
 * Apply two real ZIP revisions and fetch their distinct responses at the same
 * domain. Check IAM access during preview, the public revision after rollout,
 * and the original ARN's weights and throttle removal with the generated client.
 */
it.effect(
  "Routing a Lambda web function to a new revision changes authentication and clears throttling at the same domain",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const web = yield* makeLambdaWebClient;
      const name = "report-web-release";
      const preview = yield* stacks.Stack(name, webReports("preview"));
      const { outputs: original } = yield* stacks.apply(preview);
      const read = web.getWebFunctionEndpoint({
        functionName: original.functionArn,
        endpointName: original.routeArn,
      });
      const before = yield* read;

      assert.strictEqual(before.authType, "IamAuth");
      assert.strictEqual(before.throttleConfig?.rateLimit, 20);

      const published = yield* stacks.Stack(name, webReports("public"));
      const { outputs: current } = yield* stacks.apply(published);
      const after = yield* read;
      assert.strictEqual(after.domainName, original.domain);
      assert.strictEqual(after.authType, "ApplicationManaged");
      assert.deepStrictEqual(after.revisionWeights, [
        { revisionId: current.liveRevision, weight: 100 },
      ]);
      assert.isUndefined(after.throttleConfig?.rateLimit);
    }).pipe(
      Effect.raceFirst(advanceAwsFixtureClock),
      Effect.provide(awsLambdaResourceTestLayer),
    ),
);

it.effect(
  "A direct delete must identify the parent function and respect protection on its live route",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const web = yield* makeLambdaWebClient;
      const stack = yield* stacks.Stack(
        "protected-reports",
        webReports("preview").pipe(withLifecycle({ protected: true })),
      );
      const { outputs } = yield* stacks.apply(stack);
      const route = {
        functionName: outputs.functionArn,
        endpointName: outputs.routeArn,
      };

      const wrongParent = yield* Effect.flip(
        web.deleteWebFunctionEndpoint({ ...route, functionName: "other" }),
      );
      assert.match(String(wrongParent), /Cannot identify/);
      const denied = yield* Effect.flip(web.deleteWebFunctionEndpoint(route));
      assert.match(String(denied), /preventDestroy.*LiveReports/);
      const live = yield* web.getWebFunctionEndpoint(route);
      assert.strictEqual(live.domainName, outputs.domain);
    }).pipe(
      Effect.raceFirst(advanceAwsFixtureClock),
      Effect.provide(
        deploymentPolicy("prod").pipe(
          Layer.provideMerge(awsLambdaResourceTestLayer),
        ),
      ),
    ),
);

const reportInspection = Effect.fnUntraced(function* (inspect: boolean) {
  const image = yield* AWSMicrovmImage({
    logicalId: "ReportsImage",
    props: {
      Name: "inspection-image",
      BaseImageArn: "arn:aws:lambda:us-east-1:aws:microvm-image:al2023-1",
      BuildRoleArn: role,
      CodeArtifact: { Uri: "s3://report-archives/inspect.zip" },
    },
  });
  yield* AWSMicrovm({
    logicalId: "InspectReports",
    props: {
      ImageIdentifier: image,
      ImageVersion: image,
      MaximumDurationInSeconds: 90,
    },
  }).pipe(Effect.when(Effect.succeed(inspect)));

  return () => ({
    imageArn: image.ImageArn,
    imageVersion: image.LatestActiveImageVersion,
  });
});

it.effect(
  "Withdrawing a Lambda MicroVM removes its saved ownership and keeps the image",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const state = yield* ResourceStateStore;
      const microvms = yield* makeLambdaMicroVMsClient;
      const name = "reports-inspection";
      const inspecting = yield* stacks.Stack(name, reportInspection(true));
      const { outputs } = yield* stacks.apply(inspecting);
      const before = state.ownedResources(yield* state.readSavedStates(name));

      assert.sameMembers(
        before.map(({ key }) => key.logicalId),
        ["ReportsImage", "InspectReports"],
      );

      const finished = yield* stacks.Stack(name, reportInspection(false));
      const { outputs: remaining } = yield* stacks.apply(finished);
      const saved = state.ownedResources(yield* state.readSavedStates(name));
      const image = yield* microvms.getMicrovmImage({
        imageIdentifier: outputs.imageArn,
      });

      assert.sameMembers(
        saved.map(({ key }) => key.logicalId),
        ["ReportsImage"],
      );
      assert.deepEqual(remaining, outputs);
      assert.strictEqual(image.latestActiveImageVersion, outputs.imageVersion);
    }).pipe(
      Effect.raceFirst(advanceAwsFixtureClock),
      Effect.provide(awsLambdaResourceTestLayer),
    ),
);
