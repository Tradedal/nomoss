import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import { StripeClient } from "@nomoss/stripe-sdk";
import type { StripeTaxRegistrationPropsEntity } from "../resourceInputs/StripeTaxRegistrationPropsEntitySchema.js";
import type { StripeTaxRegistrationProps } from "../resourceInputs/StripeTaxRegistrationPropsSchema.js";
import {
  type StripeTaxRegistrationOutputs,
  StripeTaxRegistrationOutputsSchema,
} from "../resourceOutputs.js";
import type {
  GetTaxRegistrationsIdInput,
  GetTaxRegistrationsIdOutput,
} from "@nomoss/stripe-sdk/taxRegistrations";
import {
  GetTaxRegistrationsIdOperation,
  PostTaxRegistrationsIdInput,
  PostTaxRegistrationsIdOperation,
  type PostTaxRegistrationsIdOutput,
  PostTaxRegistrationsInput,
  PostTaxRegistrationsOperation,
  type PostTaxRegistrationsOutput,
} from "@nomoss/stripe-sdk/taxRegistrations";

/**
 * The projectStripeTaxRegistrationOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeTaxRegistrationOutputs(
  state: Pick<PostTaxRegistrationsOutput, "id">,
): StripeTaxRegistrationOutputs {
  const outputs: StripeTaxRegistrationOutputs = {
    TaxRegistrationId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeTaxRegistrationReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeTaxRegistrationReadInput(
  outputs: StripeTaxRegistrationOutputs,
): GetTaxRegistrationsIdInput {
  const input: GetTaxRegistrationsIdInput = {
    id: outputs.TaxRegistrationId,
  };

  return input;
}

/**
 * The StripeTaxRegistrationResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeTaxRegistrationResourceClient extends Context.Service<StripeTaxRegistrationResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/TaxRegistration/StripeTaxRegistrationResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeTaxRegistration.create")(function* (
        props: StripeTaxRegistrationProps,
      ) {
        const input: PostTaxRegistrationsInput =
          yield* Schema.decodeUnknownEffect(PostTaxRegistrationsInput)(props);
        const created: PostTaxRegistrationsOutput = yield* client.invoke(
          PostTaxRegistrationsOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeTaxRegistration.read")(function* (
        outputs: StripeTaxRegistrationOutputs,
      ) {
        const input: GetTaxRegistrationsIdInput =
          bindStripeTaxRegistrationReadInput(outputs);
        const observed: GetTaxRegistrationsIdOutput = yield* client.invoke(
          GetTaxRegistrationsIdOperation,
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
      const update = Effect.fn("StripeTaxRegistration.update")(function* (
        outputs: StripeTaxRegistrationOutputs,
        changes: Omit<PostTaxRegistrationsIdInput, "id">,
      ) {
        const input: PostTaxRegistrationsIdInput = yield* Schema.decodeEffect(
          PostTaxRegistrationsIdInput,
        )({
          ...changes,
          id: outputs.TaxRegistrationId,
        });
        const changed: PostTaxRegistrationsIdOutput = yield* client.invoke(
          PostTaxRegistrationsIdOperation,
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

export const stripeTaxRegistrationResourceClientLayer = Layer.effect(
  StripeTaxRegistrationResourceClient,
  StripeTaxRegistrationResourceClient.make,
);
/**
 * The StripeTaxRegistrationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeTaxRegistrationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("tax-registration"),
});

/**
 * The StripeTaxRegistrationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeTaxRegistrationResource<
  Props = StripeTaxRegistrationPropsEntity,
> extends ResourceDeclaration<
  typeof StripeTaxRegistrationResourceTypeSchema.Type,
  Props
> {
  /**
   * The TaxRegistrationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TaxRegistrationId() {
    return this.readOutput(
      "TaxRegistrationId",
      StripeTaxRegistrationOutputsSchema.fields.TaxRegistrationId,
    );
  }
}

/**
 * The createStripeTaxRegistrationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeTaxRegistrationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeTaxRegistrationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeTaxRegistrationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeTaxRegistrationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeTaxRegistrationResource(fields);
}
