import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  ConflictException as Schemas_ConflictException,
  DeleteResourcePermissionInput as Schemas_DeleteResourcePermissionInput,
  DeleteResourcePermissionResponseContent as Schemas_DeleteResourcePermissionResponseContent,
  DeregisterApplicationInput as Schemas_DeregisterApplicationInput,
  GetApplicationInput as Schemas_GetApplicationInput,
  GetApplicationResponseContent as Schemas_GetApplicationResponseContent,
  GetComponentInput as Schemas_GetComponentInput,
  GetComponentResponseContent as Schemas_GetComponentResponseContent,
  GetConfigurationCheckOperationInput as Schemas_GetConfigurationCheckOperationInput,
  GetConfigurationCheckOperationResponseContent as Schemas_GetConfigurationCheckOperationResponseContent,
  GetDatabaseInput as Schemas_GetDatabaseInput,
  GetDatabaseResponseContent as Schemas_GetDatabaseResponseContent,
  GetOperationInput as Schemas_GetOperationInput,
  GetOperationResponseContent as Schemas_GetOperationResponseContent,
  GetResourcePermissionInput as Schemas_GetResourcePermissionInput,
  GetResourcePermissionResponseContent as Schemas_GetResourcePermissionResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListApplicationsInput as Schemas_ListApplicationsInput,
  ListApplicationsResponseContent as Schemas_ListApplicationsResponseContent,
  ListComponentsInput as Schemas_ListComponentsInput,
  ListComponentsResponseContent as Schemas_ListComponentsResponseContent,
  ListConfigurationCheckDefinitionsInput as Schemas_ListConfigurationCheckDefinitionsInput,
  ListConfigurationCheckDefinitionsResponseContent as Schemas_ListConfigurationCheckDefinitionsResponseContent,
  ListConfigurationCheckOperationsInput as Schemas_ListConfigurationCheckOperationsInput,
  ListConfigurationCheckOperationsResponseContent as Schemas_ListConfigurationCheckOperationsResponseContent,
  ListDatabasesInput as Schemas_ListDatabasesInput,
  ListDatabasesResponseContent as Schemas_ListDatabasesResponseContent,
  ListOperationEventsInput as Schemas_ListOperationEventsInput,
  ListOperationEventsResponseContent as Schemas_ListOperationEventsResponseContent,
  ListOperationsInput as Schemas_ListOperationsInput,
  ListOperationsResponseContent as Schemas_ListOperationsResponseContent,
  ListSubCheckResultsInput as Schemas_ListSubCheckResultsInput,
  ListSubCheckResultsResponseContent as Schemas_ListSubCheckResultsResponseContent,
  ListSubCheckRuleResultsInput as Schemas_ListSubCheckRuleResultsInput,
  ListSubCheckRuleResultsResponseContent as Schemas_ListSubCheckRuleResultsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  PutResourcePermissionInput as Schemas_PutResourcePermissionInput,
  PutResourcePermissionResponseContent as Schemas_PutResourcePermissionResponseContent,
  RegisterApplicationInput as Schemas_RegisterApplicationInput,
  RegisterApplicationResponseContent as Schemas_RegisterApplicationResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  StartApplicationInput as Schemas_StartApplicationInput,
  StartApplicationRefreshInput as Schemas_StartApplicationRefreshInput,
  StartApplicationRefreshResponseContent as Schemas_StartApplicationRefreshResponseContent,
  StartApplicationResponseContent as Schemas_StartApplicationResponseContent,
  StartConfigurationChecksInput as Schemas_StartConfigurationChecksInput,
  StartConfigurationChecksResponseContent as Schemas_StartConfigurationChecksResponseContent,
  StopApplicationInput as Schemas_StopApplicationInput,
  StopApplicationResponseContent as Schemas_StopApplicationResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  UnauthorizedException as Schemas_UnauthorizedException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateApplicationSettingsInput as Schemas_UpdateApplicationSettingsInput,
  UpdateApplicationSettingsResponseContent as Schemas_UpdateApplicationSettingsResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const ssmSapService: AwsServiceDefinition = {
  service: "com.amazonaws.ssmsap#SsmSap",
  version: "2018-05-10",
  protocol: "restJson1",
  signingName: "ssm-sap",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ssm-sap.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ssm-sap.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ssm-sap.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ssm-sap.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ssm-sap.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ssm-sap.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ssm-sap-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ssm-sap-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ssm-sap-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ssm-sap-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ssm-sap-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ssm-sap-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ssm-sap.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ssm-sap.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ssm-sap.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ssm-sap.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ssm-sap.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ssm-sap.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ssm-sap-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ssm-sap-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ssm-sap-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ssm-sap-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ssm-sap-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ssm-sap-fips.{region}.api.amazonwebservices.eu",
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

const ssmSapErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const ssmSapErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const ssmSapErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const ssmSapErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: Schemas_UnauthorizedException,
};

const ssmSapErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const deleteResourcePermissionOperation = () =>
  ({
    name: "DeleteResourcePermission",
    method: "POST",
    path: "/delete-resource-permission",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteResourcePermissionInput.mapFields(
        FxStruct_pick(["ResourceArn", "ActionType", "SourceResourceArn"]),
      ),
    },
    input: Schemas_DeleteResourcePermissionInput,
    output: Schemas_DeleteResourcePermissionResponseContent,
    errors: [
      ssmSapErrorInternalServerException,
      ssmSapErrorResourceNotFoundException,
      ssmSapErrorValidationException,
    ],
  }) as const;

const deregisterApplicationOperation = () =>
  ({
    name: "DeregisterApplication",
    method: "POST",
    path: "/deregister-application",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeregisterApplicationInput.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
    },
    input: Schemas_DeregisterApplicationInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      ssmSapErrorInternalServerException,
      ssmSapErrorUnauthorizedException,
      ssmSapErrorValidationException,
    ],
  }) as const;

const getApplicationOperation = () =>
  ({
    name: "GetApplication",
    method: "POST",
    path: "/get-application",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetApplicationInput.mapFields(
        FxStruct_pick(["ApplicationArn", "AppRegistryArn", "ApplicationId"]),
      ),
    },
    input: Schemas_GetApplicationInput,
    output: Schemas_GetApplicationResponseContent,
    errors: [
      ssmSapErrorInternalServerException,
      ssmSapErrorValidationException,
    ],
  }) as const;

const getComponentOperation = () =>
  ({
    name: "GetComponent",
    method: "POST",
    path: "/get-component",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetComponentInput.mapFields(
        FxStruct_pick(["ApplicationId", "ComponentId"]),
      ),
    },
    input: Schemas_GetComponentInput,
    output: Schemas_GetComponentResponseContent,
    errors: [
      ssmSapErrorInternalServerException,
      ssmSapErrorUnauthorizedException,
      ssmSapErrorValidationException,
    ],
  }) as const;

const getConfigurationCheckOperationOperation = () =>
  ({
    name: "GetConfigurationCheckOperation",
    method: "POST",
    path: "/get-configuration-check-operation",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetConfigurationCheckOperationInput.mapFields(
        FxStruct_pick(["OperationId"]),
      ),
    },
    input: Schemas_GetConfigurationCheckOperationInput,
    output: Schemas_GetConfigurationCheckOperationResponseContent,
    errors: [
      ssmSapErrorInternalServerException,
      ssmSapErrorValidationException,
    ],
  }) as const;

const getDatabaseOperation = () =>
  ({
    name: "GetDatabase",
    method: "POST",
    path: "/get-database",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetDatabaseInput.mapFields(
        FxStruct_pick([
          "DatabaseArn",
          "DatabaseId",
          "ApplicationId",
          "ComponentId",
        ]),
      ),
    },
    input: Schemas_GetDatabaseInput,
    output: Schemas_GetDatabaseResponseContent,
    errors: [
      ssmSapErrorInternalServerException,
      ssmSapErrorValidationException,
    ],
  }) as const;

const getOperationOperation = () =>
  ({
    name: "GetOperation",
    method: "POST",
    path: "/get-operation",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetOperationInput.mapFields(
        FxStruct_pick(["OperationId"]),
      ),
    },
    input: Schemas_GetOperationInput,
    output: Schemas_GetOperationResponseContent,
    errors: [
      ssmSapErrorInternalServerException,
      ssmSapErrorValidationException,
    ],
  }) as const;

const getResourcePermissionOperation = () =>
  ({
    name: "GetResourcePermission",
    method: "POST",
    path: "/get-resource-permission",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetResourcePermissionInput.mapFields(
        FxStruct_pick(["ResourceArn", "ActionType"]),
      ),
    },
    input: Schemas_GetResourcePermissionInput,
    output: Schemas_GetResourcePermissionResponseContent,
    errors: [
      ssmSapErrorInternalServerException,
      ssmSapErrorResourceNotFoundException,
      ssmSapErrorValidationException,
    ],
  }) as const;

const listApplicationsOperation = () =>
  ({
    name: "ListApplications",
    method: "POST",
    path: "/list-applications",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListApplicationsInput.mapFields(
        FxStruct_pick(["Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListApplicationsInput,
    output: Schemas_ListApplicationsResponseContent,
    errors: [
      ssmSapErrorInternalServerException,
      ssmSapErrorResourceNotFoundException,
      ssmSapErrorValidationException,
    ],
  }) as const;

const listComponentsOperation = () =>
  ({
    name: "ListComponents",
    method: "POST",
    path: "/list-components",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListComponentsInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "ApplicationId"]),
      ),
    },
    input: Schemas_ListComponentsInput,
    output: Schemas_ListComponentsResponseContent,
    errors: [
      ssmSapErrorInternalServerException,
      ssmSapErrorResourceNotFoundException,
      ssmSapErrorUnauthorizedException,
      ssmSapErrorValidationException,
    ],
  }) as const;

const listConfigurationCheckDefinitionsOperation = () =>
  ({
    name: "ListConfigurationCheckDefinitions",
    method: "POST",
    path: "/list-configuration-check-definitions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListConfigurationCheckDefinitionsInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListConfigurationCheckDefinitionsInput,
    output: Schemas_ListConfigurationCheckDefinitionsResponseContent,
    errors: [
      ssmSapErrorInternalServerException,
      ssmSapErrorValidationException,
    ],
  }) as const;

const listConfigurationCheckOperationsOperation = () =>
  ({
    name: "ListConfigurationCheckOperations",
    method: "POST",
    path: "/list-configuration-check-operations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListConfigurationCheckOperationsInput.mapFields(
        FxStruct_pick([
          "Filters",
          "NextToken",
          "MaxResults",
          "ApplicationId",
          "ListMode",
        ]),
      ),
    },
    input: Schemas_ListConfigurationCheckOperationsInput,
    output: Schemas_ListConfigurationCheckOperationsResponseContent,
    errors: [
      ssmSapErrorInternalServerException,
      ssmSapErrorResourceNotFoundException,
      ssmSapErrorValidationException,
    ],
  }) as const;

const listDatabasesOperation = () =>
  ({
    name: "ListDatabases",
    method: "POST",
    path: "/list-databases",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListDatabasesInput.mapFields(
        FxStruct_pick([
          "NextToken",
          "MaxResults",
          "ApplicationId",
          "ComponentId",
        ]),
      ),
    },
    input: Schemas_ListDatabasesInput,
    output: Schemas_ListDatabasesResponseContent,
    errors: [
      ssmSapErrorInternalServerException,
      ssmSapErrorResourceNotFoundException,
      ssmSapErrorValidationException,
    ],
  }) as const;

const listOperationEventsOperation = () =>
  ({
    name: "ListOperationEvents",
    method: "POST",
    path: "/list-operation-events",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListOperationEventsInput.mapFields(
        FxStruct_pick(["Filters", "NextToken", "OperationId", "MaxResults"]),
      ),
    },
    input: Schemas_ListOperationEventsInput,
    output: Schemas_ListOperationEventsResponseContent,
    errors: [
      ssmSapErrorInternalServerException,
      ssmSapErrorValidationException,
    ],
  }) as const;

const listOperationsOperation = () =>
  ({
    name: "ListOperations",
    method: "POST",
    path: "/list-operations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListOperationsInput.mapFields(
        FxStruct_pick(["Filters", "NextToken", "MaxResults", "ApplicationId"]),
      ),
    },
    input: Schemas_ListOperationsInput,
    output: Schemas_ListOperationsResponseContent,
    errors: [
      ssmSapErrorInternalServerException,
      ssmSapErrorValidationException,
    ],
  }) as const;

const listSubCheckResultsOperation = () =>
  ({
    name: "ListSubCheckResults",
    method: "POST",
    path: "/list-sub-check-results",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListSubCheckResultsInput.mapFields(
        FxStruct_pick(["NextToken", "OperationId", "MaxResults"]),
      ),
    },
    input: Schemas_ListSubCheckResultsInput,
    output: Schemas_ListSubCheckResultsResponseContent,
    errors: [
      ssmSapErrorInternalServerException,
      ssmSapErrorValidationException,
    ],
  }) as const;

const listSubCheckRuleResultsOperation = () =>
  ({
    name: "ListSubCheckRuleResults",
    method: "POST",
    path: "/list-sub-check-rule-results",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListSubCheckRuleResultsInput.mapFields(
        FxStruct_pick(["SubCheckResultId", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListSubCheckRuleResultsInput,
    output: Schemas_ListSubCheckRuleResultsResponseContent,
    errors: [
      ssmSapErrorInternalServerException,
      ssmSapErrorValidationException,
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
      ssmSapErrorConflictException,
      ssmSapErrorResourceNotFoundException,
      ssmSapErrorValidationException,
    ],
  }) as const;

const putResourcePermissionOperation = () =>
  ({
    name: "PutResourcePermission",
    method: "POST",
    path: "/put-resource-permission",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutResourcePermissionInput.mapFields(
        FxStruct_pick(["ResourceArn", "ActionType", "SourceResourceArn"]),
      ),
    },
    input: Schemas_PutResourcePermissionInput,
    output: Schemas_PutResourcePermissionResponseContent,
    errors: [
      ssmSapErrorInternalServerException,
      ssmSapErrorResourceNotFoundException,
      ssmSapErrorValidationException,
    ],
  }) as const;

const registerApplicationOperation = () =>
  ({
    name: "RegisterApplication",
    method: "POST",
    path: "/register-application",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_RegisterApplicationInput.mapFields(
        FxStruct_pick([
          "Instances",
          "ApplicationType",
          "DatabaseArn",
          "SapInstanceNumber",
          "ApplicationId",
          "Tags",
          "Credentials",
          "ComponentsInfo",
          "Sid",
        ]),
      ),
    },
    input: Schemas_RegisterApplicationInput,
    output: Schemas_RegisterApplicationResponseContent,
    errors: [
      ssmSapErrorConflictException,
      ssmSapErrorInternalServerException,
      ssmSapErrorResourceNotFoundException,
      ssmSapErrorValidationException,
    ],
  }) as const;

const startApplicationOperation = () =>
  ({
    name: "StartApplication",
    method: "POST",
    path: "/start-application",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartApplicationInput.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
    },
    input: Schemas_StartApplicationInput,
    output: Schemas_StartApplicationResponseContent,
    errors: [
      ssmSapErrorConflictException,
      ssmSapErrorInternalServerException,
      ssmSapErrorResourceNotFoundException,
      ssmSapErrorValidationException,
    ],
  }) as const;

const startApplicationRefreshOperation = () =>
  ({
    name: "StartApplicationRefresh",
    method: "POST",
    path: "/start-application-refresh",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartApplicationRefreshInput.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
    },
    input: Schemas_StartApplicationRefreshInput,
    output: Schemas_StartApplicationRefreshResponseContent,
    errors: [
      ssmSapErrorConflictException,
      ssmSapErrorInternalServerException,
      ssmSapErrorResourceNotFoundException,
      ssmSapErrorUnauthorizedException,
      ssmSapErrorValidationException,
    ],
  }) as const;

const startConfigurationChecksOperation = () =>
  ({
    name: "StartConfigurationChecks",
    method: "POST",
    path: "/start-configuration-checks",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartConfigurationChecksInput.mapFields(
        FxStruct_pick(["ApplicationId", "ConfigurationCheckIds"]),
      ),
    },
    input: Schemas_StartConfigurationChecksInput,
    output: Schemas_StartConfigurationChecksResponseContent,
    errors: [
      ssmSapErrorConflictException,
      ssmSapErrorInternalServerException,
      ssmSapErrorResourceNotFoundException,
      ssmSapErrorValidationException,
    ],
  }) as const;

const stopApplicationOperation = () =>
  ({
    name: "StopApplication",
    method: "POST",
    path: "/stop-application",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StopApplicationInput.mapFields(
        FxStruct_pick([
          "ApplicationId",
          "IncludeEc2InstanceShutdown",
          "StopConnectedEntity",
        ]),
      ),
    },
    input: Schemas_StopApplicationInput,
    output: Schemas_StopApplicationResponseContent,
    errors: [
      ssmSapErrorConflictException,
      ssmSapErrorInternalServerException,
      ssmSapErrorResourceNotFoundException,
      ssmSapErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ssmSapErrorConflictException,
      ssmSapErrorResourceNotFoundException,
      ssmSapErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ssmSapErrorConflictException,
      ssmSapErrorResourceNotFoundException,
      ssmSapErrorValidationException,
    ],
  }) as const;

const updateApplicationSettingsOperation = () =>
  ({
    name: "UpdateApplicationSettings",
    method: "POST",
    path: "/update-application-settings",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateApplicationSettingsInput.mapFields(
        FxStruct_pick([
          "DatabaseArn",
          "CredentialsToRemove",
          "ApplicationId",
          "CredentialsToAddOrUpdate",
          "Backint",
        ]),
      ),
    },
    input: Schemas_UpdateApplicationSettingsInput,
    output: Schemas_UpdateApplicationSettingsResponseContent,
    errors: [
      ssmSapErrorConflictException,
      ssmSapErrorInternalServerException,
      ssmSapErrorResourceNotFoundException,
      ssmSapErrorUnauthorizedException,
      ssmSapErrorValidationException,
    ],
  }) as const;

/** Removes permissions associated with the target database. */
export const makeDeleteResourcePermission = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(deleteResourcePermissionOperation()),
  );

/** Deregister an SAP application with AWS Systems Manager for SAP. This action does not aﬀect the existing setup of your SAP workloads on Amazon EC2. Success means AWS accepted the request. */
export const makeDeregisterApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(deregisterApplicationOperation()),
  );

/** Gets an application registered with AWS Systems Manager for SAP. It also returns the components of the application. */
export const makeGetApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(getApplicationOperation()),
  );

/** Gets the component of an application registered with AWS Systems Manager for SAP. */
export const makeGetComponent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(getComponentOperation()),
  );

/** Gets the details of a configuration check operation by specifying the operation ID. */
export const makeGetConfigurationCheckOperation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(getConfigurationCheckOperationOperation()),
  );

/** Gets the SAP HANA database of an application registered with AWS Systems Manager for SAP. */
export const makeGetDatabase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(getDatabaseOperation()),
  );

/** Gets the details of an operation by specifying the operation ID. */
export const makeGetOperation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(getOperationOperation()),
  );

/** Gets permissions associated with the target database. */
export const makeGetResourcePermission = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(getResourcePermissionOperation()),
  );

/** Lists all the applications registered with AWS Systems Manager for SAP. This call returns one page. Use listApplicationsPages to read subsequent pages. */
export const makeListApplications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(listApplicationsOperation()),
  );

/** Lists all the components registered with AWS Systems Manager for SAP. This call returns one page. Use listComponentsPages to read subsequent pages. */
export const makeListComponents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(listComponentsOperation()),
  );

/** Lists all configuration check types supported by AWS Systems Manager for SAP. This call returns one page. Use listConfigurationCheckDefinitionsPages to read subsequent pages. */
export const makeListConfigurationCheckDefinitions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(
      listConfigurationCheckDefinitionsOperation(),
    ),
  );

/** Lists the configuration check operations performed by AWS Systems Manager for SAP. This call returns one page. Use listConfigurationCheckOperationsPages to read subsequent pages. */
export const makeListConfigurationCheckOperations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(
      listConfigurationCheckOperationsOperation(),
    ),
  );

/** Lists the SAP HANA databases of an application registered with AWS Systems Manager for SAP. This call returns one page. Use listDatabasesPages to read subsequent pages. */
export const makeListDatabases = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(listDatabasesOperation()),
  );

/** Returns a list of operations events. This call returns one page. Use listOperationEventsPages to read subsequent pages. */
export const makeListOperationEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(listOperationEventsOperation()),
  );

/** Lists the operations performed by AWS Systems Manager for SAP. This call returns one page. Use listOperationsPages to read subsequent pages. */
export const makeListOperations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(listOperationsOperation()),
  );

/** Lists the sub-check results of a specified configuration check operation. This call returns one page. Use listSubCheckResultsPages to read subsequent pages. */
export const makeListSubCheckResults = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(listSubCheckResultsOperation()),
  );

/** Lists the rules of a specified sub-check belonging to a configuration check operation. This call returns one page. Use listSubCheckRuleResultsPages to read subsequent pages. */
export const makeListSubCheckRuleResults = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(listSubCheckRuleResultsOperation()),
  );

/** Lists all tags on an SAP HANA application and/or database registered with AWS Systems Manager for SAP. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(listTagsForResourceOperation()),
  );

/** Adds permissions to the target database. */
export const makePutResourcePermission = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(putResourcePermissionOperation()),
  );

/** Register an SAP application with AWS Systems Manager for SAP. You must meet the following requirements before registering. */
export const makeRegisterApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(registerApplicationOperation()),
  );

/** Request is an operation which starts an application. */
export const makeStartApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(startApplicationOperation()),
  );

/** Refreshes a registered application. */
export const makeStartApplicationRefresh = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(startApplicationRefreshOperation()),
  );

/** Initiates configuration check operations against a specified application. */
export const makeStartConfigurationChecks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(startConfigurationChecksOperation()),
  );

/** Request is an operation to stop an application. */
export const makeStopApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(stopApplicationOperation()),
  );

/** Creates tag for a resource by specifying the ARN. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(tagResourceOperation()),
  );

/** Delete the tags for a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(untagResourceOperation()),
  );

/** Updates the settings of an application registered with AWS Systems Manager for SAP. */
export const makeUpdateApplicationSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(updateApplicationSettingsOperation()),
  );

/** The makeSsmSapClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSsmSapClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(ssmSapService);
    const bindOperationPages = aws.bindOperationPages(ssmSapService);
    const listApplicationsOperationDefinition = listApplicationsOperation();
    const listComponentsOperationDefinition = listComponentsOperation();
    const listConfigurationCheckDefinitionsOperationDefinition =
      listConfigurationCheckDefinitionsOperation();
    const listConfigurationCheckOperationsOperationDefinition =
      listConfigurationCheckOperationsOperation();
    const listDatabasesOperationDefinition = listDatabasesOperation();
    const listOperationEventsOperationDefinition =
      listOperationEventsOperation();
    const listOperationsOperationDefinition = listOperationsOperation();
    const listSubCheckResultsOperationDefinition =
      listSubCheckResultsOperation();
    const listSubCheckRuleResultsOperationDefinition =
      listSubCheckRuleResultsOperation();
    return {
      /** Removes permissions associated with the target database. */
      deleteResourcePermission: bindOperation(
        deleteResourcePermissionOperation(),
      ),
      /** Deregister an SAP application with AWS Systems Manager for SAP. This action does not aﬀect the existing setup of your SAP workloads on Amazon EC2. Success means AWS accepted the request. */
      deregisterApplication: bindOperation(deregisterApplicationOperation()),
      /** Gets an application registered with AWS Systems Manager for SAP. It also returns the components of the application. */
      getApplication: bindOperation(getApplicationOperation()),
      /** Gets the component of an application registered with AWS Systems Manager for SAP. */
      getComponent: bindOperation(getComponentOperation()),
      /** Gets the details of a configuration check operation by specifying the operation ID. */
      getConfigurationCheckOperation: bindOperation(
        getConfigurationCheckOperationOperation(),
      ),
      /** Gets the SAP HANA database of an application registered with AWS Systems Manager for SAP. */
      getDatabase: bindOperation(getDatabaseOperation()),
      /** Gets the details of an operation by specifying the operation ID. */
      getOperation: bindOperation(getOperationOperation()),
      /** Gets permissions associated with the target database. */
      getResourcePermission: bindOperation(getResourcePermissionOperation()),
      /** Lists all the applications registered with AWS Systems Manager for SAP. This call returns one page. Use listApplicationsPages to read subsequent pages. */
      listApplications: bindOperation(listApplicationsOperationDefinition),
      /** Lists all the components registered with AWS Systems Manager for SAP. This call returns one page. Use listComponentsPages to read subsequent pages. */
      listComponents: bindOperation(listComponentsOperationDefinition),
      /** Lists all configuration check types supported by AWS Systems Manager for SAP. This call returns one page. Use listConfigurationCheckDefinitionsPages to read subsequent pages. */
      listConfigurationCheckDefinitions: bindOperation(
        listConfigurationCheckDefinitionsOperationDefinition,
      ),
      /** Lists the configuration check operations performed by AWS Systems Manager for SAP. This call returns one page. Use listConfigurationCheckOperationsPages to read subsequent pages. */
      listConfigurationCheckOperations: bindOperation(
        listConfigurationCheckOperationsOperationDefinition,
      ),
      /** Lists the SAP HANA databases of an application registered with AWS Systems Manager for SAP. This call returns one page. Use listDatabasesPages to read subsequent pages. */
      listDatabases: bindOperation(listDatabasesOperationDefinition),
      /** Returns a list of operations events. This call returns one page. Use listOperationEventsPages to read subsequent pages. */
      listOperationEvents: bindOperation(
        listOperationEventsOperationDefinition,
      ),
      /** Lists the operations performed by AWS Systems Manager for SAP. This call returns one page. Use listOperationsPages to read subsequent pages. */
      listOperations: bindOperation(listOperationsOperationDefinition),
      /** Lists the sub-check results of a specified configuration check operation. This call returns one page. Use listSubCheckResultsPages to read subsequent pages. */
      listSubCheckResults: bindOperation(
        listSubCheckResultsOperationDefinition,
      ),
      /** Lists the rules of a specified sub-check belonging to a configuration check operation. This call returns one page. Use listSubCheckRuleResultsPages to read subsequent pages. */
      listSubCheckRuleResults: bindOperation(
        listSubCheckRuleResultsOperationDefinition,
      ),
      /** Lists all tags on an SAP HANA application and/or database registered with AWS Systems Manager for SAP. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Adds permissions to the target database. */
      putResourcePermission: bindOperation(putResourcePermissionOperation()),
      /** Register an SAP application with AWS Systems Manager for SAP. You must meet the following requirements before registering. */
      registerApplication: bindOperation(registerApplicationOperation()),
      /** Request is an operation which starts an application. */
      startApplication: bindOperation(startApplicationOperation()),
      /** Refreshes a registered application. */
      startApplicationRefresh: bindOperation(
        startApplicationRefreshOperation(),
      ),
      /** Initiates configuration check operations against a specified application. */
      startConfigurationChecks: bindOperation(
        startConfigurationChecksOperation(),
      ),
      /** Request is an operation to stop an application. */
      stopApplication: bindOperation(stopApplicationOperation()),
      /** Creates tag for a resource by specifying the ARN. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Delete the tags for a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the settings of an application registered with AWS Systems Manager for SAP. */
      updateApplicationSettings: bindOperation(
        updateApplicationSettingsOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listApplicationsPages: bindOperationPages(
        listApplicationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listComponentsPages: bindOperationPages(
        listComponentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listConfigurationCheckDefinitionsPages: bindOperationPages(
        listConfigurationCheckDefinitionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listConfigurationCheckOperationsPages: bindOperationPages(
        listConfigurationCheckOperationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDatabasesPages: bindOperationPages(listDatabasesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOperationEventsPages: bindOperationPages(
        listOperationEventsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOperationsPages: bindOperationPages(
        listOperationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSubCheckResultsPages: bindOperationPages(
        listSubCheckResultsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSubCheckRuleResultsPages: bindOperationPages(
        listSubCheckRuleResultsOperationDefinition,
      ),
    };
  },
);
