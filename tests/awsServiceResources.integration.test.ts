import { assert, describe, it } from "@effect/vitest";
import { awsClientLayer } from "@nomoss/aws";
import { AwsClientConfig } from "@nomoss/aws/config";
import { makeIAMClient } from "@nomoss/aws/iam";
import { AwsServiceError } from "@nomoss/aws/model";
import { makePipesClient } from "@nomoss/aws/pipes";
import { BucketLocationConstraint, makeS3Client } from "@nomoss/aws/s3";
import { type GetQueueAttributesResult, makeSQSClient } from "@nomoss/aws/sqs";
import { makeSSMClient } from "@nomoss/aws/ssm";
import { makeSTSClient } from "@nomoss/aws/sts";
import {
  Array as Arr,
  Config,
  Context,
  Data,
  Effect,
  Layer,
  Match,
  Option,
  Schedule,
  Schema,
  Stream,
} from "effect";
import { SecureRandom } from "effect/crypto";
import { NomossTracingLive } from "../src/core/runtime/tracing.js";
import { awsIntegrationConfigLayer } from "./support/awsResourceIntegrationFixture.js";

const liveClientLayer = Layer.merge(
  awsClientLayer.pipe(Layer.provideMerge(awsIntegrationConfigLayer)),
  SecureRandom.layerWebCrypto,
);

class UnexpectedCallerIdentity extends Data.TaggedError(
  "UnexpectedCallerIdentity",
)<{
  readonly expectedAccount: string;
  readonly expectedArn: string;
  readonly observedAccount: string | undefined;
  readonly observedArn: string | undefined;
}> {}

class TemporaryBucketStillPresent extends Data.TaggedError(
  "TemporaryBucketStillPresent",
)<{ readonly bucket: string }> {}

/** Each check uses the generated client and the credentials configured for the integration run. */
class AwsClientValidation extends Context.Service<AwsClientValidation>()(
  "nomoss/tests/AwsClientValidation",
  {
    make: Effect.gen(function* () {
      const sts = yield* makeSTSClient;
      const iam = yield* makeIAMClient;
      const s3 = yield* makeS3Client;
      const ssm = yield* makeSSMClient;
      const pipes = yield* makePipesClient;

      /** A successful STS response must identify the principal selected for this run. */
      const checkCallerIdentity = Effect.fn(
        "AwsClientValidation.checkCallerIdentity",
      )((expectedAccount: string, expectedArn: string) =>
        sts.getCallerIdentity({}).pipe(
          Effect.filterOrFail(
            (identity) =>
              identity.Account === expectedAccount &&
              identity.Arn === expectedArn,
            (identity) =>
              new UnexpectedCallerIdentity({
                expectedAccount,
                expectedArn,
                observedAccount: identity.Account,
                observedArn: identity.Arn,
              }),
          ),
        ),
      );
      /** A role lookup must return the configured role's full ARN, including its IAM path. */
      const checkRole = Effect.fn("AwsClientValidation.checkRole")(
        (name: string, arn: string) =>
          iam.getRole({ RoleName: name }).pipe(
            Effect.flatMap(
              Schema.decodeUnknownEffect(
                Schema.Struct({
                  Role: Schema.Struct({
                    RoleName: Schema.Literal(name),
                    Arn: Schema.Literal(arn),
                  }),
                }),
              ),
            ),
          ),
      );

      /** IAM must distinguish an absent role from a rejected signature or a denied read. */
      const checkAbsentRole = Effect.fn("AwsClientValidation.checkAbsentRole")(
        (name: string) =>
          iam.getRole({ RoleName: name }).pipe(
            Effect.flip,
            Effect.filterOrFail(
              (failure) =>
                failure instanceof AwsServiceError &&
                failure.modeledName === "NoSuchEntityException" &&
                failure.code === "NoSuchEntity" &&
                failure.statusCode === 404,
              (failure) => failure,
            ),
          ),
      );

      /**
       * The checkParameterLookup method verifies that a caller can reopen a
       * parameter at the version shown in its metadata. If no string
       * parameter is visible, it checks that a missing name fails lookup.
       *
       * @see Systems Manager Smithy model (GetParameterRequest$Name).
       */
      const checkParameterLookup = Effect.fn(
        "AwsClientValidation.checkParameterLookup",
      )(function* (absentName: string) {
        const { Parameters = [] } = yield* ssm.describeParameters({
          MaxResults: 1,
          ParameterFilters: [
            { Key: "Type", Option: "Equals", Values: ["String"] },
          ],
        });

        yield* Option.match(Arr.head(Parameters), {
          onNone: () =>
            ssm.getParameter({ Name: absentName }).pipe(
              Effect.flip,
              Effect.filterOrFail(
                AwsServiceError.hasCode("ParameterNotFound"),
                (failure) => failure,
              ),
              Effect.asVoid,
            ),
          onSome: ({ Name, Version }) =>
            Effect.gen(function* () {
              const name = yield* Effect.fromOption(
                Option.fromUndefinedOr(Name),
              );
              const version = yield* Effect.fromOption(
                Option.fromUndefinedOr(Version),
              );
              const { Parameter } = yield* ssm.getParameter({
                Name: `${name}:${version}`,
              });

              assert.strictEqual(Parameter?.Name, name);
              assert.strictEqual(Parameter?.Version, version);
            }),
        });
      });

      /**
       * The checkPipeLookup method verifies that a pipe selected by name has
       * the expected ARN. If the region has no visible pipes, the check
       * verifies that AWS reports the lookup as missing.
       */
      const checkPipeLookup = Effect.fn("AwsClientValidation.checkPipeLookup")(
        function* (absentName: string) {
          const { Pipes = [] } = yield* pipes.listPipes({ Limit: 1 });

          yield* Option.match(Arr.head(Pipes), {
            onNone: () =>
              pipes.describePipe({ Name: absentName }).pipe(
                Effect.flip,
                Effect.filterOrFail(
                  AwsServiceError.hasCode("NotFoundException"),
                  (failure) => failure,
                ),
                Effect.asVoid,
              ),
            onSome: ({ Name, Arn }) =>
              Effect.gen(function* () {
                const name = yield* Effect.fromOption(
                  Option.fromUndefinedOr(Name),
                );
                const arn = yield* Effect.fromOption(
                  Option.fromUndefinedOr(Arn),
                );
                const pipe = yield* pipes.describePipe({ Name: name });

                assert.strictEqual(pipe.Name, name);
                assert.strictEqual(pipe.Arn, arn);
              }),
          });
        },
      );

      /**
       * The confirmBucketDeletion operation waits for HeadBucket to report
       * HTTP 404. S3 can still return the bucket immediately after accepting
       * deletion, so the check waits five seconds between retries.
       *
       * @see AWS SDK for JavaScript, waitUntilBucketNotExists.
       */
      const confirmBucketDeletion = Effect.fn(
        "AwsClientValidation.confirmBucketDeletion",
      )((Bucket: string) =>
        s3.headBucket({ Bucket }).pipe(
          Effect.flatMap(() =>
            Effect.fail(new TemporaryBucketStillPresent({ bucket: Bucket })),
          ),
          Effect.catchIf(
            (failure) =>
              failure instanceof AwsServiceError && failure.statusCode === 404,
            () => Effect.void,
          ),
          Effect.retry({
            schedule: Schedule.spaced("5 seconds"),
            times: 6,
            while: (failure) => failure instanceof TemporaryBucketStillPresent,
          }),
        ),
      );

      /**
       * The openTemporaryBucket operation registers deletion before it sends
       * CreateBucket. If AWS creates the bucket and the response fails to
       * decode, the scope still attempts to delete the named bucket.
       *
       * @see Effect.addFinalizer and Smithy Amazon S3, CreateBucket.
       */
      const openTemporaryBucket = Effect.fn(
        "AwsClientValidation.openTemporaryBucket",
      )(function* (Bucket: string, region: string) {
        const location = yield* Match.value(region).pipe(
          Match.when("us-east-1", () => Effect.succeed({})),
          Match.orElse((value) =>
            Schema.decodeUnknownEffect(BucketLocationConstraint)(value).pipe(
              Effect.map((LocationConstraint) => ({
                CreateBucketConfiguration: { LocationConstraint },
              })),
            ),
          ),
        );
        yield* Effect.addFinalizer(() =>
          s3.deleteBucket({ Bucket }).pipe(
            Effect.catchIf(
              AwsServiceError.hasCode("NoSuchBucket"),
              () => Effect.void,
            ),
            Effect.andThen(confirmBucketDeletion(Bucket)),
            Effect.orDie,
          ),
        );
        yield* s3.createBucket({ Bucket, ...location });
      });

      /**
       * The checkBucketOperations method uses an empty bucket to verify
       * that a caller can read its region and confirm an update to versioning.
       * The scope verifies that the bucket is absent after deletion.
       */
      const checkBucketOperations = Effect.fn(
        "AwsClientValidation.checkBucketOperations",
      )(function* (Bucket: string, region: string) {
        yield* openTemporaryBucket(Bucket, region);

        const bucket = yield* s3.headBucket({ Bucket });
        assert.strictEqual(bucket.BucketRegion, region);

        yield* s3.putBucketVersioning({
          Bucket,
          VersioningConfiguration: { Status: "Enabled" },
        });
        const versioning = yield* s3.getBucketVersioning({ Bucket });
        assert.strictEqual(versioning.Status, "Enabled");
      }, Effect.scoped);

      /**
       * The checkObjectBodies method compares the listed key with the key
       * submitted to PutObject. Uploading and downloading through the same
       * incorrect URL could return the right bytes under the wrong key.
       */
      const checkObjectBodies = Effect.fn(
        "AwsClientValidation.checkObjectBodies",
      )(function* (bucket: string, region: string) {
        yield* openTemporaryBucket(bucket, region);
        const key = "bytes/a + %/sample.bin";
        yield* Effect.addFinalizer(() =>
          s3.deleteObject({ Bucket: bucket, Key: key }).pipe(Effect.orDie),
        );
        const expected = Uint8Array.of(0, 255, 128, 60, 38, 13, 10);
        const read = Effect.fn("AwsClientValidation.readBytes")(function* () {
          const output = yield* s3.getObject({ Bucket: bucket, Key: key });
          const body = yield* Effect.fromOption(
            Option.fromUndefinedOr(output.Body),
          );
          assert.deepStrictEqual(yield* Stream.mkUint8Array(body), expected);
          assert.strictEqual(output.ContentLength, expected.byteLength);
        });
        yield* s3.putObject({ Bucket: bucket, Key: key, Body: expected });
        yield* read();
        yield* s3.putObject({
          Bucket: bucket,
          Key: key,
          Body: Stream.make(expected.subarray(0, 2), expected.subarray(2)),
          ContentLength: expected.byteLength,
        });
        yield* read();
        const listed = yield* s3.listObjectsV2({ Bucket: bucket, Prefix: key });
        assert.deepStrictEqual(
          listed.Contents?.map((entry) => entry.Key),
          [key],
        );
        yield* s3.deleteObject({ Bucket: bucket, Key: key });
        const absent = yield* s3
          .getObject({ Bucket: bucket, Key: key })
          .pipe(Effect.flip);
        assert.isTrue(AwsServiceError.hasCode("NoSuchKey")(absent));
      }, Effect.scoped);
      return {
        checkCallerIdentity,
        checkRole,
        checkAbsentRole,
        checkBucketOperations,
        checkObjectBodies,
        checkParameterLookup,
        checkPipeLookup,
      };
    }),
  },
) {}

const liveLookupLayer = Layer.effect(
  AwsClientValidation,
  AwsClientValidation.make,
).pipe(Layer.provideMerge(Layer.merge(liveClientLayer, NomossTracingLive)));

describe("Generated AWS client validation", () => {
  it.live(
    "S3 reports the temporary bucket region and its enabled versioning",
    () =>
      Effect.gen(function* () {
        const validation = yield* AwsClientValidation;
        const random = yield* SecureRandom.SecureRandom;
        const config = yield* AwsClientConfig;
        const { Region } = yield* config.resolveConfiguration();

        yield* validation.checkBucketOperations(
          `nomoss-bucket-${yield* random.uuidV4()}`,
          Region,
        );
      }).pipe(
        Effect.provide(
          Layer.effect(AwsClientValidation, AwsClientValidation.make),
        ),
        Effect.provide(liveClientLayer),
        Effect.provide(NomossTracingLive),
      ),
    90_000,
  );
  it.live(
    "S3 preserves binary and streamed bodies and decodes the object key from XML",
    () =>
      Effect.gen(function* () {
        const validation = yield* AwsClientValidation;
        const random = yield* SecureRandom.SecureRandom;
        const config = yield* AwsClientConfig;
        const { Region } = yield* config.resolveConfiguration();
        yield* validation.checkObjectBodies(
          `nomoss-client-${yield* random.uuidV4()}`,
          Region,
        );
      }).pipe(
        Effect.provide(
          Layer.effect(AwsClientValidation, AwsClientValidation.make),
        ),
        Effect.provide(liveClientLayer),
        Effect.provide(NomossTracingLive),
      ),
    90_000,
  );
  it.live("STS identifies the configured integration principal", () =>
    Effect.gen(function* () {
      const validation = yield* AwsClientValidation;
      const account = yield* Config.NonEmptyString(
        "NOMOSS_AWS_INTEGRATION_ACCOUNT",
      );
      const arn = yield* Config.NonEmptyString("NOMOSS_AWS_INTEGRATION_ARN");
      yield* validation.checkCallerIdentity(account, arn);
    }).pipe(
      Effect.provide(
        Layer.effect(AwsClientValidation, AwsClientValidation.make),
      ),
      Effect.provide(liveClientLayer),
      Effect.provide(NomossTracingLive),
    ),
  );
  it.live("IAM identifies the configured role and reports an absent role", () =>
    Effect.gen(function* () {
      const validation = yield* AwsClientValidation;
      const name = yield* Config.NonEmptyString(
        "NOMOSS_AWS_INTEGRATION_ROLE_NAME",
      );
      const arn = yield* Config.NonEmptyString(
        "NOMOSS_AWS_INTEGRATION_ROLE_ARN",
      );
      yield* validation.checkRole(name, arn);
      const random = yield* SecureRandom.SecureRandom;
      yield* validation.checkAbsentRole(
        `nomoss-validation-${yield* random.uuidV4()}`,
      );
    }).pipe(
      Effect.withSpan("AwsClientValidation.roles"),
      Effect.provide(
        Layer.effect(AwsClientValidation, AwsClientValidation.make),
      ),
      Effect.provide(liveClientLayer),
      Effect.provide(NomossTracingLive),
    ),
  );

  it.live("SSM resolves a parameter by name or reports that it is absent", () =>
    Effect.gen(function* () {
      const validation = yield* AwsClientValidation;
      const random = yield* SecureRandom.SecureRandom;
      const absentName = `/nomoss-validation/${yield* random.uuidV4()}`;

      yield* validation.checkParameterLookup(absentName);
    }).pipe(Effect.provide(liveLookupLayer)),
  );

  it.live(
    "EventBridge Pipes resolves a pipe by name or reports that it is absent",
    () =>
      Effect.gen(function* () {
        const validation = yield* AwsClientValidation;
        const random = yield* SecureRandom.SecureRandom;
        const absentName = `nomoss-validation-${yield* random.uuidV4()}`;

        yield* validation.checkPipeLookup(absentName);
      }).pipe(Effect.provide(liveLookupLayer)),
  );
});

/**
 * SQS can take 60 seconds to propagate an attribute change. The helper waits
 * for the requested visibility timeout before the scenario asserts the queue's
 * applied values, and leaves time for request latency within its deadline.
 */
const waitForVisibilityTimeout = Effect.fn(
  "SqsIntegration.waitForVisibilityTimeout",
)(function* (queueUrl: string, seconds: number) {
  const client = yield* makeSQSClient;

  const observed: GetQueueAttributesResult = yield* client
    .getQueueAttributes({
      QueueUrl: queueUrl,
      AttributeNames: ["QueueArn", "VisibilityTimeout"],
    })
    .pipe(
      Effect.repeat({
        while: (response) =>
          response.Attributes?.VisibilityTimeout !== String(seconds),
        schedule: Schedule.spaced("1 second"),
      }),
      Effect.timeout("75 seconds"),
    );

  return observed;
});

/**
 * QueueDoesNotExist confirms provider removal. Other service rejections and
 * transport failures propagate because the scenario still needs evidence
 * that deletion completed.
 */
const waitForQueueRemoval = Effect.fn("SqsIntegration.waitForQueueRemoval")(
  function* (queueUrl: string) {
    const client = yield* makeSQSClient;

    const observed: Option.Option<GetQueueAttributesResult> = yield* client
      .getQueueAttributes({ QueueUrl: queueUrl, AttributeNames: ["QueueArn"] })
      .pipe(
        Effect.asSome,
        Effect.catchTag("AwsServiceError", (failure) =>
          Match.value(failure.code).pipe(
            Match.when("QueueDoesNotExist", () => Effect.succeedNone),
            Match.orElse(() => Effect.fail(failure)),
          ),
        ),
        Effect.repeat({
          while: Option.isSome,
          schedule: Schedule.spaced("1 second"),
        }),
        Effect.timeout("75 seconds"),
      );

    return observed;
  },
);

describe("Generated native SQS operations", () => {
  it.live(
    "A generated client creates a queue, changes its visibility timeout, and confirms its removal",
    () =>
      Effect.gen(function* () {
        const client = yield* makeSQSClient;
        const random = yield* SecureRandom.SecureRandom;
        const id = yield* random.uuidV4();
        const queueName = `nomoss-generated-${id}`;

        yield* Effect.logInfo("Validating generated SQS operations", {
          queueName,
        });

        /**
         * The queue name is reserved before creation so cleanup can recover
         * its URL if response decoding fails after SQS creates the object.
         */
        yield* Effect.addFinalizer(() =>
          client.getQueueUrl({ QueueName: queueName }).pipe(
            Effect.flatMap((response) =>
              Option.fromUndefinedOr(response.QueueUrl).pipe(Effect.fromOption),
            ),
            Effect.flatMap((QueueUrl) => client.deleteQueue({ QueueUrl })),
            Effect.catchTag("AwsServiceError", (failure) =>
              Match.value(failure.code).pipe(
                Match.when("QueueDoesNotExist", () => Effect.void),
                Match.orElse(() => Effect.fail(failure)),
              ),
            ),
            Effect.orDie,
          ),
        );

        const created = yield* client.createQueue({
          QueueName: queueName,
          Attributes: { VisibilityTimeout: "30" },
        });
        const queueUrl = yield* Option.fromUndefinedOr(created.QueueUrl).pipe(
          Effect.fromOption,
        );
        const initial = yield* waitForVisibilityTimeout(queueUrl, 30);
        const located = yield* client.getQueueUrl({ QueueName: queueName });

        assert.strictEqual(initial.Attributes?.VisibilityTimeout, "30");
        assert.strictEqual(located.QueueUrl, queueUrl);
        assert.isTrue(initial.Attributes?.QueueArn?.endsWith(`:${queueName}`));

        yield* client.setQueueAttributes({
          QueueUrl: queueUrl,
          Attributes: { VisibilityTimeout: "45" },
        });

        const updated = yield* waitForVisibilityTimeout(queueUrl, 45);

        assert.strictEqual(updated.Attributes?.VisibilityTimeout, "45");
        assert.strictEqual(
          updated.Attributes?.QueueArn,
          initial.Attributes?.QueueArn,
        );

        yield* client.deleteQueue({ QueueUrl: queueUrl });

        const removed = yield* waitForQueueRemoval(queueUrl);

        assert.isTrue(Option.isNone(removed));
      }).pipe(Effect.scoped, Effect.provide(liveClientLayer)),
    180_000,
  );
});
