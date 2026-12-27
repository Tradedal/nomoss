import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Data, Effect, Equal, Option, Schema, Struct } from "effect";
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
import { containsSettings } from "./resourceRequest.js";

class ResourceAlreadyExists extends Data.TaggedError("ResourceAlreadyExists")<{
  readonly logicalId: string;
}> {
  override get message() {
    return `AWS already has a resource matching "${this.logicalId}". Creation would overwrite it.`;
  }
}

/**
 * The awsUpsert helper lets a policy use one AWS operation for both creation
 * and updates. Creation fails if the lookup finds an existing resource.
 * Updates and deletions require the live identity to match the saved one.
 *
 * The request decoder rejects extra fields in the input that prepare returns.
 * The policy must handle settings that AWS changes through separate calls
 * and decide how to clear values that AWS retains when a request omits them.
 * The same comparison checks the result of a write and detects later drift.
 *
 * @see ../../../src/core/resource/resourceLifecycle.ts (direct)
 * @see ../../../refs/effect/packages/effect/src/SchemaAST.ts (ParseOptions.onExcessProperty)
 * @see ../../../refs/aws-api-models/models/application-auto-scaling/service/2016-02-06/application-auto-scaling-2016-02-06.json (RegisterScalableTarget and PutScalingPolicy)
 */
export const awsUpsert = Effect.fnUntraced(function* <
  Props extends Schema.JsonObject,
  Request extends Schema.JsonObject,
  Key extends Schema.JsonObject,
  Identity extends Schema.JsonObject,
  Receipt extends Schema.JsonObject,
  Reply extends Receipt,
>(binding: {
  readonly declaration: Schema.Schema<Props>;
  readonly request: Schema.Decoder<Request>;
  readonly key: Schema.Decoder<Key>;
  readonly identity: Schema.Schema<Identity>;
  readonly prepare: (
    props: Props,
    previous: Props | undefined,
  ) => Effect.Effect<
    {
      readonly input: Schema.JsonObject;
      readonly configure?: (
        observed: Reply,
      ) => Effect.Effect<unknown, ResourceCommandFailure>;
      readonly matches?: (expected: Request, observed: Reply) => boolean;
    },
    ResourceCommandFailure
  >;
  readonly read: (
    key: Key,
  ) => Effect.Effect<Option.Option<Reply>, ResourceCommandFailure>;
  readonly outputs: (
    key: Key,
    result: Receipt,
  ) => Effect.Effect<Identity, ResourceCommandFailure>;
  readonly write: (
    request: Request,
  ) => Effect.Effect<Receipt, ResourceCommandFailure>;
  readonly remove: (
    key: Key,
    observed: Reply,
    props: Props,
  ) => Effect.Effect<unknown, ResourceCommandFailure>;
}) {
  const model = yield* ResourceModel;
  const resources = yield* ResourceLifecycle;

  const declared = (node: ResourceNode) =>
    model.decodeProps(node, binding.declaration);
  const decode = Schema.decodeUnknownEffect(binding.request, {
    onExcessProperty: "error",
  });
  const keyOf = Schema.decodeUnknownEffect(binding.key);

  const prepare = Effect.fnUntraced(function* (
    node: ResourceNode,
    update: Option.Option<ResourceUpdate>,
  ) {
    const props = yield* declared(node);
    const previous = yield* update.pipe(
      Option.map(({ current }) => declared(current)),
      Effect.transposeOption,
    );

    const {
      input,
      configure = () => Effect.void,
      matches = containsSettings,
    } = yield* binding.prepare(props, Option.getOrUndefined(previous));
    const request = yield* decode(input);
    const key = yield* keyOf(request);

    return {
      props,
      key,
      request,
      configure,
      matches,
      logicalId: node.key.logicalId,
    };
  });

  type Observation = Identity & {
    readonly live?: {
      readonly key: Key;
      readonly reply: Reply;
      readonly props: Props;
    };
  };

  const lookup = Effect.fnUntraced(function* (_: Identity, node: ResourceNode) {
    const { key, props } = yield* prepare(node, Option.none());
    const result = yield* binding.read(key);

    return yield* result.pipe(
      Option.map((reply) =>
        binding.outputs(key, reply).pipe(
          Effect.map(
            (outputs): Observation => ({
              ...outputs,
              live: { key, reply, props },
            }),
          ),
        ),
      ),
      Effect.transposeOption,
    );
  });

  const persisted = (seen: Observation) => Struct.omit(seen, ["live"]);
  const lifecycle = resources.forResource(
    {
      identity: binding.identity,
      lookup,
      projectOutputs: persisted,
      ownership: {
        matches: (saved, observed) => Equal.equals(saved, persisted(observed)),
        onMismatch: () =>
          new ResourceIdentityMismatch({
            property: "AWS resource identity",
            expected: "saved",
            actual: null,
          }),
      },
    },
    "3 minutes",
  );

  return lifecycle.direct({
    checkpoint: binding.identity,
    prepare,
    verifyRead: true,
    definitiveRejection: (cause) =>
      cause instanceof ResourceAlreadyExists ||
      AwsServiceError.hasCode("ValidationException")(cause),
    create: ({ request, key, logicalId }) =>
      binding.read(key).pipe(
        Effect.filterOrFail(
          Option.isNone,
          () => new ResourceAlreadyExists({ logicalId }),
        ),
        Effect.andThen(() => binding.write(request)),
        Effect.flatMap((receipt) => binding.outputs(key, receipt)),
      ),
    configureAfterCreate: ({ configure }, seen) =>
      Effect.fromNullishOr(seen.live).pipe(
        Effect.flatMap(({ reply }) => configure(reply)),
      ),
    update: Effect.fnUntraced(function* ({ request, configure }, seen) {
      const { reply } = yield* Effect.fromNullishOr(seen.live);
      yield* binding.write(request);
      yield* configure(reply);
    }),
    matches: ({ request, matches }, { live }) =>
      live !== undefined && matches(request, live.reply),
    destroy: (_, seen) =>
      Effect.fromNullishOr(seen.live).pipe(
        Effect.flatMap(({ key, reply, props }) =>
          binding.remove(key, reply, props),
        ),
      ),
  });
});
