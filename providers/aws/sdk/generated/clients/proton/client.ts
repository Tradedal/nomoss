import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AcceptEnvironmentAccountConnectionInput as Schemas_AcceptEnvironmentAccountConnectionInput,
  AcceptEnvironmentAccountConnectionOutput as Schemas_AcceptEnvironmentAccountConnectionOutput,
  AccessDeniedException as Schemas_AccessDeniedException,
  CancelComponentDeploymentInput as Schemas_CancelComponentDeploymentInput,
  CancelComponentDeploymentOutput as Schemas_CancelComponentDeploymentOutput,
  CancelEnvironmentDeploymentInput as Schemas_CancelEnvironmentDeploymentInput,
  CancelEnvironmentDeploymentOutput as Schemas_CancelEnvironmentDeploymentOutput,
  CancelServiceInstanceDeploymentInput as Schemas_CancelServiceInstanceDeploymentInput,
  CancelServiceInstanceDeploymentOutput as Schemas_CancelServiceInstanceDeploymentOutput,
  CancelServicePipelineDeploymentInput as Schemas_CancelServicePipelineDeploymentInput,
  CancelServicePipelineDeploymentOutput as Schemas_CancelServicePipelineDeploymentOutput,
  ConflictException as Schemas_ConflictException,
  CreateComponentInput as Schemas_CreateComponentInput,
  CreateComponentOutput as Schemas_CreateComponentOutput,
  CreateEnvironmentAccountConnectionInput as Schemas_CreateEnvironmentAccountConnectionInput,
  CreateEnvironmentAccountConnectionOutput as Schemas_CreateEnvironmentAccountConnectionOutput,
  CreateEnvironmentInput as Schemas_CreateEnvironmentInput,
  CreateEnvironmentOutput as Schemas_CreateEnvironmentOutput,
  CreateEnvironmentTemplateInput as Schemas_CreateEnvironmentTemplateInput,
  CreateEnvironmentTemplateOutput as Schemas_CreateEnvironmentTemplateOutput,
  CreateEnvironmentTemplateVersionInput as Schemas_CreateEnvironmentTemplateVersionInput,
  CreateEnvironmentTemplateVersionOutput as Schemas_CreateEnvironmentTemplateVersionOutput,
  CreateRepositoryInput as Schemas_CreateRepositoryInput,
  CreateRepositoryOutput as Schemas_CreateRepositoryOutput,
  CreateServiceInput as Schemas_CreateServiceInput,
  CreateServiceInstanceInput as Schemas_CreateServiceInstanceInput,
  CreateServiceInstanceOutput as Schemas_CreateServiceInstanceOutput,
  CreateServiceOutput as Schemas_CreateServiceOutput,
  CreateServiceSyncConfigInput as Schemas_CreateServiceSyncConfigInput,
  CreateServiceSyncConfigOutput as Schemas_CreateServiceSyncConfigOutput,
  CreateServiceTemplateInput as Schemas_CreateServiceTemplateInput,
  CreateServiceTemplateOutput as Schemas_CreateServiceTemplateOutput,
  CreateServiceTemplateVersionInput as Schemas_CreateServiceTemplateVersionInput,
  CreateServiceTemplateVersionOutput as Schemas_CreateServiceTemplateVersionOutput,
  CreateTemplateSyncConfigInput as Schemas_CreateTemplateSyncConfigInput,
  CreateTemplateSyncConfigOutput as Schemas_CreateTemplateSyncConfigOutput,
  DeleteComponentInput as Schemas_DeleteComponentInput,
  DeleteComponentOutput as Schemas_DeleteComponentOutput,
  DeleteDeploymentInput as Schemas_DeleteDeploymentInput,
  DeleteDeploymentOutput as Schemas_DeleteDeploymentOutput,
  DeleteEnvironmentAccountConnectionInput as Schemas_DeleteEnvironmentAccountConnectionInput,
  DeleteEnvironmentAccountConnectionOutput as Schemas_DeleteEnvironmentAccountConnectionOutput,
  DeleteEnvironmentInput as Schemas_DeleteEnvironmentInput,
  DeleteEnvironmentOutput as Schemas_DeleteEnvironmentOutput,
  DeleteEnvironmentTemplateInput as Schemas_DeleteEnvironmentTemplateInput,
  DeleteEnvironmentTemplateOutput as Schemas_DeleteEnvironmentTemplateOutput,
  DeleteEnvironmentTemplateVersionInput as Schemas_DeleteEnvironmentTemplateVersionInput,
  DeleteEnvironmentTemplateVersionOutput as Schemas_DeleteEnvironmentTemplateVersionOutput,
  DeleteRepositoryInput as Schemas_DeleteRepositoryInput,
  DeleteRepositoryOutput as Schemas_DeleteRepositoryOutput,
  DeleteServiceInput as Schemas_DeleteServiceInput,
  DeleteServiceOutput as Schemas_DeleteServiceOutput,
  DeleteServiceSyncConfigInput as Schemas_DeleteServiceSyncConfigInput,
  DeleteServiceSyncConfigOutput as Schemas_DeleteServiceSyncConfigOutput,
  DeleteServiceTemplateInput as Schemas_DeleteServiceTemplateInput,
  DeleteServiceTemplateOutput as Schemas_DeleteServiceTemplateOutput,
  DeleteServiceTemplateVersionInput as Schemas_DeleteServiceTemplateVersionInput,
  DeleteServiceTemplateVersionOutput as Schemas_DeleteServiceTemplateVersionOutput,
  DeleteTemplateSyncConfigInput as Schemas_DeleteTemplateSyncConfigInput,
  DeleteTemplateSyncConfigOutput as Schemas_DeleteTemplateSyncConfigOutput,
  GetAccountSettingsInput as Schemas_GetAccountSettingsInput,
  GetAccountSettingsOutput as Schemas_GetAccountSettingsOutput,
  GetComponentInput as Schemas_GetComponentInput,
  GetComponentOutput as Schemas_GetComponentOutput,
  GetDeploymentInput as Schemas_GetDeploymentInput,
  GetDeploymentOutput as Schemas_GetDeploymentOutput,
  GetEnvironmentAccountConnectionInput as Schemas_GetEnvironmentAccountConnectionInput,
  GetEnvironmentAccountConnectionOutput as Schemas_GetEnvironmentAccountConnectionOutput,
  GetEnvironmentInput as Schemas_GetEnvironmentInput,
  GetEnvironmentOutput as Schemas_GetEnvironmentOutput,
  GetEnvironmentTemplateInput as Schemas_GetEnvironmentTemplateInput,
  GetEnvironmentTemplateOutput as Schemas_GetEnvironmentTemplateOutput,
  GetEnvironmentTemplateVersionInput as Schemas_GetEnvironmentTemplateVersionInput,
  GetEnvironmentTemplateVersionOutput as Schemas_GetEnvironmentTemplateVersionOutput,
  GetRepositoryInput as Schemas_GetRepositoryInput,
  GetRepositoryOutput as Schemas_GetRepositoryOutput,
  GetRepositorySyncStatusInput as Schemas_GetRepositorySyncStatusInput,
  GetRepositorySyncStatusOutput as Schemas_GetRepositorySyncStatusOutput,
  GetResourcesSummaryInput as Schemas_GetResourcesSummaryInput,
  GetResourcesSummaryOutput as Schemas_GetResourcesSummaryOutput,
  GetServiceInput as Schemas_GetServiceInput,
  GetServiceInstanceInput as Schemas_GetServiceInstanceInput,
  GetServiceInstanceOutput as Schemas_GetServiceInstanceOutput,
  GetServiceInstanceSyncStatusInput as Schemas_GetServiceInstanceSyncStatusInput,
  GetServiceInstanceSyncStatusOutput as Schemas_GetServiceInstanceSyncStatusOutput,
  GetServiceOutput as Schemas_GetServiceOutput,
  GetServiceSyncBlockerSummaryInput as Schemas_GetServiceSyncBlockerSummaryInput,
  GetServiceSyncBlockerSummaryOutput as Schemas_GetServiceSyncBlockerSummaryOutput,
  GetServiceSyncConfigInput as Schemas_GetServiceSyncConfigInput,
  GetServiceSyncConfigOutput as Schemas_GetServiceSyncConfigOutput,
  GetServiceTemplateInput as Schemas_GetServiceTemplateInput,
  GetServiceTemplateOutput as Schemas_GetServiceTemplateOutput,
  GetServiceTemplateVersionInput as Schemas_GetServiceTemplateVersionInput,
  GetServiceTemplateVersionOutput as Schemas_GetServiceTemplateVersionOutput,
  GetTemplateSyncConfigInput as Schemas_GetTemplateSyncConfigInput,
  GetTemplateSyncConfigOutput as Schemas_GetTemplateSyncConfigOutput,
  GetTemplateSyncStatusInput as Schemas_GetTemplateSyncStatusInput,
  GetTemplateSyncStatusOutput as Schemas_GetTemplateSyncStatusOutput,
  InternalServerException as Schemas_InternalServerException,
  ListComponentOutputsInput as Schemas_ListComponentOutputsInput,
  ListComponentOutputsOutput as Schemas_ListComponentOutputsOutput,
  ListComponentProvisionedResourcesInput as Schemas_ListComponentProvisionedResourcesInput,
  ListComponentProvisionedResourcesOutput as Schemas_ListComponentProvisionedResourcesOutput,
  ListComponentsInput as Schemas_ListComponentsInput,
  ListComponentsOutput as Schemas_ListComponentsOutput,
  ListDeploymentsInput as Schemas_ListDeploymentsInput,
  ListDeploymentsOutput as Schemas_ListDeploymentsOutput,
  ListEnvironmentAccountConnectionsInput as Schemas_ListEnvironmentAccountConnectionsInput,
  ListEnvironmentAccountConnectionsOutput as Schemas_ListEnvironmentAccountConnectionsOutput,
  ListEnvironmentOutputsInput as Schemas_ListEnvironmentOutputsInput,
  ListEnvironmentOutputsOutput as Schemas_ListEnvironmentOutputsOutput,
  ListEnvironmentProvisionedResourcesInput as Schemas_ListEnvironmentProvisionedResourcesInput,
  ListEnvironmentProvisionedResourcesOutput as Schemas_ListEnvironmentProvisionedResourcesOutput,
  ListEnvironmentsInput as Schemas_ListEnvironmentsInput,
  ListEnvironmentsOutput as Schemas_ListEnvironmentsOutput,
  ListEnvironmentTemplatesInput as Schemas_ListEnvironmentTemplatesInput,
  ListEnvironmentTemplatesOutput as Schemas_ListEnvironmentTemplatesOutput,
  ListEnvironmentTemplateVersionsInput as Schemas_ListEnvironmentTemplateVersionsInput,
  ListEnvironmentTemplateVersionsOutput as Schemas_ListEnvironmentTemplateVersionsOutput,
  ListRepositoriesInput as Schemas_ListRepositoriesInput,
  ListRepositoriesOutput as Schemas_ListRepositoriesOutput,
  ListRepositorySyncDefinitionsInput as Schemas_ListRepositorySyncDefinitionsInput,
  ListRepositorySyncDefinitionsOutput as Schemas_ListRepositorySyncDefinitionsOutput,
  ListServiceInstanceOutputsInput as Schemas_ListServiceInstanceOutputsInput,
  ListServiceInstanceOutputsOutput as Schemas_ListServiceInstanceOutputsOutput,
  ListServiceInstanceProvisionedResourcesInput as Schemas_ListServiceInstanceProvisionedResourcesInput,
  ListServiceInstanceProvisionedResourcesOutput as Schemas_ListServiceInstanceProvisionedResourcesOutput,
  ListServiceInstancesInput as Schemas_ListServiceInstancesInput,
  ListServiceInstancesOutput as Schemas_ListServiceInstancesOutput,
  ListServicePipelineOutputsInput as Schemas_ListServicePipelineOutputsInput,
  ListServicePipelineOutputsOutput as Schemas_ListServicePipelineOutputsOutput,
  ListServicePipelineProvisionedResourcesInput as Schemas_ListServicePipelineProvisionedResourcesInput,
  ListServicePipelineProvisionedResourcesOutput as Schemas_ListServicePipelineProvisionedResourcesOutput,
  ListServicesInput as Schemas_ListServicesInput,
  ListServicesOutput as Schemas_ListServicesOutput,
  ListServiceTemplatesInput as Schemas_ListServiceTemplatesInput,
  ListServiceTemplatesOutput as Schemas_ListServiceTemplatesOutput,
  ListServiceTemplateVersionsInput as Schemas_ListServiceTemplateVersionsInput,
  ListServiceTemplateVersionsOutput as Schemas_ListServiceTemplateVersionsOutput,
  ListTagsForResourceInput as Schemas_ListTagsForResourceInput,
  ListTagsForResourceOutput as Schemas_ListTagsForResourceOutput,
  NotifyResourceDeploymentStatusChangeInput as Schemas_NotifyResourceDeploymentStatusChangeInput,
  RejectEnvironmentAccountConnectionInput as Schemas_RejectEnvironmentAccountConnectionInput,
  RejectEnvironmentAccountConnectionOutput as Schemas_RejectEnvironmentAccountConnectionOutput,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceInput as Schemas_TagResourceInput,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceInput as Schemas_UntagResourceInput,
  UpdateAccountSettingsInput as Schemas_UpdateAccountSettingsInput,
  UpdateAccountSettingsOutput as Schemas_UpdateAccountSettingsOutput,
  UpdateComponentInput as Schemas_UpdateComponentInput,
  UpdateComponentOutput as Schemas_UpdateComponentOutput,
  UpdateEnvironmentAccountConnectionInput as Schemas_UpdateEnvironmentAccountConnectionInput,
  UpdateEnvironmentAccountConnectionOutput as Schemas_UpdateEnvironmentAccountConnectionOutput,
  UpdateEnvironmentInput as Schemas_UpdateEnvironmentInput,
  UpdateEnvironmentOutput as Schemas_UpdateEnvironmentOutput,
  UpdateEnvironmentTemplateInput as Schemas_UpdateEnvironmentTemplateInput,
  UpdateEnvironmentTemplateOutput as Schemas_UpdateEnvironmentTemplateOutput,
  UpdateEnvironmentTemplateVersionInput as Schemas_UpdateEnvironmentTemplateVersionInput,
  UpdateEnvironmentTemplateVersionOutput as Schemas_UpdateEnvironmentTemplateVersionOutput,
  UpdateServiceInput as Schemas_UpdateServiceInput,
  UpdateServiceInstanceInput as Schemas_UpdateServiceInstanceInput,
  UpdateServiceInstanceOutput as Schemas_UpdateServiceInstanceOutput,
  UpdateServiceOutput as Schemas_UpdateServiceOutput,
  UpdateServicePipelineInput as Schemas_UpdateServicePipelineInput,
  UpdateServicePipelineOutput as Schemas_UpdateServicePipelineOutput,
  UpdateServiceSyncBlockerInput as Schemas_UpdateServiceSyncBlockerInput,
  UpdateServiceSyncBlockerOutput as Schemas_UpdateServiceSyncBlockerOutput,
  UpdateServiceSyncConfigInput as Schemas_UpdateServiceSyncConfigInput,
  UpdateServiceSyncConfigOutput as Schemas_UpdateServiceSyncConfigOutput,
  UpdateServiceTemplateInput as Schemas_UpdateServiceTemplateInput,
  UpdateServiceTemplateOutput as Schemas_UpdateServiceTemplateOutput,
  UpdateServiceTemplateVersionInput as Schemas_UpdateServiceTemplateVersionInput,
  UpdateServiceTemplateVersionOutput as Schemas_UpdateServiceTemplateVersionOutput,
  UpdateTemplateSyncConfigInput as Schemas_UpdateTemplateSyncConfigInput,
  UpdateTemplateSyncConfigOutput as Schemas_UpdateTemplateSyncConfigOutput,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const protonService: AwsServiceDefinition = {
  service: "com.amazonaws.proton#AwsProton20200720",
  version: "2020-07-20",
  protocol: "awsJson1_0",
  signingName: "proton",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://proton.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://proton.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://proton.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://proton.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://proton.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://proton.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://proton-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://proton-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://proton-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://proton-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://proton-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://proton-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://proton.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://proton.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://proton.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://proton.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://proton.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://proton.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://proton-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://proton-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://proton-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://proton-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://proton-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://proton-fips.{region}.api.amazonwebservices.eu",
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

const protonErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const protonErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const protonErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const protonErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const protonErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const protonErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const protonErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const acceptEnvironmentAccountConnectionOperation = () =>
  ({
    name: "AcceptEnvironmentAccountConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.AcceptEnvironmentAccountConnection",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_AcceptEnvironmentAccountConnectionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_AcceptEnvironmentAccountConnectionInput,
    output: Schemas_AcceptEnvironmentAccountConnectionOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const cancelComponentDeploymentOperation = () =>
  ({
    name: "CancelComponentDeployment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.CancelComponentDeployment",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CancelComponentDeploymentInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CancelComponentDeploymentInput,
    output: Schemas_CancelComponentDeploymentOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const cancelEnvironmentDeploymentOperation = () =>
  ({
    name: "CancelEnvironmentDeployment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.CancelEnvironmentDeployment",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CancelEnvironmentDeploymentInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CancelEnvironmentDeploymentInput,
    output: Schemas_CancelEnvironmentDeploymentOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const cancelServiceInstanceDeploymentOperation = () =>
  ({
    name: "CancelServiceInstanceDeployment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.CancelServiceInstanceDeployment",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CancelServiceInstanceDeploymentInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CancelServiceInstanceDeploymentInput,
    output: Schemas_CancelServiceInstanceDeploymentOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const cancelServicePipelineDeploymentOperation = () =>
  ({
    name: "CancelServicePipelineDeployment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.CancelServicePipelineDeployment",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CancelServicePipelineDeploymentInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CancelServicePipelineDeploymentInput,
    output: Schemas_CancelServicePipelineDeploymentOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const createComponentOperation = () =>
  ({
    name: "CreateComponent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.CreateComponent",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateComponentInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateComponentInput,
    output: Schemas_CreateComponentOutput,
    errors: [
      protonErrorValidationException,
      protonErrorServiceQuotaExceededException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const createEnvironmentOperation = () =>
  ({
    name: "CreateEnvironment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.CreateEnvironment",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateEnvironmentInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateEnvironmentInput,
    output: Schemas_CreateEnvironmentOutput,
    errors: [
      protonErrorValidationException,
      protonErrorServiceQuotaExceededException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const createEnvironmentAccountConnectionOperation = () =>
  ({
    name: "CreateEnvironmentAccountConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.CreateEnvironmentAccountConnection",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateEnvironmentAccountConnectionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateEnvironmentAccountConnectionInput,
    output: Schemas_CreateEnvironmentAccountConnectionOutput,
    errors: [
      protonErrorValidationException,
      protonErrorServiceQuotaExceededException,
      protonErrorAccessDeniedException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const createEnvironmentTemplateOperation = () =>
  ({
    name: "CreateEnvironmentTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.CreateEnvironmentTemplate",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateEnvironmentTemplateInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateEnvironmentTemplateInput,
    output: Schemas_CreateEnvironmentTemplateOutput,
    errors: [
      protonErrorValidationException,
      protonErrorServiceQuotaExceededException,
      protonErrorAccessDeniedException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const createEnvironmentTemplateVersionOperation = () =>
  ({
    name: "CreateEnvironmentTemplateVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.CreateEnvironmentTemplateVersion",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateEnvironmentTemplateVersionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateEnvironmentTemplateVersionInput,
    output: Schemas_CreateEnvironmentTemplateVersionOutput,
    errors: [
      protonErrorValidationException,
      protonErrorServiceQuotaExceededException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const createRepositoryOperation = () =>
  ({
    name: "CreateRepository",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.CreateRepository",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateRepositoryInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateRepositoryInput,
    output: Schemas_CreateRepositoryOutput,
    errors: [
      protonErrorValidationException,
      protonErrorServiceQuotaExceededException,
      protonErrorAccessDeniedException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const createServiceOperation = () =>
  ({
    name: "CreateService",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.CreateService",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateServiceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateServiceInput,
    output: Schemas_CreateServiceOutput,
    errors: [
      protonErrorValidationException,
      protonErrorServiceQuotaExceededException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const createServiceInstanceOperation = () =>
  ({
    name: "CreateServiceInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.CreateServiceInstance",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateServiceInstanceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateServiceInstanceInput,
    output: Schemas_CreateServiceInstanceOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const createServiceSyncConfigOperation = () =>
  ({
    name: "CreateServiceSyncConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.CreateServiceSyncConfig",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateServiceSyncConfigInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateServiceSyncConfigInput,
    output: Schemas_CreateServiceSyncConfigOutput,
    errors: [
      protonErrorValidationException,
      protonErrorServiceQuotaExceededException,
      protonErrorAccessDeniedException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const createServiceTemplateOperation = () =>
  ({
    name: "CreateServiceTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.CreateServiceTemplate",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateServiceTemplateInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateServiceTemplateInput,
    output: Schemas_CreateServiceTemplateOutput,
    errors: [
      protonErrorValidationException,
      protonErrorServiceQuotaExceededException,
      protonErrorAccessDeniedException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const createServiceTemplateVersionOperation = () =>
  ({
    name: "CreateServiceTemplateVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.CreateServiceTemplateVersion",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateServiceTemplateVersionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateServiceTemplateVersionInput,
    output: Schemas_CreateServiceTemplateVersionOutput,
    errors: [
      protonErrorValidationException,
      protonErrorServiceQuotaExceededException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const createTemplateSyncConfigOperation = () =>
  ({
    name: "CreateTemplateSyncConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.CreateTemplateSyncConfig",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateTemplateSyncConfigInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateTemplateSyncConfigInput,
    output: Schemas_CreateTemplateSyncConfigOutput,
    errors: [
      protonErrorValidationException,
      protonErrorServiceQuotaExceededException,
      protonErrorAccessDeniedException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const deleteComponentOperation = () =>
  ({
    name: "DeleteComponent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.DeleteComponent",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteComponentInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteComponentInput,
    output: Schemas_DeleteComponentOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const deleteDeploymentOperation = () =>
  ({
    name: "DeleteDeployment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.DeleteDeployment",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteDeploymentInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteDeploymentInput,
    output: Schemas_DeleteDeploymentOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const deleteEnvironmentOperation = () =>
  ({
    name: "DeleteEnvironment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.DeleteEnvironment",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteEnvironmentInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteEnvironmentInput,
    output: Schemas_DeleteEnvironmentOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const deleteEnvironmentAccountConnectionOperation = () =>
  ({
    name: "DeleteEnvironmentAccountConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.DeleteEnvironmentAccountConnection",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteEnvironmentAccountConnectionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteEnvironmentAccountConnectionInput,
    output: Schemas_DeleteEnvironmentAccountConnectionOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const deleteEnvironmentTemplateOperation = () =>
  ({
    name: "DeleteEnvironmentTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.DeleteEnvironmentTemplate",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteEnvironmentTemplateInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteEnvironmentTemplateInput,
    output: Schemas_DeleteEnvironmentTemplateOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const deleteEnvironmentTemplateVersionOperation = () =>
  ({
    name: "DeleteEnvironmentTemplateVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.DeleteEnvironmentTemplateVersion",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteEnvironmentTemplateVersionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteEnvironmentTemplateVersionInput,
    output: Schemas_DeleteEnvironmentTemplateVersionOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const deleteRepositoryOperation = () =>
  ({
    name: "DeleteRepository",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.DeleteRepository",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteRepositoryInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteRepositoryInput,
    output: Schemas_DeleteRepositoryOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const deleteServiceOperation = () =>
  ({
    name: "DeleteService",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.DeleteService",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteServiceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteServiceInput,
    output: Schemas_DeleteServiceOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const deleteServiceSyncConfigOperation = () =>
  ({
    name: "DeleteServiceSyncConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.DeleteServiceSyncConfig",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteServiceSyncConfigInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteServiceSyncConfigInput,
    output: Schemas_DeleteServiceSyncConfigOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const deleteServiceTemplateOperation = () =>
  ({
    name: "DeleteServiceTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.DeleteServiceTemplate",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteServiceTemplateInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteServiceTemplateInput,
    output: Schemas_DeleteServiceTemplateOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const deleteServiceTemplateVersionOperation = () =>
  ({
    name: "DeleteServiceTemplateVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.DeleteServiceTemplateVersion",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteServiceTemplateVersionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteServiceTemplateVersionInput,
    output: Schemas_DeleteServiceTemplateVersionOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const deleteTemplateSyncConfigOperation = () =>
  ({
    name: "DeleteTemplateSyncConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.DeleteTemplateSyncConfig",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteTemplateSyncConfigInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteTemplateSyncConfigInput,
    output: Schemas_DeleteTemplateSyncConfigOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const getAccountSettingsOperation = () =>
  ({
    name: "GetAccountSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.GetAccountSettings",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetAccountSettingsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetAccountSettingsInput,
    output: Schemas_GetAccountSettingsOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const getComponentOperation = () =>
  ({
    name: "GetComponent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.GetComponent",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetComponentInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetComponentInput,
    output: Schemas_GetComponentOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const getDeploymentOperation = () =>
  ({
    name: "GetDeployment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.GetDeployment",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetDeploymentInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetDeploymentInput,
    output: Schemas_GetDeploymentOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const getEnvironmentOperation = () =>
  ({
    name: "GetEnvironment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.GetEnvironment",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetEnvironmentInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetEnvironmentInput,
    output: Schemas_GetEnvironmentOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const getEnvironmentAccountConnectionOperation = () =>
  ({
    name: "GetEnvironmentAccountConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.GetEnvironmentAccountConnection",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetEnvironmentAccountConnectionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetEnvironmentAccountConnectionInput,
    output: Schemas_GetEnvironmentAccountConnectionOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const getEnvironmentTemplateOperation = () =>
  ({
    name: "GetEnvironmentTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.GetEnvironmentTemplate",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetEnvironmentTemplateInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetEnvironmentTemplateInput,
    output: Schemas_GetEnvironmentTemplateOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const getEnvironmentTemplateVersionOperation = () =>
  ({
    name: "GetEnvironmentTemplateVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.GetEnvironmentTemplateVersion",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetEnvironmentTemplateVersionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetEnvironmentTemplateVersionInput,
    output: Schemas_GetEnvironmentTemplateVersionOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const getRepositoryOperation = () =>
  ({
    name: "GetRepository",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.GetRepository",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetRepositoryInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetRepositoryInput,
    output: Schemas_GetRepositoryOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const getRepositorySyncStatusOperation = () =>
  ({
    name: "GetRepositorySyncStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.GetRepositorySyncStatus",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetRepositorySyncStatusInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetRepositorySyncStatusInput,
    output: Schemas_GetRepositorySyncStatusOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const getResourcesSummaryOperation = () =>
  ({
    name: "GetResourcesSummary",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.GetResourcesSummary",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetResourcesSummaryInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetResourcesSummaryInput,
    output: Schemas_GetResourcesSummaryOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const getServiceOperation = () =>
  ({
    name: "GetService",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.GetService",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetServiceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetServiceInput,
    output: Schemas_GetServiceOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const getServiceInstanceOperation = () =>
  ({
    name: "GetServiceInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.GetServiceInstance",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetServiceInstanceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetServiceInstanceInput,
    output: Schemas_GetServiceInstanceOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const getServiceInstanceSyncStatusOperation = () =>
  ({
    name: "GetServiceInstanceSyncStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.GetServiceInstanceSyncStatus",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetServiceInstanceSyncStatusInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetServiceInstanceSyncStatusInput,
    output: Schemas_GetServiceInstanceSyncStatusOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const getServiceSyncBlockerSummaryOperation = () =>
  ({
    name: "GetServiceSyncBlockerSummary",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.GetServiceSyncBlockerSummary",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetServiceSyncBlockerSummaryInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetServiceSyncBlockerSummaryInput,
    output: Schemas_GetServiceSyncBlockerSummaryOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const getServiceSyncConfigOperation = () =>
  ({
    name: "GetServiceSyncConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.GetServiceSyncConfig",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetServiceSyncConfigInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetServiceSyncConfigInput,
    output: Schemas_GetServiceSyncConfigOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const getServiceTemplateOperation = () =>
  ({
    name: "GetServiceTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.GetServiceTemplate",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetServiceTemplateInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetServiceTemplateInput,
    output: Schemas_GetServiceTemplateOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const getServiceTemplateVersionOperation = () =>
  ({
    name: "GetServiceTemplateVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.GetServiceTemplateVersion",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetServiceTemplateVersionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetServiceTemplateVersionInput,
    output: Schemas_GetServiceTemplateVersionOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const getTemplateSyncConfigOperation = () =>
  ({
    name: "GetTemplateSyncConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.GetTemplateSyncConfig",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetTemplateSyncConfigInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetTemplateSyncConfigInput,
    output: Schemas_GetTemplateSyncConfigOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const getTemplateSyncStatusOperation = () =>
  ({
    name: "GetTemplateSyncStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.GetTemplateSyncStatus",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetTemplateSyncStatusInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetTemplateSyncStatusInput,
    output: Schemas_GetTemplateSyncStatusOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const listComponentOutputsOperation = () =>
  ({
    name: "ListComponentOutputs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.ListComponentOutputs",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListComponentOutputsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListComponentOutputsInput,
    output: Schemas_ListComponentOutputsOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const listComponentProvisionedResourcesOperation = () =>
  ({
    name: "ListComponentProvisionedResources",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.ListComponentProvisionedResources",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListComponentProvisionedResourcesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListComponentProvisionedResourcesInput,
    output: Schemas_ListComponentProvisionedResourcesOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const listComponentsOperation = () =>
  ({
    name: "ListComponents",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.ListComponents",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListComponentsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListComponentsInput,
    output: Schemas_ListComponentsOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const listDeploymentsOperation = () =>
  ({
    name: "ListDeployments",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.ListDeployments",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListDeploymentsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListDeploymentsInput,
    output: Schemas_ListDeploymentsOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const listEnvironmentAccountConnectionsOperation = () =>
  ({
    name: "ListEnvironmentAccountConnections",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.ListEnvironmentAccountConnections",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListEnvironmentAccountConnectionsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListEnvironmentAccountConnectionsInput,
    output: Schemas_ListEnvironmentAccountConnectionsOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const listEnvironmentOutputsOperation = () =>
  ({
    name: "ListEnvironmentOutputs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.ListEnvironmentOutputs",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListEnvironmentOutputsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListEnvironmentOutputsInput,
    output: Schemas_ListEnvironmentOutputsOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const listEnvironmentProvisionedResourcesOperation = () =>
  ({
    name: "ListEnvironmentProvisionedResources",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.ListEnvironmentProvisionedResources",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListEnvironmentProvisionedResourcesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListEnvironmentProvisionedResourcesInput,
    output: Schemas_ListEnvironmentProvisionedResourcesOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const listEnvironmentTemplateVersionsOperation = () =>
  ({
    name: "ListEnvironmentTemplateVersions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.ListEnvironmentTemplateVersions",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListEnvironmentTemplateVersionsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListEnvironmentTemplateVersionsInput,
    output: Schemas_ListEnvironmentTemplateVersionsOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const listEnvironmentTemplatesOperation = () =>
  ({
    name: "ListEnvironmentTemplates",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.ListEnvironmentTemplates",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListEnvironmentTemplatesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListEnvironmentTemplatesInput,
    output: Schemas_ListEnvironmentTemplatesOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const listEnvironmentsOperation = () =>
  ({
    name: "ListEnvironments",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.ListEnvironments",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListEnvironmentsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListEnvironmentsInput,
    output: Schemas_ListEnvironmentsOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const listRepositoriesOperation = () =>
  ({
    name: "ListRepositories",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.ListRepositories",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListRepositoriesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListRepositoriesInput,
    output: Schemas_ListRepositoriesOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const listRepositorySyncDefinitionsOperation = () =>
  ({
    name: "ListRepositorySyncDefinitions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.ListRepositorySyncDefinitions",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListRepositorySyncDefinitionsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListRepositorySyncDefinitionsInput,
    output: Schemas_ListRepositorySyncDefinitionsOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const listServiceInstanceOutputsOperation = () =>
  ({
    name: "ListServiceInstanceOutputs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.ListServiceInstanceOutputs",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListServiceInstanceOutputsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListServiceInstanceOutputsInput,
    output: Schemas_ListServiceInstanceOutputsOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const listServiceInstanceProvisionedResourcesOperation = () =>
  ({
    name: "ListServiceInstanceProvisionedResources",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AwsProton20200720.ListServiceInstanceProvisionedResources",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListServiceInstanceProvisionedResourcesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListServiceInstanceProvisionedResourcesInput,
    output: Schemas_ListServiceInstanceProvisionedResourcesOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const listServiceInstancesOperation = () =>
  ({
    name: "ListServiceInstances",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.ListServiceInstances",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListServiceInstancesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListServiceInstancesInput,
    output: Schemas_ListServiceInstancesOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const listServicePipelineOutputsOperation = () =>
  ({
    name: "ListServicePipelineOutputs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.ListServicePipelineOutputs",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListServicePipelineOutputsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListServicePipelineOutputsInput,
    output: Schemas_ListServicePipelineOutputsOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const listServicePipelineProvisionedResourcesOperation = () =>
  ({
    name: "ListServicePipelineProvisionedResources",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AwsProton20200720.ListServicePipelineProvisionedResources",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListServicePipelineProvisionedResourcesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListServicePipelineProvisionedResourcesInput,
    output: Schemas_ListServicePipelineProvisionedResourcesOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const listServiceTemplateVersionsOperation = () =>
  ({
    name: "ListServiceTemplateVersions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.ListServiceTemplateVersions",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListServiceTemplateVersionsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListServiceTemplateVersionsInput,
    output: Schemas_ListServiceTemplateVersionsOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const listServiceTemplatesOperation = () =>
  ({
    name: "ListServiceTemplates",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.ListServiceTemplates",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListServiceTemplatesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListServiceTemplatesInput,
    output: Schemas_ListServiceTemplatesOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const listServicesOperation = () =>
  ({
    name: "ListServices",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.ListServices",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListServicesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListServicesInput,
    output: Schemas_ListServicesOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.ListTagsForResource",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceInput,
    output: Schemas_ListTagsForResourceOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const notifyResourceDeploymentStatusChangeOperation = () =>
  ({
    name: "NotifyResourceDeploymentStatusChange",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.NotifyResourceDeploymentStatusChange",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_NotifyResourceDeploymentStatusChangeInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_NotifyResourceDeploymentStatusChangeInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      protonErrorValidationException,
      protonErrorServiceQuotaExceededException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const rejectEnvironmentAccountConnectionOperation = () =>
  ({
    name: "RejectEnvironmentAccountConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.RejectEnvironmentAccountConnection",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_RejectEnvironmentAccountConnectionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_RejectEnvironmentAccountConnectionInput,
    output: Schemas_RejectEnvironmentAccountConnectionOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.TagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_TagResourceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_TagResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.UntagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UntagResourceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UntagResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const updateAccountSettingsOperation = () =>
  ({
    name: "UpdateAccountSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.UpdateAccountSettings",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateAccountSettingsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateAccountSettingsInput,
    output: Schemas_UpdateAccountSettingsOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const updateComponentOperation = () =>
  ({
    name: "UpdateComponent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.UpdateComponent",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_UpdateComponentInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateComponentInput,
    output: Schemas_UpdateComponentOutput,
    errors: [
      protonErrorValidationException,
      protonErrorServiceQuotaExceededException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const updateEnvironmentOperation = () =>
  ({
    name: "UpdateEnvironment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.UpdateEnvironment",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateEnvironmentInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateEnvironmentInput,
    output: Schemas_UpdateEnvironmentOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const updateEnvironmentAccountConnectionOperation = () =>
  ({
    name: "UpdateEnvironmentAccountConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.UpdateEnvironmentAccountConnection",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateEnvironmentAccountConnectionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateEnvironmentAccountConnectionInput,
    output: Schemas_UpdateEnvironmentAccountConnectionOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const updateEnvironmentTemplateOperation = () =>
  ({
    name: "UpdateEnvironmentTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.UpdateEnvironmentTemplate",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateEnvironmentTemplateInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateEnvironmentTemplateInput,
    output: Schemas_UpdateEnvironmentTemplateOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const updateEnvironmentTemplateVersionOperation = () =>
  ({
    name: "UpdateEnvironmentTemplateVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.UpdateEnvironmentTemplateVersion",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateEnvironmentTemplateVersionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateEnvironmentTemplateVersionInput,
    output: Schemas_UpdateEnvironmentTemplateVersionOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const updateServiceOperation = () =>
  ({
    name: "UpdateService",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.UpdateService",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateServiceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateServiceInput,
    output: Schemas_UpdateServiceOutput,
    errors: [
      protonErrorValidationException,
      protonErrorServiceQuotaExceededException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const updateServiceInstanceOperation = () =>
  ({
    name: "UpdateServiceInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.UpdateServiceInstance",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_UpdateServiceInstanceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateServiceInstanceInput,
    output: Schemas_UpdateServiceInstanceOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const updateServicePipelineOperation = () =>
  ({
    name: "UpdateServicePipeline",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.UpdateServicePipeline",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateServicePipelineInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateServicePipelineInput,
    output: Schemas_UpdateServicePipelineOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const updateServiceSyncBlockerOperation = () =>
  ({
    name: "UpdateServiceSyncBlocker",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.UpdateServiceSyncBlocker",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateServiceSyncBlockerInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateServiceSyncBlockerInput,
    output: Schemas_UpdateServiceSyncBlockerOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const updateServiceSyncConfigOperation = () =>
  ({
    name: "UpdateServiceSyncConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.UpdateServiceSyncConfig",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateServiceSyncConfigInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateServiceSyncConfigInput,
    output: Schemas_UpdateServiceSyncConfigOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const updateServiceTemplateOperation = () =>
  ({
    name: "UpdateServiceTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.UpdateServiceTemplate",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateServiceTemplateInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateServiceTemplateInput,
    output: Schemas_UpdateServiceTemplateOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const updateServiceTemplateVersionOperation = () =>
  ({
    name: "UpdateServiceTemplateVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.UpdateServiceTemplateVersion",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateServiceTemplateVersionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateServiceTemplateVersionInput,
    output: Schemas_UpdateServiceTemplateVersionOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

const updateTemplateSyncConfigOperation = () =>
  ({
    name: "UpdateTemplateSyncConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AwsProton20200720.UpdateTemplateSyncConfig",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateTemplateSyncConfigInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateTemplateSyncConfigInput,
    output: Schemas_UpdateTemplateSyncConfigOutput,
    errors: [
      protonErrorValidationException,
      protonErrorAccessDeniedException,
      protonErrorResourceNotFoundException,
      protonErrorConflictException,
      protonErrorThrottlingException,
      protonErrorInternalServerException,
    ],
  }) as const;

/** In a management account, an environment account connection request is accepted. When the environment account connection request is accepted, Proton can use the associated IAM role to provision environment infrastructure resources in the associated environment account. */
export const makeAcceptEnvironmentAccountConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(
      acceptEnvironmentAccountConnectionOperation(),
    ),
  );

/** Attempts to cancel a component deployment (for a component that is in the IN_PROGRESS deployment status). */
export const makeCancelComponentDeployment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(cancelComponentDeploymentOperation()),
  );

/** Attempts to cancel an environment deployment on an UpdateEnvironment action, if the deployment is IN_PROGRESS. For more information, see Update an environment in the Proton User guide. */
export const makeCancelEnvironmentDeployment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(cancelEnvironmentDeploymentOperation()),
  );

/** Attempts to cancel a service instance deployment on an UpdateServiceInstance action, if the deployment is IN_PROGRESS. For more information, see Update a service instance in the Proton User guide. */
export const makeCancelServiceInstanceDeployment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(
      cancelServiceInstanceDeploymentOperation(),
    ),
  );

/** Attempts to cancel a service pipeline deployment on an UpdateServicePipeline action, if the deployment is IN_PROGRESS. For more information, see Update a service pipeline in the Proton User guide. */
export const makeCancelServicePipelineDeployment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(
      cancelServicePipelineDeploymentOperation(),
    ),
  );

/** Create an Proton component. A component is an infrastructure extension for a service instance. */
export const makeCreateComponent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(createComponentOperation()),
  );

/** Deploy a new environment. An Proton environment is created from an environment template that defines infrastructure and resources that can be shared across services. */
export const makeCreateEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(createEnvironmentOperation()),
  );

/** Create an environment account connection in an environment account so that environment infrastructure resources can be provisioned in the environment account from a management account. */
export const makeCreateEnvironmentAccountConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(
      createEnvironmentAccountConnectionOperation(),
    ),
  );

/** Create an environment template for Proton. For more information, see Environment Templates in the Proton User Guide. */
export const makeCreateEnvironmentTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(createEnvironmentTemplateOperation()),
  );

/** Create a new major or minor version of an environment template. A major version of an environment template is a version that isn't backwards compatible. A minor version of an environment template is a version that's backwards compatible within its major version. */
export const makeCreateEnvironmentTemplateVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(
      createEnvironmentTemplateVersionOperation(),
    ),
  );

/** Create and register a link to a repository. Proton uses the link to repeatedly access the repository, to either push to it (self-managed provisioning) or pull from it (template sync). You can share a linked repository across multiple resources (like environments using self-managed provisioning, or synced templates). When you create a repository link, Proton creates a service-linked role for you. */
export const makeCreateRepository = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(createRepositoryOperation()),
  );

/** Create an Proton service. An Proton service is an instantiation of a service template and often includes several service instances and pipeline. For more information, see Services in the Proton User Guide. */
export const makeCreateService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(createServiceOperation()),
  );

/** Create a service instance. */
export const makeCreateServiceInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(createServiceInstanceOperation()),
  );

/** Create the Proton Ops configuration file. */
export const makeCreateServiceSyncConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(createServiceSyncConfigOperation()),
  );

/** Create a service template. The administrator creates a service template to define standardized infrastructure and an optional CI/CD service pipeline. Developers, in turn, select the service template from Proton. If the selected service template includes a service pipeline definition, they provide a link to their source code repository. Proton then deploys and manages the infrastructure defined by the selected service template. For more information, see Proton templates in the Proton User Guide. */
export const makeCreateServiceTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(createServiceTemplateOperation()),
  );

/** Create a new major or minor version of a service template. A major version of a service template is a version that isn't backward compatible. A minor version of a service template is a version that's backward compatible within its major version. */
export const makeCreateServiceTemplateVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(createServiceTemplateVersionOperation()),
  );

/** Set up a template to create new template versions automatically by tracking a linked repository. A linked repository is a repository that has been registered with Proton. For more information, see CreateRepository. */
export const makeCreateTemplateSyncConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(createTemplateSyncConfigOperation()),
  );

/** Delete an Proton component resource. */
export const makeDeleteComponent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(deleteComponentOperation()),
  );

/** Delete the deployment. */
export const makeDeleteDeployment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(deleteDeploymentOperation()),
  );

/** Delete an environment. */
export const makeDeleteEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(deleteEnvironmentOperation()),
  );

/** In an environment account, delete an environment account connection. */
export const makeDeleteEnvironmentAccountConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(
      deleteEnvironmentAccountConnectionOperation(),
    ),
  );

/** If no other major or minor versions of an environment template exist, delete the environment template. */
export const makeDeleteEnvironmentTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(deleteEnvironmentTemplateOperation()),
  );

/** If no other minor versions of an environment template exist, delete a major version of the environment template if it's not the Recommended version. Delete the Recommended version of the environment template if no other major versions or minor versions of the environment template exist. A major version of an environment template is a version that's not backward compatible. */
export const makeDeleteEnvironmentTemplateVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(
      deleteEnvironmentTemplateVersionOperation(),
    ),
  );

/** De-register and unlink your repository. */
export const makeDeleteRepository = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(deleteRepositoryOperation()),
  );

/** Delete a service, with its instances and pipeline. */
export const makeDeleteService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(deleteServiceOperation()),
  );

/** Delete the Proton Ops file. */
export const makeDeleteServiceSyncConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(deleteServiceSyncConfigOperation()),
  );

/** If no other major or minor versions of the service template exist, delete the service template. */
export const makeDeleteServiceTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(deleteServiceTemplateOperation()),
  );

/** If no other minor versions of a service template exist, delete a major version of the service template if it's not the Recommended version. Delete the Recommended version of the service template if no other major versions or minor versions of the service template exist. A major version of a service template is a version that isn't backwards compatible. */
export const makeDeleteServiceTemplateVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(deleteServiceTemplateVersionOperation()),
  );

/** Delete a template sync configuration. */
export const makeDeleteTemplateSyncConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(deleteTemplateSyncConfigOperation()),
  );

/** Get detail data for Proton account-wide settings. */
export const makeGetAccountSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(getAccountSettingsOperation()),
  );

/** Get detailed data for a component. */
export const makeGetComponent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(getComponentOperation()),
  );

/** Get detailed data for a deployment. */
export const makeGetDeployment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(getDeploymentOperation()),
  );

/** Get detailed data for an environment. */
export const makeGetEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(getEnvironmentOperation()),
  );

/** In an environment account, get the detailed data for an environment account connection. */
export const makeGetEnvironmentAccountConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(
      getEnvironmentAccountConnectionOperation(),
    ),
  );

/** Get detailed data for an environment template. */
export const makeGetEnvironmentTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(getEnvironmentTemplateOperation()),
  );

/** Get detailed data for a major or minor version of an environment template. */
export const makeGetEnvironmentTemplateVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(getEnvironmentTemplateVersionOperation()),
  );

/** Get detail data for a linked repository. */
export const makeGetRepository = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(getRepositoryOperation()),
  );

/** Get the sync status of a repository used for Proton template sync. For more information about template sync, see . */
export const makeGetRepositorySyncStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(getRepositorySyncStatusOperation()),
  );

/** Get counts of Proton resources. */
export const makeGetResourcesSummary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(getResourcesSummaryOperation()),
  );

/** Get detailed data for a service. */
export const makeGetService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(getServiceOperation()),
  );

/** Get detailed data for a service instance. A service instance is an instantiation of service template and it runs in a specific environment. */
export const makeGetServiceInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(getServiceInstanceOperation()),
  );

/** Get the status of the synced service instance. */
export const makeGetServiceInstanceSyncStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(getServiceInstanceSyncStatusOperation()),
  );

/** Get detailed data for the service sync blocker summary. */
export const makeGetServiceSyncBlockerSummary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(getServiceSyncBlockerSummaryOperation()),
  );

/** Get detailed information for the service sync configuration. */
export const makeGetServiceSyncConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(getServiceSyncConfigOperation()),
  );

/** Get detailed data for a service template. */
export const makeGetServiceTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(getServiceTemplateOperation()),
  );

/** Get detailed data for a major or minor version of a service template. */
export const makeGetServiceTemplateVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(getServiceTemplateVersionOperation()),
  );

/** Get detail data for a template sync configuration. */
export const makeGetTemplateSyncConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(getTemplateSyncConfigOperation()),
  );

/** Get the status of a template sync. */
export const makeGetTemplateSyncStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(getTemplateSyncStatusOperation()),
  );

/** Get a list of component Infrastructure as Code (IaC) outputs. This call returns one page. Use listComponentOutputsPages to read subsequent pages. */
export const makeListComponentOutputs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(listComponentOutputsOperation()),
  );

/** List provisioned resources for a component with details. This call returns one page. Use listComponentProvisionedResourcesPages to read subsequent pages. */
export const makeListComponentProvisionedResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(
      listComponentProvisionedResourcesOperation(),
    ),
  );

/** List components with summary data. You can filter the result list by environment, service, or a single service instance. This call returns one page. Use listComponentsPages to read subsequent pages. */
export const makeListComponents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(listComponentsOperation()),
  );

/** List deployments. You can filter the result list by environment, service, or a single service instance. This call returns one page. Use listDeploymentsPages to read subsequent pages. */
export const makeListDeployments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(listDeploymentsOperation()),
  );

/** View a list of environment account connections. This call returns one page. Use listEnvironmentAccountConnectionsPages to read subsequent pages. */
export const makeListEnvironmentAccountConnections = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(
      listEnvironmentAccountConnectionsOperation(),
    ),
  );

/** List the infrastructure as code outputs for your environment. This call returns one page. Use listEnvironmentOutputsPages to read subsequent pages. */
export const makeListEnvironmentOutputs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(listEnvironmentOutputsOperation()),
  );

/** List the provisioned resources for your environment. This call returns one page. Use listEnvironmentProvisionedResourcesPages to read subsequent pages. */
export const makeListEnvironmentProvisionedResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(
      listEnvironmentProvisionedResourcesOperation(),
    ),
  );

/** List major or minor versions of an environment template with detail data. This call returns one page. Use listEnvironmentTemplateVersionsPages to read subsequent pages. */
export const makeListEnvironmentTemplateVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(
      listEnvironmentTemplateVersionsOperation(),
    ),
  );

/** List environment templates. This call returns one page. Use listEnvironmentTemplatesPages to read subsequent pages. */
export const makeListEnvironmentTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(listEnvironmentTemplatesOperation()),
  );

/** List environments with detail data summaries. This call returns one page. Use listEnvironmentsPages to read subsequent pages. */
export const makeListEnvironments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(listEnvironmentsOperation()),
  );

/** List linked repositories with detail data. This call returns one page. Use listRepositoriesPages to read subsequent pages. */
export const makeListRepositories = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(listRepositoriesOperation()),
  );

/** List repository sync definitions with detail data. This call returns one page. Use listRepositorySyncDefinitionsPages to read subsequent pages. */
export const makeListRepositorySyncDefinitions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(listRepositorySyncDefinitionsOperation()),
  );

/** Get a list service of instance Infrastructure as Code (IaC) outputs. This call returns one page. Use listServiceInstanceOutputsPages to read subsequent pages. */
export const makeListServiceInstanceOutputs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(listServiceInstanceOutputsOperation()),
  );

/** List provisioned resources for a service instance with details. This call returns one page. Use listServiceInstanceProvisionedResourcesPages to read subsequent pages. */
export const makeListServiceInstanceProvisionedResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(
      listServiceInstanceProvisionedResourcesOperation(),
    ),
  );

/** List service instances with summary data. This action lists service instances of all services in the Amazon Web Services account. This call returns one page. Use listServiceInstancesPages to read subsequent pages. */
export const makeListServiceInstances = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(listServiceInstancesOperation()),
  );

/** Get a list of service pipeline Infrastructure as Code (IaC) outputs. This call returns one page. Use listServicePipelineOutputsPages to read subsequent pages. */
export const makeListServicePipelineOutputs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(listServicePipelineOutputsOperation()),
  );

/** List provisioned resources for a service and pipeline with details. This call returns one page. Use listServicePipelineProvisionedResourcesPages to read subsequent pages. */
export const makeListServicePipelineProvisionedResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(
      listServicePipelineProvisionedResourcesOperation(),
    ),
  );

/** List major or minor versions of a service template with detail data. This call returns one page. Use listServiceTemplateVersionsPages to read subsequent pages. */
export const makeListServiceTemplateVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(listServiceTemplateVersionsOperation()),
  );

/** List service templates with detail data. This call returns one page. Use listServiceTemplatesPages to read subsequent pages. */
export const makeListServiceTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(listServiceTemplatesOperation()),
  );

/** List services with summaries of detail data. This call returns one page. Use listServicesPages to read subsequent pages. */
export const makeListServices = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(listServicesOperation()),
  );

/** List tags for a resource. For more information, see Proton resources and tagging in the Proton User Guide. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(listTagsForResourceOperation()),
  );

/** Notify Proton of status changes to a provisioned resource when you use self-managed provisioning. Success means AWS accepted the request. */
export const makeNotifyResourceDeploymentStatusChange = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(
      notifyResourceDeploymentStatusChangeOperation(),
    ),
  );

/** In a management account, reject an environment account connection from another environment account. */
export const makeRejectEnvironmentAccountConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(
      rejectEnvironmentAccountConnectionOperation(),
    ),
  );

/** Tag a resource. A tag is a key-value pair of metadata that you associate with an Proton resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(tagResourceOperation()),
  );

/** Remove a customer tag from a resource. A tag is a key-value pair of metadata associated with an Proton resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(untagResourceOperation()),
  );

/** Update Proton settings that are used for multiple services in the Amazon Web Services account. */
export const makeUpdateAccountSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(updateAccountSettingsOperation()),
  );

/** Update a component. */
export const makeUpdateComponent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(updateComponentOperation()),
  );

/** Update an environment. */
export const makeUpdateEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(updateEnvironmentOperation()),
  );

/** In an environment account, update an environment account connection to use a new IAM role. */
export const makeUpdateEnvironmentAccountConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(
      updateEnvironmentAccountConnectionOperation(),
    ),
  );

/** Update an environment template. */
export const makeUpdateEnvironmentTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(updateEnvironmentTemplateOperation()),
  );

/** Update a major or minor version of an environment template. */
export const makeUpdateEnvironmentTemplateVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(
      updateEnvironmentTemplateVersionOperation(),
    ),
  );

/** Edit a service description or use a spec to add and delete service instances. */
export const makeUpdateService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(updateServiceOperation()),
  );

/** Update a service instance. */
export const makeUpdateServiceInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(updateServiceInstanceOperation()),
  );

/** Update the service pipeline. */
export const makeUpdateServicePipeline = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(updateServicePipelineOperation()),
  );

/** Update the service sync blocker by resolving it. */
export const makeUpdateServiceSyncBlocker = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(updateServiceSyncBlockerOperation()),
  );

/** Update the Proton Ops config file. */
export const makeUpdateServiceSyncConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(updateServiceSyncConfigOperation()),
  );

/** Update a service template. */
export const makeUpdateServiceTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(updateServiceTemplateOperation()),
  );

/** Update a major or minor version of a service template. */
export const makeUpdateServiceTemplateVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(updateServiceTemplateVersionOperation()),
  );

/** Update template sync configuration parameters, except for the templateName and templateType. Repository details (branch, name, and provider) should be of a linked repository. A linked repository is a repository that has been registered with Proton. For more information, see CreateRepository. */
export const makeUpdateTemplateSyncConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(protonService)(updateTemplateSyncConfigOperation()),
  );

/** The makeProtonClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeProtonClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(protonService);
    const bindOperationPages = aws.bindOperationPages(protonService);
    const listComponentOutputsOperationDefinition =
      listComponentOutputsOperation();
    const listComponentProvisionedResourcesOperationDefinition =
      listComponentProvisionedResourcesOperation();
    const listComponentsOperationDefinition = listComponentsOperation();
    const listDeploymentsOperationDefinition = listDeploymentsOperation();
    const listEnvironmentAccountConnectionsOperationDefinition =
      listEnvironmentAccountConnectionsOperation();
    const listEnvironmentOutputsOperationDefinition =
      listEnvironmentOutputsOperation();
    const listEnvironmentProvisionedResourcesOperationDefinition =
      listEnvironmentProvisionedResourcesOperation();
    const listEnvironmentTemplateVersionsOperationDefinition =
      listEnvironmentTemplateVersionsOperation();
    const listEnvironmentTemplatesOperationDefinition =
      listEnvironmentTemplatesOperation();
    const listEnvironmentsOperationDefinition = listEnvironmentsOperation();
    const listRepositoriesOperationDefinition = listRepositoriesOperation();
    const listRepositorySyncDefinitionsOperationDefinition =
      listRepositorySyncDefinitionsOperation();
    const listServiceInstanceOutputsOperationDefinition =
      listServiceInstanceOutputsOperation();
    const listServiceInstanceProvisionedResourcesOperationDefinition =
      listServiceInstanceProvisionedResourcesOperation();
    const listServiceInstancesOperationDefinition =
      listServiceInstancesOperation();
    const listServicePipelineOutputsOperationDefinition =
      listServicePipelineOutputsOperation();
    const listServicePipelineProvisionedResourcesOperationDefinition =
      listServicePipelineProvisionedResourcesOperation();
    const listServiceTemplateVersionsOperationDefinition =
      listServiceTemplateVersionsOperation();
    const listServiceTemplatesOperationDefinition =
      listServiceTemplatesOperation();
    const listServicesOperationDefinition = listServicesOperation();
    const listTagsForResourceOperationDefinition =
      listTagsForResourceOperation();
    return {
      /** In a management account, an environment account connection request is accepted. When the environment account connection request is accepted, Proton can use the associated IAM role to provision environment infrastructure resources in the associated environment account. */
      acceptEnvironmentAccountConnection: bindOperation(
        acceptEnvironmentAccountConnectionOperation(),
      ),
      /** Attempts to cancel a component deployment (for a component that is in the IN_PROGRESS deployment status). */
      cancelComponentDeployment: bindOperation(
        cancelComponentDeploymentOperation(),
      ),
      /** Attempts to cancel an environment deployment on an UpdateEnvironment action, if the deployment is IN_PROGRESS. For more information, see Update an environment in the Proton User guide. */
      cancelEnvironmentDeployment: bindOperation(
        cancelEnvironmentDeploymentOperation(),
      ),
      /** Attempts to cancel a service instance deployment on an UpdateServiceInstance action, if the deployment is IN_PROGRESS. For more information, see Update a service instance in the Proton User guide. */
      cancelServiceInstanceDeployment: bindOperation(
        cancelServiceInstanceDeploymentOperation(),
      ),
      /** Attempts to cancel a service pipeline deployment on an UpdateServicePipeline action, if the deployment is IN_PROGRESS. For more information, see Update a service pipeline in the Proton User guide. */
      cancelServicePipelineDeployment: bindOperation(
        cancelServicePipelineDeploymentOperation(),
      ),
      /** Create an Proton component. A component is an infrastructure extension for a service instance. */
      createComponent: bindOperation(createComponentOperation()),
      /** Deploy a new environment. An Proton environment is created from an environment template that defines infrastructure and resources that can be shared across services. */
      createEnvironment: bindOperation(createEnvironmentOperation()),
      /** Create an environment account connection in an environment account so that environment infrastructure resources can be provisioned in the environment account from a management account. */
      createEnvironmentAccountConnection: bindOperation(
        createEnvironmentAccountConnectionOperation(),
      ),
      /** Create an environment template for Proton. For more information, see Environment Templates in the Proton User Guide. */
      createEnvironmentTemplate: bindOperation(
        createEnvironmentTemplateOperation(),
      ),
      /** Create a new major or minor version of an environment template. A major version of an environment template is a version that isn't backwards compatible. A minor version of an environment template is a version that's backwards compatible within its major version. */
      createEnvironmentTemplateVersion: bindOperation(
        createEnvironmentTemplateVersionOperation(),
      ),
      /** Create and register a link to a repository. Proton uses the link to repeatedly access the repository, to either push to it (self-managed provisioning) or pull from it (template sync). You can share a linked repository across multiple resources (like environments using self-managed provisioning, or synced templates). When you create a repository link, Proton creates a service-linked role for you. */
      createRepository: bindOperation(createRepositoryOperation()),
      /** Create an Proton service. An Proton service is an instantiation of a service template and often includes several service instances and pipeline. For more information, see Services in the Proton User Guide. */
      createService: bindOperation(createServiceOperation()),
      /** Create a service instance. */
      createServiceInstance: bindOperation(createServiceInstanceOperation()),
      /** Create the Proton Ops configuration file. */
      createServiceSyncConfig: bindOperation(
        createServiceSyncConfigOperation(),
      ),
      /** Create a service template. The administrator creates a service template to define standardized infrastructure and an optional CI/CD service pipeline. Developers, in turn, select the service template from Proton. If the selected service template includes a service pipeline definition, they provide a link to their source code repository. Proton then deploys and manages the infrastructure defined by the selected service template. For more information, see Proton templates in the Proton User Guide. */
      createServiceTemplate: bindOperation(createServiceTemplateOperation()),
      /** Create a new major or minor version of a service template. A major version of a service template is a version that isn't backward compatible. A minor version of a service template is a version that's backward compatible within its major version. */
      createServiceTemplateVersion: bindOperation(
        createServiceTemplateVersionOperation(),
      ),
      /** Set up a template to create new template versions automatically by tracking a linked repository. A linked repository is a repository that has been registered with Proton. For more information, see CreateRepository. */
      createTemplateSyncConfig: bindOperation(
        createTemplateSyncConfigOperation(),
      ),
      /** Delete an Proton component resource. */
      deleteComponent: bindOperation(deleteComponentOperation()),
      /** Delete the deployment. */
      deleteDeployment: bindOperation(deleteDeploymentOperation()),
      /** Delete an environment. */
      deleteEnvironment: bindOperation(deleteEnvironmentOperation()),
      /** In an environment account, delete an environment account connection. */
      deleteEnvironmentAccountConnection: bindOperation(
        deleteEnvironmentAccountConnectionOperation(),
      ),
      /** If no other major or minor versions of an environment template exist, delete the environment template. */
      deleteEnvironmentTemplate: bindOperation(
        deleteEnvironmentTemplateOperation(),
      ),
      /** If no other minor versions of an environment template exist, delete a major version of the environment template if it's not the Recommended version. Delete the Recommended version of the environment template if no other major versions or minor versions of the environment template exist. A major version of an environment template is a version that's not backward compatible. */
      deleteEnvironmentTemplateVersion: bindOperation(
        deleteEnvironmentTemplateVersionOperation(),
      ),
      /** De-register and unlink your repository. */
      deleteRepository: bindOperation(deleteRepositoryOperation()),
      /** Delete a service, with its instances and pipeline. */
      deleteService: bindOperation(deleteServiceOperation()),
      /** Delete the Proton Ops file. */
      deleteServiceSyncConfig: bindOperation(
        deleteServiceSyncConfigOperation(),
      ),
      /** If no other major or minor versions of the service template exist, delete the service template. */
      deleteServiceTemplate: bindOperation(deleteServiceTemplateOperation()),
      /** If no other minor versions of a service template exist, delete a major version of the service template if it's not the Recommended version. Delete the Recommended version of the service template if no other major versions or minor versions of the service template exist. A major version of a service template is a version that isn't backwards compatible. */
      deleteServiceTemplateVersion: bindOperation(
        deleteServiceTemplateVersionOperation(),
      ),
      /** Delete a template sync configuration. */
      deleteTemplateSyncConfig: bindOperation(
        deleteTemplateSyncConfigOperation(),
      ),
      /** Get detail data for Proton account-wide settings. */
      getAccountSettings: bindOperation(getAccountSettingsOperation()),
      /** Get detailed data for a component. */
      getComponent: bindOperation(getComponentOperation()),
      /** Get detailed data for a deployment. */
      getDeployment: bindOperation(getDeploymentOperation()),
      /** Get detailed data for an environment. */
      getEnvironment: bindOperation(getEnvironmentOperation()),
      /** In an environment account, get the detailed data for an environment account connection. */
      getEnvironmentAccountConnection: bindOperation(
        getEnvironmentAccountConnectionOperation(),
      ),
      /** Get detailed data for an environment template. */
      getEnvironmentTemplate: bindOperation(getEnvironmentTemplateOperation()),
      /** Get detailed data for a major or minor version of an environment template. */
      getEnvironmentTemplateVersion: bindOperation(
        getEnvironmentTemplateVersionOperation(),
      ),
      /** Get detail data for a linked repository. */
      getRepository: bindOperation(getRepositoryOperation()),
      /** Get the sync status of a repository used for Proton template sync. For more information about template sync, see . */
      getRepositorySyncStatus: bindOperation(
        getRepositorySyncStatusOperation(),
      ),
      /** Get counts of Proton resources. */
      getResourcesSummary: bindOperation(getResourcesSummaryOperation()),
      /** Get detailed data for a service. */
      getService: bindOperation(getServiceOperation()),
      /** Get detailed data for a service instance. A service instance is an instantiation of service template and it runs in a specific environment. */
      getServiceInstance: bindOperation(getServiceInstanceOperation()),
      /** Get the status of the synced service instance. */
      getServiceInstanceSyncStatus: bindOperation(
        getServiceInstanceSyncStatusOperation(),
      ),
      /** Get detailed data for the service sync blocker summary. */
      getServiceSyncBlockerSummary: bindOperation(
        getServiceSyncBlockerSummaryOperation(),
      ),
      /** Get detailed information for the service sync configuration. */
      getServiceSyncConfig: bindOperation(getServiceSyncConfigOperation()),
      /** Get detailed data for a service template. */
      getServiceTemplate: bindOperation(getServiceTemplateOperation()),
      /** Get detailed data for a major or minor version of a service template. */
      getServiceTemplateVersion: bindOperation(
        getServiceTemplateVersionOperation(),
      ),
      /** Get detail data for a template sync configuration. */
      getTemplateSyncConfig: bindOperation(getTemplateSyncConfigOperation()),
      /** Get the status of a template sync. */
      getTemplateSyncStatus: bindOperation(getTemplateSyncStatusOperation()),
      /** Get a list of component Infrastructure as Code (IaC) outputs. This call returns one page. Use listComponentOutputsPages to read subsequent pages. */
      listComponentOutputs: bindOperation(
        listComponentOutputsOperationDefinition,
      ),
      /** List provisioned resources for a component with details. This call returns one page. Use listComponentProvisionedResourcesPages to read subsequent pages. */
      listComponentProvisionedResources: bindOperation(
        listComponentProvisionedResourcesOperationDefinition,
      ),
      /** List components with summary data. You can filter the result list by environment, service, or a single service instance. This call returns one page. Use listComponentsPages to read subsequent pages. */
      listComponents: bindOperation(listComponentsOperationDefinition),
      /** List deployments. You can filter the result list by environment, service, or a single service instance. This call returns one page. Use listDeploymentsPages to read subsequent pages. */
      listDeployments: bindOperation(listDeploymentsOperationDefinition),
      /** View a list of environment account connections. This call returns one page. Use listEnvironmentAccountConnectionsPages to read subsequent pages. */
      listEnvironmentAccountConnections: bindOperation(
        listEnvironmentAccountConnectionsOperationDefinition,
      ),
      /** List the infrastructure as code outputs for your environment. This call returns one page. Use listEnvironmentOutputsPages to read subsequent pages. */
      listEnvironmentOutputs: bindOperation(
        listEnvironmentOutputsOperationDefinition,
      ),
      /** List the provisioned resources for your environment. This call returns one page. Use listEnvironmentProvisionedResourcesPages to read subsequent pages. */
      listEnvironmentProvisionedResources: bindOperation(
        listEnvironmentProvisionedResourcesOperationDefinition,
      ),
      /** List major or minor versions of an environment template with detail data. This call returns one page. Use listEnvironmentTemplateVersionsPages to read subsequent pages. */
      listEnvironmentTemplateVersions: bindOperation(
        listEnvironmentTemplateVersionsOperationDefinition,
      ),
      /** List environment templates. This call returns one page. Use listEnvironmentTemplatesPages to read subsequent pages. */
      listEnvironmentTemplates: bindOperation(
        listEnvironmentTemplatesOperationDefinition,
      ),
      /** List environments with detail data summaries. This call returns one page. Use listEnvironmentsPages to read subsequent pages. */
      listEnvironments: bindOperation(listEnvironmentsOperationDefinition),
      /** List linked repositories with detail data. This call returns one page. Use listRepositoriesPages to read subsequent pages. */
      listRepositories: bindOperation(listRepositoriesOperationDefinition),
      /** List repository sync definitions with detail data. This call returns one page. Use listRepositorySyncDefinitionsPages to read subsequent pages. */
      listRepositorySyncDefinitions: bindOperation(
        listRepositorySyncDefinitionsOperationDefinition,
      ),
      /** Get a list service of instance Infrastructure as Code (IaC) outputs. This call returns one page. Use listServiceInstanceOutputsPages to read subsequent pages. */
      listServiceInstanceOutputs: bindOperation(
        listServiceInstanceOutputsOperationDefinition,
      ),
      /** List provisioned resources for a service instance with details. This call returns one page. Use listServiceInstanceProvisionedResourcesPages to read subsequent pages. */
      listServiceInstanceProvisionedResources: bindOperation(
        listServiceInstanceProvisionedResourcesOperationDefinition,
      ),
      /** List service instances with summary data. This action lists service instances of all services in the Amazon Web Services account. This call returns one page. Use listServiceInstancesPages to read subsequent pages. */
      listServiceInstances: bindOperation(
        listServiceInstancesOperationDefinition,
      ),
      /** Get a list of service pipeline Infrastructure as Code (IaC) outputs. This call returns one page. Use listServicePipelineOutputsPages to read subsequent pages. */
      listServicePipelineOutputs: bindOperation(
        listServicePipelineOutputsOperationDefinition,
      ),
      /** List provisioned resources for a service and pipeline with details. This call returns one page. Use listServicePipelineProvisionedResourcesPages to read subsequent pages. */
      listServicePipelineProvisionedResources: bindOperation(
        listServicePipelineProvisionedResourcesOperationDefinition,
      ),
      /** List major or minor versions of a service template with detail data. This call returns one page. Use listServiceTemplateVersionsPages to read subsequent pages. */
      listServiceTemplateVersions: bindOperation(
        listServiceTemplateVersionsOperationDefinition,
      ),
      /** List service templates with detail data. This call returns one page. Use listServiceTemplatesPages to read subsequent pages. */
      listServiceTemplates: bindOperation(
        listServiceTemplatesOperationDefinition,
      ),
      /** List services with summaries of detail data. This call returns one page. Use listServicesPages to read subsequent pages. */
      listServices: bindOperation(listServicesOperationDefinition),
      /** List tags for a resource. For more information, see Proton resources and tagging in the Proton User Guide. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
      listTagsForResource: bindOperation(
        listTagsForResourceOperationDefinition,
      ),
      /** Notify Proton of status changes to a provisioned resource when you use self-managed provisioning. Success means AWS accepted the request. */
      notifyResourceDeploymentStatusChange: bindOperation(
        notifyResourceDeploymentStatusChangeOperation(),
      ),
      /** In a management account, reject an environment account connection from another environment account. */
      rejectEnvironmentAccountConnection: bindOperation(
        rejectEnvironmentAccountConnectionOperation(),
      ),
      /** Tag a resource. A tag is a key-value pair of metadata that you associate with an Proton resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Remove a customer tag from a resource. A tag is a key-value pair of metadata associated with an Proton resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Update Proton settings that are used for multiple services in the Amazon Web Services account. */
      updateAccountSettings: bindOperation(updateAccountSettingsOperation()),
      /** Update a component. */
      updateComponent: bindOperation(updateComponentOperation()),
      /** Update an environment. */
      updateEnvironment: bindOperation(updateEnvironmentOperation()),
      /** In an environment account, update an environment account connection to use a new IAM role. */
      updateEnvironmentAccountConnection: bindOperation(
        updateEnvironmentAccountConnectionOperation(),
      ),
      /** Update an environment template. */
      updateEnvironmentTemplate: bindOperation(
        updateEnvironmentTemplateOperation(),
      ),
      /** Update a major or minor version of an environment template. */
      updateEnvironmentTemplateVersion: bindOperation(
        updateEnvironmentTemplateVersionOperation(),
      ),
      /** Edit a service description or use a spec to add and delete service instances. */
      updateService: bindOperation(updateServiceOperation()),
      /** Update a service instance. */
      updateServiceInstance: bindOperation(updateServiceInstanceOperation()),
      /** Update the service pipeline. */
      updateServicePipeline: bindOperation(updateServicePipelineOperation()),
      /** Update the service sync blocker by resolving it. */
      updateServiceSyncBlocker: bindOperation(
        updateServiceSyncBlockerOperation(),
      ),
      /** Update the Proton Ops config file. */
      updateServiceSyncConfig: bindOperation(
        updateServiceSyncConfigOperation(),
      ),
      /** Update a service template. */
      updateServiceTemplate: bindOperation(updateServiceTemplateOperation()),
      /** Update a major or minor version of a service template. */
      updateServiceTemplateVersion: bindOperation(
        updateServiceTemplateVersionOperation(),
      ),
      /** Update template sync configuration parameters, except for the templateName and templateType. Repository details (branch, name, and provider) should be of a linked repository. A linked repository is a repository that has been registered with Proton. For more information, see CreateRepository. */
      updateTemplateSyncConfig: bindOperation(
        updateTemplateSyncConfigOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listComponentOutputsPages: bindOperationPages(
        listComponentOutputsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listComponentProvisionedResourcesPages: bindOperationPages(
        listComponentProvisionedResourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listComponentsPages: bindOperationPages(
        listComponentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDeploymentsPages: bindOperationPages(
        listDeploymentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEnvironmentAccountConnectionsPages: bindOperationPages(
        listEnvironmentAccountConnectionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEnvironmentOutputsPages: bindOperationPages(
        listEnvironmentOutputsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEnvironmentProvisionedResourcesPages: bindOperationPages(
        listEnvironmentProvisionedResourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEnvironmentTemplateVersionsPages: bindOperationPages(
        listEnvironmentTemplateVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEnvironmentTemplatesPages: bindOperationPages(
        listEnvironmentTemplatesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEnvironmentsPages: bindOperationPages(
        listEnvironmentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRepositoriesPages: bindOperationPages(
        listRepositoriesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRepositorySyncDefinitionsPages: bindOperationPages(
        listRepositorySyncDefinitionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServiceInstanceOutputsPages: bindOperationPages(
        listServiceInstanceOutputsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServiceInstanceProvisionedResourcesPages: bindOperationPages(
        listServiceInstanceProvisionedResourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServiceInstancesPages: bindOperationPages(
        listServiceInstancesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServicePipelineOutputsPages: bindOperationPages(
        listServicePipelineOutputsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServicePipelineProvisionedResourcesPages: bindOperationPages(
        listServicePipelineProvisionedResourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServiceTemplateVersionsPages: bindOperationPages(
        listServiceTemplateVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServiceTemplatesPages: bindOperationPages(
        listServiceTemplatesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServicesPages: bindOperationPages(listServicesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTagsForResourcePages: bindOperationPages(
        listTagsForResourceOperationDefinition,
      ),
    };
  },
);
