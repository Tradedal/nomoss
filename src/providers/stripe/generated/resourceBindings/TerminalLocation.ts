import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import { StripeClient } from "@nomoss/stripe-sdk";
import type { StripeTerminalLocationPropsEntity } from "../resourceInputs/StripeTerminalLocationPropsEntitySchema.js";
import type { StripeTerminalLocationProps } from "../resourceInputs/StripeTerminalLocationPropsSchema.js";
import {
  type StripeTerminalLocationOutputs,
  StripeTerminalLocationOutputsSchema,
} from "../resourceOutputs.js";
import type {
  GetTerminalLocationsLocationInput,
  GetTerminalLocationsLocationOutput,
} from "@nomoss/stripe-sdk/terminalLocations";
import {
  GetTerminalLocationsLocationOperation,
  PostTerminalLocationsInput,
  PostTerminalLocationsLocationInput,
  PostTerminalLocationsLocationOperation,
  type PostTerminalLocationsLocationOutput,
  PostTerminalLocationsOperation,
  type PostTerminalLocationsOutput,
} from "@nomoss/stripe-sdk/terminalLocations";

/**
 * The projectStripeTerminalLocationOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeTerminalLocationOutputs(
  state: Pick<PostTerminalLocationsOutput, "id">,
): StripeTerminalLocationOutputs {
  const outputs: StripeTerminalLocationOutputs = {
    TerminalLocationId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeTerminalLocationReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeTerminalLocationReadInput(
  outputs: StripeTerminalLocationOutputs,
): GetTerminalLocationsLocationInput {
  const input: GetTerminalLocationsLocationInput = {
    location: outputs.TerminalLocationId,
  };

  return input;
}

/**
 * The StripeTerminalLocationResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeTerminalLocationResourceClient extends Context.Service<StripeTerminalLocationResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/TerminalLocation/StripeTerminalLocationResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeTerminalLocation.create")(function* (
        props: StripeTerminalLocationProps,
      ) {
        const input: PostTerminalLocationsInput =
          yield* Schema.decodeUnknownEffect(PostTerminalLocationsInput)(props);
        const created: PostTerminalLocationsOutput = yield* client.invoke(
          PostTerminalLocationsOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeTerminalLocation.read")(function* (
        outputs: StripeTerminalLocationOutputs,
      ) {
        const input: GetTerminalLocationsLocationInput =
          bindStripeTerminalLocationReadInput(outputs);
        const observed: GetTerminalLocationsLocationOutput =
          yield* client.invoke(GetTerminalLocationsLocationOperation, input);
        return observed;
      });

      /**
       * The update service method identifies the object through saved outputs.
       * Changes follow the selected update operation's input contract. Identity
       * comes from saved outputs and takes precedence over supplied changes.
       * The result is the decoded provider response; validation and API failures propagate.
       */
      const update = Effect.fn("StripeTerminalLocation.update")(function* (
        outputs: StripeTerminalLocationOutputs,
        changes: Omit<PostTerminalLocationsLocationInput, "location">,
      ) {
        const input: PostTerminalLocationsLocationInput =
          yield* Schema.decodeEffect(PostTerminalLocationsLocationInput)({
            ...changes,
            location: outputs.TerminalLocationId,
          });
        const changed: PostTerminalLocationsLocationOutput =
          yield* client.invoke(PostTerminalLocationsLocationOperation, input);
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

export const stripeTerminalLocationResourceClientLayer = Layer.effect(
  StripeTerminalLocationResourceClient,
  StripeTerminalLocationResourceClient.make,
);
/**
 * The StripeTerminalLocationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeTerminalLocationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("terminal-location"),
});

/**
 * The StripeTerminalLocationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeTerminalLocationResource<
  Props = StripeTerminalLocationPropsEntity,
> extends ResourceDeclaration<
  typeof StripeTerminalLocationResourceTypeSchema.Type,
  Props
> {
  /**
   * The TerminalLocationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TerminalLocationId() {
    return this.readOutput(
      "TerminalLocationId",
      StripeTerminalLocationOutputsSchema.fields.TerminalLocationId,
    );
  }
}

/**
 * The createStripeTerminalLocationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeTerminalLocationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeTerminalLocationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeTerminalLocationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeTerminalLocationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeTerminalLocationResource(fields);
}
