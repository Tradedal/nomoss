// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Function as Fn, Schema } from "effect";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/v1\\/accounts", "u")),
);
export const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/v1\\/apple_pay\\/domains", "u")),
);
export const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/v1\\/apps\\/installs", "u")),
);
export const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/v1\\/billing\\/alerts", "u")),
);
export const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^\\/v1\\/billing\\/credit_grants", "u"),
  ),
);
export const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/v1\\/billing\\/meters", "u")),
);
export const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^\\/v1\\/billing\\/meters\\/[^/]+\\/event_summaries",
      "u",
    ),
  ),
);
export const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^\\/v1\\/billing_portal\\/configurations", "u"),
  ),
);
export const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/v1\\/charges", "u")),
);
export const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/v1\\/climate\\/orders", "u")),
);
export const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/v1\\/coupons", "u")),
);
export const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/v1\\/customers", "u")),
);
export const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^\\/v1\\/entitlements\\/features", "u"),
  ),
);
export const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/v1\\/file_links", "u")),
);
export const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^\\/v1\\/identity\\/verification_sessions", "u"),
  ),
);
export const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/v1\\/invoiceitems", "u")),
);
export const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/v1\\/invoices", "u")),
);
export const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^\\/v1\\/issuing\\/cardholders", "u"),
  ),
);
export const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/v1\\/issuing\\/cards", "u")),
);
export const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/v1\\/issuing\\/disputes", "u")),
);
export const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^\\/v1\\/issuing\\/personalization_designs", "u"),
  ),
);
export const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/v1\\/payment_intents", "u")),
);
export const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/v1\\/payment_links", "u")),
);
export const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^\\/v1\\/payment_method_configurations", "u"),
  ),
);
export const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^\\/v1\\/payment_method_domains", "u"),
  ),
);
export const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/v1\\/payment_methods", "u")),
);
export const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/v1\\/payouts", "u")),
);
export const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/v1\\/plans", "u")),
);
export const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/v1\\/prices", "u")),
);
export const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/v1\\/products", "u")),
);
export const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/v1\\/promotion_codes", "u")),
);
export const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/v1\\/quotes", "u")),
);
export const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^\\/v1\\/radar\\/value_list_items", "u"),
  ),
);
export const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/v1\\/radar\\/value_lists", "u")),
);
export const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/v1\\/refunds", "u")),
);
export const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^\\/v1\\/reporting\\/report_runs", "u"),
  ),
);
export const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/v1\\/setup_intents", "u")),
);
export const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/v1\\/shipping_rates", "u")),
);
export const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/v1\\/subscription_items", "u")),
);
export const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^\\/v1\\/subscription_schedules", "u"),
  ),
);
export const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/v1\\/subscriptions", "u")),
);
export const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/v1\\/tax\\/locations", "u")),
);
export const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/v1\\/tax\\/registrations", "u")),
);
export const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/v1\\/tax_rates", "u")),
);
export const schemaPattern_45 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^\\/v1\\/terminal\\/configurations", "u"),
  ),
);
export const schemaPattern_46 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^\\/v1\\/terminal\\/deploy_plans", "u"),
  ),
);
export const schemaPattern_47 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^\\/v1\\/terminal\\/device_asset_versions", "u"),
  ),
);
export const schemaPattern_48 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^\\/v1\\/terminal\\/device_assets", "u"),
  ),
);
export const schemaPattern_49 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^\\/v1\\/terminal\\/device_deploy_groups", "u"),
  ),
);
export const schemaPattern_50 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/v1\\/terminal\\/locations", "u")),
);
export const schemaPattern_51 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^\\/v1\\/test_helpers\\/test_clocks", "u"),
  ),
);
export const schemaPattern_52 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^\\/v1\\/three_d_secure\\/authentications", "u"),
  ),
);
export const schemaPattern_53 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/v1\\/topups", "u")),
);
export const schemaPattern_54 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/v1\\/transfers", "u")),
);
export const schemaPattern_55 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^\\/v1\\/treasury\\/financial_accounts", "u"),
  ),
);
export const schemaPattern_56 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^\\/v1\\/treasury\\/outbound_payments", "u"),
  ),
);
export const schemaPattern_57 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/v1\\/webhook_endpoints", "u")),
);
export const schemaPattern_58 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^\\/v1\\/financial_connections\\/accounts", "u"),
  ),
);
export const schemaPattern_59 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^\\/v1\\/treasury\\/transaction_entries", "u"),
  ),
);
