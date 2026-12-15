import { assert, it } from "@effect/vitest";
import { makeLambdaMicroVMsClient } from "@nomoss/aws-sdk/lambda-microvms";
import { makeLambdaWebClient } from "@nomoss/aws-sdk/lambda-web";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect, Match, Option, Struct } from "effect";
import { AWSMicrovm } from "../../providers/aws/generated/resources/lambda/microvm.js";
import { AWSMicrovmImage } from "../../providers/aws/generated/resources/lambda/microvmimage.js";
import { AWSWebFunction } from "../../providers/aws/generated/resources/lambda/webfunction.js";
import { AWSWebFunctionEndpoint } from "../../providers/aws/generated/resources/lambda/webfunctionendpoint.js";
import { AWSWebFunctionRevision } from "../../providers/aws/generated/resources/lambda/webfunctionrevision.js";
import { ResourceStackOperations } from "../../src/core/stack/resourceStackOperations.js";
import {
  advanceAwsFixtureClock,
  awsLambdaResourceTestLayer,
} from "../support/awsResourceTestLayer.js";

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

it.effect(
  "Publishing the reports web release keeps the domain and removes the preview limit",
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

      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );
      yield* stacks.destroy(empty);
      assert.isTrue(
        AwsServiceError.hasCode("ResourceNotFoundException")(
          yield* Effect.flip(read),
        ),
      );
    }).pipe(
      Effect.raceFirst(advanceAwsFixtureClock),
      Effect.provide(awsLambdaResourceTestLayer),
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
  const run = yield* AWSMicrovm({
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
    run: Option.map(run, ({ MicrovmId }) => MicrovmId),
  });
});

it.effect(
  "Finishing a report inspection stops the MicroVM and keeps its image",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const microvms = yield* makeLambdaMicroVMsClient;
      const name = "reports-inspection";
      const inspecting = yield* stacks.Stack(name, reportInspection(true));
      const { outputs } = yield* stacks.apply(inspecting);
      const microvmIdentifier = yield* Effect.fromOption(outputs.run);
      const workload = microvms.getMicrovm({ microvmIdentifier });
      const running = yield* workload;

      assert.strictEqual(running.state, "RUNNING");
      assert.strictEqual(running.imageVersion, outputs.imageVersion);

      const finished = yield* stacks.Stack(name, reportInspection(false));
      yield* stacks.apply(finished);
      assert.strictEqual((yield* workload).state, "TERMINATED");
      assert.strictEqual(
        (yield* microvms.getMicrovmImage({ imageIdentifier: outputs.imageArn }))
          .latestActiveImageVersion,
        outputs.imageVersion,
      );

      yield* stacks.destroy(finished);
    }).pipe(
      Effect.raceFirst(advanceAwsFixtureClock),
      Effect.provide(awsLambdaResourceTestLayer),
    ),
);
