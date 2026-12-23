// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import {
  Stripedeleted_webhook_endpoint,
  Stripeerror,
  Stripewebhook_endpoint,
} from "./models/common.js";
import { schemaPattern_57 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetWebhookEndpointsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ending_before: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
    ),
    limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    starting_after: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
  }),
);
export type GetWebhookEndpointsInput = typeof GetWebhookEndpointsInput.Type;
export const PostWebhookEndpointsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    api_version: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("2011-01-01"),
        Schema.Literal("2011-06-21"),
        Schema.Literal("2011-06-28"),
        Schema.Literal("2011-08-01"),
        Schema.Literal("2011-09-15"),
        Schema.Literal("2011-11-17"),
        Schema.Literal("2012-02-23"),
        Schema.Literal("2012-03-25"),
        Schema.Literal("2012-06-18"),
        Schema.Literal("2012-06-28"),
        Schema.Literal("2012-07-09"),
        Schema.Literal("2012-09-24"),
        Schema.Literal("2012-10-26"),
        Schema.Literal("2012-11-07"),
        Schema.Literal("2013-02-11"),
        Schema.Literal("2013-02-13"),
        Schema.Literal("2013-07-05"),
        Schema.Literal("2013-08-12"),
        Schema.Literal("2013-08-13"),
        Schema.Literal("2013-10-29"),
        Schema.Literal("2013-12-03"),
        Schema.Literal("2014-01-31"),
        Schema.Literal("2014-03-13"),
        Schema.Literal("2014-03-28"),
        Schema.Literal("2014-05-19"),
        Schema.Literal("2014-06-13"),
        Schema.Literal("2014-06-17"),
        Schema.Literal("2014-07-22"),
        Schema.Literal("2014-07-26"),
        Schema.Literal("2014-08-04"),
        Schema.Literal("2014-08-20"),
        Schema.Literal("2014-09-08"),
        Schema.Literal("2014-10-07"),
        Schema.Literal("2014-11-05"),
        Schema.Literal("2014-11-20"),
        Schema.Literal("2014-12-08"),
        Schema.Literal("2014-12-17"),
        Schema.Literal("2014-12-22"),
        Schema.Literal("2015-01-11"),
        Schema.Literal("2015-01-26"),
        Schema.Literal("2015-02-10"),
        Schema.Literal("2015-02-16"),
        Schema.Literal("2015-02-18"),
        Schema.Literal("2015-03-24"),
        Schema.Literal("2015-04-07"),
        Schema.Literal("2015-06-15"),
        Schema.Literal("2015-07-07"),
        Schema.Literal("2015-07-13"),
        Schema.Literal("2015-07-28"),
        Schema.Literal("2015-08-07"),
        Schema.Literal("2015-08-19"),
        Schema.Literal("2015-09-03"),
        Schema.Literal("2015-09-08"),
        Schema.Literal("2015-09-23"),
        Schema.Literal("2015-10-01"),
        Schema.Literal("2015-10-12"),
        Schema.Literal("2015-10-16"),
        Schema.Literal("2016-02-03"),
        Schema.Literal("2016-02-19"),
        Schema.Literal("2016-02-22"),
        Schema.Literal("2016-02-23"),
        Schema.Literal("2016-02-29"),
        Schema.Literal("2016-03-07"),
        Schema.Literal("2016-06-15"),
        Schema.Literal("2016-07-06"),
        Schema.Literal("2016-10-19"),
        Schema.Literal("2017-01-27"),
        Schema.Literal("2017-02-14"),
        Schema.Literal("2017-04-06"),
        Schema.Literal("2017-05-25"),
        Schema.Literal("2017-06-05"),
        Schema.Literal("2017-08-15"),
        Schema.Literal("2017-12-14"),
        Schema.Literal("2018-01-23"),
        Schema.Literal("2018-02-05"),
        Schema.Literal("2018-02-06"),
        Schema.Literal("2018-02-28"),
        Schema.Literal("2018-05-21"),
        Schema.Literal("2018-07-27"),
        Schema.Literal("2018-08-23"),
        Schema.Literal("2018-09-06"),
        Schema.Literal("2018-09-24"),
        Schema.Literal("2018-10-31"),
        Schema.Literal("2018-11-08"),
        Schema.Literal("2019-02-11"),
        Schema.Literal("2019-02-19"),
        Schema.Literal("2019-03-14"),
        Schema.Literal("2019-05-16"),
        Schema.Literal("2019-08-14"),
        Schema.Literal("2019-09-09"),
        Schema.Literal("2019-10-08"),
        Schema.Literal("2019-10-17"),
        Schema.Literal("2019-11-05"),
        Schema.Literal("2019-12-03"),
        Schema.Literal("2020-03-02"),
        Schema.Literal("2020-08-27"),
        Schema.Literal("2022-08-01"),
        Schema.Literal("2022-11-15"),
        Schema.Literal("2023-08-16"),
        Schema.Literal("2023-10-16"),
        Schema.Literal("2024-04-10"),
        Schema.Literal("2024-06-20"),
        Schema.Literal("2024-09-30.acacia"),
        Schema.Literal("2024-10-28.acacia"),
        Schema.Literal("2024-11-20.acacia"),
        Schema.Literal("2024-12-18.acacia"),
        Schema.Literal("2025-01-27.acacia"),
        Schema.Literal("2025-02-24.acacia"),
        Schema.Literal("2025-03-01.dashboard"),
        Schema.Literal("2025-03-31.basil"),
        Schema.Literal("2025-04-30.basil"),
        Schema.Literal("2025-05-28.basil"),
        Schema.Literal("2025-06-30.basil"),
        Schema.Literal("2025-07-30.basil"),
        Schema.Literal("2025-08-27.basil"),
        Schema.Literal("2025-09-30.clover"),
        Schema.Literal("2025-10-29.clover"),
        Schema.Literal("2025-11-17.clover"),
        Schema.Literal("2025-12-15.clover"),
        Schema.Literal("2026-01-28.clover"),
        Schema.Literal("2026-02-25.clover"),
        Schema.Literal("2026-03-25.dahlia"),
        Schema.Literal("2026-04-22.dahlia"),
        Schema.Literal("2026-05-27.dahlia"),
        Schema.Literal("2026-06-24.dahlia"),
        Schema.Literal("2026-07-29.dahlia"),
        Schema.Literal("2026-08-26.dahlia"),
        Schema.Literal("2026-09-30.endive"),
        Schema.Literal("2026-10-28.endive"),
        Schema.Literal("2026-11-18.endive"),
        Schema.Literal("2026-12-16.endive"),
      ]).annotate({
        description:
          "Events sent to this endpoint will be generated with this Stripe Version instead of your account's default Stripe Version.",
      }),
    ),
    connect: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether this endpoint should receive events from connected accounts (`true`), or from your account (`false`). Defaults to `false`.",
      }),
    ),
    description: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(Schema.isMaxCodePoints(5000)),
        Schema.Literal(""),
      ]).annotate({
        description: "An optional description of what the webhook is used for.",
      }),
    ),
    enabled_events: Schema.Array(
      Schema.Union([
        Schema.Literal("*"),
        Schema.Literal("account.application.authorized"),
        Schema.Literal("account.application.deauthorized"),
        Schema.Literal("account.external_account.created"),
        Schema.Literal("account.external_account.deleted"),
        Schema.Literal("account.external_account.updated"),
        Schema.Literal("account.updated"),
        Schema.Literal("application_fee.created"),
        Schema.Literal("application_fee.refund.updated"),
        Schema.Literal("application_fee.refunded"),
        Schema.Literal("apps.install.created"),
        Schema.Literal("apps.install.deleted"),
        Schema.Literal("apps.install.updated"),
        Schema.Literal("balance.available"),
        Schema.Literal("balance_settings.updated"),
        Schema.Literal("billing.alert.triggered"),
        Schema.Literal("billing.credit_balance_transaction.created"),
        Schema.Literal("billing.credit_grant.created"),
        Schema.Literal("billing.credit_grant.updated"),
        Schema.Literal("billing.meter.created"),
        Schema.Literal("billing.meter.deactivated"),
        Schema.Literal("billing.meter.reactivated"),
        Schema.Literal("billing.meter.updated"),
        Schema.Literal("billing_portal.configuration.created"),
        Schema.Literal("billing_portal.configuration.updated"),
        Schema.Literal("billing_portal.session.created"),
        Schema.Literal("capability.updated"),
        Schema.Literal("cash_balance.funds_available"),
        Schema.Literal("charge.captured"),
        Schema.Literal("charge.dispute.closed"),
        Schema.Literal("charge.dispute.created"),
        Schema.Literal("charge.dispute.funds_reinstated"),
        Schema.Literal("charge.dispute.funds_withdrawn"),
        Schema.Literal("charge.dispute.updated"),
        Schema.Literal("charge.expired"),
        Schema.Literal("charge.failed"),
        Schema.Literal("charge.pending"),
        Schema.Literal("charge.refund.updated"),
        Schema.Literal("charge.refunded"),
        Schema.Literal("charge.succeeded"),
        Schema.Literal("charge.updated"),
        Schema.Literal("checkout.session.async_payment_failed"),
        Schema.Literal("checkout.session.async_payment_succeeded"),
        Schema.Literal("checkout.session.completed"),
        Schema.Literal("checkout.session.expired"),
        Schema.Literal("climate.order.canceled"),
        Schema.Literal("climate.order.created"),
        Schema.Literal("climate.order.delayed"),
        Schema.Literal("climate.order.delivered"),
        Schema.Literal("climate.order.product_substituted"),
        Schema.Literal("climate.product.created"),
        Schema.Literal("climate.product.pricing_updated"),
        Schema.Literal("coupon.created"),
        Schema.Literal("coupon.deleted"),
        Schema.Literal("coupon.updated"),
        Schema.Literal("credit_note.created"),
        Schema.Literal("credit_note.updated"),
        Schema.Literal("credit_note.voided"),
        Schema.Literal("customer.created"),
        Schema.Literal("customer.deleted"),
        Schema.Literal("customer.discount.created"),
        Schema.Literal("customer.discount.deleted"),
        Schema.Literal("customer.discount.updated"),
        Schema.Literal("customer.source.created"),
        Schema.Literal("customer.source.deleted"),
        Schema.Literal("customer.source.expiring"),
        Schema.Literal("customer.source.updated"),
        Schema.Literal("customer.subscription.created"),
        Schema.Literal("customer.subscription.deleted"),
        Schema.Literal("customer.subscription.paused"),
        Schema.Literal("customer.subscription.pending_update_applied"),
        Schema.Literal("customer.subscription.pending_update_expired"),
        Schema.Literal("customer.subscription.resumed"),
        Schema.Literal("customer.subscription.trial_will_end"),
        Schema.Literal("customer.subscription.updated"),
        Schema.Literal("customer.tax_id.created"),
        Schema.Literal("customer.tax_id.deleted"),
        Schema.Literal("customer.tax_id.updated"),
        Schema.Literal("customer.updated"),
        Schema.Literal("customer_cash_balance_transaction.created"),
        Schema.Literal("entitlements.active_entitlement_summary.updated"),
        Schema.Literal("file.created"),
        Schema.Literal("financial_connections.account.account_numbers_updated"),
        Schema.Literal("financial_connections.account.created"),
        Schema.Literal("financial_connections.account.deactivated"),
        Schema.Literal("financial_connections.account.disconnected"),
        Schema.Literal(
          "financial_connections.account.expected_deactivation_date_updated",
        ),
        Schema.Literal("financial_connections.account.reactivated"),
        Schema.Literal("financial_connections.account.refreshed_balance"),
        Schema.Literal("financial_connections.account.refreshed_ownership"),
        Schema.Literal("financial_connections.account.refreshed_transactions"),
        Schema.Literal(
          "financial_connections.account.supported_payment_method_types_updated",
        ),
        Schema.Literal(
          "financial_connections.account.upcoming_account_number_expiry",
        ),
        Schema.Literal("financial_connections.account.upcoming_deactivation"),
        Schema.Literal(
          "financial_connections.authorization.expected_deactivation_date_updated",
        ),
        Schema.Literal(
          "financial_connections.authorization.upcoming_deactivation",
        ),
        Schema.Literal("identity.verification_session.canceled"),
        Schema.Literal("identity.verification_session.created"),
        Schema.Literal("identity.verification_session.processing"),
        Schema.Literal("identity.verification_session.redacted"),
        Schema.Literal("identity.verification_session.requires_input"),
        Schema.Literal("identity.verification_session.verified"),
        Schema.Literal("invoice.created"),
        Schema.Literal("invoice.deleted"),
        Schema.Literal("invoice.finalization_failed"),
        Schema.Literal("invoice.finalized"),
        Schema.Literal("invoice.marked_uncollectible"),
        Schema.Literal("invoice.overdue"),
        Schema.Literal("invoice.overpaid"),
        Schema.Literal("invoice.paid"),
        Schema.Literal("invoice.payment_action_required"),
        Schema.Literal("invoice.payment_attempt_required"),
        Schema.Literal("invoice.payment_failed"),
        Schema.Literal("invoice.payment_succeeded"),
        Schema.Literal("invoice.sent"),
        Schema.Literal("invoice.upcoming"),
        Schema.Literal("invoice.updated"),
        Schema.Literal("invoice.voided"),
        Schema.Literal("invoice.will_be_due"),
        Schema.Literal("invoice_payment.paid"),
        Schema.Literal("invoiceitem.created"),
        Schema.Literal("invoiceitem.deleted"),
        Schema.Literal("issuing_authorization.created"),
        Schema.Literal("issuing_authorization.request"),
        Schema.Literal("issuing_authorization.updated"),
        Schema.Literal("issuing_card.created"),
        Schema.Literal("issuing_card.updated"),
        Schema.Literal("issuing_cardholder.created"),
        Schema.Literal("issuing_cardholder.updated"),
        Schema.Literal("issuing_dispute.closed"),
        Schema.Literal("issuing_dispute.created"),
        Schema.Literal("issuing_dispute.funds_reinstated"),
        Schema.Literal("issuing_dispute.funds_rescinded"),
        Schema.Literal("issuing_dispute.submitted"),
        Schema.Literal("issuing_dispute.updated"),
        Schema.Literal("issuing_personalization_design.activated"),
        Schema.Literal("issuing_personalization_design.deactivated"),
        Schema.Literal("issuing_personalization_design.rejected"),
        Schema.Literal("issuing_personalization_design.updated"),
        Schema.Literal("issuing_token.created"),
        Schema.Literal("issuing_token.updated"),
        Schema.Literal("issuing_transaction.created"),
        Schema.Literal("issuing_transaction.purchase_details_receipt_updated"),
        Schema.Literal("issuing_transaction.updated"),
        Schema.Literal("mandate.updated"),
        Schema.Literal("payment_intent.amount_capturable_updated"),
        Schema.Literal("payment_intent.canceled"),
        Schema.Literal("payment_intent.created"),
        Schema.Literal("payment_intent.partially_funded"),
        Schema.Literal("payment_intent.payment_failed"),
        Schema.Literal("payment_intent.processing"),
        Schema.Literal("payment_intent.requires_action"),
        Schema.Literal("payment_intent.succeeded"),
        Schema.Literal("payment_link.created"),
        Schema.Literal("payment_link.updated"),
        Schema.Literal("payment_method.attached"),
        Schema.Literal("payment_method.automatically_updated"),
        Schema.Literal("payment_method.detached"),
        Schema.Literal("payment_method.updated"),
        Schema.Literal("payout.canceled"),
        Schema.Literal("payout.created"),
        Schema.Literal("payout.failed"),
        Schema.Literal("payout.paid"),
        Schema.Literal("payout.reconciliation_completed"),
        Schema.Literal("payout.updated"),
        Schema.Literal("person.created"),
        Schema.Literal("person.deleted"),
        Schema.Literal("person.updated"),
        Schema.Literal("plan.created"),
        Schema.Literal("plan.deleted"),
        Schema.Literal("plan.updated"),
        Schema.Literal("price.created"),
        Schema.Literal("price.deleted"),
        Schema.Literal("price.updated"),
        Schema.Literal("product.created"),
        Schema.Literal("product.deleted"),
        Schema.Literal("product.updated"),
        Schema.Literal("promotion_code.created"),
        Schema.Literal("promotion_code.updated"),
        Schema.Literal("quote.accepted"),
        Schema.Literal("quote.canceled"),
        Schema.Literal("quote.created"),
        Schema.Literal("quote.finalized"),
        Schema.Literal("radar.early_fraud_warning.created"),
        Schema.Literal("radar.early_fraud_warning.updated"),
        Schema.Literal("refund.created"),
        Schema.Literal("refund.failed"),
        Schema.Literal("refund.updated"),
        Schema.Literal("reporting.report_run.failed"),
        Schema.Literal("reporting.report_run.succeeded"),
        Schema.Literal("reporting.report_type.updated"),
        Schema.Literal("reserve.hold.created"),
        Schema.Literal("reserve.hold.updated"),
        Schema.Literal("reserve.plan.created"),
        Schema.Literal("reserve.plan.disabled"),
        Schema.Literal("reserve.plan.expired"),
        Schema.Literal("reserve.plan.updated"),
        Schema.Literal("reserve.release.created"),
        Schema.Literal("review.closed"),
        Schema.Literal("review.opened"),
        Schema.Literal("setup_intent.canceled"),
        Schema.Literal("setup_intent.created"),
        Schema.Literal("setup_intent.requires_action"),
        Schema.Literal("setup_intent.setup_failed"),
        Schema.Literal("setup_intent.succeeded"),
        Schema.Literal("sigma.scheduled_query_run.created"),
        Schema.Literal("source.canceled"),
        Schema.Literal("source.chargeable"),
        Schema.Literal("source.failed"),
        Schema.Literal("source.mandate_notification"),
        Schema.Literal("source.refund_attributes_required"),
        Schema.Literal("source.transaction.created"),
        Schema.Literal("source.transaction.updated"),
        Schema.Literal("subscription_schedule.aborted"),
        Schema.Literal("subscription_schedule.canceled"),
        Schema.Literal("subscription_schedule.completed"),
        Schema.Literal("subscription_schedule.created"),
        Schema.Literal("subscription_schedule.expiring"),
        Schema.Literal("subscription_schedule.released"),
        Schema.Literal("subscription_schedule.updated"),
        Schema.Literal("tax.settings.updated"),
        Schema.Literal("tax_rate.created"),
        Schema.Literal("tax_rate.updated"),
        Schema.Literal("terminal.device_asset_version.app_review_approved"),
        Schema.Literal("terminal.device_asset_version.app_review_rejected"),
        Schema.Literal("terminal.reader.action_failed"),
        Schema.Literal("terminal.reader.action_succeeded"),
        Schema.Literal("terminal.reader.action_updated"),
        Schema.Literal("terminal.reader.deployment_deferred"),
        Schema.Literal("terminal.reader.deployment_failed"),
        Schema.Literal("terminal.reader.deployment_succeeded"),
        Schema.Literal("test_helpers.test_clock.advancing"),
        Schema.Literal("test_helpers.test_clock.created"),
        Schema.Literal("test_helpers.test_clock.deleted"),
        Schema.Literal("test_helpers.test_clock.internal_failure"),
        Schema.Literal("test_helpers.test_clock.ready"),
        Schema.Literal("three_d_secure.authentication.canceled"),
        Schema.Literal("three_d_secure.authentication.challenge_started"),
        Schema.Literal("three_d_secure.authentication.errored"),
        Schema.Literal("three_d_secure.authentication.failed"),
        Schema.Literal("three_d_secure.authentication.requires_challenge"),
        Schema.Literal("three_d_secure.authentication.requires_submission"),
        Schema.Literal("three_d_secure.authentication.succeeded"),
        Schema.Literal("topup.canceled"),
        Schema.Literal("topup.created"),
        Schema.Literal("topup.failed"),
        Schema.Literal("topup.reversed"),
        Schema.Literal("topup.succeeded"),
        Schema.Literal("transfer.created"),
        Schema.Literal("transfer.reversed"),
        Schema.Literal("transfer.updated"),
        Schema.Literal("treasury.credit_reversal.created"),
        Schema.Literal("treasury.credit_reversal.posted"),
        Schema.Literal("treasury.debit_reversal.completed"),
        Schema.Literal("treasury.debit_reversal.created"),
        Schema.Literal("treasury.debit_reversal.initial_credit_granted"),
        Schema.Literal("treasury.financial_account.closed"),
        Schema.Literal("treasury.financial_account.created"),
        Schema.Literal("treasury.financial_account.features_status_updated"),
        Schema.Literal("treasury.inbound_transfer.canceled"),
        Schema.Literal("treasury.inbound_transfer.created"),
        Schema.Literal("treasury.inbound_transfer.failed"),
        Schema.Literal("treasury.inbound_transfer.succeeded"),
        Schema.Literal("treasury.outbound_payment.canceled"),
        Schema.Literal("treasury.outbound_payment.created"),
        Schema.Literal(
          "treasury.outbound_payment.expected_arrival_date_updated",
        ),
        Schema.Literal("treasury.outbound_payment.failed"),
        Schema.Literal("treasury.outbound_payment.posted"),
        Schema.Literal("treasury.outbound_payment.returned"),
        Schema.Literal("treasury.outbound_payment.tracking_details_updated"),
        Schema.Literal("treasury.outbound_transfer.canceled"),
        Schema.Literal("treasury.outbound_transfer.created"),
        Schema.Literal(
          "treasury.outbound_transfer.expected_arrival_date_updated",
        ),
        Schema.Literal("treasury.outbound_transfer.failed"),
        Schema.Literal("treasury.outbound_transfer.posted"),
        Schema.Literal("treasury.outbound_transfer.returned"),
        Schema.Literal("treasury.outbound_transfer.tracking_details_updated"),
        Schema.Literal("treasury.received_credit.created"),
        Schema.Literal("treasury.received_credit.failed"),
        Schema.Literal("treasury.received_credit.succeeded"),
        Schema.Literal("treasury.received_debit.created"),
      ]),
    ).annotate({
      description:
        "The list of events to enable for this endpoint. You may specify `['*']` to enable all events, except those that require explicit selection.",
    }),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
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
    url: Schema.String.annotate({
      description: "The URL of the webhook endpoint.",
    }).check(Schema.isMaxCodePoints(2048)),
  }),
);
export type PostWebhookEndpointsInput = typeof PostWebhookEndpointsInput.Type;
export const GetWebhookEndpointsWebhookEndpointInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      webhook_endpoint: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type GetWebhookEndpointsWebhookEndpointInput =
  typeof GetWebhookEndpointsWebhookEndpointInput.Type;
export const PostWebhookEndpointsWebhookEndpointInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isMaxCodePoints(5000)),
          Schema.Literal(""),
        ]).annotate({
          description:
            "An optional description of what the webhook is used for.",
        }),
      ),
      disabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: "Disable the webhook endpoint if set to true.",
        }),
      ),
      enabled_events: Schema.optionalKey(
        Schema.Array(
          Schema.Union([
            Schema.Literal("*"),
            Schema.Literal("account.application.authorized"),
            Schema.Literal("account.application.deauthorized"),
            Schema.Literal("account.external_account.created"),
            Schema.Literal("account.external_account.deleted"),
            Schema.Literal("account.external_account.updated"),
            Schema.Literal("account.updated"),
            Schema.Literal("application_fee.created"),
            Schema.Literal("application_fee.refund.updated"),
            Schema.Literal("application_fee.refunded"),
            Schema.Literal("apps.install.created"),
            Schema.Literal("apps.install.deleted"),
            Schema.Literal("apps.install.updated"),
            Schema.Literal("balance.available"),
            Schema.Literal("balance_settings.updated"),
            Schema.Literal("billing.alert.triggered"),
            Schema.Literal("billing.credit_balance_transaction.created"),
            Schema.Literal("billing.credit_grant.created"),
            Schema.Literal("billing.credit_grant.updated"),
            Schema.Literal("billing.meter.created"),
            Schema.Literal("billing.meter.deactivated"),
            Schema.Literal("billing.meter.reactivated"),
            Schema.Literal("billing.meter.updated"),
            Schema.Literal("billing_portal.configuration.created"),
            Schema.Literal("billing_portal.configuration.updated"),
            Schema.Literal("billing_portal.session.created"),
            Schema.Literal("capability.updated"),
            Schema.Literal("cash_balance.funds_available"),
            Schema.Literal("charge.captured"),
            Schema.Literal("charge.dispute.closed"),
            Schema.Literal("charge.dispute.created"),
            Schema.Literal("charge.dispute.funds_reinstated"),
            Schema.Literal("charge.dispute.funds_withdrawn"),
            Schema.Literal("charge.dispute.updated"),
            Schema.Literal("charge.expired"),
            Schema.Literal("charge.failed"),
            Schema.Literal("charge.pending"),
            Schema.Literal("charge.refund.updated"),
            Schema.Literal("charge.refunded"),
            Schema.Literal("charge.succeeded"),
            Schema.Literal("charge.updated"),
            Schema.Literal("checkout.session.async_payment_failed"),
            Schema.Literal("checkout.session.async_payment_succeeded"),
            Schema.Literal("checkout.session.completed"),
            Schema.Literal("checkout.session.expired"),
            Schema.Literal("climate.order.canceled"),
            Schema.Literal("climate.order.created"),
            Schema.Literal("climate.order.delayed"),
            Schema.Literal("climate.order.delivered"),
            Schema.Literal("climate.order.product_substituted"),
            Schema.Literal("climate.product.created"),
            Schema.Literal("climate.product.pricing_updated"),
            Schema.Literal("coupon.created"),
            Schema.Literal("coupon.deleted"),
            Schema.Literal("coupon.updated"),
            Schema.Literal("credit_note.created"),
            Schema.Literal("credit_note.updated"),
            Schema.Literal("credit_note.voided"),
            Schema.Literal("customer.created"),
            Schema.Literal("customer.deleted"),
            Schema.Literal("customer.discount.created"),
            Schema.Literal("customer.discount.deleted"),
            Schema.Literal("customer.discount.updated"),
            Schema.Literal("customer.source.created"),
            Schema.Literal("customer.source.deleted"),
            Schema.Literal("customer.source.expiring"),
            Schema.Literal("customer.source.updated"),
            Schema.Literal("customer.subscription.created"),
            Schema.Literal("customer.subscription.deleted"),
            Schema.Literal("customer.subscription.paused"),
            Schema.Literal("customer.subscription.pending_update_applied"),
            Schema.Literal("customer.subscription.pending_update_expired"),
            Schema.Literal("customer.subscription.resumed"),
            Schema.Literal("customer.subscription.trial_will_end"),
            Schema.Literal("customer.subscription.updated"),
            Schema.Literal("customer.tax_id.created"),
            Schema.Literal("customer.tax_id.deleted"),
            Schema.Literal("customer.tax_id.updated"),
            Schema.Literal("customer.updated"),
            Schema.Literal("customer_cash_balance_transaction.created"),
            Schema.Literal("entitlements.active_entitlement_summary.updated"),
            Schema.Literal("file.created"),
            Schema.Literal(
              "financial_connections.account.account_numbers_updated",
            ),
            Schema.Literal("financial_connections.account.created"),
            Schema.Literal("financial_connections.account.deactivated"),
            Schema.Literal("financial_connections.account.disconnected"),
            Schema.Literal(
              "financial_connections.account.expected_deactivation_date_updated",
            ),
            Schema.Literal("financial_connections.account.reactivated"),
            Schema.Literal("financial_connections.account.refreshed_balance"),
            Schema.Literal("financial_connections.account.refreshed_ownership"),
            Schema.Literal(
              "financial_connections.account.refreshed_transactions",
            ),
            Schema.Literal(
              "financial_connections.account.supported_payment_method_types_updated",
            ),
            Schema.Literal(
              "financial_connections.account.upcoming_account_number_expiry",
            ),
            Schema.Literal(
              "financial_connections.account.upcoming_deactivation",
            ),
            Schema.Literal(
              "financial_connections.authorization.expected_deactivation_date_updated",
            ),
            Schema.Literal(
              "financial_connections.authorization.upcoming_deactivation",
            ),
            Schema.Literal("identity.verification_session.canceled"),
            Schema.Literal("identity.verification_session.created"),
            Schema.Literal("identity.verification_session.processing"),
            Schema.Literal("identity.verification_session.redacted"),
            Schema.Literal("identity.verification_session.requires_input"),
            Schema.Literal("identity.verification_session.verified"),
            Schema.Literal("invoice.created"),
            Schema.Literal("invoice.deleted"),
            Schema.Literal("invoice.finalization_failed"),
            Schema.Literal("invoice.finalized"),
            Schema.Literal("invoice.marked_uncollectible"),
            Schema.Literal("invoice.overdue"),
            Schema.Literal("invoice.overpaid"),
            Schema.Literal("invoice.paid"),
            Schema.Literal("invoice.payment_action_required"),
            Schema.Literal("invoice.payment_attempt_required"),
            Schema.Literal("invoice.payment_failed"),
            Schema.Literal("invoice.payment_succeeded"),
            Schema.Literal("invoice.sent"),
            Schema.Literal("invoice.upcoming"),
            Schema.Literal("invoice.updated"),
            Schema.Literal("invoice.voided"),
            Schema.Literal("invoice.will_be_due"),
            Schema.Literal("invoice_payment.paid"),
            Schema.Literal("invoiceitem.created"),
            Schema.Literal("invoiceitem.deleted"),
            Schema.Literal("issuing_authorization.created"),
            Schema.Literal("issuing_authorization.request"),
            Schema.Literal("issuing_authorization.updated"),
            Schema.Literal("issuing_card.created"),
            Schema.Literal("issuing_card.updated"),
            Schema.Literal("issuing_cardholder.created"),
            Schema.Literal("issuing_cardholder.updated"),
            Schema.Literal("issuing_dispute.closed"),
            Schema.Literal("issuing_dispute.created"),
            Schema.Literal("issuing_dispute.funds_reinstated"),
            Schema.Literal("issuing_dispute.funds_rescinded"),
            Schema.Literal("issuing_dispute.submitted"),
            Schema.Literal("issuing_dispute.updated"),
            Schema.Literal("issuing_personalization_design.activated"),
            Schema.Literal("issuing_personalization_design.deactivated"),
            Schema.Literal("issuing_personalization_design.rejected"),
            Schema.Literal("issuing_personalization_design.updated"),
            Schema.Literal("issuing_token.created"),
            Schema.Literal("issuing_token.updated"),
            Schema.Literal("issuing_transaction.created"),
            Schema.Literal(
              "issuing_transaction.purchase_details_receipt_updated",
            ),
            Schema.Literal("issuing_transaction.updated"),
            Schema.Literal("mandate.updated"),
            Schema.Literal("payment_intent.amount_capturable_updated"),
            Schema.Literal("payment_intent.canceled"),
            Schema.Literal("payment_intent.created"),
            Schema.Literal("payment_intent.partially_funded"),
            Schema.Literal("payment_intent.payment_failed"),
            Schema.Literal("payment_intent.processing"),
            Schema.Literal("payment_intent.requires_action"),
            Schema.Literal("payment_intent.succeeded"),
            Schema.Literal("payment_link.created"),
            Schema.Literal("payment_link.updated"),
            Schema.Literal("payment_method.attached"),
            Schema.Literal("payment_method.automatically_updated"),
            Schema.Literal("payment_method.detached"),
            Schema.Literal("payment_method.updated"),
            Schema.Literal("payout.canceled"),
            Schema.Literal("payout.created"),
            Schema.Literal("payout.failed"),
            Schema.Literal("payout.paid"),
            Schema.Literal("payout.reconciliation_completed"),
            Schema.Literal("payout.updated"),
            Schema.Literal("person.created"),
            Schema.Literal("person.deleted"),
            Schema.Literal("person.updated"),
            Schema.Literal("plan.created"),
            Schema.Literal("plan.deleted"),
            Schema.Literal("plan.updated"),
            Schema.Literal("price.created"),
            Schema.Literal("price.deleted"),
            Schema.Literal("price.updated"),
            Schema.Literal("product.created"),
            Schema.Literal("product.deleted"),
            Schema.Literal("product.updated"),
            Schema.Literal("promotion_code.created"),
            Schema.Literal("promotion_code.updated"),
            Schema.Literal("quote.accepted"),
            Schema.Literal("quote.canceled"),
            Schema.Literal("quote.created"),
            Schema.Literal("quote.finalized"),
            Schema.Literal("radar.early_fraud_warning.created"),
            Schema.Literal("radar.early_fraud_warning.updated"),
            Schema.Literal("refund.created"),
            Schema.Literal("refund.failed"),
            Schema.Literal("refund.updated"),
            Schema.Literal("reporting.report_run.failed"),
            Schema.Literal("reporting.report_run.succeeded"),
            Schema.Literal("reporting.report_type.updated"),
            Schema.Literal("reserve.hold.created"),
            Schema.Literal("reserve.hold.updated"),
            Schema.Literal("reserve.plan.created"),
            Schema.Literal("reserve.plan.disabled"),
            Schema.Literal("reserve.plan.expired"),
            Schema.Literal("reserve.plan.updated"),
            Schema.Literal("reserve.release.created"),
            Schema.Literal("review.closed"),
            Schema.Literal("review.opened"),
            Schema.Literal("setup_intent.canceled"),
            Schema.Literal("setup_intent.created"),
            Schema.Literal("setup_intent.requires_action"),
            Schema.Literal("setup_intent.setup_failed"),
            Schema.Literal("setup_intent.succeeded"),
            Schema.Literal("sigma.scheduled_query_run.created"),
            Schema.Literal("source.canceled"),
            Schema.Literal("source.chargeable"),
            Schema.Literal("source.failed"),
            Schema.Literal("source.mandate_notification"),
            Schema.Literal("source.refund_attributes_required"),
            Schema.Literal("source.transaction.created"),
            Schema.Literal("source.transaction.updated"),
            Schema.Literal("subscription_schedule.aborted"),
            Schema.Literal("subscription_schedule.canceled"),
            Schema.Literal("subscription_schedule.completed"),
            Schema.Literal("subscription_schedule.created"),
            Schema.Literal("subscription_schedule.expiring"),
            Schema.Literal("subscription_schedule.released"),
            Schema.Literal("subscription_schedule.updated"),
            Schema.Literal("tax.settings.updated"),
            Schema.Literal("tax_rate.created"),
            Schema.Literal("tax_rate.updated"),
            Schema.Literal("terminal.device_asset_version.app_review_approved"),
            Schema.Literal("terminal.device_asset_version.app_review_rejected"),
            Schema.Literal("terminal.reader.action_failed"),
            Schema.Literal("terminal.reader.action_succeeded"),
            Schema.Literal("terminal.reader.action_updated"),
            Schema.Literal("terminal.reader.deployment_deferred"),
            Schema.Literal("terminal.reader.deployment_failed"),
            Schema.Literal("terminal.reader.deployment_succeeded"),
            Schema.Literal("test_helpers.test_clock.advancing"),
            Schema.Literal("test_helpers.test_clock.created"),
            Schema.Literal("test_helpers.test_clock.deleted"),
            Schema.Literal("test_helpers.test_clock.internal_failure"),
            Schema.Literal("test_helpers.test_clock.ready"),
            Schema.Literal("three_d_secure.authentication.canceled"),
            Schema.Literal("three_d_secure.authentication.challenge_started"),
            Schema.Literal("three_d_secure.authentication.errored"),
            Schema.Literal("three_d_secure.authentication.failed"),
            Schema.Literal("three_d_secure.authentication.requires_challenge"),
            Schema.Literal("three_d_secure.authentication.requires_submission"),
            Schema.Literal("three_d_secure.authentication.succeeded"),
            Schema.Literal("topup.canceled"),
            Schema.Literal("topup.created"),
            Schema.Literal("topup.failed"),
            Schema.Literal("topup.reversed"),
            Schema.Literal("topup.succeeded"),
            Schema.Literal("transfer.created"),
            Schema.Literal("transfer.reversed"),
            Schema.Literal("transfer.updated"),
            Schema.Literal("treasury.credit_reversal.created"),
            Schema.Literal("treasury.credit_reversal.posted"),
            Schema.Literal("treasury.debit_reversal.completed"),
            Schema.Literal("treasury.debit_reversal.created"),
            Schema.Literal("treasury.debit_reversal.initial_credit_granted"),
            Schema.Literal("treasury.financial_account.closed"),
            Schema.Literal("treasury.financial_account.created"),
            Schema.Literal(
              "treasury.financial_account.features_status_updated",
            ),
            Schema.Literal("treasury.inbound_transfer.canceled"),
            Schema.Literal("treasury.inbound_transfer.created"),
            Schema.Literal("treasury.inbound_transfer.failed"),
            Schema.Literal("treasury.inbound_transfer.succeeded"),
            Schema.Literal("treasury.outbound_payment.canceled"),
            Schema.Literal("treasury.outbound_payment.created"),
            Schema.Literal(
              "treasury.outbound_payment.expected_arrival_date_updated",
            ),
            Schema.Literal("treasury.outbound_payment.failed"),
            Schema.Literal("treasury.outbound_payment.posted"),
            Schema.Literal("treasury.outbound_payment.returned"),
            Schema.Literal(
              "treasury.outbound_payment.tracking_details_updated",
            ),
            Schema.Literal("treasury.outbound_transfer.canceled"),
            Schema.Literal("treasury.outbound_transfer.created"),
            Schema.Literal(
              "treasury.outbound_transfer.expected_arrival_date_updated",
            ),
            Schema.Literal("treasury.outbound_transfer.failed"),
            Schema.Literal("treasury.outbound_transfer.posted"),
            Schema.Literal("treasury.outbound_transfer.returned"),
            Schema.Literal(
              "treasury.outbound_transfer.tracking_details_updated",
            ),
            Schema.Literal("treasury.received_credit.created"),
            Schema.Literal("treasury.received_credit.failed"),
            Schema.Literal("treasury.received_credit.succeeded"),
            Schema.Literal("treasury.received_debit.created"),
          ]),
        ).annotate({
          description:
            "The list of events to enable for this endpoint. You may specify `['*']` to enable all events, except those that require explicit selection.",
        }),
      ),
      expand: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description:
            "Specifies which fields in the response should be expanded.",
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
      url: Schema.optionalKey(
        Schema.String.annotate({
          description: "The URL of the webhook endpoint.",
        }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
      ),
      webhook_endpoint: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostWebhookEndpointsWebhookEndpointInput =
  typeof PostWebhookEndpointsWebhookEndpointInput.Type;
export const DeleteWebhookEndpointsWebhookEndpointInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      webhook_endpoint: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type DeleteWebhookEndpointsWebhookEndpointInput =
  typeof DeleteWebhookEndpointsWebhookEndpointInput.Type;
export const GetWebhookEndpointsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.Array(Stripewebhook_endpoint),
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
      }).check(Schema.isMaxCodePoints(5000), schemaPattern_57),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "NotificationWebhookEndpointList", description: "" }),
);
export type GetWebhookEndpointsOutput = typeof GetWebhookEndpointsOutput.Type;
export const PostWebhookEndpointsOutput = /* @__PURE__ */ initializeSchema(
  () => Stripewebhook_endpoint,
);
export type PostWebhookEndpointsOutput = typeof PostWebhookEndpointsOutput.Type;
export const GetWebhookEndpointsWebhookEndpointOutput =
  PostWebhookEndpointsOutput;
export type GetWebhookEndpointsWebhookEndpointOutput =
  typeof GetWebhookEndpointsWebhookEndpointOutput.Type;
export const PostWebhookEndpointsWebhookEndpointOutput =
  PostWebhookEndpointsOutput;
export type PostWebhookEndpointsWebhookEndpointOutput =
  typeof PostWebhookEndpointsWebhookEndpointOutput.Type;
export const DeleteWebhookEndpointsWebhookEndpointOutput =
  /* @__PURE__ */ initializeSchema(() => Stripedeleted_webhook_endpoint);
export type DeleteWebhookEndpointsWebhookEndpointOutput =
  typeof DeleteWebhookEndpointsWebhookEndpointOutput.Type;
export const GetWebhookEndpointsError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetWebhookEndpointsError = typeof GetWebhookEndpointsError.Type;
export const PostWebhookEndpointsError = GetWebhookEndpointsError;
export type PostWebhookEndpointsError = typeof PostWebhookEndpointsError.Type;
export const GetWebhookEndpointsWebhookEndpointError = GetWebhookEndpointsError;
export type GetWebhookEndpointsWebhookEndpointError =
  typeof GetWebhookEndpointsWebhookEndpointError.Type;
export const PostWebhookEndpointsWebhookEndpointError =
  GetWebhookEndpointsError;
export type PostWebhookEndpointsWebhookEndpointError =
  typeof PostWebhookEndpointsWebhookEndpointError.Type;
export const DeleteWebhookEndpointsWebhookEndpointError =
  GetWebhookEndpointsError;
export type DeleteWebhookEndpointsWebhookEndpointError =
  typeof DeleteWebhookEndpointsWebhookEndpointError.Type;

/**
 * The GetWebhookEndpointsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetWebhookEndpointsOperation: StripeOperation & {
  readonly input: typeof GetWebhookEndpointsInput;
  readonly output: typeof GetWebhookEndpointsOutput;
  readonly error: typeof GetWebhookEndpointsError;
} = {
  name: "GetWebhookEndpoints",
  method: "GET",
  path: "/v1/webhook_endpoints",
  pathParameters: [],
  queryParameters: ["ending_before", "expand", "limit", "starting_after"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetWebhookEndpointsInput,
  output: GetWebhookEndpointsOutput,
  error: GetWebhookEndpointsError,
};
/**
 * The PostWebhookEndpointsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostWebhookEndpointsOperation: StripeOperation & {
  readonly input: typeof PostWebhookEndpointsInput;
  readonly output: typeof PostWebhookEndpointsOutput;
  readonly error: typeof PostWebhookEndpointsError;
} = {
  name: "PostWebhookEndpoints",
  method: "POST",
  path: "/v1/webhook_endpoints",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostWebhookEndpointsInput,
  output: PostWebhookEndpointsOutput,
  error: PostWebhookEndpointsError,
};
/**
 * The GetWebhookEndpointsWebhookEndpointOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetWebhookEndpointsWebhookEndpointOperation: StripeOperation & {
  readonly input: typeof GetWebhookEndpointsWebhookEndpointInput;
  readonly output: typeof GetWebhookEndpointsWebhookEndpointOutput;
  readonly error: typeof GetWebhookEndpointsWebhookEndpointError;
} = {
  name: "GetWebhookEndpointsWebhookEndpoint",
  method: "GET",
  path: "/v1/webhook_endpoints/{webhook_endpoint}",
  pathParameters: ["webhook_endpoint"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetWebhookEndpointsWebhookEndpointInput,
  output: GetWebhookEndpointsWebhookEndpointOutput,
  error: GetWebhookEndpointsWebhookEndpointError,
};
/**
 * The PostWebhookEndpointsWebhookEndpointOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostWebhookEndpointsWebhookEndpointOperation: StripeOperation & {
  readonly input: typeof PostWebhookEndpointsWebhookEndpointInput;
  readonly output: typeof PostWebhookEndpointsWebhookEndpointOutput;
  readonly error: typeof PostWebhookEndpointsWebhookEndpointError;
} = {
  name: "PostWebhookEndpointsWebhookEndpoint",
  method: "POST",
  path: "/v1/webhook_endpoints/{webhook_endpoint}",
  pathParameters: ["webhook_endpoint"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostWebhookEndpointsWebhookEndpointInput,
  output: PostWebhookEndpointsWebhookEndpointOutput,
  error: PostWebhookEndpointsWebhookEndpointError,
};
/**
 * The DeleteWebhookEndpointsWebhookEndpointOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const DeleteWebhookEndpointsWebhookEndpointOperation: StripeOperation & {
  readonly input: typeof DeleteWebhookEndpointsWebhookEndpointInput;
  readonly output: typeof DeleteWebhookEndpointsWebhookEndpointOutput;
  readonly error: typeof DeleteWebhookEndpointsWebhookEndpointError;
} = {
  name: "DeleteWebhookEndpointsWebhookEndpoint",
  method: "DELETE",
  path: "/v1/webhook_endpoints/{webhook_endpoint}",
  pathParameters: ["webhook_endpoint"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: DeleteWebhookEndpointsWebhookEndpointInput,
  output: DeleteWebhookEndpointsWebhookEndpointOutput,
  error: DeleteWebhookEndpointsWebhookEndpointError,
};
/**
 * The makeWebhookEndpointsClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeWebhookEndpointsClient = /* @__PURE__ */ Effect.gen(
  function* () {
    const client = yield* StripeClient;
    /**
     * The GetWebhookEndpoints function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetWebhookEndpoints = Effect.fn(
      "webhookEndpoints.GetWebhookEndpoints",
    )(function* (input: GetWebhookEndpointsInput) {
      const response: GetWebhookEndpointsOutput = yield* client.invoke(
        GetWebhookEndpointsOperation,
        input,
      );
      return response;
    });
    /**
     * The PostWebhookEndpoints function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostWebhookEndpoints = Effect.fn(
      "webhookEndpoints.PostWebhookEndpoints",
    )(function* (input: PostWebhookEndpointsInput) {
      const response: PostWebhookEndpointsOutput = yield* client.invoke(
        PostWebhookEndpointsOperation,
        input,
      );
      return response;
    });
    /**
     * The GetWebhookEndpointsWebhookEndpoint function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetWebhookEndpointsWebhookEndpoint = Effect.fn(
      "webhookEndpoints.GetWebhookEndpointsWebhookEndpoint",
    )(function* (input: GetWebhookEndpointsWebhookEndpointInput) {
      const response: GetWebhookEndpointsWebhookEndpointOutput =
        yield* client.invoke(
          GetWebhookEndpointsWebhookEndpointOperation,
          input,
        );
      return response;
    });
    /**
     * The PostWebhookEndpointsWebhookEndpoint function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostWebhookEndpointsWebhookEndpoint = Effect.fn(
      "webhookEndpoints.PostWebhookEndpointsWebhookEndpoint",
    )(function* (input: PostWebhookEndpointsWebhookEndpointInput) {
      const response: PostWebhookEndpointsWebhookEndpointOutput =
        yield* client.invoke(
          PostWebhookEndpointsWebhookEndpointOperation,
          input,
        );
      return response;
    });
    /**
     * The DeleteWebhookEndpointsWebhookEndpoint function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const DeleteWebhookEndpointsWebhookEndpoint = Effect.fn(
      "webhookEndpoints.DeleteWebhookEndpointsWebhookEndpoint",
    )(function* (input: DeleteWebhookEndpointsWebhookEndpointInput) {
      const response: DeleteWebhookEndpointsWebhookEndpointOutput =
        yield* client.invoke(
          DeleteWebhookEndpointsWebhookEndpointOperation,
          input,
        );
      return response;
    });
    return {
      GetWebhookEndpoints,
      PostWebhookEndpoints,
      GetWebhookEndpointsWebhookEndpoint,
      PostWebhookEndpointsWebhookEndpoint,
      DeleteWebhookEndpointsWebhookEndpoint,
    };
  },
);
