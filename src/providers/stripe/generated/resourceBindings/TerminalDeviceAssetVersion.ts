import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetTerminalDeviceAssetVersionsDeviceAssetVersionInput,
  GetTerminalDeviceAssetVersionsDeviceAssetVersionOutput,
} from "@nomoss/stripe-sdk/terminalDeviceAssetVersions";
import {
  GetTerminalDeviceAssetVersionsDeviceAssetVersionOperation,
  PostTerminalDeviceAssetVersionsDeviceAssetVersionInput,
  PostTerminalDeviceAssetVersionsDeviceAssetVersionOperation,
  type PostTerminalDeviceAssetVersionsDeviceAssetVersionOutput,
  PostTerminalDeviceAssetVersionsInput,
  PostTerminalDeviceAssetVersionsOperation,
  type PostTerminalDeviceAssetVersionsOutput,
} from "@nomoss/stripe-sdk/terminalDeviceAssetVersions";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeTerminalDeviceAssetVersionPropsEntity } from "../resourceInputs/StripeTerminalDeviceAssetVersionPropsEntitySchema.js";
import type { StripeTerminalDeviceAssetVersionProps } from "../resourceInputs/StripeTerminalDeviceAssetVersionPropsSchema.js";
import {
  type StripeTerminalDeviceAssetVersionOutputs,
  StripeTerminalDeviceAssetVersionOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeTerminalDeviceAssetVersionOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeTerminalDeviceAssetVersionOutputs(
  state: Pick<PostTerminalDeviceAssetVersionsOutput, "id">,
): StripeTerminalDeviceAssetVersionOutputs {
  const outputs: StripeTerminalDeviceAssetVersionOutputs = {
    TerminalDeviceAssetVersionId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeTerminalDeviceAssetVersionReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeTerminalDeviceAssetVersionReadInput(
  outputs: StripeTerminalDeviceAssetVersionOutputs,
): GetTerminalDeviceAssetVersionsDeviceAssetVersionInput {
  const input: GetTerminalDeviceAssetVersionsDeviceAssetVersionInput = {
    device_asset_version: outputs.TerminalDeviceAssetVersionId,
  };

  return input;
}

/**
 * The StripeTerminalDeviceAssetVersionResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeTerminalDeviceAssetVersionResourceClient extends Context.Service<StripeTerminalDeviceAssetVersionResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/TerminalDeviceAssetVersion/StripeTerminalDeviceAssetVersionResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeTerminalDeviceAssetVersion.create")(
        function* (props: StripeTerminalDeviceAssetVersionProps) {
          const input: PostTerminalDeviceAssetVersionsInput =
            yield* Schema.decodeUnknownEffect(
              PostTerminalDeviceAssetVersionsInput,
            )(props);
          const created: PostTerminalDeviceAssetVersionsOutput =
            yield* client.invoke(
              PostTerminalDeviceAssetVersionsOperation,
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
      const read = Effect.fn("StripeTerminalDeviceAssetVersion.read")(
        function* (outputs: StripeTerminalDeviceAssetVersionOutputs) {
          const input: GetTerminalDeviceAssetVersionsDeviceAssetVersionInput =
            bindStripeTerminalDeviceAssetVersionReadInput(outputs);
          const observed: GetTerminalDeviceAssetVersionsDeviceAssetVersionOutput =
            yield* client.invoke(
              GetTerminalDeviceAssetVersionsDeviceAssetVersionOperation,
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
      const update = Effect.fn("StripeTerminalDeviceAssetVersion.update")(
        function* (
          outputs: StripeTerminalDeviceAssetVersionOutputs,
          changes: Omit<
            PostTerminalDeviceAssetVersionsDeviceAssetVersionInput,
            "device_asset_version"
          >,
        ) {
          const input: PostTerminalDeviceAssetVersionsDeviceAssetVersionInput =
            yield* Schema.decodeEffect(
              PostTerminalDeviceAssetVersionsDeviceAssetVersionInput,
            )({
              ...changes,
              device_asset_version: outputs.TerminalDeviceAssetVersionId,
            });
          const changed: PostTerminalDeviceAssetVersionsDeviceAssetVersionOutput =
            yield* client.invoke(
              PostTerminalDeviceAssetVersionsDeviceAssetVersionOperation,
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

export const stripeTerminalDeviceAssetVersionResourceClientLayer = Layer.effect(
  StripeTerminalDeviceAssetVersionResourceClient,
  StripeTerminalDeviceAssetVersionResourceClient.make,
);
/**
 * The StripeTerminalDeviceAssetVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeTerminalDeviceAssetVersionResourceTypeSchema = Schema.Struct(
  {
    provider: Schema.tag("stripe"),
    service: Schema.tag("billing"),
    resource: Schema.tag("terminal-device-asset-version"),
  },
);

/**
 * The StripeTerminalDeviceAssetVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeTerminalDeviceAssetVersionResource<
  Props = StripeTerminalDeviceAssetVersionPropsEntity,
> extends ResourceDeclaration<
  typeof StripeTerminalDeviceAssetVersionResourceTypeSchema.Type,
  Props
> {
  /**
   * The TerminalDeviceAssetVersionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TerminalDeviceAssetVersionId() {
    return this.readOutput(
      "TerminalDeviceAssetVersionId",
      StripeTerminalDeviceAssetVersionOutputsSchema.fields
        .TerminalDeviceAssetVersionId,
    );
  }
}

/**
 * The createStripeTerminalDeviceAssetVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeTerminalDeviceAssetVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof StripeTerminalDeviceAssetVersionResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeTerminalDeviceAssetVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeTerminalDeviceAssetVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeTerminalDeviceAssetVersionResource(fields);
}
