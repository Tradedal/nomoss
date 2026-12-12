import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetInvoiceitemsInvoiceitemInput,
  GetInvoiceitemsInvoiceitemOutput,
} from "@nomoss/stripe-sdk/invoiceitems";
import {
  GetInvoiceitemsInvoiceitemOperation,
  PostInvoiceitemsInput,
  PostInvoiceitemsInvoiceitemInput,
  PostInvoiceitemsInvoiceitemOperation,
  type PostInvoiceitemsInvoiceitemOutput,
  PostInvoiceitemsOperation,
  type PostInvoiceitemsOutput,
} from "@nomoss/stripe-sdk/invoiceitems";
import type { StripeInvoiceitemPropsEntity } from "../resourceInputs/StripeInvoiceitemPropsEntitySchema.js";
import type { StripeInvoiceitemProps } from "../resourceInputs/StripeInvoiceitemPropsSchema.js";
import {
  type StripeInvoiceitemOutputs,
  StripeInvoiceitemOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeInvoiceitemOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeInvoiceitemOutputs(
  state: Pick<PostInvoiceitemsOutput, "id">,
): StripeInvoiceitemOutputs {
  const outputs: StripeInvoiceitemOutputs = {
    InvoiceitemId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeInvoiceitemReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeInvoiceitemReadInput(
  outputs: StripeInvoiceitemOutputs,
): GetInvoiceitemsInvoiceitemInput {
  const input: GetInvoiceitemsInvoiceitemInput = {
    invoiceitem: outputs.InvoiceitemId,
  };

  return input;
}

/**
 * The StripeInvoiceitemResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeInvoiceitemResourceClient extends Context.Service<StripeInvoiceitemResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/Invoiceitem/StripeInvoiceitemResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeInvoiceitem.create")(function* (
        props: StripeInvoiceitemProps,
      ) {
        const input: PostInvoiceitemsInput = yield* Schema.decodeUnknownEffect(
          PostInvoiceitemsInput,
        )(props);
        const created: PostInvoiceitemsOutput = yield* client.invoke(
          PostInvoiceitemsOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeInvoiceitem.read")(function* (
        outputs: StripeInvoiceitemOutputs,
      ) {
        const input: GetInvoiceitemsInvoiceitemInput =
          bindStripeInvoiceitemReadInput(outputs);
        const observed: GetInvoiceitemsInvoiceitemOutput = yield* client.invoke(
          GetInvoiceitemsInvoiceitemOperation,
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
      const update = Effect.fn("StripeInvoiceitem.update")(function* (
        outputs: StripeInvoiceitemOutputs,
        changes: Omit<PostInvoiceitemsInvoiceitemInput, "invoiceitem">,
      ) {
        const input: PostInvoiceitemsInvoiceitemInput =
          yield* Schema.decodeEffect(PostInvoiceitemsInvoiceitemInput)({
            ...changes,
            invoiceitem: outputs.InvoiceitemId,
          });
        const changed: PostInvoiceitemsInvoiceitemOutput = yield* client.invoke(
          PostInvoiceitemsInvoiceitemOperation,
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

export const stripeInvoiceitemResourceClientLayer = Layer.effect(
  StripeInvoiceitemResourceClient,
  StripeInvoiceitemResourceClient.make,
);
/**
 * The StripeInvoiceitemResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeInvoiceitemResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("invoiceitem"),
});

/**
 * The StripeInvoiceitemResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeInvoiceitemResource<
  Props = StripeInvoiceitemPropsEntity,
> extends ResourceDeclaration<
  typeof StripeInvoiceitemResourceTypeSchema.Type,
  Props
> {
  /**
   * The InvoiceitemId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InvoiceitemId() {
    return this.readOutput(
      "InvoiceitemId",
      StripeInvoiceitemOutputsSchema.fields.InvoiceitemId,
    );
  }
}

/**
 * The createStripeInvoiceitemDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeInvoiceitemDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeInvoiceitemResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeInvoiceitemResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeInvoiceitemResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeInvoiceitemResource(fields);
}
