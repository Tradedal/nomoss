import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetBillingAlertsIdInput,
  GetBillingAlertsIdOutput,
} from "@nomoss/stripe-sdk/billingAlerts";
import {
  GetBillingAlertsIdOperation,
  PostBillingAlertsInput,
  PostBillingAlertsOperation,
  type PostBillingAlertsOutput,
} from "@nomoss/stripe-sdk/billingAlerts";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeBillingAlertPropsEntity } from "../resourceInputs/StripeBillingAlertPropsEntitySchema.js";
import type { StripeBillingAlertProps } from "../resourceInputs/StripeBillingAlertPropsSchema.js";
import {
  type StripeBillingAlertOutputs,
  StripeBillingAlertOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeBillingAlertOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeBillingAlertOutputs(
  state: Pick<PostBillingAlertsOutput, "id">,
): StripeBillingAlertOutputs {
  const outputs: StripeBillingAlertOutputs = {
    BillingAlertId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeBillingAlertReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeBillingAlertReadInput(
  outputs: StripeBillingAlertOutputs,
): GetBillingAlertsIdInput {
  const input: GetBillingAlertsIdInput = {
    id: outputs.BillingAlertId,
  };

  return input;
}

/**
 * The StripeBillingAlertResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeBillingAlertResourceClient extends Context.Service<StripeBillingAlertResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/BillingAlert/StripeBillingAlertResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeBillingAlert.create")(function* (
        props: StripeBillingAlertProps,
      ) {
        const input: PostBillingAlertsInput = yield* Schema.decodeUnknownEffect(
          PostBillingAlertsInput,
        )(props);
        const created: PostBillingAlertsOutput = yield* client.invoke(
          PostBillingAlertsOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeBillingAlert.read")(function* (
        outputs: StripeBillingAlertOutputs,
      ) {
        const input: GetBillingAlertsIdInput =
          bindStripeBillingAlertReadInput(outputs);
        const observed: GetBillingAlertsIdOutput = yield* client.invoke(
          GetBillingAlertsIdOperation,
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

export const stripeBillingAlertResourceClientLayer = Layer.effect(
  StripeBillingAlertResourceClient,
  StripeBillingAlertResourceClient.make,
);
/**
 * The StripeBillingAlertResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeBillingAlertResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("billing-alert"),
});

/**
 * The StripeBillingAlertResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeBillingAlertResource<
  Props = StripeBillingAlertPropsEntity,
> extends ResourceDeclaration<
  typeof StripeBillingAlertResourceTypeSchema.Type,
  Props
> {
  /**
   * The BillingAlertId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BillingAlertId() {
    return this.readOutput(
      "BillingAlertId",
      StripeBillingAlertOutputsSchema.fields.BillingAlertId,
    );
  }
}

/**
 * The createStripeBillingAlertDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeBillingAlertDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeBillingAlertResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeBillingAlertResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeBillingAlertResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeBillingAlertResource(fields);
}
