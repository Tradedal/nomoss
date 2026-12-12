import {
  Array as Arr,
  Context,
  Effect,
  Equal,
  flow,
  Layer,
  Option,
  Schema,
  Stream,
} from "effect";
import { AwsResourceEntries } from "./resourceEntries.js";

type TagSet<Tag> = Readonly<Record<string, Tag>>;

/**
 * The AwsResourceTags service withdraws only keys declared by the stack in
 * its last confirmed configuration. A request that replaces the tag set
 * includes the unrelated tags from the provider observation used to plan it.
 *
 * @see ../../../docs/application/resource-operations.md (Update a resource)
 * @see ../../../refs/effect/packages/effect/src/Context.ts (Service)
 */
export class AwsResourceTags extends Context.Service<AwsResourceTags>()(
  "@nomoss/aws-provider/management/resourceTags/AwsResourceTags",
  {
    make: Effect.gen(function* () {
      const entries = yield* AwsResourceEntries;

      /**
       * The forResource service method takes the schemas that describe a
       * declaration and an existing resource's tags. Both schemas decode
       * to the same format. The key function identifies the tags AWS
       * considers equal, and equivalence also checks their desired content.
       *
       * @see ../../../refs/effect/packages/effect/src/Schema.ts (Codec)
       * @see ../../../refs/effect/packages/effect/src/Equal.ts (equals)
       */
      const forResource = <Tag, Declared, Observed>({
        declared,
        observed,
        key,
        equivalent,
      }: {
        readonly declared: Schema.Codec<ReadonlyArray<Tag>, Declared>;
        readonly observed: Schema.Codec<ReadonlyArray<Tag>, Observed>;
        readonly key: (tag: Tag) => string;
        readonly equivalent?: (expected: Tag, actual: Tag) => boolean;
      }) => {
        const { prepare: index, compare } = entries.forEntries(
          "Tags",
          key,
          equivalent ?? Equal.equals,
        );

        const decodeObserved = Schema.decodeUnknownEffect(observed);

        /**
         * The prepare operation accepts equivalent repetitions of a key.
         * Conflicting values fail before the policy can send a mutation.
         *
         * @see ../../../src/core/resource/resourceEntries.ts (prepareResourceEntries)
         */
        const prepare = flow(
          Schema.decodeUnknownEffect(declared),
          Effect.flatMap(index),
        );

        /**
         * The reconcile operation uses the last confirmed declaration to
         * identify the tags the stack can withdraw. Supply a current read
         * of the resource's tags or a lifecycle observation of the same
         * resource. A failed read propagates to the caller and produces no
         * writes or successful confirmation.
         *
         * @see ../../../src/core/resource/resourceEntries.ts (planResourceEntries)
         */
        const reconcile = (
          desired: TagSet<Tag>,
          previous: TagSet<Tag> = {},
        ) => {
          const comparison = compare(desired, previous);

          const planned = flow(
            Effect.flatMap(decodeObserved),
            comparison.planChanges,
          );

          /**
           * The planWrites streams describe the requests for the observed
           * tags. Consume them with Stream.runForEach to send each request
           * in order. Removing withdrawn keys first frees space at the tag
           * limit. A retry reads the resource again and plans the remaining
           * requests.
           *
           * @see ../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (CreateTags)
           * @see ../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (PutBucketTagging)
           * @see ../../../refs/effect/packages/effect/src/Stream.ts (flatMap and runForEach)
           */
          const planWrites = {
            incremental: flow(
              planned,
              Stream.flatMap(({ removed, changed }) =>
                Stream.fromIterable(
                  Arr.getSomes([
                    Option.liftPredicate(
                      removed,
                      Arr.isReadonlyArrayNonEmpty,
                    ).pipe(
                      Option.map((tags) => ({
                        _tag: "RemoveTags" as const,
                        tags,
                      })),
                    ),
                    Option.liftPredicate(
                      changed,
                      Arr.isReadonlyArrayNonEmpty,
                    ).pipe(
                      Option.map((tags) => ({
                        _tag: "UpsertTags" as const,
                        tags,
                      })),
                    ),
                  ]),
                ),
              ),
            ),
            replacement: flow(
              planned,
              Stream.map(({ replacement }) => replacement),
            ),
          };

          /**
           * The confirm operation compares tags from a fresh observation.
           * The stack has nothing to confirm when both declarations own no
           * tags, so that case skips a provider read.
           *
           * @see ../../../src/core/resource/resourceEntries.ts (planResourceEntries)
           */
          const confirm = flow(
            Effect.flatMap(decodeObserved),
            comparison.confirmed,
          );

          return {
            managed: comparison.managed,
            matches: comparison.matches,
            planWrites,
            confirm,
          };
        };

        return { prepare, reconcile };
      };

      return { forResource };
    }),
  },
) {
  static readonly layer = Layer.effect(AwsResourceTags, AwsResourceTags.make);
}
