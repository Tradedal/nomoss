import { Service } from "effect/Context";
import { cached, gen, type Success } from "effect/Effect";
import {
  type Codec,
  type Decoder,
  Record,
  String as StringSchema,
  Unknown,
} from "effect/Schema";
import { makeAwsAdaptiveRateLimiter } from "./awsAdaptiveRateLimiter.js";
import type { makeAwsClient } from "./awsClientLayer.js";
import type {
  AwsJsonEventStreamOperation,
  AwsOperation,
  AwsRestXmlStreamOperation,
} from "./awsClientModel.js";

/**
 * Generated calls depend on the same service key in every runtime. The
 * application chooses the Layer that provides signing, retry, and transport
 * behavior for those calls.
 *
 * @see ../../../../refs/effect/packages/effect/src/Context.ts (Service)
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (effect)
 */
export class AwsClient extends Service<
  AwsClient,
  Success<typeof makeAwsClient>
>()("@nomoss/aws-sdk-core/awsClientService/AwsClient") {}

/**
 * The bindAwsClient effect gives each generated client its own rate
 * limit. All operations on that client share the first adaptive call's
 * bucket even when other clients use the same transport Layer.
 *
 * @see ../../../../refs/effect/packages/effect/src/Effect.ts (cached)
 */
export const bindAwsClient = gen(function* () {
  const { forOperation, prepareInput } = yield* AwsClient;
  const limiter = yield* cached(makeAwsAdaptiveRateLimiter);

  const client: AwsClient["Service"] = {
    prepareInput,
    forOperation: (service, operation, input) =>
      forOperation(service, operation, input, limiter),
  };

  return client;
});

/**
 * The Operation type lets a generated binding infer its argument and return
 * value from the same schemas used to execute the request.
 */
export type Operation<I, O> = Exclude<
  AwsOperation,
  AwsRestXmlStreamOperation | AwsJsonEventStreamOperation
> & {
  readonly input: Codec<I, unknown>;
  readonly output: Decoder<O>;
};

/**
 * The RequestInput schema requires named fields so the client can look up
 * a host label or supply a missing request token. The generated schemas
 * remain responsible for validating the individual field values.
 */
export const AwsRequestInput = /* @__PURE__ */ Record(StringSchema, Unknown);
