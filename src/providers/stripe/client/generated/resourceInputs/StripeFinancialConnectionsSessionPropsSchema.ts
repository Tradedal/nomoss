// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import {
  StripeFinancialConnectionsSessionPropsSchemaInputResourceInputAlternatives,
  StripeFinancialConnectionsSessionPropsSchemaInputResourceInputItems,
  StripeFinancialConnectionsSessionPropsSchemaInputResourceInputItems_1,
  StripeFinancialConnectionsSessionPropsSchemaInputResourceInputItems_2,
  StripeFinancialConnectionsSessionPropsSchemaInputResourceInputProperties,
  StripeFinancialConnectionsSessionPropsSchemaInputResourceInputProperties_1,
  StripeFinancialConnectionsSessionPropsSchemaInputResourceInputProperties_2,
} from "./StripeFinancialConnectionsSessionPropsValidators.js";

export type StripeFinancialConnectionsSessionProps = {
  readonly account_holder: {
    readonly account?: string;
    readonly customer?: string;
    readonly customer_account?: string;
    readonly type: StripeFinancialConnectionsSessionPropsSchemaInputResourceInputAlternatives;
  } & { readonly [x: string]: Schema.Json };
  readonly expand?: StripeFinancialConnectionsSessionPropsSchemaInputResourceInputItems;
  readonly filters?: StripeFinancialConnectionsSessionPropsSchemaInputResourceInputProperties;
  readonly limits?: StripeFinancialConnectionsSessionPropsSchemaInputResourceInputProperties_1;
  readonly manual_entry?: StripeFinancialConnectionsSessionPropsSchemaInputResourceInputProperties_2;
  readonly permissions: StripeFinancialConnectionsSessionPropsSchemaInputResourceInputItems_1;
  readonly prefetch?: StripeFinancialConnectionsSessionPropsSchemaInputResourceInputItems_2;
  readonly return_url?: string;
};

export const StripeFinancialConnectionsSessionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "billing",
    resource: "financial-connections-session",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/FinancialConnectionsSessionId"],
  });
export const StripeFinancialConnectionsSessionPropsSchema =
  annotateResourceSchema(
    Schema.Struct({
      account_holder: Schema.StructWithRest(
        Schema.Struct({
          account: Schema.optionalKey(
            Schema.String.check(
              Schema.isMaxCodePoints(5000).annotate({
                expected: "a string with at most 5000 code points",
              }),
            ),
          ),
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
          type: StripeFinancialConnectionsSessionPropsSchemaInputResourceInputAlternatives,
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "accountholder_params",
        description: "The account holder to link accounts for.",
      }),
      expand: Schema.optionalKey(
        StripeFinancialConnectionsSessionPropsSchemaInputResourceInputItems,
      ),
      filters: Schema.optionalKey(
        StripeFinancialConnectionsSessionPropsSchemaInputResourceInputProperties,
      ),
      limits: Schema.optionalKey(
        StripeFinancialConnectionsSessionPropsSchemaInputResourceInputProperties_1,
      ),
      manual_entry: Schema.optionalKey(
        StripeFinancialConnectionsSessionPropsSchemaInputResourceInputProperties_2,
      ),
      permissions:
        StripeFinancialConnectionsSessionPropsSchemaInputResourceInputItems_1,
      prefetch: Schema.optionalKey(
        StripeFinancialConnectionsSessionPropsSchemaInputResourceInputItems_2,
      ),
      return_url: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "For webview integrations only. Upon completing OAuth login in the native browser, the user will be redirected to this URL to return to your app.",
        }).check(
          Schema.isMaxCodePoints(5000).annotate({
            expected: "a string with at most 5000 code points",
          }),
        ),
      ),
    }),
    StripeFinancialConnectionsSessionResourceSchema,
  );
