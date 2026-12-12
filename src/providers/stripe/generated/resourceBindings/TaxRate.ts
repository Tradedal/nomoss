import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import { StripeClient } from "@nomoss/stripe-sdk";
import type { StripeTaxRatePropsEntity } from "../resourceInputs/StripeTaxRatePropsEntitySchema.js";
import type { StripeTaxRateProps } from "../resourceInputs/StripeTaxRatePropsSchema.js";
import {
  type StripeTaxRateOutputs,
  StripeTaxRateOutputsSchema,
} from "../resourceOutputs.js";
import type {
  GetTaxRatesTaxRateInput,
  GetTaxRatesTaxRateOutput,
} from "@nomoss/stripe-sdk/taxRates";
import {
  GetTaxRatesTaxRateOperation,
  PostTaxRatesInput,
  PostTaxRatesOperation,
  type PostTaxRatesOutput,
  PostTaxRatesTaxRateInput,
  PostTaxRatesTaxRateOperation,
  type PostTaxRatesTaxRateOutput,
} from "@nomoss/stripe-sdk/taxRates";

/**
 * The projectStripeTaxRateOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeTaxRateOutputs(
  state: Pick<PostTaxRatesOutput, "id">,
): StripeTaxRateOutputs {
  const outputs: StripeTaxRateOutputs = {
    TaxRateId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeTaxRateReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeTaxRateReadInput(
  outputs: StripeTaxRateOutputs,
): GetTaxRatesTaxRateInput {
  const input: GetTaxRatesTaxRateInput = {
    tax_rate: outputs.TaxRateId,
  };

  return input;
}

/**
 * The StripeTaxRateResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeTaxRateResourceClient extends Context.Service<StripeTaxRateResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/TaxRate/StripeTaxRateResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeTaxRate.create")(function* (
        props: StripeTaxRateProps,
      ) {
        const input: PostTaxRatesInput =
          yield* Schema.decodeUnknownEffect(PostTaxRatesInput)(props);
        const created: PostTaxRatesOutput = yield* client.invoke(
          PostTaxRatesOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeTaxRate.read")(function* (
        outputs: StripeTaxRateOutputs,
      ) {
        const input: GetTaxRatesTaxRateInput =
          bindStripeTaxRateReadInput(outputs);
        const observed: GetTaxRatesTaxRateOutput = yield* client.invoke(
          GetTaxRatesTaxRateOperation,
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
      const update = Effect.fn("StripeTaxRate.update")(function* (
        outputs: StripeTaxRateOutputs,
        changes: Omit<PostTaxRatesTaxRateInput, "tax_rate">,
      ) {
        const input: PostTaxRatesTaxRateInput = yield* Schema.decodeEffect(
          PostTaxRatesTaxRateInput,
        )({
          ...changes,
          tax_rate: outputs.TaxRateId,
        });
        const changed: PostTaxRatesTaxRateOutput = yield* client.invoke(
          PostTaxRatesTaxRateOperation,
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

export const stripeTaxRateResourceClientLayer = Layer.effect(
  StripeTaxRateResourceClient,
  StripeTaxRateResourceClient.make,
);
/**
 * The StripeTaxRateResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeTaxRateResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("tax-rate"),
});

/**
 * The StripeTaxRateResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeTaxRateResource<
  Props = StripeTaxRatePropsEntity,
> extends ResourceDeclaration<
  typeof StripeTaxRateResourceTypeSchema.Type,
  Props
> {
  /**
   * The TaxRateId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TaxRateId() {
    return this.readOutput(
      "TaxRateId",
      StripeTaxRateOutputsSchema.fields.TaxRateId,
    );
  }
}

/**
 * The createStripeTaxRateDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeTaxRateDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeTaxRateResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeTaxRateResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeTaxRateResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeTaxRateResource(fields);
}
