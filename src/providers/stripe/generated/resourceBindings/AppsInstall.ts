import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetAppsInstallsIdInput,
  GetAppsInstallsIdOutput,
} from "@nomoss/stripe-sdk/appsInstalls";
import {
  GetAppsInstallsIdOperation,
  PostAppsInstallsIdInput,
  PostAppsInstallsIdOperation,
  type PostAppsInstallsIdOutput,
  PostAppsInstallsInput,
  PostAppsInstallsOperation,
  type PostAppsInstallsOutput,
} from "@nomoss/stripe-sdk/appsInstalls";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeAppsInstallPropsEntity } from "../resourceInputs/StripeAppsInstallPropsEntitySchema.js";
import type { StripeAppsInstallProps } from "../resourceInputs/StripeAppsInstallPropsSchema.js";
import {
  type StripeAppsInstallOutputs,
  StripeAppsInstallOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeAppsInstallOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeAppsInstallOutputs(
  state: Pick<PostAppsInstallsOutput, "id">,
): StripeAppsInstallOutputs {
  const outputs: StripeAppsInstallOutputs = {
    AppsInstallId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeAppsInstallReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeAppsInstallReadInput(
  outputs: StripeAppsInstallOutputs,
): GetAppsInstallsIdInput {
  const input: GetAppsInstallsIdInput = {
    id: outputs.AppsInstallId,
  };

  return input;
}

/**
 * The StripeAppsInstallResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeAppsInstallResourceClient extends Context.Service<StripeAppsInstallResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/AppsInstall/StripeAppsInstallResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeAppsInstall.create")(function* (
        props: StripeAppsInstallProps,
      ) {
        const input: PostAppsInstallsInput = yield* Schema.decodeUnknownEffect(
          PostAppsInstallsInput,
        )(props);
        const created: PostAppsInstallsOutput = yield* client.invoke(
          PostAppsInstallsOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeAppsInstall.read")(function* (
        outputs: StripeAppsInstallOutputs,
      ) {
        const input: GetAppsInstallsIdInput =
          bindStripeAppsInstallReadInput(outputs);
        const observed: GetAppsInstallsIdOutput = yield* client.invoke(
          GetAppsInstallsIdOperation,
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
      const update = Effect.fn("StripeAppsInstall.update")(function* (
        outputs: StripeAppsInstallOutputs,
        changes: Omit<PostAppsInstallsIdInput, "id">,
      ) {
        const input: PostAppsInstallsIdInput = yield* Schema.decodeEffect(
          PostAppsInstallsIdInput,
        )({
          ...changes,
          id: outputs.AppsInstallId,
        });
        const changed: PostAppsInstallsIdOutput = yield* client.invoke(
          PostAppsInstallsIdOperation,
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

export const stripeAppsInstallResourceClientLayer = Layer.effect(
  StripeAppsInstallResourceClient,
  StripeAppsInstallResourceClient.make,
);
/**
 * The StripeAppsInstallResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeAppsInstallResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("apps-install"),
});

/**
 * The StripeAppsInstallResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeAppsInstallResource<
  Props = StripeAppsInstallPropsEntity,
> extends ResourceDeclaration<
  typeof StripeAppsInstallResourceTypeSchema.Type,
  Props
> {
  /**
   * The AppsInstallId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AppsInstallId() {
    return this.readOutput(
      "AppsInstallId",
      StripeAppsInstallOutputsSchema.fields.AppsInstallId,
    );
  }
}

/**
 * The createStripeAppsInstallDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeAppsInstallDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeAppsInstallResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeAppsInstallResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeAppsInstallResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeAppsInstallResource(fields);
}
