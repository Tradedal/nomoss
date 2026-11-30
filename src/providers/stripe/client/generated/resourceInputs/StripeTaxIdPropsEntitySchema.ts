// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  annotateResourceSchema,
  type ResourceInputJson,
  ResourceInputJsonSchema,
} from "../../../../../core/resource/model.js";
import { StripeTaxIdResourceSchema } from "./StripeTaxIdPropsSchema.js";
import {
  StripeTaxIdPropsSchemaInputResourceInputAlternatives,
  StripeTaxIdPropsSchemaInputResourceInputAlternatives_1,
  StripeTaxIdPropsSchemaInputResourceInputAlternatives_2,
  StripeTaxIdPropsSchemaInputResourceInputAlternatives_3,
  StripeTaxIdPropsSchemaInputResourceInputItems,
} from "./StripeTaxIdPropsValidators.js";

export type StripeTaxIdPropsEntity = {
  readonly expand?: StripeTaxIdPropsSchemaInputResourceInputItems;
  readonly owner?: {
    readonly account?: StripeTaxIdPropsSchemaInputResourceInputAlternatives_2;
    readonly customer?: StripeTaxIdPropsSchemaInputResourceInputAlternatives_3;
    readonly customer_account?: string;
    readonly type: StripeTaxIdPropsSchemaInputResourceInputAlternatives;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripeTaxIdPropsSchemaInputResourceInputAlternatives_2
      | StripeTaxIdPropsSchemaInputResourceInputAlternatives_3;
  };
  readonly type: StripeTaxIdPropsSchemaInputResourceInputAlternatives_1;
  readonly value: string;
};

export const StripeTaxIdPropsEntitySchema = annotateResourceSchema(
  Schema.Struct({
    expand: Schema.optionalKey(StripeTaxIdPropsSchemaInputResourceInputItems),
    owner: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          account: Schema.optionalKey(
            StripeTaxIdPropsSchemaInputResourceInputAlternatives_2,
          ),
          customer: Schema.optionalKey(
            StripeTaxIdPropsSchemaInputResourceInputAlternatives_3,
          ),
          customer_account: Schema.optionalKey(
            Schema.String.check(
              Schema.isMaxCodePoints(5000).annotate({
                expected: "a string with at most 5000 code points",
              }),
            ),
          ),
          type: StripeTaxIdPropsSchemaInputResourceInputAlternatives,
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Union([
              ResourceInputJsonSchema,
              StripeTaxIdPropsSchemaInputResourceInputAlternatives_2,
              StripeTaxIdPropsSchemaInputResourceInputAlternatives_3,
            ]),
          ),
        ],
      ).annotate({
        title: "owner_params",
        description:
          "The account or customer the tax ID belongs to. Defaults to `owner[type]=self`.",
      }),
    ),
    type: StripeTaxIdPropsSchemaInputResourceInputAlternatives_1,
    value: Schema.String.annotate({ description: "Value of the tax ID." }),
  }),
  StripeTaxIdResourceSchema,
);
