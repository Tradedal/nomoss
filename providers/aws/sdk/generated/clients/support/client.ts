import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AddAttachmentsToSetRequest as Schemas_AddAttachmentsToSetRequest,
  AddAttachmentsToSetResponse as Schemas_AddAttachmentsToSetResponse,
  AddCommunicationToCaseRequest as Schemas_AddCommunicationToCaseRequest,
  AddCommunicationToCaseResponse as Schemas_AddCommunicationToCaseResponse,
  AttachmentIdNotFound as Schemas_AttachmentIdNotFound,
  AttachmentLimitExceeded as Schemas_AttachmentLimitExceeded,
  AttachmentSetExpired as Schemas_AttachmentSetExpired,
  AttachmentSetIdNotFound as Schemas_AttachmentSetIdNotFound,
  AttachmentSetSizeLimitExceeded as Schemas_AttachmentSetSizeLimitExceeded,
  CaseCreationLimitExceeded as Schemas_CaseCreationLimitExceeded,
  CaseIdNotFound as Schemas_CaseIdNotFound,
  CompleteAttachmentUploadRequest as Schemas_CompleteAttachmentUploadRequest,
  CompleteAttachmentUploadResponse as Schemas_CompleteAttachmentUploadResponse,
  CreateCaseRequest as Schemas_CreateCaseRequest,
  CreateCaseResponse as Schemas_CreateCaseResponse,
  DescribeAttachmentLimitExceeded as Schemas_DescribeAttachmentLimitExceeded,
  DescribeAttachmentRequest as Schemas_DescribeAttachmentRequest,
  DescribeAttachmentResponse as Schemas_DescribeAttachmentResponse,
  DescribeAttachmentUploadStatusRequest as Schemas_DescribeAttachmentUploadStatusRequest,
  DescribeAttachmentUploadStatusResponse as Schemas_DescribeAttachmentUploadStatusResponse,
  DescribeCasesRequest as Schemas_DescribeCasesRequest,
  DescribeCasesResponse as Schemas_DescribeCasesResponse,
  DescribeCommunicationsRequest as Schemas_DescribeCommunicationsRequest,
  DescribeCommunicationsResponse as Schemas_DescribeCommunicationsResponse,
  DescribeCreateCaseOptionsRequest as Schemas_DescribeCreateCaseOptionsRequest,
  DescribeCreateCaseOptionsResponse as Schemas_DescribeCreateCaseOptionsResponse,
  DescribeServicesRequest as Schemas_DescribeServicesRequest,
  DescribeServicesResponse as Schemas_DescribeServicesResponse,
  DescribeSeverityLevelsRequest as Schemas_DescribeSeverityLevelsRequest,
  DescribeSeverityLevelsResponse as Schemas_DescribeSeverityLevelsResponse,
  DescribeSupportedLanguagesRequest as Schemas_DescribeSupportedLanguagesRequest,
  DescribeSupportedLanguagesResponse as Schemas_DescribeSupportedLanguagesResponse,
  DescribeTrustedAdvisorCheckRefreshStatusesRequest as Schemas_DescribeTrustedAdvisorCheckRefreshStatusesRequest,
  DescribeTrustedAdvisorCheckRefreshStatusesResponse as Schemas_DescribeTrustedAdvisorCheckRefreshStatusesResponse,
  DescribeTrustedAdvisorCheckResultRequest as Schemas_DescribeTrustedAdvisorCheckResultRequest,
  DescribeTrustedAdvisorCheckResultResponse as Schemas_DescribeTrustedAdvisorCheckResultResponse,
  DescribeTrustedAdvisorCheckSummariesRequest as Schemas_DescribeTrustedAdvisorCheckSummariesRequest,
  DescribeTrustedAdvisorCheckSummariesResponse as Schemas_DescribeTrustedAdvisorCheckSummariesResponse,
  DescribeTrustedAdvisorChecksRequest as Schemas_DescribeTrustedAdvisorChecksRequest,
  DescribeTrustedAdvisorChecksResponse as Schemas_DescribeTrustedAdvisorChecksResponse,
  DryRunOperationException as Schemas_DryRunOperationException,
  GetAttachmentDownloadLinkRequest as Schemas_GetAttachmentDownloadLinkRequest,
  GetAttachmentDownloadLinkResponse as Schemas_GetAttachmentDownloadLinkResponse,
  GetAttachmentUploadLinksRequest as Schemas_GetAttachmentUploadLinksRequest,
  GetAttachmentUploadLinksResponse as Schemas_GetAttachmentUploadLinksResponse,
  InternalServerError as Schemas_InternalServerError,
  RefreshTrustedAdvisorCheckRequest as Schemas_RefreshTrustedAdvisorCheckRequest,
  RefreshTrustedAdvisorCheckResponse as Schemas_RefreshTrustedAdvisorCheckResponse,
  ResolveCaseRequest as Schemas_ResolveCaseRequest,
  ResolveCaseResponse as Schemas_ResolveCaseResponse,
  ThrottlingException as Schemas_ThrottlingException,
  UploadIdNotFound as Schemas_UploadIdNotFound,
} from "./schemas.js";

export const supportService: AwsServiceDefinition = {
  service: "com.amazonaws.support#AWSSupport_20130415",
  version: "2013-04-15",
  protocol: "awsJson1_1",
  signingName: "support",
  routes: {
    standard: [
      {
        locations: ["aws"],
        url: "https://support.us-east-1.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://support.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://support.us-gov-west-1.amazonaws.com",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["cn-north-1"],
        url: "https://support.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-cn"],
        url: "https://support.cn-north-1.amazonaws.com.cn",
        signingRegion: "cn-north-1",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://support.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://support.us-iso-east-1.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://support.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://support.us-isob-east-1.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://support.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://support.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://support-fips.{region}.amazonaws.com",
      },
      {
        locations: ["us-gov-west-1"],
        url: "https://support.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://support.us-gov-west-1.amazonaws.com",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://support-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://support-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://support-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://support-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://support-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://support.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://support.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://support.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://support.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://support.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://support.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://support-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://support-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://support-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://support-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://support-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://support-fips.{region}.api.amazonwebservices.eu",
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

const supportErrorAttachmentLimitExceeded = {
  name: "AttachmentLimitExceeded",
  retryable: null,
  schema: Schemas_AttachmentLimitExceeded,
};

const supportErrorAttachmentSetExpired = {
  name: "AttachmentSetExpired",
  retryable: null,
  schema: Schemas_AttachmentSetExpired,
};

const supportErrorAttachmentSetIdNotFound = {
  name: "AttachmentSetIdNotFound",
  retryable: null,
  schema: Schemas_AttachmentSetIdNotFound,
};

const supportErrorAttachmentSetSizeLimitExceeded = {
  name: "AttachmentSetSizeLimitExceeded",
  retryable: null,
  schema: Schemas_AttachmentSetSizeLimitExceeded,
};

const supportErrorDryRunOperationException = {
  name: "DryRunOperationException",
  retryable: null,
  schema: Schemas_DryRunOperationException,
};

const supportErrorInternalServerError = {
  name: "InternalServerError",
  retryable: null,
  schema: Schemas_InternalServerError,
};

const supportErrorCaseIdNotFound = {
  name: "CaseIdNotFound",
  retryable: null,
  schema: Schemas_CaseIdNotFound,
};

const supportErrorUploadIdNotFound = {
  name: "UploadIdNotFound",
  retryable: null,
  schema: Schemas_UploadIdNotFound,
};

const supportErrorCaseCreationLimitExceeded = {
  name: "CaseCreationLimitExceeded",
  retryable: null,
  schema: Schemas_CaseCreationLimitExceeded,
};

const supportErrorAttachmentIdNotFound = {
  name: "AttachmentIdNotFound",
  retryable: null,
  schema: Schemas_AttachmentIdNotFound,
};

const supportErrorDescribeAttachmentLimitExceeded = {
  name: "DescribeAttachmentLimitExceeded",
  retryable: null,
  schema: Schemas_DescribeAttachmentLimitExceeded,
};

const supportErrorThrottlingException = {
  name: "ThrottlingException",
  code: "Throttling",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const addAttachmentsToSetOperation = () =>
  ({
    name: "AddAttachmentsToSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSupport_20130415.AddAttachmentsToSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AddAttachmentsToSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AddAttachmentsToSetRequest,
    output: Schemas_AddAttachmentsToSetResponse,
    errors: [
      supportErrorAttachmentLimitExceeded,
      supportErrorAttachmentSetExpired,
      supportErrorAttachmentSetIdNotFound,
      supportErrorAttachmentSetSizeLimitExceeded,
      supportErrorDryRunOperationException,
      supportErrorInternalServerError,
    ],
  }) as const;

const addCommunicationToCaseOperation = () =>
  ({
    name: "AddCommunicationToCase",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSupport_20130415.AddCommunicationToCase",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AddCommunicationToCaseRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AddCommunicationToCaseRequest,
    output: Schemas_AddCommunicationToCaseResponse,
    errors: [
      supportErrorAttachmentSetExpired,
      supportErrorAttachmentSetIdNotFound,
      supportErrorCaseIdNotFound,
      supportErrorDryRunOperationException,
      supportErrorInternalServerError,
    ],
  }) as const;

const completeAttachmentUploadOperation = () =>
  ({
    name: "CompleteAttachmentUpload",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSupport_20130415.CompleteAttachmentUpload",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CompleteAttachmentUploadRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CompleteAttachmentUploadRequest,
    output: Schemas_CompleteAttachmentUploadResponse,
    errors: [
      supportErrorDryRunOperationException,
      supportErrorUploadIdNotFound,
      supportErrorInternalServerError,
    ],
  }) as const;

const createCaseOperation = () =>
  ({
    name: "CreateCase",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSupport_20130415.CreateCase",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateCaseRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateCaseRequest,
    output: Schemas_CreateCaseResponse,
    errors: [
      supportErrorAttachmentSetExpired,
      supportErrorAttachmentSetIdNotFound,
      supportErrorCaseCreationLimitExceeded,
      supportErrorDryRunOperationException,
      supportErrorInternalServerError,
    ],
  }) as const;

const describeAttachmentOperation = () =>
  ({
    name: "DescribeAttachment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSupport_20130415.DescribeAttachment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeAttachmentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeAttachmentRequest,
    output: Schemas_DescribeAttachmentResponse,
    errors: [
      supportErrorAttachmentIdNotFound,
      supportErrorDescribeAttachmentLimitExceeded,
      supportErrorDryRunOperationException,
      supportErrorInternalServerError,
    ],
  }) as const;

const describeAttachmentUploadStatusOperation = () =>
  ({
    name: "DescribeAttachmentUploadStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSupport_20130415.DescribeAttachmentUploadStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeAttachmentUploadStatusRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeAttachmentUploadStatusRequest,
    output: Schemas_DescribeAttachmentUploadStatusResponse,
    errors: [
      supportErrorDryRunOperationException,
      supportErrorUploadIdNotFound,
      supportErrorInternalServerError,
    ],
  }) as const;

const describeCasesOperation = () =>
  ({
    name: "DescribeCases",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSupport_20130415.DescribeCases",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_DescribeCasesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeCasesRequest,
    output: Schemas_DescribeCasesResponse,
    errors: [
      supportErrorCaseIdNotFound,
      supportErrorDryRunOperationException,
      supportErrorInternalServerError,
    ],
  }) as const;

const describeCommunicationsOperation = () =>
  ({
    name: "DescribeCommunications",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSupport_20130415.DescribeCommunications",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_DescribeCommunicationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeCommunicationsRequest,
    output: Schemas_DescribeCommunicationsResponse,
    errors: [
      supportErrorCaseIdNotFound,
      supportErrorDryRunOperationException,
      supportErrorInternalServerError,
    ],
  }) as const;

const describeCreateCaseOptionsOperation = () =>
  ({
    name: "DescribeCreateCaseOptions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSupport_20130415.DescribeCreateCaseOptions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeCreateCaseOptionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeCreateCaseOptionsRequest,
    output: Schemas_DescribeCreateCaseOptionsResponse,
    errors: [
      supportErrorDryRunOperationException,
      supportErrorThrottlingException,
      supportErrorInternalServerError,
    ],
  }) as const;

const describeServicesOperation = () =>
  ({
    name: "DescribeServices",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSupport_20130415.DescribeServices",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeServicesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeServicesRequest,
    output: Schemas_DescribeServicesResponse,
    errors: [
      supportErrorDryRunOperationException,
      supportErrorInternalServerError,
    ],
  }) as const;

const describeSeverityLevelsOperation = () =>
  ({
    name: "DescribeSeverityLevels",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSupport_20130415.DescribeSeverityLevels",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeSeverityLevelsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeSeverityLevelsRequest,
    output: Schemas_DescribeSeverityLevelsResponse,
    errors: [
      supportErrorDryRunOperationException,
      supportErrorInternalServerError,
    ],
  }) as const;

const describeSupportedLanguagesOperation = () =>
  ({
    name: "DescribeSupportedLanguages",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSupport_20130415.DescribeSupportedLanguages",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeSupportedLanguagesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeSupportedLanguagesRequest,
    output: Schemas_DescribeSupportedLanguagesResponse,
    errors: [
      supportErrorDryRunOperationException,
      supportErrorThrottlingException,
      supportErrorInternalServerError,
    ],
  }) as const;

const describeTrustedAdvisorCheckRefreshStatusesOperation = () =>
  ({
    name: "DescribeTrustedAdvisorCheckRefreshStatuses",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSSupport_20130415.DescribeTrustedAdvisorCheckRefreshStatuses",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeTrustedAdvisorCheckRefreshStatusesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeTrustedAdvisorCheckRefreshStatusesRequest,
    output: Schemas_DescribeTrustedAdvisorCheckRefreshStatusesResponse,
    errors: [supportErrorThrottlingException, supportErrorInternalServerError],
  }) as const;

const describeTrustedAdvisorCheckResultOperation = () =>
  ({
    name: "DescribeTrustedAdvisorCheckResult",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSupport_20130415.DescribeTrustedAdvisorCheckResult",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeTrustedAdvisorCheckResultRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeTrustedAdvisorCheckResultRequest,
    output: Schemas_DescribeTrustedAdvisorCheckResultResponse,
    errors: [supportErrorThrottlingException, supportErrorInternalServerError],
  }) as const;

const describeTrustedAdvisorCheckSummariesOperation = () =>
  ({
    name: "DescribeTrustedAdvisorCheckSummaries",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSSupport_20130415.DescribeTrustedAdvisorCheckSummaries",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeTrustedAdvisorCheckSummariesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeTrustedAdvisorCheckSummariesRequest,
    output: Schemas_DescribeTrustedAdvisorCheckSummariesResponse,
    errors: [supportErrorThrottlingException, supportErrorInternalServerError],
  }) as const;

const describeTrustedAdvisorChecksOperation = () =>
  ({
    name: "DescribeTrustedAdvisorChecks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSupport_20130415.DescribeTrustedAdvisorChecks",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeTrustedAdvisorChecksRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeTrustedAdvisorChecksRequest,
    output: Schemas_DescribeTrustedAdvisorChecksResponse,
    errors: [supportErrorThrottlingException, supportErrorInternalServerError],
  }) as const;

const getAttachmentDownloadLinkOperation = () =>
  ({
    name: "GetAttachmentDownloadLink",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSupport_20130415.GetAttachmentDownloadLink",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetAttachmentDownloadLinkRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetAttachmentDownloadLinkRequest,
    output: Schemas_GetAttachmentDownloadLinkResponse,
    errors: [
      supportErrorAttachmentIdNotFound,
      supportErrorDryRunOperationException,
      supportErrorInternalServerError,
    ],
  }) as const;

const getAttachmentUploadLinksOperation = () =>
  ({
    name: "GetAttachmentUploadLinks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSupport_20130415.GetAttachmentUploadLinks",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetAttachmentUploadLinksRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetAttachmentUploadLinksRequest,
    output: Schemas_GetAttachmentUploadLinksResponse,
    errors: [
      supportErrorDryRunOperationException,
      supportErrorUploadIdNotFound,
      supportErrorInternalServerError,
    ],
  }) as const;

const refreshTrustedAdvisorCheckOperation = () =>
  ({
    name: "RefreshTrustedAdvisorCheck",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSupport_20130415.RefreshTrustedAdvisorCheck",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RefreshTrustedAdvisorCheckRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RefreshTrustedAdvisorCheckRequest,
    output: Schemas_RefreshTrustedAdvisorCheckResponse,
    errors: [supportErrorInternalServerError],
  }) as const;

const resolveCaseOperation = () =>
  ({
    name: "ResolveCase",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSSupport_20130415.ResolveCase",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ResolveCaseRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ResolveCaseRequest,
    output: Schemas_ResolveCaseResponse,
    errors: [
      supportErrorCaseIdNotFound,
      supportErrorDryRunOperationException,
      supportErrorInternalServerError,
    ],
  }) as const;

/** Adds one or more attachments to an attachment set. */
export const makeAddAttachmentsToSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(addAttachmentsToSetOperation()),
  );

/** Adds additional customer communication to a Amazon Web Services Support case. Use the caseId parameter to identify the case to which to add communication. To list a set of email addresses to copy on the communication, use the ccEmailAddresses parameter. The communicationBody value contains the text of the communication. */
export const makeAddCommunicationToCase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(addCommunicationToCaseOperation()),
  );

/** Completes an attachment upload that was started with GetAttachmentUploadLinks. After you upload a part of the file to its presigned Amazon S3 URL, call CompleteAttachmentUpload with the partIndex and eTag of that part. You can include one part per call, or multiple parts in a single call. After CompleteAttachmentUpload has been called for every part of the file, the service processes the upload asynchronously. The attachment-ready status might not be reflected immediately. Use DescribeAttachmentUploadStatus to poll for the uploadStatus to become attachment-ready before passing the uploadId to CreateCase or AddCommunicationToCase. */
export const makeCompleteAttachmentUpload = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(completeAttachmentUploadOperation()),
  );

/** Creates a case in the Amazon Web Services Support Center. This operation is similar to how you create a case in the Amazon Web Services Support Center Create Case page. */
export const makeCreateCase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(createCaseOperation()),
  );

/** Returns the attachment that has the specified ID. Attachments can include screenshots, error logs, or other files that describe your issue. Attachment IDs are generated by the case management system when you add an attachment to a case or case communication. Attachment IDs are returned in the AttachmentDetails objects that are returned by the DescribeCommunications operation. */
export const makeDescribeAttachment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(describeAttachmentOperation()),
  );

/** Returns the current status, file name, and progress of a multipart attachment upload that was started with GetAttachmentUploadLinks. Use this operation to track where an upload is in the workflow. While parts are still being uploaded and reported through CompleteAttachmentUpload, the uploadStatus is attachment-not-ready and uploadProgress reports the total number of parts and how many have been completed so far. After every part has been reported and the service finishes processing the upload asynchronously, the uploadStatus becomes attachment-ready and the uploadId can be attached to a case through CreateCase or AddCommunicationToCase. */
export const makeDescribeAttachmentUploadStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(
      describeAttachmentUploadStatusOperation(),
    ),
  );

/** Returns a list of cases that you specify by passing one or more case IDs. You can use the afterTime and beforeTime parameters to filter the cases by date. You can set values for the includeResolvedCases and includeCommunications parameters to specify how much information to return. This call returns one page. Use describeCasesPages to read subsequent pages. */
export const makeDescribeCases = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(describeCasesOperation()),
  );

/** Returns communications and attachments for one or more support cases. Use the afterTime and beforeTime parameters to filter by date. You can use the caseId parameter to restrict the results to a specific case. This call returns one page. Use describeCommunicationsPages to read subsequent pages. */
export const makeDescribeCommunications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(describeCommunicationsOperation()),
  );

/** Returns a list of CreateCaseOption types along with the corresponding supported hours and language availability. You can specify the language categoryCode, issueType and serviceCode used to retrieve the CreateCaseOptions. */
export const makeDescribeCreateCaseOptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(describeCreateCaseOptionsOperation()),
  );

/** Returns the current list of Amazon Web Services services and a list of service categories for each service. You then use service names and categories in your CreateCase requests. Each Amazon Web Services service has its own set of categories. */
export const makeDescribeServices = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(describeServicesOperation()),
  );

/** Returns the list of severity levels that you can assign to a support case. The severity level for a case is also a field in the CaseDetails data type that you include for a CreateCase request. */
export const makeDescribeSeverityLevels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(describeSeverityLevelsOperation()),
  );

/** Returns a list of supported languages for a specified categoryCode, issueType and serviceCode. The returned supported languages will include a ISO 639-1 code for the language, and the language display name. */
export const makeDescribeSupportedLanguages = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(describeSupportedLanguagesOperation()),
  );

/** Returns the refresh status of the Trusted Advisor checks that have the specified check IDs. You can get the check IDs by calling the DescribeTrustedAdvisorChecks operation. */
export const makeDescribeTrustedAdvisorCheckRefreshStatuses = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(
      describeTrustedAdvisorCheckRefreshStatusesOperation(),
    ),
  );

/** Returns the results of the Trusted Advisor check that has the specified check ID. You can get the check IDs by calling the DescribeTrustedAdvisorChecks operation. */
export const makeDescribeTrustedAdvisorCheckResult = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(
      describeTrustedAdvisorCheckResultOperation(),
    ),
  );

/** Returns the results for the Trusted Advisor check summaries for the check IDs that you specified. You can get the check IDs by calling the DescribeTrustedAdvisorChecks operation. */
export const makeDescribeTrustedAdvisorCheckSummaries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(
      describeTrustedAdvisorCheckSummariesOperation(),
    ),
  );

/** Returns information about all available Trusted Advisor checks, including the name, ID, category, description, and metadata. You must specify a language code. */
export const makeDescribeTrustedAdvisorChecks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(describeTrustedAdvisorChecksOperation()),
  );

/** Returns a presigned download URL for an attachment that is associated with a case communication. The download link works for an attachment of any size, including attachments added through AddAttachmentsToSet and attachments uploaded through GetAttachmentUploadLinks. The download URL is time-limited and expires at the date and time indicated in the downloadUrl response field. Download the attachment from the URL before it expires. */
export const makeGetAttachmentDownloadLink = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(getAttachmentDownloadLinkOperation()),
  );

/** Returns one or more presigned upload URLs for uploading a large file attachment to a support case by using a multipart upload workflow. The maximum file size that you can upload with this workflow is 150 MB, and parts can be up to 100 MB each. Initiate a new upload by providing fileName and fileSizeBytes; the response returns a unique uploadId, the part size, the total number of parts, and a list of presigned upload URLs for the requested range of parts. A maximum of 10 upload URLs are returned per call. To retrieve more upload URLs for an upload that's already in progress, call GetAttachmentUploadLinks again with the existing uploadId and a new uploadRange. */
export const makeGetAttachmentUploadLinks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(getAttachmentUploadLinksOperation()),
  );

/** Refreshes the Trusted Advisor check that you specify using the check ID. You can get the check IDs by calling the DescribeTrustedAdvisorChecks operation. */
export const makeRefreshTrustedAdvisorCheck = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(refreshTrustedAdvisorCheckOperation()),
  );

/** Resolves a support case. This operation takes a caseId and returns the initial and final state of the case. */
export const makeResolveCase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(resolveCaseOperation()),
  );

/** The makeSupportClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSupportClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(supportService);
    const bindOperationPages = aws.bindOperationPages(supportService);
    const describeCasesOperationDefinition = describeCasesOperation();
    const describeCommunicationsOperationDefinition =
      describeCommunicationsOperation();
    return {
      /** Adds one or more attachments to an attachment set. */
      addAttachmentsToSet: bindOperation(addAttachmentsToSetOperation()),
      /** Adds additional customer communication to a Amazon Web Services Support case. Use the caseId parameter to identify the case to which to add communication. To list a set of email addresses to copy on the communication, use the ccEmailAddresses parameter. The communicationBody value contains the text of the communication. */
      addCommunicationToCase: bindOperation(addCommunicationToCaseOperation()),
      /** Completes an attachment upload that was started with GetAttachmentUploadLinks. After you upload a part of the file to its presigned Amazon S3 URL, call CompleteAttachmentUpload with the partIndex and eTag of that part. You can include one part per call, or multiple parts in a single call. After CompleteAttachmentUpload has been called for every part of the file, the service processes the upload asynchronously. The attachment-ready status might not be reflected immediately. Use DescribeAttachmentUploadStatus to poll for the uploadStatus to become attachment-ready before passing the uploadId to CreateCase or AddCommunicationToCase. */
      completeAttachmentUpload: bindOperation(
        completeAttachmentUploadOperation(),
      ),
      /** Creates a case in the Amazon Web Services Support Center. This operation is similar to how you create a case in the Amazon Web Services Support Center Create Case page. */
      createCase: bindOperation(createCaseOperation()),
      /** Returns the attachment that has the specified ID. Attachments can include screenshots, error logs, or other files that describe your issue. Attachment IDs are generated by the case management system when you add an attachment to a case or case communication. Attachment IDs are returned in the AttachmentDetails objects that are returned by the DescribeCommunications operation. */
      describeAttachment: bindOperation(describeAttachmentOperation()),
      /** Returns the current status, file name, and progress of a multipart attachment upload that was started with GetAttachmentUploadLinks. Use this operation to track where an upload is in the workflow. While parts are still being uploaded and reported through CompleteAttachmentUpload, the uploadStatus is attachment-not-ready and uploadProgress reports the total number of parts and how many have been completed so far. After every part has been reported and the service finishes processing the upload asynchronously, the uploadStatus becomes attachment-ready and the uploadId can be attached to a case through CreateCase or AddCommunicationToCase. */
      describeAttachmentUploadStatus: bindOperation(
        describeAttachmentUploadStatusOperation(),
      ),
      /** Returns a list of cases that you specify by passing one or more case IDs. You can use the afterTime and beforeTime parameters to filter the cases by date. You can set values for the includeResolvedCases and includeCommunications parameters to specify how much information to return. This call returns one page. Use describeCasesPages to read subsequent pages. */
      describeCases: bindOperation(describeCasesOperationDefinition),
      /** Returns communications and attachments for one or more support cases. Use the afterTime and beforeTime parameters to filter by date. You can use the caseId parameter to restrict the results to a specific case. This call returns one page. Use describeCommunicationsPages to read subsequent pages. */
      describeCommunications: bindOperation(
        describeCommunicationsOperationDefinition,
      ),
      /** Returns a list of CreateCaseOption types along with the corresponding supported hours and language availability. You can specify the language categoryCode, issueType and serviceCode used to retrieve the CreateCaseOptions. */
      describeCreateCaseOptions: bindOperation(
        describeCreateCaseOptionsOperation(),
      ),
      /** Returns the current list of Amazon Web Services services and a list of service categories for each service. You then use service names and categories in your CreateCase requests. Each Amazon Web Services service has its own set of categories. */
      describeServices: bindOperation(describeServicesOperation()),
      /** Returns the list of severity levels that you can assign to a support case. The severity level for a case is also a field in the CaseDetails data type that you include for a CreateCase request. */
      describeSeverityLevels: bindOperation(describeSeverityLevelsOperation()),
      /** Returns a list of supported languages for a specified categoryCode, issueType and serviceCode. The returned supported languages will include a ISO 639-1 code for the language, and the language display name. */
      describeSupportedLanguages: bindOperation(
        describeSupportedLanguagesOperation(),
      ),
      /** Returns the refresh status of the Trusted Advisor checks that have the specified check IDs. You can get the check IDs by calling the DescribeTrustedAdvisorChecks operation. */
      describeTrustedAdvisorCheckRefreshStatuses: bindOperation(
        describeTrustedAdvisorCheckRefreshStatusesOperation(),
      ),
      /** Returns the results of the Trusted Advisor check that has the specified check ID. You can get the check IDs by calling the DescribeTrustedAdvisorChecks operation. */
      describeTrustedAdvisorCheckResult: bindOperation(
        describeTrustedAdvisorCheckResultOperation(),
      ),
      /** Returns the results for the Trusted Advisor check summaries for the check IDs that you specified. You can get the check IDs by calling the DescribeTrustedAdvisorChecks operation. */
      describeTrustedAdvisorCheckSummaries: bindOperation(
        describeTrustedAdvisorCheckSummariesOperation(),
      ),
      /** Returns information about all available Trusted Advisor checks, including the name, ID, category, description, and metadata. You must specify a language code. */
      describeTrustedAdvisorChecks: bindOperation(
        describeTrustedAdvisorChecksOperation(),
      ),
      /** Returns a presigned download URL for an attachment that is associated with a case communication. The download link works for an attachment of any size, including attachments added through AddAttachmentsToSet and attachments uploaded through GetAttachmentUploadLinks. The download URL is time-limited and expires at the date and time indicated in the downloadUrl response field. Download the attachment from the URL before it expires. */
      getAttachmentDownloadLink: bindOperation(
        getAttachmentDownloadLinkOperation(),
      ),
      /** Returns one or more presigned upload URLs for uploading a large file attachment to a support case by using a multipart upload workflow. The maximum file size that you can upload with this workflow is 150 MB, and parts can be up to 100 MB each. Initiate a new upload by providing fileName and fileSizeBytes; the response returns a unique uploadId, the part size, the total number of parts, and a list of presigned upload URLs for the requested range of parts. A maximum of 10 upload URLs are returned per call. To retrieve more upload URLs for an upload that's already in progress, call GetAttachmentUploadLinks again with the existing uploadId and a new uploadRange. */
      getAttachmentUploadLinks: bindOperation(
        getAttachmentUploadLinksOperation(),
      ),
      /** Refreshes the Trusted Advisor check that you specify using the check ID. You can get the check IDs by calling the DescribeTrustedAdvisorChecks operation. */
      refreshTrustedAdvisorCheck: bindOperation(
        refreshTrustedAdvisorCheckOperation(),
      ),
      /** Resolves a support case. This operation takes a caseId and returns the initial and final state of the case. */
      resolveCase: bindOperation(resolveCaseOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeCasesPages: bindOperationPages(describeCasesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeCommunicationsPages: bindOperationPages(
        describeCommunicationsOperationDefinition,
      ),
    };
  },
);
