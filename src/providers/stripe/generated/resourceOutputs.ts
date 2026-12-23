// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.

import {
  Stripebank_account,
  Stripecard,
} from "@nomoss/stripe-sdk/models/paymentSources";
import { Function as Fn, Schema } from "effect";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const StripeV1AccountOutputsSchema = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      V1AccountId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
);
export type StripeV1AccountOutputs = typeof StripeV1AccountOutputsSchema.Type;
export const StripeBankAccountOutputsSchema = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      BankAccountId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
      AccountId: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
);
export type StripeBankAccountOutputs =
  typeof StripeBankAccountOutputsSchema.Type;
export const StripeCardOutputsSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CardId: Schema.String.annotate({
      description: "Unique identifier for the object.",
    }).check(Schema.isMaxCodePoints(5000)),
    AccountId: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type StripeCardOutputs = typeof StripeCardOutputsSchema.Type;
export const StripeApplePayDomainOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ApplePayDomainId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type StripeApplePayDomainOutputs =
  typeof StripeApplePayDomainOutputsSchema.Type;
export const StripeAppsInstallOutputsSchema = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AppsInstallId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
);
export type StripeAppsInstallOutputs =
  typeof StripeAppsInstallOutputsSchema.Type;
export const StripeBillingAlertOutputsSchema = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      BillingAlertId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
);
export type StripeBillingAlertOutputs =
  typeof StripeBillingAlertOutputsSchema.Type;
export const StripeBillingCreditGrantOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BillingCreditGrantId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type StripeBillingCreditGrantOutputs =
  typeof StripeBillingCreditGrantOutputsSchema.Type;
export const StripeBillingFeedbackOptionOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BillingFeedbackOptionId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type StripeBillingFeedbackOptionOutputs =
  typeof StripeBillingFeedbackOptionOutputsSchema.Type;
export const StripeBillingMeterOutputsSchema = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      BillingMeterId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
);
export type StripeBillingMeterOutputs =
  typeof StripeBillingMeterOutputsSchema.Type;
export const StripeBillingPortalConfigurationOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BillingPortalConfigurationId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type StripeBillingPortalConfigurationOutputs =
  typeof StripeBillingPortalConfigurationOutputsSchema.Type;
export const StripeChargeOutputsSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ChargeId: Schema.String.annotate({
      description: "Unique identifier for the object.",
    }).check(Schema.isMaxCodePoints(5000)),
  }),
);
export type StripeChargeOutputs = typeof StripeChargeOutputsSchema.Type;
export const StripeRefundOutputsSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RefundId: Schema.String.annotate({
      description: "Unique identifier for the object.",
    }).check(Schema.isMaxCodePoints(5000)),
  }),
);
export type StripeRefundOutputs = typeof StripeRefundOutputsSchema.Type;
export const StripeCheckoutSessionOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CheckoutSessionId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type StripeCheckoutSessionOutputs =
  typeof StripeCheckoutSessionOutputsSchema.Type;
export const StripeClimateOrderOutputsSchema = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ClimateOrderId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
);
export type StripeClimateOrderOutputs =
  typeof StripeClimateOrderOutputsSchema.Type;
export const StripeCouponOutputsSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CouponId: Schema.String.annotate({
      description: "Unique identifier for the object.",
    }).check(Schema.isMaxCodePoints(5000)),
  }),
);
export type StripeCouponOutputs = typeof StripeCouponOutputsSchema.Type;
export const StripeCreditNoteOutputsSchema = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      CreditNoteId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
);
export type StripeCreditNoteOutputs = typeof StripeCreditNoteOutputsSchema.Type;
export const StripeCustomerOutputsSchema = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      CustomerId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
);
export type StripeCustomerOutputs = typeof StripeCustomerOutputsSchema.Type;
export const StripeSubscriptionOutputsSchema = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SubscriptionId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
);
export type StripeSubscriptionOutputs =
  typeof StripeSubscriptionOutputsSchema.Type;
export const StripeTaxIdOutputsSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TaxIdId: Schema.String.annotate({
      description: "Unique identifier for the object.",
    }).check(Schema.isMaxCodePoints(5000)),
  }),
);
export type StripeTaxIdOutputs = typeof StripeTaxIdOutputsSchema.Type;
export const StripeEntitlementsFeatureOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      EntitlementsFeatureId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type StripeEntitlementsFeatureOutputs =
  typeof StripeEntitlementsFeatureOutputsSchema.Type;
export const StripeFileLinkOutputsSchema = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      FileLinkId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
);
export type StripeFileLinkOutputs = typeof StripeFileLinkOutputsSchema.Type;
export const StripeFinancialConnectionsSessionOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FinancialConnectionsSessionId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type StripeFinancialConnectionsSessionOutputs =
  typeof StripeFinancialConnectionsSessionOutputsSchema.Type;
export const StripeForwardingRequestOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ForwardingRequestId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type StripeForwardingRequestOutputs =
  typeof StripeForwardingRequestOutputsSchema.Type;
export const StripeIdentityVerificationSessionOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      IdentityVerificationSessionId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type StripeIdentityVerificationSessionOutputs =
  typeof StripeIdentityVerificationSessionOutputsSchema.Type;
export const StripeInvoiceitemOutputsSchema = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      InvoiceitemId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
);
export type StripeInvoiceitemOutputs =
  typeof StripeInvoiceitemOutputsSchema.Type;
export const StripeInvoiceOutputsSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InvoiceId: Schema.String.annotate({
      description:
        "Unique identifier for the object. For preview invoices created using the [create preview](https://stripe.com/docs/api/invoices/create_preview) endpoint, this id will be prefixed with `upcoming_in`.",
    }).check(Schema.isMaxCodePoints(5000)),
  }),
);
export type StripeInvoiceOutputs = typeof StripeInvoiceOutputsSchema.Type;
export const StripeIssuingCardholderOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      IssuingCardholderId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type StripeIssuingCardholderOutputs =
  typeof StripeIssuingCardholderOutputsSchema.Type;
export const StripeIssuingCardOutputsSchema = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      IssuingCardId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
);
export type StripeIssuingCardOutputs =
  typeof StripeIssuingCardOutputsSchema.Type;
export const StripeIssuingDisputeOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      IssuingDisputeId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type StripeIssuingDisputeOutputs =
  typeof StripeIssuingDisputeOutputsSchema.Type;
export const StripeIssuingPersonalizationDesignOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      IssuingPersonalizationDesignId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type StripeIssuingPersonalizationDesignOutputs =
  typeof StripeIssuingPersonalizationDesignOutputsSchema.Type;
export const StripePaymentIntentOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PaymentIntentId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type StripePaymentIntentOutputs =
  typeof StripePaymentIntentOutputsSchema.Type;
export const StripePaymentLinkOutputsSchema = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      PaymentLinkId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
);
export type StripePaymentLinkOutputs =
  typeof StripePaymentLinkOutputsSchema.Type;
export const StripePaymentMethodConfigurationOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PaymentMethodConfigurationId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type StripePaymentMethodConfigurationOutputs =
  typeof StripePaymentMethodConfigurationOutputsSchema.Type;
export const StripePaymentMethodDomainOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PaymentMethodDomainId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type StripePaymentMethodDomainOutputs =
  typeof StripePaymentMethodDomainOutputsSchema.Type;
export const StripePaymentMethodOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PaymentMethodId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type StripePaymentMethodOutputs =
  typeof StripePaymentMethodOutputsSchema.Type;
export const StripePayoutOutputsSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PayoutId: Schema.String.annotate({
      description: "Unique identifier for the object.",
    }).check(Schema.isMaxCodePoints(5000)),
  }),
);
export type StripePayoutOutputs = typeof StripePayoutOutputsSchema.Type;
export const StripePlanOutputsSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PlanId: Schema.String.annotate({
      description: "Unique identifier for the object.",
    }).check(Schema.isMaxCodePoints(5000)),
  }),
);
export type StripePlanOutputs = typeof StripePlanOutputsSchema.Type;
export const StripePriceOutputsSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PriceId: Schema.String.annotate({
      description: "Unique identifier for the object.",
    }).check(Schema.isMaxCodePoints(5000)),
  }),
);
export type StripePriceOutputs = typeof StripePriceOutputsSchema.Type;
export const StripeProductCatalogTrialOfferOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ProductCatalogTrialOfferId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type StripeProductCatalogTrialOfferOutputs =
  typeof StripeProductCatalogTrialOfferOutputsSchema.Type;
export const StripeProductOutputsSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ProductId: Schema.String.annotate({
      description: "Unique identifier for the object.",
    }).check(Schema.isMaxCodePoints(5000)),
  }),
);
export type StripeProductOutputs = typeof StripeProductOutputsSchema.Type;
export const StripePromotionCodeOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PromotionCodeId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type StripePromotionCodeOutputs =
  typeof StripePromotionCodeOutputsSchema.Type;
export const StripeQuoteOutputsSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    QuoteId: Schema.String.annotate({
      description: "Unique identifier for the object.",
    }).check(Schema.isMaxCodePoints(5000)),
  }),
);
export type StripeQuoteOutputs = typeof StripeQuoteOutputsSchema.Type;
export const StripeRadarValueListItemOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RadarValueListItemId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type StripeRadarValueListItemOutputs =
  typeof StripeRadarValueListItemOutputsSchema.Type;
export const StripeRadarValueListOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RadarValueListId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type StripeRadarValueListOutputs =
  typeof StripeRadarValueListOutputsSchema.Type;
export const StripeReportingReportRunOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ReportingReportRunId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type StripeReportingReportRunOutputs =
  typeof StripeReportingReportRunOutputsSchema.Type;
export const StripeSetupIntentOutputsSchema = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SetupIntentId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
);
export type StripeSetupIntentOutputs =
  typeof StripeSetupIntentOutputsSchema.Type;
export const StripeShippingRateOutputsSchema = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ShippingRateId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
);
export type StripeShippingRateOutputs =
  typeof StripeShippingRateOutputsSchema.Type;
export const StripeSourceOutputsSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SourceId: Schema.String.annotate({
      description: "Unique identifier for the object.",
    }).check(Schema.isMaxCodePoints(5000)),
  }),
);
export type StripeSourceOutputs = typeof StripeSourceOutputsSchema.Type;
export const StripeSubscriptionItemOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      SubscriptionItemId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type StripeSubscriptionItemOutputs =
  typeof StripeSubscriptionItemOutputsSchema.Type;
export const StripeSubscriptionScheduleOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      SubscriptionScheduleId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type StripeSubscriptionScheduleOutputs =
  typeof StripeSubscriptionScheduleOutputsSchema.Type;
export const StripeTaxLocationOutputsSchema = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TaxLocationId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
);
export type StripeTaxLocationOutputs =
  typeof StripeTaxLocationOutputsSchema.Type;
export const StripeTaxRegistrationOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TaxRegistrationId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type StripeTaxRegistrationOutputs =
  typeof StripeTaxRegistrationOutputsSchema.Type;
export const StripeTaxRateOutputsSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TaxRateId: Schema.String.annotate({
      description: "Unique identifier for the object.",
    }).check(Schema.isMaxCodePoints(5000)),
  }),
);
export type StripeTaxRateOutputs = typeof StripeTaxRateOutputsSchema.Type;
export const StripeTerminalConfigurationOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TerminalConfigurationId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type StripeTerminalConfigurationOutputs =
  typeof StripeTerminalConfigurationOutputsSchema.Type;
export const StripeTerminalDeployPlanOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TerminalDeployPlanId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type StripeTerminalDeployPlanOutputs =
  typeof StripeTerminalDeployPlanOutputsSchema.Type;
export const StripeTerminalDeviceAssetVersionOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TerminalDeviceAssetVersionId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type StripeTerminalDeviceAssetVersionOutputs =
  typeof StripeTerminalDeviceAssetVersionOutputsSchema.Type;
export const StripeTerminalDeviceAssetOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TerminalDeviceAssetId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type StripeTerminalDeviceAssetOutputs =
  typeof StripeTerminalDeviceAssetOutputsSchema.Type;
export const StripeTerminalDeviceDeployGroupOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TerminalDeviceDeployGroupId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type StripeTerminalDeviceDeployGroupOutputs =
  typeof StripeTerminalDeviceDeployGroupOutputsSchema.Type;
export const StripeTerminalLocationOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TerminalLocationId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type StripeTerminalLocationOutputs =
  typeof StripeTerminalLocationOutputsSchema.Type;
export const StripeTerminalReaderOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TerminalReaderId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type StripeTerminalReaderOutputs =
  typeof StripeTerminalReaderOutputsSchema.Type;
export const StripeTestHelpersTestClockOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TestHelpersTestClockId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type StripeTestHelpersTestClockOutputs =
  typeof StripeTestHelpersTestClockOutputsSchema.Type;
export const StripeThreeDSecureAuthenticationOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ThreeDSecureAuthenticationId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type StripeThreeDSecureAuthenticationOutputs =
  typeof StripeThreeDSecureAuthenticationOutputsSchema.Type;
export const StripeTokenOutputsSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TokenId: Schema.String.annotate({
      description: "Unique identifier for the object.",
    }).check(Schema.isMaxCodePoints(5000)),
  }),
);
export type StripeTokenOutputs = typeof StripeTokenOutputsSchema.Type;
export const StripeTopupOutputsSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TopupId: Schema.String.annotate({
      description: "Unique identifier for the object.",
    }).check(Schema.isMaxCodePoints(5000)),
  }),
);
export type StripeTopupOutputs = typeof StripeTopupOutputsSchema.Type;
export const StripeTransferOutputsSchema = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TransferId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
);
export type StripeTransferOutputs = typeof StripeTransferOutputsSchema.Type;
export const StripeTreasuryCreditReversalOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TreasuryCreditReversalId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type StripeTreasuryCreditReversalOutputs =
  typeof StripeTreasuryCreditReversalOutputsSchema.Type;
export const StripeTreasuryDebitReversalOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TreasuryDebitReversalId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type StripeTreasuryDebitReversalOutputs =
  typeof StripeTreasuryDebitReversalOutputsSchema.Type;
export const StripeTreasuryFinancialAccountOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TreasuryFinancialAccountId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type StripeTreasuryFinancialAccountOutputs =
  typeof StripeTreasuryFinancialAccountOutputsSchema.Type;
export const StripeTreasuryInboundTransferOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TreasuryInboundTransferId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type StripeTreasuryInboundTransferOutputs =
  typeof StripeTreasuryInboundTransferOutputsSchema.Type;
export const StripeTreasuryOutboundPaymentOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TreasuryOutboundPaymentId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type StripeTreasuryOutboundPaymentOutputs =
  typeof StripeTreasuryOutboundPaymentOutputsSchema.Type;
export const StripeTreasuryOutboundTransferOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TreasuryOutboundTransferId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type StripeTreasuryOutboundTransferOutputs =
  typeof StripeTreasuryOutboundTransferOutputsSchema.Type;
export const StripeWebhookEndpointOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      WebhookEndpointId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
      WebhookSigningSecret: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The endpoint's secret, used to generate [webhook signatures](https://docs.stripe.com/webhooks/signatures). Only returned at creation.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
    }),
  );
export type StripeWebhookEndpointOutputs =
  typeof StripeWebhookEndpointOutputsSchema.Type;
export const StripeProductCatalogImportOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ProductCatalogImportId: Schema.String.annotate({
        description: "The unique identifier for this ProductCatalogImport.",
      }),
    }),
  );
export type StripeProductCatalogImportOutputs =
  typeof StripeProductCatalogImportOutputsSchema.Type;
export const StripeAccountTokenOutputsSchema = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AccountTokenId: Schema.String.annotate({
        description: "Unique identifier for the token.",
      }),
    }),
);
export type StripeAccountTokenOutputs =
  typeof StripeAccountTokenOutputsSchema.Type;
export const StripeAccountOutputsSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccountId: Schema.String.annotate({
      description: "Unique identifier for the Account.",
    }),
  }),
);
export type StripeAccountOutputs = typeof StripeAccountOutputsSchema.Type;
export const StripeClaimableSandboxOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ClaimableSandboxId: Schema.String.annotate({
        description: "Unique identifier for the claimable sandbox.",
      }),
    }),
  );
export type StripeClaimableSandboxOutputs =
  typeof StripeClaimableSandboxOutputsSchema.Type;
export const StripeEventDestinationOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      EventDestinationId: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }),
    }),
  );
export type StripeEventDestinationOutputs =
  typeof StripeEventDestinationOutputsSchema.Type;
export const StripeGBBankAccountOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      GBBankAccountId: Schema.String.annotate({
        description: "The ID of the GBBankAccount object.",
      }),
    }),
  );
export type StripeGBBankAccountOutputs =
  typeof StripeGBBankAccountOutputsSchema.Type;
export const StripeUSBankAccountOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      USBankAccountId: Schema.String.annotate({
        description: "The ID of the USBankAccount object.",
      }),
    }),
  );
export type StripeUSBankAccountOutputs =
  typeof StripeUSBankAccountOutputsSchema.Type;
export const StripeFinancialAddressOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FinancialAddressId: Schema.String.annotate({
        description: "The ID of the FinancialAddress.",
      }),
    }),
  );
export type StripeFinancialAddressOutputs =
  typeof StripeFinancialAddressOutputsSchema.Type;
export const StripeInboundTransferOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InboundTransferId: Schema.String.annotate({
        description: "Unique identifier for the InboundTransfer.",
      }),
    }),
  );
export type StripeInboundTransferOutputs =
  typeof StripeInboundTransferOutputsSchema.Type;
export const StripeOutboundPaymentOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      OutboundPaymentId: Schema.String.annotate({
        description: "Unique identifier for the OutboundPayment.",
      }),
    }),
  );
export type StripeOutboundPaymentOutputs =
  typeof StripeOutboundPaymentOutputsSchema.Type;
export const StripeOutboundSetupIntentOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      OutboundSetupIntentId: Schema.String.annotate({
        description: "ID of the outbound setup intent.",
      }),
    }),
  );
export type StripeOutboundSetupIntentOutputs =
  typeof StripeOutboundSetupIntentOutputsSchema.Type;
export const StripePayoutIntentOutputsSchema = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      PayoutIntentId: Schema.String.annotate({
        description: "Unique identifier for the PayoutIntent.",
      }),
    }),
);
export type StripePayoutIntentOutputs =
  typeof StripePayoutIntentOutputsSchema.Type;
export const StripeRecipientVerificationOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RecipientVerificationId: Schema.String.annotate({
        description: "The ID of the RecipientVerification.",
      }),
    }),
  );
export type StripeRecipientVerificationOutputs =
  typeof StripeRecipientVerificationOutputsSchema.Type;
export const StripeAccountActivityOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AccountActivityId: Schema.String.annotate({
        description: "Unique identifier for the account activity.",
      }),
    }),
  );
export type StripeAccountActivityOutputs =
  typeof StripeAccountActivityOutputsSchema.Type;
export const StripeAccountEvaluationOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AccountEvaluationId: Schema.String.annotate({
        description: "Unique identifier for the account evaluation.",
      }),
    }),
  );
export type StripeAccountEvaluationOutputs =
  typeof StripeAccountEvaluationOutputsSchema.Type;
export const StripeBillingConfigurationExportOutputsSchema =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      OutputPath: Schema.String.check(Schema.isMinLength(1)),
    }),
  );
export type StripeBillingConfigurationExportOutputs =
  typeof StripeBillingConfigurationExportOutputsSchema.Type;
export const StripeCardResponseSchema = /* @__PURE__ */ initializeSchema(
  () => Stripecard,
);
export type StripeCardResponse = typeof StripeCardResponseSchema.Type;
export const StripeBankAccountResponseSchema = /* @__PURE__ */ initializeSchema(
  () => Stripebank_account,
);
export type StripeBankAccountResponse =
  typeof StripeBankAccountResponseSchema.Type;
