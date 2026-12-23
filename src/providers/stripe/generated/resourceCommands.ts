import {
  GetV2CoreAccountsIdOperation,
  PostV2CoreAccountsIdOperation,
  PostV2CoreAccountsOperation,
} from "@nomoss/stripe-sdk/accounts";
import {
  DeleteApplePayDomainsDomainOperation,
  GetApplePayDomainsDomainOperation,
  PostApplePayDomainsOperation,
} from "@nomoss/stripe-sdk/applePayDomains";
import {
  GetAppsInstallsIdOperation,
  PostAppsInstallsIdOperation,
  PostAppsInstallsOperation,
} from "@nomoss/stripe-sdk/appsInstalls";
import {
  GetBillingAlertsIdOperation,
  PostBillingAlertsOperation,
} from "@nomoss/stripe-sdk/billingAlerts";
import {
  GetBillingCreditGrantsIdOperation,
  PostBillingCreditGrantsIdOperation,
  PostBillingCreditGrantsOperation,
} from "@nomoss/stripe-sdk/billingCreditGrants";
import {
  GetBillingFeedbackOptionsIdOperation,
  PostBillingFeedbackOptionsIdOperation,
  PostBillingFeedbackOptionsOperation,
} from "@nomoss/stripe-sdk/billingFeedbackOptions";
import {
  GetBillingMetersIdOperation,
  PostBillingMetersIdOperation,
  PostBillingMetersOperation,
} from "@nomoss/stripe-sdk/billingMeters";
import {
  GetBillingPortalConfigurationsConfigurationOperation,
  type PostBillingPortalConfigurationsConfigurationInput,
  PostBillingPortalConfigurationsConfigurationOperation,
  PostBillingPortalConfigurationsOperation,
} from "@nomoss/stripe-sdk/billingPortalConfigurations";
import {
  GetChargesChargeOperation,
  PostChargesChargeOperation,
  PostChargesOperation,
} from "@nomoss/stripe-sdk/charges";
import {
  GetCheckoutSessionsSessionOperation,
  PostCheckoutSessionsOperation,
  PostCheckoutSessionsSessionOperation,
} from "@nomoss/stripe-sdk/checkoutSessions";
import {
  GetClimateOrdersOrderOperation,
  PostClimateOrdersOperation,
  PostClimateOrdersOrderOperation,
} from "@nomoss/stripe-sdk/climateOrders";
import {
  GetV2CommerceProductCatalogImportsIdOperation,
  PostV2CommerceProductCatalogImportsOperation,
} from "@nomoss/stripe-sdk/commerceProductCatalogImports";
import {
  GetV2CoreAccountTokensIdOperation,
  PostV2CoreAccountTokensOperation,
} from "@nomoss/stripe-sdk/coreAccountTokens";
import {
  GetV2CoreClaimableSandboxesIdOperation,
  PostV2CoreClaimableSandboxesOperation,
} from "@nomoss/stripe-sdk/coreClaimableSandboxes";
import {
  DeleteV2CoreEventDestinationsIdOperation,
  GetV2CoreEventDestinationsIdOperation,
  PostV2CoreEventDestinationsIdOperation,
  PostV2CoreEventDestinationsOperation,
} from "@nomoss/stripe-sdk/coreEventDestinations";
import {
  GetV2CoreVaultGbBankAccountsIdOperation,
  PostV2CoreVaultGbBankAccountsOperation,
} from "@nomoss/stripe-sdk/coreVaultGbBankAccounts";
import {
  GetV2CoreVaultUsBankAccountsIdOperation,
  PostV2CoreVaultUsBankAccountsIdOperation,
  PostV2CoreVaultUsBankAccountsOperation,
} from "@nomoss/stripe-sdk/coreVaultUsBankAccounts";
import {
  DeleteCouponsCouponOperation,
  GetCouponsCouponOperation,
  PostCouponsCouponOperation,
  PostCouponsOperation,
} from "@nomoss/stripe-sdk/coupons";
import {
  GetCreditNotesIdOperation,
  PostCreditNotesIdOperation,
  PostCreditNotesOperation,
} from "@nomoss/stripe-sdk/creditNotes";
import {
  DeleteCustomersCustomerOperation,
  GetCustomersCustomerOperation,
  PostCustomersCustomerOperation,
  PostCustomersOperation,
} from "@nomoss/stripe-sdk/customers";
import {
  GetEntitlementsFeaturesIdOperation,
  PostEntitlementsFeaturesIdOperation,
  PostEntitlementsFeaturesOperation,
} from "@nomoss/stripe-sdk/entitlementsFeatures";
import {
  GetFileLinksLinkOperation,
  PostFileLinksLinkOperation,
  PostFileLinksOperation,
} from "@nomoss/stripe-sdk/fileLinks";
import {
  GetFinancialConnectionsSessionsSessionOperation,
  PostFinancialConnectionsSessionsOperation,
} from "@nomoss/stripe-sdk/financialConnectionsSessions";
import {
  GetForwardingRequestsIdOperation,
  PostForwardingRequestsOperation,
} from "@nomoss/stripe-sdk/forwardingRequests";
import {
  GetIdentityVerificationSessionsSessionOperation,
  PostIdentityVerificationSessionsOperation,
  PostIdentityVerificationSessionsSessionOperation,
} from "@nomoss/stripe-sdk/identityVerificationSessions";
import {
  DeleteInvoiceitemsInvoiceitemOperation,
  GetInvoiceitemsInvoiceitemOperation,
  PostInvoiceitemsInvoiceitemOperation,
  PostInvoiceitemsOperation,
} from "@nomoss/stripe-sdk/invoiceitems";
import {
  DeleteInvoicesInvoiceOperation,
  GetInvoicesInvoiceOperation,
  PostInvoicesInvoiceOperation,
  PostInvoicesOperation,
} from "@nomoss/stripe-sdk/invoices";
import {
  GetIssuingCardholdersCardholderOperation,
  PostIssuingCardholdersCardholderOperation,
  PostIssuingCardholdersOperation,
} from "@nomoss/stripe-sdk/issuingCardholders";
import {
  GetIssuingCardsCardOperation,
  PostIssuingCardsCardOperation,
  PostIssuingCardsOperation,
} from "@nomoss/stripe-sdk/issuingCards";
import {
  GetIssuingDisputesDisputeOperation,
  PostIssuingDisputesDisputeOperation,
  PostIssuingDisputesOperation,
} from "@nomoss/stripe-sdk/issuingDisputes";
import {
  GetIssuingPersonalizationDesignsPersonalizationDesignOperation,
  PostIssuingPersonalizationDesignsOperation,
  PostIssuingPersonalizationDesignsPersonalizationDesignOperation,
} from "@nomoss/stripe-sdk/issuingPersonalizationDesigns";
import {
  GetV2MoneyManagementFinancialAddressesIdOperation,
  PostV2MoneyManagementFinancialAddressesOperation,
} from "@nomoss/stripe-sdk/moneyManagementFinancialAddresses";
import {
  GetV2MoneyManagementInboundTransfersIdOperation,
  PostV2MoneyManagementInboundTransfersOperation,
} from "@nomoss/stripe-sdk/moneyManagementInboundTransfers";
import {
  GetV2MoneyManagementOutboundPaymentsIdOperation,
  PostV2MoneyManagementOutboundPaymentsOperation,
} from "@nomoss/stripe-sdk/moneyManagementOutboundPayments";
import {
  GetV2MoneyManagementOutboundSetupIntentsIdOperation,
  PostV2MoneyManagementOutboundSetupIntentsIdOperation,
  PostV2MoneyManagementOutboundSetupIntentsOperation,
} from "@nomoss/stripe-sdk/moneyManagementOutboundSetupIntents";
import {
  GetV2MoneyManagementPayoutIntentsIdOperation,
  PostV2MoneyManagementPayoutIntentsIdOperation,
  PostV2MoneyManagementPayoutIntentsOperation,
} from "@nomoss/stripe-sdk/moneyManagementPayoutIntents";
import {
  GetV2MoneyManagementRecipientVerificationsIdOperation,
  PostV2MoneyManagementRecipientVerificationsOperation,
} from "@nomoss/stripe-sdk/moneyManagementRecipientVerifications";
import {
  GetPaymentIntentsIntentOperation,
  PostPaymentIntentsIntentOperation,
  PostPaymentIntentsOperation,
} from "@nomoss/stripe-sdk/paymentIntents";
import {
  GetPaymentLinksPaymentLinkOperation,
  PostPaymentLinksOperation,
  PostPaymentLinksPaymentLinkOperation,
} from "@nomoss/stripe-sdk/paymentLinks";
import {
  GetPaymentMethodConfigurationsConfigurationOperation,
  PostPaymentMethodConfigurationsConfigurationOperation,
  PostPaymentMethodConfigurationsOperation,
} from "@nomoss/stripe-sdk/paymentMethodConfigurations";
import {
  GetPaymentMethodDomainsPaymentMethodDomainOperation,
  PostPaymentMethodDomainsOperation,
  PostPaymentMethodDomainsPaymentMethodDomainOperation,
} from "@nomoss/stripe-sdk/paymentMethodDomains";
import {
  GetPaymentMethodsPaymentMethodOperation,
  PostPaymentMethodsOperation,
  PostPaymentMethodsPaymentMethodOperation,
} from "@nomoss/stripe-sdk/paymentMethods";
import {
  GetPayoutsPayoutOperation,
  PostPayoutsOperation,
  PostPayoutsPayoutOperation,
} from "@nomoss/stripe-sdk/payouts";
import {
  DeletePlansPlanOperation,
  GetPlansPlanOperation,
  PostPlansOperation,
  PostPlansPlanOperation,
} from "@nomoss/stripe-sdk/plans";
import {
  GetPricesPriceOperation,
  PostPricesOperation,
  type PostPricesPriceInput,
  PostPricesPriceOperation,
} from "@nomoss/stripe-sdk/prices";
import {
  GetProductCatalogTrialOffersIdOperation,
  PostProductCatalogTrialOffersIdOperation,
  PostProductCatalogTrialOffersOperation,
} from "@nomoss/stripe-sdk/productCatalogTrialOffers";
import {
  GetProductsIdOperation,
  type PostProductsIdInput,
  PostProductsIdOperation,
  PostProductsOperation,
} from "@nomoss/stripe-sdk/products";
import {
  GetPromotionCodesPromotionCodeOperation,
  PostPromotionCodesOperation,
  PostPromotionCodesPromotionCodeOperation,
} from "@nomoss/stripe-sdk/promotionCodes";
import {
  GetQuotesQuoteOperation,
  PostQuotesOperation,
  PostQuotesQuoteOperation,
} from "@nomoss/stripe-sdk/quotes";
import {
  DeleteRadarValueListItemsItemOperation,
  GetRadarValueListItemsItemOperation,
  PostRadarValueListItemsOperation,
} from "@nomoss/stripe-sdk/radarValueListItems";
import {
  DeleteRadarValueListsValueListOperation,
  GetRadarValueListsValueListOperation,
  PostRadarValueListsOperation,
  PostRadarValueListsValueListOperation,
} from "@nomoss/stripe-sdk/radarValueLists";
import {
  GetRefundsRefundOperation,
  PostRefundsOperation,
  PostRefundsRefundOperation,
} from "@nomoss/stripe-sdk/refunds";
import {
  GetReportingReportRunsReportRunOperation,
  PostReportingReportRunsOperation,
} from "@nomoss/stripe-sdk/reportingReportRuns";
import {
  GetSetupIntentsIntentOperation,
  PostSetupIntentsIntentOperation,
  PostSetupIntentsOperation,
} from "@nomoss/stripe-sdk/setupIntents";
import {
  GetShippingRatesShippingRateTokenOperation,
  PostShippingRatesOperation,
  PostShippingRatesShippingRateTokenOperation,
} from "@nomoss/stripe-sdk/shippingRates";
import {
  DeleteV2SignalsAccountActivitiesIdOperation,
  GetV2SignalsAccountActivitiesIdOperation,
  PostV2SignalsAccountActivitiesOperation,
} from "@nomoss/stripe-sdk/signalsAccountActivities";
import {
  GetV2SignalsAccountEvaluationsIdOperation,
  PostV2SignalsAccountEvaluationsOperation,
} from "@nomoss/stripe-sdk/signalsAccountEvaluations";
import {
  GetSourcesSourceOperation,
  PostSourcesOperation,
  PostSourcesSourceOperation,
} from "@nomoss/stripe-sdk/sources";
import {
  DeleteSubscriptionItemsItemOperation,
  GetSubscriptionItemsItemOperation,
  PostSubscriptionItemsItemOperation,
  PostSubscriptionItemsOperation,
} from "@nomoss/stripe-sdk/subscriptionItems";
import {
  GetSubscriptionSchedulesScheduleOperation,
  PostSubscriptionSchedulesOperation,
  PostSubscriptionSchedulesScheduleOperation,
} from "@nomoss/stripe-sdk/subscriptionSchedules";
import {
  DeleteSubscriptionsSubscriptionExposedIdOperation,
  GetSubscriptionsSubscriptionExposedIdOperation,
  PostSubscriptionsOperation,
  PostSubscriptionsSubscriptionExposedIdOperation,
} from "@nomoss/stripe-sdk/subscriptions";
import {
  DeleteTaxIdsIdOperation,
  GetTaxIdsIdOperation,
  PostTaxIdsOperation,
} from "@nomoss/stripe-sdk/taxIds";
import {
  GetTaxLocationsLocationOperation,
  PostTaxLocationsOperation,
} from "@nomoss/stripe-sdk/taxLocations";
import {
  GetTaxRatesTaxRateOperation,
  PostTaxRatesOperation,
  PostTaxRatesTaxRateOperation,
} from "@nomoss/stripe-sdk/taxRates";
import {
  GetTaxRegistrationsIdOperation,
  PostTaxRegistrationsIdOperation,
  PostTaxRegistrationsOperation,
} from "@nomoss/stripe-sdk/taxRegistrations";
import {
  DeleteTerminalConfigurationsConfigurationOperation,
  GetTerminalConfigurationsConfigurationOperation,
  PostTerminalConfigurationsConfigurationOperation,
  PostTerminalConfigurationsOperation,
} from "@nomoss/stripe-sdk/terminalConfigurations";
import {
  GetTerminalDeployPlansDeployPlanOperation,
  PostTerminalDeployPlansOperation,
} from "@nomoss/stripe-sdk/terminalDeployPlans";
import {
  GetTerminalDeviceAssetsDeviceAssetOperation,
  PostTerminalDeviceAssetsOperation,
} from "@nomoss/stripe-sdk/terminalDeviceAssets";
import {
  GetTerminalDeviceAssetVersionsDeviceAssetVersionOperation,
  PostTerminalDeviceAssetVersionsDeviceAssetVersionOperation,
  PostTerminalDeviceAssetVersionsOperation,
} from "@nomoss/stripe-sdk/terminalDeviceAssetVersions";
import {
  DeleteTerminalDeviceDeployGroupsDeviceDeployGroupOperation,
  GetTerminalDeviceDeployGroupsDeviceDeployGroupOperation,
  PostTerminalDeviceDeployGroupsDeviceDeployGroupOperation,
  PostTerminalDeviceDeployGroupsOperation,
} from "@nomoss/stripe-sdk/terminalDeviceDeployGroups";
import {
  DeleteTerminalLocationsLocationOperation,
  GetTerminalLocationsLocationOperation,
  PostTerminalLocationsLocationOperation,
  PostTerminalLocationsOperation,
} from "@nomoss/stripe-sdk/terminalLocations";
import {
  DeleteTerminalReadersReaderOperation,
  GetTerminalReadersReaderOperation,
  PostTerminalReadersOperation,
  PostTerminalReadersReaderOperation,
} from "@nomoss/stripe-sdk/terminalReaders";
import {
  DeleteTestHelpersTestClocksTestClockOperation,
  GetTestHelpersTestClocksTestClockOperation,
  PostTestHelpersTestClocksOperation,
  PostTestHelpersTestClocksTestClockAdvanceOperation,
} from "@nomoss/stripe-sdk/testHelpersTestClocks";
import {
  GetThreeDSecureAuthenticationsAuthenticationOperation,
  PostThreeDSecureAuthenticationsOperation,
} from "@nomoss/stripe-sdk/threeDSecureAuthentications";
import {
  GetTokensTokenOperation,
  PostTokensOperation,
} from "@nomoss/stripe-sdk/tokens";
import {
  GetTopupsTopupOperation,
  PostTopupsOperation,
  PostTopupsTopupOperation,
} from "@nomoss/stripe-sdk/topups";
import {
  GetTransfersTransferOperation,
  PostTransfersOperation,
  PostTransfersTransferOperation,
} from "@nomoss/stripe-sdk/transfers";
import {
  GetTreasuryCreditReversalsCreditReversalOperation,
  PostTreasuryCreditReversalsOperation,
} from "@nomoss/stripe-sdk/treasuryCreditReversals";
import {
  GetTreasuryDebitReversalsDebitReversalOperation,
  PostTreasuryDebitReversalsOperation,
} from "@nomoss/stripe-sdk/treasuryDebitReversals";
import {
  GetTreasuryFinancialAccountsFinancialAccountOperation,
  PostTreasuryFinancialAccountsFinancialAccountOperation,
  PostTreasuryFinancialAccountsOperation,
} from "@nomoss/stripe-sdk/treasuryFinancialAccounts";
import {
  GetTreasuryInboundTransfersIdOperation,
  PostTreasuryInboundTransfersOperation,
} from "@nomoss/stripe-sdk/treasuryInboundTransfers";
import {
  GetTreasuryOutboundPaymentsIdOperation,
  PostTreasuryOutboundPaymentsOperation,
} from "@nomoss/stripe-sdk/treasuryOutboundPayments";
import {
  GetTreasuryOutboundTransfersOutboundTransferOperation,
  PostTreasuryOutboundTransfersOperation,
} from "@nomoss/stripe-sdk/treasuryOutboundTransfers";
import {
  DeleteAccountsAccountExternalAccountsIdOperation,
  DeleteAccountsAccountOperation,
  GetAccountsAccountExternalAccountsIdOperation,
  GetAccountsAccountOperation,
  PostAccountsAccountExternalAccountsIdOperation,
  PostAccountsAccountExternalAccountsOperation,
  PostAccountsAccountOperation,
  PostAccountsOperation,
} from "@nomoss/stripe-sdk/v1Accounts";
import {
  DeleteWebhookEndpointsWebhookEndpointOperation,
  GetWebhookEndpointsWebhookEndpointOperation,
  PostWebhookEndpointsOperation,
  PostWebhookEndpointsWebhookEndpointOperation,
} from "@nomoss/stripe-sdk/webhookEndpoints";
import { Layer } from "effect";
import { jsonFileResourcePolicyRegistration } from "nomoss/providers/file";
import {
  stripeResourcePoliciesLayer,
  stripeResourcePolicyDefinition,
} from "../management/resourcePolicy.js";
import {
  bindStripeAccountReadInput,
  projectStripeAccountOutputs,
} from "./resourceBindings/Account.js";
import {
  bindStripeAccountActivityReadInput,
  projectStripeAccountActivityOutputs,
} from "./resourceBindings/AccountActivity.js";
import {
  bindStripeAccountEvaluationReadInput,
  projectStripeAccountEvaluationOutputs,
} from "./resourceBindings/AccountEvaluation.js";
import {
  bindStripeAccountTokenReadInput,
  projectStripeAccountTokenOutputs,
} from "./resourceBindings/AccountToken.js";
import {
  bindStripeApplePayDomainReadInput,
  projectStripeApplePayDomainOutputs,
} from "./resourceBindings/ApplePayDomain.js";
import {
  bindStripeAppsInstallReadInput,
  projectStripeAppsInstallOutputs,
} from "./resourceBindings/AppsInstall.js";
import {
  bindStripeBankAccountReadInput,
  projectStripeBankAccountOutputs,
} from "./resourceBindings/BankAccount.js";
import {
  bindStripeBillingAlertReadInput,
  projectStripeBillingAlertOutputs,
} from "./resourceBindings/BillingAlert.js";
import {
  bindStripeBillingCreditGrantReadInput,
  projectStripeBillingCreditGrantOutputs,
} from "./resourceBindings/BillingCreditGrant.js";
import {
  bindStripeBillingFeedbackOptionReadInput,
  projectStripeBillingFeedbackOptionOutputs,
} from "./resourceBindings/BillingFeedbackOption.js";
import {
  bindStripeBillingMeterReadInput,
  projectStripeBillingMeterOutputs,
} from "./resourceBindings/BillingMeter.js";
import {
  bindStripeBillingPortalConfigurationReadInput,
  projectStripeBillingPortalConfigurationOutputs,
} from "./resourceBindings/BillingPortalConfiguration.js";
import {
  bindStripeCardReadInput,
  projectStripeCardOutputs,
} from "./resourceBindings/Card.js";
import {
  bindStripeChargeReadInput,
  projectStripeChargeOutputs,
} from "./resourceBindings/Charge.js";
import {
  bindStripeCheckoutSessionReadInput,
  projectStripeCheckoutSessionOutputs,
} from "./resourceBindings/CheckoutSession.js";
import {
  bindStripeClaimableSandboxReadInput,
  projectStripeClaimableSandboxOutputs,
} from "./resourceBindings/ClaimableSandbox.js";
import {
  bindStripeClimateOrderReadInput,
  projectStripeClimateOrderOutputs,
} from "./resourceBindings/ClimateOrder.js";
import {
  bindStripeCouponReadInput,
  projectStripeCouponOutputs,
} from "./resourceBindings/Coupon.js";
import {
  bindStripeCreditNoteReadInput,
  projectStripeCreditNoteOutputs,
} from "./resourceBindings/CreditNote.js";
import {
  bindStripeCustomerReadInput,
  projectStripeCustomerOutputs,
} from "./resourceBindings/Customer.js";
import {
  bindStripeEntitlementsFeatureReadInput,
  projectStripeEntitlementsFeatureOutputs,
} from "./resourceBindings/EntitlementsFeature.js";
import {
  bindStripeEventDestinationReadInput,
  projectStripeEventDestinationOutputs,
} from "./resourceBindings/EventDestination.js";
import {
  bindStripeFileLinkReadInput,
  projectStripeFileLinkOutputs,
} from "./resourceBindings/FileLink.js";
import {
  bindStripeFinancialAddressReadInput,
  projectStripeFinancialAddressOutputs,
} from "./resourceBindings/FinancialAddress.js";
import {
  bindStripeFinancialConnectionsSessionReadInput,
  projectStripeFinancialConnectionsSessionOutputs,
} from "./resourceBindings/FinancialConnectionsSession.js";
import {
  bindStripeForwardingRequestReadInput,
  projectStripeForwardingRequestOutputs,
} from "./resourceBindings/ForwardingRequest.js";
import {
  bindStripeGBBankAccountReadInput,
  projectStripeGBBankAccountOutputs,
} from "./resourceBindings/GBBankAccount.js";
import {
  bindStripeIdentityVerificationSessionReadInput,
  projectStripeIdentityVerificationSessionOutputs,
} from "./resourceBindings/IdentityVerificationSession.js";
import {
  bindStripeInboundTransferReadInput,
  projectStripeInboundTransferOutputs,
} from "./resourceBindings/InboundTransfer.js";
import {
  bindStripeInvoiceReadInput,
  projectStripeInvoiceOutputs,
} from "./resourceBindings/Invoice.js";
import {
  bindStripeInvoiceitemReadInput,
  projectStripeInvoiceitemOutputs,
} from "./resourceBindings/Invoiceitem.js";
import {
  bindStripeIssuingCardReadInput,
  projectStripeIssuingCardOutputs,
} from "./resourceBindings/IssuingCard.js";
import {
  bindStripeIssuingCardholderReadInput,
  projectStripeIssuingCardholderOutputs,
} from "./resourceBindings/IssuingCardholder.js";
import {
  bindStripeIssuingDisputeReadInput,
  projectStripeIssuingDisputeOutputs,
} from "./resourceBindings/IssuingDispute.js";
import {
  bindStripeIssuingPersonalizationDesignReadInput,
  projectStripeIssuingPersonalizationDesignOutputs,
} from "./resourceBindings/IssuingPersonalizationDesign.js";
import {
  bindStripeOutboundPaymentReadInput,
  projectStripeOutboundPaymentOutputs,
} from "./resourceBindings/OutboundPayment.js";
import {
  bindStripeOutboundSetupIntentReadInput,
  projectStripeOutboundSetupIntentOutputs,
} from "./resourceBindings/OutboundSetupIntent.js";
import {
  bindStripePaymentIntentReadInput,
  projectStripePaymentIntentOutputs,
} from "./resourceBindings/PaymentIntent.js";
import {
  bindStripePaymentLinkReadInput,
  projectStripePaymentLinkOutputs,
} from "./resourceBindings/PaymentLink.js";
import {
  bindStripePaymentMethodReadInput,
  projectStripePaymentMethodOutputs,
} from "./resourceBindings/PaymentMethod.js";
import {
  bindStripePaymentMethodConfigurationReadInput,
  projectStripePaymentMethodConfigurationOutputs,
} from "./resourceBindings/PaymentMethodConfiguration.js";
import {
  bindStripePaymentMethodDomainReadInput,
  projectStripePaymentMethodDomainOutputs,
} from "./resourceBindings/PaymentMethodDomain.js";
import {
  bindStripePayoutReadInput,
  projectStripePayoutOutputs,
} from "./resourceBindings/Payout.js";
import {
  bindStripePayoutIntentReadInput,
  projectStripePayoutIntentOutputs,
} from "./resourceBindings/PayoutIntent.js";
import {
  bindStripePlanReadInput,
  projectStripePlanOutputs,
} from "./resourceBindings/Plan.js";
import {
  bindStripePriceReadInput,
  projectStripePriceOutputs,
} from "./resourceBindings/Price.js";
import {
  bindStripeProductReadInput,
  projectStripeProductOutputs,
} from "./resourceBindings/Product.js";
import {
  bindStripeProductCatalogImportReadInput,
  projectStripeProductCatalogImportOutputs,
} from "./resourceBindings/ProductCatalogImport.js";
import {
  bindStripeProductCatalogTrialOfferReadInput,
  projectStripeProductCatalogTrialOfferOutputs,
} from "./resourceBindings/ProductCatalogTrialOffer.js";
import {
  bindStripePromotionCodeReadInput,
  projectStripePromotionCodeOutputs,
} from "./resourceBindings/PromotionCode.js";
import {
  bindStripeQuoteReadInput,
  projectStripeQuoteOutputs,
} from "./resourceBindings/Quote.js";
import {
  bindStripeRadarValueListReadInput,
  projectStripeRadarValueListOutputs,
} from "./resourceBindings/RadarValueList.js";
import {
  bindStripeRadarValueListItemReadInput,
  projectStripeRadarValueListItemOutputs,
} from "./resourceBindings/RadarValueListItem.js";
import {
  bindStripeRecipientVerificationReadInput,
  projectStripeRecipientVerificationOutputs,
} from "./resourceBindings/RecipientVerification.js";
import {
  bindStripeRefundReadInput,
  projectStripeRefundOutputs,
} from "./resourceBindings/Refund.js";
import {
  bindStripeReportingReportRunReadInput,
  projectStripeReportingReportRunOutputs,
} from "./resourceBindings/ReportingReportRun.js";
import {
  bindStripeSetupIntentReadInput,
  projectStripeSetupIntentOutputs,
} from "./resourceBindings/SetupIntent.js";
import {
  bindStripeShippingRateReadInput,
  projectStripeShippingRateOutputs,
} from "./resourceBindings/ShippingRate.js";
import {
  bindStripeSourceReadInput,
  projectStripeSourceOutputs,
} from "./resourceBindings/Source.js";
import {
  bindStripeSubscriptionReadInput,
  projectStripeSubscriptionOutputs,
} from "./resourceBindings/Subscription.js";
import {
  bindStripeSubscriptionItemReadInput,
  projectStripeSubscriptionItemOutputs,
} from "./resourceBindings/SubscriptionItem.js";
import {
  bindStripeSubscriptionScheduleReadInput,
  projectStripeSubscriptionScheduleOutputs,
} from "./resourceBindings/SubscriptionSchedule.js";
import {
  bindStripeTaxIdReadInput,
  projectStripeTaxIdOutputs,
} from "./resourceBindings/TaxId.js";
import {
  bindStripeTaxLocationReadInput,
  projectStripeTaxLocationOutputs,
} from "./resourceBindings/TaxLocation.js";
import {
  bindStripeTaxRateReadInput,
  projectStripeTaxRateOutputs,
} from "./resourceBindings/TaxRate.js";
import {
  bindStripeTaxRegistrationReadInput,
  projectStripeTaxRegistrationOutputs,
} from "./resourceBindings/TaxRegistration.js";
import {
  bindStripeTerminalConfigurationReadInput,
  projectStripeTerminalConfigurationOutputs,
} from "./resourceBindings/TerminalConfiguration.js";
import {
  bindStripeTerminalDeployPlanReadInput,
  projectStripeTerminalDeployPlanOutputs,
} from "./resourceBindings/TerminalDeployPlan.js";
import {
  bindStripeTerminalDeviceAssetReadInput,
  projectStripeTerminalDeviceAssetOutputs,
} from "./resourceBindings/TerminalDeviceAsset.js";
import {
  bindStripeTerminalDeviceAssetVersionReadInput,
  projectStripeTerminalDeviceAssetVersionOutputs,
} from "./resourceBindings/TerminalDeviceAssetVersion.js";
import {
  bindStripeTerminalDeviceDeployGroupReadInput,
  projectStripeTerminalDeviceDeployGroupOutputs,
} from "./resourceBindings/TerminalDeviceDeployGroup.js";
import {
  bindStripeTerminalLocationReadInput,
  projectStripeTerminalLocationOutputs,
} from "./resourceBindings/TerminalLocation.js";
import {
  bindStripeTerminalReaderReadInput,
  projectStripeTerminalReaderOutputs,
} from "./resourceBindings/TerminalReader.js";
import {
  bindStripeTestHelpersTestClockReadInput,
  projectStripeTestHelpersTestClockOutputs,
} from "./resourceBindings/TestHelpersTestClock.js";
import {
  bindStripeThreeDSecureAuthenticationReadInput,
  projectStripeThreeDSecureAuthenticationOutputs,
} from "./resourceBindings/ThreeDSecureAuthentication.js";
import {
  bindStripeTokenReadInput,
  projectStripeTokenOutputs,
} from "./resourceBindings/Token.js";
import {
  bindStripeTopupReadInput,
  projectStripeTopupOutputs,
} from "./resourceBindings/Topup.js";
import {
  bindStripeTransferReadInput,
  projectStripeTransferOutputs,
} from "./resourceBindings/Transfer.js";
import {
  bindStripeTreasuryCreditReversalReadInput,
  projectStripeTreasuryCreditReversalOutputs,
} from "./resourceBindings/TreasuryCreditReversal.js";
import {
  bindStripeTreasuryDebitReversalReadInput,
  projectStripeTreasuryDebitReversalOutputs,
} from "./resourceBindings/TreasuryDebitReversal.js";
import {
  bindStripeTreasuryFinancialAccountReadInput,
  projectStripeTreasuryFinancialAccountOutputs,
} from "./resourceBindings/TreasuryFinancialAccount.js";
import {
  bindStripeTreasuryInboundTransferReadInput,
  projectStripeTreasuryInboundTransferOutputs,
} from "./resourceBindings/TreasuryInboundTransfer.js";
import {
  bindStripeTreasuryOutboundPaymentReadInput,
  projectStripeTreasuryOutboundPaymentOutputs,
} from "./resourceBindings/TreasuryOutboundPayment.js";
import {
  bindStripeTreasuryOutboundTransferReadInput,
  projectStripeTreasuryOutboundTransferOutputs,
} from "./resourceBindings/TreasuryOutboundTransfer.js";
import {
  bindStripeUSBankAccountReadInput,
  projectStripeUSBankAccountOutputs,
} from "./resourceBindings/USBankAccount.js";
import {
  bindStripeV1AccountReadInput,
  projectStripeV1AccountOutputs,
} from "./resourceBindings/V1Account.js";
import {
  bindStripeWebhookEndpointReadInput,
  projectStripeWebhookEndpointOutputs,
} from "./resourceBindings/WebhookEndpoint.js";
import { stripeResourceCatalog } from "./resourceCatalog.js";
import { StripeAccountActivityPropsSchema } from "./resourceInputs/StripeAccountActivityPropsSchema.js";
import { StripeAccountEvaluationPropsSchema } from "./resourceInputs/StripeAccountEvaluationPropsSchema.js";
import { StripeAccountPropsSchema } from "./resourceInputs/StripeAccountPropsSchema.js";
import { StripeAccountTokenPropsSchema } from "./resourceInputs/StripeAccountTokenPropsSchema.js";
import { StripeApplePayDomainPropsSchema } from "./resourceInputs/StripeApplePayDomainPropsSchema.js";
import { StripeAppsInstallPropsSchema } from "./resourceInputs/StripeAppsInstallPropsSchema.js";
import { StripeBankAccountPropsSchema } from "./resourceInputs/StripeBankAccountPropsSchema.js";
import { StripeBillingAlertPropsSchema } from "./resourceInputs/StripeBillingAlertPropsSchema.js";
import { StripeBillingConfigurationExportDocumentSchema } from "./resourceInputs/StripeBillingConfigurationExportDocumentSchema.js";
import { StripeBillingConfigurationExportPropsSchema } from "./resourceInputs/StripeBillingConfigurationExportPropsSchema.js";
import { StripeBillingCreditGrantPropsSchema } from "./resourceInputs/StripeBillingCreditGrantPropsSchema.js";
import { StripeBillingFeedbackOptionPropsSchema } from "./resourceInputs/StripeBillingFeedbackOptionPropsSchema.js";
import { StripeBillingMeterPropsSchema } from "./resourceInputs/StripeBillingMeterPropsSchema.js";
import { StripeBillingPortalConfigurationPropsSchema } from "./resourceInputs/StripeBillingPortalConfigurationPropsSchema.js";
import { StripeCardPropsSchema } from "./resourceInputs/StripeCardPropsSchema.js";
import { StripeChargePropsSchema } from "./resourceInputs/StripeChargePropsSchema.js";
import { StripeCheckoutSessionPropsSchema } from "./resourceInputs/StripeCheckoutSessionPropsSchema.js";
import { StripeClaimableSandboxPropsSchema } from "./resourceInputs/StripeClaimableSandboxPropsSchema.js";
import { StripeClimateOrderPropsSchema } from "./resourceInputs/StripeClimateOrderPropsSchema.js";
import { StripeCouponPropsSchema } from "./resourceInputs/StripeCouponPropsSchema.js";
import { StripeCreditNotePropsSchema } from "./resourceInputs/StripeCreditNotePropsSchema.js";
import { StripeCustomerPropsSchema } from "./resourceInputs/StripeCustomerPropsSchema.js";
import { StripeEntitlementsFeaturePropsSchema } from "./resourceInputs/StripeEntitlementsFeaturePropsSchema.js";
import { StripeEventDestinationPropsSchema } from "./resourceInputs/StripeEventDestinationPropsSchema.js";
import { StripeFileLinkPropsSchema } from "./resourceInputs/StripeFileLinkPropsSchema.js";
import { StripeFinancialAddressPropsSchema } from "./resourceInputs/StripeFinancialAddressPropsSchema.js";
import { StripeFinancialConnectionsSessionPropsSchema } from "./resourceInputs/StripeFinancialConnectionsSessionPropsSchema.js";
import { StripeForwardingRequestPropsSchema } from "./resourceInputs/StripeForwardingRequestPropsSchema.js";
import { StripeGBBankAccountPropsSchema } from "./resourceInputs/StripeGBBankAccountPropsSchema.js";
import { StripeIdentityVerificationSessionPropsSchema } from "./resourceInputs/StripeIdentityVerificationSessionPropsSchema.js";
import { StripeInboundTransferPropsSchema } from "./resourceInputs/StripeInboundTransferPropsSchema.js";
import { StripeInvoiceitemPropsSchema } from "./resourceInputs/StripeInvoiceitemPropsSchema.js";
import { StripeInvoicePropsSchema } from "./resourceInputs/StripeInvoicePropsSchema.js";
import { StripeIssuingCardholderPropsSchema } from "./resourceInputs/StripeIssuingCardholderPropsSchema.js";
import { StripeIssuingCardPropsSchema } from "./resourceInputs/StripeIssuingCardPropsSchema.js";
import { StripeIssuingDisputePropsSchema } from "./resourceInputs/StripeIssuingDisputePropsSchema.js";
import { StripeIssuingPersonalizationDesignPropsSchema } from "./resourceInputs/StripeIssuingPersonalizationDesignPropsSchema.js";
import { StripeOutboundPaymentPropsSchema } from "./resourceInputs/StripeOutboundPaymentPropsSchema.js";
import { StripeOutboundSetupIntentPropsSchema } from "./resourceInputs/StripeOutboundSetupIntentPropsSchema.js";
import { StripePaymentIntentPropsSchema } from "./resourceInputs/StripePaymentIntentPropsSchema.js";
import { StripePaymentLinkPropsSchema } from "./resourceInputs/StripePaymentLinkPropsSchema.js";
import { StripePaymentMethodConfigurationPropsSchema } from "./resourceInputs/StripePaymentMethodConfigurationPropsSchema.js";
import { StripePaymentMethodDomainPropsSchema } from "./resourceInputs/StripePaymentMethodDomainPropsSchema.js";
import { StripePaymentMethodPropsSchema } from "./resourceInputs/StripePaymentMethodPropsSchema.js";
import { StripePayoutIntentPropsSchema } from "./resourceInputs/StripePayoutIntentPropsSchema.js";
import { StripePayoutPropsSchema } from "./resourceInputs/StripePayoutPropsSchema.js";
import { StripePlanPropsSchema } from "./resourceInputs/StripePlanPropsSchema.js";
import { StripePricePropsSchema } from "./resourceInputs/StripePricePropsSchema.js";
import { StripeProductCatalogImportPropsSchema } from "./resourceInputs/StripeProductCatalogImportPropsSchema.js";
import { StripeProductCatalogTrialOfferPropsSchema } from "./resourceInputs/StripeProductCatalogTrialOfferPropsSchema.js";
import { StripeProductPropsSchema } from "./resourceInputs/StripeProductPropsSchema.js";
import { StripePromotionCodePropsSchema } from "./resourceInputs/StripePromotionCodePropsSchema.js";
import { StripeQuotePropsSchema } from "./resourceInputs/StripeQuotePropsSchema.js";
import { StripeRadarValueListItemPropsSchema } from "./resourceInputs/StripeRadarValueListItemPropsSchema.js";
import { StripeRadarValueListPropsSchema } from "./resourceInputs/StripeRadarValueListPropsSchema.js";
import { StripeRecipientVerificationPropsSchema } from "./resourceInputs/StripeRecipientVerificationPropsSchema.js";
import { StripeRefundPropsSchema } from "./resourceInputs/StripeRefundPropsSchema.js";
import { StripeReportingReportRunPropsSchema } from "./resourceInputs/StripeReportingReportRunPropsSchema.js";
import { StripeSetupIntentPropsSchema } from "./resourceInputs/StripeSetupIntentPropsSchema.js";
import { StripeShippingRatePropsSchema } from "./resourceInputs/StripeShippingRatePropsSchema.js";
import { StripeSourcePropsSchema } from "./resourceInputs/StripeSourcePropsSchema.js";
import { StripeSubscriptionItemPropsSchema } from "./resourceInputs/StripeSubscriptionItemPropsSchema.js";
import { StripeSubscriptionPropsSchema } from "./resourceInputs/StripeSubscriptionPropsSchema.js";
import { StripeSubscriptionSchedulePropsSchema } from "./resourceInputs/StripeSubscriptionSchedulePropsSchema.js";
import { StripeTaxIdPropsSchema } from "./resourceInputs/StripeTaxIdPropsSchema.js";
import { StripeTaxLocationPropsSchema } from "./resourceInputs/StripeTaxLocationPropsSchema.js";
import { StripeTaxRatePropsSchema } from "./resourceInputs/StripeTaxRatePropsSchema.js";
import { StripeTaxRegistrationPropsSchema } from "./resourceInputs/StripeTaxRegistrationPropsSchema.js";
import { StripeTerminalConfigurationPropsSchema } from "./resourceInputs/StripeTerminalConfigurationPropsSchema.js";
import { StripeTerminalDeployPlanPropsSchema } from "./resourceInputs/StripeTerminalDeployPlanPropsSchema.js";
import { StripeTerminalDeviceAssetPropsSchema } from "./resourceInputs/StripeTerminalDeviceAssetPropsSchema.js";
import { StripeTerminalDeviceAssetVersionPropsSchema } from "./resourceInputs/StripeTerminalDeviceAssetVersionPropsSchema.js";
import { StripeTerminalDeviceDeployGroupPropsSchema } from "./resourceInputs/StripeTerminalDeviceDeployGroupPropsSchema.js";
import { StripeTerminalLocationPropsSchema } from "./resourceInputs/StripeTerminalLocationPropsSchema.js";
import { StripeTerminalReaderPropsSchema } from "./resourceInputs/StripeTerminalReaderPropsSchema.js";
import { StripeTestHelpersTestClockPropsSchema } from "./resourceInputs/StripeTestHelpersTestClockPropsSchema.js";
import { StripeThreeDSecureAuthenticationPropsSchema } from "./resourceInputs/StripeThreeDSecureAuthenticationPropsSchema.js";
import { StripeTokenPropsSchema } from "./resourceInputs/StripeTokenPropsSchema.js";
import { StripeTopupPropsSchema } from "./resourceInputs/StripeTopupPropsSchema.js";
import { StripeTransferPropsSchema } from "./resourceInputs/StripeTransferPropsSchema.js";
import { StripeTreasuryCreditReversalPropsSchema } from "./resourceInputs/StripeTreasuryCreditReversalPropsSchema.js";
import { StripeTreasuryDebitReversalPropsSchema } from "./resourceInputs/StripeTreasuryDebitReversalPropsSchema.js";
import { StripeTreasuryFinancialAccountPropsSchema } from "./resourceInputs/StripeTreasuryFinancialAccountPropsSchema.js";
import { StripeTreasuryInboundTransferPropsSchema } from "./resourceInputs/StripeTreasuryInboundTransferPropsSchema.js";
import { StripeTreasuryOutboundPaymentPropsSchema } from "./resourceInputs/StripeTreasuryOutboundPaymentPropsSchema.js";
import { StripeTreasuryOutboundTransferPropsSchema } from "./resourceInputs/StripeTreasuryOutboundTransferPropsSchema.js";
import { StripeUSBankAccountPropsSchema } from "./resourceInputs/StripeUSBankAccountPropsSchema.js";
import { StripeV1AccountPropsSchema } from "./resourceInputs/StripeV1AccountPropsSchema.js";
import { StripeWebhookEndpointDeclarationPropsSchema } from "./resourceInputs/StripeWebhookEndpointDeclarationPropsSchema.js";
import {
  StripeAccountActivityOutputsSchema,
  StripeAccountEvaluationOutputsSchema,
  StripeAccountOutputsSchema,
  StripeAccountTokenOutputsSchema,
  StripeApplePayDomainOutputsSchema,
  StripeAppsInstallOutputsSchema,
  StripeBankAccountOutputsSchema,
  StripeBankAccountResponseSchema,
  StripeBillingAlertOutputsSchema,
  StripeBillingConfigurationExportOutputsSchema,
  StripeBillingCreditGrantOutputsSchema,
  StripeBillingFeedbackOptionOutputsSchema,
  StripeBillingMeterOutputsSchema,
  StripeBillingPortalConfigurationOutputsSchema,
  StripeCardOutputsSchema,
  StripeCardResponseSchema,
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

const stripeV1AccountResourcePolicyDefinition = stripeResourcePolicyDefinition({
  propsSchema: StripeV1AccountPropsSchema,
  outputsSchema: StripeV1AccountOutputsSchema,
  identify: bindStripeV1AccountReadInput,
  projectOutputs: projectStripeV1AccountOutputs,
  observedProperties:
    stripeResourceCatalog["Stripe::Billing::V1Account"].observedProperties,
  operations: {
    create: PostAccountsOperation,
    read: GetAccountsAccountOperation,
    update: PostAccountsAccountOperation,
    remove: DeleteAccountsAccountOperation,
  },
  removalValues: {},
  deletedResponseMeansMissing: false,
});

const stripeBankAccountResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeBankAccountPropsSchema,
    outputsSchema: StripeBankAccountOutputsSchema,
    identify: bindStripeBankAccountReadInput,
    projectOutputs: projectStripeBankAccountOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::BankAccount"].observedProperties,
    responseSchema: StripeBankAccountResponseSchema,
    inputOutputs: {
      AccountId: "account",
    },
    operations: {
      create: PostAccountsAccountExternalAccountsOperation,
      read: GetAccountsAccountExternalAccountsIdOperation,
      update: PostAccountsAccountExternalAccountsIdOperation,
      remove: DeleteAccountsAccountExternalAccountsIdOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeCardResourcePolicyDefinition = stripeResourcePolicyDefinition({
  propsSchema: StripeCardPropsSchema,
  outputsSchema: StripeCardOutputsSchema,
  identify: bindStripeCardReadInput,
  projectOutputs: projectStripeCardOutputs,
  observedProperties:
    stripeResourceCatalog["Stripe::Billing::Card"].observedProperties,
  responseSchema: StripeCardResponseSchema,
  inputOutputs: {
    AccountId: "account",
  },
  operations: {
    create: PostAccountsAccountExternalAccountsOperation,
    read: GetAccountsAccountExternalAccountsIdOperation,
    update: PostAccountsAccountExternalAccountsIdOperation,
    remove: DeleteAccountsAccountExternalAccountsIdOperation,
  },
  removalValues: {},
  deletedResponseMeansMissing: false,
});

const stripeApplePayDomainResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeApplePayDomainPropsSchema,
    outputsSchema: StripeApplePayDomainOutputsSchema,
    identify: bindStripeApplePayDomainReadInput,
    projectOutputs: projectStripeApplePayDomainOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::ApplePayDomain"]
        .observedProperties,
    operations: {
      create: PostApplePayDomainsOperation,
      read: GetApplePayDomainsDomainOperation,
      remove: DeleteApplePayDomainsDomainOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeAppsInstallResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeAppsInstallPropsSchema,
    outputsSchema: StripeAppsInstallOutputsSchema,
    identify: bindStripeAppsInstallReadInput,
    projectOutputs: projectStripeAppsInstallOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::AppsInstall"].observedProperties,
    operations: {
      create: PostAppsInstallsOperation,
      read: GetAppsInstallsIdOperation,
      update: PostAppsInstallsIdOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeBillingAlertResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeBillingAlertPropsSchema,
    outputsSchema: StripeBillingAlertOutputsSchema,
    identify: bindStripeBillingAlertReadInput,
    projectOutputs: projectStripeBillingAlertOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::BillingAlert"].observedProperties,
    operations: {
      create: PostBillingAlertsOperation,
      read: GetBillingAlertsIdOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeBillingCreditGrantResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeBillingCreditGrantPropsSchema,
    outputsSchema: StripeBillingCreditGrantOutputsSchema,
    identify: bindStripeBillingCreditGrantReadInput,
    projectOutputs: projectStripeBillingCreditGrantOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::BillingCreditGrant"]
        .observedProperties,
    operations: {
      create: PostBillingCreditGrantsOperation,
      read: GetBillingCreditGrantsIdOperation,
      update: PostBillingCreditGrantsIdOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeBillingFeedbackOptionResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeBillingFeedbackOptionPropsSchema,
    outputsSchema: StripeBillingFeedbackOptionOutputsSchema,
    identify: bindStripeBillingFeedbackOptionReadInput,
    projectOutputs: projectStripeBillingFeedbackOptionOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::BillingFeedbackOption"]
        .observedProperties,
    operations: {
      create: PostBillingFeedbackOptionsOperation,
      read: GetBillingFeedbackOptionsIdOperation,
      update: PostBillingFeedbackOptionsIdOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeBillingMeterResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeBillingMeterPropsSchema,
    outputsSchema: StripeBillingMeterOutputsSchema,
    identify: bindStripeBillingMeterReadInput,
    projectOutputs: projectStripeBillingMeterOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::BillingMeter"].observedProperties,
    operations: {
      create: PostBillingMetersOperation,
      read: GetBillingMetersIdOperation,
      update: PostBillingMetersIdOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeBillingPortalConfigurationResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeBillingPortalConfigurationPropsSchema,
    outputsSchema: StripeBillingPortalConfigurationOutputsSchema,
    identify: bindStripeBillingPortalConfigurationReadInput,
    projectOutputs: projectStripeBillingPortalConfigurationOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::BillingPortalConfiguration"]
        .observedProperties,
    operations: {
      create: PostBillingPortalConfigurationsOperation,
      read: GetBillingPortalConfigurationsConfigurationOperation,
      update: PostBillingPortalConfigurationsConfigurationOperation,
      remove: PostBillingPortalConfigurationsConfigurationOperation,
    },
    removalValues: {
      active: false,
    } satisfies Omit<
      PostBillingPortalConfigurationsConfigurationInput,
      "configuration"
    >,
    deletedResponseMeansMissing: false,
  });

const stripeChargeResourcePolicyDefinition = stripeResourcePolicyDefinition({
  propsSchema: StripeChargePropsSchema,
  outputsSchema: StripeChargeOutputsSchema,
  identify: bindStripeChargeReadInput,
  projectOutputs: projectStripeChargeOutputs,
  observedProperties:
    stripeResourceCatalog["Stripe::Billing::Charge"].observedProperties,
  operations: {
    create: PostChargesOperation,
    read: GetChargesChargeOperation,
    update: PostChargesChargeOperation,
  },
  removalValues: {},
  deletedResponseMeansMissing: false,
});

const stripeRefundResourcePolicyDefinition = stripeResourcePolicyDefinition({
  propsSchema: StripeRefundPropsSchema,
  outputsSchema: StripeRefundOutputsSchema,
  identify: bindStripeRefundReadInput,
  projectOutputs: projectStripeRefundOutputs,
  observedProperties:
    stripeResourceCatalog["Stripe::Billing::Refund"].observedProperties,
  operations: {
    create: PostRefundsOperation,
    read: GetRefundsRefundOperation,
    update: PostRefundsRefundOperation,
  },
  removalValues: {},
  deletedResponseMeansMissing: false,
});

const stripeCheckoutSessionResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeCheckoutSessionPropsSchema,
    outputsSchema: StripeCheckoutSessionOutputsSchema,
    identify: bindStripeCheckoutSessionReadInput,
    projectOutputs: projectStripeCheckoutSessionOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::CheckoutSession"]
        .observedProperties,
    operations: {
      create: PostCheckoutSessionsOperation,
      read: GetCheckoutSessionsSessionOperation,
      update: PostCheckoutSessionsSessionOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeClimateOrderResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeClimateOrderPropsSchema,
    outputsSchema: StripeClimateOrderOutputsSchema,
    identify: bindStripeClimateOrderReadInput,
    projectOutputs: projectStripeClimateOrderOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::ClimateOrder"].observedProperties,
    operations: {
      create: PostClimateOrdersOperation,
      read: GetClimateOrdersOrderOperation,
      update: PostClimateOrdersOrderOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeCouponResourcePolicyDefinition = stripeResourcePolicyDefinition({
  propsSchema: StripeCouponPropsSchema,
  outputsSchema: StripeCouponOutputsSchema,
  identify: bindStripeCouponReadInput,
  projectOutputs: projectStripeCouponOutputs,
  observedProperties:
    stripeResourceCatalog["Stripe::Billing::Coupon"].observedProperties,
  operations: {
    create: PostCouponsOperation,
    read: GetCouponsCouponOperation,
    update: PostCouponsCouponOperation,
    remove: DeleteCouponsCouponOperation,
  },
  removalValues: {},
  deletedResponseMeansMissing: false,
});

const stripeCreditNoteResourcePolicyDefinition = stripeResourcePolicyDefinition(
  {
    propsSchema: StripeCreditNotePropsSchema,
    outputsSchema: StripeCreditNoteOutputsSchema,
    identify: bindStripeCreditNoteReadInput,
    projectOutputs: projectStripeCreditNoteOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::CreditNote"].observedProperties,
    operations: {
      create: PostCreditNotesOperation,
      read: GetCreditNotesIdOperation,
      update: PostCreditNotesIdOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  },
);

const stripeCustomerResourcePolicyDefinition = stripeResourcePolicyDefinition({
  propsSchema: StripeCustomerPropsSchema,
  outputsSchema: StripeCustomerOutputsSchema,
  identify: bindStripeCustomerReadInput,
  projectOutputs: projectStripeCustomerOutputs,
  observedProperties:
    stripeResourceCatalog["Stripe::Billing::Customer"].observedProperties,
  operations: {
    create: PostCustomersOperation,
    read: GetCustomersCustomerOperation,
    update: PostCustomersCustomerOperation,
    remove: DeleteCustomersCustomerOperation,
  },
  removalValues: {},
  deletedResponseMeansMissing: true,
});

const stripeSubscriptionResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeSubscriptionPropsSchema,
    outputsSchema: StripeSubscriptionOutputsSchema,
    identify: bindStripeSubscriptionReadInput,
    projectOutputs: projectStripeSubscriptionOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::Subscription"].observedProperties,
    operations: {
      create: PostSubscriptionsOperation,
      read: GetSubscriptionsSubscriptionExposedIdOperation,
      update: PostSubscriptionsSubscriptionExposedIdOperation,
      remove: DeleteSubscriptionsSubscriptionExposedIdOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeTaxIdResourcePolicyDefinition = stripeResourcePolicyDefinition({
  propsSchema: StripeTaxIdPropsSchema,
  outputsSchema: StripeTaxIdOutputsSchema,
  identify: bindStripeTaxIdReadInput,
  projectOutputs: projectStripeTaxIdOutputs,
  observedProperties:
    stripeResourceCatalog["Stripe::Billing::TaxId"].observedProperties,
  operations: {
    create: PostTaxIdsOperation,
    read: GetTaxIdsIdOperation,
    remove: DeleteTaxIdsIdOperation,
  },
  removalValues: {},
  deletedResponseMeansMissing: false,
});

const stripeEntitlementsFeatureResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeEntitlementsFeaturePropsSchema,
    outputsSchema: StripeEntitlementsFeatureOutputsSchema,
    identify: bindStripeEntitlementsFeatureReadInput,
    projectOutputs: projectStripeEntitlementsFeatureOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::EntitlementsFeature"]
        .observedProperties,
    operations: {
      create: PostEntitlementsFeaturesOperation,
      read: GetEntitlementsFeaturesIdOperation,
      update: PostEntitlementsFeaturesIdOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeFileLinkResourcePolicyDefinition = stripeResourcePolicyDefinition({
  propsSchema: StripeFileLinkPropsSchema,
  outputsSchema: StripeFileLinkOutputsSchema,
  identify: bindStripeFileLinkReadInput,
  projectOutputs: projectStripeFileLinkOutputs,
  observedProperties:
    stripeResourceCatalog["Stripe::Billing::FileLink"].observedProperties,
  operations: {
    create: PostFileLinksOperation,
    read: GetFileLinksLinkOperation,
    update: PostFileLinksLinkOperation,
  },
  removalValues: {},
  deletedResponseMeansMissing: false,
});

const stripeFinancialConnectionsSessionResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeFinancialConnectionsSessionPropsSchema,
    outputsSchema: StripeFinancialConnectionsSessionOutputsSchema,
    identify: bindStripeFinancialConnectionsSessionReadInput,
    projectOutputs: projectStripeFinancialConnectionsSessionOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::FinancialConnectionsSession"]
        .observedProperties,
    operations: {
      create: PostFinancialConnectionsSessionsOperation,
      read: GetFinancialConnectionsSessionsSessionOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeForwardingRequestResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeForwardingRequestPropsSchema,
    outputsSchema: StripeForwardingRequestOutputsSchema,
    identify: bindStripeForwardingRequestReadInput,
    projectOutputs: projectStripeForwardingRequestOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::ForwardingRequest"]
        .observedProperties,
    operations: {
      create: PostForwardingRequestsOperation,
      read: GetForwardingRequestsIdOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeIdentityVerificationSessionResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeIdentityVerificationSessionPropsSchema,
    outputsSchema: StripeIdentityVerificationSessionOutputsSchema,
    identify: bindStripeIdentityVerificationSessionReadInput,
    projectOutputs: projectStripeIdentityVerificationSessionOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::IdentityVerificationSession"]
        .observedProperties,
    operations: {
      create: PostIdentityVerificationSessionsOperation,
      read: GetIdentityVerificationSessionsSessionOperation,
      update: PostIdentityVerificationSessionsSessionOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeInvoiceitemResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeInvoiceitemPropsSchema,
    outputsSchema: StripeInvoiceitemOutputsSchema,
    identify: bindStripeInvoiceitemReadInput,
    projectOutputs: projectStripeInvoiceitemOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::Invoiceitem"].observedProperties,
    operations: {
      create: PostInvoiceitemsOperation,
      read: GetInvoiceitemsInvoiceitemOperation,
      update: PostInvoiceitemsInvoiceitemOperation,
      remove: DeleteInvoiceitemsInvoiceitemOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeInvoiceResourcePolicyDefinition = stripeResourcePolicyDefinition({
  propsSchema: StripeInvoicePropsSchema,
  outputsSchema: StripeInvoiceOutputsSchema,
  identify: bindStripeInvoiceReadInput,
  projectOutputs: projectStripeInvoiceOutputs,
  observedProperties:
    stripeResourceCatalog["Stripe::Billing::Invoice"].observedProperties,
  operations: {
    create: PostInvoicesOperation,
    read: GetInvoicesInvoiceOperation,
    update: PostInvoicesInvoiceOperation,
    remove: DeleteInvoicesInvoiceOperation,
  },
  removalValues: {},
  deletedResponseMeansMissing: false,
});

const stripeIssuingCardholderResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeIssuingCardholderPropsSchema,
    outputsSchema: StripeIssuingCardholderOutputsSchema,
    identify: bindStripeIssuingCardholderReadInput,
    projectOutputs: projectStripeIssuingCardholderOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::IssuingCardholder"]
        .observedProperties,
    operations: {
      create: PostIssuingCardholdersOperation,
      read: GetIssuingCardholdersCardholderOperation,
      update: PostIssuingCardholdersCardholderOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeIssuingCardResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeIssuingCardPropsSchema,
    outputsSchema: StripeIssuingCardOutputsSchema,
    identify: bindStripeIssuingCardReadInput,
    projectOutputs: projectStripeIssuingCardOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::IssuingCard"].observedProperties,
    operations: {
      create: PostIssuingCardsOperation,
      read: GetIssuingCardsCardOperation,
      update: PostIssuingCardsCardOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeIssuingDisputeResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeIssuingDisputePropsSchema,
    outputsSchema: StripeIssuingDisputeOutputsSchema,
    identify: bindStripeIssuingDisputeReadInput,
    projectOutputs: projectStripeIssuingDisputeOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::IssuingDispute"]
        .observedProperties,
    operations: {
      create: PostIssuingDisputesOperation,
      read: GetIssuingDisputesDisputeOperation,
      update: PostIssuingDisputesDisputeOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeIssuingPersonalizationDesignResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeIssuingPersonalizationDesignPropsSchema,
    outputsSchema: StripeIssuingPersonalizationDesignOutputsSchema,
    identify: bindStripeIssuingPersonalizationDesignReadInput,
    projectOutputs: projectStripeIssuingPersonalizationDesignOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::IssuingPersonalizationDesign"]
        .observedProperties,
    operations: {
      create: PostIssuingPersonalizationDesignsOperation,
      read: GetIssuingPersonalizationDesignsPersonalizationDesignOperation,
      update: PostIssuingPersonalizationDesignsPersonalizationDesignOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripePaymentIntentResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripePaymentIntentPropsSchema,
    outputsSchema: StripePaymentIntentOutputsSchema,
    identify: bindStripePaymentIntentReadInput,
    projectOutputs: projectStripePaymentIntentOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::PaymentIntent"]
        .observedProperties,
    operations: {
      create: PostPaymentIntentsOperation,
      read: GetPaymentIntentsIntentOperation,
      update: PostPaymentIntentsIntentOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripePaymentLinkResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripePaymentLinkPropsSchema,
    outputsSchema: StripePaymentLinkOutputsSchema,
    identify: bindStripePaymentLinkReadInput,
    projectOutputs: projectStripePaymentLinkOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::PaymentLink"].observedProperties,
    operations: {
      create: PostPaymentLinksOperation,
      read: GetPaymentLinksPaymentLinkOperation,
      update: PostPaymentLinksPaymentLinkOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripePaymentMethodConfigurationResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripePaymentMethodConfigurationPropsSchema,
    outputsSchema: StripePaymentMethodConfigurationOutputsSchema,
    identify: bindStripePaymentMethodConfigurationReadInput,
    projectOutputs: projectStripePaymentMethodConfigurationOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::PaymentMethodConfiguration"]
        .observedProperties,
    operations: {
      create: PostPaymentMethodConfigurationsOperation,
      read: GetPaymentMethodConfigurationsConfigurationOperation,
      update: PostPaymentMethodConfigurationsConfigurationOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripePaymentMethodDomainResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripePaymentMethodDomainPropsSchema,
    outputsSchema: StripePaymentMethodDomainOutputsSchema,
    identify: bindStripePaymentMethodDomainReadInput,
    projectOutputs: projectStripePaymentMethodDomainOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::PaymentMethodDomain"]
        .observedProperties,
    operations: {
      create: PostPaymentMethodDomainsOperation,
      read: GetPaymentMethodDomainsPaymentMethodDomainOperation,
      update: PostPaymentMethodDomainsPaymentMethodDomainOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripePaymentMethodResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripePaymentMethodPropsSchema,
    outputsSchema: StripePaymentMethodOutputsSchema,
    identify: bindStripePaymentMethodReadInput,
    projectOutputs: projectStripePaymentMethodOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::PaymentMethod"]
        .observedProperties,
    operations: {
      create: PostPaymentMethodsOperation,
      read: GetPaymentMethodsPaymentMethodOperation,
      update: PostPaymentMethodsPaymentMethodOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripePayoutResourcePolicyDefinition = stripeResourcePolicyDefinition({
  propsSchema: StripePayoutPropsSchema,
  outputsSchema: StripePayoutOutputsSchema,
  identify: bindStripePayoutReadInput,
  projectOutputs: projectStripePayoutOutputs,
  observedProperties:
    stripeResourceCatalog["Stripe::Billing::Payout"].observedProperties,
  operations: {
    create: PostPayoutsOperation,
    read: GetPayoutsPayoutOperation,
    update: PostPayoutsPayoutOperation,
  },
  removalValues: {},
  deletedResponseMeansMissing: false,
});

const stripePlanResourcePolicyDefinition = stripeResourcePolicyDefinition({
  propsSchema: StripePlanPropsSchema,
  outputsSchema: StripePlanOutputsSchema,
  identify: bindStripePlanReadInput,
  projectOutputs: projectStripePlanOutputs,
  observedProperties:
    stripeResourceCatalog["Stripe::Billing::Plan"].observedProperties,
  operations: {
    create: PostPlansOperation,
    read: GetPlansPlanOperation,
    update: PostPlansPlanOperation,
    remove: DeletePlansPlanOperation,
  },
  removalValues: {},
  deletedResponseMeansMissing: false,
});

const stripePriceResourcePolicyDefinition = stripeResourcePolicyDefinition({
  propsSchema: StripePricePropsSchema,
  outputsSchema: StripePriceOutputsSchema,
  identify: bindStripePriceReadInput,
  projectOutputs: projectStripePriceOutputs,
  observedProperties:
    stripeResourceCatalog["Stripe::Billing::Price"].observedProperties,
  operations: {
    create: PostPricesOperation,
    read: GetPricesPriceOperation,
    update: PostPricesPriceOperation,
    remove: PostPricesPriceOperation,
  },
  removalValues: {
    active: false,
    lookup_key: "",
  } satisfies Omit<PostPricesPriceInput, "price">,
  deletedResponseMeansMissing: false,
});

const stripeProductCatalogTrialOfferResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeProductCatalogTrialOfferPropsSchema,
    outputsSchema: StripeProductCatalogTrialOfferOutputsSchema,
    identify: bindStripeProductCatalogTrialOfferReadInput,
    projectOutputs: projectStripeProductCatalogTrialOfferOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::ProductCatalogTrialOffer"]
        .observedProperties,
    operations: {
      create: PostProductCatalogTrialOffersOperation,
      read: GetProductCatalogTrialOffersIdOperation,
      update: PostProductCatalogTrialOffersIdOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeProductResourcePolicyDefinition = stripeResourcePolicyDefinition({
  propsSchema: StripeProductPropsSchema,
  outputsSchema: StripeProductOutputsSchema,
  identify: bindStripeProductReadInput,
  projectOutputs: projectStripeProductOutputs,
  observedProperties:
    stripeResourceCatalog["Stripe::Billing::Product"].observedProperties,
  operations: {
    create: PostProductsOperation,
    read: GetProductsIdOperation,
    update: PostProductsIdOperation,
    remove: PostProductsIdOperation,
  },
  removalValues: {
    active: false,
  } satisfies Omit<PostProductsIdInput, "id">,
  deletedResponseMeansMissing: false,
});

const stripePromotionCodeResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripePromotionCodePropsSchema,
    outputsSchema: StripePromotionCodeOutputsSchema,
    identify: bindStripePromotionCodeReadInput,
    projectOutputs: projectStripePromotionCodeOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::PromotionCode"]
        .observedProperties,
    operations: {
      create: PostPromotionCodesOperation,
      read: GetPromotionCodesPromotionCodeOperation,
      update: PostPromotionCodesPromotionCodeOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeQuoteResourcePolicyDefinition = stripeResourcePolicyDefinition({
  propsSchema: StripeQuotePropsSchema,
  outputsSchema: StripeQuoteOutputsSchema,
  identify: bindStripeQuoteReadInput,
  projectOutputs: projectStripeQuoteOutputs,
  observedProperties:
    stripeResourceCatalog["Stripe::Billing::Quote"].observedProperties,
  operations: {
    create: PostQuotesOperation,
    read: GetQuotesQuoteOperation,
    update: PostQuotesQuoteOperation,
  },
  removalValues: {},
  deletedResponseMeansMissing: false,
});

const stripeRadarValueListItemResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeRadarValueListItemPropsSchema,
    outputsSchema: StripeRadarValueListItemOutputsSchema,
    identify: bindStripeRadarValueListItemReadInput,
    projectOutputs: projectStripeRadarValueListItemOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::RadarValueListItem"]
        .observedProperties,
    operations: {
      create: PostRadarValueListItemsOperation,
      read: GetRadarValueListItemsItemOperation,
      remove: DeleteRadarValueListItemsItemOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeRadarValueListResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeRadarValueListPropsSchema,
    outputsSchema: StripeRadarValueListOutputsSchema,
    identify: bindStripeRadarValueListReadInput,
    projectOutputs: projectStripeRadarValueListOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::RadarValueList"]
        .observedProperties,
    operations: {
      create: PostRadarValueListsOperation,
      read: GetRadarValueListsValueListOperation,
      update: PostRadarValueListsValueListOperation,
      remove: DeleteRadarValueListsValueListOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeReportingReportRunResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeReportingReportRunPropsSchema,
    outputsSchema: StripeReportingReportRunOutputsSchema,
    identify: bindStripeReportingReportRunReadInput,
    projectOutputs: projectStripeReportingReportRunOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::ReportingReportRun"]
        .observedProperties,
    operations: {
      create: PostReportingReportRunsOperation,
      read: GetReportingReportRunsReportRunOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeSetupIntentResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeSetupIntentPropsSchema,
    outputsSchema: StripeSetupIntentOutputsSchema,
    identify: bindStripeSetupIntentReadInput,
    projectOutputs: projectStripeSetupIntentOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::SetupIntent"].observedProperties,
    operations: {
      create: PostSetupIntentsOperation,
      read: GetSetupIntentsIntentOperation,
      update: PostSetupIntentsIntentOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeShippingRateResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeShippingRatePropsSchema,
    outputsSchema: StripeShippingRateOutputsSchema,
    identify: bindStripeShippingRateReadInput,
    projectOutputs: projectStripeShippingRateOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::ShippingRate"].observedProperties,
    operations: {
      create: PostShippingRatesOperation,
      read: GetShippingRatesShippingRateTokenOperation,
      update: PostShippingRatesShippingRateTokenOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeSourceResourcePolicyDefinition = stripeResourcePolicyDefinition({
  propsSchema: StripeSourcePropsSchema,
  outputsSchema: StripeSourceOutputsSchema,
  identify: bindStripeSourceReadInput,
  projectOutputs: projectStripeSourceOutputs,
  observedProperties:
    stripeResourceCatalog["Stripe::Billing::Source"].observedProperties,
  operations: {
    create: PostSourcesOperation,
    read: GetSourcesSourceOperation,
    update: PostSourcesSourceOperation,
  },
  removalValues: {},
  deletedResponseMeansMissing: false,
});

const stripeSubscriptionItemResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeSubscriptionItemPropsSchema,
    outputsSchema: StripeSubscriptionItemOutputsSchema,
    identify: bindStripeSubscriptionItemReadInput,
    projectOutputs: projectStripeSubscriptionItemOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::SubscriptionItem"]
        .observedProperties,
    operations: {
      create: PostSubscriptionItemsOperation,
      read: GetSubscriptionItemsItemOperation,
      update: PostSubscriptionItemsItemOperation,
      remove: DeleteSubscriptionItemsItemOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeSubscriptionScheduleResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeSubscriptionSchedulePropsSchema,
    outputsSchema: StripeSubscriptionScheduleOutputsSchema,
    identify: bindStripeSubscriptionScheduleReadInput,
    projectOutputs: projectStripeSubscriptionScheduleOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::SubscriptionSchedule"]
        .observedProperties,
    operations: {
      create: PostSubscriptionSchedulesOperation,
      read: GetSubscriptionSchedulesScheduleOperation,
      update: PostSubscriptionSchedulesScheduleOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeTaxLocationResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeTaxLocationPropsSchema,
    outputsSchema: StripeTaxLocationOutputsSchema,
    identify: bindStripeTaxLocationReadInput,
    projectOutputs: projectStripeTaxLocationOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::TaxLocation"].observedProperties,
    operations: {
      create: PostTaxLocationsOperation,
      read: GetTaxLocationsLocationOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeTaxRegistrationResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeTaxRegistrationPropsSchema,
    outputsSchema: StripeTaxRegistrationOutputsSchema,
    identify: bindStripeTaxRegistrationReadInput,
    projectOutputs: projectStripeTaxRegistrationOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::TaxRegistration"]
        .observedProperties,
    operations: {
      create: PostTaxRegistrationsOperation,
      read: GetTaxRegistrationsIdOperation,
      update: PostTaxRegistrationsIdOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeTaxRateResourcePolicyDefinition = stripeResourcePolicyDefinition({
  propsSchema: StripeTaxRatePropsSchema,
  outputsSchema: StripeTaxRateOutputsSchema,
  identify: bindStripeTaxRateReadInput,
  projectOutputs: projectStripeTaxRateOutputs,
  observedProperties:
    stripeResourceCatalog["Stripe::Billing::TaxRate"].observedProperties,
  operations: {
    create: PostTaxRatesOperation,
    read: GetTaxRatesTaxRateOperation,
    update: PostTaxRatesTaxRateOperation,
  },
  removalValues: {},
  deletedResponseMeansMissing: false,
});

const stripeTerminalConfigurationResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeTerminalConfigurationPropsSchema,
    outputsSchema: StripeTerminalConfigurationOutputsSchema,
    identify: bindStripeTerminalConfigurationReadInput,
    projectOutputs: projectStripeTerminalConfigurationOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::TerminalConfiguration"]
        .observedProperties,
    operations: {
      create: PostTerminalConfigurationsOperation,
      read: GetTerminalConfigurationsConfigurationOperation,
      update: PostTerminalConfigurationsConfigurationOperation,
      remove: DeleteTerminalConfigurationsConfigurationOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeTerminalDeployPlanResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeTerminalDeployPlanPropsSchema,
    outputsSchema: StripeTerminalDeployPlanOutputsSchema,
    identify: bindStripeTerminalDeployPlanReadInput,
    projectOutputs: projectStripeTerminalDeployPlanOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::TerminalDeployPlan"]
        .observedProperties,
    operations: {
      create: PostTerminalDeployPlansOperation,
      read: GetTerminalDeployPlansDeployPlanOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeTerminalDeviceAssetVersionResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeTerminalDeviceAssetVersionPropsSchema,
    outputsSchema: StripeTerminalDeviceAssetVersionOutputsSchema,
    identify: bindStripeTerminalDeviceAssetVersionReadInput,
    projectOutputs: projectStripeTerminalDeviceAssetVersionOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::TerminalDeviceAssetVersion"]
        .observedProperties,
    operations: {
      create: PostTerminalDeviceAssetVersionsOperation,
      read: GetTerminalDeviceAssetVersionsDeviceAssetVersionOperation,
      update: PostTerminalDeviceAssetVersionsDeviceAssetVersionOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeTerminalDeviceAssetResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeTerminalDeviceAssetPropsSchema,
    outputsSchema: StripeTerminalDeviceAssetOutputsSchema,
    identify: bindStripeTerminalDeviceAssetReadInput,
    projectOutputs: projectStripeTerminalDeviceAssetOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::TerminalDeviceAsset"]
        .observedProperties,
    operations: {
      create: PostTerminalDeviceAssetsOperation,
      read: GetTerminalDeviceAssetsDeviceAssetOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeTerminalDeviceDeployGroupResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeTerminalDeviceDeployGroupPropsSchema,
    outputsSchema: StripeTerminalDeviceDeployGroupOutputsSchema,
    identify: bindStripeTerminalDeviceDeployGroupReadInput,
    projectOutputs: projectStripeTerminalDeviceDeployGroupOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::TerminalDeviceDeployGroup"]
        .observedProperties,
    operations: {
      create: PostTerminalDeviceDeployGroupsOperation,
      read: GetTerminalDeviceDeployGroupsDeviceDeployGroupOperation,
      update: PostTerminalDeviceDeployGroupsDeviceDeployGroupOperation,
      remove: DeleteTerminalDeviceDeployGroupsDeviceDeployGroupOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeTerminalLocationResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeTerminalLocationPropsSchema,
    outputsSchema: StripeTerminalLocationOutputsSchema,
    identify: bindStripeTerminalLocationReadInput,
    projectOutputs: projectStripeTerminalLocationOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::TerminalLocation"]
        .observedProperties,
    operations: {
      create: PostTerminalLocationsOperation,
      read: GetTerminalLocationsLocationOperation,
      update: PostTerminalLocationsLocationOperation,
      remove: DeleteTerminalLocationsLocationOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeTerminalReaderResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeTerminalReaderPropsSchema,
    outputsSchema: StripeTerminalReaderOutputsSchema,
    identify: bindStripeTerminalReaderReadInput,
    projectOutputs: projectStripeTerminalReaderOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::TerminalReader"]
        .observedProperties,
    operations: {
      create: PostTerminalReadersOperation,
      read: GetTerminalReadersReaderOperation,
      update: PostTerminalReadersReaderOperation,
      remove: DeleteTerminalReadersReaderOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeTestHelpersTestClockResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeTestHelpersTestClockPropsSchema,
    outputsSchema: StripeTestHelpersTestClockOutputsSchema,
    identify: bindStripeTestHelpersTestClockReadInput,
    projectOutputs: projectStripeTestHelpersTestClockOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::TestHelpersTestClock"]
        .observedProperties,
    operations: {
      create: PostTestHelpersTestClocksOperation,
      read: GetTestHelpersTestClocksTestClockOperation,
      update: PostTestHelpersTestClocksTestClockAdvanceOperation,
      remove: DeleteTestHelpersTestClocksTestClockOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeThreeDSecureAuthenticationResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeThreeDSecureAuthenticationPropsSchema,
    outputsSchema: StripeThreeDSecureAuthenticationOutputsSchema,
    identify: bindStripeThreeDSecureAuthenticationReadInput,
    projectOutputs: projectStripeThreeDSecureAuthenticationOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::ThreeDSecureAuthentication"]
        .observedProperties,
    operations: {
      create: PostThreeDSecureAuthenticationsOperation,
      read: GetThreeDSecureAuthenticationsAuthenticationOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeTokenResourcePolicyDefinition = stripeResourcePolicyDefinition({
  propsSchema: StripeTokenPropsSchema,
  outputsSchema: StripeTokenOutputsSchema,
  identify: bindStripeTokenReadInput,
  projectOutputs: projectStripeTokenOutputs,
  observedProperties:
    stripeResourceCatalog["Stripe::Billing::Token"].observedProperties,
  operations: {
    create: PostTokensOperation,
    read: GetTokensTokenOperation,
  },
  removalValues: {},
  deletedResponseMeansMissing: false,
});

const stripeTopupResourcePolicyDefinition = stripeResourcePolicyDefinition({
  propsSchema: StripeTopupPropsSchema,
  outputsSchema: StripeTopupOutputsSchema,
  identify: bindStripeTopupReadInput,
  projectOutputs: projectStripeTopupOutputs,
  observedProperties:
    stripeResourceCatalog["Stripe::Billing::Topup"].observedProperties,
  operations: {
    create: PostTopupsOperation,
    read: GetTopupsTopupOperation,
    update: PostTopupsTopupOperation,
  },
  removalValues: {},
  deletedResponseMeansMissing: false,
});

const stripeTransferResourcePolicyDefinition = stripeResourcePolicyDefinition({
  propsSchema: StripeTransferPropsSchema,
  outputsSchema: StripeTransferOutputsSchema,
  identify: bindStripeTransferReadInput,
  projectOutputs: projectStripeTransferOutputs,
  observedProperties:
    stripeResourceCatalog["Stripe::Billing::Transfer"].observedProperties,
  operations: {
    create: PostTransfersOperation,
    read: GetTransfersTransferOperation,
    update: PostTransfersTransferOperation,
  },
  removalValues: {},
  deletedResponseMeansMissing: false,
});

const stripeTreasuryCreditReversalResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeTreasuryCreditReversalPropsSchema,
    outputsSchema: StripeTreasuryCreditReversalOutputsSchema,
    identify: bindStripeTreasuryCreditReversalReadInput,
    projectOutputs: projectStripeTreasuryCreditReversalOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::TreasuryCreditReversal"]
        .observedProperties,
    operations: {
      create: PostTreasuryCreditReversalsOperation,
      read: GetTreasuryCreditReversalsCreditReversalOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeTreasuryDebitReversalResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeTreasuryDebitReversalPropsSchema,
    outputsSchema: StripeTreasuryDebitReversalOutputsSchema,
    identify: bindStripeTreasuryDebitReversalReadInput,
    projectOutputs: projectStripeTreasuryDebitReversalOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::TreasuryDebitReversal"]
        .observedProperties,
    operations: {
      create: PostTreasuryDebitReversalsOperation,
      read: GetTreasuryDebitReversalsDebitReversalOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeTreasuryFinancialAccountResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeTreasuryFinancialAccountPropsSchema,
    outputsSchema: StripeTreasuryFinancialAccountOutputsSchema,
    identify: bindStripeTreasuryFinancialAccountReadInput,
    projectOutputs: projectStripeTreasuryFinancialAccountOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::TreasuryFinancialAccount"]
        .observedProperties,
    operations: {
      create: PostTreasuryFinancialAccountsOperation,
      read: GetTreasuryFinancialAccountsFinancialAccountOperation,
      update: PostTreasuryFinancialAccountsFinancialAccountOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeTreasuryInboundTransferResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeTreasuryInboundTransferPropsSchema,
    outputsSchema: StripeTreasuryInboundTransferOutputsSchema,
    identify: bindStripeTreasuryInboundTransferReadInput,
    projectOutputs: projectStripeTreasuryInboundTransferOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::TreasuryInboundTransfer"]
        .observedProperties,
    operations: {
      create: PostTreasuryInboundTransfersOperation,
      read: GetTreasuryInboundTransfersIdOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeTreasuryOutboundPaymentResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeTreasuryOutboundPaymentPropsSchema,
    outputsSchema: StripeTreasuryOutboundPaymentOutputsSchema,
    identify: bindStripeTreasuryOutboundPaymentReadInput,
    projectOutputs: projectStripeTreasuryOutboundPaymentOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::TreasuryOutboundPayment"]
        .observedProperties,
    operations: {
      create: PostTreasuryOutboundPaymentsOperation,
      read: GetTreasuryOutboundPaymentsIdOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeTreasuryOutboundTransferResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeTreasuryOutboundTransferPropsSchema,
    outputsSchema: StripeTreasuryOutboundTransferOutputsSchema,
    identify: bindStripeTreasuryOutboundTransferReadInput,
    projectOutputs: projectStripeTreasuryOutboundTransferOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::TreasuryOutboundTransfer"]
        .observedProperties,
    operations: {
      create: PostTreasuryOutboundTransfersOperation,
      read: GetTreasuryOutboundTransfersOutboundTransferOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeWebhookEndpointResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeWebhookEndpointDeclarationPropsSchema,
    outputsSchema: StripeWebhookEndpointOutputsSchema,
    identify: bindStripeWebhookEndpointReadInput,
    projectOutputs: projectStripeWebhookEndpointOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Billing::WebhookEndpoint"]
        .observedProperties,
    request: {
      urlCredentials: [
        {
          propertyPath: ["url"],
          usernameConfig: "NOMOSS_STRIPE_WEBHOOK_BASIC_AUTH_USERNAME",
          passwordConfig: "NOMOSS_STRIPE_WEBHOOK_BASIC_AUTH_PASSWORD",
        },
      ],
      propertyPath: ["endpoint"],
    },
    operations: {
      create: PostWebhookEndpointsOperation,
      read: GetWebhookEndpointsWebhookEndpointOperation,
      update: PostWebhookEndpointsWebhookEndpointOperation,
      remove: DeleteWebhookEndpointsWebhookEndpointOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeProductCatalogImportResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeProductCatalogImportPropsSchema,
    outputsSchema: StripeProductCatalogImportOutputsSchema,
    identify: bindStripeProductCatalogImportReadInput,
    projectOutputs: projectStripeProductCatalogImportOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Commerce::ProductCatalogImport"]
        .observedProperties,
    operations: {
      create: PostV2CommerceProductCatalogImportsOperation,
      read: GetV2CommerceProductCatalogImportsIdOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeAccountTokenResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeAccountTokenPropsSchema,
    outputsSchema: StripeAccountTokenOutputsSchema,
    identify: bindStripeAccountTokenReadInput,
    projectOutputs: projectStripeAccountTokenOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Core::AccountToken"].observedProperties,
    operations: {
      create: PostV2CoreAccountTokensOperation,
      read: GetV2CoreAccountTokensIdOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeAccountResourcePolicyDefinition = stripeResourcePolicyDefinition({
  propsSchema: StripeAccountPropsSchema,
  outputsSchema: StripeAccountOutputsSchema,
  identify: bindStripeAccountReadInput,
  projectOutputs: projectStripeAccountOutputs,
  observedProperties:
    stripeResourceCatalog["Stripe::Core::Account"].observedProperties,
  operations: {
    create: PostV2CoreAccountsOperation,
    read: GetV2CoreAccountsIdOperation,
    update: PostV2CoreAccountsIdOperation,
  },
  removalValues: {},
  deletedResponseMeansMissing: false,
});

const stripeClaimableSandboxResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeClaimableSandboxPropsSchema,
    outputsSchema: StripeClaimableSandboxOutputsSchema,
    identify: bindStripeClaimableSandboxReadInput,
    projectOutputs: projectStripeClaimableSandboxOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Core::ClaimableSandbox"]
        .observedProperties,
    operations: {
      create: PostV2CoreClaimableSandboxesOperation,
      read: GetV2CoreClaimableSandboxesIdOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeEventDestinationResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeEventDestinationPropsSchema,
    outputsSchema: StripeEventDestinationOutputsSchema,
    identify: bindStripeEventDestinationReadInput,
    projectOutputs: projectStripeEventDestinationOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Core::EventDestination"]
        .observedProperties,
    operations: {
      create: PostV2CoreEventDestinationsOperation,
      read: GetV2CoreEventDestinationsIdOperation,
      update: PostV2CoreEventDestinationsIdOperation,
      remove: DeleteV2CoreEventDestinationsIdOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeGBBankAccountResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeGBBankAccountPropsSchema,
    outputsSchema: StripeGBBankAccountOutputsSchema,
    identify: bindStripeGBBankAccountReadInput,
    projectOutputs: projectStripeGBBankAccountOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Core::GBBankAccount"].observedProperties,
    operations: {
      create: PostV2CoreVaultGbBankAccountsOperation,
      read: GetV2CoreVaultGbBankAccountsIdOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeUSBankAccountResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeUSBankAccountPropsSchema,
    outputsSchema: StripeUSBankAccountOutputsSchema,
    identify: bindStripeUSBankAccountReadInput,
    projectOutputs: projectStripeUSBankAccountOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Core::USBankAccount"].observedProperties,
    operations: {
      create: PostV2CoreVaultUsBankAccountsOperation,
      read: GetV2CoreVaultUsBankAccountsIdOperation,
      update: PostV2CoreVaultUsBankAccountsIdOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeFinancialAddressResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeFinancialAddressPropsSchema,
    outputsSchema: StripeFinancialAddressOutputsSchema,
    identify: bindStripeFinancialAddressReadInput,
    projectOutputs: projectStripeFinancialAddressOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Money_management::FinancialAddress"]
        .observedProperties,
    operations: {
      create: PostV2MoneyManagementFinancialAddressesOperation,
      read: GetV2MoneyManagementFinancialAddressesIdOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeInboundTransferResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeInboundTransferPropsSchema,
    outputsSchema: StripeInboundTransferOutputsSchema,
    identify: bindStripeInboundTransferReadInput,
    projectOutputs: projectStripeInboundTransferOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Money_management::InboundTransfer"]
        .observedProperties,
    operations: {
      create: PostV2MoneyManagementInboundTransfersOperation,
      read: GetV2MoneyManagementInboundTransfersIdOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeOutboundPaymentResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeOutboundPaymentPropsSchema,
    outputsSchema: StripeOutboundPaymentOutputsSchema,
    identify: bindStripeOutboundPaymentReadInput,
    projectOutputs: projectStripeOutboundPaymentOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Money_management::OutboundPayment"]
        .observedProperties,
    operations: {
      create: PostV2MoneyManagementOutboundPaymentsOperation,
      read: GetV2MoneyManagementOutboundPaymentsIdOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeOutboundSetupIntentResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeOutboundSetupIntentPropsSchema,
    outputsSchema: StripeOutboundSetupIntentOutputsSchema,
    identify: bindStripeOutboundSetupIntentReadInput,
    projectOutputs: projectStripeOutboundSetupIntentOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Money_management::OutboundSetupIntent"]
        .observedProperties,
    operations: {
      create: PostV2MoneyManagementOutboundSetupIntentsOperation,
      read: GetV2MoneyManagementOutboundSetupIntentsIdOperation,
      update: PostV2MoneyManagementOutboundSetupIntentsIdOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripePayoutIntentResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripePayoutIntentPropsSchema,
    outputsSchema: StripePayoutIntentOutputsSchema,
    identify: bindStripePayoutIntentReadInput,
    projectOutputs: projectStripePayoutIntentOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Money_management::PayoutIntent"]
        .observedProperties,
    operations: {
      create: PostV2MoneyManagementPayoutIntentsOperation,
      read: GetV2MoneyManagementPayoutIntentsIdOperation,
      update: PostV2MoneyManagementPayoutIntentsIdOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeRecipientVerificationResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeRecipientVerificationPropsSchema,
    outputsSchema: StripeRecipientVerificationOutputsSchema,
    identify: bindStripeRecipientVerificationReadInput,
    projectOutputs: projectStripeRecipientVerificationOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Money_management::RecipientVerification"]
        .observedProperties,
    operations: {
      create: PostV2MoneyManagementRecipientVerificationsOperation,
      read: GetV2MoneyManagementRecipientVerificationsIdOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeAccountActivityResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeAccountActivityPropsSchema,
    outputsSchema: StripeAccountActivityOutputsSchema,
    identify: bindStripeAccountActivityReadInput,
    projectOutputs: projectStripeAccountActivityOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Signals::AccountActivity"]
        .observedProperties,
    operations: {
      create: PostV2SignalsAccountActivitiesOperation,
      read: GetV2SignalsAccountActivitiesIdOperation,
      remove: DeleteV2SignalsAccountActivitiesIdOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeAccountEvaluationResourcePolicyDefinition =
  stripeResourcePolicyDefinition({
    propsSchema: StripeAccountEvaluationPropsSchema,
    outputsSchema: StripeAccountEvaluationOutputsSchema,
    identify: bindStripeAccountEvaluationReadInput,
    projectOutputs: projectStripeAccountEvaluationOutputs,
    observedProperties:
      stripeResourceCatalog["Stripe::Signals::AccountEvaluation"]
        .observedProperties,
    operations: {
      create: PostV2SignalsAccountEvaluationsOperation,
      read: GetV2SignalsAccountEvaluationsIdOperation,
    },
    removalValues: {},
    deletedResponseMeansMissing: false,
  });

const stripeBillingConfigurationExportResourceCommandMetadataLayer =
  jsonFileResourcePolicyRegistration({
    propsSchema: StripeBillingConfigurationExportPropsSchema,
    documentSchema: StripeBillingConfigurationExportDocumentSchema,
    outputsSchema: StripeBillingConfigurationExportOutputsSchema,
    file: {
      pathProperty: "outputPath",
      pathOutput: "OutputPath",
    },
  });

/**
 * Keep this Layer in the application when removing a Stripe declaration.
 * The stack needs the saved resource type's policy to finish removal.
 * The policy is prepared when that type receives its first command.
 *
 * @see ../../../resourceCommandPolicyLayer.ts (registerResourceCommands)
 */
export const stripeGeneratedResourceCommandLayer = Layer.mergeAll(
  stripeResourcePoliciesLayer([
    stripeV1AccountResourcePolicyDefinition,
    stripeBankAccountResourcePolicyDefinition,
    stripeCardResourcePolicyDefinition,
    stripeApplePayDomainResourcePolicyDefinition,
    stripeAppsInstallResourcePolicyDefinition,
    stripeBillingAlertResourcePolicyDefinition,
    stripeBillingCreditGrantResourcePolicyDefinition,
    stripeBillingFeedbackOptionResourcePolicyDefinition,
    stripeBillingMeterResourcePolicyDefinition,
    stripeBillingPortalConfigurationResourcePolicyDefinition,
    stripeChargeResourcePolicyDefinition,
    stripeRefundResourcePolicyDefinition,
    stripeCheckoutSessionResourcePolicyDefinition,
    stripeClimateOrderResourcePolicyDefinition,
    stripeCouponResourcePolicyDefinition,
    stripeCreditNoteResourcePolicyDefinition,
    stripeCustomerResourcePolicyDefinition,
    stripeSubscriptionResourcePolicyDefinition,
    stripeTaxIdResourcePolicyDefinition,
    stripeEntitlementsFeatureResourcePolicyDefinition,
    stripeFileLinkResourcePolicyDefinition,
    stripeFinancialConnectionsSessionResourcePolicyDefinition,
    stripeForwardingRequestResourcePolicyDefinition,
    stripeIdentityVerificationSessionResourcePolicyDefinition,
    stripeInvoiceitemResourcePolicyDefinition,
    stripeInvoiceResourcePolicyDefinition,
    stripeIssuingCardholderResourcePolicyDefinition,
    stripeIssuingCardResourcePolicyDefinition,
    stripeIssuingDisputeResourcePolicyDefinition,
    stripeIssuingPersonalizationDesignResourcePolicyDefinition,
    stripePaymentIntentResourcePolicyDefinition,
    stripePaymentLinkResourcePolicyDefinition,
    stripePaymentMethodConfigurationResourcePolicyDefinition,
    stripePaymentMethodDomainResourcePolicyDefinition,
    stripePaymentMethodResourcePolicyDefinition,
    stripePayoutResourcePolicyDefinition,
    stripePlanResourcePolicyDefinition,
    stripePriceResourcePolicyDefinition,
    stripeProductCatalogTrialOfferResourcePolicyDefinition,
    stripeProductResourcePolicyDefinition,
    stripePromotionCodeResourcePolicyDefinition,
    stripeQuoteResourcePolicyDefinition,
    stripeRadarValueListItemResourcePolicyDefinition,
    stripeRadarValueListResourcePolicyDefinition,
    stripeReportingReportRunResourcePolicyDefinition,
    stripeSetupIntentResourcePolicyDefinition,
    stripeShippingRateResourcePolicyDefinition,
    stripeSourceResourcePolicyDefinition,
    stripeSubscriptionItemResourcePolicyDefinition,
    stripeSubscriptionScheduleResourcePolicyDefinition,
    stripeTaxLocationResourcePolicyDefinition,
    stripeTaxRegistrationResourcePolicyDefinition,
    stripeTaxRateResourcePolicyDefinition,
    stripeTerminalConfigurationResourcePolicyDefinition,
    stripeTerminalDeployPlanResourcePolicyDefinition,
    stripeTerminalDeviceAssetVersionResourcePolicyDefinition,
    stripeTerminalDeviceAssetResourcePolicyDefinition,
    stripeTerminalDeviceDeployGroupResourcePolicyDefinition,
    stripeTerminalLocationResourcePolicyDefinition,
    stripeTerminalReaderResourcePolicyDefinition,
    stripeTestHelpersTestClockResourcePolicyDefinition,
    stripeThreeDSecureAuthenticationResourcePolicyDefinition,
    stripeTokenResourcePolicyDefinition,
    stripeTopupResourcePolicyDefinition,
    stripeTransferResourcePolicyDefinition,
    stripeTreasuryCreditReversalResourcePolicyDefinition,
    stripeTreasuryDebitReversalResourcePolicyDefinition,
    stripeTreasuryFinancialAccountResourcePolicyDefinition,
    stripeTreasuryInboundTransferResourcePolicyDefinition,
    stripeTreasuryOutboundPaymentResourcePolicyDefinition,
    stripeTreasuryOutboundTransferResourcePolicyDefinition,
    stripeWebhookEndpointResourcePolicyDefinition,
    stripeProductCatalogImportResourcePolicyDefinition,
    stripeAccountTokenResourcePolicyDefinition,
    stripeAccountResourcePolicyDefinition,
    stripeClaimableSandboxResourcePolicyDefinition,
    stripeEventDestinationResourcePolicyDefinition,
    stripeGBBankAccountResourcePolicyDefinition,
    stripeUSBankAccountResourcePolicyDefinition,
    stripeFinancialAddressResourcePolicyDefinition,
    stripeInboundTransferResourcePolicyDefinition,
    stripeOutboundPaymentResourcePolicyDefinition,
    stripeOutboundSetupIntentResourcePolicyDefinition,
    stripePayoutIntentResourcePolicyDefinition,
    stripeRecipientVerificationResourcePolicyDefinition,
    stripeAccountActivityResourcePolicyDefinition,
    stripeAccountEvaluationResourcePolicyDefinition,
  ]),
  stripeBillingConfigurationExportResourceCommandMetadataLayer,
);
