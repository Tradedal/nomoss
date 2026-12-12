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
  DependencyException as Schemas_DependencyException,
  GetApplicationComponentDetailsRequest as Schemas_GetApplicationComponentDetailsRequest,
  GetApplicationComponentDetailsResponseContent as Schemas_GetApplicationComponentDetailsResponseContent,
  GetApplicationComponentStrategiesRequest as Schemas_GetApplicationComponentStrategiesRequest,
  GetApplicationComponentStrategiesResponseContent as Schemas_GetApplicationComponentStrategiesResponseContent,
  GetAssessmentRequest as Schemas_GetAssessmentRequest,
  GetAssessmentResponseContent as Schemas_GetAssessmentResponseContent,
  GetImportFileTaskRequest as Schemas_GetImportFileTaskRequest,
  GetImportFileTaskResponseContent as Schemas_GetImportFileTaskResponseContent,
  GetLatestAssessmentIdRequest as Schemas_GetLatestAssessmentIdRequest,
  GetLatestAssessmentIdResponseContent as Schemas_GetLatestAssessmentIdResponseContent,
  GetPortfolioPreferencesRequest as Schemas_GetPortfolioPreferencesRequest,
  GetPortfolioPreferencesResponseContent as Schemas_GetPortfolioPreferencesResponseContent,
  GetPortfolioSummaryRequest as Schemas_GetPortfolioSummaryRequest,
  GetPortfolioSummaryResponseContent as Schemas_GetPortfolioSummaryResponseContent,
  GetRecommendationReportDetailsRequest as Schemas_GetRecommendationReportDetailsRequest,
  GetRecommendationReportDetailsResponseContent as Schemas_GetRecommendationReportDetailsResponseContent,
  GetServerDetailsRequest as Schemas_GetServerDetailsRequest,
  GetServerDetailsResponseContent as Schemas_GetServerDetailsResponseContent,
  GetServerStrategiesRequest as Schemas_GetServerStrategiesRequest,
  GetServerStrategiesResponseContent as Schemas_GetServerStrategiesResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListAnalyzableServersRequest as Schemas_ListAnalyzableServersRequest,
  ListAnalyzableServersResponseContent as Schemas_ListAnalyzableServersResponseContent,
  ListApplicationComponentsRequest as Schemas_ListApplicationComponentsRequest,
  ListApplicationComponentsResponseContent as Schemas_ListApplicationComponentsResponseContent,
  ListCollectorsRequest as Schemas_ListCollectorsRequest,
  ListCollectorsResponseContent as Schemas_ListCollectorsResponseContent,
  ListImportFileTaskRequest as Schemas_ListImportFileTaskRequest,
  ListImportFileTaskResponseContent as Schemas_ListImportFileTaskResponseContent,
  ListServersRequest as Schemas_ListServersRequest,
  ListServersResponseContent as Schemas_ListServersResponseContent,
  PutPortfolioPreferencesRequest as Schemas_PutPortfolioPreferencesRequest,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceLinkedRoleLockClientException as Schemas_ServiceLinkedRoleLockClientException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartAssessmentRequest as Schemas_StartAssessmentRequest,
  StartAssessmentResponseContent as Schemas_StartAssessmentResponseContent,
  StartImportFileTaskRequest as Schemas_StartImportFileTaskRequest,
  StartImportFileTaskResponseContent as Schemas_StartImportFileTaskResponseContent,
  StartRecommendationReportGenerationRequest as Schemas_StartRecommendationReportGenerationRequest,
  StartRecommendationReportGenerationResponseContent as Schemas_StartRecommendationReportGenerationResponseContent,
  StopAssessmentRequest as Schemas_StopAssessmentRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UpdateApplicationComponentConfigRequest as Schemas_UpdateApplicationComponentConfigRequest,
  UpdateServerConfigRequest as Schemas_UpdateServerConfigRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const migrationHubStrategyService: AwsServiceDefinition = {
  service:
    "com.amazonaws.migrationhubstrategy#AWSMigrationHubStrategyRecommendation",
  version: "2020-02-19",
  protocol: "restJson1",
  signingName: "migrationhub-strategy",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://migrationhub-strategy.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://migrationhub-strategy.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://migrationhub-strategy.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://migrationhub-strategy.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://migrationhub-strategy.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://migrationhub-strategy.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://migrationhub-strategy-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://migrationhub-strategy-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://migrationhub-strategy-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://migrationhub-strategy-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://migrationhub-strategy-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://migrationhub-strategy-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://migrationhub-strategy.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://migrationhub-strategy.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://migrationhub-strategy.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://migrationhub-strategy.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://migrationhub-strategy.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://migrationhub-strategy.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://migrationhub-strategy-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://migrationhub-strategy-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://migrationhub-strategy-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://migrationhub-strategy-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://migrationhub-strategy-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://migrationhub-strategy-fips.{region}.api.amazonwebservices.eu",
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

const migrationHubStrategyErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const migrationHubStrategyErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const migrationHubStrategyErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const migrationHubStrategyErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const migrationHubStrategyErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const migrationHubStrategyErrorDependencyException = {
  name: "DependencyException",
  retryable: null,
  schema: Schemas_DependencyException,
};

const migrationHubStrategyErrorServiceLinkedRoleLockClientException = {
  name: "ServiceLinkedRoleLockClientException",
  retryable: null,
  schema: Schemas_ServiceLinkedRoleLockClientException,
};

const migrationHubStrategyErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const migrationHubStrategyErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const getApplicationComponentDetailsOperation = () =>
  ({
    name: "GetApplicationComponentDetails",
    method: "GET",
    path: "/get-applicationcomponent-details/:applicationComponentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetApplicationComponentDetailsRequest.mapFields(
        FxStruct_pick(["applicationComponentId"]),
      ),
    },
    input: Schemas_GetApplicationComponentDetailsRequest,
    output: Schemas_GetApplicationComponentDetailsResponseContent,
    errors: [
      migrationHubStrategyErrorInternalServerException,
      migrationHubStrategyErrorResourceNotFoundException,
      migrationHubStrategyErrorThrottlingException,
    ],
  }) as const;

const getApplicationComponentStrategiesOperation = () =>
  ({
    name: "GetApplicationComponentStrategies",
    method: "GET",
    path: "/get-applicationcomponent-strategies/:applicationComponentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetApplicationComponentStrategiesRequest.mapFields(
        FxStruct_pick(["applicationComponentId"]),
      ),
    },
    input: Schemas_GetApplicationComponentStrategiesRequest,
    output: Schemas_GetApplicationComponentStrategiesResponseContent,
    errors: [
      migrationHubStrategyErrorInternalServerException,
      migrationHubStrategyErrorResourceNotFoundException,
      migrationHubStrategyErrorThrottlingException,
    ],
  }) as const;

const getAssessmentOperation = () =>
  ({
    name: "GetAssessment",
    method: "GET",
    path: "/get-assessment/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAssessmentRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_GetAssessmentRequest,
    output: Schemas_GetAssessmentResponseContent,
    errors: [
      migrationHubStrategyErrorAccessDeniedException,
      migrationHubStrategyErrorInternalServerException,
      migrationHubStrategyErrorResourceNotFoundException,
      migrationHubStrategyErrorThrottlingException,
    ],
  }) as const;

const getImportFileTaskOperation = () =>
  ({
    name: "GetImportFileTask",
    method: "GET",
    path: "/get-import-file-task/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetImportFileTaskRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_GetImportFileTaskRequest,
    output: Schemas_GetImportFileTaskResponseContent,
    errors: [
      migrationHubStrategyErrorAccessDeniedException,
      migrationHubStrategyErrorInternalServerException,
      migrationHubStrategyErrorResourceNotFoundException,
      migrationHubStrategyErrorThrottlingException,
      migrationHubStrategyErrorValidationException,
    ],
  }) as const;

const getLatestAssessmentIdOperation = () =>
  ({
    name: "GetLatestAssessmentId",
    method: "GET",
    path: "/get-latest-assessment-id",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetLatestAssessmentIdRequest,
    output: Schemas_GetLatestAssessmentIdResponseContent,
    errors: [
      migrationHubStrategyErrorAccessDeniedException,
      migrationHubStrategyErrorDependencyException,
      migrationHubStrategyErrorInternalServerException,
      migrationHubStrategyErrorValidationException,
    ],
  }) as const;

const getPortfolioPreferencesOperation = () =>
  ({
    name: "GetPortfolioPreferences",
    method: "GET",
    path: "/get-portfolio-preferences",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetPortfolioPreferencesRequest,
    output: Schemas_GetPortfolioPreferencesResponseContent,
    errors: [
      migrationHubStrategyErrorAccessDeniedException,
      migrationHubStrategyErrorInternalServerException,
      migrationHubStrategyErrorResourceNotFoundException,
      migrationHubStrategyErrorThrottlingException,
    ],
  }) as const;

const getPortfolioSummaryOperation = () =>
  ({
    name: "GetPortfolioSummary",
    method: "GET",
    path: "/get-portfolio-summary",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetPortfolioSummaryRequest,
    output: Schemas_GetPortfolioSummaryResponseContent,
    errors: [
      migrationHubStrategyErrorAccessDeniedException,
      migrationHubStrategyErrorInternalServerException,
      migrationHubStrategyErrorThrottlingException,
    ],
  }) as const;

const getRecommendationReportDetailsOperation = () =>
  ({
    name: "GetRecommendationReportDetails",
    method: "GET",
    path: "/get-recommendation-report-details/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRecommendationReportDetailsRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
    },
    input: Schemas_GetRecommendationReportDetailsRequest,
    output: Schemas_GetRecommendationReportDetailsResponseContent,
    errors: [
      migrationHubStrategyErrorAccessDeniedException,
      migrationHubStrategyErrorInternalServerException,
      migrationHubStrategyErrorResourceNotFoundException,
      migrationHubStrategyErrorThrottlingException,
      migrationHubStrategyErrorValidationException,
    ],
  }) as const;

const getServerDetailsOperation = () =>
  ({
    name: "GetServerDetails",
    method: "GET",
    path: "/get-server-details/:serverId",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetServerDetailsRequest.mapFields(
        FxStruct_pick(["serverId"]),
      ),
      query: Schemas_GetServerDetailsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_GetServerDetailsRequest,
    output: Schemas_GetServerDetailsResponseContent,
    errors: [
      migrationHubStrategyErrorAccessDeniedException,
      migrationHubStrategyErrorInternalServerException,
      migrationHubStrategyErrorResourceNotFoundException,
      migrationHubStrategyErrorThrottlingException,
      migrationHubStrategyErrorValidationException,
    ],
  }) as const;

const getServerStrategiesOperation = () =>
  ({
    name: "GetServerStrategies",
    method: "GET",
    path: "/get-server-strategies/:serverId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetServerStrategiesRequest.mapFields(
        FxStruct_pick(["serverId"]),
      ),
    },
    input: Schemas_GetServerStrategiesRequest,
    output: Schemas_GetServerStrategiesResponseContent,
    errors: [
      migrationHubStrategyErrorAccessDeniedException,
      migrationHubStrategyErrorInternalServerException,
      migrationHubStrategyErrorResourceNotFoundException,
      migrationHubStrategyErrorThrottlingException,
      migrationHubStrategyErrorValidationException,
    ],
  }) as const;

const listAnalyzableServersOperation = () =>
  ({
    name: "ListAnalyzableServers",
    method: "POST",
    path: "/list-analyzable-servers",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListAnalyzableServersRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "sort"]),
      ),
    },
    input: Schemas_ListAnalyzableServersRequest,
    output: Schemas_ListAnalyzableServersResponseContent,
    errors: [
      migrationHubStrategyErrorAccessDeniedException,
      migrationHubStrategyErrorInternalServerException,
      migrationHubStrategyErrorThrottlingException,
      migrationHubStrategyErrorValidationException,
    ],
  }) as const;

const listApplicationComponentsOperation = () =>
  ({
    name: "ListApplicationComponents",
    method: "POST",
    path: "/list-applicationcomponents",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListApplicationComponentsRequest.mapFields(
        FxStruct_pick([
          "groupIdFilter",
          "filterValue",
          "applicationComponentCriteria",
          "nextToken",
          "maxResults",
          "sort",
        ]),
      ),
    },
    input: Schemas_ListApplicationComponentsRequest,
    output: Schemas_ListApplicationComponentsResponseContent,
    errors: [
      migrationHubStrategyErrorAccessDeniedException,
      migrationHubStrategyErrorInternalServerException,
      migrationHubStrategyErrorServiceLinkedRoleLockClientException,
      migrationHubStrategyErrorValidationException,
    ],
  }) as const;

const listCollectorsOperation = () =>
  ({
    name: "ListCollectors",
    method: "GET",
    path: "/list-collectors",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListCollectorsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListCollectorsRequest,
    output: Schemas_ListCollectorsResponseContent,
    errors: [
      migrationHubStrategyErrorAccessDeniedException,
      migrationHubStrategyErrorInternalServerException,
      migrationHubStrategyErrorThrottlingException,
      migrationHubStrategyErrorValidationException,
    ],
  }) as const;

const listImportFileTaskOperation = () =>
  ({
    name: "ListImportFileTask",
    method: "GET",
    path: "/list-import-file-task",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListImportFileTaskRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListImportFileTaskRequest,
    output: Schemas_ListImportFileTaskResponseContent,
    errors: [
      migrationHubStrategyErrorAccessDeniedException,
      migrationHubStrategyErrorInternalServerException,
      migrationHubStrategyErrorThrottlingException,
      migrationHubStrategyErrorValidationException,
    ],
  }) as const;

const listServersOperation = () =>
  ({
    name: "ListServers",
    method: "POST",
    path: "/list-servers",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListServersRequest.mapFields(
        FxStruct_pick([
          "serverCriteria",
          "groupIdFilter",
          "filterValue",
          "nextToken",
          "maxResults",
          "sort",
        ]),
      ),
    },
    input: Schemas_ListServersRequest,
    output: Schemas_ListServersResponseContent,
    errors: [
      migrationHubStrategyErrorAccessDeniedException,
      migrationHubStrategyErrorInternalServerException,
      migrationHubStrategyErrorThrottlingException,
      migrationHubStrategyErrorValidationException,
    ],
  }) as const;

const putPortfolioPreferencesOperation = () =>
  ({
    name: "PutPortfolioPreferences",
    method: "POST",
    path: "/put-portfolio-preferences",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutPortfolioPreferencesRequest.mapFields(
        FxStruct_pick([
          "prioritizeBusinessGoals",
          "applicationMode",
          "applicationPreferences",
          "databasePreferences",
        ]),
      ),
    },
    input: Schemas_PutPortfolioPreferencesRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      migrationHubStrategyErrorAccessDeniedException,
      migrationHubStrategyErrorConflictException,
      migrationHubStrategyErrorInternalServerException,
      migrationHubStrategyErrorThrottlingException,
      migrationHubStrategyErrorValidationException,
    ],
  }) as const;

const startAssessmentOperation = () =>
  ({
    name: "StartAssessment",
    method: "POST",
    path: "/start-assessment",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartAssessmentRequest.mapFields(
        FxStruct_pick([
          "s3bucketForReportData",
          "assessmentTargets",
          "s3bucketForAnalysisData",
          "assessmentDataSourceType",
        ]),
      ),
    },
    input: Schemas_StartAssessmentRequest,
    output: Schemas_StartAssessmentResponseContent,
    errors: [
      migrationHubStrategyErrorAccessDeniedException,
      migrationHubStrategyErrorInternalServerException,
      migrationHubStrategyErrorServiceQuotaExceededException,
      migrationHubStrategyErrorThrottlingException,
    ],
  }) as const;

const startImportFileTaskOperation = () =>
  ({
    name: "StartImportFileTask",
    method: "POST",
    path: "/start-import-file-task",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartImportFileTaskRequest.mapFields(
        FxStruct_pick([
          "s3bucketForReportData",
          "s3key",
          "S3Bucket",
          "groupId",
          "name",
          "dataSourceType",
        ]),
      ),
    },
    input: Schemas_StartImportFileTaskRequest,
    output: Schemas_StartImportFileTaskResponseContent,
    errors: [
      migrationHubStrategyErrorAccessDeniedException,
      migrationHubStrategyErrorInternalServerException,
      migrationHubStrategyErrorServiceQuotaExceededException,
      migrationHubStrategyErrorThrottlingException,
      migrationHubStrategyErrorValidationException,
    ],
  }) as const;

const startRecommendationReportGenerationOperation = () =>
  ({
    name: "StartRecommendationReportGeneration",
    method: "POST",
    path: "/start-recommendation-report-generation",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartRecommendationReportGenerationRequest.mapFields(
        FxStruct_pick(["groupIdFilter", "outputFormat"]),
      ),
    },
    input: Schemas_StartRecommendationReportGenerationRequest,
    output: Schemas_StartRecommendationReportGenerationResponseContent,
    errors: [
      migrationHubStrategyErrorAccessDeniedException,
      migrationHubStrategyErrorConflictException,
      migrationHubStrategyErrorInternalServerException,
      migrationHubStrategyErrorThrottlingException,
      migrationHubStrategyErrorValidationException,
    ],
  }) as const;

const stopAssessmentOperation = () =>
  ({
    name: "StopAssessment",
    method: "POST",
    path: "/stop-assessment",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StopAssessmentRequest.mapFields(
        FxStruct_pick(["assessmentId"]),
      ),
    },
    input: Schemas_StopAssessmentRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      migrationHubStrategyErrorAccessDeniedException,
      migrationHubStrategyErrorInternalServerException,
      migrationHubStrategyErrorThrottlingException,
      migrationHubStrategyErrorValidationException,
    ],
  }) as const;

const updateApplicationComponentConfigOperation = () =>
  ({
    name: "UpdateApplicationComponentConfig",
    method: "POST",
    path: "/update-applicationcomponent-config/",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateApplicationComponentConfigRequest.mapFields(
        FxStruct_pick([
          "secretsManagerKey",
          "appType",
          "applicationComponentId",
          "configureOnly",
          "sourceCodeList",
          "strategyOption",
          "inclusionStatus",
        ]),
      ),
    },
    input: Schemas_UpdateApplicationComponentConfigRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      migrationHubStrategyErrorInternalServerException,
      migrationHubStrategyErrorResourceNotFoundException,
      migrationHubStrategyErrorThrottlingException,
      migrationHubStrategyErrorValidationException,
    ],
  }) as const;

const updateServerConfigOperation = () =>
  ({
    name: "UpdateServerConfig",
    method: "POST",
    path: "/update-server-config/",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateServerConfigRequest.mapFields(
        FxStruct_pick(["serverId", "strategyOption"]),
      ),
    },
    input: Schemas_UpdateServerConfigRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      migrationHubStrategyErrorInternalServerException,
      migrationHubStrategyErrorResourceNotFoundException,
      migrationHubStrategyErrorThrottlingException,
      migrationHubStrategyErrorValidationException,
    ],
  }) as const;

/** Retrieves details about an application component. */
export const makeGetApplicationComponentDetails = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubStrategyService)(
      getApplicationComponentDetailsOperation(),
    ),
  );

/** Retrieves a list of all the recommended strategies and tools for an application component running on a server. */
export const makeGetApplicationComponentStrategies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubStrategyService)(
      getApplicationComponentStrategiesOperation(),
    ),
  );

/** Retrieves the status of an on-going assessment. */
export const makeGetAssessment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubStrategyService)(getAssessmentOperation()),
  );

/** Retrieves the details about a specific import task. */
export const makeGetImportFileTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubStrategyService)(
      getImportFileTaskOperation(),
    ),
  );

/** Retrieve the latest ID of a specific assessment task. */
export const makeGetLatestAssessmentId = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubStrategyService)(
      getLatestAssessmentIdOperation(),
    ),
  );

/** Retrieves your migration and modernization preferences. */
export const makeGetPortfolioPreferences = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubStrategyService)(
      getPortfolioPreferencesOperation(),
    ),
  );

/** Retrieves overall summary including the number of servers to rehost and the overall number of anti-patterns. */
export const makeGetPortfolioSummary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubStrategyService)(
      getPortfolioSummaryOperation(),
    ),
  );

/** Retrieves detailed information about the specified recommendation report. */
export const makeGetRecommendationReportDetails = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubStrategyService)(
      getRecommendationReportDetailsOperation(),
    ),
  );

/** Retrieves detailed information about a specified server. This call returns one page. Use getServerDetailsPages to read subsequent pages. */
export const makeGetServerDetails = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubStrategyService)(getServerDetailsOperation()),
  );

/** Retrieves recommended strategies and tools for the specified server. */
export const makeGetServerStrategies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubStrategyService)(
      getServerStrategiesOperation(),
    ),
  );

/** Retrieves a list of all the servers fetched from customer vCenter using Strategy Recommendation Collector. This call returns one page. Use listAnalyzableServersPages to read subsequent pages. */
export const makeListAnalyzableServers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubStrategyService)(
      listAnalyzableServersOperation(),
    ),
  );

/** Retrieves a list of all the application components (processes). This call returns one page. Use listApplicationComponentsPages to read subsequent pages. */
export const makeListApplicationComponents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubStrategyService)(
      listApplicationComponentsOperation(),
    ),
  );

/** Retrieves a list of all the installed collectors. This call returns one page. Use listCollectorsPages to read subsequent pages. */
export const makeListCollectors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubStrategyService)(listCollectorsOperation()),
  );

/** Retrieves a list of all the imports performed. This call returns one page. Use listImportFileTaskPages to read subsequent pages. */
export const makeListImportFileTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubStrategyService)(
      listImportFileTaskOperation(),
    ),
  );

/** Returns a list of all the servers. This call returns one page. Use listServersPages to read subsequent pages. */
export const makeListServers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubStrategyService)(listServersOperation()),
  );

/** Saves the specified migration and modernization preferences. Success means AWS accepted the request. */
export const makePutPortfolioPreferences = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubStrategyService)(
      putPortfolioPreferencesOperation(),
    ),
  );

/** Starts the assessment of an on-premises environment. */
export const makeStartAssessment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubStrategyService)(startAssessmentOperation()),
  );

/** Starts a file import. */
export const makeStartImportFileTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubStrategyService)(
      startImportFileTaskOperation(),
    ),
  );

/** Starts generating a recommendation report. */
export const makeStartRecommendationReportGeneration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubStrategyService)(
      startRecommendationReportGenerationOperation(),
    ),
  );

/** Stops the assessment of an on-premises environment. Success means AWS accepted the request. */
export const makeStopAssessment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubStrategyService)(stopAssessmentOperation()),
  );

/** Updates the configuration of an application component. Success means AWS accepted the request. */
export const makeUpdateApplicationComponentConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubStrategyService)(
      updateApplicationComponentConfigOperation(),
    ),
  );

/** Updates the configuration of the specified server. Success means AWS accepted the request. */
export const makeUpdateServerConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubStrategyService)(
      updateServerConfigOperation(),
    ),
  );

/** The makeMigrationHubStrategyClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMigrationHubStrategyClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(migrationHubStrategyService);
    const bindOperationPages = aws.bindOperationPages(
      migrationHubStrategyService,
    );
    const getServerDetailsOperationDefinition = getServerDetailsOperation();
    const listAnalyzableServersOperationDefinition =
      listAnalyzableServersOperation();
    const listApplicationComponentsOperationDefinition =
      listApplicationComponentsOperation();
    const listCollectorsOperationDefinition = listCollectorsOperation();
    const listImportFileTaskOperationDefinition = listImportFileTaskOperation();
    const listServersOperationDefinition = listServersOperation();
    return {
      /** Retrieves details about an application component. */
      getApplicationComponentDetails: bindOperation(
        getApplicationComponentDetailsOperation(),
      ),
      /** Retrieves a list of all the recommended strategies and tools for an application component running on a server. */
      getApplicationComponentStrategies: bindOperation(
        getApplicationComponentStrategiesOperation(),
      ),
      /** Retrieves the status of an on-going assessment. */
      getAssessment: bindOperation(getAssessmentOperation()),
      /** Retrieves the details about a specific import task. */
      getImportFileTask: bindOperation(getImportFileTaskOperation()),
      /** Retrieve the latest ID of a specific assessment task. */
      getLatestAssessmentId: bindOperation(getLatestAssessmentIdOperation()),
      /** Retrieves your migration and modernization preferences. */
      getPortfolioPreferences: bindOperation(
        getPortfolioPreferencesOperation(),
      ),
      /** Retrieves overall summary including the number of servers to rehost and the overall number of anti-patterns. */
      getPortfolioSummary: bindOperation(getPortfolioSummaryOperation()),
      /** Retrieves detailed information about the specified recommendation report. */
      getRecommendationReportDetails: bindOperation(
        getRecommendationReportDetailsOperation(),
      ),
      /** Retrieves detailed information about a specified server. This call returns one page. Use getServerDetailsPages to read subsequent pages. */
      getServerDetails: bindOperation(getServerDetailsOperationDefinition),
      /** Retrieves recommended strategies and tools for the specified server. */
      getServerStrategies: bindOperation(getServerStrategiesOperation()),
      /** Retrieves a list of all the servers fetched from customer vCenter using Strategy Recommendation Collector. This call returns one page. Use listAnalyzableServersPages to read subsequent pages. */
      listAnalyzableServers: bindOperation(
        listAnalyzableServersOperationDefinition,
      ),
      /** Retrieves a list of all the application components (processes). This call returns one page. Use listApplicationComponentsPages to read subsequent pages. */
      listApplicationComponents: bindOperation(
        listApplicationComponentsOperationDefinition,
      ),
      /** Retrieves a list of all the installed collectors. This call returns one page. Use listCollectorsPages to read subsequent pages. */
      listCollectors: bindOperation(listCollectorsOperationDefinition),
      /** Retrieves a list of all the imports performed. This call returns one page. Use listImportFileTaskPages to read subsequent pages. */
      listImportFileTask: bindOperation(listImportFileTaskOperationDefinition),
      /** Returns a list of all the servers. This call returns one page. Use listServersPages to read subsequent pages. */
      listServers: bindOperation(listServersOperationDefinition),
      /** Saves the specified migration and modernization preferences. Success means AWS accepted the request. */
      putPortfolioPreferences: bindOperation(
        putPortfolioPreferencesOperation(),
      ),
      /** Starts the assessment of an on-premises environment. */
      startAssessment: bindOperation(startAssessmentOperation()),
      /** Starts a file import. */
      startImportFileTask: bindOperation(startImportFileTaskOperation()),
      /** Starts generating a recommendation report. */
      startRecommendationReportGeneration: bindOperation(
        startRecommendationReportGenerationOperation(),
      ),
      /** Stops the assessment of an on-premises environment. Success means AWS accepted the request. */
      stopAssessment: bindOperation(stopAssessmentOperation()),
      /** Updates the configuration of an application component. Success means AWS accepted the request. */
      updateApplicationComponentConfig: bindOperation(
        updateApplicationComponentConfigOperation(),
      ),
      /** Updates the configuration of the specified server. Success means AWS accepted the request. */
      updateServerConfig: bindOperation(updateServerConfigOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getServerDetailsPages: bindOperationPages(
        getServerDetailsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAnalyzableServersPages: bindOperationPages(
        listAnalyzableServersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listApplicationComponentsPages: bindOperationPages(
        listApplicationComponentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCollectorsPages: bindOperationPages(
        listCollectorsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listImportFileTaskPages: bindOperationPages(
        listImportFileTaskOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServersPages: bindOperationPages(listServersOperationDefinition),
    };
  },
);
