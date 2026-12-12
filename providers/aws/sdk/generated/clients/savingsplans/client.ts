import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  CreateSavingsPlanRequest as Schemas_CreateSavingsPlanRequest,
  CreateSavingsPlanResponseContent as Schemas_CreateSavingsPlanResponseContent,
  DeleteQueuedSavingsPlanRequest as Schemas_DeleteQueuedSavingsPlanRequest,
  DescribeSavingsPlanRatesRequest as Schemas_DescribeSavingsPlanRatesRequest,
  DescribeSavingsPlanRatesResponseContent as Schemas_DescribeSavingsPlanRatesResponseContent,
  DescribeSavingsPlansOfferingRatesRequest as Schemas_DescribeSavingsPlansOfferingRatesRequest,
  DescribeSavingsPlansOfferingRatesResponseContent as Schemas_DescribeSavingsPlansOfferingRatesResponseContent,
  DescribeSavingsPlansOfferingsRequest as Schemas_DescribeSavingsPlansOfferingsRequest,
  DescribeSavingsPlansOfferingsResponseContent as Schemas_DescribeSavingsPlansOfferingsResponseContent,
  DescribeSavingsPlansRequest as Schemas_DescribeSavingsPlansRequest,
  DescribeSavingsPlansResponseContent as Schemas_DescribeSavingsPlansResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ReturnSavingsPlanRequest as Schemas_ReturnSavingsPlanRequest,
  ReturnSavingsPlanResponseContent as Schemas_ReturnSavingsPlanResponseContent,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const savingsPlansService: AwsServiceDefinition = {
  service: "com.amazonaws.savingsplans#AWSSavingsPlan",
  version: "2019-06-28",
  protocol: "restJson1",
  signingName: "savingsplans",
  routes: {
    standard: [
      {
        locations: ["aws"],
        url: "https://savingsplans.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1"],
        url: "https://savingsplans.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://savingsplans.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://savingsplans.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://savingsplans.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://savingsplans.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://savingsplans.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://savingsplans.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://savingsplans-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://savingsplans-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://savingsplans-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://savingsplans-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://savingsplans-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://savingsplans-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws"],
        url: "https://savingsplans.global.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1"],
        url: "https://savingsplans.global.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://savingsplans.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://savingsplans.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://savingsplans.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://savingsplans.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://savingsplans.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://savingsplans.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://savingsplans-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://savingsplans-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://savingsplans-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://savingsplans-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://savingsplans-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://savingsplans-fips.{region}.api.amazonwebservices.eu",
      },
    ],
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

const savingsPlansErrorInternalServerException = {
  name: "InternalServerException",
  code: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const savingsPlansErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  code: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const savingsPlansErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  code: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const savingsPlansErrorValidationException = {
  name: "ValidationException",
  code: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const createSavingsPlanOperation = () =>
  ({
    name: "CreateSavingsPlan",
    method: "POST",
    path: "/CreateSavingsPlan",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateSavingsPlanRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "commitment",
          "purchaseTime",
          "savingsPlanOfferingId",
          "upfrontPaymentAmount",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateSavingsPlanRequest,
    output: Schemas_CreateSavingsPlanResponseContent,
    errors: [
      savingsPlansErrorInternalServerException,
      savingsPlansErrorResourceNotFoundException,
      savingsPlansErrorServiceQuotaExceededException,
      savingsPlansErrorValidationException,
    ],
  }) as const;

const deleteQueuedSavingsPlanOperation = () =>
  ({
    name: "DeleteQueuedSavingsPlan",
    method: "POST",
    path: "/DeleteQueuedSavingsPlan",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteQueuedSavingsPlanRequest.mapFields(
        FxStruct_pick(["savingsPlanId"]),
      ),
    },
    input: Schemas_DeleteQueuedSavingsPlanRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      savingsPlansErrorInternalServerException,
      savingsPlansErrorResourceNotFoundException,
      savingsPlansErrorServiceQuotaExceededException,
      savingsPlansErrorValidationException,
    ],
  }) as const;

const describeSavingsPlanRatesOperation = () =>
  ({
    name: "DescribeSavingsPlanRates",
    method: "POST",
    path: "/DescribeSavingsPlanRates",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeSavingsPlanRatesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "savingsPlanId", "filters"]),
      ),
    },
    input: Schemas_DescribeSavingsPlanRatesRequest,
    output: Schemas_DescribeSavingsPlanRatesResponseContent,
    errors: [
      savingsPlansErrorInternalServerException,
      savingsPlansErrorResourceNotFoundException,
      savingsPlansErrorValidationException,
    ],
  }) as const;

const describeSavingsPlansOperation = () =>
  ({
    name: "DescribeSavingsPlans",
    method: "POST",
    path: "/DescribeSavingsPlans",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeSavingsPlansRequest.mapFields(
        FxStruct_pick([
          "savingsPlanArns",
          "nextToken",
          "maxResults",
          "savingsPlanIds",
          "filters",
          "states",
        ]),
      ),
    },
    input: Schemas_DescribeSavingsPlansRequest,
    output: Schemas_DescribeSavingsPlansResponseContent,
    errors: [
      savingsPlansErrorInternalServerException,
      savingsPlansErrorValidationException,
    ],
  }) as const;

const describeSavingsPlansOfferingRatesOperation = () =>
  ({
    name: "DescribeSavingsPlansOfferingRates",
    method: "POST",
    path: "/DescribeSavingsPlansOfferingRates",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeSavingsPlansOfferingRatesRequest.mapFields(
        FxStruct_pick([
          "savingsPlanOfferingIds",
          "savingsPlanTypes",
          "operations",
          "nextToken",
          "maxResults",
          "savingsPlanPaymentOptions",
          "serviceCodes",
          "filters",
          "usageTypes",
          "products",
        ]),
      ),
    },
    input: Schemas_DescribeSavingsPlansOfferingRatesRequest,
    output: Schemas_DescribeSavingsPlansOfferingRatesResponseContent,
    errors: [
      savingsPlansErrorInternalServerException,
      savingsPlansErrorValidationException,
    ],
  }) as const;

const describeSavingsPlansOfferingsOperation = () =>
  ({
    name: "DescribeSavingsPlansOfferings",
    method: "POST",
    path: "/DescribeSavingsPlansOfferings",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeSavingsPlansOfferingsRequest.mapFields(
        FxStruct_pick([
          "planTypes",
          "offeringIds",
          "filters",
          "usageTypes",
          "descriptions",
          "operations",
          "paymentOptions",
          "nextToken",
          "maxResults",
          "serviceCodes",
          "durations",
          "productType",
          "currencies",
        ]),
      ),
    },
    input: Schemas_DescribeSavingsPlansOfferingsRequest,
    output: Schemas_DescribeSavingsPlansOfferingsResponseContent,
    errors: [
      savingsPlansErrorInternalServerException,
      savingsPlansErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/ListTagsForResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      savingsPlansErrorInternalServerException,
      savingsPlansErrorResourceNotFoundException,
      savingsPlansErrorValidationException,
    ],
  }) as const;

const returnSavingsPlanOperation = () =>
  ({
    name: "ReturnSavingsPlan",
    method: "POST",
    path: "/ReturnSavingsPlan",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ReturnSavingsPlanRequest.mapFields(
        FxStruct_pick(["clientToken", "savingsPlanId"]),
      ),
    },
    input: Schemas_ReturnSavingsPlanRequest,
    output: Schemas_ReturnSavingsPlanResponseContent,
    errors: [
      savingsPlansErrorInternalServerException,
      savingsPlansErrorResourceNotFoundException,
      savingsPlansErrorServiceQuotaExceededException,
      savingsPlansErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/TagResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn", "tags"]),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      savingsPlansErrorInternalServerException,
      savingsPlansErrorResourceNotFoundException,
      savingsPlansErrorServiceQuotaExceededException,
      savingsPlansErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/UntagResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["tagKeys", "resourceArn"]),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      savingsPlansErrorInternalServerException,
      savingsPlansErrorResourceNotFoundException,
      savingsPlansErrorValidationException,
    ],
  }) as const;

/** Creates a Savings Plan. */
export const makeCreateSavingsPlan = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(savingsPlansService)(createSavingsPlanOperation()),
  );

/** Deletes the queued purchase for the specified Savings Plan. Success means AWS accepted the request. */
export const makeDeleteQueuedSavingsPlan = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(savingsPlansService)(deleteQueuedSavingsPlanOperation()),
  );

/** Describes the rates for a specific, existing Savings Plan. */
export const makeDescribeSavingsPlanRates = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(savingsPlansService)(describeSavingsPlanRatesOperation()),
  );

/** Describes the specified Savings Plans. */
export const makeDescribeSavingsPlans = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(savingsPlansService)(describeSavingsPlansOperation()),
  );

/** Describes the offering rates for Savings Plans you might want to purchase. */
export const makeDescribeSavingsPlansOfferingRates = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(savingsPlansService)(
      describeSavingsPlansOfferingRatesOperation(),
    ),
  );

/** Describes the offerings for the specified Savings Plans. */
export const makeDescribeSavingsPlansOfferings = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(savingsPlansService)(
      describeSavingsPlansOfferingsOperation(),
    ),
  );

/** Lists the tags for the specified resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(savingsPlansService)(listTagsForResourceOperation()),
  );

/** Returns the specified Savings Plan. */
export const makeReturnSavingsPlan = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(savingsPlansService)(returnSavingsPlanOperation()),
  );

/** Adds the specified tags to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(savingsPlansService)(tagResourceOperation()),
  );

/** Removes the specified tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(savingsPlansService)(untagResourceOperation()),
  );

/** The makeSavingsPlansClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSavingsPlansClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(savingsPlansService);
    return {
      /** Creates a Savings Plan. */
      createSavingsPlan: bindOperation(createSavingsPlanOperation()),
      /** Deletes the queued purchase for the specified Savings Plan. Success means AWS accepted the request. */
      deleteQueuedSavingsPlan: bindOperation(
        deleteQueuedSavingsPlanOperation(),
      ),
      /** Describes the rates for a specific, existing Savings Plan. */
      describeSavingsPlanRates: bindOperation(
        describeSavingsPlanRatesOperation(),
      ),
      /** Describes the specified Savings Plans. */
      describeSavingsPlans: bindOperation(describeSavingsPlansOperation()),
      /** Describes the offering rates for Savings Plans you might want to purchase. */
      describeSavingsPlansOfferingRates: bindOperation(
        describeSavingsPlansOfferingRatesOperation(),
      ),
      /** Describes the offerings for the specified Savings Plans. */
      describeSavingsPlansOfferings: bindOperation(
        describeSavingsPlansOfferingsOperation(),
      ),
      /** Lists the tags for the specified resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Returns the specified Savings Plan. */
      returnSavingsPlan: bindOperation(returnSavingsPlanOperation()),
      /** Adds the specified tags to the specified resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes the specified tags from the specified resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
    };
  },
);
