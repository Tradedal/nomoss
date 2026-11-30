// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "../../../../../core/resource/model.js";
import {
  StripeIssuingPersonalizationDesignPropsSchemaInputResourceInputItems,
  StripeIssuingPersonalizationDesignPropsSchemaInputResourceInputProperties,
  StripeIssuingPersonalizationDesignPropsSchemaInputResourceInputProperties_1,
  StripeIssuingPersonalizationDesignPropsSchemaInputResourceInputProperties_2,
} from "./StripeIssuingPersonalizationDesignPropsValidators.js";

export type StripeIssuingPersonalizationDesignProps = {
  readonly card_logo?: string;
  readonly carrier_text?: StripeIssuingPersonalizationDesignPropsSchemaInputResourceInputProperties;
  readonly expand?: StripeIssuingPersonalizationDesignPropsSchemaInputResourceInputItems;
  readonly lookup_key?: string;
  readonly metadata?: StripeIssuingPersonalizationDesignPropsSchemaInputResourceInputProperties_1;
  readonly name?: string;
  readonly physical_bundle: string;
  readonly preferences?: StripeIssuingPersonalizationDesignPropsSchemaInputResourceInputProperties_2;
  readonly transfer_lookup_key?: boolean;
};

export const StripeIssuingPersonalizationDesignResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "billing",
    resource: "issuing-personalization-design",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/IssuingPersonalizationDesignId"],
  });
export const StripeIssuingPersonalizationDesignPropsSchema =
  annotateResourceSchema(
    Schema.Struct({
      card_logo: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The file for the card logo, for use with physical bundles that support card logos. Must have a `purpose` value of `issuing_logo`.",
        }),
      ),
      carrier_text: Schema.optionalKey(
        StripeIssuingPersonalizationDesignPropsSchemaInputResourceInputProperties,
      ),
      expand: Schema.optionalKey(
        StripeIssuingPersonalizationDesignPropsSchemaInputResourceInputItems,
      ),
      lookup_key: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "A lookup key used to retrieve personalization designs dynamically from a static string. This may be up to 200 characters.",
        }).check(
          Schema.isMaxCodePoints(200).annotate({
            expected: "a string with at most 200 code points",
          }),
        ),
      ),
      metadata: Schema.optionalKey(
        StripeIssuingPersonalizationDesignPropsSchemaInputResourceInputProperties_1,
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({ description: "Friendly display name." }).check(
          Schema.isMaxCodePoints(200).annotate({
            expected: "a string with at most 200 code points",
          }),
        ),
      ),
      physical_bundle: Schema.String.annotate({
        description:
          "The physical bundle object belonging to this personalization design.",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
      preferences: Schema.optionalKey(
        StripeIssuingPersonalizationDesignPropsSchemaInputResourceInputProperties_2,
      ),
      transfer_lookup_key: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "If set to true, will atomically remove the lookup key from the existing personalization design, and assign it to this personalization design.",
        }),
      ),
    }),
    StripeIssuingPersonalizationDesignResourceSchema,
  );
