import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AddAttachmentsToSetRequest,
  AddAttachmentsToSetResponse,
  AddCommunicationToCaseRequest,
  AddCommunicationToCaseResponse,
  AttachmentIdNotFound,
  AttachmentLimitExceeded,
  AttachmentSetExpired,
  AttachmentSetIdNotFound,
  AttachmentSetSizeLimitExceeded,
  CaseCreationLimitExceeded,
  CaseIdNotFound,
  CompleteAttachmentUploadRequest,
  CompleteAttachmentUploadResponse,
  CreateCaseRequest,
  CreateCaseResponse,
  DescribeAttachmentLimitExceeded,
  DescribeAttachmentRequest,
  DescribeAttachmentResponse,
  DescribeAttachmentUploadStatusRequest,
  DescribeAttachmentUploadStatusResponse,
  DescribeCasesRequest,
  DescribeCasesResponse,
  DescribeCommunicationsRequest,
  DescribeCommunicationsResponse,
  DescribeCreateCaseOptionsRequest,
  DescribeCreateCaseOptionsResponse,
  DescribeServicesRequest,
  DescribeServicesResponse,
  DescribeSeverityLevelsRequest,
  DescribeSeverityLevelsResponse,
  DescribeSupportedLanguagesRequest,
  DescribeSupportedLanguagesResponse,
  DescribeTrustedAdvisorCheckRefreshStatusesRequest,
  DescribeTrustedAdvisorCheckRefreshStatusesResponse,
  DescribeTrustedAdvisorCheckResultRequest,
  DescribeTrustedAdvisorCheckResultResponse,
  DescribeTrustedAdvisorCheckSummariesRequest,
  DescribeTrustedAdvisorCheckSummariesResponse,
  DescribeTrustedAdvisorChecksRequest,
  DescribeTrustedAdvisorChecksResponse,
  DryRunOperationException,
  GetAttachmentDownloadLinkRequest,
  GetAttachmentDownloadLinkResponse,
  GetAttachmentUploadLinksRequest,
  GetAttachmentUploadLinksResponse,
  InternalServerError,
  RefreshTrustedAdvisorCheckRequest,
  RefreshTrustedAdvisorCheckResponse,
  ResolveCaseRequest,
  ResolveCaseResponse,
  ThrottlingException,
  UploadIdNotFound,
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
        url: "https://support.us-isof-south-1.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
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
        url: "https://support-fips.us-east-1.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://support-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://support-fips.us-gov-west-1.amazonaws.com",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["cn-north-1"],
        url: "https://support-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-cn"],
        url: "https://support-fips.cn-north-1.amazonaws.com.cn",
        signingRegion: "cn-north-1",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://support-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://support-fips.us-iso-east-1.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://support-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://support-fips.us-isob-east-1.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://support-fips.us-isof-south-1.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://support-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://support-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws"],
        url: "https://support.us-east-1.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://support.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://support.us-gov-west-1.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["cn-north-1"],
        url: "https://support.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-cn"],
        url: "https://support.cn-north-1.api.amazonwebservices.com.cn",
        signingRegion: "cn-north-1",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://support.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://support.us-iso-east-1.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://support.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://support.us-isob-east-1.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://support.us-isof-south-1.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://support.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://support.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws"],
        url: "https://support-fips.us-east-1.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://support-fips.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://support-fips.us-gov-west-1.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["cn-north-1"],
        url: "https://support-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-cn"],
        url: "https://support-fips.cn-north-1.api.amazonwebservices.com.cn",
        signingRegion: "cn-north-1",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://support-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://support-fips.us-iso-east-1.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://support-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://support-fips.us-isob-east-1.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://support-fips.us-isof-south-1.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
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
  schema: AttachmentLimitExceeded,
};

const supportErrorAttachmentSetExpired = {
  name: "AttachmentSetExpired",
  retryable: null,
  schema: AttachmentSetExpired,
};

const supportErrorAttachmentSetIdNotFound = {
  name: "AttachmentSetIdNotFound",
  retryable: null,
  schema: AttachmentSetIdNotFound,
};

const supportErrorAttachmentSetSizeLimitExceeded = {
  name: "AttachmentSetSizeLimitExceeded",
  retryable: null,
  schema: AttachmentSetSizeLimitExceeded,
};

const supportErrorDryRunOperationException = {
  name: "DryRunOperationException",
  retryable: null,
  schema: DryRunOperationException,
};

const supportErrorInternalServerError = {
  name: "InternalServerError",
  retryable: null,
  schema: InternalServerError,
};

const supportErrorCaseIdNotFound = {
  name: "CaseIdNotFound",
  retryable: null,
  schema: CaseIdNotFound,
};

const supportErrorUploadIdNotFound = {
  name: "UploadIdNotFound",
  retryable: null,
  schema: UploadIdNotFound,
};

const supportErrorCaseCreationLimitExceeded = {
  name: "CaseCreationLimitExceeded",
  retryable: null,
  schema: CaseCreationLimitExceeded,
};

const supportErrorAttachmentIdNotFound = {
  name: "AttachmentIdNotFound",
  retryable: null,
  schema: AttachmentIdNotFound,
};

const supportErrorDescribeAttachmentLimitExceeded = {
  name: "DescribeAttachmentLimitExceeded",
  retryable: null,
  schema: DescribeAttachmentLimitExceeded,
};

const supportErrorThrottlingException = {
  name: "ThrottlingException",
  code: "Throttling",
  retryable: null,
  schema: ThrottlingException,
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
      payload: AddAttachmentsToSetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AddAttachmentsToSetRequest,
    output: AddAttachmentsToSetResponse,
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
      payload: AddCommunicationToCaseRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AddCommunicationToCaseRequest,
    output: AddCommunicationToCaseResponse,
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
      payload: CompleteAttachmentUploadRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CompleteAttachmentUploadRequest,
    output: CompleteAttachmentUploadResponse,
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
      payload: CreateCaseRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateCaseRequest,
    output: CreateCaseResponse,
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
      payload: DescribeAttachmentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAttachmentRequest,
    output: DescribeAttachmentResponse,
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
      payload: DescribeAttachmentUploadStatusRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAttachmentUploadStatusRequest,
    output: DescribeAttachmentUploadStatusResponse,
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
      payload: DescribeCasesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeCasesRequest,
    output: DescribeCasesResponse,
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
      payload: DescribeCommunicationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeCommunicationsRequest,
    output: DescribeCommunicationsResponse,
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
      payload: DescribeCreateCaseOptionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeCreateCaseOptionsRequest,
    output: DescribeCreateCaseOptionsResponse,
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
      payload: DescribeServicesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeServicesRequest,
    output: DescribeServicesResponse,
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
      payload: DescribeSeverityLevelsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeSeverityLevelsRequest,
    output: DescribeSeverityLevelsResponse,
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
      payload: DescribeSupportedLanguagesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeSupportedLanguagesRequest,
    output: DescribeSupportedLanguagesResponse,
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
      payload: DescribeTrustedAdvisorCheckRefreshStatusesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeTrustedAdvisorCheckRefreshStatusesRequest,
    output: DescribeTrustedAdvisorCheckRefreshStatusesResponse,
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
      payload: DescribeTrustedAdvisorCheckResultRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeTrustedAdvisorCheckResultRequest,
    output: DescribeTrustedAdvisorCheckResultResponse,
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
      payload: DescribeTrustedAdvisorCheckSummariesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeTrustedAdvisorCheckSummariesRequest,
    output: DescribeTrustedAdvisorCheckSummariesResponse,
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
      payload: DescribeTrustedAdvisorChecksRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeTrustedAdvisorChecksRequest,
    output: DescribeTrustedAdvisorChecksResponse,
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
      payload: GetAttachmentDownloadLinkRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetAttachmentDownloadLinkRequest,
    output: GetAttachmentDownloadLinkResponse,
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
      payload: GetAttachmentUploadLinksRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetAttachmentUploadLinksRequest,
    output: GetAttachmentUploadLinksResponse,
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
      payload: RefreshTrustedAdvisorCheckRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RefreshTrustedAdvisorCheckRequest,
    output: RefreshTrustedAdvisorCheckResponse,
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
      payload: ResolveCaseRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ResolveCaseRequest,
    output: ResolveCaseResponse,
    errors: [
      supportErrorCaseIdNotFound,
      supportErrorDryRunOperationException,
      supportErrorInternalServerError,
    ],
  }) as const;

/** Adds one or more attachments to an attachment set. */
export const makeAddAttachmentsToSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(addAttachmentsToSetOperation()),
  );

/** Adds additional customer communication to a Amazon Web Services Support case. Use the caseId parameter to identify the case to which to add communication. To list a set of email addresses to copy on the communication, use the ccEmailAddresses parameter. The communicationBody value contains the text of the communication. */
export const makeAddCommunicationToCase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(addCommunicationToCaseOperation()),
  );

/** Completes an attachment upload that was started with GetAttachmentUploadLinks. After you upload a part of the file to its presigned Amazon S3 URL, call CompleteAttachmentUpload with the partIndex and eTag of that part. You can include one part per call, or multiple parts in a single call. After CompleteAttachmentUpload has been called for every part of the file, the service processes the upload asynchronously. The attachment-ready status might not be reflected immediately. Use DescribeAttachmentUploadStatus to poll for the uploadStatus to become attachment-ready before passing the uploadId to CreateCase or AddCommunicationToCase. */
export const makeCompleteAttachmentUpload = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(completeAttachmentUploadOperation()),
  );

/** Creates a case in the Amazon Web Services Support Center. This operation is similar to how you create a case in the Amazon Web Services Support Center Create Case page. */
export const makeCreateCase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(createCaseOperation()),
  );

/** Returns the attachment that has the specified ID. Attachments can include screenshots, error logs, or other files that describe your issue. Attachment IDs are generated by the case management system when you add an attachment to a case or case communication. Attachment IDs are returned in the AttachmentDetails objects that are returned by the DescribeCommunications operation. */
export const makeDescribeAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(describeAttachmentOperation()),
  );

/** Returns the current status, file name, and progress of a multipart attachment upload that was started with GetAttachmentUploadLinks. Use this operation to track where an upload is in the workflow. While parts are still being uploaded and reported through CompleteAttachmentUpload, the uploadStatus is attachment-not-ready and uploadProgress reports the total number of parts and how many have been completed so far. After every part has been reported and the service finishes processing the upload asynchronously, the uploadStatus becomes attachment-ready and the uploadId can be attached to a case through CreateCase or AddCommunicationToCase. */
export const makeDescribeAttachmentUploadStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(
      describeAttachmentUploadStatusOperation(),
    ),
  );

/** Returns a list of cases that you specify by passing one or more case IDs. You can use the afterTime and beforeTime parameters to filter the cases by date. You can set values for the includeResolvedCases and includeCommunications parameters to specify how much information to return. This call returns one page. Use describeCasesPages to read subsequent pages. */
export const makeDescribeCases = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(describeCasesOperation()),
  );

/** Returns communications and attachments for one or more support cases. Use the afterTime and beforeTime parameters to filter by date. You can use the caseId parameter to restrict the results to a specific case. This call returns one page. Use describeCommunicationsPages to read subsequent pages. */
export const makeDescribeCommunications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(describeCommunicationsOperation()),
  );

/** Returns a list of CreateCaseOption types along with the corresponding supported hours and language availability. You can specify the language categoryCode, issueType and serviceCode used to retrieve the CreateCaseOptions. */
export const makeDescribeCreateCaseOptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(describeCreateCaseOptionsOperation()),
  );

/** Returns the current list of Amazon Web Services services and a list of service categories for each service. You then use service names and categories in your CreateCase requests. Each Amazon Web Services service has its own set of categories. */
export const makeDescribeServices = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(describeServicesOperation()),
  );

/** Returns the list of severity levels that you can assign to a support case. The severity level for a case is also a field in the CaseDetails data type that you include for a CreateCase request. */
export const makeDescribeSeverityLevels = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(describeSeverityLevelsOperation()),
  );

/** Returns a list of supported languages for a specified categoryCode, issueType and serviceCode. The returned supported languages will include a ISO 639-1 code for the language, and the language display name. */
export const makeDescribeSupportedLanguages = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(describeSupportedLanguagesOperation()),
  );

/** Returns the refresh status of the Trusted Advisor checks that have the specified check IDs. You can get the check IDs by calling the DescribeTrustedAdvisorChecks operation. */
export const makeDescribeTrustedAdvisorCheckRefreshStatuses = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(
      describeTrustedAdvisorCheckRefreshStatusesOperation(),
    ),
  );

/** Returns the results of the Trusted Advisor check that has the specified check ID. You can get the check IDs by calling the DescribeTrustedAdvisorChecks operation. */
export const makeDescribeTrustedAdvisorCheckResult = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(
      describeTrustedAdvisorCheckResultOperation(),
    ),
  );

/** Returns the results for the Trusted Advisor check summaries for the check IDs that you specified. You can get the check IDs by calling the DescribeTrustedAdvisorChecks operation. */
export const makeDescribeTrustedAdvisorCheckSummaries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(
      describeTrustedAdvisorCheckSummariesOperation(),
    ),
  );

/** Returns information about all available Trusted Advisor checks, including the name, ID, category, description, and metadata. You must specify a language code. */
export const makeDescribeTrustedAdvisorChecks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(describeTrustedAdvisorChecksOperation()),
  );

/** Returns a presigned download URL for an attachment that is associated with a case communication. The download link works for an attachment of any size, including attachments added through AddAttachmentsToSet and attachments uploaded through GetAttachmentUploadLinks. The download URL is time-limited and expires at the date and time indicated in the downloadUrl response field. Download the attachment from the URL before it expires. */
export const makeGetAttachmentDownloadLink = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(getAttachmentDownloadLinkOperation()),
  );

/** Returns one or more presigned upload URLs for uploading a large file attachment to a support case by using a multipart upload workflow. The maximum file size that you can upload with this workflow is 150 MB, and parts can be up to 100 MB each. Initiate a new upload by providing fileName and fileSizeBytes; the response returns a unique uploadId, the part size, the total number of parts, and a list of presigned upload URLs for the requested range of parts. A maximum of 10 upload URLs are returned per call. To retrieve more upload URLs for an upload that's already in progress, call GetAttachmentUploadLinks again with the existing uploadId and a new uploadRange. */
export const makeGetAttachmentUploadLinks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(getAttachmentUploadLinksOperation()),
  );

/** Refreshes the Trusted Advisor check that you specify using the check ID. You can get the check IDs by calling the DescribeTrustedAdvisorChecks operation. */
export const makeRefreshTrustedAdvisorCheck = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(refreshTrustedAdvisorCheckOperation()),
  );

/** Resolves a support case. This operation takes a caseId and returns the initial and final state of the case. */
export const makeResolveCase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(supportService)(resolveCaseOperation()),
  );

/** The makeSupportClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSupportClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
});
