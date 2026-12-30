import { Effect, Predicate, Record, Schema } from "effect";
import { type ResourceLifecycleOptions } from "nomoss/core";
import { ResourceGraphBuilder } from "nomoss/core/resource/resourceGraphBuilder";
import {
  createStripeAccountDeclaration,
  type StripeAccountResource,
  StripeAccountResourceTypeSchema,
} from "./resourceBindings/Account.js";
import {
  createStripeAccountActivityDeclaration,
  type StripeAccountActivityResource,
  StripeAccountActivityResourceTypeSchema,
} from "./resourceBindings/AccountActivity.js";
import {
  createStripeAccountEvaluationDeclaration,
  type StripeAccountEvaluationResource,
  StripeAccountEvaluationResourceTypeSchema,
} from "./resourceBindings/AccountEvaluation.js";
import {
  createStripeAccountTokenDeclaration,
  type StripeAccountTokenResource,
  StripeAccountTokenResourceTypeSchema,
} from "./resourceBindings/AccountToken.js";
import {
  createStripeApplePayDomainDeclaration,
  type StripeApplePayDomainResource,
  StripeApplePayDomainResourceTypeSchema,
} from "./resourceBindings/ApplePayDomain.js";
import {
  createStripeAppsInstallDeclaration,
  type StripeAppsInstallResource,
  StripeAppsInstallResourceTypeSchema,
} from "./resourceBindings/AppsInstall.js";
import {
  createStripeBankAccountDeclaration,
  type StripeBankAccountResource,
  StripeBankAccountResourceTypeSchema,
} from "./resourceBindings/BankAccount.js";
import {
  createStripeBillingAlertDeclaration,
  type StripeBillingAlertResource,
  StripeBillingAlertResourceTypeSchema,
} from "./resourceBindings/BillingAlert.js";
import {
  createStripeBillingConfigurationExportDeclaration,
  type StripeBillingConfigurationExportResource,
  StripeBillingConfigurationExportResourceTypeSchema,
} from "./resourceBindings/BillingConfigurationExport.js";
import {
  createStripeBillingCreditGrantDeclaration,
  type StripeBillingCreditGrantResource,
  StripeBillingCreditGrantResourceTypeSchema,
} from "./resourceBindings/BillingCreditGrant.js";
import {
  createStripeBillingFeedbackOptionDeclaration,
  type StripeBillingFeedbackOptionResource,
  StripeBillingFeedbackOptionResourceTypeSchema,
} from "./resourceBindings/BillingFeedbackOption.js";
import {
  createStripeBillingMeterDeclaration,
  type StripeBillingMeterResource,
  StripeBillingMeterResourceTypeSchema,
} from "./resourceBindings/BillingMeter.js";
import {
  createStripeBillingPortalConfigurationDeclaration,
  type StripeBillingPortalConfigurationResource,
  StripeBillingPortalConfigurationResourceTypeSchema,
} from "./resourceBindings/BillingPortalConfiguration.js";
import {
  createStripeCardDeclaration,
  type StripeCardResource,
  StripeCardResourceTypeSchema,
} from "./resourceBindings/Card.js";
import {
  createStripeChargeDeclaration,
  type StripeChargeResource,
  StripeChargeResourceTypeSchema,
} from "./resourceBindings/Charge.js";
import {
  createStripeCheckoutSessionDeclaration,
  type StripeCheckoutSessionResource,
  StripeCheckoutSessionResourceTypeSchema,
} from "./resourceBindings/CheckoutSession.js";
import {
  createStripeClaimableSandboxDeclaration,
  type StripeClaimableSandboxResource,
  StripeClaimableSandboxResourceTypeSchema,
} from "./resourceBindings/ClaimableSandbox.js";
import {
  createStripeClimateOrderDeclaration,
  type StripeClimateOrderResource,
  StripeClimateOrderResourceTypeSchema,
} from "./resourceBindings/ClimateOrder.js";
import {
  createStripeCouponDeclaration,
  type StripeCouponResource,
  StripeCouponResourceTypeSchema,
} from "./resourceBindings/Coupon.js";
import {
  createStripeCreditNoteDeclaration,
  type StripeCreditNoteResource,
  StripeCreditNoteResourceTypeSchema,
} from "./resourceBindings/CreditNote.js";
import {
  createStripeCustomerDeclaration,
  type StripeCustomerResource,
  StripeCustomerResourceTypeSchema,
} from "./resourceBindings/Customer.js";
import {
  createStripeEntitlementsFeatureDeclaration,
  type StripeEntitlementsFeatureResource,
  StripeEntitlementsFeatureResourceTypeSchema,
} from "./resourceBindings/EntitlementsFeature.js";
import {
  createStripeEventDestinationDeclaration,
  type StripeEventDestinationResource,
  StripeEventDestinationResourceTypeSchema,
} from "./resourceBindings/EventDestination.js";
import {
  createStripeFileLinkDeclaration,
  type StripeFileLinkResource,
  StripeFileLinkResourceTypeSchema,
} from "./resourceBindings/FileLink.js";
import {
  createStripeFinancialAddressDeclaration,
  type StripeFinancialAddressResource,
  StripeFinancialAddressResourceTypeSchema,
} from "./resourceBindings/FinancialAddress.js";
import {
  createStripeFinancialConnectionsSessionDeclaration,
  type StripeFinancialConnectionsSessionResource,
  StripeFinancialConnectionsSessionResourceTypeSchema,
} from "./resourceBindings/FinancialConnectionsSession.js";
import {
  createStripeForwardingRequestDeclaration,
  type StripeForwardingRequestResource,
  StripeForwardingRequestResourceTypeSchema,
} from "./resourceBindings/ForwardingRequest.js";
import {
  createStripeGBBankAccountDeclaration,
  type StripeGBBankAccountResource,
  StripeGBBankAccountResourceTypeSchema,
} from "./resourceBindings/GBBankAccount.js";
import {
  createStripeIdentityVerificationSessionDeclaration,
  type StripeIdentityVerificationSessionResource,
  StripeIdentityVerificationSessionResourceTypeSchema,
} from "./resourceBindings/IdentityVerificationSession.js";
import {
  createStripeInboundTransferDeclaration,
  type StripeInboundTransferResource,
  StripeInboundTransferResourceTypeSchema,
} from "./resourceBindings/InboundTransfer.js";
import {
  createStripeInvoiceDeclaration,
  type StripeInvoiceResource,
  StripeInvoiceResourceTypeSchema,
} from "./resourceBindings/Invoice.js";
import {
  createStripeInvoiceitemDeclaration,
  type StripeInvoiceitemResource,
  StripeInvoiceitemResourceTypeSchema,
} from "./resourceBindings/Invoiceitem.js";
import {
  createStripeIssuingCardDeclaration,
  type StripeIssuingCardResource,
  StripeIssuingCardResourceTypeSchema,
} from "./resourceBindings/IssuingCard.js";
import {
  createStripeIssuingCardholderDeclaration,
  type StripeIssuingCardholderResource,
  StripeIssuingCardholderResourceTypeSchema,
} from "./resourceBindings/IssuingCardholder.js";
import {
  createStripeIssuingDisputeDeclaration,
  type StripeIssuingDisputeResource,
  StripeIssuingDisputeResourceTypeSchema,
} from "./resourceBindings/IssuingDispute.js";
import {
  createStripeIssuingPersonalizationDesignDeclaration,
  type StripeIssuingPersonalizationDesignResource,
  StripeIssuingPersonalizationDesignResourceTypeSchema,
} from "./resourceBindings/IssuingPersonalizationDesign.js";
import {
  createStripeOutboundPaymentDeclaration,
  type StripeOutboundPaymentResource,
  StripeOutboundPaymentResourceTypeSchema,
} from "./resourceBindings/OutboundPayment.js";
import {
  createStripeOutboundSetupIntentDeclaration,
  type StripeOutboundSetupIntentResource,
  StripeOutboundSetupIntentResourceTypeSchema,
} from "./resourceBindings/OutboundSetupIntent.js";
import {
  createStripePaymentIntentDeclaration,
  type StripePaymentIntentResource,
  StripePaymentIntentResourceTypeSchema,
} from "./resourceBindings/PaymentIntent.js";
import {
  createStripePaymentLinkDeclaration,
  type StripePaymentLinkResource,
  StripePaymentLinkResourceTypeSchema,
} from "./resourceBindings/PaymentLink.js";
import {
  createStripePaymentMethodDeclaration,
  type StripePaymentMethodResource,
  StripePaymentMethodResourceTypeSchema,
} from "./resourceBindings/PaymentMethod.js";
import {
  createStripePaymentMethodConfigurationDeclaration,
  type StripePaymentMethodConfigurationResource,
  StripePaymentMethodConfigurationResourceTypeSchema,
} from "./resourceBindings/PaymentMethodConfiguration.js";
import {
  createStripePaymentMethodDomainDeclaration,
  type StripePaymentMethodDomainResource,
  StripePaymentMethodDomainResourceTypeSchema,
} from "./resourceBindings/PaymentMethodDomain.js";
import {
  createStripePayoutDeclaration,
  type StripePayoutResource,
  StripePayoutResourceTypeSchema,
} from "./resourceBindings/Payout.js";
import {
  createStripePayoutIntentDeclaration,
  type StripePayoutIntentResource,
  StripePayoutIntentResourceTypeSchema,
} from "./resourceBindings/PayoutIntent.js";
import {
  createStripePlanDeclaration,
  type StripePlanResource,
  StripePlanResourceTypeSchema,
} from "./resourceBindings/Plan.js";
import {
  createStripePriceDeclaration,
  type StripePriceResource,
  StripePriceResourceTypeSchema,
} from "./resourceBindings/Price.js";
import {
  createStripeProductDeclaration,
  type StripeProductResource,
  StripeProductResourceTypeSchema,
} from "./resourceBindings/Product.js";
import {
  createStripeProductCatalogImportDeclaration,
  type StripeProductCatalogImportResource,
  StripeProductCatalogImportResourceTypeSchema,
} from "./resourceBindings/ProductCatalogImport.js";
import {
  createStripeProductCatalogTrialOfferDeclaration,
  type StripeProductCatalogTrialOfferResource,
  StripeProductCatalogTrialOfferResourceTypeSchema,
} from "./resourceBindings/ProductCatalogTrialOffer.js";
import {
  createStripePromotionCodeDeclaration,
  type StripePromotionCodeResource,
  StripePromotionCodeResourceTypeSchema,
} from "./resourceBindings/PromotionCode.js";
import {
  createStripeQuoteDeclaration,
  type StripeQuoteResource,
  StripeQuoteResourceTypeSchema,
} from "./resourceBindings/Quote.js";
import {
  createStripeRadarValueListDeclaration,
  type StripeRadarValueListResource,
  StripeRadarValueListResourceTypeSchema,
} from "./resourceBindings/RadarValueList.js";
import {
  createStripeRadarValueListItemDeclaration,
  type StripeRadarValueListItemResource,
  StripeRadarValueListItemResourceTypeSchema,
} from "./resourceBindings/RadarValueListItem.js";
import {
  createStripeRecipientVerificationDeclaration,
  type StripeRecipientVerificationResource,
  StripeRecipientVerificationResourceTypeSchema,
} from "./resourceBindings/RecipientVerification.js";
import {
  createStripeRefundDeclaration,
  type StripeRefundResource,
  StripeRefundResourceTypeSchema,
} from "./resourceBindings/Refund.js";
import {
  createStripeReportingReportRunDeclaration,
  type StripeReportingReportRunResource,
  StripeReportingReportRunResourceTypeSchema,
} from "./resourceBindings/ReportingReportRun.js";
import {
  createStripeSetupIntentDeclaration,
  type StripeSetupIntentResource,
  StripeSetupIntentResourceTypeSchema,
} from "./resourceBindings/SetupIntent.js";
import {
  createStripeShippingRateDeclaration,
  type StripeShippingRateResource,
  StripeShippingRateResourceTypeSchema,
} from "./resourceBindings/ShippingRate.js";
import {
  createStripeSourceDeclaration,
  type StripeSourceResource,
  StripeSourceResourceTypeSchema,
} from "./resourceBindings/Source.js";
import {
  createStripeSubscriptionDeclaration,
  type StripeSubscriptionResource,
  StripeSubscriptionResourceTypeSchema,
} from "./resourceBindings/Subscription.js";
import {
  createStripeSubscriptionItemDeclaration,
  type StripeSubscriptionItemResource,
  StripeSubscriptionItemResourceTypeSchema,
} from "./resourceBindings/SubscriptionItem.js";
import {
  createStripeSubscriptionScheduleDeclaration,
  type StripeSubscriptionScheduleResource,
  StripeSubscriptionScheduleResourceTypeSchema,
} from "./resourceBindings/SubscriptionSchedule.js";
import {
  createStripeTaxIdDeclaration,
  type StripeTaxIdResource,
  StripeTaxIdResourceTypeSchema,
} from "./resourceBindings/TaxId.js";
import {
  createStripeTaxLocationDeclaration,
  type StripeTaxLocationResource,
  StripeTaxLocationResourceTypeSchema,
} from "./resourceBindings/TaxLocation.js";
import {
  createStripeTaxRateDeclaration,
  type StripeTaxRateResource,
  StripeTaxRateResourceTypeSchema,
} from "./resourceBindings/TaxRate.js";
import {
  createStripeTaxRegistrationDeclaration,
  type StripeTaxRegistrationResource,
  StripeTaxRegistrationResourceTypeSchema,
} from "./resourceBindings/TaxRegistration.js";
import {
  createStripeTerminalConfigurationDeclaration,
  type StripeTerminalConfigurationResource,
  StripeTerminalConfigurationResourceTypeSchema,
} from "./resourceBindings/TerminalConfiguration.js";
import {
  createStripeTerminalDeployPlanDeclaration,
  type StripeTerminalDeployPlanResource,
  StripeTerminalDeployPlanResourceTypeSchema,
} from "./resourceBindings/TerminalDeployPlan.js";
import {
  createStripeTerminalDeviceAssetDeclaration,
  type StripeTerminalDeviceAssetResource,
  StripeTerminalDeviceAssetResourceTypeSchema,
} from "./resourceBindings/TerminalDeviceAsset.js";
import {
  createStripeTerminalDeviceAssetVersionDeclaration,
  type StripeTerminalDeviceAssetVersionResource,
  StripeTerminalDeviceAssetVersionResourceTypeSchema,
} from "./resourceBindings/TerminalDeviceAssetVersion.js";
import {
  createStripeTerminalDeviceDeployGroupDeclaration,
  type StripeTerminalDeviceDeployGroupResource,
  StripeTerminalDeviceDeployGroupResourceTypeSchema,
} from "./resourceBindings/TerminalDeviceDeployGroup.js";
import {
  createStripeTerminalLocationDeclaration,
  type StripeTerminalLocationResource,
  StripeTerminalLocationResourceTypeSchema,
} from "./resourceBindings/TerminalLocation.js";
import {
  createStripeTerminalReaderDeclaration,
  type StripeTerminalReaderResource,
  StripeTerminalReaderResourceTypeSchema,
} from "./resourceBindings/TerminalReader.js";
import {
  createStripeTestHelpersTestClockDeclaration,
  type StripeTestHelpersTestClockResource,
  StripeTestHelpersTestClockResourceTypeSchema,
} from "./resourceBindings/TestHelpersTestClock.js";
import {
  createStripeThreeDSecureAuthenticationDeclaration,
  type StripeThreeDSecureAuthenticationResource,
  StripeThreeDSecureAuthenticationResourceTypeSchema,
} from "./resourceBindings/ThreeDSecureAuthentication.js";
import {
  createStripeTokenDeclaration,
  type StripeTokenResource,
  StripeTokenResourceTypeSchema,
} from "./resourceBindings/Token.js";
import {
  createStripeTopupDeclaration,
  type StripeTopupResource,
  StripeTopupResourceTypeSchema,
} from "./resourceBindings/Topup.js";
import {
  createStripeTransferDeclaration,
  type StripeTransferResource,
  StripeTransferResourceTypeSchema,
} from "./resourceBindings/Transfer.js";
import {
  createStripeTreasuryCreditReversalDeclaration,
  type StripeTreasuryCreditReversalResource,
  StripeTreasuryCreditReversalResourceTypeSchema,
} from "./resourceBindings/TreasuryCreditReversal.js";
import {
  createStripeTreasuryDebitReversalDeclaration,
  type StripeTreasuryDebitReversalResource,
  StripeTreasuryDebitReversalResourceTypeSchema,
} from "./resourceBindings/TreasuryDebitReversal.js";
import {
  createStripeTreasuryFinancialAccountDeclaration,
  type StripeTreasuryFinancialAccountResource,
  StripeTreasuryFinancialAccountResourceTypeSchema,
} from "./resourceBindings/TreasuryFinancialAccount.js";
import {
  createStripeTreasuryInboundTransferDeclaration,
  type StripeTreasuryInboundTransferResource,
  StripeTreasuryInboundTransferResourceTypeSchema,
} from "./resourceBindings/TreasuryInboundTransfer.js";
import {
  createStripeTreasuryOutboundPaymentDeclaration,
  type StripeTreasuryOutboundPaymentResource,
  StripeTreasuryOutboundPaymentResourceTypeSchema,
} from "./resourceBindings/TreasuryOutboundPayment.js";
import {
  createStripeTreasuryOutboundTransferDeclaration,
  type StripeTreasuryOutboundTransferResource,
  StripeTreasuryOutboundTransferResourceTypeSchema,
} from "./resourceBindings/TreasuryOutboundTransfer.js";
import {
  createStripeUSBankAccountDeclaration,
  type StripeUSBankAccountResource,
  StripeUSBankAccountResourceTypeSchema,
} from "./resourceBindings/USBankAccount.js";
import {
  createStripeV1AccountDeclaration,
  type StripeV1AccountResource,
  StripeV1AccountResourceTypeSchema,
} from "./resourceBindings/V1Account.js";
import {
  createStripeWebhookEndpointDeclaration,
  type StripeWebhookEndpointResource,
  StripeWebhookEndpointResourceTypeSchema,
} from "./resourceBindings/WebhookEndpoint.js";
import {
  type StripeAccountActivityPropsEntity,
  StripeAccountActivityPropsEntitySchema,
} from "./resourceInputs/StripeAccountActivityPropsEntitySchema.js";
import { StripeAccountActivityPropsSchema } from "./resourceInputs/StripeAccountActivityPropsSchema.js";
import {
  type StripeAccountEvaluationPropsEntity,
  StripeAccountEvaluationPropsEntitySchema,
} from "./resourceInputs/StripeAccountEvaluationPropsEntitySchema.js";
import { StripeAccountEvaluationPropsSchema } from "./resourceInputs/StripeAccountEvaluationPropsSchema.js";
import {
  type StripeAccountPropsEntity,
  StripeAccountPropsEntitySchema,
} from "./resourceInputs/StripeAccountPropsEntitySchema.js";
import { StripeAccountPropsSchema } from "./resourceInputs/StripeAccountPropsSchema.js";
import {
  type StripeAccountTokenPropsEntity,
  StripeAccountTokenPropsEntitySchema,
} from "./resourceInputs/StripeAccountTokenPropsEntitySchema.js";
import { StripeAccountTokenPropsSchema } from "./resourceInputs/StripeAccountTokenPropsSchema.js";
import {
  type StripeApplePayDomainPropsEntity,
  StripeApplePayDomainPropsEntitySchema,
} from "./resourceInputs/StripeApplePayDomainPropsEntitySchema.js";
import { StripeApplePayDomainPropsSchema } from "./resourceInputs/StripeApplePayDomainPropsSchema.js";
import {
  type StripeAppsInstallPropsEntity,
  StripeAppsInstallPropsEntitySchema,
} from "./resourceInputs/StripeAppsInstallPropsEntitySchema.js";
import { StripeAppsInstallPropsSchema } from "./resourceInputs/StripeAppsInstallPropsSchema.js";
import {
  type StripeBankAccountPropsEntity,
  StripeBankAccountPropsEntitySchema,
} from "./resourceInputs/StripeBankAccountPropsEntitySchema.js";
import { StripeBankAccountPropsSchema } from "./resourceInputs/StripeBankAccountPropsSchema.js";
import {
  type StripeBillingAlertPropsEntity,
  StripeBillingAlertPropsEntitySchema,
} from "./resourceInputs/StripeBillingAlertPropsEntitySchema.js";
import { StripeBillingAlertPropsSchema } from "./resourceInputs/StripeBillingAlertPropsSchema.js";
import {
  type StripeBillingConfigurationExportPropsEntity,
  StripeBillingConfigurationExportPropsEntitySchema,
} from "./resourceInputs/StripeBillingConfigurationExportPropsEntitySchema.js";
import { StripeBillingConfigurationExportPropsSchema } from "./resourceInputs/StripeBillingConfigurationExportPropsSchema.js";
import {
  type StripeBillingCreditGrantPropsEntity,
  StripeBillingCreditGrantPropsEntitySchema,
} from "./resourceInputs/StripeBillingCreditGrantPropsEntitySchema.js";
import { StripeBillingCreditGrantPropsSchema } from "./resourceInputs/StripeBillingCreditGrantPropsSchema.js";
import {
  type StripeBillingFeedbackOptionPropsEntity,
  StripeBillingFeedbackOptionPropsEntitySchema,
} from "./resourceInputs/StripeBillingFeedbackOptionPropsEntitySchema.js";
import { StripeBillingFeedbackOptionPropsSchema } from "./resourceInputs/StripeBillingFeedbackOptionPropsSchema.js";
import {
  type StripeBillingMeterPropsEntity,
  StripeBillingMeterPropsEntitySchema,
} from "./resourceInputs/StripeBillingMeterPropsEntitySchema.js";
import { StripeBillingMeterPropsSchema } from "./resourceInputs/StripeBillingMeterPropsSchema.js";
import {
  type StripeBillingPortalConfigurationPropsEntity,
  StripeBillingPortalConfigurationPropsEntitySchema,
} from "./resourceInputs/StripeBillingPortalConfigurationPropsEntitySchema.js";
import { StripeBillingPortalConfigurationPropsSchema } from "./resourceInputs/StripeBillingPortalConfigurationPropsSchema.js";
import {
  type StripeCardPropsEntity,
  StripeCardPropsEntitySchema,
} from "./resourceInputs/StripeCardPropsEntitySchema.js";
import { StripeCardPropsSchema } from "./resourceInputs/StripeCardPropsSchema.js";
import {
  type StripeChargePropsEntity,
  StripeChargePropsEntitySchema,
} from "./resourceInputs/StripeChargePropsEntitySchema.js";
import { StripeChargePropsSchema } from "./resourceInputs/StripeChargePropsSchema.js";
import {
  type StripeCheckoutSessionPropsEntity,
  StripeCheckoutSessionPropsEntitySchema,
} from "./resourceInputs/StripeCheckoutSessionPropsEntitySchema.js";
import { StripeCheckoutSessionPropsSchema } from "./resourceInputs/StripeCheckoutSessionPropsSchema.js";
import {
  type StripeClaimableSandboxPropsEntity,
  StripeClaimableSandboxPropsEntitySchema,
} from "./resourceInputs/StripeClaimableSandboxPropsEntitySchema.js";
import { StripeClaimableSandboxPropsSchema } from "./resourceInputs/StripeClaimableSandboxPropsSchema.js";
import {
  type StripeClimateOrderPropsEntity,
  StripeClimateOrderPropsEntitySchema,
} from "./resourceInputs/StripeClimateOrderPropsEntitySchema.js";
import { StripeClimateOrderPropsSchema } from "./resourceInputs/StripeClimateOrderPropsSchema.js";
import {
  type StripeCouponPropsEntity,
  StripeCouponPropsEntitySchema,
} from "./resourceInputs/StripeCouponPropsEntitySchema.js";
import { StripeCouponPropsSchema } from "./resourceInputs/StripeCouponPropsSchema.js";
import {
  type StripeCreditNotePropsEntity,
  StripeCreditNotePropsEntitySchema,
} from "./resourceInputs/StripeCreditNotePropsEntitySchema.js";
import { StripeCreditNotePropsSchema } from "./resourceInputs/StripeCreditNotePropsSchema.js";
import {
  type StripeCustomerPropsEntity,
  StripeCustomerPropsEntitySchema,
} from "./resourceInputs/StripeCustomerPropsEntitySchema.js";
import { StripeCustomerPropsSchema } from "./resourceInputs/StripeCustomerPropsSchema.js";
import {
  type StripeEntitlementsFeaturePropsEntity,
  StripeEntitlementsFeaturePropsEntitySchema,
} from "./resourceInputs/StripeEntitlementsFeaturePropsEntitySchema.js";
import { StripeEntitlementsFeaturePropsSchema } from "./resourceInputs/StripeEntitlementsFeaturePropsSchema.js";
import {
  type StripeEventDestinationPropsEntity,
  StripeEventDestinationPropsEntitySchema,
} from "./resourceInputs/StripeEventDestinationPropsEntitySchema.js";
import { StripeEventDestinationPropsSchema } from "./resourceInputs/StripeEventDestinationPropsSchema.js";
import {
  type StripeFileLinkPropsEntity,
  StripeFileLinkPropsEntitySchema,
} from "./resourceInputs/StripeFileLinkPropsEntitySchema.js";
import { StripeFileLinkPropsSchema } from "./resourceInputs/StripeFileLinkPropsSchema.js";
import {
  type StripeFinancialAddressPropsEntity,
  StripeFinancialAddressPropsEntitySchema,
} from "./resourceInputs/StripeFinancialAddressPropsEntitySchema.js";
import { StripeFinancialAddressPropsSchema } from "./resourceInputs/StripeFinancialAddressPropsSchema.js";
import {
  type StripeFinancialConnectionsSessionPropsEntity,
  StripeFinancialConnectionsSessionPropsEntitySchema,
} from "./resourceInputs/StripeFinancialConnectionsSessionPropsEntitySchema.js";
import { StripeFinancialConnectionsSessionPropsSchema } from "./resourceInputs/StripeFinancialConnectionsSessionPropsSchema.js";
import {
  type StripeForwardingRequestPropsEntity,
  StripeForwardingRequestPropsEntitySchema,
} from "./resourceInputs/StripeForwardingRequestPropsEntitySchema.js";
import { StripeForwardingRequestPropsSchema } from "./resourceInputs/StripeForwardingRequestPropsSchema.js";
import {
  type StripeGBBankAccountPropsEntity,
  StripeGBBankAccountPropsEntitySchema,
} from "./resourceInputs/StripeGBBankAccountPropsEntitySchema.js";
import { StripeGBBankAccountPropsSchema } from "./resourceInputs/StripeGBBankAccountPropsSchema.js";
import {
  type StripeIdentityVerificationSessionPropsEntity,
  StripeIdentityVerificationSessionPropsEntitySchema,
} from "./resourceInputs/StripeIdentityVerificationSessionPropsEntitySchema.js";
import { StripeIdentityVerificationSessionPropsSchema } from "./resourceInputs/StripeIdentityVerificationSessionPropsSchema.js";
import {
  type StripeInboundTransferPropsEntity,
  StripeInboundTransferPropsEntitySchema,
} from "./resourceInputs/StripeInboundTransferPropsEntitySchema.js";
import { StripeInboundTransferPropsSchema } from "./resourceInputs/StripeInboundTransferPropsSchema.js";
import {
  type StripeInvoiceitemPropsEntity,
  StripeInvoiceitemPropsEntitySchema,
} from "./resourceInputs/StripeInvoiceitemPropsEntitySchema.js";
import { StripeInvoiceitemPropsSchema } from "./resourceInputs/StripeInvoiceitemPropsSchema.js";
import {
  type StripeInvoicePropsEntity,
  StripeInvoicePropsEntitySchema,
} from "./resourceInputs/StripeInvoicePropsEntitySchema.js";
import { StripeInvoicePropsSchema } from "./resourceInputs/StripeInvoicePropsSchema.js";
import {
  type StripeIssuingCardholderPropsEntity,
  StripeIssuingCardholderPropsEntitySchema,
} from "./resourceInputs/StripeIssuingCardholderPropsEntitySchema.js";
import { StripeIssuingCardholderPropsSchema } from "./resourceInputs/StripeIssuingCardholderPropsSchema.js";
import {
  type StripeIssuingCardPropsEntity,
  StripeIssuingCardPropsEntitySchema,
} from "./resourceInputs/StripeIssuingCardPropsEntitySchema.js";
import { StripeIssuingCardPropsSchema } from "./resourceInputs/StripeIssuingCardPropsSchema.js";
import {
  type StripeIssuingDisputePropsEntity,
  StripeIssuingDisputePropsEntitySchema,
} from "./resourceInputs/StripeIssuingDisputePropsEntitySchema.js";
import { StripeIssuingDisputePropsSchema } from "./resourceInputs/StripeIssuingDisputePropsSchema.js";
import {
  type StripeIssuingPersonalizationDesignPropsEntity,
  StripeIssuingPersonalizationDesignPropsEntitySchema,
} from "./resourceInputs/StripeIssuingPersonalizationDesignPropsEntitySchema.js";
import { StripeIssuingPersonalizationDesignPropsSchema } from "./resourceInputs/StripeIssuingPersonalizationDesignPropsSchema.js";
import {
  type StripeOutboundPaymentPropsEntity,
  StripeOutboundPaymentPropsEntitySchema,
} from "./resourceInputs/StripeOutboundPaymentPropsEntitySchema.js";
import { StripeOutboundPaymentPropsSchema } from "./resourceInputs/StripeOutboundPaymentPropsSchema.js";
import {
  type StripeOutboundSetupIntentPropsEntity,
  StripeOutboundSetupIntentPropsEntitySchema,
} from "./resourceInputs/StripeOutboundSetupIntentPropsEntitySchema.js";
import { StripeOutboundSetupIntentPropsSchema } from "./resourceInputs/StripeOutboundSetupIntentPropsSchema.js";
import {
  type StripePaymentIntentPropsEntity,
  StripePaymentIntentPropsEntitySchema,
} from "./resourceInputs/StripePaymentIntentPropsEntitySchema.js";
import { StripePaymentIntentPropsSchema } from "./resourceInputs/StripePaymentIntentPropsSchema.js";
import {
  type StripePaymentLinkPropsEntity,
  StripePaymentLinkPropsEntitySchema,
} from "./resourceInputs/StripePaymentLinkPropsEntitySchema.js";
import { StripePaymentLinkPropsSchema } from "./resourceInputs/StripePaymentLinkPropsSchema.js";
import {
  type StripePaymentMethodConfigurationPropsEntity,
  StripePaymentMethodConfigurationPropsEntitySchema,
} from "./resourceInputs/StripePaymentMethodConfigurationPropsEntitySchema.js";
import { StripePaymentMethodConfigurationPropsSchema } from "./resourceInputs/StripePaymentMethodConfigurationPropsSchema.js";
import {
  type StripePaymentMethodDomainPropsEntity,
  StripePaymentMethodDomainPropsEntitySchema,
} from "./resourceInputs/StripePaymentMethodDomainPropsEntitySchema.js";
import { StripePaymentMethodDomainPropsSchema } from "./resourceInputs/StripePaymentMethodDomainPropsSchema.js";
import {
  type StripePaymentMethodPropsEntity,
  StripePaymentMethodPropsEntitySchema,
} from "./resourceInputs/StripePaymentMethodPropsEntitySchema.js";
import { StripePaymentMethodPropsSchema } from "./resourceInputs/StripePaymentMethodPropsSchema.js";
import {
  type StripePayoutIntentPropsEntity,
  StripePayoutIntentPropsEntitySchema,
} from "./resourceInputs/StripePayoutIntentPropsEntitySchema.js";
import { StripePayoutIntentPropsSchema } from "./resourceInputs/StripePayoutIntentPropsSchema.js";
import {
  type StripePayoutPropsEntity,
  StripePayoutPropsEntitySchema,
} from "./resourceInputs/StripePayoutPropsEntitySchema.js";
import { StripePayoutPropsSchema } from "./resourceInputs/StripePayoutPropsSchema.js";
import {
  type StripePlanPropsEntity,
  StripePlanPropsEntitySchema,
} from "./resourceInputs/StripePlanPropsEntitySchema.js";
import { StripePlanPropsSchema } from "./resourceInputs/StripePlanPropsSchema.js";
import {
  type StripePricePropsEntity,
  StripePricePropsEntitySchema,
} from "./resourceInputs/StripePricePropsEntitySchema.js";
import { StripePricePropsSchema } from "./resourceInputs/StripePricePropsSchema.js";
import {
  type StripeProductCatalogImportPropsEntity,
  StripeProductCatalogImportPropsEntitySchema,
} from "./resourceInputs/StripeProductCatalogImportPropsEntitySchema.js";
import { StripeProductCatalogImportPropsSchema } from "./resourceInputs/StripeProductCatalogImportPropsSchema.js";
import {
  type StripeProductCatalogTrialOfferPropsEntity,
  StripeProductCatalogTrialOfferPropsEntitySchema,
} from "./resourceInputs/StripeProductCatalogTrialOfferPropsEntitySchema.js";
import { StripeProductCatalogTrialOfferPropsSchema } from "./resourceInputs/StripeProductCatalogTrialOfferPropsSchema.js";
import {
  type StripeProductPropsEntity,
  StripeProductPropsEntitySchema,
} from "./resourceInputs/StripeProductPropsEntitySchema.js";
import { StripeProductPropsSchema } from "./resourceInputs/StripeProductPropsSchema.js";
import {
  type StripePromotionCodePropsEntity,
  StripePromotionCodePropsEntitySchema,
} from "./resourceInputs/StripePromotionCodePropsEntitySchema.js";
import { StripePromotionCodePropsSchema } from "./resourceInputs/StripePromotionCodePropsSchema.js";
import {
  type StripeQuotePropsEntity,
  StripeQuotePropsEntitySchema,
} from "./resourceInputs/StripeQuotePropsEntitySchema.js";
import { StripeQuotePropsSchema } from "./resourceInputs/StripeQuotePropsSchema.js";
import {
  type StripeRadarValueListItemPropsEntity,
  StripeRadarValueListItemPropsEntitySchema,
} from "./resourceInputs/StripeRadarValueListItemPropsEntitySchema.js";
import { StripeRadarValueListItemPropsSchema } from "./resourceInputs/StripeRadarValueListItemPropsSchema.js";
import {
  type StripeRadarValueListPropsEntity,
  StripeRadarValueListPropsEntitySchema,
} from "./resourceInputs/StripeRadarValueListPropsEntitySchema.js";
import { StripeRadarValueListPropsSchema } from "./resourceInputs/StripeRadarValueListPropsSchema.js";
import {
  type StripeRecipientVerificationPropsEntity,
  StripeRecipientVerificationPropsEntitySchema,
} from "./resourceInputs/StripeRecipientVerificationPropsEntitySchema.js";
import { StripeRecipientVerificationPropsSchema } from "./resourceInputs/StripeRecipientVerificationPropsSchema.js";
import {
  type StripeRefundPropsEntity,
  StripeRefundPropsEntitySchema,
} from "./resourceInputs/StripeRefundPropsEntitySchema.js";
import { StripeRefundPropsSchema } from "./resourceInputs/StripeRefundPropsSchema.js";
import {
  type StripeReportingReportRunPropsEntity,
  StripeReportingReportRunPropsEntitySchema,
} from "./resourceInputs/StripeReportingReportRunPropsEntitySchema.js";
import { StripeReportingReportRunPropsSchema } from "./resourceInputs/StripeReportingReportRunPropsSchema.js";
import {
  type StripeSetupIntentPropsEntity,
  StripeSetupIntentPropsEntitySchema,
} from "./resourceInputs/StripeSetupIntentPropsEntitySchema.js";
import { StripeSetupIntentPropsSchema } from "./resourceInputs/StripeSetupIntentPropsSchema.js";
import {
  type StripeShippingRatePropsEntity,
  StripeShippingRatePropsEntitySchema,
} from "./resourceInputs/StripeShippingRatePropsEntitySchema.js";
import { StripeShippingRatePropsSchema } from "./resourceInputs/StripeShippingRatePropsSchema.js";
import {
  type StripeSourcePropsEntity,
  StripeSourcePropsEntitySchema,
} from "./resourceInputs/StripeSourcePropsEntitySchema.js";
import { StripeSourcePropsSchema } from "./resourceInputs/StripeSourcePropsSchema.js";
import {
  type StripeSubscriptionItemPropsEntity,
  StripeSubscriptionItemPropsEntitySchema,
} from "./resourceInputs/StripeSubscriptionItemPropsEntitySchema.js";
import { StripeSubscriptionItemPropsSchema } from "./resourceInputs/StripeSubscriptionItemPropsSchema.js";
import {
  type StripeSubscriptionPropsEntity,
  StripeSubscriptionPropsEntitySchema,
} from "./resourceInputs/StripeSubscriptionPropsEntitySchema.js";
import { StripeSubscriptionPropsSchema } from "./resourceInputs/StripeSubscriptionPropsSchema.js";
import {
  type StripeSubscriptionSchedulePropsEntity,
  StripeSubscriptionSchedulePropsEntitySchema,
} from "./resourceInputs/StripeSubscriptionSchedulePropsEntitySchema.js";
import { StripeSubscriptionSchedulePropsSchema } from "./resourceInputs/StripeSubscriptionSchedulePropsSchema.js";
import {
  type StripeTaxIdPropsEntity,
  StripeTaxIdPropsEntitySchema,
} from "./resourceInputs/StripeTaxIdPropsEntitySchema.js";
import { StripeTaxIdPropsSchema } from "./resourceInputs/StripeTaxIdPropsSchema.js";
import {
  type StripeTaxLocationPropsEntity,
  StripeTaxLocationPropsEntitySchema,
} from "./resourceInputs/StripeTaxLocationPropsEntitySchema.js";
import { StripeTaxLocationPropsSchema } from "./resourceInputs/StripeTaxLocationPropsSchema.js";
import {
  type StripeTaxRatePropsEntity,
  StripeTaxRatePropsEntitySchema,
} from "./resourceInputs/StripeTaxRatePropsEntitySchema.js";
import { StripeTaxRatePropsSchema } from "./resourceInputs/StripeTaxRatePropsSchema.js";
import {
  type StripeTaxRegistrationPropsEntity,
  StripeTaxRegistrationPropsEntitySchema,
} from "./resourceInputs/StripeTaxRegistrationPropsEntitySchema.js";
import { StripeTaxRegistrationPropsSchema } from "./resourceInputs/StripeTaxRegistrationPropsSchema.js";
import {
  type StripeTerminalConfigurationPropsEntity,
  StripeTerminalConfigurationPropsEntitySchema,
} from "./resourceInputs/StripeTerminalConfigurationPropsEntitySchema.js";
import { StripeTerminalConfigurationPropsSchema } from "./resourceInputs/StripeTerminalConfigurationPropsSchema.js";
import {
  type StripeTerminalDeployPlanPropsEntity,
  StripeTerminalDeployPlanPropsEntitySchema,
} from "./resourceInputs/StripeTerminalDeployPlanPropsEntitySchema.js";
import { StripeTerminalDeployPlanPropsSchema } from "./resourceInputs/StripeTerminalDeployPlanPropsSchema.js";
import {
  type StripeTerminalDeviceAssetPropsEntity,
  StripeTerminalDeviceAssetPropsEntitySchema,
} from "./resourceInputs/StripeTerminalDeviceAssetPropsEntitySchema.js";
import { StripeTerminalDeviceAssetPropsSchema } from "./resourceInputs/StripeTerminalDeviceAssetPropsSchema.js";
import {
  type StripeTerminalDeviceAssetVersionPropsEntity,
  StripeTerminalDeviceAssetVersionPropsEntitySchema,
} from "./resourceInputs/StripeTerminalDeviceAssetVersionPropsEntitySchema.js";
import { StripeTerminalDeviceAssetVersionPropsSchema } from "./resourceInputs/StripeTerminalDeviceAssetVersionPropsSchema.js";
import {
  type StripeTerminalDeviceDeployGroupPropsEntity,
  StripeTerminalDeviceDeployGroupPropsEntitySchema,
} from "./resourceInputs/StripeTerminalDeviceDeployGroupPropsEntitySchema.js";
import { StripeTerminalDeviceDeployGroupPropsSchema } from "./resourceInputs/StripeTerminalDeviceDeployGroupPropsSchema.js";
import {
  type StripeTerminalLocationPropsEntity,
  StripeTerminalLocationPropsEntitySchema,
} from "./resourceInputs/StripeTerminalLocationPropsEntitySchema.js";
import { StripeTerminalLocationPropsSchema } from "./resourceInputs/StripeTerminalLocationPropsSchema.js";
import {
  type StripeTerminalReaderPropsEntity,
  StripeTerminalReaderPropsEntitySchema,
} from "./resourceInputs/StripeTerminalReaderPropsEntitySchema.js";
import { StripeTerminalReaderPropsSchema } from "./resourceInputs/StripeTerminalReaderPropsSchema.js";
import {
  type StripeTestHelpersTestClockPropsEntity,
  StripeTestHelpersTestClockPropsEntitySchema,
} from "./resourceInputs/StripeTestHelpersTestClockPropsEntitySchema.js";
import { StripeTestHelpersTestClockPropsSchema } from "./resourceInputs/StripeTestHelpersTestClockPropsSchema.js";
import {
  type StripeThreeDSecureAuthenticationPropsEntity,
  StripeThreeDSecureAuthenticationPropsEntitySchema,
} from "./resourceInputs/StripeThreeDSecureAuthenticationPropsEntitySchema.js";
import { StripeThreeDSecureAuthenticationPropsSchema } from "./resourceInputs/StripeThreeDSecureAuthenticationPropsSchema.js";
import {
  type StripeTokenPropsEntity,
  StripeTokenPropsEntitySchema,
} from "./resourceInputs/StripeTokenPropsEntitySchema.js";
import { StripeTokenPropsSchema } from "./resourceInputs/StripeTokenPropsSchema.js";
import {
  type StripeTopupPropsEntity,
  StripeTopupPropsEntitySchema,
} from "./resourceInputs/StripeTopupPropsEntitySchema.js";
import { StripeTopupPropsSchema } from "./resourceInputs/StripeTopupPropsSchema.js";
import {
  type StripeTransferPropsEntity,
  StripeTransferPropsEntitySchema,
} from "./resourceInputs/StripeTransferPropsEntitySchema.js";
import { StripeTransferPropsSchema } from "./resourceInputs/StripeTransferPropsSchema.js";
import {
  type StripeTreasuryCreditReversalPropsEntity,
  StripeTreasuryCreditReversalPropsEntitySchema,
} from "./resourceInputs/StripeTreasuryCreditReversalPropsEntitySchema.js";
import { StripeTreasuryCreditReversalPropsSchema } from "./resourceInputs/StripeTreasuryCreditReversalPropsSchema.js";
import {
  type StripeTreasuryDebitReversalPropsEntity,
  StripeTreasuryDebitReversalPropsEntitySchema,
} from "./resourceInputs/StripeTreasuryDebitReversalPropsEntitySchema.js";
import { StripeTreasuryDebitReversalPropsSchema } from "./resourceInputs/StripeTreasuryDebitReversalPropsSchema.js";
import {
  type StripeTreasuryFinancialAccountPropsEntity,
  StripeTreasuryFinancialAccountPropsEntitySchema,
} from "./resourceInputs/StripeTreasuryFinancialAccountPropsEntitySchema.js";
import { StripeTreasuryFinancialAccountPropsSchema } from "./resourceInputs/StripeTreasuryFinancialAccountPropsSchema.js";
import {
  type StripeTreasuryInboundTransferPropsEntity,
  StripeTreasuryInboundTransferPropsEntitySchema,
} from "./resourceInputs/StripeTreasuryInboundTransferPropsEntitySchema.js";
import { StripeTreasuryInboundTransferPropsSchema } from "./resourceInputs/StripeTreasuryInboundTransferPropsSchema.js";
import {
  type StripeTreasuryOutboundPaymentPropsEntity,
  StripeTreasuryOutboundPaymentPropsEntitySchema,
} from "./resourceInputs/StripeTreasuryOutboundPaymentPropsEntitySchema.js";
import { StripeTreasuryOutboundPaymentPropsSchema } from "./resourceInputs/StripeTreasuryOutboundPaymentPropsSchema.js";
import {
  type StripeTreasuryOutboundTransferPropsEntity,
  StripeTreasuryOutboundTransferPropsEntitySchema,
} from "./resourceInputs/StripeTreasuryOutboundTransferPropsEntitySchema.js";
import { StripeTreasuryOutboundTransferPropsSchema } from "./resourceInputs/StripeTreasuryOutboundTransferPropsSchema.js";
import {
  type StripeUSBankAccountPropsEntity,
  StripeUSBankAccountPropsEntitySchema,
} from "./resourceInputs/StripeUSBankAccountPropsEntitySchema.js";
import { StripeUSBankAccountPropsSchema } from "./resourceInputs/StripeUSBankAccountPropsSchema.js";
import {
  type StripeV1AccountPropsEntity,
  StripeV1AccountPropsEntitySchema,
} from "./resourceInputs/StripeV1AccountPropsEntitySchema.js";
import { StripeV1AccountPropsSchema } from "./resourceInputs/StripeV1AccountPropsSchema.js";
import {
  type StripeWebhookEndpointDeclarationPropsEntity,
  StripeWebhookEndpointDeclarationPropsEntitySchema,
} from "./resourceInputs/StripeWebhookEndpointDeclarationPropsEntitySchema.js";
import { StripeWebhookEndpointDeclarationPropsSchema } from "./resourceInputs/StripeWebhookEndpointDeclarationPropsSchema.js";
import {
  StripeAccountActivityOutputsSchema,
  StripeAccountEvaluationOutputsSchema,
  StripeAccountOutputsSchema,
  StripeAccountTokenOutputsSchema,
  StripeApplePayDomainOutputsSchema,
  StripeAppsInstallOutputsSchema,
  StripeBankAccountOutputsSchema,
  StripeBillingAlertOutputsSchema,
  StripeBillingConfigurationExportOutputsSchema,
  StripeBillingCreditGrantOutputsSchema,
  StripeBillingFeedbackOptionOutputsSchema,
  StripeBillingMeterOutputsSchema,
  StripeBillingPortalConfigurationOutputsSchema,
  StripeCardOutputsSchema,
  StripeChargeOutputsSchema,
  StripeCheckoutSessionOutputsSchema,
  StripeClaimableSandboxOutputsSchema,
  StripeClimateOrderOutputsSchema,
  StripeCouponOutputsSchema,
  StripeCreditNoteOutputsSchema,
  StripeCustomerOutputsSchema,
  StripeEntitlementsFeatureOutputsSchema,
  StripeEventDestinationOutputsSchema,
  StripeFileLinkOutputsSchema,
  StripeFinancialAddressOutputsSchema,
  StripeFinancialConnectionsSessionOutputsSchema,
  StripeForwardingRequestOutputsSchema,
  StripeGBBankAccountOutputsSchema,
  StripeIdentityVerificationSessionOutputsSchema,
  StripeInboundTransferOutputsSchema,
  StripeInvoiceitemOutputsSchema,
  StripeInvoiceOutputsSchema,
  StripeIssuingCardholderOutputsSchema,
  StripeIssuingCardOutputsSchema,
  StripeIssuingDisputeOutputsSchema,
  StripeIssuingPersonalizationDesignOutputsSchema,
  StripeOutboundPaymentOutputsSchema,
  StripeOutboundSetupIntentOutputsSchema,
  StripePaymentIntentOutputsSchema,
  StripePaymentLinkOutputsSchema,
  StripePaymentMethodConfigurationOutputsSchema,
  StripePaymentMethodDomainOutputsSchema,
  StripePaymentMethodOutputsSchema,
  StripePayoutIntentOutputsSchema,
  StripePayoutOutputsSchema,
  StripePlanOutputsSchema,
  StripePriceOutputsSchema,
  StripeProductCatalogImportOutputsSchema,
  StripeProductCatalogTrialOfferOutputsSchema,
  StripeProductOutputsSchema,
  StripePromotionCodeOutputsSchema,
  StripeQuoteOutputsSchema,
  StripeRadarValueListItemOutputsSchema,
  StripeRadarValueListOutputsSchema,
  StripeRecipientVerificationOutputsSchema,
  StripeRefundOutputsSchema,
  StripeReportingReportRunOutputsSchema,
  StripeSetupIntentOutputsSchema,
  StripeShippingRateOutputsSchema,
  StripeSourceOutputsSchema,
  StripeSubscriptionItemOutputsSchema,
  StripeSubscriptionOutputsSchema,
  StripeSubscriptionScheduleOutputsSchema,
  StripeTaxIdOutputsSchema,
  StripeTaxLocationOutputsSchema,
  StripeTaxRateOutputsSchema,
  StripeTaxRegistrationOutputsSchema,
  StripeTerminalConfigurationOutputsSchema,
  StripeTerminalDeployPlanOutputsSchema,
  StripeTerminalDeviceAssetOutputsSchema,
  StripeTerminalDeviceAssetVersionOutputsSchema,
  StripeTerminalDeviceDeployGroupOutputsSchema,
  StripeTerminalLocationOutputsSchema,
  StripeTerminalReaderOutputsSchema,
  StripeTestHelpersTestClockOutputsSchema,
  StripeThreeDSecureAuthenticationOutputsSchema,
  StripeTokenOutputsSchema,
  StripeTopupOutputsSchema,
  StripeTransferOutputsSchema,
  StripeTreasuryCreditReversalOutputsSchema,
  StripeTreasuryDebitReversalOutputsSchema,
  StripeTreasuryFinancialAccountOutputsSchema,
  StripeTreasuryInboundTransferOutputsSchema,
  StripeTreasuryOutboundPaymentOutputsSchema,
  StripeTreasuryOutboundTransferOutputsSchema,
  StripeUSBankAccountOutputsSchema,
  StripeV1AccountOutputsSchema,
  StripeWebhookEndpointOutputsSchema,
} from "./resourceOutputs.js";

/**
 * The makeStripeResourceDeclarations Effect must run in the stack's graph.
 * Its methods register output schemas in the model that validates saved values.
 *
 */
export const makeStripeResourceDeclarations = Effect.gen(function* () {
  const graph = yield* ResourceGraphBuilder;

  const V1Account = Effect.fn("StripeResources.V1Account")(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripeV1AccountPropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripeV1AccountPropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripeV1AccountResourceTypeSchema,
      {
        propsSchema: StripeV1AccountPropsEntitySchema,
        requestSchema: StripeV1AccountPropsSchema,
        outputsSchema: StripeV1AccountOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripeV1AccountResource = createStripeV1AccountDeclaration(
      entity,
      props,
      declaration.outputs,
    );

    return resource;
  });

  const BankAccount = Effect.fn("StripeResources.BankAccount")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripeBankAccountPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripeBankAccountPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripeBankAccountResourceTypeSchema,
        {
          propsSchema: StripeBankAccountPropsEntitySchema,
          requestSchema: StripeBankAccountPropsSchema,
          outputsSchema: StripeBankAccountOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripeBankAccountResource =
        createStripeBankAccountDeclaration(entity, props, declaration.outputs);

      return resource;
    },
  );

  const Card = Effect.fn("StripeResources.Card")(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripeCardPropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripeCardPropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripeCardResourceTypeSchema,
      {
        propsSchema: StripeCardPropsEntitySchema,
        requestSchema: StripeCardPropsSchema,
        outputsSchema: StripeCardOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripeCardResource = createStripeCardDeclaration(
      entity,
      props,
      declaration.outputs,
    );

    return resource;
  });

  const ApplePayDomain = Effect.fn("StripeResources.ApplePayDomain")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripeApplePayDomainPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripeApplePayDomainPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripeApplePayDomainResourceTypeSchema,
        {
          propsSchema: StripeApplePayDomainPropsEntitySchema,
          requestSchema: StripeApplePayDomainPropsSchema,
          outputsSchema: StripeApplePayDomainOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripeApplePayDomainResource =
        createStripeApplePayDomainDeclaration(
          entity,
          props,
          declaration.outputs,
        );

      return resource;
    },
  );

  const AppsInstall = Effect.fn("StripeResources.AppsInstall")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripeAppsInstallPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripeAppsInstallPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripeAppsInstallResourceTypeSchema,
        {
          propsSchema: StripeAppsInstallPropsEntitySchema,
          requestSchema: StripeAppsInstallPropsSchema,
          outputsSchema: StripeAppsInstallOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripeAppsInstallResource =
        createStripeAppsInstallDeclaration(entity, props, declaration.outputs);

      return resource;
    },
  );

  const BillingAlert = Effect.fn("StripeResources.BillingAlert")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripeBillingAlertPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripeBillingAlertPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripeBillingAlertResourceTypeSchema,
        {
          propsSchema: StripeBillingAlertPropsEntitySchema,
          requestSchema: StripeBillingAlertPropsSchema,
          outputsSchema: StripeBillingAlertOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripeBillingAlertResource =
        createStripeBillingAlertDeclaration(entity, props, declaration.outputs);

      return resource;
    },
  );

  const BillingCreditGrant = Effect.fn("StripeResources.BillingCreditGrant")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripeBillingCreditGrantPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripeBillingCreditGrantPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripeBillingCreditGrantResourceTypeSchema,
        {
          propsSchema: StripeBillingCreditGrantPropsEntitySchema,
          requestSchema: StripeBillingCreditGrantPropsSchema,
          outputsSchema: StripeBillingCreditGrantOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripeBillingCreditGrantResource =
        createStripeBillingCreditGrantDeclaration(
          entity,
          props,
          declaration.outputs,
        );

      return resource;
    },
  );

  const BillingFeedbackOption = Effect.fn(
    "StripeResources.BillingFeedbackOption",
  )(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripeBillingFeedbackOptionPropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripeBillingFeedbackOptionPropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripeBillingFeedbackOptionResourceTypeSchema,
      {
        propsSchema: StripeBillingFeedbackOptionPropsEntitySchema,
        requestSchema: StripeBillingFeedbackOptionPropsSchema,
        outputsSchema: StripeBillingFeedbackOptionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripeBillingFeedbackOptionResource =
      createStripeBillingFeedbackOptionDeclaration(
        entity,
        props,
        declaration.outputs,
      );

    return resource;
  });

  const BillingMeter = Effect.fn("StripeResources.BillingMeter")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripeBillingMeterPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripeBillingMeterPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripeBillingMeterResourceTypeSchema,
        {
          propsSchema: StripeBillingMeterPropsEntitySchema,
          requestSchema: StripeBillingMeterPropsSchema,
          outputsSchema: StripeBillingMeterOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripeBillingMeterResource =
        createStripeBillingMeterDeclaration(entity, props, declaration.outputs);

      return resource;
    },
  );

  const BillingPortalConfiguration = Effect.fn(
    "StripeResources.BillingPortalConfiguration",
  )(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripeBillingPortalConfigurationPropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripeBillingPortalConfigurationPropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripeBillingPortalConfigurationResourceTypeSchema,
      {
        propsSchema: StripeBillingPortalConfigurationPropsEntitySchema,
        requestSchema: StripeBillingPortalConfigurationPropsSchema,
        outputsSchema: StripeBillingPortalConfigurationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripeBillingPortalConfigurationResource =
      createStripeBillingPortalConfigurationDeclaration(
        entity,
        props,
        declaration.outputs,
      );

    return resource;
  });

  const Charge = Effect.fn("StripeResources.Charge")(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripeChargePropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripeChargePropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripeChargeResourceTypeSchema,
      {
        propsSchema: StripeChargePropsEntitySchema,
        requestSchema: StripeChargePropsSchema,
        outputsSchema: StripeChargeOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripeChargeResource = createStripeChargeDeclaration(
      entity,
      props,
      declaration.outputs,
    );

    return resource;
  });

  const Refund = Effect.fn("StripeResources.Refund")(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripeRefundPropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripeRefundPropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripeRefundResourceTypeSchema,
      {
        propsSchema: StripeRefundPropsEntitySchema,
        requestSchema: StripeRefundPropsSchema,
        outputsSchema: StripeRefundOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripeRefundResource = createStripeRefundDeclaration(
      entity,
      props,
      declaration.outputs,
    );

    return resource;
  });

  const CheckoutSession = Effect.fn("StripeResources.CheckoutSession")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripeCheckoutSessionPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripeCheckoutSessionPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripeCheckoutSessionResourceTypeSchema,
        {
          propsSchema: StripeCheckoutSessionPropsEntitySchema,
          requestSchema: StripeCheckoutSessionPropsSchema,
          outputsSchema: StripeCheckoutSessionOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripeCheckoutSessionResource =
        createStripeCheckoutSessionDeclaration(
          entity,
          props,
          declaration.outputs,
        );

      return resource;
    },
  );

  const ClimateOrder = Effect.fn("StripeResources.ClimateOrder")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripeClimateOrderPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripeClimateOrderPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripeClimateOrderResourceTypeSchema,
        {
          propsSchema: StripeClimateOrderPropsEntitySchema,
          requestSchema: StripeClimateOrderPropsSchema,
          outputsSchema: StripeClimateOrderOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripeClimateOrderResource =
        createStripeClimateOrderDeclaration(entity, props, declaration.outputs);

      return resource;
    },
  );

  const Coupon = Effect.fn("StripeResources.Coupon")(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripeCouponPropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripeCouponPropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripeCouponResourceTypeSchema,
      {
        propsSchema: StripeCouponPropsEntitySchema,
        requestSchema: StripeCouponPropsSchema,
        outputsSchema: StripeCouponOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripeCouponResource = createStripeCouponDeclaration(
      entity,
      props,
      declaration.outputs,
    );

    return resource;
  });

  const CreditNote = Effect.fn("StripeResources.CreditNote")(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripeCreditNotePropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripeCreditNotePropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripeCreditNoteResourceTypeSchema,
      {
        propsSchema: StripeCreditNotePropsEntitySchema,
        requestSchema: StripeCreditNotePropsSchema,
        outputsSchema: StripeCreditNoteOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripeCreditNoteResource =
      createStripeCreditNoteDeclaration(entity, props, declaration.outputs);

    return resource;
  });

  const Customer = Effect.fn("StripeResources.Customer")(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripeCustomerPropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripeCustomerPropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripeCustomerResourceTypeSchema,
      {
        propsSchema: StripeCustomerPropsEntitySchema,
        requestSchema: StripeCustomerPropsSchema,
        outputsSchema: StripeCustomerOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripeCustomerResource = createStripeCustomerDeclaration(
      entity,
      props,
      declaration.outputs,
    );

    return resource;
  });

  const Subscription = Effect.fn("StripeResources.Subscription")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripeSubscriptionPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripeSubscriptionPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripeSubscriptionResourceTypeSchema,
        {
          propsSchema: StripeSubscriptionPropsEntitySchema,
          requestSchema: StripeSubscriptionPropsSchema,
          outputsSchema: StripeSubscriptionOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripeSubscriptionResource =
        createStripeSubscriptionDeclaration(entity, props, declaration.outputs);

      return resource;
    },
  );

  const TaxId = Effect.fn("StripeResources.TaxId")(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripeTaxIdPropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripeTaxIdPropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripeTaxIdResourceTypeSchema,
      {
        propsSchema: StripeTaxIdPropsEntitySchema,
        requestSchema: StripeTaxIdPropsSchema,
        outputsSchema: StripeTaxIdOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripeTaxIdResource = createStripeTaxIdDeclaration(
      entity,
      props,
      declaration.outputs,
    );

    return resource;
  });

  const EntitlementsFeature = Effect.fn("StripeResources.EntitlementsFeature")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripeEntitlementsFeaturePropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripeEntitlementsFeaturePropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripeEntitlementsFeatureResourceTypeSchema,
        {
          propsSchema: StripeEntitlementsFeaturePropsEntitySchema,
          requestSchema: StripeEntitlementsFeaturePropsSchema,
          outputsSchema: StripeEntitlementsFeatureOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripeEntitlementsFeatureResource =
        createStripeEntitlementsFeatureDeclaration(
          entity,
          props,
          declaration.outputs,
        );

      return resource;
    },
  );

  const FileLink = Effect.fn("StripeResources.FileLink")(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripeFileLinkPropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripeFileLinkPropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripeFileLinkResourceTypeSchema,
      {
        propsSchema: StripeFileLinkPropsEntitySchema,
        requestSchema: StripeFileLinkPropsSchema,
        outputsSchema: StripeFileLinkOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripeFileLinkResource = createStripeFileLinkDeclaration(
      entity,
      props,
      declaration.outputs,
    );

    return resource;
  });

  const FinancialConnectionsSession = Effect.fn(
    "StripeResources.FinancialConnectionsSession",
  )(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripeFinancialConnectionsSessionPropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripeFinancialConnectionsSessionPropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripeFinancialConnectionsSessionResourceTypeSchema,
      {
        propsSchema: StripeFinancialConnectionsSessionPropsEntitySchema,
        requestSchema: StripeFinancialConnectionsSessionPropsSchema,
        outputsSchema: StripeFinancialConnectionsSessionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripeFinancialConnectionsSessionResource =
      createStripeFinancialConnectionsSessionDeclaration(
        entity,
        props,
        declaration.outputs,
      );

    return resource;
  });

  const ForwardingRequest = Effect.fn("StripeResources.ForwardingRequest")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripeForwardingRequestPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripeForwardingRequestPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripeForwardingRequestResourceTypeSchema,
        {
          propsSchema: StripeForwardingRequestPropsEntitySchema,
          requestSchema: StripeForwardingRequestPropsSchema,
          outputsSchema: StripeForwardingRequestOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripeForwardingRequestResource =
        createStripeForwardingRequestDeclaration(
          entity,
          props,
          declaration.outputs,
        );

      return resource;
    },
  );

  const IdentityVerificationSession = Effect.fn(
    "StripeResources.IdentityVerificationSession",
  )(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripeIdentityVerificationSessionPropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripeIdentityVerificationSessionPropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripeIdentityVerificationSessionResourceTypeSchema,
      {
        propsSchema: StripeIdentityVerificationSessionPropsEntitySchema,
        requestSchema: StripeIdentityVerificationSessionPropsSchema,
        outputsSchema: StripeIdentityVerificationSessionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripeIdentityVerificationSessionResource =
      createStripeIdentityVerificationSessionDeclaration(
        entity,
        props,
        declaration.outputs,
      );

    return resource;
  });

  const Invoiceitem = Effect.fn("StripeResources.Invoiceitem")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripeInvoiceitemPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripeInvoiceitemPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripeInvoiceitemResourceTypeSchema,
        {
          propsSchema: StripeInvoiceitemPropsEntitySchema,
          requestSchema: StripeInvoiceitemPropsSchema,
          outputsSchema: StripeInvoiceitemOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripeInvoiceitemResource =
        createStripeInvoiceitemDeclaration(entity, props, declaration.outputs);

      return resource;
    },
  );

  const Invoice = Effect.fn("StripeResources.Invoice")(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripeInvoicePropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripeInvoicePropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripeInvoiceResourceTypeSchema,
      {
        propsSchema: StripeInvoicePropsEntitySchema,
        requestSchema: StripeInvoicePropsSchema,
        outputsSchema: StripeInvoiceOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripeInvoiceResource = createStripeInvoiceDeclaration(
      entity,
      props,
      declaration.outputs,
    );

    return resource;
  });

  const IssuingCardholder = Effect.fn("StripeResources.IssuingCardholder")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripeIssuingCardholderPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripeIssuingCardholderPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripeIssuingCardholderResourceTypeSchema,
        {
          propsSchema: StripeIssuingCardholderPropsEntitySchema,
          requestSchema: StripeIssuingCardholderPropsSchema,
          outputsSchema: StripeIssuingCardholderOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripeIssuingCardholderResource =
        createStripeIssuingCardholderDeclaration(
          entity,
          props,
          declaration.outputs,
        );

      return resource;
    },
  );

  const IssuingCard = Effect.fn("StripeResources.IssuingCard")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripeIssuingCardPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripeIssuingCardPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripeIssuingCardResourceTypeSchema,
        {
          propsSchema: StripeIssuingCardPropsEntitySchema,
          requestSchema: StripeIssuingCardPropsSchema,
          outputsSchema: StripeIssuingCardOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripeIssuingCardResource =
        createStripeIssuingCardDeclaration(entity, props, declaration.outputs);

      return resource;
    },
  );

  const IssuingDispute = Effect.fn("StripeResources.IssuingDispute")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripeIssuingDisputePropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripeIssuingDisputePropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripeIssuingDisputeResourceTypeSchema,
        {
          propsSchema: StripeIssuingDisputePropsEntitySchema,
          requestSchema: StripeIssuingDisputePropsSchema,
          outputsSchema: StripeIssuingDisputeOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripeIssuingDisputeResource =
        createStripeIssuingDisputeDeclaration(
          entity,
          props,
          declaration.outputs,
        );

      return resource;
    },
  );

  const IssuingPersonalizationDesign = Effect.fn(
    "StripeResources.IssuingPersonalizationDesign",
  )(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripeIssuingPersonalizationDesignPropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripeIssuingPersonalizationDesignPropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripeIssuingPersonalizationDesignResourceTypeSchema,
      {
        propsSchema: StripeIssuingPersonalizationDesignPropsEntitySchema,
        requestSchema: StripeIssuingPersonalizationDesignPropsSchema,
        outputsSchema: StripeIssuingPersonalizationDesignOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripeIssuingPersonalizationDesignResource =
      createStripeIssuingPersonalizationDesignDeclaration(
        entity,
        props,
        declaration.outputs,
      );

    return resource;
  });

  const PaymentIntent = Effect.fn("StripeResources.PaymentIntent")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripePaymentIntentPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripePaymentIntentPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripePaymentIntentResourceTypeSchema,
        {
          propsSchema: StripePaymentIntentPropsEntitySchema,
          requestSchema: StripePaymentIntentPropsSchema,
          outputsSchema: StripePaymentIntentOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripePaymentIntentResource =
        createStripePaymentIntentDeclaration(
          entity,
          props,
          declaration.outputs,
        );

      return resource;
    },
  );

  const PaymentLink = Effect.fn("StripeResources.PaymentLink")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripePaymentLinkPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripePaymentLinkPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripePaymentLinkResourceTypeSchema,
        {
          propsSchema: StripePaymentLinkPropsEntitySchema,
          requestSchema: StripePaymentLinkPropsSchema,
          outputsSchema: StripePaymentLinkOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripePaymentLinkResource =
        createStripePaymentLinkDeclaration(entity, props, declaration.outputs);

      return resource;
    },
  );

  const PaymentMethodConfiguration = Effect.fn(
    "StripeResources.PaymentMethodConfiguration",
  )(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripePaymentMethodConfigurationPropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripePaymentMethodConfigurationPropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripePaymentMethodConfigurationResourceTypeSchema,
      {
        propsSchema: StripePaymentMethodConfigurationPropsEntitySchema,
        requestSchema: StripePaymentMethodConfigurationPropsSchema,
        outputsSchema: StripePaymentMethodConfigurationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripePaymentMethodConfigurationResource =
      createStripePaymentMethodConfigurationDeclaration(
        entity,
        props,
        declaration.outputs,
      );

    return resource;
  });

  const PaymentMethodDomain = Effect.fn("StripeResources.PaymentMethodDomain")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripePaymentMethodDomainPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripePaymentMethodDomainPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripePaymentMethodDomainResourceTypeSchema,
        {
          propsSchema: StripePaymentMethodDomainPropsEntitySchema,
          requestSchema: StripePaymentMethodDomainPropsSchema,
          outputsSchema: StripePaymentMethodDomainOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripePaymentMethodDomainResource =
        createStripePaymentMethodDomainDeclaration(
          entity,
          props,
          declaration.outputs,
        );

      return resource;
    },
  );

  const PaymentMethod = Effect.fn("StripeResources.PaymentMethod")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripePaymentMethodPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripePaymentMethodPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripePaymentMethodResourceTypeSchema,
        {
          propsSchema: StripePaymentMethodPropsEntitySchema,
          requestSchema: StripePaymentMethodPropsSchema,
          outputsSchema: StripePaymentMethodOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripePaymentMethodResource =
        createStripePaymentMethodDeclaration(
          entity,
          props,
          declaration.outputs,
        );

      return resource;
    },
  );

  const Payout = Effect.fn("StripeResources.Payout")(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripePayoutPropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripePayoutPropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripePayoutResourceTypeSchema,
      {
        propsSchema: StripePayoutPropsEntitySchema,
        requestSchema: StripePayoutPropsSchema,
        outputsSchema: StripePayoutOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripePayoutResource = createStripePayoutDeclaration(
      entity,
      props,
      declaration.outputs,
    );

    return resource;
  });

  const Plan = Effect.fn("StripeResources.Plan")(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripePlanPropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripePlanPropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripePlanResourceTypeSchema,
      {
        propsSchema: StripePlanPropsEntitySchema,
        requestSchema: StripePlanPropsSchema,
        outputsSchema: StripePlanOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripePlanResource = createStripePlanDeclaration(
      entity,
      props,
      declaration.outputs,
    );

    return resource;
  });

  const Price = Effect.fn("StripeResources.Price")(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripePricePropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripePricePropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripePriceResourceTypeSchema,
      {
        propsSchema: StripePricePropsEntitySchema,
        requestSchema: StripePricePropsSchema,
        outputsSchema: StripePriceOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripePriceResource = createStripePriceDeclaration(
      entity,
      props,
      declaration.outputs,
    );

    return resource;
  });

  const ProductCatalogTrialOffer = Effect.fn(
    "StripeResources.ProductCatalogTrialOffer",
  )(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripeProductCatalogTrialOfferPropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripeProductCatalogTrialOfferPropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripeProductCatalogTrialOfferResourceTypeSchema,
      {
        propsSchema: StripeProductCatalogTrialOfferPropsEntitySchema,
        requestSchema: StripeProductCatalogTrialOfferPropsSchema,
        outputsSchema: StripeProductCatalogTrialOfferOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripeProductCatalogTrialOfferResource =
      createStripeProductCatalogTrialOfferDeclaration(
        entity,
        props,
        declaration.outputs,
      );

    return resource;
  });

  const Product = Effect.fn("StripeResources.Product")(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripeProductPropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripeProductPropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripeProductResourceTypeSchema,
      {
        propsSchema: StripeProductPropsEntitySchema,
        requestSchema: StripeProductPropsSchema,
        outputsSchema: StripeProductOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripeProductResource = createStripeProductDeclaration(
      entity,
      props,
      declaration.outputs,
    );

    return resource;
  });

  const PromotionCode = Effect.fn("StripeResources.PromotionCode")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripePromotionCodePropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripePromotionCodePropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripePromotionCodeResourceTypeSchema,
        {
          propsSchema: StripePromotionCodePropsEntitySchema,
          requestSchema: StripePromotionCodePropsSchema,
          outputsSchema: StripePromotionCodeOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripePromotionCodeResource =
        createStripePromotionCodeDeclaration(
          entity,
          props,
          declaration.outputs,
        );

      return resource;
    },
  );

  const Quote = Effect.fn("StripeResources.Quote")(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripeQuotePropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripeQuotePropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripeQuoteResourceTypeSchema,
      {
        propsSchema: StripeQuotePropsEntitySchema,
        requestSchema: StripeQuotePropsSchema,
        outputsSchema: StripeQuoteOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripeQuoteResource = createStripeQuoteDeclaration(
      entity,
      props,
      declaration.outputs,
    );

    return resource;
  });

  const RadarValueListItem = Effect.fn("StripeResources.RadarValueListItem")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripeRadarValueListItemPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripeRadarValueListItemPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripeRadarValueListItemResourceTypeSchema,
        {
          propsSchema: StripeRadarValueListItemPropsEntitySchema,
          requestSchema: StripeRadarValueListItemPropsSchema,
          outputsSchema: StripeRadarValueListItemOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripeRadarValueListItemResource =
        createStripeRadarValueListItemDeclaration(
          entity,
          props,
          declaration.outputs,
        );

      return resource;
    },
  );

  const RadarValueList = Effect.fn("StripeResources.RadarValueList")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripeRadarValueListPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripeRadarValueListPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripeRadarValueListResourceTypeSchema,
        {
          propsSchema: StripeRadarValueListPropsEntitySchema,
          requestSchema: StripeRadarValueListPropsSchema,
          outputsSchema: StripeRadarValueListOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripeRadarValueListResource =
        createStripeRadarValueListDeclaration(
          entity,
          props,
          declaration.outputs,
        );

      return resource;
    },
  );

  const ReportingReportRun = Effect.fn("StripeResources.ReportingReportRun")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripeReportingReportRunPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripeReportingReportRunPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripeReportingReportRunResourceTypeSchema,
        {
          propsSchema: StripeReportingReportRunPropsEntitySchema,
          requestSchema: StripeReportingReportRunPropsSchema,
          outputsSchema: StripeReportingReportRunOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripeReportingReportRunResource =
        createStripeReportingReportRunDeclaration(
          entity,
          props,
          declaration.outputs,
        );

      return resource;
    },
  );

  const SetupIntent = Effect.fn("StripeResources.SetupIntent")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripeSetupIntentPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripeSetupIntentPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripeSetupIntentResourceTypeSchema,
        {
          propsSchema: StripeSetupIntentPropsEntitySchema,
          requestSchema: StripeSetupIntentPropsSchema,
          outputsSchema: StripeSetupIntentOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripeSetupIntentResource =
        createStripeSetupIntentDeclaration(entity, props, declaration.outputs);

      return resource;
    },
  );

  const ShippingRate = Effect.fn("StripeResources.ShippingRate")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripeShippingRatePropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripeShippingRatePropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripeShippingRateResourceTypeSchema,
        {
          propsSchema: StripeShippingRatePropsEntitySchema,
          requestSchema: StripeShippingRatePropsSchema,
          outputsSchema: StripeShippingRateOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripeShippingRateResource =
        createStripeShippingRateDeclaration(entity, props, declaration.outputs);

      return resource;
    },
  );

  const Source = Effect.fn("StripeResources.Source")(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripeSourcePropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripeSourcePropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripeSourceResourceTypeSchema,
      {
        propsSchema: StripeSourcePropsEntitySchema,
        requestSchema: StripeSourcePropsSchema,
        outputsSchema: StripeSourceOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripeSourceResource = createStripeSourceDeclaration(
      entity,
      props,
      declaration.outputs,
    );

    return resource;
  });

  const SubscriptionItem = Effect.fn("StripeResources.SubscriptionItem")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripeSubscriptionItemPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripeSubscriptionItemPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripeSubscriptionItemResourceTypeSchema,
        {
          propsSchema: StripeSubscriptionItemPropsEntitySchema,
          requestSchema: StripeSubscriptionItemPropsSchema,
          outputsSchema: StripeSubscriptionItemOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripeSubscriptionItemResource =
        createStripeSubscriptionItemDeclaration(
          entity,
          props,
          declaration.outputs,
        );

      return resource;
    },
  );

  const SubscriptionSchedule = Effect.fn(
    "StripeResources.SubscriptionSchedule",
  )(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripeSubscriptionSchedulePropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripeSubscriptionSchedulePropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripeSubscriptionScheduleResourceTypeSchema,
      {
        propsSchema: StripeSubscriptionSchedulePropsEntitySchema,
        requestSchema: StripeSubscriptionSchedulePropsSchema,
        outputsSchema: StripeSubscriptionScheduleOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripeSubscriptionScheduleResource =
      createStripeSubscriptionScheduleDeclaration(
        entity,
        props,
        declaration.outputs,
      );

    return resource;
  });

  const TaxLocation = Effect.fn("StripeResources.TaxLocation")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripeTaxLocationPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripeTaxLocationPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripeTaxLocationResourceTypeSchema,
        {
          propsSchema: StripeTaxLocationPropsEntitySchema,
          requestSchema: StripeTaxLocationPropsSchema,
          outputsSchema: StripeTaxLocationOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripeTaxLocationResource =
        createStripeTaxLocationDeclaration(entity, props, declaration.outputs);

      return resource;
    },
  );

  const TaxRegistration = Effect.fn("StripeResources.TaxRegistration")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripeTaxRegistrationPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripeTaxRegistrationPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripeTaxRegistrationResourceTypeSchema,
        {
          propsSchema: StripeTaxRegistrationPropsEntitySchema,
          requestSchema: StripeTaxRegistrationPropsSchema,
          outputsSchema: StripeTaxRegistrationOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripeTaxRegistrationResource =
        createStripeTaxRegistrationDeclaration(
          entity,
          props,
          declaration.outputs,
        );

      return resource;
    },
  );

  const TaxRate = Effect.fn("StripeResources.TaxRate")(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripeTaxRatePropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripeTaxRatePropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripeTaxRateResourceTypeSchema,
      {
        propsSchema: StripeTaxRatePropsEntitySchema,
        requestSchema: StripeTaxRatePropsSchema,
        outputsSchema: StripeTaxRateOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripeTaxRateResource = createStripeTaxRateDeclaration(
      entity,
      props,
      declaration.outputs,
    );

    return resource;
  });

  const TerminalConfiguration = Effect.fn(
    "StripeResources.TerminalConfiguration",
  )(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripeTerminalConfigurationPropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripeTerminalConfigurationPropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripeTerminalConfigurationResourceTypeSchema,
      {
        propsSchema: StripeTerminalConfigurationPropsEntitySchema,
        requestSchema: StripeTerminalConfigurationPropsSchema,
        outputsSchema: StripeTerminalConfigurationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripeTerminalConfigurationResource =
      createStripeTerminalConfigurationDeclaration(
        entity,
        props,
        declaration.outputs,
      );

    return resource;
  });

  const TerminalDeployPlan = Effect.fn("StripeResources.TerminalDeployPlan")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripeTerminalDeployPlanPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripeTerminalDeployPlanPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripeTerminalDeployPlanResourceTypeSchema,
        {
          propsSchema: StripeTerminalDeployPlanPropsEntitySchema,
          requestSchema: StripeTerminalDeployPlanPropsSchema,
          outputsSchema: StripeTerminalDeployPlanOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripeTerminalDeployPlanResource =
        createStripeTerminalDeployPlanDeclaration(
          entity,
          props,
          declaration.outputs,
        );

      return resource;
    },
  );

  const TerminalDeviceAssetVersion = Effect.fn(
    "StripeResources.TerminalDeviceAssetVersion",
  )(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripeTerminalDeviceAssetVersionPropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripeTerminalDeviceAssetVersionPropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripeTerminalDeviceAssetVersionResourceTypeSchema,
      {
        propsSchema: StripeTerminalDeviceAssetVersionPropsEntitySchema,
        requestSchema: StripeTerminalDeviceAssetVersionPropsSchema,
        outputsSchema: StripeTerminalDeviceAssetVersionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripeTerminalDeviceAssetVersionResource =
      createStripeTerminalDeviceAssetVersionDeclaration(
        entity,
        props,
        declaration.outputs,
      );

    return resource;
  });

  const TerminalDeviceAsset = Effect.fn("StripeResources.TerminalDeviceAsset")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripeTerminalDeviceAssetPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripeTerminalDeviceAssetPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripeTerminalDeviceAssetResourceTypeSchema,
        {
          propsSchema: StripeTerminalDeviceAssetPropsEntitySchema,
          requestSchema: StripeTerminalDeviceAssetPropsSchema,
          outputsSchema: StripeTerminalDeviceAssetOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripeTerminalDeviceAssetResource =
        createStripeTerminalDeviceAssetDeclaration(
          entity,
          props,
          declaration.outputs,
        );

      return resource;
    },
  );

  const TerminalDeviceDeployGroup = Effect.fn(
    "StripeResources.TerminalDeviceDeployGroup",
  )(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripeTerminalDeviceDeployGroupPropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripeTerminalDeviceDeployGroupPropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripeTerminalDeviceDeployGroupResourceTypeSchema,
      {
        propsSchema: StripeTerminalDeviceDeployGroupPropsEntitySchema,
        requestSchema: StripeTerminalDeviceDeployGroupPropsSchema,
        outputsSchema: StripeTerminalDeviceDeployGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripeTerminalDeviceDeployGroupResource =
      createStripeTerminalDeviceDeployGroupDeclaration(
        entity,
        props,
        declaration.outputs,
      );

    return resource;
  });

  const TerminalLocation = Effect.fn("StripeResources.TerminalLocation")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripeTerminalLocationPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripeTerminalLocationPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripeTerminalLocationResourceTypeSchema,
        {
          propsSchema: StripeTerminalLocationPropsEntitySchema,
          requestSchema: StripeTerminalLocationPropsSchema,
          outputsSchema: StripeTerminalLocationOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripeTerminalLocationResource =
        createStripeTerminalLocationDeclaration(
          entity,
          props,
          declaration.outputs,
        );

      return resource;
    },
  );

  const TerminalReader = Effect.fn("StripeResources.TerminalReader")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripeTerminalReaderPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripeTerminalReaderPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripeTerminalReaderResourceTypeSchema,
        {
          propsSchema: StripeTerminalReaderPropsEntitySchema,
          requestSchema: StripeTerminalReaderPropsSchema,
          outputsSchema: StripeTerminalReaderOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripeTerminalReaderResource =
        createStripeTerminalReaderDeclaration(
          entity,
          props,
          declaration.outputs,
        );

      return resource;
    },
  );

  const TestHelpersTestClock = Effect.fn(
    "StripeResources.TestHelpersTestClock",
  )(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripeTestHelpersTestClockPropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripeTestHelpersTestClockPropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripeTestHelpersTestClockResourceTypeSchema,
      {
        propsSchema: StripeTestHelpersTestClockPropsEntitySchema,
        requestSchema: StripeTestHelpersTestClockPropsSchema,
        outputsSchema: StripeTestHelpersTestClockOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripeTestHelpersTestClockResource =
      createStripeTestHelpersTestClockDeclaration(
        entity,
        props,
        declaration.outputs,
      );

    return resource;
  });

  const ThreeDSecureAuthentication = Effect.fn(
    "StripeResources.ThreeDSecureAuthentication",
  )(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripeThreeDSecureAuthenticationPropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripeThreeDSecureAuthenticationPropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripeThreeDSecureAuthenticationResourceTypeSchema,
      {
        propsSchema: StripeThreeDSecureAuthenticationPropsEntitySchema,
        requestSchema: StripeThreeDSecureAuthenticationPropsSchema,
        outputsSchema: StripeThreeDSecureAuthenticationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripeThreeDSecureAuthenticationResource =
      createStripeThreeDSecureAuthenticationDeclaration(
        entity,
        props,
        declaration.outputs,
      );

    return resource;
  });

  const Token = Effect.fn("StripeResources.Token")(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripeTokenPropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripeTokenPropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripeTokenResourceTypeSchema,
      {
        propsSchema: StripeTokenPropsEntitySchema,
        requestSchema: StripeTokenPropsSchema,
        outputsSchema: StripeTokenOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripeTokenResource = createStripeTokenDeclaration(
      entity,
      props,
      declaration.outputs,
    );

    return resource;
  });

  const Topup = Effect.fn("StripeResources.Topup")(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripeTopupPropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripeTopupPropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripeTopupResourceTypeSchema,
      {
        propsSchema: StripeTopupPropsEntitySchema,
        requestSchema: StripeTopupPropsSchema,
        outputsSchema: StripeTopupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripeTopupResource = createStripeTopupDeclaration(
      entity,
      props,
      declaration.outputs,
    );

    return resource;
  });

  const Transfer = Effect.fn("StripeResources.Transfer")(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripeTransferPropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripeTransferPropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripeTransferResourceTypeSchema,
      {
        propsSchema: StripeTransferPropsEntitySchema,
        requestSchema: StripeTransferPropsSchema,
        outputsSchema: StripeTransferOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripeTransferResource = createStripeTransferDeclaration(
      entity,
      props,
      declaration.outputs,
    );

    return resource;
  });

  const TreasuryCreditReversal = Effect.fn(
    "StripeResources.TreasuryCreditReversal",
  )(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripeTreasuryCreditReversalPropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripeTreasuryCreditReversalPropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripeTreasuryCreditReversalResourceTypeSchema,
      {
        propsSchema: StripeTreasuryCreditReversalPropsEntitySchema,
        requestSchema: StripeTreasuryCreditReversalPropsSchema,
        outputsSchema: StripeTreasuryCreditReversalOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripeTreasuryCreditReversalResource =
      createStripeTreasuryCreditReversalDeclaration(
        entity,
        props,
        declaration.outputs,
      );

    return resource;
  });

  const TreasuryDebitReversal = Effect.fn(
    "StripeResources.TreasuryDebitReversal",
  )(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripeTreasuryDebitReversalPropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripeTreasuryDebitReversalPropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripeTreasuryDebitReversalResourceTypeSchema,
      {
        propsSchema: StripeTreasuryDebitReversalPropsEntitySchema,
        requestSchema: StripeTreasuryDebitReversalPropsSchema,
        outputsSchema: StripeTreasuryDebitReversalOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripeTreasuryDebitReversalResource =
      createStripeTreasuryDebitReversalDeclaration(
        entity,
        props,
        declaration.outputs,
      );

    return resource;
  });

  const TreasuryFinancialAccount = Effect.fn(
    "StripeResources.TreasuryFinancialAccount",
  )(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripeTreasuryFinancialAccountPropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripeTreasuryFinancialAccountPropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripeTreasuryFinancialAccountResourceTypeSchema,
      {
        propsSchema: StripeTreasuryFinancialAccountPropsEntitySchema,
        requestSchema: StripeTreasuryFinancialAccountPropsSchema,
        outputsSchema: StripeTreasuryFinancialAccountOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripeTreasuryFinancialAccountResource =
      createStripeTreasuryFinancialAccountDeclaration(
        entity,
        props,
        declaration.outputs,
      );

    return resource;
  });

  const TreasuryInboundTransfer = Effect.fn(
    "StripeResources.TreasuryInboundTransfer",
  )(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripeTreasuryInboundTransferPropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripeTreasuryInboundTransferPropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripeTreasuryInboundTransferResourceTypeSchema,
      {
        propsSchema: StripeTreasuryInboundTransferPropsEntitySchema,
        requestSchema: StripeTreasuryInboundTransferPropsSchema,
        outputsSchema: StripeTreasuryInboundTransferOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripeTreasuryInboundTransferResource =
      createStripeTreasuryInboundTransferDeclaration(
        entity,
        props,
        declaration.outputs,
      );

    return resource;
  });

  const TreasuryOutboundPayment = Effect.fn(
    "StripeResources.TreasuryOutboundPayment",
  )(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripeTreasuryOutboundPaymentPropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripeTreasuryOutboundPaymentPropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripeTreasuryOutboundPaymentResourceTypeSchema,
      {
        propsSchema: StripeTreasuryOutboundPaymentPropsEntitySchema,
        requestSchema: StripeTreasuryOutboundPaymentPropsSchema,
        outputsSchema: StripeTreasuryOutboundPaymentOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripeTreasuryOutboundPaymentResource =
      createStripeTreasuryOutboundPaymentDeclaration(
        entity,
        props,
        declaration.outputs,
      );

    return resource;
  });

  const TreasuryOutboundTransfer = Effect.fn(
    "StripeResources.TreasuryOutboundTransfer",
  )(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripeTreasuryOutboundTransferPropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripeTreasuryOutboundTransferPropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripeTreasuryOutboundTransferResourceTypeSchema,
      {
        propsSchema: StripeTreasuryOutboundTransferPropsEntitySchema,
        requestSchema: StripeTreasuryOutboundTransferPropsSchema,
        outputsSchema: StripeTreasuryOutboundTransferOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripeTreasuryOutboundTransferResource =
      createStripeTreasuryOutboundTransferDeclaration(
        entity,
        props,
        declaration.outputs,
      );

    return resource;
  });

  const WebhookEndpoint = Effect.fn("StripeResources.WebhookEndpoint")(
    function* (
      input: {
        readonly logicalId: string;
        readonly lifecycle?: ResourceLifecycleOptions;
        readonly props: StripeWebhookEndpointDeclarationPropsEntity["endpoint"];
      } & Omit<StripeWebhookEndpointDeclarationPropsEntity, "endpoint">,
    ) {
      const props = yield* Schema.decodeUnknownEffect(
        Schema.toType(StripeWebhookEndpointDeclarationPropsEntitySchema),
      )(
        Record.filter(
          {
            endpoint: input.props,
            rotationKey: input.rotationKey,
          },
          Predicate.isNotUndefined,
        ),
      );

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripeWebhookEndpointResourceTypeSchema,
        {
          propsSchema: StripeWebhookEndpointDeclarationPropsEntitySchema,
          requestSchema: StripeWebhookEndpointDeclarationPropsSchema,
          outputsSchema: StripeWebhookEndpointOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripeWebhookEndpointResource =
        createStripeWebhookEndpointDeclaration(
          entity,
          props,
          declaration.outputs,
        );

      return resource;
    },
  );

  const ProductCatalogImport = Effect.fn(
    "StripeResources.ProductCatalogImport",
  )(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripeProductCatalogImportPropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripeProductCatalogImportPropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripeProductCatalogImportResourceTypeSchema,
      {
        propsSchema: StripeProductCatalogImportPropsEntitySchema,
        requestSchema: StripeProductCatalogImportPropsSchema,
        outputsSchema: StripeProductCatalogImportOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripeProductCatalogImportResource =
      createStripeProductCatalogImportDeclaration(
        entity,
        props,
        declaration.outputs,
      );

    return resource;
  });

  const AccountToken = Effect.fn("StripeResources.AccountToken")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripeAccountTokenPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripeAccountTokenPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripeAccountTokenResourceTypeSchema,
        {
          propsSchema: StripeAccountTokenPropsEntitySchema,
          requestSchema: StripeAccountTokenPropsSchema,
          outputsSchema: StripeAccountTokenOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripeAccountTokenResource =
        createStripeAccountTokenDeclaration(entity, props, declaration.outputs);

      return resource;
    },
  );

  const Account = Effect.fn("StripeResources.Account")(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripeAccountPropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripeAccountPropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripeAccountResourceTypeSchema,
      {
        propsSchema: StripeAccountPropsEntitySchema,
        requestSchema: StripeAccountPropsSchema,
        outputsSchema: StripeAccountOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripeAccountResource = createStripeAccountDeclaration(
      entity,
      props,
      declaration.outputs,
    );

    return resource;
  });

  const ClaimableSandbox = Effect.fn("StripeResources.ClaimableSandbox")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripeClaimableSandboxPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripeClaimableSandboxPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripeClaimableSandboxResourceTypeSchema,
        {
          propsSchema: StripeClaimableSandboxPropsEntitySchema,
          requestSchema: StripeClaimableSandboxPropsSchema,
          outputsSchema: StripeClaimableSandboxOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripeClaimableSandboxResource =
        createStripeClaimableSandboxDeclaration(
          entity,
          props,
          declaration.outputs,
        );

      return resource;
    },
  );

  const EventDestination = Effect.fn("StripeResources.EventDestination")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripeEventDestinationPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripeEventDestinationPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripeEventDestinationResourceTypeSchema,
        {
          propsSchema: StripeEventDestinationPropsEntitySchema,
          requestSchema: StripeEventDestinationPropsSchema,
          outputsSchema: StripeEventDestinationOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripeEventDestinationResource =
        createStripeEventDestinationDeclaration(
          entity,
          props,
          declaration.outputs,
        );

      return resource;
    },
  );

  const GBBankAccount = Effect.fn("StripeResources.GBBankAccount")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripeGBBankAccountPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripeGBBankAccountPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripeGBBankAccountResourceTypeSchema,
        {
          propsSchema: StripeGBBankAccountPropsEntitySchema,
          requestSchema: StripeGBBankAccountPropsSchema,
          outputsSchema: StripeGBBankAccountOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripeGBBankAccountResource =
        createStripeGBBankAccountDeclaration(
          entity,
          props,
          declaration.outputs,
        );

      return resource;
    },
  );

  const USBankAccount = Effect.fn("StripeResources.USBankAccount")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripeUSBankAccountPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripeUSBankAccountPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripeUSBankAccountResourceTypeSchema,
        {
          propsSchema: StripeUSBankAccountPropsEntitySchema,
          requestSchema: StripeUSBankAccountPropsSchema,
          outputsSchema: StripeUSBankAccountOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripeUSBankAccountResource =
        createStripeUSBankAccountDeclaration(
          entity,
          props,
          declaration.outputs,
        );

      return resource;
    },
  );

  const FinancialAddress = Effect.fn("StripeResources.FinancialAddress")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripeFinancialAddressPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripeFinancialAddressPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripeFinancialAddressResourceTypeSchema,
        {
          propsSchema: StripeFinancialAddressPropsEntitySchema,
          requestSchema: StripeFinancialAddressPropsSchema,
          outputsSchema: StripeFinancialAddressOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripeFinancialAddressResource =
        createStripeFinancialAddressDeclaration(
          entity,
          props,
          declaration.outputs,
        );

      return resource;
    },
  );

  const InboundTransfer = Effect.fn("StripeResources.InboundTransfer")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripeInboundTransferPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripeInboundTransferPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripeInboundTransferResourceTypeSchema,
        {
          propsSchema: StripeInboundTransferPropsEntitySchema,
          requestSchema: StripeInboundTransferPropsSchema,
          outputsSchema: StripeInboundTransferOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripeInboundTransferResource =
        createStripeInboundTransferDeclaration(
          entity,
          props,
          declaration.outputs,
        );

      return resource;
    },
  );

  const OutboundPayment = Effect.fn("StripeResources.OutboundPayment")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripeOutboundPaymentPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripeOutboundPaymentPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripeOutboundPaymentResourceTypeSchema,
        {
          propsSchema: StripeOutboundPaymentPropsEntitySchema,
          requestSchema: StripeOutboundPaymentPropsSchema,
          outputsSchema: StripeOutboundPaymentOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripeOutboundPaymentResource =
        createStripeOutboundPaymentDeclaration(
          entity,
          props,
          declaration.outputs,
        );

      return resource;
    },
  );

  const OutboundSetupIntent = Effect.fn("StripeResources.OutboundSetupIntent")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripeOutboundSetupIntentPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripeOutboundSetupIntentPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripeOutboundSetupIntentResourceTypeSchema,
        {
          propsSchema: StripeOutboundSetupIntentPropsEntitySchema,
          requestSchema: StripeOutboundSetupIntentPropsSchema,
          outputsSchema: StripeOutboundSetupIntentOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripeOutboundSetupIntentResource =
        createStripeOutboundSetupIntentDeclaration(
          entity,
          props,
          declaration.outputs,
        );

      return resource;
    },
  );

  const PayoutIntent = Effect.fn("StripeResources.PayoutIntent")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripePayoutIntentPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripePayoutIntentPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripePayoutIntentResourceTypeSchema,
        {
          propsSchema: StripePayoutIntentPropsEntitySchema,
          requestSchema: StripePayoutIntentPropsSchema,
          outputsSchema: StripePayoutIntentOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripePayoutIntentResource =
        createStripePayoutIntentDeclaration(entity, props, declaration.outputs);

      return resource;
    },
  );

  const RecipientVerification = Effect.fn(
    "StripeResources.RecipientVerification",
  )(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripeRecipientVerificationPropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripeRecipientVerificationPropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripeRecipientVerificationResourceTypeSchema,
      {
        propsSchema: StripeRecipientVerificationPropsEntitySchema,
        requestSchema: StripeRecipientVerificationPropsSchema,
        outputsSchema: StripeRecipientVerificationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripeRecipientVerificationResource =
      createStripeRecipientVerificationDeclaration(
        entity,
        props,
        declaration.outputs,
      );

    return resource;
  });

  const AccountActivity = Effect.fn("StripeResources.AccountActivity")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripeAccountActivityPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripeAccountActivityPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripeAccountActivityResourceTypeSchema,
        {
          propsSchema: StripeAccountActivityPropsEntitySchema,
          requestSchema: StripeAccountActivityPropsSchema,
          outputsSchema: StripeAccountActivityOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripeAccountActivityResource =
        createStripeAccountActivityDeclaration(
          entity,
          props,
          declaration.outputs,
        );

      return resource;
    },
  );

  const AccountEvaluation = Effect.fn("StripeResources.AccountEvaluation")(
    function* (input: {
      readonly logicalId: string;
      readonly lifecycle?: ResourceLifecycleOptions;
      readonly props: StripeAccountEvaluationPropsEntity;
    }) {
      const props = yield* Schema.decodeEffect(
        Schema.toType(StripeAccountEvaluationPropsEntitySchema),
      )(input.props);

      const declaration = yield* graph.resource({ logicalId: input.logicalId });

      const entity = yield* declaration.registerEntity(
        StripeAccountEvaluationResourceTypeSchema,
        {
          propsSchema: StripeAccountEvaluationPropsEntitySchema,
          requestSchema: StripeAccountEvaluationPropsSchema,
          outputsSchema: StripeAccountEvaluationOutputsSchema,
          props,
          lifecycle: input.lifecycle,
        },
      );

      const resource: StripeAccountEvaluationResource =
        createStripeAccountEvaluationDeclaration(
          entity,
          props,
          declaration.outputs,
        );

      return resource;
    },
  );

  const BillingConfigurationExport = Effect.fn(
    "StripeResources.BillingConfigurationExport",
  )(function* (input: {
    readonly logicalId: string;
    readonly lifecycle?: ResourceLifecycleOptions;
    readonly props: StripeBillingConfigurationExportPropsEntity;
  }) {
    const props = yield* Schema.decodeEffect(
      Schema.toType(StripeBillingConfigurationExportPropsEntitySchema),
    )(input.props);

    const declaration = yield* graph.resource({ logicalId: input.logicalId });

    const entity = yield* declaration.registerEntity(
      StripeBillingConfigurationExportResourceTypeSchema,
      {
        propsSchema: StripeBillingConfigurationExportPropsEntitySchema,
        requestSchema: StripeBillingConfigurationExportPropsSchema,
        outputsSchema: StripeBillingConfigurationExportOutputsSchema,
        props,
        lifecycle: input.lifecycle,
      },
    );

    const resource: StripeBillingConfigurationExportResource =
      createStripeBillingConfigurationExportDeclaration(
        entity,
        props,
        declaration.outputs,
      );

    return resource;
  });

  return {
    V1Account,
    BankAccount,
    Card,
    ApplePayDomain,
    AppsInstall,
    BillingAlert,
    BillingCreditGrant,
    BillingFeedbackOption,
    BillingMeter,
    BillingPortalConfiguration,
    Charge,
    Refund,
    CheckoutSession,
    ClimateOrder,
    Coupon,
    CreditNote,
    Customer,
    Subscription,
    TaxId,
    EntitlementsFeature,
    FileLink,
    FinancialConnectionsSession,
    ForwardingRequest,
    IdentityVerificationSession,
    Invoiceitem,
    Invoice,
    IssuingCardholder,
    IssuingCard,
    IssuingDispute,
    IssuingPersonalizationDesign,
    PaymentIntent,
    PaymentLink,
    PaymentMethodConfiguration,
    PaymentMethodDomain,
    PaymentMethod,
    Payout,
    Plan,
    Price,
    ProductCatalogTrialOffer,
    Product,
    PromotionCode,
    Quote,
    RadarValueListItem,
    RadarValueList,
    ReportingReportRun,
    SetupIntent,
    ShippingRate,
    Source,
    SubscriptionItem,
    SubscriptionSchedule,
    TaxLocation,
    TaxRegistration,
    TaxRate,
    TerminalConfiguration,
    TerminalDeployPlan,
    TerminalDeviceAssetVersion,
    TerminalDeviceAsset,
    TerminalDeviceDeployGroup,
    TerminalLocation,
    TerminalReader,
    TestHelpersTestClock,
    ThreeDSecureAuthentication,
    Token,
    Topup,
    Transfer,
    TreasuryCreditReversal,
    TreasuryDebitReversal,
    TreasuryFinancialAccount,
    TreasuryInboundTransfer,
    TreasuryOutboundPayment,
    TreasuryOutboundTransfer,
    WebhookEndpoint,
    ProductCatalogImport,
    AccountToken,
    Account,
    ClaimableSandbox,
    EventDestination,
    GBBankAccount,
    USBankAccount,
    FinancialAddress,
    InboundTransfer,
    OutboundPayment,
    OutboundSetupIntent,
    PayoutIntent,
    RecipientVerification,
    AccountActivity,
    AccountEvaluation,
    BillingConfigurationExport,
  };
});
