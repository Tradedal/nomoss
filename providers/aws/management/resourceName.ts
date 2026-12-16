import { Effect, Option, Schema, String as Str } from "effect";
import { Digest } from "effect/crypto";
import {
  type ResourceNode,
  resourceGeneration,
} from "nomoss/core/resource/model";
import { ResourceCommandStackName } from "nomoss/core/resource/resourceCommandPolicy";

const seed = Schema.fromJsonString(
  Schema.Tuple([Schema.String, Schema.String, Schema.Int]),
);

/**
 * A resource with an optional name needs the same generated name when a stack
 * resumes an interrupted creation. A different generation can create its
 * replacement before the stack removes the original.
 *
 * @see ../../../src/core/resource/model.ts (resourceGeneration)
 * @see ../../../refs/effect/packages/effect/src/crypto/Digest.ts (digestHex)
 */
export const makeAwsResourceName = Effect.map(Digest.Digest, (digest) =>
  Effect.fn("AwsResourceName.generate")(function* (node: ResourceNode) {
    const stack = yield* ResourceCommandStackName.pipe(
      Effect.flatMap(Effect.fromOption),
    );
    const input = yield* Schema.encodeEffect(seed)([
      stack,
      node.key.logicalId,
      resourceGeneration(node),
    ]);
    const hash = yield* digest.digestHex(
      Digest.sha256,
      new TextEncoder().encode(input),
    );

    return `nomoss-${Str.takeLeft(48)(hash)}`;
  }),
);

/**
 * A declared name takes precedence. Only unnamed resources need the stack
 * context and generation that determine a repeatable name during recovery.
 *
 * @see ../../../refs/effect/packages/effect/src/Option.ts (match)
 */
export const resolveAwsResourceName = (
  generate: Effect.Success<typeof makeAwsResourceName>,
  node: ResourceNode,
  declared: string | undefined,
) =>
  Option.match(Option.fromUndefinedOr(declared), {
    onNone: () => generate(node),
    onSome: Effect.succeed,
  });
