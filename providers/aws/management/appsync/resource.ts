import { makeAppSyncClient } from "@nomoss/aws-sdk/appsync";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Data,
  type Duration,
  Effect,
  Match,
  Option,
  Record,
  Schema,
  Stream,
  Struct,
} from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import type { ResourceCommandFailure } from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AwsResourceTags } from "../resourceTags.js";

export class AppSyncFailure extends Data.TaggedError("AppSyncFailure")<{
  readonly message: string;
}> {}

export const absent = AwsServiceError.hasCode("NotFoundException");

const tagList = Schema.Array(
  Schema.Struct({ Key: Schema.NonEmptyString, Value: Schema.String }),
);

/**
 * AppSync accepts tags on creation but requires separate tag writes
 * afterwards. Only a key from the previous declaration may be removed.
 *
 * @see ../../../../refs/aws-api-models/models/appsync/service/2017-07-25/appsync-2017-07-25.json (TagResource, UntagResource)
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (runForEach)
 */
export const appSyncTags = Effect.gen(function* () {
  const client = yield* makeAppSyncClient;
  const model = yield* ResourceModel;
  const tags = (yield* AwsResourceTags).forResource({
    declared: tagList,
    observed: tagList,
    key: ({ Key }) => Key,
  });

  const snapshot = (entries: Readonly<Record<string, string>> = {}) =>
    Record.toEntries(entries).map(([Key, Value]) => ({ Key, Value }));

  return Effect.fnUntraced(function* (
    entries: typeof tagList.Type | undefined,
    update: Option.Option<ResourceUpdate>,
  ) {
    const owned = yield* tags.prepare(entries ?? []);
    const prior = yield* update.pipe(
      Option.map(({ current }) =>
        model
          .decodeProps(
            current,
            Schema.Struct({ Tags: Schema.optionalKey(tagList) }),
          )
          .pipe(Effect.flatMap(({ Tags }) => tags.prepare(Tags ?? []))),
      ),
      Effect.transposeOption,
    );
    const change = tags.reconcile(owned, Option.getOrUndefined(prior));

    const apply = (
      resourceArn: string,
      current?: Readonly<Record<string, string>>,
    ) =>
      Effect.succeed(snapshot(current)).pipe(
        change.planWrites.incremental,
        Stream.runForEach((write) =>
          Match.value(write).pipe(
            Match.tagsExhaustive({
              UpsertTags: ({ tags }) =>
                client.tagResource({
                  resourceArn,
                  tags: Record.fromEntries(
                    tags.map(({ Key, Value }) => [Key, Value]),
                  ),
                }),
              RemoveTags: ({ tags }) =>
                client.untagResource({
                  resourceArn,
                  tagKeys: Arr.map(tags, ({ Key }) => Key),
                }),
            }),
          ),
        ),
      );

    return {
      create: Arr.match(Record.keys(owned), {
        onEmpty: () => ({}),
        onNonEmpty: () => ({ tags: Record.map(owned, ({ Value }) => Value) }),
      }),
      matches: (current?: Readonly<Record<string, string>>) =>
        change.matches(snapshot(current)),
      apply,
    };
  });
});

/**
 * The stack retains the provider outputs and discards the read response
 * used for confirmation. AppSync child reads need the parent API ID from
 * the saved declaration even when the child ARN is the primary identifier.
 *
 * @see ../../../../src/core/resource/resourceLifecycle.ts (forResource and direct)
 * @see ../../../../refs/effect/packages/effect/src/Effect.ts (catchIf)
 */
export const appSyncResource = Effect.fnUntraced(function* <
  Props extends Schema.JsonObject,
  Key extends Schema.JsonObject,
  Reply extends Schema.JsonObject,
>(
  props: Schema.Schema<Props>,
  identity: Schema.Schema<Key>,
  read: (
    key: Key,
    props: Props,
  ) => Effect.Effect<
    { readonly outputs: Key; readonly reply: Reply },
    ResourceCommandFailure
  >,
  same: (saved: Key, seen: Key) => boolean,
  timeout: Duration.Input = "3 minutes",
  failure: (reply: Reply) => Option.Option<AppSyncFailure> = Option.none,
) {
  const model = yield* ResourceModel;
  const resources = yield* ResourceLifecycle;
  const declared = (node: ResourceNode) => model.decodeProps(node, props);

  /**
   * The settings helper resets a property only if the stack previously
   * supplied it. The policy uses the same values for the update request
   * and for confirmation when AppSync returns the updated resource.
   *
   * @see ../../../../refs/effect/packages/effect/src/Struct.ts (pick and keys)
   * @see ../../../../refs/aws-api-models/models/appsync/service/2017-07-25/appsync-2017-07-25.json (UpdateResolverRequest and UpdateFunctionRequest)
   */
  const settings = Effect.fnUntraced(function* (
    node: ResourceNode,
    update: Option.Option<ResourceUpdate>,
    defaults: Partial<Props>,
  ) {
    const desired = yield* declared(node);
    const previous = yield* update.pipe(
      Option.map(({ current }) => declared(current)),
      Effect.transposeOption,
    );
    const resets = Option.match(previous, {
      onNone: () => ({}),
      onSome: (prior) => Struct.pick(defaults, Struct.keys(prior)),
    });

    return { ...resets, ...desired };
  });

  type Observation = Key & { readonly reply?: Reply };
  const lookup = (key: Key, node: ResourceNode) =>
    declared(node).pipe(
      Effect.flatMap((request) => read(key, request)),
      Effect.map(({ outputs, reply }): Observation => ({ ...outputs, reply })),
      Effect.asSome,
      Effect.catchIf(absent, () => Effect.succeedNone),
    );

  const lifecycle = resources.forResource(
    {
      identity,
      lookup,
      ownership: {
        matches: same,
        onMismatch: () =>
          new ResourceIdentityMismatch({
            property: "AppSync resource identity",
            expected: "saved",
            actual: null,
          }),
      },
      projectOutputs: (seen) => Struct.omit(seen, ["reply"]),
      confirmationFailure: ({ reply }) =>
        Option.flatMap(Option.fromUndefinedOr(reply), failure),
    },
    timeout,
  );

  return { declared, settings, lifecycle };
});
