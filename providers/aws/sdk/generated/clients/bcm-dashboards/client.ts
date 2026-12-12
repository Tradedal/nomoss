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
  CreateDashboardRequest as Schemas_CreateDashboardRequest,
  CreateDashboardResponse as Schemas_CreateDashboardResponse,
  CreateScheduledReportRequest as Schemas_CreateScheduledReportRequest,
  CreateScheduledReportResponse as Schemas_CreateScheduledReportResponse,
  DeleteDashboardRequest as Schemas_DeleteDashboardRequest,
  DeleteDashboardResponse as Schemas_DeleteDashboardResponse,
  DeleteScheduledReportRequest as Schemas_DeleteScheduledReportRequest,
  DeleteScheduledReportResponse as Schemas_DeleteScheduledReportResponse,
  ExecuteScheduledReportRequest as Schemas_ExecuteScheduledReportRequest,
  ExecuteScheduledReportResponse as Schemas_ExecuteScheduledReportResponse,
  GetDashboardRequest as Schemas_GetDashboardRequest,
  GetDashboardResponse as Schemas_GetDashboardResponse,
  GetResourcePolicyRequest as Schemas_GetResourcePolicyRequest,
  GetResourcePolicyResponse as Schemas_GetResourcePolicyResponse,
  GetScheduledReportRequest as Schemas_GetScheduledReportRequest,
  GetScheduledReportResponse as Schemas_GetScheduledReportResponse,
  InternalServerException as Schemas_InternalServerException,
  ListDashboardsRequest as Schemas_ListDashboardsRequest,
  ListDashboardsResponse as Schemas_ListDashboardsResponse,
  ListScheduledReportsRequest as Schemas_ListScheduledReportsRequest,
  ListScheduledReportsResponse as Schemas_ListScheduledReportsResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateDashboardRequest as Schemas_UpdateDashboardRequest,
  UpdateDashboardResponse as Schemas_UpdateDashboardResponse,
  UpdateScheduledReportRequest as Schemas_UpdateScheduledReportRequest,
  UpdateScheduledReportResponse as Schemas_UpdateScheduledReportResponse,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const bcmDashboardsService: AwsServiceDefinition = {
  service: "com.amazonaws.bcmdashboards#AWSBCMDashboardsService",
  version: "2025-08-18",
  protocol: "awsJson1_0",
  signingName: "bcm-dashboards",
  routes: {
    standard: [
      {
        locations: ["aws"],
        url: "https://bcm-dashboards.us-east-1.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://bcm-dashboards.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://bcm-dashboards.us-gov-west-1.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://bcm-dashboards.cn-northwest-1.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://bcm-dashboards.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://bcm-dashboards.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://bcm-dashboards.us-iso-east-1.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bcm-dashboards.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://bcm-dashboards.us-isob-east-1.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bcm-dashboards.us-isof-south-1.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://bcm-dashboards.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bcm-dashboards.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://bcm-dashboards-fips.us-east-1.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://bcm-dashboards-fips.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://bcm-dashboards-fips.us-gov-west-1.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://bcm-dashboards-fips.cn-northwest-1.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://bcm-dashboards-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://bcm-dashboards-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://bcm-dashboards-fips.us-iso-east-1.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bcm-dashboards-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://bcm-dashboards-fips.us-isob-east-1.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bcm-dashboards-fips.us-isof-south-1.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://bcm-dashboards-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bcm-dashboards-fips.{region}.api.amazonwebservices.eu",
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

const bcmDashboardsErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const bcmDashboardsErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const bcmDashboardsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const bcmDashboardsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const bcmDashboardsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const bcmDashboardsErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const bcmDashboardsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const createDashboardOperation = () =>
  ({
    name: "CreateDashboard",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBCMDashboardsService.CreateDashboard",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateDashboardRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateDashboardRequest,
    output: Schemas_CreateDashboardResponse,
    errors: [
      bcmDashboardsErrorValidationException,
      bcmDashboardsErrorServiceQuotaExceededException,
      bcmDashboardsErrorAccessDeniedException,
      bcmDashboardsErrorThrottlingException,
      bcmDashboardsErrorInternalServerException,
    ],
  }) as const;

const createScheduledReportOperation = () =>
  ({
    name: "CreateScheduledReport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBCMDashboardsService.CreateScheduledReport",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateScheduledReportRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateScheduledReportRequest,
    output: Schemas_CreateScheduledReportResponse,
    errors: [
      bcmDashboardsErrorValidationException,
      bcmDashboardsErrorServiceQuotaExceededException,
      bcmDashboardsErrorAccessDeniedException,
      bcmDashboardsErrorConflictException,
      bcmDashboardsErrorThrottlingException,
      bcmDashboardsErrorInternalServerException,
    ],
  }) as const;

const deleteDashboardOperation = () =>
  ({
    name: "DeleteDashboard",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBCMDashboardsService.DeleteDashboard",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteDashboardRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteDashboardRequest,
    output: Schemas_DeleteDashboardResponse,
    errors: [
      bcmDashboardsErrorValidationException,
      bcmDashboardsErrorAccessDeniedException,
      bcmDashboardsErrorThrottlingException,
      bcmDashboardsErrorInternalServerException,
    ],
  }) as const;

const deleteScheduledReportOperation = () =>
  ({
    name: "DeleteScheduledReport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBCMDashboardsService.DeleteScheduledReport",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteScheduledReportRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteScheduledReportRequest,
    output: Schemas_DeleteScheduledReportResponse,
    errors: [
      bcmDashboardsErrorValidationException,
      bcmDashboardsErrorAccessDeniedException,
      bcmDashboardsErrorResourceNotFoundException,
      bcmDashboardsErrorThrottlingException,
      bcmDashboardsErrorInternalServerException,
    ],
  }) as const;

const executeScheduledReportOperation = () =>
  ({
    name: "ExecuteScheduledReport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBCMDashboardsService.ExecuteScheduledReport",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_ExecuteScheduledReportRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ExecuteScheduledReportRequest,
    output: Schemas_ExecuteScheduledReportResponse,
    errors: [
      bcmDashboardsErrorValidationException,
      bcmDashboardsErrorAccessDeniedException,
      bcmDashboardsErrorResourceNotFoundException,
      bcmDashboardsErrorConflictException,
      bcmDashboardsErrorThrottlingException,
      bcmDashboardsErrorInternalServerException,
    ],
  }) as const;

const getDashboardOperation = () =>
  ({
    name: "GetDashboard",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBCMDashboardsService.GetDashboard",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetDashboardRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetDashboardRequest,
    output: Schemas_GetDashboardResponse,
    errors: [
      bcmDashboardsErrorValidationException,
      bcmDashboardsErrorAccessDeniedException,
      bcmDashboardsErrorResourceNotFoundException,
      bcmDashboardsErrorThrottlingException,
      bcmDashboardsErrorInternalServerException,
    ],
  }) as const;

const getResourcePolicyOperation = () =>
  ({
    name: "GetResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBCMDashboardsService.GetResourcePolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetResourcePolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetResourcePolicyRequest,
    output: Schemas_GetResourcePolicyResponse,
    errors: [
      bcmDashboardsErrorValidationException,
      bcmDashboardsErrorAccessDeniedException,
      bcmDashboardsErrorResourceNotFoundException,
      bcmDashboardsErrorThrottlingException,
      bcmDashboardsErrorInternalServerException,
    ],
  }) as const;

const getScheduledReportOperation = () =>
  ({
    name: "GetScheduledReport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBCMDashboardsService.GetScheduledReport",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetScheduledReportRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetScheduledReportRequest,
    output: Schemas_GetScheduledReportResponse,
    errors: [
      bcmDashboardsErrorValidationException,
      bcmDashboardsErrorAccessDeniedException,
      bcmDashboardsErrorResourceNotFoundException,
      bcmDashboardsErrorThrottlingException,
      bcmDashboardsErrorInternalServerException,
    ],
  }) as const;

const listDashboardsOperation = () =>
  ({
    name: "ListDashboards",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBCMDashboardsService.ListDashboards",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListDashboardsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListDashboardsRequest,
    output: Schemas_ListDashboardsResponse,
    errors: [
      bcmDashboardsErrorValidationException,
      bcmDashboardsErrorAccessDeniedException,
      bcmDashboardsErrorThrottlingException,
      bcmDashboardsErrorInternalServerException,
    ],
  }) as const;

const listScheduledReportsOperation = () =>
  ({
    name: "ListScheduledReports",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBCMDashboardsService.ListScheduledReports",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListScheduledReportsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListScheduledReportsRequest,
    output: Schemas_ListScheduledReportsResponse,
    errors: [
      bcmDashboardsErrorValidationException,
      bcmDashboardsErrorAccessDeniedException,
      bcmDashboardsErrorThrottlingException,
      bcmDashboardsErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBCMDashboardsService.ListTagsForResource",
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
      bcmDashboardsErrorValidationException,
      bcmDashboardsErrorResourceNotFoundException,
      bcmDashboardsErrorThrottlingException,
      bcmDashboardsErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBCMDashboardsService.TagResource",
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
      bcmDashboardsErrorValidationException,
      bcmDashboardsErrorResourceNotFoundException,
      bcmDashboardsErrorThrottlingException,
      bcmDashboardsErrorInternalServerException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBCMDashboardsService.UntagResource",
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
      bcmDashboardsErrorValidationException,
      bcmDashboardsErrorResourceNotFoundException,
      bcmDashboardsErrorThrottlingException,
      bcmDashboardsErrorInternalServerException,
    ],
  }) as const;

const updateDashboardOperation = () =>
  ({
    name: "UpdateDashboard",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBCMDashboardsService.UpdateDashboard",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateDashboardRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateDashboardRequest,
    output: Schemas_UpdateDashboardResponse,
    errors: [
      bcmDashboardsErrorValidationException,
      bcmDashboardsErrorAccessDeniedException,
      bcmDashboardsErrorResourceNotFoundException,
      bcmDashboardsErrorThrottlingException,
      bcmDashboardsErrorInternalServerException,
    ],
  }) as const;

const updateScheduledReportOperation = () =>
  ({
    name: "UpdateScheduledReport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBCMDashboardsService.UpdateScheduledReport",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateScheduledReportRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateScheduledReportRequest,
    output: Schemas_UpdateScheduledReportResponse,
    errors: [
      bcmDashboardsErrorValidationException,
      bcmDashboardsErrorAccessDeniedException,
      bcmDashboardsErrorResourceNotFoundException,
      bcmDashboardsErrorConflictException,
      bcmDashboardsErrorThrottlingException,
      bcmDashboardsErrorInternalServerException,
    ],
  }) as const;

/** Creates a new dashboard that can contain multiple widgets displaying cost and usage data. You can add custom widgets or use predefined widgets, arranging them in your preferred layout. */
export const makeCreateDashboard = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmDashboardsService)(createDashboardOperation()),
  );

/** Creates a new scheduled report for a dashboard. A scheduled report automatically generates and delivers dashboard snapshots on a recurring schedule. Reports are delivered within 15 minutes of the scheduled delivery time. */
export const makeCreateScheduledReport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmDashboardsService)(createScheduledReportOperation()),
  );

/** Deletes a specified dashboard. This action cannot be undone. */
export const makeDeleteDashboard = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmDashboardsService)(deleteDashboardOperation()),
  );

/** Deletes a specified scheduled report. This is an irreversible operation. */
export const makeDeleteScheduledReport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmDashboardsService)(deleteScheduledReportOperation()),
  );

/** Triggers an immediate execution of a scheduled report, outside of its regular schedule. The scheduled report must be in ENABLED state. Calling this operation on a DISABLED scheduled report returns a ValidationException. */
export const makeExecuteScheduledReport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmDashboardsService)(executeScheduledReportOperation()),
  );

/** Retrieves the configuration and metadata of a specified dashboard, including its widgets and layout settings. */
export const makeGetDashboard = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmDashboardsService)(getDashboardOperation()),
  );

/** Retrieves the resource-based policy attached to a dashboard, showing sharing configurations and permissions. */
export const makeGetResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmDashboardsService)(getResourcePolicyOperation()),
  );

/** Retrieves the configuration and metadata of a specified scheduled report. */
export const makeGetScheduledReport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmDashboardsService)(getScheduledReportOperation()),
  );

/** Returns a list of all dashboards in your account. This call returns one page. Use listDashboardsPages to read subsequent pages. */
export const makeListDashboards = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmDashboardsService)(listDashboardsOperation()),
  );

/** Returns a list of scheduled reports in your account. This call returns one page. Use listScheduledReportsPages to read subsequent pages. */
export const makeListScheduledReports = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmDashboardsService)(listScheduledReportsOperation()),
  );

/** Returns a list of all tags associated with a specified dashboard resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmDashboardsService)(listTagsForResourceOperation()),
  );

/** Adds or updates tags for a specified dashboard resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmDashboardsService)(tagResourceOperation()),
  );

/** Removes specified tags from a dashboard resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmDashboardsService)(untagResourceOperation()),
  );

/** Updates an existing dashboard's properties, including its name, description, and widget configurations. */
export const makeUpdateDashboard = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmDashboardsService)(updateDashboardOperation()),
  );

/** Updates an existing scheduled report's properties, including its name, description, schedule configuration, and widget settings. Only the parameters included in the request are updated; all other properties remain unchanged. */
export const makeUpdateScheduledReport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmDashboardsService)(updateScheduledReportOperation()),
  );

/** The makeBCMDashboardsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeBCMDashboardsClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(bcmDashboardsService);
    const bindOperationPages = aws.bindOperationPages(bcmDashboardsService);
    const listDashboardsOperationDefinition = listDashboardsOperation();
    const listScheduledReportsOperationDefinition =
      listScheduledReportsOperation();
    return {
      /** Creates a new dashboard that can contain multiple widgets displaying cost and usage data. You can add custom widgets or use predefined widgets, arranging them in your preferred layout. */
      createDashboard: bindOperation(createDashboardOperation()),
      /** Creates a new scheduled report for a dashboard. A scheduled report automatically generates and delivers dashboard snapshots on a recurring schedule. Reports are delivered within 15 minutes of the scheduled delivery time. */
      createScheduledReport: bindOperation(createScheduledReportOperation()),
      /** Deletes a specified dashboard. This action cannot be undone. */
      deleteDashboard: bindOperation(deleteDashboardOperation()),
      /** Deletes a specified scheduled report. This is an irreversible operation. */
      deleteScheduledReport: bindOperation(deleteScheduledReportOperation()),
      /** Triggers an immediate execution of a scheduled report, outside of its regular schedule. The scheduled report must be in ENABLED state. Calling this operation on a DISABLED scheduled report returns a ValidationException. */
      executeScheduledReport: bindOperation(executeScheduledReportOperation()),
      /** Retrieves the configuration and metadata of a specified dashboard, including its widgets and layout settings. */
      getDashboard: bindOperation(getDashboardOperation()),
      /** Retrieves the resource-based policy attached to a dashboard, showing sharing configurations and permissions. */
      getResourcePolicy: bindOperation(getResourcePolicyOperation()),
      /** Retrieves the configuration and metadata of a specified scheduled report. */
      getScheduledReport: bindOperation(getScheduledReportOperation()),
      /** Returns a list of all dashboards in your account. This call returns one page. Use listDashboardsPages to read subsequent pages. */
      listDashboards: bindOperation(listDashboardsOperationDefinition),
      /** Returns a list of scheduled reports in your account. This call returns one page. Use listScheduledReportsPages to read subsequent pages. */
      listScheduledReports: bindOperation(
        listScheduledReportsOperationDefinition,
      ),
      /** Returns a list of all tags associated with a specified dashboard resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Adds or updates tags for a specified dashboard resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes specified tags from a dashboard resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an existing dashboard's properties, including its name, description, and widget configurations. */
      updateDashboard: bindOperation(updateDashboardOperation()),
      /** Updates an existing scheduled report's properties, including its name, description, schedule configuration, and widget settings. Only the parameters included in the request are updated; all other properties remain unchanged. */
      updateScheduledReport: bindOperation(updateScheduledReportOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDashboardsPages: bindOperationPages(
        listDashboardsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listScheduledReportsPages: bindOperationPages(
        listScheduledReportsOperationDefinition,
      ),
    };
  },
);
