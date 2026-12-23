import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetTaxIdsIdInput,
  GetTaxIdsIdOutput,
} from "@nomoss/stripe-sdk/taxIds";
import {
  GetTaxIdsIdOperation,
  PostTaxIdsInput,
  PostTaxIdsOperation,
  type PostTaxIdsOutput,
} from "@nomoss/stripe-sdk/taxIds";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeTaxIdPropsEntity } from "../resourceInputs/StripeTaxIdPropsEntitySchema.js";
import type { StripeTaxIdProps } from "../resourceInputs/StripeTaxIdPropsSchema.js";
import {
  type StripeTaxIdOutputs,
  StripeTaxIdOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeTaxIdOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeTaxIdOutputs(
  state: Pick<PostTaxIdsOutput, "id">,
): StripeTaxIdOutputs {
  const outputs: StripeTaxIdOutputs = {
    TaxIdId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeTaxIdReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeTaxIdReadInput(
  outputs: StripeTaxIdOutputs,
): GetTaxIdsIdInput {
  const input: GetTaxIdsIdInput = {
    id: outputs.TaxIdId,
  };

  return input;
}

/**
 * The StripeTaxIdResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeTaxIdResourceClient extends Context.Service<StripeTaxIdResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/TaxId/StripeTaxIdResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeTaxId.create")(function* (
        props: StripeTaxIdProps,
      ) {
        const input: PostTaxIdsInput =
          yield* Schema.decodeUnknownEffect(PostTaxIdsInput)(props);
        const created: PostTaxIdsOutput = yield* client.invoke(
          PostTaxIdsOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeTaxId.read")(function* (
        outputs: StripeTaxIdOutputs,
      ) {
        const input: GetTaxIdsIdInput = bindStripeTaxIdReadInput(outputs);
        const observed: GetTaxIdsIdOutput = yield* client.invoke(
          GetTaxIdsIdOperation,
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

export const stripeTaxIdResourceClientLayer = Layer.effect(
  StripeTaxIdResourceClient,
  StripeTaxIdResourceClient.make,
);
/**
 * The StripeTaxIdResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeTaxIdResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("tax-id"),
});

/**
 * The StripeTaxIdResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeTaxIdResource<
  Props = StripeTaxIdPropsEntity,
> extends ResourceDeclaration<
  typeof StripeTaxIdResourceTypeSchema.Type,
  Props
> {
  /**
   * The TaxIdId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TaxIdId() {
    return this.readOutput("TaxIdId", StripeTaxIdOutputsSchema.fields.TaxIdId);
  }
}

/**
 * The createStripeTaxIdDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeTaxIdDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeTaxIdResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeTaxIdResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeTaxIdResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeTaxIdResource(fields);
}
