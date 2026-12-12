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
  BatchDeleteInstrumentationConfigurationsRequest as Schemas_BatchDeleteInstrumentationConfigurationsRequest,
  BatchDeleteInstrumentationConfigurationsResponseContent as Schemas_BatchDeleteInstrumentationConfigurationsResponseContent,
  BatchGetServiceLevelObjectiveBudgetReportInput as Schemas_BatchGetServiceLevelObjectiveBudgetReportInput,
  BatchGetServiceLevelObjectiveBudgetReportResponseContent as Schemas_BatchGetServiceLevelObjectiveBudgetReportResponseContent,
  BatchUpdateExclusionWindowsInput as Schemas_BatchUpdateExclusionWindowsInput,
  BatchUpdateExclusionWindowsResponseContent as Schemas_BatchUpdateExclusionWindowsResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateInstrumentationConfigurationRequest as Schemas_CreateInstrumentationConfigurationRequest,
  CreateInstrumentationConfigurationResponseContent as Schemas_CreateInstrumentationConfigurationResponseContent,
  CreateServiceLevelObjectiveInput as Schemas_CreateServiceLevelObjectiveInput,
  CreateServiceLevelObjectiveResponseContent as Schemas_CreateServiceLevelObjectiveResponseContent,
  DeleteInstrumentationConfigurationRequest as Schemas_DeleteInstrumentationConfigurationRequest,
  DeleteInstrumentationConfigurationResponseContent as Schemas_DeleteInstrumentationConfigurationResponseContent,
  DeleteServiceLevelObjectiveInput as Schemas_DeleteServiceLevelObjectiveInput,
  GetInstrumentationConfigurationRequest as Schemas_GetInstrumentationConfigurationRequest,
  GetInstrumentationConfigurationResponseContent as Schemas_GetInstrumentationConfigurationResponseContent,
  GetInstrumentationConfigurationStatusRequest as Schemas_GetInstrumentationConfigurationStatusRequest,
  GetInstrumentationConfigurationStatusResponseContent as Schemas_GetInstrumentationConfigurationStatusResponseContent,
  GetServiceInput as Schemas_GetServiceInput,
  GetServiceLevelObjectiveInput as Schemas_GetServiceLevelObjectiveInput,
  GetServiceLevelObjectiveResponseContent as Schemas_GetServiceLevelObjectiveResponseContent,
  GetServiceResponseContent as Schemas_GetServiceResponseContent,
  ListAuditFindingsInput as Schemas_ListAuditFindingsInput,
  ListAuditFindingsResponseContent as Schemas_ListAuditFindingsResponseContent,
  ListEntityEventsInput as Schemas_ListEntityEventsInput,
  ListEntityEventsResponseContent as Schemas_ListEntityEventsResponseContent,
  ListGroupingAttributeDefinitionsInput as Schemas_ListGroupingAttributeDefinitionsInput,
  ListGroupingAttributeDefinitionsResponseContent as Schemas_ListGroupingAttributeDefinitionsResponseContent,
  ListInstrumentationConfigurationsRequest as Schemas_ListInstrumentationConfigurationsRequest,
  ListInstrumentationConfigurationsResponseContent as Schemas_ListInstrumentationConfigurationsResponseContent,
  ListServiceDependenciesInput as Schemas_ListServiceDependenciesInput,
  ListServiceDependenciesResponseContent as Schemas_ListServiceDependenciesResponseContent,
  ListServiceDependentsInput as Schemas_ListServiceDependentsInput,
  ListServiceDependentsResponseContent as Schemas_ListServiceDependentsResponseContent,
  ListServiceLevelObjectiveExclusionWindowsInput as Schemas_ListServiceLevelObjectiveExclusionWindowsInput,
  ListServiceLevelObjectiveExclusionWindowsResponseContent as Schemas_ListServiceLevelObjectiveExclusionWindowsResponseContent,
  ListServiceLevelObjectivesInput as Schemas_ListServiceLevelObjectivesInput,
  ListServiceLevelObjectivesResponseContent as Schemas_ListServiceLevelObjectivesResponseContent,
  ListServiceOperationsInput as Schemas_ListServiceOperationsInput,
  ListServiceOperationsResponseContent as Schemas_ListServiceOperationsResponseContent,
  ListServiceStatesInput as Schemas_ListServiceStatesInput,
  ListServiceStatesResponseContent as Schemas_ListServiceStatesResponseContent,
  ListServicesInput as Schemas_ListServicesInput,
  ListServicesResponseContent as Schemas_ListServicesResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  PutGroupingConfigurationInput as Schemas_PutGroupingConfigurationInput,
  PutGroupingConfigurationResponseContent as Schemas_PutGroupingConfigurationResponseContent,
  ReportInstrumentationConfigurationStatusRequest as Schemas_ReportInstrumentationConfigurationStatusRequest,
  ReportInstrumentationConfigurationStatusResponseContent as Schemas_ReportInstrumentationConfigurationStatusResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartDiscoveryInput as Schemas_StartDiscoveryInput,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  Unit as Schemas_Unit,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateServiceLevelObjectiveInput as Schemas_UpdateServiceLevelObjectiveInput,
  UpdateServiceLevelObjectiveResponseContent as Schemas_UpdateServiceLevelObjectiveResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const applicationSignalsService: AwsServiceDefinition = {
  service: "com.amazonaws.applicationsignals#ApplicationSignals",
  version: "2024-04-15",
  protocol: "restJson1",
  signingName: "application-signals",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://application-signals.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://application-signals.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://application-signals.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://application-signals.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://application-signals.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://application-signals.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://application-signals-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://application-signals-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://application-signals-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://application-signals-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://application-signals-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://application-signals-fips.{region}.api.amazonwebservices.eu",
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

const applicationSignalsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const applicationSignalsErrorValidationException = {
  name: "ValidationException",
  code: "ValidationError",
  retryable: null,
  schema: Schemas_ValidationException,
};

const applicationSignalsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const applicationSignalsErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const applicationSignalsErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const applicationSignalsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  code: "AccessDenied",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const batchDeleteInstrumentationConfigurationsOperation = () =>
  ({
    name: "BatchDeleteInstrumentationConfigurations",
    method: "POST",
    path: "/batch-delete-instrumentation-configurations",
    rest: {
      status: 200,
    },
    requestFields: {
      payload:
        Schemas_BatchDeleteInstrumentationConfigurationsRequest.mapFields(
          FxStruct_pick(["DeletionTarget"]),
        ),
    },
    input: Schemas_BatchDeleteInstrumentationConfigurationsRequest,
    output: Schemas_BatchDeleteInstrumentationConfigurationsResponseContent,
    errors: [
      applicationSignalsErrorThrottlingException,
      applicationSignalsErrorValidationException,
    ],
  }) as const;

const batchGetServiceLevelObjectiveBudgetReportOperation = () =>
  ({
    name: "BatchGetServiceLevelObjectiveBudgetReport",
    method: "POST",
    path: "/budget-report",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchGetServiceLevelObjectiveBudgetReportInput.mapFields(
        FxStruct_pick(["SloIds", "Timestamp"]),
      ),
    },
    input: Schemas_BatchGetServiceLevelObjectiveBudgetReportInput,
    output: Schemas_BatchGetServiceLevelObjectiveBudgetReportResponseContent,
    errors: [
      applicationSignalsErrorThrottlingException,
      applicationSignalsErrorValidationException,
    ],
  }) as const;

const batchUpdateExclusionWindowsOperation = () =>
  ({
    name: "BatchUpdateExclusionWindows",
    method: "PATCH",
    path: "/exclusion-windows",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchUpdateExclusionWindowsInput.mapFields(
        FxStruct_pick([
          "AddExclusionWindows",
          "SloIds",
          "RemoveExclusionWindows",
        ]),
      ),
    },
    input: Schemas_BatchUpdateExclusionWindowsInput,
    output: Schemas_BatchUpdateExclusionWindowsResponseContent,
    errors: [
      applicationSignalsErrorResourceNotFoundException,
      applicationSignalsErrorThrottlingException,
      applicationSignalsErrorValidationException,
    ],
  }) as const;

const createInstrumentationConfigurationOperation = () =>
  ({
    name: "CreateInstrumentationConfiguration",
    method: "POST",
    path: "/create-instrumentation-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateInstrumentationConfigurationRequest.mapFields(
        FxStruct_pick([
          "Description",
          "SignalType",
          "AttributeFilters",
          "InstrumentationType",
          "CaptureConfiguration",
          "Service",
          "Environment",
          "ExpiresAt",
          "Tags",
          "Location",
        ]),
      ),
    },
    input: Schemas_CreateInstrumentationConfigurationRequest,
    output: Schemas_CreateInstrumentationConfigurationResponseContent,
    errors: [
      applicationSignalsErrorConflictException,
      applicationSignalsErrorServiceQuotaExceededException,
      applicationSignalsErrorThrottlingException,
      applicationSignalsErrorValidationException,
    ],
  }) as const;

const createServiceLevelObjectiveOperation = () =>
  ({
    name: "CreateServiceLevelObjective",
    method: "POST",
    path: "/slo",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateServiceLevelObjectiveInput.mapFields(
        FxStruct_pick([
          "RequestBasedSliConfig",
          "BurnRateConfigurations",
          "CreateRecommendedSlo",
          "Goal",
          "Description",
          "SliConfig",
          "AutoInvestigationEnabled",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateServiceLevelObjectiveInput,
    output: Schemas_CreateServiceLevelObjectiveResponseContent,
    errors: [
      applicationSignalsErrorAccessDeniedException,
      applicationSignalsErrorConflictException,
      applicationSignalsErrorServiceQuotaExceededException,
      applicationSignalsErrorThrottlingException,
      applicationSignalsErrorValidationException,
    ],
  }) as const;

const deleteGroupingConfigurationOperation = () =>
  ({
    name: "DeleteGroupingConfiguration",
    method: "DELETE",
    path: "/grouping-configuration",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_Unit,
    output: HttpApiSchema_Empty(200),
    errors: [
      applicationSignalsErrorAccessDeniedException,
      applicationSignalsErrorThrottlingException,
      applicationSignalsErrorValidationException,
    ],
  }) as const;

const deleteInstrumentationConfigurationOperation = () =>
  ({
    name: "DeleteInstrumentationConfiguration",
    method: "POST",
    path: "/delete-instrumentation-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteInstrumentationConfigurationRequest.mapFields(
        FxStruct_pick([
          "SignalType",
          "InstrumentationType",
          "Service",
          "Environment",
          "LocationIdentifier",
        ]),
      ),
    },
    input: Schemas_DeleteInstrumentationConfigurationRequest,
    output: Schemas_DeleteInstrumentationConfigurationResponseContent,
    errors: [
      applicationSignalsErrorResourceNotFoundException,
      applicationSignalsErrorThrottlingException,
      applicationSignalsErrorValidationException,
    ],
  }) as const;

const deleteServiceLevelObjectiveOperation = () =>
  ({
    name: "DeleteServiceLevelObjective",
    method: "DELETE",
    path: "/slo/:Id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteServiceLevelObjectiveInput.mapFields(
        FxStruct_pick(["Id"]),
      ),
    },
    input: Schemas_DeleteServiceLevelObjectiveInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      applicationSignalsErrorResourceNotFoundException,
      applicationSignalsErrorThrottlingException,
      applicationSignalsErrorValidationException,
    ],
  }) as const;

const getInstrumentationConfigurationOperation = () =>
  ({
    name: "GetInstrumentationConfiguration",
    method: "POST",
    path: "/get-instrumentation-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetInstrumentationConfigurationRequest.mapFields(
        FxStruct_pick([
          "SignalType",
          "InstrumentationType",
          "Service",
          "Environment",
          "LocationIdentifier",
        ]),
      ),
    },
    input: Schemas_GetInstrumentationConfigurationRequest,
    output: Schemas_GetInstrumentationConfigurationResponseContent,
    errors: [
      applicationSignalsErrorResourceNotFoundException,
      applicationSignalsErrorThrottlingException,
      applicationSignalsErrorValidationException,
    ],
  }) as const;

const getInstrumentationConfigurationStatusOperation = () =>
  ({
    name: "GetInstrumentationConfigurationStatus",
    method: "POST",
    path: "/get-instrumentation-configuration-status",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetInstrumentationConfigurationStatusRequest.mapFields(
        FxStruct_pick([
          "Status",
          "EndTime",
          "NextToken",
          "SignalType",
          "InstrumentationType",
          "MaxResults",
          "StartTime",
          "Service",
          "Environment",
          "LocationIdentifier",
        ]),
      ),
    },
    input: Schemas_GetInstrumentationConfigurationStatusRequest,
    output: Schemas_GetInstrumentationConfigurationStatusResponseContent,
    errors: [
      applicationSignalsErrorResourceNotFoundException,
      applicationSignalsErrorThrottlingException,
      applicationSignalsErrorValidationException,
    ],
  }) as const;

const getServiceOperation = () =>
  ({
    name: "GetService",
    method: "POST",
    path: "/service",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetServiceInput.mapFields(
        FxStruct_pick(["EndTime", "StartTime"]),
      ),
      payload: Schemas_GetServiceInput.mapFields(
        FxStruct_pick(["KeyAttributes"]),
      ),
    },
    input: Schemas_GetServiceInput,
    output: Schemas_GetServiceResponseContent,
    errors: [
      applicationSignalsErrorThrottlingException,
      applicationSignalsErrorValidationException,
    ],
  }) as const;

const getServiceLevelObjectiveOperation = () =>
  ({
    name: "GetServiceLevelObjective",
    method: "GET",
    path: "/slo/:Id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetServiceLevelObjectiveInput.mapFields(
        FxStruct_pick(["Id"]),
      ),
    },
    input: Schemas_GetServiceLevelObjectiveInput,
    output: Schemas_GetServiceLevelObjectiveResponseContent,
    errors: [
      applicationSignalsErrorResourceNotFoundException,
      applicationSignalsErrorThrottlingException,
      applicationSignalsErrorValidationException,
    ],
  }) as const;

const listAuditFindingsOperation = () =>
  ({
    name: "ListAuditFindings",
    method: "POST",
    path: "/auditFindings",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAuditFindingsInput.mapFields(
        FxStruct_pick(["EndTime", "StartTime"]),
      ),
      payload: Schemas_ListAuditFindingsInput.mapFields(
        FxStruct_pick([
          "AuditTargets",
          "NextToken",
          "DetailLevel",
          "MaxResults",
          "Auditors",
        ]),
      ),
    },
    input: Schemas_ListAuditFindingsInput,
    output: Schemas_ListAuditFindingsResponseContent,
    errors: [
      applicationSignalsErrorThrottlingException,
      applicationSignalsErrorValidationException,
    ],
  }) as const;

const listEntityEventsOperation = () =>
  ({
    name: "ListEntityEvents",
    method: "POST",
    path: "/events",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListEntityEventsInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
      payload: Schemas_ListEntityEventsInput.mapFields(
        FxStruct_pick(["Entity", "EndTime", "StartTime"]),
      ),
    },
    input: Schemas_ListEntityEventsInput,
    output: Schemas_ListEntityEventsResponseContent,
    errors: [
      applicationSignalsErrorThrottlingException,
      applicationSignalsErrorValidationException,
    ],
  }) as const;

const listGroupingAttributeDefinitionsOperation = () =>
  ({
    name: "ListGroupingAttributeDefinitions",
    method: "POST",
    path: "/grouping-attribute-definitions",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListGroupingAttributeDefinitionsInput.mapFields(
        FxStruct_pick(["NextToken", "IncludeLinkedAccounts", "AwsAccountId"]),
      ),
    },
    input: Schemas_ListGroupingAttributeDefinitionsInput,
    output: Schemas_ListGroupingAttributeDefinitionsResponseContent,
    errors: [
      applicationSignalsErrorAccessDeniedException,
      applicationSignalsErrorThrottlingException,
      applicationSignalsErrorValidationException,
    ],
  }) as const;

const listInstrumentationConfigurationsOperation = () =>
  ({
    name: "ListInstrumentationConfigurations",
    method: "POST",
    path: "/list-instrumentation-configurations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListInstrumentationConfigurationsRequest.mapFields(
        FxStruct_pick([
          "NextToken",
          "SyncedAt",
          "InstrumentationType",
          "MaxResults",
          "Service",
          "Environment",
        ]),
      ),
    },
    input: Schemas_ListInstrumentationConfigurationsRequest,
    output: Schemas_ListInstrumentationConfigurationsResponseContent,
    errors: [
      applicationSignalsErrorResourceNotFoundException,
      applicationSignalsErrorThrottlingException,
      applicationSignalsErrorValidationException,
    ],
  }) as const;

const listServiceDependenciesOperation = () =>
  ({
    name: "ListServiceDependencies",
    method: "POST",
    path: "/service-dependencies",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListServiceDependenciesInput.mapFields(
        FxStruct_pick(["EndTime", "NextToken", "MaxResults", "StartTime"]),
      ),
      payload: Schemas_ListServiceDependenciesInput.mapFields(
        FxStruct_pick(["KeyAttributes"]),
      ),
    },
    input: Schemas_ListServiceDependenciesInput,
    output: Schemas_ListServiceDependenciesResponseContent,
    errors: [
      applicationSignalsErrorThrottlingException,
      applicationSignalsErrorValidationException,
    ],
  }) as const;

const listServiceDependentsOperation = () =>
  ({
    name: "ListServiceDependents",
    method: "POST",
    path: "/service-dependents",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListServiceDependentsInput.mapFields(
        FxStruct_pick(["EndTime", "NextToken", "MaxResults", "StartTime"]),
      ),
      payload: Schemas_ListServiceDependentsInput.mapFields(
        FxStruct_pick(["KeyAttributes"]),
      ),
    },
    input: Schemas_ListServiceDependentsInput,
    output: Schemas_ListServiceDependentsResponseContent,
    errors: [
      applicationSignalsErrorThrottlingException,
      applicationSignalsErrorValidationException,
    ],
  }) as const;

const listServiceLevelObjectiveExclusionWindowsOperation = () =>
  ({
    name: "ListServiceLevelObjectiveExclusionWindows",
    method: "GET",
    path: "/slo/:Id/exclusion-windows",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListServiceLevelObjectiveExclusionWindowsInput.mapFields(
        FxStruct_pick(["Id"]),
      ),
      query: Schemas_ListServiceLevelObjectiveExclusionWindowsInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListServiceLevelObjectiveExclusionWindowsInput,
    output: Schemas_ListServiceLevelObjectiveExclusionWindowsResponseContent,
    errors: [
      applicationSignalsErrorResourceNotFoundException,
      applicationSignalsErrorThrottlingException,
      applicationSignalsErrorValidationException,
    ],
  }) as const;

const listServiceLevelObjectivesOperation = () =>
  ({
    name: "ListServiceLevelObjectives",
    method: "POST",
    path: "/slos",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListServiceLevelObjectivesInput.mapFields(
        FxStruct_pick([
          "SloOwnerAwsAccountId",
          "NextToken",
          "IncludeLinkedAccounts",
          "OperationName",
          "MaxResults",
        ]),
      ),
      payload: Schemas_ListServiceLevelObjectivesInput.mapFields(
        FxStruct_pick([
          "MetricSourceTypes",
          "KeyAttributes",
          "MetricSource",
          "DependencyConfig",
        ]),
      ),
    },
    input: Schemas_ListServiceLevelObjectivesInput,
    output: Schemas_ListServiceLevelObjectivesResponseContent,
    errors: [
      applicationSignalsErrorThrottlingException,
      applicationSignalsErrorValidationException,
    ],
  }) as const;

const listServiceOperationsOperation = () =>
  ({
    name: "ListServiceOperations",
    method: "POST",
    path: "/service-operations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListServiceOperationsInput.mapFields(
        FxStruct_pick(["EndTime", "NextToken", "MaxResults", "StartTime"]),
      ),
      payload: Schemas_ListServiceOperationsInput.mapFields(
        FxStruct_pick(["KeyAttributes"]),
      ),
    },
    input: Schemas_ListServiceOperationsInput,
    output: Schemas_ListServiceOperationsResponseContent,
    errors: [
      applicationSignalsErrorThrottlingException,
      applicationSignalsErrorValidationException,
    ],
  }) as const;

const listServiceStatesOperation = () =>
  ({
    name: "ListServiceStates",
    method: "POST",
    path: "/service/states",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListServiceStatesInput.mapFields(
        FxStruct_pick([
          "EndTime",
          "NextToken",
          "IncludeLinkedAccounts",
          "AttributeFilters",
          "MaxResults",
          "StartTime",
          "AwsAccountId",
        ]),
      ),
    },
    input: Schemas_ListServiceStatesInput,
    output: Schemas_ListServiceStatesResponseContent,
    errors: [
      applicationSignalsErrorThrottlingException,
      applicationSignalsErrorValidationException,
    ],
  }) as const;

const listServicesOperation = () =>
  ({
    name: "ListServices",
    method: "GET",
    path: "/services",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListServicesInput.mapFields(
        FxStruct_pick([
          "EndTime",
          "NextToken",
          "IncludeLinkedAccounts",
          "MaxResults",
          "StartTime",
          "AwsAccountId",
        ]),
      ),
    },
    input: Schemas_ListServicesInput,
    output: Schemas_ListServicesResponseContent,
    errors: [
      applicationSignalsErrorThrottlingException,
      applicationSignalsErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      applicationSignalsErrorResourceNotFoundException,
      applicationSignalsErrorThrottlingException,
    ],
  }) as const;

const putGroupingConfigurationOperation = () =>
  ({
    name: "PutGroupingConfiguration",
    method: "PUT",
    path: "/grouping-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutGroupingConfigurationInput.mapFields(
        FxStruct_pick(["GroupingAttributeDefinitions"]),
      ),
    },
    input: Schemas_PutGroupingConfigurationInput,
    output: Schemas_PutGroupingConfigurationResponseContent,
    errors: [
      applicationSignalsErrorAccessDeniedException,
      applicationSignalsErrorThrottlingException,
      applicationSignalsErrorValidationException,
    ],
  }) as const;

const reportInstrumentationConfigurationStatusOperation = () =>
  ({
    name: "ReportInstrumentationConfigurationStatus",
    method: "POST",
    path: "/report-instrumentation-configuration-status",
    rest: {
      status: 200,
    },
    requestFields: {
      payload:
        Schemas_ReportInstrumentationConfigurationStatusRequest.mapFields(
          FxStruct_pick(["Service", "Environment", "Configurations"]),
        ),
    },
    input: Schemas_ReportInstrumentationConfigurationStatusRequest,
    output: Schemas_ReportInstrumentationConfigurationStatusResponseContent,
    errors: [
      applicationSignalsErrorThrottlingException,
      applicationSignalsErrorValidationException,
    ],
  }) as const;

const startDiscoveryOperation = () =>
  ({
    name: "StartDiscovery",
    method: "POST",
    path: "/start-discovery",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_StartDiscoveryInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      applicationSignalsErrorAccessDeniedException,
      applicationSignalsErrorThrottlingException,
      applicationSignalsErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tag-resource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn", "Tags"]),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      applicationSignalsErrorResourceNotFoundException,
      applicationSignalsErrorServiceQuotaExceededException,
      applicationSignalsErrorThrottlingException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/untag-resource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn", "TagKeys"]),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      applicationSignalsErrorResourceNotFoundException,
      applicationSignalsErrorThrottlingException,
    ],
  }) as const;

const updateServiceLevelObjectiveOperation = () =>
  ({
    name: "UpdateServiceLevelObjective",
    method: "PATCH",
    path: "/slo/:Id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateServiceLevelObjectiveInput.mapFields(
        FxStruct_pick(["Id"]),
      ),
      payload: Schemas_UpdateServiceLevelObjectiveInput.mapFields(
        FxStruct_pick([
          "RequestBasedSliConfig",
          "BurnRateConfigurations",
          "Goal",
          "Description",
          "SliConfig",
          "AutoInvestigationEnabled",
        ]),
      ),
    },
    input: Schemas_UpdateServiceLevelObjectiveInput,
    output: Schemas_UpdateServiceLevelObjectiveResponseContent,
    errors: [
      applicationSignalsErrorResourceNotFoundException,
      applicationSignalsErrorThrottlingException,
      applicationSignalsErrorValidationException,
    ],
  }) as const;

/** Deletes multiple instrumentation configurations in a single request. Supports two mutually exclusive selection methods: - By scope: Delete all configurations matching a Service + Environment + InstrumentationType - By ARN list: Delete specific configurations by providing a list of resource ARNs */
export const makeBatchDeleteInstrumentationConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationSignalsService)(
      batchDeleteInstrumentationConfigurationsOperation(),
    ),
  );

/** Use this operation to retrieve one or more service level objective (SLO) budget reports. */
export const makeBatchGetServiceLevelObjectiveBudgetReport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationSignalsService)(
      batchGetServiceLevelObjectiveBudgetReportOperation(),
    ),
  );

/** Add or remove time window exclusions for one or more Service Level Objectives (SLOs). */
export const makeBatchUpdateExclusionWindows = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationSignalsService)(
      batchUpdateExclusionWindowsOperation(),
    ),
  );

/** Creates a dynamic instrumentation configuration for a specific code or endpoint location within a service and environment. Configurations are immutable after creation. */
export const makeCreateInstrumentationConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationSignalsService)(
      createInstrumentationConfigurationOperation(),
    ),
  );

/** Creates a service level objective (SLO), which can help you ensure that your critical business operations are meeting customer expectations. Use SLOs to set and track specific target levels for the reliability and availability of your applications and services. SLOs use service level indicators (SLIs) to calculate whether the application is performing at the level that you want. */
export const makeCreateServiceLevelObjective = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationSignalsService)(
      createServiceLevelObjectiveOperation(),
    ),
  );

/** Deletes the grouping configuration for this account. This removes all custom grouping attribute definitions that were previously configured. Success means AWS accepted the request. */
export const makeDeleteGroupingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationSignalsService)(
      deleteGroupingConfigurationOperation(),
    ),
  );

/** Deletes the specified instrumentation configuration. SDKs remove the instrumentation during their next sync after the configuration is deleted or expires. */
export const makeDeleteInstrumentationConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationSignalsService)(
      deleteInstrumentationConfigurationOperation(),
    ),
  );

/** Deletes the specified service level objective. Success means AWS accepted the request. */
export const makeDeleteServiceLevelObjective = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationSignalsService)(
      deleteServiceLevelObjectiveOperation(),
    ),
  );

/** Returns the details of a single instrumentation configuration identified by service, environment, signal type, and location. Use this to audit or display configuration details. */
export const makeGetInstrumentationConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationSignalsService)(
      getInstrumentationConfigurationOperation(),
    ),
  );

/** Retrieves the status history for a single instrumentation configuration during a specified time range. The response lists when the configuration was ACTIVE, READY, ERROR, or DISABLED. This call returns one page. Use getInstrumentationConfigurationStatusPages to read subsequent pages. */
export const makeGetInstrumentationConfigurationStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationSignalsService)(
      getInstrumentationConfigurationStatusOperation(),
    ),
  );

/** Returns information about a service discovered by Application Signals. */
export const makeGetService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationSignalsService)(getServiceOperation()),
  );

/** Returns information about one SLO created in the account. */
export const makeGetServiceLevelObjective = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationSignalsService)(
      getServiceLevelObjectiveOperation(),
    ),
  );

/** Returns a list of audit findings that provide automated analysis of service behavior and root cause analysis. These findings help identify the most significant observations about your services, including performance issues, anomalies, and potential problems. The findings are generated using heuristic algorithms based on established troubleshooting patterns. */
export const makeListAuditFindings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationSignalsService)(listAuditFindingsOperation()),
  );

/** Returns a list of change events for a specific entity, such as deployments, configuration changes, or other state-changing activities. This operation helps track the history of changes that may have affected service performance. This call returns one page. Use listEntityEventsPages to read subsequent pages. */
export const makeListEntityEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationSignalsService)(listEntityEventsOperation()),
  );

/** Returns the current grouping configuration for this account, including all custom grouping attribute definitions that have been configured. These definitions determine how services are logically grouped based on telemetry attributes, Amazon Web Services tags, or predefined mappings. */
export const makeListGroupingAttributeDefinitions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationSignalsService)(
      listGroupingAttributeDefinitionsOperation(),
    ),
  );

/** Returns all active instrumentation configurations for a service and environment. SDKs use this operation to sync configurations and apply client-side filters locally. This call returns one page. Use listInstrumentationConfigurationsPages to read subsequent pages. */
export const makeListInstrumentationConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationSignalsService)(
      listInstrumentationConfigurationsOperation(),
    ),
  );

/** Returns a list of service dependencies of the service that you specify. A dependency is an infrastructure component that an operation of this service connects with. Dependencies can include Amazon Web Services services, Amazon Web Services resources, and third-party services. This call returns one page. Use listServiceDependenciesPages to read subsequent pages. */
export const makeListServiceDependencies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationSignalsService)(
      listServiceDependenciesOperation(),
    ),
  );

/** Returns the list of dependents that invoked the specified service during the provided time range. Dependents include other services, CloudWatch Synthetics canaries, and clients that are instrumented with CloudWatch RUM app monitors. This call returns one page. Use listServiceDependentsPages to read subsequent pages. */
export const makeListServiceDependents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationSignalsService)(
      listServiceDependentsOperation(),
    ),
  );

/** Retrieves all exclusion windows configured for a specific SLO. This call returns one page. Use listServiceLevelObjectiveExclusionWindowsPages to read subsequent pages. */
export const makeListServiceLevelObjectiveExclusionWindows = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationSignalsService)(
      listServiceLevelObjectiveExclusionWindowsOperation(),
    ),
  );

/** Returns a list of SLOs created in this account. This call returns one page. Use listServiceLevelObjectivesPages to read subsequent pages. */
export const makeListServiceLevelObjectives = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationSignalsService)(
      listServiceLevelObjectivesOperation(),
    ),
  );

/** Returns a list of the operations of this service that have been discovered by Application Signals. Only the operations that were invoked during the specified time range are returned. This call returns one page. Use listServiceOperationsPages to read subsequent pages. */
export const makeListServiceOperations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationSignalsService)(
      listServiceOperationsOperation(),
    ),
  );

/** Returns information about the last deployment and other change states of services. This API provides visibility into recent changes that may have affected service performance, helping with troubleshooting and change correlation. This call returns one page. Use listServiceStatesPages to read subsequent pages. */
export const makeListServiceStates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationSignalsService)(listServiceStatesOperation()),
  );

/** Returns a list of services that have been discovered by Application Signals. A service represents a minimum logical and transactional unit that completes a business function. Services are discovered through Application Signals instrumentation. This call returns one page. Use listServicesPages to read subsequent pages. */
export const makeListServices = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationSignalsService)(listServicesOperation()),
  );

/** Displays the tags associated with a CloudWatch resource. Tags can be assigned to service level objectives. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationSignalsService)(
      listTagsForResourceOperation(),
    ),
  );

/** Creates or updates the grouping configuration for this account. This operation allows you to define custom grouping attributes that determine how services are logically grouped based on telemetry attributes, Amazon Web Services tags, or predefined mappings. These grouping attributes can then be used to organize and filter services in the Application Signals console and APIs. */
export const makePutGroupingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationSignalsService)(
      putGroupingConfigurationOperation(),
    ),
  );

/** Reports the status of one or more instrumentation configurations from SDK instances. Use this to record when configurations become ready, hit errors, become active, or are disabled by limits. */
export const makeReportInstrumentationConfigurationStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationSignalsService)(
      reportInstrumentationConfigurationStatusOperation(),
    ),
  );

/** Enables this Amazon Web Services account to be able to use CloudWatch Application Signals by creating the AWSServiceRoleForCloudWatchApplicationSignals service-linked role. This service- linked role has the following permissions: Success means AWS accepted the request. */
export const makeStartDiscovery = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationSignalsService)(startDiscoveryOperation()),
  );

/** Assigns one or more tags (key-value pairs) to the specified CloudWatch resource, such as a service level objective. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationSignalsService)(tagResourceOperation()),
  );

/** Removes one or more tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationSignalsService)(untagResourceOperation()),
  );

/** Updates an existing service level objective (SLO). If you omit parameters, the previous values of those parameters are retained. */
export const makeUpdateServiceLevelObjective = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(applicationSignalsService)(
      updateServiceLevelObjectiveOperation(),
    ),
  );

/** The makeApplicationSignalsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeApplicationSignalsClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(applicationSignalsService);
    const bindOperationPages = aws.bindOperationPages(
      applicationSignalsService,
    );
    const getInstrumentationConfigurationStatusOperationDefinition =
      getInstrumentationConfigurationStatusOperation();
    const listEntityEventsOperationDefinition = listEntityEventsOperation();
    const listInstrumentationConfigurationsOperationDefinition =
      listInstrumentationConfigurationsOperation();
    const listServiceDependenciesOperationDefinition =
      listServiceDependenciesOperation();
    const listServiceDependentsOperationDefinition =
      listServiceDependentsOperation();
    const listServiceLevelObjectiveExclusionWindowsOperationDefinition =
      listServiceLevelObjectiveExclusionWindowsOperation();
    const listServiceLevelObjectivesOperationDefinition =
      listServiceLevelObjectivesOperation();
    const listServiceOperationsOperationDefinition =
      listServiceOperationsOperation();
    const listServiceStatesOperationDefinition = listServiceStatesOperation();
    const listServicesOperationDefinition = listServicesOperation();
    return {
      /** Deletes multiple instrumentation configurations in a single request. Supports two mutually exclusive selection methods: - By scope: Delete all configurations matching a Service + Environment + InstrumentationType - By ARN list: Delete specific configurations by providing a list of resource ARNs */
      batchDeleteInstrumentationConfigurations: bindOperation(
        batchDeleteInstrumentationConfigurationsOperation(),
      ),
      /** Use this operation to retrieve one or more service level objective (SLO) budget reports. */
      batchGetServiceLevelObjectiveBudgetReport: bindOperation(
        batchGetServiceLevelObjectiveBudgetReportOperation(),
      ),
      /** Add or remove time window exclusions for one or more Service Level Objectives (SLOs). */
      batchUpdateExclusionWindows: bindOperation(
        batchUpdateExclusionWindowsOperation(),
      ),
      /** Creates a dynamic instrumentation configuration for a specific code or endpoint location within a service and environment. Configurations are immutable after creation. */
      createInstrumentationConfiguration: bindOperation(
        createInstrumentationConfigurationOperation(),
      ),
      /** Creates a service level objective (SLO), which can help you ensure that your critical business operations are meeting customer expectations. Use SLOs to set and track specific target levels for the reliability and availability of your applications and services. SLOs use service level indicators (SLIs) to calculate whether the application is performing at the level that you want. */
      createServiceLevelObjective: bindOperation(
        createServiceLevelObjectiveOperation(),
      ),
      /** Deletes the grouping configuration for this account. This removes all custom grouping attribute definitions that were previously configured. Success means AWS accepted the request. */
      deleteGroupingConfiguration: bindOperation(
        deleteGroupingConfigurationOperation(),
      ),
      /** Deletes the specified instrumentation configuration. SDKs remove the instrumentation during their next sync after the configuration is deleted or expires. */
      deleteInstrumentationConfiguration: bindOperation(
        deleteInstrumentationConfigurationOperation(),
      ),
      /** Deletes the specified service level objective. Success means AWS accepted the request. */
      deleteServiceLevelObjective: bindOperation(
        deleteServiceLevelObjectiveOperation(),
      ),
      /** Returns the details of a single instrumentation configuration identified by service, environment, signal type, and location. Use this to audit or display configuration details. */
      getInstrumentationConfiguration: bindOperation(
        getInstrumentationConfigurationOperation(),
      ),
      /** Retrieves the status history for a single instrumentation configuration during a specified time range. The response lists when the configuration was ACTIVE, READY, ERROR, or DISABLED. This call returns one page. Use getInstrumentationConfigurationStatusPages to read subsequent pages. */
      getInstrumentationConfigurationStatus: bindOperation(
        getInstrumentationConfigurationStatusOperationDefinition,
      ),
      /** Returns information about a service discovered by Application Signals. */
      getService: bindOperation(getServiceOperation()),
      /** Returns information about one SLO created in the account. */
      getServiceLevelObjective: bindOperation(
        getServiceLevelObjectiveOperation(),
      ),
      /** Returns a list of audit findings that provide automated analysis of service behavior and root cause analysis. These findings help identify the most significant observations about your services, including performance issues, anomalies, and potential problems. The findings are generated using heuristic algorithms based on established troubleshooting patterns. */
      listAuditFindings: bindOperation(listAuditFindingsOperation()),
      /** Returns a list of change events for a specific entity, such as deployments, configuration changes, or other state-changing activities. This operation helps track the history of changes that may have affected service performance. This call returns one page. Use listEntityEventsPages to read subsequent pages. */
      listEntityEvents: bindOperation(listEntityEventsOperationDefinition),
      /** Returns the current grouping configuration for this account, including all custom grouping attribute definitions that have been configured. These definitions determine how services are logically grouped based on telemetry attributes, Amazon Web Services tags, or predefined mappings. */
      listGroupingAttributeDefinitions: bindOperation(
        listGroupingAttributeDefinitionsOperation(),
      ),
      /** Returns all active instrumentation configurations for a service and environment. SDKs use this operation to sync configurations and apply client-side filters locally. This call returns one page. Use listInstrumentationConfigurationsPages to read subsequent pages. */
      listInstrumentationConfigurations: bindOperation(
        listInstrumentationConfigurationsOperationDefinition,
      ),
      /** Returns a list of service dependencies of the service that you specify. A dependency is an infrastructure component that an operation of this service connects with. Dependencies can include Amazon Web Services services, Amazon Web Services resources, and third-party services. This call returns one page. Use listServiceDependenciesPages to read subsequent pages. */
      listServiceDependencies: bindOperation(
        listServiceDependenciesOperationDefinition,
      ),
      /** Returns the list of dependents that invoked the specified service during the provided time range. Dependents include other services, CloudWatch Synthetics canaries, and clients that are instrumented with CloudWatch RUM app monitors. This call returns one page. Use listServiceDependentsPages to read subsequent pages. */
      listServiceDependents: bindOperation(
        listServiceDependentsOperationDefinition,
      ),
      /** Retrieves all exclusion windows configured for a specific SLO. This call returns one page. Use listServiceLevelObjectiveExclusionWindowsPages to read subsequent pages. */
      listServiceLevelObjectiveExclusionWindows: bindOperation(
        listServiceLevelObjectiveExclusionWindowsOperationDefinition,
      ),
      /** Returns a list of SLOs created in this account. This call returns one page. Use listServiceLevelObjectivesPages to read subsequent pages. */
      listServiceLevelObjectives: bindOperation(
        listServiceLevelObjectivesOperationDefinition,
      ),
      /** Returns a list of the operations of this service that have been discovered by Application Signals. Only the operations that were invoked during the specified time range are returned. This call returns one page. Use listServiceOperationsPages to read subsequent pages. */
      listServiceOperations: bindOperation(
        listServiceOperationsOperationDefinition,
      ),
      /** Returns information about the last deployment and other change states of services. This API provides visibility into recent changes that may have affected service performance, helping with troubleshooting and change correlation. This call returns one page. Use listServiceStatesPages to read subsequent pages. */
      listServiceStates: bindOperation(listServiceStatesOperationDefinition),
      /** Returns a list of services that have been discovered by Application Signals. A service represents a minimum logical and transactional unit that completes a business function. Services are discovered through Application Signals instrumentation. This call returns one page. Use listServicesPages to read subsequent pages. */
      listServices: bindOperation(listServicesOperationDefinition),
      /** Displays the tags associated with a CloudWatch resource. Tags can be assigned to service level objectives. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Creates or updates the grouping configuration for this account. This operation allows you to define custom grouping attributes that determine how services are logically grouped based on telemetry attributes, Amazon Web Services tags, or predefined mappings. These grouping attributes can then be used to organize and filter services in the Application Signals console and APIs. */
      putGroupingConfiguration: bindOperation(
        putGroupingConfigurationOperation(),
      ),
      /** Reports the status of one or more instrumentation configurations from SDK instances. Use this to record when configurations become ready, hit errors, become active, or are disabled by limits. */
      reportInstrumentationConfigurationStatus: bindOperation(
        reportInstrumentationConfigurationStatusOperation(),
      ),
      /** Enables this Amazon Web Services account to be able to use CloudWatch Application Signals by creating the AWSServiceRoleForCloudWatchApplicationSignals service-linked role. This service- linked role has the following permissions: Success means AWS accepted the request. */
      startDiscovery: bindOperation(startDiscoveryOperation()),
      /** Assigns one or more tags (key-value pairs) to the specified CloudWatch resource, such as a service level objective. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes one or more tags from the specified resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an existing service level objective (SLO). If you omit parameters, the previous values of those parameters are retained. */
      updateServiceLevelObjective: bindOperation(
        updateServiceLevelObjectiveOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getInstrumentationConfigurationStatusPages: bindOperationPages(
        getInstrumentationConfigurationStatusOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEntityEventsPages: bindOperationPages(
        listEntityEventsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listInstrumentationConfigurationsPages: bindOperationPages(
        listInstrumentationConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServiceDependenciesPages: bindOperationPages(
        listServiceDependenciesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServiceDependentsPages: bindOperationPages(
        listServiceDependentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServiceLevelObjectiveExclusionWindowsPages: bindOperationPages(
        listServiceLevelObjectiveExclusionWindowsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServiceLevelObjectivesPages: bindOperationPages(
        listServiceLevelObjectivesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServiceOperationsPages: bindOperationPages(
        listServiceOperationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServiceStatesPages: bindOperationPages(
        listServiceStatesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServicesPages: bindOperationPages(listServicesOperationDefinition),
    };
  },
);
