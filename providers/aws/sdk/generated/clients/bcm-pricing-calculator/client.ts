import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  BatchCreateBillScenarioCommitmentModificationRequest as Schemas_BatchCreateBillScenarioCommitmentModificationRequest,
  BatchCreateBillScenarioCommitmentModificationResponse as Schemas_BatchCreateBillScenarioCommitmentModificationResponse,
  BatchCreateBillScenarioUsageModificationRequest as Schemas_BatchCreateBillScenarioUsageModificationRequest,
  BatchCreateBillScenarioUsageModificationResponse as Schemas_BatchCreateBillScenarioUsageModificationResponse,
  BatchCreateWorkloadEstimateUsageRequest as Schemas_BatchCreateWorkloadEstimateUsageRequest,
  BatchCreateWorkloadEstimateUsageResponse as Schemas_BatchCreateWorkloadEstimateUsageResponse,
  BatchDeleteBillScenarioCommitmentModificationRequest as Schemas_BatchDeleteBillScenarioCommitmentModificationRequest,
  BatchDeleteBillScenarioCommitmentModificationResponse as Schemas_BatchDeleteBillScenarioCommitmentModificationResponse,
  BatchDeleteBillScenarioUsageModificationRequest as Schemas_BatchDeleteBillScenarioUsageModificationRequest,
  BatchDeleteBillScenarioUsageModificationResponse as Schemas_BatchDeleteBillScenarioUsageModificationResponse,
  BatchDeleteWorkloadEstimateUsageRequest as Schemas_BatchDeleteWorkloadEstimateUsageRequest,
  BatchDeleteWorkloadEstimateUsageResponse as Schemas_BatchDeleteWorkloadEstimateUsageResponse,
  BatchUpdateBillScenarioCommitmentModificationRequest as Schemas_BatchUpdateBillScenarioCommitmentModificationRequest,
  BatchUpdateBillScenarioCommitmentModificationResponse as Schemas_BatchUpdateBillScenarioCommitmentModificationResponse,
  BatchUpdateBillScenarioUsageModificationRequest as Schemas_BatchUpdateBillScenarioUsageModificationRequest,
  BatchUpdateBillScenarioUsageModificationResponse as Schemas_BatchUpdateBillScenarioUsageModificationResponse,
  BatchUpdateWorkloadEstimateUsageRequest as Schemas_BatchUpdateWorkloadEstimateUsageRequest,
  BatchUpdateWorkloadEstimateUsageResponse as Schemas_BatchUpdateWorkloadEstimateUsageResponse,
  ConflictException as Schemas_ConflictException,
  CreateBillEstimateRequest as Schemas_CreateBillEstimateRequest,
  CreateBillEstimateResponse as Schemas_CreateBillEstimateResponse,
  CreateBillScenarioRequest as Schemas_CreateBillScenarioRequest,
  CreateBillScenarioResponse as Schemas_CreateBillScenarioResponse,
  CreateWorkloadEstimateRequest as Schemas_CreateWorkloadEstimateRequest,
  CreateWorkloadEstimateResponse as Schemas_CreateWorkloadEstimateResponse,
  DataUnavailableException as Schemas_DataUnavailableException,
  DeleteBillEstimateRequest as Schemas_DeleteBillEstimateRequest,
  DeleteBillScenarioRequest as Schemas_DeleteBillScenarioRequest,
  DeleteWorkloadEstimateRequest as Schemas_DeleteWorkloadEstimateRequest,
  GetBillEstimateRequest as Schemas_GetBillEstimateRequest,
  GetBillEstimateResponse as Schemas_GetBillEstimateResponse,
  GetBillScenarioRequest as Schemas_GetBillScenarioRequest,
  GetBillScenarioResponse as Schemas_GetBillScenarioResponse,
  GetPreferencesRequest as Schemas_GetPreferencesRequest,
  GetPreferencesResponse as Schemas_GetPreferencesResponse,
  GetWorkloadEstimateRequest as Schemas_GetWorkloadEstimateRequest,
  GetWorkloadEstimateResponse as Schemas_GetWorkloadEstimateResponse,
  InternalServerException as Schemas_InternalServerException,
  ListBillEstimateCommitmentsRequest as Schemas_ListBillEstimateCommitmentsRequest,
  ListBillEstimateCommitmentsResponse as Schemas_ListBillEstimateCommitmentsResponse,
  ListBillEstimateInputCommitmentModificationsRequest as Schemas_ListBillEstimateInputCommitmentModificationsRequest,
  ListBillEstimateInputCommitmentModificationsResponse as Schemas_ListBillEstimateInputCommitmentModificationsResponse,
  ListBillEstimateInputUsageModificationsRequest as Schemas_ListBillEstimateInputUsageModificationsRequest,
  ListBillEstimateInputUsageModificationsResponse as Schemas_ListBillEstimateInputUsageModificationsResponse,
  ListBillEstimateLineItemsRequest as Schemas_ListBillEstimateLineItemsRequest,
  ListBillEstimateLineItemsResponse as Schemas_ListBillEstimateLineItemsResponse,
  ListBillEstimatesRequest as Schemas_ListBillEstimatesRequest,
  ListBillEstimatesResponse as Schemas_ListBillEstimatesResponse,
  ListBillScenarioCommitmentModificationsRequest as Schemas_ListBillScenarioCommitmentModificationsRequest,
  ListBillScenarioCommitmentModificationsResponse as Schemas_ListBillScenarioCommitmentModificationsResponse,
  ListBillScenariosRequest as Schemas_ListBillScenariosRequest,
  ListBillScenariosResponse as Schemas_ListBillScenariosResponse,
  ListBillScenarioUsageModificationsRequest as Schemas_ListBillScenarioUsageModificationsRequest,
  ListBillScenarioUsageModificationsResponse as Schemas_ListBillScenarioUsageModificationsResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ListWorkloadEstimatesRequest as Schemas_ListWorkloadEstimatesRequest,
  ListWorkloadEstimatesResponse as Schemas_ListWorkloadEstimatesResponse,
  ListWorkloadEstimateUsageRequest as Schemas_ListWorkloadEstimateUsageRequest,
  ListWorkloadEstimateUsageResponse as Schemas_ListWorkloadEstimateUsageResponse,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateBillEstimateRequest as Schemas_UpdateBillEstimateRequest,
  UpdateBillEstimateResponse as Schemas_UpdateBillEstimateResponse,
  UpdateBillScenarioRequest as Schemas_UpdateBillScenarioRequest,
  UpdateBillScenarioResponse as Schemas_UpdateBillScenarioResponse,
  UpdatePreferencesRequest as Schemas_UpdatePreferencesRequest,
  UpdatePreferencesResponse as Schemas_UpdatePreferencesResponse,
  UpdateWorkloadEstimateRequest as Schemas_UpdateWorkloadEstimateRequest,
  UpdateWorkloadEstimateResponse as Schemas_UpdateWorkloadEstimateResponse,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const bcmPricingCalculatorService: AwsServiceDefinition = {
  service: "com.amazonaws.bcmpricingcalculator#AWSBCMPricingCalculator",
  version: "2024-06-19",
  protocol: "awsJson1_0",
  signingName: "bcm-pricing-calculator",
  routes: {
    standard: [
      {
        locations: ["aws"],
        url: "https://bcm-pricing-calculator.us-east-1.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://bcm-pricing-calculator.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://bcm-pricing-calculator.us-gov-west-1.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://bcm-pricing-calculator.cn-northwest-1.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://bcm-pricing-calculator.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://bcm-pricing-calculator.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://bcm-pricing-calculator.us-iso-east-1.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bcm-pricing-calculator.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://bcm-pricing-calculator.us-isob-east-1.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bcm-pricing-calculator.us-isof-south-1.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://bcm-pricing-calculator.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bcm-pricing-calculator.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://bcm-pricing-calculator-fips.us-east-1.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://bcm-pricing-calculator-fips.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://bcm-pricing-calculator-fips.us-gov-west-1.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://bcm-pricing-calculator-fips.cn-northwest-1.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://bcm-pricing-calculator-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://bcm-pricing-calculator-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://bcm-pricing-calculator-fips.us-iso-east-1.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bcm-pricing-calculator-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://bcm-pricing-calculator-fips.us-isob-east-1.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bcm-pricing-calculator-fips.us-isof-south-1.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://bcm-pricing-calculator-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bcm-pricing-calculator-fips.{region}.api.amazonwebservices.eu",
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

const bcmPricingCalculatorErrorDataUnavailableException = {
  name: "DataUnavailableException",
  retryable: null,
  schema: Schemas_DataUnavailableException,
};

const bcmPricingCalculatorErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const bcmPricingCalculatorErrorAccessDeniedException = {
  name: "AccessDeniedException",
  code: "AccessDeniedCode",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const bcmPricingCalculatorErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  code: "ResourceNotFoundCode",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const bcmPricingCalculatorErrorConflictException = {
  name: "ConflictException",
  code: "ConflictCode",
  retryable: null,
  schema: Schemas_ConflictException,
};

const bcmPricingCalculatorErrorThrottlingException = {
  name: "ThrottlingException",
  code: "ThrottlingCode",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const bcmPricingCalculatorErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const bcmPricingCalculatorErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  code: "ServiceQuotaCode",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const batchCreateBillScenarioCommitmentModificationOperation = () =>
  ({
    name: "BatchCreateBillScenarioCommitmentModification",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSBCMPricingCalculator.BatchCreateBillScenarioCommitmentModification",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload:
        Schemas_BatchCreateBillScenarioCommitmentModificationRequest.pipe(
          HttpApiSchema_asJson({
            contentType: "application/x-amz-json-1.0",
          }),
        ),
    },
    input: Schemas_BatchCreateBillScenarioCommitmentModificationRequest,
    output: Schemas_BatchCreateBillScenarioCommitmentModificationResponse,
    errors: [
      bcmPricingCalculatorErrorDataUnavailableException,
      bcmPricingCalculatorErrorValidationException,
      bcmPricingCalculatorErrorAccessDeniedException,
      bcmPricingCalculatorErrorResourceNotFoundException,
      bcmPricingCalculatorErrorConflictException,
      bcmPricingCalculatorErrorThrottlingException,
      bcmPricingCalculatorErrorInternalServerException,
    ],
  }) as const;

const batchCreateBillScenarioUsageModificationOperation = () =>
  ({
    name: "BatchCreateBillScenarioUsageModification",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSBCMPricingCalculator.BatchCreateBillScenarioUsageModification",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_BatchCreateBillScenarioUsageModificationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_BatchCreateBillScenarioUsageModificationRequest,
    output: Schemas_BatchCreateBillScenarioUsageModificationResponse,
    errors: [
      bcmPricingCalculatorErrorDataUnavailableException,
      bcmPricingCalculatorErrorValidationException,
      bcmPricingCalculatorErrorServiceQuotaExceededException,
      bcmPricingCalculatorErrorAccessDeniedException,
      bcmPricingCalculatorErrorResourceNotFoundException,
      bcmPricingCalculatorErrorConflictException,
      bcmPricingCalculatorErrorThrottlingException,
      bcmPricingCalculatorErrorInternalServerException,
    ],
  }) as const;

const batchCreateWorkloadEstimateUsageOperation = () =>
  ({
    name: "BatchCreateWorkloadEstimateUsage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSBCMPricingCalculator.BatchCreateWorkloadEstimateUsage",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_BatchCreateWorkloadEstimateUsageRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_BatchCreateWorkloadEstimateUsageRequest,
    output: Schemas_BatchCreateWorkloadEstimateUsageResponse,
    errors: [
      bcmPricingCalculatorErrorDataUnavailableException,
      bcmPricingCalculatorErrorValidationException,
      bcmPricingCalculatorErrorServiceQuotaExceededException,
      bcmPricingCalculatorErrorAccessDeniedException,
      bcmPricingCalculatorErrorResourceNotFoundException,
      bcmPricingCalculatorErrorConflictException,
      bcmPricingCalculatorErrorThrottlingException,
      bcmPricingCalculatorErrorInternalServerException,
    ],
  }) as const;

const batchDeleteBillScenarioCommitmentModificationOperation = () =>
  ({
    name: "BatchDeleteBillScenarioCommitmentModification",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSBCMPricingCalculator.BatchDeleteBillScenarioCommitmentModification",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload:
        Schemas_BatchDeleteBillScenarioCommitmentModificationRequest.pipe(
          HttpApiSchema_asJson({
            contentType: "application/x-amz-json-1.0",
          }),
        ),
    },
    input: Schemas_BatchDeleteBillScenarioCommitmentModificationRequest,
    output: Schemas_BatchDeleteBillScenarioCommitmentModificationResponse,
    errors: [
      bcmPricingCalculatorErrorDataUnavailableException,
      bcmPricingCalculatorErrorValidationException,
      bcmPricingCalculatorErrorAccessDeniedException,
      bcmPricingCalculatorErrorResourceNotFoundException,
      bcmPricingCalculatorErrorConflictException,
      bcmPricingCalculatorErrorThrottlingException,
      bcmPricingCalculatorErrorInternalServerException,
    ],
  }) as const;

const batchDeleteBillScenarioUsageModificationOperation = () =>
  ({
    name: "BatchDeleteBillScenarioUsageModification",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSBCMPricingCalculator.BatchDeleteBillScenarioUsageModification",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_BatchDeleteBillScenarioUsageModificationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_BatchDeleteBillScenarioUsageModificationRequest,
    output: Schemas_BatchDeleteBillScenarioUsageModificationResponse,
    errors: [
      bcmPricingCalculatorErrorDataUnavailableException,
      bcmPricingCalculatorErrorValidationException,
      bcmPricingCalculatorErrorServiceQuotaExceededException,
      bcmPricingCalculatorErrorAccessDeniedException,
      bcmPricingCalculatorErrorResourceNotFoundException,
      bcmPricingCalculatorErrorConflictException,
      bcmPricingCalculatorErrorThrottlingException,
      bcmPricingCalculatorErrorInternalServerException,
    ],
  }) as const;

const batchDeleteWorkloadEstimateUsageOperation = () =>
  ({
    name: "BatchDeleteWorkloadEstimateUsage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSBCMPricingCalculator.BatchDeleteWorkloadEstimateUsage",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_BatchDeleteWorkloadEstimateUsageRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_BatchDeleteWorkloadEstimateUsageRequest,
    output: Schemas_BatchDeleteWorkloadEstimateUsageResponse,
    errors: [
      bcmPricingCalculatorErrorDataUnavailableException,
      bcmPricingCalculatorErrorValidationException,
      bcmPricingCalculatorErrorServiceQuotaExceededException,
      bcmPricingCalculatorErrorAccessDeniedException,
      bcmPricingCalculatorErrorResourceNotFoundException,
      bcmPricingCalculatorErrorThrottlingException,
      bcmPricingCalculatorErrorInternalServerException,
    ],
  }) as const;

const batchUpdateBillScenarioCommitmentModificationOperation = () =>
  ({
    name: "BatchUpdateBillScenarioCommitmentModification",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSBCMPricingCalculator.BatchUpdateBillScenarioCommitmentModification",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload:
        Schemas_BatchUpdateBillScenarioCommitmentModificationRequest.pipe(
          HttpApiSchema_asJson({
            contentType: "application/x-amz-json-1.0",
          }),
        ),
    },
    input: Schemas_BatchUpdateBillScenarioCommitmentModificationRequest,
    output: Schemas_BatchUpdateBillScenarioCommitmentModificationResponse,
    errors: [
      bcmPricingCalculatorErrorDataUnavailableException,
      bcmPricingCalculatorErrorValidationException,
      bcmPricingCalculatorErrorAccessDeniedException,
      bcmPricingCalculatorErrorResourceNotFoundException,
      bcmPricingCalculatorErrorConflictException,
      bcmPricingCalculatorErrorThrottlingException,
      bcmPricingCalculatorErrorInternalServerException,
    ],
  }) as const;

const batchUpdateBillScenarioUsageModificationOperation = () =>
  ({
    name: "BatchUpdateBillScenarioUsageModification",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSBCMPricingCalculator.BatchUpdateBillScenarioUsageModification",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_BatchUpdateBillScenarioUsageModificationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_BatchUpdateBillScenarioUsageModificationRequest,
    output: Schemas_BatchUpdateBillScenarioUsageModificationResponse,
    errors: [
      bcmPricingCalculatorErrorDataUnavailableException,
      bcmPricingCalculatorErrorValidationException,
      bcmPricingCalculatorErrorServiceQuotaExceededException,
      bcmPricingCalculatorErrorAccessDeniedException,
      bcmPricingCalculatorErrorResourceNotFoundException,
      bcmPricingCalculatorErrorConflictException,
      bcmPricingCalculatorErrorThrottlingException,
      bcmPricingCalculatorErrorInternalServerException,
    ],
  }) as const;

const batchUpdateWorkloadEstimateUsageOperation = () =>
  ({
    name: "BatchUpdateWorkloadEstimateUsage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSBCMPricingCalculator.BatchUpdateWorkloadEstimateUsage",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_BatchUpdateWorkloadEstimateUsageRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_BatchUpdateWorkloadEstimateUsageRequest,
    output: Schemas_BatchUpdateWorkloadEstimateUsageResponse,
    errors: [
      bcmPricingCalculatorErrorDataUnavailableException,
      bcmPricingCalculatorErrorValidationException,
      bcmPricingCalculatorErrorServiceQuotaExceededException,
      bcmPricingCalculatorErrorAccessDeniedException,
      bcmPricingCalculatorErrorResourceNotFoundException,
      bcmPricingCalculatorErrorThrottlingException,
      bcmPricingCalculatorErrorInternalServerException,
    ],
  }) as const;

const createBillEstimateOperation = () =>
  ({
    name: "CreateBillEstimate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBCMPricingCalculator.CreateBillEstimate",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateBillEstimateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateBillEstimateRequest,
    output: Schemas_CreateBillEstimateResponse,
    errors: [
      bcmPricingCalculatorErrorDataUnavailableException,
      bcmPricingCalculatorErrorValidationException,
      bcmPricingCalculatorErrorAccessDeniedException,
      bcmPricingCalculatorErrorResourceNotFoundException,
      bcmPricingCalculatorErrorConflictException,
      bcmPricingCalculatorErrorThrottlingException,
      bcmPricingCalculatorErrorInternalServerException,
    ],
  }) as const;

const createBillScenarioOperation = () =>
  ({
    name: "CreateBillScenario",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBCMPricingCalculator.CreateBillScenario",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateBillScenarioRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateBillScenarioRequest,
    output: Schemas_CreateBillScenarioResponse,
    errors: [
      bcmPricingCalculatorErrorDataUnavailableException,
      bcmPricingCalculatorErrorValidationException,
      bcmPricingCalculatorErrorServiceQuotaExceededException,
      bcmPricingCalculatorErrorAccessDeniedException,
      bcmPricingCalculatorErrorConflictException,
      bcmPricingCalculatorErrorThrottlingException,
      bcmPricingCalculatorErrorInternalServerException,
    ],
  }) as const;

const createWorkloadEstimateOperation = () =>
  ({
    name: "CreateWorkloadEstimate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBCMPricingCalculator.CreateWorkloadEstimate",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateWorkloadEstimateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateWorkloadEstimateRequest,
    output: Schemas_CreateWorkloadEstimateResponse,
    errors: [
      bcmPricingCalculatorErrorDataUnavailableException,
      bcmPricingCalculatorErrorValidationException,
      bcmPricingCalculatorErrorServiceQuotaExceededException,
      bcmPricingCalculatorErrorAccessDeniedException,
      bcmPricingCalculatorErrorConflictException,
      bcmPricingCalculatorErrorThrottlingException,
      bcmPricingCalculatorErrorInternalServerException,
    ],
  }) as const;

const deleteBillEstimateOperation = () =>
  ({
    name: "DeleteBillEstimate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBCMPricingCalculator.DeleteBillEstimate",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteBillEstimateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteBillEstimateRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      bcmPricingCalculatorErrorDataUnavailableException,
      bcmPricingCalculatorErrorValidationException,
      bcmPricingCalculatorErrorAccessDeniedException,
      bcmPricingCalculatorErrorConflictException,
      bcmPricingCalculatorErrorThrottlingException,
      bcmPricingCalculatorErrorInternalServerException,
    ],
  }) as const;

const deleteBillScenarioOperation = () =>
  ({
    name: "DeleteBillScenario",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBCMPricingCalculator.DeleteBillScenario",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteBillScenarioRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteBillScenarioRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      bcmPricingCalculatorErrorDataUnavailableException,
      bcmPricingCalculatorErrorValidationException,
      bcmPricingCalculatorErrorAccessDeniedException,
      bcmPricingCalculatorErrorConflictException,
      bcmPricingCalculatorErrorThrottlingException,
      bcmPricingCalculatorErrorInternalServerException,
    ],
  }) as const;

const deleteWorkloadEstimateOperation = () =>
  ({
    name: "DeleteWorkloadEstimate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBCMPricingCalculator.DeleteWorkloadEstimate",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteWorkloadEstimateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteWorkloadEstimateRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      bcmPricingCalculatorErrorDataUnavailableException,
      bcmPricingCalculatorErrorValidationException,
      bcmPricingCalculatorErrorAccessDeniedException,
      bcmPricingCalculatorErrorThrottlingException,
      bcmPricingCalculatorErrorInternalServerException,
    ],
  }) as const;

const getBillEstimateOperation = () =>
  ({
    name: "GetBillEstimate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBCMPricingCalculator.GetBillEstimate",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetBillEstimateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetBillEstimateRequest,
    output: Schemas_GetBillEstimateResponse,
    errors: [
      bcmPricingCalculatorErrorDataUnavailableException,
      bcmPricingCalculatorErrorValidationException,
      bcmPricingCalculatorErrorAccessDeniedException,
      bcmPricingCalculatorErrorResourceNotFoundException,
      bcmPricingCalculatorErrorThrottlingException,
      bcmPricingCalculatorErrorInternalServerException,
    ],
  }) as const;

const getBillScenarioOperation = () =>
  ({
    name: "GetBillScenario",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBCMPricingCalculator.GetBillScenario",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetBillScenarioRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetBillScenarioRequest,
    output: Schemas_GetBillScenarioResponse,
    errors: [
      bcmPricingCalculatorErrorDataUnavailableException,
      bcmPricingCalculatorErrorValidationException,
      bcmPricingCalculatorErrorAccessDeniedException,
      bcmPricingCalculatorErrorResourceNotFoundException,
      bcmPricingCalculatorErrorThrottlingException,
      bcmPricingCalculatorErrorInternalServerException,
    ],
  }) as const;

const getPreferencesOperation = () =>
  ({
    name: "GetPreferences",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBCMPricingCalculator.GetPreferences",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetPreferencesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetPreferencesRequest,
    output: Schemas_GetPreferencesResponse,
    errors: [
      bcmPricingCalculatorErrorDataUnavailableException,
      bcmPricingCalculatorErrorValidationException,
      bcmPricingCalculatorErrorAccessDeniedException,
      bcmPricingCalculatorErrorThrottlingException,
      bcmPricingCalculatorErrorInternalServerException,
    ],
  }) as const;

const getWorkloadEstimateOperation = () =>
  ({
    name: "GetWorkloadEstimate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBCMPricingCalculator.GetWorkloadEstimate",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetWorkloadEstimateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetWorkloadEstimateRequest,
    output: Schemas_GetWorkloadEstimateResponse,
    errors: [
      bcmPricingCalculatorErrorDataUnavailableException,
      bcmPricingCalculatorErrorValidationException,
      bcmPricingCalculatorErrorAccessDeniedException,
      bcmPricingCalculatorErrorResourceNotFoundException,
      bcmPricingCalculatorErrorThrottlingException,
      bcmPricingCalculatorErrorInternalServerException,
    ],
  }) as const;

const listBillEstimateCommitmentsOperation = () =>
  ({
    name: "ListBillEstimateCommitments",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBCMPricingCalculator.ListBillEstimateCommitments",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListBillEstimateCommitmentsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListBillEstimateCommitmentsRequest,
    output: Schemas_ListBillEstimateCommitmentsResponse,
    errors: [
      bcmPricingCalculatorErrorDataUnavailableException,
      bcmPricingCalculatorErrorValidationException,
      bcmPricingCalculatorErrorAccessDeniedException,
      bcmPricingCalculatorErrorResourceNotFoundException,
      bcmPricingCalculatorErrorThrottlingException,
      bcmPricingCalculatorErrorInternalServerException,
    ],
  }) as const;

const listBillEstimateInputCommitmentModificationsOperation = () =>
  ({
    name: "ListBillEstimateInputCommitmentModifications",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSBCMPricingCalculator.ListBillEstimateInputCommitmentModifications",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListBillEstimateInputCommitmentModificationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListBillEstimateInputCommitmentModificationsRequest,
    output: Schemas_ListBillEstimateInputCommitmentModificationsResponse,
    errors: [
      bcmPricingCalculatorErrorDataUnavailableException,
      bcmPricingCalculatorErrorValidationException,
      bcmPricingCalculatorErrorAccessDeniedException,
      bcmPricingCalculatorErrorResourceNotFoundException,
      bcmPricingCalculatorErrorThrottlingException,
      bcmPricingCalculatorErrorInternalServerException,
    ],
  }) as const;

const listBillEstimateInputUsageModificationsOperation = () =>
  ({
    name: "ListBillEstimateInputUsageModifications",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSBCMPricingCalculator.ListBillEstimateInputUsageModifications",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListBillEstimateInputUsageModificationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListBillEstimateInputUsageModificationsRequest,
    output: Schemas_ListBillEstimateInputUsageModificationsResponse,
    errors: [
      bcmPricingCalculatorErrorDataUnavailableException,
      bcmPricingCalculatorErrorValidationException,
      bcmPricingCalculatorErrorAccessDeniedException,
      bcmPricingCalculatorErrorResourceNotFoundException,
      bcmPricingCalculatorErrorThrottlingException,
      bcmPricingCalculatorErrorInternalServerException,
    ],
  }) as const;

const listBillEstimateLineItemsOperation = () =>
  ({
    name: "ListBillEstimateLineItems",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBCMPricingCalculator.ListBillEstimateLineItems",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListBillEstimateLineItemsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListBillEstimateLineItemsRequest,
    output: Schemas_ListBillEstimateLineItemsResponse,
    errors: [
      bcmPricingCalculatorErrorDataUnavailableException,
      bcmPricingCalculatorErrorValidationException,
      bcmPricingCalculatorErrorAccessDeniedException,
      bcmPricingCalculatorErrorResourceNotFoundException,
      bcmPricingCalculatorErrorThrottlingException,
      bcmPricingCalculatorErrorInternalServerException,
    ],
  }) as const;

const listBillEstimatesOperation = () =>
  ({
    name: "ListBillEstimates",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBCMPricingCalculator.ListBillEstimates",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListBillEstimatesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListBillEstimatesRequest,
    output: Schemas_ListBillEstimatesResponse,
    errors: [
      bcmPricingCalculatorErrorDataUnavailableException,
      bcmPricingCalculatorErrorValidationException,
      bcmPricingCalculatorErrorAccessDeniedException,
      bcmPricingCalculatorErrorThrottlingException,
      bcmPricingCalculatorErrorInternalServerException,
    ],
  }) as const;

const listBillScenarioCommitmentModificationsOperation = () =>
  ({
    name: "ListBillScenarioCommitmentModifications",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSBCMPricingCalculator.ListBillScenarioCommitmentModifications",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListBillScenarioCommitmentModificationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListBillScenarioCommitmentModificationsRequest,
    output: Schemas_ListBillScenarioCommitmentModificationsResponse,
    errors: [
      bcmPricingCalculatorErrorDataUnavailableException,
      bcmPricingCalculatorErrorValidationException,
      bcmPricingCalculatorErrorAccessDeniedException,
      bcmPricingCalculatorErrorResourceNotFoundException,
      bcmPricingCalculatorErrorThrottlingException,
      bcmPricingCalculatorErrorInternalServerException,
    ],
  }) as const;

const listBillScenarioUsageModificationsOperation = () =>
  ({
    name: "ListBillScenarioUsageModifications",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSBCMPricingCalculator.ListBillScenarioUsageModifications",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListBillScenarioUsageModificationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListBillScenarioUsageModificationsRequest,
    output: Schemas_ListBillScenarioUsageModificationsResponse,
    errors: [
      bcmPricingCalculatorErrorDataUnavailableException,
      bcmPricingCalculatorErrorValidationException,
      bcmPricingCalculatorErrorAccessDeniedException,
      bcmPricingCalculatorErrorResourceNotFoundException,
      bcmPricingCalculatorErrorThrottlingException,
      bcmPricingCalculatorErrorInternalServerException,
    ],
  }) as const;

const listBillScenariosOperation = () =>
  ({
    name: "ListBillScenarios",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBCMPricingCalculator.ListBillScenarios",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListBillScenariosRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListBillScenariosRequest,
    output: Schemas_ListBillScenariosResponse,
    errors: [
      bcmPricingCalculatorErrorDataUnavailableException,
      bcmPricingCalculatorErrorValidationException,
      bcmPricingCalculatorErrorAccessDeniedException,
      bcmPricingCalculatorErrorThrottlingException,
      bcmPricingCalculatorErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBCMPricingCalculator.ListTagsForResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponse,
    errors: [
      bcmPricingCalculatorErrorValidationException,
      bcmPricingCalculatorErrorAccessDeniedException,
      bcmPricingCalculatorErrorResourceNotFoundException,
      bcmPricingCalculatorErrorThrottlingException,
      bcmPricingCalculatorErrorInternalServerException,
    ],
  }) as const;

const listWorkloadEstimateUsageOperation = () =>
  ({
    name: "ListWorkloadEstimateUsage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBCMPricingCalculator.ListWorkloadEstimateUsage",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListWorkloadEstimateUsageRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListWorkloadEstimateUsageRequest,
    output: Schemas_ListWorkloadEstimateUsageResponse,
    errors: [
      bcmPricingCalculatorErrorDataUnavailableException,
      bcmPricingCalculatorErrorValidationException,
      bcmPricingCalculatorErrorAccessDeniedException,
      bcmPricingCalculatorErrorResourceNotFoundException,
      bcmPricingCalculatorErrorThrottlingException,
      bcmPricingCalculatorErrorInternalServerException,
    ],
  }) as const;

const listWorkloadEstimatesOperation = () =>
  ({
    name: "ListWorkloadEstimates",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBCMPricingCalculator.ListWorkloadEstimates",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListWorkloadEstimatesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListWorkloadEstimatesRequest,
    output: Schemas_ListWorkloadEstimatesResponse,
    errors: [
      bcmPricingCalculatorErrorDataUnavailableException,
      bcmPricingCalculatorErrorValidationException,
      bcmPricingCalculatorErrorAccessDeniedException,
      bcmPricingCalculatorErrorThrottlingException,
      bcmPricingCalculatorErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBCMPricingCalculator.TagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      bcmPricingCalculatorErrorValidationException,
      bcmPricingCalculatorErrorServiceQuotaExceededException,
      bcmPricingCalculatorErrorAccessDeniedException,
      bcmPricingCalculatorErrorResourceNotFoundException,
      bcmPricingCalculatorErrorThrottlingException,
      bcmPricingCalculatorErrorInternalServerException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBCMPricingCalculator.UntagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      bcmPricingCalculatorErrorValidationException,
      bcmPricingCalculatorErrorAccessDeniedException,
      bcmPricingCalculatorErrorResourceNotFoundException,
      bcmPricingCalculatorErrorThrottlingException,
      bcmPricingCalculatorErrorInternalServerException,
    ],
  }) as const;

const updateBillEstimateOperation = () =>
  ({
    name: "UpdateBillEstimate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBCMPricingCalculator.UpdateBillEstimate",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateBillEstimateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateBillEstimateRequest,
    output: Schemas_UpdateBillEstimateResponse,
    errors: [
      bcmPricingCalculatorErrorDataUnavailableException,
      bcmPricingCalculatorErrorValidationException,
      bcmPricingCalculatorErrorAccessDeniedException,
      bcmPricingCalculatorErrorResourceNotFoundException,
      bcmPricingCalculatorErrorConflictException,
      bcmPricingCalculatorErrorThrottlingException,
      bcmPricingCalculatorErrorInternalServerException,
    ],
  }) as const;

const updateBillScenarioOperation = () =>
  ({
    name: "UpdateBillScenario",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBCMPricingCalculator.UpdateBillScenario",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateBillScenarioRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateBillScenarioRequest,
    output: Schemas_UpdateBillScenarioResponse,
    errors: [
      bcmPricingCalculatorErrorDataUnavailableException,
      bcmPricingCalculatorErrorValidationException,
      bcmPricingCalculatorErrorAccessDeniedException,
      bcmPricingCalculatorErrorResourceNotFoundException,
      bcmPricingCalculatorErrorConflictException,
      bcmPricingCalculatorErrorThrottlingException,
      bcmPricingCalculatorErrorInternalServerException,
    ],
  }) as const;

const updatePreferencesOperation = () =>
  ({
    name: "UpdatePreferences",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBCMPricingCalculator.UpdatePreferences",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdatePreferencesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdatePreferencesRequest,
    output: Schemas_UpdatePreferencesResponse,
    errors: [
      bcmPricingCalculatorErrorDataUnavailableException,
      bcmPricingCalculatorErrorValidationException,
      bcmPricingCalculatorErrorServiceQuotaExceededException,
      bcmPricingCalculatorErrorAccessDeniedException,
      bcmPricingCalculatorErrorThrottlingException,
      bcmPricingCalculatorErrorInternalServerException,
    ],
  }) as const;

const updateWorkloadEstimateOperation = () =>
  ({
    name: "UpdateWorkloadEstimate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBCMPricingCalculator.UpdateWorkloadEstimate",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateWorkloadEstimateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateWorkloadEstimateRequest,
    output: Schemas_UpdateWorkloadEstimateResponse,
    errors: [
      bcmPricingCalculatorErrorDataUnavailableException,
      bcmPricingCalculatorErrorValidationException,
      bcmPricingCalculatorErrorAccessDeniedException,
      bcmPricingCalculatorErrorResourceNotFoundException,
      bcmPricingCalculatorErrorConflictException,
      bcmPricingCalculatorErrorThrottlingException,
      bcmPricingCalculatorErrorInternalServerException,
    ],
  }) as const;

/** Create Compute Savings Plans, EC2 Instance Savings Plans, or EC2 Reserved Instances commitments that you want to model in a Bill Scenario. */
export const makeBatchCreateBillScenarioCommitmentModification = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      batchCreateBillScenarioCommitmentModificationOperation(),
    ),
  );

/** Create Amazon Web Services service usage that you want to model in a Bill Scenario. */
export const makeBatchCreateBillScenarioUsageModification = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      batchCreateBillScenarioUsageModificationOperation(),
    ),
  );

/** Create Amazon Web Services service usage that you want to model in a Workload Estimate. */
export const makeBatchCreateWorkloadEstimateUsage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      batchCreateWorkloadEstimateUsageOperation(),
    ),
  );

/** Delete commitment that you have created in a Bill Scenario. You can only delete a commitment that you had added and cannot model deletion (or removal) of a existing commitment. If you want model deletion of an existing commitment, see the negate BillScenarioCommitmentModificationAction of BatchCreateBillScenarioCommitmentModification operation. */
export const makeBatchDeleteBillScenarioCommitmentModification = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      batchDeleteBillScenarioCommitmentModificationOperation(),
    ),
  );

/** Delete usage that you have created in a Bill Scenario. You can only delete usage that you had added and cannot model deletion (or removal) of a existing usage. If you want model removal of an existing usage, see BatchUpdateBillScenarioUsageModification. */
export const makeBatchDeleteBillScenarioUsageModification = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      batchDeleteBillScenarioUsageModificationOperation(),
    ),
  );

/** Delete usage that you have created in a Workload estimate. You can only delete usage that you had added and cannot model deletion (or removal) of a existing usage. If you want model removal of an existing usage, see BatchUpdateWorkloadEstimateUsage. */
export const makeBatchDeleteWorkloadEstimateUsage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      batchDeleteWorkloadEstimateUsageOperation(),
    ),
  );

/** Update a newly added or existing commitment. You can update the commitment group based on a commitment ID and a Bill scenario ID. */
export const makeBatchUpdateBillScenarioCommitmentModification = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      batchUpdateBillScenarioCommitmentModificationOperation(),
    ),
  );

/** Update a newly added or existing usage lines. You can update the usage amounts, usage hour, and usage group based on a usage ID and a Bill scenario ID. */
export const makeBatchUpdateBillScenarioUsageModification = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      batchUpdateBillScenarioUsageModificationOperation(),
    ),
  );

/** Update a newly added or existing usage lines. You can update the usage amounts and usage group based on a usage ID and a Workload estimate ID. */
export const makeBatchUpdateWorkloadEstimateUsage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      batchUpdateWorkloadEstimateUsageOperation(),
    ),
  );

/** Create a Bill estimate from a Bill scenario. In the Bill scenario you can model usage addition, usage changes, and usage removal. You can also model commitment addition and commitment removal. After all changes in a Bill scenario is made satisfactorily, you can call this API with a Bill scenario ID to generate the Bill estimate. Bill estimate calculates the pre-tax cost for your consolidated billing family, incorporating all modeled usage and commitments alongside existing usage and commitments from your most recent completed anniversary bill, with any applicable discounts applied. */
export const makeCreateBillEstimate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      createBillEstimateOperation(),
    ),
  );

/** Creates a new bill scenario to model potential changes to Amazon Web Services usage and costs. */
export const makeCreateBillScenario = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      createBillScenarioOperation(),
    ),
  );

/** Creates a new workload estimate to model costs for a specific workload. */
export const makeCreateWorkloadEstimate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      createWorkloadEstimateOperation(),
    ),
  );

/** Deletes an existing bill estimate. Success means AWS accepted the request. */
export const makeDeleteBillEstimate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      deleteBillEstimateOperation(),
    ),
  );

/** Deletes an existing bill scenario. Success means AWS accepted the request. */
export const makeDeleteBillScenario = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      deleteBillScenarioOperation(),
    ),
  );

/** Deletes an existing workload estimate. Success means AWS accepted the request. */
export const makeDeleteWorkloadEstimate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      deleteWorkloadEstimateOperation(),
    ),
  );

/** Retrieves details of a specific bill estimate. */
export const makeGetBillEstimate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(getBillEstimateOperation()),
  );

/** Retrieves details of a specific bill scenario. */
export const makeGetBillScenario = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(getBillScenarioOperation()),
  );

/** Retrieves the current preferences for Pricing Calculator. */
export const makeGetPreferences = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(getPreferencesOperation()),
  );

/** Retrieves details of a specific workload estimate. */
export const makeGetWorkloadEstimate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      getWorkloadEstimateOperation(),
    ),
  );

/** Lists the commitments associated with a bill estimate. This call returns one page. Use listBillEstimateCommitmentsPages to read subsequent pages. */
export const makeListBillEstimateCommitments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      listBillEstimateCommitmentsOperation(),
    ),
  );

/** Lists the input commitment modifications associated with a bill estimate. This call returns one page. Use listBillEstimateInputCommitmentModificationsPages to read subsequent pages. */
export const makeListBillEstimateInputCommitmentModifications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      listBillEstimateInputCommitmentModificationsOperation(),
    ),
  );

/** Lists the input usage modifications associated with a bill estimate. This call returns one page. Use listBillEstimateInputUsageModificationsPages to read subsequent pages. */
export const makeListBillEstimateInputUsageModifications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      listBillEstimateInputUsageModificationsOperation(),
    ),
  );

/** Lists the line items associated with a bill estimate. This call returns one page. Use listBillEstimateLineItemsPages to read subsequent pages. */
export const makeListBillEstimateLineItems = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      listBillEstimateLineItemsOperation(),
    ),
  );

/** Lists all bill estimates for the account. This call returns one page. Use listBillEstimatesPages to read subsequent pages. */
export const makeListBillEstimates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      listBillEstimatesOperation(),
    ),
  );

/** Lists the commitment modifications associated with a bill scenario. This call returns one page. Use listBillScenarioCommitmentModificationsPages to read subsequent pages. */
export const makeListBillScenarioCommitmentModifications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      listBillScenarioCommitmentModificationsOperation(),
    ),
  );

/** Lists the usage modifications associated with a bill scenario. This call returns one page. Use listBillScenarioUsageModificationsPages to read subsequent pages. */
export const makeListBillScenarioUsageModifications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      listBillScenarioUsageModificationsOperation(),
    ),
  );

/** Lists all bill scenarios for the account. This call returns one page. Use listBillScenariosPages to read subsequent pages. */
export const makeListBillScenarios = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      listBillScenariosOperation(),
    ),
  );

/** Lists all tags associated with a specified resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      listTagsForResourceOperation(),
    ),
  );

/** Lists the usage associated with a workload estimate. This call returns one page. Use listWorkloadEstimateUsagePages to read subsequent pages. */
export const makeListWorkloadEstimateUsage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      listWorkloadEstimateUsageOperation(),
    ),
  );

/** Lists all workload estimates for the account. This call returns one page. Use listWorkloadEstimatesPages to read subsequent pages. */
export const makeListWorkloadEstimates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      listWorkloadEstimatesOperation(),
    ),
  );

/** Adds one or more tags to a specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(tagResourceOperation()),
  );

/** Removes one or more tags from a specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(untagResourceOperation()),
  );

/** Updates an existing bill estimate. */
export const makeUpdateBillEstimate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      updateBillEstimateOperation(),
    ),
  );

/** Updates an existing bill scenario. */
export const makeUpdateBillScenario = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      updateBillScenarioOperation(),
    ),
  );

/** Updates the preferences for Pricing Calculator. */
export const makeUpdatePreferences = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      updatePreferencesOperation(),
    ),
  );

/** Updates an existing workload estimate. */
export const makeUpdateWorkloadEstimate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      updateWorkloadEstimateOperation(),
    ),
  );

/** The makeBCMPricingCalculatorClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeBCMPricingCalculatorClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(bcmPricingCalculatorService);
    const bindOperationPages = aws.bindOperationPages(
      bcmPricingCalculatorService,
    );
    const listBillEstimateCommitmentsOperationDefinition =
      listBillEstimateCommitmentsOperation();
    const listBillEstimateInputCommitmentModificationsOperationDefinition =
      listBillEstimateInputCommitmentModificationsOperation();
    const listBillEstimateInputUsageModificationsOperationDefinition =
      listBillEstimateInputUsageModificationsOperation();
    const listBillEstimateLineItemsOperationDefinition =
      listBillEstimateLineItemsOperation();
    const listBillEstimatesOperationDefinition = listBillEstimatesOperation();
    const listBillScenarioCommitmentModificationsOperationDefinition =
      listBillScenarioCommitmentModificationsOperation();
    const listBillScenarioUsageModificationsOperationDefinition =
      listBillScenarioUsageModificationsOperation();
    const listBillScenariosOperationDefinition = listBillScenariosOperation();
    const listWorkloadEstimateUsageOperationDefinition =
      listWorkloadEstimateUsageOperation();
    const listWorkloadEstimatesOperationDefinition =
      listWorkloadEstimatesOperation();
    return {
      /** Create Compute Savings Plans, EC2 Instance Savings Plans, or EC2 Reserved Instances commitments that you want to model in a Bill Scenario. */
      batchCreateBillScenarioCommitmentModification: bindOperation(
        batchCreateBillScenarioCommitmentModificationOperation(),
      ),
      /** Create Amazon Web Services service usage that you want to model in a Bill Scenario. */
      batchCreateBillScenarioUsageModification: bindOperation(
        batchCreateBillScenarioUsageModificationOperation(),
      ),
      /** Create Amazon Web Services service usage that you want to model in a Workload Estimate. */
      batchCreateWorkloadEstimateUsage: bindOperation(
        batchCreateWorkloadEstimateUsageOperation(),
      ),
      /** Delete commitment that you have created in a Bill Scenario. You can only delete a commitment that you had added and cannot model deletion (or removal) of a existing commitment. If you want model deletion of an existing commitment, see the negate BillScenarioCommitmentModificationAction of BatchCreateBillScenarioCommitmentModification operation. */
      batchDeleteBillScenarioCommitmentModification: bindOperation(
        batchDeleteBillScenarioCommitmentModificationOperation(),
      ),
      /** Delete usage that you have created in a Bill Scenario. You can only delete usage that you had added and cannot model deletion (or removal) of a existing usage. If you want model removal of an existing usage, see BatchUpdateBillScenarioUsageModification. */
      batchDeleteBillScenarioUsageModification: bindOperation(
        batchDeleteBillScenarioUsageModificationOperation(),
      ),
      /** Delete usage that you have created in a Workload estimate. You can only delete usage that you had added and cannot model deletion (or removal) of a existing usage. If you want model removal of an existing usage, see BatchUpdateWorkloadEstimateUsage. */
      batchDeleteWorkloadEstimateUsage: bindOperation(
        batchDeleteWorkloadEstimateUsageOperation(),
      ),
      /** Update a newly added or existing commitment. You can update the commitment group based on a commitment ID and a Bill scenario ID. */
      batchUpdateBillScenarioCommitmentModification: bindOperation(
        batchUpdateBillScenarioCommitmentModificationOperation(),
      ),
      /** Update a newly added or existing usage lines. You can update the usage amounts, usage hour, and usage group based on a usage ID and a Bill scenario ID. */
      batchUpdateBillScenarioUsageModification: bindOperation(
        batchUpdateBillScenarioUsageModificationOperation(),
      ),
      /** Update a newly added or existing usage lines. You can update the usage amounts and usage group based on a usage ID and a Workload estimate ID. */
      batchUpdateWorkloadEstimateUsage: bindOperation(
        batchUpdateWorkloadEstimateUsageOperation(),
      ),
      /** Create a Bill estimate from a Bill scenario. In the Bill scenario you can model usage addition, usage changes, and usage removal. You can also model commitment addition and commitment removal. After all changes in a Bill scenario is made satisfactorily, you can call this API with a Bill scenario ID to generate the Bill estimate. Bill estimate calculates the pre-tax cost for your consolidated billing family, incorporating all modeled usage and commitments alongside existing usage and commitments from your most recent completed anniversary bill, with any applicable discounts applied. */
      createBillEstimate: bindOperation(createBillEstimateOperation()),
      /** Creates a new bill scenario to model potential changes to Amazon Web Services usage and costs. */
      createBillScenario: bindOperation(createBillScenarioOperation()),
      /** Creates a new workload estimate to model costs for a specific workload. */
      createWorkloadEstimate: bindOperation(createWorkloadEstimateOperation()),
      /** Deletes an existing bill estimate. Success means AWS accepted the request. */
      deleteBillEstimate: bindOperation(deleteBillEstimateOperation()),
      /** Deletes an existing bill scenario. Success means AWS accepted the request. */
      deleteBillScenario: bindOperation(deleteBillScenarioOperation()),
      /** Deletes an existing workload estimate. Success means AWS accepted the request. */
      deleteWorkloadEstimate: bindOperation(deleteWorkloadEstimateOperation()),
      /** Retrieves details of a specific bill estimate. */
      getBillEstimate: bindOperation(getBillEstimateOperation()),
      /** Retrieves details of a specific bill scenario. */
      getBillScenario: bindOperation(getBillScenarioOperation()),
      /** Retrieves the current preferences for Pricing Calculator. */
      getPreferences: bindOperation(getPreferencesOperation()),
      /** Retrieves details of a specific workload estimate. */
      getWorkloadEstimate: bindOperation(getWorkloadEstimateOperation()),
      /** Lists the commitments associated with a bill estimate. This call returns one page. Use listBillEstimateCommitmentsPages to read subsequent pages. */
      listBillEstimateCommitments: bindOperation(
        listBillEstimateCommitmentsOperationDefinition,
      ),
      /** Lists the input commitment modifications associated with a bill estimate. This call returns one page. Use listBillEstimateInputCommitmentModificationsPages to read subsequent pages. */
      listBillEstimateInputCommitmentModifications: bindOperation(
        listBillEstimateInputCommitmentModificationsOperationDefinition,
      ),
      /** Lists the input usage modifications associated with a bill estimate. This call returns one page. Use listBillEstimateInputUsageModificationsPages to read subsequent pages. */
      listBillEstimateInputUsageModifications: bindOperation(
        listBillEstimateInputUsageModificationsOperationDefinition,
      ),
      /** Lists the line items associated with a bill estimate. This call returns one page. Use listBillEstimateLineItemsPages to read subsequent pages. */
      listBillEstimateLineItems: bindOperation(
        listBillEstimateLineItemsOperationDefinition,
      ),
      /** Lists all bill estimates for the account. This call returns one page. Use listBillEstimatesPages to read subsequent pages. */
      listBillEstimates: bindOperation(listBillEstimatesOperationDefinition),
      /** Lists the commitment modifications associated with a bill scenario. This call returns one page. Use listBillScenarioCommitmentModificationsPages to read subsequent pages. */
      listBillScenarioCommitmentModifications: bindOperation(
        listBillScenarioCommitmentModificationsOperationDefinition,
      ),
      /** Lists the usage modifications associated with a bill scenario. This call returns one page. Use listBillScenarioUsageModificationsPages to read subsequent pages. */
      listBillScenarioUsageModifications: bindOperation(
        listBillScenarioUsageModificationsOperationDefinition,
      ),
      /** Lists all bill scenarios for the account. This call returns one page. Use listBillScenariosPages to read subsequent pages. */
      listBillScenarios: bindOperation(listBillScenariosOperationDefinition),
      /** Lists all tags associated with a specified resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Lists the usage associated with a workload estimate. This call returns one page. Use listWorkloadEstimateUsagePages to read subsequent pages. */
      listWorkloadEstimateUsage: bindOperation(
        listWorkloadEstimateUsageOperationDefinition,
      ),
      /** Lists all workload estimates for the account. This call returns one page. Use listWorkloadEstimatesPages to read subsequent pages. */
      listWorkloadEstimates: bindOperation(
        listWorkloadEstimatesOperationDefinition,
      ),
      /** Adds one or more tags to a specified resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes one or more tags from a specified resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an existing bill estimate. */
      updateBillEstimate: bindOperation(updateBillEstimateOperation()),
      /** Updates an existing bill scenario. */
      updateBillScenario: bindOperation(updateBillScenarioOperation()),
      /** Updates the preferences for Pricing Calculator. */
      updatePreferences: bindOperation(updatePreferencesOperation()),
      /** Updates an existing workload estimate. */
      updateWorkloadEstimate: bindOperation(updateWorkloadEstimateOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBillEstimateCommitmentsPages: bindOperationPages(
        listBillEstimateCommitmentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBillEstimateInputCommitmentModificationsPages: bindOperationPages(
        listBillEstimateInputCommitmentModificationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBillEstimateInputUsageModificationsPages: bindOperationPages(
        listBillEstimateInputUsageModificationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBillEstimateLineItemsPages: bindOperationPages(
        listBillEstimateLineItemsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBillEstimatesPages: bindOperationPages(
        listBillEstimatesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBillScenarioCommitmentModificationsPages: bindOperationPages(
        listBillScenarioCommitmentModificationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBillScenarioUsageModificationsPages: bindOperationPages(
        listBillScenarioUsageModificationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBillScenariosPages: bindOperationPages(
        listBillScenariosOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWorkloadEstimateUsagePages: bindOperationPages(
        listWorkloadEstimateUsageOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWorkloadEstimatesPages: bindOperationPages(
        listWorkloadEstimatesOperationDefinition,
      ),
    };
  },
);
