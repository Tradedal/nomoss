import { Schema } from "effect";
import { ResourceEntity, type ResourceKey } from "nomoss/core/resource/model";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
import type { StripeBillingConfigurationExportPropsEntity } from "../resourceInputs/StripeBillingConfigurationExportPropsEntitySchema.js";
import {
  type StripeBillingConfigurationExportOutputs,
  StripeBillingConfigurationExportOutputsSchema,
} from "../resourceOutputs.js";

export const StripeBillingConfigurationExportResourceTypeSchema = Schema.Struct(
  {
    provider: Schema.Literal("stripe"),
    service: Schema.Literal("billing"),
    resource: Schema.Literal("configuration-export"),
  },
);

/**
 * The StripeBillingConfigurationExportResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class StripeBillingConfigurationExportResource<
  Props = StripeBillingConfigurationExportPropsEntity,
> extends ResourceEntity<{
  readonly provider: "stripe";
  readonly service: "billing";
  readonly resource: "configuration-export";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "stripe",
        service: "billing",
        resource: "configuration-export",
      },
    });
  }

  /**
   * The OutputPath getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get OutputPath(): Required<StripeBillingConfigurationExportOutputs>["OutputPath"] {
    const value: Required<StripeBillingConfigurationExportOutputs>["OutputPath"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "OutputPath",
        StripeBillingConfigurationExportOutputsSchema.fields.OutputPath,
      );
    return value;
  }
}

/**
 * The createStripeBillingConfigurationExportDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createStripeBillingConfigurationExportDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): StripeBillingConfigurationExportResource<Props> {
  const resource: StripeBillingConfigurationExportResource<Props> =
    new StripeBillingConfigurationExportResource<Props>(key, props, binding);

  return resource;
}
