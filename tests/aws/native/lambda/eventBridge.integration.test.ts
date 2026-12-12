import { assert, it } from "@effect/vitest";
import { eventBridgeRuleWithLambdaTargets } from "@nomoss/aws-provider/events/targets";
import { makeEventBridgeClient } from "@nomoss/aws-sdk/eventbridge";
import { makeLambdaClient } from "@nomoss/aws-sdk/lambda";
import { makeS3Client } from "@nomoss/aws-sdk/s3";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect, Match, Schema, Stream } from "effect";
import { AWSRole } from "../../../../providers/aws/generated/resources/iam/role.js";
import { AWSFunction } from "../../../../providers/aws/generated/resources/lambda/function.js";
import { AWSBucket } from "../../../../providers/aws/generated/resources/s3/bucket.js";
import { ResourceStabilization } from "../../../../src/core/resource/resourceStabilization.js";
import {
  awsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

const eventName = "InventoryReportRequested";

const reportKey = (edition: "draft" | "final") => `reports/${edition}.json`;

const reportSchema = Schema.fromJsonString(
  Schema.Struct({ edition: Schema.Literals(["draft", "final"]) }),
);

const reportWriter = `
const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');

const s3 = new S3Client({});

exports.handler = async ({ edition }) => {
  await s3.send(new PutObjectCommand({
    Bucket: process.env.REPORT_BUCKET,
    Key: 'reports/' + edition + '.json',
    Body: JSON.stringify({ edition }),
  }));
};
`;

type ReportEdition = "draft" | "final" | "disconnected";

const declareReportWriter = Effect.fn(
  "EventBridgeIntegration.declareReportWriter",
)(function* (name: string, reportsArn: AwsArn, edition: ReportEdition) {
  const bucket = yield* AWSBucket({
    logicalId: "Reports",
    props: { BucketName: name },
  });

  const role = yield* AWSRole({
    logicalId: "ReportWriterRole",
    props: {
      RoleName: `${name}-exec`,
      AssumeRolePolicyDocument: {
        Version: "2012-10-17",
        Statement: [
          {
            Effect: "Allow",
            Principal: { Service: "lambda.amazonaws.com" },
            Action: "sts:AssumeRole",
          },
        ],
      },
      Policies: [
        {
          PolicyName: "WriteReports",
          PolicyDocument: {
            Version: "2012-10-17",
            Statement: [
              {
                Effect: "Allow",
                Action: "s3:PutObject",
                Resource: reportsArn,
              },
            ],
          },
        },
      ],
    },
  });

  const fn = yield* AWSFunction({
    logicalId: "ReportWriter",
    props: {
      FunctionName: name,
      Role: role,
      Runtime: "nodejs24.x",
      Handler: "index.handler",
      Code: { ZipFile: reportWriter },
      Environment: { Variables: { REPORT_BUCKET: name } },
    },
  });

  yield* Match.value(edition).pipe(
    Match.when("disconnected", () => Effect.void),
    Match.orElse((edition) =>
      Schema.encodeEffect(reportSchema)({ edition }).pipe(
        Effect.flatMap((Input) =>
          eventBridgeRuleWithLambdaTargets({
            logicalId: "InventoryRequest",
            props: {
              Name: name,
              EventPattern: {
                source: [name],
                "detail-type": [eventName],
              },
            },
            lambdaTargets: [
              {
                Id: "WriteReport",
                function: fn,
                Input,
              },
            ],
          }),
        ),
      ),
    ),
  );

  return () => ({ bucket: bucket.BucketName, functionArn: fn.Arn });
});

/**
 * The report object proves that EventBridge can invoke the function and that
 * an update sends the revised payload to the same function. Removing the rule
 * must revoke its grant while leaving the report writer available.
 *
 * @see ../../../../refs/aws-cdk/packages/aws-cdk-lib/aws-events-targets/lib/lambda.ts (LambdaFunction.bind)
 */
it.live(
  "A report request invokes Lambda with the current edition until the stack removes the EventBridge rule",
  () =>
    Effect.gen(function* () {
      const {
        aws,
        name,
        stacks: stack,
      } = yield* openAwsIntegrationStack("trigger");

      const reportsArn = yield* Schema.decodeEffect(AwsArn)(
        `arn:${aws.partition}:s3:::${name}/reports/*`,
      );

      const s3 = yield* makeS3Client;
      const events = yield* makeEventBridgeClient;
      const lambda = yield* makeLambdaClient;
      const stabilization = yield* ResourceStabilization;
      const reportRequestSchedule = stabilization.retrySchedule(
        AwsServiceError.hasCode("NoSuchKey"),
        "80 seconds",
      );

      const declare = (edition: ReportEdition) =>
        stack.Stack(name, declareReportWriter(name, reportsArn, edition));

      const draft = yield* stack.apply(yield* declare("draft"));
      const Bucket = draft.outputs.bucket;

      yield* Effect.addFinalizer(() =>
        Effect.forEach(
          [reportKey("draft"), reportKey("final")],
          (Key) => s3.deleteObject({ Bucket, Key }),
          { discard: true },
        ).pipe(Effect.orDie),
      );

      const getReport = Effect.fnUntraced(function* (
        edition: "draft" | "final",
      ) {
        const response = yield* events.putEvents({
          Entries: [{ Source: name, DetailType: eventName, Detail: "{}" }],
        });

        assert.deepEqual(
          response.FailedEntryCount,
          0,
          "EventBridge accepted the report request",
        );

        const { Body } = yield* s3.getObject({
          Bucket,
          Key: reportKey(edition),
        });

        const body = yield* Body.pipe(Stream.decodeText(), Stream.runCollect);

        return yield* Schema.decodeEffect(reportSchema)(body.join(""));
      }, Effect.retry(reportRequestSchedule));

      assert.deepEqual(yield* getReport("draft"), { edition: "draft" });

      const revised = yield* stack.apply(yield* declare("final"));

      assert.equal(revised.outputs.functionArn, draft.outputs.functionArn);
      assert.deepEqual(yield* getReport("final"), { edition: "final" });

      const disconnected = yield* stack.apply(yield* declare("disconnected"));

      const gone = yield* events.describeRule({ Name: name }).pipe(Effect.flip);

      const revoked = yield* lambda
        .getPolicy({ FunctionName: disconnected.outputs.functionArn })
        .pipe(Effect.flip);

      const retained = yield* lambda.getFunctionConfiguration({
        FunctionName: disconnected.outputs.functionArn,
      });

      assert.isTrue(AwsServiceError.hasCode("ResourceNotFoundException")(gone));
      assert.isTrue(
        AwsServiceError.hasCode("ResourceNotFoundException")(revoked),
      );
      assert.equal(retained.FunctionArn, draft.outputs.functionArn);
    }).pipe(Effect.scoped, Effect.provide(awsIntegrationStackLayer)),
  300_000,
);
