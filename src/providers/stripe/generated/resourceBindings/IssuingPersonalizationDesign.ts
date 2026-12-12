import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetIssuingPersonalizationDesignsPersonalizationDesignInput,
  GetIssuingPersonalizationDesignsPersonalizationDesignOutput,
} from "@nomoss/stripe-sdk/issuingPersonalizationDesigns";
import {
  GetIssuingPersonalizationDesignsPersonalizationDesignOperation,
  PostIssuingPersonalizationDesignsInput,
  PostIssuingPersonalizationDesignsOperation,
  type PostIssuingPersonalizationDesignsOutput,
  PostIssuingPersonalizationDesignsPersonalizationDesignInput,
  PostIssuingPersonalizationDesignsPersonalizationDesignOperation,
  type PostIssuingPersonalizationDesignsPersonalizationDesignOutput,
} from "@nomoss/stripe-sdk/issuingPersonalizationDesigns";
import type { StripeIssuingPersonalizationDesignPropsEntity } from "../resourceInputs/StripeIssuingPersonalizationDesignPropsEntitySchema.js";
import type { StripeIssuingPersonalizationDesignProps } from "../resourceInputs/StripeIssuingPersonalizationDesignPropsSchema.js";
import {
  type StripeIssuingPersonalizationDesignOutputs,
  StripeIssuingPersonalizationDesignOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeIssuingPersonalizationDesignOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeIssuingPersonalizationDesignOutputs(
  state: Pick<PostIssuingPersonalizationDesignsOutput, "id">,
): StripeIssuingPersonalizationDesignOutputs {
  const outputs: StripeIssuingPersonalizationDesignOutputs = {
    IssuingPersonalizationDesignId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeIssuingPersonalizationDesignReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeIssuingPersonalizationDesignReadInput(
  outputs: StripeIssuingPersonalizationDesignOutputs,
): GetIssuingPersonalizationDesignsPersonalizationDesignInput {
  const input: GetIssuingPersonalizationDesignsPersonalizationDesignInput = {
    personalization_design: outputs.IssuingPersonalizationDesignId,
  };

  return input;
}

/**
 * The StripeIssuingPersonalizationDesignResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeIssuingPersonalizationDesignResourceClient extends Context.Service<StripeIssuingPersonalizationDesignResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/IssuingPersonalizationDesign/StripeIssuingPersonalizationDesignResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeIssuingPersonalizationDesign.create")(
        function* (props: StripeIssuingPersonalizationDesignProps) {
          const input: PostIssuingPersonalizationDesignsInput =
            yield* Schema.decodeUnknownEffect(
              PostIssuingPersonalizationDesignsInput,
            )(props);
          const created: PostIssuingPersonalizationDesignsOutput =
            yield* client.invoke(
              PostIssuingPersonalizationDesignsOperation,
              input,
            );
          return created;
        },
      );

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeIssuingPersonalizationDesign.read")(
        function* (outputs: StripeIssuingPersonalizationDesignOutputs) {
          const input: GetIssuingPersonalizationDesignsPersonalizationDesignInput =
            bindStripeIssuingPersonalizationDesignReadInput(outputs);
          const observed: GetIssuingPersonalizationDesignsPersonalizationDesignOutput =
            yield* client.invoke(
              GetIssuingPersonalizationDesignsPersonalizationDesignOperation,
              input,
            );
          return observed;
        },
      );

      /**
       * The update service method identifies the object through saved outputs.
       * Changes follow the selected update operation's input contract. Identity
       * comes from saved outputs and takes precedence over supplied changes.
       * The result is the decoded provider response; validation and API failures propagate.
       */
      const update = Effect.fn("StripeIssuingPersonalizationDesign.update")(
        function* (
          outputs: StripeIssuingPersonalizationDesignOutputs,
          changes: Omit<
            PostIssuingPersonalizationDesignsPersonalizationDesignInput,
            "personalization_design"
          >,
        ) {
          const input: PostIssuingPersonalizationDesignsPersonalizationDesignInput =
            yield* Schema.decodeEffect(
              PostIssuingPersonalizationDesignsPersonalizationDesignInput,
            )({
              ...changes,
              personalization_design: outputs.IssuingPersonalizationDesignId,
            });
          const changed: PostIssuingPersonalizationDesignsPersonalizationDesignOutput =
            yield* client.invoke(
              PostIssuingPersonalizationDesignsPersonalizationDesignOperation,
              input,
            );
          return changed;
        },
      );

      return {
        create,
        read,
        update,
      };
    }),
  },
) {}

export const stripeIssuingPersonalizationDesignResourceClientLayer =
  Layer.effect(
    StripeIssuingPersonalizationDesignResourceClient,
    StripeIssuingPersonalizationDesignResourceClient.make,
  );
/**
 * The StripeIssuingPersonalizationDesignResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeIssuingPersonalizationDesignResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("stripe"),
    service: Schema.tag("billing"),
    resource: Schema.tag("issuing-personalization-design"),
  });

/**
 * The StripeIssuingPersonalizationDesignResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeIssuingPersonalizationDesignResource<
  Props = StripeIssuingPersonalizationDesignPropsEntity,
> extends ResourceDeclaration<
  typeof StripeIssuingPersonalizationDesignResourceTypeSchema.Type,
  Props
> {
  /**
   * The IssuingPersonalizationDesignId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IssuingPersonalizationDesignId() {
    return this.readOutput(
      "IssuingPersonalizationDesignId",
      StripeIssuingPersonalizationDesignOutputsSchema.fields
        .IssuingPersonalizationDesignId,
    );
  }
}

/**
 * The createStripeIssuingPersonalizationDesignDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeIssuingPersonalizationDesignDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof StripeIssuingPersonalizationDesignResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeIssuingPersonalizationDesignResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeIssuingPersonalizationDesignResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeIssuingPersonalizationDesignResource(fields);
}
