// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripeproduct, Stripeproduct_feature } from "./models/catalog.js";
import {
  Stripedeleted_product,
  Stripedeleted_product_feature,
  Stripeerror,
} from "./models/common.js";
import { schemaPattern_30 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetProductsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    active: Schema.optionalKey(Schema.Boolean),
    created: Schema.optionalKey(
      Schema.Union([
        Schema.StructWithRest(
          Schema.Struct({
            gt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            gte: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            lt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            lte: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "range_query_specs" }),
        Schema.Number.check(Schema.isInt()),
      ]),
    ),
    ending_before: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
    ),
    ids: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
    ),
    limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    shippable: Schema.optionalKey(Schema.Boolean),
    starting_after: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    url: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(5000))),
  }),
);
export type GetProductsInput = typeof GetProductsInput.Type;
export const PostProductsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    active: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether the product is currently available for purchase. Defaults to `true`.",
      }),
    ),
    default_price_data: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          currency: Schema.String.annotate({ format: "currency" }),
          currency_options: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.StructWithRest(
                Schema.Struct({
                  custom_unit_amount: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        enabled: Schema.Boolean,
                        maximum: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0).annotate({
                              expected: "a value greater than or equal to 0",
                            }),
                            Schema.isLessThanOrEqualTo(999999999999).annotate({
                              expected:
                                "a value less than or equal to 999999999999",
                            }),
                          ),
                        ),
                        minimum: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0).annotate({
                              expected: "a value greater than or equal to 0",
                            }),
                            Schema.isLessThanOrEqualTo(999999999999).annotate({
                              expected:
                                "a value less than or equal to 999999999999",
                            }),
                          ),
                        ),
                        preset: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0).annotate({
                              expected: "a value greater than or equal to 0",
                            }),
                            Schema.isLessThanOrEqualTo(999999999999).annotate({
                              expected:
                                "a value less than or equal to 999999999999",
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
                    ).annotate({ title: "custom_unit_amount" }),
                  ),
                  tax_behavior: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("exclusive"),
                      Schema.Literal("inclusive"),
                      Schema.Literal("unspecified"),
                    ]),
                  ),
                  tiers: Schema.optionalKey(
                    Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          flat_amount: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0).annotate({
                                expected: "a value greater than or equal to 0",
                              }),
                              Schema.isLessThanOrEqualTo(
                                99999999999999,
                              ).annotate({
                                expected:
                                  "a value less than or equal to 99999999999999",
                              }),
                            ),
                          ),
                          flat_amount_decimal: Schema.optionalKey(
                            Schema.String.annotate({ format: "decimal" }),
                          ),
                          unit_amount: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0).annotate({
                                expected: "a value greater than or equal to 0",
                              }),
                              Schema.isLessThanOrEqualTo(
                                99999999999999,
                              ).annotate({
                                expected:
                                  "a value less than or equal to 99999999999999",
                              }),
                            ),
                          ),
                          unit_amount_decimal: Schema.optionalKey(
                            Schema.String.annotate({ format: "decimal" }),
                          ),
                          up_to: Schema.Union([
                            Schema.Literal("inf"),
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(1).annotate({
                                expected: "a value greater than or equal to 1",
                              }),
                            ),
                          ]),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({ title: "tier" }),
                    ),
                  ),
                  unit_amount: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(0).annotate({
                        expected: "a value greater than or equal to 0",
                      }),
                      Schema.isLessThanOrEqualTo(99999999999999).annotate({
                        expected:
                          "a value less than or equal to 99999999999999",
                      }),
                    ),
                  ),
                  unit_amount_decimal: Schema.optionalKey(
                    Schema.String.annotate({ format: "decimal" }),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "currency_option" }),
            ).check(
              Schema.isMinProperties(1).annotate({
                expected: "a value with at least 1 entry",
              }),
            ),
          ),
          custom_unit_amount: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                enabled: Schema.Boolean,
                maximum: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0).annotate({
                      expected: "a value greater than or equal to 0",
                    }),
                    Schema.isLessThanOrEqualTo(999999999999).annotate({
                      expected: "a value less than or equal to 999999999999",
                    }),
                  ),
                ),
                minimum: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0).annotate({
                      expected: "a value greater than or equal to 0",
                    }),
                    Schema.isLessThanOrEqualTo(999999999999).annotate({
                      expected: "a value less than or equal to 999999999999",
                    }),
                  ),
                ),
                preset: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0).annotate({
                      expected: "a value greater than or equal to 0",
                    }),
                    Schema.isLessThanOrEqualTo(999999999999).annotate({
                      expected: "a value less than or equal to 999999999999",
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
            ).annotate({ title: "custom_unit_amount" }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.check(Schema.isMaxCodePoints(500)),
            ),
          ),
          recurring: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                interval: Schema.Union([
                  Schema.Literal("day"),
                  Schema.Literal("month"),
                  Schema.Literal("week"),
                  Schema.Literal("year"),
                ]),
                interval_count: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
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
            ).annotate({ title: "recurring_adhoc" }),
          ),
          tax_behavior: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("exclusive"),
              Schema.Literal("inclusive"),
              Schema.Literal("unspecified"),
            ]),
          ),
          unit_amount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
              Schema.isLessThanOrEqualTo(99999999999999).annotate({
                expected: "a value less than or equal to 99999999999999",
              }),
            ),
          ),
          unit_amount_decimal: Schema.optionalKey(
            Schema.String.annotate({ format: "decimal" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "price_data_without_product_with_metadata",
        description:
          "Data used to generate a new [Price](https://docs.stripe.com/api/prices) object. This Price will be set as the default price for this product.",
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The product's description, meant to be displayable to the customer. Use this field to optionally store a long form explanation of the product being sold for your own rendering purposes.",
      }).check(Schema.isMaxCodePoints(40000)),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "An identifier will be randomly generated by Stripe. You can optionally override this ID, but the ID must be unique across all products in your Stripe account.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    images: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(2048),
        ),
      ).annotate({
        description:
          "A list of up to 8 URLs of images for this product, meant to be displayable to the customer.",
      }),
    ),
    marketing_features: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            loss_message: Schema.optionalKey(
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.Literal(""),
              ]),
            ),
            name: Schema.String.check(Schema.isMaxCodePoints(5000)),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "features" }),
      )
        .annotate({
          description:
            "A list of up to 15 marketing features for this product. These are displayed in [pricing tables](https://docs.stripe.com/payments/checkout/pricing-table).",
        })
        .check(Schema.isMaxLength(15)),
    ),
    metadata: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.String.check(Schema.isMaxCodePoints(500)),
      ).annotate({
        description:
          "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.",
      }),
    ),
    name: Schema.String.annotate({
      description:
        "The product's name, meant to be displayable to the customer.",
    }).check(Schema.isMaxCodePoints(5000)),
    package_dimensions: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          height: Schema.Number.check(Schema.isFinite()),
          length: Schema.Number.check(Schema.isFinite()),
          weight: Schema.Number.check(Schema.isFinite()),
          width: Schema.Number.check(Schema.isFinite()),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "package_dimensions_specs",
        description: "The dimensions of this product for shipping purposes.",
      }),
    ),
    shippable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether this product is shipped (i.e., physical goods).",
      }),
    ),
    statement_descriptor: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "An arbitrary string to be displayed on your customer's credit card or bank statement. While most banks display this information consistently, some may display it incorrectly or not at all.\n\nThis may be up to 22 characters. The statement description may not include `<`, `>`, `\\`, `\"`, `'` characters, and will appear on your customer's statement in capital letters. Non-ASCII characters are automatically stripped.\n It must contain at least one letter. Only used for subscription payments.",
      }).check(Schema.isMaxCodePoints(22)),
    ),
    tax_code: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A [tax code](https://docs.stripe.com/tax/tax-categories) ID.",
      }),
    ),
    tax_details: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          performance_location: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
          tax_code: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Literal("")]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "tax_details",
        description:
          "Tax details for this product, including the [tax code](/tax/tax-codes) and an optional performance location.",
      }),
    ),
    unit_label: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A label that represents units of this product. When set, this will be included in customers' receipts, invoices, Checkout, and the customer portal.",
      }).check(Schema.isMaxCodePoints(12)),
    ),
    url: Schema.optionalKey(
      Schema.String.annotate({
        description: "A URL of a publicly-accessible webpage for this product.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
  }),
);
export type PostProductsInput = typeof PostProductsInput.Type;
export const GetProductsSearchInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
    ),
    limit: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    page: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(5000))),
    query: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type GetProductsSearchInput = typeof GetProductsSearchInput.Type;
export const GetProductsIdInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
    ),
    id: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type GetProductsIdInput = typeof GetProductsIdInput.Type;
export const PostProductsIdInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    active: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether the product is available for purchase.",
      }),
    ),
    default_price: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of the [Price](https://docs.stripe.com/api/prices) object that is the default price for this product.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    description: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(Schema.isMaxCodePoints(40000)),
        Schema.Literal(""),
      ]).annotate({
        description:
          "The product's description, meant to be displayable to the customer. Use this field to optionally store a long form explanation of the product being sold for your own rendering purposes.",
      }),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
    ),
    images: Schema.optionalKey(
      Schema.Union([
        Schema.Array(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(2048),
          ),
        ),
        Schema.Literal(""),
      ]).annotate({
        description:
          "A list of up to 8 URLs of images for this product, meant to be displayable to the customer.",
      }),
    ),
    marketing_features: Schema.optionalKey(
      Schema.Union([
        Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              loss_message: Schema.optionalKey(
                Schema.Union([
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                  Schema.Literal(""),
                ]),
              ),
              name: Schema.String.check(Schema.isMaxCodePoints(5000)),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "features" }),
        ).check(Schema.isMaxLength(15)),
        Schema.Literal(""),
      ]).annotate({
        description:
          "A list of up to 15 marketing features for this product. These are displayed in [pricing tables](https://docs.stripe.com/payments/checkout/pricing-table).",
      }),
    ),
    metadata: Schema.optionalKey(
      Schema.Union([
        Schema.Record(
          Schema.String,
          Schema.String.check(Schema.isMaxCodePoints(500)),
        ),
        Schema.Literal(""),
      ]).annotate({
        description:
          "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.",
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The product's name, meant to be displayable to the customer.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    package_dimensions: Schema.optionalKey(
      Schema.Union([
        Schema.StructWithRest(
          Schema.Struct({
            height: Schema.Number.check(Schema.isFinite()),
            length: Schema.Number.check(Schema.isFinite()),
            weight: Schema.Number.check(Schema.isFinite()),
            width: Schema.Number.check(Schema.isFinite()),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "package_dimensions_specs" }),
        Schema.Literal(""),
      ]).annotate({
        description: "The dimensions of this product for shipping purposes.",
      }),
    ),
    shippable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether this product is shipped (i.e., physical goods).",
      }),
    ),
    statement_descriptor: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "An arbitrary string to be displayed on your customer's credit card or bank statement. While most banks display this information consistently, some may display it incorrectly or not at all.\n\nThis may be up to 22 characters. The statement description may not include `<`, `>`, `\\`, `\"`, `'` characters, and will appear on your customer's statement in capital letters. Non-ASCII characters are automatically stripped.\n It must contain at least one letter. May only be set if `type=service`. Only used for subscription payments.",
      }).check(Schema.isMaxCodePoints(22)),
    ),
    tax_code: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Literal("")]).annotate({
        description:
          "A [tax code](https://docs.stripe.com/tax/tax-categories) ID.",
      }),
    ),
    tax_details: Schema.optionalKey(
      Schema.Union([
        Schema.StructWithRest(
          Schema.Struct({
            performance_location: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            tax_code: Schema.optionalKey(
              Schema.Union([Schema.String, Schema.Literal("")]),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "tax_details" }),
        Schema.Literal(""),
      ]).annotate({
        description:
          "Tax details for this product, including the [tax code](/tax/tax-codes) and an optional performance location.",
      }),
    ),
    unit_label: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(Schema.isMaxCodePoints(12)),
        Schema.Literal(""),
      ]).annotate({
        description:
          "A label that represents units of this product. When set, this will be included in customers' receipts, invoices, Checkout, and the customer portal. May only be set if `type=service`.",
      }),
    ),
    url: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(2048),
        ),
        Schema.Literal(""),
      ]).annotate({
        description: "A URL of a publicly-accessible webpage for this product.",
      }),
    ),
    id: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type PostProductsIdInput = typeof PostProductsIdInput.Type;
export const DeleteProductsIdInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type DeleteProductsIdInput = typeof DeleteProductsIdInput.Type;
export const GetProductsProductFeaturesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ending_before: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      product: Schema.String.check(Schema.isMaxCodePoints(5000)),
      starting_after: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
    }),
);
export type GetProductsProductFeaturesInput =
  typeof GetProductsProductFeaturesInput.Type;
export const PostProductsProductFeaturesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      entitlement_feature: Schema.String.annotate({
        description:
          "The ID of the [Feature](https://docs.stripe.com/api/entitlements/feature) object attached to this product.",
      }).check(Schema.isMaxCodePoints(5000)),
      expand: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description:
            "Specifies which fields in the response should be expanded.",
        }),
      ),
      product: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostProductsProductFeaturesInput =
  typeof PostProductsProductFeaturesInput.Type;
export const GetProductsProductFeaturesIdInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      id: Schema.String.check(Schema.isMaxCodePoints(5000)),
      product: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type GetProductsProductFeaturesIdInput =
  typeof GetProductsProductFeaturesIdInput.Type;
export const DeleteProductsProductFeaturesIdInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      id: Schema.String.check(Schema.isMaxCodePoints(5000)),
      product: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type DeleteProductsProductFeaturesIdInput =
  typeof DeleteProductsProductFeaturesIdInput.Type;
export const DeleteProductsIdOutput = /* @__PURE__ */ initializeSchema(
  () => Stripedeleted_product,
);
export type DeleteProductsIdOutput = typeof DeleteProductsIdOutput.Type;
export const DeleteProductsProductFeaturesIdOutput =
  /* @__PURE__ */ initializeSchema(() => Stripedeleted_product_feature);
export type DeleteProductsProductFeaturesIdOutput =
  typeof DeleteProductsProductFeaturesIdOutput.Type;
export const GetProductsProductFeaturesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(Stripeproduct_feature),
        has_more: Schema.Boolean.annotate({
          description:
            "True if this list has another page of items after this one that can be fetched.",
        }),
        object: Schema.Literal("list").annotate({
          description:
            "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        }),
        url: Schema.String.annotate({
          description: "The URL where this list can be accessed.",
        }).check(Schema.isMaxCodePoints(5000)),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      title: "EntitlementsResourceProductFeatureList",
      description: "",
    }),
  );
export type GetProductsProductFeaturesOutput =
  typeof GetProductsProductFeaturesOutput.Type;
export const PostProductsProductFeaturesOutput =
  /* @__PURE__ */ initializeSchema(() => Stripeproduct_feature);
export type PostProductsProductFeaturesOutput =
  typeof PostProductsProductFeaturesOutput.Type;
export const GetProductsProductFeaturesIdOutput =
  PostProductsProductFeaturesOutput;
export type GetProductsProductFeaturesIdOutput =
  typeof GetProductsProductFeaturesIdOutput.Type;
export const GetProductsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.Array(Stripeproduct).annotate({
        description: "Details about each object.",
      }),
      has_more: Schema.Boolean.annotate({
        description:
          "True if this list has another page of items after this one that can be fetched.",
      }),
      object: Schema.Literal("list").annotate({
        description:
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      }),
      url: Schema.String.annotate({
        description: "The URL where this list can be accessed.",
      }).check(Schema.isMaxCodePoints(5000), schemaPattern_30),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "ProductList", description: "" }),
);
export type GetProductsOutput = typeof GetProductsOutput.Type;
export const PostProductsOutput = /* @__PURE__ */ initializeSchema(
  () => Stripeproduct,
);
export type PostProductsOutput = typeof PostProductsOutput.Type;
export const GetProductsSearchOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.Array(Stripeproduct),
      has_more: Schema.Boolean,
      next_page: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
      object: Schema.Literal("search_result").annotate({
        description:
          "String representing the object's type. Objects of the same type share the same value.",
      }),
      total_count: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "The total number of objects that match the query, only accurate up to 10,000.",
        }).check(Schema.isInt()),
      ),
      url: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "SearchResult", description: "" }),
);
export type GetProductsSearchOutput = typeof GetProductsSearchOutput.Type;
export const GetProductsIdOutput = PostProductsOutput;
export type GetProductsIdOutput = typeof GetProductsIdOutput.Type;
export const PostProductsIdOutput = PostProductsOutput;
export type PostProductsIdOutput = typeof PostProductsIdOutput.Type;
export const GetProductsError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetProductsError = typeof GetProductsError.Type;
export const PostProductsError = GetProductsError;
export type PostProductsError = typeof PostProductsError.Type;
export const GetProductsSearchError = GetProductsError;
export type GetProductsSearchError = typeof GetProductsSearchError.Type;
export const GetProductsIdError = GetProductsError;
export type GetProductsIdError = typeof GetProductsIdError.Type;
export const PostProductsIdError = GetProductsError;
export type PostProductsIdError = typeof PostProductsIdError.Type;
export const DeleteProductsIdError = GetProductsError;
export type DeleteProductsIdError = typeof DeleteProductsIdError.Type;
export const GetProductsProductFeaturesError = GetProductsError;
export type GetProductsProductFeaturesError =
  typeof GetProductsProductFeaturesError.Type;
export const PostProductsProductFeaturesError = GetProductsError;
export type PostProductsProductFeaturesError =
  typeof PostProductsProductFeaturesError.Type;
export const GetProductsProductFeaturesIdError = GetProductsError;
export type GetProductsProductFeaturesIdError =
  typeof GetProductsProductFeaturesIdError.Type;
export const DeleteProductsProductFeaturesIdError = GetProductsError;
export type DeleteProductsProductFeaturesIdError =
  typeof DeleteProductsProductFeaturesIdError.Type;

/**
 * The GetProductsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetProductsOperation: StripeOperation & {
  readonly input: typeof GetProductsInput;
  readonly output: typeof GetProductsOutput;
  readonly error: typeof GetProductsError;
} = {
  name: "GetProducts",
  method: "GET",
  path: "/v1/products",
  pathParameters: [],
  queryParameters: [
    "active",
    "created",
    "ending_before",
    "expand",
    "ids",
    "limit",
    "shippable",
    "starting_after",
    "url",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetProductsInput,
  output: GetProductsOutput,
  error: GetProductsError,
};
/**
 * The PostProductsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostProductsOperation: StripeOperation & {
  readonly input: typeof PostProductsInput;
  readonly output: typeof PostProductsOutput;
  readonly error: typeof PostProductsError;
} = {
  name: "PostProducts",
  method: "POST",
  path: "/v1/products",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostProductsInput,
  output: PostProductsOutput,
  error: PostProductsError,
};
/**
 * The GetProductsSearchOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetProductsSearchOperation: StripeOperation & {
  readonly input: typeof GetProductsSearchInput;
  readonly output: typeof GetProductsSearchOutput;
  readonly error: typeof GetProductsSearchError;
} = {
  name: "GetProductsSearch",
  method: "GET",
  path: "/v1/products/search",
  pathParameters: [],
  queryParameters: ["expand", "limit", "page", "query"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetProductsSearchInput,
  output: GetProductsSearchOutput,
  error: GetProductsSearchError,
};
/**
 * The GetProductsIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetProductsIdOperation: StripeOperation & {
  readonly input: typeof GetProductsIdInput;
  readonly output: typeof GetProductsIdOutput;
  readonly error: typeof GetProductsIdError;
} = {
  name: "GetProductsId",
  method: "GET",
  path: "/v1/products/{id}",
  pathParameters: ["id"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetProductsIdInput,
  output: GetProductsIdOutput,
  error: GetProductsIdError,
};
/**
 * The PostProductsIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostProductsIdOperation: StripeOperation & {
  readonly input: typeof PostProductsIdInput;
  readonly output: typeof PostProductsIdOutput;
  readonly error: typeof PostProductsIdError;
} = {
  name: "PostProductsId",
  method: "POST",
  path: "/v1/products/{id}",
  pathParameters: ["id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostProductsIdInput,
  output: PostProductsIdOutput,
  error: PostProductsIdError,
};
/**
 * The DeleteProductsIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const DeleteProductsIdOperation: StripeOperation & {
  readonly input: typeof DeleteProductsIdInput;
  readonly output: typeof DeleteProductsIdOutput;
  readonly error: typeof DeleteProductsIdError;
} = {
  name: "DeleteProductsId",
  method: "DELETE",
  path: "/v1/products/{id}",
  pathParameters: ["id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: DeleteProductsIdInput,
  output: DeleteProductsIdOutput,
  error: DeleteProductsIdError,
};
/**
 * The GetProductsProductFeaturesOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetProductsProductFeaturesOperation: StripeOperation & {
  readonly input: typeof GetProductsProductFeaturesInput;
  readonly output: typeof GetProductsProductFeaturesOutput;
  readonly error: typeof GetProductsProductFeaturesError;
} = {
  name: "GetProductsProductFeatures",
  method: "GET",
  path: "/v1/products/{product}/features",
  pathParameters: ["product"],
  queryParameters: ["ending_before", "expand", "limit", "starting_after"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetProductsProductFeaturesInput,
  output: GetProductsProductFeaturesOutput,
  error: GetProductsProductFeaturesError,
};
/**
 * The PostProductsProductFeaturesOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostProductsProductFeaturesOperation: StripeOperation & {
  readonly input: typeof PostProductsProductFeaturesInput;
  readonly output: typeof PostProductsProductFeaturesOutput;
  readonly error: typeof PostProductsProductFeaturesError;
} = {
  name: "PostProductsProductFeatures",
  method: "POST",
  path: "/v1/products/{product}/features",
  pathParameters: ["product"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostProductsProductFeaturesInput,
  output: PostProductsProductFeaturesOutput,
  error: PostProductsProductFeaturesError,
};
/**
 * The GetProductsProductFeaturesIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetProductsProductFeaturesIdOperation: StripeOperation & {
  readonly input: typeof GetProductsProductFeaturesIdInput;
  readonly output: typeof GetProductsProductFeaturesIdOutput;
  readonly error: typeof GetProductsProductFeaturesIdError;
} = {
  name: "GetProductsProductFeaturesId",
  method: "GET",
  path: "/v1/products/{product}/features/{id}",
  pathParameters: ["id", "product"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetProductsProductFeaturesIdInput,
  output: GetProductsProductFeaturesIdOutput,
  error: GetProductsProductFeaturesIdError,
};
/**
 * The DeleteProductsProductFeaturesIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const DeleteProductsProductFeaturesIdOperation: StripeOperation & {
  readonly input: typeof DeleteProductsProductFeaturesIdInput;
  readonly output: typeof DeleteProductsProductFeaturesIdOutput;
  readonly error: typeof DeleteProductsProductFeaturesIdError;
} = {
  name: "DeleteProductsProductFeaturesId",
  method: "DELETE",
  path: "/v1/products/{product}/features/{id}",
  pathParameters: ["id", "product"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: DeleteProductsProductFeaturesIdInput,
  output: DeleteProductsProductFeaturesIdOutput,
  error: DeleteProductsProductFeaturesIdError,
};
/**
 * The makeProductsClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeProductsClient = /* @__PURE__ */ Effect.gen(function* () {
  const client = yield* StripeClient;
  /**
   * The GetProducts function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetProducts = Effect.fn("products.GetProducts")(function* (
    input: GetProductsInput,
  ) {
    const response: GetProductsOutput = yield* client.invoke(
      GetProductsOperation,
      input,
    );
    return response;
  });
  /**
   * The PostProducts function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostProducts = Effect.fn("products.PostProducts")(function* (
    input: PostProductsInput,
  ) {
    const response: PostProductsOutput = yield* client.invoke(
      PostProductsOperation,
      input,
    );
    return response;
  });
  /**
   * The GetProductsSearch function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetProductsSearch = Effect.fn("products.GetProductsSearch")(function* (
    input: GetProductsSearchInput,
  ) {
    const response: GetProductsSearchOutput = yield* client.invoke(
      GetProductsSearchOperation,
      input,
    );
    return response;
  });
  /**
   * The GetProductsId function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetProductsId = Effect.fn("products.GetProductsId")(function* (
    input: GetProductsIdInput,
  ) {
    const response: GetProductsIdOutput = yield* client.invoke(
      GetProductsIdOperation,
      input,
    );
    return response;
  });
  /**
   * The PostProductsId function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostProductsId = Effect.fn("products.PostProductsId")(function* (
    input: PostProductsIdInput,
  ) {
    const response: PostProductsIdOutput = yield* client.invoke(
      PostProductsIdOperation,
      input,
    );
    return response;
  });
  /**
   * The DeleteProductsId function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const DeleteProductsId = Effect.fn("products.DeleteProductsId")(function* (
    input: DeleteProductsIdInput,
  ) {
    const response: DeleteProductsIdOutput = yield* client.invoke(
      DeleteProductsIdOperation,
      input,
    );
    return response;
  });
  /**
   * The GetProductsProductFeatures function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetProductsProductFeatures = Effect.fn(
    "products.GetProductsProductFeatures",
  )(function* (input: GetProductsProductFeaturesInput) {
    const response: GetProductsProductFeaturesOutput = yield* client.invoke(
      GetProductsProductFeaturesOperation,
      input,
    );
    return response;
  });
  /**
   * The PostProductsProductFeatures function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostProductsProductFeatures = Effect.fn(
    "products.PostProductsProductFeatures",
  )(function* (input: PostProductsProductFeaturesInput) {
    const response: PostProductsProductFeaturesOutput = yield* client.invoke(
      PostProductsProductFeaturesOperation,
      input,
    );
    return response;
  });
  /**
   * The GetProductsProductFeaturesId function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetProductsProductFeaturesId = Effect.fn(
    "products.GetProductsProductFeaturesId",
  )(function* (input: GetProductsProductFeaturesIdInput) {
    const response: GetProductsProductFeaturesIdOutput = yield* client.invoke(
      GetProductsProductFeaturesIdOperation,
      input,
    );
    return response;
  });
  /**
   * The DeleteProductsProductFeaturesId function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const DeleteProductsProductFeaturesId = Effect.fn(
    "products.DeleteProductsProductFeaturesId",
  )(function* (input: DeleteProductsProductFeaturesIdInput) {
    const response: DeleteProductsProductFeaturesIdOutput =
      yield* client.invoke(DeleteProductsProductFeaturesIdOperation, input);
    return response;
  });
  return {
    GetProducts,
    PostProducts,
    GetProductsSearch,
    GetProductsId,
    PostProductsId,
    DeleteProductsId,
    GetProductsProductFeatures,
    PostProductsProductFeatures,
    GetProductsProductFeaturesId,
    DeleteProductsProductFeaturesId,
  };
});
