import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import { StripeClient } from "@nomoss/stripe-sdk";
import type { StripeTerminalReaderPropsEntity } from "../resourceInputs/StripeTerminalReaderPropsEntitySchema.js";
import type { StripeTerminalReaderProps } from "../resourceInputs/StripeTerminalReaderPropsSchema.js";
import {
  type StripeTerminalReaderOutputs,
  StripeTerminalReaderOutputsSchema,
} from "../resourceOutputs.js";
import type {
  GetTerminalReadersReaderInput,
  GetTerminalReadersReaderOutput,
} from "@nomoss/stripe-sdk/terminalReaders";
import {
  GetTerminalReadersReaderOperation,
  PostTerminalReadersInput,
  PostTerminalReadersOperation,
  type PostTerminalReadersOutput,
  PostTerminalReadersReaderInput,
  PostTerminalReadersReaderOperation,
  type PostTerminalReadersReaderOutput,
} from "@nomoss/stripe-sdk/terminalReaders";

/**
 * The projectStripeTerminalReaderOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeTerminalReaderOutputs(
  state: Pick<PostTerminalReadersOutput, "id">,
): StripeTerminalReaderOutputs {
  const outputs: StripeTerminalReaderOutputs = {
    TerminalReaderId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeTerminalReaderReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeTerminalReaderReadInput(
  outputs: StripeTerminalReaderOutputs,
): GetTerminalReadersReaderInput {
  const input: GetTerminalReadersReaderInput = {
    reader: outputs.TerminalReaderId,
  };

  return input;
}

/**
 * The StripeTerminalReaderResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeTerminalReaderResourceClient extends Context.Service<StripeTerminalReaderResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/TerminalReader/StripeTerminalReaderResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeTerminalReader.create")(function* (
        props: StripeTerminalReaderProps,
      ) {
        const input: PostTerminalReadersInput =
          yield* Schema.decodeUnknownEffect(PostTerminalReadersInput)(props);
        const created: PostTerminalReadersOutput = yield* client.invoke(
          PostTerminalReadersOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeTerminalReader.read")(function* (
        outputs: StripeTerminalReaderOutputs,
      ) {
        const input: GetTerminalReadersReaderInput =
          bindStripeTerminalReaderReadInput(outputs);
        const observed: GetTerminalReadersReaderOutput = yield* client.invoke(
          GetTerminalReadersReaderOperation,
          input,
        );
        return observed;
      });

      /**
       * The update service method identifies the object through saved outputs.
       * Changes follow the selected update operation's input contract. Identity
       * comes from saved outputs and takes precedence over supplied changes.
       * The result is the decoded provider response; validation and API failures propagate.
       */
      const update = Effect.fn("StripeTerminalReader.update")(function* (
        outputs: StripeTerminalReaderOutputs,
        changes: Omit<PostTerminalReadersReaderInput, "reader">,
      ) {
        const input: PostTerminalReadersReaderInput =
          yield* Schema.decodeEffect(PostTerminalReadersReaderInput)({
            ...changes,
            reader: outputs.TerminalReaderId,
          });
        const changed: PostTerminalReadersReaderOutput = yield* client.invoke(
          PostTerminalReadersReaderOperation,
          input,
        );
        return changed;
      });

      return {
        create,
        read,
        update,
      };
    }),
  },
) {}

export const stripeTerminalReaderResourceClientLayer = Layer.effect(
  StripeTerminalReaderResourceClient,
  StripeTerminalReaderResourceClient.make,
);
/**
 * The StripeTerminalReaderResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeTerminalReaderResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("terminal-reader"),
});

/**
 * The StripeTerminalReaderResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeTerminalReaderResource<
  Props = StripeTerminalReaderPropsEntity,
> extends ResourceDeclaration<
  typeof StripeTerminalReaderResourceTypeSchema.Type,
  Props
> {
  /**
   * The TerminalReaderId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TerminalReaderId() {
    return this.readOutput(
      "TerminalReaderId",
      StripeTerminalReaderOutputsSchema.fields.TerminalReaderId,
    );
  }
}

/**
 * The createStripeTerminalReaderDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeTerminalReaderDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeTerminalReaderResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeTerminalReaderResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeTerminalReaderResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeTerminalReaderResource(fields);
}
