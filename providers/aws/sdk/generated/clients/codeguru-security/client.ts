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
  BatchGetFindingsRequest as Schemas_BatchGetFindingsRequest,
  BatchGetFindingsResponseContent as Schemas_BatchGetFindingsResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateScanRequest as Schemas_CreateScanRequest,
  CreateScanResponseContent as Schemas_CreateScanResponseContent,
  CreateUploadUrlRequest as Schemas_CreateUploadUrlRequest,
  CreateUploadUrlResponseContent as Schemas_CreateUploadUrlResponseContent,
  GetAccountConfigurationRequest as Schemas_GetAccountConfigurationRequest,
  GetAccountConfigurationResponseContent as Schemas_GetAccountConfigurationResponseContent,
  GetFindingsRequest as Schemas_GetFindingsRequest,
  GetFindingsResponseContent as Schemas_GetFindingsResponseContent,
  GetMetricsSummaryRequest as Schemas_GetMetricsSummaryRequest,
  GetMetricsSummaryResponseContent as Schemas_GetMetricsSummaryResponseContent,
  GetScanRequest as Schemas_GetScanRequest,
  GetScanResponseContent as Schemas_GetScanResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListFindingsMetricsRequest as Schemas_ListFindingsMetricsRequest,
  ListFindingsMetricsResponseContent as Schemas_ListFindingsMetricsResponseContent,
  ListScansRequest as Schemas_ListScansRequest,
  ListScansResponseContent as Schemas_ListScansResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAccountConfigurationRequest as Schemas_UpdateAccountConfigurationRequest,
  UpdateAccountConfigurationResponseContent as Schemas_UpdateAccountConfigurationResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const codeGuruSecurityService: AwsServiceDefinition = {
  service: "com.amazonaws.codegurusecurity#AwsCodeGuruSecurity",
  version: "2018-05-10",
  protocol: "restJson1",
  signingName: "codeguru-security",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codeguru-security.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://codeguru-security.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codeguru-security.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codeguru-security.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codeguru-security.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codeguru-security.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codeguru-security-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://codeguru-security-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codeguru-security-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codeguru-security-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codeguru-security-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codeguru-security-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codeguru-security.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://codeguru-security.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codeguru-security.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codeguru-security.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codeguru-security.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codeguru-security.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codeguru-security-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://codeguru-security-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codeguru-security-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codeguru-security-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codeguru-security-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codeguru-security-fips.{region}.api.amazonwebservices.eu",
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

const codeGuruSecurityErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const codeGuruSecurityErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const codeGuruSecurityErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const codeGuruSecurityErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const codeGuruSecurityErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const codeGuruSecurityErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const batchGetFindingsOperation = () =>
  ({
    name: "BatchGetFindings",
    method: "POST",
    path: "/batchGetFindings",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchGetFindingsRequest.mapFields(
        FxStruct_pick(["findingIdentifiers"]),
      ),
    },
    input: Schemas_BatchGetFindingsRequest,
    output: Schemas_BatchGetFindingsResponseContent,
    errors: [
      codeGuruSecurityErrorAccessDeniedException,
      codeGuruSecurityErrorInternalServerException,
      codeGuruSecurityErrorThrottlingException,
      codeGuruSecurityErrorValidationException,
    ],
  }) as const;

const createScanOperation = () =>
  ({
    name: "CreateScan",
    method: "POST",
    path: "/scans",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateScanRequest.mapFields(
        FxStruct_pick([
          "scanName",
          "resourceId",
          "clientToken",
          "scanType",
          "analysisType",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateScanRequest,
    output: Schemas_CreateScanResponseContent,
    errors: [
      codeGuruSecurityErrorAccessDeniedException,
      codeGuruSecurityErrorConflictException,
      codeGuruSecurityErrorInternalServerException,
      codeGuruSecurityErrorResourceNotFoundException,
      codeGuruSecurityErrorThrottlingException,
      codeGuruSecurityErrorValidationException,
    ],
  }) as const;

const createUploadUrlOperation = () =>
  ({
    name: "CreateUploadUrl",
    method: "POST",
    path: "/uploadUrl",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateUploadUrlRequest.mapFields(
        FxStruct_pick(["scanName"]),
      ),
    },
    input: Schemas_CreateUploadUrlRequest,
    output: Schemas_CreateUploadUrlResponseContent,
    errors: [
      codeGuruSecurityErrorAccessDeniedException,
      codeGuruSecurityErrorInternalServerException,
      codeGuruSecurityErrorThrottlingException,
      codeGuruSecurityErrorValidationException,
    ],
  }) as const;

const getAccountConfigurationOperation = () =>
  ({
    name: "GetAccountConfiguration",
    method: "GET",
    path: "/accountConfiguration/get",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetAccountConfigurationRequest,
    output: Schemas_GetAccountConfigurationResponseContent,
    errors: [
      codeGuruSecurityErrorAccessDeniedException,
      codeGuruSecurityErrorInternalServerException,
      codeGuruSecurityErrorThrottlingException,
      codeGuruSecurityErrorValidationException,
    ],
  }) as const;

const getFindingsOperation = () =>
  ({
    name: "GetFindings",
    method: "GET",
    path: "/findings/:scanName",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetFindingsRequest.mapFields(FxStruct_pick(["scanName"])),
      query: Schemas_GetFindingsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "status"]),
      ),
    },
    input: Schemas_GetFindingsRequest,
    output: Schemas_GetFindingsResponseContent,
    errors: [
      codeGuruSecurityErrorAccessDeniedException,
      codeGuruSecurityErrorConflictException,
      codeGuruSecurityErrorInternalServerException,
      codeGuruSecurityErrorResourceNotFoundException,
      codeGuruSecurityErrorThrottlingException,
      codeGuruSecurityErrorValidationException,
    ],
  }) as const;

const getMetricsSummaryOperation = () =>
  ({
    name: "GetMetricsSummary",
    method: "GET",
    path: "/metrics/summary",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetMetricsSummaryRequest.mapFields(
        FxStruct_pick(["date"]),
      ),
    },
    input: Schemas_GetMetricsSummaryRequest,
    output: Schemas_GetMetricsSummaryResponseContent,
    errors: [
      codeGuruSecurityErrorAccessDeniedException,
      codeGuruSecurityErrorInternalServerException,
      codeGuruSecurityErrorThrottlingException,
      codeGuruSecurityErrorValidationException,
    ],
  }) as const;

const getScanOperation = () =>
  ({
    name: "GetScan",
    method: "GET",
    path: "/scans/:scanName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetScanRequest.mapFields(FxStruct_pick(["scanName"])),
      query: Schemas_GetScanRequest.mapFields(FxStruct_pick(["runId"])),
    },
    input: Schemas_GetScanRequest,
    output: Schemas_GetScanResponseContent,
    errors: [
      codeGuruSecurityErrorAccessDeniedException,
      codeGuruSecurityErrorInternalServerException,
      codeGuruSecurityErrorResourceNotFoundException,
      codeGuruSecurityErrorThrottlingException,
      codeGuruSecurityErrorValidationException,
    ],
  }) as const;

const listFindingsMetricsOperation = () =>
  ({
    name: "ListFindingsMetrics",
    method: "GET",
    path: "/metrics/findings",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListFindingsMetricsRequest.mapFields(
        FxStruct_pick(["endDate", "nextToken", "maxResults", "startDate"]),
      ),
    },
    input: Schemas_ListFindingsMetricsRequest,
    output: Schemas_ListFindingsMetricsResponseContent,
    errors: [
      codeGuruSecurityErrorAccessDeniedException,
      codeGuruSecurityErrorInternalServerException,
      codeGuruSecurityErrorThrottlingException,
      codeGuruSecurityErrorValidationException,
    ],
  }) as const;

const listScansOperation = () =>
  ({
    name: "ListScans",
    method: "GET",
    path: "/scans",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListScansRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListScansRequest,
    output: Schemas_ListScansResponseContent,
    errors: [
      codeGuruSecurityErrorAccessDeniedException,
      codeGuruSecurityErrorInternalServerException,
      codeGuruSecurityErrorThrottlingException,
      codeGuruSecurityErrorValidationException,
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
      codeGuruSecurityErrorAccessDeniedException,
      codeGuruSecurityErrorConflictException,
      codeGuruSecurityErrorInternalServerException,
      codeGuruSecurityErrorResourceNotFoundException,
      codeGuruSecurityErrorThrottlingException,
      codeGuruSecurityErrorValidationException,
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
      codeGuruSecurityErrorAccessDeniedException,
      codeGuruSecurityErrorConflictException,
      codeGuruSecurityErrorInternalServerException,
      codeGuruSecurityErrorResourceNotFoundException,
      codeGuruSecurityErrorThrottlingException,
      codeGuruSecurityErrorValidationException,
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
      codeGuruSecurityErrorAccessDeniedException,
      codeGuruSecurityErrorConflictException,
      codeGuruSecurityErrorInternalServerException,
      codeGuruSecurityErrorResourceNotFoundException,
      codeGuruSecurityErrorThrottlingException,
      codeGuruSecurityErrorValidationException,
    ],
  }) as const;

const updateAccountConfigurationOperation = () =>
  ({
    name: "UpdateAccountConfiguration",
    method: "PUT",
    path: "/updateAccountConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateAccountConfigurationRequest.mapFields(
        FxStruct_pick(["encryptionConfig"]),
      ),
    },
    input: Schemas_UpdateAccountConfigurationRequest,
    output: Schemas_UpdateAccountConfigurationResponseContent,
    errors: [
      codeGuruSecurityErrorAccessDeniedException,
      codeGuruSecurityErrorInternalServerException,
      codeGuruSecurityErrorResourceNotFoundException,
      codeGuruSecurityErrorThrottlingException,
      codeGuruSecurityErrorValidationException,
    ],
  }) as const;

/** Returns a list of requested findings from standard scans. */
export const makeBatchGetFindings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruSecurityService)(batchGetFindingsOperation()),
  );

/** Use to create a scan using code uploaded to an Amazon S3 bucket. */
export const makeCreateScan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruSecurityService)(createScanOperation()),
  );

/** Generates a pre-signed URL, request headers used to upload a code resource, and code artifact identifier for the uploaded resource. */
export const makeCreateUploadUrl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruSecurityService)(createUploadUrlOperation()),
  );

/** Use to get the encryption configuration for an account. */
export const makeGetAccountConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruSecurityService)(
      getAccountConfigurationOperation(),
    ),
  );

/** Returns a list of all findings generated by a particular scan. This call returns one page. Use getFindingsPages to read subsequent pages. */
export const makeGetFindings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruSecurityService)(getFindingsOperation()),
  );

/** Returns a summary of metrics for an account from a specified date, including number of open findings, the categories with most findings, the scans with most open findings, and scans with most open critical findings. */
export const makeGetMetricsSummary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruSecurityService)(getMetricsSummaryOperation()),
  );

/** Returns details about a scan, including whether or not a scan has completed. */
export const makeGetScan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruSecurityService)(getScanOperation()),
  );

/** Returns metrics about all findings in an account within a specified time range. This call returns one page. Use listFindingsMetricsPages to read subsequent pages. */
export const makeListFindingsMetrics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruSecurityService)(listFindingsMetricsOperation()),
  );

/** Returns a list of all scans in an account. Does not return EXPRESS scans. This call returns one page. Use listScansPages to read subsequent pages. */
export const makeListScans = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruSecurityService)(listScansOperation()),
  );

/** Returns a list of all tags associated with a scan. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruSecurityService)(listTagsForResourceOperation()),
  );

/** Use to add one or more tags to an existing scan. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruSecurityService)(tagResourceOperation()),
  );

/** Use to remove one or more tags from an existing scan. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruSecurityService)(untagResourceOperation()),
  );

/** Use to update the encryption configuration for an account. */
export const makeUpdateAccountConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruSecurityService)(
      updateAccountConfigurationOperation(),
    ),
  );

/** The makeCodeGuruSecurityClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCodeGuruSecurityClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(codeGuruSecurityService);
    const bindOperationPages = aws.bindOperationPages(codeGuruSecurityService);
    const getFindingsOperationDefinition = getFindingsOperation();
    const listFindingsMetricsOperationDefinition =
      listFindingsMetricsOperation();
    const listScansOperationDefinition = listScansOperation();
    return {
      /** Returns a list of requested findings from standard scans. */
      batchGetFindings: bindOperation(batchGetFindingsOperation()),
      /** Use to create a scan using code uploaded to an Amazon S3 bucket. */
      createScan: bindOperation(createScanOperation()),
      /** Generates a pre-signed URL, request headers used to upload a code resource, and code artifact identifier for the uploaded resource. */
      createUploadUrl: bindOperation(createUploadUrlOperation()),
      /** Use to get the encryption configuration for an account. */
      getAccountConfiguration: bindOperation(
        getAccountConfigurationOperation(),
      ),
      /** Returns a list of all findings generated by a particular scan. This call returns one page. Use getFindingsPages to read subsequent pages. */
      getFindings: bindOperation(getFindingsOperationDefinition),
      /** Returns a summary of metrics for an account from a specified date, including number of open findings, the categories with most findings, the scans with most open findings, and scans with most open critical findings. */
      getMetricsSummary: bindOperation(getMetricsSummaryOperation()),
      /** Returns details about a scan, including whether or not a scan has completed. */
      getScan: bindOperation(getScanOperation()),
      /** Returns metrics about all findings in an account within a specified time range. This call returns one page. Use listFindingsMetricsPages to read subsequent pages. */
      listFindingsMetrics: bindOperation(
        listFindingsMetricsOperationDefinition,
      ),
      /** Returns a list of all scans in an account. Does not return EXPRESS scans. This call returns one page. Use listScansPages to read subsequent pages. */
      listScans: bindOperation(listScansOperationDefinition),
      /** Returns a list of all tags associated with a scan. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Use to add one or more tags to an existing scan. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Use to remove one or more tags from an existing scan. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Use to update the encryption configuration for an account. */
      updateAccountConfiguration: bindOperation(
        updateAccountConfigurationOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getFindingsPages: bindOperationPages(getFindingsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFindingsMetricsPages: bindOperationPages(
        listFindingsMetricsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listScansPages: bindOperationPages(listScansOperationDefinition),
    };
  },
);
