import { makeS3Client } from "@nomoss/aws-sdk/s3";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Clock,
  Context,
  Data,
  Effect,
  Equal,
  Layer,
  Option,
  Schema,
  Stream,
  Struct,
} from "effect";
import { Digest } from "effect/crypto";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import {
  ResourceCommandCreation,
  ResourceUpdateRejected,
} from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AwsEnvironment } from "../../awsEnvironment.js";
import { AWSBucketPolicyRequestSchema } from "../../generated/resources/s3/bucketpolicy.js";

const bucket = AWSBucketPolicyRequestSchema.fields.Bucket.pipe(
  Schema.brand("AwsS3PolicyBucket"),
);
const identity = Schema.Struct({ Bucket: bucket });
const observedPolicy = identity.mapFields(
  Struct.assign({ PolicyDocument: Schema.JsonObject }),
);
const policyJson = Schema.fromJsonString(Schema.JsonObject);
const decode = Schema.decodeUnknownEffect(
  Schema.Union([Schema.JsonObject, policyJson]),
);
const encode = Schema.encodeEffect(policyJson);
const absent = AwsServiceError.hasCode("NoSuchBucketPolicy", "NoSuchBucket");

class BucketPolicyAlreadyExists extends Data.TaggedError(
  "BucketPolicyAlreadyExists",
)<{ readonly bucket: string }> {}
class BucketPolicyCreateRejected extends Data.TaggedError(
  "BucketPolicyCreateRejected",
)<{ readonly cause: unknown }> {}
class BucketPolicyChangedOutsideStack extends Data.TaggedError(
  "BucketPolicyChangedOutsideStack",
)<{ readonly bucket: string }> {}

/**
 * A bucket has one policy document. A stack that creates it may replace or
 * remove its own document. An unrelated policy or a later external edit must
 * remain in place.
 *
 * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (GetBucketPolicy, PutBucketPolicy and DeleteBucketPolicy)
 */
export class S3BucketPolicyDocument extends Context.Service<S3BucketPolicyDocument>()(
  "@nomoss/aws-provider/management/s3/bucketPolicyDocument/S3BucketPolicyDocument",
  {
    make: Effect.gen(function* () {
      const s3 = yield* makeS3Client;
      const model = yield* ResourceModel;
      const environment = yield* AwsEnvironment;
      const lifecycleService = yield* ResourceLifecycle;
      const digest = yield* Digest.Digest;

      const resolve = yield* Effect.cached(environment.resolve());

      const bucketRequest = Effect.fn("S3BucketPolicyDocument.request")(
        function* (Bucket: typeof bucket.Type) {
          const { account: ExpectedBucketOwner } = yield* resolve;
          return { Bucket, ExpectedBucketOwner };
        },
      );

      const lookup = ({ Bucket }: typeof identity.Type) =>
        bucketRequest(Bucket).pipe(
          Effect.flatMap(s3.getBucketPolicy),
          Effect.flatMap(({ Policy }) =>
            Schema.decodeUnknownEffect(policyJson)(Policy),
          ),
          Effect.map((PolicyDocument) => ({ Bucket, PolicyDocument })),
          Effect.asSome,
          Effect.catchIf(absent, () => Effect.succeedNone),
        );

      const lifecycle = lifecycleService.forResource(
        { identity, lookup },
        "2 minutes",
      );

      const prepare = Effect.fn("S3BucketPolicyDocument.prepare")(function* (
        node: ResourceNode,
      ) {
        const props = yield* model.decodeProps(
          node,
          AWSBucketPolicyRequestSchema,
        );

        const Bucket = yield* Schema.decodeEffect(bucket)(props.Bucket);
        const PolicyDocument = yield* decode(props.PolicyDocument);

        return { Bucket, PolicyDocument };
      });

      const write = Effect.fn("S3BucketPolicyDocument.write")(function* ({
        Bucket,
        PolicyDocument,
      }: typeof observedPolicy.Type) {
        const input = yield* bucketRequest(Bucket);
        const Policy = yield* encode(PolicyDocument);

        yield* s3.putBucketPolicy(Struct.assign(input, { Policy }));

        return { Bucket, PolicyDocument };
      });

      const create = Effect.fn("S3BucketPolicyDocument.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* prepare(node);

        const submit = Effect.fnUntraced(function* () {
          const creation = yield* ResourceCommandCreation;
          const existing = yield* lookup(desired);

          const encoded = yield* encode(desired.PolicyDocument);
          const fingerprint = yield* digest.digestHex(
            Digest.sha256,
            new TextEncoder().encode(encoded),
          );
          const prior = Option.flatMap(creation, ({ attempt }) => attempt);
          const isRetry = Option.exists(
            prior,
            (attempt) =>
              attempt.token === desired.Bucket &&
              attempt.fingerprint === fingerprint,
          );

          const foreignPolicy = Option.exists(
            existing,
            (found) =>
              !isRetry ||
              !Equal.equals(found.PolicyDocument, desired.PolicyDocument),
          );
          yield* Effect.fail(
            new BucketPolicyChangedOutsideStack({ bucket: desired.Bucket }),
          ).pipe(
            Effect.when(
              Effect.succeed(
                Option.isSome(prior) && (!isRetry || foreignPolicy),
              ),
            ),
          );

          yield* Effect.fail(
            new BucketPolicyCreateRejected({
              cause: new BucketPolicyAlreadyExists({ bucket: desired.Bucket }),
            }),
          ).pipe(
            Effect.when(Effect.succeed(Option.isNone(prior) && foreignPolicy)),
          );

          yield* creation.pipe(
            Option.filter(({ canSubmit }) => canSubmit && Option.isNone(prior)),
            Option.map(({ recordAttempt }) =>
              Clock.currentTimeMillis.pipe(
                Effect.flatMap((startedAt) =>
                  recordAttempt({
                    token: desired.Bucket,
                    fingerprint,
                    startedAt,
                  }),
                ),
              ),
            ),
            Effect.transposeOption,
          );

          return yield* Option.match(existing, {
            onSome: Effect.succeed,
            onNone: () => write(desired),
          });
        });

        const { observed } = yield* lifecycle.create(node, submit(), {
          checkpoint: observedPolicy,
          definitiveRejection: (failure) =>
            failure instanceof BucketPolicyCreateRejected,
          matches: (_, current) =>
            Equal.equals(current.PolicyDocument, desired.PolicyDocument),
        });

        return lifecycle.created(observed);
      });

      const update = Effect.fn("S3BucketPolicyDocument.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const { desired, observed } = yield* Effect.gen(function* () {
          const desired = yield* prepare(node);
          const previous = yield* prepare(current);
          const observed = yield* lifecycle.readForUpdate(current);

          yield* Effect.fail(
            new BucketPolicyChangedOutsideStack({ bucket: observed.Bucket }),
          ).pipe(
            Effect.when(
              Effect.succeed(
                desired.Bucket !== observed.Bucket ||
                  (!Equal.equals(
                    previous.PolicyDocument,
                    observed.PolicyDocument,
                  ) &&
                    !Equal.equals(
                      desired.PolicyDocument,
                      observed.PolicyDocument,
                    )),
              ),
            ),
          );

          return { desired, observed };
        }).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );

        yield* write(desired).pipe(
          Effect.when(
            Effect.succeed(
              !Equal.equals(observed.PolicyDocument, desired.PolicyDocument),
            ),
          ),
        );

        const observations = yield* lifecycle.observeUpdate(
          node,
          current.outputs,
        );

        return yield* observations.pipe(
          Stream.filter(({ outputs }) =>
            Equal.equals(outputs.PolicyDocument, desired.PolicyDocument),
          ),
          lifecycle.confirmUpdate,
        );
      });

      const read = lifecycle.observe;
      const destroy = lifecycle.remove(
        Effect.fnUntraced(function* ({
          identity,
          observed,
          node,
          pendingUpdate,
        }) {
          const saved = yield* prepare(node);
          const pending = yield* Option.fromUndefinedOr(pendingUpdate).pipe(
            Option.map(prepare),
            Effect.transposeOption,
          );

          const matchesSaved = Equal.equals(
            observed.PolicyDocument,
            saved.PolicyDocument,
          );
          const matchesPending = Option.exists(
            pending,
            (desired) =>
              desired.Bucket === observed.Bucket &&
              Equal.equals(observed.PolicyDocument, desired.PolicyDocument),
          );

          yield* Effect.fail(
            new BucketPolicyChangedOutsideStack({ bucket: identity.Bucket }),
          ).pipe(
            Effect.when(
              Effect.succeed(
                saved.Bucket !== identity.Bucket ||
                  !(matchesSaved || matchesPending),
              ),
            ),
          );

          yield* bucketRequest(identity.Bucket).pipe(
            Effect.flatMap(s3.deleteBucketPolicy),
            Effect.catchIf(absent, () => Effect.void),
          );
        }),
      );

      const execute = Effect.fn("ResourceLifecycle.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Create: create,
            Read: read,
            Update: update,
            Destroy: destroy,
          }),
        ),
      );

      return { create, read, update, destroy, execute };
    }),
  },
) {
  static readonly layer = Layer.effect(
    S3BucketPolicyDocument,
    S3BucketPolicyDocument.make,
  );
}
