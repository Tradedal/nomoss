import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetInvoicesInvoiceInput,
  GetInvoicesInvoiceOutput,
} from "@nomoss/stripe-sdk/invoices";
import {
  GetInvoicesInvoiceOperation,
  PostInvoicesInput,
  PostInvoicesInvoiceInput,
  PostInvoicesInvoiceOperation,
  type PostInvoicesInvoiceOutput,
  PostInvoicesOperation,
  type PostInvoicesOutput,
} from "@nomoss/stripe-sdk/invoices";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeInvoicePropsEntity } from "../resourceInputs/StripeInvoicePropsEntitySchema.js";
import type { StripeInvoiceProps } from "../resourceInputs/StripeInvoicePropsSchema.js";
import {
  type StripeInvoiceOutputs,
  StripeInvoiceOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeInvoiceOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeInvoiceOutputs(
  state: Pick<PostInvoicesOutput, "id">,
): StripeInvoiceOutputs {
  const outputs: StripeInvoiceOutputs = {
    InvoiceId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeInvoiceReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeInvoiceReadInput(
  outputs: StripeInvoiceOutputs,
): GetInvoicesInvoiceInput {
  const input: GetInvoicesInvoiceInput = {
    invoice: outputs.InvoiceId,
  };

  return input;
}

/**
 * The StripeInvoiceResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeInvoiceResourceClient extends Context.Service<StripeInvoiceResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/Invoice/StripeInvoiceResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeInvoice.create")(function* (
        props: StripeInvoiceProps,
      ) {
        const input: PostInvoicesInput =
          yield* Schema.decodeUnknownEffect(PostInvoicesInput)(props);
        const created: PostInvoicesOutput = yield* client.invoke(
          PostInvoicesOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeInvoice.read")(function* (
        outputs: StripeInvoiceOutputs,
      ) {
        const input: GetInvoicesInvoiceInput =
          bindStripeInvoiceReadInput(outputs);
        const observed: GetInvoicesInvoiceOutput = yield* client.invoke(
          GetInvoicesInvoiceOperation,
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
      const update = Effect.fn("StripeInvoice.update")(function* (
        outputs: StripeInvoiceOutputs,
        changes: Omit<PostInvoicesInvoiceInput, "invoice">,
      ) {
        const input: PostInvoicesInvoiceInput = yield* Schema.decodeEffect(
          PostInvoicesInvoiceInput,
        )({
          ...changes,
          invoice: outputs.InvoiceId,
        });
        const changed: PostInvoicesInvoiceOutput = yield* client.invoke(
          PostInvoicesInvoiceOperation,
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

export const stripeInvoiceResourceClientLayer = Layer.effect(
  StripeInvoiceResourceClient,
  StripeInvoiceResourceClient.make,
);
/**
 * The StripeInvoiceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeInvoiceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("invoice"),
});

/**
 * The StripeInvoiceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeInvoiceResource<
  Props = StripeInvoicePropsEntity,
> extends ResourceDeclaration<
  typeof StripeInvoiceResourceTypeSchema.Type,
  Props
> {
  /**
   * The InvoiceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InvoiceId() {
    return this.readOutput(
      "InvoiceId",
      StripeInvoiceOutputsSchema.fields.InvoiceId,
    );
  }
}

/**
 * The createStripeInvoiceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeInvoiceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeInvoiceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeInvoiceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeInvoiceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeInvoiceResource(fields);
}
