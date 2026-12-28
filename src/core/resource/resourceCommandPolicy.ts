import { Context, Data, Effect, Option, type Schema } from "effect";
import type { ResourceCreateAttempt } from "../state/resourceState.js";
import type { ResourceStateStore } from "../state/stateStore.js";
import type { ResourceCommand, ResourceCommandResult } from "./lifecycle.js";
import type { ResourceNode } from "./model.js";

/**
 * The ResourceCommandStackName reference supplies the stack that owns a provider
 * mutation. Resource policies can derive a stable physical name when the
 * application omits one, so retries after an interrupted creation address the
 * same object. Direct commands can omit this context when they supply a name.
 */
export const ResourceCommandStackName = Context.Reference<
  Option.Option<string>
>("nomoss/core/resource/resourceCommandPolicy/stackName", {
  defaultValue: Option.none,
});

/**
 * Losing a create response can leave the stack responsible for an object
 * whose ID it has yet to save. A provider that supports replay must record
 * the attempt before sending the request. With no saved attempt, it may
 * submit only when the stack has established that the first request remains
 * unsubmitted. After a response arrives, save the ID and any one-time
 * outputs before confirmation so a retry can recover them.
 *
 * @see ../../../refs/effect/packages/effect/src/Context.ts (Reference)
 */
export const ResourceCommandCreation = Context.Reference<
  Option.Option<{
    readonly submitted: Option.Option<ResourceNode>;
    readonly attempt: Option.Option<ResourceCreateAttempt>;
    readonly canSubmit: boolean;
    readonly findOwner: (
      matches: (candidate: ResourceNode) => boolean,
    ) => ReturnType<ResourceStateStore["Service"]["findResourceOwner"]>;
    readonly recordAttempt: (
      attempt: ResourceCreateAttempt,
    ) => ReturnType<
      ResourceStateStore["Service"]["recordResourceCreateAttempt"]
    >;
    readonly recordReceipt: (
      receipt: Schema.JsonObject,
    ) => ReturnType<
      ResourceStateStore["Service"]["recordResourceCreateReceipt"]
    >;
    readonly record: (
      node: ResourceNode,
    ) => ReturnType<ResourceStateStore["Service"]["recordResourceCreation"]>;
    readonly reject: () => ReturnType<
      ResourceStateStore["Service"]["rejectResourceCreation"]
    >;
  }>
>("nomoss/core/resource/resourceCommandPolicy/creation", {
  defaultValue: Option.none,
});

/**
 * A removal can require provider observations after the resource is gone.
 * A policy saves the data needed for those observations before requesting
 * deletion and can read it again on an interrupted stack's next attempt.
 *
 * @see ../../../refs/effect/packages/effect/src/Context.ts (Reference)
 */
export const ResourceCommandRemoval = Context.Reference<
  Option.Option<{
    readonly checkpoint: Option.Option<Schema.JsonObject>;
    readonly record: (
      checkpoint: Schema.JsonObject,
    ) => ReturnType<ResourceStateStore["Service"]["recordResourceRemoval"]>;
  }>
>("nomoss/core/resource/resourceCommandPolicy/removal", {
  defaultValue: Option.none,
});

/**
 * The ResourceCommandProgress reference reports a provider status message
 * for the current command. It returns false when no display is subscribed,
 * so a standalone client can send the message to its normal logger.
 *
 * @see ../../../refs/effect/packages/effect/src/Context.ts (Context.Reference)
 */
export const ResourceCommandProgress = Context.Reference(
  "nomoss/core/resource/resourceCommandPolicy/progress",
  { defaultValue: () => (_message: string) => Effect.succeed(false) },
);

/**
 * The ResourceCommandFailure type allows Effect's native configuration failures
 * to pass through unchanged. Lifecycle records need their tag and message,
 * and ResourceCommandExecutionFailed retains the original cause.
 */
export type ResourceCommandFailure = {
  readonly _tag: string;
  readonly message: string;
};

/**
 * A policy reports a ResourceUpdateRejected error when it can establish that
 * this update attempt made no provider changes. The stack can then accept a
 * corrected declaration if the last saved record described a completed action.
 * The original diagnostic tells the caller what prevented the update.
 *
 * @see ../../../refs/effect/packages/effect/src/Data.ts (TaggedError)
 */
export class ResourceUpdateRejected extends Data.TaggedError(
  "ResourceUpdateRejected",
)<{
  readonly cause: ResourceCommandFailure;
}> {
  override get message() {
    return this.cause.message;
  }
}

/**
 * ResourceCommandExecutionFailed reports a provider failure together with the
 * resource command that failed. The provider's typed cause and message remain
 * available for diagnostics and the saved record of the unfinished operation.
 */
export class ResourceCommandExecutionFailed extends Data.TaggedError(
  "ResourceCommandExecutionFailed",
)<{
  readonly command: ResourceCommand;
  readonly cause: ResourceCommandFailure;
}> {
  override get message() {
    return this.cause.message;
  }
}

/**
 * ResourceCommandPolicy executes resource commands through the provider
 * configured by the application. Results distinguish observations, planning
 * decisions, and completed mutations. Provider failures retain their typed
 * cause in ResourceCommandExecutionFailed, and provider registrations must be
 * available in the same application runtime.
 */
export class ResourceCommandPolicy extends Context.Service<
  ResourceCommandPolicy,
  {
    readonly execute: (
      command: ResourceCommand,
    ) => Effect.Effect<ResourceCommandResult, ResourceCommandExecutionFailed>;
  }
>()("nomoss/core/resource/resourceCommandPolicy") {}
