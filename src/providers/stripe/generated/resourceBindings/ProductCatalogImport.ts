import { Context, Effect, Layer, Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import { StripeClient } from "@nomoss/stripe-sdk";
import type {
  GetV2CommerceProductCatalogImportsIdInput,
  GetV2CommerceProductCatalogImportsIdOutput,
} from "@nomoss/stripe-sdk/commerceProductCatalogImports";
import {
  GetV2CommerceProductCatalogImportsIdOperation,
  PostV2CommerceProductCatalogImportsInput,
  PostV2CommerceProductCatalogImportsOperation,
  type PostV2CommerceProductCatalogImportsOutput,
} from "@nomoss/stripe-sdk/commerceProductCatalogImports";
import type { StripeProductCatalogImportPropsEntity } from "../resourceInputs/StripeProductCatalogImportPropsEntitySchema.js";
import type { StripeProductCatalogImportProps } from "../resourceInputs/StripeProductCatalogImportPropsSchema.js";
import {
  type StripeProductCatalogImportOutputs,
  StripeProductCatalogImportOutputsSchema,
} from "../resourceOutputs.js";

/**
 * The projectStripeProductCatalogImportOutputs function selects values to save
 * from a validated response. Fields marked retainOnRead use saved values
 * when the response omits them.
 */
export function projectStripeProductCatalogImportOutputs(
  state: Pick<PostV2CommerceProductCatalogImportsOutput, "id">,
): StripeProductCatalogImportOutputs {
  const outputs: StripeProductCatalogImportOutputs = {
    ProductCatalogImportId: state.id,
  };

  return outputs;
}

/**
 * The bindStripeProductCatalogImportReadInput function identifies the object to read.
 * Its input must contain outputs saved or observed for that resource.
 */
export function bindStripeProductCatalogImportReadInput(
  outputs: StripeProductCatalogImportOutputs,
): GetV2CommerceProductCatalogImportsIdInput {
  const input: GetV2CommerceProductCatalogImportsIdInput = {
    id: outputs.ProductCatalogImportId,
  };

  return input;
}

/**
 * The StripeProductCatalogImportResourceClient service creates resources from resolved props.
 * Its reads identify the provider object through saved outputs. The application
 * supplies credentials and transport through its StripeClient service.
 */
export class StripeProductCatalogImportResourceClient extends Context.Service<StripeProductCatalogImportResourceClient>()(
  "@nomoss/stripe-provider/generated/resourceBindings/ProductCatalogImport/StripeProductCatalogImportResourceClient",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;

      /**
       * The create service method requires all output references in props to be resolved.
       * It validates those values with the creation schema and returns the decoded
       * response. Validation and API failures propagate to the caller.
       */
      const create = Effect.fn("StripeProductCatalogImport.create")(function* (
        props: StripeProductCatalogImportProps,
      ) {
        const input: PostV2CommerceProductCatalogImportsInput =
          yield* Schema.decodeUnknownEffect(
            PostV2CommerceProductCatalogImportsInput,
          )(props);
        const created: PostV2CommerceProductCatalogImportsOutput =
          yield* client.invoke(
            PostV2CommerceProductCatalogImportsOperation,
            input,
          );
        return created;
      });

      /**
       * The read service method observes the object identified by saved outputs.
       * The result is the decoded response before the policy merges saved values.
       * API failures propagate so the policy can decide whether the object is absent.
       */
      const read = Effect.fn("StripeProductCatalogImport.read")(function* (
        outputs: StripeProductCatalogImportOutputs,
      ) {
        const input: GetV2CommerceProductCatalogImportsIdInput =
          bindStripeProductCatalogImportReadInput(outputs);
        const observed: GetV2CommerceProductCatalogImportsIdOutput =
          yield* client.invoke(
            GetV2CommerceProductCatalogImportsIdOperation,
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

export const stripeProductCatalogImportResourceClientLayer = Layer.effect(
  StripeProductCatalogImportResourceClient,
  StripeProductCatalogImportResourceClient.make,
);
/**
 * The StripeProductCatalogImportResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeProductCatalogImportResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("stripe"),
  service: Schema.tag("commerce"),
  resource: Schema.tag("product-catalog-import"),
});

/**
 * The StripeProductCatalogImportResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeProductCatalogImportResource<
  Props = StripeProductCatalogImportPropsEntity,
> extends ResourceDeclaration<
  typeof StripeProductCatalogImportResourceTypeSchema.Type,
  Props
> {
  /**
   * The ProductCatalogImportId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProductCatalogImportId() {
    return this.readOutput(
      "ProductCatalogImportId",
      StripeProductCatalogImportOutputsSchema.fields.ProductCatalogImportId,
    );
  }
}

/**
 * The createStripeProductCatalogImportDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeProductCatalogImportDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof StripeProductCatalogImportResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeProductCatalogImportResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeProductCatalogImportResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeProductCatalogImportResource(fields);
}
