// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  annotateResourceSchema,
  type ResourceInputJson,
  ResourceInputJsonSchema,
} from "nomoss/core/resource/model";
import { StripeBillingAlertResourceSchema } from "./StripeBillingAlertPropsSchema.js";
import {
  StripeBillingAlertPropsSchemaInputResourceInputAlternatives_1,
  StripeBillingAlertPropsSchemaInputResourceInputItems,
  StripeBillingAlertPropsSchemaInputResourceInputItems_1,
} from "./StripeBillingAlertPropsValidators.js";

export type StripeBillingAlertPropsEntity = {
  readonly alert_type: "usage_threshold";
  readonly expand?: StripeBillingAlertPropsSchemaInputResourceInputItems;
  readonly title: string;
  readonly usage_threshold?: {
    readonly filters?: StripeBillingAlertPropsSchemaInputResourceInputItems_1;
    readonly gte: number;
    readonly meter: StripeBillingAlertPropsSchemaInputResourceInputAlternatives_1;
    readonly recurrence: "one_time";
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripeBillingAlertPropsSchemaInputResourceInputItems_1
      | StripeBillingAlertPropsSchemaInputResourceInputAlternatives_1;
  };
};

export const StripeBillingAlertPropsEntitySchema = annotateResourceSchema(
  Schema.Struct({
    alert_type: Schema.Literal("usage_threshold").annotate({
      description: "The type of alert to create.",
    }),
    expand: Schema.optionalKey(
      StripeBillingAlertPropsSchemaInputResourceInputItems,
    ),
    title: Schema.String.annotate({
      description: "The title of the alert.",
    }).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
    usage_threshold: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          filters: Schema.optionalKey(
            StripeBillingAlertPropsSchemaInputResourceInputItems_1,
          ),
          gte: Schema.Int.check(
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
          meter: StripeBillingAlertPropsSchemaInputResourceInputAlternatives_1,
          recurrence: Schema.Literal("one_time"),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Union([
              ResourceInputJsonSchema,
              StripeBillingAlertPropsSchemaInputResourceInputItems_1,
              StripeBillingAlertPropsSchemaInputResourceInputAlternatives_1,
            ]),
          ),
        ],
      ).annotate({
        title: "usage_threshold_config",
        description: "The configuration of the usage threshold.",
      }),
    ),
  }),
  StripeBillingAlertResourceSchema,
);
