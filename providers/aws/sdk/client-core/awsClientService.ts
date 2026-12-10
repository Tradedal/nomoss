import { Service } from "effect/Context";
import type { Success } from "effect/Effect";
import {
  type Codec,
  type Decoder,
  Record,
  String as StringSchema,
  Unknown,
} from "effect/Schema";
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
>()("@nomoss/aws/sdk/client-core/awsClientService/AwsClient") {}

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
