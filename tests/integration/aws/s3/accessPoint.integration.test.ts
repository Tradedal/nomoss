import { assert, it } from "@effect/vitest";
import { makeS3Client } from "@nomoss/aws-sdk/s3";
import { makeS3ControlClient } from "@nomoss/aws-sdk/s3-control";
import { Effect, Schema } from "effect";
import { AwsEnvironment } from "../../../../providers/aws/awsEnvironment.js";
import {
  AWSAccessPoint,
  type AWSAccessPointProps,
} from "../../../../providers/aws/generated/resources/s3/accesspoint.js";
import { AWSBucket } from "../../../../providers/aws/generated/resources/s3/bucket.js";
import { policyDocument } from "../../../../providers/aws/management/iam/policyDocument.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import {
  awsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

const blocked = {
  BlockPublicAcls: true,
  IgnorePublicAcls: true,
  BlockPublicPolicy: true,
  RestrictPublicBuckets: true,
};

const reports = (BucketName: string) =>
  AWSBucket({
    logicalId: "Reports",
    props: { BucketName, PublicAccessBlockConfiguration: blocked },
  });

type Protection = Pick<AWSAccessPointProps, "Policy" | "Tags">;

const protectReports = Effect.fnUntraced(function* (
  Name: string,
  settings: Protection,
) {
  const bucket = yield* reports(Name);
  const point = yield* AWSAccessPoint({
    logicalId: "ReportAccess",
    props: {
      Name,
      Bucket: bucket,
      PublicAccessBlockConfiguration: blocked,
      ...settings,
    },
  });

  return () => ({
    alias: point.Alias,
    bucket: bucket.BucketName,
    arn: point.Arn,
  });
});

it.live(
  "policy changes preserve the alias and access point removal preserves the reports bucket",
  () =>
    Effect.gen(function* () {
      const { aws, name, stacks } = yield* openAwsIntegrationStack("share");
      const environment = yield* AwsEnvironment;
      const s3 = yield* makeS3Client;
      const control = yield* makeS3ControlClient;
      const state = yield* ResourceStateStore;

      const arn = yield* environment.formatArn(aws, {
        service: "s3",
        resource: `accesspoint/${name}`,
      });

      const protect = (prefix: string) => ({
        Policy: {
          Version: "2012-10-17",
          Statement: [
            {
              Effect: "Deny",
              Principal: "*",
              Action: "s3:DeleteObject",
              Resource: `${arn}/object/${prefix}/*`,
            },
          ],
        },
        Tags: [{ Key: "ProtectedPrefix", Value: prefix }],
      });

      const apply = (settings: Protection) =>
        stacks
          .Stack(name, protectReports(name, settings))
          .pipe(Effect.flatMap(stacks.apply));

      const key = { AccountId: aws.account, Name: name };
      const read = control.getAccessPoint(key);
      const policy = control.getAccessPointPolicy(key);
      const decode = Schema.decodeUnknownEffect(policyDocument);
      const tags = control.listTagsForResource({
        AccountId: aws.account,
        ResourceArn: arn,
      });

      const { outputs: initial } = yield* apply(protect("drafts"));

      assert.strictEqual(initial.arn, arn);
      assert.nestedPropertyVal(
        yield* decode((yield* policy).Policy),
        "Statement[0].Resource",
        `${arn}/object/drafts/*`,
      );

      const { outputs: moved } = yield* apply(protect("archive"));
      const protection = yield* decode((yield* policy).Policy);

      assert.deepStrictEqual(moved, initial);
      assert.nestedPropertyVal(protection, "Statement[0].Effect", "Deny");
      assert.nestedPropertyVal(
        protection,
        "Statement[0].Action",
        "s3:DeleteObject",
      );
      assert.nestedPropertyVal(
        protection,
        "Statement[0].Resource",
        `${arn}/object/archive/*`,
      );
      assert.strictEqual(
        (yield* tags).Tags?.find(({ Key }) => Key === "ProtectedPrefix")?.Value,
        "archive",
      );

      const { outputs: withdrawn } = yield* apply({});

      const { Tags: remainingTags } = yield* tags;

      assert.deepStrictEqual(withdrawn, initial);
      assert.isUndefined(
        remainingTags?.find(({ Key }) => Key === "ProtectedPrefix"),
      );
      assert.propertyVal(yield* policy.pipe(Effect.flip), "statusCode", 404);
      assert.deepInclude(yield* read, {
        Alias: initial.alias,
        Bucket: initial.bucket,
        PublicAccessBlockConfiguration: blocked,
      });

      const bucketOnly = yield* stacks.Stack(
        name,
        reports(name).pipe(Effect.map((bucket) => () => bucket.BucketName)),
      );
      const retained = yield* stacks.apply(bucketOnly);

      assert.strictEqual(retained.outputs, initial.bucket);
      assert.propertyVal(yield* read.pipe(Effect.flip), "statusCode", 404);

      const checkBucket = s3.headBucket({ Bucket: initial.bucket });

      yield* checkBucket;

      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );

      yield* stacks.destroy(empty);

      assert.propertyVal(
        yield* checkBucket.pipe(Effect.flip),
        "statusCode",
        404,
      );
      assert.isEmpty(yield* state.loadResources(name));
    }).pipe(Effect.scoped, Effect.provide(awsIntegrationStackLayer)),
  { tags: ["long"], timeout: 600_000 },
);
