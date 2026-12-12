import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import { StripeClient } from "@nomoss/stripe-sdk";
import type { StripeTaxLocationPropsEntity } from "../resourceInputs/StripeTaxLocationPropsEntitySchema.js";
import type { StripeTaxLocationProps } from "../resourceInputs/StripeTaxLocationPropsSchema.js";
import {
  type StripeTaxLocationOutputs,
  StripeTaxLocationOutputsSchema,
} from "../resourceOutputs.js";
import type {
  GetTaxLocationsLocationInput,
  GetTaxLocationsLocationOutput,
} from "@nomoss/stripe-sdk/taxLocations";
import {
  GetTaxLocationsLocationOperation,
  PostTaxLocationsInput,
  PostTaxLocationsOperation,
  type PostTaxLocationsOutput,
} from "@nomoss/stripe-sdk/taxLocations";

/**
 * The projectStripeTaxLocationOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeTaxLocationOutputs(
  state: Pick<PostTaxLocationsOutput, "id">,
): StripeTaxLocationOutputs {
  const outputs: StripeTaxLocationOutputs = {
    TaxLocationId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeTaxLocationReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeTaxLocationReadInput(
  outputs: StripeTaxLocationOutputs,
): GetTaxLocationsLocationInput {
  const input: GetTaxLocationsLocationInput = {
    location: outputs.TaxLocationId,
  };

  return input;
}

/**
 * The StripeTaxLocationResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeTaxLocationResourceClient extends Context.Service<StripeTaxLocationResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/TaxLocation/StripeTaxLocationResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeTaxLocation.create")(function* (
        props: StripeTaxLocationProps,
      ) {
        const input: PostTaxLocationsInput = yield* Schema.decodeUnknownEffect(
          PostTaxLocationsInput,
        )(props);
        const created: PostTaxLocationsOutput = yield* client.invoke(
          PostTaxLocationsOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeTaxLocation.read")(function* (
        outputs: StripeTaxLocationOutputs,
      ) {
        const input: GetTaxLocationsLocationInput =
          bindStripeTaxLocationReadInput(outputs);
        const observed: GetTaxLocationsLocationOutput = yield* client.invoke(
          GetTaxLocationsLocationOperation,
          input,
        );
        return observed;
      });

      return {
        create,
        read,
      };
    }),
  },
) {}

export const stripeTaxLocationResourceClientLayer = Layer.effect(
  StripeTaxLocationResourceClient,
  StripeTaxLocationResourceClient.make,
);
/**
 * The StripeTaxLocationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeTaxLocationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("tax-location"),
});

/**
 * The StripeTaxLocationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeTaxLocationResource<
  Props = StripeTaxLocationPropsEntity,
> extends ResourceDeclaration<
  typeof StripeTaxLocationResourceTypeSchema.Type,
  Props
> {
  /**
   * The TaxLocationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TaxLocationId() {
    return this.readOutput(
      "TaxLocationId",
      StripeTaxLocationOutputsSchema.fields.TaxLocationId,
    );
  }
}

/**
 * The createStripeTaxLocationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeTaxLocationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeTaxLocationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeTaxLocationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeTaxLocationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeTaxLocationResource(fields);
}
