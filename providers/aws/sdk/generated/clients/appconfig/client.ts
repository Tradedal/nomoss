import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsHttpBlobBody, awsHttpBlobRequest } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import {
  Empty as HttpApiSchema_Empty,
  encodeToWithHeaders as HttpApiSchema_encodeToWithHeaders,
} from "effect/http-api/HttpApiSchema";
import {
  encodeKeys as FxSchema_encodeKeys,
  toCodecStringTree as FxSchema_toCodecStringTree,
} from "effect/Schema";
import {
  assign as FxStruct_assign,
  pick as FxStruct_pick,
  renameKeys as FxStruct_renameKeys,
} from "effect/Struct";
import {
  BadRequestException as Schemas_BadRequestException,
  Configuration as Schemas_Configuration,
  ConflictException as Schemas_ConflictException,
  CreateApplicationRequest as Schemas_CreateApplicationRequest,
  CreateApplicationResponseContent as Schemas_CreateApplicationResponseContent,
  CreateConfigurationProfileRequest as Schemas_CreateConfigurationProfileRequest,
  CreateConfigurationProfileResponseContent as Schemas_CreateConfigurationProfileResponseContent,
  CreateDeploymentStrategyRequest as Schemas_CreateDeploymentStrategyRequest,
  CreateDeploymentStrategyResponseContent as Schemas_CreateDeploymentStrategyResponseContent,
  CreateEnvironmentRequest as Schemas_CreateEnvironmentRequest,
  CreateEnvironmentResponseContent as Schemas_CreateEnvironmentResponseContent,
  CreateExperimentDefinitionRequest as Schemas_CreateExperimentDefinitionRequest,
  CreateExperimentDefinitionResponseContent as Schemas_CreateExperimentDefinitionResponseContent,
  CreateExtensionAssociationRequest as Schemas_CreateExtensionAssociationRequest,
  CreateExtensionAssociationResponseContent as Schemas_CreateExtensionAssociationResponseContent,
  CreateExtensionRequest as Schemas_CreateExtensionRequest,
  CreateExtensionResponseContent as Schemas_CreateExtensionResponseContent,
  CreateHostedConfigurationVersionRequest as Schemas_CreateHostedConfigurationVersionRequest,
  DeleteApplicationRequest as Schemas_DeleteApplicationRequest,
  DeleteConfigurationProfileRequest as Schemas_DeleteConfigurationProfileRequest,
  DeleteDeploymentStrategyRequest as Schemas_DeleteDeploymentStrategyRequest,
  DeleteEnvironmentRequest as Schemas_DeleteEnvironmentRequest,
  DeleteExperimentDefinitionRequest as Schemas_DeleteExperimentDefinitionRequest,
  DeleteExtensionAssociationRequest as Schemas_DeleteExtensionAssociationRequest,
  DeleteExtensionRequest as Schemas_DeleteExtensionRequest,
  DeleteHostedConfigurationVersionRequest as Schemas_DeleteHostedConfigurationVersionRequest,
  GetAccountSettingsResponseContent as Schemas_GetAccountSettingsResponseContent,
  GetApplicationRequest as Schemas_GetApplicationRequest,
  GetApplicationResponseContent as Schemas_GetApplicationResponseContent,
  GetConfigurationProfileRequest as Schemas_GetConfigurationProfileRequest,
  GetConfigurationProfileResponseContent as Schemas_GetConfigurationProfileResponseContent,
  GetConfigurationRequest as Schemas_GetConfigurationRequest,
  GetDeploymentRequest as Schemas_GetDeploymentRequest,
  GetDeploymentResponseContent as Schemas_GetDeploymentResponseContent,
  GetDeploymentStrategyRequest as Schemas_GetDeploymentStrategyRequest,
  GetDeploymentStrategyResponseContent as Schemas_GetDeploymentStrategyResponseContent,
  GetEnvironmentRequest as Schemas_GetEnvironmentRequest,
  GetEnvironmentResponseContent as Schemas_GetEnvironmentResponseContent,
  GetExperimentDefinitionRequest as Schemas_GetExperimentDefinitionRequest,
  GetExperimentDefinitionResponseContent as Schemas_GetExperimentDefinitionResponseContent,
  GetExperimentRunRequest as Schemas_GetExperimentRunRequest,
  GetExperimentRunResponseContent as Schemas_GetExperimentRunResponseContent,
  GetExtensionAssociationRequest as Schemas_GetExtensionAssociationRequest,
  GetExtensionAssociationResponseContent as Schemas_GetExtensionAssociationResponseContent,
  GetExtensionRequest as Schemas_GetExtensionRequest,
  GetExtensionResponseContent as Schemas_GetExtensionResponseContent,
  GetHostedConfigurationVersionRequest as Schemas_GetHostedConfigurationVersionRequest,
  HostedConfigurationVersion as Schemas_HostedConfigurationVersion,
  InternalServerException as Schemas_InternalServerException,
  ListApplicationsRequest as Schemas_ListApplicationsRequest,
  ListApplicationsResponseContent as Schemas_ListApplicationsResponseContent,
  ListConfigurationProfilesRequest as Schemas_ListConfigurationProfilesRequest,
  ListConfigurationProfilesResponseContent as Schemas_ListConfigurationProfilesResponseContent,
  ListDeploymentStrategiesRequest as Schemas_ListDeploymentStrategiesRequest,
  ListDeploymentStrategiesResponseContent as Schemas_ListDeploymentStrategiesResponseContent,
  ListDeploymentsRequest as Schemas_ListDeploymentsRequest,
  ListDeploymentsResponseContent as Schemas_ListDeploymentsResponseContent,
  ListEnvironmentsRequest as Schemas_ListEnvironmentsRequest,
  ListEnvironmentsResponseContent as Schemas_ListEnvironmentsResponseContent,
  ListExperimentDefinitionsRequest as Schemas_ListExperimentDefinitionsRequest,
  ListExperimentDefinitionsResponseContent as Schemas_ListExperimentDefinitionsResponseContent,
  ListExperimentRunEventsRequest as Schemas_ListExperimentRunEventsRequest,
  ListExperimentRunEventsResponseContent as Schemas_ListExperimentRunEventsResponseContent,
  ListExperimentRunsRequest as Schemas_ListExperimentRunsRequest,
  ListExperimentRunsResponseContent as Schemas_ListExperimentRunsResponseContent,
  ListExtensionAssociationsRequest as Schemas_ListExtensionAssociationsRequest,
  ListExtensionAssociationsResponseContent as Schemas_ListExtensionAssociationsResponseContent,
  ListExtensionsRequest as Schemas_ListExtensionsRequest,
  ListExtensionsResponseContent as Schemas_ListExtensionsResponseContent,
  ListHostedConfigurationVersionsRequest as Schemas_ListHostedConfigurationVersionsRequest,
  ListHostedConfigurationVersionsResponseContent as Schemas_ListHostedConfigurationVersionsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  PayloadTooLargeException as Schemas_PayloadTooLargeException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartDeploymentRequest as Schemas_StartDeploymentRequest,
  StartDeploymentResponseContent as Schemas_StartDeploymentResponseContent,
  StartExperimentRunRequest as Schemas_StartExperimentRunRequest,
  StartExperimentRunResponseContent as Schemas_StartExperimentRunResponseContent,
  StopDeploymentRequest as Schemas_StopDeploymentRequest,
  StopDeploymentResponseContent as Schemas_StopDeploymentResponseContent,
  StopExperimentRunRequest as Schemas_StopExperimentRunRequest,
  StopExperimentRunResponseContent as Schemas_StopExperimentRunResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  Unit as Schemas_Unit,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAccountSettingsRequest as Schemas_UpdateAccountSettingsRequest,
  UpdateAccountSettingsResponseContent as Schemas_UpdateAccountSettingsResponseContent,
  UpdateApplicationRequest as Schemas_UpdateApplicationRequest,
  UpdateApplicationResponseContent as Schemas_UpdateApplicationResponseContent,
  UpdateConfigurationProfileRequest as Schemas_UpdateConfigurationProfileRequest,
  UpdateConfigurationProfileResponseContent as Schemas_UpdateConfigurationProfileResponseContent,
  UpdateDeploymentStrategyRequest as Schemas_UpdateDeploymentStrategyRequest,
  UpdateDeploymentStrategyResponseContent as Schemas_UpdateDeploymentStrategyResponseContent,
  UpdateEnvironmentRequest as Schemas_UpdateEnvironmentRequest,
  UpdateEnvironmentResponseContent as Schemas_UpdateEnvironmentResponseContent,
  UpdateExperimentDefinitionRequest as Schemas_UpdateExperimentDefinitionRequest,
  UpdateExperimentDefinitionResponseContent as Schemas_UpdateExperimentDefinitionResponseContent,
  UpdateExperimentRunRequest as Schemas_UpdateExperimentRunRequest,
  UpdateExperimentRunResponseContent as Schemas_UpdateExperimentRunResponseContent,
  UpdateExtensionAssociationRequest as Schemas_UpdateExtensionAssociationRequest,
  UpdateExtensionAssociationResponseContent as Schemas_UpdateExtensionAssociationResponseContent,
  UpdateExtensionRequest as Schemas_UpdateExtensionRequest,
  UpdateExtensionResponseContent as Schemas_UpdateExtensionResponseContent,
  ValidateConfigurationRequest as Schemas_ValidateConfigurationRequest,
} from "./schemas.js";

export const appConfigService: AwsServiceDefinition = {
  service: "com.amazonaws.appconfig#AmazonAppConfig",
  version: "2019-10-09",
  protocol: "restJson1",
  signingName: "appconfig",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://appconfig.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://appconfig.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://appconfig.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://appconfig.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://appconfig.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://appconfig.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov-global"],
        url: "https://appconfig-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://appconfig.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://appconfig-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://appconfig-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://appconfig-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://appconfig-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://appconfig-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://appconfig.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://appconfig.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://appconfig.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://appconfig.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://appconfig.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://appconfig.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://appconfig-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://appconfig-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://appconfig-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://appconfig-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://appconfig-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://appconfig-fips.{region}.api.amazonwebservices.eu",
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

const appConfigErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const appConfigErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const appConfigErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const appConfigErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const appConfigErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const appConfigErrorPayloadTooLargeException = {
  name: "PayloadTooLargeException",
  retryable: null,
  schema: Schemas_PayloadTooLargeException,
};

const createApplicationOperation = () =>
  ({
    name: "CreateApplication",
    method: "POST",
    path: "/applications",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateApplicationRequest.mapFields(
        FxStruct_pick(["Description", "Tags", "Name"]),
      ),
    },
    input: Schemas_CreateApplicationRequest,
    output: Schemas_CreateApplicationResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
      appConfigErrorServiceQuotaExceededException,
    ],
  }) as const;

const createConfigurationProfileOperation = () =>
  ({
    name: "CreateConfigurationProfile",
    method: "POST",
    path: "/applications/:ApplicationId/configurationprofiles",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateConfigurationProfileRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      payload: Schemas_CreateConfigurationProfileRequest.mapFields(
        FxStruct_pick([
          "LocationUri",
          "Type",
          "KmsKeyIdentifier",
          "Description",
          "Validators",
          "RetrievalRoleArn",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateConfigurationProfileRequest,
    output: Schemas_CreateConfigurationProfileResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
      appConfigErrorServiceQuotaExceededException,
    ],
  }) as const;

const createDeploymentStrategyOperation = () =>
  ({
    name: "CreateDeploymentStrategy",
    method: "POST",
    path: "/deploymentstrategies",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateDeploymentStrategyRequest.mapFields(
        FxStruct_pick([
          "ReplicateTo",
          "GrowthType",
          "Description",
          "DeploymentDurationInMinutes",
          "GrowthFactor",
          "FinalBakeTimeInMinutes",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateDeploymentStrategyRequest,
    output: Schemas_CreateDeploymentStrategyResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
      appConfigErrorServiceQuotaExceededException,
    ],
  }) as const;

const createEnvironmentOperation = () =>
  ({
    name: "CreateEnvironment",
    method: "POST",
    path: "/applications/:ApplicationId/environments",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateEnvironmentRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      payload: Schemas_CreateEnvironmentRequest.mapFields(
        FxStruct_pick(["Description", "Monitors", "Tags", "Name"]),
      ),
    },
    input: Schemas_CreateEnvironmentRequest,
    output: Schemas_CreateEnvironmentResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
      appConfigErrorServiceQuotaExceededException,
    ],
  }) as const;

const createExperimentDefinitionOperation = () =>
  ({
    name: "CreateExperimentDefinition",
    method: "POST",
    path: "/applications/:ApplicationIdentifier/experimentdefinitions",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateExperimentDefinitionRequest.mapFields(
        FxStruct_pick(["ApplicationIdentifier"]),
      ),
      payload: Schemas_CreateExperimentDefinitionRequest.mapFields(
        FxStruct_pick([
          "ConfigurationProfileIdentifier",
          "Control",
          "EnvironmentIdentifier",
          "AudienceDescription",
          "FlagKey",
          "LaunchCriteria",
          "Treatments",
          "AudienceRule",
          "Hypothesis",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateExperimentDefinitionRequest,
    output: Schemas_CreateExperimentDefinitionResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorConflictException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
      appConfigErrorServiceQuotaExceededException,
    ],
  }) as const;

const createExtensionOperation = () =>
  ({
    name: "CreateExtension",
    method: "POST",
    path: "/extensions",
    rest: {
      status: 201,
    },
    requestFields: {
      headers: Schemas_CreateExtensionRequest.mapFields(
        FxStruct_pick(["LatestVersionNumber"]),
      ).pipe(
        FxSchema_encodeKeys({
          LatestVersionNumber: "Latest-Version-Number",
        }),
      ),
      payload: Schemas_CreateExtensionRequest.mapFields(
        FxStruct_pick(["Description", "Parameters", "Actions", "Tags", "Name"]),
      ),
    },
    input: Schemas_CreateExtensionRequest,
    output: Schemas_CreateExtensionResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorConflictException,
      appConfigErrorInternalServerException,
      appConfigErrorServiceQuotaExceededException,
    ],
  }) as const;

const createExtensionAssociationOperation = () =>
  ({
    name: "CreateExtensionAssociation",
    method: "POST",
    path: "/extensionassociations",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateExtensionAssociationRequest.mapFields(
        FxStruct_pick([
          "ResourceIdentifier",
          "Parameters",
          "ExtensionIdentifier",
          "ExtensionVersionNumber",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateExtensionAssociationRequest,
    output: Schemas_CreateExtensionAssociationResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
      appConfigErrorServiceQuotaExceededException,
    ],
  }) as const;

const createHostedConfigurationVersionOperation = () =>
  ({
    name: "CreateHostedConfigurationVersion",
    method: "POST",
    path: "/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId/hostedconfigurationversions",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateHostedConfigurationVersionRequest.mapFields(
        FxStruct_pick(["ConfigurationProfileId", "ApplicationId"]),
      ),
      headers: Schemas_CreateHostedConfigurationVersionRequest.mapFields(
        FxStruct_pick([
          "Description",
          "ContentType",
          "LatestVersionNumber",
          "VersionLabel",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          ContentType: "Content-Type",
          LatestVersionNumber: "Latest-Version-Number",
        }),
      ),
      payload: awsHttpBlobRequest(
        Schemas_CreateHostedConfigurationVersionRequest,
        (value) => value.Content,
        "application/octet-stream",
      ),
    },
    input: Schemas_CreateHostedConfigurationVersionRequest,
    output: Schemas_HostedConfigurationVersion.pipe(
      HttpApiSchema_encodeToWithHeaders(
        {
          body: awsHttpBlobBody("Content", "application/octet-stream"),
          headers: {
            "application-id": FxSchema_toCodecStringTree(
              Schemas_HostedConfigurationVersion.fields.ApplicationId,
            ),
            "configuration-profile-id": FxSchema_toCodecStringTree(
              Schemas_HostedConfigurationVersion.fields.ConfigurationProfileId,
            ),
            "version-number": FxSchema_toCodecStringTree(
              Schemas_HostedConfigurationVersion.fields.VersionNumber,
            ),
            description: FxSchema_toCodecStringTree(
              Schemas_HostedConfigurationVersion.fields.Description,
            ),
            "content-type": FxSchema_toCodecStringTree(
              Schemas_HostedConfigurationVersion.fields.ContentType,
            ),
            versionlabel: FxSchema_toCodecStringTree(
              Schemas_HostedConfigurationVersion.fields.VersionLabel,
            ),
            kmskeyarn: FxSchema_toCodecStringTree(
              Schemas_HostedConfigurationVersion.fields.KmsKeyArn,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct_assign(
              response.body,
              FxStruct_renameKeys(response.headers, {
                "application-id": "ApplicationId",
                "configuration-profile-id": "ConfigurationProfileId",
                "version-number": "VersionNumber",
                description: "Description",
                "content-type": "ContentType",
                versionlabel: "VersionLabel",
                kmskeyarn: "KmsKeyArn",
              }),
            ),
          encode: (value) => ({
            body: FxStruct_pick(value, ["Content"]),
            headers: FxStruct_renameKeys(value, {
              ApplicationId: "application-id",
              ConfigurationProfileId: "configuration-profile-id",
              VersionNumber: "version-number",
              Description: "description",
              ContentType: "content-type",
              VersionLabel: "versionlabel",
              KmsKeyArn: "kmskeyarn",
            }),
          }),
        },
      ),
    ),
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorConflictException,
      appConfigErrorInternalServerException,
      appConfigErrorPayloadTooLargeException,
      appConfigErrorResourceNotFoundException,
      appConfigErrorServiceQuotaExceededException,
    ],
  }) as const;

const deleteApplicationOperation = () =>
  ({
    name: "DeleteApplication",
    method: "DELETE",
    path: "/applications/:ApplicationId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteApplicationRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
    },
    input: Schemas_DeleteApplicationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const deleteConfigurationProfileOperation = () =>
  ({
    name: "DeleteConfigurationProfile",
    method: "DELETE",
    path: "/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteConfigurationProfileRequest.mapFields(
        FxStruct_pick(["ConfigurationProfileId", "ApplicationId"]),
      ),
      headers: Schemas_DeleteConfigurationProfileRequest.mapFields(
        FxStruct_pick(["DeletionProtectionCheck"]),
      ).pipe(
        FxSchema_encodeKeys({
          DeletionProtectionCheck: "x-amzn-deletion-protection-check",
        }),
      ),
    },
    input: Schemas_DeleteConfigurationProfileRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorConflictException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const deleteDeploymentStrategyOperation = () =>
  ({
    name: "DeleteDeploymentStrategy",
    method: "DELETE",
    path: "/deployementstrategies/:DeploymentStrategyId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteDeploymentStrategyRequest.mapFields(
        FxStruct_pick(["DeploymentStrategyId"]),
      ),
    },
    input: Schemas_DeleteDeploymentStrategyRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const deleteEnvironmentOperation = () =>
  ({
    name: "DeleteEnvironment",
    method: "DELETE",
    path: "/applications/:ApplicationId/environments/:EnvironmentId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteEnvironmentRequest.mapFields(
        FxStruct_pick(["EnvironmentId", "ApplicationId"]),
      ),
      headers: Schemas_DeleteEnvironmentRequest.mapFields(
        FxStruct_pick(["DeletionProtectionCheck"]),
      ).pipe(
        FxSchema_encodeKeys({
          DeletionProtectionCheck: "x-amzn-deletion-protection-check",
        }),
      ),
    },
    input: Schemas_DeleteEnvironmentRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorConflictException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const deleteExperimentDefinitionOperation = () =>
  ({
    name: "DeleteExperimentDefinition",
    method: "DELETE",
    path: "/applications/:ApplicationIdentifier/experimentdefinitions/:ExperimentDefinitionIdentifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteExperimentDefinitionRequest.mapFields(
        FxStruct_pick([
          "ApplicationIdentifier",
          "ExperimentDefinitionIdentifier",
        ]),
      ),
      query: Schemas_DeleteExperimentDefinitionRequest.mapFields(
        FxStruct_pick(["DeleteType"]),
      ).pipe(
        FxSchema_encodeKeys({
          DeleteType: "delete_type",
        }),
      ),
    },
    input: Schemas_DeleteExperimentDefinitionRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorConflictException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const deleteExtensionOperation = () =>
  ({
    name: "DeleteExtension",
    method: "DELETE",
    path: "/extensions/:ExtensionIdentifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteExtensionRequest.mapFields(
        FxStruct_pick(["ExtensionIdentifier"]),
      ),
      query: Schemas_DeleteExtensionRequest.mapFields(
        FxStruct_pick(["VersionNumber"]),
      ).pipe(
        FxSchema_encodeKeys({
          VersionNumber: "version",
        }),
      ),
    },
    input: Schemas_DeleteExtensionRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const deleteExtensionAssociationOperation = () =>
  ({
    name: "DeleteExtensionAssociation",
    method: "DELETE",
    path: "/extensionassociations/:ExtensionAssociationId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteExtensionAssociationRequest.mapFields(
        FxStruct_pick(["ExtensionAssociationId"]),
      ),
    },
    input: Schemas_DeleteExtensionAssociationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const deleteHostedConfigurationVersionOperation = () =>
  ({
    name: "DeleteHostedConfigurationVersion",
    method: "DELETE",
    path: "/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId/hostedconfigurationversions/:VersionNumber",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteHostedConfigurationVersionRequest.mapFields(
        FxStruct_pick([
          "ConfigurationProfileId",
          "ApplicationId",
          "VersionNumber",
        ]),
      ),
    },
    input: Schemas_DeleteHostedConfigurationVersionRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const getAccountSettingsOperation = () =>
  ({
    name: "GetAccountSettings",
    method: "GET",
    path: "/settings",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_Unit,
    output: Schemas_GetAccountSettingsResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
    ],
  }) as const;

const getApplicationOperation = () =>
  ({
    name: "GetApplication",
    method: "GET",
    path: "/applications/:ApplicationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetApplicationRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
    },
    input: Schemas_GetApplicationRequest,
    output: Schemas_GetApplicationResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const getConfigurationOperation = () =>
  ({
    name: "GetConfiguration",
    method: "GET",
    path: "/applications/:Application/environments/:Environment/configurations/:Configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetConfigurationRequest.mapFields(
        FxStruct_pick(["Configuration", "Environment", "Application"]),
      ),
      query: Schemas_GetConfigurationRequest.mapFields(
        FxStruct_pick(["ClientId", "ClientConfigurationVersion"]),
      ).pipe(
        FxSchema_encodeKeys({
          ClientId: "client_id",
          ClientConfigurationVersion: "client_configuration_version",
        }),
      ),
    },
    input: Schemas_GetConfigurationRequest,
    output: Schemas_Configuration.pipe(
      HttpApiSchema_encodeToWithHeaders(
        {
          body: awsHttpBlobBody("Content", "application/octet-stream"),
          headers: {
            "configuration-version": FxSchema_toCodecStringTree(
              Schemas_Configuration.fields.ConfigurationVersion,
            ),
            "content-type": FxSchema_toCodecStringTree(
              Schemas_Configuration.fields.ContentType,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct_assign(
              response.body,
              FxStruct_renameKeys(response.headers, {
                "configuration-version": "ConfigurationVersion",
                "content-type": "ContentType",
              }),
            ),
          encode: (value) => ({
            body: FxStruct_pick(value, ["Content"]),
            headers: FxStruct_renameKeys(value, {
              ConfigurationVersion: "configuration-version",
              ContentType: "content-type",
            }),
          }),
        },
      ),
    ),
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const getConfigurationProfileOperation = () =>
  ({
    name: "GetConfigurationProfile",
    method: "GET",
    path: "/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetConfigurationProfileRequest.mapFields(
        FxStruct_pick(["ConfigurationProfileId", "ApplicationId"]),
      ),
    },
    input: Schemas_GetConfigurationProfileRequest,
    output: Schemas_GetConfigurationProfileResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const getDeploymentOperation = () =>
  ({
    name: "GetDeployment",
    method: "GET",
    path: "/applications/:ApplicationId/environments/:EnvironmentId/deployments/:DeploymentNumber",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDeploymentRequest.mapFields(
        FxStruct_pick(["EnvironmentId", "DeploymentNumber", "ApplicationId"]),
      ),
    },
    input: Schemas_GetDeploymentRequest,
    output: Schemas_GetDeploymentResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const getDeploymentStrategyOperation = () =>
  ({
    name: "GetDeploymentStrategy",
    method: "GET",
    path: "/deploymentstrategies/:DeploymentStrategyId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDeploymentStrategyRequest.mapFields(
        FxStruct_pick(["DeploymentStrategyId"]),
      ),
    },
    input: Schemas_GetDeploymentStrategyRequest,
    output: Schemas_GetDeploymentStrategyResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const getEnvironmentOperation = () =>
  ({
    name: "GetEnvironment",
    method: "GET",
    path: "/applications/:ApplicationId/environments/:EnvironmentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetEnvironmentRequest.mapFields(
        FxStruct_pick(["EnvironmentId", "ApplicationId"]),
      ),
    },
    input: Schemas_GetEnvironmentRequest,
    output: Schemas_GetEnvironmentResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const getExperimentDefinitionOperation = () =>
  ({
    name: "GetExperimentDefinition",
    method: "GET",
    path: "/applications/:ApplicationIdentifier/experimentdefinitions/:ExperimentDefinitionIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetExperimentDefinitionRequest.mapFields(
        FxStruct_pick([
          "ApplicationIdentifier",
          "ExperimentDefinitionIdentifier",
        ]),
      ),
    },
    input: Schemas_GetExperimentDefinitionRequest,
    output: Schemas_GetExperimentDefinitionResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const getExperimentRunOperation = () =>
  ({
    name: "GetExperimentRun",
    method: "GET",
    path: "/applications/:ApplicationIdentifier/experimentdefinitions/:ExperimentDefinitionIdentifier/experimentruns/:Run",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetExperimentRunRequest.mapFields(
        FxStruct_pick([
          "Run",
          "ApplicationIdentifier",
          "ExperimentDefinitionIdentifier",
        ]),
      ),
    },
    input: Schemas_GetExperimentRunRequest,
    output: Schemas_GetExperimentRunResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const getExtensionOperation = () =>
  ({
    name: "GetExtension",
    method: "GET",
    path: "/extensions/:ExtensionIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetExtensionRequest.mapFields(
        FxStruct_pick(["ExtensionIdentifier"]),
      ),
      query: Schemas_GetExtensionRequest.mapFields(
        FxStruct_pick(["VersionNumber"]),
      ).pipe(
        FxSchema_encodeKeys({
          VersionNumber: "version_number",
        }),
      ),
    },
    input: Schemas_GetExtensionRequest,
    output: Schemas_GetExtensionResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const getExtensionAssociationOperation = () =>
  ({
    name: "GetExtensionAssociation",
    method: "GET",
    path: "/extensionassociations/:ExtensionAssociationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetExtensionAssociationRequest.mapFields(
        FxStruct_pick(["ExtensionAssociationId"]),
      ),
    },
    input: Schemas_GetExtensionAssociationRequest,
    output: Schemas_GetExtensionAssociationResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const getHostedConfigurationVersionOperation = () =>
  ({
    name: "GetHostedConfigurationVersion",
    method: "GET",
    path: "/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId/hostedconfigurationversions/:VersionNumber",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetHostedConfigurationVersionRequest.mapFields(
        FxStruct_pick([
          "ConfigurationProfileId",
          "ApplicationId",
          "VersionNumber",
        ]),
      ),
    },
    input: Schemas_GetHostedConfigurationVersionRequest,
    output: Schemas_HostedConfigurationVersion.pipe(
      HttpApiSchema_encodeToWithHeaders(
        {
          body: awsHttpBlobBody("Content", "application/octet-stream"),
          headers: {
            "application-id": FxSchema_toCodecStringTree(
              Schemas_HostedConfigurationVersion.fields.ApplicationId,
            ),
            "configuration-profile-id": FxSchema_toCodecStringTree(
              Schemas_HostedConfigurationVersion.fields.ConfigurationProfileId,
            ),
            "version-number": FxSchema_toCodecStringTree(
              Schemas_HostedConfigurationVersion.fields.VersionNumber,
            ),
            description: FxSchema_toCodecStringTree(
              Schemas_HostedConfigurationVersion.fields.Description,
            ),
            "content-type": FxSchema_toCodecStringTree(
              Schemas_HostedConfigurationVersion.fields.ContentType,
            ),
            versionlabel: FxSchema_toCodecStringTree(
              Schemas_HostedConfigurationVersion.fields.VersionLabel,
            ),
            kmskeyarn: FxSchema_toCodecStringTree(
              Schemas_HostedConfigurationVersion.fields.KmsKeyArn,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct_assign(
              response.body,
              FxStruct_renameKeys(response.headers, {
                "application-id": "ApplicationId",
                "configuration-profile-id": "ConfigurationProfileId",
                "version-number": "VersionNumber",
                description: "Description",
                "content-type": "ContentType",
                versionlabel: "VersionLabel",
                kmskeyarn: "KmsKeyArn",
              }),
            ),
          encode: (value) => ({
            body: FxStruct_pick(value, ["Content"]),
            headers: FxStruct_renameKeys(value, {
              ApplicationId: "application-id",
              ConfigurationProfileId: "configuration-profile-id",
              VersionNumber: "version-number",
              Description: "description",
              ContentType: "content-type",
              VersionLabel: "versionlabel",
              KmsKeyArn: "kmskeyarn",
            }),
          }),
        },
      ),
    ),
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const listApplicationsOperation = () =>
  ({
    name: "ListApplications",
    method: "GET",
    path: "/applications",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListApplicationsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next_token",
          MaxResults: "max_results",
        }),
      ),
    },
    input: Schemas_ListApplicationsRequest,
    output: Schemas_ListApplicationsResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
    ],
  }) as const;

const listConfigurationProfilesOperation = () =>
  ({
    name: "ListConfigurationProfiles",
    method: "GET",
    path: "/applications/:ApplicationId/configurationprofiles",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListConfigurationProfilesRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      query: Schemas_ListConfigurationProfilesRequest.mapFields(
        FxStruct_pick(["Type", "NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          Type: "type",
          NextToken: "next_token",
          MaxResults: "max_results",
        }),
      ),
    },
    input: Schemas_ListConfigurationProfilesRequest,
    output: Schemas_ListConfigurationProfilesResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const listDeploymentStrategiesOperation = () =>
  ({
    name: "ListDeploymentStrategies",
    method: "GET",
    path: "/deploymentstrategies",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDeploymentStrategiesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next_token",
          MaxResults: "max_results",
        }),
      ),
    },
    input: Schemas_ListDeploymentStrategiesRequest,
    output: Schemas_ListDeploymentStrategiesResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
    ],
  }) as const;

const listDeploymentsOperation = () =>
  ({
    name: "ListDeployments",
    method: "GET",
    path: "/applications/:ApplicationId/environments/:EnvironmentId/deployments",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDeploymentsRequest.mapFields(
        FxStruct_pick(["EnvironmentId", "ApplicationId"]),
      ),
      query: Schemas_ListDeploymentsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next_token",
          MaxResults: "max_results",
        }),
      ),
    },
    input: Schemas_ListDeploymentsRequest,
    output: Schemas_ListDeploymentsResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const listEnvironmentsOperation = () =>
  ({
    name: "ListEnvironments",
    method: "GET",
    path: "/applications/:ApplicationId/environments",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListEnvironmentsRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      query: Schemas_ListEnvironmentsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next_token",
          MaxResults: "max_results",
        }),
      ),
    },
    input: Schemas_ListEnvironmentsRequest,
    output: Schemas_ListEnvironmentsResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const listExperimentDefinitionsOperation = () =>
  ({
    name: "ListExperimentDefinitions",
    method: "GET",
    path: "/experimentdefinitions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListExperimentDefinitionsRequest.mapFields(
        FxStruct_pick([
          "ConfigurationProfileIdentifier",
          "Status",
          "EnvironmentIdentifier",
          "NextToken",
          "MaxResults",
          "ApplicationIdentifier",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          ConfigurationProfileIdentifier: "configuration_profile_identifier",
          Status: "status",
          EnvironmentIdentifier: "environment_identifier",
          NextToken: "next_token",
          MaxResults: "max_results",
          ApplicationIdentifier: "application_identifier",
        }),
      ),
    },
    input: Schemas_ListExperimentDefinitionsRequest,
    output: Schemas_ListExperimentDefinitionsResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const listExperimentRunEventsOperation = () =>
  ({
    name: "ListExperimentRunEvents",
    method: "GET",
    path: "/applications/:ApplicationIdentifier/experimentdefinitions/:ExperimentDefinitionIdentifier/experimentruns/:Run/events",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListExperimentRunEventsRequest.mapFields(
        FxStruct_pick([
          "Run",
          "ApplicationIdentifier",
          "ExperimentDefinitionIdentifier",
        ]),
      ),
      query: Schemas_ListExperimentRunEventsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next_token",
          MaxResults: "max_results",
        }),
      ),
    },
    input: Schemas_ListExperimentRunEventsRequest,
    output: Schemas_ListExperimentRunEventsResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const listExperimentRunsOperation = () =>
  ({
    name: "ListExperimentRuns",
    method: "GET",
    path: "/applications/:ApplicationIdentifier/experimentdefinitions/:ExperimentDefinitionIdentifier/experimentruns",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListExperimentRunsRequest.mapFields(
        FxStruct_pick([
          "ApplicationIdentifier",
          "ExperimentDefinitionIdentifier",
        ]),
      ),
      query: Schemas_ListExperimentRunsRequest.mapFields(
        FxStruct_pick(["Status", "NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          Status: "status",
          NextToken: "next_token",
          MaxResults: "max_results",
        }),
      ),
    },
    input: Schemas_ListExperimentRunsRequest,
    output: Schemas_ListExperimentRunsResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const listExtensionAssociationsOperation = () =>
  ({
    name: "ListExtensionAssociations",
    method: "GET",
    path: "/extensionassociations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListExtensionAssociationsRequest.mapFields(
        FxStruct_pick([
          "ResourceIdentifier",
          "NextToken",
          "MaxResults",
          "ExtensionIdentifier",
          "ExtensionVersionNumber",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          ResourceIdentifier: "resource_identifier",
          NextToken: "next_token",
          MaxResults: "max_results",
          ExtensionIdentifier: "extension_identifier",
          ExtensionVersionNumber: "extension_version_number",
        }),
      ),
    },
    input: Schemas_ListExtensionAssociationsRequest,
    output: Schemas_ListExtensionAssociationsResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
    ],
  }) as const;

const listExtensionsOperation = () =>
  ({
    name: "ListExtensions",
    method: "GET",
    path: "/extensions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListExtensionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "Name"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next_token",
          MaxResults: "max_results",
          Name: "name",
        }),
      ),
    },
    input: Schemas_ListExtensionsRequest,
    output: Schemas_ListExtensionsResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
    ],
  }) as const;

const listHostedConfigurationVersionsOperation = () =>
  ({
    name: "ListHostedConfigurationVersions",
    method: "GET",
    path: "/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId/hostedconfigurationversions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListHostedConfigurationVersionsRequest.mapFields(
        FxStruct_pick(["ConfigurationProfileId", "ApplicationId"]),
      ),
      query: Schemas_ListHostedConfigurationVersionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "VersionLabel"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next_token",
          MaxResults: "max_results",
          VersionLabel: "version_label",
        }),
      ),
    },
    input: Schemas_ListHostedConfigurationVersionsRequest,
    output: Schemas_ListHostedConfigurationVersionsResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const startDeploymentOperation = () =>
  ({
    name: "StartDeployment",
    method: "POST",
    path: "/applications/:ApplicationId/environments/:EnvironmentId/deployments",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_StartDeploymentRequest.mapFields(
        FxStruct_pick(["EnvironmentId", "ApplicationId"]),
      ),
      payload: Schemas_StartDeploymentRequest.mapFields(
        FxStruct_pick([
          "DeploymentStrategyId",
          "ConfigurationProfileId",
          "KmsKeyIdentifier",
          "Description",
          "ConfigurationVersion",
          "LatestDeploymentNumber",
          "DynamicExtensionParameters",
          "Tags",
        ]),
      ),
    },
    input: Schemas_StartDeploymentRequest,
    output: Schemas_StartDeploymentResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorConflictException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const startExperimentRunOperation = () =>
  ({
    name: "StartExperimentRun",
    method: "POST",
    path: "/applications/:ApplicationIdentifier/experimentdefinitions/:ExperimentDefinitionIdentifier/experimentruns",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_StartExperimentRunRequest.mapFields(
        FxStruct_pick([
          "ApplicationIdentifier",
          "ExperimentDefinitionIdentifier",
        ]),
      ),
      payload: Schemas_StartExperimentRunRequest.mapFields(
        FxStruct_pick([
          "Description",
          "TreatmentOverrides",
          "DeploymentParameters",
          "ExposurePercentage",
          "Tags",
        ]),
      ),
    },
    input: Schemas_StartExperimentRunRequest,
    output: Schemas_StartExperimentRunResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorConflictException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const stopDeploymentOperation = () =>
  ({
    name: "StopDeployment",
    method: "DELETE",
    path: "/applications/:ApplicationId/environments/:EnvironmentId/deployments/:DeploymentNumber",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_StopDeploymentRequest.mapFields(
        FxStruct_pick(["EnvironmentId", "DeploymentNumber", "ApplicationId"]),
      ),
      headers: Schemas_StopDeploymentRequest.mapFields(
        FxStruct_pick(["AllowRevert"]),
      ).pipe(
        FxSchema_encodeKeys({
          AllowRevert: "Allow-Revert",
        }),
      ),
    },
    input: Schemas_StopDeploymentRequest,
    output: Schemas_StopDeploymentResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const stopExperimentRunOperation = () =>
  ({
    name: "StopExperimentRun",
    method: "PATCH",
    path: "/applications/:ApplicationIdentifier/experimentdefinitions/:ExperimentDefinitionIdentifier/experimentruns/:Run/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StopExperimentRunRequest.mapFields(
        FxStruct_pick([
          "Run",
          "ApplicationIdentifier",
          "ExperimentDefinitionIdentifier",
        ]),
      ),
      payload: Schemas_StopExperimentRunRequest.mapFields(
        FxStruct_pick(["DeploymentParameters", "Result"]),
      ),
    },
    input: Schemas_StopExperimentRunRequest,
    output: Schemas_StopExperimentRunResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorConflictException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:ResourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["Tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:ResourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["TagKeys"]),
      ).pipe(
        FxSchema_encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const updateAccountSettingsOperation = () =>
  ({
    name: "UpdateAccountSettings",
    method: "PATCH",
    path: "/settings",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateAccountSettingsRequest.mapFields(
        FxStruct_pick(["VendedMetrics", "DeletionProtection"]),
      ),
    },
    input: Schemas_UpdateAccountSettingsRequest,
    output: Schemas_UpdateAccountSettingsResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
    ],
  }) as const;

const updateApplicationOperation = () =>
  ({
    name: "UpdateApplication",
    method: "PATCH",
    path: "/applications/:ApplicationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateApplicationRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      payload: Schemas_UpdateApplicationRequest.mapFields(
        FxStruct_pick(["Description", "Name"]),
      ),
    },
    input: Schemas_UpdateApplicationRequest,
    output: Schemas_UpdateApplicationResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const updateConfigurationProfileOperation = () =>
  ({
    name: "UpdateConfigurationProfile",
    method: "PATCH",
    path: "/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateConfigurationProfileRequest.mapFields(
        FxStruct_pick(["ConfigurationProfileId", "ApplicationId"]),
      ),
      payload: Schemas_UpdateConfigurationProfileRequest.mapFields(
        FxStruct_pick([
          "KmsKeyIdentifier",
          "Description",
          "Validators",
          "RetrievalRoleArn",
          "Name",
        ]),
      ),
    },
    input: Schemas_UpdateConfigurationProfileRequest,
    output: Schemas_UpdateConfigurationProfileResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const updateDeploymentStrategyOperation = () =>
  ({
    name: "UpdateDeploymentStrategy",
    method: "PATCH",
    path: "/deploymentstrategies/:DeploymentStrategyId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateDeploymentStrategyRequest.mapFields(
        FxStruct_pick(["DeploymentStrategyId"]),
      ),
      payload: Schemas_UpdateDeploymentStrategyRequest.mapFields(
        FxStruct_pick([
          "GrowthType",
          "Description",
          "DeploymentDurationInMinutes",
          "GrowthFactor",
          "FinalBakeTimeInMinutes",
        ]),
      ),
    },
    input: Schemas_UpdateDeploymentStrategyRequest,
    output: Schemas_UpdateDeploymentStrategyResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const updateEnvironmentOperation = () =>
  ({
    name: "UpdateEnvironment",
    method: "PATCH",
    path: "/applications/:ApplicationId/environments/:EnvironmentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateEnvironmentRequest.mapFields(
        FxStruct_pick(["EnvironmentId", "ApplicationId"]),
      ),
      payload: Schemas_UpdateEnvironmentRequest.mapFields(
        FxStruct_pick(["Description", "Monitors", "Name"]),
      ),
    },
    input: Schemas_UpdateEnvironmentRequest,
    output: Schemas_UpdateEnvironmentResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const updateExperimentDefinitionOperation = () =>
  ({
    name: "UpdateExperimentDefinition",
    method: "PATCH",
    path: "/applications/:ApplicationIdentifier/experimentdefinitions/:ExperimentDefinitionIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateExperimentDefinitionRequest.mapFields(
        FxStruct_pick([
          "ApplicationIdentifier",
          "ExperimentDefinitionIdentifier",
        ]),
      ),
      payload: Schemas_UpdateExperimentDefinitionRequest.mapFields(
        FxStruct_pick([
          "Control",
          "AudienceDescription",
          "LaunchCriteria",
          "Treatments",
          "AudienceRule",
          "Hypothesis",
        ]),
      ),
    },
    input: Schemas_UpdateExperimentDefinitionRequest,
    output: Schemas_UpdateExperimentDefinitionResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorConflictException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const updateExperimentRunOperation = () =>
  ({
    name: "UpdateExperimentRun",
    method: "PATCH",
    path: "/applications/:ApplicationIdentifier/experimentdefinitions/:ExperimentDefinitionIdentifier/experimentruns/:Run/update",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateExperimentRunRequest.mapFields(
        FxStruct_pick([
          "Run",
          "ApplicationIdentifier",
          "ExperimentDefinitionIdentifier",
        ]),
      ),
      payload: Schemas_UpdateExperimentRunRequest.mapFields(
        FxStruct_pick([
          "Description",
          "TreatmentOverrides",
          "DeploymentParameters",
          "ExposurePercentage",
        ]),
      ),
    },
    input: Schemas_UpdateExperimentRunRequest,
    output: Schemas_UpdateExperimentRunResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorConflictException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const updateExtensionOperation = () =>
  ({
    name: "UpdateExtension",
    method: "PATCH",
    path: "/extensions/:ExtensionIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateExtensionRequest.mapFields(
        FxStruct_pick(["ExtensionIdentifier"]),
      ),
      payload: Schemas_UpdateExtensionRequest.mapFields(
        FxStruct_pick([
          "Description",
          "Parameters",
          "Actions",
          "VersionNumber",
        ]),
      ),
    },
    input: Schemas_UpdateExtensionRequest,
    output: Schemas_UpdateExtensionResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorConflictException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const updateExtensionAssociationOperation = () =>
  ({
    name: "UpdateExtensionAssociation",
    method: "PATCH",
    path: "/extensionassociations/:ExtensionAssociationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateExtensionAssociationRequest.mapFields(
        FxStruct_pick(["ExtensionAssociationId"]),
      ),
      payload: Schemas_UpdateExtensionAssociationRequest.mapFields(
        FxStruct_pick(["Parameters"]),
      ),
    },
    input: Schemas_UpdateExtensionAssociationRequest,
    output: Schemas_UpdateExtensionAssociationResponseContent,
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

const validateConfigurationOperation = () =>
  ({
    name: "ValidateConfiguration",
    method: "POST",
    path: "/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId/validators",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_ValidateConfigurationRequest.mapFields(
        FxStruct_pick(["ConfigurationProfileId", "ApplicationId"]),
      ),
      query: Schemas_ValidateConfigurationRequest.mapFields(
        FxStruct_pick(["ConfigurationVersion"]),
      ).pipe(
        FxSchema_encodeKeys({
          ConfigurationVersion: "configuration_version",
        }),
      ),
    },
    input: Schemas_ValidateConfigurationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      appConfigErrorBadRequestException,
      appConfigErrorInternalServerException,
      appConfigErrorResourceNotFoundException,
    ],
  }) as const;

/** Creates an application. In AppConfig, an application is simply an organizational construct like a folder. This organizational construct has a relationship with some unit of executable code. For example, you could create an application called MyMobileApp to organize and manage configuration data for a mobile application installed by your users. */
export const makeCreateApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(createApplicationOperation()),
  );

/** Creates a configuration profile, which is information that enables AppConfig to access the configuration source. Valid configuration sources include the following: */
export const makeCreateConfigurationProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(createConfigurationProfileOperation()),
  );

/** Creates a deployment strategy that defines important criteria for rolling out your configuration to the designated targets. A deployment strategy includes the overall duration required, a percentage of targets to receive the deployment during each interval, an algorithm that defines how percentage grows, and bake time. */
export const makeCreateDeploymentStrategy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(createDeploymentStrategyOperation()),
  );

/** Creates an environment. For each application, you define one or more environments. An environment is a deployment group of AppConfig targets, such as applications in a Beta or Production environment. You can also define environments for application subcomponents such as the Web, Mobile and Back-end components for your application. You can configure Amazon CloudWatch alarms for each environment. The system monitors alarms during a configuration deployment. If an alarm is triggered, the system rolls back the configuration. */
export const makeCreateEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(createEnvironmentOperation()),
  );

/** Creates an experiment definition in AppConfig. An experiment definition describes the purpose, scope, and operational configuration of an experiment, including the target audience, feature flag, and treatment configurations. */
export const makeCreateExperimentDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(createExperimentDefinitionOperation()),
  );

/** Creates an AppConfig extension. An extension augments your ability to inject logic or behavior at different points during the AppConfig workflow of creating or deploying a configuration. */
export const makeCreateExtension = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(createExtensionOperation()),
  );

/** When you create an extension or configure an Amazon Web Services authored extension, you associate the extension with an AppConfig application, environment, or configuration profile. For example, you can choose to run the AppConfig deployment events to Amazon SNS Amazon Web Services authored extension and receive notifications on an Amazon SNS topic anytime a configuration deployment is started for a specific application. Defining which extension to associate with an AppConfig resource is called an extension association. An extension association is a specified relationship between an extension and an AppConfig resource, such as an application or a configuration profile. For more information about extensions and associations, see Extending workflows in the AppConfig User Guide. */
export const makeCreateExtensionAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(createExtensionAssociationOperation()),
  );

/** Creates a new configuration in the AppConfig hosted configuration store. If you're creating a feature flag, we recommend you familiarize yourself with the JSON schema for feature flag data. For more information, see Type reference for AWS.AppConfig.FeatureFlags in the AppConfig User Guide. */
export const makeCreateHostedConfigurationVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(
      createHostedConfigurationVersionOperation(),
    ),
  );

/** Deletes an application. Success means AWS accepted the request. */
export const makeDeleteApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(deleteApplicationOperation()),
  );

/** Deletes a configuration profile. Success means AWS accepted the request. */
export const makeDeleteConfigurationProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(deleteConfigurationProfileOperation()),
  );

/** Deletes a deployment strategy. Success means AWS accepted the request. */
export const makeDeleteDeploymentStrategy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(deleteDeploymentStrategyOperation()),
  );

/** Deletes an environment. Success means AWS accepted the request. */
export const makeDeleteEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(deleteEnvironmentOperation()),
  );

/** Deletes an experiment definition. You can archive the definition to hide it from the active list while preserving it for future reference, or permanently delete it along with all associated run history. Success means AWS accepted the request. */
export const makeDeleteExperimentDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(deleteExperimentDefinitionOperation()),
  );

/** Deletes an AppConfig extension. You must delete all associations to an extension before you delete the extension. Success means AWS accepted the request. */
export const makeDeleteExtension = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(deleteExtensionOperation()),
  );

/** Deletes an extension association. This action doesn't delete extensions defined in the association. Success means AWS accepted the request. */
export const makeDeleteExtensionAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(deleteExtensionAssociationOperation()),
  );

/** Deletes a version of a configuration from the AppConfig hosted configuration store. Success means AWS accepted the request. */
export const makeDeleteHostedConfigurationVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(
      deleteHostedConfigurationVersionOperation(),
    ),
  );

/** Returns information about the status of the DeletionProtection parameter. */
export const makeGetAccountSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(getAccountSettingsOperation()),
  );

/** Retrieves information about an application. */
export const makeGetApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(getApplicationOperation()),
  );

/** (Deprecated) Retrieves the latest deployed configuration. */
export const makeGetConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(getConfigurationOperation()),
  );

/** Retrieves information about a configuration profile. */
export const makeGetConfigurationProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(getConfigurationProfileOperation()),
  );

/** Retrieves information about a configuration deployment. */
export const makeGetDeployment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(getDeploymentOperation()),
  );

/** Retrieves information about a deployment strategy. A deployment strategy defines important criteria for rolling out your configuration to the designated targets. A deployment strategy includes the overall duration required, a percentage of targets to receive the deployment during each interval, an algorithm that defines how percentage grows, and bake time. */
export const makeGetDeploymentStrategy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(getDeploymentStrategyOperation()),
  );

/** Retrieves information about an environment. An environment is a deployment group of AppConfig applications, such as applications in a Production environment or in an EU_Region environment. Each configuration deployment targets an environment. You can enable one or more Amazon CloudWatch alarms for an environment. If an alarm is triggered during a deployment, AppConfig roles back the configuration. */
export const makeGetEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(getEnvironmentOperation()),
  );

/** Retrieves information about an experiment definition. */
export const makeGetExperimentDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(getExperimentDefinitionOperation()),
  );

/** Retrieves information about an experiment run, including its status, start time, and exposure settings. */
export const makeGetExperimentRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(getExperimentRunOperation()),
  );

/** Returns information about an AppConfig extension. */
export const makeGetExtension = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(getExtensionOperation()),
  );

/** Returns information about an AppConfig extension association. For more information about extensions and associations, see Extending workflows in the AppConfig User Guide. */
export const makeGetExtensionAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(getExtensionAssociationOperation()),
  );

/** Retrieves information about a specific configuration version. */
export const makeGetHostedConfigurationVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(
      getHostedConfigurationVersionOperation(),
    ),
  );

/** Lists all applications in your Amazon Web Services account. This call returns one page. Use listApplicationsPages to read subsequent pages. */
export const makeListApplications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(listApplicationsOperation()),
  );

/** Lists the configuration profiles for an application. This call returns one page. Use listConfigurationProfilesPages to read subsequent pages. */
export const makeListConfigurationProfiles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(listConfigurationProfilesOperation()),
  );

/** Lists deployment strategies. This call returns one page. Use listDeploymentStrategiesPages to read subsequent pages. */
export const makeListDeploymentStrategies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(listDeploymentStrategiesOperation()),
  );

/** Lists the deployments for an environment in descending deployment number order. This call returns one page. Use listDeploymentsPages to read subsequent pages. */
export const makeListDeployments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(listDeploymentsOperation()),
  );

/** Lists the environments for an application. This call returns one page. Use listEnvironmentsPages to read subsequent pages. */
export const makeListEnvironments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(listEnvironmentsOperation()),
  );

/** Lists the experiment definitions for an account. You can filter results by application, configuration profile, environment, or status. This call returns one page. Use listExperimentDefinitionsPages to read subsequent pages. */
export const makeListExperimentDefinitions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(listExperimentDefinitionsOperation()),
  );

/** Lists the events for a specified experiment run. Events provide a timeline of actions and state changes that occurred during the run. This call returns one page. Use listExperimentRunEventsPages to read subsequent pages. */
export const makeListExperimentRunEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(listExperimentRunEventsOperation()),
  );

/** Lists the experiment runs for a specified experiment definition. You can filter by status. This call returns one page. Use listExperimentRunsPages to read subsequent pages. */
export const makeListExperimentRuns = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(listExperimentRunsOperation()),
  );

/** Lists all AppConfig extension associations in the account. For more information about extensions and associations, see Extending workflows in the AppConfig User Guide. This call returns one page. Use listExtensionAssociationsPages to read subsequent pages. */
export const makeListExtensionAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(listExtensionAssociationsOperation()),
  );

/** Lists all custom and Amazon Web Services authored AppConfig extensions in the account. For more information about extensions, see Extending workflows in the AppConfig User Guide. This call returns one page. Use listExtensionsPages to read subsequent pages. */
export const makeListExtensions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(listExtensionsOperation()),
  );

/** Lists configurations stored in the AppConfig hosted configuration store by version. This call returns one page. Use listHostedConfigurationVersionsPages to read subsequent pages. */
export const makeListHostedConfigurationVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(
      listHostedConfigurationVersionsOperation(),
    ),
  );

/** Retrieves the list of key-value tags assigned to the resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(listTagsForResourceOperation()),
  );

/** Starts a deployment. */
export const makeStartDeployment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(startDeploymentOperation()),
  );

/** Starts an experiment run for the specified experiment definition. An experiment run delivers treatments to the target audience and collects metrics. You can start multiple experiment runs from the same experiment definition. */
export const makeStartExperimentRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(startExperimentRunOperation()),
  );

/** Stops a deployment. This API action works only on deployments that have a status of DEPLOYING, unless an AllowRevert parameter is supplied. If the AllowRevert parameter is supplied, the status of an in-progress deployment will be ROLLED_BACK. The status of a completed deployment will be REVERTED. AppConfig only allows a revert within 72 hours of deployment completion. */
export const makeStopDeployment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(stopDeploymentOperation()),
  );

/** Stops a running experiment. Stopping an experiment run ends audience exposure and returns users to the currently deployed feature flag configuration. */
export const makeStopExperimentRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(stopExperimentRunOperation()),
  );

/** Assigns metadata to an AppConfig resource. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define. You can specify a maximum of 50 tags for a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(tagResourceOperation()),
  );

/** Deletes a tag key and value from an AppConfig resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(untagResourceOperation()),
  );

/** Updates the value of the DeletionProtection parameter. */
export const makeUpdateAccountSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(updateAccountSettingsOperation()),
  );

/** Updates an application. */
export const makeUpdateApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(updateApplicationOperation()),
  );

/** Updates a configuration profile. */
export const makeUpdateConfigurationProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(updateConfigurationProfileOperation()),
  );

/** Updates a deployment strategy. */
export const makeUpdateDeploymentStrategy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(updateDeploymentStrategyOperation()),
  );

/** Updates an environment. */
export const makeUpdateEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(updateEnvironmentOperation()),
  );

/** Updates an experiment definition. You can update treatments, the control, audience rules, and other properties. You cannot update an experiment definition while an experiment run is active. */
export const makeUpdateExperimentDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(updateExperimentDefinitionOperation()),
  );

/** Updates a running experiment. Use this operation to increase audience exposure, modify treatment assignment overrides, or update the description of an active experiment run. Audience exposure can only be increased, not decreased. */
export const makeUpdateExperimentRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(updateExperimentRunOperation()),
  );

/** Updates an AppConfig extension. For more information about extensions, see Extending workflows in the AppConfig User Guide. */
export const makeUpdateExtension = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(updateExtensionOperation()),
  );

/** Updates an association. For more information about extensions and associations, see Extending workflows in the AppConfig User Guide. */
export const makeUpdateExtensionAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(updateExtensionAssociationOperation()),
  );

/** Uses the validators in a configuration profile to validate a configuration. Success means AWS accepted the request. */
export const makeValidateConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appConfigService)(validateConfigurationOperation()),
  );

/** The makeAppConfigClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAppConfigClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(appConfigService);
    const bindOperationPages = aws.bindOperationPages(appConfigService);
    const listApplicationsOperationDefinition = listApplicationsOperation();
    const listConfigurationProfilesOperationDefinition =
      listConfigurationProfilesOperation();
    const listDeploymentStrategiesOperationDefinition =
      listDeploymentStrategiesOperation();
    const listDeploymentsOperationDefinition = listDeploymentsOperation();
    const listEnvironmentsOperationDefinition = listEnvironmentsOperation();
    const listExperimentDefinitionsOperationDefinition =
      listExperimentDefinitionsOperation();
    const listExperimentRunEventsOperationDefinition =
      listExperimentRunEventsOperation();
    const listExperimentRunsOperationDefinition = listExperimentRunsOperation();
    const listExtensionAssociationsOperationDefinition =
      listExtensionAssociationsOperation();
    const listExtensionsOperationDefinition = listExtensionsOperation();
    const listHostedConfigurationVersionsOperationDefinition =
      listHostedConfigurationVersionsOperation();
    return {
      /** Creates an application. In AppConfig, an application is simply an organizational construct like a folder. This organizational construct has a relationship with some unit of executable code. For example, you could create an application called MyMobileApp to organize and manage configuration data for a mobile application installed by your users. */
      createApplication: bindOperation(createApplicationOperation()),
      /** Creates a configuration profile, which is information that enables AppConfig to access the configuration source. Valid configuration sources include the following: */
      createConfigurationProfile: bindOperation(
        createConfigurationProfileOperation(),
      ),
      /** Creates a deployment strategy that defines important criteria for rolling out your configuration to the designated targets. A deployment strategy includes the overall duration required, a percentage of targets to receive the deployment during each interval, an algorithm that defines how percentage grows, and bake time. */
      createDeploymentStrategy: bindOperation(
        createDeploymentStrategyOperation(),
      ),
      /** Creates an environment. For each application, you define one or more environments. An environment is a deployment group of AppConfig targets, such as applications in a Beta or Production environment. You can also define environments for application subcomponents such as the Web, Mobile and Back-end components for your application. You can configure Amazon CloudWatch alarms for each environment. The system monitors alarms during a configuration deployment. If an alarm is triggered, the system rolls back the configuration. */
      createEnvironment: bindOperation(createEnvironmentOperation()),
      /** Creates an experiment definition in AppConfig. An experiment definition describes the purpose, scope, and operational configuration of an experiment, including the target audience, feature flag, and treatment configurations. */
      createExperimentDefinition: bindOperation(
        createExperimentDefinitionOperation(),
      ),
      /** Creates an AppConfig extension. An extension augments your ability to inject logic or behavior at different points during the AppConfig workflow of creating or deploying a configuration. */
      createExtension: bindOperation(createExtensionOperation()),
      /** When you create an extension or configure an Amazon Web Services authored extension, you associate the extension with an AppConfig application, environment, or configuration profile. For example, you can choose to run the AppConfig deployment events to Amazon SNS Amazon Web Services authored extension and receive notifications on an Amazon SNS topic anytime a configuration deployment is started for a specific application. Defining which extension to associate with an AppConfig resource is called an extension association. An extension association is a specified relationship between an extension and an AppConfig resource, such as an application or a configuration profile. For more information about extensions and associations, see Extending workflows in the AppConfig User Guide. */
      createExtensionAssociation: bindOperation(
        createExtensionAssociationOperation(),
      ),
      /** Creates a new configuration in the AppConfig hosted configuration store. If you're creating a feature flag, we recommend you familiarize yourself with the JSON schema for feature flag data. For more information, see Type reference for AWS.AppConfig.FeatureFlags in the AppConfig User Guide. */
      createHostedConfigurationVersion: bindOperation(
        createHostedConfigurationVersionOperation(),
      ),
      /** Deletes an application. Success means AWS accepted the request. */
      deleteApplication: bindOperation(deleteApplicationOperation()),
      /** Deletes a configuration profile. Success means AWS accepted the request. */
      deleteConfigurationProfile: bindOperation(
        deleteConfigurationProfileOperation(),
      ),
      /** Deletes a deployment strategy. Success means AWS accepted the request. */
      deleteDeploymentStrategy: bindOperation(
        deleteDeploymentStrategyOperation(),
      ),
      /** Deletes an environment. Success means AWS accepted the request. */
      deleteEnvironment: bindOperation(deleteEnvironmentOperation()),
      /** Deletes an experiment definition. You can archive the definition to hide it from the active list while preserving it for future reference, or permanently delete it along with all associated run history. Success means AWS accepted the request. */
      deleteExperimentDefinition: bindOperation(
        deleteExperimentDefinitionOperation(),
      ),
      /** Deletes an AppConfig extension. You must delete all associations to an extension before you delete the extension. Success means AWS accepted the request. */
      deleteExtension: bindOperation(deleteExtensionOperation()),
      /** Deletes an extension association. This action doesn't delete extensions defined in the association. Success means AWS accepted the request. */
      deleteExtensionAssociation: bindOperation(
        deleteExtensionAssociationOperation(),
      ),
      /** Deletes a version of a configuration from the AppConfig hosted configuration store. Success means AWS accepted the request. */
      deleteHostedConfigurationVersion: bindOperation(
        deleteHostedConfigurationVersionOperation(),
      ),
      /** Returns information about the status of the DeletionProtection parameter. */
      getAccountSettings: bindOperation(getAccountSettingsOperation()),
      /** Retrieves information about an application. */
      getApplication: bindOperation(getApplicationOperation()),
      /** (Deprecated) Retrieves the latest deployed configuration. */
      getConfiguration: bindOperation(getConfigurationOperation()),
      /** Retrieves information about a configuration profile. */
      getConfigurationProfile: bindOperation(
        getConfigurationProfileOperation(),
      ),
      /** Retrieves information about a configuration deployment. */
      getDeployment: bindOperation(getDeploymentOperation()),
      /** Retrieves information about a deployment strategy. A deployment strategy defines important criteria for rolling out your configuration to the designated targets. A deployment strategy includes the overall duration required, a percentage of targets to receive the deployment during each interval, an algorithm that defines how percentage grows, and bake time. */
      getDeploymentStrategy: bindOperation(getDeploymentStrategyOperation()),
      /** Retrieves information about an environment. An environment is a deployment group of AppConfig applications, such as applications in a Production environment or in an EU_Region environment. Each configuration deployment targets an environment. You can enable one or more Amazon CloudWatch alarms for an environment. If an alarm is triggered during a deployment, AppConfig roles back the configuration. */
      getEnvironment: bindOperation(getEnvironmentOperation()),
      /** Retrieves information about an experiment definition. */
      getExperimentDefinition: bindOperation(
        getExperimentDefinitionOperation(),
      ),
      /** Retrieves information about an experiment run, including its status, start time, and exposure settings. */
      getExperimentRun: bindOperation(getExperimentRunOperation()),
      /** Returns information about an AppConfig extension. */
      getExtension: bindOperation(getExtensionOperation()),
      /** Returns information about an AppConfig extension association. For more information about extensions and associations, see Extending workflows in the AppConfig User Guide. */
      getExtensionAssociation: bindOperation(
        getExtensionAssociationOperation(),
      ),
      /** Retrieves information about a specific configuration version. */
      getHostedConfigurationVersion: bindOperation(
        getHostedConfigurationVersionOperation(),
      ),
      /** Lists all applications in your Amazon Web Services account. This call returns one page. Use listApplicationsPages to read subsequent pages. */
      listApplications: bindOperation(listApplicationsOperationDefinition),
      /** Lists the configuration profiles for an application. This call returns one page. Use listConfigurationProfilesPages to read subsequent pages. */
      listConfigurationProfiles: bindOperation(
        listConfigurationProfilesOperationDefinition,
      ),
      /** Lists deployment strategies. This call returns one page. Use listDeploymentStrategiesPages to read subsequent pages. */
      listDeploymentStrategies: bindOperation(
        listDeploymentStrategiesOperationDefinition,
      ),
      /** Lists the deployments for an environment in descending deployment number order. This call returns one page. Use listDeploymentsPages to read subsequent pages. */
      listDeployments: bindOperation(listDeploymentsOperationDefinition),
      /** Lists the environments for an application. This call returns one page. Use listEnvironmentsPages to read subsequent pages. */
      listEnvironments: bindOperation(listEnvironmentsOperationDefinition),
      /** Lists the experiment definitions for an account. You can filter results by application, configuration profile, environment, or status. This call returns one page. Use listExperimentDefinitionsPages to read subsequent pages. */
      listExperimentDefinitions: bindOperation(
        listExperimentDefinitionsOperationDefinition,
      ),
      /** Lists the events for a specified experiment run. Events provide a timeline of actions and state changes that occurred during the run. This call returns one page. Use listExperimentRunEventsPages to read subsequent pages. */
      listExperimentRunEvents: bindOperation(
        listExperimentRunEventsOperationDefinition,
      ),
      /** Lists the experiment runs for a specified experiment definition. You can filter by status. This call returns one page. Use listExperimentRunsPages to read subsequent pages. */
      listExperimentRuns: bindOperation(listExperimentRunsOperationDefinition),
      /** Lists all AppConfig extension associations in the account. For more information about extensions and associations, see Extending workflows in the AppConfig User Guide. This call returns one page. Use listExtensionAssociationsPages to read subsequent pages. */
      listExtensionAssociations: bindOperation(
        listExtensionAssociationsOperationDefinition,
      ),
      /** Lists all custom and Amazon Web Services authored AppConfig extensions in the account. For more information about extensions, see Extending workflows in the AppConfig User Guide. This call returns one page. Use listExtensionsPages to read subsequent pages. */
      listExtensions: bindOperation(listExtensionsOperationDefinition),
      /** Lists configurations stored in the AppConfig hosted configuration store by version. This call returns one page. Use listHostedConfigurationVersionsPages to read subsequent pages. */
      listHostedConfigurationVersions: bindOperation(
        listHostedConfigurationVersionsOperationDefinition,
      ),
      /** Retrieves the list of key-value tags assigned to the resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Starts a deployment. */
      startDeployment: bindOperation(startDeploymentOperation()),
      /** Starts an experiment run for the specified experiment definition. An experiment run delivers treatments to the target audience and collects metrics. You can start multiple experiment runs from the same experiment definition. */
      startExperimentRun: bindOperation(startExperimentRunOperation()),
      /** Stops a deployment. This API action works only on deployments that have a status of DEPLOYING, unless an AllowRevert parameter is supplied. If the AllowRevert parameter is supplied, the status of an in-progress deployment will be ROLLED_BACK. The status of a completed deployment will be REVERTED. AppConfig only allows a revert within 72 hours of deployment completion. */
      stopDeployment: bindOperation(stopDeploymentOperation()),
      /** Stops a running experiment. Stopping an experiment run ends audience exposure and returns users to the currently deployed feature flag configuration. */
      stopExperimentRun: bindOperation(stopExperimentRunOperation()),
      /** Assigns metadata to an AppConfig resource. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define. You can specify a maximum of 50 tags for a resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Deletes a tag key and value from an AppConfig resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the value of the DeletionProtection parameter. */
      updateAccountSettings: bindOperation(updateAccountSettingsOperation()),
      /** Updates an application. */
      updateApplication: bindOperation(updateApplicationOperation()),
      /** Updates a configuration profile. */
      updateConfigurationProfile: bindOperation(
        updateConfigurationProfileOperation(),
      ),
      /** Updates a deployment strategy. */
      updateDeploymentStrategy: bindOperation(
        updateDeploymentStrategyOperation(),
      ),
      /** Updates an environment. */
      updateEnvironment: bindOperation(updateEnvironmentOperation()),
      /** Updates an experiment definition. You can update treatments, the control, audience rules, and other properties. You cannot update an experiment definition while an experiment run is active. */
      updateExperimentDefinition: bindOperation(
        updateExperimentDefinitionOperation(),
      ),
      /** Updates a running experiment. Use this operation to increase audience exposure, modify treatment assignment overrides, or update the description of an active experiment run. Audience exposure can only be increased, not decreased. */
      updateExperimentRun: bindOperation(updateExperimentRunOperation()),
      /** Updates an AppConfig extension. For more information about extensions, see Extending workflows in the AppConfig User Guide. */
      updateExtension: bindOperation(updateExtensionOperation()),
      /** Updates an association. For more information about extensions and associations, see Extending workflows in the AppConfig User Guide. */
      updateExtensionAssociation: bindOperation(
        updateExtensionAssociationOperation(),
      ),
      /** Uses the validators in a configuration profile to validate a configuration. Success means AWS accepted the request. */
      validateConfiguration: bindOperation(validateConfigurationOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listApplicationsPages: bindOperationPages(
        listApplicationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listConfigurationProfilesPages: bindOperationPages(
        listConfigurationProfilesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDeploymentStrategiesPages: bindOperationPages(
        listDeploymentStrategiesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDeploymentsPages: bindOperationPages(
        listDeploymentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEnvironmentsPages: bindOperationPages(
        listEnvironmentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listExperimentDefinitionsPages: bindOperationPages(
        listExperimentDefinitionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listExperimentRunEventsPages: bindOperationPages(
        listExperimentRunEventsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listExperimentRunsPages: bindOperationPages(
        listExperimentRunsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listExtensionAssociationsPages: bindOperationPages(
        listExtensionAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listExtensionsPages: bindOperationPages(
        listExtensionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listHostedConfigurationVersionsPages: bindOperationPages(
        listHostedConfigurationVersionsOperationDefinition,
      ),
    };
  },
);
