import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetFileLinksLinkInput,
  GetFileLinksLinkOutput,
} from "@nomoss/stripe-sdk/fileLinks";
import {
  GetFileLinksLinkOperation,
  PostFileLinksInput,
  PostFileLinksLinkInput,
  PostFileLinksLinkOperation,
  type PostFileLinksLinkOutput,
  PostFileLinksOperation,
  type PostFileLinksOutput,
} from "@nomoss/stripe-sdk/fileLinks";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeFileLinkPropsEntity } from "../resourceInputs/StripeFileLinkPropsEntitySchema.js";
import type { StripeFileLinkProps } from "../resourceInputs/StripeFileLinkPropsSchema.js";
import {
  type StripeFileLinkOutputs,
  StripeFileLinkOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeFileLinkOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeFileLinkOutputs(
  state: Pick<PostFileLinksOutput, "id">,
): StripeFileLinkOutputs {
  const outputs: StripeFileLinkOutputs = {
    FileLinkId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeFileLinkReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeFileLinkReadInput(
  outputs: StripeFileLinkOutputs,
): GetFileLinksLinkInput {
  const input: GetFileLinksLinkInput = {
    link: outputs.FileLinkId,
  };

  return input;
}

/**
 * The StripeFileLinkResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeFileLinkResourceClient extends Context.Service<StripeFileLinkResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/FileLink/StripeFileLinkResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeFileLink.create")(function* (
        props: StripeFileLinkProps,
      ) {
        const input: PostFileLinksInput =
          yield* Schema.decodeUnknownEffect(PostFileLinksInput)(props);
        const created: PostFileLinksOutput = yield* client.invoke(
          PostFileLinksOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeFileLink.read")(function* (
        outputs: StripeFileLinkOutputs,
      ) {
        const input: GetFileLinksLinkInput =
          bindStripeFileLinkReadInput(outputs);
        const observed: GetFileLinksLinkOutput = yield* client.invoke(
          GetFileLinksLinkOperation,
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
      const update = Effect.fn("StripeFileLink.update")(function* (
        outputs: StripeFileLinkOutputs,
        changes: Omit<PostFileLinksLinkInput, "link">,
      ) {
        const input: PostFileLinksLinkInput = yield* Schema.decodeEffect(
          PostFileLinksLinkInput,
        )({
          ...changes,
          link: outputs.FileLinkId,
        });
        const changed: PostFileLinksLinkOutput = yield* client.invoke(
          PostFileLinksLinkOperation,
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

export const stripeFileLinkResourceClientLayer = Layer.effect(
  StripeFileLinkResourceClient,
  StripeFileLinkResourceClient.make,
);
/**
 * The StripeFileLinkResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeFileLinkResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("file-link"),
});

/**
 * The StripeFileLinkResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeFileLinkResource<
  Props = StripeFileLinkPropsEntity,
> extends ResourceDeclaration<
  typeof StripeFileLinkResourceTypeSchema.Type,
  Props
> {
  /**
   * The FileLinkId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FileLinkId() {
    return this.readOutput(
      "FileLinkId",
      StripeFileLinkOutputsSchema.fields.FileLinkId,
    );
  }
}

/**
 * The createStripeFileLinkDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeFileLinkDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeFileLinkResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeFileLinkResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeFileLinkResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeFileLinkResource(fields);
}
