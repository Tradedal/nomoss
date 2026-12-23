import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetIssuingCardholdersCardholderInput,
  GetIssuingCardholdersCardholderOutput,
} from "@nomoss/stripe-sdk/issuingCardholders";
import {
  GetIssuingCardholdersCardholderOperation,
  PostIssuingCardholdersCardholderInput,
  PostIssuingCardholdersCardholderOperation,
  type PostIssuingCardholdersCardholderOutput,
  PostIssuingCardholdersInput,
  PostIssuingCardholdersOperation,
  type PostIssuingCardholdersOutput,
} from "@nomoss/stripe-sdk/issuingCardholders";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeIssuingCardholderPropsEntity } from "../resourceInputs/StripeIssuingCardholderPropsEntitySchema.js";
import type { StripeIssuingCardholderProps } from "../resourceInputs/StripeIssuingCardholderPropsSchema.js";
import {
  type StripeIssuingCardholderOutputs,
  StripeIssuingCardholderOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeIssuingCardholderOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeIssuingCardholderOutputs(
  state: Pick<PostIssuingCardholdersOutput, "id">,
): StripeIssuingCardholderOutputs {
  const outputs: StripeIssuingCardholderOutputs = {
    IssuingCardholderId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeIssuingCardholderReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeIssuingCardholderReadInput(
  outputs: StripeIssuingCardholderOutputs,
): GetIssuingCardholdersCardholderInput {
  const input: GetIssuingCardholdersCardholderInput = {
    cardholder: outputs.IssuingCardholderId,
  };

  return input;
}

/**
 * The StripeIssuingCardholderResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeIssuingCardholderResourceClient extends Context.Service<StripeIssuingCardholderResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/IssuingCardholder/StripeIssuingCardholderResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeIssuingCardholder.create")(function* (
        props: StripeIssuingCardholderProps,
      ) {
        const input: PostIssuingCardholdersInput =
          yield* Schema.decodeUnknownEffect(PostIssuingCardholdersInput)(props);
        const created: PostIssuingCardholdersOutput = yield* client.invoke(
          PostIssuingCardholdersOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeIssuingCardholder.read")(function* (
        outputs: StripeIssuingCardholderOutputs,
      ) {
        const input: GetIssuingCardholdersCardholderInput =
          bindStripeIssuingCardholderReadInput(outputs);
        const observed: GetIssuingCardholdersCardholderOutput =
          yield* client.invoke(GetIssuingCardholdersCardholderOperation, input);
        return observed;
      });

      /**
       * The update service method identifies the object through saved outputs.
       * Changes follow the selected update operation's input contract. Identity
       * comes from saved outputs and takes precedence over supplied changes.
       * The result is the decoded provider response; validation and API failures propagate.
       */
      const update = Effect.fn("StripeIssuingCardholder.update")(function* (
        outputs: StripeIssuingCardholderOutputs,
        changes: Omit<PostIssuingCardholdersCardholderInput, "cardholder">,
      ) {
        const input: PostIssuingCardholdersCardholderInput =
          yield* Schema.decodeEffect(PostIssuingCardholdersCardholderInput)({
            ...changes,
            cardholder: outputs.IssuingCardholderId,
          });
        const changed: PostIssuingCardholdersCardholderOutput =
          yield* client.invoke(
            PostIssuingCardholdersCardholderOperation,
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

export const stripeIssuingCardholderResourceClientLayer = Layer.effect(
  StripeIssuingCardholderResourceClient,
  StripeIssuingCardholderResourceClient.make,
);
/**
 * The StripeIssuingCardholderResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeIssuingCardholderResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("issuing-cardholder"),
});

/**
 * The StripeIssuingCardholderResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeIssuingCardholderResource<
  Props = StripeIssuingCardholderPropsEntity,
> extends ResourceDeclaration<
  typeof StripeIssuingCardholderResourceTypeSchema.Type,
  Props
> {
  /**
   * The IssuingCardholderId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IssuingCardholderId() {
    return this.readOutput(
      "IssuingCardholderId",
      StripeIssuingCardholderOutputsSchema.fields.IssuingCardholderId,
    );
  }
}

/**
 * The createStripeIssuingCardholderDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeIssuingCardholderDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeIssuingCardholderResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeIssuingCardholderResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeIssuingCardholderResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeIssuingCardholderResource(fields);
}
