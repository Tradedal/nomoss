import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException,
  BatchCreateBillScenarioCommitmentModificationRequest,
  BatchCreateBillScenarioCommitmentModificationResponse,
  BatchCreateBillScenarioUsageModificationRequest,
  BatchCreateBillScenarioUsageModificationResponse,
  BatchCreateWorkloadEstimateUsageRequest,
  BatchCreateWorkloadEstimateUsageResponse,
  BatchDeleteBillScenarioCommitmentModificationRequest,
  BatchDeleteBillScenarioCommitmentModificationResponse,
  BatchDeleteBillScenarioUsageModificationRequest,
  BatchDeleteBillScenarioUsageModificationResponse,
  BatchDeleteWorkloadEstimateUsageRequest,
  BatchDeleteWorkloadEstimateUsageResponse,
  BatchUpdateBillScenarioCommitmentModificationRequest,
  BatchUpdateBillScenarioCommitmentModificationResponse,
  BatchUpdateBillScenarioUsageModificationRequest,
  BatchUpdateBillScenarioUsageModificationResponse,
  BatchUpdateWorkloadEstimateUsageRequest,
  BatchUpdateWorkloadEstimateUsageResponse,
  ConflictException,
  CreateBillEstimateRequest,
  CreateBillEstimateResponse,
  CreateBillScenarioRequest,
  CreateBillScenarioResponse,
  CreateWorkloadEstimateRequest,
  CreateWorkloadEstimateResponse,
  DataUnavailableException,
  DeleteBillEstimateRequest,
  DeleteBillScenarioRequest,
  DeleteWorkloadEstimateRequest,
  GetBillEstimateRequest,
  GetBillEstimateResponse,
  GetBillScenarioRequest,
  GetBillScenarioResponse,
  GetPreferencesRequest,
  GetPreferencesResponse,
  GetUsageLinesEstimatedCostRequest,
  GetUsageLinesEstimatedCostResponse,
  GetWorkloadEstimateRequest,
  GetWorkloadEstimateResponse,
  InternalServerException,
  ListBillEstimateCommitmentsRequest,
  ListBillEstimateCommitmentsResponse,
  ListBillEstimateInputCommitmentModificationsRequest,
  ListBillEstimateInputCommitmentModificationsResponse,
  ListBillEstimateInputUsageModificationsRequest,
  ListBillEstimateInputUsageModificationsResponse,
  ListBillEstimateLineItemsRequest,
  ListBillEstimateLineItemsResponse,
  ListBillEstimatesRequest,
  ListBillEstimatesResponse,
  ListBillScenarioCommitmentModificationsRequest,
  ListBillScenarioCommitmentModificationsResponse,
  ListBillScenariosRequest,
  ListBillScenariosResponse,
  ListBillScenarioUsageModificationsRequest,
  ListBillScenarioUsageModificationsResponse,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  ListWorkloadEstimatesRequest,
  ListWorkloadEstimatesResponse,
  ListWorkloadEstimateUsageRequest,
  ListWorkloadEstimateUsageResponse,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateBillEstimateRequest,
  UpdateBillEstimateResponse,
  UpdateBillScenarioRequest,
  UpdateBillScenarioResponse,
  UpdatePreferencesRequest,
  UpdatePreferencesResponse,
  UpdateWorkloadEstimateRequest,
  UpdateWorkloadEstimateResponse,
  ValidationException,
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
  schema: DataUnavailableException,
};

const bcmPricingCalculatorErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const bcmPricingCalculatorErrorAccessDeniedException = {
  name: "AccessDeniedException",
  code: "AccessDeniedCode",
  retryable: null,
  schema: AccessDeniedException,
};

const bcmPricingCalculatorErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  code: "ResourceNotFoundCode",
  retryable: null,
  schema: ResourceNotFoundException,
};

const bcmPricingCalculatorErrorConflictException = {
  name: "ConflictException",
  code: "ConflictCode",
  retryable: null,
  schema: ConflictException,
};

const bcmPricingCalculatorErrorThrottlingException = {
  name: "ThrottlingException",
  code: "ThrottlingCode",
  retryable: null,
  schema: ThrottlingException,
};

const bcmPricingCalculatorErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const bcmPricingCalculatorErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  code: "ServiceQuotaCode",
  retryable: null,
  schema: ServiceQuotaExceededException,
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
      payload: BatchCreateBillScenarioCommitmentModificationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: BatchCreateBillScenarioCommitmentModificationRequest,
    output: BatchCreateBillScenarioCommitmentModificationResponse,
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
      payload: BatchCreateBillScenarioUsageModificationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: BatchCreateBillScenarioUsageModificationRequest,
    output: BatchCreateBillScenarioUsageModificationResponse,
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
      payload: BatchCreateWorkloadEstimateUsageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: BatchCreateWorkloadEstimateUsageRequest,
    output: BatchCreateWorkloadEstimateUsageResponse,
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
      payload: BatchDeleteBillScenarioCommitmentModificationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: BatchDeleteBillScenarioCommitmentModificationRequest,
    output: BatchDeleteBillScenarioCommitmentModificationResponse,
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
      payload: BatchDeleteBillScenarioUsageModificationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: BatchDeleteBillScenarioUsageModificationRequest,
    output: BatchDeleteBillScenarioUsageModificationResponse,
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
      payload: BatchDeleteWorkloadEstimateUsageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: BatchDeleteWorkloadEstimateUsageRequest,
    output: BatchDeleteWorkloadEstimateUsageResponse,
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
      payload: BatchUpdateBillScenarioCommitmentModificationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: BatchUpdateBillScenarioCommitmentModificationRequest,
    output: BatchUpdateBillScenarioCommitmentModificationResponse,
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
      payload: BatchUpdateBillScenarioUsageModificationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: BatchUpdateBillScenarioUsageModificationRequest,
    output: BatchUpdateBillScenarioUsageModificationResponse,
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
      payload: BatchUpdateWorkloadEstimateUsageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: BatchUpdateWorkloadEstimateUsageRequest,
    output: BatchUpdateWorkloadEstimateUsageResponse,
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
      payload: CreateBillEstimateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateBillEstimateRequest,
    output: CreateBillEstimateResponse,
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
      payload: CreateBillScenarioRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateBillScenarioRequest,
    output: CreateBillScenarioResponse,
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
      payload: CreateWorkloadEstimateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateWorkloadEstimateRequest,
    output: CreateWorkloadEstimateResponse,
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
      payload: DeleteBillEstimateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteBillEstimateRequest,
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
      payload: DeleteBillScenarioRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteBillScenarioRequest,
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
      payload: DeleteWorkloadEstimateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteWorkloadEstimateRequest,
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
      payload: GetBillEstimateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetBillEstimateRequest,
    output: GetBillEstimateResponse,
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
      payload: GetBillScenarioRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetBillScenarioRequest,
    output: GetBillScenarioResponse,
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
      payload: GetPreferencesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetPreferencesRequest,
    output: GetPreferencesResponse,
    errors: [
      bcmPricingCalculatorErrorDataUnavailableException,
      bcmPricingCalculatorErrorValidationException,
      bcmPricingCalculatorErrorAccessDeniedException,
      bcmPricingCalculatorErrorThrottlingException,
      bcmPricingCalculatorErrorInternalServerException,
    ],
  }) as const;

const getUsageLinesEstimatedCostOperation = () =>
  ({
    name: "GetUsageLinesEstimatedCost",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBCMPricingCalculator.GetUsageLinesEstimatedCost",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetUsageLinesEstimatedCostRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetUsageLinesEstimatedCostRequest,
    output: GetUsageLinesEstimatedCostResponse,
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
      payload: GetWorkloadEstimateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetWorkloadEstimateRequest,
    output: GetWorkloadEstimateResponse,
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
      payload: ListBillEstimateCommitmentsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListBillEstimateCommitmentsRequest,
    output: ListBillEstimateCommitmentsResponse,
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
      payload: ListBillEstimateInputCommitmentModificationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListBillEstimateInputCommitmentModificationsRequest,
    output: ListBillEstimateInputCommitmentModificationsResponse,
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
      payload: ListBillEstimateInputUsageModificationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListBillEstimateInputUsageModificationsRequest,
    output: ListBillEstimateInputUsageModificationsResponse,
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
      payload: ListBillEstimateLineItemsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListBillEstimateLineItemsRequest,
    output: ListBillEstimateLineItemsResponse,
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
      payload: ListBillEstimatesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListBillEstimatesRequest,
    output: ListBillEstimatesResponse,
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
      payload: ListBillScenarioCommitmentModificationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListBillScenarioCommitmentModificationsRequest,
    output: ListBillScenarioCommitmentModificationsResponse,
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
      payload: ListBillScenarioUsageModificationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListBillScenarioUsageModificationsRequest,
    output: ListBillScenarioUsageModificationsResponse,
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
      payload: ListBillScenariosRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListBillScenariosRequest,
    output: ListBillScenariosResponse,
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
      payload: ListTagsForResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponse,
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
      payload: ListWorkloadEstimateUsageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListWorkloadEstimateUsageRequest,
    output: ListWorkloadEstimateUsageResponse,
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
      payload: ListWorkloadEstimatesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListWorkloadEstimatesRequest,
    output: ListWorkloadEstimatesResponse,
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
      payload: TagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: TagResourceRequest,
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
      payload: UntagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UntagResourceRequest,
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
      payload: UpdateBillEstimateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateBillEstimateRequest,
    output: UpdateBillEstimateResponse,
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
      payload: UpdateBillScenarioRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateBillScenarioRequest,
    output: UpdateBillScenarioResponse,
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
      payload: UpdatePreferencesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdatePreferencesRequest,
    output: UpdatePreferencesResponse,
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
      payload: UpdateWorkloadEstimateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateWorkloadEstimateRequest,
    output: UpdateWorkloadEstimateResponse,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      batchCreateBillScenarioCommitmentModificationOperation(),
    ),
  );

/** Create Amazon Web Services service usage that you want to model in a Bill Scenario. */
export const makeBatchCreateBillScenarioUsageModification = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      batchCreateBillScenarioUsageModificationOperation(),
    ),
  );

/** Create Amazon Web Services service usage that you want to model in a Workload Estimate. */
export const makeBatchCreateWorkloadEstimateUsage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      batchCreateWorkloadEstimateUsageOperation(),
    ),
  );

/** Delete commitment that you have created in a Bill Scenario. You can only delete a commitment that you had added and can't model deletion (or removal) of a existing commitment. If you want model deletion of an existing commitment, see the negate BillScenarioCommitmentModificationAction of BatchCreateBillScenarioCommitmentModification operation. */
export const makeBatchDeleteBillScenarioCommitmentModification = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      batchDeleteBillScenarioCommitmentModificationOperation(),
    ),
  );

/** Delete usage that you have created in a Bill Scenario. You can only delete usage that you had added and can't model deletion (or removal) of a existing usage. If you want model removal of an existing usage, see BatchUpdateBillScenarioUsageModification. */
export const makeBatchDeleteBillScenarioUsageModification = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      batchDeleteBillScenarioUsageModificationOperation(),
    ),
  );

/** Delete usage that you have created in a Workload estimate. You can only delete usage that you had added and can't model deletion (or removal) of a existing usage. If you want model removal of an existing usage, see BatchUpdateWorkloadEstimateUsage. */
export const makeBatchDeleteWorkloadEstimateUsage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      batchDeleteWorkloadEstimateUsageOperation(),
    ),
  );

/** Update a newly added or existing commitment. You can update the commitment group based on a commitment ID and a Bill scenario ID. */
export const makeBatchUpdateBillScenarioCommitmentModification = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      batchUpdateBillScenarioCommitmentModificationOperation(),
    ),
  );

/** Update a newly added or existing usage lines. You can update the usage amounts, usage hour, and usage group based on a usage ID and a Bill scenario ID. */
export const makeBatchUpdateBillScenarioUsageModification = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      batchUpdateBillScenarioUsageModificationOperation(),
    ),
  );

/** Update a newly added or existing usage lines. You can update the usage amounts and usage group based on a usage ID and a Workload estimate ID. */
export const makeBatchUpdateWorkloadEstimateUsage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      batchUpdateWorkloadEstimateUsageOperation(),
    ),
  );

/** Create a Bill estimate from a Bill scenario. In the Bill scenario you can model usage addition, usage changes, and usage removal. You can also model commitment addition and commitment removal. After all changes in a Bill scenario is made satisfactorily, you can call this API with a Bill scenario ID to generate the Bill estimate. Bill estimate calculates the pre-tax cost for your consolidated billing family, incorporating all modeled usage and commitments alongside existing usage and commitments from your most recent completed anniversary bill, with any applicable discounts applied. */
export const makeCreateBillEstimate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      createBillEstimateOperation(),
    ),
  );

/** Creates a new bill scenario to model potential changes to Amazon Web Services usage and costs. */
export const makeCreateBillScenario = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      createBillScenarioOperation(),
    ),
  );

/** Creates a new workload estimate to model costs for a specific workload. */
export const makeCreateWorkloadEstimate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      createWorkloadEstimateOperation(),
    ),
  );

/** Deletes an existing bill estimate. Success means AWS accepted the request. */
export const makeDeleteBillEstimate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      deleteBillEstimateOperation(),
    ),
  );

/** Deletes an existing bill scenario. Success means AWS accepted the request. */
export const makeDeleteBillScenario = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      deleteBillScenarioOperation(),
    ),
  );

/** Deletes an existing workload estimate. Success means AWS accepted the request. */
export const makeDeleteWorkloadEstimate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      deleteWorkloadEstimateOperation(),
    ),
  );

/** Retrieves details of a specific bill estimate. */
export const makeGetBillEstimate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(getBillEstimateOperation()),
  );

/** Retrieves details of a specific bill scenario. */
export const makeGetBillScenario = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(getBillScenarioOperation()),
  );

/** Retrieves the current preferences for Pricing Calculator. */
export const makeGetPreferences = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(getPreferencesOperation()),
  );

/** Retrieves the estimated cost of a list of usage lines. Each usage line identifies a billing line by its service code, usage type, and operation, and includes the usage amount to price. The estimate is based on Amazon Web Services pricing data and the rate type you choose. It doesn't include taxes, and your actual charges depend on your usage. */
export const makeGetUsageLinesEstimatedCost = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      getUsageLinesEstimatedCostOperation(),
    ),
  );

/** Retrieves details of a specific workload estimate. */
export const makeGetWorkloadEstimate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      getWorkloadEstimateOperation(),
    ),
  );

/** Lists the commitments associated with a bill estimate. This call returns one page. Use listBillEstimateCommitmentsPages to read subsequent pages. */
export const makeListBillEstimateCommitments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      listBillEstimateCommitmentsOperation(),
    ),
  );

/** Lists the input commitment modifications associated with a bill estimate. This call returns one page. Use listBillEstimateInputCommitmentModificationsPages to read subsequent pages. */
export const makeListBillEstimateInputCommitmentModifications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      listBillEstimateInputCommitmentModificationsOperation(),
    ),
  );

/** Lists the input usage modifications associated with a bill estimate. This call returns one page. Use listBillEstimateInputUsageModificationsPages to read subsequent pages. */
export const makeListBillEstimateInputUsageModifications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      listBillEstimateInputUsageModificationsOperation(),
    ),
  );

/** Lists the line items associated with a bill estimate. This call returns one page. Use listBillEstimateLineItemsPages to read subsequent pages. */
export const makeListBillEstimateLineItems = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      listBillEstimateLineItemsOperation(),
    ),
  );

/** Lists all bill estimates for the account. This call returns one page. Use listBillEstimatesPages to read subsequent pages. */
export const makeListBillEstimates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      listBillEstimatesOperation(),
    ),
  );

/** Lists the commitment modifications associated with a bill scenario. This call returns one page. Use listBillScenarioCommitmentModificationsPages to read subsequent pages. */
export const makeListBillScenarioCommitmentModifications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      listBillScenarioCommitmentModificationsOperation(),
    ),
  );

/** Lists the usage modifications associated with a bill scenario. This call returns one page. Use listBillScenarioUsageModificationsPages to read subsequent pages. */
export const makeListBillScenarioUsageModifications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      listBillScenarioUsageModificationsOperation(),
    ),
  );

/** Lists all bill scenarios for the account. This call returns one page. Use listBillScenariosPages to read subsequent pages. */
export const makeListBillScenarios = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      listBillScenariosOperation(),
    ),
  );

/** Lists all tags associated with a specified resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      listTagsForResourceOperation(),
    ),
  );

/** Lists the usage associated with a workload estimate. This call returns one page. Use listWorkloadEstimateUsagePages to read subsequent pages. */
export const makeListWorkloadEstimateUsage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      listWorkloadEstimateUsageOperation(),
    ),
  );

/** Lists all workload estimates for the account. This call returns one page. Use listWorkloadEstimatesPages to read subsequent pages. */
export const makeListWorkloadEstimates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      listWorkloadEstimatesOperation(),
    ),
  );

/** Adds one or more tags to a specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(tagResourceOperation()),
  );

/** Removes one or more tags from a specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(untagResourceOperation()),
  );

/** Updates an existing bill estimate. */
export const makeUpdateBillEstimate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      updateBillEstimateOperation(),
    ),
  );

/** Updates an existing bill scenario. */
export const makeUpdateBillScenario = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      updateBillScenarioOperation(),
    ),
  );

/** Updates the preferences for Pricing Calculator. */
export const makeUpdatePreferences = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      updatePreferencesOperation(),
    ),
  );

/** Updates an existing workload estimate. */
export const makeUpdateWorkloadEstimate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmPricingCalculatorService)(
      updateWorkloadEstimateOperation(),
    ),
  );

/** The makeBCMPricingCalculatorClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeBCMPricingCalculatorClient = /* @__PURE__ */ map(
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
      /** Delete commitment that you have created in a Bill Scenario. You can only delete a commitment that you had added and can't model deletion (or removal) of a existing commitment. If you want model deletion of an existing commitment, see the negate BillScenarioCommitmentModificationAction of BatchCreateBillScenarioCommitmentModification operation. */
      batchDeleteBillScenarioCommitmentModification: bindOperation(
        batchDeleteBillScenarioCommitmentModificationOperation(),
      ),
      /** Delete usage that you have created in a Bill Scenario. You can only delete usage that you had added and can't model deletion (or removal) of a existing usage. If you want model removal of an existing usage, see BatchUpdateBillScenarioUsageModification. */
      batchDeleteBillScenarioUsageModification: bindOperation(
        batchDeleteBillScenarioUsageModificationOperation(),
      ),
      /** Delete usage that you have created in a Workload estimate. You can only delete usage that you had added and can't model deletion (or removal) of a existing usage. If you want model removal of an existing usage, see BatchUpdateWorkloadEstimateUsage. */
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
      /** Retrieves the estimated cost of a list of usage lines. Each usage line identifies a billing line by its service code, usage type, and operation, and includes the usage amount to price. The estimate is based on Amazon Web Services pricing data and the rate type you choose. It doesn't include taxes, and your actual charges depend on your usage. */
      getUsageLinesEstimatedCost: bindOperation(
        getUsageLinesEstimatedCostOperation(),
      ),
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
