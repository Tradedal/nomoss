import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetIdentityVerificationSessionsSessionInput,
  GetIdentityVerificationSessionsSessionOutput,
} from "@nomoss/stripe-sdk/identityVerificationSessions";
import {
  GetIdentityVerificationSessionsSessionOperation,
  PostIdentityVerificationSessionsInput,
  PostIdentityVerificationSessionsOperation,
  type PostIdentityVerificationSessionsOutput,
  PostIdentityVerificationSessionsSessionInput,
  PostIdentityVerificationSessionsSessionOperation,
  type PostIdentityVerificationSessionsSessionOutput,
} from "@nomoss/stripe-sdk/identityVerificationSessions";
import type { StripeIdentityVerificationSessionPropsEntity } from "../resourceInputs/StripeIdentityVerificationSessionPropsEntitySchema.js";
import type { StripeIdentityVerificationSessionProps } from "../resourceInputs/StripeIdentityVerificationSessionPropsSchema.js";
import {
  type StripeIdentityVerificationSessionOutputs,
  StripeIdentityVerificationSessionOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeIdentityVerificationSessionOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeIdentityVerificationSessionOutputs(
  state: Pick<PostIdentityVerificationSessionsOutput, "id">,
): StripeIdentityVerificationSessionOutputs {
  const outputs: StripeIdentityVerificationSessionOutputs = {
    IdentityVerificationSessionId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeIdentityVerificationSessionReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeIdentityVerificationSessionReadInput(
  outputs: StripeIdentityVerificationSessionOutputs,
): GetIdentityVerificationSessionsSessionInput {
  const input: GetIdentityVerificationSessionsSessionInput = {
    session: outputs.IdentityVerificationSessionId,
  };

  return input;
}

/**
 * The StripeIdentityVerificationSessionResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeIdentityVerificationSessionResourceClient extends Context.Service<StripeIdentityVerificationSessionResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/IdentityVerificationSession/StripeIdentityVerificationSessionResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeIdentityVerificationSession.create")(
        function* (props: StripeIdentityVerificationSessionProps) {
          const input: PostIdentityVerificationSessionsInput =
            yield* Schema.decodeUnknownEffect(
              PostIdentityVerificationSessionsInput,
            )(props);
          const created: PostIdentityVerificationSessionsOutput =
            yield* client.invoke(
              PostIdentityVerificationSessionsOperation,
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
      const read = Effect.fn("StripeIdentityVerificationSession.read")(
        function* (outputs: StripeIdentityVerificationSessionOutputs) {
          const input: GetIdentityVerificationSessionsSessionInput =
            bindStripeIdentityVerificationSessionReadInput(outputs);
          const observed: GetIdentityVerificationSessionsSessionOutput =
            yield* client.invoke(
              GetIdentityVerificationSessionsSessionOperation,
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
      const update = Effect.fn("StripeIdentityVerificationSession.update")(
        function* (
          outputs: StripeIdentityVerificationSessionOutputs,
          changes: Omit<
            PostIdentityVerificationSessionsSessionInput,
            "session"
          >,
        ) {
          const input: PostIdentityVerificationSessionsSessionInput =
            yield* Schema.decodeEffect(
              PostIdentityVerificationSessionsSessionInput,
            )({
              ...changes,
              session: outputs.IdentityVerificationSessionId,
            });
          const changed: PostIdentityVerificationSessionsSessionOutput =
            yield* client.invoke(
              PostIdentityVerificationSessionsSessionOperation,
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

export const stripeIdentityVerificationSessionResourceClientLayer =
  Layer.effect(
    StripeIdentityVerificationSessionResourceClient,
    StripeIdentityVerificationSessionResourceClient.make,
  );
/**
 * The StripeIdentityVerificationSessionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeIdentityVerificationSessionResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("stripe"),
    service: Schema.tag("billing"),
    resource: Schema.tag("identity-verification-session"),
  });

/**
 * The StripeIdentityVerificationSessionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeIdentityVerificationSessionResource<
  Props = StripeIdentityVerificationSessionPropsEntity,
> extends ResourceDeclaration<
  typeof StripeIdentityVerificationSessionResourceTypeSchema.Type,
  Props
> {
  /**
   * The IdentityVerificationSessionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IdentityVerificationSessionId() {
    return this.readOutput(
      "IdentityVerificationSessionId",
      StripeIdentityVerificationSessionOutputsSchema.fields
        .IdentityVerificationSessionId,
    );
  }
}

/**
 * The createStripeIdentityVerificationSessionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeIdentityVerificationSessionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof StripeIdentityVerificationSessionResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeIdentityVerificationSessionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeIdentityVerificationSessionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeIdentityVerificationSessionResource(fields);
}
