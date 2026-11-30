// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  annotateResourceSchema,
  type ResourceEntity,
  type ResourceInputJson,
  ResourceInputJsonSchema,
  ResourceReferenceSchema,
} from "../../../../../core/resource/model.js";
import { StripeProductCatalogTrialOfferResourceSchema } from "./StripeProductCatalogTrialOfferPropsSchema.js";
import {
  StripeProductCatalogTrialOfferPropsSchemaInputResourceInputItems,
  StripeProductCatalogTrialOfferPropsSchemaInputResourceInputProperties,
  StripeProductCatalogTrialOfferPropsSchemaInputResourceInputProperties_1,
} from "./StripeProductCatalogTrialOfferPropsValidators.js";

export type StripeProductCatalogTrialOfferPropsEntity = {
  readonly active?: boolean;
  readonly duration: StripeProductCatalogTrialOfferPropsSchemaInputResourceInputProperties;
  readonly end_behavior: {
    readonly transition: StripeProductCatalogTrialOfferPropsSchemaInputResourceInputProperties_1;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripeProductCatalogTrialOfferPropsSchemaInputResourceInputProperties_1;
  };
  readonly expand?: StripeProductCatalogTrialOfferPropsSchemaInputResourceInputItems;
  readonly nickname?: string;
  readonly price: ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "price";
  }>;
};

export const StripeProductCatalogTrialOfferPropsEntitySchema =
  annotateResourceSchema(
    Schema.Struct({
      active: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Whether the trial offer can be used for new subscriptions. Defaults to true.",
        }),
      ),
      duration:
        StripeProductCatalogTrialOfferPropsSchemaInputResourceInputProperties,
      end_behavior: Schema.StructWithRest(
        Schema.Struct({
          transition:
            StripeProductCatalogTrialOfferPropsSchemaInputResourceInputProperties_1,
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Union([
              ResourceInputJsonSchema,
              StripeProductCatalogTrialOfferPropsSchemaInputResourceInputProperties_1,
            ]),
          ),
        ],
      ).annotate({
        title: "trial_offer_end_behavior_param",
        description: "Define behavior that occurs at the end of the trial.",
      }),
      expand: Schema.optionalKey(
        StripeProductCatalogTrialOfferPropsSchemaInputResourceInputItems,
      ),
      nickname: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "A brief description of the trial offer, hidden from customers.",
        }).check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        ),
      ),
      price: Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("stripe"),
              service: Schema.Literal("billing"),
              resource: Schema.Literal("price"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["PriceId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
      ]),
    }),
    StripeProductCatalogTrialOfferResourceSchema,
  );
