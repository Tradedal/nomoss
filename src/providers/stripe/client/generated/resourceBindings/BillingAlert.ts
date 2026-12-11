import { Context, Effect, Layer, Schema } from "effect";
import { ResourceEntity, type ResourceKey } from "nomoss/core/resource/model";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import { StripeClient } from "../../stripeClient.js";
import type {
  GetBillingAlertsIdInput,
  GetBillingAlertsIdOutput,
} from "../billingAlerts.js";
import {
  GetBillingAlertsIdOperation,
  PostBillingAlertsInput,
  PostBillingAlertsOperation,
  type PostBillingAlertsOutput,
} from "../billingAlerts.js";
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
  "@nomoss/stripe/client/generated/resourceBindings/BillingAlert/StripeBillingAlertResourceClient",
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
export const StripeBillingAlertResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("stripe"),
  service: Schema.Literal("billing"),
  resource: Schema.Literal("billing-alert"),
});

/**
 * The StripeBillingAlertResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class StripeBillingAlertResource<
  Props = StripeBillingAlertPropsEntity,
> extends ResourceEntity<{
  readonly provider: "stripe";
  readonly service: "billing";
  readonly resource: "billing-alert";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "stripe",
        service: "billing",
        resource: "billing-alert",
      },
    });
  }

  /**
   * The BillingAlertId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get BillingAlertId(): Required<StripeBillingAlertOutputs>["BillingAlertId"] {
    const value: Required<StripeBillingAlertOutputs>["BillingAlertId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "BillingAlertId",
        StripeBillingAlertOutputsSchema.fields.BillingAlertId,
      );
    return value;
  }
}

/**
 * The createStripeBillingAlertDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createStripeBillingAlertDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeBillingAlertResource<Props> {
  const resource: StripeBillingAlertResource<Props> =
    new StripeBillingAlertResource<Props>(key, props, binding);

  return resource;
}
