import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetReportingReportRunsReportRunInput,
  GetReportingReportRunsReportRunOutput,
} from "@nomoss/stripe-sdk/reportingReportRuns";
import {
  GetReportingReportRunsReportRunOperation,
  PostReportingReportRunsInput,
  PostReportingReportRunsOperation,
  type PostReportingReportRunsOutput,
} from "@nomoss/stripe-sdk/reportingReportRuns";
import type { StripeReportingReportRunPropsEntity } from "../resourceInputs/StripeReportingReportRunPropsEntitySchema.js";
import type { StripeReportingReportRunProps } from "../resourceInputs/StripeReportingReportRunPropsSchema.js";
import {
  type StripeReportingReportRunOutputs,
  StripeReportingReportRunOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeReportingReportRunOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeReportingReportRunOutputs(
  state: Pick<PostReportingReportRunsOutput, "id">,
): StripeReportingReportRunOutputs {
  const outputs: StripeReportingReportRunOutputs = {
    ReportingReportRunId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeReportingReportRunReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeReportingReportRunReadInput(
  outputs: StripeReportingReportRunOutputs,
): GetReportingReportRunsReportRunInput {
  const input: GetReportingReportRunsReportRunInput = {
    report_run: outputs.ReportingReportRunId,
  };

  return input;
}

/**
 * The StripeReportingReportRunResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeReportingReportRunResourceClient extends Context.Service<StripeReportingReportRunResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/ReportingReportRun/StripeReportingReportRunResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeReportingReportRun.create")(function* (
        props: StripeReportingReportRunProps,
      ) {
        const input: PostReportingReportRunsInput =
          yield* Schema.decodeUnknownEffect(PostReportingReportRunsInput)(
            props,
          );
        const created: PostReportingReportRunsOutput = yield* client.invoke(
          PostReportingReportRunsOperation,
          input,
        );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeReportingReportRun.read")(function* (
        outputs: StripeReportingReportRunOutputs,
      ) {
        const input: GetReportingReportRunsReportRunInput =
          bindStripeReportingReportRunReadInput(outputs);
        const observed: GetReportingReportRunsReportRunOutput =
          yield* client.invoke(GetReportingReportRunsReportRunOperation, input);
        return observed;
      });

      return {
        create,
        read,
      };
    }),
  },
) {}

export const stripeReportingReportRunResourceClientLayer = Layer.effect(
  StripeReportingReportRunResourceClient,
  StripeReportingReportRunResourceClient.make,
);
/**
 * The StripeReportingReportRunResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeReportingReportRunResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("billing"),
  resource: Schema.tag("reporting-report-run"),
});

/**
 * The StripeReportingReportRunResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeReportingReportRunResource<
  Props = StripeReportingReportRunPropsEntity,
> extends ResourceDeclaration<
  typeof StripeReportingReportRunResourceTypeSchema.Type,
  Props
> {
  /**
   * The ReportingReportRunId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ReportingReportRunId() {
    return this.readOutput(
      "ReportingReportRunId",
      StripeReportingReportRunOutputsSchema.fields.ReportingReportRunId,
    );
  }
}

/**
 * The createStripeReportingReportRunDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeReportingReportRunDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeReportingReportRunResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeReportingReportRunResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeReportingReportRunResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeReportingReportRunResource(fields);
}
