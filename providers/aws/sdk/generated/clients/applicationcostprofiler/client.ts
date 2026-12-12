import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  DeleteReportDefinitionRequest as Schemas_DeleteReportDefinitionRequest,
  DeleteReportDefinitionResponseContent as Schemas_DeleteReportDefinitionResponseContent,
  GetReportDefinitionRequest as Schemas_GetReportDefinitionRequest,
  GetReportDefinitionResponseContent as Schemas_GetReportDefinitionResponseContent,
  ImportApplicationUsageRequest as Schemas_ImportApplicationUsageRequest,
  ImportApplicationUsageResponseContent as Schemas_ImportApplicationUsageResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListReportDefinitionsRequest as Schemas_ListReportDefinitionsRequest,
  ListReportDefinitionsResponseContent as Schemas_ListReportDefinitionsResponseContent,
  PutReportDefinitionRequest as Schemas_PutReportDefinitionRequest,
  PutReportDefinitionResponseContent as Schemas_PutReportDefinitionResponseContent,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  ThrottlingException as Schemas_ThrottlingException,
  UpdateReportDefinitionRequest as Schemas_UpdateReportDefinitionRequest,
  UpdateReportDefinitionResponseContent as Schemas_UpdateReportDefinitionResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const applicationCostProfilerService: AwsServiceDefinition = {
  service: "com.amazonaws.applicationcostprofiler#AWSApplicationCostProfiler",
  version: "2020-09-10",
  protocol: "restJson1",
  signingName: "application-cost-profiler",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://application-cost-profiler.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://application-cost-profiler.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://application-cost-profiler.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://application-cost-profiler.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://application-cost-profiler.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://application-cost-profiler.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://application-cost-profiler-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://application-cost-profiler-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://application-cost-profiler-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://application-cost-profiler-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://application-cost-profiler-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://application-cost-profiler-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://application-cost-profiler.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://application-cost-profiler.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://application-cost-profiler.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://application-cost-profiler.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://application-cost-profiler.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://application-cost-profiler.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://application-cost-profiler-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://application-cost-profiler-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://application-cost-profiler-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://application-cost-profiler-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://application-cost-profiler-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://application-cost-profiler-fips.{region}.api.amazonwebservices.eu",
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

const applicationCostProfilerErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const applicationCostProfilerErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const applicationCostProfilerErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const applicationCostProfilerErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const applicationCostProfilerErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const deleteReportDefinitionOperation = () =>
  ({
    name: "DeleteReportDefinition",
    method: "DELETE",
    path: "/reportDefinition/:reportId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteReportDefinitionRequest.mapFields(
        FxStruct_pick(["reportId"]),
      ),
    },
    input: Schemas_DeleteReportDefinitionRequest,
    output: Schemas_DeleteReportDefinitionResponseContent,
    errors: [
      applicationCostProfilerErrorAccessDeniedException,
      applicationCostProfilerErrorInternalServerException,
      applicationCostProfilerErrorThrottlingException,
      applicationCostProfilerErrorValidationException,
    ],
  }) as const;

const getReportDefinitionOperation = () =>
  ({
    name: "GetReportDefinition",
    method: "GET",
    path: "/reportDefinition/:reportId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetReportDefinitionRequest.mapFields(
        FxStruct_pick(["reportId"]),
      ),
    },
    input: Schemas_GetReportDefinitionRequest,
    output: Schemas_GetReportDefinitionResponseContent,
    errors: [
      applicationCostProfilerErrorAccessDeniedException,
      applicationCostProfilerErrorInternalServerException,
      applicationCostProfilerErrorThrottlingException,
      applicationCostProfilerErrorValidationException,
    ],
  }) as const;

const importApplicationUsageOperation = () =>
  ({
    name: "ImportApplicationUsage",
    method: "POST",
    path: "/importApplicationUsage",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ImportApplicationUsageRequest.mapFields(
        FxStruct_pick(["sourceS3Location"]),
      ),
    },
    input: Schemas_ImportApplicationUsageRequest,
    output: Schemas_ImportApplicationUsageResponseContent,
    errors: [
      applicationCostProfilerErrorAccessDeniedException,
      applicationCostProfilerErrorInternalServerException,
      applicationCostProfilerErrorThrottlingException,
      applicationCostProfilerErrorValidationException,
    ],
  }) as const;

const listReportDefinitionsOperation = () =>
  ({
    name: "ListReportDefinitions",
    method: "GET",
    path: "/reportDefinition",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListReportDefinitionsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListReportDefinitionsRequest,
    output: Schemas_ListReportDefinitionsResponseContent,
    errors: [
      applicationCostProfilerErrorAccessDeniedException,
      applicationCostProfilerErrorInternalServerException,
      applicationCostProfilerErrorThrottlingException,
      applicationCostProfilerErrorValidationException,
    ],
  }) as const;

const putReportDefinitionOperation = () =>
  ({
    name: "PutReportDefinition",
    method: "POST",
    path: "/reportDefinition",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutReportDefinitionRequest.mapFields(
        FxStruct_pick([
          "reportId",
          "format",
          "reportDescription",
          "reportFrequency",
          "destinationS3Location",
        ]),
      ),
    },
    input: Schemas_PutReportDefinitionRequest,
    output: Schemas_PutReportDefinitionResponseContent,
    errors: [
      applicationCostProfilerErrorAccessDeniedException,
      applicationCostProfilerErrorInternalServerException,
      applicationCostProfilerErrorServiceQuotaExceededException,
      applicationCostProfilerErrorThrottlingException,
      applicationCostProfilerErrorValidationException,
    ],
  }) as const;

const updateReportDefinitionOperation = () =>
  ({
    name: "UpdateReportDefinition",
    method: "PUT",
    path: "/reportDefinition/:reportId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateReportDefinitionRequest.mapFields(
        FxStruct_pick(["reportId"]),
      ),
      payload: Schemas_UpdateReportDefinitionRequest.mapFields(
        FxStruct_pick([
          "format",
          "reportDescription",
          "reportFrequency",
          "destinationS3Location",
        ]),
      ),
    },
    input: Schemas_UpdateReportDefinitionRequest,
    output: Schemas_UpdateReportDefinitionResponseContent,
    errors: [
      applicationCostProfilerErrorAccessDeniedException,
      applicationCostProfilerErrorInternalServerException,
      applicationCostProfilerErrorThrottlingException,
      applicationCostProfilerErrorValidationException,
    ],
  }) as const;

/** Deletes the specified report definition in AWS Application Cost Profiler. This stops the report from being generated. */
export const makeDeleteReportDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationCostProfilerService)(
      deleteReportDefinitionOperation(),
    ),
  );

/** Retrieves the definition of a report already configured in AWS Application Cost Profiler. */
export const makeGetReportDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationCostProfilerService)(
      getReportDefinitionOperation(),
    ),
  );

/** Ingests application usage data from Amazon Simple Storage Service (Amazon S3). */
export const makeImportApplicationUsage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationCostProfilerService)(
      importApplicationUsageOperation(),
    ),
  );

/** Retrieves a list of all reports and their configurations for your AWS account. This call returns one page. Use listReportDefinitionsPages to read subsequent pages. */
export const makeListReportDefinitions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationCostProfilerService)(
      listReportDefinitionsOperation(),
    ),
  );

/** Creates the report definition for a report in Application Cost Profiler. */
export const makePutReportDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationCostProfilerService)(
      putReportDefinitionOperation(),
    ),
  );

/** Updates existing report in AWS Application Cost Profiler. */
export const makeUpdateReportDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationCostProfilerService)(
      updateReportDefinitionOperation(),
    ),
  );

/** The makeApplicationCostProfilerClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeApplicationCostProfilerClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(applicationCostProfilerService);
    const bindOperationPages = aws.bindOperationPages(
      applicationCostProfilerService,
    );
    const listReportDefinitionsOperationDefinition =
      listReportDefinitionsOperation();
    return {
      /** Deletes the specified report definition in AWS Application Cost Profiler. This stops the report from being generated. */
      deleteReportDefinition: bindOperation(deleteReportDefinitionOperation()),
      /** Retrieves the definition of a report already configured in AWS Application Cost Profiler. */
      getReportDefinition: bindOperation(getReportDefinitionOperation()),
      /** Ingests application usage data from Amazon Simple Storage Service (Amazon S3). */
      importApplicationUsage: bindOperation(importApplicationUsageOperation()),
      /** Retrieves a list of all reports and their configurations for your AWS account. This call returns one page. Use listReportDefinitionsPages to read subsequent pages. */
      listReportDefinitions: bindOperation(
        listReportDefinitionsOperationDefinition,
      ),
      /** Creates the report definition for a report in Application Cost Profiler. */
      putReportDefinition: bindOperation(putReportDefinitionOperation()),
      /** Updates existing report in AWS Application Cost Profiler. */
      updateReportDefinition: bindOperation(updateReportDefinitionOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listReportDefinitionsPages: bindOperationPages(
        listReportDefinitionsOperationDefinition,
      ),
    };
  },
);
