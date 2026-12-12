import { Schema } from "effect";
import {
  ResourceDeclaration,
  type ResourceEntity,
  type ResourceKey,
} from "nomoss/core/resource/model";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeBillingConfigurationExportPropsEntity } from "../resourceInputs/StripeBillingConfigurationExportPropsEntitySchema.js";
import { StripeBillingConfigurationExportOutputsSchema } from "../resourceOutputs.js";

/**
 * The StripeBillingConfigurationExportResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const StripeBillingConfigurationExportResourceTypeSchema = Schema.Struct(
  {
    provider: Schema.tag("stripe"),
    service: Schema.tag("billing"),
    resource: Schema.tag("configuration-export"),
  },
);

/**
 * The StripeBillingConfigurationExportResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class StripeBillingConfigurationExportResource<
  Props = StripeBillingConfigurationExportPropsEntity,
> extends ResourceDeclaration<
  typeof StripeBillingConfigurationExportResourceTypeSchema.Type,
  Props
> {
  /**
   * The OutputPath getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OutputPath() {
    return this.readOutput(
      "OutputPath",
      StripeBillingConfigurationExportOutputsSchema.fields.OutputPath,
    );
  }
}

/**
 * The createStripeBillingConfigurationExportDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createStripeBillingConfigurationExportDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof StripeBillingConfigurationExportResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeBillingConfigurationExportResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => StripeBillingConfigurationExportResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new StripeBillingConfigurationExportResource(fields);
}
