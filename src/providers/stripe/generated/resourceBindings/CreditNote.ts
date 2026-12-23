import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetCreditNotesIdInput,
  GetCreditNotesIdOutput,
} from "@nomoss/stripe-sdk/creditNotes";
import {
  GetCreditNotesIdOperation,
  PostCreditNotesIdInput,
  PostCreditNotesIdOperation,
  type PostCreditNotesIdOutput,
  PostCreditNotesInput,
  PostCreditNotesOperation,
  type PostCreditNotesOutput,
} from "@nomoss/stripe-sdk/creditNotes";
import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeCreditNotePropsEntity } from "../resourceInputs/StripeCreditNotePropsEntitySchema.js";
import type { StripeCreditNoteProps } from "../resourceInputs/StripeCreditNotePropsSchema.js";
import {
  type StripeCreditNoteOutputs,
  StripeCreditNoteOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeCreditNoteOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeCreditNoteOutputs(
  state: Pick<PostCreditNotesOutput, "id">,
): StripeCreditNoteOutputs {
  const outputs: StripeCreditNoteOutputs = {
    CreditNoteId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeCreditNoteReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeCreditNoteReadInput(
  outputs: StripeCreditNoteOutputs,
): GetCreditNotesIdInput {
  const input: GetCreditNotesIdInput = {
    id: outputs.CreditNoteId,
  };

  return input;
}

/**
 * The StripeCreditNoteResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeCreditNoteResourceClient extends Context.Service<StripeCreditNoteResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/CreditNote/StripeCreditNoteResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeCreditNote.create")(function* (
        props: StripeCreditNoteProps,
      ) {
        const input: PostCreditNotesInput =
          yield* Schema.decodeUnknownEffect(PostCreditNotesInput)(props);
        const created: PostCreditNotesOutput = yield* client.invoke(
          PostCreditNotesOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeCreditNote.read")(function* (
        outputs: StripeCreditNoteOutputs,
      ) {
        const input: GetCreditNotesIdInput =
          bindStripeCreditNoteReadInput(outputs);
        const observed: GetCreditNotesIdOutput = yield* client.invoke(
          GetCreditNotesIdOperation,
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
      const update = Effect.fn("StripeCreditNote.update")(function* (
        outputs: StripeCreditNoteOutputs,
        changes: Omit<PostCreditNotesIdInput, "id">,
      ) {
        const input: PostCreditNotesIdInput = yield* Schema.decodeEffect(
          PostCreditNotesIdInput,
        )({
          ...changes,
          id: outputs.CreditNoteId,
        });
        const changed: PostCreditNotesIdOutput = yield* client.invoke(
          PostCreditNotesIdOperation,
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

export const stripeCreditNoteResourceClientLayer = Layer.effect(
  StripeCreditNoteResourceClient,
  StripeCreditNoteResourceClient.make,
);
/**
 * The StripeCreditNoteResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeCreditNoteResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("credit-note"),
});

/**
 * The StripeCreditNoteResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeCreditNoteResource<
  Props = StripeCreditNotePropsEntity,
> extends ResourceDeclaration<
  typeof StripeCreditNoteResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreditNoteId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreditNoteId() {
    return this.readOutput(
      "CreditNoteId",
      StripeCreditNoteOutputsSchema.fields.CreditNoteId,
    );
  }
}

/**
 * The createStripeCreditNoteDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeCreditNoteDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeCreditNoteResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeCreditNoteResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeCreditNoteResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeCreditNoteResource(fields);
}
