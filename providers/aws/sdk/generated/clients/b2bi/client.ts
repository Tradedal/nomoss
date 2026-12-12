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
  ConflictException as Schemas_ConflictException,
  CreateCapabilityRequest as Schemas_CreateCapabilityRequest,
  CreateCapabilityResponse as Schemas_CreateCapabilityResponse,
  CreatePartnershipRequest as Schemas_CreatePartnershipRequest,
  CreatePartnershipResponse as Schemas_CreatePartnershipResponse,
  CreateProfileRequest as Schemas_CreateProfileRequest,
  CreateProfileResponse as Schemas_CreateProfileResponse,
  CreateStarterMappingTemplateRequest as Schemas_CreateStarterMappingTemplateRequest,
  CreateStarterMappingTemplateResponse as Schemas_CreateStarterMappingTemplateResponse,
  CreateTransformerRequest as Schemas_CreateTransformerRequest,
  CreateTransformerResponse as Schemas_CreateTransformerResponse,
  DeleteCapabilityRequest as Schemas_DeleteCapabilityRequest,
  DeletePartnershipRequest as Schemas_DeletePartnershipRequest,
  DeleteProfileRequest as Schemas_DeleteProfileRequest,
  DeleteTransformerRequest as Schemas_DeleteTransformerRequest,
  GenerateMappingRequest as Schemas_GenerateMappingRequest,
  GenerateMappingResponse as Schemas_GenerateMappingResponse,
  GetCapabilityRequest as Schemas_GetCapabilityRequest,
  GetCapabilityResponse as Schemas_GetCapabilityResponse,
  GetPartnershipRequest as Schemas_GetPartnershipRequest,
  GetPartnershipResponse as Schemas_GetPartnershipResponse,
  GetProfileRequest as Schemas_GetProfileRequest,
  GetProfileResponse as Schemas_GetProfileResponse,
  GetTransformerJobRequest as Schemas_GetTransformerJobRequest,
  GetTransformerJobResponse as Schemas_GetTransformerJobResponse,
  GetTransformerRequest as Schemas_GetTransformerRequest,
  GetTransformerResponse as Schemas_GetTransformerResponse,
  InternalServerException as Schemas_InternalServerException,
  ListCapabilitiesRequest as Schemas_ListCapabilitiesRequest,
  ListCapabilitiesResponse as Schemas_ListCapabilitiesResponse,
  ListPartnershipsRequest as Schemas_ListPartnershipsRequest,
  ListPartnershipsResponse as Schemas_ListPartnershipsResponse,
  ListProfilesRequest as Schemas_ListProfilesRequest,
  ListProfilesResponse as Schemas_ListProfilesResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ListTransformersRequest as Schemas_ListTransformersRequest,
  ListTransformersResponse as Schemas_ListTransformersResponse,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartTransformerJobRequest as Schemas_StartTransformerJobRequest,
  StartTransformerJobResponse as Schemas_StartTransformerJobResponse,
  TagResourceRequest as Schemas_TagResourceRequest,
  TestConversionRequest as Schemas_TestConversionRequest,
  TestConversionResponse as Schemas_TestConversionResponse,
  TestMappingRequest as Schemas_TestMappingRequest,
  TestMappingResponse as Schemas_TestMappingResponse,
  TestParsingRequest as Schemas_TestParsingRequest,
  TestParsingResponse as Schemas_TestParsingResponse,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateCapabilityRequest as Schemas_UpdateCapabilityRequest,
  UpdateCapabilityResponse as Schemas_UpdateCapabilityResponse,
  UpdatePartnershipRequest as Schemas_UpdatePartnershipRequest,
  UpdatePartnershipResponse as Schemas_UpdatePartnershipResponse,
  UpdateProfileRequest as Schemas_UpdateProfileRequest,
  UpdateProfileResponse as Schemas_UpdateProfileResponse,
  UpdateTransformerRequest as Schemas_UpdateTransformerRequest,
  UpdateTransformerResponse as Schemas_UpdateTransformerResponse,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const b2BiService: AwsServiceDefinition = {
  service: "com.amazonaws.b2bi#B2BI",
  version: "2022-06-23",
  protocol: "awsJson1_0",
  signingName: "b2bi",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://b2bi.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://b2bi.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://b2bi.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://b2bi.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://b2bi.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://b2bi.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://b2bi-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://b2bi-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://b2bi-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://b2bi-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://b2bi-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://b2bi-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://b2bi.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://b2bi.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://b2bi.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://b2bi.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://b2bi.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://b2bi.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://b2bi-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://b2bi-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://b2bi-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://b2bi-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://b2bi-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://b2bi-fips.{region}.api.amazonwebservices.eu",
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

const b2BiErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const b2BiErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const b2BiErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const b2BiErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const b2BiErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const b2BiErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {},
  schema: Schemas_ThrottlingException,
};

const b2BiErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const createCapabilityOperation = () =>
  ({
    name: "CreateCapability",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "B2BI.CreateCapability",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateCapabilityRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateCapabilityRequest,
    output: Schemas_CreateCapabilityResponse,
    errors: [
      b2BiErrorValidationException,
      b2BiErrorServiceQuotaExceededException,
      b2BiErrorAccessDeniedException,
      b2BiErrorResourceNotFoundException,
      b2BiErrorConflictException,
      b2BiErrorThrottlingException,
      b2BiErrorInternalServerException,
    ],
  }) as const;

const createPartnershipOperation = () =>
  ({
    name: "CreatePartnership",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "B2BI.CreatePartnership",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreatePartnershipRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreatePartnershipRequest,
    output: Schemas_CreatePartnershipResponse,
    errors: [
      b2BiErrorValidationException,
      b2BiErrorServiceQuotaExceededException,
      b2BiErrorAccessDeniedException,
      b2BiErrorResourceNotFoundException,
      b2BiErrorConflictException,
      b2BiErrorThrottlingException,
      b2BiErrorInternalServerException,
    ],
  }) as const;

const createProfileOperation = () =>
  ({
    name: "CreateProfile",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "B2BI.CreateProfile",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateProfileRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateProfileRequest,
    output: Schemas_CreateProfileResponse,
    errors: [
      b2BiErrorValidationException,
      b2BiErrorServiceQuotaExceededException,
      b2BiErrorAccessDeniedException,
      b2BiErrorResourceNotFoundException,
      b2BiErrorConflictException,
      b2BiErrorThrottlingException,
      b2BiErrorInternalServerException,
    ],
  }) as const;

const createStarterMappingTemplateOperation = () =>
  ({
    name: "CreateStarterMappingTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "B2BI.CreateStarterMappingTemplate",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateStarterMappingTemplateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateStarterMappingTemplateRequest,
    output: Schemas_CreateStarterMappingTemplateResponse,
    errors: [
      b2BiErrorValidationException,
      b2BiErrorAccessDeniedException,
      b2BiErrorResourceNotFoundException,
      b2BiErrorInternalServerException,
    ],
  }) as const;

const createTransformerOperation = () =>
  ({
    name: "CreateTransformer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "B2BI.CreateTransformer",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateTransformerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateTransformerRequest,
    output: Schemas_CreateTransformerResponse,
    errors: [
      b2BiErrorValidationException,
      b2BiErrorServiceQuotaExceededException,
      b2BiErrorAccessDeniedException,
      b2BiErrorResourceNotFoundException,
      b2BiErrorConflictException,
      b2BiErrorThrottlingException,
      b2BiErrorInternalServerException,
    ],
  }) as const;

const deleteCapabilityOperation = () =>
  ({
    name: "DeleteCapability",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "B2BI.DeleteCapability",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteCapabilityRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteCapabilityRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      b2BiErrorValidationException,
      b2BiErrorAccessDeniedException,
      b2BiErrorResourceNotFoundException,
      b2BiErrorConflictException,
      b2BiErrorThrottlingException,
      b2BiErrorInternalServerException,
    ],
  }) as const;

const deletePartnershipOperation = () =>
  ({
    name: "DeletePartnership",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "B2BI.DeletePartnership",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeletePartnershipRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeletePartnershipRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      b2BiErrorValidationException,
      b2BiErrorAccessDeniedException,
      b2BiErrorResourceNotFoundException,
      b2BiErrorConflictException,
      b2BiErrorThrottlingException,
      b2BiErrorInternalServerException,
    ],
  }) as const;

const deleteProfileOperation = () =>
  ({
    name: "DeleteProfile",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "B2BI.DeleteProfile",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteProfileRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteProfileRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      b2BiErrorValidationException,
      b2BiErrorAccessDeniedException,
      b2BiErrorResourceNotFoundException,
      b2BiErrorConflictException,
      b2BiErrorThrottlingException,
      b2BiErrorInternalServerException,
    ],
  }) as const;

const deleteTransformerOperation = () =>
  ({
    name: "DeleteTransformer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "B2BI.DeleteTransformer",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteTransformerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteTransformerRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      b2BiErrorValidationException,
      b2BiErrorAccessDeniedException,
      b2BiErrorResourceNotFoundException,
      b2BiErrorConflictException,
      b2BiErrorThrottlingException,
      b2BiErrorInternalServerException,
    ],
  }) as const;

const generateMappingOperation = () =>
  ({
    name: "GenerateMapping",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "B2BI.GenerateMapping",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GenerateMappingRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GenerateMappingRequest,
    output: Schemas_GenerateMappingResponse,
    errors: [
      b2BiErrorValidationException,
      b2BiErrorAccessDeniedException,
      b2BiErrorThrottlingException,
      b2BiErrorInternalServerException,
    ],
  }) as const;

const getCapabilityOperation = () =>
  ({
    name: "GetCapability",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "B2BI.GetCapability",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetCapabilityRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetCapabilityRequest,
    output: Schemas_GetCapabilityResponse,
    errors: [
      b2BiErrorValidationException,
      b2BiErrorAccessDeniedException,
      b2BiErrorResourceNotFoundException,
      b2BiErrorThrottlingException,
      b2BiErrorInternalServerException,
    ],
  }) as const;

const getPartnershipOperation = () =>
  ({
    name: "GetPartnership",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "B2BI.GetPartnership",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetPartnershipRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetPartnershipRequest,
    output: Schemas_GetPartnershipResponse,
    errors: [
      b2BiErrorValidationException,
      b2BiErrorAccessDeniedException,
      b2BiErrorResourceNotFoundException,
      b2BiErrorThrottlingException,
      b2BiErrorInternalServerException,
    ],
  }) as const;

const getProfileOperation = () =>
  ({
    name: "GetProfile",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "B2BI.GetProfile",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetProfileRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetProfileRequest,
    output: Schemas_GetProfileResponse,
    errors: [
      b2BiErrorValidationException,
      b2BiErrorAccessDeniedException,
      b2BiErrorResourceNotFoundException,
      b2BiErrorThrottlingException,
      b2BiErrorInternalServerException,
    ],
  }) as const;

const getTransformerOperation = () =>
  ({
    name: "GetTransformer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "B2BI.GetTransformer",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetTransformerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetTransformerRequest,
    output: Schemas_GetTransformerResponse,
    errors: [
      b2BiErrorValidationException,
      b2BiErrorAccessDeniedException,
      b2BiErrorResourceNotFoundException,
      b2BiErrorThrottlingException,
      b2BiErrorInternalServerException,
    ],
  }) as const;

const getTransformerJobOperation = () =>
  ({
    name: "GetTransformerJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "B2BI.GetTransformerJob",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetTransformerJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetTransformerJobRequest,
    output: Schemas_GetTransformerJobResponse,
    errors: [
      b2BiErrorValidationException,
      b2BiErrorAccessDeniedException,
      b2BiErrorResourceNotFoundException,
      b2BiErrorThrottlingException,
      b2BiErrorInternalServerException,
    ],
  }) as const;

const listCapabilitiesOperation = () =>
  ({
    name: "ListCapabilities",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "B2BI.ListCapabilities",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListCapabilitiesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListCapabilitiesRequest,
    output: Schemas_ListCapabilitiesResponse,
    errors: [
      b2BiErrorValidationException,
      b2BiErrorAccessDeniedException,
      b2BiErrorThrottlingException,
      b2BiErrorInternalServerException,
    ],
  }) as const;

const listPartnershipsOperation = () =>
  ({
    name: "ListPartnerships",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "B2BI.ListPartnerships",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListPartnershipsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListPartnershipsRequest,
    output: Schemas_ListPartnershipsResponse,
    errors: [
      b2BiErrorValidationException,
      b2BiErrorAccessDeniedException,
      b2BiErrorResourceNotFoundException,
      b2BiErrorThrottlingException,
      b2BiErrorInternalServerException,
    ],
  }) as const;

const listProfilesOperation = () =>
  ({
    name: "ListProfiles",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "B2BI.ListProfiles",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListProfilesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListProfilesRequest,
    output: Schemas_ListProfilesResponse,
    errors: [
      b2BiErrorValidationException,
      b2BiErrorAccessDeniedException,
      b2BiErrorThrottlingException,
      b2BiErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "B2BI.ListTagsForResource",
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
      b2BiErrorValidationException,
      b2BiErrorResourceNotFoundException,
      b2BiErrorInternalServerException,
    ],
  }) as const;

const listTransformersOperation = () =>
  ({
    name: "ListTransformers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "B2BI.ListTransformers",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListTransformersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListTransformersRequest,
    output: Schemas_ListTransformersResponse,
    errors: [
      b2BiErrorValidationException,
      b2BiErrorAccessDeniedException,
      b2BiErrorThrottlingException,
      b2BiErrorInternalServerException,
    ],
  }) as const;

const startTransformerJobOperation = () =>
  ({
    name: "StartTransformerJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "B2BI.StartTransformerJob",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_StartTransformerJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StartTransformerJobRequest,
    output: Schemas_StartTransformerJobResponse,
    errors: [
      b2BiErrorValidationException,
      b2BiErrorAccessDeniedException,
      b2BiErrorResourceNotFoundException,
      b2BiErrorConflictException,
      b2BiErrorThrottlingException,
      b2BiErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "B2BI.TagResource",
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
      b2BiErrorValidationException,
      b2BiErrorResourceNotFoundException,
      b2BiErrorThrottlingException,
      b2BiErrorInternalServerException,
    ],
  }) as const;

const testConversionOperation = () =>
  ({
    name: "TestConversion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "B2BI.TestConversion",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_TestConversionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_TestConversionRequest,
    output: Schemas_TestConversionResponse,
    errors: [
      b2BiErrorValidationException,
      b2BiErrorAccessDeniedException,
      b2BiErrorResourceNotFoundException,
      b2BiErrorThrottlingException,
      b2BiErrorInternalServerException,
    ],
  }) as const;

const testMappingOperation = () =>
  ({
    name: "TestMapping",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "B2BI.TestMapping",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_TestMappingRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_TestMappingRequest,
    output: Schemas_TestMappingResponse,
    errors: [
      b2BiErrorValidationException,
      b2BiErrorAccessDeniedException,
      b2BiErrorResourceNotFoundException,
      b2BiErrorThrottlingException,
      b2BiErrorInternalServerException,
    ],
  }) as const;

const testParsingOperation = () =>
  ({
    name: "TestParsing",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "B2BI.TestParsing",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_TestParsingRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_TestParsingRequest,
    output: Schemas_TestParsingResponse,
    errors: [
      b2BiErrorValidationException,
      b2BiErrorAccessDeniedException,
      b2BiErrorResourceNotFoundException,
      b2BiErrorThrottlingException,
      b2BiErrorInternalServerException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "B2BI.UntagResource",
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
      b2BiErrorValidationException,
      b2BiErrorResourceNotFoundException,
      b2BiErrorInternalServerException,
    ],
  }) as const;

const updateCapabilityOperation = () =>
  ({
    name: "UpdateCapability",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "B2BI.UpdateCapability",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateCapabilityRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateCapabilityRequest,
    output: Schemas_UpdateCapabilityResponse,
    errors: [
      b2BiErrorValidationException,
      b2BiErrorServiceQuotaExceededException,
      b2BiErrorAccessDeniedException,
      b2BiErrorResourceNotFoundException,
      b2BiErrorConflictException,
      b2BiErrorThrottlingException,
      b2BiErrorInternalServerException,
    ],
  }) as const;

const updatePartnershipOperation = () =>
  ({
    name: "UpdatePartnership",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "B2BI.UpdatePartnership",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdatePartnershipRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdatePartnershipRequest,
    output: Schemas_UpdatePartnershipResponse,
    errors: [
      b2BiErrorValidationException,
      b2BiErrorServiceQuotaExceededException,
      b2BiErrorAccessDeniedException,
      b2BiErrorResourceNotFoundException,
      b2BiErrorConflictException,
      b2BiErrorThrottlingException,
      b2BiErrorInternalServerException,
    ],
  }) as const;

const updateProfileOperation = () =>
  ({
    name: "UpdateProfile",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "B2BI.UpdateProfile",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateProfileRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateProfileRequest,
    output: Schemas_UpdateProfileResponse,
    errors: [
      b2BiErrorValidationException,
      b2BiErrorServiceQuotaExceededException,
      b2BiErrorAccessDeniedException,
      b2BiErrorResourceNotFoundException,
      b2BiErrorConflictException,
      b2BiErrorThrottlingException,
      b2BiErrorInternalServerException,
    ],
  }) as const;

const updateTransformerOperation = () =>
  ({
    name: "UpdateTransformer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "B2BI.UpdateTransformer",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateTransformerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateTransformerRequest,
    output: Schemas_UpdateTransformerResponse,
    errors: [
      b2BiErrorValidationException,
      b2BiErrorServiceQuotaExceededException,
      b2BiErrorAccessDeniedException,
      b2BiErrorResourceNotFoundException,
      b2BiErrorConflictException,
      b2BiErrorThrottlingException,
      b2BiErrorInternalServerException,
    ],
  }) as const;

/** Instantiates a capability based on the specified parameters. A trading capability contains the information required to transform incoming EDI documents into JSON or XML outputs. */
export const makeCreateCapability = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(b2BiService)(createCapabilityOperation()),
  );

/** Creates a partnership between a customer and a trading partner, based on the supplied parameters. A partnership represents the connection between you and your trading partner. It ties together a profile and one or more trading capabilities. */
export const makeCreatePartnership = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(b2BiService)(createPartnershipOperation()),
  );

/** Creates a customer profile. You can have up to five customer profiles, each representing a distinct private network. A profile is the mechanism used to create the concept of a private network. */
export const makeCreateProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(b2BiService)(createProfileOperation()),
  );

/** Amazon Web Services B2B Data Interchange uses a mapping template in JSONata or XSLT format to transform a customer input file into a JSON or XML file that can be converted to EDI. */
export const makeCreateStarterMappingTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(b2BiService)(createStarterMappingTemplateOperation()),
  );

/** Creates a transformer. Amazon Web Services B2B Data Interchange currently supports two scenarios: */
export const makeCreateTransformer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(b2BiService)(createTransformerOperation()),
  );

/** Deletes the specified capability. A trading capability contains the information required to transform incoming EDI documents into JSON or XML outputs. Success means AWS accepted the request. */
export const makeDeleteCapability = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(b2BiService)(deleteCapabilityOperation()),
  );

/** Deletes the specified partnership. A partnership represents the connection between you and your trading partner. It ties together a profile and one or more trading capabilities. Success means AWS accepted the request. */
export const makeDeletePartnership = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(b2BiService)(deletePartnershipOperation()),
  );

/** Deletes the specified profile. A profile is the mechanism used to create the concept of a private network. Success means AWS accepted the request. */
export const makeDeleteProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(b2BiService)(deleteProfileOperation()),
  );

/** Deletes the specified transformer. A transformer can take an EDI file as input and transform it into a JSON-or XML-formatted document. Alternatively, a transformer can take a JSON-or XML-formatted document as input and transform it into an EDI file. Success means AWS accepted the request. */
export const makeDeleteTransformer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(b2BiService)(deleteTransformerOperation()),
  );

/** Takes sample input and output documents and uses Amazon Bedrock to generate a mapping automatically. Depending on the accuracy and other factors, you can then edit the mapping for your needs. */
export const makeGenerateMapping = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(b2BiService)(generateMappingOperation()),
  );

/** Retrieves the details for the specified capability. A trading capability contains the information required to transform incoming EDI documents into JSON or XML outputs. */
export const makeGetCapability = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(b2BiService)(getCapabilityOperation()),
  );

/** Retrieves the details for a partnership, based on the partner and profile IDs specified. A partnership represents the connection between you and your trading partner. It ties together a profile and one or more trading capabilities. */
export const makeGetPartnership = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(b2BiService)(getPartnershipOperation()),
  );

/** Retrieves the details for the profile specified by the profile ID. A profile is the mechanism used to create the concept of a private network. */
export const makeGetProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(b2BiService)(getProfileOperation()),
  );

/** Retrieves the details for the transformer specified by the transformer ID. A transformer can take an EDI file as input and transform it into a JSON-or XML-formatted document. Alternatively, a transformer can take a JSON-or XML-formatted document as input and transform it into an EDI file. */
export const makeGetTransformer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(b2BiService)(getTransformerOperation()),
  );

/** Returns the details of the transformer run, based on the Transformer job ID. */
export const makeGetTransformerJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(b2BiService)(getTransformerJobOperation()),
  );

/** Lists the capabilities associated with your Amazon Web Services account for your current or specified region. A trading capability contains the information required to transform incoming EDI documents into JSON or XML outputs. This call returns one page. Use listCapabilitiesPages to read subsequent pages. */
export const makeListCapabilities = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(b2BiService)(listCapabilitiesOperation()),
  );

/** Lists the partnerships associated with your Amazon Web Services account for your current or specified region. A partnership represents the connection between you and your trading partner. It ties together a profile and one or more trading capabilities. This call returns one page. Use listPartnershipsPages to read subsequent pages. */
export const makeListPartnerships = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(b2BiService)(listPartnershipsOperation()),
  );

/** Lists the profiles associated with your Amazon Web Services account for your current or specified region. A profile is the mechanism used to create the concept of a private network. This call returns one page. Use listProfilesPages to read subsequent pages. */
export const makeListProfiles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(b2BiService)(listProfilesOperation()),
  );

/** Lists all of the tags associated with the Amazon Resource Name (ARN) that you specify. The resource can be a capability, partnership, profile, or transformer. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(b2BiService)(listTagsForResourceOperation()),
  );

/** Lists the available transformers. A transformer can take an EDI file as input and transform it into a JSON-or XML-formatted document. Alternatively, a transformer can take a JSON-or XML-formatted document as input and transform it into an EDI file. This call returns one page. Use listTransformersPages to read subsequent pages. */
export const makeListTransformers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(b2BiService)(listTransformersOperation()),
  );

/** Runs a job, using a transformer, to parse input EDI (electronic data interchange) file into the output structures used by Amazon Web Services B2B Data Interchange. */
export const makeStartTransformerJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(b2BiService)(startTransformerJobOperation()),
  );

/** Attaches a key-value pair to a resource, as identified by its Amazon Resource Name (ARN). Resources are capability, partnership, profile, transformers and other entities. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(b2BiService)(tagResourceOperation()),
  );

/** This operation mimics the latter half of a typical Outbound EDI request. It takes an input JSON/XML in the B2Bi shape as input, converts it to an X12 EDI string, and return that string. */
export const makeTestConversion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(b2BiService)(testConversionOperation()),
  );

/** Maps the input file according to the provided template file. The API call downloads the file contents from the Amazon S3 location, and passes the contents in as a string, to the inputFileContent parameter. */
export const makeTestMapping = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(b2BiService)(testMappingOperation()),
  );

/** Parses the input EDI (electronic data interchange) file. The input file has a file size limit of 250 KB. */
export const makeTestParsing = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(b2BiService)(testParsingOperation()),
  );

/** Detaches a key-value pair from the specified resource, as identified by its Amazon Resource Name (ARN). Resources are capability, partnership, profile, transformers and other entities. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(b2BiService)(untagResourceOperation()),
  );

/** Updates some of the parameters for a capability, based on the specified parameters. A trading capability contains the information required to transform incoming EDI documents into JSON or XML outputs. */
export const makeUpdateCapability = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(b2BiService)(updateCapabilityOperation()),
  );

/** Updates some of the parameters for a partnership between a customer and trading partner. A partnership represents the connection between you and your trading partner. It ties together a profile and one or more trading capabilities. */
export const makeUpdatePartnership = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(b2BiService)(updatePartnershipOperation()),
  );

/** Updates the specified parameters for a profile. A profile is the mechanism used to create the concept of a private network. */
export const makeUpdateProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(b2BiService)(updateProfileOperation()),
  );

/** Updates the specified parameters for a transformer. A transformer can take an EDI file as input and transform it into a JSON-or XML-formatted document. Alternatively, a transformer can take a JSON-or XML-formatted document as input and transform it into an EDI file. */
export const makeUpdateTransformer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(b2BiService)(updateTransformerOperation()),
  );

/** The makeb2biClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeb2biClient = /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(b2BiService);
  const bindOperationPages = aws.bindOperationPages(b2BiService);
  const listCapabilitiesOperationDefinition = listCapabilitiesOperation();
  const listPartnershipsOperationDefinition = listPartnershipsOperation();
  const listProfilesOperationDefinition = listProfilesOperation();
  const listTransformersOperationDefinition = listTransformersOperation();
  return {
    /** Instantiates a capability based on the specified parameters. A trading capability contains the information required to transform incoming EDI documents into JSON or XML outputs. */
    createCapability: bindOperation(createCapabilityOperation()),
    /** Creates a partnership between a customer and a trading partner, based on the supplied parameters. A partnership represents the connection between you and your trading partner. It ties together a profile and one or more trading capabilities. */
    createPartnership: bindOperation(createPartnershipOperation()),
    /** Creates a customer profile. You can have up to five customer profiles, each representing a distinct private network. A profile is the mechanism used to create the concept of a private network. */
    createProfile: bindOperation(createProfileOperation()),
    /** Amazon Web Services B2B Data Interchange uses a mapping template in JSONata or XSLT format to transform a customer input file into a JSON or XML file that can be converted to EDI. */
    createStarterMappingTemplate: bindOperation(
      createStarterMappingTemplateOperation(),
    ),
    /** Creates a transformer. Amazon Web Services B2B Data Interchange currently supports two scenarios: */
    createTransformer: bindOperation(createTransformerOperation()),
    /** Deletes the specified capability. A trading capability contains the information required to transform incoming EDI documents into JSON or XML outputs. Success means AWS accepted the request. */
    deleteCapability: bindOperation(deleteCapabilityOperation()),
    /** Deletes the specified partnership. A partnership represents the connection between you and your trading partner. It ties together a profile and one or more trading capabilities. Success means AWS accepted the request. */
    deletePartnership: bindOperation(deletePartnershipOperation()),
    /** Deletes the specified profile. A profile is the mechanism used to create the concept of a private network. Success means AWS accepted the request. */
    deleteProfile: bindOperation(deleteProfileOperation()),
    /** Deletes the specified transformer. A transformer can take an EDI file as input and transform it into a JSON-or XML-formatted document. Alternatively, a transformer can take a JSON-or XML-formatted document as input and transform it into an EDI file. Success means AWS accepted the request. */
    deleteTransformer: bindOperation(deleteTransformerOperation()),
    /** Takes sample input and output documents and uses Amazon Bedrock to generate a mapping automatically. Depending on the accuracy and other factors, you can then edit the mapping for your needs. */
    generateMapping: bindOperation(generateMappingOperation()),
    /** Retrieves the details for the specified capability. A trading capability contains the information required to transform incoming EDI documents into JSON or XML outputs. */
    getCapability: bindOperation(getCapabilityOperation()),
    /** Retrieves the details for a partnership, based on the partner and profile IDs specified. A partnership represents the connection between you and your trading partner. It ties together a profile and one or more trading capabilities. */
    getPartnership: bindOperation(getPartnershipOperation()),
    /** Retrieves the details for the profile specified by the profile ID. A profile is the mechanism used to create the concept of a private network. */
    getProfile: bindOperation(getProfileOperation()),
    /** Retrieves the details for the transformer specified by the transformer ID. A transformer can take an EDI file as input and transform it into a JSON-or XML-formatted document. Alternatively, a transformer can take a JSON-or XML-formatted document as input and transform it into an EDI file. */
    getTransformer: bindOperation(getTransformerOperation()),
    /** Returns the details of the transformer run, based on the Transformer job ID. */
    getTransformerJob: bindOperation(getTransformerJobOperation()),
    /** Lists the capabilities associated with your Amazon Web Services account for your current or specified region. A trading capability contains the information required to transform incoming EDI documents into JSON or XML outputs. This call returns one page. Use listCapabilitiesPages to read subsequent pages. */
    listCapabilities: bindOperation(listCapabilitiesOperationDefinition),
    /** Lists the partnerships associated with your Amazon Web Services account for your current or specified region. A partnership represents the connection between you and your trading partner. It ties together a profile and one or more trading capabilities. This call returns one page. Use listPartnershipsPages to read subsequent pages. */
    listPartnerships: bindOperation(listPartnershipsOperationDefinition),
    /** Lists the profiles associated with your Amazon Web Services account for your current or specified region. A profile is the mechanism used to create the concept of a private network. This call returns one page. Use listProfilesPages to read subsequent pages. */
    listProfiles: bindOperation(listProfilesOperationDefinition),
    /** Lists all of the tags associated with the Amazon Resource Name (ARN) that you specify. The resource can be a capability, partnership, profile, or transformer. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Lists the available transformers. A transformer can take an EDI file as input and transform it into a JSON-or XML-formatted document. Alternatively, a transformer can take a JSON-or XML-formatted document as input and transform it into an EDI file. This call returns one page. Use listTransformersPages to read subsequent pages. */
    listTransformers: bindOperation(listTransformersOperationDefinition),
    /** Runs a job, using a transformer, to parse input EDI (electronic data interchange) file into the output structures used by Amazon Web Services B2B Data Interchange. */
    startTransformerJob: bindOperation(startTransformerJobOperation()),
    /** Attaches a key-value pair to a resource, as identified by its Amazon Resource Name (ARN). Resources are capability, partnership, profile, transformers and other entities. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** This operation mimics the latter half of a typical Outbound EDI request. It takes an input JSON/XML in the B2Bi shape as input, converts it to an X12 EDI string, and return that string. */
    testConversion: bindOperation(testConversionOperation()),
    /** Maps the input file according to the provided template file. The API call downloads the file contents from the Amazon S3 location, and passes the contents in as a string, to the inputFileContent parameter. */
    testMapping: bindOperation(testMappingOperation()),
    /** Parses the input EDI (electronic data interchange) file. The input file has a file size limit of 250 KB. */
    testParsing: bindOperation(testParsingOperation()),
    /** Detaches a key-value pair from the specified resource, as identified by its Amazon Resource Name (ARN). Resources are capability, partnership, profile, transformers and other entities. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates some of the parameters for a capability, based on the specified parameters. A trading capability contains the information required to transform incoming EDI documents into JSON or XML outputs. */
    updateCapability: bindOperation(updateCapabilityOperation()),
    /** Updates some of the parameters for a partnership between a customer and trading partner. A partnership represents the connection between you and your trading partner. It ties together a profile and one or more trading capabilities. */
    updatePartnership: bindOperation(updatePartnershipOperation()),
    /** Updates the specified parameters for a profile. A profile is the mechanism used to create the concept of a private network. */
    updateProfile: bindOperation(updateProfileOperation()),
    /** Updates the specified parameters for a transformer. A transformer can take an EDI file as input and transform it into a JSON-or XML-formatted document. Alternatively, a transformer can take a JSON-or XML-formatted document as input and transform it into an EDI file. */
    updateTransformer: bindOperation(updateTransformerOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCapabilitiesPages: bindOperationPages(
      listCapabilitiesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPartnershipsPages: bindOperationPages(
      listPartnershipsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listProfilesPages: bindOperationPages(listProfilesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTransformersPages: bindOperationPages(
      listTransformersOperationDefinition,
    ),
  };
});
