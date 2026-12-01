// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import {
  StripeTaxIdPropsSchemaInputResourceInputAlternatives,
  StripeTaxIdPropsSchemaInputResourceInputAlternatives_1,
  StripeTaxIdPropsSchemaInputResourceInputItems,
} from "./StripeTaxIdPropsValidators.js";

export type StripeTaxIdProps = {
  readonly expand?: StripeTaxIdPropsSchemaInputResourceInputItems;
  readonly owner?: {
    readonly account?: string;
    readonly customer?: string;
    readonly customer_account?: string;
    readonly type: StripeTaxIdPropsSchemaInputResourceInputAlternatives;
  } & { readonly [x: string]: Schema.Json };
  readonly type: StripeTaxIdPropsSchemaInputResourceInputAlternatives_1;
  readonly value: string;
};

export const StripeTaxIdResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "stripe",
  service: "billing",
  resource: "tax-id",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/TaxIdId"],
});
export const StripeTaxIdPropsSchema = annotateResourceSchema(
  Schema.Struct({
    expand: Schema.optionalKey(StripeTaxIdPropsSchemaInputResourceInputItems),
    owner: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          account: Schema.optionalKey(Schema.String),
          customer: Schema.optionalKey(
            Schema.String.check(
              Schema.isMaxCodePoints(5000).annotate({
                expected: "a string with at most 5000 code points",
              }),
            ),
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
            Schema.Json.annotate({ expected: "JSON value" }),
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
