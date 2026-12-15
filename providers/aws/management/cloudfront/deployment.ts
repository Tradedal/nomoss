import type { Tag } from "@nomoss/aws-sdk/cloudfront/schemas";
import { type AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Effect,
  Function as Fn,
  Option,
  Record,
  type Schema,
  Stream,
} from "effect";
import {
  ResourceIdentityMismatch,
  type ResourceNode,
} from "nomoss/core/resource/model";
import {
  type ResourceCommandFailure,
  ResourceUpdateRejected,
} from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { cloudFrontTags } from "./tags.js";

type Identity = { readonly Id: string };
type Observation = Schema.JsonObject & Identity & { readonly Arn: AwsArn };
type Command<A> = Effect.Effect<A, ResourceCommandFailure>;
type Matches<A> = (actual: A) => boolean;

/**
 * CloudFront resources that deploy asynchronously become available to
 * dependents after the read reports the configured state and confirms
 * the tags. Each resource supplies its own readiness and revision rules.
 *
 * @see ../../../../src/core/resource/resourceLifecycle.ts (create, observeUpdate and remove)
 * @see ../../../../refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (GetVpcOrigin and GetTrustStore)
 */
export const cloudFrontDeployment = Effect.fn("cloudFrontDeployment")(
  function* <
    Key extends Identity,
    State extends Observation,
    Desired,
  >(options: {
    readonly identity: Schema.Schema<Key>;
    readonly checkpoint: Schema.Schema<State>;
    readonly project: (actual: State) => Schema.JsonObject;
    readonly read: (key: Key) => Command<State>;
    readonly prepare: (
      node: ResourceNode,
    ) => Command<{ readonly desired: Desired; readonly tags?: readonly Tag[] }>;
    readonly create: (desired: Desired, tags: readonly Tag[]) => Command<State>;
    readonly configure?: (
      desired: Desired,
      actual: State,
    ) => Command<Matches<State>>;
    readonly matches: (desired: Desired, actual: State) => boolean;
    readonly update: (
      desired: Desired,
      previous: Desired,
      live: State,
    ) => Command<Matches<State>>;
    readonly destroy: (key: Key, live: State) => Command<unknown>;
    readonly failed?: (actual: State) => Option.Option<ResourceCommandFailure>;
  }) {
    const resources = yield* ResourceLifecycle;
    const tags = yield* cloudFrontTags();
    const missing = AwsServiceError.hasCode("EntityNotFound");
    const lifecycle = resources.forResource(
      {
        identity: options.identity,
        lookup: (key: Key) =>
          options.read(key).pipe(
            Effect.asSome,
            Effect.catchIf(missing, () => Effect.succeed(Option.none<State>())),
          ),
        ownership: {
          matches: (saved, actual) => saved.Id === actual.Id,
          onMismatch: ({ Id }) =>
            new ResourceIdentityMismatch({
              property: "Id",
              expected: Id,
              actual: null,
            }),
        },
        projectOutputs: options.project,
        confirmationFailure: options.failed,
      },
      "30 minutes",
    );
    const prepare = Effect.fnUntraced(function* (node: ResourceNode) {
      const props = yield* options.prepare(node);
      const owned = yield* tags.prepare(props.tags ?? []);

      return { desired: props.desired, owned };
    });

    const create = Effect.fnUntraced(function* ({
      node,
    }: {
      readonly node: ResourceNode;
    }) {
      const { desired, owned } = yield* prepare(node);
      const { observed, afterConfiguration } = yield* lifecycle.create(
        node,
        options.create(desired, Record.values(owned)),
        {
          checkpoint: options.checkpoint,
          matches: (_, actual) => options.matches(desired, actual),
        },
      );
      const configured = yield* options.configure?.(
        desired,
        observed.outputs,
      ) ?? Effect.succeed(Fn.constTrue);
      const changes = yield* tags.reconcile(observed.outputs.Arn, owned);

      return yield* afterConfiguration.pipe(
        Stream.filter(
          ({ outputs }) =>
            options.matches(desired, outputs) && configured(outputs),
        ),
        Stream.filterEffect(changes.confirm),
        lifecycle.confirmCreated,
      );
    });

    const update = Effect.fnUntraced(function* ({
      node,
      current,
    }: ResourceUpdate) {
      const { desired, previous } = yield* Effect.all({
        desired: prepare(node),
        previous: prepare(current),
      }).pipe(
        Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
      );
      const live = yield* lifecycle.readForUpdate(current);
      const matches = yield* options.update(
        desired.desired,
        previous.desired,
        live,
      );
      const changes = yield* tags.reconcile(
        live.Arn,
        desired.owned,
        previous.owned,
      );
      const observations = yield* lifecycle.observeUpdate(
        node,
        current.outputs,
      );

      return yield* observations.pipe(
        Stream.filter(
          ({ outputs }) =>
            options.matches(desired.desired, outputs) && matches(outputs),
        ),
        Stream.filterEffect(changes.confirm),
        lifecycle.confirmUpdate,
      );
    });

    const destroy = lifecycle.remove(({ identity, observed }) =>
      options.destroy(identity, observed).pipe(
        Effect.asVoid,
        Effect.catchIf(missing, () => Effect.void),
      ),
    );

    return {
      execute: Effect.fn("ResourceLifecycle.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Create: create,
            Read: lifecycle.observe,
            Update: update,
            Destroy: destroy,
          }),
        ),
      ),
    };
  },
);
