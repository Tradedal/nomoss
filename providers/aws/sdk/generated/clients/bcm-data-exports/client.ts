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
  CreateExportRequest as Schemas_CreateExportRequest,
  CreateExportResponse as Schemas_CreateExportResponse,
  DeleteExportRequest as Schemas_DeleteExportRequest,
  DeleteExportResponse as Schemas_DeleteExportResponse,
  GetExecutionRequest as Schemas_GetExecutionRequest,
  GetExecutionResponse as Schemas_GetExecutionResponse,
  GetExportRequest as Schemas_GetExportRequest,
  GetExportResponse as Schemas_GetExportResponse,
  GetTableRequest as Schemas_GetTableRequest,
  GetTableResponse as Schemas_GetTableResponse,
  InternalServerException as Schemas_InternalServerException,
  ListExecutionsRequest as Schemas_ListExecutionsRequest,
  ListExecutionsResponse as Schemas_ListExecutionsResponse,
  ListExportsRequest as Schemas_ListExportsRequest,
  ListExportsResponse as Schemas_ListExportsResponse,
  ListTablesRequest as Schemas_ListTablesRequest,
  ListTablesResponse as Schemas_ListTablesResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateExportRequest as Schemas_UpdateExportRequest,
  UpdateExportResponse as Schemas_UpdateExportResponse,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const bcmDataExportsService: AwsServiceDefinition = {
  service:
    "com.amazonaws.bcmdataexports#AWSBillingAndCostManagementDataExports",
  version: "2023-11-26",
  protocol: "awsJson1_1",
  signingName: "bcm-data-exports",
  routes: {
    standard: [
      {
        locations: ["aws"],
        url: "https://bcm-data-exports.us-east-1.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://bcm-data-exports.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://bcm-data-exports.us-gov-west-1.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://bcm-data-exports.cn-northwest-1.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://bcm-data-exports.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://bcm-data-exports.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://bcm-data-exports.us-iso-east-1.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bcm-data-exports.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://bcm-data-exports.us-isob-east-1.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bcm-data-exports.us-isof-south-1.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://bcm-data-exports.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bcm-data-exports.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://bcm-data-exports-fips.us-east-1.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://bcm-data-exports-fips.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://bcm-data-exports-fips.us-gov-west-1.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://bcm-data-exports-fips.cn-northwest-1.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://bcm-data-exports-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://bcm-data-exports-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://bcm-data-exports-fips.us-iso-east-1.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bcm-data-exports-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://bcm-data-exports-fips.us-isob-east-1.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bcm-data-exports-fips.us-isof-south-1.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://bcm-data-exports-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bcm-data-exports-fips.{region}.api.amazonwebservices.eu",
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

const bcmDataExportsErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const bcmDataExportsErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const bcmDataExportsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const bcmDataExportsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const bcmDataExportsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const bcmDataExportsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const createExportOperation = () =>
  ({
    name: "CreateExport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBillingAndCostManagementDataExports.CreateExport",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateExportRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateExportRequest,
    output: Schemas_CreateExportResponse,
    errors: [
      bcmDataExportsErrorValidationException,
      bcmDataExportsErrorServiceQuotaExceededException,
      bcmDataExportsErrorAccessDeniedException,
      bcmDataExportsErrorThrottlingException,
      bcmDataExportsErrorInternalServerException,
    ],
  }) as const;

const deleteExportOperation = () =>
  ({
    name: "DeleteExport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBillingAndCostManagementDataExports.DeleteExport",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteExportRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteExportRequest,
    output: Schemas_DeleteExportResponse,
    errors: [
      bcmDataExportsErrorValidationException,
      bcmDataExportsErrorResourceNotFoundException,
      bcmDataExportsErrorThrottlingException,
      bcmDataExportsErrorInternalServerException,
    ],
  }) as const;

const getExecutionOperation = () =>
  ({
    name: "GetExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBillingAndCostManagementDataExports.GetExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetExecutionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetExecutionRequest,
    output: Schemas_GetExecutionResponse,
    errors: [
      bcmDataExportsErrorValidationException,
      bcmDataExportsErrorResourceNotFoundException,
      bcmDataExportsErrorThrottlingException,
      bcmDataExportsErrorInternalServerException,
    ],
  }) as const;

const getExportOperation = () =>
  ({
    name: "GetExport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBillingAndCostManagementDataExports.GetExport",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetExportRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetExportRequest,
    output: Schemas_GetExportResponse,
    errors: [
      bcmDataExportsErrorValidationException,
      bcmDataExportsErrorResourceNotFoundException,
      bcmDataExportsErrorThrottlingException,
      bcmDataExportsErrorInternalServerException,
    ],
  }) as const;

const getTableOperation = () =>
  ({
    name: "GetTable",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBillingAndCostManagementDataExports.GetTable",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetTableRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetTableRequest,
    output: Schemas_GetTableResponse,
    errors: [
      bcmDataExportsErrorValidationException,
      bcmDataExportsErrorThrottlingException,
      bcmDataExportsErrorInternalServerException,
    ],
  }) as const;

const listExecutionsOperation = () =>
  ({
    name: "ListExecutions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBillingAndCostManagementDataExports.ListExecutions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListExecutionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListExecutionsRequest,
    output: Schemas_ListExecutionsResponse,
    errors: [
      bcmDataExportsErrorValidationException,
      bcmDataExportsErrorResourceNotFoundException,
      bcmDataExportsErrorThrottlingException,
      bcmDataExportsErrorInternalServerException,
    ],
  }) as const;

const listExportsOperation = () =>
  ({
    name: "ListExports",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBillingAndCostManagementDataExports.ListExports",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListExportsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListExportsRequest,
    output: Schemas_ListExportsResponse,
    errors: [
      bcmDataExportsErrorValidationException,
      bcmDataExportsErrorThrottlingException,
      bcmDataExportsErrorInternalServerException,
    ],
  }) as const;

const listTablesOperation = () =>
  ({
    name: "ListTables",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBillingAndCostManagementDataExports.ListTables",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListTablesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTablesRequest,
    output: Schemas_ListTablesResponse,
    errors: [
      bcmDataExportsErrorValidationException,
      bcmDataExportsErrorThrottlingException,
      bcmDataExportsErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSBillingAndCostManagementDataExports.ListTagsForResource",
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
      bcmDataExportsErrorValidationException,
      bcmDataExportsErrorAccessDeniedException,
      bcmDataExportsErrorResourceNotFoundException,
      bcmDataExportsErrorThrottlingException,
      bcmDataExportsErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBillingAndCostManagementDataExports.TagResource",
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
      bcmDataExportsErrorValidationException,
      bcmDataExportsErrorAccessDeniedException,
      bcmDataExportsErrorResourceNotFoundException,
      bcmDataExportsErrorThrottlingException,
      bcmDataExportsErrorInternalServerException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBillingAndCostManagementDataExports.UntagResource",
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
      bcmDataExportsErrorValidationException,
      bcmDataExportsErrorAccessDeniedException,
      bcmDataExportsErrorResourceNotFoundException,
      bcmDataExportsErrorThrottlingException,
      bcmDataExportsErrorInternalServerException,
    ],
  }) as const;

const updateExportOperation = () =>
  ({
    name: "UpdateExport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSBillingAndCostManagementDataExports.UpdateExport",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateExportRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateExportRequest,
    output: Schemas_UpdateExportResponse,
    errors: [
      bcmDataExportsErrorValidationException,
      bcmDataExportsErrorResourceNotFoundException,
      bcmDataExportsErrorThrottlingException,
      bcmDataExportsErrorInternalServerException,
    ],
  }) as const;

/** Creates a data export and specifies the data query, the delivery preference, and any optional resource tags. */
export const makeCreateExport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmDataExportsService)(createExportOperation()),
  );

/** Deletes an existing data export. */
export const makeDeleteExport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmDataExportsService)(deleteExportOperation()),
  );

/** Exports data based on the source data update. */
export const makeGetExecution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmDataExportsService)(getExecutionOperation()),
  );

/** Views the definition of an existing data export. */
export const makeGetExport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmDataExportsService)(getExportOperation()),
  );

/** Returns the metadata for the specified table and table properties. This includes the list of columns in the table schema, their data types, and column descriptions. */
export const makeGetTable = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmDataExportsService)(getTableOperation()),
  );

/** Lists the historical executions for the export. This call returns one page. Use listExecutionsPages to read subsequent pages. */
export const makeListExecutions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmDataExportsService)(listExecutionsOperation()),
  );

/** Lists all data export definitions. This call returns one page. Use listExportsPages to read subsequent pages. */
export const makeListExports = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmDataExportsService)(listExportsOperation()),
  );

/** Lists all available tables in data exports. This call returns one page. Use listTablesPages to read subsequent pages. */
export const makeListTables = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmDataExportsService)(listTablesOperation()),
  );

/** List tags associated with an existing data export. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmDataExportsService)(listTagsForResourceOperation()),
  );

/** Adds tags for an existing data export definition. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmDataExportsService)(tagResourceOperation()),
  );

/** Deletes tags associated with an existing data export definition. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmDataExportsService)(untagResourceOperation()),
  );

/** Updates an existing data export by overwriting all export parameters. All export parameters must be provided in the UpdateExport request. */
export const makeUpdateExport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bcmDataExportsService)(updateExportOperation()),
  );

/** The makeBCMDataExportsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeBCMDataExportsClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(bcmDataExportsService);
    const bindOperationPages = aws.bindOperationPages(bcmDataExportsService);
    const listExecutionsOperationDefinition = listExecutionsOperation();
    const listExportsOperationDefinition = listExportsOperation();
    const listTablesOperationDefinition = listTablesOperation();
    return {
      /** Creates a data export and specifies the data query, the delivery preference, and any optional resource tags. */
      createExport: bindOperation(createExportOperation()),
      /** Deletes an existing data export. */
      deleteExport: bindOperation(deleteExportOperation()),
      /** Exports data based on the source data update. */
      getExecution: bindOperation(getExecutionOperation()),
      /** Views the definition of an existing data export. */
      getExport: bindOperation(getExportOperation()),
      /** Returns the metadata for the specified table and table properties. This includes the list of columns in the table schema, their data types, and column descriptions. */
      getTable: bindOperation(getTableOperation()),
      /** Lists the historical executions for the export. This call returns one page. Use listExecutionsPages to read subsequent pages. */
      listExecutions: bindOperation(listExecutionsOperationDefinition),
      /** Lists all data export definitions. This call returns one page. Use listExportsPages to read subsequent pages. */
      listExports: bindOperation(listExportsOperationDefinition),
      /** Lists all available tables in data exports. This call returns one page. Use listTablesPages to read subsequent pages. */
      listTables: bindOperation(listTablesOperationDefinition),
      /** List tags associated with an existing data export. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Adds tags for an existing data export definition. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Deletes tags associated with an existing data export definition. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an existing data export by overwriting all export parameters. All export parameters must be provided in the UpdateExport request. */
      updateExport: bindOperation(updateExportOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listExecutionsPages: bindOperationPages(
        listExecutionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listExportsPages: bindOperationPages(listExportsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTablesPages: bindOperationPages(listTablesOperationDefinition),
    };
  },
);
