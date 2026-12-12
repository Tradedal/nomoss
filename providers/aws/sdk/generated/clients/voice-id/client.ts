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
  AssociateFraudsterRequest as Schemas_AssociateFraudsterRequest,
  AssociateFraudsterResponse as Schemas_AssociateFraudsterResponse,
  ConflictException as Schemas_ConflictException,
  CreateDomainRequest as Schemas_CreateDomainRequest,
  CreateDomainResponse as Schemas_CreateDomainResponse,
  CreateWatchlistRequest as Schemas_CreateWatchlistRequest,
  CreateWatchlistResponse as Schemas_CreateWatchlistResponse,
  DeleteDomainRequest as Schemas_DeleteDomainRequest,
  DeleteFraudsterRequest as Schemas_DeleteFraudsterRequest,
  DeleteSpeakerRequest as Schemas_DeleteSpeakerRequest,
  DeleteWatchlistRequest as Schemas_DeleteWatchlistRequest,
  DescribeDomainRequest as Schemas_DescribeDomainRequest,
  DescribeDomainResponse as Schemas_DescribeDomainResponse,
  DescribeFraudsterRegistrationJobRequest as Schemas_DescribeFraudsterRegistrationJobRequest,
  DescribeFraudsterRegistrationJobResponse as Schemas_DescribeFraudsterRegistrationJobResponse,
  DescribeFraudsterRequest as Schemas_DescribeFraudsterRequest,
  DescribeFraudsterResponse as Schemas_DescribeFraudsterResponse,
  DescribeSpeakerEnrollmentJobRequest as Schemas_DescribeSpeakerEnrollmentJobRequest,
  DescribeSpeakerEnrollmentJobResponse as Schemas_DescribeSpeakerEnrollmentJobResponse,
  DescribeSpeakerRequest as Schemas_DescribeSpeakerRequest,
  DescribeSpeakerResponse as Schemas_DescribeSpeakerResponse,
  DescribeWatchlistRequest as Schemas_DescribeWatchlistRequest,
  DescribeWatchlistResponse as Schemas_DescribeWatchlistResponse,
  DisassociateFraudsterRequest as Schemas_DisassociateFraudsterRequest,
  DisassociateFraudsterResponse as Schemas_DisassociateFraudsterResponse,
  EvaluateSessionRequest as Schemas_EvaluateSessionRequest,
  EvaluateSessionResponse as Schemas_EvaluateSessionResponse,
  InternalServerException as Schemas_InternalServerException,
  ListDomainsRequest as Schemas_ListDomainsRequest,
  ListDomainsResponse as Schemas_ListDomainsResponse,
  ListFraudsterRegistrationJobsRequest as Schemas_ListFraudsterRegistrationJobsRequest,
  ListFraudsterRegistrationJobsResponse as Schemas_ListFraudsterRegistrationJobsResponse,
  ListFraudstersRequest as Schemas_ListFraudstersRequest,
  ListFraudstersResponse as Schemas_ListFraudstersResponse,
  ListSpeakerEnrollmentJobsRequest as Schemas_ListSpeakerEnrollmentJobsRequest,
  ListSpeakerEnrollmentJobsResponse as Schemas_ListSpeakerEnrollmentJobsResponse,
  ListSpeakersRequest as Schemas_ListSpeakersRequest,
  ListSpeakersResponse as Schemas_ListSpeakersResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ListWatchlistsRequest as Schemas_ListWatchlistsRequest,
  ListWatchlistsResponse as Schemas_ListWatchlistsResponse,
  OptOutSpeakerRequest as Schemas_OptOutSpeakerRequest,
  OptOutSpeakerResponse as Schemas_OptOutSpeakerResponse,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartFraudsterRegistrationJobRequest as Schemas_StartFraudsterRegistrationJobRequest,
  StartFraudsterRegistrationJobResponse as Schemas_StartFraudsterRegistrationJobResponse,
  StartSpeakerEnrollmentJobRequest as Schemas_StartSpeakerEnrollmentJobRequest,
  StartSpeakerEnrollmentJobResponse as Schemas_StartSpeakerEnrollmentJobResponse,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateDomainRequest as Schemas_UpdateDomainRequest,
  UpdateDomainResponse as Schemas_UpdateDomainResponse,
  UpdateWatchlistRequest as Schemas_UpdateWatchlistRequest,
  UpdateWatchlistResponse as Schemas_UpdateWatchlistResponse,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const voiceIdService: AwsServiceDefinition = {
  service: "com.amazonaws.voiceid#VoiceID",
  version: "2021-09-27",
  protocol: "awsJson1_0",
  signingName: "voiceid",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://voiceid.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://voiceid.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://voiceid.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://voiceid.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://voiceid.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://voiceid.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://voiceid-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://voiceid-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://voiceid-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://voiceid-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://voiceid-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://voiceid-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://voiceid.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://voiceid.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://voiceid.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://voiceid.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://voiceid.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://voiceid.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://voiceid-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://voiceid-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://voiceid-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://voiceid-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://voiceid-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://voiceid-fips.{region}.api.amazonwebservices.eu",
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

const voiceIdErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const voiceIdErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const voiceIdErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const voiceIdErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const voiceIdErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const voiceIdErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const voiceIdErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const associateFraudsterOperation = () =>
  ({
    name: "AssociateFraudster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VoiceID.AssociateFraudster",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_AssociateFraudsterRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_AssociateFraudsterRequest,
    output: Schemas_AssociateFraudsterResponse,
    errors: [
      voiceIdErrorValidationException,
      voiceIdErrorServiceQuotaExceededException,
      voiceIdErrorAccessDeniedException,
      voiceIdErrorResourceNotFoundException,
      voiceIdErrorConflictException,
      voiceIdErrorThrottlingException,
      voiceIdErrorInternalServerException,
    ],
  }) as const;

const createDomainOperation = () =>
  ({
    name: "CreateDomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VoiceID.CreateDomain",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateDomainRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateDomainRequest,
    output: Schemas_CreateDomainResponse,
    errors: [
      voiceIdErrorValidationException,
      voiceIdErrorServiceQuotaExceededException,
      voiceIdErrorAccessDeniedException,
      voiceIdErrorResourceNotFoundException,
      voiceIdErrorConflictException,
      voiceIdErrorThrottlingException,
      voiceIdErrorInternalServerException,
    ],
  }) as const;

const createWatchlistOperation = () =>
  ({
    name: "CreateWatchlist",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VoiceID.CreateWatchlist",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateWatchlistRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateWatchlistRequest,
    output: Schemas_CreateWatchlistResponse,
    errors: [
      voiceIdErrorValidationException,
      voiceIdErrorServiceQuotaExceededException,
      voiceIdErrorAccessDeniedException,
      voiceIdErrorResourceNotFoundException,
      voiceIdErrorConflictException,
      voiceIdErrorThrottlingException,
      voiceIdErrorInternalServerException,
    ],
  }) as const;

const deleteDomainOperation = () =>
  ({
    name: "DeleteDomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VoiceID.DeleteDomain",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteDomainRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteDomainRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      voiceIdErrorValidationException,
      voiceIdErrorAccessDeniedException,
      voiceIdErrorResourceNotFoundException,
      voiceIdErrorConflictException,
      voiceIdErrorThrottlingException,
      voiceIdErrorInternalServerException,
    ],
  }) as const;

const deleteFraudsterOperation = () =>
  ({
    name: "DeleteFraudster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VoiceID.DeleteFraudster",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteFraudsterRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteFraudsterRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      voiceIdErrorValidationException,
      voiceIdErrorAccessDeniedException,
      voiceIdErrorResourceNotFoundException,
      voiceIdErrorConflictException,
      voiceIdErrorThrottlingException,
      voiceIdErrorInternalServerException,
    ],
  }) as const;

const deleteSpeakerOperation = () =>
  ({
    name: "DeleteSpeaker",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VoiceID.DeleteSpeaker",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteSpeakerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteSpeakerRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      voiceIdErrorValidationException,
      voiceIdErrorAccessDeniedException,
      voiceIdErrorResourceNotFoundException,
      voiceIdErrorConflictException,
      voiceIdErrorThrottlingException,
      voiceIdErrorInternalServerException,
    ],
  }) as const;

const deleteWatchlistOperation = () =>
  ({
    name: "DeleteWatchlist",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VoiceID.DeleteWatchlist",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteWatchlistRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteWatchlistRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      voiceIdErrorValidationException,
      voiceIdErrorAccessDeniedException,
      voiceIdErrorResourceNotFoundException,
      voiceIdErrorConflictException,
      voiceIdErrorThrottlingException,
      voiceIdErrorInternalServerException,
    ],
  }) as const;

const describeDomainOperation = () =>
  ({
    name: "DescribeDomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VoiceID.DescribeDomain",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeDomainRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeDomainRequest,
    output: Schemas_DescribeDomainResponse,
    errors: [
      voiceIdErrorValidationException,
      voiceIdErrorAccessDeniedException,
      voiceIdErrorResourceNotFoundException,
      voiceIdErrorThrottlingException,
      voiceIdErrorInternalServerException,
    ],
  }) as const;

const describeFraudsterOperation = () =>
  ({
    name: "DescribeFraudster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VoiceID.DescribeFraudster",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeFraudsterRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeFraudsterRequest,
    output: Schemas_DescribeFraudsterResponse,
    errors: [
      voiceIdErrorValidationException,
      voiceIdErrorAccessDeniedException,
      voiceIdErrorResourceNotFoundException,
      voiceIdErrorThrottlingException,
      voiceIdErrorInternalServerException,
    ],
  }) as const;

const describeFraudsterRegistrationJobOperation = () =>
  ({
    name: "DescribeFraudsterRegistrationJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VoiceID.DescribeFraudsterRegistrationJob",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeFraudsterRegistrationJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeFraudsterRegistrationJobRequest,
    output: Schemas_DescribeFraudsterRegistrationJobResponse,
    errors: [
      voiceIdErrorValidationException,
      voiceIdErrorAccessDeniedException,
      voiceIdErrorResourceNotFoundException,
      voiceIdErrorThrottlingException,
      voiceIdErrorInternalServerException,
    ],
  }) as const;

const describeSpeakerOperation = () =>
  ({
    name: "DescribeSpeaker",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VoiceID.DescribeSpeaker",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeSpeakerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeSpeakerRequest,
    output: Schemas_DescribeSpeakerResponse,
    errors: [
      voiceIdErrorValidationException,
      voiceIdErrorAccessDeniedException,
      voiceIdErrorResourceNotFoundException,
      voiceIdErrorThrottlingException,
      voiceIdErrorInternalServerException,
    ],
  }) as const;

const describeSpeakerEnrollmentJobOperation = () =>
  ({
    name: "DescribeSpeakerEnrollmentJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VoiceID.DescribeSpeakerEnrollmentJob",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeSpeakerEnrollmentJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeSpeakerEnrollmentJobRequest,
    output: Schemas_DescribeSpeakerEnrollmentJobResponse,
    errors: [
      voiceIdErrorValidationException,
      voiceIdErrorAccessDeniedException,
      voiceIdErrorResourceNotFoundException,
      voiceIdErrorThrottlingException,
      voiceIdErrorInternalServerException,
    ],
  }) as const;

const describeWatchlistOperation = () =>
  ({
    name: "DescribeWatchlist",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VoiceID.DescribeWatchlist",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeWatchlistRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeWatchlistRequest,
    output: Schemas_DescribeWatchlistResponse,
    errors: [
      voiceIdErrorValidationException,
      voiceIdErrorAccessDeniedException,
      voiceIdErrorResourceNotFoundException,
      voiceIdErrorThrottlingException,
      voiceIdErrorInternalServerException,
    ],
  }) as const;

const disassociateFraudsterOperation = () =>
  ({
    name: "DisassociateFraudster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VoiceID.DisassociateFraudster",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DisassociateFraudsterRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DisassociateFraudsterRequest,
    output: Schemas_DisassociateFraudsterResponse,
    errors: [
      voiceIdErrorValidationException,
      voiceIdErrorAccessDeniedException,
      voiceIdErrorResourceNotFoundException,
      voiceIdErrorConflictException,
      voiceIdErrorThrottlingException,
      voiceIdErrorInternalServerException,
    ],
  }) as const;

const evaluateSessionOperation = () =>
  ({
    name: "EvaluateSession",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VoiceID.EvaluateSession",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_EvaluateSessionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_EvaluateSessionRequest,
    output: Schemas_EvaluateSessionResponse,
    errors: [
      voiceIdErrorValidationException,
      voiceIdErrorAccessDeniedException,
      voiceIdErrorResourceNotFoundException,
      voiceIdErrorConflictException,
      voiceIdErrorThrottlingException,
      voiceIdErrorInternalServerException,
    ],
  }) as const;

const listDomainsOperation = () =>
  ({
    name: "ListDomains",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VoiceID.ListDomains",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListDomainsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListDomainsRequest,
    output: Schemas_ListDomainsResponse,
    errors: [
      voiceIdErrorValidationException,
      voiceIdErrorAccessDeniedException,
      voiceIdErrorThrottlingException,
      voiceIdErrorInternalServerException,
    ],
  }) as const;

const listFraudsterRegistrationJobsOperation = () =>
  ({
    name: "ListFraudsterRegistrationJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VoiceID.ListFraudsterRegistrationJobs",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListFraudsterRegistrationJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListFraudsterRegistrationJobsRequest,
    output: Schemas_ListFraudsterRegistrationJobsResponse,
    errors: [
      voiceIdErrorValidationException,
      voiceIdErrorAccessDeniedException,
      voiceIdErrorResourceNotFoundException,
      voiceIdErrorThrottlingException,
      voiceIdErrorInternalServerException,
    ],
  }) as const;

const listFraudstersOperation = () =>
  ({
    name: "ListFraudsters",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VoiceID.ListFraudsters",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListFraudstersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListFraudstersRequest,
    output: Schemas_ListFraudstersResponse,
    errors: [
      voiceIdErrorValidationException,
      voiceIdErrorAccessDeniedException,
      voiceIdErrorResourceNotFoundException,
      voiceIdErrorThrottlingException,
      voiceIdErrorInternalServerException,
    ],
  }) as const;

const listSpeakerEnrollmentJobsOperation = () =>
  ({
    name: "ListSpeakerEnrollmentJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VoiceID.ListSpeakerEnrollmentJobs",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListSpeakerEnrollmentJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListSpeakerEnrollmentJobsRequest,
    output: Schemas_ListSpeakerEnrollmentJobsResponse,
    errors: [
      voiceIdErrorValidationException,
      voiceIdErrorAccessDeniedException,
      voiceIdErrorResourceNotFoundException,
      voiceIdErrorThrottlingException,
      voiceIdErrorInternalServerException,
    ],
  }) as const;

const listSpeakersOperation = () =>
  ({
    name: "ListSpeakers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VoiceID.ListSpeakers",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListSpeakersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListSpeakersRequest,
    output: Schemas_ListSpeakersResponse,
    errors: [
      voiceIdErrorValidationException,
      voiceIdErrorAccessDeniedException,
      voiceIdErrorResourceNotFoundException,
      voiceIdErrorThrottlingException,
      voiceIdErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VoiceID.ListTagsForResource",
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
      voiceIdErrorValidationException,
      voiceIdErrorAccessDeniedException,
      voiceIdErrorResourceNotFoundException,
      voiceIdErrorThrottlingException,
      voiceIdErrorInternalServerException,
    ],
  }) as const;

const listWatchlistsOperation = () =>
  ({
    name: "ListWatchlists",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VoiceID.ListWatchlists",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListWatchlistsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListWatchlistsRequest,
    output: Schemas_ListWatchlistsResponse,
    errors: [
      voiceIdErrorValidationException,
      voiceIdErrorAccessDeniedException,
      voiceIdErrorResourceNotFoundException,
      voiceIdErrorThrottlingException,
      voiceIdErrorInternalServerException,
    ],
  }) as const;

const optOutSpeakerOperation = () =>
  ({
    name: "OptOutSpeaker",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VoiceID.OptOutSpeaker",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_OptOutSpeakerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_OptOutSpeakerRequest,
    output: Schemas_OptOutSpeakerResponse,
    errors: [
      voiceIdErrorValidationException,
      voiceIdErrorServiceQuotaExceededException,
      voiceIdErrorAccessDeniedException,
      voiceIdErrorResourceNotFoundException,
      voiceIdErrorConflictException,
      voiceIdErrorThrottlingException,
      voiceIdErrorInternalServerException,
    ],
  }) as const;

const startFraudsterRegistrationJobOperation = () =>
  ({
    name: "StartFraudsterRegistrationJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VoiceID.StartFraudsterRegistrationJob",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_StartFraudsterRegistrationJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StartFraudsterRegistrationJobRequest,
    output: Schemas_StartFraudsterRegistrationJobResponse,
    errors: [
      voiceIdErrorValidationException,
      voiceIdErrorServiceQuotaExceededException,
      voiceIdErrorAccessDeniedException,
      voiceIdErrorResourceNotFoundException,
      voiceIdErrorConflictException,
      voiceIdErrorThrottlingException,
      voiceIdErrorInternalServerException,
    ],
  }) as const;

const startSpeakerEnrollmentJobOperation = () =>
  ({
    name: "StartSpeakerEnrollmentJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VoiceID.StartSpeakerEnrollmentJob",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_StartSpeakerEnrollmentJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StartSpeakerEnrollmentJobRequest,
    output: Schemas_StartSpeakerEnrollmentJobResponse,
    errors: [
      voiceIdErrorValidationException,
      voiceIdErrorServiceQuotaExceededException,
      voiceIdErrorAccessDeniedException,
      voiceIdErrorResourceNotFoundException,
      voiceIdErrorConflictException,
      voiceIdErrorThrottlingException,
      voiceIdErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VoiceID.TagResource",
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
      voiceIdErrorValidationException,
      voiceIdErrorAccessDeniedException,
      voiceIdErrorResourceNotFoundException,
      voiceIdErrorConflictException,
      voiceIdErrorThrottlingException,
      voiceIdErrorInternalServerException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VoiceID.UntagResource",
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
      voiceIdErrorValidationException,
      voiceIdErrorAccessDeniedException,
      voiceIdErrorResourceNotFoundException,
      voiceIdErrorConflictException,
      voiceIdErrorThrottlingException,
      voiceIdErrorInternalServerException,
    ],
  }) as const;

const updateDomainOperation = () =>
  ({
    name: "UpdateDomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VoiceID.UpdateDomain",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateDomainRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateDomainRequest,
    output: Schemas_UpdateDomainResponse,
    errors: [
      voiceIdErrorValidationException,
      voiceIdErrorAccessDeniedException,
      voiceIdErrorResourceNotFoundException,
      voiceIdErrorConflictException,
      voiceIdErrorThrottlingException,
      voiceIdErrorInternalServerException,
    ],
  }) as const;

const updateWatchlistOperation = () =>
  ({
    name: "UpdateWatchlist",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VoiceID.UpdateWatchlist",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateWatchlistRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateWatchlistRequest,
    output: Schemas_UpdateWatchlistResponse,
    errors: [
      voiceIdErrorValidationException,
      voiceIdErrorAccessDeniedException,
      voiceIdErrorResourceNotFoundException,
      voiceIdErrorConflictException,
      voiceIdErrorThrottlingException,
      voiceIdErrorInternalServerException,
    ],
  }) as const;

/** Associates the fraudsters with the watchlist specified in the same domain. */
export const makeAssociateFraudster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(voiceIdService)(associateFraudsterOperation()),
  );

/** Creates a domain that contains all Amazon Connect Voice ID data, such as speakers, fraudsters, customer audio, and voiceprints. Every domain is created with a default watchlist that fraudsters can be a part of. */
export const makeCreateDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(voiceIdService)(createDomainOperation()),
  );

/** Creates a watchlist that fraudsters can be a part of. */
export const makeCreateWatchlist = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(voiceIdService)(createWatchlistOperation()),
  );

/** Deletes the specified domain from Voice ID. Success means AWS accepted the request. */
export const makeDeleteDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(voiceIdService)(deleteDomainOperation()),
  );

/** Deletes the specified fraudster from Voice ID. This action disassociates the fraudster from any watchlists it is a part of. Success means AWS accepted the request. */
export const makeDeleteFraudster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(voiceIdService)(deleteFraudsterOperation()),
  );

/** Deletes the specified speaker from Voice ID. Success means AWS accepted the request. */
export const makeDeleteSpeaker = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(voiceIdService)(deleteSpeakerOperation()),
  );

/** Deletes the specified watchlist from Voice ID. This API throws an exception when there are fraudsters in the watchlist that you are trying to delete. You must delete the fraudsters, and then delete the watchlist. Every domain has a default watchlist which cannot be deleted. Success means AWS accepted the request. */
export const makeDeleteWatchlist = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(voiceIdService)(deleteWatchlistOperation()),
  );

/** Describes the specified domain. */
export const makeDescribeDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(voiceIdService)(describeDomainOperation()),
  );

/** Describes the specified fraudster. */
export const makeDescribeFraudster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(voiceIdService)(describeFraudsterOperation()),
  );

/** Describes the specified fraudster registration job. */
export const makeDescribeFraudsterRegistrationJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(voiceIdService)(
      describeFraudsterRegistrationJobOperation(),
    ),
  );

/** Describes the specified speaker. */
export const makeDescribeSpeaker = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(voiceIdService)(describeSpeakerOperation()),
  );

/** Describes the specified speaker enrollment job. */
export const makeDescribeSpeakerEnrollmentJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(voiceIdService)(describeSpeakerEnrollmentJobOperation()),
  );

/** Describes the specified watchlist. */
export const makeDescribeWatchlist = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(voiceIdService)(describeWatchlistOperation()),
  );

/** Disassociates the fraudsters from the watchlist specified. Voice ID always expects a fraudster to be a part of at least one watchlist. If you try to disassociate a fraudster from its only watchlist, a ValidationException is thrown. */
export const makeDisassociateFraudster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(voiceIdService)(disassociateFraudsterOperation()),
  );

/** Evaluates a specified session based on audio data accumulated during a streaming Amazon Connect Voice ID call. */
export const makeEvaluateSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(voiceIdService)(evaluateSessionOperation()),
  );

/** Lists all the domains in the Amazon Web Services account. This call returns one page. Use listDomainsPages to read subsequent pages. */
export const makeListDomains = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(voiceIdService)(listDomainsOperation()),
  );

/** Lists all the fraudster registration jobs in the domain with the given JobStatus. If JobStatus is not provided, this lists all fraudster registration jobs in the given domain. This call returns one page. Use listFraudsterRegistrationJobsPages to read subsequent pages. */
export const makeListFraudsterRegistrationJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(voiceIdService)(listFraudsterRegistrationJobsOperation()),
  );

/** Lists all fraudsters in a specified watchlist or domain. This call returns one page. Use listFraudstersPages to read subsequent pages. */
export const makeListFraudsters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(voiceIdService)(listFraudstersOperation()),
  );

/** Lists all the speaker enrollment jobs in the domain with the specified JobStatus. If JobStatus is not provided, this lists all jobs with all possible speaker enrollment job statuses. This call returns one page. Use listSpeakerEnrollmentJobsPages to read subsequent pages. */
export const makeListSpeakerEnrollmentJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(voiceIdService)(listSpeakerEnrollmentJobsOperation()),
  );

/** Lists all speakers in a specified domain. This call returns one page. Use listSpeakersPages to read subsequent pages. */
export const makeListSpeakers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(voiceIdService)(listSpeakersOperation()),
  );

/** Lists all tags associated with a specified Voice ID resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(voiceIdService)(listTagsForResourceOperation()),
  );

/** Lists all watchlists in a specified domain. This call returns one page. Use listWatchlistsPages to read subsequent pages. */
export const makeListWatchlists = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(voiceIdService)(listWatchlistsOperation()),
  );

/** Opts out a speaker from Voice ID. A speaker can be opted out regardless of whether or not they already exist in Voice ID. If they don't yet exist, a new speaker is created in an opted out state. If they already exist, their existing status is overridden and they are opted out. Enrollment and evaluation authentication requests are rejected for opted out speakers, and opted out speakers have no voice embeddings stored in Voice ID. */
export const makeOptOutSpeaker = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(voiceIdService)(optOutSpeakerOperation()),
  );

/** Starts a new batch fraudster registration job using provided details. */
export const makeStartFraudsterRegistrationJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(voiceIdService)(startFraudsterRegistrationJobOperation()),
  );

/** Starts a new batch speaker enrollment job using specified details. */
export const makeStartSpeakerEnrollmentJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(voiceIdService)(startSpeakerEnrollmentJobOperation()),
  );

/** Tags a Voice ID resource with the provided list of tags. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(voiceIdService)(tagResourceOperation()),
  );

/** Removes specified tags from a specified Amazon Connect Voice ID resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(voiceIdService)(untagResourceOperation()),
  );

/** Updates the specified domain. This API has clobber behavior, and clears and replaces all attributes. If an optional field, such as 'Description' is not provided, it is removed from the domain. */
export const makeUpdateDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(voiceIdService)(updateDomainOperation()),
  );

/** Updates the specified watchlist. Every domain has a default watchlist which cannot be updated. */
export const makeUpdateWatchlist = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(voiceIdService)(updateWatchlistOperation()),
  );

/** The makeVoiceIDClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeVoiceIDClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(voiceIdService);
    const bindOperationPages = aws.bindOperationPages(voiceIdService);
    const listDomainsOperationDefinition = listDomainsOperation();
    const listFraudsterRegistrationJobsOperationDefinition =
      listFraudsterRegistrationJobsOperation();
    const listFraudstersOperationDefinition = listFraudstersOperation();
    const listSpeakerEnrollmentJobsOperationDefinition =
      listSpeakerEnrollmentJobsOperation();
    const listSpeakersOperationDefinition = listSpeakersOperation();
    const listWatchlistsOperationDefinition = listWatchlistsOperation();
    return {
      /** Associates the fraudsters with the watchlist specified in the same domain. */
      associateFraudster: bindOperation(associateFraudsterOperation()),
      /** Creates a domain that contains all Amazon Connect Voice ID data, such as speakers, fraudsters, customer audio, and voiceprints. Every domain is created with a default watchlist that fraudsters can be a part of. */
      createDomain: bindOperation(createDomainOperation()),
      /** Creates a watchlist that fraudsters can be a part of. */
      createWatchlist: bindOperation(createWatchlistOperation()),
      /** Deletes the specified domain from Voice ID. Success means AWS accepted the request. */
      deleteDomain: bindOperation(deleteDomainOperation()),
      /** Deletes the specified fraudster from Voice ID. This action disassociates the fraudster from any watchlists it is a part of. Success means AWS accepted the request. */
      deleteFraudster: bindOperation(deleteFraudsterOperation()),
      /** Deletes the specified speaker from Voice ID. Success means AWS accepted the request. */
      deleteSpeaker: bindOperation(deleteSpeakerOperation()),
      /** Deletes the specified watchlist from Voice ID. This API throws an exception when there are fraudsters in the watchlist that you are trying to delete. You must delete the fraudsters, and then delete the watchlist. Every domain has a default watchlist which cannot be deleted. Success means AWS accepted the request. */
      deleteWatchlist: bindOperation(deleteWatchlistOperation()),
      /** Describes the specified domain. */
      describeDomain: bindOperation(describeDomainOperation()),
      /** Describes the specified fraudster. */
      describeFraudster: bindOperation(describeFraudsterOperation()),
      /** Describes the specified fraudster registration job. */
      describeFraudsterRegistrationJob: bindOperation(
        describeFraudsterRegistrationJobOperation(),
      ),
      /** Describes the specified speaker. */
      describeSpeaker: bindOperation(describeSpeakerOperation()),
      /** Describes the specified speaker enrollment job. */
      describeSpeakerEnrollmentJob: bindOperation(
        describeSpeakerEnrollmentJobOperation(),
      ),
      /** Describes the specified watchlist. */
      describeWatchlist: bindOperation(describeWatchlistOperation()),
      /** Disassociates the fraudsters from the watchlist specified. Voice ID always expects a fraudster to be a part of at least one watchlist. If you try to disassociate a fraudster from its only watchlist, a ValidationException is thrown. */
      disassociateFraudster: bindOperation(disassociateFraudsterOperation()),
      /** Evaluates a specified session based on audio data accumulated during a streaming Amazon Connect Voice ID call. */
      evaluateSession: bindOperation(evaluateSessionOperation()),
      /** Lists all the domains in the Amazon Web Services account. This call returns one page. Use listDomainsPages to read subsequent pages. */
      listDomains: bindOperation(listDomainsOperationDefinition),
      /** Lists all the fraudster registration jobs in the domain with the given JobStatus. If JobStatus is not provided, this lists all fraudster registration jobs in the given domain. This call returns one page. Use listFraudsterRegistrationJobsPages to read subsequent pages. */
      listFraudsterRegistrationJobs: bindOperation(
        listFraudsterRegistrationJobsOperationDefinition,
      ),
      /** Lists all fraudsters in a specified watchlist or domain. This call returns one page. Use listFraudstersPages to read subsequent pages. */
      listFraudsters: bindOperation(listFraudstersOperationDefinition),
      /** Lists all the speaker enrollment jobs in the domain with the specified JobStatus. If JobStatus is not provided, this lists all jobs with all possible speaker enrollment job statuses. This call returns one page. Use listSpeakerEnrollmentJobsPages to read subsequent pages. */
      listSpeakerEnrollmentJobs: bindOperation(
        listSpeakerEnrollmentJobsOperationDefinition,
      ),
      /** Lists all speakers in a specified domain. This call returns one page. Use listSpeakersPages to read subsequent pages. */
      listSpeakers: bindOperation(listSpeakersOperationDefinition),
      /** Lists all tags associated with a specified Voice ID resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Lists all watchlists in a specified domain. This call returns one page. Use listWatchlistsPages to read subsequent pages. */
      listWatchlists: bindOperation(listWatchlistsOperationDefinition),
      /** Opts out a speaker from Voice ID. A speaker can be opted out regardless of whether or not they already exist in Voice ID. If they don't yet exist, a new speaker is created in an opted out state. If they already exist, their existing status is overridden and they are opted out. Enrollment and evaluation authentication requests are rejected for opted out speakers, and opted out speakers have no voice embeddings stored in Voice ID. */
      optOutSpeaker: bindOperation(optOutSpeakerOperation()),
      /** Starts a new batch fraudster registration job using provided details. */
      startFraudsterRegistrationJob: bindOperation(
        startFraudsterRegistrationJobOperation(),
      ),
      /** Starts a new batch speaker enrollment job using specified details. */
      startSpeakerEnrollmentJob: bindOperation(
        startSpeakerEnrollmentJobOperation(),
      ),
      /** Tags a Voice ID resource with the provided list of tags. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes specified tags from a specified Amazon Connect Voice ID resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the specified domain. This API has clobber behavior, and clears and replaces all attributes. If an optional field, such as 'Description' is not provided, it is removed from the domain. */
      updateDomain: bindOperation(updateDomainOperation()),
      /** Updates the specified watchlist. Every domain has a default watchlist which cannot be updated. */
      updateWatchlist: bindOperation(updateWatchlistOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDomainsPages: bindOperationPages(listDomainsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFraudsterRegistrationJobsPages: bindOperationPages(
        listFraudsterRegistrationJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFraudstersPages: bindOperationPages(
        listFraudstersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSpeakerEnrollmentJobsPages: bindOperationPages(
        listSpeakerEnrollmentJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSpeakersPages: bindOperationPages(listSpeakersOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWatchlistsPages: bindOperationPages(
        listWatchlistsOperationDefinition,
      ),
    };
  },
);
