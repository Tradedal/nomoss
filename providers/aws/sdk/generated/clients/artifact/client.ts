import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  ConflictException as Schemas_ConflictException,
  CreateComplianceInquiryRequest as Schemas_CreateComplianceInquiryRequest,
  CreateComplianceInquiryResponseContent as Schemas_CreateComplianceInquiryResponseContent,
  ExportComplianceInquiryRequest as Schemas_ExportComplianceInquiryRequest,
  ExportComplianceInquiryResponseContent as Schemas_ExportComplianceInquiryResponseContent,
  GetAccountSettingsRequest as Schemas_GetAccountSettingsRequest,
  GetAccountSettingsResponseContent as Schemas_GetAccountSettingsResponseContent,
  GetComplianceInquiryMetadataRequest as Schemas_GetComplianceInquiryMetadataRequest,
  GetComplianceInquiryMetadataResponseContent as Schemas_GetComplianceInquiryMetadataResponseContent,
  GetReportMetadataRequest as Schemas_GetReportMetadataRequest,
  GetReportMetadataResponseContent as Schemas_GetReportMetadataResponseContent,
  GetReportRequest as Schemas_GetReportRequest,
  GetReportResponseContent as Schemas_GetReportResponseContent,
  GetTermForReportRequest as Schemas_GetTermForReportRequest,
  GetTermForReportResponseContent as Schemas_GetTermForReportResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListComplianceInquiriesRequest as Schemas_ListComplianceInquiriesRequest,
  ListComplianceInquiriesResponseContent as Schemas_ListComplianceInquiriesResponseContent,
  ListComplianceInquiryQueriesRequest as Schemas_ListComplianceInquiryQueriesRequest,
  ListComplianceInquiryQueriesResponseContent as Schemas_ListComplianceInquiryQueriesResponseContent,
  ListCustomerAgreementsRequest as Schemas_ListCustomerAgreementsRequest,
  ListCustomerAgreementsResponseContent as Schemas_ListCustomerAgreementsResponseContent,
  ListReportsRequest as Schemas_ListReportsRequest,
  ListReportsResponseContent as Schemas_ListReportsResponseContent,
  ListReportVersionsRequest as Schemas_ListReportVersionsRequest,
  ListReportVersionsResponseContent as Schemas_ListReportVersionsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  PutAccountSettingsRequest as Schemas_PutAccountSettingsRequest,
  PutAccountSettingsResponseContent as Schemas_PutAccountSettingsResponseContent,
  PutComplianceInquiryFeedbackRequest as Schemas_PutComplianceInquiryFeedbackRequest,
  PutComplianceInquiryFeedbackResponseContent as Schemas_PutComplianceInquiryFeedbackResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const artifactService: AwsServiceDefinition = {
  service: "com.amazonaws.artifact#Artifact",
  version: "2018-05-10",
  protocol: "restJson1",
  signingName: "artifact",
  routes: {
    standard: [
      {
        locations: ["aws"],
        url: "https://artifact.us-east-1.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://artifact.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://artifact.us-gov-west-1.amazonaws.com",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://artifact.cn-northwest-1.amazonaws.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://artifact.{region}.amazonaws.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://artifact.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://artifact.us-iso-east-1.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://artifact.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://artifact.us-isob-east-1.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://artifact.us-isof-south-1.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://artifact.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://artifact.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://artifact-fips.us-east-1.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://artifact-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://artifact-fips.us-gov-west-1.amazonaws.com",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://artifact-fips.cn-northwest-1.amazonaws.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://artifact-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://artifact-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://artifact-fips.us-iso-east-1.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://artifact-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://artifact-fips.us-isob-east-1.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://artifact-fips.us-isof-south-1.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://artifact-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://artifact-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws"],
        url: "https://artifact.us-east-1.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://artifact.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://artifact.us-gov-west-1.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://artifact.cn-northwest-1.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://artifact.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://artifact.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://artifact.us-iso-east-1.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://artifact.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://artifact.us-isob-east-1.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://artifact.us-isof-south-1.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://artifact.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://artifact.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws"],
        url: "https://artifact-fips.us-east-1.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://artifact-fips.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://artifact-fips.us-gov-west-1.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://artifact-fips.cn-northwest-1.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://artifact-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://artifact-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://artifact-fips.us-iso-east-1.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://artifact-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://artifact-fips.us-isob-east-1.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://artifact-fips.us-isof-south-1.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://artifact-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://artifact-fips.{region}.api.amazonwebservices.eu",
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

const artifactErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const artifactErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const artifactErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const artifactErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const artifactErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const artifactErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const artifactErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const createComplianceInquiryOperation = () =>
  ({
    name: "CreateComplianceInquiry",
    method: "POST",
    path: "/v1/compliance-inquiry/create",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_CreateComplianceInquiryRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "supportMode",
          "name",
          "inquiryContent",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateComplianceInquiryRequest,
    output: Schemas_CreateComplianceInquiryResponseContent,
    errors: [
      artifactErrorAccessDeniedException,
      artifactErrorConflictException,
      artifactErrorInternalServerException,
      artifactErrorThrottlingException,
      artifactErrorValidationException,
    ],
  }) as const;

const exportComplianceInquiryOperation = () =>
  ({
    name: "ExportComplianceInquiry",
    method: "POST",
    path: "/v1/compliance-inquiry/export",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ExportComplianceInquiryRequest.mapFields(
        FxStruct_pick([
          "queryIdentifiers",
          "complianceInquiryId",
          "includeCitations",
        ]),
      ),
    },
    input: Schemas_ExportComplianceInquiryRequest,
    output: Schemas_ExportComplianceInquiryResponseContent,
    errors: [
      artifactErrorAccessDeniedException,
      artifactErrorInternalServerException,
      artifactErrorResourceNotFoundException,
      artifactErrorThrottlingException,
      artifactErrorValidationException,
    ],
  }) as const;

const getAccountSettingsOperation = () =>
  ({
    name: "GetAccountSettings",
    method: "GET",
    path: "/v1/account-settings/get",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetAccountSettingsRequest,
    output: Schemas_GetAccountSettingsResponseContent,
    errors: [
      artifactErrorAccessDeniedException,
      artifactErrorConflictException,
      artifactErrorInternalServerException,
      artifactErrorResourceNotFoundException,
      artifactErrorServiceQuotaExceededException,
      artifactErrorThrottlingException,
      artifactErrorValidationException,
    ],
  }) as const;

const getComplianceInquiryMetadataOperation = () =>
  ({
    name: "GetComplianceInquiryMetadata",
    method: "GET",
    path: "/v1/compliance-inquiry/getMetadata",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetComplianceInquiryMetadataRequest.mapFields(
        FxStruct_pick(["complianceInquiryId"]),
      ),
    },
    input: Schemas_GetComplianceInquiryMetadataRequest,
    output: Schemas_GetComplianceInquiryMetadataResponseContent,
    errors: [
      artifactErrorAccessDeniedException,
      artifactErrorInternalServerException,
      artifactErrorResourceNotFoundException,
      artifactErrorThrottlingException,
      artifactErrorValidationException,
    ],
  }) as const;

const getReportOperation = () =>
  ({
    name: "GetReport",
    method: "GET",
    path: "/v1/report/get",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetReportRequest.mapFields(
        FxStruct_pick(["reportVersion", "reportId", "termToken"]),
      ),
    },
    input: Schemas_GetReportRequest,
    output: Schemas_GetReportResponseContent,
    errors: [
      artifactErrorAccessDeniedException,
      artifactErrorConflictException,
      artifactErrorInternalServerException,
      artifactErrorResourceNotFoundException,
      artifactErrorServiceQuotaExceededException,
      artifactErrorThrottlingException,
      artifactErrorValidationException,
    ],
  }) as const;

const getReportMetadataOperation = () =>
  ({
    name: "GetReportMetadata",
    method: "GET",
    path: "/v1/report/getMetadata",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetReportMetadataRequest.mapFields(
        FxStruct_pick(["reportVersion", "reportId"]),
      ),
    },
    input: Schemas_GetReportMetadataRequest,
    output: Schemas_GetReportMetadataResponseContent,
    errors: [
      artifactErrorAccessDeniedException,
      artifactErrorInternalServerException,
      artifactErrorResourceNotFoundException,
      artifactErrorServiceQuotaExceededException,
      artifactErrorThrottlingException,
      artifactErrorValidationException,
    ],
  }) as const;

const getTermForReportOperation = () =>
  ({
    name: "GetTermForReport",
    method: "GET",
    path: "/v1/report/getTermForReport",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetTermForReportRequest.mapFields(
        FxStruct_pick(["reportVersion", "reportId"]),
      ),
    },
    input: Schemas_GetTermForReportRequest,
    output: Schemas_GetTermForReportResponseContent,
    errors: [
      artifactErrorAccessDeniedException,
      artifactErrorConflictException,
      artifactErrorInternalServerException,
      artifactErrorResourceNotFoundException,
      artifactErrorServiceQuotaExceededException,
      artifactErrorThrottlingException,
      artifactErrorValidationException,
    ],
  }) as const;

const listComplianceInquiriesOperation = () =>
  ({
    name: "ListComplianceInquiries",
    method: "GET",
    path: "/v1/compliance-inquiry/list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListComplianceInquiriesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListComplianceInquiriesRequest,
    output: Schemas_ListComplianceInquiriesResponseContent,
    errors: [
      artifactErrorAccessDeniedException,
      artifactErrorInternalServerException,
      artifactErrorResourceNotFoundException,
      artifactErrorThrottlingException,
      artifactErrorValidationException,
    ],
  }) as const;

const listComplianceInquiryQueriesOperation = () =>
  ({
    name: "ListComplianceInquiryQueries",
    method: "GET",
    path: "/v1/compliance-inquiry/listQueries",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListComplianceInquiryQueriesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "complianceInquiryId"]),
      ),
    },
    input: Schemas_ListComplianceInquiryQueriesRequest,
    output: Schemas_ListComplianceInquiryQueriesResponseContent,
    errors: [
      artifactErrorAccessDeniedException,
      artifactErrorInternalServerException,
      artifactErrorResourceNotFoundException,
      artifactErrorThrottlingException,
      artifactErrorValidationException,
    ],
  }) as const;

const listCustomerAgreementsOperation = () =>
  ({
    name: "ListCustomerAgreements",
    method: "GET",
    path: "/v1/customer-agreement/list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListCustomerAgreementsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListCustomerAgreementsRequest,
    output: Schemas_ListCustomerAgreementsResponseContent,
    errors: [
      artifactErrorAccessDeniedException,
      artifactErrorInternalServerException,
      artifactErrorThrottlingException,
      artifactErrorValidationException,
    ],
  }) as const;

const listReportVersionsOperation = () =>
  ({
    name: "ListReportVersions",
    method: "GET",
    path: "/v1/report/listVersions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListReportVersionsRequest.mapFields(
        FxStruct_pick(["reportId", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListReportVersionsRequest,
    output: Schemas_ListReportVersionsResponseContent,
    errors: [
      artifactErrorAccessDeniedException,
      artifactErrorInternalServerException,
      artifactErrorResourceNotFoundException,
      artifactErrorServiceQuotaExceededException,
      artifactErrorThrottlingException,
      artifactErrorValidationException,
    ],
  }) as const;

const listReportsOperation = () =>
  ({
    name: "ListReports",
    method: "GET",
    path: "/v1/report/list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListReportsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListReportsRequest,
    output: Schemas_ListReportsResponseContent,
    errors: [
      artifactErrorAccessDeniedException,
      artifactErrorInternalServerException,
      artifactErrorResourceNotFoundException,
      artifactErrorServiceQuotaExceededException,
      artifactErrorThrottlingException,
      artifactErrorValidationException,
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
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      artifactErrorAccessDeniedException,
      artifactErrorInternalServerException,
      artifactErrorResourceNotFoundException,
      artifactErrorThrottlingException,
      artifactErrorValidationException,
    ],
  }) as const;

const putAccountSettingsOperation = () =>
  ({
    name: "PutAccountSettings",
    method: "PUT",
    path: "/v1/account-settings/put",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutAccountSettingsRequest.mapFields(
        FxStruct_pick(["notificationSubscriptionStatus"]),
      ),
    },
    input: Schemas_PutAccountSettingsRequest,
    output: Schemas_PutAccountSettingsResponseContent,
    errors: [
      artifactErrorAccessDeniedException,
      artifactErrorConflictException,
      artifactErrorInternalServerException,
      artifactErrorResourceNotFoundException,
      artifactErrorServiceQuotaExceededException,
      artifactErrorThrottlingException,
      artifactErrorValidationException,
    ],
  }) as const;

const putComplianceInquiryFeedbackOperation = () =>
  ({
    name: "PutComplianceInquiryFeedback",
    method: "PUT",
    path: "/v1/compliance-inquiry/putFeedback",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutComplianceInquiryFeedbackRequest.mapFields(
        FxStruct_pick([
          "responseRevisionId",
          "reasonCodes",
          "queryIdentifier",
          "clientToken",
          "complianceInquiryId",
          "rating",
          "comment",
        ]),
      ),
    },
    input: Schemas_PutComplianceInquiryFeedbackRequest,
    output: Schemas_PutComplianceInquiryFeedbackResponseContent,
    errors: [
      artifactErrorAccessDeniedException,
      artifactErrorConflictException,
      artifactErrorInternalServerException,
      artifactErrorResourceNotFoundException,
      artifactErrorThrottlingException,
      artifactErrorValidationException,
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
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      artifactErrorAccessDeniedException,
      artifactErrorInternalServerException,
      artifactErrorResourceNotFoundException,
      artifactErrorThrottlingException,
      artifactErrorValidationException,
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
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      artifactErrorAccessDeniedException,
      artifactErrorInternalServerException,
      artifactErrorResourceNotFoundException,
      artifactErrorThrottlingException,
      artifactErrorValidationException,
    ],
  }) as const;

/** Create a new compliance inquiry. */
export const makeCreateComplianceInquiry = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(artifactService)(createComplianceInquiryOperation()),
  );

/** Export a compliance inquiry report. */
export const makeExportComplianceInquiry = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(artifactService)(exportComplianceInquiryOperation()),
  );

/** Get the account settings for Artifact. */
export const makeGetAccountSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(artifactService)(getAccountSettingsOperation()),
  );

/** Get the metadata for a single compliance inquiry. */
export const makeGetComplianceInquiryMetadata = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(artifactService)(getComplianceInquiryMetadataOperation()),
  );

/** Get the content for a single report. */
export const makeGetReport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(artifactService)(getReportOperation()),
  );

/** Get the metadata for a single report. */
export const makeGetReportMetadata = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(artifactService)(getReportMetadataOperation()),
  );

/** Get the Term content associated with a single report. */
export const makeGetTermForReport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(artifactService)(getTermForReportOperation()),
  );

/** List available compliance inquiries. This call returns one page. Use listComplianceInquiriesPages to read subsequent pages. */
export const makeListComplianceInquiries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(artifactService)(listComplianceInquiriesOperation()),
  );

/** List queries within a compliance inquiry. This call returns one page. Use listComplianceInquiryQueriesPages to read subsequent pages. */
export const makeListComplianceInquiryQueries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(artifactService)(listComplianceInquiryQueriesOperation()),
  );

/** List active customer-agreements applicable to calling identity. This call returns one page. Use listCustomerAgreementsPages to read subsequent pages. */
export const makeListCustomerAgreements = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(artifactService)(listCustomerAgreementsOperation()),
  );

/** List available report versions for a given report. This call returns one page. Use listReportVersionsPages to read subsequent pages. */
export const makeListReportVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(artifactService)(listReportVersionsOperation()),
  );

/** List available reports. This call returns one page. Use listReportsPages to read subsequent pages. */
export const makeListReports = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(artifactService)(listReportsOperation()),
  );

/** List tags for a resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(artifactService)(listTagsForResourceOperation()),
  );

/** Put the account settings for Artifact. */
export const makePutAccountSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(artifactService)(putAccountSettingsOperation()),
  );

/** Submits feedback on a compliance inquiry response. */
export const makePutComplianceInquiryFeedback = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(artifactService)(putComplianceInquiryFeedbackOperation()),
  );

/** Add tags to a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(artifactService)(tagResourceOperation()),
  );

/** Remove tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(artifactService)(untagResourceOperation()),
  );

/** The makeArtifactClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeArtifactClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(artifactService);
    const bindOperationPages = aws.bindOperationPages(artifactService);
    const listComplianceInquiriesOperationDefinition =
      listComplianceInquiriesOperation();
    const listComplianceInquiryQueriesOperationDefinition =
      listComplianceInquiryQueriesOperation();
    const listCustomerAgreementsOperationDefinition =
      listCustomerAgreementsOperation();
    const listReportVersionsOperationDefinition = listReportVersionsOperation();
    const listReportsOperationDefinition = listReportsOperation();
    return {
      /** Create a new compliance inquiry. */
      createComplianceInquiry: bindOperation(
        createComplianceInquiryOperation(),
      ),
      /** Export a compliance inquiry report. */
      exportComplianceInquiry: bindOperation(
        exportComplianceInquiryOperation(),
      ),
      /** Get the account settings for Artifact. */
      getAccountSettings: bindOperation(getAccountSettingsOperation()),
      /** Get the metadata for a single compliance inquiry. */
      getComplianceInquiryMetadata: bindOperation(
        getComplianceInquiryMetadataOperation(),
      ),
      /** Get the content for a single report. */
      getReport: bindOperation(getReportOperation()),
      /** Get the metadata for a single report. */
      getReportMetadata: bindOperation(getReportMetadataOperation()),
      /** Get the Term content associated with a single report. */
      getTermForReport: bindOperation(getTermForReportOperation()),
      /** List available compliance inquiries. This call returns one page. Use listComplianceInquiriesPages to read subsequent pages. */
      listComplianceInquiries: bindOperation(
        listComplianceInquiriesOperationDefinition,
      ),
      /** List queries within a compliance inquiry. This call returns one page. Use listComplianceInquiryQueriesPages to read subsequent pages. */
      listComplianceInquiryQueries: bindOperation(
        listComplianceInquiryQueriesOperationDefinition,
      ),
      /** List active customer-agreements applicable to calling identity. This call returns one page. Use listCustomerAgreementsPages to read subsequent pages. */
      listCustomerAgreements: bindOperation(
        listCustomerAgreementsOperationDefinition,
      ),
      /** List available report versions for a given report. This call returns one page. Use listReportVersionsPages to read subsequent pages. */
      listReportVersions: bindOperation(listReportVersionsOperationDefinition),
      /** List available reports. This call returns one page. Use listReportsPages to read subsequent pages. */
      listReports: bindOperation(listReportsOperationDefinition),
      /** List tags for a resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Put the account settings for Artifact. */
      putAccountSettings: bindOperation(putAccountSettingsOperation()),
      /** Submits feedback on a compliance inquiry response. */
      putComplianceInquiryFeedback: bindOperation(
        putComplianceInquiryFeedbackOperation(),
      ),
      /** Add tags to a resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Remove tags from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listComplianceInquiriesPages: bindOperationPages(
        listComplianceInquiriesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listComplianceInquiryQueriesPages: bindOperationPages(
        listComplianceInquiryQueriesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCustomerAgreementsPages: bindOperationPages(
        listCustomerAgreementsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listReportVersionsPages: bindOperationPages(
        listReportVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listReportsPages: bindOperationPages(listReportsOperationDefinition),
    };
  },
);
