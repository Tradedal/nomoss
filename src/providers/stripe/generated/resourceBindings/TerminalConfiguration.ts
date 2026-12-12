import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import { StripeClient } from "@nomoss/stripe-sdk";
import type { StripeTerminalConfigurationPropsEntity } from "../resourceInputs/StripeTerminalConfigurationPropsEntitySchema.js";
import type { StripeTerminalConfigurationProps } from "../resourceInputs/StripeTerminalConfigurationPropsSchema.js";
import {
  type StripeTerminalConfigurationOutputs,
  StripeTerminalConfigurationOutputsSchema,
} from "../resourceOutputs.js";
import type {
  GetTerminalConfigurationsConfigurationInput,
  GetTerminalConfigurationsConfigurationOutput,
} from "@nomoss/stripe-sdk/terminalConfigurations";
import {
  GetTerminalConfigurationsConfigurationOperation,
  PostTerminalConfigurationsConfigurationInput,
  PostTerminalConfigurationsConfigurationOperation,
  type PostTerminalConfigurationsConfigurationOutput,
  PostTerminalConfigurationsInput,
  PostTerminalConfigurationsOperation,
  type PostTerminalConfigurationsOutput,
} from "@nomoss/stripe-sdk/terminalConfigurations";

/**
 * The projectStripeTerminalConfigurationOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeTerminalConfigurationOutputs(
  state: Pick<PostTerminalConfigurationsOutput, "id">,
): StripeTerminalConfigurationOutputs {
  const outputs: StripeTerminalConfigurationOutputs = {
    TerminalConfigurationId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeTerminalConfigurationReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeTerminalConfigurationReadInput(
  outputs: StripeTerminalConfigurationOutputs,
): GetTerminalConfigurationsConfigurationInput {
  const input: GetTerminalConfigurationsConfigurationInput = {
    configuration: outputs.TerminalConfigurationId,
  };

  return input;
}

/**
 * The StripeTerminalConfigurationResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeTerminalConfigurationResourceClient extends Context.Service<StripeTerminalConfigurationResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/TerminalConfiguration/StripeTerminalConfigurationResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeTerminalConfiguration.create")(function* (
        props: StripeTerminalConfigurationProps,
      ) {
        const input: PostTerminalConfigurationsInput =
          yield* Schema.decodeUnknownEffect(PostTerminalConfigurationsInput)(
            props,
          );
        const created: PostTerminalConfigurationsOutput = yield* client.invoke(
          PostTerminalConfigurationsOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeTerminalConfiguration.read")(function* (
        outputs: StripeTerminalConfigurationOutputs,
      ) {
        const input: GetTerminalConfigurationsConfigurationInput =
          bindStripeTerminalConfigurationReadInput(outputs);
        const observed: GetTerminalConfigurationsConfigurationOutput =
          yield* client.invoke(
            GetTerminalConfigurationsConfigurationOperation,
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
      const update = Effect.fn("StripeTerminalConfiguration.update")(function* (
        outputs: StripeTerminalConfigurationOutputs,
        changes: Omit<
          PostTerminalConfigurationsConfigurationInput,
          "configuration"
        >,
      ) {
        const input: PostTerminalConfigurationsConfigurationInput =
          yield* Schema.decodeEffect(
            PostTerminalConfigurationsConfigurationInput,
          )({
            ...changes,
            configuration: outputs.TerminalConfigurationId,
          });
        const changed: PostTerminalConfigurationsConfigurationOutput =
          yield* client.invoke(
            PostTerminalConfigurationsConfigurationOperation,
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

export const stripeTerminalConfigurationResourceClientLayer = Layer.effect(
  StripeTerminalConfigurationResourceClient,
  StripeTerminalConfigurationResourceClient.make,
);
/**
 * The StripeTerminalConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeTerminalConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("terminal-configuration"),
});

/**
 * The StripeTerminalConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeTerminalConfigurationResource<
  Props = StripeTerminalConfigurationPropsEntity,
> extends ResourceDeclaration<
  typeof StripeTerminalConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The TerminalConfigurationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TerminalConfigurationId() {
    return this.readOutput(
      "TerminalConfigurationId",
      StripeTerminalConfigurationOutputsSchema.fields.TerminalConfigurationId,
    );
  }
}

/**
 * The createStripeTerminalConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeTerminalConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeTerminalConfigurationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeTerminalConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeTerminalConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeTerminalConfigurationResource(fields);
}
