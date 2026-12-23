import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys } from "effect/Schema";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  ArchiveMetricRequest,
  ArchiveMetricResponseContent,
  ArchivePlanRequest,
  ArchivePlanResponseContent,
  CancelSubscriptionRequest,
  CancelSubscriptionResponseContent,
  ConflictException,
  CreateAppPaymentRegistrationRequest,
  CreateAppPaymentRegistrationResponseContent,
  CreateAppRequest,
  CreateAppResponseContent,
  CreateBillingPortalSessionRequest,
  CreateBillingPortalSessionResponseContent,
  CreateMetricRequest,
  CreateMetricResponseContent,
  CreateOneTimeCheckoutSessionRequest,
  CreateOneTimeCheckoutSessionResponseContent,
  CreateOneTimePriceRequest,
  CreateOneTimePriceResponseContent,
  CreatePlanRequest,
  CreatePlanResponseContent,
  CreateSubscriptionCheckoutSessionRequest,
  CreateSubscriptionCheckoutSessionResponseContent,
  DeleteAppRequest,
  DeleteAppResponseContent,
  DeleteOneTimePriceRequest,
  DeleteThirdPartyCostRequest,
  GetAppInfraCostSummaryRequest,
  GetAppInfraCostSummaryResponseContent,
  GetAppPaymentRegistrationRequest,
  GetAppPaymentRegistrationResponseContent,
  GetAppRequest,
  GetAppResponseContent,
  GetAppRevenueSummaryRequest,
  GetAppRevenueSummaryResponseContent,
  GetAppSubscriptionSummaryRequest,
  GetAppSubscriptionSummaryResponseContent,
  GetAppUsageSummaryRequest,
  GetAppUsageSummaryResponseContent,
  GetEntitlementDecisionRequest,
  GetEntitlementDecisionResponseContent,
  GetMetricRequest,
  GetMetricResponseContent,
  GetMetricUsageRequest,
  GetMetricUsageResponseContent,
  GetOneTimePriceRequest,
  GetOneTimePriceResponseContent,
  GetPlanRecommendationRequest,
  GetPlanRecommendationResponseContent,
  GetPlanRequest,
  GetPlanResponseContent,
  GetSubscriptionHistoryRequest,
  GetSubscriptionHistoryResponseContent,
  GetSubscriptionRequest,
  GetSubscriptionResponseContent,
  GetThirdPartyCostRequest,
  GetThirdPartyCostResponseContent,
  IdempotencyConflictException,
  InternalServerException,
  InvalidConfigurationException,
  ListAppsRequest,
  ListAppsResponseContent,
  ListMetricsRequest,
  ListMetricsResponseContent,
  ListOneTimePricesRequest,
  ListOneTimePricesResponseContent,
  ListPlansRequest,
  ListPlansResponseContent,
  ListSubscriptionsRequest,
  ListSubscriptionsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ListThirdPartyCostsRequest,
  ListThirdPartyCostsResponseContent,
  PublishDraftRequest,
  PublishDraftResponseContent,
  PutAwsServiceEventRequest,
  PutAwsServiceEventResponseContent,
  PutCustomChargesRequest,
  PutCustomChargesResponseContent,
  PutEventRequest,
  PutEventResponseContent,
  PutThirdPartyCostRequest,
  PutThirdPartyCostResponseContent,
  ResourceNotFoundException,
  RevisionConflictException,
  ServiceQuotaExceededException,
  ServiceUnavailableException,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateAppPaymentRegistrationRequest,
  UpdateAppPaymentRegistrationResponseContent,
  UpdateAppRequest,
  UpdateAppResponseContent,
  UpdateMetricRequest,
  UpdateMetricResponseContent,
  UpdateOneTimePriceRequest,
  UpdateOneTimePriceResponseContent,
  UpdatePlanRequest,
  UpdatePlanResponseContent,
  ValidationException,
} from "./schemas.js";

export const appMonetizationService: AwsServiceDefinition = {
  service: "com.amazonaws.appmonetization#AWSMonetizationAIFrontEnd",
  version: "2022-07-26",
  protocol: "restJson1",
  signingName: "appmonetization",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://appmonetization.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://appmonetization.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://appmonetization.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://appmonetization.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://appmonetization.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://appmonetization.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://appmonetization-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://appmonetization-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://appmonetization-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://appmonetization-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://appmonetization-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://appmonetization-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    dualStack: [],
    fipsDualStack: [],
    custom: [
      {
        locations: [
          "aws",
          "aws-us-gov",
          "aws-cn",
          "aws-iso",
          "aws-iso-b",
          "aws-iso-f",
          "aws-eusc",
        ],
        url: "{url}",
      },
    ],
  },
};

const appMonetizationErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const appMonetizationErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const appMonetizationErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const appMonetizationErrorInvalidConfigurationException = {
  name: "InvalidConfigurationException",
  retryable: null,
  schema: InvalidConfigurationException,
};

const appMonetizationErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const appMonetizationErrorRevisionConflictException = {
  name: "RevisionConflictException",
  retryable: null,
  schema: RevisionConflictException,
};

const appMonetizationErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const appMonetizationErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const appMonetizationErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const appMonetizationErrorIdempotencyConflictException = {
  name: "IdempotencyConflictException",
  retryable: null,
  schema: IdempotencyConflictException,
};

const appMonetizationErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: {},
  schema: ServiceUnavailableException,
};

const archiveMetricOperation = () =>
  ({
    name: "ArchiveMetric",
    method: "POST",
    path: "/apps/:appId/metrics/:metricId/archive",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ArchiveMetricRequest.mapFields(pick(["metricId", "appId"])),
    },
    input: ArchiveMetricRequest,
    output: ArchiveMetricResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorConflictException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorInvalidConfigurationException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorRevisionConflictException,
      appMonetizationErrorServiceQuotaExceededException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const archivePlanOperation = () =>
  ({
    name: "ArchivePlan",
    method: "POST",
    path: "/apps/:appId/plans/:planId/archive",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ArchivePlanRequest.mapFields(pick(["appId", "planId"])),
    },
    input: ArchivePlanRequest,
    output: ArchivePlanResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorConflictException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorInvalidConfigurationException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorRevisionConflictException,
      appMonetizationErrorServiceQuotaExceededException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const cancelSubscriptionOperation = () =>
  ({
    name: "CancelSubscription",
    method: "POST",
    path: "/apps/:appId/subscriptions/:userId/cancel",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CancelSubscriptionRequest.mapFields(pick(["appId", "userId"])),
      query: CancelSubscriptionRequest.mapFields(pick(["scope"])),
      payload: CancelSubscriptionRequest.mapFields(pick(["effectiveAt"])),
    },
    input: CancelSubscriptionRequest,
    output: CancelSubscriptionResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorConflictException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const createAppOperation = () =>
  ({
    name: "CreateApp",
    method: "POST",
    path: "/apps",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateAppRequest.mapFields(
        pick(["costTracking", "clientToken", "name", "description", "tags"]),
      ),
    },
    input: CreateAppRequest,
    output: CreateAppResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorConflictException,
      appMonetizationErrorIdempotencyConflictException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorServiceQuotaExceededException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const createAppPaymentRegistrationOperation = () =>
  ({
    name: "CreateAppPaymentRegistration",
    method: "POST",
    path: "/apps/:appId/payment",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: CreateAppPaymentRegistrationRequest.mapFields(pick(["appId"])),
      query: CreateAppPaymentRegistrationRequest.mapFields(pick(["scope"])),
      payload: CreateAppPaymentRegistrationRequest.mapFields(
        pick([
          "developerAddress",
          "invoiceLogo",
          "taxRegistrations",
          "refreshUrl",
          "displayName",
          "clientToken",
          "supportPhone",
          "legalName",
          "supportEmail",
          "taxRegistrationNumber",
          "businessType",
          "returnUrl",
          "email",
        ]),
      ),
    },
    input: CreateAppPaymentRegistrationRequest,
    output: CreateAppPaymentRegistrationResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorConflictException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const createBillingPortalSessionOperation = () =>
  ({
    name: "CreateBillingPortalSession",
    method: "POST",
    path: "/apps/:appId/users/:userId/billing-portal-sessions",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: CreateBillingPortalSessionRequest.mapFields(
        pick(["appId", "userId"]),
      ),
      query: CreateBillingPortalSessionRequest.mapFields(pick(["scope"])),
      payload: CreateBillingPortalSessionRequest.mapFields(
        pick([
          "sessionDurationSeconds",
          "refreshUrl",
          "clientToken",
          "returnUrl",
        ]),
      ),
    },
    input: CreateBillingPortalSessionRequest,
    output: CreateBillingPortalSessionResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const createMetricOperation = () =>
  ({
    name: "CreateMetric",
    method: "POST",
    path: "/apps/:appId/metrics",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateMetricRequest.mapFields(pick(["appId"])),
      payload: CreateMetricRequest.mapFields(
        pick([
          "unitName",
          "clientToken",
          "name",
          "description",
          "definition",
          "eventType",
          "tags",
        ]),
      ),
    },
    input: CreateMetricRequest,
    output: CreateMetricResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorConflictException,
      appMonetizationErrorIdempotencyConflictException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorInvalidConfigurationException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorRevisionConflictException,
      appMonetizationErrorServiceQuotaExceededException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const createOneTimeCheckoutSessionOperation = () =>
  ({
    name: "CreateOneTimeCheckoutSession",
    method: "POST",
    path: "/apps/:appId/users/:userId/one-time-checkout-sessions",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: CreateOneTimeCheckoutSessionRequest.mapFields(
        pick(["appId", "userId"]),
      ),
      query: CreateOneTimeCheckoutSessionRequest.mapFields(pick(["scope"])),
      payload: CreateOneTimeCheckoutSessionRequest.mapFields(
        pick(["clientToken", "returnUrl", "items"]),
      ),
    },
    input: CreateOneTimeCheckoutSessionRequest,
    output: CreateOneTimeCheckoutSessionResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorConflictException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorServiceUnavailableException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const createOneTimePriceOperation = () =>
  ({
    name: "CreateOneTimePrice",
    method: "POST",
    path: "/apps/:appId/one-time-price",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateOneTimePriceRequest.mapFields(pick(["appId"])),
      payload: CreateOneTimePriceRequest.mapFields(
        pick(["clientToken", "definition", "tags"]),
      ),
    },
    input: CreateOneTimePriceRequest,
    output: CreateOneTimePriceResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorConflictException,
      appMonetizationErrorIdempotencyConflictException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorInvalidConfigurationException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorRevisionConflictException,
      appMonetizationErrorServiceQuotaExceededException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const createPlanOperation = () =>
  ({
    name: "CreatePlan",
    method: "POST",
    path: "/apps/:appId/plans",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreatePlanRequest.mapFields(pick(["appId"])),
      payload: CreatePlanRequest.mapFields(
        pick(["clientToken", "definition", "tags"]),
      ),
    },
    input: CreatePlanRequest,
    output: CreatePlanResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorConflictException,
      appMonetizationErrorIdempotencyConflictException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorInvalidConfigurationException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorRevisionConflictException,
      appMonetizationErrorServiceQuotaExceededException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const createSubscriptionCheckoutSessionOperation = () =>
  ({
    name: "CreateSubscriptionCheckoutSession",
    method: "POST",
    path: "/apps/:appId/users/:userId/checkout-sessions",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: CreateSubscriptionCheckoutSessionRequest.mapFields(
        pick(["appId", "userId"]),
      ),
      query: CreateSubscriptionCheckoutSessionRequest.mapFields(
        pick(["scope"]),
      ),
      payload: CreateSubscriptionCheckoutSessionRequest.mapFields(
        pick([
          "sessionDurationSeconds",
          "refreshUrl",
          "clientToken",
          "planId",
          "returnUrl",
        ]),
      ),
    },
    input: CreateSubscriptionCheckoutSessionRequest,
    output: CreateSubscriptionCheckoutSessionResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorConflictException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorServiceUnavailableException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const deleteAppOperation = () =>
  ({
    name: "DeleteApp",
    method: "DELETE",
    path: "/apps/:appId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteAppRequest.mapFields(pick(["appId"])),
      query: DeleteAppRequest.mapFields(pick(["scope"])),
      headers: DeleteAppRequest.mapFields(pick(["identifier"])).pipe(
        encodeKeys({
          identifier: "x-amz-monetization-resource-arn",
        }),
      ),
    },
    input: DeleteAppRequest,
    output: DeleteAppResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorConflictException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const deleteOneTimePriceOperation = () =>
  ({
    name: "DeleteOneTimePrice",
    method: "DELETE",
    path: "/apps/:appId/one-time-price/:oneTimePriceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteOneTimePriceRequest.mapFields(
        pick(["oneTimePriceId", "appId"]),
      ),
      query: DeleteOneTimePriceRequest.mapFields(pick(["clientToken"])),
    },
    input: DeleteOneTimePriceRequest,
    output: Empty(200),
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorConflictException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorInvalidConfigurationException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorRevisionConflictException,
      appMonetizationErrorServiceQuotaExceededException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const deleteThirdPartyCostOperation = () =>
  ({
    name: "DeleteThirdPartyCost",
    method: "DELETE",
    path: "/apps/:appId/third-party-cost/:costId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteThirdPartyCostRequest.mapFields(pick(["appId", "costId"])),
    },
    input: DeleteThirdPartyCostRequest,
    output: Empty(204),
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const getAppOperation = () =>
  ({
    name: "GetApp",
    method: "GET",
    path: "/apps/:appId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAppRequest.mapFields(pick(["appId"])),
      query: GetAppRequest.mapFields(pick(["scope"])),
      headers: GetAppRequest.mapFields(pick(["identifier"])).pipe(
        encodeKeys({
          identifier: "x-amz-monetization-resource-arn",
        }),
      ),
    },
    input: GetAppRequest,
    output: GetAppResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const getAppInfraCostSummaryOperation = () =>
  ({
    name: "GetAppInfraCostSummary",
    method: "POST",
    path: "/apps/:appId/analytics/infra-cost",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAppInfraCostSummaryRequest.mapFields(pick(["appId"])),
      query: GetAppInfraCostSummaryRequest.mapFields(pick(["scope"])),
      payload: GetAppInfraCostSummaryRequest.mapFields(
        pick(["endedAt", "costType", "startedAt", "groupBy", "filterBy"]),
      ),
    },
    input: GetAppInfraCostSummaryRequest,
    output: GetAppInfraCostSummaryResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const getAppPaymentRegistrationOperation = () =>
  ({
    name: "GetAppPaymentRegistration",
    method: "GET",
    path: "/apps/:appId/payment",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAppPaymentRegistrationRequest.mapFields(pick(["appId"])),
      query: GetAppPaymentRegistrationRequest.mapFields(pick(["scope"])),
    },
    input: GetAppPaymentRegistrationRequest,
    output: GetAppPaymentRegistrationResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const getAppRevenueSummaryOperation = () =>
  ({
    name: "GetAppRevenueSummary",
    method: "POST",
    path: "/apps/:appId/analytics/revenue",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAppRevenueSummaryRequest.mapFields(pick(["appId"])),
      query: GetAppRevenueSummaryRequest.mapFields(pick(["scope"])),
      payload: GetAppRevenueSummaryRequest.mapFields(
        pick(["period", "groupBy", "filterBy"]),
      ),
    },
    input: GetAppRevenueSummaryRequest,
    output: GetAppRevenueSummaryResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const getAppSubscriptionSummaryOperation = () =>
  ({
    name: "GetAppSubscriptionSummary",
    method: "POST",
    path: "/apps/:appId/analytics/subscription",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAppSubscriptionSummaryRequest.mapFields(pick(["appId"])),
      query: GetAppSubscriptionSummaryRequest.mapFields(pick(["scope"])),
      payload: GetAppSubscriptionSummaryRequest.mapFields(
        pick(["groupBy", "filterBy"]),
      ),
    },
    input: GetAppSubscriptionSummaryRequest,
    output: GetAppSubscriptionSummaryResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const getAppUsageSummaryOperation = () =>
  ({
    name: "GetAppUsageSummary",
    method: "POST",
    path: "/apps/:appId/analytics/usage",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAppUsageSummaryRequest.mapFields(pick(["appId"])),
      query: GetAppUsageSummaryRequest.mapFields(pick(["scope"])),
      payload: GetAppUsageSummaryRequest.mapFields(
        pick(["endedAt", "startedAt", "groupBy", "filterBy"]),
      ),
    },
    input: GetAppUsageSummaryRequest,
    output: GetAppUsageSummaryResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const getEntitlementDecisionOperation = () =>
  ({
    name: "GetEntitlementDecision",
    method: "POST",
    path: "/apps/:appId/entitlements/check",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetEntitlementDecisionRequest.mapFields(pick(["appId"])),
      payload: GetEntitlementDecisionRequest.mapFields(
        pick(["quantity", "scope", "eventType", "userId", "properties"]),
      ),
    },
    input: GetEntitlementDecisionRequest,
    output: GetEntitlementDecisionResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const getMetricOperation = () =>
  ({
    name: "GetMetric",
    method: "GET",
    path: "/apps/:appId/metrics/:metricId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetMetricRequest.mapFields(pick(["metricId", "appId"])),
      query: GetMetricRequest.mapFields(pick(["stage", "scope"])),
    },
    input: GetMetricRequest,
    output: GetMetricResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const getMetricUsageOperation = () =>
  ({
    name: "GetMetricUsage",
    method: "GET",
    path: "/apps/:appId/users/:userId/usage",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetMetricUsageRequest.mapFields(pick(["appId", "userId"])),
      query: GetMetricUsageRequest.mapFields(
        pick(["endedAt", "maxResults", "nextToken", "scope", "startedAt"]),
      ),
    },
    input: GetMetricUsageRequest,
    output: GetMetricUsageResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const getOneTimePriceOperation = () =>
  ({
    name: "GetOneTimePrice",
    method: "GET",
    path: "/apps/:appId/one-time-price/:oneTimePriceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetOneTimePriceRequest.mapFields(
        pick(["oneTimePriceId", "appId"]),
      ),
      query: GetOneTimePriceRequest.mapFields(pick(["scope"])),
    },
    input: GetOneTimePriceRequest,
    output: GetOneTimePriceResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const getPlanOperation = () =>
  ({
    name: "GetPlan",
    method: "GET",
    path: "/apps/:appId/plans/:planId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetPlanRequest.mapFields(pick(["appId", "planId"])),
      query: GetPlanRequest.mapFields(pick(["stage", "scope"])),
    },
    input: GetPlanRequest,
    output: GetPlanResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const getPlanRecommendationOperation = () =>
  ({
    name: "GetPlanRecommendation",
    method: "POST",
    path: "/plan-recommendation",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetPlanRecommendationRequest.mapFields(
        pick([
          "costs",
          "appName",
          "planOptions",
          "market",
          "features",
          "valueShare",
          "appType",
          "segment",
          "context",
          "alternatives",
          "hourlyRate",
          "valueKind",
          "actions",
        ]),
      ),
    },
    input: GetPlanRecommendationRequest,
    output: GetPlanRecommendationResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const getSubscriptionOperation = () =>
  ({
    name: "GetSubscription",
    method: "GET",
    path: "/apps/:appId/subscriptions/:userId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetSubscriptionRequest.mapFields(pick(["appId", "userId"])),
      query: GetSubscriptionRequest.mapFields(pick(["scope"])),
    },
    input: GetSubscriptionRequest,
    output: GetSubscriptionResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const getSubscriptionHistoryOperation = () =>
  ({
    name: "GetSubscriptionHistory",
    method: "GET",
    path: "/apps/:appId/subscriptions/:userId/history",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetSubscriptionHistoryRequest.mapFields(
        pick(["appId", "userId"]),
      ),
      query: GetSubscriptionHistoryRequest.mapFields(
        pick([
          "effectiveBefore",
          "maxResults",
          "nextToken",
          "scope",
          "effectiveAfter",
        ]),
      ),
    },
    input: GetSubscriptionHistoryRequest,
    output: GetSubscriptionHistoryResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const getThirdPartyCostOperation = () =>
  ({
    name: "GetThirdPartyCost",
    method: "GET",
    path: "/apps/:appId/third-party-cost/:costId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetThirdPartyCostRequest.mapFields(pick(["appId", "costId"])),
    },
    input: GetThirdPartyCostRequest,
    output: GetThirdPartyCostResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const listAppsOperation = () =>
  ({
    name: "ListApps",
    method: "GET",
    path: "/apps",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListAppsRequest.mapFields(pick(["maxResults", "nextToken"])),
    },
    input: ListAppsRequest,
    output: ListAppsResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const listMetricsOperation = () =>
  ({
    name: "ListMetrics",
    method: "GET",
    path: "/apps/:appId/metrics",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListMetricsRequest.mapFields(pick(["appId"])),
      query: ListMetricsRequest.mapFields(
        pick(["stage", "maxResults", "nextToken", "scope"]),
      ),
    },
    input: ListMetricsRequest,
    output: ListMetricsResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const listOneTimePricesOperation = () =>
  ({
    name: "ListOneTimePrices",
    method: "GET",
    path: "/apps/:appId/one-time-price",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListOneTimePricesRequest.mapFields(pick(["appId"])),
      query: ListOneTimePricesRequest.mapFields(
        pick(["stage", "maxResults", "nextToken", "scope"]),
      ),
    },
    input: ListOneTimePricesRequest,
    output: ListOneTimePricesResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const listPlansOperation = () =>
  ({
    name: "ListPlans",
    method: "GET",
    path: "/apps/:appId/plans",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListPlansRequest.mapFields(pick(["appId"])),
      query: ListPlansRequest.mapFields(
        pick(["stage", "maxResults", "nextToken", "scope"]),
      ),
    },
    input: ListPlansRequest,
    output: ListPlansResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const listSubscriptionsOperation = () =>
  ({
    name: "ListSubscriptions",
    method: "GET",
    path: "/apps/:appId/subscriptions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListSubscriptionsRequest.mapFields(pick(["appId"])),
      query: ListSubscriptionsRequest.mapFields(
        pick(["maxResults", "nextToken", "scope"]),
      ),
    },
    input: ListSubscriptionsRequest,
    output: ListSubscriptionsResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListTagsForResourceRequest.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const listThirdPartyCostsOperation = () =>
  ({
    name: "ListThirdPartyCosts",
    method: "GET",
    path: "/apps/:appId/third-party-cost",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListThirdPartyCostsRequest.mapFields(pick(["appId"])),
      query: ListThirdPartyCostsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListThirdPartyCostsRequest,
    output: ListThirdPartyCostsResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const publishDraftOperation = () =>
  ({
    name: "PublishDraft",
    method: "POST",
    path: "/apps/:appId/publish",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PublishDraftRequest.mapFields(pick(["appId"])),
    },
    input: PublishDraftRequest,
    output: PublishDraftResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorConflictException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorInvalidConfigurationException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorServiceQuotaExceededException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const putAwsServiceEventOperation = () =>
  ({
    name: "PutAwsServiceEvent",
    method: "POST",
    path: "/apps/:appId/service-events",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: PutAwsServiceEventRequest.mapFields(pick(["appId"])),
      query: PutAwsServiceEventRequest.mapFields(pick(["scope"])),
      payload: PutAwsServiceEventRequest.mapFields(
        pick([
          "awsRegion",
          "quantity",
          "clientToken",
          "service",
          "userId",
          "operation",
          "properties",
          "timestamp",
        ]),
      ),
    },
    input: PutAwsServiceEventRequest,
    output: PutAwsServiceEventResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorConflictException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const putCustomChargesOperation = () =>
  ({
    name: "PutCustomCharges",
    method: "PUT",
    path: "/apps/:appId/users/:userId/custom-charges",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutCustomChargesRequest.mapFields(pick(["appId", "userId"])),
      query: PutCustomChargesRequest.mapFields(pick(["scope"])),
      payload: PutCustomChargesRequest.mapFields(pick(["charges"])),
    },
    input: PutCustomChargesRequest,
    output: PutCustomChargesResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorConflictException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorServiceQuotaExceededException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const putEventOperation = () =>
  ({
    name: "PutEvent",
    method: "POST",
    path: "/apps/:appId/events",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutEventRequest.mapFields(pick(["appId"])),
      query: PutEventRequest.mapFields(pick(["scope"])),
      payload: PutEventRequest.mapFields(
        pick([
          "quantity",
          "clientToken",
          "eventType",
          "userId",
          "properties",
          "timestamp",
        ]),
      ),
    },
    input: PutEventRequest,
    output: PutEventResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const putThirdPartyCostOperation = () =>
  ({
    name: "PutThirdPartyCost",
    method: "POST",
    path: "/apps/:appId/third-party-cost",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutThirdPartyCostRequest.mapFields(pick(["appId"])),
      payload: PutThirdPartyCostRequest.mapFields(
        pick([
          "effectiveTo",
          "amount",
          "clientToken",
          "costId",
          "description",
          "currency",
          "label",
          "effectiveFrom",
          "frequency",
        ]),
      ),
    },
    input: PutThirdPartyCostRequest,
    output: PutThirdPartyCostResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorConflictException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:resourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: TagResourceRequest.mapFields(pick(["resourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(204),
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorConflictException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:resourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: UntagResourceRequest.mapFields(pick(["resourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(204),
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorConflictException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const updateAppOperation = () =>
  ({
    name: "UpdateApp",
    method: "PUT",
    path: "/apps/:appId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateAppRequest.mapFields(pick(["appId"])),
      query: UpdateAppRequest.mapFields(pick(["scope"])),
      headers: UpdateAppRequest.mapFields(pick(["identifier"])).pipe(
        encodeKeys({
          identifier: "x-amz-monetization-resource-arn",
        }),
      ),
      payload: UpdateAppRequest.mapFields(
        pick(["costTracking", "name", "description"]),
      ),
    },
    input: UpdateAppRequest,
    output: UpdateAppResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorConflictException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const updateAppPaymentRegistrationOperation = () =>
  ({
    name: "UpdateAppPaymentRegistration",
    method: "PATCH",
    path: "/apps/:appId/payment",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateAppPaymentRegistrationRequest.mapFields(pick(["appId"])),
      query: UpdateAppPaymentRegistrationRequest.mapFields(pick(["scope"])),
      payload: UpdateAppPaymentRegistrationRequest.mapFields(
        pick([
          "legalName",
          "developerAddress",
          "supportEmail",
          "invoiceLogo",
          "taxRegistrations",
          "displayName",
          "supportPhone",
          "taxRegistrationNumber",
          "paymentRegistrationId",
          "email",
        ]),
      ),
    },
    input: UpdateAppPaymentRegistrationRequest,
    output: UpdateAppPaymentRegistrationResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorConflictException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const updateMetricOperation = () =>
  ({
    name: "UpdateMetric",
    method: "PUT",
    path: "/apps/:appId/metrics/:metricId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateMetricRequest.mapFields(pick(["metricId", "appId"])),
      payload: UpdateMetricRequest.mapFields(
        pick(["unitName", "name", "description", "definition", "eventType"]),
      ),
    },
    input: UpdateMetricRequest,
    output: UpdateMetricResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorConflictException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorInvalidConfigurationException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorRevisionConflictException,
      appMonetizationErrorServiceQuotaExceededException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const updateOneTimePriceOperation = () =>
  ({
    name: "UpdateOneTimePrice",
    method: "PUT",
    path: "/apps/:appId/one-time-price/:oneTimePriceId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateOneTimePriceRequest.mapFields(
        pick(["oneTimePriceId", "appId"]),
      ),
      payload: UpdateOneTimePriceRequest.mapFields(
        pick(["clientToken", "definition"]),
      ),
    },
    input: UpdateOneTimePriceRequest,
    output: UpdateOneTimePriceResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorConflictException,
      appMonetizationErrorIdempotencyConflictException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorInvalidConfigurationException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorRevisionConflictException,
      appMonetizationErrorServiceQuotaExceededException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

const updatePlanOperation = () =>
  ({
    name: "UpdatePlan",
    method: "PUT",
    path: "/apps/:appId/plans/:planId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdatePlanRequest.mapFields(pick(["appId", "planId"])),
      payload: UpdatePlanRequest.mapFields(pick(["definition"])),
    },
    input: UpdatePlanRequest,
    output: UpdatePlanResponseContent,
    errors: [
      appMonetizationErrorAccessDeniedException,
      appMonetizationErrorConflictException,
      appMonetizationErrorInternalServerException,
      appMonetizationErrorInvalidConfigurationException,
      appMonetizationErrorResourceNotFoundException,
      appMonetizationErrorRevisionConflictException,
      appMonetizationErrorServiceQuotaExceededException,
      appMonetizationErrorThrottlingException,
      appMonetizationErrorValidationException,
    ],
  }) as const;

/** Archives a metric, removing its definition from the app's draft configuration. The removal takes effect on the next call to PublishDraft. Already-recorded usage events and usage history are retained; archiving only stops the metric from aggregating further usage. Any plan quota or usage pack keyed to the metric is removed with it. If the metric was published, its metric ID and display name are permanently retired and cannot be reused. */
export const makeArchiveMetric = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(archiveMetricOperation()),
  );

/** Archives a plan, removing it from the app's draft configuration so that it can no longer be subscribed to. The removal takes effect on the next call to PublishDraft. Existing subscriptions to the plan are unaffected, and the plan's display name is freed for reuse. The plan's included quotas are removed with it. */
export const makeArchivePlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(archivePlanOperation()),
  );

/** Cancels a user's subscription at the end of the current billing period. */
export const makeCancelSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(cancelSubscriptionOperation()),
  );

/** Creates an app. AWS App Monetization assigns a unique app identifier. This operation is idempotent: a repeated request with the same clientToken returns the app created by the original request. */
export const makeCreateApp = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(createAppOperation()),
  );

/** Creates a hosted URL that an app owner uses to register payment and tax details. */
export const makeCreateAppPaymentRegistration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(
      createAppPaymentRegistrationOperation(),
    ),
  );

/** Opens the AWS App Monetization hosted customer billing portal for a user. This operation returns the billing portal URL that your application redirects the user's browser to. No state is persisted. */
export const makeCreateBillingPortalSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(
      createBillingPortalSessionOperation(),
    ),
  );

/** Creates a usage metric definition for an app. A metric beyond the Metrics per app quota is refused with ServiceQuotaExceededException. */
export const makeCreateMetric = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(createMetricOperation()),
  );

/** Creates a checkout session for a one-time purchase of usage packs or add-ons against the user's current subscription, or against the app when the user has no subscription. A one-time purchase always requires payment, so the response returns a checkout URL and a checkout session identifier. To subscribe a user to a plan or change the user's plan, use CreateSubscriptionCheckoutSession. */
export const makeCreateOneTimeCheckoutSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(
      createOneTimeCheckoutSessionOperation(),
    ),
  );

/** Creates a one-time price for an app. The one-time price exists on the draft (DRAFT) offering until published. */
export const makeCreateOneTimePrice = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(createOneTimePriceOperation()),
  );

/** Creates a pricing plan for an app. The plan's identifier is not supplied in the request; AWS App Monetization mints a server-generated planId and returns it on the created plan. The new plan exists on the draft (DRAFT) offering until it is published with PublishDraft. */
export const makeCreatePlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(createPlanOperation()),
  );

/** Subscribes a user to a plan or changes the user's current plan. The response returns exactly one outcome: payment is required (a checkout URL is returned), payment is not required (an effective date is returned), or, when no plan identifier is provided, plan selection is required (the hosted pricing page URL is returned). To make a one-time purchase of usage packs or add-ons, use CreateOneTimeCheckoutSession. */
export const makeCreateSubscriptionCheckoutSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(
      createSubscriptionCheckoutSessionOperation(),
    ),
  );

/** Deletes an app. If the app's published offering still has plans or metrics, the request fails with a `ConflictException`. Deleting an app that no longer exists returns a `ResourceNotFoundException`. */
export const makeDeleteApp = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(deleteAppOperation()),
  );

/** Deletes a one-time price from an app. This operation is idempotent. Success means AWS accepted the request. */
export const makeDeleteOneTimePrice = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(deleteOneTimePriceOperation()),
  );

/** Removes a third-party cost. This operation is idempotent: removing a cost that is already absent still succeeds. A missing or unauthorized parent app returns a ResourceNotFoundException. Success means AWS accepted the request. */
export const makeDeleteThirdPartyCost = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(deleteThirdPartyCostOperation()),
  );

/** Returns the details of an app. */
export const makeGetApp = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(getAppOperation()),
  );

/** Returns infrastructure cost for an app, grouped by service (the default), user, or time. To use this operation, you must also have permission for ce:GetCostAndUsage on your primary billing view. */
export const makeGetAppInfraCostSummary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(
      getAppInfraCostSummaryOperation(),
    ),
  );

/** Returns the current payment registration status and seller profile for an app. */
export const makeGetAppPaymentRegistration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(
      getAppPaymentRegistrationOperation(),
    ),
  );

/** Returns billed revenue for an app for a billing period, grouped by plan. */
export const makeGetAppRevenueSummary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(getAppRevenueSummaryOperation()),
  );

/** Returns subscription counts for an app, grouped by status (the default) or by plan. The summary contains no subscriber personally identifiable information. */
export const makeGetAppSubscriptionSummary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(
      getAppSubscriptionSummaryOperation(),
    ),
  );

/** Returns usage for an app, grouped by metric (the default), user, or time. */
export const makeGetAppUsageSummary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(getAppUsageSummaryOperation()),
  );

/** Returns an entitlement decision for a user action, indicating whether the action is allowed and why. It takes the pending event's quantity and properties so the check sizes the decision per metric the way PutEvent counts the event: it applies each metric's filter to the properties, counts 1 for a COUNT metric, and reads the summed or maxed field value for a SUM or MAX metric. The decision is DENY when usage already reached the limit, or when folding this event in would push it past (a SUM or COUNT metric adds the increment to current usage, a MAX metric takes the larger of the two). Send the same eventType, quantity and properties you will send on the event: the check applies the rules PutEvent applies to that event. A SUM or MAX metric that reads a property rejects the check with a ValidationException when the property is missing or not a plain decimal, including when properties are omitted or sent as {}; a metric filter matches only properties that are present, so a filtered metric is skipped for an event with no properties, as PutEvent skips it. It is idempotent, and it may create the user's default-plan subscription on first use. */
export const makeGetEntitlementDecision = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(
      getEntitlementDecisionOperation(),
    ),
  );

/** Returns the details of a metric. */
export const makeGetMetric = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(getMetricOperation()),
  );

/** Returns a user's raw per-metric usage over a caller-supplied window. Usage is aggregated by event time with each metric's aggregation function: summed or counted, or the largest value for a MAX metric, in the environment the scope selects (the live app or its sandbox). It returns usage only: it does not resolve the user's plan, apply quota, or attribute usage to a plan. Combine it with GetSubscriptionHistory to compute charges for each plan the user was on, or compare it against a plan's allowance to make an entitlement decision. Usage is read at hour resolution: startedAt is floored to its hour and endedAt is rounded up to the next hour boundary, so the window read can be wider than the requested one. Paginated over the app's metric set: one page of per-metric usage per call, continued with nextToken. The window is fixed across a pagination sequence. This call returns one page. Use getMetricUsagePages to read subsequent pages. */
export const makeGetMetricUsage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(getMetricUsageOperation()),
  );

/** Returns the details of a one-time price. */
export const makeGetOneTimePrice = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(getOneTimePriceOperation()),
  );

/** Returns the details of a plan. */
export const makeGetPlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(getPlanOperation()),
  );

/** Returns a recommended pricing model and plan set for an app, calculated from the billable actions, costs, customer types, alternatives and preferences in the request. Built to be called by an agent working with the developer: most inputs are estimates the agent gathers from the app's code and from the developer (who the users are, what an action saves them, what it costs to serve), and each optional member's documentation says what its absence means, so send only the inputs you have a basis for. Stateless: nothing is stored, no app is required, and repeating a request returns the same recommendation unless the service has been updated in between. Every response carries the rendered texts summary and details. Smallest call (MEDIUM confidence): {"segment":"CONSUMER","appType":"DAILY_WORKFLOW","actions":[{"unitCost":0.02,"typicalMonthlyUsage":30,"valuePerUse":0.40}]}. */
export const makeGetPlanRecommendation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(getPlanRecommendationOperation()),
  );

/** Returns a user's current subscription and any pending change. */
export const makeGetSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(getSubscriptionOperation()),
  );

/** Returns the historical subscription records for a user. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use getSubscriptionHistoryPages to read subsequent pages. */
export const makeGetSubscriptionHistory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(
      getSubscriptionHistoryOperation(),
    ),
  );

/** Returns a single third-party cost by its identifier. An unknown cost identifier returns a ResourceNotFoundException. */
export const makeGetThirdPartyCost = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(getThirdPartyCostOperation()),
  );

/** Returns the apps owned by the caller. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listAppsPages to read subsequent pages. */
export const makeListApps = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(listAppsOperation()),
  );

/** Returns the metrics for an app. Returns a paginated list; we recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listMetricsPages to read subsequent pages. */
export const makeListMetrics = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(listMetricsOperation()),
  );

/** Lists the one-time prices for an app. Returns a paginated list; use the nextToken value to retrieve additional pages. This call returns one page. Use listOneTimePricesPages to read subsequent pages. */
export const makeListOneTimePrices = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(listOneTimePricesOperation()),
  );

/** Returns the plans for an app. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listPlansPages to read subsequent pages. */
export const makeListPlans = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(listPlansOperation()),
  );

/** Returns the subscriptions for an app. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listSubscriptionsPages to read subsequent pages. */
export const makeListSubscriptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(listSubscriptionsOperation()),
  );

/** Lists the tags on an app, pricing plan, billing metric or one-time price. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(listTagsForResourceOperation()),
  );

/** Returns the third-party costs for an app. To calculate a total, sum the amount of the returned items; the costs are not prorated. Returns a paginated list; we recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listThirdPartyCostsPages to read subsequent pages. */
export const makeListThirdPartyCosts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(listThirdPartyCostsOperation()),
  );

/** Publishes the app's current draft configuration to live in a single atomic operation. The published configuration includes all plans, metrics, capabilities, usage packs, add-ons, and free trials. A draft with more plans than the Published plans per app quota allows is refused with ServiceQuotaExceededException. */
export const makePublishDraft = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(publishDraftOperation()),
  );

/** Records an AWS service usage event for cost attribution. The event is accepted and processed asynchronously. */
export const makePutAwsServiceEvent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(putAwsServiceEventOperation()),
  );

/** Adds charges that you compute to the end user's next subscription invoice. The charges go to the billing period of the user's current subscription that contains the current time. You don't specify a period. Each charge has a `chargeId` that you choose. If you submit a `chargeId` again in the same billing period, the existing charge is replaced instead of added again. A `chargeId` belongs to the first billing period that accepts it, so use a value that is unique for this user across all billing periods, such as a UUID or your own invoice line ID. The request succeeds or fails as a whole: either every charge is accepted or none is. A successful response means that every charge was accepted. If you submit a `chargeId` after its billing period has ended, the request fails with a `ConflictException`. The charge is already recorded. Don't submit it again under a new `chargeId`, because that bills it twice. A billing period holds at most 100 `chargeId` values for each user. If a request would exceed 100, it fails with a `ServiceQuotaExceededException`. Submitting a `chargeId` that is already in the period doesn't count toward the limit. */
export const makePutCustomCharges = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(putCustomChargesOperation()),
  );

/** Records a usage event for a user of an app. Usage events are the raw input that metrics aggregate. */
export const makePutEvent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(putEventOperation()),
  );

/** Adds or updates a seller-declared third-party (non-AWS) monthly cost for an app. Omit the cost identifier to create a new cost, or supply an existing cost identifier to update it in place. The amount is a flat monthly value, and currency defaults to USD when omitted. */
export const makePutThirdPartyCost = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(putThirdPartyCostOperation()),
  );

/** Adds or overwrites tags on an app, pricing plan, billing metric or one-time price. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(tagResourceOperation()),
  );

/** Removes tags from an app, pricing plan, billing metric or one-time price. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(untagResourceOperation()),
  );

/** Updates an existing app. This operation is idempotent. */
export const makeUpdateApp = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(updateAppOperation()),
  );

/** Updates the payment and tax details on an app's payment registration. */
export const makeUpdateAppPaymentRegistration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(
      updateAppPaymentRegistrationOperation(),
    ),
  );

/** Updates an existing metric. Only a draft metric, one that has never been published, can be modified. After a metric is published, every field is frozen and any update is rejected with a ConflictException. To change a published metric, archive it and create a new metric. */
export const makeUpdateMetric = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(updateMetricOperation()),
  );

/** Updates the definition of a one-time price. This operation is idempotent. */
export const makeUpdateOneTimePrice = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(updateOneTimePriceOperation()),
  );

/** Updates an existing plan. Only a draft plan, one that has never been published, can be modified. After a plan is published, all of its fields are frozen and any update is rejected with a ConflictException. To change the terms of a published plan, archive it and create a new plan. */
export const makeUpdatePlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appMonetizationService)(updatePlanOperation()),
  );

/** The makeAppMonetizationClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAppMonetizationClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(appMonetizationService);
    const bindOperationPages = aws.bindOperationPages(appMonetizationService);
    const getMetricUsageOperationDefinition = getMetricUsageOperation();
    const getSubscriptionHistoryOperationDefinition =
      getSubscriptionHistoryOperation();
    const listAppsOperationDefinition = listAppsOperation();
    const listMetricsOperationDefinition = listMetricsOperation();
    const listOneTimePricesOperationDefinition = listOneTimePricesOperation();
    const listPlansOperationDefinition = listPlansOperation();
    const listSubscriptionsOperationDefinition = listSubscriptionsOperation();
    const listThirdPartyCostsOperationDefinition =
      listThirdPartyCostsOperation();
    return {
      /** Archives a metric, removing its definition from the app's draft configuration. The removal takes effect on the next call to PublishDraft. Already-recorded usage events and usage history are retained; archiving only stops the metric from aggregating further usage. Any plan quota or usage pack keyed to the metric is removed with it. If the metric was published, its metric ID and display name are permanently retired and cannot be reused. */
      archiveMetric: bindOperation(archiveMetricOperation()),
      /** Archives a plan, removing it from the app's draft configuration so that it can no longer be subscribed to. The removal takes effect on the next call to PublishDraft. Existing subscriptions to the plan are unaffected, and the plan's display name is freed for reuse. The plan's included quotas are removed with it. */
      archivePlan: bindOperation(archivePlanOperation()),
      /** Cancels a user's subscription at the end of the current billing period. */
      cancelSubscription: bindOperation(cancelSubscriptionOperation()),
      /** Creates an app. AWS App Monetization assigns a unique app identifier. This operation is idempotent: a repeated request with the same clientToken returns the app created by the original request. */
      createApp: bindOperation(createAppOperation()),
      /** Creates a hosted URL that an app owner uses to register payment and tax details. */
      createAppPaymentRegistration: bindOperation(
        createAppPaymentRegistrationOperation(),
      ),
      /** Opens the AWS App Monetization hosted customer billing portal for a user. This operation returns the billing portal URL that your application redirects the user's browser to. No state is persisted. */
      createBillingPortalSession: bindOperation(
        createBillingPortalSessionOperation(),
      ),
      /** Creates a usage metric definition for an app. A metric beyond the Metrics per app quota is refused with ServiceQuotaExceededException. */
      createMetric: bindOperation(createMetricOperation()),
      /** Creates a checkout session for a one-time purchase of usage packs or add-ons against the user's current subscription, or against the app when the user has no subscription. A one-time purchase always requires payment, so the response returns a checkout URL and a checkout session identifier. To subscribe a user to a plan or change the user's plan, use CreateSubscriptionCheckoutSession. */
      createOneTimeCheckoutSession: bindOperation(
        createOneTimeCheckoutSessionOperation(),
      ),
      /** Creates a one-time price for an app. The one-time price exists on the draft (DRAFT) offering until published. */
      createOneTimePrice: bindOperation(createOneTimePriceOperation()),
      /** Creates a pricing plan for an app. The plan's identifier is not supplied in the request; AWS App Monetization mints a server-generated planId and returns it on the created plan. The new plan exists on the draft (DRAFT) offering until it is published with PublishDraft. */
      createPlan: bindOperation(createPlanOperation()),
      /** Subscribes a user to a plan or changes the user's current plan. The response returns exactly one outcome: payment is required (a checkout URL is returned), payment is not required (an effective date is returned), or, when no plan identifier is provided, plan selection is required (the hosted pricing page URL is returned). To make a one-time purchase of usage packs or add-ons, use CreateOneTimeCheckoutSession. */
      createSubscriptionCheckoutSession: bindOperation(
        createSubscriptionCheckoutSessionOperation(),
      ),
      /** Deletes an app. If the app's published offering still has plans or metrics, the request fails with a `ConflictException`. Deleting an app that no longer exists returns a `ResourceNotFoundException`. */
      deleteApp: bindOperation(deleteAppOperation()),
      /** Deletes a one-time price from an app. This operation is idempotent. Success means AWS accepted the request. */
      deleteOneTimePrice: bindOperation(deleteOneTimePriceOperation()),
      /** Removes a third-party cost. This operation is idempotent: removing a cost that is already absent still succeeds. A missing or unauthorized parent app returns a ResourceNotFoundException. Success means AWS accepted the request. */
      deleteThirdPartyCost: bindOperation(deleteThirdPartyCostOperation()),
      /** Returns the details of an app. */
      getApp: bindOperation(getAppOperation()),
      /** Returns infrastructure cost for an app, grouped by service (the default), user, or time. To use this operation, you must also have permission for ce:GetCostAndUsage on your primary billing view. */
      getAppInfraCostSummary: bindOperation(getAppInfraCostSummaryOperation()),
      /** Returns the current payment registration status and seller profile for an app. */
      getAppPaymentRegistration: bindOperation(
        getAppPaymentRegistrationOperation(),
      ),
      /** Returns billed revenue for an app for a billing period, grouped by plan. */
      getAppRevenueSummary: bindOperation(getAppRevenueSummaryOperation()),
      /** Returns subscription counts for an app, grouped by status (the default) or by plan. The summary contains no subscriber personally identifiable information. */
      getAppSubscriptionSummary: bindOperation(
        getAppSubscriptionSummaryOperation(),
      ),
      /** Returns usage for an app, grouped by metric (the default), user, or time. */
      getAppUsageSummary: bindOperation(getAppUsageSummaryOperation()),
      /** Returns an entitlement decision for a user action, indicating whether the action is allowed and why. It takes the pending event's quantity and properties so the check sizes the decision per metric the way PutEvent counts the event: it applies each metric's filter to the properties, counts 1 for a COUNT metric, and reads the summed or maxed field value for a SUM or MAX metric. The decision is DENY when usage already reached the limit, or when folding this event in would push it past (a SUM or COUNT metric adds the increment to current usage, a MAX metric takes the larger of the two). Send the same eventType, quantity and properties you will send on the event: the check applies the rules PutEvent applies to that event. A SUM or MAX metric that reads a property rejects the check with a ValidationException when the property is missing or not a plain decimal, including when properties are omitted or sent as {}; a metric filter matches only properties that are present, so a filtered metric is skipped for an event with no properties, as PutEvent skips it. It is idempotent, and it may create the user's default-plan subscription on first use. */
      getEntitlementDecision: bindOperation(getEntitlementDecisionOperation()),
      /** Returns the details of a metric. */
      getMetric: bindOperation(getMetricOperation()),
      /** Returns a user's raw per-metric usage over a caller-supplied window. Usage is aggregated by event time with each metric's aggregation function: summed or counted, or the largest value for a MAX metric, in the environment the scope selects (the live app or its sandbox). It returns usage only: it does not resolve the user's plan, apply quota, or attribute usage to a plan. Combine it with GetSubscriptionHistory to compute charges for each plan the user was on, or compare it against a plan's allowance to make an entitlement decision. Usage is read at hour resolution: startedAt is floored to its hour and endedAt is rounded up to the next hour boundary, so the window read can be wider than the requested one. Paginated over the app's metric set: one page of per-metric usage per call, continued with nextToken. The window is fixed across a pagination sequence. This call returns one page. Use getMetricUsagePages to read subsequent pages. */
      getMetricUsage: bindOperation(getMetricUsageOperationDefinition),
      /** Returns the details of a one-time price. */
      getOneTimePrice: bindOperation(getOneTimePriceOperation()),
      /** Returns the details of a plan. */
      getPlan: bindOperation(getPlanOperation()),
      /** Returns a recommended pricing model and plan set for an app, calculated from the billable actions, costs, customer types, alternatives and preferences in the request. Built to be called by an agent working with the developer: most inputs are estimates the agent gathers from the app's code and from the developer (who the users are, what an action saves them, what it costs to serve), and each optional member's documentation says what its absence means, so send only the inputs you have a basis for. Stateless: nothing is stored, no app is required, and repeating a request returns the same recommendation unless the service has been updated in between. Every response carries the rendered texts summary and details. Smallest call (MEDIUM confidence): {"segment":"CONSUMER","appType":"DAILY_WORKFLOW","actions":[{"unitCost":0.02,"typicalMonthlyUsage":30,"valuePerUse":0.40}]}. */
      getPlanRecommendation: bindOperation(getPlanRecommendationOperation()),
      /** Returns a user's current subscription and any pending change. */
      getSubscription: bindOperation(getSubscriptionOperation()),
      /** Returns the historical subscription records for a user. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use getSubscriptionHistoryPages to read subsequent pages. */
      getSubscriptionHistory: bindOperation(
        getSubscriptionHistoryOperationDefinition,
      ),
      /** Returns a single third-party cost by its identifier. An unknown cost identifier returns a ResourceNotFoundException. */
      getThirdPartyCost: bindOperation(getThirdPartyCostOperation()),
      /** Returns the apps owned by the caller. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listAppsPages to read subsequent pages. */
      listApps: bindOperation(listAppsOperationDefinition),
      /** Returns the metrics for an app. Returns a paginated list; we recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listMetricsPages to read subsequent pages. */
      listMetrics: bindOperation(listMetricsOperationDefinition),
      /** Lists the one-time prices for an app. Returns a paginated list; use the nextToken value to retrieve additional pages. This call returns one page. Use listOneTimePricesPages to read subsequent pages. */
      listOneTimePrices: bindOperation(listOneTimePricesOperationDefinition),
      /** Returns the plans for an app. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listPlansPages to read subsequent pages. */
      listPlans: bindOperation(listPlansOperationDefinition),
      /** Returns the subscriptions for an app. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listSubscriptionsPages to read subsequent pages. */
      listSubscriptions: bindOperation(listSubscriptionsOperationDefinition),
      /** Lists the tags on an app, pricing plan, billing metric or one-time price. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Returns the third-party costs for an app. To calculate a total, sum the amount of the returned items; the costs are not prorated. Returns a paginated list; we recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listThirdPartyCostsPages to read subsequent pages. */
      listThirdPartyCosts: bindOperation(
        listThirdPartyCostsOperationDefinition,
      ),
      /** Publishes the app's current draft configuration to live in a single atomic operation. The published configuration includes all plans, metrics, capabilities, usage packs, add-ons, and free trials. A draft with more plans than the Published plans per app quota allows is refused with ServiceQuotaExceededException. */
      publishDraft: bindOperation(publishDraftOperation()),
      /** Records an AWS service usage event for cost attribution. The event is accepted and processed asynchronously. */
      putAwsServiceEvent: bindOperation(putAwsServiceEventOperation()),
      /** Adds charges that you compute to the end user's next subscription invoice. The charges go to the billing period of the user's current subscription that contains the current time. You don't specify a period. Each charge has a `chargeId` that you choose. If you submit a `chargeId` again in the same billing period, the existing charge is replaced instead of added again. A `chargeId` belongs to the first billing period that accepts it, so use a value that is unique for this user across all billing periods, such as a UUID or your own invoice line ID. The request succeeds or fails as a whole: either every charge is accepted or none is. A successful response means that every charge was accepted. If you submit a `chargeId` after its billing period has ended, the request fails with a `ConflictException`. The charge is already recorded. Don't submit it again under a new `chargeId`, because that bills it twice. A billing period holds at most 100 `chargeId` values for each user. If a request would exceed 100, it fails with a `ServiceQuotaExceededException`. Submitting a `chargeId` that is already in the period doesn't count toward the limit. */
      putCustomCharges: bindOperation(putCustomChargesOperation()),
      /** Records a usage event for a user of an app. Usage events are the raw input that metrics aggregate. */
      putEvent: bindOperation(putEventOperation()),
      /** Adds or updates a seller-declared third-party (non-AWS) monthly cost for an app. Omit the cost identifier to create a new cost, or supply an existing cost identifier to update it in place. The amount is a flat monthly value, and currency defaults to USD when omitted. */
      putThirdPartyCost: bindOperation(putThirdPartyCostOperation()),
      /** Adds or overwrites tags on an app, pricing plan, billing metric or one-time price. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from an app, pricing plan, billing metric or one-time price. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an existing app. This operation is idempotent. */
      updateApp: bindOperation(updateAppOperation()),
      /** Updates the payment and tax details on an app's payment registration. */
      updateAppPaymentRegistration: bindOperation(
        updateAppPaymentRegistrationOperation(),
      ),
      /** Updates an existing metric. Only a draft metric, one that has never been published, can be modified. After a metric is published, every field is frozen and any update is rejected with a ConflictException. To change a published metric, archive it and create a new metric. */
      updateMetric: bindOperation(updateMetricOperation()),
      /** Updates the definition of a one-time price. This operation is idempotent. */
      updateOneTimePrice: bindOperation(updateOneTimePriceOperation()),
      /** Updates an existing plan. Only a draft plan, one that has never been published, can be modified. After a plan is published, all of its fields are frozen and any update is rejected with a ConflictException. To change the terms of a published plan, archive it and create a new plan. */
      updatePlan: bindOperation(updatePlanOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getMetricUsagePages: bindOperationPages(
        getMetricUsageOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getSubscriptionHistoryPages: bindOperationPages(
        getSubscriptionHistoryOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAppsPages: bindOperationPages(listAppsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMetricsPages: bindOperationPages(listMetricsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOneTimePricesPages: bindOperationPages(
        listOneTimePricesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPlansPages: bindOperationPages(listPlansOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSubscriptionsPages: bindOperationPages(
        listSubscriptionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listThirdPartyCostsPages: bindOperationPages(
        listThirdPartyCostsOperationDefinition,
      ),
    };
  },
);
