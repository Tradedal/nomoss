// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Function as Fn, Schema } from "effect";
import { schemaPattern_14, schemaPattern_54 } from "../schemaPatterns.js";
import {
  Stripeaccount,
  Stripeaccount_capability_future_requirements,
  Stripeaccount_capability_requirements,
  Stripeaccount_requirements_alternative,
  Stripeaccount_requirements_error,
} from "./accounts.js";
import {
  Stripebilling_bill_resource_invoicing_lines_parents_invoice_line_item_parent,
  Stripebilling_bill_resource_invoicing_pricing_pricing,
  Stripebilling_bill_resource_invoicing_taxes_tax,
  Stripebilling_clocks_resource_status_details_status_details,
  Stripebilling_credit_balance_transaction,
  Stripebilling_feedback_option,
  Stripebilling_meter,
} from "./billing.js";
import {
  Stripeprice,
  Stripeprice_tier,
  Stripetax_code,
  Stripetax_rate,
} from "./catalog.js";
import { Stripecharge, Striperefund } from "./charges.js";
import {
  Stripecustomer,
  Stripecustomer_acceptance,
  Stripecustomer_balance_customer_balance_settings,
  Stripecustomer_balance_transaction,
  Stripedeleted_customer,
} from "./customers.js";
import {
  Stripeinvoice,
  Stripeinvoice_item_proration_credited_items,
  Stripeinvoice_line_item_period,
  Stripeinvoice_setting_quote_setting,
  Stripeinvoices_resource_pretax_credit_amount,
  Stripeinvoices_resource_shipping_cost,
} from "./invoices.js";
import { Stripepayment_intent } from "./paymentIntents.js";
import { Stripepayment_method_details_passthrough_card } from "./paymentMethodDetails.js";
import {
  Stripepayment_method_options_customer_balance_eu_bank_account,
  Stripepayment_method_options_mandate_options_pix,
} from "./paymentMethodOptions.js";
import {
  Stripepayment_method,
  Stripepayment_method_config_biz_payment_method_configuration_details,
} from "./paymentMethods.js";
import {
  Stripebank_account,
  Stripebank_connections_resource_account_number_details,
  Stripebank_connections_resource_account_status_details,
  Stripebank_connections_resource_accountholder,
  Stripebank_connections_resource_balance,
  Stripebank_connections_resource_balance_refresh,
  Stripebank_connections_resource_link_account_session_filters,
  Stripebank_connections_resource_link_account_session_limits,
  Stripebank_connections_resource_link_account_session_manual_entry,
  Stripebank_connections_resource_ownership_refresh,
  Stripebank_connections_resource_transaction_refresh,
  Stripecard,
  Stripecard_mandate_payment_method_details,
  Stripetoken,
} from "./paymentSources.js";
import {
  Stripepayment_flows_payment_intent_presentment_details,
  Stripepayment_flows_private_payment_methods_financial_connections_common_linked_account_options_filters,
  Stripepayment_link,
  Stripepayment_pages_checkout_session_adaptive_pricing,
  Stripepayment_pages_checkout_session_after_expiration,
  Stripepayment_pages_checkout_session_automatic_tax,
  Stripepayment_pages_checkout_session_branding_settings,
  Stripepayment_pages_checkout_session_collected_information,
  Stripepayment_pages_checkout_session_consent,
  Stripepayment_pages_checkout_session_consent_collection,
  Stripepayment_pages_checkout_session_currency_conversion,
  Stripepayment_pages_checkout_session_custom_fields,
  Stripepayment_pages_checkout_session_custom_text,
  Stripepayment_pages_checkout_session_customer_details,
  Stripepayment_pages_checkout_session_discount,
  Stripepayment_pages_checkout_session_invoice_creation,
  Stripepayment_pages_checkout_session_managed_payments,
  Stripepayment_pages_checkout_session_name_collection,
  Stripepayment_pages_checkout_session_optional_item,
  Stripepayment_pages_checkout_session_permissions,
  Stripepayment_pages_checkout_session_phone_number_collection,
  Stripepayment_pages_checkout_session_saved_payment_method_options,
  Stripepayment_pages_checkout_session_shipping_address_collection,
  Stripepayment_pages_checkout_session_shipping_cost,
  Stripepayment_pages_checkout_session_shipping_option,
  Stripepayment_pages_checkout_session_tax_id_collection,
  Stripepayment_pages_checkout_session_total_details,
  Stripepayment_pages_private_card_payment_method_options_resource_restrictions,
} from "./payments.js";
import { Stripesetup_attempt, Stripesetup_intent } from "./setupIntents.js";
import { Stripesource } from "./sources.js";
import {
  Stripesubscription,
  Stripesubscription_schedule,
  Stripesubscriptions_resource_billing_mode_flexible,
} from "./subscriptions.js";
import { Stripebalance_transaction } from "./transfers.js";
import { Stripetreasury_shared_resource_billing_details } from "./treasury.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const Stripedeleted_account = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      deleted: Schema.Literal(true).annotate({
        description: "Always true for a deleted object",
      }),
      id: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
      object: Schema.Literal("account").annotate({
        description:
          "String representing the object's type. Objects of the same type share the same value.",
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripedeleted_account",
    title: "DeletedAccount",
    description: "",
  }),
);
export type Stripedeleted_account = typeof Stripedeleted_account.Type;
export const Stripelogin_link = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      created: Schema.Number.annotate({
        description:
          "Time at which the object was created. Measured in seconds since the Unix epoch.",
        format: "unix-time",
      }).check(Schema.isInt()),
      object: Schema.Literal("login_link").annotate({
        description:
          "String representing the object's type. Objects of the same type share the same value.",
      }),
      url: Schema.String.annotate({
        description: "The URL for the login link.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripelogin_link",
    title: "Login Link",
    description:
      "Login Links are single-use URLs that takes an Express account to the login page for their Stripe dashboard.\nA Login Link differs from an [Account Link](https://docs.stripe.com/api/account_links) in that it takes the user directly to their [Express dashboard for the specified account](https://docs.stripe.com/connect/integrate-express-dashboard#create-login-link)",
  }),
);
export type Stripelogin_link = typeof Stripelogin_link.Type;
export const Stripedeleted_person = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      deleted: Schema.Literal(true).annotate({
        description: "Always true for a deleted object",
      }),
      id: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
      object: Schema.Literal("person").annotate({
        description:
          "String representing the object's type. Objects of the same type share the same value.",
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripedeleted_person",
    title: "DeletedPerson",
    description: "",
  }),
);
export type Stripedeleted_person = typeof Stripedeleted_person.Type;
export const Stripeapple_pay_domain = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      created: Schema.Number.annotate({
        description:
          "Time at which the object was created. Measured in seconds since the Unix epoch.",
        format: "unix-time",
      }).check(Schema.isInt()),
      domain_name: Schema.String.check(Schema.isMaxCodePoints(5000)),
      id: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
      livemode: Schema.Boolean.annotate({
        description:
          "If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.",
      }),
      object: Schema.Literal("apple_pay_domain").annotate({
        description:
          "String representing the object's type. Objects of the same type share the same value.",
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripeapple_pay_domain",
    title: "ApplePayDomain",
    description: "",
  }),
);
export type Stripeapple_pay_domain = typeof Stripeapple_pay_domain.Type;
export const Stripedeleted_apple_pay_domain = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        deleted: Schema.Literal(true).annotate({
          description: "Always true for a deleted object",
        }),
        id: Schema.String.annotate({
          description: "Unique identifier for the object.",
        }).check(Schema.isMaxCodePoints(5000)),
        object: Schema.Literal("apple_pay_domain").annotate({
          description:
            "String representing the object's type. Objects of the same type share the same value.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripedeleted_apple_pay_domain",
      title: "DeletedApplePayDomain",
      description: "",
    }),
);
export type Stripedeleted_apple_pay_domain =
  typeof Stripedeleted_apple_pay_domain.Type;
export const Stripedeleted_coupon = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      deleted: Schema.Literal(true).annotate({
        description: "Always true for a deleted object",
      }),
      id: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
      object: Schema.Literal("coupon").annotate({
        description:
          "String representing the object's type. Objects of the same type share the same value.",
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripedeleted_coupon",
    title: "DeletedCoupon",
    description: "",
  }),
);
export type Stripedeleted_coupon = typeof Stripedeleted_coupon.Type;
export const Stripedeleted_tax_id = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      deleted: Schema.Literal(true).annotate({
        description: "Always true for a deleted object",
      }),
      id: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
      object: Schema.Literal("tax_id").annotate({
        description:
          "String representing the object's type. Objects of the same type share the same value.",
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripedeleted_tax_id",
    title: "deleted_tax_id",
    description: "",
  }),
);
export type Stripedeleted_tax_id = typeof Stripedeleted_tax_id.Type;
export const Stripeentitlements_feature = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      active: Schema.Boolean.annotate({
        description:
          "Inactive features cannot be attached to new products and will not be returned from the features list endpoint.",
      }),
      id: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
      livemode: Schema.Boolean.annotate({
        description:
          "If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.",
      }),
      lookup_key: Schema.String.annotate({
        description:
          "A unique key you provide as your own system identifier. This may be up to 80 characters.",
      }).check(Schema.isMaxCodePoints(5000)),
      metadata: Schema.Record(
        Schema.String,
        Schema.String.check(Schema.isMaxCodePoints(500)),
      ).annotate({
        description:
          "Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
      }),
      name: Schema.String.annotate({
        description:
          "The feature's name, for your own purpose, not meant to be displayable to the customer.",
      }).check(Schema.isMaxCodePoints(80)),
      object: Schema.Literal("entitlements.feature").annotate({
        description:
          "String representing the object's type. Objects of the same type share the same value.",
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripeentitlements.feature",
    title: "Feature",
    description:
      "A feature represents a monetizable ability or functionality in your system.\nFeatures can be assigned to products, and when those products are purchased, Stripe will create an entitlement to the feature for the purchasing customer.",
  }),
);
export type Stripeentitlements_feature = typeof Stripeentitlements_feature.Type;
export const Stripefile_link = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      created: Schema.Number.annotate({
        description:
          "Time at which the object was created. Measured in seconds since the Unix epoch.",
        format: "unix-time",
      }).check(Schema.isInt()),
      expired: Schema.Boolean.annotate({
        description: "Returns if the link is already expired.",
      }),
      expires_at: Schema.optionalKey(
        Schema.Union([
          Schema.Number.annotate({
            description: "Time that the link expires.",
            format: "unix-time",
          }).check(Schema.isInt()),
          Schema.Null,
        ]),
      ),
      file: Schema.Union([
        Schema.String.check(Schema.isMaxCodePoints(5000)),
        Schema.suspend((): Schema.Codec<Stripefile> => Stripefile),
      ]).annotate({ description: "The file object this link points to." }),
      id: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
      livemode: Schema.Boolean.annotate({
        description:
          "If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.",
      }),
      metadata: Schema.Record(
        Schema.String,
        Schema.String.check(Schema.isMaxCodePoints(500)),
      ).annotate({
        description:
          "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
      }),
      object: Schema.Literal("file_link").annotate({
        description:
          "String representing the object's type. Objects of the same type share the same value.",
      }),
      url: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description: "The publicly accessible URL to download the file.",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripefile_link",
    title: "File Link",
    description:
      "To share the contents of a `File` object with non-Stripe users, you can\ncreate a `FileLink`. `FileLink`s contain a URL that you can use to\nretrieve the contents of the file without authentication.",
  }),
);
export type Stripefile_link = {
  readonly created: typeof Schema.Number.Type;
  readonly expired: typeof Schema.Boolean.Type;
  readonly expires_at?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly file: typeof Schema.String.Type | Stripefile;
  readonly id: typeof Schema.String.Type;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly metadata: Readonly<
    Record<typeof Schema.String.Type, typeof Schema.String.Type>
  >;
  readonly object: "file_link";
  readonly url?: typeof Schema.String.Type | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripedeleted_invoiceitem = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      deleted: Schema.Literal(true).annotate({
        description: "Always true for a deleted object",
      }),
      id: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
      object: Schema.Literal("invoiceitem").annotate({
        description:
          "String representing the object's type. Objects of the same type share the same value.",
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripedeleted_invoiceitem",
    title: "DeletedInvoiceItem",
    description: "",
  }),
);
export type Stripedeleted_invoiceitem = typeof Stripedeleted_invoiceitem.Type;
export const Stripedeleted_invoice = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      deleted: Schema.Literal(true).annotate({
        description: "Always true for a deleted object",
      }),
      id: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
      object: Schema.Literal("invoice").annotate({
        description:
          "String representing the object's type. Objects of the same type share the same value.",
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripedeleted_invoice",
    title: "DeletedInvoice",
    description: "",
  }),
);
export type Stripedeleted_invoice = typeof Stripedeleted_invoice.Type;
export const Stripedeleted_plan = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      deleted: Schema.Literal(true).annotate({
        description: "Always true for a deleted object",
      }),
      id: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
      object: Schema.Literal("plan").annotate({
        description:
          "String representing the object's type. Objects of the same type share the same value.",
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripedeleted_plan",
    title: "DeletedPlan",
    description: "",
  }),
);
export type Stripedeleted_plan = typeof Stripedeleted_plan.Type;
export const Stripedeleted_product = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      deleted: Schema.Literal(true).annotate({
        description: "Always true for a deleted object",
      }),
      id: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
      object: Schema.Literal("product").annotate({
        description:
          "String representing the object's type. Objects of the same type share the same value.",
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripedeleted_product",
    title: "DeletedProduct",
    description: "",
  }),
);
export type Stripedeleted_product = typeof Stripedeleted_product.Type;
export const Stripedeleted_product_feature = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        deleted: Schema.Literal(true).annotate({
          description: "Always true for a deleted object",
        }),
        id: Schema.String.annotate({
          description: "Unique identifier for the object.",
        }).check(Schema.isMaxCodePoints(5000)),
        object: Schema.Literal("product_feature").annotate({
          description:
            "String representing the object's type. Objects of the same type share the same value.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripedeleted_product_feature",
      title: "DeletedProductFeature",
      description: "",
    }),
);
export type Stripedeleted_product_feature =
  typeof Stripedeleted_product_feature.Type;
export const Striperadar_value_list_item = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        created: Schema.Number.annotate({
          description:
            "Time at which the object was created. Measured in seconds since the Unix epoch.",
          format: "unix-time",
        }).check(Schema.isInt()),
        created_by: Schema.String.annotate({
          description:
            "The name or email address of the user who added this item to the value list.",
        }).check(Schema.isMaxCodePoints(5000)),
        id: Schema.String.annotate({
          description: "Unique identifier for the object.",
        }).check(Schema.isMaxCodePoints(5000)),
        livemode: Schema.Boolean.annotate({
          description:
            "If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.",
        }),
        object: Schema.Literal("radar.value_list_item").annotate({
          description:
            "String representing the object's type. Objects of the same type share the same value.",
        }),
        value: Schema.String.annotate({
          description: "The value of the item.",
        }).check(Schema.isMaxCodePoints(5000)),
        value_list: Schema.String.annotate({
          description: "The identifier of the value list this item belongs to.",
        }).check(Schema.isMaxCodePoints(5000)),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Striperadar.value_list_item",
      title: "Value List Item",
      description:
        "Value list items allow you to add specific values to a given Radar value list, which can then be used in rules.\n\nRelated guide: [Managing list items](https://docs.stripe.com/radar/lists#managing-list-items)",
    }),
);
export type Striperadar_value_list_item =
  typeof Striperadar_value_list_item.Type;
export const Stripedeleted_radar_value_list_item =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        deleted: Schema.Literal(true).annotate({
          description: "Always true for a deleted object",
        }),
        id: Schema.String.annotate({
          description: "Unique identifier for the object.",
        }).check(Schema.isMaxCodePoints(5000)),
        object: Schema.Literal("radar.value_list_item").annotate({
          description:
            "String representing the object's type. Objects of the same type share the same value.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripedeleted_radar.value_list_item",
      title: "RadarListDeletedListItem",
      description: "",
    }),
  );
export type Stripedeleted_radar_value_list_item =
  typeof Stripedeleted_radar_value_list_item.Type;
export const Stripedeleted_radar_value_list = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        deleted: Schema.Literal(true).annotate({
          description: "Always true for a deleted object",
        }),
        id: Schema.String.annotate({
          description: "Unique identifier for the object.",
        }).check(Schema.isMaxCodePoints(5000)),
        object: Schema.Literal("radar.value_list").annotate({
          description:
            "String representing the object's type. Objects of the same type share the same value.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripedeleted_radar.value_list",
      title: "RadarListDeletedList",
      description: "",
    }),
);
export type Stripedeleted_radar_value_list =
  typeof Stripedeleted_radar_value_list.Type;
export const Stripedeleted_subscription_item = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        deleted: Schema.Literal(true).annotate({
          description: "Always true for a deleted object",
        }),
        id: Schema.String.annotate({
          description: "Unique identifier for the object.",
        }).check(Schema.isMaxCodePoints(5000)),
        object: Schema.Literal("subscription_item").annotate({
          description:
            "String representing the object's type. Objects of the same type share the same value.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripedeleted_subscription_item",
      title: "DeletedSubscriptionItem",
      description: "",
    }),
);
export type Stripedeleted_subscription_item =
  typeof Stripedeleted_subscription_item.Type;
export const Stripedeleted_terminal_configuration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        deleted: Schema.Literal(true).annotate({
          description: "Always true for a deleted object",
        }),
        id: Schema.String.annotate({
          description: "Unique identifier for the object.",
        }).check(Schema.isMaxCodePoints(5000)),
        object: Schema.Literal("terminal.configuration").annotate({
          description:
            "String representing the object's type. Objects of the same type share the same value.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripedeleted_terminal.configuration",
      title: "TerminalConfigurationDeletedConfiguration",
      description: "",
    }),
  );
export type Stripedeleted_terminal_configuration =
  typeof Stripedeleted_terminal_configuration.Type;
export const Stripedeleted_terminal_location = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        deleted: Schema.Literal(true).annotate({
          description: "Always true for a deleted object",
        }),
        id: Schema.String.annotate({
          description: "Unique identifier for the object.",
        }).check(Schema.isMaxCodePoints(5000)),
        object: Schema.Literal("terminal.location").annotate({
          description:
            "String representing the object's type. Objects of the same type share the same value.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripedeleted_terminal.location",
      title: "TerminalLocationDeletedLocation",
      description: "",
    }),
);
export type Stripedeleted_terminal_location =
  typeof Stripedeleted_terminal_location.Type;
export const Stripedeleted_terminal_reader = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        deleted: Schema.Literal(true).annotate({
          description: "Always true for a deleted object",
        }),
        device_type: Schema.Union([
          Schema.Literal("bbpos_chipper2x"),
          Schema.Literal("bbpos_wisepad3"),
          Schema.Literal("bbpos_wisepos_e"),
          Schema.Literal("mobile_phone_reader"),
          Schema.Literal("simulated_stripe_s700"),
          Schema.Literal("simulated_stripe_s710"),
          Schema.Literal("simulated_stripe_t600"),
          Schema.Literal("simulated_verifone_m425"),
          Schema.Literal("simulated_verifone_p630"),
          Schema.Literal("simulated_verifone_ux700"),
          Schema.Literal("simulated_verifone_v660p"),
          Schema.Literal("simulated_wisepos_e"),
          Schema.Literal("stripe_m2"),
          Schema.Literal("stripe_s700"),
          Schema.Literal("stripe_s710"),
          Schema.Literal("stripe_t600"),
          Schema.Literal("verifone_P400"),
          Schema.Literal("verifone_m425"),
          Schema.Literal("verifone_p630"),
          Schema.Literal("verifone_ux700"),
          Schema.Literal("verifone_v660p"),
        ]).annotate({ description: "Device type of the reader." }),
        id: Schema.String.annotate({
          description: "Unique identifier for the object.",
        }).check(Schema.isMaxCodePoints(5000)),
        object: Schema.Literal("terminal.reader").annotate({
          description:
            "String representing the object's type. Objects of the same type share the same value.",
        }),
        serial_number: Schema.String.annotate({
          description: "Serial number of the reader.",
        }).check(Schema.isMaxCodePoints(5000)),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripedeleted_terminal.reader",
      title: "TerminalReaderDeletedReader",
      description: "",
    }),
);
export type Stripedeleted_terminal_reader =
  typeof Stripedeleted_terminal_reader.Type;
export const Stripedeleted_test_helpers_test_clock =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        deleted: Schema.Literal(true).annotate({
          description: "Always true for a deleted object",
        }),
        id: Schema.String.annotate({
          description: "Unique identifier for the object.",
        }).check(Schema.isMaxCodePoints(5000)),
        object: Schema.Literal("test_helpers.test_clock").annotate({
          description:
            "String representing the object's type. Objects of the same type share the same value.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripedeleted_test_helpers.test_clock",
      title: "DeletedTestClock",
      description: "",
    }),
  );
export type Stripedeleted_test_helpers_test_clock =
  typeof Stripedeleted_test_helpers_test_clock.Type;
export const Stripewebhook_endpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      api_version: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description:
              "The API version that events are rendered as for this webhook endpoint. You can't change this value after you create the endpoint.",
          }),
          Schema.Null,
        ]),
      ),
      application: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description: "The ID of the associated Connect application.",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
      created: Schema.Number.annotate({
        description:
          "Time at which the object was created. Measured in seconds since the Unix epoch.",
        format: "unix-time",
      }).check(Schema.isInt()),
      description: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description:
              "An optional description of what the webhook is used for.",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
      enabled_events: Schema.Array(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ).annotate({
        description:
          "The list of events to enable for this endpoint. `['*']` indicates that all events are enabled, except those that require explicit selection.",
      }),
      id: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
      livemode: Schema.Boolean.annotate({
        description:
          "If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.",
      }),
      metadata: Schema.Record(
        Schema.String,
        Schema.String.check(Schema.isMaxCodePoints(500)),
      ).annotate({
        description:
          "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
      }),
      object: Schema.Literal("webhook_endpoint").annotate({
        description:
          "String representing the object's type. Objects of the same type share the same value.",
      }),
      secret: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The endpoint's secret, used to generate [webhook signatures](https://docs.stripe.com/webhooks/signatures). Only returned at creation.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      status: Schema.String.annotate({
        description:
          "The status of the webhook. It can be `enabled` or `disabled`.",
      }).check(Schema.isMaxCodePoints(5000)),
      url: Schema.String.annotate({
        description: "The URL of the webhook endpoint.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripewebhook_endpoint",
    title: "Webhook Endpoint",
    description:
      "You can configure [webhook endpoints](https://docs.stripe.com/webhooks/) via the API to be\nnotified about events that happen in your Stripe account or connected\naccounts.\n\nMost users configure webhooks from [the dashboard](https://dashboard.stripe.com/webhooks), which provides a user interface for registering and testing your webhook endpoints.\n\nRelated guide: [Setting up webhooks](https://docs.stripe.com/webhooks/configure)",
  }),
);
export type Stripewebhook_endpoint = typeof Stripewebhook_endpoint.Type;
export const Stripedeleted_webhook_endpoint = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        deleted: Schema.Literal(true).annotate({
          description: "Always true for a deleted object",
        }),
        id: Schema.String.annotate({
          description: "Unique identifier for the object.",
        }).check(Schema.isMaxCodePoints(5000)),
        object: Schema.Literal("webhook_endpoint").annotate({
          description:
            "String representing the object's type. Objects of the same type share the same value.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripedeleted_webhook_endpoint",
      title: "NotificationWebhookEndpointDeleted",
      description: "",
    }),
);
export type Stripedeleted_webhook_endpoint =
  typeof Stripedeleted_webhook_endpoint.Type;
export const Stripev2_commerce_product_catalog_import =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        created: Schema.String.annotate({
          description: "The time this ProductCatalogImport was created.",
          format: "date-time",
        }),
        feed_type: Schema.Union([
          Schema.Literal("inventory"),
          Schema.Literal("pricing"),
          Schema.Literal("product"),
          Schema.Literal("promotion"),
        ]).annotate({
          description:
            "The type of feed data being imported into the product catalog.",
        }),
        id: Schema.String.annotate({
          description: "The unique identifier for this ProductCatalogImport.",
        }),
        livemode: Schema.Boolean.annotate({
          description:
            "Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.",
        }),
        metadata: Schema.Record(Schema.String, Schema.String).annotate({
          description:
            "Additional information about the object in a structured format.",
        }),
        mode: Schema.Union([
          Schema.Literal("replace"),
          Schema.Literal("upsert"),
        ]).annotate({
          description:
            "The import strategy for handling existing catalog data.",
        }),
        object: Schema.Literal("v2.commerce.product_catalog_import").annotate({
          description:
            "String representing the object's type. Objects of the same type share the same value of the object field.",
        }),
        status: Schema.Union([
          Schema.Literal("awaiting_upload"),
          Schema.Literal("failed"),
          Schema.Literal("processing"),
          Schema.Literal("succeeded"),
          Schema.Literal("succeeded_with_errors"),
        ]).annotate({
          description: "The current status of this ProductCatalogImport.",
        }),
        status_details: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              awaiting_upload: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    upload_url: Schema.StructWithRest(
                      Schema.Struct({
                        expires_at: Schema.String.annotate({
                          description:
                            "The timestamp when the upload URL expires.",
                          format: "date-time",
                        }),
                        url: Schema.String.annotate({
                          description:
                            "The pre-signed URL for uploading the catalog file.",
                        }),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({
                      description:
                        "The pre-signed URL information for uploading the catalog file.",
                    }),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({
                  description:
                    "Details when the import is awaiting file upload.",
                }),
              ),
              failed: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    code: Schema.Union([
                      Schema.Literal("file_not_found"),
                      Schema.Literal("internal_error"),
                      Schema.Literal("invalid_file"),
                    ]).annotate({
                      description:
                        "The error code for this product catalog processing failure.",
                    }),
                    failure_message: Schema.String.annotate({
                      description:
                        "A message explaining why the import failed.",
                    }),
                    type: Schema.Union([
                      Schema.Literal("cannot_proceed"),
                      Schema.Literal("transient_failure"),
                    ]).annotate({
                      description:
                        "The error type for this product catalog processing failure.",
                    }),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({
                  description: "Details when the import didn't complete.",
                }),
              ),
              processing: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    error_count: Schema.String.annotate({
                      description:
                        "The number of records that failed to process so far.",
                      format: "int64",
                    }),
                    success_count: Schema.String.annotate({
                      description: "The number of records processed so far.",
                      format: "int64",
                    }),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({
                  description: "Details when the import is processing.",
                }),
              ),
              succeeded: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    success_count: Schema.String.annotate({
                      description: "The total number of records processed.",
                      format: "int64",
                    }),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({
                  description: "Details when the import has succeeded.",
                }),
              ),
              succeeded_with_errors: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    error_count: Schema.String.annotate({
                      description:
                        "The total number of records that failed to process.",
                      format: "int64",
                    }),
                    error_file: Schema.StructWithRest(
                      Schema.Struct({
                        content_type: Schema.String.annotate({
                          description: "The MIME type of the error file.",
                        }),
                        download_url: Schema.StructWithRest(
                          Schema.Struct({
                            expires_at: Schema.String.annotate({
                              description:
                                "The timestamp when the download URL expires.",
                              format: "date-time",
                            }),
                            url: Schema.String.annotate({
                              description:
                                "The pre-signed URL for downloading the error file.",
                            }),
                          }),
                          [
                            Schema.Record(
                              Schema.String,
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({
                          description:
                            "The pre-signed URL information for downloading the error file.",
                        }),
                        size: Schema.String.annotate({
                          description: "The size of the error file in bytes.",
                          format: "int64",
                        }),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({
                      description:
                        "A file containing details about all errors that occurred.",
                    }),
                    samples: Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          error_message: Schema.String.annotate({
                            description:
                              "A description of what went wrong with this record.",
                          }),
                          field: Schema.String.annotate({
                            description:
                              "The name of the field that caused the error.",
                          }),
                          id: Schema.String.annotate({
                            description:
                              "The identifier of the record that failed to process.",
                          }),
                          row: Schema.String.annotate({
                            description:
                              "The row number in the import file where the error occurred.",
                            format: "int64",
                          }),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ),
                    ).annotate({
                      description:
                        "A sample of errors that occurred during processing.",
                    }),
                    success_count: Schema.String.annotate({
                      description: "The total number of records processed.",
                      format: "int64",
                    }),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({
                  description:
                    "Details when the import completed but some records failed to process.",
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
            description: "Details about the current import status.",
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
      identifier: "Stripev2.commerce.product_catalog_import",
      title: "Product Catalog Import",
      description:
        "The ProductCatalogImport object tracks the long-running background process that handles uploading, processing and validation.",
    }),
  );
export type Stripev2_commerce_product_catalog_import =
  typeof Stripev2_commerce_product_catalog_import.Type;
export const Stripev2_deleted_object = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.String.annotate({
        description: "The ID of the object that's being deleted.",
      }),
      object: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "String representing the type of the object that has been deleted. Objects of the same type share the same value of the object field.",
        }),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ identifier: "Stripev2.deleted_object" }),
);
export type Stripev2_deleted_object = typeof Stripev2_deleted_object.Type;
export const Stripev2_money_management_financial_address =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        bank_account: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              aba: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    account_holder_name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: "The name of the account holder.",
                      }),
                    ),
                    account_number: Schema.String.annotate({
                      description:
                        "The full account number. Empty while the bank account is pending allocation.",
                    }),
                    address: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          city: Schema.String.annotate({
                            description: "City.",
                          }),
                          country: Schema.String.annotate({
                            description: "Country.",
                          }),
                          line1: Schema.String.annotate({
                            description: "Address line 1.",
                          }),
                          line2: Schema.String.annotate({
                            description: "Address line 2.",
                          }),
                          postal_code: Schema.String.annotate({
                            description: "Postal code.",
                          }),
                          state: Schema.String.annotate({
                            description: "State or province.",
                          }),
                          town: Schema.String.annotate({
                            description: "Town or suburb.",
                          }),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({
                        description: "The address of the account holder.",
                      }),
                    ),
                    bank_name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: "The name of the bank.",
                      }),
                    ),
                    routing_number: Schema.String.annotate({
                      description: "The ABA routing number.",
                    }),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ description: "ABA bank account details (US)." }),
              ),
              country: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The country of the bank account. Always included in the response, but null while the bank\naccount is pending and its country is not yet known.",
                }),
              ),
              currency: Schema.String.annotate({
                description: "Open Enum. The currency of the bank account.",
              }),
              iban: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    account_holder_name: Schema.String.annotate({
                      description: "The name of the account holder.",
                    }),
                    bank_name: Schema.String.annotate({
                      description: "The name of the bank.",
                    }),
                    iban: Schema.String.annotate({
                      description:
                        "The full IBAN. Empty while the bank account is pending allocation.",
                    }),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ description: "IBAN bank account details." }),
              ),
              sort_code: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    account_holder_name: Schema.String.annotate({
                      description: "The name of the account holder.",
                    }),
                    account_number: Schema.String.annotate({
                      description:
                        "The full account number. Empty while the bank account is pending allocation.",
                    }),
                    sort_code: Schema.String.annotate({
                      description: "The sort code.",
                    }),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({
                  description: "Sort code bank account details (UK).",
                }),
              ),
              type: Schema.Union([
                Schema.Literal("aba"),
                Schema.Literal("iban"),
                Schema.Literal("sort_code"),
              ]).annotate({
                description: "Open Enum. The type of bank account details.",
              }),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({
            description: "Bank account details for this FinancialAddress.",
          }),
        ),
        created: Schema.String.annotate({
          description: "The creation timestamp of the FinancialAddress.",
          format: "date-time",
        }),
        financial_account: Schema.String.annotate({
          description:
            "The ID of the FinancialAccount this FinancialAddress corresponds to.",
        }),
        id: Schema.String.annotate({
          description: "The ID of the FinancialAddress.",
        }),
        livemode: Schema.Boolean.annotate({
          description:
            "Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.",
        }),
        object: Schema.Literal(
          "v2.money_management.financial_address",
        ).annotate({
          description:
            "String representing the object's type. Objects of the same type share the same value of the object field.",
        }),
        settlement_currency: Schema.String,
        status: Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("archived"),
          Schema.Literal("failed"),
          Schema.Literal("pending"),
        ]).annotate({
          description: "Closed Enum. The status of the FinancialAddress.",
        }),
        type: Schema.Literal("bank_account").annotate({
          description: "Open Enum. The type of FinancialAddress.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.money_management.financial_address",
      title: "Financial Address",
      description:
        "A FinancialAddress contains information needed to transfer money to a Financial Account. A Financial Account can have more than one Financial Address.",
    }),
  );
export type Stripev2_money_management_financial_address =
  typeof Stripev2_money_management_financial_address.Type;
export const Stripev2_money_management_inbound_transfer =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        amount: Schema.StructWithRest(
          Schema.Struct({
            currency: Schema.String.annotate({
              description:
                "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
            }),
            value: Schema.Number.annotate({
              description:
                "A non-negative integer representing how much to charge in the [smallest currency unit](https://docs.stripe.com/currencies#minor-units).",
            }).check(Schema.isInt()),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description:
            "The amount in specified currency that will land in the FinancialAccount balance.",
        }),
        created: Schema.String.annotate({
          description:
            "Creation time of the InboundTransfer. Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.",
          format: "date-time",
        }),
        description: Schema.String.annotate({
          description:
            "A freeform text field provided by user, containing metadata.",
        }),
        from: Schema.StructWithRest(
          Schema.Struct({
            debited: Schema.StructWithRest(
              Schema.Struct({
                currency: Schema.String.annotate({
                  description:
                    "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
                }),
                value: Schema.Number.annotate({
                  description:
                    "A non-negative integer representing how much to charge in the [smallest currency unit](https://docs.stripe.com/currencies#minor-units).",
                }).check(Schema.isInt()),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({
              description:
                "The amount in specified currency that was debited from the Payment Method.",
            }),
            payment_method: Schema.StructWithRest(
              Schema.Struct({
                type: Schema.String.annotate({
                  description:
                    "The type of PaymentMethod used to create the InboundTransfer. Clients should tolerate future values.",
                }),
                us_bank_account: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The destination US bank account identifier. eg "usba_***".',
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
              description:
                "The bank account credential used to fund the InboundTransfer (for example, a US bank account), not a Payments API `pm_` PaymentMethod.",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description:
            "A nested object containing information about the origin of the InboundTransfer.",
        }),
        id: Schema.String.annotate({
          description: "Unique identifier for the InboundTransfer.",
        }),
        livemode: Schema.Boolean.annotate({
          description:
            "Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.",
        }),
        object: Schema.Literal("v2.money_management.inbound_transfer").annotate(
          {
            description:
              "String representing the object's type. Objects of the same type share the same value of the object field.",
          },
        ),
        to: Schema.StructWithRest(
          Schema.Struct({
            credited: Schema.StructWithRest(
              Schema.Struct({
                currency: Schema.String.annotate({
                  description:
                    "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
                }),
                value: Schema.Number.annotate({
                  description:
                    "A non-negative integer representing how much to charge in the [smallest currency unit](https://docs.stripe.com/currencies#minor-units).",
                }).check(Schema.isInt()),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({
              description:
                "The amount by which the FinancialAccount balance is credited.",
            }),
            financial_account: Schema.String.annotate({
              description: "The FinancialAccount that funds will land in.",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description:
            "A nested object containing information about the destination of the InboundTransfer.",
        }),
        transfer_history: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              bank_debit_failed: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    failure_reason: Schema.Union([
                      Schema.Literal("bank_account_closed"),
                      Schema.Literal("bank_account_not_found"),
                      Schema.Literal("bank_debit_could_not_be_processed"),
                      Schema.Literal("bank_debit_not_authorized"),
                      Schema.Literal("insufficient_funds"),
                    ]).annotate({
                      description:
                        "Open Enum. The return reason for the failed InboundTransfer.",
                    }),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({
                  description:
                    "The InboundTransfer failed. See `failure_reason` for more details.",
                }),
              ),
              bank_debit_processing: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ).annotate({
                  description:
                    "The InboundTransfer was submitted to the scheme for processing. The debit is still in progress and can later succeed or fail.",
                }),
              ),
              bank_debit_queued: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ).annotate({
                  description:
                    "The InboundTransfer was created and is waiting to be submitted to the scheme for processing.",
                }),
              ),
              bank_debit_returned: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    return_reason: Schema.Union([
                      Schema.Literal("bank_account_closed"),
                      Schema.Literal("bank_account_not_found"),
                      Schema.Literal("bank_debit_could_not_be_processed"),
                      Schema.Literal("bank_debit_not_authorized"),
                      Schema.Literal("insufficient_funds"),
                    ]).annotate({
                      description:
                        "Open Enum. The return reason for the returned InboundTransfer.",
                    }),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({
                  description:
                    "The InboundTransfer was returned. The original transaction has been reversed.",
                }),
              ),
              bank_debit_succeeded: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ).annotate({
                  description:
                    "The InboundTransfer succeeded. Funds might not yet be available; check the associated Transaction for availability.",
                }),
              ),
              created: Schema.String.annotate({
                description:
                  "Creation time of the HistoryEntry in RFC 3339 format and UTC.",
                format: "date-time",
              }),
              effective_at: Schema.String.annotate({
                description:
                  "Effective at time of the HistoryEntry in RFC 3339 format and UTC.",
                format: "date-time",
              }),
              id: Schema.String.annotate({
                description: "A unique ID for the HistoryEntry.",
              }),
              type: Schema.Union([
                Schema.Literal("bank_debit_failed"),
                Schema.Literal("bank_debit_processing"),
                Schema.Literal("bank_debit_queued"),
                Schema.Literal("bank_debit_returned"),
                Schema.Literal("bank_debit_succeeded"),
              ]).annotate({
                description: "Open Enum. The type of the HistoryEntry.",
              }),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ),
        ).annotate({
          description:
            "A list of history objects, representing changes in the state of the InboundTransfer. The most recent entry's type indicates the current status of the InboundTransfer.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.money_management.inbound_transfer",
      title: "Inbound Transfer",
      description:
        "An InboundTransfer object, representing a money movement from a\nuser owned PaymentMethod to a FinancialAccount belonging to the same user.",
    }),
  );
export type Stripev2_money_management_inbound_transfer =
  typeof Stripev2_money_management_inbound_transfer.Type;
export const Stripev2_money_management_outbound_payment =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        amount: Schema.StructWithRest(
          Schema.Struct({
            currency: Schema.String.annotate({
              description:
                "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
            }),
            value: Schema.Number.annotate({
              description:
                "A non-negative integer representing how much to charge in the [smallest currency unit](https://docs.stripe.com/currencies#minor-units).",
            }).check(Schema.isInt()),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description:
            "The amount and currency requested for this OutboundPayment.",
        }),
        cancelable: Schema.Boolean.annotate({
          description:
            "Returns true if the OutboundPayment can be canceled, and false otherwise.",
        }),
        created: Schema.String.annotate({
          description:
            "Time at which the OutboundPayment was created.\nRepresented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.",
          format: "date-time",
        }),
        description: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "An arbitrary string attached to the OutboundPayment. Often useful for displaying to users.",
          }),
        ),
        expected_arrival_date: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The date when funds are expected to arrive in the payout method. This field is not set if the payout method is in a `failed`, `canceled`, or `returned` state.\nRepresented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.",
            format: "date-time",
          }),
        ),
        from: Schema.StructWithRest(
          Schema.Struct({
            debited: Schema.StructWithRest(
              Schema.Struct({
                currency: Schema.String.annotate({
                  description:
                    "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
                }),
                value: Schema.Number.annotate({
                  description:
                    "A non-negative integer representing how much to charge in the [smallest currency unit](https://docs.stripe.com/currencies#minor-units).",
                }).check(Schema.isInt()),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({
              description:
                "The monetary amount debited from the sender, only set on responses.",
            }),
            financial_account: Schema.String.annotate({
              description: "The FinancialAccount that funds were pulled from.",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "The FinancialAccount that funds were pulled from.",
        }),
        id: Schema.String.annotate({
          description: "Unique identifier for the OutboundPayment.",
        }),
        livemode: Schema.Boolean.annotate({
          description:
            "Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.",
        }),
        metadata: Schema.optionalKey(
          Schema.Record(Schema.String, Schema.String).annotate({
            description:
              "Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
          }),
        ),
        object: Schema.Literal("v2.money_management.outbound_payment").annotate(
          {
            description:
              "String representing the object's type. Objects of the same type share the same value of the object field.",
          },
        ),
        payout_intent: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The PayoutIntent ID that triggered this OutboundPayment.",
          }),
        ),
        recipient_notification: Schema.StructWithRest(
          Schema.Struct({
            setting: Schema.Union([
              Schema.Literal("configured"),
              Schema.Literal("none"),
            ]).annotate({
              description:
                "Closed Enum. Configuration option to enable or disable notifications to recipients.\nDo not send notifications when `setting` is `none`. Use the account setting when `setting` is `configured` or omitted.",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description:
            "Details about the OutboundPayment notification settings for recipient.",
        }),
        recipient_verification: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The ID of the RecipientVerification for this OutboundPayment. Required where recipient-name verification is mandated before creating an OutboundPayment.",
          }),
        ),
        statement_descriptor: Schema.String.annotate({
          description:
            "The description that appears on the receiving end of an OutboundPayment (for example, on a bank statement). Defaults to `STRIPE` if not configured in the account settings.",
        }),
        status: Schema.Union([
          Schema.Literal("canceled"),
          Schema.Literal("failed"),
          Schema.Literal("posted"),
          Schema.Literal("processing"),
          Schema.Literal("returned"),
        ]).annotate({
          description:
            "Current status of the OutboundPayment.\nAn OutboundPayment is `processing` after creation. It becomes `posted` when funds leave the account,\n`failed` if it cannot be sent, `canceled` if canceled before posting, or `returned` if the funds are returned.",
        }),
        status_details: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              failed: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    reason: Schema.Union([
                      Schema.Literal("fx_rate_drift_exceeded_after_review"),
                      Schema.Literal("payout_method_amount_limit_exceeded"),
                      Schema.Literal("payout_method_declined"),
                      Schema.Literal("payout_method_does_not_exist"),
                      Schema.Literal("payout_method_expired"),
                      Schema.Literal("payout_method_unsupported"),
                      Schema.Literal(
                        "payout_method_usage_frequency_limit_exceeded",
                      ),
                      Schema.Literal("review_rejected"),
                      Schema.Literal("unknown_failure"),
                    ]).annotate({
                      description: "Open Enum. The `failed` status reason.",
                    }),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ description: "The `failed` status reason." }),
              ),
              processing: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    reason: Schema.Literal("under_review").annotate({
                      description: "Open Enum. The `processing` status reason.",
                    }),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ description: "The `processing` status details." }),
              ),
              returned: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    reason: Schema.Union([
                      Schema.Literal("payout_method_canceled_by_customer"),
                      Schema.Literal("payout_method_closed"),
                      Schema.Literal("payout_method_currency_unsupported"),
                      Schema.Literal("payout_method_does_not_exist"),
                      Schema.Literal("payout_method_holder_address_incorrect"),
                      Schema.Literal("payout_method_holder_details_incorrect"),
                      Schema.Literal("payout_method_holder_name_incorrect"),
                      Schema.Literal("payout_method_invalid_account_number"),
                      Schema.Literal("payout_method_restricted"),
                      Schema.Literal("recalled"),
                      Schema.Literal("unknown_failure"),
                    ]).annotate({
                      description: "Open Enum. The `returned` status reason.",
                    }),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ description: "The `returned` status reason." }),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({
            description:
              "Status details for an OutboundPayment in a `processing`, `failed`, or `returned` state.",
          }),
        ),
        status_transitions: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              canceled_at: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Timestamp describing when an OutboundPayment changed status to `canceled`.\nRepresented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.",
                  format: "date-time",
                }),
              ),
              failed_at: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Timestamp describing when an OutboundPayment changed status to `failed`.\nRepresented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.",
                  format: "date-time",
                }),
              ),
              posted_at: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Timestamp describing when an OutboundPayment changed status to `posted`.\nRepresented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.",
                  format: "date-time",
                }),
              ),
              returned_at: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Timestamp describing when an OutboundPayment changed status to `returned`.\nRepresented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.",
                  format: "date-time",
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
            description:
              "Hash containing timestamps of when the object transitioned to a particular status.",
          }),
        ),
        to: Schema.StructWithRest(
          Schema.Struct({
            credited: Schema.StructWithRest(
              Schema.Struct({
                currency: Schema.String.annotate({
                  description:
                    "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
                }),
                value: Schema.Number.annotate({
                  description:
                    "A non-negative integer representing how much to charge in the [smallest currency unit](https://docs.stripe.com/currencies#minor-units).",
                }).check(Schema.isInt()),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({
              description:
                "The monetary amount being credited to the destination.",
            }),
            payout_method: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The payout method which the OutboundPayment uses to send payout.",
              }),
            ),
            payout_method_options: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  bank_account: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        preferred_network_options: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              ach: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    submission: Schema.optionalKey(
                                      Schema.Union([
                                        Schema.Literal("next_day"),
                                        Schema.Literal("same_day"),
                                      ]).annotate({
                                        description:
                                          "Open Enum. ACH submission timing.",
                                      }),
                                    ),
                                    transaction_purpose: Schema.optionalKey(
                                      Schema.Literal("payroll").annotate({
                                        description:
                                          "The transaction purpose for this ACH payment.",
                                      }),
                                    ),
                                  }),
                                  [
                                    Schema.Record(
                                      Schema.String,
                                      Schema.Json.annotate({
                                        expected: "JSON value",
                                      }),
                                    ),
                                  ],
                                ).annotate({
                                  description: "ACH-specific network options.",
                                }),
                              ),
                            }),
                            [
                              Schema.Record(
                                Schema.String,
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
                              ),
                            ],
                          ).annotate({
                            description: "Per-network configuration options.",
                          }),
                        ),
                        preferred_networks: Schema.optionalKey(
                          Schema.Array(
                            Schema.Union([
                              Schema.Literal("ach"),
                              Schema.Literal("fedwire"),
                              Schema.Literal("fps"),
                              Schema.Literal("rtp"),
                              Schema.Literal("sepa"),
                              Schema.Literal("swift"),
                            ]),
                          ).annotate({
                            description:
                              "The preferred networks to use for this OutboundPayment.",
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
                      description: "Options for bank account payout methods.",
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
                description: "Payout method options for the OutboundPayment.",
              }),
            ),
            recipient: Schema.String.annotate({
              description: "To which account the OutboundPayment is sent.",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "To which payout method the OutboundPayment was sent.",
        }),
        tracking_details: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              bank_account: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    trace_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          "A unique identifier that can be used to track this OutboundPayment with the recipient bank. Banks might call this a \u201Creference number\u201D or something similar.",
                      }),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ description: "Bank account tracking details." }),
              ),
              card: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    retrieval_reference: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          "A unique identifier that can be used to track this OutboundPayment with the recipient card.",
                      }),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ description: "Card tracking details." }),
              ),
              status: Schema.Union([
                Schema.Literal("pending"),
                Schema.Literal("supported"),
                Schema.Literal("unsupported"),
              ]).annotate({
                description:
                  "The status of the tracking details for this OutboundPayment.",
              }),
              type: Schema.Union([
                Schema.Literal("bank_account"),
                Schema.Literal("card"),
              ]).annotate({
                description:
                  "The type of tracking details for this OutboundPayment.",
              }),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({
            description:
              "Information to track this OutboundPayment with the recipient bank.",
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
      identifier: "Stripev2.money_management.outbound_payment",
      title: "Outbound Payment",
      description:
        "OutboundPayment represents a single money movement from one FinancialAccount you own to a payout method someone else owns.",
    }),
  );
export type Stripev2_money_management_outbound_payment =
  typeof Stripev2_money_management_outbound_payment.Type;
export const Stripev2_money_management_payout_intent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        amount: Schema.StructWithRest(
          Schema.Struct({
            currency: Schema.String.annotate({
              description:
                "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
            }),
            value: Schema.Number.annotate({
              description:
                "A non-negative integer representing how much to charge in the [smallest currency unit](https://docs.stripe.com/currencies#minor-units).",
            }).check(Schema.isInt()),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ description: "The monetary amount to be sent." }),
        confirmation_method: Schema.Union([
          Schema.Literal("automatic"),
          Schema.Literal("manual"),
        ]).annotate({
          description:
            "Controls whether the PayoutIntent requires explicit confirmation before transitioning to `pending`.\nEven when `automatic`, regulatory requirements may require confirmation. See [Send money with Global Payouts](https://docs.stripe.com/global-payouts/send-money) for details.",
        }),
        created: Schema.String.annotate({
          description:
            "Time at which the PayoutIntent was created.\nRepresented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.",
          format: "date-time",
        }),
        description: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "An arbitrary string attached to the PayoutIntent. Often useful for displaying to users.",
          }),
        ),
        estimated_fees: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                amount: Schema.StructWithRest(
                  Schema.Struct({
                    currency: Schema.String.annotate({
                      description:
                        "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
                    }),
                    value: Schema.Number.annotate({
                      description:
                        "A non-negative integer representing how much to charge in the [smallest currency unit](https://docs.stripe.com/currencies#minor-units).",
                    }).check(Schema.isInt()),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ description: "The fee amount." }),
                network_fee_details: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      network: Schema.Union([
                        Schema.Literal("ach"),
                        Schema.Literal("fedwire"),
                        Schema.Literal("fps"),
                        Schema.Literal("local"),
                        Schema.Literal("rtp"),
                        Schema.Literal("sepa"),
                        Schema.Literal("swift"),
                      ]).annotate({
                        description: "The network associated with the fee.",
                      }),
                      network_options: Schema.StructWithRest(
                        Schema.Struct({
                          ach: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                submission: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literal("next_day"),
                                    Schema.Literal("same_day"),
                                  ]).annotate({
                                    description:
                                      "Open Enum. ACH submission timing.",
                                  }),
                                ),
                              }),
                              [
                                Schema.Record(
                                  Schema.String,
                                  Schema.Json.annotate({
                                    expected: "JSON value",
                                  }),
                                ),
                              ],
                            ).annotate({
                              description: "ACH-specific network fee options.",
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
                        description: "Per-network options that affect the fee.",
                      }),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({
                    description:
                      "Details about the network and options associated with this fee. Present when `type` is `network_fee`.",
                  }),
                ),
                tax_amount: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      currency: Schema.String.annotate({
                        description: "Currency code.",
                      }),
                      value_decimal: Schema.String.annotate({
                        description:
                          "Tax amount value represented as a decimal string in major units.",
                      }),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({
                    description:
                      "Tax charged for this fee, if applicable. Value expressed as a decimal string in major units.",
                  }),
                ),
                type: Schema.Union([
                  Schema.Literal("cross_border_fee"),
                  Schema.Literal("foreign_exchange_fee"),
                  Schema.Literal("instant_card_payout_fee"),
                  Schema.Literal("network_fee"),
                  Schema.Literal("next_day_payout_fee"),
                  Schema.Literal("real_time_payout_fee"),
                  Schema.Literal("standard_payout_fee"),
                  Schema.Literal("wire_payout_fee"),
                ]).annotate({ description: "Open Enum. The type of fee." }),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({ description: "Estimated fees and taxes." }),
        ),
        from: Schema.StructWithRest(
          Schema.Struct({
            currency: Schema.String.annotate({
              description: "The currency of the financial account.",
            }),
            debited: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  currency: Schema.String.annotate({
                    description:
                      "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
                  }),
                  value: Schema.Number.annotate({
                    description:
                      "A non-negative integer representing how much to charge in the [smallest currency unit](https://docs.stripe.com/currencies#minor-units).",
                  }).check(Schema.isInt()),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({
                description:
                  "Estimated amount to be debited from the financial account.",
              }),
            ),
            financial_account: Schema.String.annotate({
              description: "The FinancialAccount that funds are pulled from.",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description: "The FinancialAccount that funds are pulled from.",
        }),
        fx_quote: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              lock_duration: Schema.Union([
                Schema.Literal("five_minutes"),
                Schema.Literal("none"),
              ]).annotate({
                description: "Open Enum. Duration of the FX rate lock.",
              }),
              lock_expires_at: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Timestamp when the rate lock expires. Null when rate locking is not supported.",
                  format: "date-time",
                }),
              ),
              lock_status: Schema.Union([
                Schema.Literal("active"),
                Schema.Literal("expired"),
                Schema.Literal("none"),
              ]).annotate({
                description: "Open Enum. Lock status of the FX rate.",
              }),
              rates: Schema.Record(
                Schema.String,
                Schema.StructWithRest(
                  Schema.Struct({
                    exchange_rate: Schema.String.annotate({
                      description:
                        "The exchange rate from the source currency to `to_currency`, represented as a decimal string\n(for example, `1.1520`) to preserve the full precision of the rate.",
                    }),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ),
              ).annotate({
                description:
                  "Maps each source currency to its exchange rate into `to_currency`.",
              }),
              to_currency: Schema.String.annotate({
                description: "The destination currency.",
              }),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({
            description: "FX rate information for fee transparency.",
          }),
        ),
        id: Schema.String.annotate({
          description: "Unique identifier for the PayoutIntent.",
        }),
        latest_payout: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              outbound_payment: Schema.optionalKey(
                Schema.String.annotate({
                  description: "The ID of the OutboundPayment, if applicable.",
                }),
              ),
              outbound_transfer: Schema.optionalKey(
                Schema.String.annotate({
                  description: "The ID of the OutboundTransfer, if applicable.",
                }),
              ),
              type: Schema.Union([
                Schema.Literal("outbound_payment"),
                Schema.Literal("outbound_transfer"),
              ]).annotate({ description: "The type of payout." }),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({
            description:
              "Details about the latest payout associated with this PayoutIntent.",
          }),
        ),
        livemode: Schema.Boolean.annotate({
          description:
            "Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.",
        }),
        metadata: Schema.optionalKey(
          Schema.Record(Schema.String, Schema.String).annotate({
            description:
              "Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
          }),
        ),
        next_action: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              confirm: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    fields_to_review: Schema.optionalKey(
                      Schema.Array(
                        Schema.Union([
                          Schema.Literal("estimated_fees"),
                          Schema.Literal("fx_quote"),
                          Schema.Literal("recipient_verification"),
                        ]),
                      ).annotate({
                        description:
                          "The PayoutIntent fields that must be reviewed before confirmation.",
                      }),
                    ),
                    reason: Schema.Union([
                      Schema.Literal("automatically_required"),
                      Schema.Literal("manually_requested"),
                    ]).annotate({
                      description:
                        "Open Enum. The reason the PayoutIntent requires confirmation.",
                    }),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({
                  description:
                    "Details about a confirmation required. Populated when `type` is `confirm`.",
                }),
              ),
              handle_failure: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    failure_reason: Schema.Union([
                      Schema.Literal("account_not_configured_as_recipient"),
                      Schema.Literal("fx_rate_drift_exceeded_after_review"),
                      Schema.Literal("insufficient_funds"),
                      Schema.Literal("payout_method_account_type_incorrect"),
                      Schema.Literal("payout_method_amount_limit_exceeded"),
                      Schema.Literal("payout_method_canceled_by_customer"),
                      Schema.Literal("payout_method_closed"),
                      Schema.Literal("payout_method_currency_unsupported"),
                      Schema.Literal("payout_method_declined"),
                      Schema.Literal("payout_method_does_not_exist"),
                      Schema.Literal("payout_method_expired"),
                      Schema.Literal("payout_method_holder_address_incorrect"),
                      Schema.Literal("payout_method_holder_details_incorrect"),
                      Schema.Literal("payout_method_holder_name_incorrect"),
                      Schema.Literal("payout_method_invalid"),
                      Schema.Literal("payout_method_invalid_account_number"),
                      Schema.Literal("payout_method_restricted"),
                      Schema.Literal("payout_method_unsupported"),
                      Schema.Literal(
                        "payout_method_usage_frequency_limit_exceeded",
                      ),
                      Schema.Literal("recalled"),
                      Schema.Literal("recipient_capability_not_active"),
                      Schema.Literal("review_rejected"),
                      Schema.Literal("unknown_failure"),
                    ]).annotate({
                      description: "Open Enum. The reason for the failure.",
                    }),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({
                  description:
                    "Details about a failure that requires user action. Populated when `type` is `handle_failure`.",
                }),
              ),
              type: Schema.Union([
                Schema.Literal("confirm"),
                Schema.Literal("handle_failure"),
              ]).annotate({
                description: "Open Enum. The type of next action required.",
              }),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({
            description:
              "Next action required for a PayoutIntent in the `requires_action` state. Populated when `status` is `requires_action`.",
          }),
        ),
        object: Schema.Literal("v2.money_management.payout_intent").annotate({
          description:
            "String representing the object's type. Objects of the same type share the same value of the object field.",
        }),
        recipient_notification: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              setting: Schema.Union([
                Schema.Literal("configured"),
                Schema.Literal("none"),
              ]).annotate({
                description:
                  "Closed Enum. Configuration option to enable or disable notifications to recipients.\nDo not send notifications when `setting` is `none`. Use the account setting when `setting` is `configured` or omitted.",
              }),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({
            description:
              "Recipient notification settings for the PayoutIntent. Only applicable when the PayoutIntent creates an OutboundPayment.",
          }),
        ),
        recipient_verification: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              match_result: Schema.Union([
                Schema.Literal("close_match"),
                Schema.Literal("match"),
                Schema.Literal("no_match"),
                Schema.Literal("unavailable"),
              ]).annotate({
                description:
                  "Closed Enum. The recipient-verification provider's match result.",
              }),
              match_result_details: Schema.StructWithRest(
                Schema.Struct({
                  matched_business_type: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("business"),
                      Schema.Literal("personal"),
                    ]).annotate({
                      description:
                        "The business type returned by the recipient-verification provider.",
                    }),
                  ),
                  matched_name: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The account name returned by the recipient-verification provider.",
                    }),
                  ),
                  message: Schema.String.annotate({
                    description: "A message describing the match result.",
                  }),
                  provided_business_type: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("business"),
                      Schema.Literal("personal"),
                    ]).annotate({
                      description:
                        "The business type provided for recipient verification.",
                    }),
                  ),
                  provided_name: Schema.String.annotate({
                    description:
                      "The name associated with the provided recipient.",
                  }),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({
                description: "Details associated with the match result.",
              }),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({
            description:
              "Recipient verification details for this PayoutIntent.",
          }),
        ),
        schedule_options: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              execute_on: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The date when the payout should be executed, in YYYY-MM-DD format.",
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
            description:
              "Scheduling options for the payout. If omitted, the payout is scheduled for immediate execution.",
          }),
        ),
        statement_descriptor: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The description that appears on the receiving end for the payout (for example, on a bank statement).",
          }),
        ),
        status: Schema.Union([
          Schema.Literal("canceled"),
          Schema.Literal("pending"),
          Schema.Literal("posted"),
          Schema.Literal("processing"),
          Schema.Literal("requires_action"),
        ]).annotate({ description: "Current status of the PayoutIntent." }),
        status_transitions: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              canceled_at: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Timestamp describing when a PayoutIntent changed status to `canceled`.\nRepresented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.",
                  format: "date-time",
                }),
              ),
              posted_at: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Timestamp describing when a PayoutIntent changed status to `posted`.\nRepresented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.",
                  format: "date-time",
                }),
              ),
              processing_at: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Timestamp describing when a PayoutIntent changed status to `processing`.\nRepresented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.",
                  format: "date-time",
                }),
              ),
              requires_action_at: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Timestamp describing when a PayoutIntent changed status to `requires_action`.\nRepresented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.",
                  format: "date-time",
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
            description:
              "Hash containing timestamps of when transitioned to a particular status.",
          }),
        ),
        to: Schema.StructWithRest(
          Schema.Struct({
            credited: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  currency: Schema.String.annotate({
                    description:
                      "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
                  }),
                  value: Schema.Number.annotate({
                    description:
                      "A non-negative integer representing how much to charge in the [smallest currency unit](https://docs.stripe.com/currencies#minor-units).",
                  }).check(Schema.isInt()),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({
                description:
                  "Estimated amount to be credited to the recipient in the destination currency.",
              }),
            ),
            currency: Schema.optionalKey(
              Schema.String.annotate({
                description: "The currency to send to the recipient.",
              }),
            ),
            payout_method: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The payout method ID for the PayoutIntent. Optional when the PayoutIntent creates an OutboundPayment and the recipient has a default payout method. Required when the PayoutIntent creates an OutboundTransfer.",
              }),
            ),
            payout_method_options: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  bank_account: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        preferred_network_options: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              ach: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    submission: Schema.optionalKey(
                                      Schema.Union([
                                        Schema.Literal("next_day"),
                                        Schema.Literal("same_day"),
                                      ]).annotate({
                                        description:
                                          "Open Enum. ACH submission timing.",
                                      }),
                                    ),
                                    transaction_purpose: Schema.optionalKey(
                                      Schema.Literal("payroll").annotate({
                                        description:
                                          "The transaction purpose for this ACH payment.",
                                      }),
                                    ),
                                  }),
                                  [
                                    Schema.Record(
                                      Schema.String,
                                      Schema.Json.annotate({
                                        expected: "JSON value",
                                      }),
                                    ),
                                  ],
                                ).annotate({
                                  description: "ACH-specific network options.",
                                }),
                              ),
                            }),
                            [
                              Schema.Record(
                                Schema.String,
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
                              ),
                            ],
                          ).annotate({
                            description: "Per-network configuration options.",
                          }),
                        ),
                        preferred_networks: Schema.optionalKey(
                          Schema.Array(
                            Schema.Union([
                              Schema.Literal("ach"),
                              Schema.Literal("fedwire"),
                              Schema.Literal("fps"),
                              Schema.Literal("rtp"),
                              Schema.Literal("sepa"),
                              Schema.Literal("swift"),
                            ]),
                          ).annotate({
                            description:
                              "The preferred networks to use for this PayoutIntent.",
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
                      description: "Options for bank account payout methods.",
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
                description: "Payout method options for the PayoutIntent.",
              }),
            ),
            recipient: Schema.optionalKey(
              Schema.String.annotate({
                description: "The recipient ID for the PayoutIntent.",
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
          description: "To which payout method the payout is sent.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.money_management.payout_intent",
      title: "Payout Intent",
      description:
        "PayoutIntent represents an intent to send funds from a Financial Account to a payout method.",
    }),
  );
export type Stripev2_money_management_payout_intent =
  typeof Stripev2_money_management_payout_intent.Type;
export const Stripev2_money_management_recipient_verification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        consumed_by: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              outbound_payment: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The ID of the OutboundPayment that consumed the RecipientVerification.",
                }),
              ),
              type: Schema.Literal("outbound_payment").annotate({
                description:
                  "The type of resource that consumed the RecipientVerification.",
              }),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({
            description: "The resource that consumed this verification.",
          }),
        ),
        created: Schema.String.annotate({
          description:
            "Time at which the RecipientVerification was created.\nRepresented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.",
          format: "date-time",
        }),
        expires_at: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Time at which the RecipientVerification expires, 5 minutes after the creation. Only applicable for Verification of Payee (VoP) verifications.\nRepresented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.",
            format: "date-time",
          }),
        ),
        id: Schema.String.annotate({
          description: "The ID of the RecipientVerification.",
        }),
        livemode: Schema.Boolean.annotate({
          description:
            "Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.",
        }),
        match_result: Schema.Union([
          Schema.Literal("close_match"),
          Schema.Literal("match"),
          Schema.Literal("no_match"),
          Schema.Literal("unavailable"),
        ]).annotate({
          description:
            "Closed Enum. Match level of the RecipientVerification: `match`, `close_match`, `no_match`, `unavailable`.",
        }),
        match_result_details: Schema.StructWithRest(
          Schema.Struct({
            matched_business_type: Schema.optionalKey(
              Schema.Union([
                Schema.Literal("business"),
                Schema.Literal("personal"),
              ]).annotate({
                description:
                  "The business type matched by the provider. Only present for Confirmation of Payee (CoP) verifications.",
              }),
            ),
            matched_name: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The account name associated with the bank account as provided by the VoP provider, only present if there is a match or close match.",
              }),
            ),
            message: Schema.String.annotate({
              description: "A message describing the match result.",
            }),
            provided_business_type: Schema.optionalKey(
              Schema.Union([
                Schema.Literal("business"),
                Schema.Literal("personal"),
              ]).annotate({
                description:
                  "The business type provided by the user. Only present for Confirmation of Payee (CoP) verifications.",
              }),
            ),
            provided_name: Schema.String.annotate({
              description: "The name associated with the provided recipient.",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ description: "Details for the match result." }),
        object: Schema.Literal(
          "v2.money_management.recipient_verification",
        ).annotate({
          description:
            "String representing the object's type. Objects of the same type share the same value of the object field.",
        }),
        payout_method: Schema.String.annotate({
          description: "ID of the payout method that was verified.",
        }),
        recipient: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "ID of the recipient account. Omitted for same-entity payouts.",
          }),
        ),
        status: Schema.Union([
          Schema.Literal("acknowledged"),
          Schema.Literal("awaiting_acknowledgement"),
          Schema.Literal("consumed"),
          Schema.Literal("expired"),
          Schema.Literal("verified"),
        ]).annotate({
          description: "Current status of the recipient verification.",
        }),
        status_transitions: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              acknowledged_at: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Timestamp describing when a RecipientVerification changed status to `acknowledged`.\nRepresented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.",
                  format: "date-time",
                }),
              ),
              consumed_at: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Timestamp describing when a RecipientVerification changed status to `consumed`.\nRepresented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.",
                  format: "date-time",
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
            description:
              "Hash containing timestamps of when the object transitioned to a particular status.",
          }),
        ),
        verification_type: Schema.Union([
          Schema.Literal("confirmation_of_payee"),
          Schema.Literal("verification_of_payee"),
        ]).annotate({
          description:
            "Open Enum. The type of verification performed: `verification_of_payee`, `confirmation_of_payee`.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.money_management.recipient_verification",
      title: "Recipient Verification",
      description:
        "RecipientVerification represents a verification of recipient you intend to send funds to.",
    }),
  );
export type Stripev2_money_management_recipient_verification =
  typeof Stripev2_money_management_recipient_verification.Type;
export const Stripedeleted_bank_account = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      currency: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description:
              "Three-letter [ISO code for the currency](https://stripe.com/docs/payouts) paid out to the bank account.",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
      deleted: Schema.Literal(true).annotate({
        description: "Always true for a deleted object",
      }),
      id: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
      object: Schema.Literal("bank_account").annotate({
        description:
          "String representing the object's type. Objects of the same type share the same value.",
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripedeleted_bank_account",
    title: "DeletedBankAccount",
    description: "",
  }),
);
export type Stripedeleted_bank_account = typeof Stripedeleted_bank_account.Type;
export const Stripedeleted_card = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      currency: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description:
              "Three-letter [ISO code for the currency](https://stripe.com/docs/payouts) paid out to the bank account.",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
      deleted: Schema.Literal(true).annotate({
        description: "Always true for a deleted object",
      }),
      id: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
      object: Schema.Literal("card").annotate({
        description:
          "String representing the object's type. Objects of the same type share the same value.",
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripedeleted_card",
    title: "DeletedCard",
    description: "",
  }),
);
export type Stripedeleted_card = typeof Stripedeleted_card.Type;
export const Stripeaddress = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      city: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description: "City, district, suburb, town, or village.",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
      country: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description:
              "Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
      line1: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description:
              "Address line 1, such as the street, PO Box, or company name.",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
      line2: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description:
              "Address line 2, such as the apartment, suite, unit, or building.",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
      postal_code: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({ description: "ZIP or postal code." }).check(
            Schema.isMaxCodePoints(5000),
          ),
          Schema.Null,
        ]),
      ),
      state: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description:
              "State, county, province, or region ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)).",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripeaddress",
    title: "Address",
    description: "",
  }),
);
export type Stripeaddress = typeof Stripeaddress.Type;
export const Stripelegal_entity_japan_address =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        city: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({ description: "City/Ward." }).check(
              Schema.isMaxCodePoints(5000),
            ),
            Schema.Null,
          ]),
        ),
        country: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        line1: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "Block/Building number.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        line2: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({ description: "Building details." }).check(
              Schema.isMaxCodePoints(5000),
            ),
            Schema.Null,
          ]),
        ),
        postal_code: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "ZIP or postal code.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        state: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({ description: "Prefecture." }).check(
              Schema.isMaxCodePoints(5000),
            ),
            Schema.Null,
          ]),
        ),
        town: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({ description: "Town/cho-me." }).check(
              Schema.isMaxCodePoints(5000),
            ),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripelegal_entity_japan_address",
      title: "LegalEntityJapanAddress",
      description: "",
    }),
  );
export type Stripelegal_entity_japan_address =
  typeof Stripelegal_entity_japan_address.Type;
export const Stripelegal_entity_dob = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      day: Schema.optionalKey(
        Schema.Union([
          Schema.Number.annotate({
            description: "The day of birth, between 1 and 31.",
          }).check(Schema.isInt()),
          Schema.Null,
        ]),
      ),
      month: Schema.optionalKey(
        Schema.Union([
          Schema.Number.annotate({
            description: "The month of birth, between 1 and 12.",
          }).check(Schema.isInt()),
          Schema.Null,
        ]),
      ),
      year: Schema.optionalKey(
        Schema.Union([
          Schema.Number.annotate({
            description: "The four-digit year of birth.",
          }).check(Schema.isInt()),
          Schema.Null,
        ]),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripelegal_entity_dob",
    title: "LegalEntityDOB",
    description: "",
  }),
);
export type Stripelegal_entity_dob = typeof Stripelegal_entity_dob.Type;
export const Stripeperson_relationship = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      authorizer: Schema.optionalKey(
        Schema.Union([
          Schema.Boolean.annotate({
            description:
              "Whether the person is the authorizer of the account's representative.",
          }),
          Schema.Null,
        ]),
      ),
      director: Schema.optionalKey(
        Schema.Union([
          Schema.Boolean.annotate({
            description:
              "Whether the person is a director of the account's legal entity. Directors are typically members of the governing board of the company, or responsible for ensuring the company meets its regulatory obligations.",
          }),
          Schema.Null,
        ]),
      ),
      executive: Schema.optionalKey(
        Schema.Union([
          Schema.Boolean.annotate({
            description:
              "Whether the person has significant responsibility to control, manage, or direct the organization.",
          }),
          Schema.Null,
        ]),
      ),
      legal_guardian: Schema.optionalKey(
        Schema.Union([
          Schema.Boolean.annotate({
            description:
              "Whether the person is the legal guardian of the account's representative.",
          }),
          Schema.Null,
        ]),
      ),
      owner: Schema.optionalKey(
        Schema.Union([
          Schema.Boolean.annotate({
            description:
              "Whether the person is an owner of the account\u2019s legal entity.",
          }),
          Schema.Null,
        ]),
      ),
      percent_ownership: Schema.optionalKey(
        Schema.Union([
          Schema.Number.annotate({
            description:
              "The percent owned by the person of the account's legal entity.",
          }).check(Schema.isFinite()),
          Schema.Null,
        ]),
      ),
      representative: Schema.optionalKey(
        Schema.Union([
          Schema.Boolean.annotate({
            description:
              "Whether the person is authorized as the primary representative of the account. This is the person nominated by the business to provide information about themselves, and general information about the account. There can only be one representative at any given time. At the time the account is created, this person should be set to the person responsible for opening the account.",
          }),
          Schema.Null,
        ]),
      ),
      title: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description: "The person's title (e.g., CEO, Support Engineer).",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripeperson_relationship",
    title: "PersonRelationship",
    description: "",
  }),
);
export type Stripeperson_relationship = typeof Stripeperson_relationship.Type;
export const Stripeapp_service_resource_install_content_security_policy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        connect_src: Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description: "The URLs that the app can make network requests to.",
        }),
        image_src: Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description: "The URLs that the app can load images from.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeapp_service_resource_install_content_security_policy",
      title: "AppServiceResourceInstallContentSecurityPolicy",
      description: "",
    }),
  );
export type Stripeapp_service_resource_install_content_security_policy =
  typeof Stripeapp_service_resource_install_content_security_policy.Type;
export const Stripefeedback_options_status_transitions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        deactivated_at: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "The time the feedback option was deactivated, if any. Measured in seconds since Unix epoch.",
              format: "unix-time",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripefeedback_options_status_transitions",
      title: "FeedbackOptionsStatusTransitions",
      description: "",
    }),
  );
export type Stripefeedback_options_status_transitions =
  typeof Stripefeedback_options_status_transitions.Type;
export const Stripeapplication = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
      name: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description: "The name of the application.",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
      object: Schema.Literal("application").annotate({
        description:
          "String representing the object's type. Objects of the same type share the same value.",
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripeapplication",
    title: "Application",
    description: "",
  }),
);
export type Stripeapplication = typeof Stripeapplication.Type;
export const Stripedeleted_application = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      deleted: Schema.Literal(true).annotate({
        description: "Always true for a deleted object",
      }),
      id: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
      name: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description: "The name of the application.",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
      object: Schema.Literal("application").annotate({
        description:
          "String representing the object's type. Objects of the same type share the same value.",
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripedeleted_application",
    title: "DeletedApplication",
    description: "",
  }),
);
export type Stripedeleted_application = typeof Stripedeleted_application.Type;
export const Striperadar_radar_options = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      session: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "A [Radar Session](https://docs.stripe.com/radar/radar-session) is a snapshot of the browser metadata and device details that help Radar make more accurate predictions on your payments.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Striperadar_radar_options",
    title: "RadarOption",
    description:
      "Options to configure Radar. See [Radar Session](https://docs.stripe.com/radar/radar-session) for more information.",
  }),
);
export type Striperadar_radar_options = typeof Striperadar_radar_options.Type;
export const Stripeline_items_adjustable_quantity =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        enabled: Schema.Boolean,
        maximum: Schema.optionalKey(
          Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
        ),
        minimum: Schema.optionalKey(
          Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeline_items_adjustable_quantity",
      title: "LineItemsAdjustableQuantity",
      description: "",
    }),
  );
export type Stripeline_items_adjustable_quantity =
  typeof Stripeline_items_adjustable_quantity.Type;
export const Stripeclimate_removals_beneficiary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        public_name: Schema.String.annotate({
          description:
            "Publicly displayable name for the end beneficiary of carbon removal.",
        }).check(Schema.isMaxCodePoints(5000)),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeclimate_removals_beneficiary",
      title: "ClimateRemovalsBeneficiary",
      description: "",
    }),
  );
export type Stripeclimate_removals_beneficiary =
  typeof Stripeclimate_removals_beneficiary.Type;
export const Stripecoupon_applies_to = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      products: Schema.Array(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ).annotate({
        description: "A list of product IDs this coupon applies to",
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripecoupon_applies_to",
    title: "AppliesTo",
    description: "",
  }),
);
export type Stripecoupon_applies_to = typeof Stripecoupon_applies_to.Type;
export const Stripecoupon_currency_option = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        amount_off: Schema.Number.annotate({
          description:
            "Amount (in the `currency` specified) that will be taken off the subtotal of any invoices for this customer.",
        }).check(Schema.isInt()),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripecoupon_currency_option",
      title: "CouponCurrencyOption",
      description: "",
    }),
);
export type Stripecoupon_currency_option =
  typeof Stripecoupon_currency_option.Type;
export const Stripesmor_resource_managed_payments =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        enabled: Schema.Boolean.annotate({
          description:
            "Set to `true` to enable [Managed Payments](https://docs.stripe.com/payments/managed-payments), Stripe's merchant of record solution, for this session.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripesmor_resource_managed_payments",
      title: "SmorResourceManagedPayments",
      description: "",
    }),
  );
export type Stripesmor_resource_managed_payments =
  typeof Stripesmor_resource_managed_payments.Type;
export const Stripeforwarded_request_context = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        destination_duration: Schema.Number.annotate({
          description:
            "The time it took in milliseconds for the destination endpoint to respond.",
        }).check(Schema.isInt()),
        destination_ip_address: Schema.String.annotate({
          description: "The IP address of the destination.",
        }).check(Schema.isMaxCodePoints(5000)),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeforwarded_request_context",
      title: "ForwardedRequestContext",
      description: "Metadata about the forwarded request.",
    }),
);
export type Stripeforwarded_request_context =
  typeof Stripeforwarded_request_context.Type;
export const Stripegelato_session_last_error = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        code: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("abandoned"),
              Schema.Literal("consent_declined"),
              Schema.Literal("country_not_supported"),
              Schema.Literal("device_not_supported"),
              Schema.Literal("document_expired"),
              Schema.Literal("document_type_not_supported"),
              Schema.Literal("document_unverified_other"),
              Schema.Literal("email_unverified_other"),
              Schema.Literal("email_verification_declined"),
              Schema.Literal("id_number_insufficient_document_data"),
              Schema.Literal("id_number_mismatch"),
              Schema.Literal("id_number_unverified_other"),
              Schema.Literal("phone_unverified_other"),
              Schema.Literal("phone_verification_declined"),
              Schema.Literal("selfie_document_missing_photo"),
              Schema.Literal("selfie_face_mismatch"),
              Schema.Literal("selfie_manipulated"),
              Schema.Literal("selfie_unverified_other"),
              Schema.Literal("under_supported_age"),
            ]).annotate({
              description:
                "A short machine-readable string giving the reason for the verification or user-session failure.",
            }),
            Schema.Null,
          ]),
        ),
        reason: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "A message that explains the reason for verification or user-session failure.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripegelato_session_last_error",
      title: "SessionLastError",
      description: "Shows last VerificationSession error",
    }),
);
export type Stripegelato_session_last_error =
  typeof Stripegelato_session_last_error.Type;
export const Stripegelato_provided_details = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        email: Schema.optionalKey(
          Schema.String.annotate({
            description: "Email of user being verified",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        phone: Schema.optionalKey(
          Schema.String.annotate({
            description: "Phone number of user being verified",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripegelato_provided_details",
      title: "GelatoProvidedDetails",
      description: "",
    }),
);
export type Stripegelato_provided_details =
  typeof Stripegelato_provided_details.Type;
export const Stripeverification_session_redaction =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        status: Schema.Union([
          Schema.Literal("processing"),
          Schema.Literal("redacted"),
          Schema.Literal("validated"),
        ]).annotate({
          description:
            "Indicates whether this object and its related objects have been redacted or not.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeverification_session_redaction",
      title: "verification_session_redaction",
      description: "",
    }),
  );
export type Stripeverification_session_redaction =
  typeof Stripeverification_session_redaction.Type;
export const Stripegelato_related_person = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        account: Schema.String.annotate({
          description:
            "Token referencing the associated Account of the related Person resource.",
        }).check(Schema.isMaxCodePoints(5000)),
        person: Schema.String.annotate({
          description: "Token referencing the related Person resource.",
        }).check(Schema.isMaxCodePoints(5000)),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripegelato_related_person",
      title: "GelatoRelatedPerson",
      description: "",
    }),
);
export type Stripegelato_related_person =
  typeof Stripegelato_related_person.Type;
export const Stripeinvoicing_rule = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      type: Schema.Literal("defer_until_credited_items_resolved").annotate({
        description: "The type of invoicing rule.",
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripeinvoicing_rule",
    title: "InvoicingRule",
    description: "",
  }),
);
export type Stripeinvoicing_rule = typeof Stripeinvoicing_rule.Type;
export const Stripeconnect_account_reference = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        account: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Schema.suspend((): Schema.Codec<Stripeaccount> => Stripeaccount),
          ]).annotate({
            description:
              "The connected account being referenced when `type` is `account`.",
          }),
        ),
        type: Schema.Union([
          Schema.Literal("account"),
          Schema.Literal("self"),
        ]).annotate({ description: "Type of the account referenced." }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeconnect_account_reference",
      title: "ConnectAccountReference",
      description: "",
    }),
);
export type Stripeconnect_account_reference = {
  readonly account?: typeof Schema.String.Type | Stripeaccount;
  readonly type: "account" | "self";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripetransform_usage = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      divide_by: Schema.Number.annotate({
        description: "Divide usage by this number.",
      }).check(Schema.isInt()),
      round: Schema.Union([
        Schema.Literal("down"),
        Schema.Literal("up"),
      ]).annotate({
        description: "After division, either round the result `up` or `down`.",
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripetransform_usage",
    title: "TransformUsage",
    description: "",
  }),
);
export type Stripetransform_usage = typeof Stripetransform_usage.Type;
export const Stripecustom_unit_amount = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      maximum: Schema.optionalKey(
        Schema.Union([
          Schema.Number.annotate({
            description:
              "The maximum unit amount the customer can specify for this item.",
          }).check(Schema.isInt()),
          Schema.Null,
        ]),
      ),
      minimum: Schema.optionalKey(
        Schema.Union([
          Schema.Number.annotate({
            description:
              "The minimum unit amount the customer can specify for this item. Must be at least the minimum charge amount.",
          }).check(Schema.isInt()),
          Schema.Null,
        ]),
      ),
      preset: Schema.optionalKey(
        Schema.Union([
          Schema.Number.annotate({
            description:
              "The starting unit amount which can be updated by the customer.",
          }).check(Schema.isInt()),
          Schema.Null,
        ]),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripecustom_unit_amount",
    title: "CustomUnitAmount",
    description: "",
  }),
);
export type Stripecustom_unit_amount = typeof Stripecustom_unit_amount.Type;
export const Striperecurring = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      interval: Schema.Union([
        Schema.Literal("day"),
        Schema.Literal("month"),
        Schema.Literal("week"),
        Schema.Literal("year"),
      ]).annotate({
        description:
          "The frequency at which a subscription is billed. One of `day`, `week`, `month` or `year`.",
      }),
      interval_count: Schema.Number.annotate({
        description:
          "The number of intervals (specified in the `interval` attribute) between subscription billings. For example, `interval=month` and `interval_count=3` bills every 3 months.",
      }).check(Schema.isInt()),
      meter: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description: "The meter tracking the usage of a metered price",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
      usage_type: Schema.Union([
        Schema.Literal("licensed"),
        Schema.Literal("metered"),
      ]).annotate({
        description:
          "Configures how the quantity per period should be determined. Can be either `metered` or `licensed`. `licensed` automatically bills the `quantity` set when adding it to a subscription. `metered` aggregates the total usage based on usage records. Defaults to `licensed`.",
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Striperecurring",
    title: "Recurring",
    description: "",
  }),
);
export type Striperecurring = typeof Striperecurring.Type;
export const Stripetransform_quantity = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      divide_by: Schema.Number.annotate({
        description: "Divide usage by this number.",
      }).check(Schema.isInt()),
      round: Schema.Union([
        Schema.Literal("down"),
        Schema.Literal("up"),
      ]).annotate({
        description: "After division, either round the result `up` or `down`.",
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripetransform_quantity",
    title: "TransformQuantity",
    description: "",
  }),
);
export type Stripetransform_quantity = typeof Stripetransform_quantity.Type;
export const Stripedeleted_price = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      deleted: Schema.Literal(true).annotate({
        description: "Always true for a deleted object",
      }),
      id: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
      object: Schema.Literal("price").annotate({
        description:
          "String representing the object's type. Objects of the same type share the same value.",
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripedeleted_price",
    title: "DeletedPrice",
    description: "",
  }),
);
export type Stripedeleted_price = typeof Stripedeleted_price.Type;
export const Stripepackage_dimensions = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      height: Schema.Number.annotate({
        description: "Height, in inches.",
      }).check(Schema.isFinite()),
      length: Schema.Number.annotate({
        description: "Length, in inches.",
      }).check(Schema.isFinite()),
      weight: Schema.Number.annotate({
        description: "Weight, in ounces.",
      }).check(Schema.isFinite()),
      width: Schema.Number.annotate({ description: "Width, in inches." }).check(
        Schema.isFinite(),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripepackage_dimensions",
    title: "PackageDimensions",
    description: "",
  }),
);
export type Stripepackage_dimensions = typeof Stripepackage_dimensions.Type;
export const Stripequotes_resource_from_quote =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        is_revision: Schema.Boolean.annotate({
          description: "Whether this quote is a revision of a different quote.",
        }),
        quote: Schema.Union([
          Schema.String.check(Schema.isMaxCodePoints(5000)),
          Schema.suspend((): Schema.Codec<Stripequote> => Stripequote),
        ]).annotate({ description: "The quote that was cloned." }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripequotes_resource_from_quote",
      title: "QuotesResourceFromQuote",
      description: "",
    }),
  );
export type Stripequotes_resource_from_quote = {
  readonly is_revision: typeof Schema.Boolean.Type;
  readonly quote: typeof Schema.String.Type | Stripequote;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripequotes_resource_status_transitions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        accepted_at: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "The time that the quote was accepted. Measured in seconds since Unix epoch.",
              format: "unix-time",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        canceled_at: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "The time that the quote was canceled. Measured in seconds since Unix epoch.",
              format: "unix-time",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        finalized_at: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "The time that the quote was finalized. Measured in seconds since Unix epoch.",
              format: "unix-time",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripequotes_resource_status_transitions",
      title: "QuotesResourceStatusTransitions",
      description: "",
    }),
  );
export type Stripequotes_resource_status_transitions =
  typeof Stripequotes_resource_status_transitions.Type;
export const Stripefinancial_reporting_finance_report_run_run_parameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        columns: Schema.optionalKey(
          Schema.Array(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ).annotate({
            description:
              "The set of output columns requested for inclusion in the report run.",
          }),
        ),
        connected_account: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Connected account ID by which to filter the report run.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        currency: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Currency of objects to be included in the report run.",
            format: "currency",
          }),
        ),
        interval_end: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              "Ending timestamp of data to be included in the report run. Can be any UTC timestamp between 1 second after the user specified `interval_start` and 1 second before this report's last `data_available_end` value.",
            format: "unix-time",
          }).check(Schema.isInt()),
        ),
        interval_start: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              "Starting timestamp of data to be included in the report run. Can be any UTC timestamp between 1 second after this report's `data_available_start` and 1 second before the user specified `interval_end` value.",
            format: "unix-time",
          }).check(Schema.isInt()),
        ),
        payout: Schema.optionalKey(
          Schema.String.annotate({
            description: "Payout ID by which to filter the report run.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        reporting_category: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Category of balance transactions to be included in the report run.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        timezone: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Defaults to `Etc/UTC`. The output timezone for all timestamps in the report. A list of possible time zone values is maintained at the [IANA Time Zone Database](http://www.iana.org/time-zones). Has no effect on `interval_start` or `interval_end`.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripefinancial_reporting_finance_report_run_run_parameters",
      title: "FinancialReportingFinanceReportRunRunParameters",
      description: "",
    }),
  );
export type Stripefinancial_reporting_finance_report_run_run_parameters =
  typeof Stripefinancial_reporting_finance_report_run_run_parameters.Type;
export const Stripeterminal_configuration_configuration_resource_cellular_config =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        enabled: Schema.Boolean.annotate({
          description:
            "Whether a cellular-capable reader can connect to the internet over cellular.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripeterminal_configuration_configuration_resource_cellular_config",
      title: "TerminalConfigurationConfigurationResourceCellularConfig",
      description: "",
    }),
  );
export type Stripeterminal_configuration_configuration_resource_cellular_config =
  typeof Stripeterminal_configuration_configuration_resource_cellular_config.Type;
export const Stripeterminal_configuration_configuration_resource_offline_config =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        enabled: Schema.optionalKey(
          Schema.Union([
            Schema.Boolean.annotate({
              description:
                "Determines whether to allow transactions to be collected while reader is offline. Defaults to false.",
            }),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripeterminal_configuration_configuration_resource_offline_config",
      title: "TerminalConfigurationConfigurationResourceOfflineConfig",
      description: "",
    }),
  );
export type Stripeterminal_configuration_configuration_resource_offline_config =
  typeof Stripeterminal_configuration_configuration_resource_offline_config.Type;
export const Stripeterminal_configuration_configuration_resource_reader_security_config =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        admin_menu_passcode: Schema.String.annotate({
          description: "Passcode used to access a reader's admin menu.",
        }).check(Schema.isMaxCodePoints(5000)),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripeterminal_configuration_configuration_resource_reader_security_config",
      title: "TerminalConfigurationConfigurationResourceReaderSecurityConfig",
      description: "",
    }),
  );
export type Stripeterminal_configuration_configuration_resource_reader_security_config =
  typeof Stripeterminal_configuration_configuration_resource_reader_security_config.Type;
export const Stripeterminal_configuration_configuration_resource_reboot_window =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        end_hour: Schema.Number.annotate({
          description:
            "Integer between 0 to 23 that represents the end hour of the reboot time window. The value must be different than the start_hour.",
        }).check(Schema.isInt()),
        start_hour: Schema.Number.annotate({
          description:
            "Integer between 0 to 23 that represents the start hour of the reboot time window.",
        }).check(Schema.isInt()),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripeterminal_configuration_configuration_resource_reboot_window",
      title: "TerminalConfigurationConfigurationResourceRebootWindow",
      description: "",
    }),
  );
export type Stripeterminal_configuration_configuration_resource_reboot_window =
  typeof Stripeterminal_configuration_configuration_resource_reboot_window.Type;
export const Stripeaddress_api_resource_terminal =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        city: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "City, district, suburb, town, or village.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        country: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        line1: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Address line 1, such as the street, PO Box, or company name.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        line2: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Address line 2, such as the apartment, suite, unit, or building.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        postal_code: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "ZIP or postal code.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        state: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "State, county, province, or region ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)).",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeaddress_api_resource_terminal",
      title: "AddressAPIResourceTerminal",
      description: "",
    }),
  );
export type Stripeaddress_api_resource_terminal =
  typeof Stripeaddress_api_resource_terminal.Type;
export const Stripethree_d_secure_standalone_resource_acquirer_details =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        acquirer_bin: Schema.optionalKey(
          Schema.String.annotate({
            description: "The Acquirer BIN (specific to the directory_server).",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        acquirer_country: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The two-letter country code of the acquirer ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        acquirer_merchant_id: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The Merchant ID (or Card Acceptor ID) that your acquirer assigned you (specific to the directory_server).",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        mcc: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The [merchant category code](https://en.wikipedia.org/wiki/Merchant_category_code) as defined by each payment system or directory server.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        merchant_name: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The merchant name assigned by the acquirer or payment system. Same name used in the authorization message as defined in [ISO 8583](https://en.wikipedia.org/wiki/ISO_8583).",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        requestor_id: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Requestor ID if you\u2019re enrolled in the card network\u2019s 3DS program. Otherwise, you can omit this field because Stripe assigns a Requestor ID with the card networks.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripethree_d_secure_standalone_resource_acquirer_details",
      title: "Acquirer Detail",
      description:
        "Contains additional details about the acquirer for a 3DS Authentication.",
    }),
  );
export type Stripethree_d_secure_standalone_resource_acquirer_details =
  typeof Stripethree_d_secure_standalone_resource_acquirer_details.Type;
export const Stripethree_d_secure_standalone_resource_shipping_address =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        city: Schema.optionalKey(
          Schema.String.annotate({
            description: "City, district, suburb, town, or village.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        country: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        line1: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Address line 1, such as the street, PO Box, or company name.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        line2: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Address line 2, such as the apartment, suite, unit, or building.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        postal_code: Schema.optionalKey(
          Schema.String.annotate({ description: "ZIP or postal code." }).check(
            Schema.isMaxCodePoints(5000),
          ),
        ),
        state: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "State, county, province, or region ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)).",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripethree_d_secure_standalone_resource_shipping_address",
      title: "Shipping Address",
      description:
        "Contains details about the shipping address for a 3DS Authentication.",
    }),
  );
export type Stripethree_d_secure_standalone_resource_shipping_address =
  typeof Stripethree_d_secure_standalone_resource_shipping_address.Type;
export const Stripev2_money_management_payout_method =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        archived: Schema.Boolean.annotate({
          description:
            "Whether the payout method was archived. Payout methods can be archived through the /archive API,\nand they will not be automatically archived by Stripe. Archived payout methods cannot be used\nfor outbound money movement.",
        }),
        bank_account: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              bank_account_type: Schema.Union([
                Schema.Literal("checking"),
                Schema.Literal("futsu"),
                Schema.Literal("savings"),
                Schema.Literal("toza"),
              ]).annotate({
                description: "The type of bank account (checking or savings).",
              }),
              bank_name: Schema.String.annotate({
                description:
                  "The name of the bank this bank account is in. This field is populated automatically by Stripe.",
              }),
              branch_number: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The branch number of the bank account, if present.",
                }),
              ),
              country: Schema.String.annotate({
                description: "The country code of the bank account.",
              }),
              financial_connections_account: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The ID of the Financial Connections Account used to create the bank account.",
                }),
              ),
              last4: Schema.String.annotate({
                description: "The last 4 digits of the account number.",
              }),
              routing_number: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The routing number of the bank account, if present.",
                }),
              ),
              supported_currencies: Schema.Array(Schema.String).annotate({
                description:
                  "The list of currencies supported by this bank account.",
              }),
              swift_code: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The swift code of the bank or financial institution.",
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
            description: "The PayoutMethodBankAccount object details.",
          }),
        ),
        card: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              exp_month: Schema.String.annotate({
                description: "The month the card expires.",
              }),
              exp_year: Schema.String.annotate({
                description: "The year the card expires.",
              }),
              fingerprint: Schema.String.annotate({
                description:
                  "Uniquely identifies this particular card number. You can use this attribute to check whether two\nrecipients who've signed up with you are using the same card number, for example.",
              }),
              last4: Schema.String.annotate({
                description: "The last 4 digits of the card number.",
              }),
              supported_currencies: Schema.Array(Schema.String).annotate({
                description:
                  "The list of currencies supported by this bank account.",
              }),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ description: "The PayoutMethodCard object details." }),
        ),
        created: Schema.String.annotate({
          description: "Created timestamp.",
          format: "date-time",
        }),
        id: Schema.String.annotate({
          description: "ID of the PayoutMethod object.",
        }),
        latest_outbound_setup_intent: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "ID of the underlying active OutboundSetupIntent object, if any.",
          }),
        ),
        livemode: Schema.Boolean.annotate({
          description:
            "Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.",
        }),
        object: Schema.Literal("v2.money_management.payout_method").annotate({
          description:
            "String representing the object's type. Objects of the same type share the same value of the object field.",
        }),
        restricted: Schema.Boolean.annotate({
          description:
            "Whether the Payout Method is currently unusable for money movement, despite potentially being correctly set up.\nPlease reach out to Stripe Support for more information.",
        }),
        type: Schema.Union([
          Schema.Literal("bank_account"),
          Schema.Literal("card"),
        ]).annotate({ description: "Open Enum. The type of payout method." }),
        usage_status: Schema.StructWithRest(
          Schema.Struct({
            payments: Schema.Union([
              Schema.Literal("disabled"),
              Schema.Literal("eligible"),
              Schema.Literal("ineligible"),
              Schema.Literal("invalid"),
              Schema.Literal("requires_action"),
            ]).annotate({
              description:
                "Payments status - used when sending OutboundPayments (sending funds to recipients).\nIf disabled, enable the payout method by creating an OutboundSetupIntent using [`POST /v2/money_management/outbound_setup_intents`](https://docs.stripe.com/api/v2/money-management/outbound-setup-intents/create).",
            }),
            transfers: Schema.Union([
              Schema.Literal("disabled"),
              Schema.Literal("eligible"),
              Schema.Literal("ineligible"),
              Schema.Literal("invalid"),
              Schema.Literal("requires_action"),
            ]).annotate({
              description:
                "Transfers status - used when making an OutboundTransfer (sending funds to yourself).\nIf disabled, enable the payout method by creating an OutboundSetupIntent using [`POST /v2/money_management/outbound_setup_intents`](https://docs.stripe.com/api/v2/money-management/outbound-setup-intents/create).",
            }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description:
            "Indicates whether the payout method has met the necessary requirements for outbound money movement.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripev2.money_management.payout_method",
      title: "Payout Method",
      description:
        "Use the PayoutMethods API to list and interact with PayoutMethod objects.",
    }),
  );
export type Stripev2_money_management_payout_method =
  typeof Stripev2_money_management_payout_method.Type;
export const Stripelegal_entity_directorship_declaration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        date: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "The Unix timestamp marking when the directorship declaration attestation was made.",
              format: "unix-time",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        ip: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The IP address from which the directorship declaration attestation was made.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        user_agent: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The user-agent string from the browser where the directorship declaration attestation was made.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripelegal_entity_directorship_declaration",
      title: "LegalEntityDirectorshipDeclaration",
      description: "",
    }),
  );
export type Stripelegal_entity_directorship_declaration =
  typeof Stripelegal_entity_directorship_declaration.Type;
export const Stripelegal_entity_ubo_declaration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        date: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "The Unix timestamp marking when the beneficial owner attestation was made.",
              format: "unix-time",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        ip: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The IP address from which the beneficial owner attestation was made.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        user_agent: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The user-agent string from the browser where the beneficial owner attestation was made.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripelegal_entity_ubo_declaration",
      title: "LegalEntityUBODeclaration",
      description: "",
    }),
  );
export type Stripelegal_entity_ubo_declaration =
  typeof Stripelegal_entity_ubo_declaration.Type;
export const Stripelegal_entity_registration_date =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        day: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description: "The day of registration, between 1 and 31.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        month: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description: "The month of registration, between 1 and 12.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        year: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description: "The four-digit year of registration.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripelegal_entity_registration_date",
      title: "LegalEntityRegistrationDate",
      description: "",
    }),
  );
export type Stripelegal_entity_registration_date =
  typeof Stripelegal_entity_registration_date.Type;
export const Stripelegal_entity_representative_declaration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        date: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "The Unix timestamp marking when the representative declaration attestation was made.",
              format: "unix-time",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        ip: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The IP address from which the representative declaration attestation was made.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        user_agent: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The user-agent string from the browser where the representative declaration attestation was made.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripelegal_entity_representative_declaration",
      title: "LegalEntityRepresentativeDeclaration",
      description: "",
    }),
  );
export type Stripelegal_entity_representative_declaration =
  typeof Stripelegal_entity_representative_declaration.Type;
export const Stripeperson_additional_tos_acceptance =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        date: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "The Unix timestamp marking when the legal guardian accepted the service agreement.",
              format: "unix-time",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        ip: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The IP address from which the legal guardian accepted the service agreement.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        user_agent: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The user agent of the browser from which the legal guardian accepted the service agreement.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeperson_additional_tos_acceptance",
      title: "PersonAdditionalTOSAcceptance",
      description: "",
    }),
  );
export type Stripeperson_additional_tos_acceptance =
  typeof Stripeperson_additional_tos_acceptance.Type;
export const Stripeperson_ethnicity_details = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        ethnicity: Schema.optionalKey(
          Schema.Union([
            Schema.Array(
              Schema.Union([
                Schema.Literal("cuban"),
                Schema.Literal("hispanic_or_latino"),
                Schema.Literal("mexican"),
                Schema.Literal("not_hispanic_or_latino"),
                Schema.Literal("other_hispanic_or_latino"),
                Schema.Literal("prefer_not_to_answer"),
                Schema.Literal("puerto_rican"),
              ]),
            ).annotate({ description: "The persons ethnicity" }),
            Schema.Null,
          ]),
        ),
        ethnicity_other: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Please specify your origin, when other is selected.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeperson_ethnicity_details",
      title: "PersonEthnicityDetails",
      description: "",
    }),
);
export type Stripeperson_ethnicity_details =
  typeof Stripeperson_ethnicity_details.Type;
export const Stripeperson_race_details = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      race: Schema.optionalKey(
        Schema.Union([
          Schema.Array(
            Schema.Union([
              Schema.Literal("african_american"),
              Schema.Literal("american_indian_or_alaska_native"),
              Schema.Literal("asian"),
              Schema.Literal("asian_indian"),
              Schema.Literal("black_or_african_american"),
              Schema.Literal("chinese"),
              Schema.Literal("ethiopian"),
              Schema.Literal("filipino"),
              Schema.Literal("guamanian_or_chamorro"),
              Schema.Literal("haitian"),
              Schema.Literal("jamaican"),
              Schema.Literal("japanese"),
              Schema.Literal("korean"),
              Schema.Literal("native_hawaiian"),
              Schema.Literal("native_hawaiian_or_other_pacific_islander"),
              Schema.Literal("nigerian"),
              Schema.Literal("other_asian"),
              Schema.Literal("other_black_or_african_american"),
              Schema.Literal("other_pacific_islander"),
              Schema.Literal("prefer_not_to_answer"),
              Schema.Literal("samoan"),
              Schema.Literal("somali"),
              Schema.Literal("vietnamese"),
              Schema.Literal("white"),
            ]),
          ).annotate({ description: "The persons race." }),
          Schema.Null,
        ]),
      ),
      race_other: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description: "Please specify your race, when other is selected.",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripeperson_race_details",
    title: "PersonRaceDetails",
    description: "",
  }),
);
export type Stripeperson_race_details = typeof Stripeperson_race_details.Type;
export const Stripeplatform_earning_fee_source =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        charge: Schema.optionalKey(
          Schema.String.annotate({
            description: "Charge ID that created this application fee.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        payout: Schema.optionalKey(
          Schema.String.annotate({
            description: "Payout ID that created this application fee.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        type: Schema.Union([
          Schema.Literal("charge"),
          Schema.Literal("payout"),
        ]).annotate({
          description: "Type of object that created the application fee.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeplatform_earning_fee_source",
      title: "PlatformEarningFeeSource",
      description: "",
    }),
  );
export type Stripeplatform_earning_fee_source =
  typeof Stripeplatform_earning_fee_source.Type;
export const Stripefee_refund = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      amount: Schema.Number.annotate({
        description: "Amount, in cents (or local equivalent).",
      }).check(Schema.isInt()),
      balance_transaction: Schema.optionalKey(
        Schema.Union([
          Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Schema.suspend(
              (): Schema.Codec<Stripebalance_transaction> =>
                Stripebalance_transaction,
            ),
          ]).annotate({
            description:
              "Balance transaction that describes the impact on your account balance.",
          }),
          Schema.Null,
        ]),
      ),
      created: Schema.Number.annotate({
        description:
          "Time at which the object was created. Measured in seconds since the Unix epoch.",
        format: "unix-time",
      }).check(Schema.isInt()),
      currency: Schema.String.annotate({
        description:
          "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
        format: "currency",
      }),
      fee: Schema.Union([
        Schema.String.check(Schema.isMaxCodePoints(5000)),
        Schema.suspend(
          (): Schema.Codec<Stripeapplication_fee> => Stripeapplication_fee,
        ),
      ]).annotate({
        description: "ID of the application fee that was refunded.",
      }),
      id: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
      metadata: Schema.optionalKey(
        Schema.Union([
          Schema.Record(
            Schema.String,
            Schema.String.check(Schema.isMaxCodePoints(500)),
          ).annotate({
            description:
              "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
          }),
          Schema.Null,
        ]),
      ),
      object: Schema.Literal("fee_refund").annotate({
        description:
          "String representing the object's type. Objects of the same type share the same value.",
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripefee_refund",
    title: "Application Fee Refund",
    description:
      "`Application Fee Refund` objects allow you to refund an application fee that\nhas previously been created but not yet refunded. Funds will be refunded to\nthe Stripe account from which the fee was originally collected.\n\nRelated guide: [Refunding application fees](https://docs.stripe.com/connect/destination-charges#refunding-app-fee)",
  }),
);
export type Stripefee_refund = {
  readonly amount: typeof Schema.Number.Type;
  readonly balance_transaction?:
    | (typeof Schema.String.Type | Stripebalance_transaction)
    | typeof Schema.Null.Type;
  readonly created: typeof Schema.Number.Type;
  readonly currency: typeof Schema.String.Type;
  readonly fee: typeof Schema.String.Type | Stripeapplication_fee;
  readonly id: typeof Schema.String.Type;
  readonly metadata?:
    | Readonly<Record<typeof Schema.String.Type, typeof Schema.String.Type>>
    | typeof Schema.Null.Type;
  readonly object: "fee_refund";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripefee = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      amount: Schema.Number.annotate({
        description: "Amount of the fee, in cents.",
      }).check(Schema.isInt()),
      application: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description: "ID of the Connect application that earned the fee.",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
      currency: Schema.String.annotate({
        description:
          "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
        format: "currency",
      }),
      description: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description:
              "An arbitrary string attached to the object. Often useful for displaying to users.",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
      type: Schema.String.annotate({
        description:
          "Type of the fee, one of: `application_fee`, `payment_method_passthrough_fee`, `stripe_fee`, `tax`, or `withheld_tax`.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ identifier: "Stripefee", title: "Fee", description: "" }),
);
export type Stripefee = typeof Stripefee.Type;
export const Stripeconnect_collection_transfer =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        amount: Schema.Number.annotate({
          description: "Amount transferred, in cents (or local equivalent).",
        }).check(Schema.isInt()),
        currency: Schema.String.annotate({
          description:
            "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
          format: "currency",
        }),
        destination: Schema.Union([
          Schema.String.check(Schema.isMaxCodePoints(5000)),
          Schema.suspend((): Schema.Codec<Stripeaccount> => Stripeaccount),
        ]).annotate({
          description: "ID of the account that funds are being collected for.",
        }),
        id: Schema.String.annotate({
          description: "Unique identifier for the object.",
        }).check(Schema.isMaxCodePoints(5000)),
        livemode: Schema.Boolean.annotate({
          description:
            "If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.",
        }),
        object: Schema.Literal("connect_collection_transfer").annotate({
          description:
            "String representing the object's type. Objects of the same type share the same value.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeconnect_collection_transfer",
      title: "ConnectCollectionTransfer",
      description: "",
    }),
  );
export type Stripeconnect_collection_transfer = {
  readonly amount: typeof Schema.Number.Type;
  readonly currency: typeof Schema.String.Type;
  readonly destination: typeof Schema.String.Type | Stripeaccount;
  readonly id: typeof Schema.String.Type;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly object: "connect_collection_transfer";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripereserve_transaction = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      amount: Schema.Number.check(Schema.isInt()),
      currency: Schema.String.annotate({
        description:
          "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
        format: "currency",
      }),
      description: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description:
              "An arbitrary string attached to the object. Often useful for displaying to users.",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
      id: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
      object: Schema.Literal("reserve_transaction").annotate({
        description:
          "String representing the object's type. Objects of the same type share the same value.",
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripereserve_transaction",
    title: "ReserveTransaction",
    description: "",
  }),
);
export type Stripereserve_transaction = typeof Stripereserve_transaction.Type;
export const Striperadar_rule = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      action: Schema.String.annotate({
        description: "The action taken on the payment.",
      }).check(Schema.isMaxCodePoints(5000)),
      id: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
      predicate: Schema.String.annotate({
        description: "The predicate to evaluate the payment against.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Striperadar.rule",
    title: "RadarRule",
    description: "",
  }),
);
export type Striperadar_rule = typeof Striperadar_rule.Type;
export const Striperadar_review_resource_location =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        city: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "The city where the payment originated.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        country: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Two-letter ISO code representing the country where the payment originated.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        latitude: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "The geographic latitude where the payment originated.",
            }).check(Schema.isFinite()),
            Schema.Null,
          ]),
        ),
        longitude: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "The geographic longitude where the payment originated.",
            }).check(Schema.isFinite()),
            Schema.Null,
          ]),
        ),
        region: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The state/county/province/region where the payment originated.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Striperadar_review_resource_location",
      title: "RadarReviewResourceLocation",
      description: "",
    }),
  );
export type Striperadar_review_resource_location =
  typeof Striperadar_review_resource_location.Type;
export const Striperadar_review_resource_session =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        browser: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The browser used in this browser session (e.g., `Chrome`).",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        device: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Information about the device used for the browser session (e.g., `Samsung SM-G930T`).",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        platform: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The platform for the browser session (e.g., `Macintosh`).",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        version: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The version for the browser session (e.g., `61.0.3163.100`).",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Striperadar_review_resource_session",
      title: "RadarReviewResourceSession",
      description: "",
    }),
  );
export type Striperadar_review_resource_session =
  typeof Striperadar_review_resource_session.Type;
export const Stripedestination_details_unimplemented =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripedestination_details_unimplemented",
      title: "destination_details_unimplemented",
      description: "",
    }),
  );
export type Stripedestination_details_unimplemented =
  typeof Stripedestination_details_unimplemented.Type;
export const Stripecheckout_affirm_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        capture_method: Schema.optionalKey(
          Schema.Literal("manual").annotate({
            description:
              "Controls when the funds will be captured from the customer's account.",
          }),
        ),
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripecheckout_affirm_payment_method_options",
      title: "CheckoutAffirmPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripecheckout_affirm_payment_method_options =
  typeof Stripecheckout_affirm_payment_method_options.Type;
export const Stripecheckout_afterpay_clearpay_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        capture_method: Schema.optionalKey(
          Schema.Literal("manual").annotate({
            description:
              "Controls when the funds will be captured from the customer's account.",
          }),
        ),
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripecheckout_afterpay_clearpay_payment_method_options",
      title: "CheckoutAfterpayClearpayPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripecheckout_afterpay_clearpay_payment_method_options =
  typeof Stripecheckout_afterpay_clearpay_payment_method_options.Type;
export const Stripecheckout_alipay_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripecheckout_alipay_payment_method_options",
      title: "CheckoutAlipayPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripecheckout_alipay_payment_method_options =
  typeof Stripecheckout_alipay_payment_method_options.Type;
export const Stripecheckout_alma_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        capture_method: Schema.optionalKey(
          Schema.Literal("manual").annotate({
            description:
              "Controls when the funds will be captured from the customer's account.",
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
      identifier: "Stripecheckout_alma_payment_method_options",
      title: "CheckoutAlmaPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripecheckout_alma_payment_method_options =
  typeof Stripecheckout_alma_payment_method_options.Type;
export const Stripecheckout_amazon_pay_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        capture_method: Schema.optionalKey(
          Schema.Literal("manual").annotate({
            description:
              "Controls when the funds will be captured from the customer's account.",
          }),
        ),
        setup_future_usage: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("none"),
            Schema.Literal("off_session"),
          ]).annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripecheckout_amazon_pay_payment_method_options",
      title: "CheckoutAmazonPayPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripecheckout_amazon_pay_payment_method_options =
  typeof Stripecheckout_amazon_pay_payment_method_options.Type;
export const Stripecheckout_au_becs_debit_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
          }),
        ),
        target_date: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Controls when Stripe will attempt to debit the funds from the customer's account. The date must be a string in YYYY-MM-DD format. The date must be in the future and between 3 and 15 calendar days from now.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripecheckout_au_becs_debit_payment_method_options",
      title: "CheckoutAuBecsDebitPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripecheckout_au_becs_debit_payment_method_options =
  typeof Stripecheckout_au_becs_debit_payment_method_options.Type;
export const Stripecheckout_bancontact_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        setup_future_usage: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("none"),
            Schema.Literal("off_session"),
          ]).annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripecheckout_bancontact_payment_method_options",
      title: "CheckoutBancontactPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripecheckout_bancontact_payment_method_options =
  typeof Stripecheckout_bancontact_payment_method_options.Type;
export const Stripecheckout_billie_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        capture_method: Schema.optionalKey(
          Schema.Literal("manual").annotate({
            description:
              "Controls when the funds will be captured from the customer's account.",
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
      identifier: "Stripecheckout_billie_payment_method_options",
      title: "CheckoutBilliePaymentMethodOptions",
      description: "",
    }),
  );
export type Stripecheckout_billie_payment_method_options =
  typeof Stripecheckout_billie_payment_method_options.Type;
export const Stripecheckout_boleto_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        expires_after_days: Schema.Number.annotate({
          description:
            "The number of calendar days before a Boleto voucher expires. For example, if you create a Boleto voucher on Monday and you set expires_after_days to 2, the Boleto voucher will expire on Wednesday at 23:59 America/Sao_Paulo time.",
        }).check(Schema.isInt()),
        setup_future_usage: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("none"),
            Schema.Literal("off_session"),
            Schema.Literal("on_session"),
          ]).annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripecheckout_boleto_payment_method_options",
      title: "CheckoutBoletoPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripecheckout_boleto_payment_method_options =
  typeof Stripecheckout_boleto_payment_method_options.Type;
export const Stripecheckout_cashapp_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        capture_method: Schema.optionalKey(
          Schema.Literal("manual").annotate({
            description:
              "Controls when the funds will be captured from the customer's account.",
          }),
        ),
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripecheckout_cashapp_payment_method_options",
      title: "CheckoutCashappPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripecheckout_cashapp_payment_method_options =
  typeof Stripecheckout_cashapp_payment_method_options.Type;
export const Stripecheckout_eps_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripecheckout_eps_payment_method_options",
      title: "CheckoutEpsPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripecheckout_eps_payment_method_options =
  typeof Stripecheckout_eps_payment_method_options.Type;
export const Stripecheckout_fpx_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripecheckout_fpx_payment_method_options",
      title: "CheckoutFpxPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripecheckout_fpx_payment_method_options =
  typeof Stripecheckout_fpx_payment_method_options.Type;
export const Stripecheckout_giropay_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripecheckout_giropay_payment_method_options",
      title: "CheckoutGiropayPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripecheckout_giropay_payment_method_options =
  typeof Stripecheckout_giropay_payment_method_options.Type;
export const Stripecheckout_grab_pay_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripecheckout_grab_pay_payment_method_options",
      title: "CheckoutGrabPayPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripecheckout_grab_pay_payment_method_options =
  typeof Stripecheckout_grab_pay_payment_method_options.Type;
export const Stripecheckout_ideal_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripecheckout_ideal_payment_method_options",
      title: "CheckoutIdealPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripecheckout_ideal_payment_method_options =
  typeof Stripecheckout_ideal_payment_method_options.Type;
export const Stripecheckout_kakao_pay_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        capture_method: Schema.optionalKey(
          Schema.Literal("manual").annotate({
            description:
              "Controls when the funds will be captured from the customer's account.",
          }),
        ),
        setup_future_usage: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("none"),
            Schema.Literal("off_session"),
          ]).annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripecheckout_kakao_pay_payment_method_options",
      title: "CheckoutKakaoPayPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripecheckout_kakao_pay_payment_method_options =
  typeof Stripecheckout_kakao_pay_payment_method_options.Type;
export const Stripecheckout_klarna_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        capture_method: Schema.optionalKey(
          Schema.Literal("manual").annotate({
            description:
              "Controls when the funds will be captured from the customer's account.",
          }),
        ),
        setup_future_usage: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("none"),
            Schema.Literal("off_session"),
            Schema.Literal("on_session"),
          ]).annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripecheckout_klarna_payment_method_options",
      title: "CheckoutKlarnaPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripecheckout_klarna_payment_method_options =
  typeof Stripecheckout_klarna_payment_method_options.Type;
export const Stripecheckout_konbini_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        expires_after_days: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "The number of calendar days (between 1 and 60) after which Konbini payment instructions will expire. For example, if a PaymentIntent is confirmed with Konbini and `expires_after_days` set to 2 on Monday JST, the instructions will expire on Wednesday 23:59:59 JST.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripecheckout_konbini_payment_method_options",
      title: "CheckoutKonbiniPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripecheckout_konbini_payment_method_options =
  typeof Stripecheckout_konbini_payment_method_options.Type;
export const Stripecheckout_kr_card_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        capture_method: Schema.optionalKey(
          Schema.Literal("manual").annotate({
            description:
              "Controls when the funds will be captured from the customer's account.",
          }),
        ),
        setup_future_usage: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("none"),
            Schema.Literal("off_session"),
          ]).annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripecheckout_kr_card_payment_method_options",
      title: "CheckoutKrCardPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripecheckout_kr_card_payment_method_options =
  typeof Stripecheckout_kr_card_payment_method_options.Type;
export const Stripecheckout_link_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        capture_method: Schema.optionalKey(
          Schema.Literal("manual").annotate({
            description:
              "Controls when the funds will be captured from the customer's account.",
          }),
        ),
        setup_future_usage: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("none"),
            Schema.Literal("off_session"),
          ]).annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripecheckout_link_payment_method_options",
      title: "CheckoutLinkPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripecheckout_link_payment_method_options =
  typeof Stripecheckout_link_payment_method_options.Type;
export const Stripecheckout_mobilepay_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        capture_method: Schema.optionalKey(
          Schema.Literal("manual").annotate({
            description:
              "Controls when the funds will be captured from the customer's account.",
          }),
        ),
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripecheckout_mobilepay_payment_method_options",
      title: "CheckoutMobilepayPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripecheckout_mobilepay_payment_method_options =
  typeof Stripecheckout_mobilepay_payment_method_options.Type;
export const Stripecheckout_multibanco_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripecheckout_multibanco_payment_method_options",
      title: "CheckoutMultibancoPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripecheckout_multibanco_payment_method_options =
  typeof Stripecheckout_multibanco_payment_method_options.Type;
export const Stripecheckout_naver_pay_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        capture_method: Schema.optionalKey(
          Schema.Literal("manual").annotate({
            description:
              "Controls when the funds will be captured from the customer's account.",
          }),
        ),
        setup_future_usage: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("none"),
            Schema.Literal("off_session"),
          ]).annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripecheckout_naver_pay_payment_method_options",
      title: "CheckoutNaverPayPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripecheckout_naver_pay_payment_method_options =
  typeof Stripecheckout_naver_pay_payment_method_options.Type;
export const Stripecheckout_oxxo_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        expires_after_days: Schema.Number.annotate({
          description:
            "The number of calendar days before an OXXO invoice expires. For example, if you create an OXXO invoice on Monday and you set expires_after_days to 2, the OXXO invoice will expire on Wednesday at 23:59 America/Mexico_City time.",
        }).check(Schema.isInt()),
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripecheckout_oxxo_payment_method_options",
      title: "CheckoutOxxoPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripecheckout_oxxo_payment_method_options =
  typeof Stripecheckout_oxxo_payment_method_options.Type;
export const Stripecheckout_p24_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripecheckout_p24_payment_method_options",
      title: "CheckoutP24PaymentMethodOptions",
      description: "",
    }),
  );
export type Stripecheckout_p24_payment_method_options =
  typeof Stripecheckout_p24_payment_method_options.Type;
export const Stripecheckout_payco_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        capture_method: Schema.optionalKey(
          Schema.Literal("manual").annotate({
            description:
              "Controls when the funds will be captured from the customer's account.",
          }),
        ),
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripecheckout_payco_payment_method_options",
      title: "CheckoutPaycoPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripecheckout_payco_payment_method_options =
  typeof Stripecheckout_payco_payment_method_options.Type;
export const Stripecheckout_paynow_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripecheckout_paynow_payment_method_options",
      title: "CheckoutPaynowPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripecheckout_paynow_payment_method_options =
  typeof Stripecheckout_paynow_payment_method_options.Type;
export const Stripecheckout_paypal_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        capture_method: Schema.optionalKey(
          Schema.Literal("manual").annotate({
            description:
              "Controls when the funds will be captured from the customer's account.",
          }),
        ),
        preferred_locale: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Preferred locale of the PayPal checkout page that the customer is redirected to.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        reference: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "A reference of the PayPal transaction visible to customer which is mapped to PayPal's invoice ID. This must be a globally unique ID if you have configured in your PayPal settings to block multiple payments per invoice ID.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        setup_future_usage: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("none"),
            Schema.Literal("off_session"),
          ]).annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripecheckout_paypal_payment_method_options",
      title: "CheckoutPaypalPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripecheckout_paypal_payment_method_options =
  typeof Stripecheckout_paypal_payment_method_options.Type;
export const Stripecheckout_revolut_pay_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        capture_method: Schema.optionalKey(
          Schema.Literal("manual").annotate({
            description:
              "Controls when the funds will be captured from the customer's account.",
          }),
        ),
        setup_future_usage: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("none"),
            Schema.Literal("off_session"),
          ]).annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripecheckout_revolut_pay_payment_method_options",
      title: "CheckoutRevolutPayPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripecheckout_revolut_pay_payment_method_options =
  typeof Stripecheckout_revolut_pay_payment_method_options.Type;
export const Stripecheckout_samsung_pay_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        capture_method: Schema.optionalKey(
          Schema.Literal("manual").annotate({
            description:
              "Controls when the funds will be captured from the customer's account.",
          }),
        ),
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripecheckout_samsung_pay_payment_method_options",
      title: "CheckoutSamsungPayPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripecheckout_samsung_pay_payment_method_options =
  typeof Stripecheckout_samsung_pay_payment_method_options.Type;
export const Stripecheckout_satispay_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        capture_method: Schema.optionalKey(
          Schema.Literal("manual").annotate({
            description:
              "Controls when the funds will be captured from the customer's account.",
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
      identifier: "Stripecheckout_satispay_payment_method_options",
      title: "CheckoutSatispayPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripecheckout_satispay_payment_method_options =
  typeof Stripecheckout_satispay_payment_method_options.Type;
export const Stripecheckout_scalapay_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        capture_method: Schema.optionalKey(
          Schema.Literal("manual").annotate({
            description:
              "Controls when the funds will be captured from the customer's account.",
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
      identifier: "Stripecheckout_scalapay_payment_method_options",
      title: "CheckoutScalapayPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripecheckout_scalapay_payment_method_options =
  typeof Stripecheckout_scalapay_payment_method_options.Type;
export const Stripecheckout_sequra_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        capture_method: Schema.optionalKey(
          Schema.Literal("manual").annotate({
            description:
              "Controls when the funds will be captured from the customer's account.",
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
      identifier: "Stripecheckout_sequra_payment_method_options",
      title: "CheckoutSequraPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripecheckout_sequra_payment_method_options =
  typeof Stripecheckout_sequra_payment_method_options.Type;
export const Stripecheckout_sofort_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripecheckout_sofort_payment_method_options",
      title: "CheckoutSofortPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripecheckout_sofort_payment_method_options =
  typeof Stripecheckout_sofort_payment_method_options.Type;
export const Stripecheckout_sunbit_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        capture_method: Schema.optionalKey(
          Schema.Literal("manual").annotate({
            description:
              "Controls when the funds will be captured from the customer's account.",
          }),
        ),
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripecheckout_sunbit_payment_method_options",
      title: "CheckoutSunbitPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripecheckout_sunbit_payment_method_options =
  typeof Stripecheckout_sunbit_payment_method_options.Type;
export const Stripecheckout_swish_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        reference: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The order reference that will be displayed to customers in the Swish application. Defaults to the `id` of the Payment Intent.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripecheckout_swish_payment_method_options",
      title: "CheckoutSwishPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripecheckout_swish_payment_method_options =
  typeof Stripecheckout_swish_payment_method_options.Type;
export const Stripecheckout_twint_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        setup_future_usage: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("none"),
            Schema.Literal("off_session"),
          ]).annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripecheckout_twint_payment_method_options",
      title: "CheckoutTwintPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripecheckout_twint_payment_method_options =
  typeof Stripecheckout_twint_payment_method_options.Type;
export const Stripecheckout_wechat_pay_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        app_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The app ID registered with WeChat Pay. Only required when client is iOS or Android.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        client: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("android"),
              Schema.Literal("ios"),
              Schema.Literal("web"),
            ]).annotate({
              description:
                "The client type that the end customer will pay from",
            }),
            Schema.Null,
          ]),
        ),
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripecheckout_wechat_pay_payment_method_options",
      title: "CheckoutWechatPayPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripecheckout_wechat_pay_payment_method_options =
  typeof Stripecheckout_wechat_pay_payment_method_options.Type;
export const Stripecheckout_link_wallet_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        display: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("auto"),
            Schema.Literal("never"),
          ]).annotate({
            description:
              "Describes whether Checkout should display Link. Defaults to `auto`.",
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
      identifier: "Stripecheckout_link_wallet_options",
      title: "CheckoutLinkWalletOptions",
      description: "",
    }),
  );
export type Stripecheckout_link_wallet_options =
  typeof Stripecheckout_link_wallet_options.Type;
export const Stripeclimate_removals_location = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        city: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "The city where the supplier is located.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        country: Schema.String.annotate({
          description:
            "Two-letter ISO code representing the country where the supplier is located.",
        }).check(Schema.isMaxCodePoints(5000)),
        latitude: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "The geographic latitude where the supplier is located.",
            }).check(Schema.isFinite()),
            Schema.Null,
          ]),
        ),
        longitude: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "The geographic longitude where the supplier is located.",
            }).check(Schema.isFinite()),
            Schema.Null,
          ]),
        ),
        region: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The state/county/province/region where the supplier is located.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeclimate_removals_location",
      title: "ClimateRemovalsLocation",
      description: "",
    }),
);
export type Stripeclimate_removals_location =
  typeof Stripeclimate_removals_location.Type;
export const Stripeclimate_removals_products_price =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        amount_fees: Schema.Number.annotate({
          description:
            "Fees for one metric ton of carbon removal in the currency's smallest unit.",
        }).check(Schema.isInt()),
        amount_subtotal: Schema.Number.annotate({
          description:
            "Subtotal for one metric ton of carbon removal (excluding fees) in the currency's smallest unit.",
        }).check(Schema.isInt()),
        amount_total: Schema.Number.annotate({
          description:
            "Total for one metric ton of carbon removal (including fees) in the currency's smallest unit.",
        }).check(Schema.isInt()),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeclimate_removals_products_price",
      title: "ClimateRemovalsProductsPrice",
      description: "",
    }),
  );
export type Stripeclimate_removals_products_price =
  typeof Stripeclimate_removals_products_price.Type;
export const Stripecredit_notes_payment_record_refund =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        payment_record: Schema.String.annotate({
          description: "ID of the payment record.",
        }).check(Schema.isMaxCodePoints(5000)),
        refund_group: Schema.String.annotate({
          description: "ID of the refund group.",
        }).check(Schema.isMaxCodePoints(5000)),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripecredit_notes_payment_record_refund",
      title: "CreditNotesPaymentRecordRefund",
      description: "",
    }),
  );
export type Stripecredit_notes_payment_record_refund =
  typeof Stripecredit_notes_payment_record_refund.Type;
export const Stripenetworks = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      available: Schema.Array(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ).annotate({
        description:
          "All networks available for selection via [payment_method_options.card.network](/api/payment_intents/confirm#confirm_payment_intent-payment_method_options-card-network).",
      }),
      preferred: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description:
              "The preferred network for co-branded cards. Can be `cartes_bancaires`, `mastercard`, `visa` or `invalid_preference` if requested network is not valid for the card.",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripenetworks",
    title: "networks",
    description: "",
  }),
);
export type Stripenetworks = typeof Stripenetworks.Type;
export const Stripethree_d_secure_usage = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      supported: Schema.Boolean.annotate({
        description: "Whether 3D Secure is supported on this card.",
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripethree_d_secure_usage",
    title: "three_d_secure_usage",
    description: "",
  }),
);
export type Stripethree_d_secure_usage = typeof Stripethree_d_secure_usage.Type;
export const Stripecustom_logo = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      content_type: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description:
              "Content type of the Dashboard-only CustomPaymentMethodType logo.",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
      url: Schema.String.annotate({
        description: "URL of the Dashboard-only CustomPaymentMethodType logo.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripecustom_logo",
    title: "custom_logo",
    description: "",
  }),
);
export type Stripecustom_logo = typeof Stripecustom_logo.Type;
export const Stripeus_bank_account_networks = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        preferred: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "The preferred network.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        supported: Schema.Array(
          Schema.Union([
            Schema.Literal("ach"),
            Schema.Literal("us_domestic_wire"),
          ]),
        ).annotate({ description: "All supported networks." }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeus_bank_account_networks",
      title: "us_bank_account_networks",
      description: "",
    }),
);
export type Stripeus_bank_account_networks =
  typeof Stripeus_bank_account_networks.Type;
export const Stripeforwarded_request_header = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        name: Schema.String.annotate({ description: "The header name." }).check(
          Schema.isMaxCodePoints(5000),
        ),
        value: Schema.String.annotate({
          description: "The header value.",
        }).check(Schema.isMaxCodePoints(5000)),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeforwarded_request_header",
      title: "ForwardedRequestHeader",
      description: "Header data.",
    }),
);
export type Stripeforwarded_request_header =
  typeof Stripeforwarded_request_header.Type;
export const Stripegelato_session_document_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        allowed_types: Schema.optionalKey(
          Schema.Array(
            Schema.Union([
              Schema.Literal("driving_license"),
              Schema.Literal("id_card"),
              Schema.Literal("passport"),
            ]),
          ).annotate({
            description:
              "Array of strings of allowed identity document types. If the provided identity document isn\u2019t one of the allowed types, the verification check will fail with a document_type_not_allowed error code.",
          }),
        ),
        require_id_number: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              "Collect an ID number and perform an [ID number check](https://docs.stripe.com/identity/verification-checks?type=id-number) with the document\u2019s extracted name and date of birth.",
          }),
        ),
        require_live_capture: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              "Disable image uploads, identity document images have to be captured using the device\u2019s camera.",
          }),
        ),
        require_matching_selfie: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              "Capture a face image and perform a [selfie check](https://docs.stripe.com/identity/verification-checks?type=selfie) comparing a photo ID and a picture of your user\u2019s face. [Learn more](https://docs.stripe.com/identity/selfie).",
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
      identifier: "Stripegelato_session_document_options",
      title: "GelatoSessionDocumentOptions",
      description: "",
    }),
  );
export type Stripegelato_session_document_options =
  typeof Stripegelato_session_document_options.Type;
export const Stripegelato_session_email_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        require_verification: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              "Request one time password verification of `provided_details.email`.",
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
      identifier: "Stripegelato_session_email_options",
      title: "GelatoSessionEmailOptions",
      description: "",
    }),
  );
export type Stripegelato_session_email_options =
  typeof Stripegelato_session_email_options.Type;
export const Stripegelato_session_id_number_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripegelato_session_id_number_options",
      title: "GelatoSessionIdNumberOptions",
      description: "",
    }),
  );
export type Stripegelato_session_id_number_options =
  typeof Stripegelato_session_id_number_options.Type;
export const Stripegelato_session_matching_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        dob: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("none"),
            Schema.Literal("similar"),
          ]).annotate({
            description: "Strictness of the DOB matching policy to apply.",
          }),
        ),
        name: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("none"),
            Schema.Literal("similar"),
          ]).annotate({
            description: "Strictness of the name matching policy to apply.",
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
      identifier: "Stripegelato_session_matching_options",
      title: "GelatoSessionMatchingOptions",
      description: "",
    }),
  );
export type Stripegelato_session_matching_options =
  typeof Stripegelato_session_matching_options.Type;
export const Stripegelato_session_phone_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        require_verification: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              "Request one time password verification of `provided_details.phone`.",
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
      identifier: "Stripegelato_session_phone_options",
      title: "GelatoSessionPhoneOptions",
      description: "",
    }),
  );
export type Stripegelato_session_phone_options =
  typeof Stripegelato_session_phone_options.Type;
export const Stripegelato_data_verified_outputs_date =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        day: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description: "Numerical day between 1 and 31.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        month: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description: "Numerical month between 1 and 12.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        year: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description: "The four-digit year.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripegelato_data_verified_outputs_date",
      title: "Date",
      description: "Point in Time",
    }),
  );
export type Stripegelato_data_verified_outputs_date =
  typeof Stripegelato_data_verified_outputs_date.Type;
export const Stripepromotion_code_currency_option =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        minimum_amount: Schema.Number.annotate({
          description:
            "Minimum amount required to redeem this Promotion Code into a Coupon (e.g., a purchase must be $100 or more to work).",
        }).check(Schema.isInt()),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripepromotion_code_currency_option",
      title: "PromotionCodeCurrencyOption",
      description: "",
    }),
  );
export type Stripepromotion_code_currency_option =
  typeof Stripepromotion_code_currency_option.Type;
export const Stripemandate_multi_use = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      amount: Schema.optionalKey(
        Schema.Number.annotate({
          description: "The amount of the payment on a multi use mandate.",
        }).check(Schema.isInt()),
      ),
      currency: Schema.optionalKey(
        Schema.String.annotate({
          description: "The currency of the payment on a multi use mandate.",
          format: "currency",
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
    identifier: "Stripemandate_multi_use",
    title: "mandate_multi_use",
    description: "",
  }),
);
export type Stripemandate_multi_use = typeof Stripemandate_multi_use.Type;
export const Stripemandate_single_use = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      amount: Schema.Number.annotate({
        description: "The amount of the payment on a single use mandate.",
      }).check(Schema.isInt()),
      currency: Schema.String.annotate({
        description: "The currency of the payment on a single use mandate.",
        format: "currency",
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripemandate_single_use",
    title: "mandate_single_use",
    description: "",
  }),
);
export type Stripemandate_single_use = typeof Stripemandate_single_use.Type;
export const Stripeshipping_rate_delivery_estimate_bound =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        unit: Schema.Union([
          Schema.Literal("business_day"),
          Schema.Literal("day"),
          Schema.Literal("hour"),
          Schema.Literal("month"),
          Schema.Literal("week"),
        ]).annotate({ description: "A unit of time." }),
        value: Schema.Number.annotate({
          description: "Must be greater than 0.",
        }).check(Schema.isInt()),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeshipping_rate_delivery_estimate_bound",
      title: "ShippingRateDeliveryEstimateBound",
      description: "",
    }),
  );
export type Stripeshipping_rate_delivery_estimate_bound =
  typeof Stripeshipping_rate_delivery_estimate_bound.Type;
export const Stripeshipping_rate_currency_option =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        amount: Schema.Number.annotate({
          description:
            "A non-negative integer in cents representing how much to charge.",
        }).check(Schema.isInt()),
        tax_behavior: Schema.Union([
          Schema.Literal("exclusive"),
          Schema.Literal("inclusive"),
          Schema.Literal("unspecified"),
        ]).annotate({
          description:
            "Specifies whether the rate is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeshipping_rate_currency_option",
      title: "ShippingRateCurrencyOption",
      description: "",
    }),
  );
export type Stripeshipping_rate_currency_option =
  typeof Stripeshipping_rate_currency_option.Type;
export const Stripeterminal_configuration_configuration_resource_currency_specific_config =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        fixed_amounts: Schema.optionalKey(
          Schema.Union([
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description: "Fixed amounts displayed when collecting a tip",
            }),
            Schema.Null,
          ]),
        ),
        percentages: Schema.optionalKey(
          Schema.Union([
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description: "Percentages displayed when collecting a tip",
            }),
            Schema.Null,
          ]),
        ),
        smart_tip_threshold: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              "Below this amount, fixed amounts will be displayed; above it, percentages will be displayed",
          }).check(Schema.isInt()),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripeterminal_configuration_configuration_resource_currency_specific_config",
      title: "TerminalConfigurationConfigurationResourceCurrencySpecificConfig",
      description: "",
    }),
  );
export type Stripeterminal_configuration_configuration_resource_currency_specific_config =
  typeof Stripeterminal_configuration_configuration_resource_currency_specific_config.Type;
export const Stripeterminal_configuration_configuration_resource_enterprise_peap_wifi =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        ca_certificate_file: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "A File ID representing a PEM file containing the server certificate",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        password: Schema.String.annotate({
          description: "Password for connecting to the WiFi network",
        }).check(Schema.isMaxCodePoints(5000)),
        ssid: Schema.String.annotate({
          description: "Name of the WiFi network",
        }).check(Schema.isMaxCodePoints(5000)),
        username: Schema.String.annotate({
          description: "Username for connecting to the WiFi network",
        }).check(Schema.isMaxCodePoints(5000)),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripeterminal_configuration_configuration_resource_enterprise_peap_wifi",
      title: "TerminalConfigurationConfigurationResourceEnterprisePEAPWifi",
      description: "",
    }),
  );
export type Stripeterminal_configuration_configuration_resource_enterprise_peap_wifi =
  typeof Stripeterminal_configuration_configuration_resource_enterprise_peap_wifi.Type;
export const Stripeterminal_configuration_configuration_resource_enterprise_tls_wifi =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        ca_certificate_file: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "A File ID representing a PEM file containing the server certificate",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        client_certificate_file: Schema.String.annotate({
          description:
            "A File ID representing a PEM file containing the client certificate",
        }).check(Schema.isMaxCodePoints(5000)),
        private_key_file: Schema.String.annotate({
          description:
            "A File ID representing a PEM file containing the client RSA private key",
        }).check(Schema.isMaxCodePoints(5000)),
        private_key_file_password: Schema.optionalKey(
          Schema.String.annotate({
            description: "Password for the private key file",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        ssid: Schema.String.annotate({
          description: "Name of the WiFi network",
        }).check(Schema.isMaxCodePoints(5000)),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripeterminal_configuration_configuration_resource_enterprise_tls_wifi",
      title: "TerminalConfigurationConfigurationResourceEnterpriseTLSWifi",
      description: "",
    }),
  );
export type Stripeterminal_configuration_configuration_resource_enterprise_tls_wifi =
  typeof Stripeterminal_configuration_configuration_resource_enterprise_tls_wifi.Type;
export const Stripeterminal_configuration_configuration_resource_personal_psk_wifi =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        password: Schema.String.annotate({
          description: "Password for connecting to the WiFi network",
        }).check(Schema.isMaxCodePoints(5000)),
        ssid: Schema.String.annotate({
          description: "Name of the WiFi network",
        }).check(Schema.isMaxCodePoints(5000)),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripeterminal_configuration_configuration_resource_personal_psk_wifi",
      title: "TerminalConfigurationConfigurationResourcePersonalPSKWifi",
      description: "",
    }),
  );
export type Stripeterminal_configuration_configuration_resource_personal_psk_wifi =
  typeof Stripeterminal_configuration_configuration_resource_personal_psk_wifi.Type;
export const Stripethree_d_secure_standalone_resource_browser_details =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        accept_header: Schema.String.annotate({
          description: "The HTTP accept headers from the cardholder's browser.",
        }).check(Schema.isMaxCodePoints(5000)),
        color_depth: Schema.optionalKey(
          Schema.Number.annotate({
            description: "The color depth of the cardholder\u2019s screen.",
          }).check(Schema.isInt()),
        ),
        ip_address: Schema.String.annotate({
          description: "The IP address of the browser.",
        }).check(Schema.isMaxCodePoints(5000)),
        java_enabled: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              "The cardholder browser\u2019s ability to execute Java.",
          }),
        ),
        javascript_enabled: Schema.Boolean.annotate({
          description:
            "The cardholder browser\u2019s ability to execute JavaScript.",
        }),
        language: Schema.String.annotate({
          description:
            "An IETF BCP 47 language tag representing the browser language.",
        }).check(Schema.isMaxCodePoints(5000)),
        screen_height: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              "The total height of the cardholder\u2019s screen in pixels.",
          }).check(Schema.isInt()),
        ),
        screen_width: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              "The total width of the cardholder\u2019s screen in pixels.",
          }).check(Schema.isInt()),
        ),
        timezone_offset: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              "The time difference between UTC time and the local time of the cardholder\u2019s browser, in minutes.",
          }).check(Schema.isInt()),
        ),
        user_agent: Schema.String.annotate({
          description: "The browser user agent.",
        }).check(Schema.isMaxCodePoints(5000)),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripethree_d_secure_standalone_resource_browser_details",
      title: "BrowserDetailsResource",
      description:
        "Contains details on the browser for a standalone 3DS Authentication.",
    }),
  );
export type Stripethree_d_secure_standalone_resource_browser_details =
  typeof Stripethree_d_secure_standalone_resource_browser_details.Type;
export const Stripethree_d_secure_standalone_resource_three_ri_details =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        previous_authentication: Schema.String.annotate({
          description:
            "ID of the previous initial authenticated 3DS Authentication object.",
        }).check(Schema.isMaxCodePoints(5000)),
        type: Schema.Union([
          Schema.Literal("delayed_shipment"),
          Schema.Literal("other_payment"),
          Schema.Literal("recurring"),
          Schema.Literal("split_shipment"),
        ]).annotate({ description: "Type of the 3RI Authentication." }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripethree_d_secure_standalone_resource_three_ri_details",
      title: "ThreeRIDetailsResource",
      description: "Contains details for a 3RI standalone 3DS Authentication.",
    }),
  );
export type Stripethree_d_secure_standalone_resource_three_ri_details =
  typeof Stripethree_d_secure_standalone_resource_three_ri_details.Type;
export const Stripethree_d_secure_standalone_resource_challenge_details =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        type: Schema.Union([
          Schema.Literal("mandated"),
          Schema.Literal("preferred"),
        ]).annotate({
          description:
            "Type of challenge flow you requested for this 3DS Authentication.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripethree_d_secure_standalone_resource_challenge_details",
      title: "ChallengeDetailsResource",
      description: "",
    }),
  );
export type Stripethree_d_secure_standalone_resource_challenge_details =
  typeof Stripethree_d_secure_standalone_resource_challenge_details.Type;
export const Stripethree_d_secure_standalone_resource_data_share_details =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        type: Schema.Union([
          Schema.Literal("ds_specific"),
          Schema.Literal("emv_standard"),
        ]).annotate({
          description:
            "Type of data share flow you requested for this 3DS Authentication.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripethree_d_secure_standalone_resource_data_share_details",
      title: "DataShareDetailsResource",
      description: "",
    }),
  );
export type Stripethree_d_secure_standalone_resource_data_share_details =
  typeof Stripethree_d_secure_standalone_resource_data_share_details.Type;
export const Stripethree_d_secure_standalone_resource_frictionless_details =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        type: Schema.Union([
          Schema.Literal("low_risk"),
          Schema.Literal("none"),
        ]).annotate({
          description:
            "Type of frictionless flow you requested for this 3DS Authentication.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripethree_d_secure_standalone_resource_frictionless_details",
      title: "FrictionlessDetailsResource",
      description: "",
    }),
  );
export type Stripethree_d_secure_standalone_resource_frictionless_details =
  typeof Stripethree_d_secure_standalone_resource_frictionless_details.Type;
export const Stripetopup_resource_us_bank_account =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        network: Schema.Literal("ach").annotate({
          description:
            "The US bank transfer network used for this top-up. The default is `ach`.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripetopup_resource_us_bank_account",
      title: "TopupResourceUSBankAccount",
      description: "",
    }),
  );
export type Stripetopup_resource_us_bank_account =
  typeof Stripetopup_resource_us_bank_account.Type;
export const Stripeoutbound_payments_payment_method_details_financial_account =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        id: Schema.String.annotate({
          description: "Token of the FinancialAccount.",
        }).check(Schema.isMaxCodePoints(5000)),
        network: Schema.Literal("stripe").annotate({
          description: "The rails used to send funds.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripeoutbound_payments_payment_method_details_financial_account",
      title: "outbound_payments_payment_method_details_financial_account",
      description: "",
    }),
  );
export type Stripeoutbound_payments_payment_method_details_financial_account =
  typeof Stripeoutbound_payments_payment_method_details_financial_account.Type;
export const Stripeoutbound_transfers_payment_method_details_financial_account =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        id: Schema.String.annotate({
          description: "Token of the FinancialAccount.",
        }).check(Schema.isMaxCodePoints(5000)),
        network: Schema.Literal("stripe").annotate({
          description: "The rails used to send funds.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripeoutbound_transfers_payment_method_details_financial_account",
      title: "outbound_transfers_payment_method_details_financial_account",
      description: "",
    }),
  );
export type Stripeoutbound_transfers_payment_method_details_financial_account =
  typeof Stripeoutbound_transfers_payment_method_details_financial_account.Type;
export const Stripethree_d_secure_details_charge =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        authentication_flow: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("challenge"),
              Schema.Literal("frictionless"),
            ]).annotate({
              description:
                "For authenticated transactions: how the customer was authenticated by\nthe issuing bank.",
            }),
            Schema.Null,
          ]),
        ),
        electronic_commerce_indicator: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("01"),
              Schema.Literal("02"),
              Schema.Literal("05"),
              Schema.Literal("06"),
              Schema.Literal("07"),
            ]).annotate({
              description:
                "The Electronic Commerce Indicator (ECI). A protocol-level field\nindicating what degree of authentication was performed.",
            }),
            Schema.Null,
          ]),
        ),
        exemption_indicator: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("low_risk"),
              Schema.Literal("none"),
            ]).annotate({
              description:
                "The exemption requested via 3DS and accepted by the issuer at authentication time.",
            }),
            Schema.Null,
          ]),
        ),
        exemption_indicator_applied: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              "Whether Stripe requested the value of `exemption_indicator` in the transaction. This will depend on\nthe outcome of Stripe's internal risk assessment.",
          }),
        ),
        result: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("attempt_acknowledged"),
              Schema.Literal("authenticated"),
              Schema.Literal("data_share_only"),
              Schema.Literal("exempted"),
              Schema.Literal("failed"),
              Schema.Literal("not_supported"),
              Schema.Literal("processing_error"),
            ]).annotate({
              description: "Indicates the outcome of 3D Secure authentication.",
            }),
            Schema.Null,
          ]),
        ),
        result_reason: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("abandoned"),
              Schema.Literal("bypassed"),
              Schema.Literal("canceled"),
              Schema.Literal("card_not_enrolled"),
              Schema.Literal("network_not_supported"),
              Schema.Literal("protocol_error"),
              Schema.Literal("rejected"),
            ]).annotate({
              description:
                "Additional information about why 3D Secure succeeded or failed based\non the `result`.",
            }),
            Schema.Null,
          ]),
        ),
        transaction_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The 3D Secure 1 XID or 3D Secure 2 Directory Server Transaction ID\n(dsTransId) for this payment.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        version: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("1.0.2"),
              Schema.Literal("2.1.0"),
              Schema.Literal("2.2.0"),
              Schema.Literal("2.3.0"),
              Schema.Literal("2.3.1"),
            ]).annotate({
              description: "The version of 3D Secure that was used.",
            }),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripethree_d_secure_details_charge",
      title: "three_d_secure_details_charge",
      description: "",
    }),
  );
export type Stripethree_d_secure_details_charge =
  typeof Stripethree_d_secure_details_charge.Type;
export const Stripeinternal_card = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      brand: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description: "Brand of the card used in the transaction",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
      country: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description:
              "Two-letter ISO code representing the country of the card",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
      exp_month: Schema.optionalKey(
        Schema.Union([
          Schema.Number.annotate({
            description:
              "Two digit number representing the card's expiration month",
          }).check(Schema.isInt()),
          Schema.Null,
        ]),
      ),
      exp_year: Schema.optionalKey(
        Schema.Union([
          Schema.Number.annotate({
            description:
              "Two digit number representing the card's expiration year",
          }).check(Schema.isInt()),
          Schema.Null,
        ]),
      ),
      last4: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description: "The last 4 digits of the card",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripeinternal_card",
    title: "internal_card",
    description: "",
  }),
);
export type Stripeinternal_card = typeof Stripeinternal_card.Type;
export const Stripepaypal_seller_protection = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        dispute_categories: Schema.optionalKey(
          Schema.Union([
            Schema.Array(
              Schema.Union([
                Schema.Literal("fraudulent"),
                Schema.Literal("product_not_received"),
              ]),
            ).annotate({
              description:
                "An array of conditions that are covered for the transaction, if applicable.",
            }),
            Schema.Null,
          ]),
        ),
        status: Schema.Union([
          Schema.Literal("eligible"),
          Schema.Literal("not_eligible"),
          Schema.Literal("partially_eligible"),
        ]).annotate({
          description:
            "Indicates whether the transaction is eligible for PayPal's seller protection.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripepaypal_seller_protection",
      title: "paypal_seller_protection",
      description: "",
    }),
);
export type Stripepaypal_seller_protection =
  typeof Stripepaypal_seller_protection.Type;
export const Stripeemail_sent = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      email_sent_at: Schema.Number.annotate({
        description: "The timestamp when the email was sent.",
        format: "unix-time",
      }).check(Schema.isInt()),
      email_sent_to: Schema.String.annotate({
        description: "The recipient's email address.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripeemail_sent",
    title: "EmailSent",
    description: "",
  }),
);
export type Stripeemail_sent = typeof Stripeemail_sent.Type;
export const Stripecheckout_acss_debit_mandate_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        custom_mandate_url: Schema.optionalKey(
          Schema.String.annotate({
            description: "A URL for custom mandate text",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        default_for: Schema.optionalKey(
          Schema.Array(
            Schema.Union([
              Schema.Literal("invoice"),
              Schema.Literal("subscription"),
            ]),
          ).annotate({
            description:
              "List of Stripe products where this mandate can be selected automatically. Returned when the Session is in `setup` mode.",
          }),
        ),
        interval_description: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Description of the interval. Only required if the 'payment_schedule' parameter is 'interval' or 'combined'.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        payment_schedule: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("combined"),
              Schema.Literal("interval"),
              Schema.Literal("sporadic"),
            ]).annotate({ description: "Payment schedule for the mandate." }),
            Schema.Null,
          ]),
        ),
        transaction_type: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("business"),
              Schema.Literal("personal"),
            ]).annotate({ description: "Transaction type of the mandate." }),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripecheckout_acss_debit_mandate_options",
      title: "CheckoutAcssDebitMandateOptions",
      description: "",
    }),
  );
export type Stripecheckout_acss_debit_mandate_options =
  typeof Stripecheckout_acss_debit_mandate_options.Type;
export const Stripecheckout_payment_method_options_mandate_options_bacs_debit =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        reference_prefix: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Prefix used to generate the Mandate reference. Must be at most 12 characters long. Must consist of only uppercase letters, numbers, spaces, or the following special characters: '/', '_', '-', '&', '.'. Cannot begin with 'DDIC' or 'STRIPE'.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripecheckout_payment_method_options_mandate_options_bacs_debit",
      title: "checkout_payment_method_options_mandate_options_bacs_debit",
      description: "",
    }),
  );
export type Stripecheckout_payment_method_options_mandate_options_bacs_debit =
  typeof Stripecheckout_payment_method_options_mandate_options_bacs_debit.Type;
export const Stripecheckout_card_installments_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        enabled: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: "Indicates if installments are enabled",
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
      identifier: "Stripecheckout_card_installments_options",
      title: "CheckoutCardInstallmentsOptions",
      description: "",
    }),
  );
export type Stripecheckout_card_installments_options =
  typeof Stripecheckout_card_installments_options.Type;
export const Stripemandate_options_payto = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        amount: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "Amount that will be collected. It is required when `amount_type` is `fixed`.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        amount_type: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("fixed"),
              Schema.Literal("maximum"),
            ]).annotate({
              description:
                "The type of amount that will be collected. The amount charged must be exact or up to the value of `amount` param for `fixed` or `maximum` type respectively. Defaults to `maximum`.",
            }),
            Schema.Null,
          ]),
        ),
        end_date: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Date, in YYYY-MM-DD format, after which payments will not be collected. Defaults to no end date.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        payment_schedule: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("adhoc"),
              Schema.Literal("annual"),
              Schema.Literal("daily"),
              Schema.Literal("fortnightly"),
              Schema.Literal("monthly"),
              Schema.Literal("quarterly"),
              Schema.Literal("semi_annual"),
              Schema.Literal("weekly"),
            ]).annotate({
              description:
                "The periodicity at which payments will be collected. Defaults to `adhoc`.",
            }),
            Schema.Null,
          ]),
        ),
        payments_per_period: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "The number of payments that will be made during a payment period. Defaults to 1 except for when `payment_schedule` is `adhoc`. In that case, it defaults to no limit.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        purpose: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("dependant_support"),
              Schema.Literal("government"),
              Schema.Literal("loan"),
              Schema.Literal("mortgage"),
              Schema.Literal("other"),
              Schema.Literal("pension"),
              Schema.Literal("personal"),
              Schema.Literal("retail"),
              Schema.Literal("salary"),
              Schema.Literal("tax"),
              Schema.Literal("utility"),
            ]).annotate({
              description:
                "The purpose for which payments are made. Has a default value based on your merchant category code.",
            }),
            Schema.Null,
          ]),
        ),
        start_date: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Date, in YYYY-MM-DD format, from which payments will be collected. Defaults to confirmation time.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripemandate_options_payto",
      title: "mandate_options_payto",
      description: "",
    }),
);
export type Stripemandate_options_payto =
  typeof Stripemandate_options_payto.Type;
export const Stripecheckout_payment_method_options_mandate_options_sepa_debit =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        reference_prefix: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Prefix used to generate the Mandate reference. Must be at most 12 characters long. Must consist of only uppercase letters, numbers, spaces, or the following special characters: '/', '_', '-', '&', '.'. Cannot begin with 'STRIPE'.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripecheckout_payment_method_options_mandate_options_sepa_debit",
      title: "checkout_payment_method_options_mandate_options_sepa_debit",
      description: "",
    }),
  );
export type Stripecheckout_payment_method_options_mandate_options_sepa_debit =
  typeof Stripecheckout_payment_method_options_mandate_options_sepa_debit.Type;
export const Stripemandate_options_upi = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      amount: Schema.optionalKey(
        Schema.Union([
          Schema.Number.annotate({
            description: "Amount to be charged for future payments.",
          }).check(Schema.isInt()),
          Schema.Null,
        ]),
      ),
      amount_type: Schema.optionalKey(
        Schema.Union([
          Schema.Union([
            Schema.Literal("fixed"),
            Schema.Literal("maximum"),
          ]).annotate({
            description:
              "One of `fixed` or `maximum`. If `fixed`, the `amount` param refers to the exact amount to be charged in future payments. If `maximum`, the amount charged can be up to the value passed for the `amount` param.",
          }),
          Schema.Null,
        ]),
      ),
      description: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description:
              "A description of the mandate or subscription that is meant to be displayed to the customer.",
          }).check(Schema.isMaxCodePoints(20)),
          Schema.Null,
        ]),
      ),
      end_date: Schema.optionalKey(
        Schema.Union([
          Schema.Number.annotate({
            description: "End date of the mandate or subscription.",
            format: "unix-time",
          }).check(Schema.isInt()),
          Schema.Null,
        ]),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripemandate_options_upi",
    title: "mandate_options_upi",
    description: "",
  }),
);
export type Stripemandate_options_upi = typeof Stripemandate_options_upi.Type;
export const Stripefinancial_connections_account_owner =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        email: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "The email address of the owner.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        id: Schema.String.annotate({
          description: "Unique identifier for the object.",
        }).check(Schema.isMaxCodePoints(5000)),
        name: Schema.String.annotate({
          description: "The full name of the owner.",
        }).check(Schema.isMaxCodePoints(5000)),
        object: Schema.Literal("financial_connections.account_owner").annotate({
          description:
            "String representing the object's type. Objects of the same type share the same value.",
        }),
        ownership: Schema.String.annotate({
          description: "The ownership object that this owner belongs to.",
        }).check(Schema.isMaxCodePoints(5000)),
        phone: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "The raw phone number of the owner.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        raw_address: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "The raw physical address of the owner.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        refreshed_at: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "The timestamp of the refresh that updated this owner.",
              format: "unix-time",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripefinancial_connections.account_owner",
      title: "Account Owner",
      description: "Describes an owner of an account.",
    }),
  );
export type Stripefinancial_connections_account_owner =
  typeof Stripefinancial_connections_account_owner.Type;
export const Stripegelato_data_document_report_date_of_birth =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        day: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description: "Numerical day between 1 and 31.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        month: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description: "Numerical month between 1 and 12.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        year: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description: "The four-digit year.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripegelato_data_document_report_date_of_birth",
      title: "Date",
      description: "Point in Time",
    }),
  );
export type Stripegelato_data_document_report_date_of_birth =
  typeof Stripegelato_data_document_report_date_of_birth.Type;
export const Stripegelato_document_report_error =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        code: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("document_expired"),
              Schema.Literal("document_type_not_supported"),
              Schema.Literal("document_unverified_other"),
            ]).annotate({
              description:
                "A short machine-readable string giving the reason for the verification failure.",
            }),
            Schema.Null,
          ]),
        ),
        reason: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "A human-readable message giving the reason for the failure. These messages can be shown to your users.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripegelato_document_report_error",
      title: "GelatoDocumentReportError",
      description: "",
    }),
  );
export type Stripegelato_document_report_error =
  typeof Stripegelato_document_report_error.Type;
export const Stripegelato_data_document_report_expiration_date =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        day: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description: "Numerical day between 1 and 31.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        month: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description: "Numerical month between 1 and 12.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        year: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description: "The four-digit year.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripegelato_data_document_report_expiration_date",
      title: "Date",
      description: "Point in Time",
    }),
  );
export type Stripegelato_data_document_report_expiration_date =
  typeof Stripegelato_data_document_report_expiration_date.Type;
export const Stripegelato_data_document_report_issued_date =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        day: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description: "Numerical day between 1 and 31.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        month: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description: "Numerical month between 1 and 12.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        year: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description: "The four-digit year.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripegelato_data_document_report_issued_date",
      title: "Date",
      description: "Point in Time",
    }),
  );
export type Stripegelato_data_document_report_issued_date =
  typeof Stripegelato_data_document_report_issued_date.Type;
export const Stripegelato_email_report_error = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        code: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("email_unverified_other"),
              Schema.Literal("email_verification_declined"),
            ]).annotate({
              description:
                "A short machine-readable string giving the reason for the verification failure.",
            }),
            Schema.Null,
          ]),
        ),
        reason: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "A human-readable message giving the reason for the failure. These messages can be shown to your users.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripegelato_email_report_error",
      title: "GelatoEmailReportError",
      description: "",
    }),
);
export type Stripegelato_email_report_error =
  typeof Stripegelato_email_report_error.Type;
export const Stripegelato_data_id_number_report_date =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        day: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description: "Numerical day between 1 and 31.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        month: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description: "Numerical month between 1 and 12.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        year: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description: "The four-digit year.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripegelato_data_id_number_report_date",
      title: "Date",
      description: "Point in Time",
    }),
  );
export type Stripegelato_data_id_number_report_date =
  typeof Stripegelato_data_id_number_report_date.Type;
export const Stripegelato_id_number_report_error =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        code: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("id_number_insufficient_document_data"),
              Schema.Literal("id_number_mismatch"),
              Schema.Literal("id_number_unverified_other"),
            ]).annotate({
              description:
                "A short machine-readable string giving the reason for the verification failure.",
            }),
            Schema.Null,
          ]),
        ),
        reason: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "A human-readable message giving the reason for the failure. These messages can be shown to your users.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripegelato_id_number_report_error",
      title: "GelatoIdNumberReportError",
      description: "",
    }),
  );
export type Stripegelato_id_number_report_error =
  typeof Stripegelato_id_number_report_error.Type;
export const Stripegelato_report_document_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        allowed_types: Schema.optionalKey(
          Schema.Array(
            Schema.Union([
              Schema.Literal("driving_license"),
              Schema.Literal("id_card"),
              Schema.Literal("passport"),
            ]),
          ).annotate({
            description:
              "Array of strings of allowed identity document types. If the provided identity document isn\u2019t one of the allowed types, the verification check will fail with a document_type_not_allowed error code.",
          }),
        ),
        require_id_number: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              "Collect an ID number and perform an [ID number check](https://docs.stripe.com/identity/verification-checks?type=id-number) with the document\u2019s extracted name and date of birth.",
          }),
        ),
        require_live_capture: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              "Disable image uploads, identity document images have to be captured using the device\u2019s camera.",
          }),
        ),
        require_matching_selfie: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              "Capture a face image and perform a [selfie check](https://docs.stripe.com/identity/verification-checks?type=selfie) comparing a photo ID and a picture of your user\u2019s face. [Learn more](https://docs.stripe.com/identity/selfie).",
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
      identifier: "Stripegelato_report_document_options",
      title: "GelatoReportDocumentOptions",
      description: "",
    }),
  );
export type Stripegelato_report_document_options =
  typeof Stripegelato_report_document_options.Type;
export const Stripegelato_report_id_number_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripegelato_report_id_number_options",
      title: "GelatoReportIdNumberOptions",
      description: "",
    }),
  );
export type Stripegelato_report_id_number_options =
  typeof Stripegelato_report_id_number_options.Type;
export const Stripegelato_phone_report_error = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        code: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("phone_unverified_other"),
              Schema.Literal("phone_verification_declined"),
            ]).annotate({
              description:
                "A short machine-readable string giving the reason for the verification failure.",
            }),
            Schema.Null,
          ]),
        ),
        reason: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "A human-readable message giving the reason for the failure. These messages can be shown to your users.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripegelato_phone_report_error",
      title: "GelatoPhoneReportError",
      description: "",
    }),
);
export type Stripegelato_phone_report_error =
  typeof Stripegelato_phone_report_error.Type;
export const Stripegelato_selfie_report_error =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        code: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("selfie_document_missing_photo"),
              Schema.Literal("selfie_face_mismatch"),
              Schema.Literal("selfie_manipulated"),
              Schema.Literal("selfie_unverified_other"),
            ]).annotate({
              description:
                "A short machine-readable string giving the reason for the verification failure.",
            }),
            Schema.Null,
          ]),
        ),
        reason: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "A human-readable message giving the reason for the failure. These messages can be shown to your users.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripegelato_selfie_report_error",
      title: "GelatoSelfieReportError",
      description: "",
    }),
  );
export type Stripegelato_selfie_report_error =
  typeof Stripegelato_selfie_report_error.Type;
export const Stripecredited_items_invoice_line_items =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        invoice: Schema.String.annotate({
          description: "The invoice id for the debited line item(s).",
        }).check(Schema.isMaxCodePoints(5000)),
        invoice_line_items: Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description:
            "IDs of the debited invoice line item(s) on the invoice that correspond to the credit proration.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripecredited_items_invoice_line_items",
      title: "CreditedItemsInvoiceLineItems",
      description: "",
    }),
  );
export type Stripecredited_items_invoice_line_items =
  typeof Stripecredited_items_invoice_line_items.Type;
export const Stripeoffline_acceptance = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    identifier: "Stripeoffline_acceptance",
    title: "offline_acceptance",
    description: "",
  }),
);
export type Stripeoffline_acceptance = typeof Stripeoffline_acceptance.Type;
export const Stripeonline_acceptance = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      ip_address: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description:
              "The customer accepts the mandate from this IP address.",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
      user_agent: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description:
              "The customer accepts the mandate using the user agent of the browser.",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripeonline_acceptance",
    title: "online_acceptance",
    description: "",
  }),
);
export type Stripeonline_acceptance = typeof Stripeonline_acceptance.Type;
export const Stripemandate_acss_debit = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      default_for: Schema.optionalKey(
        Schema.Array(
          Schema.Union([
            Schema.Literal("invoice"),
            Schema.Literal("subscription"),
          ]),
        ).annotate({
          description:
            "List of Stripe products where this mandate can be selected automatically.",
        }),
      ),
      interval_description: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description:
              "Description of the interval. Only required if the 'payment_schedule' parameter is 'interval' or 'combined'.",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
      payment_schedule: Schema.Union([
        Schema.Literal("combined"),
        Schema.Literal("interval"),
        Schema.Literal("sporadic"),
      ]).annotate({ description: "Payment schedule for the mandate." }),
      transaction_type: Schema.Union([
        Schema.Literal("business"),
        Schema.Literal("personal"),
      ]).annotate({ description: "Transaction type of the mandate." }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripemandate_acss_debit",
    title: "mandate_acss_debit",
    description: "",
  }),
);
export type Stripemandate_acss_debit = typeof Stripemandate_acss_debit.Type;
export const Stripemandate_amazon_pay = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    identifier: "Stripemandate_amazon_pay",
    title: "mandate_amazon_pay",
    description: "",
  }),
);
export type Stripemandate_amazon_pay = typeof Stripemandate_amazon_pay.Type;
export const Stripemandate_au_becs_debit = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        url: Schema.String.annotate({
          description:
            "The URL of the mandate. This URL generally contains sensitive information about the customer and should be shared with them exclusively.",
        }).check(Schema.isMaxCodePoints(5000)),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripemandate_au_becs_debit",
      title: "mandate_au_becs_debit",
      description: "",
    }),
);
export type Stripemandate_au_becs_debit =
  typeof Stripemandate_au_becs_debit.Type;
export const Stripemandate_bacs_debit = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      display_name: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description: "The display name for the account on this mandate.",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
      network_status: Schema.Union([
        Schema.Literal("accepted"),
        Schema.Literal("pending"),
        Schema.Literal("refused"),
        Schema.Literal("revoked"),
      ]).annotate({
        description:
          "The status of the mandate on the Bacs network. Can be one of `pending`, `revoked`, `refused`, or `accepted`.",
      }),
      reference: Schema.String.annotate({
        description:
          "The unique reference identifying the mandate on the Bacs network.",
      }).check(Schema.isMaxCodePoints(5000)),
      revocation_reason: Schema.optionalKey(
        Schema.Union([
          Schema.Union([
            Schema.Literal("account_closed"),
            Schema.Literal("bank_account_restricted"),
            Schema.Literal("bank_ownership_changed"),
            Schema.Literal("could_not_process"),
            Schema.Literal("debit_not_authorized"),
          ]).annotate({
            description:
              "When the mandate is revoked on the Bacs network this field displays the reason for the revocation.",
          }),
          Schema.Null,
        ]),
      ),
      service_user_number: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description:
              "The service user number for the account on this mandate.",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
      url: Schema.String.annotate({
        description:
          "The URL that will contain the mandate that the customer has signed.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripemandate_bacs_debit",
    title: "mandate_bacs_debit",
    description: "",
  }),
);
export type Stripemandate_bacs_debit = typeof Stripemandate_bacs_debit.Type;
export const Stripemandate_blik = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      expires_at: Schema.optionalKey(
        Schema.Union([
          Schema.Number.annotate({
            description: "Date at which the mandate expires.",
            format: "unix-time",
          }).check(Schema.isInt()),
          Schema.Null,
        ]),
      ),
      type: Schema.Literal("off_session").annotate({
        description: "Type of the mandate.",
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripemandate_blik",
    title: "mandate_blik",
    description: "",
  }),
);
export type Stripemandate_blik = typeof Stripemandate_blik.Type;
export const Stripemandate_cashapp = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    identifier: "Stripemandate_cashapp",
    title: "mandate_cashapp",
    description: "",
  }),
);
export type Stripemandate_cashapp = typeof Stripemandate_cashapp.Type;
export const Stripemandate_kakao_pay = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    identifier: "Stripemandate_kakao_pay",
    title: "mandate_kakao_pay",
    description: "",
  }),
);
export type Stripemandate_kakao_pay = typeof Stripemandate_kakao_pay.Type;
export const Stripemandate_klarna = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    identifier: "Stripemandate_klarna",
    title: "mandate_klarna",
    description: "",
  }),
);
export type Stripemandate_klarna = typeof Stripemandate_klarna.Type;
export const Stripemandate_kr_card = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    identifier: "Stripemandate_kr_card",
    title: "mandate_kr_card",
    description: "",
  }),
);
export type Stripemandate_kr_card = typeof Stripemandate_kr_card.Type;
export const Stripemandate_link = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    identifier: "Stripemandate_link",
    title: "mandate_link",
    description: "",
  }),
);
export type Stripemandate_link = typeof Stripemandate_link.Type;
export const Stripemandate_naver_pay = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    identifier: "Stripemandate_naver_pay",
    title: "mandate_naver_pay",
    description: "",
  }),
);
export type Stripemandate_naver_pay = typeof Stripemandate_naver_pay.Type;
export const Stripemandate_nz_bank_account = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripemandate_nz_bank_account",
      title: "mandate_nz_bank_account",
      description: "",
    }),
);
export type Stripemandate_nz_bank_account =
  typeof Stripemandate_nz_bank_account.Type;
export const Stripemandate_paypal = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      billing_agreement_id: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description:
              "The PayPal Billing Agreement ID (BAID). This is an ID generated by PayPal which represents the mandate between the merchant and the customer.",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
      payer_id: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description:
              "PayPal account PayerID. This identifier uniquely identifies the PayPal customer.",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripemandate_paypal",
    title: "mandate_paypal",
    description: "",
  }),
);
export type Stripemandate_paypal = typeof Stripemandate_paypal.Type;
export const Stripemandate_payto = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      amount: Schema.optionalKey(
        Schema.Union([
          Schema.Number.annotate({
            description:
              "Amount that will be collected. It is required when `amount_type` is `fixed`.",
          }).check(Schema.isInt()),
          Schema.Null,
        ]),
      ),
      amount_type: Schema.Union([
        Schema.Literal("fixed"),
        Schema.Literal("maximum"),
      ]).annotate({
        description:
          "The type of amount that will be collected. The amount charged must be exact or up to the value of `amount` param for `fixed` or `maximum` type respectively. Defaults to `maximum`.",
      }),
      end_date: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description:
              "Date, in YYYY-MM-DD format, after which payments will not be collected. Defaults to no end date.",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
      payment_schedule: Schema.Union([
        Schema.Literal("adhoc"),
        Schema.Literal("annual"),
        Schema.Literal("daily"),
        Schema.Literal("fortnightly"),
        Schema.Literal("monthly"),
        Schema.Literal("quarterly"),
        Schema.Literal("semi_annual"),
        Schema.Literal("weekly"),
      ]).annotate({
        description:
          "The periodicity at which payments will be collected. Defaults to `adhoc`.",
      }),
      payments_per_period: Schema.optionalKey(
        Schema.Union([
          Schema.Number.annotate({
            description:
              "The number of payments that will be made during a payment period. Defaults to 1 except for when `payment_schedule` is `adhoc`. In that case, it defaults to no limit.",
          }).check(Schema.isInt()),
          Schema.Null,
        ]),
      ),
      purpose: Schema.optionalKey(
        Schema.Union([
          Schema.Union([
            Schema.Literal("dependant_support"),
            Schema.Literal("government"),
            Schema.Literal("loan"),
            Schema.Literal("mortgage"),
            Schema.Literal("other"),
            Schema.Literal("pension"),
            Schema.Literal("personal"),
            Schema.Literal("retail"),
            Schema.Literal("salary"),
            Schema.Literal("tax"),
            Schema.Literal("utility"),
          ]).annotate({
            description:
              "The purpose for which payments are made. Has a default value based on your merchant category code.",
          }),
          Schema.Null,
        ]),
      ),
      start_date: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description:
              "Date, in YYYY-MM-DD format, from which payments will be collected. Defaults to confirmation time.",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripemandate_payto",
    title: "mandate_payto",
    description: "",
  }),
);
export type Stripemandate_payto = typeof Stripemandate_payto.Type;
export const Stripemandate_pix = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      amount_includes_iof: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("always"),
          Schema.Literal("never"),
        ]).annotate({
          description: "Determines if the amount includes the IOF tax.",
        }),
      ),
      amount_type: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("fixed"),
          Schema.Literal("maximum"),
        ]).annotate({ description: "Type of amount." }),
      ),
      end_date: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Date when the mandate expires and no further payments will be charged, in `YYYY-MM-DD`.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      payment_schedule: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("halfyearly"),
          Schema.Literal("monthly"),
          Schema.Literal("quarterly"),
          Schema.Literal("weekly"),
          Schema.Literal("yearly"),
        ]).annotate({
          description: "Schedule at which the future payments will be charged.",
        }),
      ),
      reference: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Subscription name displayed to buyers in their bank app.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      start_date: Schema.optionalKey(
        Schema.String.annotate({
          description: "Start date of the mandate, in `YYYY-MM-DD`.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripemandate_pix",
    title: "mandate_pix",
    description: "",
  }),
);
export type Stripemandate_pix = typeof Stripemandate_pix.Type;
export const Stripemandate_revolut_pay = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    identifier: "Stripemandate_revolut_pay",
    title: "mandate_revolut_pay",
    description: "",
  }),
);
export type Stripemandate_revolut_pay = typeof Stripemandate_revolut_pay.Type;
export const Stripemandate_sepa_debit = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      reference: Schema.String.annotate({
        description: "The unique reference of the mandate.",
      }).check(Schema.isMaxCodePoints(5000)),
      url: Schema.String.annotate({
        description:
          "The URL of the mandate. This URL generally contains sensitive information about the customer and should be shared with them exclusively.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripemandate_sepa_debit",
    title: "mandate_sepa_debit",
    description: "",
  }),
);
export type Stripemandate_sepa_debit = typeof Stripemandate_sepa_debit.Type;
export const Stripemandate_twint = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    identifier: "Stripemandate_twint",
    title: "mandate_twint",
    description: "",
  }),
);
export type Stripemandate_twint = typeof Stripemandate_twint.Type;
export const Stripemandate_upi = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      amount: Schema.optionalKey(
        Schema.Union([
          Schema.Number.annotate({
            description: "Amount to be charged for future payments.",
          }).check(Schema.isInt()),
          Schema.Null,
        ]),
      ),
      amount_type: Schema.optionalKey(
        Schema.Union([
          Schema.Union([
            Schema.Literal("fixed"),
            Schema.Literal("maximum"),
          ]).annotate({
            description:
              "One of `fixed` or `maximum`. If `fixed`, the `amount` param refers to the exact amount to be charged in future payments. If `maximum`, the amount charged can be up to the value passed for the `amount` param.",
          }),
          Schema.Null,
        ]),
      ),
      description: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description:
              "A description of the mandate or subscription that is meant to be displayed to the customer.",
          }).check(Schema.isMaxCodePoints(20)),
          Schema.Null,
        ]),
      ),
      end_date: Schema.optionalKey(
        Schema.Union([
          Schema.Number.annotate({
            description: "End date of the mandate or subscription.",
            format: "unix-time",
          }).check(Schema.isInt()),
          Schema.Null,
        ]),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripemandate_upi",
    title: "mandate_upi",
    description: "",
  }),
);
export type Stripemandate_upi = typeof Stripemandate_upi.Type;
export const Stripemandate_us_bank_account = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        collection_method: Schema.optionalKey(
          Schema.Literal("paper").annotate({
            description: "Mandate collection method",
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
      identifier: "Stripemandate_us_bank_account",
      title: "mandate_us_bank_account",
      description: "",
    }),
);
export type Stripemandate_us_bank_account =
  typeof Stripemandate_us_bank_account.Type;
export const Stripeterminal_reader_reader_resource_confirm_config =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        return_url: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "If the customer doesn't abandon authenticating the payment, they're redirected to this URL after completion.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeterminal_reader_reader_resource_confirm_config",
      title: "ConfirmConfig",
      description:
        "Represents a per-transaction override of a reader configuration",
    }),
  );
export type Stripeterminal_reader_reader_resource_confirm_config =
  typeof Stripeterminal_reader_reader_resource_confirm_config.Type;
export const Stripeterminal_reader_reader_resource_file_metadata =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        created_at: Schema.Number.annotate({
          description:
            "Creation time of the object (in seconds since the Unix epoch).",
          format: "unix-time",
        }).check(Schema.isInt()),
        filename: Schema.String.annotate({
          description:
            "The original name of the uploaded file (e.g. `receipt.png`).",
        }).check(Schema.isMaxCodePoints(5000)),
        size: Schema.Number.annotate({
          description: "The size (in bytes) of the uploaded file.",
        }).check(Schema.isInt()),
        type: Schema.String.annotate({
          description: "The format of the uploaded file.",
        }).check(Schema.isMaxCodePoints(5000)),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeterminal_reader_reader_resource_file_metadata",
      title: "FileMetadata",
      description: "Metadata of an uploaded file",
    }),
  );
export type Stripeterminal_reader_reader_resource_file_metadata =
  typeof Stripeterminal_reader_reader_resource_file_metadata.Type;
export const Stripeterminal_reader_reader_resource_process_setup_config =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        enable_customer_cancellation: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              "Enable customer-initiated cancellation when processing this SetupIntent.",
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
      identifier: "Stripeterminal_reader_reader_resource_process_setup_config",
      title: "ProcessSetupConfig",
      description: "Represents a per-setup override of a reader configuration",
    }),
  );
export type Stripeterminal_reader_reader_resource_process_setup_config =
  typeof Stripeterminal_reader_reader_resource_process_setup_config.Type;
export const Stripeterminal_reader_reader_resource_refund_payment_config =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        enable_customer_cancellation: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              "Enable customer-initiated cancellation when refunding this payment.",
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
      identifier: "Stripeterminal_reader_reader_resource_refund_payment_config",
      title: "RefundPaymentConfig",
      description:
        "Represents a per-transaction override of a reader configuration",
    }),
  );
export type Stripeterminal_reader_reader_resource_refund_payment_config =
  typeof Stripeterminal_reader_reader_resource_refund_payment_config.Type;
export const Stripethree_d_secure_standalone_resource_expiry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        date: Schema.optionalKey(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ),
        type: Schema.Union([Schema.Literal("date"), Schema.Literal("never")]),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripethree_d_secure_standalone_resource_expiry",
      title: "Expiry Detail",
      description: "Information about recurring payment expiry",
    }),
  );
export type Stripethree_d_secure_standalone_resource_expiry =
  typeof Stripethree_d_secure_standalone_resource_expiry.Type;
export const Stripethree_d_secure_standalone_resource_cartes_bancaires =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        avalgo: Schema.String.annotate({
          description:
            "The cryptogram calculation algorithm used by the card Issuer's ACS to calculate the Authentication cryptogram. Also known as cavvAlgorithm. ARes/RReq messageExtension: `CB-AVALGO`",
        }).check(Schema.isMaxCodePoints(5000)),
        cb_exemption: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The exemption indicator returned from Cartes Bancaires in the ARes. This is a 3 byte bitmap (lowest significant byte first and most significant bit first) that has been Base64 encoded. String (4 characters). ARes message extension: `CB-EXEMPTION`",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        cb_score: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The risk score returned from Cartes Bancaires in the ARes. Numeric value 0-99. ARes/RReq message extension: `CB-SCORE`",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripethree_d_secure_standalone_resource_cartes_bancaires",
      title: "CartesBancairesResource",
      description:
        "Contains details for Cartes Bancaires specific fields in the authentication outcomes.",
    }),
  );
export type Stripethree_d_secure_standalone_resource_cartes_bancaires =
  typeof Stripethree_d_secure_standalone_resource_cartes_bancaires.Type;
export const Stripeklarna_address = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      country: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description: "The payer address country",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripeklarna_address",
    title: "klarna_address",
    description: "",
  }),
);
export type Stripeklarna_address = typeof Stripeklarna_address.Type;
export const Stripecheckout_financial_connections_payment_method_options_filters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        account_subcategories: Schema.optionalKey(
          Schema.Array(
            Schema.Union([
              Schema.Literal("checking"),
              Schema.Literal("savings"),
            ]),
          ).annotate({
            description:
              "The account subcategories to use to filter for possible accounts to link. Valid subcategories are `checking` and `savings`.",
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
      identifier:
        "Stripecheckout_financial_connections_payment_method_options_filters",
      title: "CheckoutFinancialConnectionsPaymentMethodOptionsFilters",
      description: "",
    }),
  );
export type Stripecheckout_financial_connections_payment_method_options_filters =
  typeof Stripecheckout_financial_connections_payment_method_options_filters.Type;
export const Stripethree_d_secure_details = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        authentication_flow: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("challenge"),
              Schema.Literal("frictionless"),
            ]).annotate({
              description:
                "For authenticated transactions: how the customer was authenticated by\nthe issuing bank.",
            }),
            Schema.Null,
          ]),
        ),
        electronic_commerce_indicator: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("01"),
              Schema.Literal("02"),
              Schema.Literal("05"),
              Schema.Literal("06"),
              Schema.Literal("07"),
            ]).annotate({
              description:
                "The Electronic Commerce Indicator (ECI). A protocol-level field\nindicating what degree of authentication was performed.",
            }),
            Schema.Null,
          ]),
        ),
        result: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("attempt_acknowledged"),
              Schema.Literal("authenticated"),
              Schema.Literal("data_share_only"),
              Schema.Literal("exempted"),
              Schema.Literal("failed"),
              Schema.Literal("not_supported"),
              Schema.Literal("processing_error"),
            ]).annotate({
              description: "Indicates the outcome of 3D Secure authentication.",
            }),
            Schema.Null,
          ]),
        ),
        result_reason: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("abandoned"),
              Schema.Literal("bypassed"),
              Schema.Literal("canceled"),
              Schema.Literal("card_not_enrolled"),
              Schema.Literal("network_not_supported"),
              Schema.Literal("protocol_error"),
              Schema.Literal("rejected"),
            ]).annotate({
              description:
                "Additional information about why 3D Secure succeeded or failed based\non the `result`.",
            }),
            Schema.Null,
          ]),
        ),
        transaction_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The 3D Secure 1 XID or 3D Secure 2 Directory Server Transaction ID\n(dsTransId) for this payment.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        version: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("1.0.2"),
              Schema.Literal("2.1.0"),
              Schema.Literal("2.2.0"),
              Schema.Literal("2.3.0"),
              Schema.Literal("2.3.1"),
            ]).annotate({
              description: "The version of 3D Secure that was used.",
            }),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripethree_d_secure_details",
      title: "three_d_secure_details",
      description: "",
    }),
);
export type Stripethree_d_secure_details =
  typeof Stripethree_d_secure_details.Type;
export const Stripeterminal_reader_reader_resource_custom_text =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        description: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "Customize the default description for this input",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        skip_button: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Customize the default label for this input's skip button",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        submit_button: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Customize the default label for this input's submit button",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        title: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "Customize the default title for this input",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeterminal_reader_reader_resource_custom_text",
      title: "Custom Text",
      description:
        "Represents custom text to be displayed when collecting the input using a reader",
    }),
  );
export type Stripeterminal_reader_reader_resource_custom_text =
  typeof Stripeterminal_reader_reader_resource_custom_text.Type;
export const Stripeterminal_reader_reader_resource_email =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        value: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "The collected email address",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeterminal_reader_reader_resource_email",
      title: "Email",
      description: "Information about a email being collected using a reader",
    }),
  );
export type Stripeterminal_reader_reader_resource_email =
  typeof Stripeterminal_reader_reader_resource_email.Type;
export const Stripeterminal_reader_reader_resource_numeric =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        value: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "The collected number",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeterminal_reader_reader_resource_numeric",
      title: "Numeric",
      description: "Information about a number being collected using a reader",
    }),
  );
export type Stripeterminal_reader_reader_resource_numeric =
  typeof Stripeterminal_reader_reader_resource_numeric.Type;
export const Stripeterminal_reader_reader_resource_phone =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        value: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "The collected phone number",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeterminal_reader_reader_resource_phone",
      title: "Phone",
      description:
        "Information about a phone number being collected using a reader",
    }),
  );
export type Stripeterminal_reader_reader_resource_phone =
  typeof Stripeterminal_reader_reader_resource_phone.Type;
export const Stripeterminal_reader_reader_resource_signature =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        value: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "The File ID of a collected signature image",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeterminal_reader_reader_resource_signature",
      title: "Signature",
      description:
        "Information about a signature being collected using a reader",
    }),
  );
export type Stripeterminal_reader_reader_resource_signature =
  typeof Stripeterminal_reader_reader_resource_signature.Type;
export const Stripeterminal_reader_reader_resource_text =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        value: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "The collected text value",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeterminal_reader_reader_resource_text",
      title: "Text",
      description: "Information about text being collected using a reader",
    }),
  );
export type Stripeterminal_reader_reader_resource_text =
  typeof Stripeterminal_reader_reader_resource_text.Type;
export const Stripeterminal_reader_reader_resource_toggle =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        default_value: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("disabled"),
              Schema.Literal("enabled"),
            ]).annotate({
              description:
                "The toggle's default value. Can be `enabled` or `disabled`.",
            }),
            Schema.Null,
          ]),
        ),
        description: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The toggle's description text. Maximum 50 characters.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        title: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "The toggle's title text. Maximum 50 characters.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        value: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("disabled"),
              Schema.Literal("enabled"),
            ]).annotate({
              description:
                "The toggle's collected value. Can be `enabled` or `disabled`.",
            }),
            Schema.Null,
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeterminal_reader_reader_resource_toggle",
      title: "Toggle",
      description: "Information about an input's toggle",
    }),
  );
export type Stripeterminal_reader_reader_resource_toggle =
  typeof Stripeterminal_reader_reader_resource_toggle.Type;
export const Stripeterminal_reader_reader_resource_tipping_config =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        amount_eligible: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              "Amount used to calculate tip suggestions on tipping selection screen for this transaction. Must be a positive integer in the smallest currency unit (e.g., 100 cents to represent $1.00 or 100 to represent \u00A5100, a zero-decimal currency).",
          }).check(Schema.isInt()),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeterminal_reader_reader_resource_tipping_config",
      title: "TippingConfig",
      description: "Represents a per-transaction tipping configuration",
    }),
  );
export type Stripeterminal_reader_reader_resource_tipping_config =
  typeof Stripeterminal_reader_reader_resource_tipping_config.Type;
export const Stripeterminal_reader_reader_resource_line_item =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        amount: Schema.Number.annotate({
          description:
            "The amount of the line item. A positive integer in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).",
        }).check(Schema.isInt()),
        description: Schema.String.annotate({
          description: "Description of the line item.",
        }).check(Schema.isMaxCodePoints(5000)),
        quantity: Schema.Number.annotate({
          description: "The quantity of the line item.",
        }).check(Schema.isInt()),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeterminal_reader_reader_resource_line_item",
      title: "LineItem",
      description: "Represents a line item to be displayed on the reader",
    }),
  );
export type Stripeterminal_reader_reader_resource_line_item =
  typeof Stripeterminal_reader_reader_resource_line_item.Type;
export const Stripeterminal_reader_reader_resource_choice =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The identifier for the selected choice. Maximum 50 characters.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        style: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("primary"),
              Schema.Literal("secondary"),
            ]).annotate({
              description:
                "The button style for the choice. Can be `primary` or `secondary`.",
            }),
            Schema.Null,
          ]),
        ),
        text: Schema.String.annotate({
          description: "The text to be selected. Maximum 30 characters.",
        }).check(Schema.isMaxCodePoints(5000)),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeterminal_reader_reader_resource_choice",
      title: "Choice",
      description: "Choice to be selected on a Reader",
    }),
  );
export type Stripeterminal_reader_reader_resource_choice =
  typeof Stripeterminal_reader_reader_resource_choice.Type;
export const Stripereceived_payment_method_details_financial_account =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        id: Schema.String.annotate({
          description: "The FinancialAccount ID.",
        }).check(Schema.isMaxCodePoints(5000)),
        network: Schema.Literal("stripe").annotate({
          description:
            "The rails the ReceivedCredit was sent over. A FinancialAccount can only send funds over `stripe`.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripereceived_payment_method_details_financial_account",
      title: "received_payment_method_details_financial_account",
      description: "",
    }),
  );
export type Stripereceived_payment_method_details_financial_account =
  typeof Stripereceived_payment_method_details_financial_account.Type;
export const Stripefile: Schema.Codec<Stripefile> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripefile> =>
      Schema.StructWithRest(
        Schema.Struct({
          created: Schema.Number.annotate({
            description:
              "Time at which the object was created. Measured in seconds since the Unix epoch.",
            format: "unix-time",
          }).check(Schema.isInt()),
          expires_at: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "The file expires and isn't available at this time in epoch seconds.",
                format: "unix-time",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          filename: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The suitable name for saving the file to a filesystem.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          links: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  data: Schema.Array(Stripefile_link).annotate({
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
                  }).check(Schema.isMaxCodePoints(5000), schemaPattern_14),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({
                title: "FileResourceFileLinkList",
                description:
                  "A list of [file links](https://docs.stripe.com/api#file_links) that point at this file.",
              }),
              Schema.Null,
            ]),
          ),
          object: Schema.Literal("file").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          purpose: Schema.Union([
            Schema.Literal("account_requirement"),
            Schema.Literal("additional_verification"),
            Schema.Literal("business_icon"),
            Schema.Literal("business_logo"),
            Schema.Literal("customer_signature"),
            Schema.Literal("dispute_evidence"),
            Schema.Literal("document_provider_identity_document"),
            Schema.Literal("finance_report_run"),
            Schema.Literal("financial_account_statement"),
            Schema.Literal("identity_document"),
            Schema.Literal("identity_document_downloadable"),
            Schema.Literal("issuing_regulatory_reporting"),
            Schema.Literal("pci_document"),
            Schema.Literal("platform_terms_of_service"),
            Schema.Literal("selfie"),
            Schema.Literal("sigma_scheduled_query"),
            Schema.Literal("tax_document_user_upload"),
            Schema.Literal("terminal_android_apk"),
            Schema.Literal("terminal_reader_splashscreen"),
            Schema.Literal("terminal_wifi_certificate"),
            Schema.Literal("terminal_wifi_private_key"),
          ]).annotate({
            description:
              "The [purpose](https://docs.stripe.com/file-upload#uploading-a-file) of the uploaded file.",
          }),
          size: Schema.Number.annotate({
            description: "The size of the file object in bytes.",
          }).check(Schema.isInt()),
          title: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "A suitable title for the document.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          type: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The returned file type (for example, `csv`, `pdf`, `jpg`, or `png`).",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          url: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Use your live secret API key to download the file from this URL.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripefile",
        title: "File",
        description:
          "This object represents files hosted on Stripe's servers. You can upload\nfiles with the [create file](https://docs.stripe.com/api#create_file) request\n(for example, when uploading dispute evidence). Stripe also\ncreates files independently (for example, the results of a [Sigma scheduled\nquery](#scheduled_queries)).\n\nRelated guide: [File upload guide](https://docs.stripe.com/file-upload)",
      }),
  );
export type Stripefile = {
  readonly created: typeof Schema.Number.Type;
  readonly expires_at?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly filename?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly id: typeof Schema.String.Type;
  readonly links?:
    | ({
        readonly data: ReadonlyArray<Stripefile_link>;
        readonly has_more: typeof Schema.Boolean.Type;
        readonly object: "list";
        readonly url: typeof Schema.String.Type;
      } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>)
    | typeof Schema.Null.Type;
  readonly object: "file";
  readonly purpose:
    | "account_requirement"
    | "additional_verification"
    | "business_icon"
    | "business_logo"
    | "customer_signature"
    | "dispute_evidence"
    | "document_provider_identity_document"
    | "finance_report_run"
    | "financial_account_statement"
    | "identity_document"
    | "identity_document_downloadable"
    | "issuing_regulatory_reporting"
    | "pci_document"
    | "platform_terms_of_service"
    | "selfie"
    | "sigma_scheduled_query"
    | "tax_document_user_upload"
    | "terminal_android_apk"
    | "terminal_reader_splashscreen"
    | "terminal_wifi_certificate"
    | "terminal_wifi_private_key";
  readonly size: typeof Schema.Number.Type;
  readonly title?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly type?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly url?: typeof Schema.String.Type | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Striperadar_value_list: Schema.Codec<Striperadar_value_list> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Striperadar_value_list> =>
      Schema.StructWithRest(
        Schema.Struct({
          alias: Schema.String.annotate({
            description: "The name of the value list for use in rules.",
          }).check(Schema.isMaxCodePoints(5000)),
          created: Schema.Number.annotate({
            description:
              "Time at which the object was created. Measured in seconds since the Unix epoch.",
            format: "unix-time",
          }).check(Schema.isInt()),
          created_by: Schema.String.annotate({
            description:
              "The name or email address of the user who created this value list.",
          }).check(Schema.isMaxCodePoints(5000)),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          item_type: Schema.Union([
            Schema.Literal("account"),
            Schema.Literal("card_bin"),
            Schema.Literal("card_fingerprint"),
            Schema.Literal("case_sensitive_string"),
            Schema.Literal("country"),
            Schema.Literal("crypto_fingerprint"),
            Schema.Literal("customer_id"),
            Schema.Literal("email"),
            Schema.Literal("ip_address"),
            Schema.Literal("sepa_debit_fingerprint"),
            Schema.Literal("string"),
            Schema.Literal("us_bank_account_fingerprint"),
          ]).annotate({
            description:
              "The type of items in the value list. One of `card_fingerprint`, `card_bin`, `crypto_fingerprint`, `email`, `ip_address`, `country`, `string`, `case_sensitive_string`, `customer_id`, `account`, `sepa_debit_fingerprint`, or `us_bank_account_fingerprint`.",
          }),
          list_items: Schema.StructWithRest(
            Schema.Struct({
              data: Schema.Array(Striperadar_value_list_item).annotate({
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
              }).check(Schema.isMaxCodePoints(5000)),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({
            title: "RadarListListItemList",
            description: "List of items contained within this value list.",
          }),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.",
          }),
          metadata: Schema.Record(
            Schema.String,
            Schema.String.check(Schema.isMaxCodePoints(500)),
          ).annotate({
            description:
              "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
          }),
          name: Schema.String.annotate({
            description: "The name of the value list.",
          }).check(Schema.isMaxCodePoints(5000)),
          object: Schema.Literal("radar.value_list").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Striperadar.value_list",
        title: "Value List",
        description:
          "Value lists allow you to group values together which can then be referenced in rules.\n\nRelated guide: [Default Stripe lists](https://docs.stripe.com/radar/lists#managing-list-items)",
      }),
  );
export type Striperadar_value_list = {
  readonly alias: typeof Schema.String.Type;
  readonly created: typeof Schema.Number.Type;
  readonly created_by: typeof Schema.String.Type;
  readonly id: typeof Schema.String.Type;
  readonly item_type:
    | "account"
    | "card_bin"
    | "card_fingerprint"
    | "case_sensitive_string"
    | "country"
    | "crypto_fingerprint"
    | "customer_id"
    | "email"
    | "ip_address"
    | "sepa_debit_fingerprint"
    | "string"
    | "us_bank_account_fingerprint";
  readonly list_items: {
    readonly data: ReadonlyArray<Striperadar_value_list_item>;
    readonly has_more: typeof Schema.Boolean.Type;
    readonly object: "list";
    readonly url: typeof Schema.String.Type;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly metadata: Readonly<
    Record<typeof Schema.String.Type, typeof Schema.String.Type>
  >;
  readonly name: typeof Schema.String.Type;
  readonly object: "radar.value_list";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripedeleted_external_account: Schema.Codec<Stripedeleted_external_account> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripedeleted_external_account> =>
      Schema.Union([Stripedeleted_bank_account, Stripedeleted_card]).annotate({
        identifier: "Stripedeleted_external_account",
        title: "Polymorphic",
      }),
  );
export type Stripedeleted_external_account =
  | Stripedeleted_bank_account
  | Stripedeleted_card;
export const Stripedeleted_payment_source: Schema.Codec<Stripedeleted_payment_source> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripedeleted_payment_source> =>
      Schema.Union([Stripedeleted_bank_account, Stripedeleted_card]).annotate({
        identifier: "Stripedeleted_payment_source",
        title: "Polymorphic",
      }),
  );
export type Stripedeleted_payment_source =
  | Stripedeleted_bank_account
  | Stripedeleted_card;
export const Stripeshipping: Schema.Codec<Stripeshipping> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeshipping> =>
      Schema.StructWithRest(
        Schema.Struct({
          address: Schema.optionalKey(Stripeaddress),
          carrier: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The delivery service that shipped a physical product, such as Fedex, UPS, USPS, etc.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: "Recipient name." }).check(
              Schema.isMaxCodePoints(5000),
            ),
          ),
          phone: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "Recipient phone (including extension).",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          tracking_number: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The tracking number for a physical product, obtained from the delivery service. If multiple tracking numbers were generated for this purchase, please separate them with commas.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeshipping",
        title: "Shipping",
        description: "",
      }),
  );
export type Stripeshipping = {
  readonly address?: Stripeaddress;
  readonly carrier?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly name?: typeof Schema.String.Type;
  readonly phone?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly tracking_number?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripefunding_instructions_bank_transfer_aba_record: Schema.Codec<Stripefunding_instructions_bank_transfer_aba_record> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripefunding_instructions_bank_transfer_aba_record> =>
      Schema.StructWithRest(
        Schema.Struct({
          account_holder_address: Stripeaddress,
          account_holder_name: Schema.String.annotate({
            description: "The account holder name",
          }).check(Schema.isMaxCodePoints(5000)),
          account_number: Schema.String.annotate({
            description: "The ABA account number",
          }).check(Schema.isMaxCodePoints(5000)),
          account_type: Schema.String.annotate({
            description: "The account type",
          }).check(Schema.isMaxCodePoints(5000)),
          bank_address: Stripeaddress,
          bank_name: Schema.String.annotate({
            description: "The bank name",
          }).check(Schema.isMaxCodePoints(5000)),
          routing_number: Schema.String.annotate({
            description: "The ABA routing number",
          }).check(Schema.isMaxCodePoints(5000)),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripefunding_instructions_bank_transfer_aba_record",
        title: "ABARecord",
        description:
          "ABA Records contain U.S. bank account details per the ABA format.",
      }),
  );
export type Stripefunding_instructions_bank_transfer_aba_record = {
  readonly account_holder_address: Stripeaddress;
  readonly account_holder_name: typeof Schema.String.Type;
  readonly account_number: typeof Schema.String.Type;
  readonly account_type: typeof Schema.String.Type;
  readonly bank_address: Stripeaddress;
  readonly bank_name: typeof Schema.String.Type;
  readonly routing_number: typeof Schema.String.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripefunding_instructions_bank_transfer_iban_record: Schema.Codec<Stripefunding_instructions_bank_transfer_iban_record> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripefunding_instructions_bank_transfer_iban_record> =>
      Schema.StructWithRest(
        Schema.Struct({
          account_holder_address: Stripeaddress,
          account_holder_name: Schema.String.annotate({
            description:
              "The name of the person or business that owns the bank account",
          }).check(Schema.isMaxCodePoints(5000)),
          bank_address: Stripeaddress,
          bic: Schema.String.annotate({
            description: "The BIC/SWIFT code of the account.",
          }).check(Schema.isMaxCodePoints(5000)),
          country: Schema.String.annotate({
            description:
              "Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
          }).check(Schema.isMaxCodePoints(5000)),
          iban: Schema.String.annotate({
            description: "The IBAN of the account.",
          }).check(Schema.isMaxCodePoints(5000)),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripefunding_instructions_bank_transfer_iban_record",
        title: "IbanRecord",
        description:
          "Iban Records contain E.U. bank account details per the SEPA format.",
      }),
  );
export type Stripefunding_instructions_bank_transfer_iban_record = {
  readonly account_holder_address: Stripeaddress;
  readonly account_holder_name: typeof Schema.String.Type;
  readonly bank_address: Stripeaddress;
  readonly bic: typeof Schema.String.Type;
  readonly country: typeof Schema.String.Type;
  readonly iban: typeof Schema.String.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripefunding_instructions_bank_transfer_sort_code_record: Schema.Codec<Stripefunding_instructions_bank_transfer_sort_code_record> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripefunding_instructions_bank_transfer_sort_code_record> =>
      Schema.StructWithRest(
        Schema.Struct({
          account_holder_address: Stripeaddress,
          account_holder_name: Schema.String.annotate({
            description:
              "The name of the person or business that owns the bank account",
          }).check(Schema.isMaxCodePoints(5000)),
          account_number: Schema.String.annotate({
            description: "The account number",
          }).check(Schema.isMaxCodePoints(5000)),
          bank_address: Stripeaddress,
          sort_code: Schema.String.annotate({
            description: "The six-digit sort code",
          }).check(Schema.isMaxCodePoints(5000)),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripefunding_instructions_bank_transfer_sort_code_record",
        title: "SortCodeRecord",
        description:
          "Sort Code Records contain U.K. bank account details per the sort code format.",
      }),
  );
export type Stripefunding_instructions_bank_transfer_sort_code_record = {
  readonly account_holder_address: Stripeaddress;
  readonly account_holder_name: typeof Schema.String.Type;
  readonly account_number: typeof Schema.String.Type;
  readonly bank_address: Stripeaddress;
  readonly sort_code: typeof Schema.String.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripefunding_instructions_bank_transfer_spei_record: Schema.Codec<Stripefunding_instructions_bank_transfer_spei_record> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripefunding_instructions_bank_transfer_spei_record> =>
      Schema.StructWithRest(
        Schema.Struct({
          account_holder_address: Stripeaddress,
          account_holder_name: Schema.String.annotate({
            description: "The account holder name",
          }).check(Schema.isMaxCodePoints(5000)),
          bank_address: Stripeaddress,
          bank_code: Schema.String.annotate({
            description: "The three-digit bank code",
          }).check(Schema.isMaxCodePoints(5000)),
          bank_name: Schema.String.annotate({
            description: "The short banking institution name",
          }).check(Schema.isMaxCodePoints(5000)),
          clabe: Schema.String.annotate({
            description: "The CLABE number",
          }).check(Schema.isMaxCodePoints(5000)),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripefunding_instructions_bank_transfer_spei_record",
        title: "SpeiRecord",
        description:
          "SPEI Records contain Mexico bank account details per the SPEI format.",
      }),
  );
export type Stripefunding_instructions_bank_transfer_spei_record = {
  readonly account_holder_address: Stripeaddress;
  readonly account_holder_name: typeof Schema.String.Type;
  readonly bank_address: Stripeaddress;
  readonly bank_code: typeof Schema.String.Type;
  readonly bank_name: typeof Schema.String.Type;
  readonly clabe: typeof Schema.String.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripefunding_instructions_bank_transfer_swift_record: Schema.Codec<Stripefunding_instructions_bank_transfer_swift_record> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripefunding_instructions_bank_transfer_swift_record> =>
      Schema.StructWithRest(
        Schema.Struct({
          account_holder_address: Stripeaddress,
          account_holder_name: Schema.String.annotate({
            description: "The account holder name",
          }).check(Schema.isMaxCodePoints(5000)),
          account_number: Schema.String.annotate({
            description: "The account number",
          }).check(Schema.isMaxCodePoints(5000)),
          account_type: Schema.String.annotate({
            description: "The account type",
          }).check(Schema.isMaxCodePoints(5000)),
          bank_address: Stripeaddress,
          bank_name: Schema.String.annotate({
            description: "The bank name",
          }).check(Schema.isMaxCodePoints(5000)),
          swift_code: Schema.String.annotate({
            description: "The SWIFT code",
          }).check(Schema.isMaxCodePoints(5000)),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripefunding_instructions_bank_transfer_swift_record",
        title: "SWIFTRecord",
        description:
          "SWIFT Records contain U.S. bank account details per the SWIFT format.",
      }),
  );
export type Stripefunding_instructions_bank_transfer_swift_record = {
  readonly account_holder_address: Stripeaddress;
  readonly account_holder_name: typeof Schema.String.Type;
  readonly account_number: typeof Schema.String.Type;
  readonly account_type: typeof Schema.String.Type;
  readonly bank_address: Stripeaddress;
  readonly bank_name: typeof Schema.String.Type;
  readonly swift_code: typeof Schema.String.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripefunding_instructions_bank_transfer_zengin_record: Schema.Codec<Stripefunding_instructions_bank_transfer_zengin_record> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripefunding_instructions_bank_transfer_zengin_record> =>
      Schema.StructWithRest(
        Schema.Struct({
          account_holder_address: Stripeaddress,
          account_holder_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The account holder name",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          account_number: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The account number",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          account_type: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The bank account type. In Japan, this can only be `futsu` or `toza`.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          bank_address: Stripeaddress,
          bank_code: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The bank code of the account",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          bank_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The bank name of the account",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          branch_code: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The branch code of the account",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          branch_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The branch name of the account",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripefunding_instructions_bank_transfer_zengin_record",
        title: "ZenginRecord",
        description:
          "Zengin Records contain Japan bank account details per the Zengin format.",
      }),
  );
export type Stripefunding_instructions_bank_transfer_zengin_record = {
  readonly account_holder_address: Stripeaddress;
  readonly account_holder_name?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly account_number?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly account_type?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly bank_address: Stripeaddress;
  readonly bank_code?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly bank_name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly branch_code?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly branch_name?: typeof Schema.String.Type | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeapps_install: Schema.Codec<Stripeapps_install> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeapps_install> =>
      Schema.StructWithRest(
        Schema.Struct({
          account: Schema.String.annotate({
            description:
              "The ID of the account that the app install belongs to.",
          }).check(Schema.isMaxCodePoints(5000)),
          app: Schema.String.annotate({
            description: "The ID of the app installed.",
          }).check(Schema.isMaxCodePoints(5000)),
          approval_required: Schema.Boolean.annotate({
            description:
              "Whether the installer must authorize pending permissions, content security policy entries, or endpoints. For private apps, `approval_required` stays `false`; creating or reauthorizing the install through the API installs the newest completed upload and grants its permissions.",
          }),
          auth_code: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The authorization code for an oauth app install.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          channel: Schema.Union([
            Schema.Literal("private_live"),
            Schema.Literal("private_test"),
            Schema.Literal("public"),
            Schema.Literal("review"),
            Schema.Literal("testing"),
          ]).annotate({
            description:
              "The distribution channel associated with the app install.",
          }),
          content_security_policy_granted:
            Stripeapp_service_resource_install_content_security_policy,
          content_security_policy_pending:
            Stripeapp_service_resource_install_content_security_policy,
          created: Schema.Number.annotate({
            description:
              "Time at which the object was created. Measured in seconds since the Unix epoch.",
            format: "unix-time",
          }).check(Schema.isInt()),
          created_by: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The ID of the embedding platform that created the install, if applicable.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          endpoints_granted: Schema.Array(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ).annotate({
            description: "The endpoint URLs authorized by the installer.",
          }),
          endpoints_pending: Schema.Array(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ).annotate({
            description:
              "The endpoint URLs requested by the latest app version that the installer has not authorized.",
          }),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.",
          }),
          object: Schema.Literal("apps.install").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          permissions_granted: Schema.Array(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ).annotate({
            description: "The permissions authorized by the installer.",
          }),
          permissions_pending: Schema.Array(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ).annotate({
            description:
              "The permissions requested by the latest app version that the installer has not authorized.",
          }),
          status: Schema.Union([
            Schema.Literal("install_failed"),
            Schema.Literal("installed"),
            Schema.Literal("installing"),
            Schema.Literal("uninstall_failed"),
            Schema.Literal("uninstalling"),
          ]).annotate({ description: "The status of the app install." }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeapps.install",
        title: "App Install",
        description:
          "An app install represents a Stripe App that is installed on an account. It reports the permissions,\ncontent security policy entries, and endpoints that the installing account has authorized, along with any\nthat the app's latest version requests but the account has not authorized yet. Use the Install API to\ninstall, reauthorize, and uninstall apps, and to check the state of existing installs.",
      }),
  );
export type Stripeapps_install = {
  readonly account: typeof Schema.String.Type;
  readonly app: typeof Schema.String.Type;
  readonly approval_required: typeof Schema.Boolean.Type;
  readonly auth_code?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly channel:
    | "private_live"
    | "private_test"
    | "public"
    | "review"
    | "testing";
  readonly content_security_policy_granted: Stripeapp_service_resource_install_content_security_policy;
  readonly content_security_policy_pending: Stripeapp_service_resource_install_content_security_policy;
  readonly created: typeof Schema.Number.Type;
  readonly created_by?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly endpoints_granted: ReadonlyArray<typeof Schema.String.Type>;
  readonly endpoints_pending: ReadonlyArray<typeof Schema.String.Type>;
  readonly id: typeof Schema.String.Type;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly object: "apps.install";
  readonly permissions_granted: ReadonlyArray<typeof Schema.String.Type>;
  readonly permissions_pending: ReadonlyArray<typeof Schema.String.Type>;
  readonly status:
    | "install_failed"
    | "installed"
    | "installing"
    | "uninstall_failed"
    | "uninstalling";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripecoupon: Schema.Codec<Stripecoupon> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripecoupon> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount_off: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "Amount (in the `currency` specified) that will be taken off the subtotal of any invoices for this customer.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          applies_to: Schema.optionalKey(Stripecoupon_applies_to),
          created: Schema.Number.annotate({
            description:
              "Time at which the object was created. Measured in seconds since the Unix epoch.",
            format: "unix-time",
          }).check(Schema.isInt()),
          currency: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "If `amount_off` has been set, the three-letter [ISO code for the currency](https://stripe.com/docs/currencies) of the amount to take off.",
                format: "currency",
              }),
              Schema.Null,
            ]),
          ),
          currency_options: Schema.optionalKey(
            Schema.Record(Schema.String, Stripecoupon_currency_option).annotate(
              {
                description:
                  "Coupons defined in each available currency option. Each key must be a three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html) and a [supported currency](https://stripe.com/docs/currencies).",
              },
            ),
          ),
          duration: Schema.Union([
            Schema.Literal("forever"),
            Schema.Literal("once"),
            Schema.Literal("repeating"),
          ]).annotate({
            description:
              "One of `forever`, `once`, or `repeating`. Describes how long a customer who applies this coupon will get the discount.",
          }),
          duration_in_months: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "If `duration` is `repeating`, the number of months the coupon applies. Null if coupon `duration` is `forever` or `once`.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.",
          }),
          max_redemptions: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "Maximum number of times this coupon can be redeemed, in total, across all customers, before it is no longer valid.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          metadata: Schema.optionalKey(
            Schema.Union([
              Schema.Record(
                Schema.String,
                Schema.String.check(Schema.isMaxCodePoints(500)),
              ).annotate({
                description:
                  "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
              }),
              Schema.Null,
            ]),
          ),
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Name of the coupon displayed to customers on for instance invoices or receipts.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          object: Schema.Literal("coupon").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          percent_off: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "Percent that will be taken off the subtotal of any invoices for this customer for the duration of the coupon. For example, a coupon with percent_off of 50 will make a $ (or local equivalent)100 invoice $ (or local equivalent)50 instead.",
              }).check(Schema.isFinite()),
              Schema.Null,
            ]),
          ),
          redeem_by: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "Date after which the coupon can no longer be redeemed.",
                format: "unix-time",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          times_redeemed: Schema.Number.annotate({
            description:
              "Number of times this coupon has been applied to a customer.",
          }).check(Schema.isInt()),
          valid: Schema.Boolean.annotate({
            description:
              "Taking account of the above properties, whether this coupon can still be applied to a customer.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripecoupon",
        title: "Coupon",
        description:
          "A coupon contains information about a percent-off or amount-off discount you\nmight want to apply to a customer. Coupons may be applied to [subscriptions](https://docs.stripe.com/api#subscriptions), [invoices](https://docs.stripe.com/api#invoices),\n[checkout sessions](https://docs.stripe.com/api/checkout/sessions), [quotes](https://docs.stripe.com/api#quotes), and more. Coupons do not work with conventional one-off [charges](/api/charges/create) or [payment intents](https://docs.stripe.com/api/payment_intents).",
      }),
  );
export type Stripecoupon = {
  readonly amount_off?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly applies_to?: Stripecoupon_applies_to;
  readonly created: typeof Schema.Number.Type;
  readonly currency?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly currency_options?: Readonly<
    Record<typeof Schema.String.Type, Stripecoupon_currency_option>
  >;
  readonly duration: "forever" | "once" | "repeating";
  readonly duration_in_months?:
    | typeof Schema.Number.Type
    | typeof Schema.Null.Type;
  readonly id: typeof Schema.String.Type;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly max_redemptions?:
    | typeof Schema.Number.Type
    | typeof Schema.Null.Type;
  readonly metadata?:
    | Readonly<Record<typeof Schema.String.Type, typeof Schema.String.Type>>
    | typeof Schema.Null.Type;
  readonly name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly object: "coupon";
  readonly percent_off?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly redeem_by?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly times_redeemed: typeof Schema.Number.Type;
  readonly valid: typeof Schema.Boolean.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripecash_balance: Schema.Codec<Stripecash_balance> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripecash_balance> =>
      Schema.StructWithRest(
        Schema.Struct({
          available: Schema.optionalKey(
            Schema.Union([
              Schema.Record(
                Schema.String,
                Schema.Number.check(Schema.isInt()),
              ).annotate({
                description:
                  "A hash of all cash balances available to this customer. You cannot delete a customer with any cash balances, even if the balance is 0. Amounts are represented in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).",
              }),
              Schema.Null,
            ]),
          ),
          customer: Schema.String.annotate({
            description:
              "The ID of the customer whose cash balance this object represents.",
          }).check(Schema.isMaxCodePoints(5000)),
          customer_account: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The ID of an Account representing a customer whose cash balance this object represents.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.",
          }),
          object: Schema.Literal("cash_balance").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          settings: Stripecustomer_balance_customer_balance_settings,
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripecash_balance",
        title: "Cash balance",
        description:
          "A customer's `Cash balance` represents real funds. Customers can add funds to their cash balance by sending a bank transfer. These funds can be used for payment and can eventually be paid out to your bank account.",
      }),
  );
export type Stripecash_balance = {
  readonly available?:
    | Readonly<Record<typeof Schema.String.Type, typeof Schema.Number.Type>>
    | typeof Schema.Null.Type;
  readonly customer: typeof Schema.String.Type;
  readonly customer_account?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly object: "cash_balance";
  readonly settings: Stripecustomer_balance_customer_balance_settings;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeautomatic_tax: Schema.Codec<Stripeautomatic_tax> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeautomatic_tax> =>
      Schema.StructWithRest(
        Schema.Struct({
          disabled_reason: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("finalization_requires_location_inputs"),
                Schema.Literal("finalization_system_error"),
              ]).annotate({
                description:
                  "If Stripe disabled automatic tax, this enum describes why.",
              }),
              Schema.Null,
            ]),
          ),
          enabled: Schema.Boolean.annotate({
            description:
              "Whether Stripe automatically computes tax on this invoice. Note that incompatible invoice items (invoice items with manually specified [tax rates](https://docs.stripe.com/api/tax_rates), negative amounts, or `tax_behavior=unspecified`) cannot be added to automatic tax invoices.",
          }),
          liability: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeconnect_account_reference]).annotate({
                description:
                  "The account that's liable for tax. If set, the business address and tax registrations required to perform the tax calculation are loaded from this account. The tax transaction is returned in the report of the connected account.",
              }),
              Schema.Null,
            ]),
          ),
          provider: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The tax provider powering automatic tax.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          status: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("complete"),
                Schema.Literal("failed"),
                Schema.Literal("requires_location_inputs"),
              ]).annotate({
                description:
                  "The status of the most recent automated tax calculation for this invoice.",
              }),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeautomatic_tax",
        title: "AutomaticTax",
        description: "",
      }),
  );
export type Stripeautomatic_tax = {
  readonly disabled_reason?:
    | ("finalization_requires_location_inputs" | "finalization_system_error")
    | typeof Schema.Null.Type;
  readonly enabled: typeof Schema.Boolean.Type;
  readonly liability?:
    | Stripeconnect_account_reference
    | typeof Schema.Null.Type;
  readonly provider?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly status?:
    | ("complete" | "failed" | "requires_location_inputs")
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripequotes_resource_automatic_tax: Schema.Codec<Stripequotes_resource_automatic_tax> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripequotes_resource_automatic_tax> =>
      Schema.StructWithRest(
        Schema.Struct({
          enabled: Schema.Boolean.annotate({
            description: "Automatically calculate taxes",
          }),
          liability: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeconnect_account_reference]).annotate({
                description:
                  "The account that's liable for tax. If set, the business address and tax registrations required to perform the tax calculation are loaded from this account. The tax transaction is returned in the report of the connected account.",
              }),
              Schema.Null,
            ]),
          ),
          provider: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The tax provider powering automatic tax.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          status: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("complete"),
                Schema.Literal("failed"),
                Schema.Literal("requires_location_inputs"),
              ]).annotate({
                description:
                  "The status of the most recent automated tax calculation for this quote.",
              }),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripequotes_resource_automatic_tax",
        title: "QuotesResourceAutomaticTax",
        description: "",
      }),
  );
export type Stripequotes_resource_automatic_tax = {
  readonly enabled: typeof Schema.Boolean.Type;
  readonly liability?:
    | Stripeconnect_account_reference
    | typeof Schema.Null.Type;
  readonly provider?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly status?:
    | ("complete" | "failed" | "requires_location_inputs")
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeschedules_phase_automatic_tax: Schema.Codec<Stripeschedules_phase_automatic_tax> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeschedules_phase_automatic_tax> =>
      Schema.StructWithRest(
        Schema.Struct({
          disabled_reason: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("requires_location_inputs").annotate({
                description:
                  "If Stripe disabled automatic tax, this enum describes why.",
              }),
              Schema.Null,
            ]),
          ),
          enabled: Schema.Boolean.annotate({
            description:
              "Whether Stripe automatically computes tax on invoices created during this phase.",
          }),
          liability: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeconnect_account_reference]).annotate({
                description:
                  "The account that's liable for tax. If set, the business address and tax registrations required to perform the tax calculation are loaded from this account. The tax transaction is returned in the report of the connected account.",
              }),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeschedules_phase_automatic_tax",
        title: "SchedulesPhaseAutomaticTax",
        description: "",
      }),
  );
export type Stripeschedules_phase_automatic_tax = {
  readonly disabled_reason?:
    | "requires_location_inputs"
    | typeof Schema.Null.Type;
  readonly enabled: typeof Schema.Boolean.Type;
  readonly liability?:
    | Stripeconnect_account_reference
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripecurrency_option: Schema.Codec<Stripecurrency_option> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripecurrency_option> =>
      Schema.StructWithRest(
        Schema.Struct({
          custom_unit_amount: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripecustom_unit_amount]).annotate({
                description:
                  "When set, provides configuration for the amount to be adjusted by the customer during Checkout Sessions and Payment Links.",
              }),
              Schema.Null,
            ]),
          ),
          tax_behavior: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("exclusive"),
                Schema.Literal("inclusive"),
                Schema.Literal("unspecified"),
              ]).annotate({
                description:
                  "Only required if a [default tax behavior](https://docs.stripe.com/tax/products-prices-tax-categories-tax-behavior#setting-a-default-tax-behavior-(recommended)) was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.",
              }),
              Schema.Null,
            ]),
          ),
          tiers: Schema.optionalKey(
            Schema.Array(Stripeprice_tier).annotate({
              description:
                "Each element represents a pricing tier. This parameter requires `billing_scheme` to be set to `tiered`. See also the documentation for `billing_scheme`.",
            }),
          ),
          unit_amount: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "The unit amount in cents (or local equivalent) to be charged, represented as a whole integer if possible. Only set if `billing_scheme=per_unit`.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          unit_amount_decimal: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The unit amount in cents (or local equivalent) to be charged, represented as a decimal string with at most 12 decimal places. Only set if `billing_scheme=per_unit`.",
                format: "decimal",
              }),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripecurrency_option",
        title: "CurrencyOption",
        description: "",
      }),
  );
export type Stripecurrency_option = {
  readonly custom_unit_amount?:
    | Stripecustom_unit_amount
    | typeof Schema.Null.Type;
  readonly tax_behavior?:
    | ("exclusive" | "inclusive" | "unspecified")
    | typeof Schema.Null.Type;
  readonly tiers?: ReadonlyArray<Stripeprice_tier>;
  readonly unit_amount?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly unit_amount_decimal?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeterminal_location: Schema.Codec<Stripeterminal_location> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeterminal_location> =>
      Schema.StructWithRest(
        Schema.Struct({
          address: Stripeaddress_api_resource_terminal,
          address_kana: Schema.optionalKey(Stripelegal_entity_japan_address),
          address_kanji: Schema.optionalKey(Stripelegal_entity_japan_address),
          configuration_overrides: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The ID of a configuration that will be used to customize all readers in this location.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          display_name: Schema.String.annotate({
            description: "The display name of the location.",
          }).check(Schema.isMaxCodePoints(5000)),
          display_name_kana: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The Kana variation of the display name of the location.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          display_name_kanji: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The Kanji variation of the display name of the location.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.",
          }),
          metadata: Schema.Record(
            Schema.String,
            Schema.String.check(Schema.isMaxCodePoints(500)),
          ).annotate({
            description:
              "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
          }),
          object: Schema.Literal("terminal.location").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          phone: Schema.optionalKey(
            Schema.String.annotate({
              description: "The phone number of the location.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeterminal.location",
        title: "Location",
        description:
          "A Location represents a grouping of readers.\n\nRelated guide: [Fleet management](https://docs.stripe.com/terminal/fleet/locations)",
      }),
  );
export type Stripeterminal_location = {
  readonly address: Stripeaddress_api_resource_terminal;
  readonly address_kana?: Stripelegal_entity_japan_address;
  readonly address_kanji?: Stripelegal_entity_japan_address;
  readonly configuration_overrides?: typeof Schema.String.Type;
  readonly display_name: typeof Schema.String.Type;
  readonly display_name_kana?: typeof Schema.String.Type;
  readonly display_name_kanji?: typeof Schema.String.Type;
  readonly id: typeof Schema.String.Type;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly metadata: Readonly<
    Record<typeof Schema.String.Type, typeof Schema.String.Type>
  >;
  readonly object: "terminal.location";
  readonly phone?: typeof Schema.String.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripev2_money_management_outbound_setup_intent: Schema.Codec<Stripev2_money_management_outbound_setup_intent> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripev2_money_management_outbound_setup_intent> =>
      Schema.StructWithRest(
        Schema.Struct({
          created: Schema.String.annotate({
            description: "Created timestamp.",
            format: "date-time",
          }),
          id: Schema.String.annotate({
            description: "ID of the outbound setup intent.",
          }),
          livemode: Schema.Boolean.annotate({
            description:
              "Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.",
          }),
          object: Schema.Literal(
            "v2.money_management.outbound_setup_intent",
          ).annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value of the object field.",
          }),
          payout_method: Schema.optionalKey(
            Stripev2_money_management_payout_method,
          ),
          status: Schema.Union([
            Schema.Literal("canceled"),
            Schema.Literal("requires_action"),
            Schema.Literal("requires_payout_method"),
            Schema.Literal("succeeded"),
          ]).annotate({
            description: "Closed Enum. Status of the outbound setup intent.",
          }),
          usage_intent: Schema.Union([
            Schema.Literal("payment"),
            Schema.Literal("transfer"),
          ]).annotate({
            description:
              "The intended money movement flow this payout method should be set up for, specified in params.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripev2.money_management.outbound_setup_intent",
        title: "Outbound Setup Intent",
        description:
          "Use the OutboundSetupIntent API to create and setup usable payout methods.",
      }),
  );
export type Stripev2_money_management_outbound_setup_intent = {
  readonly created: typeof Schema.String.Type;
  readonly id: typeof Schema.String.Type;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly object: "v2.money_management.outbound_setup_intent";
  readonly payout_method?: Stripev2_money_management_payout_method;
  readonly status:
    | "canceled"
    | "requires_action"
    | "requires_payout_method"
    | "succeeded";
  readonly usage_intent: "payment" | "transfer";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeexternal_account_requirements: Schema.Codec<Stripeexternal_account_requirements> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeexternal_account_requirements> =>
      Schema.StructWithRest(
        Schema.Struct({
          currently_due: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ).annotate({
                description:
                  "Fields that need to be resolved to keep the external account enabled. If not resolved by `current_deadline`, these fields will appear in `past_due` as well, and the account is disabled.",
              }),
              Schema.Null,
            ]),
          ),
          errors: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Stripeaccount_requirements_error).annotate({
                description:
                  "Fields that are `currently_due` and need to be collected again because validation or verification failed.",
              }),
              Schema.Null,
            ]),
          ),
          past_due: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ).annotate({
                description:
                  "Fields that haven't been resolved by `current_deadline`. These fields need to be resolved to enable the external account.",
              }),
              Schema.Null,
            ]),
          ),
          pending_verification: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ).annotate({
                description:
                  "Fields that are being reviewed, or might become required depending on the results of a review. If the review fails, these fields can move to `eventually_due`, `currently_due`, `past_due` or `alternatives`. Fields might appear in `eventually_due`, `currently_due`, `past_due` or `alternatives` and in `pending_verification` if one verification fails but another is still pending.",
              }),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeexternal_account_requirements",
        title: "ExternalAccountRequirements",
        description: "",
      }),
  );
export type Stripeexternal_account_requirements = {
  readonly currently_due?:
    | ReadonlyArray<typeof Schema.String.Type>
    | typeof Schema.Null.Type;
  readonly errors?:
    | ReadonlyArray<Stripeaccount_requirements_error>
    | typeof Schema.Null.Type;
  readonly past_due?:
    | ReadonlyArray<typeof Schema.String.Type>
    | typeof Schema.Null.Type;
  readonly pending_verification?:
    | ReadonlyArray<typeof Schema.String.Type>
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeperson_future_requirements: Schema.Codec<Stripeperson_future_requirements> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeperson_future_requirements> =>
      Schema.StructWithRest(
        Schema.Struct({
          alternatives: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Stripeaccount_requirements_alternative).annotate({
                description:
                  "Fields that are due and can be resolved by providing the corresponding alternative fields instead. Many alternatives can list the same `original_fields_due`, and any of these alternatives can serve as a pathway for attempting to resolve the fields again. Re-providing `original_fields_due` also serves as a pathway for attempting to resolve the fields again.",
              }),
              Schema.Null,
            ]),
          ),
          currently_due: Schema.Array(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ).annotate({
            description:
              "Fields that need to be resolved to keep the person's account enabled. If not resolved by the account's `future_requirements[current_deadline]`, these fields will transition to the main `requirements` hash, and may immediately become `past_due`, but the account may also be given a grace period depending on the account's enablement state prior to transition.",
          }),
          errors: Schema.Array(Stripeaccount_requirements_error).annotate({
            description:
              "Fields that are `currently_due` and need to be collected again because validation or verification failed.",
          }),
          eventually_due: Schema.Array(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ).annotate({
            description:
              "Fields you must collect when all thresholds are reached. As they become required, they appear in `currently_due` as well, and the account's `future_requirements[current_deadline]` becomes set.",
          }),
          past_due: Schema.Array(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ).annotate({
            description:
              "Fields that haven't been resolved by the account's `requirements.current_deadline`. These fields need to be resolved to enable the person's account. `future_requirements.past_due` is a subset of `requirements.past_due`.",
          }),
          pending_verification: Schema.Array(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ).annotate({
            description:
              "Fields that are being reviewed, or might become required depending on the results of a review. If the review fails, these fields can move to `eventually_due`, `currently_due`, `past_due` or `alternatives`. Fields might appear in `eventually_due`, `currently_due`, `past_due` or `alternatives` and in `pending_verification` if one verification fails but another is still pending.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeperson_future_requirements",
        title: "PersonFutureRequirements",
        description: "",
      }),
  );
export type Stripeperson_future_requirements = {
  readonly alternatives?:
    | ReadonlyArray<Stripeaccount_requirements_alternative>
    | typeof Schema.Null.Type;
  readonly currently_due: ReadonlyArray<typeof Schema.String.Type>;
  readonly errors: ReadonlyArray<Stripeaccount_requirements_error>;
  readonly eventually_due: ReadonlyArray<typeof Schema.String.Type>;
  readonly past_due: ReadonlyArray<typeof Schema.String.Type>;
  readonly pending_verification: ReadonlyArray<typeof Schema.String.Type>;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeperson_requirements: Schema.Codec<Stripeperson_requirements> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeperson_requirements> =>
      Schema.StructWithRest(
        Schema.Struct({
          alternatives: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Stripeaccount_requirements_alternative).annotate({
                description:
                  "Fields that are due and can be resolved by providing the corresponding alternative fields instead. Many alternatives can list the same `original_fields_due`, and any of these alternatives can serve as a pathway for attempting to resolve the fields again. Re-providing `original_fields_due` also serves as a pathway for attempting to resolve the fields again.",
              }),
              Schema.Null,
            ]),
          ),
          currently_due: Schema.Array(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ).annotate({
            description:
              "Fields that need to be resolved to keep the person's account enabled. If not resolved by the account's `current_deadline`, these fields will appear in `past_due` as well, and the account is disabled.",
          }),
          errors: Schema.Array(Stripeaccount_requirements_error).annotate({
            description:
              "Fields that are `currently_due` and need to be collected again because validation or verification failed.",
          }),
          eventually_due: Schema.Array(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ).annotate({
            description:
              "Fields you must collect when all thresholds are reached. As they become required, they appear in `currently_due` as well, and the account's `current_deadline` becomes set.",
          }),
          past_due: Schema.Array(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ).annotate({
            description:
              "Fields that haven't been resolved by `current_deadline`. These fields need to be resolved to enable the person's account.",
          }),
          pending_verification: Schema.Array(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ).annotate({
            description:
              "Fields that are being reviewed, or might become required depending on the results of a review. If the review fails, these fields can move to `eventually_due`, `currently_due`, `past_due` or `alternatives`. Fields might appear in `eventually_due`, `currently_due`, `past_due` or `alternatives` and in `pending_verification` if one verification fails but another is still pending.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeperson_requirements",
        title: "PersonRequirements",
        description: "",
      }),
  );
export type Stripeperson_requirements = {
  readonly alternatives?:
    | ReadonlyArray<Stripeaccount_requirements_alternative>
    | typeof Schema.Null.Type;
  readonly currently_due: ReadonlyArray<typeof Schema.String.Type>;
  readonly errors: ReadonlyArray<Stripeaccount_requirements_error>;
  readonly eventually_due: ReadonlyArray<typeof Schema.String.Type>;
  readonly past_due: ReadonlyArray<typeof Schema.String.Type>;
  readonly pending_verification: ReadonlyArray<typeof Schema.String.Type>;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeperson_additional_tos_acceptances: Schema.Codec<Stripeperson_additional_tos_acceptances> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeperson_additional_tos_acceptances> =>
      Schema.StructWithRest(
        Schema.Struct({
          account: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeperson_additional_tos_acceptance]).annotate({
                description:
                  "Details on the legal guardian's acceptance of the main Stripe service agreement.",
              }),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeperson_additional_tos_acceptances",
        title: "PersonAdditionalTOSAcceptances",
        description: "",
      }),
  );
export type Stripeperson_additional_tos_acceptances = {
  readonly account?:
    | Stripeperson_additional_tos_acceptance
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeperson_us_cfpb_data: Schema.Codec<Stripeperson_us_cfpb_data> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeperson_us_cfpb_data> =>
      Schema.StructWithRest(
        Schema.Struct({
          ethnicity_details: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeperson_ethnicity_details]).annotate({
                description: "The persons ethnicity details",
              }),
              Schema.Null,
            ]),
          ),
          race_details: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeperson_race_details]).annotate({
                description: "The persons race details",
              }),
              Schema.Null,
            ]),
          ),
          self_identified_gender: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The persons self-identified gender",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeperson_us_cfpb_data",
        title: "PersonUSCfpbData",
        description: "",
      }),
  );
export type Stripeperson_us_cfpb_data = {
  readonly ethnicity_details?:
    | Stripeperson_ethnicity_details
    | typeof Schema.Null.Type;
  readonly race_details?: Stripeperson_race_details | typeof Schema.Null.Type;
  readonly self_identified_gender?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripereview: Schema.Codec<Stripereview> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripereview> =>
      Schema.StructWithRest(
        Schema.Struct({
          billing_zip: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The ZIP or postal code of the card used, if applicable.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          charge: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.suspend((): Schema.Codec<Stripecharge> => Stripecharge),
              ]).annotate({
                description: "The charge associated with this review.",
              }),
              Schema.Null,
            ]),
          ),
          closed_reason: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("acknowledged"),
                Schema.Literal("approved"),
                Schema.Literal("canceled"),
                Schema.Literal("disputed"),
                Schema.Literal("payment_never_settled"),
                Schema.Literal("redacted"),
                Schema.Literal("refunded"),
                Schema.Literal("refunded_as_fraud"),
              ]).annotate({
                description:
                  "The reason the review was closed, or null if it has not yet been closed. One of `approved`, `refunded`, `refunded_as_fraud`, `disputed`, `redacted`, `canceled`, `payment_never_settled`, or `acknowledged`.",
              }),
              Schema.Null,
            ]),
          ),
          created: Schema.Number.annotate({
            description:
              "Time at which the object was created. Measured in seconds since the Unix epoch.",
            format: "unix-time",
          }).check(Schema.isInt()),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          ip_address: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The IP address where the payment originated.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          ip_address_location: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Striperadar_review_resource_location]).annotate({
                description:
                  "Information related to the location of the payment. Note that this information is an approximation and attempts to locate the nearest population center - it should not be used to determine a specific address.",
              }),
              Schema.Null,
            ]),
          ),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.",
          }),
          object: Schema.Literal("review").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          open: Schema.Boolean.annotate({
            description: "If `true`, the review needs action.",
          }),
          opened_reason: Schema.Union([
            Schema.Literal("manual"),
            Schema.Literal("rule"),
          ]).annotate({
            description:
              "The reason the review was opened. One of `rule` or `manual`.",
          }),
          payment_intent: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isMaxCodePoints(5000)),
              Schema.suspend(
                (): Schema.Codec<Stripepayment_intent> => Stripepayment_intent,
              ),
            ]).annotate({
              description:
                "The PaymentIntent ID associated with this review, if one exists.",
            }),
          ),
          reason: Schema.String.annotate({
            description:
              "The reason the review is currently open or closed. One of `rule`, `manual`, `approved`, `refunded`, `refunded_as_fraud`, `disputed`, `redacted`, `canceled`, `payment_never_settled`, or `acknowledged`.",
          }).check(Schema.isMaxCodePoints(5000)),
          session: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Striperadar_review_resource_session]).annotate({
                description:
                  "Information related to the browsing session of the user who initiated the payment.",
              }),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripereview",
        title: "Review",
        description:
          "Reviews can be used to supplement automated fraud detection with human expertise.\n\nLearn more about [Radar](/radar) and reviewing payments\n[here](https://docs.stripe.com/radar/reviews).",
      }),
  );
export type Stripereview = {
  readonly billing_zip?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly charge?:
    | (typeof Schema.String.Type | Stripecharge)
    | typeof Schema.Null.Type;
  readonly closed_reason?:
    | (
        | "acknowledged"
        | "approved"
        | "canceled"
        | "disputed"
        | "payment_never_settled"
        | "redacted"
        | "refunded"
        | "refunded_as_fraud"
      )
    | typeof Schema.Null.Type;
  readonly created: typeof Schema.Number.Type;
  readonly id: typeof Schema.String.Type;
  readonly ip_address?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly ip_address_location?:
    | Striperadar_review_resource_location
    | typeof Schema.Null.Type;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly object: "review";
  readonly open: typeof Schema.Boolean.Type;
  readonly opened_reason: "manual" | "rule";
  readonly payment_intent?: typeof Schema.String.Type | Stripepayment_intent;
  readonly reason: typeof Schema.String.Type;
  readonly session?:
    | Striperadar_review_resource_session
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripecheckout_session_wallet_options: Schema.Codec<Stripecheckout_session_wallet_options> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripecheckout_session_wallet_options> =>
      Schema.StructWithRest(
        Schema.Struct({
          link: Schema.optionalKey(Stripecheckout_link_wallet_options),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripecheckout_session_wallet_options",
        title: "CheckoutSessionWalletOptions",
        description: "",
      }),
  );
export type Stripecheckout_session_wallet_options = {
  readonly link?: Stripecheckout_link_wallet_options;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeclimate_supplier: Schema.Codec<Stripeclimate_supplier> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeclimate_supplier> =>
      Schema.StructWithRest(
        Schema.Struct({
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          info_url: Schema.String.annotate({
            description: "Link to a webpage to learn more about the supplier.",
          }).check(Schema.isMaxCodePoints(5000)),
          livemode: Schema.Boolean.annotate({
            description:
              "Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.",
          }),
          locations: Schema.Array(Stripeclimate_removals_location).annotate({
            description: "The locations in which this supplier operates.",
          }),
          name: Schema.String.annotate({
            description: "Name of this carbon removal supplier.",
          }).check(Schema.isMaxCodePoints(5000)),
          object: Schema.Literal("climate.supplier").annotate({
            description:
              "String representing the object\u2019s type. Objects of the same type share the same value.",
          }),
          removal_pathway: Schema.Union([
            Schema.Literal("biomass_carbon_removal_and_storage"),
            Schema.Literal("direct_air_capture"),
            Schema.Literal("enhanced_weathering"),
            Schema.Literal("marine_carbon_removal"),
          ]).annotate({
            description: "The scientific pathway used for carbon removal.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeclimate.supplier",
        title: "Climate supplier",
        description: "A supplier of carbon removal.",
      }),
  );
export type Stripeclimate_supplier = {
  readonly id: typeof Schema.String.Type;
  readonly info_url: typeof Schema.String.Type;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly locations: ReadonlyArray<Stripeclimate_removals_location>;
  readonly name: typeof Schema.String.Type;
  readonly object: "climate.supplier";
  readonly removal_pathway:
    | "biomass_carbon_removal_and_storage"
    | "direct_air_capture"
    | "enhanced_weathering"
    | "marine_carbon_removal";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripequotes_resource_subscription_data_billing_mode: Schema.Codec<Stripequotes_resource_subscription_data_billing_mode> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripequotes_resource_subscription_data_billing_mode> =>
      Schema.StructWithRest(
        Schema.Struct({
          flexible: Schema.optionalKey(
            Stripesubscriptions_resource_billing_mode_flexible,
          ),
          type: Schema.Union([
            Schema.Literal("classic"),
            Schema.Literal("flexible"),
          ]).annotate({
            description:
              "Controls how prorations and invoices for subscriptions are calculated and orchestrated.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripequotes_resource_subscription_data_billing_mode",
        title: "Billing Mode",
        description: "The billing mode of the quote.",
      }),
  );
export type Stripequotes_resource_subscription_data_billing_mode = {
  readonly flexible?: Stripesubscriptions_resource_billing_mode_flexible;
  readonly type: "classic" | "flexible";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeforwarded_request_details: Schema.Codec<Stripeforwarded_request_details> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeforwarded_request_details> =>
      Schema.StructWithRest(
        Schema.Struct({
          body: Schema.String.annotate({
            description:
              "The body payload to send to the destination endpoint.",
          }).check(Schema.isMaxCodePoints(5000)),
          headers: Schema.Array(Stripeforwarded_request_header).annotate({
            description:
              "The headers to include in the forwarded request. Can be omitted if no additional headers (excluding Stripe-generated ones such as the Content-Type header) should be included.",
          }),
          http_method: Schema.Literal("POST").annotate({
            description:
              "The HTTP method used to call the destination endpoint.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeforwarded_request_details",
        title: "ForwardedRequestDetail",
        description:
          "Details about the request forwarded to the destination endpoint.",
      }),
  );
export type Stripeforwarded_request_details = {
  readonly body: typeof Schema.String.Type;
  readonly headers: ReadonlyArray<Stripeforwarded_request_header>;
  readonly http_method: "POST";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeforwarded_response_details: Schema.Codec<Stripeforwarded_response_details> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeforwarded_response_details> =>
      Schema.StructWithRest(
        Schema.Struct({
          body: Schema.String.annotate({
            description:
              "The response body from the destination endpoint to Stripe.",
          }).check(Schema.isMaxCodePoints(5000)),
          headers: Schema.Array(Stripeforwarded_request_header).annotate({
            description: "HTTP headers that the destination endpoint returned.",
          }),
          status: Schema.Number.annotate({
            description:
              "The HTTP status code that the destination endpoint returned.",
          }).check(Schema.isInt()),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeforwarded_response_details",
        title: "ForwardedResponseDetail",
        description:
          "Details about the response from the destination endpoint.",
      }),
  );
export type Stripeforwarded_response_details = {
  readonly body: typeof Schema.String.Type;
  readonly headers: ReadonlyArray<Stripeforwarded_request_header>;
  readonly status: typeof Schema.Number.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripegelato_verification_session_options: Schema.Codec<Stripegelato_verification_session_options> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripegelato_verification_session_options> =>
      Schema.StructWithRest(
        Schema.Struct({
          document: Schema.optionalKey(Stripegelato_session_document_options),
          email: Schema.optionalKey(Stripegelato_session_email_options),
          id_number: Schema.optionalKey(Stripegelato_session_id_number_options),
          matching: Schema.optionalKey(Stripegelato_session_matching_options),
          phone: Schema.optionalKey(Stripegelato_session_phone_options),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripegelato_verification_session_options",
        title: "GelatoVerificationSessionOptions",
        description: "",
      }),
  );
export type Stripegelato_verification_session_options = {
  readonly document?: Stripegelato_session_document_options;
  readonly email?: Stripegelato_session_email_options;
  readonly id_number?: Stripegelato_session_id_number_options;
  readonly matching?: Stripegelato_session_matching_options;
  readonly phone?: Stripegelato_session_phone_options;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripegelato_verified_outputs: Schema.Codec<Stripegelato_verified_outputs> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripegelato_verified_outputs> =>
      Schema.StructWithRest(
        Schema.Struct({
          address: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeaddress]).annotate({
                description: "The user's verified address.",
              }),
              Schema.Null,
            ]),
          ),
          dob: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripegelato_data_verified_outputs_date]).annotate({
                description: "The user\u2019s verified date of birth.",
              }),
              Schema.Null,
            ]),
          ),
          email: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The user's verified email address",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          first_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The user's verified first name.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          id_number: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The user's verified id number.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          id_number_type: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("br_cpf"),
                Schema.Literal("sg_nric"),
                Schema.Literal("us_ssn"),
              ]).annotate({
                description: "The user's verified id number type.",
              }),
              Schema.Null,
            ]),
          ),
          last_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The user's verified last name.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          phone: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The user's verified phone number",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          sex: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("[redacted]"),
                Schema.Literal("female"),
                Schema.Literal("male"),
                Schema.Literal("unknown"),
              ]).annotate({ description: "The user's verified sex." }),
              Schema.Null,
            ]),
          ),
          unparsed_place_of_birth: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The user's verified place of birth as it appears in the document.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          unparsed_sex: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The user's verified sex as it appears in the document.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripegelato_verified_outputs",
        title: "GelatoVerifiedOutputs",
        description: "",
      }),
  );
export type Stripegelato_verified_outputs = {
  readonly address?: Stripeaddress | typeof Schema.Null.Type;
  readonly dob?:
    | Stripegelato_data_verified_outputs_date
    | typeof Schema.Null.Type;
  readonly email?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly first_name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly id_number?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly id_number_type?:
    | ("br_cpf" | "sg_nric" | "us_ssn")
    | typeof Schema.Null.Type;
  readonly last_name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly phone?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly sex?:
    | ("[redacted]" | "female" | "male" | "unknown")
    | typeof Schema.Null.Type;
  readonly unparsed_place_of_birth?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly unparsed_sex?: typeof Schema.String.Type | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepromotion_codes_resource_restrictions: Schema.Codec<Stripepromotion_codes_resource_restrictions> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepromotion_codes_resource_restrictions> =>
      Schema.StructWithRest(
        Schema.Struct({
          currency_options: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Stripepromotion_code_currency_option,
            ).annotate({
              description:
                "Promotion code restrictions defined in each available currency option. Each key must be a three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html) and a [supported currency](https://stripe.com/docs/currencies).",
            }),
          ),
          first_time_transaction: Schema.Boolean.annotate({
            description:
              "A Boolean indicating if the Promotion Code should only be redeemed for Customers without any successful payments or invoices",
          }),
          minimum_amount: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "Minimum amount required to redeem this Promotion Code into a Coupon (e.g., a purchase must be $100 or more to work).",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          minimum_amount_currency: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Three-letter [ISO code](https://stripe.com/docs/currencies) for minimum_amount",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripepromotion_codes_resource_restrictions",
        title: "PromotionCodesResourceRestrictions",
        description: "",
      }),
  );
export type Stripepromotion_codes_resource_restrictions = {
  readonly currency_options?: Readonly<
    Record<typeof Schema.String.Type, Stripepromotion_code_currency_option>
  >;
  readonly first_time_transaction: typeof Schema.Boolean.Type;
  readonly minimum_amount?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly minimum_amount_currency?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeshipping_rate_delivery_estimate: Schema.Codec<Stripeshipping_rate_delivery_estimate> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeshipping_rate_delivery_estimate> =>
      Schema.StructWithRest(
        Schema.Struct({
          maximum: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripeshipping_rate_delivery_estimate_bound,
              ]).annotate({
                description:
                  "The upper bound of the estimated range. If empty, represents no upper bound i.e., infinite.",
              }),
              Schema.Null,
            ]),
          ),
          minimum: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripeshipping_rate_delivery_estimate_bound,
              ]).annotate({
                description:
                  "The lower bound of the estimated range. If empty, represents no lower bound.",
              }),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeshipping_rate_delivery_estimate",
        title: "ShippingRateDeliveryEstimate",
        description: "",
      }),
  );
export type Stripeshipping_rate_delivery_estimate = {
  readonly maximum?:
    | Stripeshipping_rate_delivery_estimate_bound
    | typeof Schema.Null.Type;
  readonly minimum?:
    | Stripeshipping_rate_delivery_estimate_bound
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeshipping_rate_fixed_amount: Schema.Codec<Stripeshipping_rate_fixed_amount> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeshipping_rate_fixed_amount> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount: Schema.Number.annotate({
            description:
              "A non-negative integer in cents representing how much to charge.",
          }).check(Schema.isInt()),
          currency: Schema.String.annotate({
            description:
              "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
            format: "currency",
          }),
          currency_options: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Stripeshipping_rate_currency_option,
            ).annotate({
              description:
                "Shipping rates defined in each available currency option. Each key must be a three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html) and a [supported currency](https://stripe.com/docs/currencies).",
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
        identifier: "Stripeshipping_rate_fixed_amount",
        title: "ShippingRateFixedAmount",
        description: "",
      }),
  );
export type Stripeshipping_rate_fixed_amount = {
  readonly amount: typeof Schema.Number.Type;
  readonly currency: typeof Schema.String.Type;
  readonly currency_options?: Readonly<
    Record<typeof Schema.String.Type, Stripeshipping_rate_currency_option>
  >;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeterminal_configuration_configuration_resource_tipping: Schema.Codec<Stripeterminal_configuration_configuration_resource_tipping> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeterminal_configuration_configuration_resource_tipping> =>
      Schema.StructWithRest(
        Schema.Struct({
          aed: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_currency_specific_config,
          ),
          aud: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_currency_specific_config,
          ),
          cad: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_currency_specific_config,
          ),
          chf: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_currency_specific_config,
          ),
          czk: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_currency_specific_config,
          ),
          dkk: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_currency_specific_config,
          ),
          eur: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_currency_specific_config,
          ),
          gbp: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_currency_specific_config,
          ),
          gip: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_currency_specific_config,
          ),
          hkd: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_currency_specific_config,
          ),
          huf: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_currency_specific_config,
          ),
          jpy: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_currency_specific_config,
          ),
          mxn: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_currency_specific_config,
          ),
          myr: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_currency_specific_config,
          ),
          nok: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_currency_specific_config,
          ),
          nzd: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_currency_specific_config,
          ),
          pln: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_currency_specific_config,
          ),
          ron: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_currency_specific_config,
          ),
          sek: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_currency_specific_config,
          ),
          sgd: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_currency_specific_config,
          ),
          usd: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_currency_specific_config,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier:
          "Stripeterminal_configuration_configuration_resource_tipping",
        title: "TerminalConfigurationConfigurationResourceTipping",
        description: "",
      }),
  );
export type Stripeterminal_configuration_configuration_resource_tipping = {
  readonly aed?: Stripeterminal_configuration_configuration_resource_currency_specific_config;
  readonly aud?: Stripeterminal_configuration_configuration_resource_currency_specific_config;
  readonly cad?: Stripeterminal_configuration_configuration_resource_currency_specific_config;
  readonly chf?: Stripeterminal_configuration_configuration_resource_currency_specific_config;
  readonly czk?: Stripeterminal_configuration_configuration_resource_currency_specific_config;
  readonly dkk?: Stripeterminal_configuration_configuration_resource_currency_specific_config;
  readonly eur?: Stripeterminal_configuration_configuration_resource_currency_specific_config;
  readonly gbp?: Stripeterminal_configuration_configuration_resource_currency_specific_config;
  readonly gip?: Stripeterminal_configuration_configuration_resource_currency_specific_config;
  readonly hkd?: Stripeterminal_configuration_configuration_resource_currency_specific_config;
  readonly huf?: Stripeterminal_configuration_configuration_resource_currency_specific_config;
  readonly jpy?: Stripeterminal_configuration_configuration_resource_currency_specific_config;
  readonly mxn?: Stripeterminal_configuration_configuration_resource_currency_specific_config;
  readonly myr?: Stripeterminal_configuration_configuration_resource_currency_specific_config;
  readonly nok?: Stripeterminal_configuration_configuration_resource_currency_specific_config;
  readonly nzd?: Stripeterminal_configuration_configuration_resource_currency_specific_config;
  readonly pln?: Stripeterminal_configuration_configuration_resource_currency_specific_config;
  readonly ron?: Stripeterminal_configuration_configuration_resource_currency_specific_config;
  readonly sek?: Stripeterminal_configuration_configuration_resource_currency_specific_config;
  readonly sgd?: Stripeterminal_configuration_configuration_resource_currency_specific_config;
  readonly usd?: Stripeterminal_configuration_configuration_resource_currency_specific_config;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeterminal_configuration_configuration_resource_wifi_config: Schema.Codec<Stripeterminal_configuration_configuration_resource_wifi_config> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeterminal_configuration_configuration_resource_wifi_config> =>
      Schema.StructWithRest(
        Schema.Struct({
          enterprise_eap_peap: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_enterprise_peap_wifi,
          ),
          enterprise_eap_tls: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_enterprise_tls_wifi,
          ),
          personal_psk: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_personal_psk_wifi,
          ),
          type: Schema.Union([
            Schema.Literal("enterprise_eap_peap"),
            Schema.Literal("enterprise_eap_tls"),
            Schema.Literal("personal_psk"),
          ]).annotate({
            description:
              "Security type of the WiFi network. The hash with the corresponding name contains the credentials for this security type.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier:
          "Stripeterminal_configuration_configuration_resource_wifi_config",
        title: "TerminalConfigurationConfigurationResourceWifiConfig",
        description: "",
      }),
  );
export type Stripeterminal_configuration_configuration_resource_wifi_config = {
  readonly enterprise_eap_peap?: Stripeterminal_configuration_configuration_resource_enterprise_peap_wifi;
  readonly enterprise_eap_tls?: Stripeterminal_configuration_configuration_resource_enterprise_tls_wifi;
  readonly personal_psk?: Stripeterminal_configuration_configuration_resource_personal_psk_wifi;
  readonly type: "enterprise_eap_peap" | "enterprise_eap_tls" | "personal_psk";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripethree_d_secure_standalone_resource_channel: Schema.Codec<Stripethree_d_secure_standalone_resource_channel> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripethree_d_secure_standalone_resource_channel> =>
      Schema.StructWithRest(
        Schema.Struct({
          browser: Schema.optionalKey(
            Stripethree_d_secure_standalone_resource_browser_details,
          ),
          three_r_i: Schema.optionalKey(
            Stripethree_d_secure_standalone_resource_three_ri_details,
          ),
          type: Schema.Union([
            Schema.Literal("browser"),
            Schema.Literal("three_r_i"),
          ]).annotate({
            description:
              "Type of channel you would prefer to use for this 3DS Authentication. Only browser.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripethree_d_secure_standalone_resource_channel",
        title: "ChannelResource",
        description:
          "Contains details on the channel used (browser, 3RI) for a standalone 3DS Authentication.",
      }),
  );
export type Stripethree_d_secure_standalone_resource_channel = {
  readonly browser?: Stripethree_d_secure_standalone_resource_browser_details;
  readonly three_r_i?: Stripethree_d_secure_standalone_resource_three_ri_details;
  readonly type: "browser" | "three_r_i";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripethree_d_secure_standalone_resource_flow_preference: Schema.Codec<Stripethree_d_secure_standalone_resource_flow_preference> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripethree_d_secure_standalone_resource_flow_preference> =>
      Schema.StructWithRest(
        Schema.Struct({
          challenge: Schema.optionalKey(
            Stripethree_d_secure_standalone_resource_challenge_details,
          ),
          data_share: Schema.optionalKey(
            Stripethree_d_secure_standalone_resource_data_share_details,
          ),
          frictionless: Schema.optionalKey(
            Stripethree_d_secure_standalone_resource_frictionless_details,
          ),
          type: Schema.Union([
            Schema.Literal("challenge"),
            Schema.Literal("data_share"),
            Schema.Literal("frictionless"),
          ]).annotate({
            description:
              "Type of flow you requested for this 3DS Authentication.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripethree_d_secure_standalone_resource_flow_preference",
        title: "FlowPreferenceResource",
        description:
          "Contains details of the flow preference used for a standalone 3DS Authentication.",
      }),
  );
export type Stripethree_d_secure_standalone_resource_flow_preference = {
  readonly challenge?: Stripethree_d_secure_standalone_resource_challenge_details;
  readonly data_share?: Stripethree_d_secure_standalone_resource_data_share_details;
  readonly frictionless?: Stripethree_d_secure_standalone_resource_frictionless_details;
  readonly type: "challenge" | "data_share" | "frictionless";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripetopup_resource_payment_method_options: Schema.Codec<Stripetopup_resource_payment_method_options> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripetopup_resource_payment_method_options> =>
      Schema.StructWithRest(
        Schema.Struct({
          us_bank_account: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripetopup_resource_us_bank_account]).annotate({
                description:
                  "If this top-up is to be used with a `us_bank_account` payment method, this sub-hash contains configuration for it.",
              }),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripetopup_resource_payment_method_options",
        title: "TopupResourcePaymentMethodOptions",
        description: "",
      }),
  );
export type Stripetopup_resource_payment_method_options = {
  readonly us_bank_account?:
    | Stripetopup_resource_us_bank_account
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripecheckout_acss_debit_payment_method_options: Schema.Codec<Stripecheckout_acss_debit_payment_method_options> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripecheckout_acss_debit_payment_method_options> =>
      Schema.StructWithRest(
        Schema.Struct({
          currency: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("cad"),
              Schema.Literal("usd"),
            ]).annotate({
              description:
                "Currency supported by the bank account. Returned when the Session is in `setup` mode.",
            }),
          ),
          mandate_options: Schema.optionalKey(
            Stripecheckout_acss_debit_mandate_options,
          ),
          setup_future_usage: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("none"),
              Schema.Literal("off_session"),
              Schema.Literal("on_session"),
            ]).annotate({
              description:
                "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
            }),
          ),
          target_date: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Controls when Stripe will attempt to debit the funds from the customer's account. The date must be a string in YYYY-MM-DD format. The date must be in the future and between 3 and 15 calendar days from now.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          verification_method: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("automatic"),
              Schema.Literal("instant"),
              Schema.Literal("microdeposits"),
            ]).annotate({
              description:
                "Bank account verification method. The default value is `automatic`.",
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
        identifier: "Stripecheckout_acss_debit_payment_method_options",
        title: "CheckoutAcssDebitPaymentMethodOptions",
        description: "",
      }),
  );
export type Stripecheckout_acss_debit_payment_method_options = {
  readonly currency?: "cad" | "usd";
  readonly mandate_options?: Stripecheckout_acss_debit_mandate_options;
  readonly setup_future_usage?: "none" | "off_session" | "on_session";
  readonly target_date?: typeof Schema.String.Type;
  readonly verification_method?: "automatic" | "instant" | "microdeposits";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripecheckout_bacs_debit_payment_method_options: Schema.Codec<Stripecheckout_bacs_debit_payment_method_options> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripecheckout_bacs_debit_payment_method_options> =>
      Schema.StructWithRest(
        Schema.Struct({
          mandate_options: Schema.optionalKey(
            Stripecheckout_payment_method_options_mandate_options_bacs_debit,
          ),
          setup_future_usage: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("none"),
              Schema.Literal("off_session"),
              Schema.Literal("on_session"),
            ]).annotate({
              description:
                "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
            }),
          ),
          target_date: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Controls when Stripe will attempt to debit the funds from the customer's account. The date must be a string in YYYY-MM-DD format. The date must be in the future and between 3 and 15 calendar days from now.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripecheckout_bacs_debit_payment_method_options",
        title: "CheckoutBacsDebitPaymentMethodOptions",
        description: "",
      }),
  );
export type Stripecheckout_bacs_debit_payment_method_options = {
  readonly mandate_options?: Stripecheckout_payment_method_options_mandate_options_bacs_debit;
  readonly setup_future_usage?: "none" | "off_session" | "on_session";
  readonly target_date?: typeof Schema.String.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripecheckout_card_payment_method_options: Schema.Codec<Stripecheckout_card_payment_method_options> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripecheckout_card_payment_method_options> =>
      Schema.StructWithRest(
        Schema.Struct({
          capture_method: Schema.optionalKey(
            Schema.Literal("manual").annotate({
              description:
                "Controls when the funds will be captured from the customer's account.",
            }),
          ),
          installments: Schema.optionalKey(
            Stripecheckout_card_installments_options,
          ),
          request_extended_authorization: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("if_available"),
              Schema.Literal("never"),
            ]).annotate({
              description:
                "Request ability to [capture beyond the standard authorization validity window](/payments/extended-authorization) for this CheckoutSession.",
            }),
          ),
          request_incremental_authorization: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("if_available"),
              Schema.Literal("never"),
            ]).annotate({
              description:
                "Request ability to [increment the authorization](/payments/incremental-authorization) for this CheckoutSession.",
            }),
          ),
          request_multicapture: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("if_available"),
              Schema.Literal("never"),
            ]).annotate({
              description:
                "Request ability to make [multiple captures](/payments/multicapture) for this CheckoutSession.",
            }),
          ),
          request_overcapture: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("if_available"),
              Schema.Literal("never"),
            ]).annotate({
              description:
                "Request ability to [overcapture](/payments/overcapture) for this CheckoutSession.",
            }),
          ),
          request_three_d_secure: Schema.Union([
            Schema.Literal("any"),
            Schema.Literal("automatic"),
            Schema.Literal("challenge"),
          ]).annotate({
            description:
              "We strongly recommend that you rely on our SCA Engine to automatically prompt your customers for authentication based on risk level and [other requirements](https://docs.stripe.com/strong-customer-authentication). However, if you wish to request 3D Secure based on logic from your own fraud engine, provide this option. If not provided, this value defaults to `automatic`. Read our guide on [manually requesting 3D Secure](https://docs.stripe.com/payments/3d-secure/authentication-flow#manual-three-ds) for more information on how this configuration interacts with Radar and our SCA Engine.",
          }),
          restrictions: Schema.optionalKey(
            Stripepayment_pages_private_card_payment_method_options_resource_restrictions,
          ),
          setup_future_usage: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("none"),
              Schema.Literal("off_session"),
              Schema.Literal("on_session"),
            ]).annotate({
              description:
                "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
            }),
          ),
          statement_descriptor_suffix_kana: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Provides information about a card payment that customers see on their statements. Concatenated with the Kana prefix (shortened Kana descriptor) or Kana statement descriptor that\u2019s set on the account to form the complete statement descriptor. Maximum 22 characters. On card statements, the *concatenation* of both prefix and suffix (including separators) will appear truncated to 22 characters.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          statement_descriptor_suffix_kanji: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Provides information about a card payment that customers see on their statements. Concatenated with the Kanji prefix (shortened Kanji descriptor) or Kanji statement descriptor that\u2019s set on the account to form the complete statement descriptor. Maximum 17 characters. On card statements, the *concatenation* of both prefix and suffix (including separators) will appear truncated to 17 characters.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripecheckout_card_payment_method_options",
        title: "CheckoutCardPaymentMethodOptions",
        description: "",
      }),
  );
export type Stripecheckout_card_payment_method_options = {
  readonly capture_method?: "manual";
  readonly installments?: Stripecheckout_card_installments_options;
  readonly request_extended_authorization?: "if_available" | "never";
  readonly request_incremental_authorization?: "if_available" | "never";
  readonly request_multicapture?: "if_available" | "never";
  readonly request_overcapture?: "if_available" | "never";
  readonly request_three_d_secure: "any" | "automatic" | "challenge";
  readonly restrictions?: Stripepayment_pages_private_card_payment_method_options_resource_restrictions;
  readonly setup_future_usage?: "none" | "off_session" | "on_session";
  readonly statement_descriptor_suffix_kana?: typeof Schema.String.Type;
  readonly statement_descriptor_suffix_kanji?: typeof Schema.String.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripecheckout_payto_payment_method_options: Schema.Codec<Stripecheckout_payto_payment_method_options> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripecheckout_payto_payment_method_options> =>
      Schema.StructWithRest(
        Schema.Struct({
          mandate_options: Schema.optionalKey(Stripemandate_options_payto),
          setup_future_usage: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("none"),
              Schema.Literal("off_session"),
            ]).annotate({
              description:
                "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
        identifier: "Stripecheckout_payto_payment_method_options",
        title: "CheckoutPaytoPaymentMethodOptions",
        description: "",
      }),
  );
export type Stripecheckout_payto_payment_method_options = {
  readonly mandate_options?: Stripemandate_options_payto;
  readonly setup_future_usage?: "none" | "off_session";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripecheckout_pix_payment_method_options: Schema.Codec<Stripecheckout_pix_payment_method_options> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripecheckout_pix_payment_method_options> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount_includes_iof: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("always"),
              Schema.Literal("never"),
            ]).annotate({
              description: "Determines if the amount includes the IOF tax.",
            }),
          ),
          expires_after_seconds: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "The number of seconds after which Pix payment will expire.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          mandate_options: Schema.optionalKey(
            Stripepayment_method_options_mandate_options_pix,
          ),
          setup_future_usage: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("none"),
              Schema.Literal("off_session"),
            ]).annotate({
              description:
                "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
        identifier: "Stripecheckout_pix_payment_method_options",
        title: "CheckoutPixPaymentMethodOptions",
        description: "",
      }),
  );
export type Stripecheckout_pix_payment_method_options = {
  readonly amount_includes_iof?: "always" | "never";
  readonly expires_after_seconds?:
    | typeof Schema.Number.Type
    | typeof Schema.Null.Type;
  readonly mandate_options?: Stripepayment_method_options_mandate_options_pix;
  readonly setup_future_usage?: "none" | "off_session";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripecheckout_sepa_debit_payment_method_options: Schema.Codec<Stripecheckout_sepa_debit_payment_method_options> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripecheckout_sepa_debit_payment_method_options> =>
      Schema.StructWithRest(
        Schema.Struct({
          mandate_options: Schema.optionalKey(
            Stripecheckout_payment_method_options_mandate_options_sepa_debit,
          ),
          setup_future_usage: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("none"),
              Schema.Literal("off_session"),
              Schema.Literal("on_session"),
            ]).annotate({
              description:
                "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
            }),
          ),
          target_date: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Controls when Stripe will attempt to debit the funds from the customer's account. The date must be a string in YYYY-MM-DD format. The date must be in the future and between 3 and 15 calendar days from now.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripecheckout_sepa_debit_payment_method_options",
        title: "CheckoutSepaDebitPaymentMethodOptions",
        description: "",
      }),
  );
export type Stripecheckout_sepa_debit_payment_method_options = {
  readonly mandate_options?: Stripecheckout_payment_method_options_mandate_options_sepa_debit;
  readonly setup_future_usage?: "none" | "off_session" | "on_session";
  readonly target_date?: typeof Schema.String.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripecheckout_upi_payment_method_options: Schema.Codec<Stripecheckout_upi_payment_method_options> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripecheckout_upi_payment_method_options> =>
      Schema.StructWithRest(
        Schema.Struct({
          mandate_options: Schema.optionalKey(Stripemandate_options_upi),
          setup_future_usage: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("none"),
              Schema.Literal("off_session"),
              Schema.Literal("on_session"),
            ]).annotate({
              description:
                "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
        identifier: "Stripecheckout_upi_payment_method_options",
        title: "CheckoutUPIPaymentMethodOptions",
        description: "",
      }),
  );
export type Stripecheckout_upi_payment_method_options = {
  readonly mandate_options?: Stripemandate_options_upi;
  readonly setup_future_usage?: "none" | "off_session" | "on_session";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripefinancial_connections_account_ownership: Schema.Codec<Stripefinancial_connections_account_ownership> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripefinancial_connections_account_ownership> =>
      Schema.StructWithRest(
        Schema.Struct({
          created: Schema.Number.annotate({
            description:
              "Time at which the object was created. Measured in seconds since the Unix epoch.",
            format: "unix-time",
          }).check(Schema.isInt()),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          object: Schema.Literal(
            "financial_connections.account_ownership",
          ).annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          owners: Schema.StructWithRest(
            Schema.Struct({
              data: Schema.Array(
                Stripefinancial_connections_account_owner,
              ).annotate({ description: "Details about each object." }),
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
            title: "BankConnectionsResourceOwnerList",
            description: "A paginated list of owners for this account.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripefinancial_connections.account_ownership",
        title: "Account Ownership",
        description:
          "Describes a snapshot of the owners of an account at a particular point in time.",
      }),
  );
export type Stripefinancial_connections_account_ownership = {
  readonly created: typeof Schema.Number.Type;
  readonly id: typeof Schema.String.Type;
  readonly object: "financial_connections.account_ownership";
  readonly owners: {
    readonly data: ReadonlyArray<Stripefinancial_connections_account_owner>;
    readonly has_more: typeof Schema.Boolean.Type;
    readonly object: "list";
    readonly url: typeof Schema.String.Type;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripegelato_document_report: Schema.Codec<Stripegelato_document_report> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripegelato_document_report> =>
      Schema.StructWithRest(
        Schema.Struct({
          address: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeaddress]).annotate({
                description: "Address as it appears in the document.",
              }),
              Schema.Null,
            ]),
          ),
          dob: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripegelato_data_document_report_date_of_birth,
              ]).annotate({
                description: "Date of birth as it appears in the document.",
              }),
              Schema.Null,
            ]),
          ),
          error: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripegelato_document_report_error]).annotate({
                description:
                  "Details on the verification error. Present when status is `unverified`.",
              }),
              Schema.Null,
            ]),
          ),
          expiration_date: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripegelato_data_document_report_expiration_date,
              ]).annotate({ description: "Expiration date of the document." }),
              Schema.Null,
            ]),
          ),
          files: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ).annotate({
                description:
                  "Array of [File](https://docs.stripe.com/api/files) ids containing images for this document.",
              }),
              Schema.Null,
            ]),
          ),
          first_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "First name as it appears in the document.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          issued_date: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripegelato_data_document_report_issued_date,
              ]).annotate({ description: "Issued date of the document." }),
              Schema.Null,
            ]),
          ),
          issuing_country: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "Issuing country of the document.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          last_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "Last name as it appears in the document.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          number: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "Document ID number.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          sex: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("[redacted]"),
                Schema.Literal("female"),
                Schema.Literal("male"),
                Schema.Literal("unknown"),
              ]).annotate({
                description: "Sex of the person in the document.",
              }),
              Schema.Null,
            ]),
          ),
          status: Schema.Union([
            Schema.Literal("unverified"),
            Schema.Literal("verified"),
          ]).annotate({ description: "Status of this `document` check." }),
          type: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("driving_license"),
                Schema.Literal("id_card"),
                Schema.Literal("passport"),
              ]).annotate({ description: "Type of the document." }),
              Schema.Null,
            ]),
          ),
          unparsed_place_of_birth: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "Place of birth as it appears in the document.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          unparsed_sex: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "Sex as it appears in the document.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripegelato_document_report",
        title: "DocumentCheckResult",
        description: "Result from a document check",
      }),
  );
export type Stripegelato_document_report = {
  readonly address?: Stripeaddress | typeof Schema.Null.Type;
  readonly dob?:
    | Stripegelato_data_document_report_date_of_birth
    | typeof Schema.Null.Type;
  readonly error?: Stripegelato_document_report_error | typeof Schema.Null.Type;
  readonly expiration_date?:
    | Stripegelato_data_document_report_expiration_date
    | typeof Schema.Null.Type;
  readonly files?:
    | ReadonlyArray<typeof Schema.String.Type>
    | typeof Schema.Null.Type;
  readonly first_name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly issued_date?:
    | Stripegelato_data_document_report_issued_date
    | typeof Schema.Null.Type;
  readonly issuing_country?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly last_name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly number?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly sex?:
    | ("[redacted]" | "female" | "male" | "unknown")
    | typeof Schema.Null.Type;
  readonly status: "unverified" | "verified";
  readonly type?:
    | ("driving_license" | "id_card" | "passport")
    | typeof Schema.Null.Type;
  readonly unparsed_place_of_birth?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly unparsed_sex?: typeof Schema.String.Type | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripegelato_email_report: Schema.Codec<Stripegelato_email_report> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripegelato_email_report> =>
      Schema.StructWithRest(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "Email to be verified.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          error: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripegelato_email_report_error]).annotate({
                description:
                  "Details on the verification error. Present when status is `unverified`.",
              }),
              Schema.Null,
            ]),
          ),
          status: Schema.Union([
            Schema.Literal("unverified"),
            Schema.Literal("verified"),
          ]).annotate({ description: "Status of this `email` check." }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripegelato_email_report",
        title: "EmailCheckResult",
        description: "Result from a email check",
      }),
  );
export type Stripegelato_email_report = {
  readonly email?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly error?: Stripegelato_email_report_error | typeof Schema.Null.Type;
  readonly status: "unverified" | "verified";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripegelato_id_number_report: Schema.Codec<Stripegelato_id_number_report> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripegelato_id_number_report> =>
      Schema.StructWithRest(
        Schema.Struct({
          dob: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripegelato_data_id_number_report_date]).annotate({
                description: "Date of birth.",
              }),
              Schema.Null,
            ]),
          ),
          error: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripegelato_id_number_report_error]).annotate({
                description:
                  "Details on the verification error. Present when status is `unverified`.",
              }),
              Schema.Null,
            ]),
          ),
          first_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "First name." }).check(
                Schema.isMaxCodePoints(5000),
              ),
              Schema.Null,
            ]),
          ),
          id_number: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "ID number. When `id_number_type` is `us_ssn`, only the last 4 digits are present.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          id_number_type: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("br_cpf"),
                Schema.Literal("sg_nric"),
                Schema.Literal("us_ssn"),
              ]).annotate({ description: "Type of ID number." }),
              Schema.Null,
            ]),
          ),
          last_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Last name." }).check(
                Schema.isMaxCodePoints(5000),
              ),
              Schema.Null,
            ]),
          ),
          status: Schema.Union([
            Schema.Literal("unverified"),
            Schema.Literal("verified"),
          ]).annotate({ description: "Status of this `id_number` check." }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripegelato_id_number_report",
        title: "IdNumberCheckResult",
        description: "Result from an id_number check",
      }),
  );
export type Stripegelato_id_number_report = {
  readonly dob?:
    | Stripegelato_data_id_number_report_date
    | typeof Schema.Null.Type;
  readonly error?:
    | Stripegelato_id_number_report_error
    | typeof Schema.Null.Type;
  readonly first_name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly id_number?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly id_number_type?:
    | ("br_cpf" | "sg_nric" | "us_ssn")
    | typeof Schema.Null.Type;
  readonly last_name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly status: "unverified" | "verified";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripegelato_verification_report_options: Schema.Codec<Stripegelato_verification_report_options> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripegelato_verification_report_options> =>
      Schema.StructWithRest(
        Schema.Struct({
          document: Schema.optionalKey(Stripegelato_report_document_options),
          id_number: Schema.optionalKey(Stripegelato_report_id_number_options),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripegelato_verification_report_options",
        title: "GelatoVerificationReportOptions",
        description: "",
      }),
  );
export type Stripegelato_verification_report_options = {
  readonly document?: Stripegelato_report_document_options;
  readonly id_number?: Stripegelato_report_id_number_options;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripegelato_phone_report: Schema.Codec<Stripegelato_phone_report> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripegelato_phone_report> =>
      Schema.StructWithRest(
        Schema.Struct({
          error: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripegelato_phone_report_error]).annotate({
                description:
                  "Details on the verification error. Present when status is `unverified`.",
              }),
              Schema.Null,
            ]),
          ),
          phone: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "Phone to be verified.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          status: Schema.Union([
            Schema.Literal("unverified"),
            Schema.Literal("verified"),
          ]).annotate({ description: "Status of this `phone` check." }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripegelato_phone_report",
        title: "PhoneCheckResult",
        description: "Result from a phone check",
      }),
  );
export type Stripegelato_phone_report = {
  readonly error?: Stripegelato_phone_report_error | typeof Schema.Null.Type;
  readonly phone?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly status: "unverified" | "verified";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripegelato_selfie_report: Schema.Codec<Stripegelato_selfie_report> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripegelato_selfie_report> =>
      Schema.StructWithRest(
        Schema.Struct({
          document: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "ID of the [File](https://docs.stripe.com/api/files) holding the image of the identity document used in this check.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          error: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripegelato_selfie_report_error]).annotate({
                description:
                  "Details on the verification error. Present when status is `unverified`.",
              }),
              Schema.Null,
            ]),
          ),
          selfie: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "ID of the [File](https://docs.stripe.com/api/files) holding the image of the selfie used in this check.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          status: Schema.Union([
            Schema.Literal("unverified"),
            Schema.Literal("verified"),
          ]).annotate({ description: "Status of this `selfie` check." }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripegelato_selfie_report",
        title: "SelfieCheckResult",
        description: "Result from a selfie check",
      }),
  );
export type Stripegelato_selfie_report = {
  readonly document?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly error?: Stripegelato_selfie_report_error | typeof Schema.Null.Type;
  readonly selfie?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly status: "unverified" | "verified";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeterminal_reader_reader_resource_print_content: Schema.Codec<Stripeterminal_reader_reader_resource_print_content> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeterminal_reader_reader_resource_print_content> =>
      Schema.StructWithRest(
        Schema.Struct({
          image: Schema.optionalKey(
            Stripeterminal_reader_reader_resource_file_metadata,
          ),
          type: Schema.Literal("image").annotate({
            description:
              "The type of content to print. Currently supports `image`.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeterminal_reader_reader_resource_print_content",
        title: "PrintContent",
        description: "Represents a reader action to print content",
      }),
  );
export type Stripeterminal_reader_reader_resource_print_content = {
  readonly image?: Stripeterminal_reader_reader_resource_file_metadata;
  readonly type: "image";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripethree_d_secure_standalone_resource_installment: Schema.Codec<Stripethree_d_secure_standalone_resource_installment> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripethree_d_secure_standalone_resource_installment> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                "A non-negative integer representing the amount in the [smallest currency unit](/currencies#zero-decimal).",
            }).check(Schema.isInt()),
          ),
          expiry: Stripethree_d_secure_standalone_resource_expiry,
          interval: Schema.Literal("day").annotate({
            description: "The unit of time for `interval_count`.",
          }),
          interval_count: Schema.Number.annotate({
            description:
              "The minimum number of time intervals between authorizations.",
          }).check(Schema.isInt()),
          number: Schema.Number.annotate({
            description: "The maximum number of installments.",
          }).check(Schema.isInt()),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripethree_d_secure_standalone_resource_installment",
        title: "Installment Detail",
        description: "Details about installment payments",
      }),
  );
export type Stripethree_d_secure_standalone_resource_installment = {
  readonly amount?: typeof Schema.Number.Type;
  readonly expiry: Stripethree_d_secure_standalone_resource_expiry;
  readonly interval: "day";
  readonly interval_count: typeof Schema.Number.Type;
  readonly number: typeof Schema.Number.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripethree_d_secure_standalone_resource_recurring: Schema.Codec<Stripethree_d_secure_standalone_resource_recurring> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripethree_d_secure_standalone_resource_recurring> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                "A non-negative integer representing the amount in the [smallest currency unit](/currencies#zero-decimal).",
            }).check(Schema.isInt()),
          ),
          expiry: Stripethree_d_secure_standalone_resource_expiry,
          interval: Schema.Literal("day").annotate({
            description: "The unit of time for `interval_count`.",
          }),
          interval_count: Schema.Number.annotate({
            description:
              "The minimum number of time intervals between authorizations.",
          }).check(Schema.isInt()),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripethree_d_secure_standalone_resource_recurring",
        title: "Recurring Detail",
        description: "Details about recurring payments",
      }),
  );
export type Stripethree_d_secure_standalone_resource_recurring = {
  readonly amount?: typeof Schema.Number.Type;
  readonly expiry: Stripethree_d_secure_standalone_resource_expiry;
  readonly interval: "day";
  readonly interval_count: typeof Schema.Number.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripethree_d_secure_standalone_resource_network_details: Schema.Codec<Stripethree_d_secure_standalone_resource_network_details> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripethree_d_secure_standalone_resource_network_details> =>
      Schema.StructWithRest(
        Schema.Struct({
          cartes_bancaires: Schema.optionalKey(
            Stripethree_d_secure_standalone_resource_cartes_bancaires,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripethree_d_secure_standalone_resource_network_details",
        title: "NetworkDetailsResource",
        description: "Contains details specific to the individual network.",
      }),
  );
export type Stripethree_d_secure_standalone_resource_network_details = {
  readonly cartes_bancaires?: Stripethree_d_secure_standalone_resource_cartes_bancaires;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeamazon_pay_underlying_payment_method_funding_details: Schema.Codec<Stripeamazon_pay_underlying_payment_method_funding_details> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeamazon_pay_underlying_payment_method_funding_details> =>
      Schema.StructWithRest(
        Schema.Struct({
          card: Schema.optionalKey(
            Stripepayment_method_details_passthrough_card,
          ),
          type: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("card").annotate({
                description: "funding type of the underlying payment method.",
              }),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier:
          "Stripeamazon_pay_underlying_payment_method_funding_details",
        title: "amazon_pay_underlying_payment_method_funding_details",
        description: "",
      }),
  );
export type Stripeamazon_pay_underlying_payment_method_funding_details = {
  readonly card?: Stripepayment_method_details_passthrough_card;
  readonly type?: "card" | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Striperevolut_pay_underlying_payment_method_funding_details: Schema.Codec<Striperevolut_pay_underlying_payment_method_funding_details> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Striperevolut_pay_underlying_payment_method_funding_details> =>
      Schema.StructWithRest(
        Schema.Struct({
          card: Schema.optionalKey(
            Stripepayment_method_details_passthrough_card,
          ),
          type: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("card").annotate({
                description: "funding type of the underlying payment method.",
              }),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier:
          "Striperevolut_pay_underlying_payment_method_funding_details",
        title: "revolut_pay_underlying_payment_method_funding_details",
        description: "",
      }),
  );
export type Striperevolut_pay_underlying_payment_method_funding_details = {
  readonly card?: Stripepayment_method_details_passthrough_card;
  readonly type?: "card" | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeklarna_payer_details: Schema.Codec<Stripeklarna_payer_details> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeklarna_payer_details> =>
      Schema.StructWithRest(
        Schema.Struct({
          address: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeklarna_address]).annotate({
                description: "The payer's address",
              }),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeklarna_payer_details",
        title: "klarna_payer_details",
        description: "",
      }),
  );
export type Stripeklarna_payer_details = {
  readonly address?: Stripeklarna_address | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripecheckout_customer_balance_bank_transfer_payment_method_options: Schema.Codec<Stripecheckout_customer_balance_bank_transfer_payment_method_options> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripecheckout_customer_balance_bank_transfer_payment_method_options> =>
      Schema.StructWithRest(
        Schema.Struct({
          eu_bank_transfer: Schema.optionalKey(
            Stripepayment_method_options_customer_balance_eu_bank_account,
          ),
          requested_address_types: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.Literal("aba"),
                Schema.Literal("iban"),
                Schema.Literal("sepa"),
                Schema.Literal("sort_code"),
                Schema.Literal("spei"),
                Schema.Literal("swift"),
                Schema.Literal("zengin"),
              ]),
            ).annotate({
              description:
                "List of address types that should be returned in the financial_addresses response. If not specified, all valid types will be returned.\n\nPermitted values include: `sort_code`, `zengin`, `iban`, or `spei`.",
            }),
          ),
          type: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("eu_bank_transfer"),
                Schema.Literal("gb_bank_transfer"),
                Schema.Literal("jp_bank_transfer"),
                Schema.Literal("mx_bank_transfer"),
                Schema.Literal("us_bank_transfer"),
              ]).annotate({
                description:
                  "The bank transfer type that this PaymentIntent is allowed to use for funding Permitted values include: `eu_bank_transfer`, `gb_bank_transfer`, `jp_bank_transfer`, `mx_bank_transfer`, or `us_bank_transfer`.",
              }),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier:
          "Stripecheckout_customer_balance_bank_transfer_payment_method_options",
        title: "CheckoutCustomerBalanceBankTransferPaymentMethodOptions",
        description: "",
      }),
  );
export type Stripecheckout_customer_balance_bank_transfer_payment_method_options =
  {
    readonly eu_bank_transfer?: Stripepayment_method_options_customer_balance_eu_bank_account;
    readonly requested_address_types?: ReadonlyArray<
      "aba" | "iban" | "sepa" | "sort_code" | "spei" | "swift" | "zengin"
    >;
    readonly type?:
      | (
          | "eu_bank_transfer"
          | "gb_bank_transfer"
          | "jp_bank_transfer"
          | "mx_bank_transfer"
          | "us_bank_transfer"
        )
      | typeof Schema.Null.Type;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripecheckout_financial_connections_payment_method_options: Schema.Codec<Stripecheckout_financial_connections_payment_method_options> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripecheckout_financial_connections_payment_method_options> =>
      Schema.StructWithRest(
        Schema.Struct({
          filters: Schema.optionalKey(
            Stripecheckout_financial_connections_payment_method_options_filters,
          ),
          permissions: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.Literal("balances"),
                Schema.Literal("ownership"),
                Schema.Literal("payment_method"),
                Schema.Literal("transactions"),
              ]),
            ).annotate({
              description:
                "The list of permissions to request. The `payment_method` permission must be included.",
            }),
          ),
          prefetch: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.Union([
                  Schema.Literal("balances"),
                  Schema.Literal("ownership"),
                  Schema.Literal("transactions"),
                ]),
              ).annotate({
                description:
                  "Data features requested to be retrieved upon account creation.",
              }),
              Schema.Null,
            ]),
          ),
          return_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "For webview integrations only. Upon completing OAuth login in the native browser, the user will be redirected to this URL to return to your app.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier:
          "Stripecheckout_financial_connections_payment_method_options",
        title: "CheckoutFinancialConnectionsPaymentMethodOptions",
        description: "",
      }),
  );
export type Stripecheckout_financial_connections_payment_method_options = {
  readonly filters?: Stripecheckout_financial_connections_payment_method_options_filters;
  readonly permissions?: ReadonlyArray<
    "balances" | "ownership" | "payment_method" | "transactions"
  >;
  readonly prefetch?:
    | ReadonlyArray<"balances" | "ownership" | "transactions">
    | typeof Schema.Null.Type;
  readonly return_url?: typeof Schema.String.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripelinked_account_options_common: Schema.Codec<Stripelinked_account_options_common> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripelinked_account_options_common> =>
      Schema.StructWithRest(
        Schema.Struct({
          filters: Schema.optionalKey(
            Stripepayment_flows_private_payment_methods_financial_connections_common_linked_account_options_filters,
          ),
          permissions: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.Literal("balances"),
                Schema.Literal("ownership"),
                Schema.Literal("payment_method"),
                Schema.Literal("transactions"),
              ]),
            ).annotate({
              description:
                "The list of permissions to request. The `payment_method` permission must be included.",
            }),
          ),
          prefetch: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.Union([
                  Schema.Literal("balances"),
                  Schema.Literal("ownership"),
                  Schema.Literal("transactions"),
                ]),
              ).annotate({
                description:
                  "Data features requested to be retrieved upon account creation.",
              }),
              Schema.Null,
            ]),
          ),
          return_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "For webview integrations only. Upon completing OAuth login in the native browser, the user will be redirected to this URL to return to your app.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripelinked_account_options_common",
        title: "linked_account_options_common",
        description: "",
      }),
  );
export type Stripelinked_account_options_common = {
  readonly filters?: Stripepayment_flows_private_payment_methods_financial_connections_common_linked_account_options_filters;
  readonly permissions?: ReadonlyArray<
    "balances" | "ownership" | "payment_method" | "transactions"
  >;
  readonly prefetch?:
    | ReadonlyArray<"balances" | "ownership" | "transactions">
    | typeof Schema.Null.Type;
  readonly return_url?: typeof Schema.String.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeterminal_reader_reader_resource_collect_config: Schema.Codec<Stripeterminal_reader_reader_resource_collect_config> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeterminal_reader_reader_resource_collect_config> =>
      Schema.StructWithRest(
        Schema.Struct({
          enable_customer_cancellation: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Enable customer-initiated cancellation when processing this payment.",
            }),
          ),
          skip_tipping: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Override showing a tipping selection screen on this transaction.",
            }),
          ),
          tipping: Schema.optionalKey(
            Stripeterminal_reader_reader_resource_tipping_config,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeterminal_reader_reader_resource_collect_config",
        title: "CollectConfig",
        description:
          "Represents a per-transaction override of a reader configuration",
      }),
  );
export type Stripeterminal_reader_reader_resource_collect_config = {
  readonly enable_customer_cancellation?: typeof Schema.Boolean.Type;
  readonly skip_tipping?: typeof Schema.Boolean.Type;
  readonly tipping?: Stripeterminal_reader_reader_resource_tipping_config;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeterminal_reader_reader_resource_process_config: Schema.Codec<Stripeterminal_reader_reader_resource_process_config> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeterminal_reader_reader_resource_process_config> =>
      Schema.StructWithRest(
        Schema.Struct({
          enable_customer_cancellation: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Enable customer-initiated cancellation when processing this payment.",
            }),
          ),
          return_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "If the customer doesn't abandon authenticating the payment, they're redirected to this URL after completion.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          skip_tipping: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Override showing a tipping selection screen on this transaction.",
            }),
          ),
          tipping: Schema.optionalKey(
            Stripeterminal_reader_reader_resource_tipping_config,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeterminal_reader_reader_resource_process_config",
        title: "ProcessConfig",
        description:
          "Represents a per-transaction override of a reader configuration",
      }),
  );
export type Stripeterminal_reader_reader_resource_process_config = {
  readonly enable_customer_cancellation?: typeof Schema.Boolean.Type;
  readonly return_url?: typeof Schema.String.Type;
  readonly skip_tipping?: typeof Schema.Boolean.Type;
  readonly tipping?: Stripeterminal_reader_reader_resource_tipping_config;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeterminal_reader_reader_resource_cart: Schema.Codec<Stripeterminal_reader_reader_resource_cart> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeterminal_reader_reader_resource_cart> =>
      Schema.StructWithRest(
        Schema.Struct({
          currency: Schema.String.annotate({
            description:
              "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
            format: "currency",
          }),
          line_items: Schema.Array(
            Stripeterminal_reader_reader_resource_line_item,
          ).annotate({ description: "List of line items in the cart." }),
          tax: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "Tax amount for the entire cart. A positive integer in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          total: Schema.Number.annotate({
            description:
              "Total amount for the entire cart, including tax. A positive integer in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).",
          }).check(Schema.isInt()),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeterminal_reader_reader_resource_cart",
        title: "CartItem",
        description: "Represents a cart to be displayed on the reader",
      }),
  );
export type Stripeterminal_reader_reader_resource_cart = {
  readonly currency: typeof Schema.String.Type;
  readonly line_items: ReadonlyArray<Stripeterminal_reader_reader_resource_line_item>;
  readonly tax?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly total: typeof Schema.Number.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeterminal_reader_reader_resource_selection: Schema.Codec<Stripeterminal_reader_reader_resource_selection> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeterminal_reader_reader_resource_selection> =>
      Schema.StructWithRest(
        Schema.Struct({
          choices: Schema.Array(
            Stripeterminal_reader_reader_resource_choice,
          ).annotate({
            description: "List of possible choices to be selected",
          }),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The id of the selected choice",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          text: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The text of the selected choice",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeterminal_reader_reader_resource_selection",
        title: "Selection",
        description:
          "Information about a selection being collected using a reader",
      }),
  );
export type Stripeterminal_reader_reader_resource_selection = {
  readonly choices: ReadonlyArray<Stripeterminal_reader_reader_resource_choice>;
  readonly id?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly text?: typeof Schema.String.Type | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripereporting_report_run: Schema.Codec<Stripereporting_report_run> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripereporting_report_run> =>
      Schema.StructWithRest(
        Schema.Struct({
          created: Schema.Number.annotate({
            description:
              "Time at which the object was created. Measured in seconds since the Unix epoch.",
            format: "unix-time",
          }).check(Schema.isInt()),
          error: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "If something should go wrong during the run, a message about the failure (populated when\n `status=failed`).",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          livemode: Schema.Boolean.annotate({
            description:
              "`true` if the report is run on live mode data and `false` if it is run on test mode data.",
          }),
          object: Schema.Literal("reporting.report_run").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          parameters:
            Stripefinancial_reporting_finance_report_run_run_parameters,
          report_type: Schema.String.annotate({
            description:
              'The ID of the [report type](https://docs.stripe.com/reports/report-types) to run, such as `"balance.summary.1"`.',
          }).check(Schema.isMaxCodePoints(5000)),
          result: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripefile]).annotate({
                description:
                  "The file object representing the result of the report run (populated when\n `status=succeeded`).",
              }),
              Schema.Null,
            ]),
          ),
          status: Schema.String.annotate({
            description:
              "Status of this report run. This will be `pending` when the run is initially created.\n When the run finishes, this will be set to `succeeded` and the `result` field will be populated.\n Rarely, we may encounter an error, at which point this will be set to `failed` and the `error` field will be populated.",
          }).check(Schema.isMaxCodePoints(5000)),
          succeeded_at: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "Timestamp at which this run successfully finished (populated when\n `status=succeeded`). Measured in seconds since the Unix epoch.",
                format: "unix-time",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripereporting.report_run",
        title: "Report Run",
        description:
          "The Report Run object represents an instance of a report type generated with\nspecific run parameters. Once the object is created, Stripe begins processing the report.\nWhen the report has finished running, it will give you a reference to a file\nwhere you can retrieve your results. For an overview, see\n[API Access to Reports](https://docs.stripe.com/reporting/statements/api).\n\nNote that certain report types can only be run based on your live-mode data (not test-mode\ndata), and will error when queried without a [live-mode API key](https://docs.stripe.com/keys#test-live-modes).",
      }),
  );
export type Stripereporting_report_run = {
  readonly created: typeof Schema.Number.Type;
  readonly error?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly id: typeof Schema.String.Type;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly object: "reporting.report_run";
  readonly parameters: Stripefinancial_reporting_finance_report_run_run_parameters;
  readonly report_type: typeof Schema.String.Type;
  readonly result?: Stripefile | typeof Schema.Null.Type;
  readonly status: typeof Schema.String.Type;
  readonly succeeded_at?: typeof Schema.Number.Type | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeterminal_configuration_configuration_resource_device_type_specific_config: Schema.Codec<Stripeterminal_configuration_configuration_resource_device_type_specific_config> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeterminal_configuration_configuration_resource_device_type_specific_config> =>
      Schema.StructWithRest(
        Schema.Struct({
          splashscreen: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isMaxCodePoints(5000)),
              Stripefile,
            ]).annotate({
              description:
                "A File ID representing an image to display on the reader",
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
        identifier:
          "Stripeterminal_configuration_configuration_resource_device_type_specific_config",
        title:
          "TerminalConfigurationConfigurationResourceDeviceTypeSpecificConfig",
        description: "",
      }),
  );
export type Stripeterminal_configuration_configuration_resource_device_type_specific_config =
  {
    readonly splashscreen?: typeof Schema.String.Type | Stripefile;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripelegal_entity_person_verification_document: Schema.Codec<Stripelegal_entity_person_verification_document> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripelegal_entity_person_verification_document> =>
      Schema.StructWithRest(
        Schema.Struct({
          back: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripefile,
              ]).annotate({
                description:
                  "The back of an ID returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `identity_document`.",
              }),
              Schema.Null,
            ]),
          ),
          details: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  'A user-displayable string describing the verification state of this document. For example, if a document is uploaded and the picture is too fuzzy, this may say "Identity document is too unclear to read".',
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          details_code: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "One of `document_corrupt`, `document_country_not_supported`, `document_expired`, `document_failed_copy`, `document_failed_other`, `document_failed_test_mode`, `document_fraudulent`, `document_failed_greyscale`, `document_incomplete`, `document_invalid`, `document_manipulated`, `document_missing_back`, `document_missing_front`, `document_not_readable`, `document_not_uploaded`, `document_photo_mismatch`, `document_too_large`, or `document_type_not_supported`. A machine-readable code specifying the verification state for this document.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          front: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripefile,
              ]).annotate({
                description:
                  "The front of an ID returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `identity_document`.",
              }),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripelegal_entity_person_verification_document",
        title: "LegalEntityPersonVerificationDocument",
        description: "",
      }),
  );
export type Stripelegal_entity_person_verification_document = {
  readonly back?:
    | (typeof Schema.String.Type | Stripefile)
    | typeof Schema.Null.Type;
  readonly details?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly details_code?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly front?:
    | (typeof Schema.String.Type | Stripefile)
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripelegal_entity_company_verification_document: Schema.Codec<Stripelegal_entity_company_verification_document> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripelegal_entity_company_verification_document> =>
      Schema.StructWithRest(
        Schema.Struct({
          back: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripefile,
              ]).annotate({
                description:
                  "The back of a document returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `additional_verification`. Note that `additional_verification` files are [not downloadable](/file-upload#uploading-a-file).",
              }),
              Schema.Null,
            ]),
          ),
          details: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "A user-displayable string describing the verification state of this document.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          details_code: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "One of `document_corrupt`, `document_expired`, `document_failed_copy`, `document_failed_greyscale`, `document_failed_other`, `document_failed_test_mode`, `document_fraudulent`, `document_incomplete`, `document_invalid`, `document_manipulated`, `document_not_readable`, `document_not_uploaded`, `document_type_not_supported`, or `document_too_large`. A machine-readable code specifying the verification state for this document.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          front: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripefile,
              ]).annotate({
                description:
                  "The front of a document returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `additional_verification`. Note that `additional_verification` files are [not downloadable](/file-upload#uploading-a-file).",
              }),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripelegal_entity_company_verification_document",
        title: "LegalEntityCompanyVerificationDocument",
        description: "",
      }),
  );
export type Stripelegal_entity_company_verification_document = {
  readonly back?:
    | (typeof Schema.String.Type | Stripefile)
    | typeof Schema.Null.Type;
  readonly details?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly details_code?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly front?:
    | (typeof Schema.String.Type | Stripefile)
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripefunding_instructions_bank_transfer_financial_address: Schema.Codec<Stripefunding_instructions_bank_transfer_financial_address> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripefunding_instructions_bank_transfer_financial_address> =>
      Schema.StructWithRest(
        Schema.Struct({
          aba: Schema.optionalKey(
            Stripefunding_instructions_bank_transfer_aba_record,
          ),
          iban: Schema.optionalKey(
            Stripefunding_instructions_bank_transfer_iban_record,
          ),
          sort_code: Schema.optionalKey(
            Stripefunding_instructions_bank_transfer_sort_code_record,
          ),
          spei: Schema.optionalKey(
            Stripefunding_instructions_bank_transfer_spei_record,
          ),
          supported_networks: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.Literal("ach"),
                Schema.Literal("bacs"),
                Schema.Literal("chaps"),
                Schema.Literal("domestic_wire_us"),
                Schema.Literal("fps"),
                Schema.Literal("sepa"),
                Schema.Literal("spei"),
                Schema.Literal("swift"),
                Schema.Literal("zengin"),
              ]),
            ).annotate({
              description:
                "The payment networks supported by this FinancialAddress",
            }),
          ),
          swift: Schema.optionalKey(
            Stripefunding_instructions_bank_transfer_swift_record,
          ),
          type: Schema.Union([
            Schema.Literal("aba"),
            Schema.Literal("iban"),
            Schema.Literal("sort_code"),
            Schema.Literal("spei"),
            Schema.Literal("swift"),
            Schema.Literal("zengin"),
          ]).annotate({ description: "The type of financial address" }),
          zengin: Schema.optionalKey(
            Stripefunding_instructions_bank_transfer_zengin_record,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier:
          "Stripefunding_instructions_bank_transfer_financial_address",
        title: "FundingInstructionsBankTransferFinancialAddress",
        description:
          "FinancialAddresses contain identifying information that resolves to a FinancialAccount.",
      }),
  );
export type Stripefunding_instructions_bank_transfer_financial_address = {
  readonly aba?: Stripefunding_instructions_bank_transfer_aba_record;
  readonly iban?: Stripefunding_instructions_bank_transfer_iban_record;
  readonly sort_code?: Stripefunding_instructions_bank_transfer_sort_code_record;
  readonly spei?: Stripefunding_instructions_bank_transfer_spei_record;
  readonly supported_networks?: ReadonlyArray<
    | "ach"
    | "bacs"
    | "chaps"
    | "domestic_wire_us"
    | "fps"
    | "sepa"
    | "spei"
    | "swift"
    | "zengin"
  >;
  readonly swift?: Stripefunding_instructions_bank_transfer_swift_record;
  readonly type: "aba" | "iban" | "sort_code" | "spei" | "swift" | "zengin";
  readonly zengin?: Stripefunding_instructions_bank_transfer_zengin_record;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripecancellation_details: Schema.Codec<Stripecancellation_details> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripecancellation_details> =>
      Schema.StructWithRest(
        Schema.Struct({
          comment: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Additional comments about why the user canceled the subscription, if the subscription was canceled explicitly by the user.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          feedback: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("customer_service"),
                Schema.Literal("low_quality"),
                Schema.Literal("missing_features"),
                Schema.Literal("other"),
                Schema.Literal("switched_service"),
                Schema.Literal("too_complex"),
                Schema.Literal("too_expensive"),
                Schema.Literal("unused"),
              ]).annotate({
                description:
                  "The customer submitted reason for why they canceled, if the subscription was canceled explicitly by the user.",
              }),
              Schema.Null,
            ]),
          ),
          feedback_option: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripebilling_feedback_option,
              ]).annotate({
                description:
                  "Customized feedback options that provide deeper insight into why the subscription was canceled, if the subscription was canceled explicitly by the user.",
              }),
              Schema.Null,
            ]),
          ),
          reason: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("canceled_by_retention_policy"),
                Schema.Literal("cancellation_requested"),
                Schema.Literal("payment_disputed"),
                Schema.Literal("payment_failed"),
              ]).annotate({
                description: "Why this subscription was canceled.",
              }),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripecancellation_details",
        title: "CancellationDetails",
        description: "",
      }),
  );
export type Stripecancellation_details = {
  readonly comment?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly feedback?:
    | (
        | "customer_service"
        | "low_quality"
        | "missing_features"
        | "other"
        | "switched_service"
        | "too_complex"
        | "too_expensive"
        | "unused"
      )
    | typeof Schema.Null.Type;
  readonly feedback_option?:
    | (typeof Schema.String.Type | Stripebilling_feedback_option)
    | typeof Schema.Null.Type;
  readonly reason?:
    | (
        | "canceled_by_retention_policy"
        | "cancellation_requested"
        | "payment_disputed"
        | "payment_failed"
      )
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripediscount_source: Schema.Codec<Stripediscount_source> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripediscount_source> =>
      Schema.StructWithRest(
        Schema.Struct({
          coupon: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripecoupon,
              ]).annotate({
                description:
                  "The coupon that was redeemed to create this discount.",
              }),
              Schema.Null,
            ]),
          ),
          type: Schema.Literal("coupon").annotate({
            description: "The source type of the discount.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripediscount_source",
        title: "DiscountSource",
        description: "",
      }),
  );
export type Stripediscount_source = {
  readonly coupon?:
    | (typeof Schema.String.Type | Stripecoupon)
    | typeof Schema.Null.Type;
  readonly type: "coupon";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepromotion_codes_resource_promotion: Schema.Codec<Stripepromotion_codes_resource_promotion> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepromotion_codes_resource_promotion> =>
      Schema.StructWithRest(
        Schema.Struct({
          coupon: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripecoupon,
              ]).annotate({
                description:
                  "If promotion `type` is `coupon`, the coupon for this promotion.",
              }),
              Schema.Null,
            ]),
          ),
          type: Schema.Literal("coupon").annotate({
            description: "The type of promotion.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripepromotion_codes_resource_promotion",
        title: "PromotionCodesResourcePromotion",
        description: "",
      }),
  );
export type Stripepromotion_codes_resource_promotion = {
  readonly coupon?:
    | (typeof Schema.String.Type | Stripecoupon)
    | typeof Schema.Null.Type;
  readonly type: "coupon";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeline_items_tax_amount: Schema.Codec<Stripeline_items_tax_amount> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeline_items_tax_amount> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount: Schema.Number.annotate({
            description: "Amount of tax applied for this rate.",
          }).check(Schema.isInt()),
          rate: Stripetax_rate,
          taxability_reason: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("customer_exempt"),
                Schema.Literal("not_collecting"),
                Schema.Literal("not_subject_to_tax"),
                Schema.Literal("not_supported"),
                Schema.Literal("portion_product_exempt"),
                Schema.Literal("portion_reduced_rated"),
                Schema.Literal("portion_standard_rated"),
                Schema.Literal("product_exempt"),
                Schema.Literal("product_exempt_holiday"),
                Schema.Literal("proportionally_rated"),
                Schema.Literal("reduced_rated"),
                Schema.Literal("reverse_charge"),
                Schema.Literal("standard_rated"),
                Schema.Literal("taxable_basis_reduced"),
                Schema.Literal("zero_rated"),
              ]).annotate({
                description:
                  "The reasoning behind this tax, for example, if the product is tax exempt. The possible values for this field may be extended as new tax rules are supported.",
              }),
              Schema.Null,
            ]),
          ),
          taxable_amount: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "The amount on which tax is calculated, in cents (or local equivalent).",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeline_items_tax_amount",
        title: "LineItemsTaxAmount",
        description: "",
      }),
  );
export type Stripeline_items_tax_amount = {
  readonly amount: typeof Schema.Number.Type;
  readonly rate: Stripetax_rate;
  readonly taxability_reason?:
    | (
        | "customer_exempt"
        | "not_collecting"
        | "not_subject_to_tax"
        | "not_supported"
        | "portion_product_exempt"
        | "portion_reduced_rated"
        | "portion_standard_rated"
        | "product_exempt"
        | "product_exempt_holiday"
        | "proportionally_rated"
        | "reduced_rated"
        | "reverse_charge"
        | "standard_rated"
        | "taxable_basis_reduced"
        | "zero_rated"
      )
    | typeof Schema.Null.Type;
  readonly taxable_amount?: typeof Schema.Number.Type | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeclimate_removals_order_deliveries: Schema.Codec<Stripeclimate_removals_order_deliveries> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeclimate_removals_order_deliveries> =>
      Schema.StructWithRest(
        Schema.Struct({
          delivered_at: Schema.Number.annotate({
            description:
              "Time at which the delivery occurred. Measured in seconds since the Unix epoch.",
            format: "unix-time",
          }).check(Schema.isInt()),
          location: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeclimate_removals_location]).annotate({
                description: "Specific location of this delivery.",
              }),
              Schema.Null,
            ]),
          ),
          metric_tons: Schema.String.annotate({
            description:
              "Quantity of carbon removal supplied by this delivery.",
          }).check(Schema.isMaxCodePoints(5000)),
          registry_url: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Once retired, a URL to the registry entry for the tons from this delivery.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          supplier: Stripeclimate_supplier,
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeclimate_removals_order_deliveries",
        title: "Climate order delivery",
        description:
          "The delivery of a specified quantity of carbon for an order.",
      }),
  );
export type Stripeclimate_removals_order_deliveries = {
  readonly delivered_at: typeof Schema.Number.Type;
  readonly location?: Stripeclimate_removals_location | typeof Schema.Null.Type;
  readonly metric_tons: typeof Schema.String.Type;
  readonly registry_url?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly supplier: Stripeclimate_supplier;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeclimate_product: Schema.Codec<Stripeclimate_product> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeclimate_product> =>
      Schema.StructWithRest(
        Schema.Struct({
          created: Schema.Number.annotate({
            description:
              "Time at which the object was created. Measured in seconds since the Unix epoch.",
            format: "unix-time",
          }).check(Schema.isInt()),
          current_prices_per_metric_ton: Schema.Record(
            Schema.String,
            Stripeclimate_removals_products_price,
          ).annotate({
            description:
              "Current prices for a metric ton of carbon removal in a currency's smallest unit.",
          }),
          delivery_year: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "The year in which the carbon removal is expected to be delivered. If the year is in the past, this represents spot inventory with guaranteed delivery.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          id: Schema.String.annotate({
            description:
              "Unique identifier for the object. For convenience, Climate product IDs are human-readable strings\nthat start with `climsku_`. See [carbon removal inventory](https://stripe.com/docs/climate/orders/carbon-removal-inventory)\nfor a list of available carbon removal products.",
          }).check(Schema.isMaxCodePoints(5000)),
          livemode: Schema.Boolean.annotate({
            description:
              "Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.",
          }),
          metric_tons_available: Schema.String.annotate({
            description:
              "The quantity of metric tons available for reservation.",
            format: "decimal",
          }),
          name: Schema.String.annotate({
            description: "The Climate product's name.",
          }).check(Schema.isMaxCodePoints(5000)),
          object: Schema.Literal("climate.product").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          suppliers: Schema.Array(Stripeclimate_supplier).annotate({
            description:
              "The carbon removal suppliers that fulfill orders for this Climate product.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeclimate.product",
        title: "Climate product",
        description:
          "A Climate product represents a type of carbon removal unit available for reservation.\nYou can retrieve it to see the current price and availability.",
      }),
  );
export type Stripeclimate_product = {
  readonly created: typeof Schema.Number.Type;
  readonly current_prices_per_metric_ton: Readonly<
    Record<typeof Schema.String.Type, Stripeclimate_removals_products_price>
  >;
  readonly delivery_year?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly id: typeof Schema.String.Type;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly metric_tons_available: typeof Schema.String.Type;
  readonly name: typeof Schema.String.Type;
  readonly object: "climate.product";
  readonly suppliers: ReadonlyArray<Stripeclimate_supplier>;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripequotes_resource_subscription_data_subscription_data: Schema.Codec<Stripequotes_resource_subscription_data_subscription_data> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripequotes_resource_subscription_data_subscription_data> =>
      Schema.StructWithRest(
        Schema.Struct({
          billing_mode: Stripequotes_resource_subscription_data_billing_mode,
          description: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The subscription's description, meant to be displayable to the customer. Use this field to optionally store an explanation of the subscription for rendering in Stripe surfaces and certain local payment methods UIs.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          effective_date: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "When creating a new subscription, the date of which the subscription schedule will start after the quote is accepted. This date is ignored if it is in the past when the quote is accepted. Measured in seconds since the Unix epoch.",
                format: "unix-time",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          metadata: Schema.optionalKey(
            Schema.Union([
              Schema.Record(
                Schema.String,
                Schema.String.check(Schema.isMaxCodePoints(500)),
              ).annotate({
                description:
                  "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that will set metadata on the subscription or subscription schedule when the quote is accepted. If a recurring price is included in `line_items`, this field will be passed to the resulting subscription's `metadata` field. If `subscription_data.effective_date` is used, this field will be passed to the resulting subscription schedule's `phases.metadata` field. Unlike object-level metadata, this field is declarative. Updates will clear prior values.",
              }),
              Schema.Null,
            ]),
          ),
          trial_period_days: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "Integer representing the number of trial period days before the customer is charged for the first time.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripequotes_resource_subscription_data_subscription_data",
        title: "QuotesResourceSubscriptionDataSubscriptionData",
        description: "",
      }),
  );
export type Stripequotes_resource_subscription_data_subscription_data = {
  readonly billing_mode: Stripequotes_resource_subscription_data_billing_mode;
  readonly description?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly effective_date?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly metadata?:
    | Readonly<Record<typeof Schema.String.Type, typeof Schema.String.Type>>
    | typeof Schema.Null.Type;
  readonly trial_period_days?:
    | typeof Schema.Number.Type
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeforwarding_request: Schema.Codec<Stripeforwarding_request> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeforwarding_request> =>
      Schema.StructWithRest(
        Schema.Struct({
          created: Schema.Number.annotate({
            description:
              "Time at which the object was created. Measured in seconds since the Unix epoch.",
            format: "unix-time",
          }).check(Schema.isInt()),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.",
          }),
          metadata: Schema.optionalKey(
            Schema.Union([
              Schema.Record(
                Schema.String,
                Schema.String.check(Schema.isMaxCodePoints(500)),
              ).annotate({
                description:
                  "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
              }),
              Schema.Null,
            ]),
          ),
          object: Schema.Literal("forwarding.request").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          payment_method: Schema.String.annotate({
            description:
              "The PaymentMethod to insert into the forwarded request. Forwarding previously consumed PaymentMethods is allowed.",
          }).check(Schema.isMaxCodePoints(5000)),
          replacements: Schema.Array(
            Schema.Union([
              Schema.Literal("card_cvc"),
              Schema.Literal("card_expiry"),
              Schema.Literal("card_number"),
              Schema.Literal("cardholder_name"),
              Schema.Literal("request_signature"),
            ]),
          ).annotate({
            description:
              "The field kinds to be replaced in the forwarded request.",
          }),
          request_context: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeforwarded_request_context]).annotate({
                description:
                  "Context about the request from Stripe's servers to the destination endpoint.",
              }),
              Schema.Null,
            ]),
          ),
          request_details: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeforwarded_request_details]).annotate({
                description:
                  "The request that was sent to the destination endpoint. We redact any sensitive fields.",
              }),
              Schema.Null,
            ]),
          ),
          response_details: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeforwarded_response_details]).annotate({
                description:
                  "The response that the destination endpoint returned to us. We redact any sensitive fields.",
              }),
              Schema.Null,
            ]),
          ),
          url: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The destination URL for the forwarded request. Must be supported by the config.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeforwarding.request",
        title: "ForwardingRequest",
        description:
          "Instructs Stripe to make a request on your behalf using the destination URL. The destination URL\nis activated by Stripe at the time of onboarding. Stripe verifies requests with your credentials\nprovided during onboarding, and injects card details from the payment_method into the request.\n\nStripe redacts all sensitive fields and headers, including authentication credentials and card numbers,\nbefore storing the request and response data in the forwarding Request object, which are subject to a\n30-day retention period.\n\nYou can provide a Stripe idempotency key to make sure that requests with the same key result in only one\noutbound request. The Stripe idempotency key provided should be unique and different from any idempotency\nkeys provided on the underlying third-party request.\n\nForwarding Requests are synchronous requests that return a response or time out according to\nStripe\u2019s limits.\n\nRelated guide: [Forward card details to third-party API endpoints](https://docs.stripe.com/payments/forwarding).",
      }),
  );
export type Stripeforwarding_request = {
  readonly created: typeof Schema.Number.Type;
  readonly id: typeof Schema.String.Type;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly metadata?:
    | Readonly<Record<typeof Schema.String.Type, typeof Schema.String.Type>>
    | typeof Schema.Null.Type;
  readonly object: "forwarding.request";
  readonly payment_method: typeof Schema.String.Type;
  readonly replacements: ReadonlyArray<
    | "card_cvc"
    | "card_expiry"
    | "card_number"
    | "cardholder_name"
    | "request_signature"
  >;
  readonly request_context?:
    | Stripeforwarded_request_context
    | typeof Schema.Null.Type;
  readonly request_details?:
    | Stripeforwarded_request_details
    | typeof Schema.Null.Type;
  readonly response_details?:
    | Stripeforwarded_response_details
    | typeof Schema.Null.Type;
  readonly url?: typeof Schema.String.Type | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeshipping_rate: Schema.Codec<Stripeshipping_rate> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeshipping_rate> =>
      Schema.StructWithRest(
        Schema.Struct({
          active: Schema.Boolean.annotate({
            description:
              "Whether the shipping rate can be used for new purchases. Defaults to `true`.",
          }),
          created: Schema.Number.annotate({
            description:
              "Time at which the object was created. Measured in seconds since the Unix epoch.",
            format: "unix-time",
          }).check(Schema.isInt()),
          delivery_estimate: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeshipping_rate_delivery_estimate]).annotate({
                description:
                  "The estimated range for how long shipping will take, meant to be displayable to the customer. This will appear on CheckoutSessions.",
              }),
              Schema.Null,
            ]),
          ),
          display_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The name of the shipping rate, meant to be displayable to the customer. This will appear on CheckoutSessions.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          fixed_amount: Schema.optionalKey(Stripeshipping_rate_fixed_amount),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.",
          }),
          metadata: Schema.Record(
            Schema.String,
            Schema.String.check(Schema.isMaxCodePoints(500)),
          ).annotate({
            description:
              "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
          }),
          object: Schema.Literal("shipping_rate").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          tax_behavior: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("exclusive"),
                Schema.Literal("inclusive"),
                Schema.Literal("unspecified"),
              ]).annotate({
                description:
                  "Specifies whether the rate is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`.",
              }),
              Schema.Null,
            ]),
          ),
          tax_code: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripetax_code,
              ]).annotate({
                description:
                  "A [tax code](https://docs.stripe.com/tax/tax-categories) ID. The Shipping tax code is `txcd_92010001`.",
              }),
              Schema.Null,
            ]),
          ),
          type: Schema.Literal("fixed_amount").annotate({
            description: "The type of calculation to use on the shipping rate.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeshipping_rate",
        title: "Shipping Rate",
        description:
          "Shipping rates describe the price of shipping presented to your customers and\napplied to a purchase. For more information, see [Charge for shipping](https://docs.stripe.com/payments/during-payment/charge-shipping).",
      }),
  );
export type Stripeshipping_rate = {
  readonly active: typeof Schema.Boolean.Type;
  readonly created: typeof Schema.Number.Type;
  readonly delivery_estimate?:
    | Stripeshipping_rate_delivery_estimate
    | typeof Schema.Null.Type;
  readonly display_name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly fixed_amount?: Stripeshipping_rate_fixed_amount;
  readonly id: typeof Schema.String.Type;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly metadata: Readonly<
    Record<typeof Schema.String.Type, typeof Schema.String.Type>
  >;
  readonly object: "shipping_rate";
  readonly tax_behavior?:
    | ("exclusive" | "inclusive" | "unspecified")
    | typeof Schema.Null.Type;
  readonly tax_code?:
    | (typeof Schema.String.Type | Stripetax_code)
    | typeof Schema.Null.Type;
  readonly type: "fixed_amount";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripetest_helpers_test_clock: Schema.Codec<Stripetest_helpers_test_clock> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripetest_helpers_test_clock> =>
      Schema.StructWithRest(
        Schema.Struct({
          created: Schema.Number.annotate({
            description:
              "Time at which the object was created. Measured in seconds since the Unix epoch.",
            format: "unix-time",
          }).check(Schema.isInt()),
          deletes_after: Schema.Number.annotate({
            description:
              "Time at which this clock is scheduled to auto delete.",
            format: "unix-time",
          }).check(Schema.isInt()),
          frozen_time: Schema.Number.annotate({
            description:
              "Time at which all objects belonging to this clock are frozen.",
            format: "unix-time",
          }).check(Schema.isInt()),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.",
          }),
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The custom name supplied at creation.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          object: Schema.Literal("test_helpers.test_clock").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          status: Schema.Union([
            Schema.Literal("advancing"),
            Schema.Literal("internal_failure"),
            Schema.Literal("ready"),
          ]).annotate({ description: "The status of the Test Clock." }),
          status_details:
            Stripebilling_clocks_resource_status_details_status_details,
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripetest_helpers.test_clock",
        title: "Test Clock",
        description:
          "A test clock enables deterministic control over objects in testmode. With a test clock, you can create\nobjects at a frozen time in the past or future, and advance to a specific future time to observe webhooks and state changes. After the clock advances,\nyou can either validate the current state of your scenario (and test your assumptions), change the current state of your scenario (and test more complex scenarios), or keep advancing forward in time.",
      }),
  );
export type Stripetest_helpers_test_clock = {
  readonly created: typeof Schema.Number.Type;
  readonly deletes_after: typeof Schema.Number.Type;
  readonly frozen_time: typeof Schema.Number.Type;
  readonly id: typeof Schema.String.Type;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly object: "test_helpers.test_clock";
  readonly status: "advancing" | "internal_failure" | "ready";
  readonly status_details: Stripebilling_clocks_resource_status_details_status_details;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeidentity_verification_report: Schema.Codec<Stripeidentity_verification_report> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeidentity_verification_report> =>
      Schema.StructWithRest(
        Schema.Struct({
          client_reference_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "A string to reference this user. This can be a customer ID, a session ID, or similar, and can be used to reconcile this verification with your internal systems.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          created: Schema.Number.annotate({
            description:
              "Time at which the object was created. Measured in seconds since the Unix epoch.",
            format: "unix-time",
          }).check(Schema.isInt()),
          document: Schema.optionalKey(Stripegelato_document_report),
          email: Schema.optionalKey(Stripegelato_email_report),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          id_number: Schema.optionalKey(Stripegelato_id_number_report),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.",
          }),
          object: Schema.Literal("identity.verification_report").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          options: Schema.optionalKey(Stripegelato_verification_report_options),
          phone: Schema.optionalKey(Stripegelato_phone_report),
          selfie: Schema.optionalKey(Stripegelato_selfie_report),
          type: Schema.Union([
            Schema.Literal("document"),
            Schema.Literal("id_number"),
            Schema.Literal("verification_flow"),
          ]).annotate({ description: "Type of report." }),
          verification_flow: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The configuration token of a verification flow from the dashboard.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          verification_session: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "ID of the VerificationSession that created this report.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeidentity.verification_report",
        title: "VerificationReport",
        description:
          "A VerificationReport is the result of an attempt to collect and verify data from a user.\nThe collection of verification checks performed is determined from the `type` and `options`\nparameters used. You can find the result of each verification check performed in the\nappropriate sub-resource: `document`, `id_number`, `selfie`.\n\nEach VerificationReport contains a copy of any data collected by the user as well as\nreference IDs which can be used to access collected images through the [FileUpload](https://docs.stripe.com/api/files)\nAPI. To configure and create VerificationReports, use the\n[VerificationSession](https://docs.stripe.com/api/identity/verification_sessions) API.\n\nRelated guide: [Accessing verification results](https://docs.stripe.com/identity/verification-sessions#results).",
      }),
  );
export type Stripeidentity_verification_report = {
  readonly client_reference_id?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly created: typeof Schema.Number.Type;
  readonly document?: Stripegelato_document_report;
  readonly email?: Stripegelato_email_report;
  readonly id: typeof Schema.String.Type;
  readonly id_number?: Stripegelato_id_number_report;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly object: "identity.verification_report";
  readonly options?: Stripegelato_verification_report_options;
  readonly phone?: Stripegelato_phone_report;
  readonly selfie?: Stripegelato_selfie_report;
  readonly type: "document" | "id_number" | "verification_flow";
  readonly verification_flow?: typeof Schema.String.Type;
  readonly verification_session?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripethree_d_secure_standalone_resource_future_usage: Schema.Codec<Stripethree_d_secure_standalone_resource_future_usage> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripethree_d_secure_standalone_resource_future_usage> =>
      Schema.StructWithRest(
        Schema.Struct({
          installment: Schema.optionalKey(
            Stripethree_d_secure_standalone_resource_installment,
          ),
          recurring: Schema.optionalKey(
            Stripethree_d_secure_standalone_resource_recurring,
          ),
          type: Schema.Union([
            Schema.Literal("card_on_file"),
            Schema.Literal("installment"),
            Schema.Literal("recurring"),
          ]).annotate({
            description:
              "The type of future usage declared for this 3DS Authentication.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripethree_d_secure_standalone_resource_future_usage",
        title: "Future Usage Detail",
        description:
          "Contains information about the future authorisations related to this authentication",
      }),
  );
export type Stripethree_d_secure_standalone_resource_future_usage = {
  readonly installment?: Stripethree_d_secure_standalone_resource_installment;
  readonly recurring?: Stripethree_d_secure_standalone_resource_recurring;
  readonly type: "card_on_file" | "installment" | "recurring";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripethree_d_secure_standalone_resource_outcome_details: Schema.Codec<Stripethree_d_secure_standalone_resource_outcome_details> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripethree_d_secure_standalone_resource_outcome_details> =>
      Schema.StructWithRest(
        Schema.Struct({
          acs_transaction_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Universally unique transaction identifier assigned by the issuer to identify the transaction.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          ares: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The Authentication Response Message (ARes) is the issuer's response to the AReq message.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          ares_trans_status: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("A"),
              Schema.Literal("C"),
              Schema.Literal("D"),
              Schema.Literal("I"),
              Schema.Literal("N"),
              Schema.Literal("R"),
              Schema.Literal("S"),
              Schema.Literal("U"),
              Schema.Literal("Y"),
            ]).annotate({ description: "TransStatus field on the ARes" }),
          ),
          cryptogram: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A 28-character Base64 string proving that 3DS was completed. Store this value securely, and don\u2019t reuse it for multiple authorizations.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          ds_transaction_id: Schema.optionalKey(
            Schema.String.annotate({
              description: "The 3DS2 Directory Server Transaction ID.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          eci: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Electronic Commerce Indicator provided by the issuer to indicate the result of this 3DS Authentication.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          network_details: Schema.optionalKey(
            Stripethree_d_secure_standalone_resource_network_details,
          ),
          protocol_version: Schema.Union([
            Schema.Literal("2.1.0"),
            Schema.Literal("2.2.0"),
            Schema.Literal("2.3.1"),
          ]).annotate({
            description:
              "The 3DS protocol version used for this 3DS Authentication.",
          }),
          requestor_challenge_indicator: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("01"),
              Schema.Literal("02"),
              Schema.Literal("03"),
              Schema.Literal("04"),
              Schema.Literal("05"),
              Schema.Literal("06"),
            ]).annotate({
              description:
                "The indicator provided to the issuer by Stripe in the AReq that indicates whether a challenge is requested for this Authentication. This indicator should match the flow_preference you specified but may be overridden (for compliance reasons for example).",
            }),
          ),
          rreq: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The Results Request Message (RReq) communicates the results of the authentication or verification.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          rreq_trans_status: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("A"),
              Schema.Literal("C"),
              Schema.Literal("D"),
              Schema.Literal("I"),
              Schema.Literal("N"),
              Schema.Literal("R"),
              Schema.Literal("S"),
              Schema.Literal("U"),
              Schema.Literal("Y"),
            ]).annotate({ description: "TransStatus field on the RReq" }),
          ),
          three_ds_server_transaction_id: Schema.String.annotate({
            description:
              "Universally unique transaction identifier assigned by Stripe to identify the transaction.",
          }).check(Schema.isMaxCodePoints(5000)),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripethree_d_secure_standalone_resource_outcome_details",
        title: "OutcomeDetailsResource",
        description:
          "Contains details on the result for a standalone 3DS Authentication.",
      }),
  );
export type Stripethree_d_secure_standalone_resource_outcome_details = {
  readonly acs_transaction_id?: typeof Schema.String.Type;
  readonly ares?: typeof Schema.String.Type;
  readonly ares_trans_status?:
    | "A"
    | "C"
    | "D"
    | "I"
    | "N"
    | "R"
    | "S"
    | "U"
    | "Y";
  readonly cryptogram?: typeof Schema.String.Type;
  readonly ds_transaction_id?: typeof Schema.String.Type;
  readonly eci?: typeof Schema.String.Type;
  readonly network_details?: Stripethree_d_secure_standalone_resource_network_details;
  readonly protocol_version: "2.1.0" | "2.2.0" | "2.3.1";
  readonly requestor_challenge_indicator?:
    | "01"
    | "02"
    | "03"
    | "04"
    | "05"
    | "06";
  readonly rreq?: typeof Schema.String.Type;
  readonly rreq_trans_status?:
    | "A"
    | "C"
    | "D"
    | "I"
    | "N"
    | "R"
    | "S"
    | "U"
    | "Y";
  readonly three_ds_server_transaction_id: typeof Schema.String.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripecheckout_customer_balance_payment_method_options: Schema.Codec<Stripecheckout_customer_balance_payment_method_options> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripecheckout_customer_balance_payment_method_options> =>
      Schema.StructWithRest(
        Schema.Struct({
          bank_transfer: Schema.optionalKey(
            Stripecheckout_customer_balance_bank_transfer_payment_method_options,
          ),
          funding_type: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("bank_transfer").annotate({
                description:
                  "The funding method type to be used when there are not enough funds in the customer balance. Permitted values include: `bank_transfer`.",
              }),
              Schema.Null,
            ]),
          ),
          setup_future_usage: Schema.optionalKey(
            Schema.Literal("none").annotate({
              description:
                "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
        identifier: "Stripecheckout_customer_balance_payment_method_options",
        title: "CheckoutCustomerBalancePaymentMethodOptions",
        description: "",
      }),
  );
export type Stripecheckout_customer_balance_payment_method_options = {
  readonly bank_transfer?: Stripecheckout_customer_balance_bank_transfer_payment_method_options;
  readonly funding_type?: "bank_transfer" | typeof Schema.Null.Type;
  readonly setup_future_usage?: "none";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripecheckout_us_bank_account_payment_method_options: Schema.Codec<Stripecheckout_us_bank_account_payment_method_options> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripecheckout_us_bank_account_payment_method_options> =>
      Schema.StructWithRest(
        Schema.Struct({
          financial_connections: Schema.optionalKey(
            Stripecheckout_financial_connections_payment_method_options,
          ),
          setup_future_usage: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("none"),
              Schema.Literal("off_session"),
              Schema.Literal("on_session"),
            ]).annotate({
              description:
                "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
            }),
          ),
          target_date: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Controls when Stripe will attempt to debit the funds from the customer's account. The date must be a string in YYYY-MM-DD format. The date must be in the future and between 3 and 15 calendar days from now.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          verification_method: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("automatic"),
              Schema.Literal("instant"),
            ]).annotate({
              description:
                "Bank account verification method. The default value is `automatic`.",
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
        identifier: "Stripecheckout_us_bank_account_payment_method_options",
        title: "CheckoutUsBankAccountPaymentMethodOptions",
        description: "",
      }),
  );
export type Stripecheckout_us_bank_account_payment_method_options = {
  readonly financial_connections?: Stripecheckout_financial_connections_payment_method_options;
  readonly setup_future_usage?: "none" | "off_session" | "on_session";
  readonly target_date?: typeof Schema.String.Type;
  readonly verification_method?: "automatic" | "instant";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripemandate_payment_method_details: Schema.Codec<Stripemandate_payment_method_details> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripemandate_payment_method_details> =>
      Schema.StructWithRest(
        Schema.Struct({
          acss_debit: Schema.optionalKey(Stripemandate_acss_debit),
          amazon_pay: Schema.optionalKey(Stripemandate_amazon_pay),
          au_becs_debit: Schema.optionalKey(Stripemandate_au_becs_debit),
          bacs_debit: Schema.optionalKey(Stripemandate_bacs_debit),
          blik: Schema.optionalKey(Stripemandate_blik),
          card: Schema.optionalKey(Stripecard_mandate_payment_method_details),
          cashapp: Schema.optionalKey(Stripemandate_cashapp),
          kakao_pay: Schema.optionalKey(Stripemandate_kakao_pay),
          klarna: Schema.optionalKey(Stripemandate_klarna),
          kr_card: Schema.optionalKey(Stripemandate_kr_card),
          link: Schema.optionalKey(Stripemandate_link),
          naver_pay: Schema.optionalKey(Stripemandate_naver_pay),
          nz_bank_account: Schema.optionalKey(Stripemandate_nz_bank_account),
          paypal: Schema.optionalKey(Stripemandate_paypal),
          payto: Schema.optionalKey(Stripemandate_payto),
          pix: Schema.optionalKey(Stripemandate_pix),
          revolut_pay: Schema.optionalKey(Stripemandate_revolut_pay),
          sepa_debit: Schema.optionalKey(Stripemandate_sepa_debit),
          twint: Schema.optionalKey(Stripemandate_twint),
          type: Schema.String.annotate({
            description:
              "This mandate corresponds with a specific payment method type. The `payment_method_details` includes an additional hash with the same name and contains mandate information that's specific to that payment method.",
          }).check(Schema.isMaxCodePoints(5000)),
          upi: Schema.optionalKey(Stripemandate_upi),
          us_bank_account: Schema.optionalKey(Stripemandate_us_bank_account),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripemandate_payment_method_details",
        title: "mandate_payment_method_details",
        description: "",
      }),
  );
export type Stripemandate_payment_method_details = {
  readonly acss_debit?: Stripemandate_acss_debit;
  readonly amazon_pay?: Stripemandate_amazon_pay;
  readonly au_becs_debit?: Stripemandate_au_becs_debit;
  readonly bacs_debit?: Stripemandate_bacs_debit;
  readonly blik?: Stripemandate_blik;
  readonly card?: Stripecard_mandate_payment_method_details;
  readonly cashapp?: Stripemandate_cashapp;
  readonly kakao_pay?: Stripemandate_kakao_pay;
  readonly klarna?: Stripemandate_klarna;
  readonly kr_card?: Stripemandate_kr_card;
  readonly link?: Stripemandate_link;
  readonly naver_pay?: Stripemandate_naver_pay;
  readonly nz_bank_account?: Stripemandate_nz_bank_account;
  readonly paypal?: Stripemandate_paypal;
  readonly payto?: Stripemandate_payto;
  readonly pix?: Stripemandate_pix;
  readonly revolut_pay?: Stripemandate_revolut_pay;
  readonly sepa_debit?: Stripemandate_sepa_debit;
  readonly twint?: Stripemandate_twint;
  readonly type: typeof Schema.String.Type;
  readonly upi?: Stripemandate_upi;
  readonly us_bank_account?: Stripemandate_us_bank_account;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeterminal_reader_reader_resource_set_reader_display_action: Schema.Codec<Stripeterminal_reader_reader_resource_set_reader_display_action> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeterminal_reader_reader_resource_set_reader_display_action> =>
      Schema.StructWithRest(
        Schema.Struct({
          cart: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripeterminal_reader_reader_resource_cart,
              ]).annotate({
                description:
                  "Cart object to be displayed by the reader, including line items, amounts, and currency.",
              }),
              Schema.Null,
            ]),
          ),
          type: Schema.Literal("cart").annotate({
            description:
              "Type of information to be displayed by the reader. Only `cart` is currently supported.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier:
          "Stripeterminal_reader_reader_resource_set_reader_display_action",
        title: "SetReaderDisplayAction",
        description: "Represents a reader action to set the reader display",
      }),
  );
export type Stripeterminal_reader_reader_resource_set_reader_display_action = {
  readonly cart?:
    | Stripeterminal_reader_reader_resource_cart
    | typeof Schema.Null.Type;
  readonly type: "cart";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeterminal_reader_reader_resource_input: Schema.Codec<Stripeterminal_reader_reader_resource_input> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeterminal_reader_reader_resource_input> =>
      Schema.StructWithRest(
        Schema.Struct({
          custom_text: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripeterminal_reader_reader_resource_custom_text,
              ]).annotate({
                description: "Default text of input being collected.",
              }),
              Schema.Null,
            ]),
          ),
          email: Schema.optionalKey(
            Stripeterminal_reader_reader_resource_email,
          ),
          numeric: Schema.optionalKey(
            Stripeterminal_reader_reader_resource_numeric,
          ),
          phone: Schema.optionalKey(
            Stripeterminal_reader_reader_resource_phone,
          ),
          required: Schema.optionalKey(
            Schema.Union([
              Schema.Boolean.annotate({
                description:
                  "Indicate that this input is required, disabling the skip button.",
              }),
              Schema.Null,
            ]),
          ),
          selection: Schema.optionalKey(
            Stripeterminal_reader_reader_resource_selection,
          ),
          signature: Schema.optionalKey(
            Stripeterminal_reader_reader_resource_signature,
          ),
          skipped: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "Indicate that this input was skipped by the user.",
            }),
          ),
          text: Schema.optionalKey(Stripeterminal_reader_reader_resource_text),
          toggles: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Stripeterminal_reader_reader_resource_toggle,
              ).annotate({
                description:
                  "List of toggles being collected. Values are present if collection is complete.",
              }),
              Schema.Null,
            ]),
          ),
          type: Schema.Union([
            Schema.Literal("email"),
            Schema.Literal("numeric"),
            Schema.Literal("phone"),
            Schema.Literal("selection"),
            Schema.Literal("signature"),
            Schema.Literal("text"),
          ]).annotate({ description: "Type of input being collected." }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeterminal_reader_reader_resource_input",
        title: "Input",
        description: "Represents an input to be collected using the reader",
      }),
  );
export type Stripeterminal_reader_reader_resource_input = {
  readonly custom_text?:
    | Stripeterminal_reader_reader_resource_custom_text
    | typeof Schema.Null.Type;
  readonly email?: Stripeterminal_reader_reader_resource_email;
  readonly numeric?: Stripeterminal_reader_reader_resource_numeric;
  readonly phone?: Stripeterminal_reader_reader_resource_phone;
  readonly required?: typeof Schema.Boolean.Type | typeof Schema.Null.Type;
  readonly selection?: Stripeterminal_reader_reader_resource_selection;
  readonly signature?: Stripeterminal_reader_reader_resource_signature;
  readonly skipped?: typeof Schema.Boolean.Type;
  readonly text?: Stripeterminal_reader_reader_resource_text;
  readonly toggles?:
    | ReadonlyArray<Stripeterminal_reader_reader_resource_toggle>
    | typeof Schema.Null.Type;
  readonly type:
    | "email"
    | "numeric"
    | "phone"
    | "selection"
    | "signature"
    | "text";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeterminal_configuration: Schema.Codec<Stripeterminal_configuration> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeterminal_configuration> =>
      Schema.StructWithRest(
        Schema.Struct({
          bbpos_wisepad3: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_device_type_specific_config,
          ),
          bbpos_wisepos_e: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_device_type_specific_config,
          ),
          cellular: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_cellular_config,
          ),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          is_account_default: Schema.optionalKey(
            Schema.Union([
              Schema.Boolean.annotate({
                description:
                  "Whether this Configuration is the default for your account",
              }),
              Schema.Null,
            ]),
          ),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.",
          }),
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "String indicating the name of the Configuration object, set by the user",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          object: Schema.Literal("terminal.configuration").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          offline: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_offline_config,
          ),
          reader_security: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_reader_security_config,
          ),
          reboot_window: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_reboot_window,
          ),
          stripe_s700: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_device_type_specific_config,
          ),
          stripe_s710: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_device_type_specific_config,
          ),
          stripe_t600: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_device_type_specific_config,
          ),
          tipping: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_tipping,
          ),
          verifone_m425: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_device_type_specific_config,
          ),
          verifone_p400: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_device_type_specific_config,
          ),
          verifone_p630: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_device_type_specific_config,
          ),
          verifone_ux700: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_device_type_specific_config,
          ),
          verifone_v660p: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_device_type_specific_config,
          ),
          wifi: Schema.optionalKey(
            Stripeterminal_configuration_configuration_resource_wifi_config,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeterminal.configuration",
        title: "Configuration",
        description:
          "A Configurations object represents how features should be configured for terminal readers.\nFor information about how to use it, see the [Terminal configurations documentation](https://docs.stripe.com/terminal/fleet/configurations-overview).",
      }),
  );
export type Stripeterminal_configuration = {
  readonly bbpos_wisepad3?: Stripeterminal_configuration_configuration_resource_device_type_specific_config;
  readonly bbpos_wisepos_e?: Stripeterminal_configuration_configuration_resource_device_type_specific_config;
  readonly cellular?: Stripeterminal_configuration_configuration_resource_cellular_config;
  readonly id: typeof Schema.String.Type;
  readonly is_account_default?:
    | typeof Schema.Boolean.Type
    | typeof Schema.Null.Type;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly object: "terminal.configuration";
  readonly offline?: Stripeterminal_configuration_configuration_resource_offline_config;
  readonly reader_security?: Stripeterminal_configuration_configuration_resource_reader_security_config;
  readonly reboot_window?: Stripeterminal_configuration_configuration_resource_reboot_window;
  readonly stripe_s700?: Stripeterminal_configuration_configuration_resource_device_type_specific_config;
  readonly stripe_s710?: Stripeterminal_configuration_configuration_resource_device_type_specific_config;
  readonly stripe_t600?: Stripeterminal_configuration_configuration_resource_device_type_specific_config;
  readonly tipping?: Stripeterminal_configuration_configuration_resource_tipping;
  readonly verifone_m425?: Stripeterminal_configuration_configuration_resource_device_type_specific_config;
  readonly verifone_p400?: Stripeterminal_configuration_configuration_resource_device_type_specific_config;
  readonly verifone_p630?: Stripeterminal_configuration_configuration_resource_device_type_specific_config;
  readonly verifone_ux700?: Stripeterminal_configuration_configuration_resource_device_type_specific_config;
  readonly verifone_v660p?: Stripeterminal_configuration_configuration_resource_device_type_specific_config;
  readonly wifi?: Stripeterminal_configuration_configuration_resource_wifi_config;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripelegal_entity_person_verification: Schema.Codec<Stripelegal_entity_person_verification> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripelegal_entity_person_verification> =>
      Schema.StructWithRest(
        Schema.Struct({
          additional_document: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripelegal_entity_person_verification_document,
              ]).annotate({
                description:
                  "A document showing address, either a passport, local ID card, or utility bill from a well-known utility company.",
              }),
              Schema.Null,
            ]),
          ),
          details: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  'A user-displayable string describing the verification state for the person. For example, this may say "Provided identity information could not be verified".',
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          details_code: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "One of `document_address_mismatch`, `document_dob_mismatch`, `document_duplicate_type`, `document_id_number_mismatch`, `document_name_mismatch`, `document_nationality_mismatch`, `failed_keyed_identity`, or `failed_other`. A machine-readable code specifying the verification state for the person.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          document: Schema.optionalKey(
            Stripelegal_entity_person_verification_document,
          ),
          status: Schema.String.annotate({
            description:
              "The state of verification for the person. Possible values are `unverified`, `pending`, or `verified`. Please refer [guide](https://docs.stripe.com/connect/handling-api-verification) to handle verification updates.",
          }).check(Schema.isMaxCodePoints(5000)),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripelegal_entity_person_verification",
        title: "LegalEntityPersonVerification",
        description: "",
      }),
  );
export type Stripelegal_entity_person_verification = {
  readonly additional_document?:
    | Stripelegal_entity_person_verification_document
    | typeof Schema.Null.Type;
  readonly details?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly details_code?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly document?: Stripelegal_entity_person_verification_document;
  readonly status: typeof Schema.String.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripelegal_entity_company_verification: Schema.Codec<Stripelegal_entity_company_verification> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripelegal_entity_company_verification> =>
      Schema.StructWithRest(
        Schema.Struct({
          document: Stripelegal_entity_company_verification_document,
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripelegal_entity_company_verification",
        title: "LegalEntityCompanyVerification",
        description: "",
      }),
  );
export type Stripelegal_entity_company_verification = {
  readonly document: Stripelegal_entity_company_verification_document;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripefunding_instructions_bank_transfer: Schema.Codec<Stripefunding_instructions_bank_transfer> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripefunding_instructions_bank_transfer> =>
      Schema.StructWithRest(
        Schema.Struct({
          country: Schema.String.annotate({
            description: "The country of the bank account to fund",
          }).check(Schema.isMaxCodePoints(5000)),
          financial_addresses: Schema.Array(
            Stripefunding_instructions_bank_transfer_financial_address,
          ).annotate({
            description:
              "A list of financial addresses that can be used to fund a particular balance",
          }),
          type: Schema.Union([
            Schema.Literal("eu_bank_transfer"),
            Schema.Literal("jp_bank_transfer"),
          ]).annotate({ description: "The bank_transfer type" }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripefunding_instructions_bank_transfer",
        title: "FundingInstructionsBankTransfer",
        description: "",
      }),
  );
export type Stripefunding_instructions_bank_transfer = {
  readonly country: typeof Schema.String.Type;
  readonly financial_addresses: ReadonlyArray<Stripefunding_instructions_bank_transfer_financial_address>;
  readonly type: "eu_bank_transfer" | "jp_bank_transfer";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepromotion_code: Schema.Codec<Stripepromotion_code> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepromotion_code> =>
      Schema.StructWithRest(
        Schema.Struct({
          active: Schema.Boolean.annotate({
            description:
              "Whether the promotion code is currently active. A promotion code is only active if the coupon is also valid.",
          }),
          code: Schema.String.annotate({
            description:
              "The customer-facing code. Regardless of case, this code must be unique across all active promotion codes for each customer. Valid characters are lower case letters (a-z), upper case letters (A-Z), digits (0-9), and dashes (-).",
          }).check(Schema.isMaxCodePoints(5000)),
          created: Schema.Number.annotate({
            description:
              "Time at which the object was created. Measured in seconds since the Unix epoch.",
            format: "unix-time",
          }).check(Schema.isInt()),
          customer: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.suspend(
                  (): Schema.Codec<Stripecustomer> => Stripecustomer,
                ),
                Stripedeleted_customer,
              ]).annotate({
                description: "The customer who can use this promotion code.",
              }),
              Schema.Null,
            ]),
          ),
          customer_account: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The account representing the customer who can use this promotion code.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          expires_at: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "Date at which the promotion code can no longer be redeemed.",
                format: "unix-time",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.",
          }),
          max_redemptions: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "Maximum number of times this promotion code can be redeemed.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          metadata: Schema.optionalKey(
            Schema.Union([
              Schema.Record(
                Schema.String,
                Schema.String.check(Schema.isMaxCodePoints(500)),
              ).annotate({
                description:
                  "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
              }),
              Schema.Null,
            ]),
          ),
          object: Schema.Literal("promotion_code").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          promotion: Stripepromotion_codes_resource_promotion,
          restrictions: Stripepromotion_codes_resource_restrictions,
          times_redeemed: Schema.Number.annotate({
            description: "Number of times this promotion code has been used.",
          }).check(Schema.isInt()),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripepromotion_code",
        title: "Promotion Code",
        description:
          "A Promotion Code represents a customer-redeemable code for an underlying promotion.\nYou can create multiple codes for a single promotion.\n\nIf you enable promotion codes in your [customer portal configuration](https://docs.stripe.com/customer-management/configure-portal), then customers can redeem a code themselves when updating a subscription in the portal.\nCustomers can also view the currently active promotion codes and coupons on each of their subscriptions in the portal.",
      }),
  );
export type Stripepromotion_code = {
  readonly active: typeof Schema.Boolean.Type;
  readonly code: typeof Schema.String.Type;
  readonly created: typeof Schema.Number.Type;
  readonly customer?:
    | (typeof Schema.String.Type | Stripecustomer | Stripedeleted_customer)
    | typeof Schema.Null.Type;
  readonly customer_account?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly expires_at?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly id: typeof Schema.String.Type;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly max_redemptions?:
    | typeof Schema.Number.Type
    | typeof Schema.Null.Type;
  readonly metadata?:
    | Readonly<Record<typeof Schema.String.Type, typeof Schema.String.Type>>
    | typeof Schema.Null.Type;
  readonly object: "promotion_code";
  readonly promotion: Stripepromotion_codes_resource_promotion;
  readonly restrictions: Stripepromotion_codes_resource_restrictions;
  readonly times_redeemed: typeof Schema.Number.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeclimate_order: Schema.Codec<Stripeclimate_order> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeclimate_order> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount_fees: Schema.Number.annotate({
            description:
              "Total amount of [Frontier](https://frontierclimate.com/)'s service fees in the currency's smallest unit.",
          }).check(Schema.isInt()),
          amount_subtotal: Schema.Number.annotate({
            description:
              "Total amount of the carbon removal in the currency's smallest unit.",
          }).check(Schema.isInt()),
          amount_total: Schema.Number.annotate({
            description:
              "Total amount of the order including fees in the currency's smallest unit.",
          }).check(Schema.isInt()),
          beneficiary: Schema.optionalKey(Stripeclimate_removals_beneficiary),
          canceled_at: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "Time at which the order was canceled. Measured in seconds since the Unix epoch.",
                format: "unix-time",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          cancellation_reason: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("expired"),
                Schema.Literal("product_unavailable"),
                Schema.Literal("requested"),
              ]).annotate({
                description: "Reason for the cancellation of this order.",
              }),
              Schema.Null,
            ]),
          ),
          certificate: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "For delivered orders, a URL to a delivery certificate for the order.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          confirmed_at: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "Time at which the order was confirmed. Measured in seconds since the Unix epoch.",
                format: "unix-time",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          created: Schema.Number.annotate({
            description:
              "Time at which the object was created. Measured in seconds since the Unix epoch.",
            format: "unix-time",
          }).check(Schema.isInt()),
          currency: Schema.String.annotate({
            description:
              "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase, representing the currency for this order.",
          }).check(Schema.isMaxCodePoints(5000)),
          delayed_at: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "Time at which the order's expected_delivery_year was delayed. Measured in seconds since the Unix epoch.",
                format: "unix-time",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          delivered_at: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "Time at which the order was delivered. Measured in seconds since the Unix epoch.",
                format: "unix-time",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          delivery_details: Schema.Array(
            Stripeclimate_removals_order_deliveries,
          ).annotate({
            description:
              "Details about the delivery of carbon removal for this order.",
          }),
          expected_delivery_year: Schema.Number.annotate({
            description:
              "The year this order is expected to be delivered. If the year is in the past, the order is a spot purchase and will be delivered within 30 days of purchase.",
          }).check(Schema.isInt()),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          livemode: Schema.Boolean.annotate({
            description:
              "Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.",
          }),
          metadata: Schema.Record(
            Schema.String,
            Schema.String.check(Schema.isMaxCodePoints(500)),
          ).annotate({
            description:
              "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
          }),
          metric_tons: Schema.String.annotate({
            description:
              "Quantity of carbon removal that is included in this order.",
            format: "decimal",
          }),
          object: Schema.Literal("climate.order").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          product: Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Stripeclimate_product,
          ]).annotate({
            description:
              "Unique ID for the Climate `Product` this order is purchasing.",
          }),
          product_substituted_at: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "Time at which the order's product was substituted for a different product. Measured in seconds since the Unix epoch.",
                format: "unix-time",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          status: Schema.Union([
            Schema.Literal("awaiting_funds"),
            Schema.Literal("canceled"),
            Schema.Literal("confirmed"),
            Schema.Literal("delivered"),
            Schema.Literal("open"),
          ]).annotate({ description: "The current status of this order." }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeclimate.order",
        title: "Climate order",
        description:
          "Orders represent your intent to purchase a particular Climate product. When you create an order, the\npayment is deducted from your merchant balance.",
      }),
  );
export type Stripeclimate_order = {
  readonly amount_fees: typeof Schema.Number.Type;
  readonly amount_subtotal: typeof Schema.Number.Type;
  readonly amount_total: typeof Schema.Number.Type;
  readonly beneficiary?: Stripeclimate_removals_beneficiary;
  readonly canceled_at?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly cancellation_reason?:
    | ("expired" | "product_unavailable" | "requested")
    | typeof Schema.Null.Type;
  readonly certificate?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly confirmed_at?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly created: typeof Schema.Number.Type;
  readonly currency: typeof Schema.String.Type;
  readonly delayed_at?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly delivered_at?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly delivery_details: ReadonlyArray<Stripeclimate_removals_order_deliveries>;
  readonly expected_delivery_year: typeof Schema.Number.Type;
  readonly id: typeof Schema.String.Type;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly metadata: Readonly<
    Record<typeof Schema.String.Type, typeof Schema.String.Type>
  >;
  readonly metric_tons: typeof Schema.String.Type;
  readonly object: "climate.order";
  readonly product: typeof Schema.String.Type | Stripeclimate_product;
  readonly product_substituted_at?:
    | typeof Schema.Number.Type
    | typeof Schema.Null.Type;
  readonly status:
    | "awaiting_funds"
    | "canceled"
    | "confirmed"
    | "delivered"
    | "open";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeidentity_verification_session: Schema.Codec<Stripeidentity_verification_session> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeidentity_verification_session> =>
      Schema.StructWithRest(
        Schema.Struct({
          client_reference_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "A string to reference this user. This can be a customer ID, a session ID, or similar, and can be used to reconcile this verification with your internal systems.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          client_secret: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The short-lived client secret used by Stripe.js to [show a verification modal](https://docs.stripe.com/js/identity/modal) inside your app. This client secret expires after 24 hours and can only be used once. Don\u2019t store it, log it, embed it in a URL, or expose it to anyone other than the user. Make sure that you have TLS enabled on any page that includes the client secret. Refer to our docs on [passing the client secret to the frontend](https://docs.stripe.com/identity/verification-sessions#client-secret) to learn more.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          created: Schema.Number.annotate({
            description:
              "Time at which the object was created. Measured in seconds since the Unix epoch.",
            format: "unix-time",
          }).check(Schema.isInt()),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          last_error: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripegelato_session_last_error]).annotate({
                description:
                  "If present, this property tells you the last error encountered when processing the verification.",
              }),
              Schema.Null,
            ]),
          ),
          last_verification_report: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripeidentity_verification_report,
              ]).annotate({
                description:
                  "ID of the most recent VerificationReport. [Learn more about accessing detailed verification results.](https://docs.stripe.com/identity/verification-sessions#results)",
              }),
              Schema.Null,
            ]),
          ),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.",
          }),
          metadata: Schema.Record(
            Schema.String,
            Schema.String.check(Schema.isMaxCodePoints(500)),
          ).annotate({
            description:
              "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
          }),
          object: Schema.Literal("identity.verification_session").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          options: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripegelato_verification_session_options,
              ]).annotate({
                description:
                  "A set of options for the session\u2019s verification checks.",
              }),
              Schema.Null,
            ]),
          ),
          provided_details: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripegelato_provided_details]).annotate({
                description:
                  "Details provided about the user being verified. These details may be shown to the user.",
              }),
              Schema.Null,
            ]),
          ),
          redaction: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeverification_session_redaction]).annotate({
                description:
                  "Redaction status of this VerificationSession. If the VerificationSession is not redacted, this field will be null.",
              }),
              Schema.Null,
            ]),
          ),
          related_customer: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Customer ID" }).check(
                Schema.isMaxCodePoints(5000),
              ),
              Schema.Null,
            ]),
          ),
          related_customer_account: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The ID of the Account representing a customer.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          related_person: Schema.optionalKey(Stripegelato_related_person),
          status: Schema.Union([
            Schema.Literal("canceled"),
            Schema.Literal("processing"),
            Schema.Literal("requires_input"),
            Schema.Literal("verified"),
          ]).annotate({
            description:
              "Status of this VerificationSession. [Learn more about the lifecycle of sessions](https://docs.stripe.com/identity/how-sessions-work).",
          }),
          type: Schema.Union([
            Schema.Literal("document"),
            Schema.Literal("id_number"),
            Schema.Literal("verification_flow"),
          ]).annotate({
            description:
              "The type of [verification check](https://docs.stripe.com/identity/verification-checks) to be performed.",
          }),
          url: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The short-lived URL that you use to redirect a user to Stripe to submit their identity information. This URL expires after 48 hours and can only be used once. Don\u2019t store it, log it, send it in emails or expose it to anyone other than the user. Refer to our docs on [verifying identity documents](https://docs.stripe.com/identity/verify-identity-documents?platform=web&type=redirect) to learn how to redirect users to Stripe.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          verification_flow: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The configuration token of a verification flow from the dashboard.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          verified_outputs: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripegelato_verified_outputs]).annotate({
                description: "The user\u2019s verified data.",
              }),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeidentity.verification_session",
        title: "VerificationSession",
        description:
          "A VerificationSession guides you through the process of collecting and verifying the identities\nof your users. It contains details about the type of verification, such as what [verification\ncheck](/docs/identity/verification-checks) to perform. Only create one VerificationSession for\neach verification in your system.\n\nA VerificationSession transitions through [multiple\nstatuses](/docs/identity/how-sessions-work) throughout its lifetime as it progresses through\nthe verification flow. The VerificationSession contains the user's verified data after\nverification checks are complete.\n\nRelated guide: [The Verification Sessions API](https://docs.stripe.com/identity/verification-sessions)",
      }),
  );
export type Stripeidentity_verification_session = {
  readonly client_reference_id?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly client_secret?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly created: typeof Schema.Number.Type;
  readonly id: typeof Schema.String.Type;
  readonly last_error?:
    | Stripegelato_session_last_error
    | typeof Schema.Null.Type;
  readonly last_verification_report?:
    | (typeof Schema.String.Type | Stripeidentity_verification_report)
    | typeof Schema.Null.Type;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly metadata: Readonly<
    Record<typeof Schema.String.Type, typeof Schema.String.Type>
  >;
  readonly object: "identity.verification_session";
  readonly options?:
    | Stripegelato_verification_session_options
    | typeof Schema.Null.Type;
  readonly provided_details?:
    | Stripegelato_provided_details
    | typeof Schema.Null.Type;
  readonly redaction?:
    | Stripeverification_session_redaction
    | typeof Schema.Null.Type;
  readonly related_customer?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly related_customer_account?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly related_person?: Stripegelato_related_person;
  readonly status: "canceled" | "processing" | "requires_input" | "verified";
  readonly type: "document" | "id_number" | "verification_flow";
  readonly url?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly verification_flow?: typeof Schema.String.Type;
  readonly verified_outputs?:
    | Stripegelato_verified_outputs
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripecheckout_session_payment_method_options: Schema.Codec<Stripecheckout_session_payment_method_options> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripecheckout_session_payment_method_options> =>
      Schema.StructWithRest(
        Schema.Struct({
          acss_debit: Schema.optionalKey(
            Stripecheckout_acss_debit_payment_method_options,
          ),
          affirm: Schema.optionalKey(
            Stripecheckout_affirm_payment_method_options,
          ),
          afterpay_clearpay: Schema.optionalKey(
            Stripecheckout_afterpay_clearpay_payment_method_options,
          ),
          alipay: Schema.optionalKey(
            Stripecheckout_alipay_payment_method_options,
          ),
          alma: Schema.optionalKey(Stripecheckout_alma_payment_method_options),
          amazon_pay: Schema.optionalKey(
            Stripecheckout_amazon_pay_payment_method_options,
          ),
          au_becs_debit: Schema.optionalKey(
            Stripecheckout_au_becs_debit_payment_method_options,
          ),
          bacs_debit: Schema.optionalKey(
            Stripecheckout_bacs_debit_payment_method_options,
          ),
          bancontact: Schema.optionalKey(
            Stripecheckout_bancontact_payment_method_options,
          ),
          billie: Schema.optionalKey(
            Stripecheckout_billie_payment_method_options,
          ),
          boleto: Schema.optionalKey(
            Stripecheckout_boleto_payment_method_options,
          ),
          card: Schema.optionalKey(Stripecheckout_card_payment_method_options),
          cashapp: Schema.optionalKey(
            Stripecheckout_cashapp_payment_method_options,
          ),
          customer_balance: Schema.optionalKey(
            Stripecheckout_customer_balance_payment_method_options,
          ),
          eps: Schema.optionalKey(Stripecheckout_eps_payment_method_options),
          fpx: Schema.optionalKey(Stripecheckout_fpx_payment_method_options),
          giropay: Schema.optionalKey(
            Stripecheckout_giropay_payment_method_options,
          ),
          grabpay: Schema.optionalKey(
            Stripecheckout_grab_pay_payment_method_options,
          ),
          ideal: Schema.optionalKey(
            Stripecheckout_ideal_payment_method_options,
          ),
          kakao_pay: Schema.optionalKey(
            Stripecheckout_kakao_pay_payment_method_options,
          ),
          klarna: Schema.optionalKey(
            Stripecheckout_klarna_payment_method_options,
          ),
          konbini: Schema.optionalKey(
            Stripecheckout_konbini_payment_method_options,
          ),
          kr_card: Schema.optionalKey(
            Stripecheckout_kr_card_payment_method_options,
          ),
          link: Schema.optionalKey(Stripecheckout_link_payment_method_options),
          mobilepay: Schema.optionalKey(
            Stripecheckout_mobilepay_payment_method_options,
          ),
          multibanco: Schema.optionalKey(
            Stripecheckout_multibanco_payment_method_options,
          ),
          naver_pay: Schema.optionalKey(
            Stripecheckout_naver_pay_payment_method_options,
          ),
          oxxo: Schema.optionalKey(Stripecheckout_oxxo_payment_method_options),
          p24: Schema.optionalKey(Stripecheckout_p24_payment_method_options),
          payco: Schema.optionalKey(
            Stripecheckout_payco_payment_method_options,
          ),
          paynow: Schema.optionalKey(
            Stripecheckout_paynow_payment_method_options,
          ),
          paypal: Schema.optionalKey(
            Stripecheckout_paypal_payment_method_options,
          ),
          payto: Schema.optionalKey(
            Stripecheckout_payto_payment_method_options,
          ),
          pix: Schema.optionalKey(Stripecheckout_pix_payment_method_options),
          revolut_pay: Schema.optionalKey(
            Stripecheckout_revolut_pay_payment_method_options,
          ),
          samsung_pay: Schema.optionalKey(
            Stripecheckout_samsung_pay_payment_method_options,
          ),
          satispay: Schema.optionalKey(
            Stripecheckout_satispay_payment_method_options,
          ),
          scalapay: Schema.optionalKey(
            Stripecheckout_scalapay_payment_method_options,
          ),
          sepa_debit: Schema.optionalKey(
            Stripecheckout_sepa_debit_payment_method_options,
          ),
          sequra: Schema.optionalKey(
            Stripecheckout_sequra_payment_method_options,
          ),
          sofort: Schema.optionalKey(
            Stripecheckout_sofort_payment_method_options,
          ),
          sunbit: Schema.optionalKey(
            Stripecheckout_sunbit_payment_method_options,
          ),
          swish: Schema.optionalKey(
            Stripecheckout_swish_payment_method_options,
          ),
          twint: Schema.optionalKey(
            Stripecheckout_twint_payment_method_options,
          ),
          upi: Schema.optionalKey(Stripecheckout_upi_payment_method_options),
          us_bank_account: Schema.optionalKey(
            Stripecheckout_us_bank_account_payment_method_options,
          ),
          wechat_pay: Schema.optionalKey(
            Stripecheckout_wechat_pay_payment_method_options,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripecheckout_session_payment_method_options",
        title: "CheckoutSessionPaymentMethodOptions",
        description: "",
      }),
  );
export type Stripecheckout_session_payment_method_options = {
  readonly acss_debit?: Stripecheckout_acss_debit_payment_method_options;
  readonly affirm?: Stripecheckout_affirm_payment_method_options;
  readonly afterpay_clearpay?: Stripecheckout_afterpay_clearpay_payment_method_options;
  readonly alipay?: Stripecheckout_alipay_payment_method_options;
  readonly alma?: Stripecheckout_alma_payment_method_options;
  readonly amazon_pay?: Stripecheckout_amazon_pay_payment_method_options;
  readonly au_becs_debit?: Stripecheckout_au_becs_debit_payment_method_options;
  readonly bacs_debit?: Stripecheckout_bacs_debit_payment_method_options;
  readonly bancontact?: Stripecheckout_bancontact_payment_method_options;
  readonly billie?: Stripecheckout_billie_payment_method_options;
  readonly boleto?: Stripecheckout_boleto_payment_method_options;
  readonly card?: Stripecheckout_card_payment_method_options;
  readonly cashapp?: Stripecheckout_cashapp_payment_method_options;
  readonly customer_balance?: Stripecheckout_customer_balance_payment_method_options;
  readonly eps?: Stripecheckout_eps_payment_method_options;
  readonly fpx?: Stripecheckout_fpx_payment_method_options;
  readonly giropay?: Stripecheckout_giropay_payment_method_options;
  readonly grabpay?: Stripecheckout_grab_pay_payment_method_options;
  readonly ideal?: Stripecheckout_ideal_payment_method_options;
  readonly kakao_pay?: Stripecheckout_kakao_pay_payment_method_options;
  readonly klarna?: Stripecheckout_klarna_payment_method_options;
  readonly konbini?: Stripecheckout_konbini_payment_method_options;
  readonly kr_card?: Stripecheckout_kr_card_payment_method_options;
  readonly link?: Stripecheckout_link_payment_method_options;
  readonly mobilepay?: Stripecheckout_mobilepay_payment_method_options;
  readonly multibanco?: Stripecheckout_multibanco_payment_method_options;
  readonly naver_pay?: Stripecheckout_naver_pay_payment_method_options;
  readonly oxxo?: Stripecheckout_oxxo_payment_method_options;
  readonly p24?: Stripecheckout_p24_payment_method_options;
  readonly payco?: Stripecheckout_payco_payment_method_options;
  readonly paynow?: Stripecheckout_paynow_payment_method_options;
  readonly paypal?: Stripecheckout_paypal_payment_method_options;
  readonly payto?: Stripecheckout_payto_payment_method_options;
  readonly pix?: Stripecheckout_pix_payment_method_options;
  readonly revolut_pay?: Stripecheckout_revolut_pay_payment_method_options;
  readonly samsung_pay?: Stripecheckout_samsung_pay_payment_method_options;
  readonly satispay?: Stripecheckout_satispay_payment_method_options;
  readonly scalapay?: Stripecheckout_scalapay_payment_method_options;
  readonly sepa_debit?: Stripecheckout_sepa_debit_payment_method_options;
  readonly sequra?: Stripecheckout_sequra_payment_method_options;
  readonly sofort?: Stripecheckout_sofort_payment_method_options;
  readonly sunbit?: Stripecheckout_sunbit_payment_method_options;
  readonly swish?: Stripecheckout_swish_payment_method_options;
  readonly twint?: Stripecheckout_twint_payment_method_options;
  readonly upi?: Stripecheckout_upi_payment_method_options;
  readonly us_bank_account?: Stripecheckout_us_bank_account_payment_method_options;
  readonly wechat_pay?: Stripecheckout_wechat_pay_payment_method_options;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripemandate: Schema.Codec<Stripemandate> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripemandate> =>
      Schema.StructWithRest(
        Schema.Struct({
          customer_acceptance: Stripecustomer_acceptance,
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.",
          }),
          multi_use: Schema.optionalKey(Stripemandate_multi_use),
          object: Schema.Literal("mandate").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          on_behalf_of: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The account (if any) that the mandate is intended for.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          payment_method: Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Schema.suspend(
              (): Schema.Codec<Stripepayment_method> => Stripepayment_method,
            ),
          ]).annotate({
            description:
              "ID of the payment method associated with this mandate.",
          }),
          payment_method_details: Stripemandate_payment_method_details,
          single_use: Schema.optionalKey(Stripemandate_single_use),
          status: Schema.Union([
            Schema.Literal("active"),
            Schema.Literal("inactive"),
            Schema.Literal("pending"),
          ]).annotate({
            description:
              "The mandate status indicates whether or not you can use it to initiate a payment.",
          }),
          type: Schema.Union([
            Schema.Literal("multi_use"),
            Schema.Literal("single_use"),
          ]).annotate({ description: "The type of the mandate." }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripemandate",
        title: "Mandate",
        description:
          "A Mandate is a record of the permission that your customer gives you to debit their payment method.",
      }),
  );
export type Stripemandate = {
  readonly customer_acceptance: Stripecustomer_acceptance;
  readonly id: typeof Schema.String.Type;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly multi_use?: Stripemandate_multi_use;
  readonly object: "mandate";
  readonly on_behalf_of?: typeof Schema.String.Type;
  readonly payment_method: typeof Schema.String.Type | Stripepayment_method;
  readonly payment_method_details: Stripemandate_payment_method_details;
  readonly single_use?: Stripemandate_single_use;
  readonly status: "active" | "inactive" | "pending";
  readonly type: "multi_use" | "single_use";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeterminal_reader_reader_resource_collect_inputs_action: Schema.Codec<Stripeterminal_reader_reader_resource_collect_inputs_action> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeterminal_reader_reader_resource_collect_inputs_action> =>
      Schema.StructWithRest(
        Schema.Struct({
          inputs: Schema.Array(
            Stripeterminal_reader_reader_resource_input,
          ).annotate({ description: "List of inputs to be collected." }),
          metadata: Schema.optionalKey(
            Schema.Union([
              Schema.Record(
                Schema.String,
                Schema.String.check(Schema.isMaxCodePoints(500)),
              ).annotate({
                description:
                  "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
              }),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier:
          "Stripeterminal_reader_reader_resource_collect_inputs_action",
        title: "CollectInputsAction",
        description: "Represents a reader action to collect customer inputs",
      }),
  );
export type Stripeterminal_reader_reader_resource_collect_inputs_action = {
  readonly inputs: ReadonlyArray<Stripeterminal_reader_reader_resource_input>;
  readonly metadata?:
    | Readonly<Record<typeof Schema.String.Type, typeof Schema.String.Type>>
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeperson: Schema.Codec<Stripeperson> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeperson> =>
      Schema.StructWithRest(
        Schema.Struct({
          account: Schema.String.annotate({
            description: "The account the person is associated with.",
          }).check(Schema.isMaxCodePoints(5000)),
          additional_tos_acceptances: Schema.optionalKey(
            Stripeperson_additional_tos_acceptances,
          ),
          address: Schema.optionalKey(Stripeaddress),
          address_kana: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripelegal_entity_japan_address]).annotate({
                description:
                  "The Kana variation of the person's address (Japan only).",
              }),
              Schema.Null,
            ]),
          ),
          address_kanji: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripelegal_entity_japan_address]).annotate({
                description:
                  "The Kanji variation of the person's address (Japan only).",
              }),
              Schema.Null,
            ]),
          ),
          created: Schema.Number.annotate({
            description:
              "Time at which the object was created. Measured in seconds since the Unix epoch.",
            format: "unix-time",
          }).check(Schema.isInt()),
          dob: Schema.optionalKey(Stripelegal_entity_dob),
          email: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The person's email address. Also available for accounts where [controller.requirement_collection](/api/accounts/object#account_object-controller-requirement_collection) is `stripe`.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          first_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The person's first name. Also available for accounts where [controller.requirement_collection](/api/accounts/object#account_object-controller-requirement_collection) is `stripe`.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          first_name_kana: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The Kana variation of the person's first name (Japan only). Also available for accounts where [controller.requirement_collection](/api/accounts/object#account_object-controller-requirement_collection) is `stripe`.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          first_name_kanji: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The Kanji variation of the person's first name (Japan only). Also available for accounts where [controller.requirement_collection](/api/accounts/object#account_object-controller-requirement_collection) is `stripe`.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          full_name_aliases: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ).annotate({
              description:
                "A list of alternate names or aliases that the person is known by. Also available for accounts where [controller.requirement_collection](/api/accounts/object#account_object-controller-requirement_collection) is `stripe`.",
            }),
          ),
          future_requirements: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeperson_future_requirements]).annotate({
                description:
                  "Information about the [upcoming new requirements for this person](https://docs.stripe.com/connect/custom-accounts/future-requirements), including what information needs to be collected, and by when.",
              }),
              Schema.Null,
            ]),
          ),
          gender: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "The person's gender." }),
              Schema.Null,
            ]),
          ),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          id_number_provided: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether the person's `id_number` was provided. True if either the full ID number was provided or if only the required part of the ID number was provided (ex. last four of an individual's SSN for the US indicated by `ssn_last_4_provided`).",
            }),
          ),
          id_number_secondary_provided: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether the person's `id_number_secondary` was provided.",
            }),
          ),
          last_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The person's last name. Also available for accounts where [controller.requirement_collection](/api/accounts/object#account_object-controller-requirement_collection) is `stripe`.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          last_name_kana: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The Kana variation of the person's last name (Japan only). Also available for accounts where [controller.requirement_collection](/api/accounts/object#account_object-controller-requirement_collection) is `stripe`.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          last_name_kanji: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The Kanji variation of the person's last name (Japan only). Also available for accounts where [controller.requirement_collection](/api/accounts/object#account_object-controller-requirement_collection) is `stripe`.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          maiden_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The person's maiden name.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.check(Schema.isMaxCodePoints(500)),
            ).annotate({
              description:
                "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
            }),
          ),
          nationality: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The country where the person is a national.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          object: Schema.Literal("person").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          phone: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The person's phone number.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          political_exposure: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("existing"),
              Schema.Literal("none"),
            ]).annotate({
              description:
                "Indicates if the person or any of their representatives, family members, or other closely related persons, declares that they hold or have held an important public job or function, in any jurisdiction.",
            }),
          ),
          registered_address: Schema.optionalKey(Stripeaddress),
          relationship: Schema.optionalKey(Stripeperson_relationship),
          requirements: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeperson_requirements]).annotate({
                description:
                  "Information about the requirements for this person, including what information needs to be collected, and by when.",
              }),
              Schema.Null,
            ]),
          ),
          ssn_last_4_provided: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether the last four digits of the person's Social Security number have been provided (U.S. only).",
            }),
          ),
          us_cfpb_data: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeperson_us_cfpb_data]).annotate({
                description: "Demographic data related to the person.",
              }),
              Schema.Null,
            ]),
          ),
          verification: Schema.optionalKey(
            Stripelegal_entity_person_verification,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeperson",
        title: "Person",
        description:
          "This is an object representing a person associated with a Stripe account.\n\nA platform can only access a subset of data in a person for an account where [account.controller.requirement_collection](/api/accounts/object#account_object-controller-requirement_collection) is `stripe`, which includes Standard and Express accounts, after creating an Account Link or Account Session to start Connect onboarding.\n\nSee the [Standard onboarding](/connect/standard-accounts) or [Express onboarding](/connect/express-accounts) documentation for information about prefilling information and account onboarding steps. Learn more about [handling identity verification with the API](/connect/handling-api-verification#person-information).",
      }),
  );
export type Stripeperson = {
  readonly account: typeof Schema.String.Type;
  readonly additional_tos_acceptances?: Stripeperson_additional_tos_acceptances;
  readonly address?: Stripeaddress;
  readonly address_kana?:
    | Stripelegal_entity_japan_address
    | typeof Schema.Null.Type;
  readonly address_kanji?:
    | Stripelegal_entity_japan_address
    | typeof Schema.Null.Type;
  readonly created: typeof Schema.Number.Type;
  readonly dob?: Stripelegal_entity_dob;
  readonly email?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly first_name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly first_name_kana?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly first_name_kanji?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly full_name_aliases?: ReadonlyArray<typeof Schema.String.Type>;
  readonly future_requirements?:
    | Stripeperson_future_requirements
    | typeof Schema.Null.Type;
  readonly gender?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly id: typeof Schema.String.Type;
  readonly id_number_provided?: typeof Schema.Boolean.Type;
  readonly id_number_secondary_provided?: typeof Schema.Boolean.Type;
  readonly last_name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly last_name_kana?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly last_name_kanji?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly maiden_name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly metadata?: Readonly<
    Record<typeof Schema.String.Type, typeof Schema.String.Type>
  >;
  readonly nationality?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly object: "person";
  readonly phone?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly political_exposure?: "existing" | "none";
  readonly registered_address?: Stripeaddress;
  readonly relationship?: Stripeperson_relationship;
  readonly requirements?: Stripeperson_requirements | typeof Schema.Null.Type;
  readonly ssn_last_4_provided?: typeof Schema.Boolean.Type;
  readonly us_cfpb_data?: Stripeperson_us_cfpb_data | typeof Schema.Null.Type;
  readonly verification?: Stripelegal_entity_person_verification;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripelegal_entity_company: Schema.Codec<Stripelegal_entity_company> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripelegal_entity_company> =>
      Schema.StructWithRest(
        Schema.Struct({
          address: Schema.optionalKey(Stripeaddress),
          address_kana: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripelegal_entity_japan_address]).annotate({
                description:
                  "The Kana variation of the company's primary address (Japan only).",
              }),
              Schema.Null,
            ]),
          ),
          address_kanji: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripelegal_entity_japan_address]).annotate({
                description:
                  "The Kanji variation of the company's primary address (Japan only).",
              }),
              Schema.Null,
            ]),
          ),
          administrative_address: Schema.optionalKey(Stripeaddress),
          directors_provided: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether the company's directors have been provided. This Boolean will be `true` if you've manually indicated that all directors are provided via [the `directors_provided` parameter](https://docs.stripe.com/api/accounts/update#update_account-company-directors_provided).",
            }),
          ),
          directorship_declaration: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripelegal_entity_directorship_declaration,
              ]).annotate({
                description:
                  "This hash is used to attest that the director information provided to Stripe is both current and correct.",
              }),
              Schema.Null,
            ]),
          ),
          executives_provided: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether the company's executives have been provided. This Boolean will be `true` if you've manually indicated that all executives are provided via [the `executives_provided` parameter](https://docs.stripe.com/api/accounts/update#update_account-company-executives_provided), or if Stripe determined that sufficient executives were provided.",
            }),
          ),
          export_license_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The export license ID number of the company, also referred as Import Export Code (India only).",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          export_purpose_code: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The purpose code to use for export transactions (India only).",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The company's legal name. Also available for accounts where [controller.requirement_collection](/api/accounts/object#account_object-controller-requirement_collection) is `stripe`.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          name_kana: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The Kana variation of the company's legal name (Japan only). Also available for accounts where [controller.requirement_collection](/api/accounts/object#account_object-controller-requirement_collection) is `stripe`.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          name_kanji: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The Kanji variation of the company's legal name (Japan only). Also available for accounts where [controller.requirement_collection](/api/accounts/object#account_object-controller-requirement_collection) is `stripe`.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          owners_provided: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether the company's owners have been provided. This Boolean will be `true` if you've manually indicated that all owners are provided via [the `owners_provided` parameter](https://docs.stripe.com/api/accounts/update#update_account-company-owners_provided), or if Stripe determined that sufficient owners were provided. Stripe determines ownership requirements using both the number of owners provided and their total percent ownership (calculated by adding the `percent_ownership` of each owner together).",
            }),
          ),
          ownership_declaration: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripelegal_entity_ubo_declaration]).annotate({
                description:
                  "This hash is used to attest that the beneficial owner information provided to Stripe is both current and correct.",
              }),
              Schema.Null,
            ]),
          ),
          ownership_exemption_reason: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("qualified_entity_exceeds_ownership_threshold"),
              Schema.Literal("qualifies_as_financial_institution"),
            ]).annotate({
              description:
                "This value is used to determine if a business is exempt from providing ultimate beneficial owners. See [this support article](https://support.stripe.com/questions/exemption-from-providing-ownership-details) and [changelog](https://docs.stripe.com/changelog/acacia/2025-01-27/ownership-exemption-reason-accounts-api) for more details.",
            }),
          ),
          phone: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The company's phone number (used for verification).",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          physical_address: Schema.optionalKey(Stripeaddress),
          principal_place_of_business: Schema.optionalKey(Stripeaddress),
          registration_date: Schema.optionalKey(
            Stripelegal_entity_registration_date,
          ),
          representative_declaration: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripelegal_entity_representative_declaration,
              ]).annotate({
                description:
                  "This hash is used to attest that the representative is authorized to act as the representative of their legal entity.",
              }),
              Schema.Null,
            ]),
          ),
          structure: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("free_zone_establishment"),
              Schema.Literal("free_zone_llc"),
              Schema.Literal("government_instrumentality"),
              Schema.Literal("governmental_unit"),
              Schema.Literal("incorporated_non_profit"),
              Schema.Literal("incorporated_partnership"),
              Schema.Literal("limited_liability_partnership"),
              Schema.Literal("llc"),
              Schema.Literal("multi_member_llc"),
              Schema.Literal("private_company"),
              Schema.Literal("private_corporation"),
              Schema.Literal("private_partnership"),
              Schema.Literal("public_company"),
              Schema.Literal("public_corporation"),
              Schema.Literal("public_partnership"),
              Schema.Literal("registered_charity"),
              Schema.Literal("single_member_llc"),
              Schema.Literal("sole_establishment"),
              Schema.Literal("sole_proprietorship"),
              Schema.Literal("tax_exempt_government_instrumentality"),
              Schema.Literal("unincorporated_association"),
              Schema.Literal("unincorporated_non_profit"),
              Schema.Literal("unincorporated_partnership"),
            ]).annotate({
              description:
                "The category identifying the legal structure of the company or legal entity. Also available for accounts where [controller.requirement_collection](/api/accounts/object#account_object-controller-requirement_collection) is `stripe`. See [Business structure](https://docs.stripe.com/connect/identity-verification#business-structure) for more details.",
            }),
          ),
          tax_id_provided: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether the company's business ID number was provided.",
            }),
          ),
          tax_id_registrar: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The jurisdiction in which the `tax_id` is registered (Germany-based companies only).",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          vat_id_provided: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether the company's business VAT number was provided.",
            }),
          ),
          verification: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripelegal_entity_company_verification]).annotate({
                description:
                  "Information on the verification state of the company.",
              }),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripelegal_entity_company",
        title: "LegalEntityCompany",
        description: "",
      }),
  );
export type Stripelegal_entity_company = {
  readonly address?: Stripeaddress;
  readonly address_kana?:
    | Stripelegal_entity_japan_address
    | typeof Schema.Null.Type;
  readonly address_kanji?:
    | Stripelegal_entity_japan_address
    | typeof Schema.Null.Type;
  readonly administrative_address?: Stripeaddress;
  readonly directors_provided?: typeof Schema.Boolean.Type;
  readonly directorship_declaration?:
    | Stripelegal_entity_directorship_declaration
    | typeof Schema.Null.Type;
  readonly executives_provided?: typeof Schema.Boolean.Type;
  readonly export_license_id?: typeof Schema.String.Type;
  readonly export_purpose_code?: typeof Schema.String.Type;
  readonly name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly name_kana?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly name_kanji?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly owners_provided?: typeof Schema.Boolean.Type;
  readonly ownership_declaration?:
    | Stripelegal_entity_ubo_declaration
    | typeof Schema.Null.Type;
  readonly ownership_exemption_reason?:
    | "qualified_entity_exceeds_ownership_threshold"
    | "qualifies_as_financial_institution";
  readonly phone?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly physical_address?: Stripeaddress;
  readonly principal_place_of_business?: Stripeaddress;
  readonly registration_date?: Stripelegal_entity_registration_date;
  readonly representative_declaration?:
    | Stripelegal_entity_representative_declaration
    | typeof Schema.Null.Type;
  readonly structure?:
    | "free_zone_establishment"
    | "free_zone_llc"
    | "government_instrumentality"
    | "governmental_unit"
    | "incorporated_non_profit"
    | "incorporated_partnership"
    | "limited_liability_partnership"
    | "llc"
    | "multi_member_llc"
    | "private_company"
    | "private_corporation"
    | "private_partnership"
    | "public_company"
    | "public_corporation"
    | "public_partnership"
    | "registered_charity"
    | "single_member_llc"
    | "sole_establishment"
    | "sole_proprietorship"
    | "tax_exempt_government_instrumentality"
    | "unincorporated_association"
    | "unincorporated_non_profit"
    | "unincorporated_partnership";
  readonly tax_id_provided?: typeof Schema.Boolean.Type;
  readonly tax_id_registrar?: typeof Schema.String.Type;
  readonly vat_id_provided?: typeof Schema.Boolean.Type;
  readonly verification?:
    | Stripelegal_entity_company_verification
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripetopup: Schema.Codec<Stripetopup> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripetopup> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount: Schema.Number.annotate({
            description: "Amount transferred.",
          }).check(Schema.isInt()),
          balance_transaction: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.suspend(
                  (): Schema.Codec<Stripebalance_transaction> =>
                    Stripebalance_transaction,
                ),
              ]).annotate({
                description:
                  "ID of the balance transaction that describes the impact of this top-up on your account balance. May not be specified depending on status of top-up.",
              }),
              Schema.Null,
            ]),
          ),
          created: Schema.Number.annotate({
            description:
              "Time at which the object was created. Measured in seconds since the Unix epoch.",
            format: "unix-time",
          }).check(Schema.isInt()),
          currency: Schema.String.annotate({
            description:
              "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
          }).check(Schema.isMaxCodePoints(5000)),
          description: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "An arbitrary string attached to the object. Often useful for displaying to users.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          expected_availability_date: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "Date the funds are expected to arrive in your Stripe account for payouts. This factors in delays like weekends or bank holidays. May not be specified depending on status of top-up.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          failure_code: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Error code explaining reason for top-up failure if available (see [the errors section](/api/errors) for a list of codes).",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          failure_message: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Message to user further explaining reason for top-up failure if available.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          initiated_by: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("stripe"),
                Schema.Literal("user"),
              ]).annotate({
                description:
                  "Indicates whether the top-up was initiated by Stripe or by the user.",
              }),
              Schema.Null,
            ]),
          ),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.",
          }),
          metadata: Schema.Record(
            Schema.String,
            Schema.String.check(Schema.isMaxCodePoints(500)),
          ).annotate({
            description:
              "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
          }),
          object: Schema.Literal("topup").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          payment_method: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.suspend(
                  (): Schema.Codec<Stripepayment_method> =>
                    Stripepayment_method,
                ),
              ]).annotate({
                description:
                  "The ID of a PaymentMethod representing the payment method used for the top-up. A PaymentMethod of type `us_bank_account` can be used.",
              }),
              Schema.Null,
            ]),
          ),
          payment_method_options: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripetopup_resource_payment_method_options,
              ]).annotate({
                description:
                  "Payment-method-specific configuration for this top-up.",
              }),
              Schema.Null,
            ]),
          ),
          source: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripesource]).annotate({
                description:
                  "The source field is deprecated. It might not always be present in the API response.",
              }),
              Schema.Null,
            ]),
          ),
          statement_descriptor: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Extra information about a top-up. This will appear on your source's bank statement. It must contain at least one letter.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          status: Schema.Union([
            Schema.Literal("canceled"),
            Schema.Literal("failed"),
            Schema.Literal("pending"),
            Schema.Literal("reversed"),
            Schema.Literal("succeeded"),
          ]).annotate({
            description:
              "The status of the top-up is either `canceled`, `failed`, `pending`, `reversed`, or `succeeded`.",
          }),
          transfer_group: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "A string that identifies this top-up as part of a group.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripetopup",
        title: "Top-up",
        description:
          "To top up your Stripe balance, you create a top-up object. You can retrieve\nindividual top-ups, as well as list all top-ups. Top-ups are identified by a\nunique, random ID.\n\nRelated guide: [Topping up your platform account](https://docs.stripe.com/connect/top-ups)",
      }),
  );
export type Stripetopup = {
  readonly amount: typeof Schema.Number.Type;
  readonly balance_transaction?:
    | (typeof Schema.String.Type | Stripebalance_transaction)
    | typeof Schema.Null.Type;
  readonly created: typeof Schema.Number.Type;
  readonly currency: typeof Schema.String.Type;
  readonly description?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly expected_availability_date?:
    | typeof Schema.Number.Type
    | typeof Schema.Null.Type;
  readonly failure_code?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly failure_message?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly id: typeof Schema.String.Type;
  readonly initiated_by?: ("stripe" | "user") | typeof Schema.Null.Type;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly metadata: Readonly<
    Record<typeof Schema.String.Type, typeof Schema.String.Type>
  >;
  readonly object: "topup";
  readonly payment_method?:
    | (typeof Schema.String.Type | Stripepayment_method)
    | typeof Schema.Null.Type;
  readonly payment_method_options?:
    | Stripetopup_resource_payment_method_options
    | typeof Schema.Null.Type;
  readonly source?: Stripesource | typeof Schema.Null.Type;
  readonly statement_descriptor?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly status: "canceled" | "failed" | "pending" | "reversed" | "succeeded";
  readonly transfer_group?: typeof Schema.String.Type | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripefunding_instructions: Schema.Codec<Stripefunding_instructions> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripefunding_instructions> =>
      Schema.StructWithRest(
        Schema.Struct({
          bank_transfer: Stripefunding_instructions_bank_transfer,
          currency: Schema.String.annotate({
            description:
              "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
          }).check(Schema.isMaxCodePoints(5000)),
          funding_type: Schema.Literal("bank_transfer").annotate({
            description: "The `funding_type` of the returned instructions",
          }),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.",
          }),
          object: Schema.Literal("funding_instructions").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripefunding_instructions",
        title: "Funding Instruction",
        description:
          "Each customer has a [`balance`](https://docs.stripe.com/api/customers/object#customer_object-balance) that is\nautomatically applied to future invoices and payments using the `customer_balance` payment method.\nCustomers can fund this balance by initiating a bank transfer to any account in the\n`financial_addresses` field.\nRelated guide: [Customer balance funding instructions](https://docs.stripe.com/payments/customer-balance/funding-instructions)",
      }),
  );
export type Stripefunding_instructions = {
  readonly bank_transfer: Stripefunding_instructions_bank_transfer;
  readonly currency: typeof Schema.String.Type;
  readonly funding_type: "bank_transfer";
  readonly livemode: typeof Schema.Boolean.Type;
  readonly object: "funding_instructions";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripediscount: Schema.Codec<Stripediscount> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripediscount> =>
      Schema.StructWithRest(
        Schema.Struct({
          checkout_session: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The Checkout session that this coupon is applied to, if it is applied to a particular session in payment mode. Not present for subscription mode.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          customer: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.suspend(
                  (): Schema.Codec<Stripecustomer> => Stripecustomer,
                ),
                Stripedeleted_customer,
              ]).annotate({
                description:
                  "The ID of the customer associated with this discount.",
              }),
              Schema.Null,
            ]),
          ),
          customer_account: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The ID of the account representing the customer associated with this discount.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          end: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "If the coupon has a duration of `repeating`, the date that this discount will end. If the coupon has a duration of `once` or `forever`, this attribute will be null.",
                format: "unix-time",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          id: Schema.String.annotate({
            description:
              "The ID of the discount object. Discounts can't be fetched by ID. Use `expand[]=discounts` in API calls to expand discount IDs in an array.",
          }).check(Schema.isMaxCodePoints(5000)),
          invoice: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The invoice that the discount's coupon was applied to, if it was applied directly to a particular invoice.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          invoice_item: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The invoice item `id` (or invoice line item `id` for invoice line items of type='subscription') that the discount's coupon was applied to, if it was applied directly to a particular invoice item or invoice line item.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          object: Schema.Literal("discount").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          promotion_code: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripepromotion_code,
              ]).annotate({
                description:
                  "The promotion code applied to create this discount.",
              }),
              Schema.Null,
            ]),
          ),
          source: Stripediscount_source,
          start: Schema.Number.annotate({
            description: "Date that the coupon was applied.",
            format: "unix-time",
          }).check(Schema.isInt()),
          subscription: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The subscription that this coupon is applied to, if it is applied to a particular subscription.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          subscription_item: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The subscription item that this coupon is applied to, if it is applied to a particular subscription item.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripediscount",
        title: "Discount",
        description:
          "A discount represents the actual application of a [coupon](https://docs.stripe.com/api#coupons) or [promotion code](https://docs.stripe.com/api#promotion_codes).\nIt contains information about when the discount began, when it will end, and what it is applied to.\n\nRelated guide: [Applying discounts to subscriptions](https://docs.stripe.com/billing/subscriptions/discounts)",
      }),
  );
export type Stripediscount = {
  readonly checkout_session?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly customer?:
    | (typeof Schema.String.Type | Stripecustomer | Stripedeleted_customer)
    | typeof Schema.Null.Type;
  readonly customer_account?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly end?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly id: typeof Schema.String.Type;
  readonly invoice?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly invoice_item?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly object: "discount";
  readonly promotion_code?:
    | (typeof Schema.String.Type | Stripepromotion_code)
    | typeof Schema.Null.Type;
  readonly source: Stripediscount_source;
  readonly start: typeof Schema.Number.Type;
  readonly subscription?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly subscription_item?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripedeleted_discount: Schema.Codec<Stripedeleted_discount> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripedeleted_discount> =>
      Schema.StructWithRest(
        Schema.Struct({
          checkout_session: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The Checkout session that this coupon is applied to, if it is applied to a particular session in payment mode. Not present for subscription mode.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          customer: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.suspend(
                  (): Schema.Codec<Stripecustomer> => Stripecustomer,
                ),
                Stripedeleted_customer,
              ]).annotate({
                description:
                  "The ID of the customer associated with this discount.",
              }),
              Schema.Null,
            ]),
          ),
          customer_account: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The ID of the account representing the customer associated with this discount.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          deleted: Schema.Literal(true).annotate({
            description: "Always true for a deleted object",
          }),
          id: Schema.String.annotate({
            description:
              "The ID of the discount object. Discounts can't be fetched by ID. Use `expand[]=discounts` in API calls to expand discount IDs in an array.",
          }).check(Schema.isMaxCodePoints(5000)),
          invoice: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The invoice that the discount's coupon was applied to, if it was applied directly to a particular invoice.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          invoice_item: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The invoice item `id` (or invoice line item `id` for invoice line items of type='subscription') that the discount's coupon was applied to, if it was applied directly to a particular invoice item or invoice line item.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          object: Schema.Literal("discount").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          promotion_code: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripepromotion_code,
              ]).annotate({
                description:
                  "The promotion code applied to create this discount.",
              }),
              Schema.Null,
            ]),
          ),
          source: Stripediscount_source,
          start: Schema.Number.annotate({
            description: "Date that the coupon was applied.",
            format: "unix-time",
          }).check(Schema.isInt()),
          subscription: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The subscription that this coupon is applied to, if it is applied to a particular subscription.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          subscription_item: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The subscription item that this coupon is applied to, if it is applied to a particular subscription item.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripedeleted_discount",
        title: "DeletedDiscount",
        description: "",
      }),
  );
export type Stripedeleted_discount = {
  readonly checkout_session?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly customer?:
    | (typeof Schema.String.Type | Stripecustomer | Stripedeleted_customer)
    | typeof Schema.Null.Type;
  readonly customer_account?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly deleted: true;
  readonly id: typeof Schema.String.Type;
  readonly invoice?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly invoice_item?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly object: "discount";
  readonly promotion_code?:
    | (typeof Schema.String.Type | Stripepromotion_code)
    | typeof Schema.Null.Type;
  readonly source: Stripediscount_source;
  readonly start: typeof Schema.Number.Type;
  readonly subscription?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly subscription_item?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripecredit_note_refund: Schema.Codec<Stripecredit_note_refund> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripecredit_note_refund> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount_refunded: Schema.Number.annotate({
            description:
              "Amount of the refund that applies to this credit note, in cents (or local equivalent).",
          }).check(Schema.isInt()),
          payment_record_refund: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripecredit_notes_payment_record_refund]).annotate(
                {
                  description:
                    "The PaymentRecord refund details associated with this credit note refund.",
                },
              ),
              Schema.Null,
            ]),
          ),
          refund: Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Striperefund,
          ]).annotate({ description: "ID of the refund." }),
          type: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("payment_record_refund"),
                Schema.Literal("refund"),
              ]).annotate({
                description:
                  "Type of the refund, one of `refund` or `payment_record_refund`.",
              }),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripecredit_note_refund",
        title: "Credit Note Refund",
        description: "",
      }),
  );
export type Stripecredit_note_refund = {
  readonly amount_refunded: typeof Schema.Number.Type;
  readonly payment_record_refund?:
    | Stripecredit_notes_payment_record_refund
    | typeof Schema.Null.Type;
  readonly refund: typeof Schema.String.Type | Striperefund;
  readonly type?:
    | ("payment_record_refund" | "refund")
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeinbound_transfers_payment_method_details_us_bank_account: Schema.Codec<Stripeinbound_transfers_payment_method_details_us_bank_account> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeinbound_transfers_payment_method_details_us_bank_account> =>
      Schema.StructWithRest(
        Schema.Struct({
          account_holder_type: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("company"),
                Schema.Literal("individual"),
              ]).annotate({
                description: "Account holder type: individual or company.",
              }),
              Schema.Null,
            ]),
          ),
          account_type: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("checking"),
                Schema.Literal("savings"),
              ]).annotate({
                description:
                  "Account type: checkings or savings. Defaults to checking if omitted.",
              }),
              Schema.Null,
            ]),
          ),
          bank_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Name of the bank associated with the bank account.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          fingerprint: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Uniquely identifies this particular bank account. You can use this attribute to check whether two bank accounts are the same.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          last4: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "Last four digits of the bank account number.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          mandate: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isMaxCodePoints(5000)),
              Stripemandate,
            ]).annotate({
              description: "ID of the mandate used to make this payment.",
            }),
          ),
          network: Schema.Literal("ach").annotate({
            description:
              "The network rails used. See the [docs](https://docs.stripe.com/treasury/money-movement/timelines) to learn more about money movement timelines for each network type.",
          }),
          routing_number: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "Routing number of the bank account.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier:
          "Stripeinbound_transfers_payment_method_details_us_bank_account",
        title: "inbound_transfers_payment_method_details_us_bank_account",
        description: "",
      }),
  );
export type Stripeinbound_transfers_payment_method_details_us_bank_account = {
  readonly account_holder_type?:
    | ("company" | "individual")
    | typeof Schema.Null.Type;
  readonly account_type?: ("checking" | "savings") | typeof Schema.Null.Type;
  readonly bank_name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly fingerprint?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly last4?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly mandate?: typeof Schema.String.Type | Stripemandate;
  readonly network: "ach";
  readonly routing_number?: typeof Schema.String.Type | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeoutbound_payments_payment_method_details_us_bank_account: Schema.Codec<Stripeoutbound_payments_payment_method_details_us_bank_account> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeoutbound_payments_payment_method_details_us_bank_account> =>
      Schema.StructWithRest(
        Schema.Struct({
          account_holder_type: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("company"),
                Schema.Literal("individual"),
              ]).annotate({
                description: "Account holder type: individual or company.",
              }),
              Schema.Null,
            ]),
          ),
          account_type: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("checking"),
                Schema.Literal("savings"),
              ]).annotate({
                description:
                  "Account type: checkings or savings. Defaults to checking if omitted.",
              }),
              Schema.Null,
            ]),
          ),
          bank_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Name of the bank associated with the bank account.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          fingerprint: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Uniquely identifies this particular bank account. You can use this attribute to check whether two bank accounts are the same.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          last4: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "Last four digits of the bank account number.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          mandate: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isMaxCodePoints(5000)),
              Stripemandate,
            ]).annotate({
              description: "ID of the mandate used to make this payment.",
            }),
          ),
          network: Schema.Union([
            Schema.Literal("ach"),
            Schema.Literal("us_domestic_wire"),
          ]).annotate({
            description:
              "The network rails used. See the [docs](https://docs.stripe.com/treasury/money-movement/timelines) to learn more about money movement timelines for each network type.",
          }),
          routing_number: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "Routing number of the bank account.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier:
          "Stripeoutbound_payments_payment_method_details_us_bank_account",
        title: "outbound_payments_payment_method_details_us_bank_account",
        description: "",
      }),
  );
export type Stripeoutbound_payments_payment_method_details_us_bank_account = {
  readonly account_holder_type?:
    | ("company" | "individual")
    | typeof Schema.Null.Type;
  readonly account_type?: ("checking" | "savings") | typeof Schema.Null.Type;
  readonly bank_name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly fingerprint?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly last4?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly mandate?: typeof Schema.String.Type | Stripemandate;
  readonly network: "ach" | "us_domestic_wire";
  readonly routing_number?: typeof Schema.String.Type | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeoutbound_transfers_payment_method_details_us_bank_account: Schema.Codec<Stripeoutbound_transfers_payment_method_details_us_bank_account> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeoutbound_transfers_payment_method_details_us_bank_account> =>
      Schema.StructWithRest(
        Schema.Struct({
          account_holder_type: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("company"),
                Schema.Literal("individual"),
              ]).annotate({
                description: "Account holder type: individual or company.",
              }),
              Schema.Null,
            ]),
          ),
          account_type: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("checking"),
                Schema.Literal("savings"),
              ]).annotate({
                description:
                  "Account type: checkings or savings. Defaults to checking if omitted.",
              }),
              Schema.Null,
            ]),
          ),
          bank_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Name of the bank associated with the bank account.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          fingerprint: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Uniquely identifies this particular bank account. You can use this attribute to check whether two bank accounts are the same.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          last4: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "Last four digits of the bank account number.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          mandate: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isMaxCodePoints(5000)),
              Stripemandate,
            ]).annotate({
              description: "ID of the mandate used to make this payment.",
            }),
          ),
          network: Schema.Union([
            Schema.Literal("ach"),
            Schema.Literal("us_domestic_wire"),
          ]).annotate({
            description:
              "The network rails used. See the [docs](https://docs.stripe.com/treasury/money-movement/timelines) to learn more about money movement timelines for each network type.",
          }),
          routing_number: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "Routing number of the bank account.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier:
          "Stripeoutbound_transfers_payment_method_details_us_bank_account",
        title: "outbound_transfers_payment_method_details_us_bank_account",
        description: "",
      }),
  );
export type Stripeoutbound_transfers_payment_method_details_us_bank_account = {
  readonly account_holder_type?:
    | ("company" | "individual")
    | typeof Schema.Null.Type;
  readonly account_type?: ("checking" | "savings") | typeof Schema.Null.Type;
  readonly bank_name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly fingerprint?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly last4?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly mandate?: typeof Schema.String.Type | Stripemandate;
  readonly network: "ach" | "us_domestic_wire";
  readonly routing_number?: typeof Schema.String.Type | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeline_items_discount_amount: Schema.Codec<Stripeline_items_discount_amount> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeline_items_discount_amount> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount: Schema.Number.annotate({
            description: "The amount discounted.",
          }).check(Schema.isInt()),
          discount: Stripediscount,
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeline_items_discount_amount",
        title: "LineItemsDiscountAmount",
        description: "",
      }),
  );
export type Stripeline_items_discount_amount = {
  readonly amount: typeof Schema.Number.Type;
  readonly discount: Stripediscount;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripestackable_discount_with_discount_settings_and_discount_end: Schema.Codec<Stripestackable_discount_with_discount_settings_and_discount_end> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripestackable_discount_with_discount_settings_and_discount_end> =>
      Schema.StructWithRest(
        Schema.Struct({
          coupon: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripecoupon,
              ]).annotate({
                description: "ID of the coupon to create a new discount for.",
              }),
              Schema.Null,
            ]),
          ),
          discount: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripediscount,
              ]).annotate({
                description:
                  "ID of an existing discount on the object (or one of its ancestors) to reuse.",
              }),
              Schema.Null,
            ]),
          ),
          promotion_code: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripepromotion_code,
              ]).annotate({
                description:
                  "ID of the promotion code to create a new discount for.",
              }),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier:
          "Stripestackable_discount_with_discount_settings_and_discount_end",
        title: "StackableDiscountWithDiscountSettingsAndDiscountEnd",
        description: "",
      }),
  );
export type Stripestackable_discount_with_discount_settings_and_discount_end = {
  readonly coupon?:
    | (typeof Schema.String.Type | Stripecoupon)
    | typeof Schema.Null.Type;
  readonly discount?:
    | (typeof Schema.String.Type | Stripediscount)
    | typeof Schema.Null.Type;
  readonly promotion_code?:
    | (typeof Schema.String.Type | Stripepromotion_code)
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripediscounts_resource_stackable_discount_with_discount_end: Schema.Codec<Stripediscounts_resource_stackable_discount_with_discount_end> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripediscounts_resource_stackable_discount_with_discount_end> =>
      Schema.StructWithRest(
        Schema.Struct({
          coupon: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripecoupon,
              ]).annotate({
                description: "ID of the coupon to create a new discount for.",
              }),
              Schema.Null,
            ]),
          ),
          discount: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripediscount,
              ]).annotate({
                description:
                  "ID of an existing discount on the object (or one of its ancestors) to reuse.",
              }),
              Schema.Null,
            ]),
          ),
          promotion_code: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripepromotion_code,
              ]).annotate({
                description:
                  "ID of the promotion code to create a new discount for.",
              }),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier:
          "Stripediscounts_resource_stackable_discount_with_discount_end",
        title: "DiscountsResourceStackableDiscountWithDiscountEnd",
        description: "",
      }),
  );
export type Stripediscounts_resource_stackable_discount_with_discount_end = {
  readonly coupon?:
    | (typeof Schema.String.Type | Stripecoupon)
    | typeof Schema.Null.Type;
  readonly discount?:
    | (typeof Schema.String.Type | Stripediscount)
    | typeof Schema.Null.Type;
  readonly promotion_code?:
    | (typeof Schema.String.Type | Stripepromotion_code)
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripestackable_discount_with_discount_settings: Schema.Codec<Stripestackable_discount_with_discount_settings> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripestackable_discount_with_discount_settings> =>
      Schema.StructWithRest(
        Schema.Struct({
          coupon: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripecoupon,
              ]).annotate({
                description: "ID of the coupon to create a new discount for.",
              }),
              Schema.Null,
            ]),
          ),
          discount: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripediscount,
              ]).annotate({
                description:
                  "ID of an existing discount on the object (or one of its ancestors) to reuse.",
              }),
              Schema.Null,
            ]),
          ),
          promotion_code: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripepromotion_code,
              ]).annotate({
                description:
                  "ID of the promotion code to create a new discount for.",
              }),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripestackable_discount_with_discount_settings",
        title: "StackableDiscountWithDiscountSettings",
        description: "",
      }),
  );
export type Stripestackable_discount_with_discount_settings = {
  readonly coupon?:
    | (typeof Schema.String.Type | Stripecoupon)
    | typeof Schema.Null.Type;
  readonly discount?:
    | (typeof Schema.String.Type | Stripediscount)
    | typeof Schema.Null.Type;
  readonly promotion_code?:
    | (typeof Schema.String.Type | Stripepromotion_code)
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripediscounts_resource_discount_amount: Schema.Codec<Stripediscounts_resource_discount_amount> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripediscounts_resource_discount_amount> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount: Schema.Number.annotate({
            description:
              "The amount, in cents (or local equivalent), of the discount.",
          }).check(Schema.isInt()),
          discount: Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Stripediscount,
            Stripedeleted_discount,
          ]).annotate({
            description:
              "The discount that was applied to get this discount amount.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripediscounts_resource_discount_amount",
        title: "DiscountsResourceDiscountAmount",
        description: "",
      }),
  );
export type Stripediscounts_resource_discount_amount = {
  readonly amount: typeof Schema.Number.Type;
  readonly discount:
    | typeof Schema.String.Type
    | Stripediscount
    | Stripedeleted_discount;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripecredit_notes_pretax_credit_amount: Schema.Codec<Stripecredit_notes_pretax_credit_amount> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripecredit_notes_pretax_credit_amount> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount: Schema.Number.annotate({
            description:
              "The amount, in cents (or local equivalent), of the pretax credit amount.",
          }).check(Schema.isInt()),
          credit_balance_transaction: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isMaxCodePoints(5000)),
              Stripebilling_credit_balance_transaction,
            ]).annotate({
              description:
                "The credit balance transaction that was applied to get this pretax credit amount.",
            }),
          ),
          discount: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isMaxCodePoints(5000)),
              Stripediscount,
              Stripedeleted_discount,
            ]).annotate({
              description:
                "The discount that was applied to get this pretax credit amount.",
            }),
          ),
          type: Schema.Union([
            Schema.Literal("credit_balance_transaction"),
            Schema.Literal("discount"),
          ]).annotate({
            description: "Type of the pretax credit amount referenced.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripecredit_notes_pretax_credit_amount",
        title: "CreditNotesPretaxCreditAmount",
        description: "",
      }),
  );
export type Stripecredit_notes_pretax_credit_amount = {
  readonly amount: typeof Schema.Number.Type;
  readonly credit_balance_transaction?:
    | typeof Schema.String.Type
    | Stripebilling_credit_balance_transaction;
  readonly discount?:
    | typeof Schema.String.Type
    | Stripediscount
    | Stripedeleted_discount;
  readonly type: "credit_balance_transaction" | "discount";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeterminal_reader_reader_resource_process_setup_intent_action: Schema.Codec<Stripeterminal_reader_reader_resource_process_setup_intent_action> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeterminal_reader_reader_resource_process_setup_intent_action> =>
      Schema.StructWithRest(
        Schema.Struct({
          generated_card: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "ID of a card PaymentMethod generated from the card_present PaymentMethod that may be attached to a Customer for future transactions. Only present if it was possible to generate a card PaymentMethod.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          process_config: Schema.optionalKey(
            Stripeterminal_reader_reader_resource_process_setup_config,
          ),
          setup_intent: Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Stripesetup_intent,
          ]).annotate({
            description: "Most recent SetupIntent processed by the reader.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier:
          "Stripeterminal_reader_reader_resource_process_setup_intent_action",
        title: "ProcessSetupIntentReaderAction",
        description: "Represents a reader action to process a setup intent",
      }),
  );
export type Stripeterminal_reader_reader_resource_process_setup_intent_action =
  {
    readonly generated_card?: typeof Schema.String.Type;
    readonly process_config?: Stripeterminal_reader_reader_resource_process_setup_config;
    readonly setup_intent: typeof Schema.String.Type | Stripesetup_intent;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeinbound_transfers: Schema.Codec<Stripeinbound_transfers> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeinbound_transfers> =>
      Schema.StructWithRest(
        Schema.Struct({
          billing_details: Stripetreasury_shared_resource_billing_details,
          type: Schema.Literal("us_bank_account").annotate({
            description:
              "The type of the payment method used in the InboundTransfer.",
          }),
          us_bank_account: Schema.optionalKey(
            Stripeinbound_transfers_payment_method_details_us_bank_account,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeinbound_transfers",
        title: "InboundTransfers",
        description: "",
      }),
  );
export type Stripeinbound_transfers = {
  readonly billing_details: Stripetreasury_shared_resource_billing_details;
  readonly type: "us_bank_account";
  readonly us_bank_account?: Stripeinbound_transfers_payment_method_details_us_bank_account;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeoutbound_payments_payment_method_details: Schema.Codec<Stripeoutbound_payments_payment_method_details> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeoutbound_payments_payment_method_details> =>
      Schema.StructWithRest(
        Schema.Struct({
          billing_details: Stripetreasury_shared_resource_billing_details,
          financial_account: Schema.optionalKey(
            Stripeoutbound_payments_payment_method_details_financial_account,
          ),
          type: Schema.Union([
            Schema.Literal("financial_account"),
            Schema.Literal("us_bank_account"),
          ]).annotate({
            description:
              "The type of the payment method used in the OutboundPayment.",
          }),
          us_bank_account: Schema.optionalKey(
            Stripeoutbound_payments_payment_method_details_us_bank_account,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeoutbound_payments_payment_method_details",
        title: "OutboundPaymentsPaymentMethodDetails",
        description: "",
      }),
  );
export type Stripeoutbound_payments_payment_method_details = {
  readonly billing_details: Stripetreasury_shared_resource_billing_details;
  readonly financial_account?: Stripeoutbound_payments_payment_method_details_financial_account;
  readonly type: "financial_account" | "us_bank_account";
  readonly us_bank_account?: Stripeoutbound_payments_payment_method_details_us_bank_account;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeoutbound_transfers_payment_method_details: Schema.Codec<Stripeoutbound_transfers_payment_method_details> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeoutbound_transfers_payment_method_details> =>
      Schema.StructWithRest(
        Schema.Struct({
          billing_details: Stripetreasury_shared_resource_billing_details,
          financial_account: Schema.optionalKey(
            Stripeoutbound_transfers_payment_method_details_financial_account,
          ),
          type: Schema.Union([
            Schema.Literal("financial_account"),
            Schema.Literal("us_bank_account"),
          ]).annotate({
            description:
              "The type of the payment method used in the OutboundTransfer.",
          }),
          us_bank_account: Schema.optionalKey(
            Stripeoutbound_transfers_payment_method_details_us_bank_account,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeoutbound_transfers_payment_method_details",
        title: "OutboundTransfersPaymentMethodDetails",
        description: "",
      }),
  );
export type Stripeoutbound_transfers_payment_method_details = {
  readonly billing_details: Stripetreasury_shared_resource_billing_details;
  readonly financial_account?: Stripeoutbound_transfers_payment_method_details_financial_account;
  readonly type: "financial_account" | "us_bank_account";
  readonly us_bank_account?: Stripeoutbound_transfers_payment_method_details_us_bank_account;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeitem: Schema.Codec<Stripeitem> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeitem> =>
      Schema.StructWithRest(
        Schema.Struct({
          adjustable_quantity: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeline_items_adjustable_quantity]),
              Schema.Null,
            ]),
          ),
          amount_discount: Schema.Number.annotate({
            description:
              "Total discount amount applied. If no discounts were applied, defaults to 0.",
          }).check(Schema.isInt()),
          amount_subtotal: Schema.Number.annotate({
            description: "Total before any discounts or taxes are applied.",
          }).check(Schema.isInt()),
          amount_tax: Schema.Number.annotate({
            description:
              "Total tax amount applied. If no tax was applied, defaults to 0.",
          }).check(Schema.isInt()),
          amount_total: Schema.Number.annotate({
            description: "Total after discounts and taxes.",
          }).check(Schema.isInt()),
          currency: Schema.String.annotate({
            description:
              "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
            format: "currency",
          }),
          description: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "An arbitrary string attached to the object. Often useful for displaying to users. Defaults to product name.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          discounts: Schema.optionalKey(
            Schema.Array(Stripeline_items_discount_amount).annotate({
              description: "The discounts applied to the line item.",
            }),
          ),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          metadata: Schema.optionalKey(
            Schema.Union([
              Schema.Record(
                Schema.String,
                Schema.String.check(Schema.isMaxCodePoints(500)),
              ).annotate({
                description:
                  "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
              }),
              Schema.Null,
            ]),
          ),
          object: Schema.Literal("item").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          price: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeprice]).annotate({
                description: "The price used to generate the line item.",
              }),
              Schema.Null,
            ]),
          ),
          quantity: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description: "The quantity of products being purchased.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          taxes: Schema.optionalKey(
            Schema.Array(Stripeline_items_tax_amount).annotate({
              description: "The taxes applied to the line item.",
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
        identifier: "Stripeitem",
        title: "LineItem",
        description: "A line item.",
      }),
  );
export type Stripeitem = {
  readonly adjustable_quantity?:
    | Stripeline_items_adjustable_quantity
    | typeof Schema.Null.Type;
  readonly amount_discount: typeof Schema.Number.Type;
  readonly amount_subtotal: typeof Schema.Number.Type;
  readonly amount_tax: typeof Schema.Number.Type;
  readonly amount_total: typeof Schema.Number.Type;
  readonly currency: typeof Schema.String.Type;
  readonly description?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly discounts?: ReadonlyArray<Stripeline_items_discount_amount>;
  readonly id: typeof Schema.String.Type;
  readonly metadata?:
    | Readonly<Record<typeof Schema.String.Type, typeof Schema.String.Type>>
    | typeof Schema.Null.Type;
  readonly object: "item";
  readonly price?: Stripeprice | typeof Schema.Null.Type;
  readonly quantity?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly taxes?: ReadonlyArray<Stripeline_items_tax_amount>;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripequotes_resource_total_details_resource_breakdown: Schema.Codec<Stripequotes_resource_total_details_resource_breakdown> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripequotes_resource_total_details_resource_breakdown> =>
      Schema.StructWithRest(
        Schema.Struct({
          discounts: Schema.Array(Stripeline_items_discount_amount).annotate({
            description: "The aggregated discounts.",
          }),
          taxes: Schema.Array(Stripeline_items_tax_amount).annotate({
            description: "The aggregated tax amounts by rate.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripequotes_resource_total_details_resource_breakdown",
        title: "QuotesResourceTotalDetailsResourceBreakdown",
        description: "",
      }),
  );
export type Stripequotes_resource_total_details_resource_breakdown = {
  readonly discounts: ReadonlyArray<Stripeline_items_discount_amount>;
  readonly taxes: ReadonlyArray<Stripeline_items_tax_amount>;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeproration_details: Schema.Codec<Stripeproration_details> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeproration_details> =>
      Schema.StructWithRest(
        Schema.Struct({
          credited_items: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripeinvoice_item_proration_credited_items,
              ]).annotate({
                description:
                  "For a credit proration, links to the debit that the credit applies to. The reference is to an invoice item if the debit was pending when the credit was created, and to invoice line items if the debit was already invoiced.",
              }),
              Schema.Null,
            ]),
          ),
          discount_amounts: Schema.Array(
            Stripediscounts_resource_discount_amount,
          ).annotate({
            description:
              "Discount amounts applied when the proration was created. This field is only populated for prorations created from subscriptions with `billing_mode=flexible`.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeproration_details",
        title: "ProrationDetails",
        description: "",
      }),
  );
export type Stripeproration_details = {
  readonly credited_items?:
    | Stripeinvoice_item_proration_credited_items
    | typeof Schema.Null.Type;
  readonly discount_amounts: ReadonlyArray<Stripediscounts_resource_discount_amount>;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripecredit_note_line_item: Schema.Codec<Stripecredit_note_line_item> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripecredit_note_line_item> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount: Schema.Number.annotate({
            description:
              "The integer amount in cents (or local equivalent) representing the gross amount being credited for this line item, excluding (exclusive) tax and discounts.",
          }).check(Schema.isInt()),
          description: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "Description of the item being credited.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          discount_amount: Schema.Number.annotate({
            description:
              "The integer amount in cents (or local equivalent) representing the discount being credited for this line item.",
          }).check(Schema.isInt()),
          discount_amounts: Schema.Array(
            Stripediscounts_resource_discount_amount,
          ).annotate({
            description:
              "The amount of discount calculated per discount for this line item",
          }),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          invoice_line_item: Schema.optionalKey(
            Schema.String.annotate({
              description: "ID of the invoice line item being credited",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.",
          }),
          metadata: Schema.optionalKey(
            Schema.Union([
              Schema.Record(
                Schema.String,
                Schema.String.check(Schema.isMaxCodePoints(500)),
              ).annotate({
                description:
                  "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
              }),
              Schema.Null,
            ]),
          ),
          object: Schema.Literal("credit_note_line_item").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          pretax_credit_amounts: Schema.Array(
            Stripecredit_notes_pretax_credit_amount,
          ).annotate({
            description:
              "The pretax credit amounts (ex: discount, credit grants, etc) for this line item.",
          }),
          quantity: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description: "The number of units of product being credited.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          tax_rates: Schema.Array(Stripetax_rate).annotate({
            description: "The tax rates which apply to the line item.",
          }),
          taxes: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Stripebilling_bill_resource_invoicing_taxes_tax,
              ).annotate({
                description: "The tax information of the line item.",
              }),
              Schema.Null,
            ]),
          ),
          type: Schema.Union([
            Schema.Literal("custom_line_item"),
            Schema.Literal("invoice_line_item"),
          ]).annotate({
            description:
              "The type of the credit note line item, one of `invoice_line_item` or `custom_line_item`. When the type is `invoice_line_item` there is an additional `invoice_line_item` property on the resource the value of which is the id of the credited line item on the invoice.",
          }),
          unit_amount: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description: "The cost of each unit of product being credited.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          unit_amount_decimal: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Same as `unit_amount`, but contains a decimal value with at most 12 decimal places.",
                format: "decimal",
              }),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripecredit_note_line_item",
        title: "Credit Note Line Item",
        description: "The credit note line item object",
      }),
  );
export type Stripecredit_note_line_item = {
  readonly amount: typeof Schema.Number.Type;
  readonly description?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly discount_amount: typeof Schema.Number.Type;
  readonly discount_amounts: ReadonlyArray<Stripediscounts_resource_discount_amount>;
  readonly id: typeof Schema.String.Type;
  readonly invoice_line_item?: typeof Schema.String.Type;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly metadata?:
    | Readonly<Record<typeof Schema.String.Type, typeof Schema.String.Type>>
    | typeof Schema.Null.Type;
  readonly object: "credit_note_line_item";
  readonly pretax_credit_amounts: ReadonlyArray<Stripecredit_notes_pretax_credit_amount>;
  readonly quantity?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly tax_rates: ReadonlyArray<Stripetax_rate>;
  readonly taxes?:
    | ReadonlyArray<Stripebilling_bill_resource_invoicing_taxes_tax>
    | typeof Schema.Null.Type;
  readonly type: "custom_line_item" | "invoice_line_item";
  readonly unit_amount?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly unit_amount_decimal?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeline_item: Schema.Codec<Stripeline_item> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeline_item> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount: Schema.Number.annotate({
            description: "The amount, in cents (or local equivalent).",
          }).check(Schema.isInt()),
          currency: Schema.String.annotate({
            description:
              "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
            format: "currency",
          }),
          description: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "An arbitrary string attached to the object. Often useful for displaying to users.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          discount_amounts: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Stripediscounts_resource_discount_amount).annotate({
                description:
                  "The amount of discount calculated per discount for this line item.",
              }),
              Schema.Null,
            ]),
          ),
          discountable: Schema.Boolean.annotate({
            description:
              "If true, discounts will apply to this line item. Always false for prorations.",
          }),
          discounts: Schema.Array(
            Schema.Union([
              Schema.String.check(Schema.isMaxCodePoints(5000)),
              Stripediscount,
            ]),
          ).annotate({
            description:
              "The discounts applied to the invoice line item. Line item discounts are applied before invoice discounts. Use `expand[]=discounts` to expand each discount.",
          }),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          invoice: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The ID of the invoice that contains this line item.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.",
          }),
          metadata: Schema.Record(
            Schema.String,
            Schema.String.check(Schema.isMaxCodePoints(500)),
          ).annotate({
            description:
              "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Note that for line items with `type=subscription`, `metadata` reflects the current metadata from the subscription associated with the line item, unless the invoice line was directly updated with different metadata after creation.",
          }),
          object: Schema.Literal("line_item").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          parent: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripebilling_bill_resource_invoicing_lines_parents_invoice_line_item_parent,
              ]).annotate({
                description: "The parent that generated this line item.",
              }),
              Schema.Null,
            ]),
          ),
          period: Stripeinvoice_line_item_period,
          pretax_credit_amounts: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Stripeinvoices_resource_pretax_credit_amount,
              ).annotate({
                description:
                  "Contains pretax credit amounts (ex: discount, credit grants, etc) that apply to this line item.",
              }),
              Schema.Null,
            ]),
          ),
          pricing: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripebilling_bill_resource_invoicing_pricing_pricing,
              ]).annotate({
                description: "The pricing information of the line item.",
              }),
              Schema.Null,
            ]),
          ),
          quantity: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "Quantity of units for the invoice line item in integer format, with any decimal precision truncated. For the line item's full-precision decimal quantity, use `quantity_decimal`. This field will be deprecated in favor of `quantity_decimal` in a future version. If the line item is a proration or subscription, the quantity of the subscription that the proration was computed for.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          quantity_decimal: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Non-negative decimal with at most 12 decimal places. The quantity of units for the line item.",
                format: "decimal",
              }),
              Schema.Null,
            ]),
          ),
          subscription: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.suspend(
                  (): Schema.Codec<Stripesubscription> => Stripesubscription,
                ),
              ]),
              Schema.Null,
            ]),
          ),
          subtotal: Schema.Number.annotate({
            description:
              "The subtotal of the line item, in cents (or local equivalent), before any discounts or taxes.",
          }).check(Schema.isInt()),
          taxes: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Stripebilling_bill_resource_invoicing_taxes_tax,
              ).annotate({
                description: "The tax information of the line item.",
              }),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeline_item",
        title: "Invoice Line Item",
        description:
          "Invoice Line Items represent the individual lines within an [invoice](https://docs.stripe.com/api/invoices) and only exist within the context of an invoice.\n\nEach line item is backed by either an [invoice item](https://docs.stripe.com/api/invoiceitems) or a [subscription item](https://docs.stripe.com/api/subscription_items).",
      }),
  );
export type Stripeline_item = {
  readonly amount: typeof Schema.Number.Type;
  readonly currency: typeof Schema.String.Type;
  readonly description?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly discount_amounts?:
    | ReadonlyArray<Stripediscounts_resource_discount_amount>
    | typeof Schema.Null.Type;
  readonly discountable: typeof Schema.Boolean.Type;
  readonly discounts: ReadonlyArray<typeof Schema.String.Type | Stripediscount>;
  readonly id: typeof Schema.String.Type;
  readonly invoice?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly metadata: Readonly<
    Record<typeof Schema.String.Type, typeof Schema.String.Type>
  >;
  readonly object: "line_item";
  readonly parent?:
    | Stripebilling_bill_resource_invoicing_lines_parents_invoice_line_item_parent
    | typeof Schema.Null.Type;
  readonly period: Stripeinvoice_line_item_period;
  readonly pretax_credit_amounts?:
    | ReadonlyArray<Stripeinvoices_resource_pretax_credit_amount>
    | typeof Schema.Null.Type;
  readonly pricing?:
    | Stripebilling_bill_resource_invoicing_pricing_pricing
    | typeof Schema.Null.Type;
  readonly quantity?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly quantity_decimal?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly subscription?:
    | (typeof Schema.String.Type | Stripesubscription)
    | typeof Schema.Null.Type;
  readonly subtotal: typeof Schema.Number.Type;
  readonly taxes?:
    | ReadonlyArray<Stripebilling_bill_resource_invoicing_taxes_tax>
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripequotes_resource_total_details: Schema.Codec<Stripequotes_resource_total_details> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripequotes_resource_total_details> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount_discount: Schema.Number.annotate({
            description: "This is the sum of all the discounts.",
          }).check(Schema.isInt()),
          amount_shipping: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description: "This is the sum of all the shipping amounts.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          amount_tax: Schema.Number.annotate({
            description: "This is the sum of all the tax amounts.",
          }).check(Schema.isInt()),
          breakdown: Schema.optionalKey(
            Stripequotes_resource_total_details_resource_breakdown,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripequotes_resource_total_details",
        title: "QuotesResourceTotalDetails",
        description: "",
      }),
  );
export type Stripequotes_resource_total_details = {
  readonly amount_discount: typeof Schema.Number.Type;
  readonly amount_shipping?:
    | typeof Schema.Number.Type
    | typeof Schema.Null.Type;
  readonly amount_tax: typeof Schema.Number.Type;
  readonly breakdown?: Stripequotes_resource_total_details_resource_breakdown;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripequotes_resource_recurring: Schema.Codec<Stripequotes_resource_recurring> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripequotes_resource_recurring> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount_subtotal: Schema.Number.annotate({
            description: "Total before any discounts or taxes are applied.",
          }).check(Schema.isInt()),
          amount_total: Schema.Number.annotate({
            description: "Total after discounts and taxes are applied.",
          }).check(Schema.isInt()),
          interval: Schema.Union([
            Schema.Literal("day"),
            Schema.Literal("month"),
            Schema.Literal("week"),
            Schema.Literal("year"),
          ]).annotate({
            description:
              "The frequency at which a subscription is billed. One of `day`, `week`, `month` or `year`.",
          }),
          interval_count: Schema.Number.annotate({
            description:
              "The number of intervals (specified in the `interval` attribute) between subscription billings. For example, `interval=month` and `interval_count=3` bills every 3 months.",
          }).check(Schema.isInt()),
          total_details: Stripequotes_resource_total_details,
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripequotes_resource_recurring",
        title: "QuotesResourceRecurring",
        description: "",
      }),
  );
export type Stripequotes_resource_recurring = {
  readonly amount_subtotal: typeof Schema.Number.Type;
  readonly amount_total: typeof Schema.Number.Type;
  readonly interval: "day" | "month" | "week" | "year";
  readonly interval_count: typeof Schema.Number.Type;
  readonly total_details: Stripequotes_resource_total_details;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripequotes_resource_upfront: Schema.Codec<Stripequotes_resource_upfront> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripequotes_resource_upfront> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount_subtotal: Schema.Number.annotate({
            description: "Total before any discounts or taxes are applied.",
          }).check(Schema.isInt()),
          amount_total: Schema.Number.annotate({
            description: "Total after discounts and taxes are applied.",
          }).check(Schema.isInt()),
          line_items: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                data: Schema.Array(Stripeitem).annotate({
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
                }).check(Schema.isMaxCodePoints(5000)),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({
              title: "QuotesResourceListLineItems",
              description:
                "The line items that will appear on the next invoice after this quote is accepted. This does not include pending invoice items that exist on the customer but may still be included in the next invoice.",
            }),
          ),
          total_details: Stripequotes_resource_total_details,
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripequotes_resource_upfront",
        title: "QuotesResourceUpfront",
        description: "",
      }),
  );
export type Stripequotes_resource_upfront = {
  readonly amount_subtotal: typeof Schema.Number.Type;
  readonly amount_total: typeof Schema.Number.Type;
  readonly line_items?: {
    readonly data: ReadonlyArray<Stripeitem>;
    readonly has_more: typeof Schema.Boolean.Type;
    readonly object: "list";
    readonly url: typeof Schema.String.Type;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
  readonly total_details: Stripequotes_resource_total_details;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripequotes_resource_computed: Schema.Codec<Stripequotes_resource_computed> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripequotes_resource_computed> =>
      Schema.StructWithRest(
        Schema.Struct({
          recurring: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripequotes_resource_recurring]).annotate({
                description:
                  "The definitive totals and line items the customer will be charged on a recurring basis. Takes into account the line items with recurring prices and discounts with `duration=forever` coupons only. Defaults to `null` if no inputted line items with recurring prices.",
              }),
              Schema.Null,
            ]),
          ),
          upfront: Stripequotes_resource_upfront,
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripequotes_resource_computed",
        title: "QuotesResourceComputed",
        description: "",
      }),
  );
export type Stripequotes_resource_computed = {
  readonly recurring?:
    | Stripequotes_resource_recurring
    | typeof Schema.Null.Type;
  readonly upfront: Stripequotes_resource_upfront;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeapplication_fee: Schema.Codec<Stripeapplication_fee> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeapplication_fee> =>
      Schema.StructWithRest(
        Schema.Struct({
          account: Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Schema.suspend((): Schema.Codec<Stripeaccount> => Stripeaccount),
          ]).annotate({
            description: "ID of the Stripe account this fee was taken from.",
          }),
          amount: Schema.Number.annotate({
            description: "Amount earned, in cents (or local equivalent).",
          }).check(Schema.isInt()),
          amount_refunded: Schema.Number.annotate({
            description:
              "Amount in cents (or local equivalent) refunded (can be less than the amount attribute on the fee if a partial refund was issued)",
          }).check(Schema.isInt()),
          application: Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Stripeapplication,
          ]).annotate({
            description: "ID of the Connect application that earned the fee.",
          }),
          balance_transaction: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripebalance_transaction,
              ]).annotate({
                description:
                  "Balance transaction that describes the impact of this collected application fee on your account balance (not including refunds).",
              }),
              Schema.Null,
            ]),
          ),
          charge: Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Schema.suspend((): Schema.Codec<Stripecharge> => Stripecharge),
          ]).annotate({
            description:
              "ID of the charge that the application fee was taken from.",
          }),
          created: Schema.Number.annotate({
            description:
              "Time at which the object was created. Measured in seconds since the Unix epoch.",
            format: "unix-time",
          }).check(Schema.isInt()),
          currency: Schema.String.annotate({
            description:
              "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
            format: "currency",
          }),
          fee_source: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeplatform_earning_fee_source]).annotate({
                description:
                  "Polymorphic source of the application fee. Includes the ID of the object the application fee was created from.",
              }),
              Schema.Null,
            ]),
          ),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.",
          }),
          object: Schema.Literal("application_fee").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          originating_transaction: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.suspend((): Schema.Codec<Stripecharge> => Stripecharge),
              ]).annotate({
                description:
                  "ID of the corresponding charge on the platform account, if this fee was the result of a charge using the `destination` parameter.",
              }),
              Schema.Null,
            ]),
          ),
          refunded: Schema.Boolean.annotate({
            description:
              "Whether the fee has been fully refunded. If the fee is only partially refunded, this attribute will still be false.",
          }),
          refunds: Schema.StructWithRest(
            Schema.Struct({
              data: Schema.Array(Stripefee_refund).annotate({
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
              }).check(Schema.isMaxCodePoints(5000)),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({
            title: "FeeRefundList",
            description: "A list of refunds that have been applied to the fee.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeapplication_fee",
        title: "Application Fee",
        description:
          "When you collect a transaction fee on top of a charge made for your user\n(using [Connect](https://docs.stripe.com/connect)), an `Application Fee` object is created in\nyour account. You can list, retrieve, and refund application fees.\n\nRelated guide: [Collecting application fees](https://docs.stripe.com/connect/direct-charges#collect-fees)",
      }),
  );
export type Stripeapplication_fee = {
  readonly account: typeof Schema.String.Type | Stripeaccount;
  readonly amount: typeof Schema.Number.Type;
  readonly amount_refunded: typeof Schema.Number.Type;
  readonly application: typeof Schema.String.Type | Stripeapplication;
  readonly balance_transaction?:
    | (typeof Schema.String.Type | Stripebalance_transaction)
    | typeof Schema.Null.Type;
  readonly charge: typeof Schema.String.Type | Stripecharge;
  readonly created: typeof Schema.Number.Type;
  readonly currency: typeof Schema.String.Type;
  readonly fee_source?:
    | Stripeplatform_earning_fee_source
    | typeof Schema.Null.Type;
  readonly id: typeof Schema.String.Type;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly object: "application_fee";
  readonly originating_transaction?:
    | (typeof Schema.String.Type | Stripecharge)
    | typeof Schema.Null.Type;
  readonly refunded: typeof Schema.Boolean.Type;
  readonly refunds: {
    readonly data: ReadonlyArray<Stripefee_refund>;
    readonly has_more: typeof Schema.Boolean.Type;
    readonly object: "list";
    readonly url: typeof Schema.String.Type;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeapi_errors: Schema.Codec<Stripeapi_errors> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeapi_errors> =>
      Schema.StructWithRest(
        Schema.Struct({
          advice_code: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "For card errors resulting from a card issuer decline, a short string indicating [how to proceed with an error](https://docs.stripe.com/declines/card#retrying-issuer-declines) if they provide one.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          charge: Schema.optionalKey(
            Schema.String.annotate({
              description: "For card errors, the ID of the failed charge.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          code: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "For some errors that could be handled programmatically, a short string indicating the [error code](https://docs.stripe.com/error-codes) reported.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          decline_code: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "For card errors resulting from a card issuer decline, a short string indicating the [card issuer's reason for the decline](https://docs.stripe.com/declines#issuer-declines) if they provide one.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          doc_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A URL to more information about the [error code](https://docs.stripe.com/error-codes) reported.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A human-readable message providing more details about the error. For card errors, these messages can be shown to your users.",
            }).check(Schema.isMaxCodePoints(40000)),
          ),
          network_advice_code: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "For card errors resulting from a card issuer decline, a 2 digit code which indicates the advice given to merchant by the card network on how to proceed with an error.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          network_decline_code: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "For payments declined by the network, an alphanumeric code which indicates the reason the payment failed.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          param: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "If the error is parameter-specific, the parameter related to the error. For example, you can use this to display a message near the correct form field.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          payment_intent: Schema.optionalKey(Stripepayment_intent),
          payment_method: Schema.optionalKey(
            Schema.suspend(
              (): Schema.Codec<Stripepayment_method> => Stripepayment_method,
            ),
          ),
          payment_method_type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "If the error is specific to the type of payment method, the payment method type that had a problem. This field is only populated for invoice-related errors.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          request_log_url: Schema.optionalKey(
            Schema.String.annotate({
              description: "A URL to the request log entry in your dashboard.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          setup_intent: Schema.optionalKey(Stripesetup_intent),
          source: Schema.optionalKey(
            Schema.Union([
              Schema.suspend(
                (): Schema.Codec<Stripebank_account> => Stripebank_account,
              ),
              Stripecard,
              Stripesource,
            ]).annotate({
              description:
                "The [source object](https://docs.stripe.com/api/sources/object) for errors returned on a request involving a source.",
            }),
          ),
          type: Schema.Union([
            Schema.Literal("api_error"),
            Schema.Literal("card_error"),
            Schema.Literal("idempotency_error"),
            Schema.Literal("invalid_request_error"),
          ]).annotate({
            description:
              "The type of error returned. One of `api_error`, `card_error`, `idempotency_error`, or `invalid_request_error`",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeapi_errors",
        title: "APIErrors",
        description: "",
      }),
  );
export type Stripeapi_errors = {
  readonly advice_code?: typeof Schema.String.Type;
  readonly charge?: typeof Schema.String.Type;
  readonly code?: typeof Schema.String.Type;
  readonly decline_code?: typeof Schema.String.Type;
  readonly doc_url?: typeof Schema.String.Type;
  readonly message?: typeof Schema.String.Type;
  readonly network_advice_code?: typeof Schema.String.Type;
  readonly network_decline_code?: typeof Schema.String.Type;
  readonly param?: typeof Schema.String.Type;
  readonly payment_intent?: Stripepayment_intent;
  readonly payment_method?: Stripepayment_method;
  readonly payment_method_type?: typeof Schema.String.Type;
  readonly request_log_url?: typeof Schema.String.Type;
  readonly setup_intent?: Stripesetup_intent;
  readonly source?: Stripebank_account | Stripecard | Stripesource;
  readonly type:
    | "api_error"
    | "card_error"
    | "idempotency_error"
    | "invalid_request_error";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeterminal_reader_reader_resource_confirm_payment_intent_action: Schema.Codec<Stripeterminal_reader_reader_resource_confirm_payment_intent_action> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeterminal_reader_reader_resource_confirm_payment_intent_action> =>
      Schema.StructWithRest(
        Schema.Struct({
          confirm_config: Schema.optionalKey(
            Stripeterminal_reader_reader_resource_confirm_config,
          ),
          payment_intent: Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Stripepayment_intent,
          ]).annotate({
            description: "Most recent PaymentIntent processed by the reader.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier:
          "Stripeterminal_reader_reader_resource_confirm_payment_intent_action",
        title: "ConfirmPaymentIntentReaderAction",
        description: "Represents a reader action to confirm a payment",
      }),
  );
export type Stripeterminal_reader_reader_resource_confirm_payment_intent_action =
  {
    readonly confirm_config?: Stripeterminal_reader_reader_resource_confirm_config;
    readonly payment_intent: typeof Schema.String.Type | Stripepayment_intent;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeterminal_reader_reader_resource_process_payment_intent_action: Schema.Codec<Stripeterminal_reader_reader_resource_process_payment_intent_action> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeterminal_reader_reader_resource_process_payment_intent_action> =>
      Schema.StructWithRest(
        Schema.Struct({
          payment_intent: Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Stripepayment_intent,
          ]).annotate({
            description: "Most recent PaymentIntent processed by the reader.",
          }),
          process_config: Schema.optionalKey(
            Stripeterminal_reader_reader_resource_process_config,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier:
          "Stripeterminal_reader_reader_resource_process_payment_intent_action",
        title: "ProcessPaymentIntentReaderAction",
        description: "Represents a reader action to process a payment intent",
      }),
  );
export type Stripeterminal_reader_reader_resource_process_payment_intent_action =
  {
    readonly payment_intent: typeof Schema.String.Type | Stripepayment_intent;
    readonly process_config?: Stripeterminal_reader_reader_resource_process_config;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeterminal_reader_reader_resource_refund_payment_action: Schema.Codec<Stripeterminal_reader_reader_resource_refund_payment_action> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeterminal_reader_reader_resource_refund_payment_action> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount: Schema.optionalKey(
            Schema.Number.annotate({
              description: "The amount being refunded.",
            }).check(Schema.isInt()),
          ),
          charge: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isMaxCodePoints(5000)),
              Stripecharge,
            ]).annotate({ description: "Charge that is being refunded." }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.check(Schema.isMaxCodePoints(500)),
            ).annotate({
              description:
                "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
            }),
          ),
          payment_intent: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isMaxCodePoints(5000)),
              Stripepayment_intent,
            ]).annotate({
              description: "Payment intent that is being refunded.",
            }),
          ),
          reason: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("duplicate"),
              Schema.Literal("fraudulent"),
              Schema.Literal("requested_by_customer"),
            ]).annotate({ description: "The reason for the refund." }),
          ),
          refund: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isMaxCodePoints(5000)),
              Striperefund,
            ]).annotate({
              description: "Unique identifier for the refund object.",
            }),
          ),
          refund_application_fee: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Boolean indicating whether the application fee should be refunded when refunding this charge. If a full charge refund is given, the full application fee will be refunded. Otherwise, the application fee will be refunded in an amount proportional to the amount of the charge refunded. An application fee can be refunded only by the application that created the charge.",
            }),
          ),
          refund_payment_config: Schema.optionalKey(
            Stripeterminal_reader_reader_resource_refund_payment_config,
          ),
          reverse_transfer: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Boolean indicating whether the transfer should be reversed when refunding this charge. The transfer will be reversed proportionally to the amount being refunded (either the entire or partial amount). A transfer can be reversed only by the application that created the charge.",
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
        identifier:
          "Stripeterminal_reader_reader_resource_refund_payment_action",
        title: "RefundPaymentReaderAction",
        description: "Represents a reader action to refund a payment",
      }),
  );
export type Stripeterminal_reader_reader_resource_refund_payment_action = {
  readonly amount?: typeof Schema.Number.Type;
  readonly charge?: typeof Schema.String.Type | Stripecharge;
  readonly metadata?: Readonly<
    Record<typeof Schema.String.Type, typeof Schema.String.Type>
  >;
  readonly payment_intent?: typeof Schema.String.Type | Stripepayment_intent;
  readonly reason?: "duplicate" | "fraudulent" | "requested_by_customer";
  readonly refund?: typeof Schema.String.Type | Striperefund;
  readonly refund_application_fee?: typeof Schema.Boolean.Type;
  readonly refund_payment_config?: Stripeterminal_reader_reader_resource_refund_payment_config;
  readonly reverse_transfer?: typeof Schema.Boolean.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeerror: Schema.Codec<Stripeerror> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeerror> =>
      Schema.StructWithRest(
        Schema.Struct({
          error: Stripeapi_errors,
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeerror",
        description: "An error response from the Stripe API",
      }),
  );
export type Stripeerror = {
  readonly error: Stripeapi_errors;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripesepa_debit_generated_from: Schema.Codec<Stripesepa_debit_generated_from> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripesepa_debit_generated_from> =>
      Schema.StructWithRest(
        Schema.Struct({
          charge: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripecharge,
              ]).annotate({
                description:
                  "The ID of the Charge that generated this PaymentMethod, if any.",
              }),
              Schema.Null,
            ]),
          ),
          setup_attempt: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripesetup_attempt,
              ]).annotate({
                description:
                  "The ID of the SetupAttempt that generated this PaymentMethod, if any.",
              }),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripesepa_debit_generated_from",
        title: "sepa_debit_generated_from",
        description: "",
      }),
  );
export type Stripesepa_debit_generated_from = {
  readonly charge?:
    | (typeof Schema.String.Type | Stripecharge)
    | typeof Schema.Null.Type;
  readonly setup_attempt?:
    | (typeof Schema.String.Type | Stripesetup_attempt)
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripethree_d_secure_authentication: Schema.Codec<Stripethree_d_secure_authentication> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripethree_d_secure_authentication> =>
      Schema.StructWithRest(
        Schema.Struct({
          acquirer_details: Schema.optionalKey(
            Stripethree_d_secure_standalone_resource_acquirer_details,
          ),
          amount: Schema.optionalKey(
            Schema.Number.annotate({
              description: "The amount for this 3DS Authentication.",
            }).check(Schema.isInt()),
          ),
          challenge_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The URL for presenting a challenge to your cardholder, present if status is requires_challenge.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          channel: Stripethree_d_secure_standalone_resource_channel,
          created: Schema.Number.annotate({
            description:
              "Time at which the object was created. Measured in seconds since the Unix epoch.",
            format: "unix-time",
          }).check(Schema.isInt()),
          currency: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
              format: "currency",
            }),
          ),
          directory_server: Schema.Union([
            Schema.Literal("american_express"),
            Schema.Literal("cartes_bancaires"),
            Schema.Literal("discover"),
            Schema.Literal("mastercard"),
            Schema.Literal("visa"),
          ]).annotate({
            description:
              "The 3DS directory server with which this 3DS Authentication was processed.",
          }),
          fingerprinting_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The URL for performing issuer fingerprinting, present if fingerprinting is supported for the given payment method.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          flow_preference: Schema.optionalKey(
            Stripethree_d_secure_standalone_resource_flow_preference,
          ),
          future_usage: Schema.optionalKey(
            Stripethree_d_secure_standalone_resource_future_usage,
          ),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.",
          }),
          message_category: Schema.Union([
            Schema.Literal("non_payment_authentication"),
            Schema.Literal("payment_authentication"),
          ]).annotate({
            description:
              "Indicates whether this 3DS Authentication is being performed for a payment or non-payment use case.",
          }),
          metadata: Schema.optionalKey(
            Schema.Union([
              Schema.Record(
                Schema.String,
                Schema.String.check(Schema.isMaxCodePoints(500)),
              ).annotate({
                description:
                  "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
              }),
              Schema.Null,
            ]),
          ),
          object: Schema.Literal("three_d_secure.authentication").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          outcome: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("abandoned"),
              Schema.Literal("attempt_acknowledged"),
              Schema.Literal("authenticated"),
              Schema.Literal("canceled"),
              Schema.Literal("denied"),
              Schema.Literal("informational"),
              Schema.Literal("internal_error"),
              Schema.Literal("not_supported"),
              Schema.Literal("not_triggered"),
              Schema.Literal("processing_error"),
              Schema.Literal("rejected"),
            ]).annotate({
              description: "The outcome of this 3DS Authentication.",
            }),
          ),
          outcome_details: Schema.optionalKey(
            Stripethree_d_secure_standalone_resource_outcome_details,
          ),
          payment_method: Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Stripepayment_method,
          ]).annotate({
            description:
              "ID of the payment method (a PaymentMethod object) to attach to this 3DS Authentication.",
          }),
          reason: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("cardholder_authentication"),
              Schema.Literal("issuer_requested"),
              Schema.Literal("liability_shift"),
              Schema.Literal("processing_costs"),
              Schema.Literal("regulatory_compliance"),
            ]).annotate({
              description: "The reason for invoking this 3DS Authentication.",
            }),
          ),
          shipping_address: Schema.optionalKey(
            Stripethree_d_secure_standalone_resource_shipping_address,
          ),
          status: Schema.Union([
            Schema.Literal("canceled"),
            Schema.Literal("error"),
            Schema.Literal("failed"),
            Schema.Literal("requires_challenge"),
            Schema.Literal("requires_submission"),
            Schema.Literal("succeeded"),
          ]).annotate({ description: "Status of this Authentication." }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripethree_d_secure.authentication",
        title: "3DS Authentication",
        description:
          "The Standalone 3DS API allows you to run EMV 3D Secure (3DS) authentication using Stripe while authorizing the payment with any PSP.\n\nRelated guide: [Standalone 3DS](/payments/3d-secure/standalone-3d-secure)",
      }),
  );
export type Stripethree_d_secure_authentication = {
  readonly acquirer_details?: Stripethree_d_secure_standalone_resource_acquirer_details;
  readonly amount?: typeof Schema.Number.Type;
  readonly challenge_url?: typeof Schema.String.Type;
  readonly channel: Stripethree_d_secure_standalone_resource_channel;
  readonly created: typeof Schema.Number.Type;
  readonly currency?: typeof Schema.String.Type;
  readonly directory_server:
    | "american_express"
    | "cartes_bancaires"
    | "discover"
    | "mastercard"
    | "visa";
  readonly fingerprinting_url?: typeof Schema.String.Type;
  readonly flow_preference?: Stripethree_d_secure_standalone_resource_flow_preference;
  readonly future_usage?: Stripethree_d_secure_standalone_resource_future_usage;
  readonly id: typeof Schema.String.Type;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly message_category:
    | "non_payment_authentication"
    | "payment_authentication";
  readonly metadata?:
    | Readonly<Record<typeof Schema.String.Type, typeof Schema.String.Type>>
    | typeof Schema.Null.Type;
  readonly object: "three_d_secure.authentication";
  readonly outcome?:
    | "abandoned"
    | "attempt_acknowledged"
    | "authenticated"
    | "canceled"
    | "denied"
    | "informational"
    | "internal_error"
    | "not_supported"
    | "not_triggered"
    | "processing_error"
    | "rejected";
  readonly outcome_details?: Stripethree_d_secure_standalone_resource_outcome_details;
  readonly payment_method: typeof Schema.String.Type | Stripepayment_method;
  readonly reason?:
    | "cardholder_authentication"
    | "issuer_requested"
    | "liability_shift"
    | "processing_costs"
    | "regulatory_compliance";
  readonly shipping_address?: Stripethree_d_secure_standalone_resource_shipping_address;
  readonly status:
    | "canceled"
    | "error"
    | "failed"
    | "requires_challenge"
    | "requires_submission"
    | "succeeded";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeterminal_reader_reader_resource_collect_payment_method_action: Schema.Codec<Stripeterminal_reader_reader_resource_collect_payment_method_action> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeterminal_reader_reader_resource_collect_payment_method_action> =>
      Schema.StructWithRest(
        Schema.Struct({
          collect_config: Schema.optionalKey(
            Stripeterminal_reader_reader_resource_collect_config,
          ),
          payment_intent: Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Stripepayment_intent,
          ]).annotate({
            description: "Most recent PaymentIntent processed by the reader.",
          }),
          payment_method: Schema.optionalKey(Stripepayment_method),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier:
          "Stripeterminal_reader_reader_resource_collect_payment_method_action",
        title: "CollectPaymentMethodReaderAction",
        description: "Represents a reader action to collect a payment method",
      }),
  );
export type Stripeterminal_reader_reader_resource_collect_payment_method_action =
  {
    readonly collect_config?: Stripeterminal_reader_reader_resource_collect_config;
    readonly payment_intent: typeof Schema.String.Type | Stripepayment_intent;
    readonly payment_method?: Stripepayment_method;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeterminal_reader_reader_resource_reader_action: Schema.Codec<Stripeterminal_reader_reader_resource_reader_action> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeterminal_reader_reader_resource_reader_action> =>
      Schema.StructWithRest(
        Schema.Struct({
          api_error: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeapi_errors]).annotate({
                description:
                  "The reader action failed due to an [API error](https://docs.stripe.com/api/errors). Only present when `status` is `failed` and the underlying failure was an API error. Avoid parsing the `message` field for programmatic logic; use `type` or `code` instead. The `message` field is for display to humans only and may be updated at anytime. Requires [reader version](https://docs.stripe.com/terminal/readers/stripe-reader-s700-s710#reader-software-version) 2.42 or later. Readers on older versions always return null.",
              }),
              Schema.Null,
            ]),
          ),
          collect_inputs: Schema.optionalKey(
            Stripeterminal_reader_reader_resource_collect_inputs_action,
          ),
          collect_payment_method: Schema.optionalKey(
            Stripeterminal_reader_reader_resource_collect_payment_method_action,
          ),
          confirm_payment_intent: Schema.optionalKey(
            Stripeterminal_reader_reader_resource_confirm_payment_intent_action,
          ),
          failure_code: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "Failure code, only set if status is `failed`.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          failure_message: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Detailed failure message, only set if status is `failed`.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          print_content: Schema.optionalKey(
            Stripeterminal_reader_reader_resource_print_content,
          ),
          process_payment_intent: Schema.optionalKey(
            Stripeterminal_reader_reader_resource_process_payment_intent_action,
          ),
          process_setup_intent: Schema.optionalKey(
            Stripeterminal_reader_reader_resource_process_setup_intent_action,
          ),
          refund_payment: Schema.optionalKey(
            Stripeterminal_reader_reader_resource_refund_payment_action,
          ),
          set_reader_display: Schema.optionalKey(
            Stripeterminal_reader_reader_resource_set_reader_display_action,
          ),
          status: Schema.Union([
            Schema.Literal("failed"),
            Schema.Literal("in_progress"),
            Schema.Literal("succeeded"),
          ]).annotate({
            description: "Status of the action performed by the reader.",
          }),
          type: Schema.Union([
            Schema.Literal("collect_inputs"),
            Schema.Literal("collect_payment_method"),
            Schema.Literal("confirm_payment_intent"),
            Schema.Literal("print_content"),
            Schema.Literal("process_payment_intent"),
            Schema.Literal("process_setup_intent"),
            Schema.Literal("refund_payment"),
            Schema.Literal("set_reader_display"),
          ]).annotate({
            description: "Type of action performed by the reader.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeterminal_reader_reader_resource_reader_action",
        title: "ReaderAction",
        description: "Represents an action performed by the reader",
      }),
  );
export type Stripeterminal_reader_reader_resource_reader_action = {
  readonly api_error?: Stripeapi_errors | typeof Schema.Null.Type;
  readonly collect_inputs?: Stripeterminal_reader_reader_resource_collect_inputs_action;
  readonly collect_payment_method?: Stripeterminal_reader_reader_resource_collect_payment_method_action;
  readonly confirm_payment_intent?: Stripeterminal_reader_reader_resource_confirm_payment_intent_action;
  readonly failure_code?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly failure_message?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly print_content?: Stripeterminal_reader_reader_resource_print_content;
  readonly process_payment_intent?: Stripeterminal_reader_reader_resource_process_payment_intent_action;
  readonly process_setup_intent?: Stripeterminal_reader_reader_resource_process_setup_intent_action;
  readonly refund_payment?: Stripeterminal_reader_reader_resource_refund_payment_action;
  readonly set_reader_display?: Stripeterminal_reader_reader_resource_set_reader_display_action;
  readonly status: "failed" | "in_progress" | "succeeded";
  readonly type:
    | "collect_inputs"
    | "collect_payment_method"
    | "confirm_payment_intent"
    | "print_content"
    | "process_payment_intent"
    | "process_setup_intent"
    | "refund_payment"
    | "set_reader_display";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeterminal_reader: Schema.Codec<Stripeterminal_reader> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeterminal_reader> =>
      Schema.StructWithRest(
        Schema.Struct({
          action: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripeterminal_reader_reader_resource_reader_action,
              ]).annotate({
                description: "The most recent action performed by the reader.",
              }),
              Schema.Null,
            ]),
          ),
          device_sw_version: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The current software version of the reader.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          device_type: Schema.Union([
            Schema.Literal("bbpos_chipper2x"),
            Schema.Literal("bbpos_wisepad3"),
            Schema.Literal("bbpos_wisepos_e"),
            Schema.Literal("mobile_phone_reader"),
            Schema.Literal("simulated_stripe_s700"),
            Schema.Literal("simulated_stripe_s710"),
            Schema.Literal("simulated_stripe_t600"),
            Schema.Literal("simulated_verifone_m425"),
            Schema.Literal("simulated_verifone_p630"),
            Schema.Literal("simulated_verifone_ux700"),
            Schema.Literal("simulated_verifone_v660p"),
            Schema.Literal("simulated_wisepos_e"),
            Schema.Literal("stripe_m2"),
            Schema.Literal("stripe_s700"),
            Schema.Literal("stripe_s710"),
            Schema.Literal("stripe_t600"),
            Schema.Literal("verifone_P400"),
            Schema.Literal("verifone_m425"),
            Schema.Literal("verifone_p630"),
            Schema.Literal("verifone_ux700"),
            Schema.Literal("verifone_v660p"),
          ]).annotate({ description: "Device type of the reader." }),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          ip_address: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The local IP address of the reader.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          label: Schema.String.annotate({
            description:
              "Custom label given to the reader for easier identification.",
          }).check(Schema.isMaxCodePoints(5000)),
          last_seen_at: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "The last time this reader reported to Stripe backend. Timestamp is measured in milliseconds since the Unix epoch. Unlike most other Stripe timestamp fields which use seconds, this field uses milliseconds.",
                format: "unix-time",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.",
          }),
          location: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripeterminal_location,
              ]).annotate({
                description: "The location identifier of the reader.",
              }),
              Schema.Null,
            ]),
          ),
          metadata: Schema.Record(
            Schema.String,
            Schema.String.check(Schema.isMaxCodePoints(500)),
          ).annotate({
            description:
              "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
          }),
          object: Schema.Literal("terminal.reader").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          serial_number: Schema.String.annotate({
            description: "Serial number of the reader.",
          }).check(Schema.isMaxCodePoints(5000)),
          status: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("offline"),
                Schema.Literal("online"),
              ]).annotate({
                description:
                  "The networking status of the reader. This value is `null` for mobile readers. We do not recommend using this field in flows that may block taking payments.",
              }),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeterminal.reader",
        title: "Reader",
        description:
          "A Reader represents a physical device for accepting payment details.\n\nRelated guide: [Connecting to a reader](https://docs.stripe.com/terminal/payments/connect-reader)",
      }),
  );
export type Stripeterminal_reader = {
  readonly action?:
    | Stripeterminal_reader_reader_resource_reader_action
    | typeof Schema.Null.Type;
  readonly device_sw_version?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly device_type:
    | "bbpos_chipper2x"
    | "bbpos_wisepad3"
    | "bbpos_wisepos_e"
    | "mobile_phone_reader"
    | "simulated_stripe_s700"
    | "simulated_stripe_s710"
    | "simulated_stripe_t600"
    | "simulated_verifone_m425"
    | "simulated_verifone_p630"
    | "simulated_verifone_ux700"
    | "simulated_verifone_v660p"
    | "simulated_wisepos_e"
    | "stripe_m2"
    | "stripe_s700"
    | "stripe_s710"
    | "stripe_t600"
    | "verifone_P400"
    | "verifone_m425"
    | "verifone_p630"
    | "verifone_ux700"
    | "verifone_v660p";
  readonly id: typeof Schema.String.Type;
  readonly ip_address?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly label: typeof Schema.String.Type;
  readonly last_seen_at?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly location?:
    | (typeof Schema.String.Type | Stripeterminal_location)
    | typeof Schema.Null.Type;
  readonly metadata: Readonly<
    Record<typeof Schema.String.Type, typeof Schema.String.Type>
  >;
  readonly object: "terminal.reader";
  readonly serial_number: typeof Schema.String.Type;
  readonly status?: ("offline" | "online") | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripethresholds_resource_usage_alert_filter: Schema.Codec<Stripethresholds_resource_usage_alert_filter> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripethresholds_resource_usage_alert_filter> =>
      Schema.StructWithRest(
        Schema.Struct({
          customer: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripecustomer,
              ]).annotate({
                description: "Limit the scope of the alert to this customer ID",
              }),
              Schema.Null,
            ]),
          ),
          type: Schema.Literal("customer"),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripethresholds_resource_usage_alert_filter",
        title: "ThresholdsResourceUsageAlertFilter",
        description: "",
      }),
  );
export type Stripethresholds_resource_usage_alert_filter = {
  readonly customer?:
    | (typeof Schema.String.Type | Stripecustomer)
    | typeof Schema.Null.Type;
  readonly type: "customer";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeexternal_account: Schema.Codec<Stripeexternal_account> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeexternal_account> =>
      Schema.Union([Stripebank_account, Stripecard]).annotate({
        identifier: "Stripeexternal_account",
        title: "Polymorphic",
      }),
  );
export type Stripeexternal_account = Stripebank_account | Stripecard;
export const Stripethresholds_resource_usage_threshold_config: Schema.Codec<Stripethresholds_resource_usage_threshold_config> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripethresholds_resource_usage_threshold_config> =>
      Schema.StructWithRest(
        Schema.Struct({
          filters: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Stripethresholds_resource_usage_alert_filter,
              ).annotate({
                description:
                  "The filters allow limiting the scope of this usage alert. You can only specify up to one filter at this time.",
              }),
              Schema.Null,
            ]),
          ),
          gte: Schema.Number.annotate({
            description: "The value at which this alert will trigger.",
          }).check(Schema.isInt()),
          meter: Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Stripebilling_meter,
          ]).annotate({
            description:
              "The [Billing Meter](/api/billing/meter) ID whose usage is monitored.",
          }),
          recurrence: Schema.Literal("one_time").annotate({
            description: "Defines how the alert will behave.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripethresholds_resource_usage_threshold_config",
        title: "Usage threshold alert configuration",
        description:
          "The usage threshold alert configuration enables setting up alerts for when a certain usage threshold on a specific meter is crossed.",
      }),
  );
export type Stripethresholds_resource_usage_threshold_config = {
  readonly filters?:
    | ReadonlyArray<Stripethresholds_resource_usage_alert_filter>
    | typeof Schema.Null.Type;
  readonly gte: typeof Schema.Number.Type;
  readonly meter: typeof Schema.String.Type | Stripebilling_meter;
  readonly recurrence: "one_time";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripecapability: Schema.Codec<Stripecapability> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripecapability> =>
      Schema.StructWithRest(
        Schema.Struct({
          account: Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Stripeaccount,
          ]).annotate({
            description:
              "The account for which the capability enables functionality.",
          }),
          future_requirements: Schema.optionalKey(
            Stripeaccount_capability_future_requirements,
          ),
          id: Schema.String.annotate({
            description: "The identifier for the capability.",
          }).check(Schema.isMaxCodePoints(5000)),
          object: Schema.Literal("capability").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          requested: Schema.Boolean.annotate({
            description: "Whether the capability has been requested.",
          }),
          requested_at: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "Time at which the capability was requested. Measured in seconds since the Unix epoch.",
                format: "unix-time",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          requirements: Schema.optionalKey(
            Stripeaccount_capability_requirements,
          ),
          status: Schema.Union([
            Schema.Literal("active"),
            Schema.Literal("inactive"),
            Schema.Literal("pending"),
            Schema.Literal("unrequested"),
          ]).annotate({ description: "The status of the capability." }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripecapability",
        title: "Capability",
        description:
          "This is an object representing a capability for a Stripe account.\n\nRelated guide: [Account capabilities](https://docs.stripe.com/connect/account-capabilities)",
      }),
  );
export type Stripecapability = {
  readonly account: typeof Schema.String.Type | Stripeaccount;
  readonly future_requirements?: Stripeaccount_capability_future_requirements;
  readonly id: typeof Schema.String.Type;
  readonly object: "capability";
  readonly requested: typeof Schema.Boolean.Type;
  readonly requested_at?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly requirements?: Stripeaccount_capability_requirements;
  readonly status: "active" | "inactive" | "pending" | "unrequested";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripequotes_resource_transfer_data: Schema.Codec<Stripequotes_resource_transfer_data> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripequotes_resource_transfer_data> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "The amount in cents (or local equivalent) that will be transferred to the destination account when the invoice is paid. By default, the entire amount is transferred to the destination.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          amount_percent: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the destination account. By default, the entire amount will be transferred to the destination.",
              }).check(Schema.isFinite()),
              Schema.Null,
            ]),
          ),
          destination: Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Stripeaccount,
          ]).annotate({
            description:
              "The account where funds from the payment will be transferred to upon payment success.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripequotes_resource_transfer_data",
        title: "QuotesResourceTransferData",
        description: "",
      }),
  );
export type Stripequotes_resource_transfer_data = {
  readonly amount?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly amount_percent?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly destination: typeof Schema.String.Type | Stripeaccount;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripefinancial_connections_account: Schema.Codec<Stripefinancial_connections_account> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripefinancial_connections_account> =>
      Schema.StructWithRest(
        Schema.Struct({
          account_holder: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripebank_connections_resource_accountholder,
              ]).annotate({
                description: "The account holder that this account belongs to.",
              }),
              Schema.Null,
            ]),
          ),
          account_numbers: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Stripebank_connections_resource_account_number_details,
              ).annotate({ description: "Details about the account numbers." }),
              Schema.Null,
            ]),
          ),
          balance: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripebank_connections_resource_balance]).annotate({
                description:
                  "The most recent information about the account's balance.",
              }),
              Schema.Null,
            ]),
          ),
          balance_refresh: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripebank_connections_resource_balance_refresh,
              ]).annotate({
                description:
                  "The state of the most recent attempt to refresh the account balance.",
              }),
              Schema.Null,
            ]),
          ),
          category: Schema.Union([
            Schema.Literal("cash"),
            Schema.Literal("credit"),
            Schema.Literal("investment"),
            Schema.Literal("other"),
          ]).annotate({
            description:
              "The type of the account. Account category is further divided in `subcategory`.",
          }),
          created: Schema.Number.annotate({
            description:
              "Time at which the object was created. Measured in seconds since the Unix epoch.",
            format: "unix-time",
          }).check(Schema.isInt()),
          display_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "A human-readable name that has been assigned to this account, either by the account holder or by the institution.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          institution_name: Schema.String.annotate({
            description: "The name of the institution that holds this account.",
          }).check(Schema.isMaxCodePoints(5000)),
          last4: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The last 4 digits of the account number. If present, this will be 4 numeric characters.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.",
          }),
          object: Schema.Literal("financial_connections.account").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          ownership: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripefinancial_connections_account_ownership,
              ]).annotate({
                description:
                  "The ID of the [Financial Connections Account Ownership](https://docs.stripe.com/api/financial_connections/ownership) object associated with this account.",
              }),
              Schema.Null,
            ]),
          ),
          ownership_refresh: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripebank_connections_resource_ownership_refresh,
              ]).annotate({
                description:
                  "The state of the most recent attempt to refresh the account owners.",
              }),
              Schema.Null,
            ]),
          ),
          permissions: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.Union([
                  Schema.Literal("balances"),
                  Schema.Literal("ownership"),
                  Schema.Literal("payment_method"),
                  Schema.Literal("transactions"),
                ]),
              ).annotate({
                description: "The list of permissions granted by this account.",
              }),
              Schema.Null,
            ]),
          ),
          status: Schema.Union([
            Schema.Literal("active"),
            Schema.Literal("disconnected"),
            Schema.Literal("inactive"),
          ]).annotate({
            description: "The status of the link to the account.",
          }),
          status_details: Schema.optionalKey(
            Stripebank_connections_resource_account_status_details,
          ),
          subcategory: Schema.Union([
            Schema.Literal("checking"),
            Schema.Literal("credit_card"),
            Schema.Literal("line_of_credit"),
            Schema.Literal("mortgage"),
            Schema.Literal("other"),
            Schema.Literal("savings"),
          ]).annotate({
            description:
              "If `category` is `cash`, one of:\n\n - `checking`\n - `savings`\n - `other`\n\nIf `category` is `credit`, one of:\n\n - `mortgage`\n - `line_of_credit`\n - `credit_card`\n - `other`\n\nIf `category` is `investment` or `other`, this will be `other`.",
          }),
          subscriptions: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Schema.Literal("transactions")).annotate({
                description:
                  "The list of data refresh subscriptions requested on this account.",
              }),
              Schema.Null,
            ]),
          ),
          supported_payment_method_types: Schema.Array(
            Schema.Union([
              Schema.Literal("link"),
              Schema.Literal("us_bank_account"),
            ]),
          ).annotate({
            description:
              "The [PaymentMethod type](https://docs.stripe.com/api/payment_methods/object#payment_method_object-type)(s) that can be created from this account.",
          }),
          transaction_refresh: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripebank_connections_resource_transaction_refresh,
              ]).annotate({
                description:
                  "The state of the most recent attempt to refresh the account transactions.",
              }),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripefinancial_connections.account",
        title: "Account",
        description:
          "A Financial Connections Account represents an account that exists outside of Stripe, to which you have been granted some degree of access.",
      }),
  );
export type Stripefinancial_connections_account = {
  readonly account_holder?:
    | Stripebank_connections_resource_accountholder
    | typeof Schema.Null.Type;
  readonly account_numbers?:
    | ReadonlyArray<Stripebank_connections_resource_account_number_details>
    | typeof Schema.Null.Type;
  readonly balance?:
    | Stripebank_connections_resource_balance
    | typeof Schema.Null.Type;
  readonly balance_refresh?:
    | Stripebank_connections_resource_balance_refresh
    | typeof Schema.Null.Type;
  readonly category: "cash" | "credit" | "investment" | "other";
  readonly created: typeof Schema.Number.Type;
  readonly display_name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly id: typeof Schema.String.Type;
  readonly institution_name: typeof Schema.String.Type;
  readonly last4?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly object: "financial_connections.account";
  readonly ownership?:
    | (
        | typeof Schema.String.Type
        | Stripefinancial_connections_account_ownership
      )
    | typeof Schema.Null.Type;
  readonly ownership_refresh?:
    | Stripebank_connections_resource_ownership_refresh
    | typeof Schema.Null.Type;
  readonly permissions?:
    | ReadonlyArray<
        "balances" | "ownership" | "payment_method" | "transactions"
      >
    | typeof Schema.Null.Type;
  readonly status: "active" | "disconnected" | "inactive";
  readonly status_details?: Stripebank_connections_resource_account_status_details;
  readonly subcategory:
    | "checking"
    | "credit_card"
    | "line_of_credit"
    | "mortgage"
    | "other"
    | "savings";
  readonly subscriptions?:
    | ReadonlyArray<"transactions">
    | typeof Schema.Null.Type;
  readonly supported_payment_method_types: ReadonlyArray<
    "link" | "us_bank_account"
  >;
  readonly transaction_refresh?:
    | Stripebank_connections_resource_transaction_refresh
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripequote: Schema.Codec<Stripequote> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripequote> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount_subtotal: Schema.Number.annotate({
            description: "Total before any discounts or taxes are applied.",
          }).check(Schema.isInt()),
          amount_total: Schema.Number.annotate({
            description: "Total after discounts and taxes are applied.",
          }).check(Schema.isInt()),
          application: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripeapplication,
                Stripedeleted_application,
              ]).annotate({
                description:
                  "ID of the Connect Application that created the quote.",
              }),
              Schema.Null,
            ]),
          ),
          application_fee_amount: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "The amount of the application fee (if any) that will be requested to be applied to the payment and transferred to the application owner's Stripe account. Only applicable if there are no line items with recurring prices on the quote.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          application_fee_percent: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the application owner's Stripe account. Only applicable if there are line items with recurring prices on the quote.",
              }).check(Schema.isFinite()),
              Schema.Null,
            ]),
          ),
          automatic_tax: Stripequotes_resource_automatic_tax,
          collection_method: Schema.Union([
            Schema.Literal("charge_automatically"),
            Schema.Literal("send_invoice"),
          ]).annotate({
            description:
              "Either `charge_automatically`, or `send_invoice`. When charging automatically, Stripe will attempt to pay invoices at the end of the subscription cycle or on finalization using the default payment method attached to the subscription or customer. When sending an invoice, Stripe will email your customer an invoice with payment instructions and mark the subscription as `active`. Defaults to `charge_automatically`.",
          }),
          computed: Stripequotes_resource_computed,
          created: Schema.Number.annotate({
            description:
              "Time at which the object was created. Measured in seconds since the Unix epoch.",
            format: "unix-time",
          }).check(Schema.isInt()),
          currency: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          customer: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripecustomer,
                Stripedeleted_customer,
              ]).annotate({
                description:
                  "The customer who received this quote. A customer is required to finalize the quote. Once specified, you can't change it.",
              }),
              Schema.Null,
            ]),
          ),
          customer_account: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The account representing the customer who received this quote. A customer or account is required to finalize the quote. Once specified, you can't change it.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          default_tax_rates: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripetax_rate,
              ]),
            ).annotate({ description: "The tax rates applied to this quote." }),
          ),
          description: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "A description that will be displayed on the quote PDF.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          discounts: Schema.Array(
            Schema.Union([
              Schema.String.check(Schema.isMaxCodePoints(5000)),
              Stripediscount,
            ]),
          ).annotate({ description: "The discounts applied to this quote." }),
          expires_at: Schema.Number.annotate({
            description:
              "The date on which the quote will be canceled if in `open` or `draft` status. Measured in seconds since the Unix epoch.",
            format: "unix-time",
          }).check(Schema.isInt()),
          footer: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "A footer that will be displayed on the quote PDF.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          from_quote: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripequotes_resource_from_quote]).annotate({
                description:
                  "Details of the quote that was cloned. See the [cloning documentation](https://docs.stripe.com/quotes/clone) for more details.",
              }),
              Schema.Null,
            ]),
          ),
          header: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "A header that will be displayed on the quote PDF.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          invoice: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripeinvoice,
                Stripedeleted_invoice,
              ]).annotate({
                description: "The invoice that was created from this quote.",
              }),
              Schema.Null,
            ]),
          ),
          invoice_settings: Stripeinvoice_setting_quote_setting,
          line_items: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                data: Schema.Array(Stripeitem).annotate({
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
                }).check(Schema.isMaxCodePoints(5000)),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({
              title: "QuotesResourceListLineItems",
              description: "A list of items the customer is being quoted for.",
            }),
          ),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.",
          }),
          metadata: Schema.Record(
            Schema.String,
            Schema.String.check(Schema.isMaxCodePoints(500)),
          ).annotate({
            description:
              "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
          }),
          number: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "A unique number that identifies this particular quote. This number is assigned once the quote is [finalized](https://docs.stripe.com/quotes/overview#finalize).",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          object: Schema.Literal("quote").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          on_behalf_of: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripeaccount,
              ]).annotate({
                description:
                  "The account on behalf of which to charge. See the [Connect documentation](https://support.stripe.com/questions/sending-invoices-on-behalf-of-connected-accounts) for details.",
              }),
              Schema.Null,
            ]),
          ),
          status: Schema.Union([
            Schema.Literal("accepted"),
            Schema.Literal("canceled"),
            Schema.Literal("draft"),
            Schema.Literal("open"),
          ]).annotate({ description: "The status of the quote." }),
          status_transitions: Stripequotes_resource_status_transitions,
          subscription: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripesubscription,
              ]).annotate({
                description:
                  "The subscription that was created or updated from this quote.",
              }),
              Schema.Null,
            ]),
          ),
          subscription_data:
            Stripequotes_resource_subscription_data_subscription_data,
          subscription_schedule: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripesubscription_schedule,
              ]).annotate({
                description:
                  "The subscription schedule that was created or updated from this quote.",
              }),
              Schema.Null,
            ]),
          ),
          test_clock: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripetest_helpers_test_clock,
              ]).annotate({
                description: "ID of the test clock this quote belongs to.",
              }),
              Schema.Null,
            ]),
          ),
          total_details: Stripequotes_resource_total_details,
          transfer_data: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripequotes_resource_transfer_data]).annotate({
                description:
                  "The account (if any) the payments will be attributed to for tax reporting, and where funds from each payment will be transferred to for each of the invoices.",
              }),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripequote",
        title: "Quote",
        description:
          "A Quote is a way to model prices that you'd like to provide to a customer.\nOnce accepted, it will automatically create an invoice, subscription or subscription schedule.",
      }),
  );
export type Stripequote = {
  readonly amount_subtotal: typeof Schema.Number.Type;
  readonly amount_total: typeof Schema.Number.Type;
  readonly application?:
    | (
        | typeof Schema.String.Type
        | Stripeapplication
        | Stripedeleted_application
      )
    | typeof Schema.Null.Type;
  readonly application_fee_amount?:
    | typeof Schema.Number.Type
    | typeof Schema.Null.Type;
  readonly application_fee_percent?:
    | typeof Schema.Number.Type
    | typeof Schema.Null.Type;
  readonly automatic_tax: Stripequotes_resource_automatic_tax;
  readonly collection_method: "charge_automatically" | "send_invoice";
  readonly computed: Stripequotes_resource_computed;
  readonly created: typeof Schema.Number.Type;
  readonly currency?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly customer?:
    | (typeof Schema.String.Type | Stripecustomer | Stripedeleted_customer)
    | typeof Schema.Null.Type;
  readonly customer_account?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly default_tax_rates?: ReadonlyArray<
    typeof Schema.String.Type | Stripetax_rate
  >;
  readonly description?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly discounts: ReadonlyArray<typeof Schema.String.Type | Stripediscount>;
  readonly expires_at: typeof Schema.Number.Type;
  readonly footer?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly from_quote?:
    | Stripequotes_resource_from_quote
    | typeof Schema.Null.Type;
  readonly header?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly id: typeof Schema.String.Type;
  readonly invoice?:
    | (typeof Schema.String.Type | Stripeinvoice | Stripedeleted_invoice)
    | typeof Schema.Null.Type;
  readonly invoice_settings: Stripeinvoice_setting_quote_setting;
  readonly line_items?: {
    readonly data: ReadonlyArray<Stripeitem>;
    readonly has_more: typeof Schema.Boolean.Type;
    readonly object: "list";
    readonly url: typeof Schema.String.Type;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly metadata: Readonly<
    Record<typeof Schema.String.Type, typeof Schema.String.Type>
  >;
  readonly number?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly object: "quote";
  readonly on_behalf_of?:
    | (typeof Schema.String.Type | Stripeaccount)
    | typeof Schema.Null.Type;
  readonly status: "accepted" | "canceled" | "draft" | "open";
  readonly status_transitions: Stripequotes_resource_status_transitions;
  readonly subscription?:
    | (typeof Schema.String.Type | Stripesubscription)
    | typeof Schema.Null.Type;
  readonly subscription_data: Stripequotes_resource_subscription_data_subscription_data;
  readonly subscription_schedule?:
    | (typeof Schema.String.Type | Stripesubscription_schedule)
    | typeof Schema.Null.Type;
  readonly test_clock?:
    | (typeof Schema.String.Type | Stripetest_helpers_test_clock)
    | typeof Schema.Null.Type;
  readonly total_details: Stripequotes_resource_total_details;
  readonly transfer_data?:
    | Stripequotes_resource_transfer_data
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripefinancial_connections_session: Schema.Codec<Stripefinancial_connections_session> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripefinancial_connections_session> =>
      Schema.StructWithRest(
        Schema.Struct({
          account_holder: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripebank_connections_resource_accountholder,
              ]).annotate({
                description:
                  "The account holder for whom accounts are collected in this session.",
              }),
              Schema.Null,
            ]),
          ),
          accounts: Schema.StructWithRest(
            Schema.Struct({
              data: Schema.Array(Stripefinancial_connections_account).annotate({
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
              }).check(Schema.isMaxCodePoints(5000), schemaPattern_54),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({
            title: "BankConnectionsResourceLinkedAccountList",
            description:
              "The accounts that were collected as part of this Session.",
          }),
          bank_account_token: Schema.optionalKey(Stripetoken),
          client_secret: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "A value that will be passed to the client to launch the authentication flow.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          filters: Schema.optionalKey(
            Stripebank_connections_resource_link_account_session_filters,
          ),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          limits: Schema.optionalKey(
            Stripebank_connections_resource_link_account_session_limits,
          ),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.",
          }),
          manual_entry: Schema.optionalKey(
            Stripebank_connections_resource_link_account_session_manual_entry,
          ),
          object: Schema.Literal("financial_connections.session").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          permissions: Schema.Array(
            Schema.Union([
              Schema.Literal("balances"),
              Schema.Literal("ownership"),
              Schema.Literal("payment_method"),
              Schema.Literal("transactions"),
            ]),
          ).annotate({
            description:
              "Permissions requested for accounts collected during this session.",
          }),
          prefetch: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.Union([
                  Schema.Literal("balances"),
                  Schema.Literal("ownership"),
                  Schema.Literal("transactions"),
                ]),
              ).annotate({
                description:
                  "Data features requested to be retrieved upon account creation.",
              }),
              Schema.Null,
            ]),
          ),
          return_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "For webview integrations only. Upon completing OAuth login in the native browser, the user will be redirected to this URL to return to your app.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripefinancial_connections.session",
        title: "Session",
        description:
          "A Financial Connections Session is the secure way to programmatically launch the client-side Stripe.js modal that lets your users link their accounts.",
      }),
  );
export type Stripefinancial_connections_session = {
  readonly account_holder?:
    | Stripebank_connections_resource_accountholder
    | typeof Schema.Null.Type;
  readonly accounts: {
    readonly data: ReadonlyArray<Stripefinancial_connections_account>;
    readonly has_more: typeof Schema.Boolean.Type;
    readonly object: "list";
    readonly url: typeof Schema.String.Type;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
  readonly bank_account_token?: Stripetoken;
  readonly client_secret?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly filters?: Stripebank_connections_resource_link_account_session_filters;
  readonly id: typeof Schema.String.Type;
  readonly limits?: Stripebank_connections_resource_link_account_session_limits;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly manual_entry?: Stripebank_connections_resource_link_account_session_manual_entry;
  readonly object: "financial_connections.session";
  readonly permissions: ReadonlyArray<
    "balances" | "ownership" | "payment_method" | "transactions"
  >;
  readonly prefetch?:
    | ReadonlyArray<"balances" | "ownership" | "transactions">
    | typeof Schema.Null.Type;
  readonly return_url?: typeof Schema.String.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripecheckout_session: Schema.Codec<Stripecheckout_session> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripecheckout_session> =>
      Schema.StructWithRest(
        Schema.Struct({
          adaptive_pricing: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_pages_checkout_session_adaptive_pricing,
              ]).annotate({
                description:
                  "Settings for price localization with [Adaptive Pricing](https://docs.stripe.com/payments/checkout/adaptive-pricing).",
              }),
              Schema.Null,
            ]),
          ),
          after_expiration: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_pages_checkout_session_after_expiration,
              ]).annotate({
                description:
                  "When set, provides configuration for actions to take if this Checkout Session expires.",
              }),
              Schema.Null,
            ]),
          ),
          allow_promotion_codes: Schema.optionalKey(
            Schema.Union([
              Schema.Boolean.annotate({
                description: "Enables user redeemable promotion codes.",
              }),
              Schema.Null,
            ]),
          ),
          allowed_payment_method_types: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ).annotate({
                description:
                  "A list of the types of payment methods (e.g., `card`) this Checkout Session can accept.",
              }),
              Schema.Null,
            ]),
          ),
          amount_subtotal: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "Total of all items before discounts or taxes are applied.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          amount_total: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "Total of all items after discounts and taxes are applied.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          automatic_tax: Stripepayment_pages_checkout_session_automatic_tax,
          billing_address_collection: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("auto"),
                Schema.Literal("required"),
              ]).annotate({
                description:
                  "Describes whether Checkout should collect the customer's billing address. Defaults to `auto`.",
              }),
              Schema.Null,
            ]),
          ),
          branding_settings: Schema.optionalKey(
            Stripepayment_pages_checkout_session_branding_settings,
          ),
          cancel_url: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "If set, Checkout displays a back button and customers will be directed to this URL if they decide to cancel payment and return to your website.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          client_reference_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "A unique string to reference the Checkout Session. This can be a\ncustomer ID, a cart ID, or similar, and can be used to reconcile the\nSession with your internal systems.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          client_secret: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The client secret of your Checkout Session. Applies to Checkout Sessions with `ui_mode: embedded_page` or `ui_mode: elements`. For `ui_mode: embedded_page`, the client secret is to be used when initializing Stripe.js embedded checkout.\n For `ui_mode: elements`, use the client secret with [initCheckout](https://docs.stripe.com/js/custom_checkout/init) on your front end.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          collected_information: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_pages_checkout_session_collected_information,
              ]).annotate({
                description:
                  "Information about the customer collected within the Checkout Session.",
              }),
              Schema.Null,
            ]),
          ),
          consent: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_pages_checkout_session_consent,
              ]).annotate({
                description:
                  "Results of `consent_collection` for this session.",
              }),
              Schema.Null,
            ]),
          ),
          consent_collection: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_pages_checkout_session_consent_collection,
              ]).annotate({
                description:
                  "When set, provides configuration for the Checkout Session to gather active consent from customers.",
              }),
              Schema.Null,
            ]),
          ),
          created: Schema.Number.annotate({
            description:
              "Time at which the object was created. Measured in seconds since the Unix epoch.",
            format: "unix-time",
          }).check(Schema.isInt()),
          currency: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
                format: "currency",
              }),
              Schema.Null,
            ]),
          ),
          currency_conversion: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_pages_checkout_session_currency_conversion,
              ]).annotate({
                description:
                  "Currency conversion details for [Adaptive Pricing](https://docs.stripe.com/payments/checkout/adaptive-pricing) sessions created before 2025-03-31.",
              }),
              Schema.Null,
            ]),
          ),
          custom_fields: Schema.Array(
            Stripepayment_pages_checkout_session_custom_fields,
          ).annotate({
            description:
              "Collect additional information from your customer using custom fields. Up to 3 fields are supported. You can't set this parameter if `ui_mode` is `elements`.",
          }),
          custom_text: Stripepayment_pages_checkout_session_custom_text,
          customer: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripecustomer,
                Stripedeleted_customer,
              ]).annotate({
                description:
                  "The ID of the customer for this Session.\nFor Checkout Sessions in `subscription` mode or Checkout Sessions with `customer_creation` set as `always` in `payment` mode, Checkout\nwill create a new customer object based on information provided\nduring the payment flow unless an existing customer was provided when\nthe Session was created.",
              }),
              Schema.Null,
            ]),
          ),
          customer_account: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The ID of the account for this Session.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          customer_creation: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("always"),
                Schema.Literal("if_required"),
              ]).annotate({
                description:
                  "Configure whether a Checkout Session creates a Customer when the Checkout Session completes.",
              }),
              Schema.Null,
            ]),
          ),
          customer_details: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_pages_checkout_session_customer_details,
              ]).annotate({
                description:
                  "The customer details including the customer's tax exempt status and the customer's tax IDs. Customer's address details are not present on Sessions in `setup` mode.",
              }),
              Schema.Null,
            ]),
          ),
          customer_email: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "If provided, this value will be used when the Customer object is created.\nIf not provided, customers will be asked to enter their email address.\nUse this parameter to prefill customer data if you already have an email\non file. To access information about the customer once the payment flow is\ncomplete, use the `customer` attribute.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          discounts: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Stripepayment_pages_checkout_session_discount,
              ).annotate({
                description:
                  "List of coupons and promotion codes attached to the Checkout Session.",
              }),
              Schema.Null,
            ]),
          ),
          excluded_payment_method_types: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ).annotate({
              description:
                "A list of the types of payment methods (e.g., `card`) that should be excluded from this Checkout Session. This should only be used when payment methods for this Checkout Session are managed through the [Stripe Dashboard](https://dashboard.stripe.com/settings/payment_methods).",
            }),
          ),
          expires_at: Schema.Number.annotate({
            description:
              "The timestamp at which the Checkout Session will expire.",
            format: "unix-time",
          }).check(Schema.isInt()),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          integration_identifier: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The integration identifier for this Checkout Session. Multiple Checkout Sessions can have the same integration identifier.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          invoice: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripeinvoice,
              ]).annotate({
                description:
                  "ID of the invoice created by the Checkout Session, if it exists.",
              }),
              Schema.Null,
            ]),
          ),
          invoice_creation: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_pages_checkout_session_invoice_creation,
              ]).annotate({
                description:
                  "Details on the state of invoice creation for the Checkout Session.",
              }),
              Schema.Null,
            ]),
          ),
          line_items: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                data: Schema.Array(Stripeitem).annotate({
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
                }).check(Schema.isMaxCodePoints(5000)),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({
              title: "PaymentPagesCheckoutSessionListLineItems",
              description: "The line items purchased by the customer.",
            }),
          ),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.",
          }),
          locale: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("auto"),
                Schema.Literal("bg"),
                Schema.Literal("cs"),
                Schema.Literal("da"),
                Schema.Literal("de"),
                Schema.Literal("el"),
                Schema.Literal("en"),
                Schema.Literal("en-GB"),
                Schema.Literal("es"),
                Schema.Literal("es-419"),
                Schema.Literal("et"),
                Schema.Literal("fi"),
                Schema.Literal("fil"),
                Schema.Literal("fr"),
                Schema.Literal("fr-CA"),
                Schema.Literal("hi-IN"),
                Schema.Literal("hr"),
                Schema.Literal("hu"),
                Schema.Literal("id"),
                Schema.Literal("it"),
                Schema.Literal("ja"),
                Schema.Literal("ko"),
                Schema.Literal("lt"),
                Schema.Literal("lv"),
                Schema.Literal("ms"),
                Schema.Literal("mt"),
                Schema.Literal("nb"),
                Schema.Literal("nl"),
                Schema.Literal("pl"),
                Schema.Literal("pt"),
                Schema.Literal("pt-BR"),
                Schema.Literal("ro"),
                Schema.Literal("ru"),
                Schema.Literal("sk"),
                Schema.Literal("sl"),
                Schema.Literal("sv"),
                Schema.Literal("th"),
                Schema.Literal("tr"),
                Schema.Literal("vi"),
                Schema.Literal("zh"),
                Schema.Literal("zh-HK"),
                Schema.Literal("zh-TW"),
              ]).annotate({
                description:
                  "The IETF language tag of the locale Checkout is displayed in. If blank or `auto`, the browser's locale is used.",
              }),
              Schema.Null,
            ]),
          ),
          managed_payments: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_pages_checkout_session_managed_payments,
              ]).annotate({
                description:
                  "Settings for Managed Payments for this Checkout Session and resulting [PaymentIntents](/api/payment_intents/object), [Invoices](/api/invoices/object), and [Subscriptions](/api/subscriptions/object).",
              }),
              Schema.Null,
            ]),
          ),
          metadata: Schema.optionalKey(
            Schema.Union([
              Schema.Record(
                Schema.String,
                Schema.String.check(Schema.isMaxCodePoints(500)),
              ).annotate({
                description:
                  "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
              }),
              Schema.Null,
            ]),
          ),
          mode: Schema.Union([
            Schema.Literal("payment"),
            Schema.Literal("setup"),
            Schema.Literal("subscription"),
          ]).annotate({ description: "The mode of the Checkout Session." }),
          name_collection: Schema.optionalKey(
            Stripepayment_pages_checkout_session_name_collection,
          ),
          object: Schema.Literal("checkout.session").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          optional_items: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Stripepayment_pages_checkout_session_optional_item,
              ).annotate({
                description:
                  "The optional items presented to the customer at checkout.",
              }),
              Schema.Null,
            ]),
          ),
          origin_context: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("mobile_app"),
                Schema.Literal("web"),
              ]).annotate({
                description:
                  "Where the user is coming from. This informs the optimizations that are applied to the session.",
              }),
              Schema.Null,
            ]),
          ),
          payment_intent: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripepayment_intent,
              ]).annotate({
                description:
                  "The ID of the PaymentIntent for Checkout Sessions in `payment` mode. You can't confirm or cancel the PaymentIntent for a Checkout Session. To cancel, [expire the Checkout Session](https://docs.stripe.com/api/checkout/sessions/expire) instead.",
              }),
              Schema.Null,
            ]),
          ),
          payment_link: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripepayment_link,
              ]).annotate({
                description:
                  "The ID of the Payment Link that created this Session.",
              }),
              Schema.Null,
            ]),
          ),
          payment_method_collection: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("always"),
                Schema.Literal("if_required"),
              ]).annotate({
                description:
                  "Configure whether a Checkout Session should collect a payment method. Can only be set in `subscription` mode. Defaults to `always`.",
              }),
              Schema.Null,
            ]),
          ),
          payment_method_configuration_details: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_method_config_biz_payment_method_configuration_details,
              ]).annotate({
                description:
                  "Information about the payment method configuration used for this Checkout session if using dynamic payment methods.",
              }),
              Schema.Null,
            ]),
          ),
          payment_method_options: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripecheckout_session_payment_method_options,
              ]).annotate({
                description:
                  "Payment-method-specific configuration for the PaymentIntent or SetupIntent of this CheckoutSession.",
              }),
              Schema.Null,
            ]),
          ),
          payment_method_types: Schema.Array(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ).annotate({
            description:
              "A list of the types of payment methods (e.g. card) this Checkout\nSession is allowed to accept.",
          }),
          payment_status: Schema.Union([
            Schema.Literal("no_payment_required"),
            Schema.Literal("paid"),
            Schema.Literal("unpaid"),
          ]).annotate({
            description:
              "The payment status of the Checkout Session, one of `paid`, `unpaid`, or `no_payment_required`.\nYou can use this value to decide when to fulfill your customer's order.",
          }),
          permissions: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_pages_checkout_session_permissions,
              ]).annotate({
                description:
                  "This property is used to set up permissions for various actions (e.g., update) on the CheckoutSession object.\n\nFor specific permissions, please refer to their dedicated subsections, such as `permissions.update_shipping_details`.",
              }),
              Schema.Null,
            ]),
          ),
          phone_number_collection: Schema.optionalKey(
            Stripepayment_pages_checkout_session_phone_number_collection,
          ),
          presentment_details: Schema.optionalKey(
            Stripepayment_flows_payment_intent_presentment_details,
          ),
          recovered_from: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The ID of the original expired Checkout Session that triggered the recovery flow.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          redirect_on_completion: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("always"),
              Schema.Literal("if_required"),
              Schema.Literal("never"),
            ]).annotate({
              description:
                "This parameter applies to `ui_mode: embedded_page`. Learn more about the [redirect behavior](https://docs.stripe.com/payments/checkout/custom-success-page?payment-ui=embedded-form) of embedded sessions. Defaults to `always`.",
            }),
          ),
          return_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Applies to Checkout Sessions with `ui_mode: embedded_page` or `ui_mode: elements`. The URL to redirect your customer back to after they authenticate or cancel their payment on the payment method's app or site.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          saved_payment_method_options: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_pages_checkout_session_saved_payment_method_options,
              ]).annotate({
                description:
                  "Controls saved payment method settings for the session. Only available in `payment` and `subscription` mode.",
              }),
              Schema.Null,
            ]),
          ),
          setup_intent: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripesetup_intent,
              ]).annotate({
                description:
                  "The ID of the SetupIntent for Checkout Sessions in `setup` mode. You can't confirm or cancel the SetupIntent for a Checkout Session. To cancel, [expire the Checkout Session](https://docs.stripe.com/api/checkout/sessions/expire) instead.",
              }),
              Schema.Null,
            ]),
          ),
          shipping_address_collection: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_pages_checkout_session_shipping_address_collection,
              ]).annotate({
                description:
                  "When set, provides configuration for Checkout to collect a shipping address from a customer.",
              }),
              Schema.Null,
            ]),
          ),
          shipping_cost: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_pages_checkout_session_shipping_cost,
              ]).annotate({
                description:
                  "The details of the customer cost of shipping, including the customer chosen ShippingRate.",
              }),
              Schema.Null,
            ]),
          ),
          shipping_options: Schema.Array(
            Stripepayment_pages_checkout_session_shipping_option,
          ).annotate({
            description: "The shipping rate options applied to this Session.",
          }),
          status: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("complete"),
                Schema.Literal("expired"),
                Schema.Literal("open"),
              ]).annotate({
                description:
                  "The status of the Checkout Session, one of `open`, `complete`, or `expired`.",
              }),
              Schema.Null,
            ]),
          ),
          submit_type: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("auto"),
                Schema.Literal("book"),
                Schema.Literal("donate"),
                Schema.Literal("pay"),
                Schema.Literal("subscribe"),
              ]).annotate({
                description:
                  "Describes the type of transaction being performed by Checkout in order to customize\nrelevant text on the page, such as the submit button. `submit_type` can only be\nspecified on Checkout Sessions in `payment` mode. If blank or `auto`, `pay` is used.",
              }),
              Schema.Null,
            ]),
          ),
          subscription: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripesubscription,
              ]).annotate({
                description:
                  "The ID of the [Subscription](https://docs.stripe.com/api/subscriptions) for Checkout Sessions in `subscription` mode.",
              }),
              Schema.Null,
            ]),
          ),
          success_url: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The URL the customer will be directed to after the payment or\nsubscription creation is successful.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          tax_id_collection: Schema.optionalKey(
            Stripepayment_pages_checkout_session_tax_id_collection,
          ),
          total_details: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_pages_checkout_session_total_details,
              ]).annotate({
                description:
                  "Tax and discount details for the computed total amount.",
              }),
              Schema.Null,
            ]),
          ),
          ui_mode: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("elements"),
                Schema.Literal("embedded_page"),
                Schema.Literal("form"),
                Schema.Literal("hosted_page"),
              ]).annotate({
                description:
                  "The UI mode of the Session. Defaults to `hosted_page`.",
              }),
              Schema.Null,
            ]),
          ),
          url: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The URL to the Checkout Session. Applies to Checkout Sessions with `ui_mode: hosted_page`. Redirect customers to this URL to take them to Checkout. If you\u2019re using [Custom Domains](https://docs.stripe.com/payments/checkout/custom-domains), the URL will use your subdomain. Otherwise, it\u2019ll use `checkout.stripe.com.`\nThis value is only present when the session is active.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          wallet_options: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripecheckout_session_wallet_options]).annotate({
                description:
                  "Wallet-specific configuration for this Checkout Session.",
              }),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripecheckout.session",
        title: "Checkout Session",
        description:
          "A Checkout Session represents your customer's session as they pay for\none-time purchases or subscriptions through [Checkout](https://docs.stripe.com/payments/checkout)\nor [Payment Links](https://docs.stripe.com/payments/payment-links). We recommend creating a\nnew Session each time your customer attempts to pay.\n\nOnce payment is successful, the Checkout Session will contain a reference\nto the [Customer](https://docs.stripe.com/api/customers), and either the successful\n[PaymentIntent](https://docs.stripe.com/api/payment_intents) or an active\n[Subscription](https://docs.stripe.com/api/subscriptions).\n\nYou can create a Checkout Session on your server and redirect to its URL\nto begin Checkout.\n\nRelated guide: [Checkout quickstart](https://docs.stripe.com/checkout/quickstart)",
      }),
  );
export type Stripecheckout_session = {
  readonly adaptive_pricing?:
    | Stripepayment_pages_checkout_session_adaptive_pricing
    | typeof Schema.Null.Type;
  readonly after_expiration?:
    | Stripepayment_pages_checkout_session_after_expiration
    | typeof Schema.Null.Type;
  readonly allow_promotion_codes?:
    | typeof Schema.Boolean.Type
    | typeof Schema.Null.Type;
  readonly allowed_payment_method_types?:
    | ReadonlyArray<typeof Schema.String.Type>
    | typeof Schema.Null.Type;
  readonly amount_subtotal?:
    | typeof Schema.Number.Type
    | typeof Schema.Null.Type;
  readonly amount_total?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly automatic_tax: Stripepayment_pages_checkout_session_automatic_tax;
  readonly billing_address_collection?:
    | ("auto" | "required")
    | typeof Schema.Null.Type;
  readonly branding_settings?: Stripepayment_pages_checkout_session_branding_settings;
  readonly cancel_url?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly client_reference_id?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly client_secret?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly collected_information?:
    | Stripepayment_pages_checkout_session_collected_information
    | typeof Schema.Null.Type;
  readonly consent?:
    | Stripepayment_pages_checkout_session_consent
    | typeof Schema.Null.Type;
  readonly consent_collection?:
    | Stripepayment_pages_checkout_session_consent_collection
    | typeof Schema.Null.Type;
  readonly created: typeof Schema.Number.Type;
  readonly currency?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly currency_conversion?:
    | Stripepayment_pages_checkout_session_currency_conversion
    | typeof Schema.Null.Type;
  readonly custom_fields: ReadonlyArray<Stripepayment_pages_checkout_session_custom_fields>;
  readonly custom_text: Stripepayment_pages_checkout_session_custom_text;
  readonly customer?:
    | (typeof Schema.String.Type | Stripecustomer | Stripedeleted_customer)
    | typeof Schema.Null.Type;
  readonly customer_account?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly customer_creation?:
    | ("always" | "if_required")
    | typeof Schema.Null.Type;
  readonly customer_details?:
    | Stripepayment_pages_checkout_session_customer_details
    | typeof Schema.Null.Type;
  readonly customer_email?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly discounts?:
    | ReadonlyArray<Stripepayment_pages_checkout_session_discount>
    | typeof Schema.Null.Type;
  readonly excluded_payment_method_types?: ReadonlyArray<
    typeof Schema.String.Type
  >;
  readonly expires_at: typeof Schema.Number.Type;
  readonly id: typeof Schema.String.Type;
  readonly integration_identifier?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly invoice?:
    | (typeof Schema.String.Type | Stripeinvoice)
    | typeof Schema.Null.Type;
  readonly invoice_creation?:
    | Stripepayment_pages_checkout_session_invoice_creation
    | typeof Schema.Null.Type;
  readonly line_items?: {
    readonly data: ReadonlyArray<Stripeitem>;
    readonly has_more: typeof Schema.Boolean.Type;
    readonly object: "list";
    readonly url: typeof Schema.String.Type;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly locale?:
    | (
        | "auto"
        | "bg"
        | "cs"
        | "da"
        | "de"
        | "el"
        | "en"
        | "en-GB"
        | "es"
        | "es-419"
        | "et"
        | "fi"
        | "fil"
        | "fr"
        | "fr-CA"
        | "hi-IN"
        | "hr"
        | "hu"
        | "id"
        | "it"
        | "ja"
        | "ko"
        | "lt"
        | "lv"
        | "ms"
        | "mt"
        | "nb"
        | "nl"
        | "pl"
        | "pt"
        | "pt-BR"
        | "ro"
        | "ru"
        | "sk"
        | "sl"
        | "sv"
        | "th"
        | "tr"
        | "vi"
        | "zh"
        | "zh-HK"
        | "zh-TW"
      )
    | typeof Schema.Null.Type;
  readonly managed_payments?:
    | Stripepayment_pages_checkout_session_managed_payments
    | typeof Schema.Null.Type;
  readonly metadata?:
    | Readonly<Record<typeof Schema.String.Type, typeof Schema.String.Type>>
    | typeof Schema.Null.Type;
  readonly mode: "payment" | "setup" | "subscription";
  readonly name_collection?: Stripepayment_pages_checkout_session_name_collection;
  readonly object: "checkout.session";
  readonly optional_items?:
    | ReadonlyArray<Stripepayment_pages_checkout_session_optional_item>
    | typeof Schema.Null.Type;
  readonly origin_context?: ("mobile_app" | "web") | typeof Schema.Null.Type;
  readonly payment_intent?:
    | (typeof Schema.String.Type | Stripepayment_intent)
    | typeof Schema.Null.Type;
  readonly payment_link?:
    | (typeof Schema.String.Type | Stripepayment_link)
    | typeof Schema.Null.Type;
  readonly payment_method_collection?:
    | ("always" | "if_required")
    | typeof Schema.Null.Type;
  readonly payment_method_configuration_details?:
    | Stripepayment_method_config_biz_payment_method_configuration_details
    | typeof Schema.Null.Type;
  readonly payment_method_options?:
    | Stripecheckout_session_payment_method_options
    | typeof Schema.Null.Type;
  readonly payment_method_types: ReadonlyArray<typeof Schema.String.Type>;
  readonly payment_status: "no_payment_required" | "paid" | "unpaid";
  readonly permissions?:
    | Stripepayment_pages_checkout_session_permissions
    | typeof Schema.Null.Type;
  readonly phone_number_collection?: Stripepayment_pages_checkout_session_phone_number_collection;
  readonly presentment_details?: Stripepayment_flows_payment_intent_presentment_details;
  readonly recovered_from?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly redirect_on_completion?: "always" | "if_required" | "never";
  readonly return_url?: typeof Schema.String.Type;
  readonly saved_payment_method_options?:
    | Stripepayment_pages_checkout_session_saved_payment_method_options
    | typeof Schema.Null.Type;
  readonly setup_intent?:
    | (typeof Schema.String.Type | Stripesetup_intent)
    | typeof Schema.Null.Type;
  readonly shipping_address_collection?:
    | Stripepayment_pages_checkout_session_shipping_address_collection
    | typeof Schema.Null.Type;
  readonly shipping_cost?:
    | Stripepayment_pages_checkout_session_shipping_cost
    | typeof Schema.Null.Type;
  readonly shipping_options: ReadonlyArray<Stripepayment_pages_checkout_session_shipping_option>;
  readonly status?: ("complete" | "expired" | "open") | typeof Schema.Null.Type;
  readonly submit_type?:
    | ("auto" | "book" | "donate" | "pay" | "subscribe")
    | typeof Schema.Null.Type;
  readonly subscription?:
    | (typeof Schema.String.Type | Stripesubscription)
    | typeof Schema.Null.Type;
  readonly success_url?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly tax_id_collection?: Stripepayment_pages_checkout_session_tax_id_collection;
  readonly total_details?:
    | Stripepayment_pages_checkout_session_total_details
    | typeof Schema.Null.Type;
  readonly ui_mode?:
    | ("elements" | "embedded_page" | "form" | "hosted_page")
    | typeof Schema.Null.Type;
  readonly url?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly wallet_options?:
    | Stripecheckout_session_wallet_options
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripecredit_note: Schema.Codec<Stripecredit_note> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripecredit_note> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount: Schema.Number.annotate({
            description:
              "The integer amount in cents (or local equivalent) representing the total amount of the credit note, including tax.",
          }).check(Schema.isInt()),
          amount_shipping: Schema.Number.annotate({
            description: "This is the sum of all the shipping amounts.",
          }).check(Schema.isInt()),
          created: Schema.Number.annotate({
            description:
              "Time at which the object was created. Measured in seconds since the Unix epoch.",
            format: "unix-time",
          }).check(Schema.isInt()),
          currency: Schema.String.annotate({
            description:
              "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
            format: "currency",
          }),
          customer: Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Stripecustomer,
            Stripedeleted_customer,
          ]).annotate({ description: "ID of the customer." }),
          customer_account: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "ID of the account representing the customer.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          customer_balance_transaction: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripecustomer_balance_transaction,
              ]).annotate({
                description:
                  "Customer balance transaction related to this credit note.",
              }),
              Schema.Null,
            ]),
          ),
          discount_amount: Schema.Number.annotate({
            description:
              "The integer amount in cents (or local equivalent) representing the total amount of discount that was credited.",
          }).check(Schema.isInt()),
          discount_amounts: Schema.Array(
            Stripediscounts_resource_discount_amount,
          ).annotate({
            description:
              "The aggregate amounts calculated per discount for all line items.",
          }),
          effective_at: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "The date when this credit note is in effect. Same as `created` unless overwritten. When defined, this value replaces the system-generated 'Date of issue' printed on the credit note PDF.",
                format: "unix-time",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          invoice: Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Stripeinvoice,
          ]).annotate({ description: "ID of the invoice." }),
          lines: Schema.StructWithRest(
            Schema.Struct({
              data: Schema.Array(Stripecredit_note_line_item).annotate({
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
              }).check(Schema.isMaxCodePoints(5000)),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({
            title: "CreditNoteLinesList",
            description: "Line items that make up the credit note",
          }),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.",
          }),
          memo: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Customer-facing text that appears on the credit note PDF.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          metadata: Schema.optionalKey(
            Schema.Union([
              Schema.Record(
                Schema.String,
                Schema.String.check(Schema.isMaxCodePoints(500)),
              ).annotate({
                description:
                  "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
              }),
              Schema.Null,
            ]),
          ),
          number: Schema.String.annotate({
            description:
              "A unique number that identifies this particular credit note and appears on the PDF of the credit note and its associated invoice.",
          }).check(Schema.isMaxCodePoints(5000)),
          object: Schema.Literal("credit_note").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          out_of_band_amount: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description: "Amount that was credited outside of Stripe.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          pdf: Schema.String.annotate({
            description: "The link to download the PDF of the credit note.",
          }).check(Schema.isMaxCodePoints(5000)),
          post_payment_amount: Schema.Number.annotate({
            description:
              "The amount of the credit note that was refunded to the customer, credited to the customer's balance, credited outside of Stripe, or any combination thereof.",
          }).check(Schema.isInt()),
          pre_payment_amount: Schema.Number.annotate({
            description:
              "The amount of the credit note by which the invoice's `amount_remaining` and `amount_due` were reduced.",
          }).check(Schema.isInt()),
          pretax_credit_amounts: Schema.Array(
            Stripecredit_notes_pretax_credit_amount,
          ).annotate({
            description:
              "The pretax credit amounts (ex: discount, credit grants, etc) for all line items.",
          }),
          reason: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("duplicate"),
                Schema.Literal("fraudulent"),
                Schema.Literal("order_change"),
                Schema.Literal("product_unsatisfactory"),
              ]).annotate({
                description:
                  "Reason for issuing this credit note, one of `duplicate`, `fraudulent`, `order_change`, or `product_unsatisfactory`",
              }),
              Schema.Null,
            ]),
          ),
          refunds: Schema.Array(Stripecredit_note_refund).annotate({
            description: "Refunds related to this credit note.",
          }),
          shipping_cost: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeinvoices_resource_shipping_cost]).annotate({
                description:
                  "The details of the cost of shipping, including the ShippingRate applied to the invoice.",
              }),
              Schema.Null,
            ]),
          ),
          status: Schema.Union([
            Schema.Literal("issued"),
            Schema.Literal("void"),
          ]).annotate({
            description:
              "Status of this credit note, one of `issued` or `void`. Learn more about [voiding credit notes](https://docs.stripe.com/billing/invoices/credit-notes#voiding).",
          }),
          subtotal: Schema.Number.annotate({
            description:
              "The integer amount in cents (or local equivalent) representing the amount of the credit note, excluding exclusive tax and invoice level discounts.",
          }).check(Schema.isInt()),
          subtotal_excluding_tax: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "The integer amount in cents (or local equivalent) representing the amount of the credit note, excluding all tax and invoice level discounts.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          total: Schema.Number.annotate({
            description:
              "The integer amount in cents (or local equivalent) representing the total amount of the credit note, including tax and all discount.",
          }).check(Schema.isInt()),
          total_excluding_tax: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "The integer amount in cents (or local equivalent) representing the total amount of the credit note, excluding tax, but including discounts.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          total_taxes: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Stripebilling_bill_resource_invoicing_taxes_tax,
              ).annotate({
                description:
                  "The aggregate tax information for all line items.",
              }),
              Schema.Null,
            ]),
          ),
          type: Schema.Union([
            Schema.Literal("mixed"),
            Schema.Literal("post_payment"),
            Schema.Literal("pre_payment"),
          ]).annotate({
            description:
              "Type of this credit note, one of `pre_payment` or `post_payment`. A `pre_payment` credit note means it was issued when the invoice was open. A `post_payment` credit note means it was issued when the invoice was paid.",
          }),
          voided_at: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description: "The time that the credit note was voided.",
                format: "unix-time",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripecredit_note",
        title: "Credit Note",
        description:
          "Issue a credit note to adjust an invoice's amount after the invoice is finalized.\n\nRelated guide: [Credit notes](https://docs.stripe.com/billing/invoices/credit-notes)",
      }),
  );
export type Stripecredit_note = {
  readonly amount: typeof Schema.Number.Type;
  readonly amount_shipping: typeof Schema.Number.Type;
  readonly created: typeof Schema.Number.Type;
  readonly currency: typeof Schema.String.Type;
  readonly customer:
    | typeof Schema.String.Type
    | Stripecustomer
    | Stripedeleted_customer;
  readonly customer_account?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly customer_balance_transaction?:
    | (typeof Schema.String.Type | Stripecustomer_balance_transaction)
    | typeof Schema.Null.Type;
  readonly discount_amount: typeof Schema.Number.Type;
  readonly discount_amounts: ReadonlyArray<Stripediscounts_resource_discount_amount>;
  readonly effective_at?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly id: typeof Schema.String.Type;
  readonly invoice: typeof Schema.String.Type | Stripeinvoice;
  readonly lines: {
    readonly data: ReadonlyArray<Stripecredit_note_line_item>;
    readonly has_more: typeof Schema.Boolean.Type;
    readonly object: "list";
    readonly url: typeof Schema.String.Type;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly memo?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly metadata?:
    | Readonly<Record<typeof Schema.String.Type, typeof Schema.String.Type>>
    | typeof Schema.Null.Type;
  readonly number: typeof Schema.String.Type;
  readonly object: "credit_note";
  readonly out_of_band_amount?:
    | typeof Schema.Number.Type
    | typeof Schema.Null.Type;
  readonly pdf: typeof Schema.String.Type;
  readonly post_payment_amount: typeof Schema.Number.Type;
  readonly pre_payment_amount: typeof Schema.Number.Type;
  readonly pretax_credit_amounts: ReadonlyArray<Stripecredit_notes_pretax_credit_amount>;
  readonly reason?:
    | ("duplicate" | "fraudulent" | "order_change" | "product_unsatisfactory")
    | typeof Schema.Null.Type;
  readonly refunds: ReadonlyArray<Stripecredit_note_refund>;
  readonly shipping_cost?:
    | Stripeinvoices_resource_shipping_cost
    | typeof Schema.Null.Type;
  readonly status: "issued" | "void";
  readonly subtotal: typeof Schema.Number.Type;
  readonly subtotal_excluding_tax?:
    | typeof Schema.Number.Type
    | typeof Schema.Null.Type;
  readonly total: typeof Schema.Number.Type;
  readonly total_excluding_tax?:
    | typeof Schema.Number.Type
    | typeof Schema.Null.Type;
  readonly total_taxes?:
    | ReadonlyArray<Stripebilling_bill_resource_invoicing_taxes_tax>
    | typeof Schema.Null.Type;
  readonly type: "mixed" | "post_payment" | "pre_payment";
  readonly voided_at?: typeof Schema.Number.Type | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
