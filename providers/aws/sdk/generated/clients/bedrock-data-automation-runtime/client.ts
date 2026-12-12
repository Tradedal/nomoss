import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  GetDataAutomationStatusRequest as Schemas_GetDataAutomationStatusRequest,
  GetDataAutomationStatusResponse as Schemas_GetDataAutomationStatusResponse,
  InternalServerException as Schemas_InternalServerException,
  InvokeDataAutomationAsyncRequest as Schemas_InvokeDataAutomationAsyncRequest,
  InvokeDataAutomationAsyncResponse as Schemas_InvokeDataAutomationAsyncResponse,
  InvokeDataAutomationRequest as Schemas_InvokeDataAutomationRequest,
  InvokeDataAutomationResponse as Schemas_InvokeDataAutomationResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const bedrockDataAutomationRuntimeService: AwsServiceDefinition = {
  service:
    "com.amazonaws.bedrockdataautomationruntime#AmazonBedrockKeystoneRuntimeService",
  version: "2024-06-13",
  protocol: "awsJson1_1",
  signingName: "bedrock",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://bedrock-data-automation-runtime.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://bedrock-data-automation-runtime.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://bedrock-data-automation-runtime.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bedrock-data-automation-runtime.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bedrock-data-automation-runtime.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bedrock-data-automation-runtime.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://bedrock-data-automation-runtime-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://bedrock-data-automation-runtime-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://bedrock-data-automation-runtime-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bedrock-data-automation-runtime-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bedrock-data-automation-runtime-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bedrock-data-automation-runtime-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://bedrock-data-automation-runtime.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://bedrock-data-automation-runtime.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://bedrock-data-automation-runtime.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bedrock-data-automation-runtime.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bedrock-data-automation-runtime.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bedrock-data-automation-runtime.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://bedrock-data-automation-runtime-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://bedrock-data-automation-runtime-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://bedrock-data-automation-runtime-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bedrock-data-automation-runtime-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bedrock-data-automation-runtime-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bedrock-data-automation-runtime-fips.{region}.api.amazonwebservices.eu",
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

const bedrockDataAutomationRuntimeErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const bedrockDataAutomationRuntimeErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const bedrockDataAutomationRuntimeErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const bedrockDataAutomationRuntimeErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const bedrockDataAutomationRuntimeErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const bedrockDataAutomationRuntimeErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: Schemas_ServiceUnavailableException,
};

const bedrockDataAutomationRuntimeErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const getDataAutomationStatusOperation = () =>
  ({
    name: "GetDataAutomationStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonBedrockKeystoneRuntimeService.GetDataAutomationStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetDataAutomationStatusRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetDataAutomationStatusRequest,
    output: Schemas_GetDataAutomationStatusResponse,
    errors: [
      bedrockDataAutomationRuntimeErrorValidationException,
      bedrockDataAutomationRuntimeErrorAccessDeniedException,
      bedrockDataAutomationRuntimeErrorResourceNotFoundException,
      bedrockDataAutomationRuntimeErrorThrottlingException,
      bedrockDataAutomationRuntimeErrorInternalServerException,
    ],
  }) as const;

const invokeDataAutomationOperation = () =>
  ({
    name: "InvokeDataAutomation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonBedrockKeystoneRuntimeService.InvokeDataAutomation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_InvokeDataAutomationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_InvokeDataAutomationRequest,
    output: Schemas_InvokeDataAutomationResponse,
    errors: [
      bedrockDataAutomationRuntimeErrorValidationException,
      bedrockDataAutomationRuntimeErrorAccessDeniedException,
      bedrockDataAutomationRuntimeErrorThrottlingException,
      bedrockDataAutomationRuntimeErrorInternalServerException,
      bedrockDataAutomationRuntimeErrorServiceUnavailableException,
    ],
  }) as const;

const invokeDataAutomationAsyncOperation = () =>
  ({
    name: "InvokeDataAutomationAsync",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AmazonBedrockKeystoneRuntimeService.InvokeDataAutomationAsync",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_InvokeDataAutomationAsyncRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_InvokeDataAutomationAsyncRequest,
    output: Schemas_InvokeDataAutomationAsyncResponse,
    errors: [
      bedrockDataAutomationRuntimeErrorValidationException,
      bedrockDataAutomationRuntimeErrorServiceQuotaExceededException,
      bedrockDataAutomationRuntimeErrorAccessDeniedException,
      bedrockDataAutomationRuntimeErrorThrottlingException,
      bedrockDataAutomationRuntimeErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonBedrockKeystoneRuntimeService.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponse,
    errors: [
      bedrockDataAutomationRuntimeErrorValidationException,
      bedrockDataAutomationRuntimeErrorAccessDeniedException,
      bedrockDataAutomationRuntimeErrorResourceNotFoundException,
      bedrockDataAutomationRuntimeErrorThrottlingException,
      bedrockDataAutomationRuntimeErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonBedrockKeystoneRuntimeService.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      bedrockDataAutomationRuntimeErrorValidationException,
      bedrockDataAutomationRuntimeErrorServiceQuotaExceededException,
      bedrockDataAutomationRuntimeErrorAccessDeniedException,
      bedrockDataAutomationRuntimeErrorResourceNotFoundException,
      bedrockDataAutomationRuntimeErrorThrottlingException,
      bedrockDataAutomationRuntimeErrorInternalServerException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonBedrockKeystoneRuntimeService.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      bedrockDataAutomationRuntimeErrorValidationException,
      bedrockDataAutomationRuntimeErrorAccessDeniedException,
      bedrockDataAutomationRuntimeErrorResourceNotFoundException,
      bedrockDataAutomationRuntimeErrorThrottlingException,
      bedrockDataAutomationRuntimeErrorInternalServerException,
    ],
  }) as const;

/** API used to get data automation status. */
export const makeGetDataAutomationStatus = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(bedrockDataAutomationRuntimeService)(
      getDataAutomationStatusOperation(),
    ),
  );

/** Sync API: Invoke data automation. */
export const makeInvokeDataAutomation = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(bedrockDataAutomationRuntimeService)(
      invokeDataAutomationOperation(),
    ),
  );

/** Async API: Invoke data automation. */
export const makeInvokeDataAutomationAsync = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(bedrockDataAutomationRuntimeService)(
      invokeDataAutomationAsyncOperation(),
    ),
  );

/** List tags for an Amazon Bedrock Data Automation resource */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(bedrockDataAutomationRuntimeService)(
      listTagsForResourceOperation(),
    ),
  );

/** Tag an Amazon Bedrock Data Automation resource Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(bedrockDataAutomationRuntimeService)(
      tagResourceOperation(),
    ),
  );

/** Untag an Amazon Bedrock Data Automation resource Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(bedrockDataAutomationRuntimeService)(
      untagResourceOperation(),
    ),
  );

/** The makeBedrockDataAutomationRuntimeClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeBedrockDataAutomationRuntimeClient =
  /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
    const bindOperation = aws.bindOperation(
      bedrockDataAutomationRuntimeService,
    );
    return {
      /** API used to get data automation status. */
      getDataAutomationStatus: bindOperation(
        getDataAutomationStatusOperation(),
      ),
      /** Sync API: Invoke data automation. */
      invokeDataAutomation: bindOperation(invokeDataAutomationOperation()),
      /** Async API: Invoke data automation. */
      invokeDataAutomationAsync: bindOperation(
        invokeDataAutomationAsyncOperation(),
      ),
      /** List tags for an Amazon Bedrock Data Automation resource */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Tag an Amazon Bedrock Data Automation resource Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Untag an Amazon Bedrock Data Automation resource Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
    };
  });
