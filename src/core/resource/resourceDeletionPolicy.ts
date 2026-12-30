import {
  Array as Arr,
  Context,
  Data,
  Effect,
  type Filter,
  Option,
} from "effect";
import { ResourceStateStore } from "../state/stateStore.js";
import { type ResourceNode, resourceInstanceKey } from "./model.js";
import { ResourceCommandStackName } from "./resourceCommandPolicy.js";

const removal = Context.Reference<Option.Option<ResourceNode>>(
  "nomoss/core/resource/resourceDeletionPolicy/removal",
  { defaultValue: Option.none },
);

export class ResourceDeletionDenied extends Data.TaggedError(
  "ResourceDeletionDenied",
)<{
  readonly message: string;
}> {}

export interface ResourcePolicyFacts {
  readonly action: "Delete";
  readonly instance: string;
  readonly logicalId: string;
  readonly provider: string;
  readonly service: string;
  readonly resourceType: string;
  readonly protected: boolean;
}

/**
 * The stack and provider clients supply the saved instance. Only lifecycle
 * facts reach the decision service. Properties, credentials and provider
 * responses stay with the resource manager.
 *
 * @see ../../../refs/effect/packages/effect/src/Filter.ts (FilterEffect)
 * @see ../../../refs/effect/packages/effect/src/Effect.ts (fromResult)
 */
export class ResourceDeletionPolicy extends Context.Service<ResourceDeletionPolicy>()(
  "nomoss/core/resource/resourceDeletionPolicy",
  {
    make: Effect.fn("ResourceDeletionPolicy.make")(function* (
      decide: Filter.FilterEffect<
        ResourcePolicyFacts,
        void,
        ResourceDeletionDenied
      >,
    ) {
      const store = yield* ResourceStateStore;
      const authorize = Effect.fn("ResourceDeletionPolicy.authorize")(
        (node: ResourceNode) =>
          decide({
            action: "Delete",
            instance: resourceInstanceKey(node),
            logicalId: node.key.logicalId,
            provider: node.schema.provider,
            service: node.schema.service,
            resourceType: node.schema.resource,
            protected: node.lifecycle?.protected === true,
          }).pipe(Effect.flatMap(Effect.fromResult)),
      );

      const authorizeRequest = Effect.fn(
        "ResourceDeletionPolicy.authorizeRequest",
      )(function* (matches: (node: ResourceNode) => boolean) {
        const unresolved = () =>
          new ResourceDeletionDenied({
            message: "Cannot identify a single managed resource for Delete.",
          });
        const resources = yield* store
          .findOwnedResources(matches)
          .pipe(Effect.mapError(unresolved));
        const node = yield* Effect.fromOption(
          Arr.head(resources),
          unresolved,
        ).pipe(Effect.filterOrFail(() => resources.length === 1, unresolved));
        yield* authorize(node);
      });

      const checkAttempt = Effect.fn("ResourceDeletionPolicy.checkAttempt")(
        function* () {
          const current = yield* removal;
          const stack = yield* ResourceCommandStackName;
          const target = Option.product(current, stack);
          yield* target.pipe(
            Option.map(([instance, name]) =>
              store.readSavedStates(name).pipe(
                Effect.map(store.ownedResources),
                Effect.flatMap((nodes) =>
                  Effect.fromOption(
                    Arr.findFirst(
                      nodes,
                      (node) =>
                        resourceInstanceKey(node) ===
                        resourceInstanceKey(instance),
                    ),
                  ),
                ),
                Effect.mapError(
                  () =>
                    new ResourceDeletionDenied({
                      message: `Cannot verify ${instance.key.logicalId} before deletion.`,
                    }),
                ),
                Effect.flatMap(authorize),
              ),
            ),
            Effect.transposeOption,
          );
          return Option.isSome(current);
        },
      );

      return { authorize, authorizeRequest, checkAttempt };
    }),
  },
) {
  /**
   * The forRemoval method keeps the identity of the resource available to
   * every SDK attempt, including calls that retire it through an update.
   *
   * @see ../../../refs/effect/packages/effect/src/Effect.ts (provideService)
   */
  static readonly forRemoval = (node: ResourceNode) =>
    Effect.provideService(removal, Option.some(node));

  /**
   * A lifecycle command carries the instance across all its requests. Direct
   * SDK calls need the provider's selector to resolve the same saved instance.
   *
   * @see ../../../refs/effect/packages/effect/src/Effect.ts (result and transposeOption)
   */
  static readonly checkRequest = Effect.fnUntraced(
    function* (selector: Option.Option<(node: ResourceNode) => boolean>) {
      const policy = yield* Effect.serviceOption(ResourceDeletionPolicy);
      yield* policy.pipe(
        Option.map(({ checkAttempt, authorizeRequest }) =>
          checkAttempt().pipe(
            Effect.flatMap((managed) =>
              selector.pipe(
                Option.filter(() => !managed),
                Option.map(authorizeRequest),
                Effect.transposeOption,
              ),
            ),
          ),
        ),
        Effect.transposeOption,
      );
    },
    Effect.mapError(({ message }) => message),
    Effect.result,
  );

  /**
   * The check method refuses to release a marked instance when the application
   * has omitted its policy Layer. Existing stacks can still remove unmarked
   * resources without installing a policy.
   *
   * @see ../../../refs/effect/packages/effect/src/Effect.ts (serviceOption)
   */
  static readonly check = Effect.fn("ResourceDeletionPolicy.check")(function* (
    node: ResourceNode,
  ) {
    const policy = yield* Effect.serviceOption(ResourceDeletionPolicy);
    yield* Option.match(policy, {
      onSome: ({ authorize }) => authorize(node),
      onNone: () =>
        Effect.fail(
          new ResourceDeletionDenied({
            message: `Cannot remove ${node.key.logicalId} without a deletion policy.`,
          }),
        ).pipe(
          Effect.when(Effect.succeed(node.lifecycle?.protected === true)),
          Effect.asVoid,
        ),
    });
  });
}
