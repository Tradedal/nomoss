import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetTerminalDeviceDeployGroupsDeviceDeployGroupInput,
  GetTerminalDeviceDeployGroupsDeviceDeployGroupOutput,
} from "@nomoss/stripe-sdk/terminalDeviceDeployGroups";
import {
  GetTerminalDeviceDeployGroupsDeviceDeployGroupOperation,
  PostTerminalDeviceDeployGroupsDeviceDeployGroupInput,
  PostTerminalDeviceDeployGroupsDeviceDeployGroupOperation,
  type PostTerminalDeviceDeployGroupsDeviceDeployGroupOutput,
  PostTerminalDeviceDeployGroupsInput,
  PostTerminalDeviceDeployGroupsOperation,
  type PostTerminalDeviceDeployGroupsOutput,
} from "@nomoss/stripe-sdk/terminalDeviceDeployGroups";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeTerminalDeviceDeployGroupPropsEntity } from "../resourceInputs/StripeTerminalDeviceDeployGroupPropsEntitySchema.js";
import type { StripeTerminalDeviceDeployGroupProps } from "../resourceInputs/StripeTerminalDeviceDeployGroupPropsSchema.js";
import {
  type StripeTerminalDeviceDeployGroupOutputs,
  StripeTerminalDeviceDeployGroupOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeTerminalDeviceDeployGroupOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeTerminalDeviceDeployGroupOutputs(
  state: Pick<PostTerminalDeviceDeployGroupsOutput, "id">,
): StripeTerminalDeviceDeployGroupOutputs {
  const outputs: StripeTerminalDeviceDeployGroupOutputs = {
    TerminalDeviceDeployGroupId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeTerminalDeviceDeployGroupReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeTerminalDeviceDeployGroupReadInput(
  outputs: StripeTerminalDeviceDeployGroupOutputs,
): GetTerminalDeviceDeployGroupsDeviceDeployGroupInput {
  const input: GetTerminalDeviceDeployGroupsDeviceDeployGroupInput = {
    device_deploy_group: outputs.TerminalDeviceDeployGroupId,
  };

  return input;
}

/**
 * The StripeTerminalDeviceDeployGroupResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeTerminalDeviceDeployGroupResourceClient extends Context.Service<StripeTerminalDeviceDeployGroupResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/TerminalDeviceDeployGroup/StripeTerminalDeviceDeployGroupResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeTerminalDeviceDeployGroup.create")(
        function* (props: StripeTerminalDeviceDeployGroupProps) {
          const input: PostTerminalDeviceDeployGroupsInput =
            yield* Schema.decodeUnknownEffect(
              PostTerminalDeviceDeployGroupsInput,
            )(props);
          const created: PostTerminalDeviceDeployGroupsOutput =
            yield* client.invoke(
              PostTerminalDeviceDeployGroupsOperation,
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
      const read = Effect.fn("StripeTerminalDeviceDeployGroup.read")(function* (
        outputs: StripeTerminalDeviceDeployGroupOutputs,
      ) {
        const input: GetTerminalDeviceDeployGroupsDeviceDeployGroupInput =
          bindStripeTerminalDeviceDeployGroupReadInput(outputs);
        const observed: GetTerminalDeviceDeployGroupsDeviceDeployGroupOutput =
          yield* client.invoke(
            GetTerminalDeviceDeployGroupsDeviceDeployGroupOperation,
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
      const update = Effect.fn("StripeTerminalDeviceDeployGroup.update")(
        function* (
          outputs: StripeTerminalDeviceDeployGroupOutputs,
          changes: Omit<
            PostTerminalDeviceDeployGroupsDeviceDeployGroupInput,
            "device_deploy_group"
          >,
        ) {
          const input: PostTerminalDeviceDeployGroupsDeviceDeployGroupInput =
            yield* Schema.decodeEffect(
              PostTerminalDeviceDeployGroupsDeviceDeployGroupInput,
            )({
              ...changes,
              device_deploy_group: outputs.TerminalDeviceDeployGroupId,
            });
          const changed: PostTerminalDeviceDeployGroupsDeviceDeployGroupOutput =
            yield* client.invoke(
              PostTerminalDeviceDeployGroupsDeviceDeployGroupOperation,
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

export const stripeTerminalDeviceDeployGroupResourceClientLayer = Layer.effect(
  StripeTerminalDeviceDeployGroupResourceClient,
  StripeTerminalDeviceDeployGroupResourceClient.make,
);
/**
 * The StripeTerminalDeviceDeployGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeTerminalDeviceDeployGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("terminal-device-deploy-group"),
});

/**
 * The StripeTerminalDeviceDeployGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeTerminalDeviceDeployGroupResource<
  Props = StripeTerminalDeviceDeployGroupPropsEntity,
> extends ResourceDeclaration<
  typeof StripeTerminalDeviceDeployGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The TerminalDeviceDeployGroupId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TerminalDeviceDeployGroupId() {
    return this.readOutput(
      "TerminalDeviceDeployGroupId",
      StripeTerminalDeviceDeployGroupOutputsSchema.fields
        .TerminalDeviceDeployGroupId,
    );
  }
}

/**
 * The createStripeTerminalDeviceDeployGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeTerminalDeviceDeployGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof StripeTerminalDeviceDeployGroupResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeTerminalDeviceDeployGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeTerminalDeviceDeployGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeTerminalDeviceDeployGroupResource(fields);
}
