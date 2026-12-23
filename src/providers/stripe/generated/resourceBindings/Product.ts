import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetProductsIdInput,
  GetProductsIdOutput,
} from "@nomoss/stripe-sdk/products";
import {
  GetProductsIdOperation,
  PostProductsIdInput,
  PostProductsIdOperation,
  type PostProductsIdOutput,
  PostProductsInput,
  PostProductsOperation,
  type PostProductsOutput,
} from "@nomoss/stripe-sdk/products";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeProductPropsEntity } from "../resourceInputs/StripeProductPropsEntitySchema.js";
import type { StripeProductProps } from "../resourceInputs/StripeProductPropsSchema.js";
import {
  type StripeProductOutputs,
  StripeProductOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeProductOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeProductOutputs(
  state: Pick<PostProductsOutput, "id">,
): StripeProductOutputs {
  const outputs: StripeProductOutputs = {
    ProductId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeProductReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeProductReadInput(
  outputs: StripeProductOutputs,
): GetProductsIdInput {
  const input: GetProductsIdInput = {
    id: outputs.ProductId,
  };

  return input;
}

/**
 * The StripeProductResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeProductResourceClient extends Context.Service<StripeProductResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/Product/StripeProductResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeProduct.create")(function* (
        props: StripeProductProps,
      ) {
        const input: PostProductsInput =
          yield* Schema.decodeUnknownEffect(PostProductsInput)(props);
        const created: PostProductsOutput = yield* client.invoke(
          PostProductsOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeProduct.read")(function* (
        outputs: StripeProductOutputs,
      ) {
        const input: GetProductsIdInput = bindStripeProductReadInput(outputs);
        const observed: GetProductsIdOutput = yield* client.invoke(
          GetProductsIdOperation,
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
      const update = Effect.fn("StripeProduct.update")(function* (
        outputs: StripeProductOutputs,
        changes: Omit<PostProductsIdInput, "id">,
      ) {
        const input: PostProductsIdInput = yield* Schema.decodeEffect(
          PostProductsIdInput,
        )({
          ...changes,
          id: outputs.ProductId,
        });
        const changed: PostProductsIdOutput = yield* client.invoke(
          PostProductsIdOperation,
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

export const stripeProductResourceClientLayer = Layer.effect(
  StripeProductResourceClient,
  StripeProductResourceClient.make,
);
/**
 * The StripeProductResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeProductResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("product"),
});

/**
 * The StripeProductResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeProductResource<
  Props = StripeProductPropsEntity,
> extends ResourceDeclaration<
  typeof StripeProductResourceTypeSchema.Type,
  Props
> {
  /**
   * The ProductId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProductId() {
    return this.readOutput(
      "ProductId",
      StripeProductOutputsSchema.fields.ProductId,
    );
  }
}

/**
 * The createStripeProductDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeProductDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeProductResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeProductResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeProductResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeProductResource(fields);
}
