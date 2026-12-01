// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  type ResourceEntity,
  type ResourceInputJson,
  ResourceInputJsonSchema,
  ResourceReferenceSchema,
} from "../../../../../core/resource/model.js";

export type StripeBillingAlertPropsSchemaInputResourceInputItems =
  globalThis.ReadonlyArray<string>;
export type StripeBillingAlertPropsSchemaInputResourceInputAlternatives =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "customer";
  }>;
export type StripeBillingAlertPropsSchemaInputResourceInputItems_1 =
  globalThis.ReadonlyArray<
    {
      readonly customer?: StripeBillingAlertPropsSchemaInputResourceInputAlternatives;
      readonly type: "customer";
    } & {
      readonly [x: string]:
        | ResourceInputJson
        | StripeBillingAlertPropsSchemaInputResourceInputAlternatives;
    }
  >;
export type StripeBillingAlertPropsSchemaInputResourceInputAlternatives_1 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "billing-meter";
  }>;

export const StripeBillingAlertPropsSchemaInputResourceInputItems =
  Schema.Array(
    Schema.String.check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ).annotate({
    description: "Specifies which fields in the response should be expanded.",
  });
export const StripeBillingAlertPropsSchemaInputResourceInputAlternatives =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("customer"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["CustomerId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeBillingAlertPropsSchemaInputResourceInputItems_1 =
  Schema.Array(
    Schema.StructWithRest(
      Schema.Struct({
        customer: Schema.optionalKey(
          StripeBillingAlertPropsSchemaInputResourceInputAlternatives,
        ),
        type: Schema.Literal("customer"),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Union([
            ResourceInputJsonSchema,
            StripeBillingAlertPropsSchemaInputResourceInputAlternatives,
          ]),
        ),
      ],
    ).annotate({ title: "usage_alert_filter" }),
  );
export const StripeBillingAlertPropsSchemaInputResourceInputAlternatives_1 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("billing-meter"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["BillingMeterId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
