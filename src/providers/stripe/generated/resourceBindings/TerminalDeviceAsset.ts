import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetTerminalDeviceAssetsDeviceAssetInput,
  GetTerminalDeviceAssetsDeviceAssetOutput,
} from "@nomoss/stripe-sdk/terminalDeviceAssets";
import {
  GetTerminalDeviceAssetsDeviceAssetOperation,
  PostTerminalDeviceAssetsInput,
  PostTerminalDeviceAssetsOperation,
  type PostTerminalDeviceAssetsOutput,
} from "@nomoss/stripe-sdk/terminalDeviceAssets";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeTerminalDeviceAssetPropsEntity } from "../resourceInputs/StripeTerminalDeviceAssetPropsEntitySchema.js";
import type { StripeTerminalDeviceAssetProps } from "../resourceInputs/StripeTerminalDeviceAssetPropsSchema.js";
import {
  type StripeTerminalDeviceAssetOutputs,
  StripeTerminalDeviceAssetOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeTerminalDeviceAssetOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeTerminalDeviceAssetOutputs(
  state: Pick<PostTerminalDeviceAssetsOutput, "id">,
): StripeTerminalDeviceAssetOutputs {
  const outputs: StripeTerminalDeviceAssetOutputs = {
    TerminalDeviceAssetId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeTerminalDeviceAssetReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeTerminalDeviceAssetReadInput(
  outputs: StripeTerminalDeviceAssetOutputs,
): GetTerminalDeviceAssetsDeviceAssetInput {
  const input: GetTerminalDeviceAssetsDeviceAssetInput = {
    device_asset: outputs.TerminalDeviceAssetId,
  };

  return input;
}

/**
 * The StripeTerminalDeviceAssetResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeTerminalDeviceAssetResourceClient extends Context.Service<StripeTerminalDeviceAssetResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/TerminalDeviceAsset/StripeTerminalDeviceAssetResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeTerminalDeviceAsset.create")(function* (
        props: StripeTerminalDeviceAssetProps,
      ) {
        const input: PostTerminalDeviceAssetsInput =
          yield* Schema.decodeUnknownEffect(PostTerminalDeviceAssetsInput)(
            props,
          );
        const created: PostTerminalDeviceAssetsOutput = yield* client.invoke(
          PostTerminalDeviceAssetsOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeTerminalDeviceAsset.read")(function* (
        outputs: StripeTerminalDeviceAssetOutputs,
      ) {
        const input: GetTerminalDeviceAssetsDeviceAssetInput =
          bindStripeTerminalDeviceAssetReadInput(outputs);
        const observed: GetTerminalDeviceAssetsDeviceAssetOutput =
          yield* client.invoke(
            GetTerminalDeviceAssetsDeviceAssetOperation,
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

export const stripeTerminalDeviceAssetResourceClientLayer = Layer.effect(
  StripeTerminalDeviceAssetResourceClient,
  StripeTerminalDeviceAssetResourceClient.make,
);
/**
 * The StripeTerminalDeviceAssetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeTerminalDeviceAssetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("terminal-device-asset"),
});

/**
 * The StripeTerminalDeviceAssetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeTerminalDeviceAssetResource<
  Props = StripeTerminalDeviceAssetPropsEntity,
> extends ResourceDeclaration<
  typeof StripeTerminalDeviceAssetResourceTypeSchema.Type,
  Props
> {
  /**
   * The TerminalDeviceAssetId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TerminalDeviceAssetId() {
    return this.readOutput(
      "TerminalDeviceAssetId",
      StripeTerminalDeviceAssetOutputsSchema.fields.TerminalDeviceAssetId,
    );
  }
}

/**
 * The createStripeTerminalDeviceAssetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeTerminalDeviceAssetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeTerminalDeviceAssetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeTerminalDeviceAssetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeTerminalDeviceAssetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeTerminalDeviceAssetResource(fields);
}
