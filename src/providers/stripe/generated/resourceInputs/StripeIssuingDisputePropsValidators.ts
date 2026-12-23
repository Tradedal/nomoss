// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  type ResourceEntity,
  type ResourceInputJson,
  ResourceInputJsonSchema,
  ResourceReferenceSchema,
} from "nomoss/core/resource/model";

export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives =
  | number
  | "";
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_1 =
  | boolean
  | "";
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_2 =
  | string
  | "";
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_3 =
  | number
  | "";
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_4 =
  | string
  | "";
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_5 =
  | string
  | "";
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_6 =
  | ""
  | "merchandise"
  | "service";
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_7 =
  | ""
  | "merchant_rejected"
  | "successful";
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_8 =
  | number
  | "";
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_9 =
  | string
  | "";
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_10 =
  | string
  | "";
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_11 =
  | string
  | "";
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_12 =
  | number
  | "";
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_13 =
  | string
  | "";
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_14 =
  | ""
  | "merchant_rejected"
  | "successful";
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_15 =
  | number
  | "";
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_16 =
  | string
  | "";
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_17 =
  | number
  | "";
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_18 =
  | string
  | "";
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_19 =
  | string
  | "";
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_20 =
  | ""
  | "merchandise"
  | "service";
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_21 =
  | string
  | "";
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_22 =
  | string
  | "";
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_23 =
  | ""
  | "merchandise"
  | "service";
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_24 =
  | "canceled"
  | "duplicate"
  | "fraudulent"
  | "merchandise_not_as_described"
  | "no_valid_authorization"
  | "not_received"
  | "other"
  | "service_not_as_described";
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_25 =
  | number
  | "";
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_26 =
  | string
  | "";
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_27 =
  | string
  | "";
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_28 =
  | number
  | "";
export type StripeIssuingDisputePropsSchemaInputResourceInputItems =
  globalThis.ReadonlyArray<string>;
export type StripeIssuingDisputePropsSchemaInputResourceInputProperties = {
  readonly [x: string]: string;
};
export type StripeIssuingDisputePropsSchemaInputResourceInputProperties_1 = {
  readonly received_debit: string;
} & { readonly [x: string]: Schema.Json };
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_30 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "file";
  }>;
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_29 =
  | ({
      readonly additional_documentation?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_30;
      readonly canceled_at?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives;
      readonly cancellation_policy_provided?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_1;
      readonly cancellation_reason?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_2;
      readonly expected_at?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_3;
      readonly explanation?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_4;
      readonly product_description?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_5;
      readonly product_type?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_6;
      readonly return_status?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_7;
      readonly returned_at?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_8;
    } & {
      readonly [x: string]:
        | ResourceInputJson
        | StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_30;
    })
  | "";
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_32 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "file";
  }>;
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_33 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "file";
  }>;
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_34 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "file";
  }>;
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_35 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "file";
  }>;
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_31 =
  | ({
      readonly additional_documentation?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_32;
      readonly card_statement?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_33;
      readonly cash_receipt?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_34;
      readonly check_image?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_35;
      readonly explanation?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_9;
      readonly original_transaction?: string;
    } & {
      readonly [x: string]:
        | ResourceInputJson
        | StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_32
        | StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_33
        | StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_34
        | StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_35;
    })
  | "";
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_37 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "file";
  }>;
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_36 =
  | ({
      readonly additional_documentation?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_37;
      readonly explanation?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_10;
    } & {
      readonly [x: string]:
        | ResourceInputJson
        | StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_37;
    })
  | "";
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_39 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "file";
  }>;
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_38 =
  | ({
      readonly additional_documentation?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_39;
      readonly explanation?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_11;
      readonly received_at?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_12;
      readonly return_description?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_13;
      readonly return_status?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_14;
      readonly returned_at?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_15;
    } & {
      readonly [x: string]:
        | ResourceInputJson
        | StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_39;
    })
  | "";
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_41 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "file";
  }>;
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_40 =
  | ({
      readonly additional_documentation?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_41;
      readonly explanation?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_16;
    } & {
      readonly [x: string]:
        | ResourceInputJson
        | StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_41;
    })
  | "";
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_43 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "file";
  }>;
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_42 =
  | ({
      readonly additional_documentation?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_43;
      readonly expected_at?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_17;
      readonly explanation?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_18;
      readonly product_description?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_19;
      readonly product_type?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_20;
    } & {
      readonly [x: string]:
        | ResourceInputJson
        | StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_43;
    })
  | "";
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_45 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "file";
  }>;
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_44 =
  | ({
      readonly additional_documentation?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_45;
      readonly explanation?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_21;
      readonly product_description?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_22;
      readonly product_type?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_23;
    } & {
      readonly [x: string]:
        | ResourceInputJson
        | StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_45;
    })
  | "";
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_47 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "file";
  }>;
export type StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_46 =
  | ({
      readonly additional_documentation?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_47;
      readonly canceled_at?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_25;
      readonly cancellation_reason?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_26;
      readonly explanation?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_27;
      readonly received_at?: StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_28;
    } & {
      readonly [x: string]:
        | ResourceInputJson
        | StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_47;
    })
  | "";

export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives =
  Schema.Union([
    Schema.Number.annotate({ format: "unix-time" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    Schema.Literal(""),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_1 =
  Schema.Union([Schema.Boolean, Schema.Literal("")]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_2 =
  Schema.Union([
    Schema.String.check(
      Schema.isMaxCodePoints(2500).annotate({
        expected: "a string with at most 2500 code points",
      }),
    ),
    Schema.Literal(""),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_3 =
  Schema.Union([
    Schema.Number.annotate({ format: "unix-time" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    Schema.Literal(""),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_4 =
  Schema.Union([
    Schema.String.check(
      Schema.isMaxCodePoints(2500).annotate({
        expected: "a string with at most 2500 code points",
      }),
    ),
    Schema.Literal(""),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_5 =
  Schema.Union([
    Schema.String.check(
      Schema.isMaxCodePoints(2500).annotate({
        expected: "a string with at most 2500 code points",
      }),
    ),
    Schema.Literal(""),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_6 =
  Schema.Literals(["", "merchandise", "service"]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_7 =
  Schema.Literals(["", "merchant_rejected", "successful"]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_8 =
  Schema.Union([
    Schema.Number.annotate({ format: "unix-time" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    Schema.Literal(""),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_9 =
  Schema.Union([
    Schema.String.check(
      Schema.isMaxCodePoints(2500).annotate({
        expected: "a string with at most 2500 code points",
      }),
    ),
    Schema.Literal(""),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_10 =
  Schema.Union([
    Schema.String.check(
      Schema.isMaxCodePoints(2500).annotate({
        expected: "a string with at most 2500 code points",
      }),
    ),
    Schema.Literal(""),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_11 =
  Schema.Union([
    Schema.String.check(
      Schema.isMaxCodePoints(2500).annotate({
        expected: "a string with at most 2500 code points",
      }),
    ),
    Schema.Literal(""),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_12 =
  Schema.Union([
    Schema.Number.annotate({ format: "unix-time" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    Schema.Literal(""),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_13 =
  Schema.Union([
    Schema.String.check(
      Schema.isMaxCodePoints(2500).annotate({
        expected: "a string with at most 2500 code points",
      }),
    ),
    Schema.Literal(""),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_14 =
  Schema.Literals(["", "merchant_rejected", "successful"]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_15 =
  Schema.Union([
    Schema.Number.annotate({ format: "unix-time" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    Schema.Literal(""),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_16 =
  Schema.Union([
    Schema.String.check(
      Schema.isMaxCodePoints(2500).annotate({
        expected: "a string with at most 2500 code points",
      }),
    ),
    Schema.Literal(""),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_17 =
  Schema.Union([
    Schema.Number.annotate({ format: "unix-time" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    Schema.Literal(""),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_18 =
  Schema.Union([
    Schema.String.check(
      Schema.isMaxCodePoints(2500).annotate({
        expected: "a string with at most 2500 code points",
      }),
    ),
    Schema.Literal(""),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_19 =
  Schema.Union([
    Schema.String.check(
      Schema.isMaxCodePoints(2500).annotate({
        expected: "a string with at most 2500 code points",
      }),
    ),
    Schema.Literal(""),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_20 =
  Schema.Literals(["", "merchandise", "service"]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_21 =
  Schema.Union([
    Schema.String.check(
      Schema.isMaxCodePoints(2500).annotate({
        expected: "a string with at most 2500 code points",
      }),
    ),
    Schema.Literal(""),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_22 =
  Schema.Union([
    Schema.String.check(
      Schema.isMaxCodePoints(2500).annotate({
        expected: "a string with at most 2500 code points",
      }),
    ),
    Schema.Literal(""),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_23 =
  Schema.Literals(["", "merchandise", "service"]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_24 =
  Schema.Literals([
    "canceled",
    "duplicate",
    "fraudulent",
    "merchandise_not_as_described",
    "no_valid_authorization",
    "not_received",
    "other",
    "service_not_as_described",
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_25 =
  Schema.Union([
    Schema.Number.annotate({ format: "unix-time" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    Schema.Literal(""),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_26 =
  Schema.Union([
    Schema.String.check(
      Schema.isMaxCodePoints(2500).annotate({
        expected: "a string with at most 2500 code points",
      }),
    ),
    Schema.Literal(""),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_27 =
  Schema.Union([
    Schema.String.check(
      Schema.isMaxCodePoints(2500).annotate({
        expected: "a string with at most 2500 code points",
      }),
    ),
    Schema.Literal(""),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_28 =
  Schema.Union([
    Schema.Number.annotate({ format: "unix-time" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    Schema.Literal(""),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputItems =
  Schema.Array(
    Schema.String.check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ).annotate({
    description: "Specifies which fields in the response should be expanded.",
  });
export const StripeIssuingDisputePropsSchemaInputResourceInputProperties =
  Schema.Record(
    Schema.String,
    Schema.String.check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ).annotate({
    description:
      "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.",
  });
export const StripeIssuingDisputePropsSchemaInputResourceInputProperties_1 =
  Schema.StructWithRest(
    Schema.Struct({
      received_debit: Schema.String.check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    title: "treasury_param",
    description: "Params for disputes related to Treasury FinancialAccounts",
  });
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_30 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("file"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["FileId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_29 =
  Schema.Union([
    Schema.StructWithRest(
      Schema.Struct({
        additional_documentation: Schema.optionalKey(
          StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_30,
        ),
        canceled_at: Schema.optionalKey(
          StripeIssuingDisputePropsSchemaInputResourceInputAlternatives,
        ),
        cancellation_policy_provided: Schema.optionalKey(
          StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_1,
        ),
        cancellation_reason: Schema.optionalKey(
          StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_2,
        ),
        expected_at: Schema.optionalKey(
          StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_3,
        ),
        explanation: Schema.optionalKey(
          StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_4,
        ),
        product_description: Schema.optionalKey(
          StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_5,
        ),
        product_type: Schema.optionalKey(
          StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_6,
        ),
        return_status: Schema.optionalKey(
          StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_7,
        ),
        returned_at: Schema.optionalKey(
          StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_8,
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Union([
            ResourceInputJsonSchema,
            StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_30,
          ]),
        ),
      ],
    ).annotate({ title: "canceled" }),
    Schema.Literal(""),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_32 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("file"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["FileId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_33 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("file"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["FileId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_34 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("file"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["FileId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_35 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("file"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["FileId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_31 =
  Schema.Union([
    Schema.StructWithRest(
      Schema.Struct({
        additional_documentation: Schema.optionalKey(
          StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_32,
        ),
        card_statement: Schema.optionalKey(
          StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_33,
        ),
        cash_receipt: Schema.optionalKey(
          StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_34,
        ),
        check_image: Schema.optionalKey(
          StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_35,
        ),
        explanation: Schema.optionalKey(
          StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_9,
        ),
        original_transaction: Schema.optionalKey(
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
          Schema.Union([
            ResourceInputJsonSchema,
            StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_32,
            StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_33,
            StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_34,
            StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_35,
          ]),
        ),
      ],
    ).annotate({ title: "duplicate" }),
    Schema.Literal(""),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_37 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("file"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["FileId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_36 =
  Schema.Union([
    Schema.StructWithRest(
      Schema.Struct({
        additional_documentation: Schema.optionalKey(
          StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_37,
        ),
        explanation: Schema.optionalKey(
          StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_10,
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Union([
            ResourceInputJsonSchema,
            StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_37,
          ]),
        ),
      ],
    ).annotate({ title: "fraudulent" }),
    Schema.Literal(""),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_39 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("file"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["FileId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_38 =
  Schema.Union([
    Schema.StructWithRest(
      Schema.Struct({
        additional_documentation: Schema.optionalKey(
          StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_39,
        ),
        explanation: Schema.optionalKey(
          StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_11,
        ),
        received_at: Schema.optionalKey(
          StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_12,
        ),
        return_description: Schema.optionalKey(
          StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_13,
        ),
        return_status: Schema.optionalKey(
          StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_14,
        ),
        returned_at: Schema.optionalKey(
          StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_15,
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Union([
            ResourceInputJsonSchema,
            StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_39,
          ]),
        ),
      ],
    ).annotate({ title: "merchandise_not_as_described" }),
    Schema.Literal(""),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_41 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("file"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["FileId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_40 =
  Schema.Union([
    Schema.StructWithRest(
      Schema.Struct({
        additional_documentation: Schema.optionalKey(
          StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_41,
        ),
        explanation: Schema.optionalKey(
          StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_16,
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Union([
            ResourceInputJsonSchema,
            StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_41,
          ]),
        ),
      ],
    ).annotate({ title: "no_valid_authorization" }),
    Schema.Literal(""),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_43 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("file"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["FileId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_42 =
  Schema.Union([
    Schema.StructWithRest(
      Schema.Struct({
        additional_documentation: Schema.optionalKey(
          StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_43,
        ),
        expected_at: Schema.optionalKey(
          StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_17,
        ),
        explanation: Schema.optionalKey(
          StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_18,
        ),
        product_description: Schema.optionalKey(
          StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_19,
        ),
        product_type: Schema.optionalKey(
          StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_20,
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Union([
            ResourceInputJsonSchema,
            StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_43,
          ]),
        ),
      ],
    ).annotate({ title: "not_received" }),
    Schema.Literal(""),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_45 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("file"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["FileId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_44 =
  Schema.Union([
    Schema.StructWithRest(
      Schema.Struct({
        additional_documentation: Schema.optionalKey(
          StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_45,
        ),
        explanation: Schema.optionalKey(
          StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_21,
        ),
        product_description: Schema.optionalKey(
          StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_22,
        ),
        product_type: Schema.optionalKey(
          StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_23,
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Union([
            ResourceInputJsonSchema,
            StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_45,
          ]),
        ),
      ],
    ).annotate({ title: "other" }),
    Schema.Literal(""),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_47 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("file"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["FileId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_46 =
  Schema.Union([
    Schema.StructWithRest(
      Schema.Struct({
        additional_documentation: Schema.optionalKey(
          StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_47,
        ),
        canceled_at: Schema.optionalKey(
          StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_25,
        ),
        cancellation_reason: Schema.optionalKey(
          StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_26,
        ),
        explanation: Schema.optionalKey(
          StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_27,
        ),
        received_at: Schema.optionalKey(
          StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_28,
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Union([
            ResourceInputJsonSchema,
            StripeIssuingDisputePropsSchemaInputResourceInputAlternatives_47,
          ]),
        ),
      ],
    ).annotate({ title: "service_not_as_described" }),
    Schema.Literal(""),
  ]);
