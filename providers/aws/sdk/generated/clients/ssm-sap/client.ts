import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { pick } from "effect/Struct";
import {
  ConflictException,
  DeleteResourcePermissionInput,
  DeleteResourcePermissionResponseContent,
  DeregisterApplicationInput,
  GetApplicationInput,
  GetApplicationResponseContent,
  GetComponentInput,
  GetComponentResponseContent,
  GetConfigurationCheckOperationInput,
  GetConfigurationCheckOperationResponseContent,
  GetDatabaseInput,
  GetDatabaseResponseContent,
  GetOperationInput,
  GetOperationResponseContent,
  GetResourcePermissionInput,
  GetResourcePermissionResponseContent,
  InternalServerException,
  ListApplicationsInput,
  ListApplicationsResponseContent,
  ListComponentsInput,
  ListComponentsResponseContent,
  ListConfigurationCheckDefinitionsInput,
  ListConfigurationCheckDefinitionsResponseContent,
  ListConfigurationCheckOperationsInput,
  ListConfigurationCheckOperationsResponseContent,
  ListDatabasesInput,
  ListDatabasesResponseContent,
  ListOperationEventsInput,
  ListOperationEventsResponseContent,
  ListOperationsInput,
  ListOperationsResponseContent,
  ListSubCheckResultsInput,
  ListSubCheckResultsResponseContent,
  ListSubCheckRuleResultsInput,
  ListSubCheckRuleResultsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  PutResourcePermissionInput,
  PutResourcePermissionResponseContent,
  RegisterApplicationInput,
  RegisterApplicationResponseContent,
  ResourceNotFoundException,
  StartApplicationInput,
  StartApplicationRefreshInput,
  StartApplicationRefreshResponseContent,
  StartApplicationResponseContent,
  StartConfigurationChecksInput,
  StartConfigurationChecksResponseContent,
  StopApplicationInput,
  StopApplicationResponseContent,
  TagResourceRequest,
  UnauthorizedException,
  UntagResourceRequest,
  UpdateApplicationSettingsInput,
  UpdateApplicationSettingsResponseContent,
  ValidationException,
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
  schema: InternalServerException,
};

const ssmSapErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const ssmSapErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const ssmSapErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: UnauthorizedException,
};

const ssmSapErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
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
      payload: DeleteResourcePermissionInput.mapFields(
        pick(["ResourceArn", "ActionType", "SourceResourceArn"]),
      ),
    },
    input: DeleteResourcePermissionInput,
    output: DeleteResourcePermissionResponseContent,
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
      payload: DeregisterApplicationInput.mapFields(pick(["ApplicationId"])),
    },
    input: DeregisterApplicationInput,
    output: Empty(200),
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
      payload: GetApplicationInput.mapFields(
        pick(["ApplicationArn", "AppRegistryArn", "ApplicationId"]),
      ),
    },
    input: GetApplicationInput,
    output: GetApplicationResponseContent,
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
      payload: GetComponentInput.mapFields(
        pick(["ApplicationId", "ComponentId"]),
      ),
    },
    input: GetComponentInput,
    output: GetComponentResponseContent,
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
      payload: GetConfigurationCheckOperationInput.mapFields(
        pick(["OperationId"]),
      ),
    },
    input: GetConfigurationCheckOperationInput,
    output: GetConfigurationCheckOperationResponseContent,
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
      payload: GetDatabaseInput.mapFields(
        pick(["DatabaseArn", "DatabaseId", "ApplicationId", "ComponentId"]),
      ),
    },
    input: GetDatabaseInput,
    output: GetDatabaseResponseContent,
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
      payload: GetOperationInput.mapFields(pick(["OperationId"])),
    },
    input: GetOperationInput,
    output: GetOperationResponseContent,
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
      payload: GetResourcePermissionInput.mapFields(
        pick(["ResourceArn", "ActionType"]),
      ),
    },
    input: GetResourcePermissionInput,
    output: GetResourcePermissionResponseContent,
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
      payload: ListApplicationsInput.mapFields(
        pick(["Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: ListApplicationsInput,
    output: ListApplicationsResponseContent,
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
      payload: ListComponentsInput.mapFields(
        pick(["NextToken", "MaxResults", "ApplicationId"]),
      ),
    },
    input: ListComponentsInput,
    output: ListComponentsResponseContent,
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
      payload: ListConfigurationCheckDefinitionsInput.mapFields(
        pick(["NextToken", "MaxResults"]),
      ),
    },
    input: ListConfigurationCheckDefinitionsInput,
    output: ListConfigurationCheckDefinitionsResponseContent,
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
      payload: ListConfigurationCheckOperationsInput.mapFields(
        pick([
          "Filters",
          "NextToken",
          "MaxResults",
          "ApplicationId",
          "ListMode",
        ]),
      ),
    },
    input: ListConfigurationCheckOperationsInput,
    output: ListConfigurationCheckOperationsResponseContent,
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
      payload: ListDatabasesInput.mapFields(
        pick(["NextToken", "MaxResults", "ApplicationId", "ComponentId"]),
      ),
    },
    input: ListDatabasesInput,
    output: ListDatabasesResponseContent,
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
      payload: ListOperationEventsInput.mapFields(
        pick(["Filters", "NextToken", "OperationId", "MaxResults"]),
      ),
    },
    input: ListOperationEventsInput,
    output: ListOperationEventsResponseContent,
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
      payload: ListOperationsInput.mapFields(
        pick(["Filters", "NextToken", "MaxResults", "ApplicationId"]),
      ),
    },
    input: ListOperationsInput,
    output: ListOperationsResponseContent,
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
      payload: ListSubCheckResultsInput.mapFields(
        pick(["NextToken", "OperationId", "MaxResults"]),
      ),
    },
    input: ListSubCheckResultsInput,
    output: ListSubCheckResultsResponseContent,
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
      payload: ListSubCheckRuleResultsInput.mapFields(
        pick(["SubCheckResultId", "NextToken", "MaxResults"]),
      ),
    },
    input: ListSubCheckRuleResultsInput,
    output: ListSubCheckRuleResultsResponseContent,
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
      params: ListTagsForResourceRequest.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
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
      payload: PutResourcePermissionInput.mapFields(
        pick(["ResourceArn", "ActionType", "SourceResourceArn"]),
      ),
    },
    input: PutResourcePermissionInput,
    output: PutResourcePermissionResponseContent,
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
      payload: RegisterApplicationInput.mapFields(
        pick([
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
    input: RegisterApplicationInput,
    output: RegisterApplicationResponseContent,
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
      payload: StartApplicationInput.mapFields(pick(["ApplicationId"])),
    },
    input: StartApplicationInput,
    output: StartApplicationResponseContent,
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
      payload: StartApplicationRefreshInput.mapFields(pick(["ApplicationId"])),
    },
    input: StartApplicationRefreshInput,
    output: StartApplicationRefreshResponseContent,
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
      payload: StartConfigurationChecksInput.mapFields(
        pick(["ApplicationId", "ConfigurationCheckIds"]),
      ),
    },
    input: StartConfigurationChecksInput,
    output: StartConfigurationChecksResponseContent,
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
      payload: StopApplicationInput.mapFields(
        pick([
          "ApplicationId",
          "IncludeEc2InstanceShutdown",
          "StopConnectedEntity",
        ]),
      ),
    },
    input: StopApplicationInput,
    output: StopApplicationResponseContent,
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
      params: TagResourceRequest.mapFields(pick(["resourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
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
      params: UntagResourceRequest.mapFields(pick(["resourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(200),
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
      payload: UpdateApplicationSettingsInput.mapFields(
        pick([
          "DatabaseArn",
          "CredentialsToRemove",
          "ApplicationId",
          "CredentialsToAddOrUpdate",
          "Backint",
        ]),
      ),
    },
    input: UpdateApplicationSettingsInput,
    output: UpdateApplicationSettingsResponseContent,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(deleteResourcePermissionOperation()),
  );

/** Deregister an SAP application with AWS Systems Manager for SAP. This action does not aﬀect the existing setup of your SAP workloads on Amazon EC2. Success means AWS accepted the request. */
export const makeDeregisterApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(deregisterApplicationOperation()),
  );

/** Gets an application registered with AWS Systems Manager for SAP. It also returns the components of the application. */
export const makeGetApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(getApplicationOperation()),
  );

/** Gets the component of an application registered with AWS Systems Manager for SAP. */
export const makeGetComponent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(getComponentOperation()),
  );

/** Gets the details of a configuration check operation by specifying the operation ID. */
export const makeGetConfigurationCheckOperation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(getConfigurationCheckOperationOperation()),
  );

/** Gets the SAP HANA database of an application registered with AWS Systems Manager for SAP. */
export const makeGetDatabase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(getDatabaseOperation()),
  );

/** Gets the details of an operation by specifying the operation ID. */
export const makeGetOperation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(getOperationOperation()),
  );

/** Gets permissions associated with the target database. */
export const makeGetResourcePermission = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(getResourcePermissionOperation()),
  );

/** Lists all the applications registered with AWS Systems Manager for SAP. This call returns one page. Use listApplicationsPages to read subsequent pages. */
export const makeListApplications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(listApplicationsOperation()),
  );

/** Lists all the components registered with AWS Systems Manager for SAP. This call returns one page. Use listComponentsPages to read subsequent pages. */
export const makeListComponents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(listComponentsOperation()),
  );

/** Lists all configuration check types supported by AWS Systems Manager for SAP. This call returns one page. Use listConfigurationCheckDefinitionsPages to read subsequent pages. */
export const makeListConfigurationCheckDefinitions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(
      listConfigurationCheckDefinitionsOperation(),
    ),
  );

/** Lists the configuration check operations performed by AWS Systems Manager for SAP. This call returns one page. Use listConfigurationCheckOperationsPages to read subsequent pages. */
export const makeListConfigurationCheckOperations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(
      listConfigurationCheckOperationsOperation(),
    ),
  );

/** Lists the SAP HANA databases of an application registered with AWS Systems Manager for SAP. This call returns one page. Use listDatabasesPages to read subsequent pages. */
export const makeListDatabases = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(listDatabasesOperation()),
  );

/** Returns a list of operations events. This call returns one page. Use listOperationEventsPages to read subsequent pages. */
export const makeListOperationEvents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(listOperationEventsOperation()),
  );

/** Lists the operations performed by AWS Systems Manager for SAP. This call returns one page. Use listOperationsPages to read subsequent pages. */
export const makeListOperations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(listOperationsOperation()),
  );

/** Lists the sub-check results of a specified configuration check operation. This call returns one page. Use listSubCheckResultsPages to read subsequent pages. */
export const makeListSubCheckResults = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(listSubCheckResultsOperation()),
  );

/** Lists the rules of a specified sub-check belonging to a configuration check operation. This call returns one page. Use listSubCheckRuleResultsPages to read subsequent pages. */
export const makeListSubCheckRuleResults = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(listSubCheckRuleResultsOperation()),
  );

/** Lists all tags on an SAP HANA application and/or database registered with AWS Systems Manager for SAP. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(listTagsForResourceOperation()),
  );

/** Adds permissions to the target database. */
export const makePutResourcePermission = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(putResourcePermissionOperation()),
  );

/** Register an SAP application with AWS Systems Manager for SAP. You must meet the following requirements before registering. */
export const makeRegisterApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(registerApplicationOperation()),
  );

/** Request is an operation which starts an application. */
export const makeStartApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(startApplicationOperation()),
  );

/** Refreshes a registered application. */
export const makeStartApplicationRefresh = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(startApplicationRefreshOperation()),
  );

/** Initiates configuration check operations against a specified application. */
export const makeStartConfigurationChecks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(startConfigurationChecksOperation()),
  );

/** Request is an operation to stop an application. */
export const makeStopApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(stopApplicationOperation()),
  );

/** Creates tag for a resource by specifying the ARN. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(tagResourceOperation()),
  );

/** Delete the tags for a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(untagResourceOperation()),
  );

/** Updates the settings of an application registered with AWS Systems Manager for SAP. */
export const makeUpdateApplicationSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmSapService)(updateApplicationSettingsOperation()),
  );

/** The makeSsmSapClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSsmSapClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(ssmSapService);
  const bindOperationPages = aws.bindOperationPages(ssmSapService);
  const listApplicationsOperationDefinition = listApplicationsOperation();
  const listComponentsOperationDefinition = listComponentsOperation();
  const listConfigurationCheckDefinitionsOperationDefinition =
    listConfigurationCheckDefinitionsOperation();
  const listConfigurationCheckOperationsOperationDefinition =
    listConfigurationCheckOperationsOperation();
  const listDatabasesOperationDefinition = listDatabasesOperation();
  const listOperationEventsOperationDefinition = listOperationEventsOperation();
  const listOperationsOperationDefinition = listOperationsOperation();
  const listSubCheckResultsOperationDefinition = listSubCheckResultsOperation();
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
    listOperationEvents: bindOperation(listOperationEventsOperationDefinition),
    /** Lists the operations performed by AWS Systems Manager for SAP. This call returns one page. Use listOperationsPages to read subsequent pages. */
    listOperations: bindOperation(listOperationsOperationDefinition),
    /** Lists the sub-check results of a specified configuration check operation. This call returns one page. Use listSubCheckResultsPages to read subsequent pages. */
    listSubCheckResults: bindOperation(listSubCheckResultsOperationDefinition),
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
    startApplicationRefresh: bindOperation(startApplicationRefreshOperation()),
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
    listComponentsPages: bindOperationPages(listComponentsOperationDefinition),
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
    listOperationsPages: bindOperationPages(listOperationsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSubCheckResultsPages: bindOperationPages(
      listSubCheckResultsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSubCheckRuleResultsPages: bindOperationPages(
      listSubCheckRuleResultsOperationDefinition,
    ),
  };
});
