// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core/resource/model";
import {
  StripeIssuingCardholderPropsSchemaInputResourceInputAlternatives,
  StripeIssuingCardholderPropsSchemaInputResourceInputAlternatives_1,
  StripeIssuingCardholderPropsSchemaInputResourceInputItems,
  StripeIssuingCardholderPropsSchemaInputResourceInputItems_1,
  StripeIssuingCardholderPropsSchemaInputResourceInputProperties,
  StripeIssuingCardholderPropsSchemaInputResourceInputProperties_1,
  StripeIssuingCardholderPropsSchemaInputResourceInputProperties_2,
  StripeIssuingCardholderPropsSchemaInputResourceInputProperties_3,
  StripeIssuingCardholderPropsSchemaInputResourceInputProperties_4,
  StripeIssuingCardholderPropsSchemaInputResourceInputProperties_5,
} from "./StripeIssuingCardholderPropsValidators.js";

export type StripeIssuingCardholderProps = {
  readonly billing: StripeIssuingCardholderPropsSchemaInputResourceInputProperties;
  readonly company?: StripeIssuingCardholderPropsSchemaInputResourceInputProperties_1;
  readonly email?: string;
  readonly expand?: StripeIssuingCardholderPropsSchemaInputResourceInputItems;
  readonly individual?: {
    readonly card_issuing?: StripeIssuingCardholderPropsSchemaInputResourceInputProperties_2;
    readonly dob?: StripeIssuingCardholderPropsSchemaInputResourceInputProperties_3;
    readonly first_name?: string;
    readonly last_name?: string;
    readonly verification?: {
      readonly document?: {
        readonly back?: string;
        readonly front?: string;
      } & { readonly [x: string]: Schema.Json };
    } & { readonly [x: string]: Schema.Json };
  } & { readonly [x: string]: Schema.Json };
  readonly metadata?: StripeIssuingCardholderPropsSchemaInputResourceInputProperties_4;
  readonly name: string;
  readonly phone_number?: string;
  readonly preferred_locales?: StripeIssuingCardholderPropsSchemaInputResourceInputItems_1;
  readonly spending_controls?: StripeIssuingCardholderPropsSchemaInputResourceInputProperties_5;
  readonly status?: StripeIssuingCardholderPropsSchemaInputResourceInputAlternatives;
  readonly type?: StripeIssuingCardholderPropsSchemaInputResourceInputAlternatives_1;
};

export const StripeIssuingCardholderResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "billing",
    resource: "issuing-cardholder",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/IssuingCardholderId"],
  });
export const StripeIssuingCardholderPropsSchema = annotateResourceSchema(
  Schema.Struct({
    billing: StripeIssuingCardholderPropsSchemaInputResourceInputProperties,
    company: Schema.optionalKey(
      StripeIssuingCardholderPropsSchemaInputResourceInputProperties_1,
    ),
    email: Schema.optionalKey(
      Schema.String.annotate({ description: "The cardholder's email address." })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(800).annotate({
            expected: "a string with at most 800 code points",
          }),
        ),
    ),
    expand: Schema.optionalKey(
      StripeIssuingCardholderPropsSchemaInputResourceInputItems,
    ),
    individual: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          card_issuing: Schema.optionalKey(
            StripeIssuingCardholderPropsSchemaInputResourceInputProperties_2,
          ),
          dob: Schema.optionalKey(
            StripeIssuingCardholderPropsSchemaInputResourceInputProperties_3,
          ),
          first_name: Schema.optionalKey(Schema.String),
          last_name: Schema.optionalKey(Schema.String),
          verification: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                document: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      back: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isMaxCodePoints(5000).annotate({
                            expected: "a string with at most 5000 code points",
                          }),
                        ),
                      ),
                      front: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isMaxCodePoints(5000).annotate({
                            expected: "a string with at most 5000 code points",
                          }),
                        ),
                      ),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "person_verification_document_param" }),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "person_verification_param" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "individual_param",
        description: "Additional information about an `individual` cardholder.",
      }),
    ),
    metadata: Schema.optionalKey(
      StripeIssuingCardholderPropsSchemaInputResourceInputProperties_4,
    ),
    name: Schema.String.annotate({
      description:
        "The cardholder's name. This will be printed on cards issued to them. The maximum length of this field is 24 characters. This field cannot contain any special characters or numbers.",
    }),
    phone_number: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The cardholder's phone number. This will be transformed to [E.164](https://en.wikipedia.org/wiki/E.164) if it is not provided in that format already. This is required for all cardholders who will be creating EU cards. See the [3D Secure documentation](https://docs.stripe.com/issuing/3d-secure#when-is-3d-secure-applied) for more details.",
      }),
    ),
    preferred_locales: Schema.optionalKey(
      StripeIssuingCardholderPropsSchemaInputResourceInputItems_1,
    ),
    spending_controls: Schema.optionalKey(
      StripeIssuingCardholderPropsSchemaInputResourceInputProperties_5,
    ),
    status: Schema.optionalKey(
      StripeIssuingCardholderPropsSchemaInputResourceInputAlternatives,
    ),
    type: Schema.optionalKey(
      StripeIssuingCardholderPropsSchemaInputResourceInputAlternatives_1,
    ),
  }),
  StripeIssuingCardholderResourceSchema,
);
